// Shows the damage on the player's model: torn-off wing sections, a lost
// stabiliser or fin and collapsed gear legs disappear, the pieces tumble down
// as debris, and burning or failed engines / wings trail smoke and flames.
//
// Parts are cut away in the shader (every material of the player's own model
// gets a discard test in aircraft space), so the merged low-poly meshes need
// no special splitting. The shadow uses the same test.
import * as THREE from 'three';

const BIG = 1e5;

function patch(mat, U) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uDmgInv;\nvarying vec3 vDmgPos;')
      .replace('#include <project_vertex>', `#include <project_vertex>
  { vec4 dp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    dp = instanceMatrix * dp;
  #endif
    vDmgPos = (uDmgInv * modelMatrix * dp).xyz; }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform vec2 uDmgWing;   // cut |x| beyond which the left / right wing is gone
uniform vec4 uDmgSplit;  // z wing|tail, y stabiliser|fin, half width body, half width tail
uniform vec3 uDmgTail;   // left stab, right stab, fin lost (1)
varying vec3 vDmgPos;`)
      .replace('void main() {', `void main() {
  { vec3 q = vDmgPos;
    bool tail = q.z > uDmgSplit.x;
    if (!tail && ((q.x < -max(uDmgWing.x, uDmgSplit.z)) || (q.x > max(uDmgWing.y, uDmgSplit.z)))) discard;
    if (tail && q.y < uDmgSplit.y && ((uDmgTail.x > 0.5 && q.x < -uDmgSplit.w) || (uDmgTail.y > 0.5 && q.x > uDmgSplit.w))) discard;
    if (tail && q.y >= uDmgSplit.y && uDmgTail.z > 0.5) discard; }`);
  };
  mat.customProgramCacheKey = () => 'dmg';
  mat.needsUpdate = true;
}

