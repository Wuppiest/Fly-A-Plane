// Terrain of the island map ("Insel"): the original 32 x 32 km procedural
// island with a mountain range in the north, a massif in the west, a small
// island in the south-east and two little towns. Same interface as the Germany
// terrain (terrain.js), so chunks, scenery and airports work on both maps.
import * as THREE from 'three';
import { createNoise2D, smoothstep, clamp, hash2, lerp } from '../util/noise.js';

export const ISLAND_SIZE = 32000;
const HALF = ISLAND_SIZE / 2;
const CELL = 125;
const VN = ISLAND_SIZE / CELL; // 256
const SEA_FLOOR = -140;

const C = (hex) => new THREE.Color(hex);
const COL = {
  seabed: C('#c8b88a'), sand: C('#ecdcaa'),
  grass: [C('#8cc463'), C('#82bd5c'), C('#97cb6c')],
  forest: [C('#5f9a4c'), C('#679f50')], conifer: [C('#4c8443'), C('#55894a')],
  field: [C('#e4cb6c'), C('#b9d97b'), C('#c7a876'), C('#a8cf6a'), C('#d9b860')],
  airportGrass: C('#a2d077'), alpine: C('#a4a86f'),
  rock: [C('#9b9089'), C('#8d8890'), C('#a39a8e')], snow: C('#f4f6f9'),
  urban: [C('#b9b4ab'), C('#a9a59e'), C('#c4bdb1')], suburb: [C('#a9bf8c'), C('#b5bf98')],
};

// little towns: [name, x, z, radius]
const TOWNS = [['Sonnenfeld', -600, 6300, 650], ['Seehafen', 11500, 900, 520], ['Tannental', -8900, -4200, 380]];

export class IslandTerrain {
  constructor(seed = 7) {
    this.nA = createNoise2D(seed);
    this.nB = createNoise2D(seed + 11);
    this.nC = createNoise2D(seed + 23);
    this.flatZones = [];
    this.lakes = [];
    this.size = ISLAND_SIZE;
    this.cities = TOWNS.map(([name, x, z, r]) => ({ name, x, z, r, sky: 0 }));
  }

  build() {
    this.H = new Float32Array((VN + 1) * (VN + 1)).fill(NaN);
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

  /** island mask 0 (open sea) .. 1 (inland) */
  landMask(x, z) {
    const nA = this.nA;
    const wx = x + 1800 * nA(x / 9000 + 11.3, z / 9000 - 4.1);
    const wz = z + 1800 * nA(x / 9000 - 7.7, z / 9000 + 2.9);
    const r = Math.hypot(wx / 15500, wz / 13000);
    let mask = smoothstep(1.0, 0.55, r);
    const ri = Math.hypot((x - 12600) / 1700, (z - 12200) / 1250); // Möweninsel
    return Math.max(mask, smoothstep(1.0, 0.45, ri) * 0.92);
  }
  mountainMask(x, z) {
    const dm = Math.hypot((x - 1500) / 7500, (z + 5200) / 4600);
    const dm2 = Math.hypot((x + 7800) / 3400, (z - 2200) / 3000);
    return Math.max(smoothstep(1.0, 0.18, dm), 0.7 * smoothstep(1.0, 0.25, dm2));
  }

  naturalHeight(x, z) {
    const mask = this.landMask(x, z);
    const base = this.fbm(this.nA, x / 4200, z / 4200, 5) * 0.5 + 0.5;
    let land = 18 + base * 110;
    land += Math.max(0, this.fbm(this.nC, x / 2500 + 3, z / 2500, 4)) * 170;
    land += this.mountainMask(x, z) * this.ridged(x / 3800, z / 3800) * 1550;
    // the towns sit on gentle ground
    const u = this.urbanAt(x, z);
    if (u > 0) land = lerp(land, Math.min(land, 40 + base * 30), u * 0.8);
    return SEA_FLOOR + (land - SEA_FLOOR) * mask;
  }
  baseAt(x, z) { return this.naturalHeight(x, z); }
  roughAt(x, z) { return this.mountainMask(x, z); }
  coastAt(x, z) { const h = this.naturalHeight(x, z); return h > 1.2 ? 100 + h * 10 : -100 + h * 10; }
  riverAt() { return 0; }
  lakeIdxAt() { return 0; }
  lakeLevelAt() { return null; }
  urbanAt(x, z) {
    let u = 0;
    for (const c of this.cities) {
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < c.r * 1.2) u = Math.max(u, 1 - smoothstep(c.r * 0.5, c.r * 1.1, d));
    }
    return u;
  }

