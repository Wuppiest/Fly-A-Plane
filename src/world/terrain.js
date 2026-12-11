import * as THREE from 'three';
import { createNoise2D, smoothstep, clamp, hash2, lerp } from '../util/noise.js';

export const WORLD_SIZE = 32000;
export const HALF = WORLD_SIZE / 2;
export const SEG = 256;
export const CELL = WORLD_SIZE / SEG; // 125 m low-poly cells
export const SEA_FLOOR = -140;

const C = (hex) => new THREE.Color(hex);
const COL = {
  seabed: C('#c8b88a'),
  sand: C('#ecdcaa'),
  grass: [C('#8cc463'), C('#82bd5c'), C('#97cb6c')],
  forest: [C('#5f9a4c'), C('#679f50')],
  field: [C('#e4cb6c'), C('#b9d97b'), C('#c7a876'), C('#a8cf6a'), C('#d9b860')],
  airportGrass: C('#a2d077'),
  alpine: C('#a4a86f'),
  rock: [C('#9b9089'), C('#8d8890'), C('#a39a8e')],
  snow: C('#f4f6f9'),
};

export class Terrain {
  constructor(seed = 7) {
    this.nA = createNoise2D(seed);
    this.nB = createNoise2D(seed + 11);
    this.nC = createNoise2D(seed + 23);
    this.flatZones = [];
    this.heights = null;
  }

  fbm(noise, x, z, oct) {
    let a = 1, f = 1, s = 0, n = 0;
    for (let i = 0; i < oct; i++) { s += a * noise(x * f, z * f); n += a; a *= 0.5; f *= 2.03; }
    return s / n;
  }

  ridged(x, z) {
    let a = 1, f = 1, s = 0, n = 0;
    for (let i = 0; i < 4; i++) {
      let v = 1 - Math.abs(this.nB(x * f, z * f));
      v *= v;
      s += a * v; n += a; a *= 0.5; f *= 2.1;
    }
    return s / n;
  }

  /** Island mask 0 (open sea) .. 1 (inland) */
  landMask(x, z) {
    const nA = this.nA;
    const wx = x + 1800 * nA(x / 9000 + 11.3, z / 9000 - 4.1);
    const wz = z + 1800 * nA(x / 9000 - 7.7, z / 9000 + 2.9);
    const r = Math.hypot(wx / 15500, wz / 13000);
    let mask = smoothstep(1.0, 0.55, r);
    // small island in the south-east ("Möweninsel")
    const ri = Math.hypot((x - 12600) / 1700, (z - 12200) / 1250);
    mask = Math.max(mask, smoothstep(1.0, 0.45, ri) * 0.92);
    return mask;
  }

  naturalHeight(x, z) {
    const mask = this.landMask(x, z);
    const base = this.fbm(this.nA, x / 4200, z / 4200, 5) * 0.5 + 0.5;
    let land = 18 + base * 110;
    land += Math.max(0, this.fbm(this.nC, x / 2500 + 3, z / 2500, 4)) * 170;
    // main mountain range in the north, a smaller massif in the west
    const dm = Math.hypot((x - 1500) / 7500, (z + 5200) / 4600);
    const dm2 = Math.hypot((x + 7800) / 3400, (z - 2200) / 3000);
    const mMask = Math.max(smoothstep(1.0, 0.18, dm), 0.7 * smoothstep(1.0, 0.25, dm2));
    land += mMask * this.ridged(x / 3800, z / 3800) * 1550;
    return SEA_FLOOR + (land - SEA_FLOOR) * mask;
  }

  /** zone: {cx, cz, heading(rad), halfL, tMin, tMax, elev, blend} */
  addFlatZone(zone) { this.flatZones.push(zone); }

  flatWeight(x, z) {
    let best = 0, elev = 0;
    for (const zn of this.flatZones) {
      const dx = x - zn.cx, dz = z - zn.cz;
      // along-runway (s) and lateral (t) coordinates
      const s = dx * Math.sin(zn.heading) - dz * Math.cos(zn.heading);
      const t = dx * Math.cos(zn.heading) + dz * Math.sin(zn.heading);
      const ds = Math.max(Math.abs(s) - zn.halfL, 0);
      const dt = Math.max(zn.tMin - t, t - zn.tMax, 0);
      const d = Math.hypot(ds, dt);
      const w = 1 - smoothstep(0, zn.blend, d);
      if (w > best) { best = w; elev = zn.elev; }
    }
    return { w: best, elev };
  }

