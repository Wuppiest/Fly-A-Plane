// Scenery: forests, villages and city buildings are generated per 8 km terrain
// chunk around the camera (deterministic per chunk, so they always look the
// same); landmarks, wind farms and boats are placed once at their real spots.
import * as THREE from 'three';
import { Merger, lambert, paint } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';
import { HALF, CELL } from './terrain.js';
import { CHUNK_CELLS } from './terrainChunks.js';
import { LANDMARKS, ll } from './region.js';

const CH = CHUNK_CELLS * CELL; // 8 km
const NCH = Math.round((HALF * 2) / CH);
const TREE_R = 7500; // trees and houses around the camera
const CITY_R = 24000; // tall buildings are visible further out
const CLOUD_TILE = 40000;

function pineGeometry() {
  const m = new Merger();
  m.addAt(new THREE.CylinderGeometry(0.12, 0.16, 0.25, 5, 1, true), '#7a5a3c', 0, 0.125, 0);
  m.addAt(new THREE.ConeGeometry(0.42, 0.55, 6), '#3f7d47', 0, 0.48, 0);
  m.addAt(new THREE.ConeGeometry(0.32, 0.45, 6), '#478a4e', 0, 0.78, 0);
  return m.geometry();
}

function roundTreeGeometry() {
  const m = new Merger();
  m.addAt(new THREE.CylinderGeometry(0.07, 0.1, 0.4, 5, 1, true), '#7a5a3c', 0, 0.2, 0);
  m.addAt(new THREE.IcosahedronGeometry(0.36, 0), '#6aa84f', 0, 0.62, 0);
  return m.geometry();
}

function houseGeometry() {
  const m = new Merger();
  m.box(1, 0.7, 1.3, '#f3eee3', 0, 0.35, 0);
  const r = new THREE.CylinderGeometry(0.62, 0.62, 1.42, 3, 1);
  r.rotateX(-Math.PI / 2);
  m.addAt(r, '#b8584a', 0, 0.7 + 0.31, 0);
  return m.geometry();
}

/** unit block (1 x 1 x 1, base at y = 0) with a darker window band texture-free look */
function blockGeometry() {
  const m = new Merger();
  m.box(1, 1, 1, '#ffffff', 0, 0.5, 0);
  m.box(0.86, 0.04, 0.86, '#8d939a', 0, 1.02, 0); // roof cap (sits on top, never coplanar)
  return m.geometry();
}

const BLOCK_COLS = ['#e8e4dc', '#d9d4c8', '#c9ced3', '#efe9dd', '#bfc6cc', '#d8cbb8', '#a9b4bf'];
const TOWER_COLS = ['#8fb3cf', '#a8c2d6', '#7c9bb5', '#c8d3dc', '#6f8fa8'];