export class DamageVisuals {
  constructor(player, fx) {
    this.player = player;
    this.fx = fx;
    const spec = player.spec;
    const dm = player.fm.damage;
    const b = player.bounds;
    this.U = {
      uDmgInv: { value: new THREE.Matrix4() },
      uDmgWing: { value: new THREE.Vector2(BIG, BIG) },
      uDmgSplit: { value: new THREE.Vector4(BIG, BIG, 0, 0) },
      uDmgTail: { value: new THREE.Vector3() },
    };
    // geometry of the cut regions from the contact samples
    const tip = (side) => dm.samples.find((s) => s.comp === 'wing' && s.side === side && s.u === 1);
    const tl = tip(0), tr = tip(1);
    this.tipX = [tl ? Math.abs(tl.p.x) : b.max.x, tr ? Math.abs(tr.p.x) : b.max.x];
    const tz = tl ? tl.p.z : 0, ty = tl ? tl.p.y : 0;
    const hs = dm.samples.filter((s) => s.comp === 'hstab');
    const hsZ = hs.length ? Math.max(...hs.map((s) => s.p.z)) : b.max.z - 1;
    const hsY = hs.length ? hs[0].p.y : 0;
    const hsX = hs.length ? Math.max(...hs.map((s) => Math.abs(s.p.x))) : this.tipX[0] * 0.3;
    this.split = tz + 0.45 * (hsZ - tz);
    this.yFin = hsY + 0.35 * (b.max.y - hsY);
    this.hw = spec.bodyHalfWidth || this.tipX[0] * 0.11;
    this.hwT = hsX * 0.25;
    this.wingY = ty;
    this.hsZ = hsZ; this.hsY = hsY; this.hsX = hsX;
    this.color = spec.debrisColor || '#eeeeec';

    // own copies of the model's materials (parked aircraft share the originals)
    const map = new Map();
    const depth = new THREE.MeshDepthMaterial();
    patch(depth, this.U);
    player.model.traverse((o) => {
      if (!o.isMesh || !o.material || o === player.panel?.hudMesh) return;
      const one = (m) => {
        if (!map.has(m)) { const c = m.clone(); patch(c, this.U); map.set(m, c); }
        return map.get(m);
      };
      o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material);
      if (o.castShadow) o.customDepthMaterial = depth;
    });
    this.seen = 0;
    this.trails = [];
  }

  /** aircraft-space point -> world */
  toWorld(x, y, z, out) {
    return out.set(x, y, z).applyMatrix4(this.player.model.matrixWorld);
  }

  update() {
    const p = this.player, dm = p.fm.damage, U = this.U;
    p.model.updateMatrixWorld();
    U.uDmgInv.value.copy(p.model.matrixWorld).invert();
    const cut = (side) => (dm.wing[side].lost > 0 ? Math.max(this.hw, this.tipX[side] * (1 - dm.wing[side].lost)) : BIG);
    U.uDmgWing.value.set(cut(0), cut(1));
    U.uDmgSplit.value.set(this.split, this.yFin, this.hw, this.hwT);
    U.uDmgTail.value.set(dm.hstab[0] <= 0 ? 1 : 0, dm.hstab[1] <= 0 ? 1 : 0, dm.fin <= 0 ? 1 : 0);
    // collapsed legs: the wheel goes
    if (p.parts.wheels) {
      p.fm.wheels.forEach((wh, i) => {
        const w = p.parts.wheels.find((x) => x.name === wh.name);
        if (w) w.group.visible = !dm.gear[i];
      });
    }
    // new damage events -> debris and trails
    for (const ev of dm.events) this.onEvent(ev);
  }

  onEvent(ev) {
    const p = this.player, dm = p.fm.damage, fx = this.fx;
    const vel = p.fm.vel;
    const _w = new THREE.Vector3();
    if (ev.type === 'hit') fx.hit(ev.where, ev.e, ev.soft ? 'tree' : null, vel);
    if (ev.type === 'part' && ev.part === 'wing') {
      const side = ev.side, s = side ? 1 : -1, tx = this.tipX[side];
      const a = tx * (1 - ev.to), bOut = tx * (1 - (ev.from || 0));
      const len = Math.max(0.3, bOut - Math.max(a, this.hw));
      const chord = Math.max(0.8, tx * 0.22);
      this.toWorld(s * (Math.max(a, this.hw) + len / 2), this.wingY, this.split - chord * 0.9, _w);
      fx.debris(_w, vel, new THREE.Vector3(len, Math.max(0.08, chord * 0.1), chord), this.color, dm.wing[side].fire > 0);
      if (len > 2) fx.debris(_w.clone().add(new THREE.Vector3(0, 0.3, 0)), vel, new THREE.Vector3(len * 0.3, 0.1, chord * 0.5), this.color, false);
      // fuel streams from the torn wing
      this.addTrail(() => [s * Math.max(a, this.hw), this.wingY, this.split - chord * 0.5], { fire: dm.wing[side].fire > 0, smoke: dm.wing[side].fire > 0 ? 1 : 0.5 }, `wing${side}`);
    }
    if (ev.type === 'part' && ev.part === 'hstab') {
      const s = ev.side ? 1 : -1;
      this.toWorld(s * this.hsX * 0.6, this.hsY, this.hsZ, _w);
      fx.debris(_w, vel, new THREE.Vector3(this.hsX * 0.75, 0.08, this.hsX * 0.35), this.color);
    }
    if (ev.type === 'part' && ev.part === 'fin') {
      this.toWorld(0, this.yFin + 0.5, this.hsZ, _w);
      fx.debris(_w, vel, new THREE.Vector3(0.1, Math.max(0.6, (p.bounds.max.y - this.yFin) * 0.7), this.hsX * 0.5), this.color);
    }
    if (ev.type === 'part' && ev.part === 'engine') {
      const e = (p.spec.engines || [])[ev.eng];
      if (e) {
        if (ev.lost) {
          this.toWorld(e.x, e.y, e.z, _w);
          fx.debris(_w, vel, new THREE.Vector3(e.r * 1.6, e.r * 1.6, e.len), '#b9bec4', true);
        } else this.addTrail(() => [e.x, e.y, e.z + e.len * 0.55], { fire: false, smoke: 0.8 }, `eng${ev.eng}`);
      } else if (!p.spec.engines?.length) {
        // piston engine: oil smoke from the cowling
        this.addTrail(() => [0, 0.1, p.bounds.min.z + 0.8], { fire: false, smoke: 0.6 }, 'eng0');
      }
    }
    if (ev.type === 'fire') {
      if (ev.part === 'engine') {
        const e = (p.spec.engines || [])[ev.eng];
        const pos = e ? [e.x, e.y, e.z + e.len * 0.55] : [0, 0.1, p.bounds.min.z + 0.8];
        this.addTrail(() => pos, { fire: true, smoke: 1.2 }, `eng${ev.eng || 0}`);
      } else if (ev.part === 'wing') {
        const s = ev.side ? 1 : -1, tx = this.tipX[ev.side];
        const x = Math.max(this.hw, tx * (1 - Math.max(0.3, dm.wing[ev.side].lost)));
        this.addTrail(() => [s * x, this.wingY, this.split - Math.max(0.8, tx * 0.22) * 0.5], { fire: true, smoke: 1.2 }, `wing${ev.side}`);
      }
    }
  }

  /** one trail per spot (a fire replaces a smoke trail at the same place) */
  addTrail(local, opts, key) {
    const old = this.trails.find((t) => t.key === key);
    if (old) {
      if (old.t.fire && !opts.fire) return;
      old.t.alive = false;
      this.trails = this.trails.filter((t) => t !== old);
    }
    const p = this.player;
    const t = this.fx.trail((out) => {
      if (p.fm.crashed) return false;
      const [x, y, z] = local();
      this.toWorld(x, y, z, out);
      return true;
    }, opts);
    t.until = opts.fire ? Infinity : performance.now() + 60000;
    this.trails.push({ key, t });
  }

  /** after a restart: model whole again, no trails */
  reset() {
    for (const t of this.trails) t.t.alive = false;
    this.trails.length = 0;
    this.update();
  }
}
