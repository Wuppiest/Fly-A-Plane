// Terrain rendering in chunks with levels of detail. The world is split into
// 8 km chunks. Near chunks are separate meshes at 125 / 250 / 500 m cells;
// far chunks are merged into 32 km super tiles at 1 / 2 km cells (fewer draw
// calls). Every level samples the same vertex heights, so a coarse mesh only
// drops vertices; small gaps between levels are hidden by skirts.
import * as THREE from 'three';
import { SNOW, snowify } from './snow.js';
import { HALF, CELL, VN } from './dims.js';

export const CHUNK_CELLS = 64; // 8 km
const CH = CHUNK_CELLS * CELL;
const ST = 4; // chunks per super tile side
const LOD_DIST = [3500, 11000, 26000, 60000]; // switch to the next level beyond
const NEAR_MAX = 2; // levels 0..2 are separate meshes

function lodFor(d) {
  let l = 0;
  while (l < LOD_DIST.length && d > LOD_DIST[l]) l++;
  return l;
}

export class TerrainChunks {
  constructor(terrain, parent) {
    this.t = terrain;
    this.group = new THREE.Group();
    this.group.name = 'terrain';
    parent.add(this.group);
    // double sided: the skirts face either way
    this.mat = snowify(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 0.55, 0.8);
    const NC = (this.NC = Math.round(VN / CHUNK_CELLS)); // chunks per side
    const NS = (this.NS = Math.ceil(NC / ST));
    this.chunks = [];
    for (let j = 0; j < NC; j++) for (let i = 0; i < NC; i++) this.chunks.push({ i, j, lod: -1, mesh: null, cx: -HALF + (i + 0.5) * CH, cz: -HALF + (j + 0.5) * CH });
    this.tiles = [];
    for (let j = 0; j < NS; j++) for (let i = 0; i < NS; i++) this.tiles.push({ i, j, mesh: null, key: '' });
    this.listeners = [];
    this._c = new THREE.Color();
  }

  /** callback(chunk, lod) whenever a chunk changes its level */
  onChange(fn) { this.listeners.push(fn); }

  distTo(ch, p) {
    const dx = Math.max(0, Math.abs(p.x - ch.cx) - CH / 2), dz = Math.max(0, Math.abs(p.z - ch.cz) - CH / 2);
    const above = Math.max(0, p.y - 300);
    return Math.hypot(dx, dz, above * 0.8);
  }

