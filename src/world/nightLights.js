// Lights at night: towns and villages as glowing points (built in 8 km
// chunks around the camera, only while it is dark) and airport lighting
// (runway edges, thresholds, approach lights, apron floodlights).
// Points have a fixed size on screen, so a town reads as a carpet of light
// from far away. Nothing is drawn by day.
import * as THREE from 'three';
import { HALF, WORLD_SIZE } from './dims.js';
import { mulberry32 } from '../util/noise.js';

const CH = 8000;
const R = 46000;
const COLS = ['#ffb35c', '#ffb35c', '#ffc070', '#ffe6bf', '#fff1d6', '#d9e6ff'].map((c) => new THREE.Color(c));

export class NightLights {
  constructor(world) {
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'night-lights';
    world.root.add(this.group);
    this.mat = new THREE.PointsMaterial({ size: 2.2, sizeAttenuation: false, vertexColors: true, fog: true });
    this.matBig = new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: false, vertexColors: true, fog: true });
    this.chunks = new Map();
    this.level = 0;
    this.group.visible = false;
    this.indexMotorways();
    this.buildAirports();
  }

  setLevel(n) {
    this.level = n;
    this.group.visible = n > 0.03;
    const k = Math.min(1, n * 1.3);
    this.mat.color.setScalar(k);
    this.matBig.color.setScalar(k);
  }

  points(pos, col, mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeBoundingSphere();
    const p = new THREE.Points(g, mat);
    return p;
  }

  /** motorway segments sorted into the light chunks (for street lamps and car lights) */
  indexMotorways() {
    this.mw = new Map();
    const lines = this.world.roadNet ? this.world.roadNet.lines : [];
    for (const l of lines) {
      if (l.cls !== 1) continue;
      const p = l.pts;
      for (let k = 0; k + 3 < p.length; k += 2) {
        const mx = (p[k] + p[k + 2]) / 2, mz = (p[k + 1] + p[k + 3]) / 2;
        const key = Math.floor((mx + HALF) / CH) * 1000 + Math.floor((mz + HALF) / CH);
        let a = this.mw.get(key);
        if (!a) this.mw.set(key, (a = []));
        a.push(p[k], p[k + 1], p[k + 2], p[k + 3]);
      }
    }
  }

  buildChunk(i, j) {
    const t = this.world.terrain, vill = this.world.villages;
    const x0 = -HALF + i * CH, z0 = -HALF + j * CH;
    const rand = mulberry32(i * 9173 + j * 3301 + 7);
    const pos = [], col = [];
    const add = (x, z, lift, c) => {
      const h = t.heightAt(x, z);
      if (h < 0.5) return;
      pos.push(x, h + lift, z);
      col.push(c.r, c.g, c.b);
    };
    const step = 170;
    for (let z = z0 + step / 2; z < z0 + CH; z += step) {
      for (let x = x0 + step / 2; x < x0 + CH; x += step) {
        const u = t.urbanAt(x, z);
        if (u < 0.18) continue;
        const n = Math.floor(u * 4.5 + rand() * 1.5);
        for (let k = 0; k < n; k++) add(x + (rand() - 0.5) * step, z + (rand() - 0.5) * step, 6 + rand() * 10 * u, COLS[Math.floor(rand() * COLS.length)]);
      }
    }
    for (const s of vill.sitesIn(x0, z0, x0 + CH, z0 + CH)) {
      const n = Math.round(s.r / 9);
      for (let k = 0; k < n; k++) {
        const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * s.r * 0.85;
        add(s.x + Math.cos(a) * r, s.z + Math.sin(a) * r, 5, COLS[Math.floor(rand() * 4)]);
      }
    }
    // motorways: sodium lamps on both sides, white head lights and red tail lights on the lanes
    const seg = this.mw.get(i * 1000 + j);
    if (seg) {
      const lamp = new THREE.Color('#ffb04a'), head = new THREE.Color('#fff4dc'), tail = new THREE.Color('#ff2a1a');
      let carry = 0;
      for (let k = 0; k < seg.length; k += 4) {
        const ax = seg[k], az = seg[k + 1], dx = seg[k + 2] - ax, dz = seg[k + 3] - az;
        const len = Math.hypot(dx, dz);
        if (len < 1) continue;
        const ux = dx / len, uz = dz / len, nx = -uz, nz = ux;
        for (let d = carry; d < len; d += 60) {
          const x = ax + ux * d, z = az + uz * d;
          for (const o of [-13, 13]) add(x + nx * o, z + nz * o, 9, lamp);
          // a car every few lamps, driving on the right (head lights toward us on one side)
          if (rand() < 0.45) add(x + nx * 5 + ux * rand() * 50, z + nz * 5 + uz * rand() * 50, 1.2, head);
          if (rand() < 0.45) add(x - nx * 5 + ux * rand() * 50, z - nz * 5 + uz * rand() * 50, 1.2, tail);
        }
        carry = (carry + 60 - (len % 60)) % 60;
      }
    }
    if (!pos.length) return null;
    return this.points(pos, col, this.mat);
  }

  buildAirports() {
    const pos = [], col = [];
    const W = new THREE.Color('#fff6dc'), G = new THREE.Color('#3dff6a'), Rd = new THREE.Color('#ff3a2a'), B = new THREE.Color('#4f8cff'), Y = new THREE.Color('#ffd27a');
    const v = new THREE.Vector3();
    const put = (ap, s, t, c, lift = 0.6) => { ap.toWorld(s, t, v); pos.push(v.x, ap.elev + lift, v.z); col.push(c.r, c.g, c.b); };
    for (const ap of this.world.airports) {
      const grass = ap.surface === 'grass';
      for (const rw of ap.runways) {
        const hw = rw.w / 2 + 1.5;
        const len = rw.s1 - rw.s0;
        const n = Math.max(2, Math.round(len / 60));
        for (let k = 0; k <= n; k++) {
          const s = rw.s0 + (len * k) / n;
          // last 600 m yellow (caution zone) as on real runways
          const yel = !grass && (rw.s1 - s < 600 || s - rw.s0 < 600) && len > 1800;
          put(ap, s, rw.t - hw, yel ? Y : W);
          put(ap, s, rw.t + hw, yel ? Y : W);
        }
        // threshold green / end red, both directions
        for (let k = -4; k <= 4; k++) {
          const t = rw.t + (k / 4) * hw;
          put(ap, rw.s0 - 2, t, G); put(ap, rw.s0 + 2, t, Rd);
          put(ap, rw.s1 + 2, t, G); put(ap, rw.s1 - 2, t, Rd);
        }
        if (grass) continue;
        // centre line on long runways
        if (len > 2400) for (let s = rw.s0 + 30; s < rw.s1 - 30; s += 30) put(ap, s, rw.t, W, 0.45);
        // approach lights (900 m line, cross bars every 150 m) on both ends
        const appr = ap.size === 'hub' || ap.size === 'large' ? 900 : 420;
        for (const [sThr, dir] of [[rw.s0, -1], [rw.s1, 1]]) {
          for (let d = 30; d <= appr; d += 30) {
            const s = sThr + dir * d;
            put(ap, s, rw.t, W, 1.5);
            if (d % 150 === 0) for (let k = -3; k <= 3; k++) put(ap, s, rw.t + k * 4.5, W, 1.5);
          }
        }
      }
      // taxiway / apron edge glow: blue points around the apron, a few flood lights
      const a = ap.apron;
      if (a) {
        const ds = (a.s1 - a.s0) / Math.max(2, Math.round((a.s1 - a.s0) / 45));
        for (let s = a.s0; s <= a.s1 + 0.1; s += ds) { put(ap, s, a.t0, B, 0.5); put(ap, s, a.t1, B, 0.5); }
        for (let s = a.s0 + 40; s < a.s1; s += 120) put(ap, s, (a.t0 + a.t1) / 2 + (a.t1 - a.t0) * 0.45 * Math.sign(ap.side || 1), Y, 18);
      }
    }
    if (pos.length) this.group.add(this.points(pos, col, this.matBig));
  }

  update(focus) {
    if (!this.group.visible || !focus) return;
    const NCH = Math.ceil(WORLD_SIZE / CH);
    const ci = Math.floor((focus.x + HALF) / CH), cj = Math.floor((focus.z + HALF) / CH);
    const rc = Math.ceil(R / CH);
    let budget = this._first ? 2 : 200; // the first time: all at once
    this._first = true;
    for (let dj = -rc; dj <= rc; dj++) {
      for (let di = -rc; di <= rc; di++) {
        const i = ci + di, j = cj + dj;
        if (i < 0 || j < 0 || i >= NCH || j >= NCH) continue;
        const key = i * 1000 + j;
        if (this.chunks.has(key)) continue;
        const cx = -HALF + (i + 0.5) * CH, cz = -HALF + (j + 0.5) * CH;
        if (Math.hypot(cx - focus.x, cz - focus.z) > R + CH) continue;
        if (budget-- <= 0) continue;
        const p = this.buildChunk(i, j);
        if (p) this.group.add(p);
        this.chunks.set(key, p);
      }
    }
    for (const [key, p] of this.chunks) {
      const i = Math.floor(key / 1000), j = key % 1000;
      const cx = -HALF + (i + 0.5) * CH, cz = -HALF + (j + 0.5) * CH;
      if (Math.hypot(cx - focus.x, cz - focus.z) > R + 3 * CH) {
        if (p) { this.group.remove(p); p.geometry.dispose(); }
        this.chunks.delete(key);
      }
    }
  }

  dispose() {
    for (const [, p] of this.chunks) if (p) p.geometry.dispose();
    this.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.group.parent?.remove(this.group);
  }
}
