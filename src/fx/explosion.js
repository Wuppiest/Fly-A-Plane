// Low-poly crash explosion: fireball, lingering fire, smoke column, flying
// debris and an orange light flash. Every particle is an opaque faceted
// mesh (no transparency) that grows and shrinks, which matches the art style
// and avoids sorting / z-fighting artefacts. All pools are InstancedMeshes,
// so the whole effect is five draw calls.
import * as THREE from 'three';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const _c = new THREE.Color();
const _g = {};
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const SMOKE_LIGHT = new THREE.Color('#77736e');
const CHAR = new THREE.Color('#1c1a19');

export const FIRE_STOPS = [
  [0.0, new THREE.Color('#fffbe0')],
  [0.12, new THREE.Color('#ffd34a')],
  [0.35, new THREE.Color('#ff8a1e')],
  [0.6, new THREE.Color('#d0401a')],
  [0.8, new THREE.Color('#5a2a1e')],
  [1.0, new THREE.Color('#2e2a28')],
];
export const FLAME_STOPS = [
  [0.0, new THREE.Color('#fff1a0')],
  [0.3, new THREE.Color('#ffb02e')],
  [0.7, new THREE.Color('#f0561c')],
  [1.0, new THREE.Color('#a8301a')],
];
export function ramp(stops, k, out) {
  for (let i = 1; i < stops.length; i++) {
    if (k <= stops[i][0]) {
      const [k0, c0] = stops[i - 1];
      const [k1, c1] = stops[i];
      return out.copy(c0).lerp(c1, (k - k0) / (k1 - k0));
    }
  }
  return out.copy(stops[stops.length - 1][1]);
}
const rnd = (a, b) => a + Math.random() * (b - a);
function randDir(out) {
  const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
  return out.set(r * Math.cos(a), u, r * Math.sin(a));
}