  /** append the triangles of one chunk at a level to pos / col arrays */
  patch(ch, lod, pos, col) {
    const t = this.t, step = 1 << lod, n = CHUNK_CELLS / step;
    const i0 = ch.i * CHUNK_CELLS, j0 = ch.j * CHUNK_CELLS;
    const H = new Float32Array((n + 1) * (n + 1));
    for (let b = 0; b <= n; b++) for (let a = 0; a <= n; a++) H[b * (n + 1) + a] = t.vertexHeight(i0 + a * step, j0 + b * step);
    ch.H = H; ch.hn = n; ch.hstep = step; // the road ribbons sample exactly this mesh
    const c = this._c, size = step * CELL;
    const x0 = -HALF + i0 * CELL, z0 = -HALF + j0 * CELL;
    const tri = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
      // normal y of the face for the colour
      const e1x = bx - ax, e1y = by - ay, e1z = bz - az, e2x = cx - ax, e2y = cy - ay, e2z = cz - az;
      const nx = e1y * e2z - e1z * e2y, ny = e1z * e2x - e1x * e2z, nz = e1x * e2y - e1y * e2x;
      const len = Math.hypot(nx, ny, nz) || 1;
      t.faceColor((ax + bx + cx) / 3, (ay + by + cy) / 3, (az + bz + cz) / 3, Math.abs(ny) / len, c, size);
      pos.push(ax, ay, az, bx, by, bz, cx, cy, cz);
      for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
      return c;
    };
    const edgeCol = new Map();
    for (let b = 0; b < n; b++) {
      for (let a = 0; a < n; a++) {
        const xa = x0 + a * size, xb = xa + size, za = z0 + b * size, zb = za + size;
        const ha = H[b * (n + 1) + a], hb = H[b * (n + 1) + a + 1], hc = H[(b + 1) * (n + 1) + a], hd = H[(b + 1) * (n + 1) + a + 1];
        // (a, c, b) and (b, c, d) — same split as Terrain.heightAt()
        const c1 = tri(xa, ha, za, xa, hc, zb, xb, hb, za);
        if (a === 0) edgeCol.set(`w${b}`, c1.clone());
        if (b === 0) edgeCol.set(`n${a}`, c1.clone());
        const c2 = tri(xb, hb, za, xa, hc, zb, xb, hd, zb);
        if (a === n - 1) edgeCol.set(`e${b}`, c2.clone());
        if (b === n - 1) edgeCol.set(`s${a}`, c2.clone());
      }
    }
    // skirts hide the small steps between neighbouring levels
    const depth = 6 + size * 0.12;
    const skirt = (x1, h1, z1, x2, h2, z2, cc, flip) => {
      const q = flip
        ? [x1, h1, z1, x2, h2 - depth, z2, x2, h2, z2, x1, h1, z1, x1, h1 - depth, z1, x2, h2 - depth, z2]
        : [x1, h1, z1, x2, h2, z2, x2, h2 - depth, z2, x1, h1, z1, x2, h2 - depth, z2, x1, h1 - depth, z1];
      pos.push(...q);
      for (let k = 0; k < 6; k++) col.push(cc.r * 0.85, cc.g * 0.85, cc.b * 0.85);
    };
    for (let k = 0; k < n; k++) {
      const xa = x0 + k * size, xb = xa + size, za = z0 + k * size, zb = za + size;
      const zN = z0, zS = z0 + n * size, xW = x0, xE = x0 + n * size;
      skirt(xa, H[k], zN, xb, H[k + 1], zN, edgeCol.get(`n${k}`), false);
      skirt(xa, H[n * (n + 1) + k], zS, xb, H[n * (n + 1) + k + 1], zS, edgeCol.get(`s${k}`), true);
      skirt(xW, H[k * (n + 1)], za, xW, H[(k + 1) * (n + 1)], zb, edgeCol.get(`w${k}`), true);
      skirt(xE, H[k * (n + 1) + n], za, xE, H[(k + 1) * (n + 1) + n], zb, edgeCol.get(`e${k}`), false);
    }
  }

  mesh(pos, col) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.mat);
    m.receiveShadow = true;
    m.matrixAutoUpdate = false;
    return m;
  }

  setChunk(ch, lod) {
    const old = ch.mesh;
    ch.mesh = null;
    if (lod <= NEAR_MAX) {
      const pos = [], col = [];
      this.patch(ch, lod, pos, col);
      ch.mesh = this.mesh(pos, col);
      this.group.add(ch.mesh);
    }
    const wasFar = ch.lod > NEAR_MAX || ch.lod < 0, isFar = lod > NEAR_MAX;
    ch.lod = lod;
    if (wasFar || isFar) this.rebuildTile(this.tiles[Math.floor(ch.j / ST) * this.NS + Math.floor(ch.i / ST)]);
    if (old) { this.group.remove(old); old.geometry.dispose(); }
    for (const fn of this.listeners) fn(ch, lod);
  }

  rebuildTile(tile) {
    const members = [], NC = this.NC;
    for (let j = tile.j * ST; j < Math.min(NC, tile.j * ST + ST); j++) for (let i = tile.i * ST; i < Math.min(NC, tile.i * ST + ST); i++) {
      const ch = this.chunks[j * NC + i];
      if (ch.lod > NEAR_MAX) members.push(ch);
    }
    const key = members.map((c) => `${c.i},${c.j},${c.lod}`).join(';');
    if (key === tile.key) return;
    tile.key = key;
    if (tile.mesh) { this.group.remove(tile.mesh); tile.mesh.geometry.dispose(); tile.mesh = null; }
    if (!members.length) return;
    const pos = [], col = [];
    for (const ch of members) this.patch(ch, ch.lod + 0, pos, col);
    tile.mesh = this.mesh(pos, col);
    this.group.add(tile.mesh);
  }

  /** build everything for a camera position (synchronous) */
  init(p) {
    for (const ch of this.chunks) {
      const lod = lodFor(this.distTo(ch, p));
      ch.lod = lod;
      if (lod <= NEAR_MAX) {
        const pos = [], col = [];
        this.patch(ch, lod, pos, col);
        ch.mesh = this.mesh(pos, col);
        this.group.add(ch.mesh);
      }
    }
    for (const tile of this.tiles) this.rebuildTile(tile);
    for (const ch of this.chunks) for (const fn of this.listeners) fn(ch, ch.lod);
  }

  /** move levels towards the camera, a few chunks per call */
  update(p, budget = 2) {
    const todo = [];
    for (const ch of this.chunks) {
      const d = this.distTo(ch, p);
      let want = lodFor(d);
      if (want > ch.lod && lodFor(d * 0.92) <= ch.lod) want = ch.lod; // hysteresis
      if (want < ch.lod && lodFor(d * 1.08) >= ch.lod) want = ch.lod;
      if (want !== ch.lod) todo.push([want < ch.lod ? d : d + 1e6, ch, want]);
    }
    todo.sort((a, b) => a[0] - b[0]);
    for (let k = 0; k < Math.min(budget, todo.length); k++) this.setChunk(todo[k][1], todo[k][2]);
    return todo.length;
  }

  dispose() {
    for (const ch of this.chunks) if (ch.mesh) ch.mesh.geometry.dispose();
    for (const t of this.tiles) if (t.mesh) t.mesh.geometry.dispose();
    this.group.parent?.remove(this.group);
  }
}