  build() {
    const N = SEG + 1;
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = -HALF + i * CELL, z = -HALF + j * CELL;
        let h = this.naturalHeight(x, z);
        const fz = this.flatWeight(x, z);
        if (fz.w > 0) h = lerp(h, fz.elev, fz.w);
        // keep land and sea surfaces apart so the water plane never lies
        // coplanar with terrain (prevents shimmering along the shoreline)
        if (h > -1.2 && h < 1.2) h = h >= 0 ? 1.2 + h * 0.5 : -1.2 + h * 0.5;
        H[j * N + i] = h;
      }
    }
    this.heights = H;
    return H;
  }

  /** Exact height of the rendered triangle mesh. */
  heightAt(x, z) {
    const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
    if (gx < 0 || gz < 0 || gx >= SEG || gz >= SEG) return SEA_FLOOR;
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const N = SEG + 1, H = this.heights;
    const ha = H[j * N + i], hb = H[j * N + i + 1], hc = H[(j + 1) * N + i], hd = H[(j + 1) * N + i + 1];
    if (fx + fz <= 1) return ha + (hb - ha) * fx + (hc - ha) * fz;
    return hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
  }

  normalAt(x, z, out) {
    const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
    if (gx < 0 || gz < 0 || gx >= SEG || gz >= SEG) return out.set(0, 1, 0);
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const N = SEG + 1, H = this.heights;
    const ha = H[j * N + i], hb = H[j * N + i + 1], hc = H[(j + 1) * N + i], hd = H[(j + 1) * N + i + 1];
    let dhdx, dhdz;
    if (fx + fz <= 1) { dhdx = (hb - ha) / CELL; dhdz = (hc - ha) / CELL; }
    else { dhdx = (hd - hc) / CELL; dhdz = (hd - hb) / CELL; }
    return out.set(-dhdx, 1, -dhdz).normalize();
  }

  faceColor(x, h, z, ny, out) {
    const jit = (hash2(Math.floor(x * 0.37), Math.floor(z * 0.41)) - 0.5) * 0.06;
    const fw = this.flatZones.length ? this.flatWeight(x, z).w : 0;
    if (h < -0.5) out.copy(COL.seabed);
    else if (fw > 0.55) out.copy(COL.airportGrass);
    else if (h < 7) out.copy(COL.sand);
    else if (ny < 0.72) out.copy(COL.rock[Math.floor(hash2(x | 0, z | 0) * 3)]);
    else if (h > 1050 + this.nC(x / 900, z / 900) * 90) out.copy(COL.snow);
    else if (h > 760) out.copy(COL.alpine).lerp(COL.rock[0], clamp((h - 760) / 400, 0, 0.6));
    else {
      const forest = this.nC(x / 1700 + 40, z / 1700 - 12);
      const fieldCell = hash2(Math.floor(x / 520), Math.floor(z / 520));
      const fieldZone = this.nA(x / 5000 - 20, z / 5000 + 9);
      if (forest > 0.18 && h > 20) out.copy(COL.forest[fieldCell > 0.5 ? 1 : 0]);
      else if (h < 190 && ny > 0.975 && fieldZone > 0.05 && fieldCell < 0.75) {
        out.copy(COL.field[Math.floor(hash2(Math.floor(x / 520) + 7, Math.floor(z / 520) - 3) * COL.field.length)]);
      } else out.copy(COL.grass[Math.floor(fieldCell * 3) % 3]);
    }
    out.offsetHSL(0, 0, jit);
    return out;
  }

  createMesh() {
    const N = SEG + 1, H = this.heights;
    const triCount = SEG * SEG * 2;
    const pos = new Float32Array(triCount * 9);
    const col = new Float32Array(triCount * 9);
    const c = new THREE.Color();
    const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
    const e1 = new THREE.Vector3(), e2 = new THREE.Vector3(), nrm = new THREE.Vector3();
    let p = 0;
    const pushTri = (ax, ay, az, bx, by, bz, cx, cy, cz) => {
      a.set(ax, ay, az); b.set(bx, by, bz); d.set(cx, cy, cz);
      e1.subVectors(b, a); e2.subVectors(d, a);
      nrm.crossVectors(e1, e2).normalize();
      this.faceColor((ax + bx + cx) / 3, (ay + by + cy) / 3, (az + bz + cz) / 3, nrm.y, c);
      pos.set([ax, ay, az, bx, by, bz, cx, cy, cz], p);
      for (let k = 0; k < 3; k++) { col[p + k * 3] = c.r; col[p + k * 3 + 1] = c.g; col[p + k * 3 + 2] = c.b; }
      p += 9;
    };
    for (let j = 0; j < SEG; j++) {
      for (let i = 0; i < SEG; i++) {
        const x0 = -HALF + i * CELL, x1 = x0 + CELL;
        const z0 = -HALF + j * CELL, z1 = z0 + CELL;
        const ha = H[j * N + i], hb = H[j * N + i + 1], hc = H[(j + 1) * N + i], hd = H[(j + 1) * N + i + 1];
        // (a, c, b) and (b, c, d) — same split as heightAt()
        pushTri(x0, ha, z0, x0, hc, z1, x1, hb, z0);
        pushTri(x1, hb, z0, x0, hc, z1, x1, hd, z1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.name = 'terrain';
    return mesh;
  }
}