export class Pool {
  constructor(parent, geo, mat, max) {
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.items = [];
    for (let i = 0; i < max; i++) {
      this.items.push({ alive: false, p: new THREE.Vector3(), v: new THREE.Vector3(), rot: new THREE.Vector3(), spin: new THREE.Vector3(), dim: new THREE.Vector3(1, 1, 1), color: new THREE.Color(), age: 0, life: 1, size: 1, rest: false, burn: 0 });
      this.mesh.setMatrixAt(i, ZERO);
      this.mesh.setColorAt(i, _c.set('#ffffff'));
    }
    this.next = 0;
    parent.add(this.mesh);
  }
  spawn() {
    const n = this.items.length;
    for (let k = 0; k < n; k++) {
      const i = (this.next + k) % n;
      if (!this.items[i].alive) { this.next = (i + 1) % n; return this.reset(this.items[i]); }
    }
    // pool full: recycle the oldest slot
    const it = this.items[this.next];
    this.next = (this.next + 1) % n;
    return this.reset(it);
  }
  reset(it) {
    it.alive = true; it.age = 0; it.rest = false; it.burn = 0;
    it.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    it.spin.set(rnd(-2, 2), rnd(-2, 2), rnd(-2, 2));
    return it;
  }
  write(i, it, sx, sy, sz, color) {
    _e.set(it.rot.x, it.rot.y, it.rot.z);
    _q.setFromEuler(_e);
    _m.compose(it.p, _q, _s.set(sx, sy, sz));
    this.mesh.setMatrixAt(i, _m);
    if (color) this.mesh.setColorAt(i, color);
  }
  hide(i) { this.mesh.setMatrixAt(i, ZERO); }
  flush() {
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
  clear() {
    this.items.forEach((it, i) => { it.alive = false; this.hide(i); });
    this.flush();
  }
}

export class Explosion {
  constructor(scene, world) {
    this.world = world;
    this.group = new THREE.Group();
    scene.add(this.group);
    const ico = new THREE.IcosahedronGeometry(1, 0);
    // fire is unlit and double sided so it still reads as fire from inside the fireball
    this.fire = new Pool(this.group, ico, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 140);
    this.flames = new Pool(this.group, ico, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 160);
    this.smoke = new Pool(this.group, ico, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), 240);
    this.debris = new Pool(this.group, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), 44);
    this.debris.mesh.castShadow = true;
    // the light always exists (intensity 0 when idle) so no shader recompiles on crash
    this.light = new THREE.PointLight('#ff9a3c', 0, 0, 2);
    this.group.add(this.light);
    this.origin = new THREE.Vector3();
    this.active = false;
    this.t = 0;
    this.water = false;
    this._flameAcc = 0;
    this._smokeAcc = 0;
  }

  groundY(x, z) { return this.world.groundAt(x, z, _g).h; }

  /** start the explosion at pos, carrying some of the impact velocity */
  start(pos, vel) {
    this.clear();
    this.active = true;
    this.t = 0;
    const gy = this.groundY(pos.x, pos.z);
    this.water = _g.type === 'water';
    this.origin.set(pos.x, Math.max(pos.y, gy + 0.8), pos.z);
    this.light.position.copy(this.origin).y += 3;
    const carry = vel.clone().multiplyScalar(0.18);
    carry.y = Math.max(0, carry.y);
    const d = new THREE.Vector3();

    // white-hot core
    for (let i = 0; i < 12; i++) {
      const it = this.fire.spawn();
      it.p.copy(this.origin).addScaledVector(randDir(d), 1.2);
      it.v.copy(randDir(d)).multiplyScalar(rnd(3, 8)).add(carry);
      it.size = rnd(2.2, 3.6); it.life = rnd(0.35, 0.7);
    }
    // expanding fireball
    const n = this.water ? 50 : 110;
    for (let i = 0; i < n; i++) {
      const it = this.fire.spawn();
      it.p.copy(this.origin).addScaledVector(randDir(d), rnd(0.5, 2.5));
      randDir(d); d.y = Math.abs(d.y) * 0.8 + 0.25;
      it.v.copy(d.normalize()).multiplyScalar(rnd(6, 28)).add(carry);
      it.size = rnd(0.8, 2.3); it.life = rnd(0.9, 2.2);
    }
    // debris: white airframe, blue stripe, grey metal, dark parts
    const cols = ['#f2f2f0', '#f2f2f0', '#f2f2f0', '#2e5fa8', '#9aa0a6', '#3a3d42'];
    for (let i = 0; i < 40; i++) {
      const it = this.debris.spawn();
      it.p.copy(this.origin).addScaledVector(randDir(d), 1);
      randDir(d); d.y = Math.abs(d.y) * 1.2 + 0.35;
      const big = i < 6 || (this.water && i < 12);
      it.v.copy(d.normalize()).multiplyScalar(this.water && big ? rnd(3, 9) : rnd(6, 26)).add(carry);
      it.dim.set(rnd(0.15, 0.6), rnd(0.04, 0.25), rnd(0.2, 0.9)).multiplyScalar(big ? 2.4 : 1);
      it.spin.multiplyScalar(rnd(2, 6));
      it.color.set(cols[i % cols.length]);
      it.burn = Math.random() < 0.6 ? rnd(2, 6) : 0; // seconds until charred
      it.base = it.color.clone();
    }
    if (this.water) {
      // spray column instead of a lingering fire
      for (let i = 0; i < 70; i++) {
        const it = this.smoke.spawn();
        it.p.copy(this.origin).addScaledVector(randDir(d), 1.5);
        it.p.y = this.origin.y;
        it.v.set(rnd(-5, 5), rnd(10, 24), rnd(-5, 5)).add(carry);
        it.size = rnd(0.8, 1.8); it.life = rnd(1.4, 2.6);
        it.color.set('#f4f8fb'); it.kind = 'spray';
      }
    }
  }

  update(dt) {
    if (!this.active) return;
    this.t += dt;
    const t = this.t;
    const d = new THREE.Vector3();

    // light: flash, then a flickering fire glow that burns down
    const fireLevel = this.water ? 0 : Math.max(0.25, 1 - t / 40);
    const flash = 2600 * Math.exp(-t * 4);
    this.light.intensity = flash + (t > 0.3 ? 220 * fireLevel * (0.75 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7.3)) : 0);

    // --- fireball
    this.fire.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      const k = it.age / it.life;
      if (k >= 1) {
        it.alive = false; this.fire.hide(i);
        // a burnt-out fireball puff leaves smoke behind
        if (!this.water && Math.random() < 0.35) {
          const s = this.smoke.spawn();
          s.p.copy(it.p); s.v.set(rnd(-1, 1), rnd(2, 4), rnd(-1, 1));
          s.size = it.size * 0.4; s.life = rnd(3, 6); s.color.set('#4a4542'); s.kind = 'smoke';
        }
        return;
      }
      it.v.multiplyScalar(Math.max(0, 1 - 2.6 * dt));
      it.v.y += 5 * dt; // hot gas rises
      it.p.addScaledVector(it.v, dt);
      it.rot.addScaledVector(it.spin, dt * 0.3);
      const grow = 0.45 + 1.4 * (1 - (1 - Math.min(1, k * 2.5)) ** 2);
      const fade = k > 0.75 ? Math.max(0, (1 - k) / 0.25) : 1;
      const sz = it.size * grow * (0.35 + 0.65 * fade);
      this.fire.write(i, it, sz, sz * 0.9, sz, ramp(FIRE_STOPS, k, _c));
    });

    // --- lingering fire at the wreck and on burning debris
    if (!this.water && t > 0.25) {
      this._flameAcc += dt * 40 * fireLevel;
      while (this._flameAcc >= 1) {
        this._flameAcc -= 1;
        const it = this.flames.spawn();
        const onDebris = Math.random() < 0.3 ? this.debris.items[Math.floor(Math.random() * 12)] : null;
        if (onDebris && onDebris.alive && onDebris.rest) it.p.copy(onDebris.p);
        else it.p.copy(this.origin).add(d.set(rnd(-2.5, 2.5), 0, rnd(-2.5, 2.5)));
        it.p.y = Math.max(it.p.y, this.groundY(it.p.x, it.p.z)) + rnd(0, 0.6);
        it.v.set(rnd(-0.6, 0.6), rnd(2, 4.5), rnd(-0.6, 0.6));
        it.size = rnd(0.8, 2.0) * (onDebris ? 0.5 : 1); it.life = rnd(0.5, 1.2);
      }
    }
    this.flames.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      const k = it.age / it.life;
      if (k >= 1) { it.alive = false; this.flames.hide(i); return; }
      it.p.addScaledVector(it.v, dt);
      it.rot.addScaledVector(it.spin, dt);
      const sz = it.size * Math.sin(Math.PI * Math.min(1, k * 1.15 + 0.08));
      this.flames.write(i, it, sz * 0.8, sz * 1.5, sz * 0.8, ramp(FLAME_STOPS, k, _c));
    });

    // --- smoke column
    if (!this.water && t > 0.4) {
      this._smokeAcc += dt * 9 * Math.max(0.4, fireLevel);
      while (this._smokeAcc >= 1) {
        this._smokeAcc -= 1;
        const it = this.smoke.spawn();
        it.p.copy(this.origin).add(d.set(rnd(-1.5, 1.5), rnd(0.5, 2), rnd(-1.5, 1.5)));
        it.v.set(rnd(-0.5, 0.5), rnd(3, 5), rnd(-0.5, 0.5));
        it.size = rnd(0.7, 1.3); it.life = rnd(7, 11);
        it.color.set(Math.random() < 0.5 ? '#383634' : '#4a4643'); it.kind = 'smoke';
      }
    }
    const wind = this.world.wind;
    const wx = Math.sin((wind.fromDeg + 180) * Math.PI / 180) * (wind.speed + 1.2);
    const wz = -Math.cos((wind.fromDeg + 180) * Math.PI / 180) * (wind.speed + 1.2);
    this.smoke.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      const k = it.age / it.life;
      if (k >= 1) { it.alive = false; this.smoke.hide(i); return; }
      if (it.kind === 'spray') {
        it.v.y -= 9.81 * dt;
        it.p.addScaledVector(it.v, dt);
        const sz = it.size * (1 + k) * (k > 0.6 ? (1 - k) / 0.4 : 1);
        this.smoke.write(i, it, sz, sz, sz, it.color);
        return;
      }
      // drift downwind as it rises, slow down, spread out and lighten
      const h = Math.min(1, it.age / 3);
      it.p.x += (it.v.x + wx * h) * dt;
      it.p.z += (it.v.z + wz * h) * dt;
      it.p.y += it.v.y * dt;
      it.v.multiplyScalar(Math.max(0, 1 - 0.15 * dt));
      it.rot.addScaledVector(it.spin, dt * 0.15);
      const grow = 1 + k * 3.2;
      const fade = k > 0.8 ? (1 - k) / 0.2 : Math.min(1, it.age * 3);
      const sz = it.size * grow * fade;
      _c.copy(it.color).lerp(SMOKE_LIGHT, k * 0.8);
      this.smoke.write(i, it, sz, sz * 0.85, sz, _c);
    });

    // --- debris: ballistic, bounce, come to rest, char if burning
    this.debris.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      if (!it.rest) {
        it.v.y -= 9.81 * dt;
        it.v.multiplyScalar(Math.max(0, 1 - 0.08 * dt));
        it.p.addScaledVector(it.v, dt);
        it.rot.addScaledVector(it.spin, dt);
        const gy = this.groundY(it.p.x, it.p.z) + it.dim.y * 0.5;
        if (it.p.y < gy) {
          it.p.y = gy;
          if (_g.type === 'water') {
            // big pieces float, small ones sink
            if (i >= 12) { it.alive = false; this.debris.hide(i); return; }
            it.rest = true; it.burn = 0; it.rot.x = 0; it.rot.z = 0;
            it.p.y = _g.h + it.dim.y * 0.3;
          }
          it.v.y = Math.abs(it.v.y) * 0.3;
          it.v.x *= 0.5; it.v.z *= 0.5;
          it.spin.multiplyScalar(0.5);
          if (it.v.lengthSq() < 1.5) { it.rest = true; it.rot.x = 0; it.rot.z = 0; }
        }
      }
      if (it.burn > 0) {
        const c = Math.min(1, it.age / it.burn);
        _c.copy(it.base).lerp(CHAR, c);
      } else _c.copy(it.color);
      this.debris.write(i, it, it.dim.x, it.dim.y, it.dim.z, _c);
    });

    this.fire.flush(); this.flames.flush(); this.smoke.flush(); this.debris.flush();
  }

  clear() {
    this.active = false;
    this.light.intensity = 0;
    this._flameAcc = this._smokeAcc = 0;
    for (const p of [this.fire, this.flames, this.smoke, this.debris]) p.clear();
  }
}