export class Scenery {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'scenery';
    scene.add(this.group);
    this.mat = lambert('#ffffff', { vertexColors: true });
    this.geo = { pine: pineGeometry(), round: roundTreeGeometry(), house: houseGeometry(), block: blockGeometry() };
    this.cells = new Map(); // chunk key -> { level, group }
    this.density = 1;
    this.cloudMeshes = [];
    this.turbines = [];
    this._m4 = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._c = new THREE.Color();
    this._n = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
  }

  onAirport(x, z, pad) {
    for (const ap of this.world.airports) if (ap.contains(x, z, pad)) return true;
    return false;
  }

  /** ground height for an object, or null where it must not stand */
  spot(x, z, minNy, pad) {
    const t = this.world.terrain;
    const h = t.heightAt(x, z);
    if (h < 2.5) return null;
    if (t.riverAt(x, z) > 0.3) return null;
    if (h < 900 && t.lakeLevelAt(x, z) !== null) return null;
    if (t.normalAt(x, z, this._n).y < minNy) return null;
    if (this.onAirport(x, z, pad)) return null;
    return h;
  }

  // ------------------------------------------------------------ streaming
  buildTrees(density = 1) {
    this.density = density;
    for (const [, c] of this.cells) this.dropCell(c);
    this.cells.clear();
  }
  buildVillages() {}

  dropCell(c) {
    if (!c.group) return;
    this.group.remove(c.group);
    c.group.traverse((o) => { if (o.isInstancedMesh) o.dispose(); });
    c.group = null;
  }

  /** keep chunks near `pos` populated; force = build everything now */
  updateFocus(pos, force) {
    const want = new Map();
    const ci = Math.floor((pos.x + HALF) / CH), cj = Math.floor((pos.z + HALF) / CH);
    const span = Math.ceil(CITY_R / CH) + 1;
    for (let j = cj - span; j <= cj + span; j++) {
      for (let i = ci - span; i <= ci + span; i++) {
        if (i < 0 || j < 0 || i >= NCH || j >= NCH) continue;
        const cx = -HALF + (i + 0.5) * CH, cz = -HALF + (j + 0.5) * CH;
        const d = Math.hypot(Math.max(0, Math.abs(pos.x - cx) - CH / 2), Math.max(0, Math.abs(pos.z - cz) - CH / 2));
        const level = d < TREE_R ? 2 : d < CITY_R ? 1 : 0;
        if (level) want.set(i + ',' + j, { i, j, level });
      }
    }
    for (const [k, c] of this.cells) {
      const w = want.get(k);
      // hysteresis: keep a chunk until it is clearly out of range
      if (!w) {
        const cx = -HALF + (c.i + 0.5) * CH, cz = -HALF + (c.j + 0.5) * CH;
        const d = Math.hypot(Math.max(0, Math.abs(pos.x - cx) - CH / 2), Math.max(0, Math.abs(pos.z - cz) - CH / 2));
        if (d > CITY_R + 3000) { this.dropCell(c); this.cells.delete(k); }
      }
    }
    // build closest first, one per frame (all at once when forced)
    const todo = [];
    for (const [k, w] of want) {
      const c = this.cells.get(k);
      if (!c || c.level < w.level) todo.push([k, w]);
    }
    todo.sort((a, b) => b[1].level - a[1].level || Math.hypot(a[1].i - ci, a[1].j - cj) - Math.hypot(b[1].i - ci, b[1].j - cj));
    let budget = force ? Infinity : 1;
    for (const [k, w] of todo) {
      if (budget-- <= 0) break;
      const old = this.cells.get(k);
      if (old) this.dropCell(old);
      const c = { i: w.i, j: w.j, level: w.level, group: this.buildCell(w.i, w.j, w.level) };
      this.cells.set(k, c);
    }
  }

  /** one chunk: level 1 = tall city buildings only, level 2 = everything */
  buildCell(i, j, level) {
    const t = this.world.terrain;
    const x0 = -HALF + i * CH, z0 = -HALF + j * CH;
    const rand = mulberry32(i * 7919 + j * 104729 + 17);
    const g = new THREE.Group();
    g.name = `scenery-${i}-${j}`;
    const lists = { pine: [], round: [], house: [], block: [] };

    // cities: walk a jittered grid inside the urban area
    const cities = t.cities.filter((c) => c.x + c.r * 1.3 > x0 && c.x - c.r * 1.3 < x0 + CH && c.z + c.r * 1.3 > z0 && c.z - c.r * 1.3 < z0 + CH);
    if (cities.length) {
      const step = 46;
      for (let z = z0 + step / 2; z < z0 + CH; z += step) {
        for (let x = x0 + step / 2; x < x0 + CH; x += step) {
          const r1 = rand(), r2 = rand(), r3 = rand(), r4 = rand();
          const u0 = t.urbanAt(x, z);
          if (u0 < 0.25) continue;
          const u = u0 + t.nA(x / 900, z / 900) * 0.18;
          if (u < 0.42) continue;
          // nearest city decides the skyline
          let city = cities[0], best = Infinity;
          for (const c of cities) { const d = Math.hypot(x - c.x, z - c.z) / c.r; if (d < best) { best = d; city = c; } }
          const core = Math.max(0, 1 - best / 0.75); // 1 in the centre
          let hgt = 7 + r3 * 9 + core * (8 + city.sky * 7) * (0.5 + r4);
          if (city.sky >= 2 && core > 0.6 && r4 > 0.86) hgt = 45 + r3 * (city.sky >= 3 ? 150 : 70); // towers
          const tall = hgt > 26;
          if (level < 2 && !tall) continue;
          if (u < 0.62) { // suburb: houses
            if (level < 2 || r1 > 0.75) continue;
            const px = x + (r2 - 0.5) * 20, pz = z + (r3 - 0.5) * 20;
            const h = this.spot(px, pz, 0.9, 80);
            if (h === null) continue;
            lists.house.push([px, h, pz, 7 + r4 * 4, r1]);
            continue;
          }
          const px = x + (r1 - 0.5) * 8, pz = z + (r2 - 0.5) * 8;
          const h = this.spot(px, pz, 0.86, 80);
          if (h === null) continue;
          const w = tall ? 22 + r1 * 16 : 24 + r2 * 16, d = tall ? 22 + r2 * 16 : 18 + r1 * 20;
          const col = tall ? TOWER_COLS[Math.floor(r1 * TOWER_COLS.length)] : BLOCK_COLS[Math.floor(r4 * BLOCK_COLS.length)];
          lists.block.push([px, h - 1.5, pz, w, hgt + 1.5, d, r3 * 0.25, col]);
        }
      }
    }

    if (level >= 2) {
      // forests: sample a grid, keep points that the terrain paints as forest
      const dens = this.density;
      if (dens > 0) {
        const step = 95 / Math.sqrt(dens);
        for (let z = z0; z < z0 + CH; z += step) {
          for (let x = x0; x < x0 + CH; x += step) {
            const r1 = rand(), r2 = rand(), r3 = rand();
            const px = x + r1 * step, pz = z + r2 * step;
            const hb = t.baseAt(px, pz);
            if (hb < 6 || hb > 1800) continue;
            if (!t.isForest(px, pz, hb + 10)) { if (r3 > 0.012) continue; } // lone trees in the fields
            const h = this.spot(px, pz, 0.72, 60);
            if (h === null || !(h > 8)) continue;
            const conifer = h > 600 || t.roughAt(px, pz) > 0.35 || r3 < 0.35;
            (conifer ? lists.pine : lists.round).push([px, h, pz, conifer ? 10 + r3 * 10 : 8 + r3 * 6, r1]);
          }
        }
      }
      // villages: a few clusters of houses on flat open land
      const nv = 2 + Math.floor(rand() * 4);
      for (let v = 0; v < nv; v++) {
        const vx = x0 + 600 + rand() * (CH - 1200), vz = z0 + 600 + rand() * (CH - 1200);
        const hb = t.baseAt(vx, vz);
        if (hb < 4 || hb > 1300 || t.urbanAt(vx, vz) > 0.2 || t.isForest(vx, vz, hb + 10)) continue;
        const count = 10 + Math.floor(rand() * 30);
        for (let k = 0; k < count * 2 && k < 90; k++) {
          const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * (110 + count * 5);
          const px = vx + Math.cos(a) * rr, pz = vz + Math.sin(a) * rr;
          const h = this.spot(px, pz, 0.92, 80);
          if (h === null) continue;
          lists.house.push([px, h, pz, 7 + rand() * 5, rand()]);
        }
        if (rand() < 0.7) lists.block.push([vx, t.heightAt(vx, vz) - 1.5, vz, 9, 26, 9, 0, '#e9e3d6']); // church tower
      }
    }

    const m4 = this._m4, q = this._q, s = this._s, p = this._p, col = this._c, up = this._up;
    const inst = (geo, list, fill) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(geo, this.mat, list.length);
      list.forEach((e, k) => { fill(e); im.setMatrixAt(k, m4.compose(p, q, s)); im.setColorAt(k, col); });
      im.computeBoundingSphere();
      im.computeBoundingBox?.();
      g.add(im);
    };
    inst(this.geo.pine, lists.pine, ([x, h, z, sc, r]) => {
      q.setFromAxisAngle(up, r * 6.28); p.set(x, h - 0.6, z); s.set(sc * (0.85 + r * 0.3), sc, sc * (0.85 + r * 0.3));
      col.setHSL(0, 0, 0.86 + r * 0.24);
    });
    inst(this.geo.round, lists.round, ([x, h, z, sc, r]) => {
      q.setFromAxisAngle(up, r * 6.28); p.set(x, h - 0.6, z); s.set(sc * (0.85 + r * 0.3), sc, sc * (0.85 + r * 0.3));
      col.setHSL(0, 0, 0.86 + r * 0.24);
    });
    inst(this.geo.house, lists.house, ([x, h, z, sc, r]) => {
      q.setFromAxisAngle(up, Math.floor(r * 4) * (Math.PI / 2) + r * 0.3); p.set(x, h - 0.8, z); s.set(sc, sc * (0.9 + r * 0.4), sc);
      col.setHSL(0.08, 0.25, 0.88 + r * 0.12);
    });
    inst(this.geo.block, lists.block, ([x, h, z, w, hh, d, rot, c]) => {
      q.setFromAxisAngle(up, rot); p.set(x, h, z); s.set(w, hh, d);
      col.set(c);
    });
    this.group.add(g);
    return g;
  }

  // ------------------------------------------------------------ fixed objects
  buildLandmarks() {
    const t = this.world.terrain;
    const mg = new Merger();
    const ground = (x, z) => t.heightAt(x, z);
    for (const lm of LANDMARKS) {
      const { x, z } = ll(lm.lon, lm.lat);
      if (lm.type === 'summit') continue;
      const y = ground(x, z) - 1;
      const at = (geo, color, dx, dy, dz, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => mg.addAt(geo, color, x + dx, y + dy, z + dz, rx, ry, rz, sx, sy, sz);
      switch (lm.type) {
        case 'tvtower': {
          const H = lm.h, B = lm.ballAt;
          at(new THREE.CylinderGeometry(4, 9, B, 10), '#e9e6e1', 0, B / 2, 0);
          at(new THREE.IcosahedronGeometry(lm.ball / 2, 1), '#c9ced6', 0, B + lm.ball * 0.35, 0);
          at(new THREE.CylinderGeometry(lm.ball * 0.52, lm.ball * 0.52, 3, 12), '#5e7f9e', 0, B + lm.ball * 0.35, 0);
          at(new THREE.CylinderGeometry(1.6, 2.5, H - B - lm.ball * 0.6, 8), '#d64b3a', 0, (H + B + lm.ball * 0.6) / 2, 0);
          break;
        }
        case 'cathedral': {
          const H = lm.h;
          at(new THREE.BoxGeometry(40, 42, 130), '#8c8478', 0, 21, 25);
          at(new THREE.CylinderGeometry(0.1, 20, 30, 4, 1), '#5f6a6e', 0, 57, 25, 0, Math.PI / 4, 0, 1, 1, 3.2);
          for (const sx of [-14, 14]) {
            at(new THREE.BoxGeometry(18, H * 0.62, 18), '#8a8276', sx, H * 0.31, -40);
            if (lm.domes) at(new THREE.SphereGeometry(9.5, 8, 6), '#4d7a52', sx, H * 0.62 + 5, -40, 0, 0, 0, 1, 1.4, 1);
            else at(new THREE.ConeGeometry(10, H * 0.38, 8), '#7d766b', sx, H * 0.62 + H * 0.19, -40);
          }
          break;
        }
        case 'dome':
          at(new THREE.BoxGeometry(45, 30, 45), '#d8cdb5', 0, 15, 0);
          at(new THREE.CylinderGeometry(17, 20, 22, 12), '#d8cdb5', 0, 41, 0);
          at(new THREE.SphereGeometry(18, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), '#cfc3a8', 0, 52, 0, 0, 0, 0, 1, 1.4, 1);
          at(new THREE.CylinderGeometry(2.5, 3.5, 12, 8), '#cfc3a8', 0, 82, 0);
          break;
        case 'elbphilharmonie':
          at(new THREE.BoxGeometry(110, 37, 36), '#8a5a44', 0, 18.5, 0);
          for (let k = 0; k < 6; k++) at(new THREE.BoxGeometry(110 - k * 4, 9, 36 - k * 1.5), k % 2 ? '#a9c9de' : '#cfe2ee', 0, 41 + k * 9 - (k > 3 ? (k - 3) * 6 : 0), 0, 0, 0, Math.sin(k) * 0.04);
          for (const sx of [-40, -10, 20, 45]) at(new THREE.ConeGeometry(14, 22, 4), '#e5eef4', sx, 98 - Math.abs(sx) * 0.25, 0, 0, Math.PI / 4, 0, 1, 1, 0.9);
          break;
        case 'gate':
          for (let k = 0; k < 6; k++) at(new THREE.BoxGeometry(2.2, 15, 8), '#d9ccae', -15 + k * 6, 7.5, 0);
          at(new THREE.BoxGeometry(65.5, 5, 11), '#d9ccae', 0, 17.5, 0);
          at(new THREE.BoxGeometry(14, 3, 5), '#4f7a5e', 0, 21.5, 0);
          for (const sx of [-26, 26]) at(new THREE.BoxGeometry(12, 13, 18), '#d9ccae', sx, 6.5, 0);
          break;
        case 'castle':
          at(new THREE.BoxGeometry(60, 26, 22), '#efeae0', 0, 13, 0);
          for (const [dx, dz, hh, r] of [[-30, -8, 65, 6], [26, 8, 48, 5], [-5, 14, 40, 4], [14, -12, 52, 4.5]]) {
            at(new THREE.CylinderGeometry(r, r, hh, 10), '#efeae0', dx, hh / 2, dz);
            at(new THREE.ConeGeometry(r * 1.25, r * 2.8, 10), '#5c7590', dx, hh + r * 1.4, dz);
          }
          at(new THREE.CylinderGeometry(0.1, 14, 14, 4), '#5c7590', 0, 33, 0, 0, Math.PI / 4, 0, 2.6, 1, 1);
          break;
        case 'skyline': {
          // Frankfurt banking district
          const towers = [[0, 0, 259, 30, '#7b9db8'], [60, 40, 200, 26, '#9eb6c9'], [-70, 30, 186, 34, '#6f8aa3'], [40, -70, 170, 28, '#a6bdcf'],
            [-40, -60, 157, 24, '#8aa6bd'], [110, -20, 148, 26, '#c3cfd8'], [-120, -30, 130, 30, '#7c96ad'], [150, 60, 120, 24, '#a2b6c6'],
            [-30, 110, 142, 22, '#c4d0da'], [90, 120, 115, 26, '#8aa0b4']];
          for (const [dx, dz, hh, w, c] of towers) {
            at(new THREE.BoxGeometry(w, hh, w), c, dx, hh / 2, dz, 0, (dx % 7) * 0.05, 0);
            at(new THREE.BoxGeometry(w * 0.7, 6, w * 0.7), '#e8edf1', dx, hh + 3, dz, 0, (dx % 7) * 0.05, 0);
          }
          at(new THREE.ConeGeometry(17, 40, 4), '#9fb6c8', 60, 220, 40, 0, Math.PI / 4, 0);
          break;
        }
        default: break;
      }
    }
    // lighthouses
    for (const [lon, lat] of [[8.6464, 54.3714], [13.4319, 54.6797], [8.2717, 54.9997]]) {
      const { x, z } = ll(lon, lat);
      const h = ground(x, z);
      if (h < 0.5) continue;
      for (let k = 0; k < 6; k++) mg.addAt(new THREE.CylinderGeometry(2.6 - (k + 1) * 0.15, 2.6 - k * 0.15, 4, 10), k % 2 ? '#f5f5f5' : '#d8453c', x, h - 1 + 2 + k * 4, z);
      mg.addAt(new THREE.CylinderGeometry(2.4, 2.4, 0.5, 10), '#333', x, h - 1 + 24.25, z);
      mg.addAt(new THREE.CylinderGeometry(1.4, 1.4, 2.5, 10), '#ffe9a0', x, h - 1 + 25.75, z);
      mg.addAt(new THREE.ConeGeometry(2.0, 2.2, 10), '#d8453c', x, h - 1 + 28.1, z);
    }
    const lmMesh = mg.mesh(this.mat);
    lmMesh.name = 'landmarks';
    lmMesh.castShadow = true;
    this.group.add(lmMesh);

    this.buildWindFarms();
    this.buildBoats();
  }

  buildWindFarms() {
    const rand = mulberry32(99);
    const t = this.world.terrain;
    const towerMat = lambert('#f4f4f4');
    // wind farms in the flat north (real hotspots: Dithmarschen, Ostfriesland, Uckermark, Brandenburg)
    const farms = [[8.95, 54.12], [7.45, 53.45], [13.85, 53.25], [12.9, 52.9], [11.4, 53.0], [9.3, 52.9], [11.9, 51.9]];
    for (const [lon, lat] of farms) {
      const c = ll(lon, lat);
      let placed = 0;
      for (let k = 0; k < 60 && placed < 7; k++) {
        const x = c.x + (rand() - 0.5) * 2600, z = c.z + (rand() - 0.5) * 2600;
        const h = this.spot(x, z, 0.95, 800);
        if (h === null || t.urbanAt(x, z) > 0.2 || t.isForest(x, z, h)) continue;
        const g = new THREE.Group();
        g.position.set(x, h - 1, z);
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 80, 8), towerMat);
        tower.position.y = 40;
        g.add(tower);
        const nac = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 7), towerMat);
        nac.position.set(0, 80, 0);
        g.add(nac);
        const rotor = new THREE.Group();
        rotor.position.set(0, 80, -4);
        const bm = new Merger();
        for (let b = 0; b < 3; b++) {
          const blade = new THREE.BoxGeometry(1.6, 34, 0.4);
          blade.translate(0, 18, 0);
          blade.rotateZ((b * Math.PI * 2) / 3);
          bm.add(blade, '#f7f7f7');
        }
        bm.addAt(new THREE.ConeGeometry(1.6, 3, 8), '#e6e6e6', 0, 0, -1.2, -Math.PI / 2, 0, 0);
        rotor.add(bm.mesh(this.mat));
        g.add(rotor);
        g.rotation.y = -0.6;
        this.group.add(g);
        this.turbines.push({ rotor, speed: 0.6 + rand() * 0.4 });
        placed++;
      }
    }
  }

  buildBoats() {
    const rand = mulberry32(31);
    const t = this.world.terrain;
    const mg = new Merger();
    // North Sea, Baltic, Bodensee, Chiemsee, Müritz
    const areas = [[7.6, 54.2, 9000, 18], [10.9, 54.45, 9000, 14], [12.5, 54.5, 9000, 10], [9.35, 47.6, 3500, 8], [12.45, 47.87, 1500, 4], [12.65, 53.45, 1500, 3]];
    for (const [lon, lat, R, n] of areas) {
      const c = ll(lon, lat);
      let boats = 0;
      for (let i = 0; i < 200 && boats < n; i++) {
        const x = c.x + (rand() - 0.5) * 2 * R, z = c.z + (rand() - 0.5) * 2 * R;
        const lvl = t.lakeLevelAt(x, z);
        let y;
        if (lvl !== null) y = lvl;
        else if (t.heightAt(x, z) < -3) y = 0;
        else continue;
        const ry = rand() * Math.PI * 2;
        const big = lvl === null && rand() < 0.3;
        const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y + 0.3, z);
        if (big) { // small freighter
          mg.add(new THREE.BoxGeometry(9, 4, 60), '#7d2f2a', m);
          mg.add(new THREE.BoxGeometry(8, 5, 10).translate(0, 4.5, 22), '#f1f1f1', m);
          mg.add(new THREE.BoxGeometry(7.5, 3, 34).translate(0, 3.2, -6), ['#2f6fa8', '#d07a2b', '#3c8c5a'][Math.floor(rand() * 3)], m);
        } else {
          mg.add(new THREE.BoxGeometry(2.4, 1.2, 8), '#f2efe6', m);
          const sail = new THREE.ConeGeometry(2.2, 9, 3);
          sail.scale(0.15, 1, 1);
          sail.translate(0, 5.5, 0);
          mg.add(sail, '#ffffff', m);
        }
        boats++;
      }
    }
    const mesh = mg.mesh(this.mat);
    mesh.name = 'boats';
    this.group.add(mesh);
  }

  /** clouds: one 40 km tile of clouds, drawn 3 x 3 times around the camera */
  buildClouds(coverage = 'few', seed = 5) {
    for (const m of this.cloudMeshes) this.group.remove(m);
    if (this.cloudGeo) this.cloudGeo.dispose();
    this.cloudMeshes = [];
    this.cloudGeo = null;
    const rand = mulberry32(seed);
    const count = coverage === 'none' ? 0 : coverage === 'few' ? 60 : 165;
    if (!count) return;
    const base = coverage === 'few' ? 1500 : 1050;
    const m = new Merger();
    for (let i = 0; i < count; i++) {
      const cx = (rand() - 0.5) * CLOUD_TILE * 0.94, cz = (rand() - 0.5) * CLOUD_TILE * 0.94;
      const cy = base + rand() * 500;
      const blobs = 4 + Math.floor(rand() * 5);
      const size = 120 + rand() * 220;
      for (let b = 0; b < blobs; b++) {
        const sx = size * (0.6 + rand() * 0.6);
        const sy = sx * (0.42 + rand() * 0.2);
        m.addAt(new THREE.IcosahedronGeometry(1, 1), b % 3 === 0 ? '#f3f6fa' : '#ffffff', cx + (rand() - 0.5) * size * 2.2, cy + rand() * size * 0.25, cz + (rand() - 0.5) * size * 1.4,
          0, rand() * 3, 0, sx, sy, sx * (0.8 + rand() * 0.4));
      }
    }
    this.cloudGeo = m.geometry();
    this.cloudGeo.computeBoundingSphere();
    const mat = this.cloudMat || (this.cloudMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: new THREE.Color('#9aa3ad') }));
    for (let k = 0; k < 9; k++) {
      const mesh = new THREE.Mesh(this.cloudGeo, mat);
      mesh.name = 'clouds';
      this.cloudMeshes.push(mesh);
      this.group.add(mesh);
    }
    this.placeClouds(this._cloudFocus || { x: 0, z: 0 });
  }

  placeClouds(f) {
    this._cloudFocus = { x: f.x, z: f.z };
    const ti = Math.round(f.x / CLOUD_TILE), tj = Math.round(f.z / CLOUD_TILE);
    let k = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const m = this.cloudMeshes[k++];
      if (m) m.position.set((ti + di) * CLOUD_TILE, 0, (tj + dj) * CLOUD_TILE);
    }
  }

  update(dt, time, focus) {
    for (const t of this.turbines) t.rotor.rotation.z += dt * t.speed;
    if (focus && this.cloudMeshes.length) this.placeClouds(focus);
  }
}

export { paint };
