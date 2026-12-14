// Roads, railways and rivers as flat ribbons draped on the terrain.
//
// No z-fighting: a ribbon is rebuilt whenever its terrain chunk changes its
// level of detail and samples exactly that chunk's mesh (same vertices, same
// triangle split), lifted a little above it. On top the material moves the
// ribbon a tiny fraction of the view distance towards the camera (that does
// not change where it appears on screen, only its depth), and every class has
// its own lift, so crossing roads never share a depth either.
import * as THREE from 'three';
import { HALF, CELL } from './dims.js';
import { CHUNK_CELLS } from './terrainChunks.js';

const CH = CHUNK_CELLS * CELL;
const NEAR_MAX = 2;

// cls: 1 motorway, 2 federal road, 3 road, 4 village road, 5 railway
export const ROAD_STYLE = {
  1: { w: 26, lift: 0.8, xs: [-1, -0.07, 0.07, 1], cols: ['#6b6e73', '#8d9a7c', '#6b6e73'] },
  2: { w: 11, lift: 0.7, xs: [-1, 1], cols: ['#75777b'] },
  3: { w: 9, lift: 0.64, xs: [-1, 1], cols: ['#7c7d7f'] },
  4: { w: 6.5, lift: 0.58, xs: [-1, 1], cols: ['#8b8882'] },
  5: { w: 7, lift: 0.5, xs: [-1, -0.3, 0.3, 1], cols: ['#948a7f', '#5b5550', '#948a7f'] },
};
const RIVER_HW = [0, 30, 46, 72]; // half widths of the water ribbon per river class

