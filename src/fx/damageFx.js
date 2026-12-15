// Small effects for a damaged aircraft that keeps flying (or rests as a wreck):
// sparks and dust where it hits, leaves from trees, torn-off parts that tumble
// down, and smoke / fire trails from burning engines or wings. Same opaque
// low-poly particles as the explosion (instanced, no transparency).
import * as THREE from 'three';
import { Pool, ramp, FLAME_STOPS } from './explosion.js';

const _c = new THREE.Color();
const _g = {};
const _d = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const SMOKE_LIGHT = new THREE.Color('#8a8681');
const CHAR = new THREE.Color('#1c1a19');

export class DamageFx {
  constructor(scene, world) {
    this.world = world;
    this.group = new THREE.Group();
    scene.add(this.group);
    const ico = new THREE.IcosahedronGeometry(1, 0);
    this.puffs = new Pool(this.group, ico, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), 420);
    this.glow = new Pool(this.group, ico, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 260);
    this.parts = new Pool(this.group, new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), 40);
    this.parts.mesh.castShadow = true;
    this.trails = []; // { get: (out) => worldPos, fire, smoke, until }
  }

  groundY(x, z) { return this.world.groundAt(x, z, _g).h; }

  /**
   * tyre smoke when wheels spin up on touchdown (or skid): pale puffs that
   * stay roughly where the tyre hit the runway. fwd: aircraft nose direction
   * (to spread the puffs along a bogie), r: wheel radius.
   */
  tireSmoke(where, vel, n, r, fwd = null, spread = 0) {
    for (let i = 0; i < n; i++) {
      const it = this.puffs.spawn();
      it.p.copy(where).add(_d.set(rnd(-0.4, 0.4) * r, rnd(0, 0.4) * r, rnd(-0.4, 0.4) * r));
      if (fwd && spread) it.p.addScaledVector(fwd, rnd(-spread, spread));
      it.v.copy(vel).multiplyScalar(rnd(0.02, 0.12)).add(_d.set(rnd(-1, 1), rnd(0.4, 1.6), rnd(-1, 1)));
      it.size = r * rnd(0.45, 0.85); it.life = rnd(1.2, 2.6); it.kind = 'dust';
      it.color.set(Math.random() < 0.5 ? '#e4e2de' : '#cfccc6');
    }
  }

  /** a hit: sparks on hard things, dust on the ground, leaves in trees, spray on water */
  hit(where, e, kind, vel) {
    if (!where) return;
    const gy = this.groundY(where.x, where.z);
    const water = _g.type === 'water' && where.y < gy + 2;
    const n = Math.min(26, 5 + e * 0.8);
    for (let i = 0; i < n; i++) {
      if (kind === 'tree') {
        const it = this.puffs.spawn();
        it.p.copy(where).add(_d.set(rnd(-1.5, 1.5), rnd(-1, 1.5), rnd(-1.5, 1.5)));
        it.v.copy(vel).multiplyScalar(rnd(0.05, 0.25)).add(_d.set(rnd(-3, 3), rnd(-1, 3), rnd(-3, 3)));
        it.size = rnd(0.15, 0.35); it.life = rnd(1.5, 3); it.kind = 'leaf';
        it.color.set(Math.random() < 0.5 ? '#4f7a33' : '#6b8f3a');
      } else if (water) {
        const it = this.puffs.spawn();
        it.p.copy(where).add(_d.set(rnd(-1, 1), 0, rnd(-1, 1)));
        it.v.set(rnd(-3, 3), rnd(4, 10), rnd(-3, 3)).addScaledVector(vel, 0.1);
        it.size = rnd(0.4, 0.9); it.life = rnd(0.8, 1.6); it.kind = 'spray'; it.color.set('#eef5fa');
      } else {
        // sparks (bright, fast, short) + dust or debris crumbs
        const s = this.glow.spawn();
        s.p.copy(where);
        s.v.copy(vel).multiplyScalar(rnd(0.1, 0.4)).add(_d.set(rnd(-6, 6), rnd(1, 7), rnd(-6, 6)));
        s.size = rnd(0.06, 0.14); s.life = rnd(0.25, 0.6); s.kind = 'spark';
        if (i % 2 === 0) {
          const it = this.puffs.spawn();
          it.p.copy(where).add(_d.set(rnd(-0.6, 0.6), rnd(0, 0.5), rnd(-0.6, 0.6)));
          it.v.set(rnd(-1.5, 1.5), rnd(0.5, 2.5), rnd(-1.5, 1.5)).addScaledVector(vel, 0.05);
          const ground = where.y < gy + 1.5;
          it.size = rnd(0.3, 0.8); it.life = rnd(1.5, 3); it.kind = 'dust';
          it.color.set(ground ? (_g.type === 'grass' ? '#8a7a5a' : '#9a958e') : '#a9a49c');
        }
      }
    }
  }

  /** a torn-off part tumbles away: box of size dim (m), world pos, velocity */
  debris(pos, vel, dim, color, burning = false) {
    const it = this.parts.spawn();
    it.p.copy(pos);
    it.v.copy(vel).multiplyScalar(0.85).add(_d.set(rnd(-2, 2), rnd(1, 4), rnd(-2, 2)));
    it.dim.set(Math.max(0.05, dim.x), Math.max(0.04, dim.y), Math.max(0.05, dim.z));
    it.spin.set(rnd(-4, 4), rnd(-2, 2), rnd(-4, 4));
    it.color.set(color);
    it.base = it.color.clone();
    it.burn = burning ? 6 : 0;
    it.life = 90;
  }

  /** keep emitting smoke (and flames) from a moving point until stopped */
  trail(get, { fire = false, smoke = 1 } = {}) {
    const t = { get, fire, smoke, acc: 0, facc: 0, p: new THREE.Vector3(), alive: true };
    this.trails.push(t);
    return t;
  }

  clear() {
    this.trails.length = 0;
    for (const p of [this.puffs, this.glow, this.parts]) p.clear();
  }

  update(dt, airVel) {
    if (dt <= 0) return;
    const wind = this.world.wind;
    const wx = Math.sin((wind.fromDeg + 180) * Math.PI / 180) * wind.speed;
    const wz = -Math.cos((wind.fromDeg + 180) * Math.PI / 180) * wind.speed;
    // trails: puffs are left behind in the air (they do not follow the aircraft)
    for (const t of this.trails) {
      if (!t.alive) continue;
      if (!t.get(t.p)) continue;
      const fast = airVel ? airVel.length() : 0;
      t.acc += dt * (14 + fast * 0.25) * t.smoke;
      while (t.acc >= 1) {
        t.acc -= 1;
        const it = this.puffs.spawn();
        it.p.copy(t.p).add(_d.set(rnd(-0.3, 0.3), rnd(-0.3, 0.3), rnd(-0.3, 0.3)));
        if (airVel) it.p.addScaledVector(airVel, -Math.random() * dt);
        it.v.set(rnd(-0.4, 0.4), rnd(0.6, 1.6), rnd(-0.4, 0.4));
        it.size = rnd(0.35, 0.7) * (t.fire ? 1.3 : 1); it.life = rnd(3, 6);
        it.color.set(t.fire ? (Math.random() < 0.5 ? '#2f2c2a' : '#3e3a37') : '#6d6a66');
        it.kind = 'smoke';
      }
      if (t.fire) {
        t.facc += dt * 30;
        while (t.facc >= 1) {
          t.facc -= 1;
          const it = this.glow.spawn();
          it.p.copy(t.p).add(_d.set(rnd(-0.3, 0.3), rnd(-0.2, 0.3), rnd(-0.3, 0.3)));
          if (airVel) it.p.addScaledVector(airVel, -Math.random() * dt);
          it.v.set(rnd(-0.5, 0.5), rnd(1, 2.5), rnd(-0.5, 0.5));
          it.size = rnd(0.35, 0.8); it.life = rnd(0.3, 0.7); it.kind = 'flame';
        }
      }
    }
    this.trails = this.trails.filter((t) => t.alive);

    this.puffs.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      const k = it.age / it.life;
      if (k >= 1) { it.alive = false; this.puffs.hide(i); return; }
      if (it.kind === 'spray' || it.kind === 'leaf') {
        it.v.y -= (it.kind === 'leaf' ? 2.5 : 9.81) * dt;
        it.v.multiplyScalar(Math.max(0, 1 - (it.kind === 'leaf' ? 1.5 : 0.3) * dt));
        it.p.addScaledVector(it.v, dt);
        it.rot.addScaledVector(it.spin, dt);
        const sz = it.size * (k > 0.7 ? (1 - k) / 0.3 : 1);
        this.puffs.write(i, it, sz, it.kind === 'leaf' ? sz * 0.3 : sz, sz, it.color);
        return;
      }
      const h = Math.min(1, it.age / 2);
      it.p.x += (it.v.x + wx * h) * dt;
      it.p.z += (it.v.z + wz * h) * dt;
      it.p.y += it.v.y * dt;
      it.v.multiplyScalar(Math.max(0, 1 - 0.3 * dt));
      it.rot.addScaledVector(it.spin, dt * 0.2);
      const grow = 1 + k * (it.kind === 'dust' ? 2 : 3.5);
      const fade = k > 0.75 ? (1 - k) / 0.25 : Math.min(1, it.age * 4);
      const sz = it.size * grow * fade;
      _c.copy(it.color).lerp(SMOKE_LIGHT, k * 0.6);
      this.puffs.write(i, it, sz, sz * 0.85, sz, _c);
    });

    this.glow.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      const k = it.age / it.life;
      if (k >= 1) { it.alive = false; this.glow.hide(i); return; }
      if (it.kind === 'spark') {
        it.v.y -= 9.81 * dt;
        it.p.addScaledVector(it.v, dt);
        const sz = it.size * (1 - k * 0.6);
        this.glow.write(i, it, sz, sz, sz * 3, _c.set(k < 0.4 ? '#fff4c0' : '#ffa53a'));
        return;
      }
      it.p.addScaledVector(it.v, dt);
      it.rot.addScaledVector(it.spin, dt);
      const sz = it.size * Math.sin(Math.PI * Math.min(1, k * 1.15 + 0.08));
      this.glow.write(i, it, sz * 0.8, sz * 1.4, sz * 0.8, ramp(FLAME_STOPS, k, _c));
    });

    this.parts.items.forEach((it, i) => {
      if (!it.alive) return;
      it.age += dt;
      if (it.age > it.life) { it.alive = false; this.parts.hide(i); return; }
      if (!it.rest) {
        it.v.y -= 9.81 * dt;
        // flat pieces flutter: strong drag
        it.v.multiplyScalar(Math.max(0, 1 - 0.35 * dt));
        it.p.addScaledVector(it.v, dt);
        it.rot.addScaledVector(it.spin, dt);
        const gy = this.groundY(it.p.x, it.p.z) + it.dim.y * 0.5;
        if (it.p.y < gy) {
          it.p.y = gy;
          if (_g.type === 'water') { it.alive = false; this.parts.hide(i); this.hit(it.p, 6, 'water', it.v); return; }
          it.v.y = Math.abs(it.v.y) * 0.25;
          it.v.x *= 0.45; it.v.z *= 0.45;
          it.spin.multiplyScalar(0.4);
          if (it.v.lengthSq() < 1.5) { it.rest = true; it.rot.x = 0; it.rot.z = 0; }
        }
      }
      if (it.burn > 0) {
        _c.copy(it.base).lerp(CHAR, Math.min(1, it.age / it.burn));
        if (Math.random() < dt * 12 && it.age < 25) {
          const f = this.glow.spawn();
          f.p.copy(it.p); f.v.set(rnd(-0.3, 0.3), rnd(1, 2), rnd(-0.3, 0.3));
          f.size = rnd(0.2, 0.5) * Math.max(0.6, it.dim.x * 0.4); f.life = rnd(0.3, 0.7); f.kind = 'flame';
        }
      } else _c.copy(it.color);
      this.parts.write(i, it, it.dim.x, it.dim.y, it.dim.z, _c);
    });

    this.puffs.flush(); this.glow.flush(); this.parts.flush();
  }
}