  /** zone: {cx, cz, heading(rad), halfL, tMin, tMax, elev, blend} */
  addFlatZone(zone) {
    zone.r = Math.hypot(zone.halfL, Math.max(-zone.tMin, zone.tMax)) + zone.blend;
    this.flatZones.push(zone);
    if (this.H) this.H.fill(NaN);
  }
  flatWeight(x, z) {
    let best = 0, elev = 0;
    for (const zn of this.flatZones) {
      const dx = x - zn.cx, dz = z - zn.cz;
      if (dx * dx + dz * dz > zn.r * zn.r) continue;
      const s = dx * Math.sin(zn.heading) - dz * Math.cos(zn.heading);
      const t = dx * Math.cos(zn.heading) + dz * Math.sin(zn.heading);
      const ds = Math.max(Math.abs(s) - zn.halfL, 0);
      const dt = Math.max(zn.tMin - t, t - zn.tMax, 0);
      const w = 1 - smoothstep(0, zn.blend, Math.hypot(ds, dt));
      if (w > best) { best = w; elev = zn.elev; }
    }
    return { w: best, elev };
  }

  vertexHeight(i, j) {
    const k = j * (VN + 1) + i;
    if (i >= 0 && j >= 0 && i <= VN && j <= VN && this.H && !Number.isNaN(this.H[k])) return this.H[k];
    const x = -HALF + i * CELL, z = -HALF + j * CELL;
    let h = this.naturalHeight(x, z);
    const fz = this.flatWeight(x, z);
    if (fz.w > 0) h = lerp(h, fz.elev, fz.w);
    // keep land and sea surfaces apart (no coplanar water / terrain)
    if (h > -1.2 && h < 1.2) h = h >= 0 ? 1.2 + h * 0.5 : -1.2 + h * 0.5;
    if (i >= 0 && j >= 0 && i <= VN && j <= VN && this.H) this.H[k] = h;
    return h;
  }
  vh(i, j) { return this.vertexHeight(i, j); }

  heightAt(x, z) {
    const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
    if (gx < 0 || gz < 0 || gx >= VN || gz >= VN) return SEA_FLOOR;
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const ha = this.vh(i, j), hb = this.vh(i + 1, j), hc = this.vh(i, j + 1), hd = this.vh(i + 1, j + 1);
    if (fx + fz <= 1) return ha + (hb - ha) * fx + (hc - ha) * fz;
    return hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
  }
  normalAt(x, z, out) {
    const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
    if (gx < 0 || gz < 0 || gx >= VN || gz >= VN) return out.set(0, 1, 0);
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const ha = this.vh(i, j), hb = this.vh(i + 1, j), hc = this.vh(i, j + 1), hd = this.vh(i + 1, j + 1);
    let dhdx, dhdz;
    if (fx + fz <= 1) { dhdx = (hb - ha) / CELL; dhdz = (hc - ha) / CELL; }
    else { dhdx = (hd - hc) / CELL; dhdz = (hd - hb) / CELL; }
    return out.set(-dhdx, 1, -dhdz).normalize();
  }

  forestValue(x, z) { return this.nC(x / 1700 + 40, z / 1700 - 12) - (this.urbanAt(x, z) > 0.2 ? 0.6 : 0); }
  isForest(x, z, h) { return h > 20 && h < 760 && this.forestValue(x, z) > 0.18; }

  faceColor(x, h, z, ny, out, size = CELL) {
    const jit = (hash2(Math.floor(x * 0.37), Math.floor(z * 0.41)) - 0.5) * 0.06;
    const fw = this.flatZones.length ? this.flatWeight(x, z).w : 0;
    const cell = hash2(Math.floor(x / 520), Math.floor(z / 520));
    if (h < -0.5) out.copy(COL.seabed);
    else if (fw > 0.55) out.copy(COL.airportGrass);
    else if (h < 7) out.copy(COL.sand);
    else if (ny < 0.72) out.copy(COL.rock[Math.floor(hash2(x | 0, z | 0) * 3)]);
    else if (h > 1050 + this.nC(x / 900, z / 900) * 90) out.copy(COL.snow);
    else if (h > 760) out.copy(COL.alpine).lerp(COL.rock[0], clamp((h - 760) / 400, 0, 0.6));
    else {
      const u = this.urbanAt(x, z);
      const vil = this.villages ? this.villages.at(x, z) : 0;
      if (u > 0.55 && ny > 0.85) out.copy(COL.urban[Math.floor(cell * 3) % 3]);
      else if (vil > 0.5 && ny > 0.85) out.copy(COL.suburb[cell > 0.5 ? 1 : 0]).lerp(COL.urban[0], 0.35);
      else if (this.isForest(x, z, h)) out.copy((h > 380 ? COL.conifer : COL.forest)[cell > 0.5 ? 1 : 0]);
      else if (u > 0.3) out.copy(COL.suburb[cell > 0.5 ? 1 : 0]);
      else if (h < 190 && ny > 0.975 && size <= 250 && this.nA(x / 5000 - 20, z / 5000 + 9) > 0.05 && cell < 0.75) {
        out.copy(COL.field[Math.floor(hash2(Math.floor(x / 520) + 7, Math.floor(z / 520) - 3) * COL.field.length)]);
      } else out.copy(COL.grass[Math.floor(cell * 3) % 3]);
    }
    out.offsetHSL(0, 0, jit);
    return out;
  }
}