/** move vertices a fraction of their view distance towards the eye (depth only) */
export function depthBias(mat, eps) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>',
      `#include <project_vertex>\n  mvPosition.xyz *= ${(1 - eps).toFixed(7)};\n  gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => `bias${eps}`;
  return mat;
}

/** clip a polyline [x, z, x, z, ...] to a rectangle; pushes the inside pieces to out */
function clipPolyline(pts, x0, z0, x1, z1, out) {
  let cur = null;
  for (let k = 0; k + 3 < pts.length; k += 2) {
    const ax = pts[k], az = pts[k + 1], bx = pts[k + 2], bz = pts[k + 3];
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dz = bz - az;
    const p = [-dx, dx, -dz, dz], q = [ax - x0, x1 - ax, az - z0, z1 - az];
    let ok = true;
    for (let e = 0; e < 4; e++) {
      if (p[e] === 0) { if (q[e] < 0) { ok = false; break; } continue; }
      const r = q[e] / p[e];
      if (p[e] < 0) { if (r > t1) { ok = false; break; } if (r > t0) t0 = r; }
      else { if (r < t0) { ok = false; break; } if (r < t1) t1 = r; }
    }
    if (!ok) { if (cur) { out.push(cur); cur = null; } continue; }
    const px = ax + dx * t0, pz = az + dz * t0, qx = ax + dx * t1, qz = az + dz * t1;
    if (cur && t0 === 0) cur.push(qx, qz);
    else { if (cur) out.push(cur); cur = [px, pz, qx, qz]; }
    if (t1 < 1) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
}

/** Road / rail / river lines of a map with a per chunk index. */
export class RoadNet {
  /**
   * @param world  World (terrain, airports, villages)
   * @param lines  [{ cls, pts: [x, z, ...] in metres }] (data roads and railways)
   * @param rivers [{ w: 1..3, pts }] in metres
   */
  constructor(world, lines, rivers) {
    this.world = world;
    this.lines = lines;
    this.rivers = rivers;
    this.idx = this.index(lines);
    this.ridx = this.index(rivers);
    this.cache = new Map();
  }

  index(lines) {
    const idx = new Map();
    lines.forEach((ln, id) => {
      const p = ln.pts;
      for (let k = 0; k + 3 < p.length; k += 2) {
        const i0 = Math.floor((Math.min(p[k], p[k + 2]) + HALF) / CH), i1 = Math.floor((Math.max(p[k], p[k + 2]) + HALF) / CH);
        const j0 = Math.floor((Math.min(p[k + 1], p[k + 3]) + HALF) / CH), j1 = Math.floor((Math.max(p[k + 1], p[k + 3]) + HALF) / CH);
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
          const key = j * 1000 + i;
          let a = idx.get(key);
          if (!a) idx.set(key, (a = []));
          if (a[a.length - 1] !== id) a.push(id);
        }
      }
    });
    return idx;
  }

  /** only motorways and rivers of a chunk (for far chunks, no lookup grid) */
  farChunk(i, j) {
    const key = j * 1000 + i;
    const x0 = -HALF + i * CH, z0 = -HALF + j * CH, x1 = x0 + CH, z1 = z0 + CH;
    const roads = [], rivers = [];
    for (const id of this.idx.get(key) || []) {
      const ln = this.lines[id];
      if (ln.cls !== 1) continue;
      const parts = [];
      clipPolyline(ln.pts, x0, z0, x1, z1, parts);
      for (const pts of parts) roads.push({ cls: ln.cls, pts });
    }
    for (const id of this.ridx.get(key) || []) {
      const rv = this.rivers[id], parts = [];
      clipPolyline(rv.pts, x0, z0, x1, z1, parts);
      for (const pts of parts) rivers.push({ w: rv.w, pts });
    }
    return { roads, rivers };
  }

  /** clipped road pieces of chunk (i, j): [{ cls, pts }] plus a lookup grid */
  chunk(i, j) {
    const key = j * 1000 + i;
    let c = this.cache.get(key);
    if (c) return c;
    const x0 = -HALF + i * CH, z0 = -HALF + j * CH, x1 = x0 + CH, z1 = z0 + CH;
    const roads = [];
    for (const id of this.idx.get(key) || []) {
      const ln = this.lines[id], parts = [];
      clipPolyline(ln.pts, x0, z0, x1, z1, parts);
      for (const pts of parts) roads.push({ cls: ln.cls, pts });
    }
    const vill = this.world.villages;
    if (vill) for (const ln of vill.roadsIn(x0, z0, x1, z1)) {
      const parts = [];
      clipPolyline(ln.pts, x0, z0, x1, z1, parts);
      for (const pts of parts) roads.push({ cls: ln.cls, pts });
    }
    const rivers = [];
    for (const id of this.ridx.get(key) || []) {
      const rv = this.rivers[id], parts = [];
      clipPolyline(rv.pts, x0, z0, x1, z1, parts);
      for (const pts of parts) rivers.push({ w: rv.w, pts });
    }
    // lookup grid for nearRoad(): 32 x 32 buckets of 250 m
    const B = 32, bs = CH / B, grid = new Array(B * B);
    for (const r of roads) {
      const hw = ROAD_STYLE[r.cls].w / 2;
      for (let k = 0; k + 3 < r.pts.length; k += 2) {
        const ax = r.pts[k], az = r.pts[k + 1], bx = r.pts[k + 2], bz = r.pts[k + 3];
        const ia = Math.max(0, Math.floor((Math.min(ax, bx) - x0 - 40) / bs)), ib = Math.min(B - 1, Math.floor((Math.max(ax, bx) - x0 + 40) / bs));
        const ja = Math.max(0, Math.floor((Math.min(az, bz) - z0 - 40) / bs)), jb = Math.min(B - 1, Math.floor((Math.max(az, bz) - z0 + 40) / bs));
        for (let jj = ja; jj <= jb; jj++) for (let ii = ia; ii <= ib; ii++) (grid[jj * B + ii] || (grid[jj * B + ii] = [])).push(ax, az, bx, bz, hw);
      }
    }
    c = { roads, rivers, grid, x0, z0, bs, B };
    this.cache.set(key, c);
    if (this.cache.size > 160) this.cache.delete(this.cache.keys().next().value);
    return c;
  }

  /** is (x, z) on or within pad metres of a road / railway */
  nearRoad(x, z, pad = 6) {
    const i = Math.floor((x + HALF) / CH), j = Math.floor((z + HALF) / CH);
    const c = this.chunk(i, j);
    const bi = Math.floor((x - c.x0) / c.bs), bj = Math.floor((z - c.z0) / c.bs);
    const list = c.grid[bj * c.B + bi];
    if (!list) return false;
    for (let k = 0; k < list.length; k += 5) {
      const ax = list[k], az = list[k + 1], dx = list[k + 2] - ax, dz = list[k + 3] - az;
      const L2 = dx * dx + dz * dz;
      const t = L2 > 0 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2)) : 0;
      const ex = ax + dx * t - x, ez = az + dz * t - z;
      const r = list[k + 4] + pad;
      if (ex * ex + ez * ez < r * r) return true;
    }
    return false;
  }
}

/** Builds and swaps the ribbon meshes of the near terrain chunks. */
export class RoadLayer {
  constructor(world, net, chunks, parent) {
    this.world = world;
    this.net = net;
    this.group = new THREE.Group();
    this.group.name = 'roads';
    parent.add(this.group);
    this.mat = depthBias(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.0004);
    this.waterMat = depthBias(new THREE.MeshPhongMaterial({ color: '#3d9ac6', specular: '#556677', shininess: 40, flatShading: true }), 0.0003);
    this.meshes = new Map();
    this.far = new Map(); // far chunks: ribbon arrays, merged by flush()
    this.farMeshes = [];
    this.farDirty = false;
    this.traffic = null; // set by Traffic
    this._c = new THREE.Color();
    chunks.onChange((ch, lod) => this.onChunk(ch, lod));
  }

  onChunk(ch, lod) {
    const key = ch.j * 1000 + ch.i;
    const old = this.meshes.get(key);
    if (old) {
      for (const m of old.meshes) { this.group.remove(m); m.geometry.dispose(); }
      this.meshes.delete(key);
      if (this.traffic) this.traffic.drop(key);
    }
    if (this.far.delete(key)) this.farDirty = true;
    if (!ch.H) return;
    const far = lod > NEAR_MAX;
    const data = far ? this.net.farChunk(ch.i, ch.j) : this.net.chunk(ch.i, ch.j);
    if (!data.roads.length && !data.rivers.length) return;
    const ctx = this.heightSampler(ch);
    ctx.wide = far ? 1.6 : 1; // far away: only rivers and motorways, a bit wider
    const entry = { meshes: [], motorways: [] };
    const pos = [], col = [], wpos = [];
    for (const r of data.roads) {
      if (far ? r.cls !== 1 : lod === NEAR_MAX && r.cls > 3) continue;
      this.ribbon(r, ctx, pos, col, entry);
    }
    for (const rv of data.rivers) this.river(rv, ctx, wpos);
    if (far) { // merged with all other far chunks into one mesh (few draw calls)
      if (pos.length || wpos.length) { this.far.set(key, { pos, col, wpos }); this.farDirty = true; }
      return;
    }
    if (pos.length) entry.meshes.push(this.mesh(pos, col, this.mat, 'roads'));
    if (wpos.length) entry.meshes.push(this.mesh(wpos, null, this.waterMat, 'rivers'));
    for (const m of entry.meshes) this.group.add(m);
    this.meshes.set(key, entry);
    if (this.traffic && lod === 0) this.traffic.add(key, entry.motorways);
  }

  /** rebuild the merged far mesh after chunks changed */
  flush() {
    if (!this.farDirty) return;
    this.farDirty = false;
    for (const m of this.farMeshes) { this.group.remove(m); m.geometry.dispose(); }
    this.farMeshes = [];
    let n = 0, wn = 0;
    for (const [, e] of this.far) { n += e.pos.length; wn += e.wpos.length; }
    if (n) {
      const pos = new Float32Array(n), col = new Float32Array(n);
      let o = 0;
      for (const [, e] of this.far) { pos.set(e.pos, o); col.set(e.col, o); o += e.pos.length; }
      this.farMeshes.push(this.mesh(pos, col, this.mat, 'roads-far'));
    }
    if (wn) {
      const pos = new Float32Array(wn);
      let o = 0;
      for (const [, e] of this.far) { pos.set(e.wpos, o); o += e.wpos.length; }
      this.farMeshes.push(this.mesh(pos, null, this.waterMat, 'rivers-far'));
    }
    for (const m of this.farMeshes) this.group.add(m);
  }

  mesh(pos, col, mat, name) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', pos instanceof Float32Array ? new THREE.BufferAttribute(pos, 3) : new THREE.Float32BufferAttribute(pos, 3));
    if (col) g.setAttribute('color', col instanceof Float32Array ? new THREE.BufferAttribute(col, 3) : new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    m.name = name;
    return m;
  }

  /** height of the chunk's own mesh (its level of detail) at (x, z) */
  heightSampler(ch) {
    const step = ch.hstep, n = ch.hn, H = ch.H, size = step * CELL;
    const x0 = -HALF + ch.i * CH, z0 = -HALF + ch.j * CH;
    const h = (x, z) => {
      let gx = (x - x0) / size, gz = (z - z0) / size;
      gx = Math.min(n - 1e-6, Math.max(0, gx)); gz = Math.min(n - 1e-6, Math.max(0, gz));
      const a = Math.floor(gx), b = Math.floor(gz), fx = gx - a, fz = gz - b, w = n + 1;
      const ha = H[b * w + a], hb = H[b * w + a + 1], hc = H[(b + 1) * w + a], hd = H[(b + 1) * w + a + 1];
      if (fx + fz <= 1) return ha + (hb - ha) * fx + (hc - ha) * fz;
      return hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
    };
    const aps = this.world.airports.filter((ap) => Math.abs(ap.x - (x0 + CH / 2)) < CH / 2 + ap.extent + 200 && Math.abs(ap.z - (z0 + CH / 2)) < CH / 2 + ap.extent + 200);
    return { h, size, aps };
  }

  /** resample a polyline: points no further apart than maxStep, with unit directions */
  samples(pts, maxStep) {
    const out = [];
    const m = pts.length / 2;
    for (let k = 0; k < m - 1; k++) {
      const ax = pts[2 * k], az = pts[2 * k + 1], bx = pts[2 * k + 2], bz = pts[2 * k + 3];
      const L = Math.hypot(bx - ax, bz - az);
      if (L < 0.01) continue;
      const n = Math.max(1, Math.ceil(L / maxStep));
      for (let s = 0; s < n; s++) out.push({ x: ax + ((bx - ax) * s) / n, z: az + ((bz - az) * s) / n, dx: (bx - ax) / L, dz: (bz - az) / L });
    }
    const last = out[out.length - 1];
    if (last) out.push({ x: pts[pts.length - 2], z: pts[pts.length - 1], dx: last.dx, dz: last.dz });
    // smooth the directions at the bends (mitre)
    for (let k = 1; k < out.length - 1; k++) {
      const a = out[k - 1], b = out[k];
      if (a.dx !== b.dx || a.dz !== b.dz) {
        let mx = a.dx + b.dx, mz = a.dz + b.dz;
        const L = Math.hypot(mx, mz) || 1;
        mx /= L; mz /= L;
        const cos = Math.max(0.5, mx * b.dx + mz * b.dz);
        b.mx = mx / cos; b.mz = mz / cos; // normal is scaled so the width stays right
      }
    }
    return out;
  }

  ribbon(r, ctx, pos, col, entry) {
    const st = ROAD_STYLE[r.cls], t = this.world.terrain;
    const S = this.samples(r.pts, Math.min(ctx.size / 3, 300));
    if (S.length < 2) return;
    // what is under each sample: land, water (bridge) or an airport (gap)
    for (const s of S) {
      s.y = ctx.h(s.x, s.z);
      const inAp = ctx.aps.some((ap) => ap.contains(s.x, s.z, 30));
      const wet = s.y < 0.8 || t.riverAt(s.x, s.z) > 0.22 || (s.y < 900 && t.lakeLevelAt(s.x, s.z) !== null);
      s.kind = inAp ? 2 : wet ? 1 : 0;
    }
    // bridges: interpolate a deck over short water runs, drop long ones
    for (let k = 0; k < S.length;) {
      if (S[k].kind !== 1) { k++; continue; }
      let e = k;
      while (e < S.length && S[e].kind === 1) e++;
      const len = Math.hypot(S[Math.min(e, S.length - 1)].x - S[Math.max(0, k - 1)].x, S[Math.min(e, S.length - 1)].z - S[Math.max(0, k - 1)].z);
      const a = k > 0 && S[k - 1].kind === 0 ? S[k - 1] : null, b = e < S.length && S[e].kind === 0 ? S[e] : null;
      if (len > 700 || (!a && !b)) { for (let q = k; q < e; q++) S[q].kind = 2; }
      else {
        const ya = a ? a.y : b.y, yb = b ? b.y : a.y;
        for (let q = k; q < e; q++) {
          const f = (q - k + 1) / (e - k + 1);
          S[q].deck = Math.max(ya + (yb - ya) * f, 4);
        }
      }
      k = e;
    }
    const xs = st.xs, hw = (st.w / 2) * ctx.wide, cols = st.cols.map((c) => new THREE.Color(c));
    const cross = (s) => {
      const nx = -(s.mz ?? s.dz), nz = s.mx ?? s.dx;
      return xs.map((f) => {
        const x = s.x + nx * hw * f, z = s.z + nz * hw * f;
        const y = s.deck !== undefined ? s.deck + st.lift : ctx.h(x, z) + st.lift;
        return [x, y, z];
      });
    };
    let prev = null;
    let line = r.cls === 1 ? [] : null;
    const endLine = () => { if (line && line.length >= 15) entry.motorways.push(line); if (line) line = []; };
    for (const s of S) {
      if (s.kind === 2) { prev = null; endLine(); continue; }
      const cur = cross(s);
      if (line) line.push(s.x, (s.deck ?? s.y) + st.lift, s.z);
      if (prev) for (let q = 0; q < xs.length - 1; q++) this.quad(pos, col, prev[q], prev[q + 1], cur[q + 1], cur[q], cols[q]);
      prev = cur;
    }
    endLine();
  }

  quad(pos, col, a, b, c, d, color) {
    // two triangles, wound so that they face up
    const tri = (p, q, r) => {
      const cy = (q[2] - p[2]) * (r[0] - p[0]) - (q[0] - p[0]) * (r[2] - p[2]);
      if (cy >= 0) pos.push(...p, ...q, ...r); else pos.push(...p, ...r, ...q);
      if (col) for (let k = 0; k < 3; k++) col.push(color.r, color.g, color.b);
    };
    tri(a, b, c);
    tri(a, c, d);
  }

  river(rv, ctx, pos) {
    const t = this.world.terrain;
    const hw = (RIVER_HW[rv.w] || 30) * ctx.wide;
    const S = this.samples(rv.pts, Math.min(ctx.size / 2, ctx.size > 600 ? 300 : 90));
    let prev = null;
    for (const s of S) {
      const yc = ctx.h(s.x, s.z);
      if (yc < -0.5 || (yc < 900 && t.lakeLevelAt(s.x, s.z) !== null) || ctx.aps.some((ap) => ap.contains(s.x, s.z, 0))) { prev = null; continue; }
      const nx = -(s.mz ?? s.dz), nz = s.mx ?? s.dx;
      const bank = Math.min(ctx.h(s.x + nx * (hw + 70), s.z + nz * (hw + 70)), ctx.h(s.x - nx * (hw + 70), s.z - nz * (hw + 70)));
      const cur = [-1, 0, 1].map((f) => {
        const x = s.x + nx * hw * f, z = s.z + nz * hw * f;
        return [x, Math.max(bank - 0.9, ctx.h(x, z) + 0.45, 0.6), z];
      });
      if (prev) {
        this.quad(pos, null, prev[0], prev[1], cur[1], cur[0]);
        this.quad(pos, null, prev[1], prev[2], cur[2], cur[1]);
      }
      prev = cur;
    }
  }

  setWaterColor(c) { this.waterMat.color.set(c); }

  dispose() {
    for (const [, e] of this.meshes) for (const m of e.meshes) m.geometry.dispose();
    for (const m of this.farMeshes) m.geometry.dispose();
    this.meshes.clear();
    this.group.parent?.remove(this.group);
  }
}

const CAR_COLS = ['#f2f2f2', '#1d1f22', '#b9bec4', '#7d8288', '#b8322b', '#27508f', '#e8e2d0', '#3c4a3f', '#f2f2f2', '#9aa0a6'];

/** Cars and lorries driving on the motorways of the nearest chunks. */
export class Traffic {
  constructor(parent) {
    this.group = new THREE.Group();
    this.group.name = 'traffic';
    parent.add(this.group);
    this.mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const car = new THREE.BoxGeometry(1.8, 0.8, 4.4).translate(0, 0.65, 0);
    const cab = new THREE.BoxGeometry(1.6, 0.6, 2.2).translate(0, 1.35, 0.2);
    this.carGeo = mergeColored([[car, '#ffffff'], [cab, '#3a3f45']]);
    const box = new THREE.BoxGeometry(2.5, 3.2, 12.5).translate(0, 2.1, 1.2);
    const cabin = new THREE.BoxGeometry(2.4, 2.6, 2.3).translate(0, 1.8, -6.4);
    this.truckGeo = mergeColored([[box, '#ffffff'], [cabin, '#d8d8d8']]);
    this.sets = new Map();
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._p = new THREE.Vector3();
    this._s = new THREE.Vector3(1, 1, 1);
    this._up = new THREE.Vector3(0, 1, 0);
    this._c = new THREE.Color();
  }

  add(key, lines) {
    this.drop(key);
    if (!lines.length) return;
    const tracks = [];
    let seed = key * 9301 + 49297;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const cars = [], trucks = [];
    for (const pts of lines) {
      const n = pts.length / 3, cum = [0];
      for (let k = 1; k < n; k++) cum.push(cum[k - 1] + Math.hypot(pts[3 * k] - pts[3 * k - 3], pts[3 * k + 2] - pts[3 * k - 1]));
      const len = cum[n - 1];
      if (len < 60) continue;
      const tr = { pts, cum, len };
      tracks.push(tr);
      for (const dir of [1, -1]) {
        const count = Math.floor(len / 85);
        for (let c = 0; c < count; c++) {
          const truck = rnd() < 0.16;
          const v = { tr, s: rnd() * len, dir, seg: 0, speed: truck ? 23 + rnd() * 2 : 30 + rnd() * 9, lane: truck ? 8.6 : rnd() < 0.55 ? 8.6 : 4.9, col: CAR_COLS[Math.floor(rnd() * CAR_COLS.length)] };
          (truck ? trucks : cars).push(v);
        }
      }
    }
    if (!cars.length && !trucks.length) return;
    const make = (geo, list, truck) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, this.mat, list.length);
      im.frustumCulled = false;
      list.forEach((v, k) => im.setColorAt(k, this._c.set(truck ? (k % 3 ? '#e9e9e9' : '#c94a3a') : v.col)));
      this.group.add(im);
      return im;
    };
    const set = { cars, trucks, carMesh: make(this.carGeo, cars, false), truckMesh: make(this.truckGeo, trucks, true) };
    this.sets.set(key, set);
    this.place(set, 0);
  }

  drop(key) {
    const set = this.sets.get(key);
    if (!set) return;
    for (const m of [set.carMesh, set.truckMesh]) if (m) { this.group.remove(m); m.dispose(); }
    this.sets.delete(key);
  }

  place(set, dt) {
    const m = this._m, q = this._q, p = this._p, up = this._up;
    const step = (list, mesh) => {
      if (!mesh) return;
      list.forEach((v, k) => {
        const tr = v.tr;
        v.s += v.speed * dt * v.dir;
        if (v.s >= tr.len) v.s -= tr.len;
        if (v.s < 0) v.s += tr.len;
        let g = Math.min(v.seg, tr.cum.length - 2);
        while (g < tr.cum.length - 2 && tr.cum[g + 1] < v.s) g++;
        while (g > 0 && tr.cum[g] > v.s) g--;
        v.seg = g;
        const P = tr.pts, a = 3 * g, b = a + 3;
        const L = tr.cum[g + 1] - tr.cum[g] || 1, f = (v.s - tr.cum[g]) / L;
        let dx = (P[b] - P[a]) / L, dz = (P[b + 2] - P[a + 2]) / L;
        if (v.dir < 0) { dx = -dx; dz = -dz; }
        // drive on the right: right of the heading is (-dz, dx)
        p.set(P[a] + (P[b] - P[a]) * f - dz * v.lane, P[a + 1] + (P[b + 1] - P[a + 1]) * f - 0.45, P[a + 2] + (P[b + 2] - P[a + 2]) * f + dx * v.lane);
        q.setFromAxisAngle(up, Math.atan2(-dx, -dz));
        mesh.setMatrixAt(k, m.compose(p, q, this._s));
      });
      mesh.instanceMatrix.needsUpdate = true;
    };
    step(set.cars, set.carMesh);
    step(set.trucks, set.truckMesh);
  }

  update(dt) { for (const [, set] of this.sets) this.place(set, dt); }

  dispose() {
    for (const key of [...this.sets.keys()]) this.drop(key);
    this.group.parent?.remove(this.group);
  }
}

function mergeColored(parts) {
  const pos = [], col = [], c = new THREE.Color();
  for (const [g0, hex] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    c.set(hex);
    const a = g.attributes.position.array;
    for (let k = 0; k < a.length; k += 3) { pos.push(a[k], a[k + 1], a[k + 2]); col.push(c.r, c.g, c.b); }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.computeVertexNormals();
  return out;
}
