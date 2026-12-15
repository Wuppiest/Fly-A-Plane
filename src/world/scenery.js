// Scenery: forests, villages, farms, industry, wind turbines and city
// buildings are generated per 8 km terrain chunk around the camera
// (deterministic per chunk, so they always look the same); landmarks and
// boats are placed once at their real spots.
import * as THREE from 'three';
import { SNOW, snowify } from './snow.js';
import { Merger, lambert, paint } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';
import { HALF, CELL } from './dims.js';
import { CHUNK_CELLS } from './terrainChunks.js';
import { ObstacleLayer, recordMerger } from './obstacles.js';

const CH = CHUNK_CELLS * CELL; // 8 km
const TREE_R = 7500; // trees and houses around the camera
const CITY_R = 24000; // tall buildings and wind turbines are visible further out
const DETAIL_R = 5600; // small things (trees, houses) only in the quarter chunks near the camera
const CLOUD_TILE = 40000;
const HUB = 105; // wind turbine hub height

/** box without its bottom face (never seen, saves triangles) */
function openBox(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
  const keep = (a) => { const arr = a.array, n = a.itemSize, out = []; for (let v = 0; v < a.count; v++) if (v < 18 || v >= 24) for (let k = 0; k < n; k++) out.push(arr[v * n + k]); return new THREE.BufferAttribute(new Float32Array(out), n); };
  const r = new THREE.BufferGeometry();
  r.setAttribute('position', keep(g.attributes.position));
  r.setAttribute('normal', keep(g.attributes.normal));
  return r;
}
/** gable roof: two slopes and two gable ends, base at y = 0 (no hidden bottom face) */
function prism(w, h, d) {
  const x = w / 2, z = d / 2;
  const v = [
    -x, 0, z, x, 0, z, 0, h, z, // front gable
    x, 0, -z, -x, 0, -z, 0, h, -z, // back gable
    -x, 0, -z, -x, 0, z, 0, h, z, -x, 0, -z, 0, h, z, 0, h, -z, // left slope
    x, 0, z, x, 0, -z, 0, h, -z, x, 0, z, 0, h, -z, 0, h, z, // right slope
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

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
  m.add(openBox(1, 0.7, 1.3).translate(0, 0.35, 0), '#f3eee3');
  m.add(prism(1.08, 0.55, 1.4).translate(0, 0.7, 0), '#b8584a');
  return m.geometry();
}

/** unit block (1 x 1 x 1, base at y = 0) with a roof cap */
function blockGeometry() {
  const m = new Merger();
  m.add(openBox(1, 1, 1).translate(0, 0.5, 0), '#ffffff');
  m.add(openBox(0.86, 0.04, 0.86).translate(0, 1.02, 0), '#8d939a'); // roof cap (sits on top, never coplanar)
  return m.geometry();
}

/** village church: nave with a steep roof and a west tower with a spire (real size) */
function churchGeometry() {
  const m = new Merger();
  m.add(openBox(11, 9, 24).translate(0, 4.5, 3), '#efe9dc');
  m.add(prism(11.8, 6.5, 25).translate(0, 9, 3), '#9c4a3e');
  m.add(openBox(7, 24, 7).translate(0, 12, -11.5), '#ebe4d6');
  m.addAt(new THREE.ConeGeometry(5.2, 15, 4), '#4f5d6b', 0, 24 + 7.5, -11.5, 0, Math.PI / 4, 0);
  m.add(new THREE.CylinderGeometry(0.15, 0.15, 3, 4).translate(0, 40.5, -11.5), '#c9a43a');
  return m.geometry();
}

/** farmstead: house, big barn and a silo (real size) */
function farmGeometry() {
  const m = new Merger();
  m.add(openBox(9, 6, 12).translate(-10, 3, 0), '#f1ebdd');
  m.add(prism(9.8, 4.5, 12.8).translate(-10, 6, 0), '#a8503f');
  m.add(openBox(14, 7, 28).translate(6, 3.5, 4), '#c9b79a');
  m.add(prism(15, 5, 28.8).translate(6, 7, 4), '#6f6a66');
  m.add(new THREE.CylinderGeometry(3, 3, 13, 8, 1, true).translate(-9, 6.5, 14), '#d9dcdf');
  m.add(new THREE.ConeGeometry(3.3, 2.4, 8).translate(-9, 14.2, 14), '#9ea3a8');
  return m.geometry();
}

function towerGeometry() {
  const m = new Merger();
  m.add(new THREE.CylinderGeometry(1.4, 2.6, HUB, 8, 1, true).translate(0, HUB / 2, 0), '#f3f4f5');
  m.add(openBox(3.4, 3.6, 10).translate(0, HUB + 0.6, 1.5), '#eceef0');
  return m.geometry();
}
function rotorGeometry() {
  const m = new Merger();
  for (let b = 0; b < 3; b++) {
    const blade = new THREE.BoxGeometry(2.2, 46, 0.5);
    blade.translate(0, 24, 0);
    blade.scale(1, 1, 1);
    blade.rotateZ((b * Math.PI * 2) / 3);
    m.add(blade, '#f7f7f7');
  }
  m.addAt(new THREE.ConeGeometry(2.0, 3.6, 8), '#e6e6e6', 0, 0, -1.4, -Math.PI / 2, 0, 0);
  return m.geometry();
}
function panelGeometry() {
  const m = new Merger();
  m.add(new THREE.BoxGeometry(1, 0.15, 3.6).rotateX(-0.45).translate(0, 1.4, 0), '#2c3f63');
  m.add(new THREE.BoxGeometry(1, 1.4, 0.15).translate(0, 0.7, 0.9), '#9a9da1');
  return m.geometry();
}

const BLOCK_COLS = ['#e8e4dc', '#d9d4c8', '#c9ced3', '#efe9dd', '#bfc6cc', '#d8cbb8', '#a9b4bf'];
const TOWER_COLS = ['#8fb3cf', '#a8c2d6', '#7c9bb5', '#c8d3dc', '#6f8fa8'];
const HALL_COLS = ['#d9dcdf', '#c3c8cd', '#b9c4cf', '#e2ded6', '#a7b1ba', '#c9cfc4'];

export class Scenery {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'scenery';
    scene.add(this.group);
    this.mat = snowify(lambert('#ffffff', { vertexColors: true }), 0.3, 0.55);
    this.geo = {
      pine: pineGeometry(), round: roundTreeGeometry(), house: houseGeometry(), block: blockGeometry(), church: churchGeometry(),
      farm: farmGeometry(), tower: towerGeometry(), rotor: rotorGeometry(), panel: panelGeometry(),
    };
    this.cells = new Map(); // chunk key -> { level, group }
    this.density = 1;
    this.cloudMeshes = [];
    this.rotors = new Set(); // per chunk: { mesh, list }
    this.windYaw = -(240 * Math.PI) / 180;
    this._m4 = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._q2 = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._c = new THREE.Color();
    this._n = new THREE.Vector3();
    this._up = new THREE.Vector3(0, 1, 0);
    this._zAxis = new THREE.Vector3(0, 0, 1);
    this._lm = [];
  }

  onAirport(x, z, pad) {
    for (const ap of this.world.airports) if (ap.contains(x, z, pad)) return true;
    return false;
  }

  /** ground height for an object, or null where it must not stand */
  spot(x, z, minNy, pad, roadPad = 0) {
    const t = this.world.terrain;
    const h = t.heightAt(x, z);
    if (h < 2.5) return null;
    if (t.riverAt(x, z) > 0.3) return null;
    if (h < 900 && t.lakeLevelAt(x, z) !== null) return null;
    if (t.normalAt(x, z, this._n).y < minNy) return null;
    if (this.onAirport(x, z, pad)) return null;
    if (roadPad && this.world.roadNet.nearRoad(x, z, roadPad)) return null;
    for (const lm of this._lm) if ((x - lm.x) ** 2 + (z - lm.z) ** 2 < lm.r2) return null; // keep landmarks free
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
    if (c.rotors) this.rotors.delete(c.rotors);
    if (c.obstacles && this.world.obstacles) this.world.obstacles.removeLayer(c.obstacles);
    c.obstacles = null;
    c.group = null;
  }

  /** keep chunks near `pos` populated; force = build everything now */
  updateFocus(pos, force) {
    const want = new Map(), NCH = Math.round((HALF * 2) / CH);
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
      const c = { i: w.i, j: w.j, level: w.level };
      this.buildCell(c);
      this.cells.set(k, c);
    }
  }

  /** one chunk: level 1 = tall buildings and wind turbines, level 2 = everything */
  buildCell(cell) {
    const { i, j, level } = cell;
    const world = this.world, t = world.terrain, roads = world.roadNet, vill = world.villages;
    const x0 = -HALF + i * CH, z0 = -HALF + j * CH;
    const rand = mulberry32(i * 7919 + j * 104729 + 17);
    const rand2 = mulberry32(i * 3571 + j * 7121 + 5); // independent of the level (turbines)
    const g = new THREE.Group();
    g.name = `scenery-${i}-${j}`;
    const LR = { powerplant: 300, port: 560, arena: 170, skyline: 230, reichstag: 120, monument: 90, elbphilharmonie: 90, cathedral: 110, castle: 90 };
    this._lm = world.def.landmarks.map((lm) => ({ x: lm.x, z: lm.z, r2: (LR[lm.type] || 60) ** 2 }))
      .filter((lm) => lm.x > x0 - 600 && lm.x < x0 + CH + 600 && lm.z > z0 - 600 && lm.z < z0 + CH + 600);
    const L = { pine: [], round: [], house: [], block: [], tall: [], church: [], farm: [], tower: [], panel: [] };

    // ---- wind farms (visible from far away)
    const dens = world.def.turbines(x0 + CH / 2, z0 + CH / 2);
    const nFarms = Math.floor(dens * 3.2 + rand2() * dens * 2);
    for (let f = 0; f < nFarms; f++) {
      const fx = x0 + 500 + rand2() * (CH - 1000), fz = z0 + 500 + rand2() * (CH - 1000);
      const n = 3 + Math.floor(rand2() * 7), ang = rand2() * Math.PI;
      for (let k = 0; k < n; k++) {
        const row = k % 3, col = Math.floor(k / 3);
        const x = fx + Math.cos(ang) * row * 420 + Math.sin(ang) * col * 480 + (rand2() - 0.5) * 120;
        const z = fz + Math.sin(ang) * row * 420 - Math.cos(ang) * col * 480 + (rand2() - 0.5) * 120;
        const h = this.spot(x, z, 0.94, 2600, 70);
        if (h === null || t.urbanAt(x, z) > 0.12 || vill.at(x, z) > 0) continue;
        L.tower.push([x, h, z, rand2()]);
      }
    }

    // ---- cities: walk a jittered grid inside the urban area
    const cities = t.cities.filter((c) => c.x + c.r * 1.3 > x0 && c.x - c.r * 1.3 < x0 + CH && c.z + c.r * 1.3 > z0 && c.z - c.r * 1.3 < z0 + CH);
    const urbanHere = t.urbanAt(x0 + CH / 2, z0 + CH / 2) > 0 || cities.length || this.anyUrban(x0, z0);
    if (urbanHere) {
      const step = 46;
      for (let z = z0 + step / 2; z < z0 + CH; z += step) {
        for (let x = x0 + step / 2; x < x0 + CH; x += step) {
          const r1 = rand(), r2 = rand(), r3 = rand(), r4 = rand();
          const u0 = t.urbanAt(x, z);
          if (u0 < 0.25) continue;
          const u = u0 + t.nA(x / 900, z / 900) * 0.18;
          if (u < 0.42) continue;
          // nearest city decides the skyline
          let city = null, best = Infinity;
          for (const c of cities) { const d = Math.hypot(x - c.x, z - c.z) / c.r; if (d < best) { best = d; city = c; } }
          const core = city ? Math.max(0, 1 - best / 0.75) : 0; // 1 in the centre
          const sky = city ? city.sky : 0;
          const industry = t.nB(x / 1700 + 9, z / 1700 - 4) > 0.42 && core < 0.4;
          if (industry) { // business park: big flat halls on a coarse grid
            if (level < 2 || (Math.round((x - x0) / step) % 2) || (Math.round((z - z0) / step) % 2) || r1 > 0.8) continue;
            const px = x + (r2 - 0.5) * 20, pz = z + (r3 - 0.5) * 20;
            const h = this.spot(px, pz, 0.92, 80, 30);
            if (h === null) continue;
            lists_hall(L, px, h, pz, r1, r2, r3, r4);
            continue;
          }
          let hgt = 7 + r3 * 9 + core * (8 + sky * 7) * (0.5 + r4);
          if (sky >= 2 && core > 0.6 && r4 > 0.86) hgt = 45 + r3 * (sky >= 3 ? 150 : 70); // towers
          const tall = hgt > 26;
          if (level < 2 && !tall) continue;
          if (u < 0.62 || !city) { // suburb / small town: houses
            if (level < 2 || r1 > (city ? 0.42 : 0.3)) continue; // keep 42 % / 30 % of the plots
            const px = x + (r2 - 0.5) * 20, pz = z + (r3 - 0.5) * 20;
            const h = this.spot(px, pz, 0.9, 80, 9);
            if (h === null) continue;
            L.house.push([px, h, pz, 7 + r4 * 4, r1]);
            continue;
          }
          const px = x + (r1 - 0.5) * 8, pz = z + (r2 - 0.5) * 8;
          const h = this.spot(px, pz, 0.86, 80, 22);
          if (h === null) continue;
          const w = tall ? 22 + r1 * 16 : 24 + r2 * 16, d = tall ? 22 + r2 * 16 : 18 + r1 * 20;
          const col = tall ? TOWER_COLS[Math.floor(r1 * TOWER_COLS.length)] : BLOCK_COLS[Math.floor(r4 * BLOCK_COLS.length)];
          (tall ? L.tall : L.block).push([px, h - 1.5, pz, w, hgt + 1.5, d, r3 * 0.25, col]);
        }
      }
    }

    if (level >= 2) {
      // ---- villages: houses around the centre, a church, sometimes a few blocks
      for (const v of vill.sitesIn(x0, z0, x0 + CH, z0 + CH)) {
        const vr = mulberry32(v.id & 0x7fffffff);
        const count = Math.round((v.r * v.r) / 900);
        let placed = 0;
        for (let k = 0; k < count * 3 && placed < count; k++) {
          const a = vr() * Math.PI * 2, rr = Math.sqrt(vr()) * v.r;
          const px = v.x + Math.cos(a) * rr, pz = v.z + Math.sin(a) * rr;
          const h = this.spot(px, pz, 0.9, 80, 7);
          if (h === null) continue;
          const sc = 7.5 + vr() * 4;
          L.house.push([px, h, pz, sc, ((v.rot / (Math.PI / 2)) + (vr() < 0.5 ? 0 : 1)) % 4 / 4 + vr() * 0.02]);
          placed++;
        }
        if (v.big) {
          for (let k = 0; k < 12; k++) {
            const a = vr() * Math.PI * 2, rr = Math.sqrt(vr()) * v.r * 0.45;
            const px = v.x + Math.cos(a) * rr, pz = v.z + Math.sin(a) * rr;
            const h = this.spot(px, pz, 0.92, 80, 12);
            if (h !== null) L.block.push([px, h - 1.5, pz, 14 + vr() * 10, 10 + vr() * 6, 16 + vr() * 10, v.rot, BLOCK_COLS[Math.floor(vr() * 4)]]);
          }
        }
        for (let k = 0; k < 8; k++) { // the church near the centre
          const px = v.x + (vr() - 0.5) * v.r * 0.6, pz = v.z + (vr() - 0.5) * v.r * 0.6;
          const h = this.spot(px, pz, 0.93, 80, 20);
          if (h === null) continue;
          L.church.push([px, h, pz, v.rot + (vr() < 0.5 ? 0 : Math.PI)]);
          break;
        }
      }
      // ---- forests: sample a grid, keep points that the terrain paints as forest
      const dens = this.density;
      if (dens > 0) {
        const step = 78 / Math.sqrt(dens);
        for (let z = z0; z < z0 + CH; z += step) {
          for (let x = x0; x < x0 + CH; x += step) {
            const r1 = rand(), r2 = rand(), r3 = rand();
            const px = x + r1 * step, pz = z + r2 * step;
            const hb = t.baseAt(px, pz);
            if (hb < 6 || hb > 1800) continue;
            const inForest = t.isForest(px, pz, hb + 10);
            if (!inForest && r3 > 0.012) continue; // lone trees in the fields
            if (vill.at(px, pz) > 0.3) continue;
            const h = this.spot(px, pz, 0.72, 60, 5);
            if (h === null || !(h > 8)) continue;
            const conifer = h > 600 || t.roughAt(px, pz) > 0.35 || r3 < 0.35;
            // forest trees are big, so the canopy looks closed from the air
            const sc = inForest ? (conifer ? 17 + r3 * 11 : 15 + r3 * 8) : conifer ? 10 + r3 * 10 : 9 + r3 * 6;
            (conifer ? L.pine : L.round).push([px, h, pz, sc, r1]);
          }
        }
      }
      // ---- farmsteads in the open fields
      for (let k = 0; k < 40; k++) {
        const px = x0 + rand() * CH, pz = z0 + rand() * CH, ry = rand();
        const hb = t.baseAt(px, pz);
        if (hb < 4 || hb > 1100 || t.urbanAt(px, pz) > 0.1 || t.isForest(px, pz, hb + 10) || vill.at(px, pz) > 0 || t.roughAt(px, pz) > 0.5) continue;
        const h = this.spot(px, pz, 0.95, 150, 25);
        if (h === null) continue;
        L.farm.push([px, h, pz, ry * Math.PI * 2]);
      }
      // ---- a solar park now and then
      if (rand() < 0.45) {
        const cx = x0 + 800 + rand() * (CH - 1600), cz = z0 + 800 + rand() * (CH - 1600), ang = rand() * Math.PI;
        const hb = t.baseAt(cx, cz);
        if (hb > 4 && hb < 700 && t.urbanAt(cx, cz) < 0.1 && !t.isForest(cx, cz, hb + 10) && vill.at(cx, cz) === 0) {
          const rows = 10 + Math.floor(rand() * 14), len = 70 + rand() * 90;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          for (let r = 0; r < rows; r++) {
            for (let s = -len / 2; s < len / 2; s += 10) {
              const px = cx + ca * s - sa * (r * 9 - rows * 4.5), pz = cz + sa * s + ca * (r * 9 - rows * 4.5);
              const h = this.spot(px, pz, 0.96, 300, 8);
              if (h !== null) L.panel.push([px, h, pz, -ang]);
            }
          }
        }
      }
    }

    // ---- instanced meshes
    const m4 = this._m4, q = this._q, sv = this._s, p = this._p, col = this._c, up = this._up;
    // small things go into four quarter groups that are only shown near the camera
    const quads = [0, 1, 2, 3].map((k) => {
      const qg = new THREE.Group();
      qg.userData = { cx: x0 + (k % 2 + 0.5) * (CH / 2), cz: z0 + (Math.floor(k / 2) + 0.5) * (CH / 2) };
      g.add(qg);
      return qg;
    });
    const one = (geo, list, fill, shadow, parent) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, this.mat, list.length);
      list.forEach((e, k) => { fill(e, k); im.setMatrixAt(k, m4.compose(p, q, sv)); im.setColorAt(k, col); e.im = im; e.k = k; });
      im.computeBoundingSphere();
      im.castShadow = shadow;
      parent.add(im);
      return im;
    };
    const inst = (geo, list, fill, shadow = true, split = true) => {
      if (!split) return one(geo, list, fill, shadow, g);
      const parts = [[], [], [], []];
      for (const e of list) parts[(e[0] >= x0 + CH / 2 ? 1 : 0) + (e[2] >= z0 + CH / 2 ? 2 : 0)].push(e);
      parts.forEach((pl, k) => one(geo, pl, fill, shadow, quads[k]));
      return null;
    };
    cell.quads = quads;
    const tree = ([x, h, z, sc, r]) => {
      q.setFromAxisAngle(up, r * 6.28); p.set(x, h - 0.6, z); sv.set(sc * (0.85 + r * 0.3), sc, sc * (0.85 + r * 0.3));
      col.setHSL(0, 0, 0.86 + r * 0.24);
    };
    inst(this.geo.pine, L.pine, tree, false);
    inst(this.geo.round, L.round, tree, false);
    inst(this.geo.house, L.house, ([x, h, z, sc, r]) => {
      q.setFromAxisAngle(up, r * Math.PI * 2); p.set(x, h - 0.8, z); sv.set(sc, sc * (0.9 + (r * 7) % 0.4), sc);
      col.setHSL(0.08, 0.25, 0.88 + ((r * 13) % 1) * 0.12);
    });
    const block = ([x, h, z, w, hh, d, rot, c]) => {
      q.setFromAxisAngle(up, rot); p.set(x, h, z); sv.set(w, hh, d);
      col.set(c);
    };
    inst(this.geo.block, L.block, block);
    inst(this.geo.block, L.tall, block, true, false);
    inst(this.geo.church, L.church, ([x, h, z, ry]) => { q.setFromAxisAngle(up, ry); p.set(x, h - 1.2, z); sv.set(1, 1, 1); col.setRGB(1, 1, 1); });
    inst(this.geo.farm, L.farm, ([x, h, z, ry]) => { q.setFromAxisAngle(up, ry); p.set(x, h - 1.2, z); sv.set(1, 1, 1); col.setHSL(0.08, 0.1, 0.92 + (ry % 0.08)); });
    inst(this.geo.panel, L.panel, ([x, h, z, ry]) => { q.setFromAxisAngle(up, ry); p.set(x, h - 0.3, z); sv.set(10.2, 1, 1); col.setRGB(1, 1, 1); }, false);
    inst(this.geo.tower, L.tower, ([x, h, z]) => { q.setFromAxisAngle(up, this.windYaw); p.set(x, h - 2, z); sv.set(1, 1, 1); col.setRGB(1, 1, 1); }, true, false);
    if (L.tower.length) {
      const rotor = new THREE.InstancedMesh(this.geo.rotor, this.mat, L.tower.length);
      rotor.frustumCulled = false;
      // hub in front of the nacelle (towards the wind)
      const sy = Math.sin(this.windYaw), cy = Math.cos(this.windYaw);
      const list = L.tower.map(([x, h, z, r]) => ({ x: x - 4.5 * sy, y: h - 2 + HUB + 0.6, z: z - 4.5 * cy, phase: r * 6.28, speed: 0.9 + r * 0.5 }));
      cell.rotors = { mesh: rotor, list };
      this.rotors.add(cell.rotors);
      this.spinRotors(cell.rotors, 0);
      g.add(rotor);
    }
    this.group.add(g);
    cell.group = g;
    cell.obstacles = this.obstacleLayerFor(cell, L);
    if (this.world.obstacles) this.world.obstacles.addLayer(cell.obstacles);
    return g;
  }

  /** collision primitives for one chunk (see obstacles.js) */
  obstacleLayerFor(cell, L) {
    const OL = new ObstacleLayer(`cell-${cell.i}-${cell.j}`);
    const rot = (a, ox, oz) => [ox * Math.cos(a) + oz * Math.sin(a), -ox * Math.sin(a) + oz * Math.cos(a)];
    const boxAt = (x, z, a, ox, oz, hx, hz, y0, y1, kind, hard = 1) => {
      const [dx, dz] = rot(a, ox, oz);
      OL.add({ type: 'box', x: x + dx, z: z + dz, y0, y1, hx, hz, c: Math.cos(a), s: Math.sin(a), hard, kind });
    };
    for (const kindList of [L.pine, L.round]) {
      const pine = kindList === L.pine;
      for (const e of kindList) {
        const [x, h, z, sc, r] = e;
        const base = h - 0.6, wsc = sc * (0.85 + r * 0.3);
        const tree = { e, x, y: base, z, sc, r, fell: 0 };
        if (pine) OL.add({ type: 'cone', x, z, y0: base + 0.2 * sc, y1: base + sc, r: 0.42 * wsc, soft: true, hard: 0.16, kind: 'Baum', tree });
        else OL.add({ type: 'sphere', x, y: base + 0.62 * sc, z, r: 0.36 * wsc, soft: true, hard: 0.16, kind: 'Baum', tree });
        OL.add({ type: 'cyl', x, z, y0: base, y1: base + 0.75 * sc, r: 0.35, hard: 0.55, kind: 'Baumstamm', tree });
      }
    }
    for (const [x, h, z, sc, r] of L.house) {
      const a = r * Math.PI * 2;
      boxAt(x, z, a, 0, 0, sc * 0.54, sc * 0.7, h - 0.8, h - 0.8 + sc * (0.9 + (r * 7) % 0.4) * 1.25, 'Haus');
    }
    for (const [x, h, z, w, hh, d, a] of L.block) boxAt(x, z, a, 0, 0, w / 2, d / 2, h, h + hh + 0.2, 'Gebäude');
    for (const [x, h, z, w, hh, d, a] of L.tall) boxAt(x, z, a, 0, 0, w / 2, d / 2, h, h + hh + 6, 'Hochhaus');
    for (const [x, h, z, a] of L.church) {
      boxAt(x, z, a, 0, 3, 5.9, 12.5, h - 1.2, h - 1.2 + 15.5, 'Kirche');
      boxAt(x, z, a, 0, -11.5, 3.5, 3.5, h - 1.2, h - 1.2 + 31, 'Kirchturm');
      const [dx, dz] = rot(a, 0, -11.5);
      OL.add({ type: 'cone', x: x + dx, z: z + dz, y0: h - 1.2 + 24, y1: h - 1.2 + 42, r: 5.2, hard: 1, kind: 'Kirchturm' });
    }
    for (const [x, h, z, a] of L.farm) {
      boxAt(x, z, a, -10, 0, 4.9, 6.4, h - 1.2, h - 1.2 + 10.5, 'Bauernhof');
      boxAt(x, z, a, 6, 4, 7.5, 14.4, h - 1.2, h - 1.2 + 12, 'Scheune');
      const [dx, dz] = rot(a, -9, 14);
      OL.add({ type: 'cyl', x: x + dx, z: z + dz, y0: h - 1.2, y1: h - 1.2 + 15.6, r: 3.2, hard: 1, kind: 'Silo' });
    }
    const sy = Math.sin(this.windYaw), cy = Math.cos(this.windYaw);
    for (const [x, h, z] of L.tower) {
      OL.add({ type: 'cyl', x, z, y0: h - 2, y1: h - 2 + HUB + 2.4, r: 2.4, hard: 1, kind: 'Windrad' });
      OL.add({ type: 'disc', x: x - 4.5 * sy, y: h - 2 + HUB + 0.6, z: z - 4.5 * cy, r: 49, nx: sy, nz: cy, w: 4, hard: 0.9, kind: 'Rotorblatt' });
    }
    return OL;
  }

  /** knock a tree over (it was hit): tilt it away from the impact */
  fellTree(tree, dirX, dirZ) {
    const e = tree.e;
    if (!e || !e.im || tree.fell) return;
    tree.fell = 1;
    const im = e.im, k = e.k, m4 = this._m4, q = this._q, q2 = this._q2, p = this._p, sv = this._s;
    tree.m0 = new THREE.Matrix4();
    im.getMatrixAt(k, tree.m0);
    const d = Math.hypot(dirX, dirZ) || 1;
    const axis = this._n.set(dirZ / d, 0, -dirX / d); // horizontal, perpendicular to the push
    q.setFromAxisAngle(this._up, tree.r * 6.28);
    q2.setFromAxisAngle(axis, 1.25 + tree.r * 0.25);
    q.premultiply(q2);
    p.set(tree.x, tree.y, tree.z);
    sv.set(tree.sc * (0.85 + tree.r * 0.3), tree.sc, tree.sc * (0.85 + tree.r * 0.3));
    im.setMatrixAt(k, m4.compose(p, q, sv));
    im.instanceMatrix.needsUpdate = true;
  }

  /** stand a felled tree up again (restart) */
  standTree(tree) {
    const e = tree.e;
    if (!tree.fell || !e || !e.im || !tree.m0) return;
    tree.fell = 0;
    e.im.setMatrixAt(e.k, tree.m0);
    e.im.instanceMatrix.needsUpdate = true;
  }

  /** does the chunk touch any urban area (coarse test) */
  anyUrban(x0, z0) {
    const t = this.world.terrain;
    for (let z = z0; z <= z0 + CH; z += CH / 8) for (let x = x0; x <= x0 + CH; x += CH / 8) if (t.urbanAt(x, z) > 0.25) return true;
    return false;
  }

  spinRotors(r, time) {
    const m = this._m4, q = this._q, q2 = this._q2, p = this._p;
    q.setFromAxisAngle(this._up, this.windYaw);
    r.list.forEach((e, k) => {
      q2.setFromAxisAngle(this._zAxis, e.phase + time * e.speed);
      p.set(e.x, e.y, e.z);
      r.mesh.setMatrixAt(k, m.compose(p, this._q2.premultiply(q), this._s.set(1, 1, 1)));
    });
    r.mesh.instanceMatrix.needsUpdate = true;
  }

  buildLandmarks() {
    const t = this.world.terrain;
    const mg = new Merger();
    this.landmarkObstacles = new ObstacleLayer('landmarks');
    // steam clouds over the cooling towers are not solid
    const stopRec = recordMerger(mg, this.landmarkObstacles, { minH: 2, minTop: -1e9, kind: 'Bauwerk', filter: (geo, color, type) => !(type === 'IcosahedronGeometry' && (color === '#ffffff' || color === '#f3f5f7')) });
    const ground = (x, z) => t.heightAt(x, z);
    for (const lm of this.world.def.landmarks) {
      const { x, z } = lm;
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
          for (const sx of lm.single ? [0] : [-14, 14]) {
            at(new THREE.BoxGeometry(18, H * 0.62, 18), '#8a8276', sx, H * 0.31, -40);
            if (lm.domes) at(new THREE.SphereGeometry(9.5, 8, 6), '#4d7a52', sx, H * 0.62 + 5, -40, 0, 0, 0, 1, 1.4, 1);
            else at(new THREE.ConeGeometry(10, H * 0.38, 8), lm.single ? '#4f7a62' : '#7d766b', sx, H * 0.62 + H * 0.19, -40);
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
        case 'reichstag':
          at(new THREE.BoxGeometry(137, 26, 94), '#d8ccb0', 0, 13, 0);
          for (const [dx, dz] of [[-60, -38], [60, -38], [-60, 38], [60, 38]]) at(new THREE.BoxGeometry(18, 34, 18), '#d2c5a8', dx, 17, dz);
          at(new THREE.SphereGeometry(20, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#b9d3e2', 0, 26, 0, 0, 0, 0, 1, 1.15, 1);
          break;
        case 'monument':
          at(new THREE.BoxGeometry(80, 6, 80), '#9b9184', 0, 3, 0);
          at(new THREE.CylinderGeometry(26, 34, 50, 8), '#8f8679', 0, 31, 0);
          at(new THREE.CylinderGeometry(14, 22, 30, 8), '#867d70', 0, 71, 0);
          at(new THREE.SphereGeometry(13, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), '#7f776b', 0, 86, 0);
          break;
        case 'arena': {
          const ring = new THREE.CylinderGeometry(129, 129, 50, 24, 1, true);
          at(ring, '#e9eef2', 0, 25, 0, 0, 0, 0, 1, 1, 0.88);
          at(new THREE.CylinderGeometry(129, 122, 6, 24, 1), '#f2f4f6', 0, 53, 0, 0, 0, 0, 1, 1, 0.88);
          at(new THREE.CylinderGeometry(80, 80, 1, 24, 1), '#5fa04f', 0, 0.8, 0, 0, 0, 0, 1, 1, 0.82);
          at(new THREE.CylinderGeometry(132, 132, 3, 24, 1, true), '#d8343a', 0, 12, 0, 0, 0, 0, 1, 1, 0.88);
          break;
        }
        case 'port': {
          const prand = mulberry32(77);
          for (let k = 0; k < 14; k++) { // gantry cranes along the quay
            const dx = -420 + k * 62, dz = -150;
            at(new THREE.BoxGeometry(4, 45, 4), '#d65c2c', dx - 12, 22.5, dz);
            at(new THREE.BoxGeometry(4, 45, 4), '#d65c2c', dx + 12, 22.5, dz);
            at(new THREE.BoxGeometry(30, 5, 6), '#d65c2c', dx, 46, dz);
            at(new THREE.BoxGeometry(6, 4, 110), '#c95428', dx, 52, dz - 20);
          }
          for (let k = 0; k < 90; k++) { // container stacks
            const dx = -440 + (k % 15) * 60, dz = -60 + Math.floor(k / 15) * 40;
            at(new THREE.BoxGeometry(40, 2.6 * (1 + Math.floor(prand() * 4)), 12), ['#b5432f', '#2f6aa1', '#d9a02b', '#3f8a56', '#8c8f93', '#e2e2e2'][Math.floor(prand() * 6)], dx, 1.3 + Math.floor(prand() * 2), dz);
          }
          break;
        }
        case 'powerplant': {
          // lignite power plant: cooling towers, boiler house, chimney and steam
          for (const [dx, dz] of [[-120, -90], [-20, -110], [80, -95], [175, -80]]) {
            at(new THREE.CylinderGeometry(32, 50, 70, 16, 1, true), '#d7d4cf', dx, 35, dz);
            at(new THREE.CylinderGeometry(36, 32, 70, 16, 1, true), '#d7d4cf', dx, 105, dz);
            at(new THREE.IcosahedronGeometry(1, 1), '#ffffff', dx + 10, 165, dz - 5, 0, 0, 0, 55, 38, 50);
            at(new THREE.IcosahedronGeometry(1, 1), '#f3f5f7', dx + 45, 200, dz - 20, 0, 0, 0, 48, 30, 42);
          }
          at(new THREE.BoxGeometry(110, 120, 60), '#8f9aa3', 0, 60, 60);
          at(new THREE.BoxGeometry(80, 40, 90), '#a7adb2', 130, 20, 70);
          at(new THREE.CylinderGeometry(5, 9, 200, 10), '#b33c32', -100, 100, 70);
          break;
        }
        default: break;
      }
    }
    // lighthouses
    for (const { x, z } of this.world.def.lighthouses(t)) {
      const h = ground(x, z);
      if (h < 0.5) continue;
      for (let k = 0; k < 6; k++) mg.addAt(new THREE.CylinderGeometry(2.6 - (k + 1) * 0.15, 2.6 - k * 0.15, 4, 10), k % 2 ? '#f5f5f5' : '#d8453c', x, h - 1 + 2 + k * 4, z);
      mg.addAt(new THREE.CylinderGeometry(2.4, 2.4, 0.5, 10), '#333', x, h - 1 + 24.25, z);
      mg.addAt(new THREE.CylinderGeometry(1.4, 1.4, 2.5, 10), '#ffe9a0', x, h - 1 + 25.75, z);
      mg.addAt(new THREE.ConeGeometry(2.0, 2.2, 10), '#d8453c', x, h - 1 + 28.1, z);
    }
    stopRec();
    if (this.world.obstacles) this.world.obstacles.addLayer(this.landmarkObstacles);
    const lmMesh = mg.mesh(this.mat);
    lmMesh.name = 'landmarks';
    lmMesh.castShadow = true;
    this.group.add(lmMesh);

    this.buildBoats();
  }

  /** boats: freighters and ferries on the sea, sailing boats on lakes and coasts; all of them move */
  buildBoats() {
    const rand = mulberry32(31);
    const t = this.world.terrain;
    const ships = [];
    for (const { x: cx, z: cz, R, n } of this.world.def.boatAreas) {
      let boats = 0;
      for (let i = 0; i < 300 && boats < n; i++) {
        const x = cx + (rand() - 0.5) * 2 * R, z = cz + (rand() - 0.5) * 2 * R;
        const lvl = t.lakeLevelAt(x, z);
        let y;
        if (lvl !== null) y = lvl;
        else if (t.heightAt(x, z) < -3) y = 0;
        else continue;
        const sea = lvl === null;
        const r = rand();
        const kind = sea && r < 0.25 ? 'freighter' : sea && r < 0.4 ? 'ferry' : 'sail';
        ships.push({
          kind, x, z, y: y + 0.3, hdg: rand() * Math.PI * 2, cx, cz, R, lake: !sea,
          speed: kind === 'freighter' ? 6 + rand() * 2 : kind === 'ferry' ? 9 + rand() * 3 : 2 + rand() * 1.5,
          turn: 0, col: ['#2f6fa8', '#d07a2b', '#3c8c5a'][Math.floor(rand() * 3)],
        });
        boats++;
      }
    }
    const B = (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
    const geo = (parts) => { const mg = new Merger(); for (const [g, c] of parts) mg.add(g, c); return mg.geometry(); };
    const sail = new THREE.ConeGeometry(2.2, 9, 3).scale(0.15, 1, 1).translate(0, 5.5, 0);
    const G = {
      freighter: geo([[B(9, 4, 60), '#7d2f2a'], [B(9.05, 0.6, 60.05, 0, -1.4, 0), '#2b2f33'], [B(8, 5, 10, 0, 4.5, 22), '#f1f1f1'], [B(1.2, 3, 1.2, 0, 8.4, 24), '#2b2f33'], [B(7.5, 2.6, 10, 0, 3.3, -17), '#2f6fa8'], [B(7.5, 2.6, 10, 0, 3.3, -6), '#d07a2b'], [B(7.5, 2.6, 10, 0, 3.3, 5), '#3c8c5a']]),
      ferry: geo([[B(11, 4, 52), '#f4f5f6'], [B(11.1, 0.8, 52.1, 0, -1.2, 0), '#1f4f8c'], [B(10, 4, 34, 0, 4, 2), '#f4f5f6'], [B(10.1, 1, 34.1, 0, 4.4, 2), '#26313b'], [B(2.4, 3, 2.4, 0, 7.5, 8), '#c8202b']]),
      sail: geo([[B(2.4, 1.2, 8), '#f2efe6'], [sail, '#ffffff']]),
    };
    this.ships = [];
    for (const kind of Object.keys(G)) {
      const list = ships.filter((sh) => sh.kind === kind);
      if (!list.length) continue;
      const im = new THREE.InstancedMesh(G[kind], this.mat, list.length);
      im.name = 'boats-' + kind;
      im.castShadow = true;
      if (kind === 'freighter') list.forEach((sh, k) => im.setColorAt(k, new THREE.Color('#ffffff')));
      this.group.add(im);
      this.ships.push({ list, mesh: im, kind });
    }
    this.moveShips(0);
  }

  /** ships sail straight on and turn away from shores and the edge of their area */
  moveShips(dt) {
    if (!this.ships) return;
    const t = this.world.terrain;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
    const wet = (sh, x, z) => (sh.lake ? t.lakeLevelAt(x, z) !== null && t.heightAt(x, z) < sh.y - 1.5 : t.heightAt(x, z) < -4);
    for (const { list, mesh } of this.ships) {
      list.forEach((sh, k) => {
        if (dt > 0) {
          const fx = -Math.sin(sh.hdg), fz = -Math.cos(sh.hdg);
          const look = sh.kind === 'sail' ? 40 : 160;
          const ahead = wet(sh, sh.x + fx * look, sh.z + fz * look) && Math.hypot(sh.x + fx * look - sh.cx, sh.z + fz * look - sh.cz) < sh.R;
          if (!ahead) sh.turn = sh.turn || (Math.random() < 0.5 ? -1 : 1);
          else if (sh.turn && Math.random() < dt * 0.2) sh.turn = 0;
          sh.hdg += sh.turn * dt * (sh.kind === 'sail' ? 0.25 : 0.06);
          const v = ahead ? sh.speed : sh.speed * 0.3;
          if (wet(sh, sh.x + fx * v * dt * 4, sh.z + fz * v * dt * 4)) { sh.x += fx * v * dt; sh.z += fz * v * dt; }
        }
        p.set(sh.x, sh.y, sh.z);
        q.setFromAxisAngle(up, sh.hdg);
        mesh.setMatrixAt(k, m.compose(p, q, one));
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
  }

  /** vertical speed of the air (m/s) from thermals under the cumulus clouds */
  thermalAt(x, y, z, hour = 13) {
    const th = this.thermals;
    if (!th || !th.length || hour < 9 || hour > 19) return 0;
    const day = Math.min(1, (hour - 9) / 2, (19 - hour) / 2);
    const lx = x - Math.round(x / CLOUD_TILE) * CLOUD_TILE, lz = z - Math.round(z / CLOUD_TILE) * CLOUD_TILE;
    let w = 0;
    for (const t of th) {
      const dx = lx - t.x, dz = lz - t.z;
      const d2 = dx * dx + dz * dz, R2 = t.r * t.r * 4;
      if (d2 > R2) continue;
      if (y > t.top) continue;
      const k = d2 / (t.r * t.r);
      // core of rising air with a ring of sinking air around it
      const v = t.w * Math.exp(-k) - 0.6 * Math.exp(-((Math.sqrt(k) - 1.6) ** 2) * 3);
      w += v * Math.min(1, (t.top - y) / 150) * day;
    }
    return w;
  }

  buildClouds(coverage = 'few', seed = 5, baseAlt = null) {
    this.thermals = [];
    for (const m of this.cloudMeshes) this.group.remove(m);
    if (this.cloudGeo) this.cloudGeo.dispose();
    this.cloudMeshes = [];
    this.cloudGeo = null;
    const rand = mulberry32(seed);
    const count = coverage === 'none' ? 0 : coverage === 'few' ? 60 : 165;
    if (!count) return;
    const base = baseAlt ?? (coverage === 'few' ? 1500 : 1050);
    const m = new Merger();
    this.thermals = [];
    for (let i = 0; i < count; i++) {
      const cx = (rand() - 0.5) * CLOUD_TILE * 0.94, cz = (rand() - 0.5) * CLOUD_TILE * 0.94;
      const cy = base + rand() * 500;
      const blobs = 4 + Math.floor(rand() * 5);
      const size = 120 + rand() * 220;
      // every cumulus sits on top of a thermal (rising air from the ground to the cloud base)
      this.thermals.push({ x: cx, z: cz, top: cy, r: 160 + size * 0.9, w: 1.4 + size / 110 });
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
    for (const r of this.rotors) this.spinRotors(r, time);
    this._shipT = (this._shipT || 0) + dt;
    if (this._shipT > 0.05) { this.moveShips(this._shipT); this._shipT = 0; }
    if (focus) {
      const above = Math.max(0, focus.y - this.world.terrain.heightAt(focus.x, focus.z)) * 0.6;
      for (const [, c] of this.cells) {
        if (!c.quads) continue;
        for (const qg of c.quads) {
          const d = Math.hypot(Math.max(0, Math.abs(focus.x - qg.userData.cx) - CH / 4), Math.max(0, Math.abs(focus.z - qg.userData.cz) - CH / 4), above);
          qg.visible = d < DETAIL_R;
        }
      }
    }
    if (focus && this.cloudMeshes.length) this.placeClouds(focus);
  }

  dispose() {
    for (const [, c] of this.cells) this.dropCell(c);
    this.cells.clear();
    this.group.traverse((o) => { if (o.geometry && !o.isInstancedMesh) o.geometry.dispose(); });
    this.scene.remove(this.group);
  }
}

function lists_hall(L, x, h, z, r1, r2, r3, r4) {
  const w = 36 + r2 * 60, d = 28 + r3 * 50, hh = 8 + r4 * 7;
  L.block.push([x, h - 1.5, z, w, hh + 1.5, d, Math.floor(r1 * 4) * (Math.PI / 2), HALL_COLS[Math.floor(r4 * HALL_COLS.length)]]);
}

export { paint };
