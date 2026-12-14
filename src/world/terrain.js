// Terrain of the Germany map: a height function built from
//  - broad plateau heights and mountain ranges at their real places (region.js),
//  - the real coastline, lakes and rivers (Natural Earth, geodata.js) rasterised
//    on a 250 m grid with distance fields (beaches, river valleys),
//  - fine detail noise and flattened airport zones.
// The rendered mesh is a regular 125 m grid (split into chunks with levels of
// detail, see terrainChunks.js); heightAt() returns the exact height of the
// finest level, which is what the aircraft sits on.
import * as THREE from 'three';
import { createNoise2D, smoothstep, clamp, hash2, lerp } from '../util/noise.js';
import { GEO } from './geodata.js';
import { HALF, WORLD_SIZE, PLATEAU, RANGES, CITIES, LANDMARKS, ll, toLonLat, MAP_SCALE } from './region.js';

const CELL = 125; // finest mesh cell
const VN = WORLD_SIZE / CELL; // cells per side (1856)
const SEA_FLOOR = -60;

const MG = 250, MN = WORLD_SIZE / MG; // mask grid (cells), 928
const BG = 500, BN = WORLD_SIZE / BG; // base height grid, 464
const U = GEO.proj.unit; // geodata units -> metres
const COS0 = Math.cos((GEO.proj.lat0 * Math.PI) / 180);

const C = (hex) => new THREE.Color(hex);
const _fc = new THREE.Color();
const COL = {
  seabed: C('#c2b386'), sand: C('#ecdcaa'), water: C('#4f9fd0'),
  grass: [C('#8cc463'), C('#82bd5c'), C('#97cb6c')],
  forest: [C('#5f9a4c'), C('#679f50')], conifer: [C('#4c8443'), C('#55894a')],
  field: [C('#e4cb6c'), C('#b9d97b'), C('#c7a876'), C('#a8cf6a'), C('#d9b860'), C('#9fc56a')],
  airportGrass: C('#a2d077'), alpine: C('#a4a86f'),
  rock: [C('#9b9089'), C('#8d8890'), C('#a39a8e')], snow: C('#f4f6f9'),
  urban: [C('#b9b4ab'), C('#a9a59e'), C('#c4bdb1'), C('#9e9a94')], suburb: [C('#a9bf8c'), C('#b5bf98')],
  village: [C('#b9b59a'), C('#c2ad94'), C('#aeb393')], bank: C('#a9ad86'),
};

// ---------------------------------------------------------------- raster helpers
function fillPolygon(rings, grid, n, cell, value) {
  // even-odd scanline fill of all rings at cell centres
  const xs = [];
  for (let j = 0; j < n; j++) {
    const zc = -HALF + (j + 0.5) * cell;
    xs.length = 0;
    for (const r of rings) {
      const m = r.length / 2;
      for (let k = 0; k < m; k++) {
        const ax = r[2 * k] * U, az = r[2 * k + 1] * U;
        const k2 = (k + 1) % m;
        const bx = r[2 * k2] * U, bz = r[2 * k2 + 1] * U;
        if ((az <= zc && bz > zc) || (bz <= zc && az > zc)) xs.push(ax + ((zc - az) / (bz - az)) * (bx - ax));
      }
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const i0 = Math.max(0, Math.ceil((xs[k] + HALF) / cell - 0.5)), i1 = Math.min(n - 1, Math.floor((xs[k + 1] + HALF) / cell - 0.5));
      for (let i = i0; i <= i1; i++) grid[j * n + i] = value;
    }
  }
}
function markLine(pts, grid, n, cell) {
  for (let k = 0; k + 3 < pts.length; k += 2) {
    const ax = pts[k] * U, az = pts[k + 1] * U, bx = pts[k + 2] * U, bz = pts[k + 3] * U;
    const steps = Math.ceil(Math.hypot(bx - ax, bz - az) / (cell * 0.4)) + 1;
    for (let s = 0; s <= steps; s++) {
      const x = ax + ((bx - ax) * s) / steps, z = az + ((bz - az) * s) / steps;
      const i = Math.floor((x + HALF) / cell), j = Math.floor((z + HALF) / cell);
      if (i >= 0 && j >= 0 && i < n && j < n) grid[j * n + i] = 1;
    }
  }
}
/** chamfer distance (in cells) to the cells where src is set */
function distanceField(src, n, isSource) {
  const D = new Float32Array(n * n);
  const INF = 1e9, R2 = Math.SQRT2;
  for (let k = 0; k < n * n; k++) D[k] = isSource(src[k]) ? 0 : INF;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const k = j * n + i;
    let d = D[k];
    if (i > 0) d = Math.min(d, D[k - 1] + 1);
    if (j > 0) {
      d = Math.min(d, D[k - n] + 1);
      if (i > 0) d = Math.min(d, D[k - n - 1] + R2);
      if (i < n - 1) d = Math.min(d, D[k - n + 1] + R2);
    }
    D[k] = d;
  }
  for (let j = n - 1; j >= 0; j--) for (let i = n - 1; i >= 0; i--) {
    const k = j * n + i;
    let d = D[k];
    if (i < n - 1) d = Math.min(d, D[k + 1] + 1);
    if (j < n - 1) {
      d = Math.min(d, D[k + n] + 1);
      if (i < n - 1) d = Math.min(d, D[k + n + 1] + R2);
      if (i > 0) d = Math.min(d, D[k + n - 1] + R2);
    }
    D[k] = d;
  }
  return D;
}
/** bilinear sample of a node grid (values at cell centres for masks) */
function sampleCentres(grid, n, cell, x, z) {
  let gx = (x + HALF) / cell - 0.5, gz = (z + HALF) / cell - 0.5;
  gx = clamp(gx, 0, n - 1.001); gz = clamp(gz, 0, n - 1.001);
  const i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j;
  const k = j * n + i;
  const a = grid[k], b = grid[k + 1], c = grid[k + n], d = grid[k + n + 1];
  return (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
}

/** distance (real km) from (lon, lat) to a polyline of [lon, lat] */
function polyDistKm(lon, lat, pts) {
  let best = Infinity;
  const px = lon * 111.32 * COS0, pz = lat * 110.54;
  for (let k = 0; k < pts.length; k++) {
    const ax = pts[k][0] * 111.32 * COS0, az = pts[k][1] * 110.54;
    const b = pts[Math.min(k + 1, pts.length - 1)];
    const bx = b[0] * 111.32 * COS0, bz = b[1] * 110.54;
    const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    const t = L2 > 0 ? clamp(((px - ax) * dx + (pz - az) * dz) / L2, 0, 1) : 0;
    best = Math.min(best, Math.hypot(px - ax - dx * t, pz - az - dz * t));
  }
  return best;
}

export class Terrain {
  constructor(seed = 7) {
    this.nA = createNoise2D(seed);
    this.nB = createNoise2D(seed + 11);
    this.nC = createNoise2D(seed + 23);
    this.flatZones = [];
    this.lakes = [];
    this.size = WORLD_SIZE;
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

  /** zone: {cx, cz, heading(rad), halfL, tMin, tMax, elev, blend} */
  addFlatZone(zone) {
    zone.r = Math.hypot(zone.halfL, Math.max(-zone.tMin, zone.tMax)) + zone.blend;
    this.flatZones.push(zone);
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

  // ---------------------------------------------------------------- build
  build() {
    const n = MN, N2 = n * n;
    // land / sea and the signed distance to the coast (m, + inland)
    const land = new Uint8Array(N2);
    for (const poly of GEO.land) fillPolygon(poly, land, n, MG, 1);
    const dSea = distanceField(land, n, (v) => v === 0), dLand = distanceField(land, n, (v) => v === 1);
    this.coast = new Float32Array(N2);
    for (let k = 0; k < N2; k++) this.coast[k] = land[k] ? (dSea[k] - 0.5) * MG : -(dLand[k] - 0.5) * MG;
    // lakes
    this.lakeIdx = new Uint8Array(N2);
    GEO.lakes.forEach((lk, i) => fillPolygon(lk.rings, this.lakeIdx, n, MG, i + 1));
    this.lakeIn = new Float32Array(N2);
    for (let k = 0; k < N2; k++) this.lakeIn[k] = this.lakeIdx[k] ? 1 : 0;
    // rivers: water strip + valley weight
    const RW = [0, 40, 60, 95], VW = [0, 900, 1500, 2300]; // half widths (m) per class
    this.riverWater = new Float32Array(N2);
    this.valley = new Float32Array(N2);
    for (const cls of [1, 2, 3]) {
      const g = new Uint8Array(N2);
      for (const r of GEO.rivers) if (r.w === cls) markLine(r.pts, g, n, MG);
      const D = distanceField(g, n, (v) => v === 1);
      for (let k = 0; k < N2; k++) {
        const d = Math.max(0, D[k] * MG - MG * 0.35);
        this.riverWater[k] = Math.max(this.riverWater[k], clamp(1 - d / RW[cls], 0, 1));
        this.valley[k] = Math.max(this.valley[k], 1 - smoothstep(VW[cls] * 0.25, VW[cls], d));
      }
    }
    // cities: urban weight
    this.urban = new Float32Array(N2);
    this.cities = CITIES.map(([name, lon, lat, rKm, sky]) => ({ name, ...ll(lon, lat), r: (rKm * 1000) / MAP_SCALE, sky }));
    // more towns from Natural Earth (where no city of the list is close)
    for (const [name, lon, lat, pop] of GEO.towns || []) {
      const p = ll(lon, lat);
      if (pop < 20000 || this.cities.some((c) => Math.hypot(c.x - p.x, c.z - p.z) < 3000)) continue;
      const rKm = clamp(0.8 * Math.sqrt(pop / 10000), 1.2, 6);
      this.cities.push({ name, ...p, r: (rKm * 1000) / MAP_SCALE, sky: pop > 400000 ? 1 : 0 });
    }
    // real urban footprints (Natural Earth urban areas): towns and suburbs
    const um = new Uint8Array(N2);
    for (const poly of GEO.urban || []) fillPolygon(poly, um, n, MG, 1);
    const uIn = distanceField(um, n, (v) => v === 0), uOut = distanceField(um, n, (v) => v === 1);
    for (let k = 0; k < N2; k++) this.urban[k] = um[k] ? 0.45 + 0.15 * smoothstep(0.5, 2.5, uIn[k]) : 0.45 * (1 - smoothstep(0.5, 2, uOut[k]));
    for (const c of this.cities) {
      const R = c.r * 1.25;
      const i0 = Math.max(0, Math.floor((c.x - R + HALF) / MG)), i1 = Math.min(n - 1, Math.ceil((c.x + R + HALF) / MG));
      const j0 = Math.max(0, Math.floor((c.z - R + HALF) / MG)), j1 = Math.min(n - 1, Math.ceil((c.z + R + HALF) / MG));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = -HALF + (i + 0.5) * MG, z = -HALF + (j + 0.5) * MG;
        const ang = Math.atan2(z - c.z, x - c.x);
        const rr = c.r * (0.85 + 0.25 * Math.sin(ang * 3 + c.x) + 0.12 * Math.sin(ang * 5 + c.z));
        const u = 1 - smoothstep(rr * 0.5, rr * 1.0, Math.hypot(x - c.x, z - c.z));
        const k = j * n + i;
        if (u > this.urban[k]) this.urban[k] = u;
      }
    }
    // broad plateau heights on a 2 km grid
    const PG = 2000, PN = WORLD_SIZE / PG + 1;
    this.plat = new Float32Array(PN * PN);
    const P = PLATEAU.map(([lon, lat, h]) => [lon * 111.32 * COS0, lat * 110.54, h]);
    for (let j = 0; j < PN; j++) for (let i = 0; i < PN; i++) {
      const [lon, lat] = toLonLat(-HALF + i * PG, -HALF + j * PG);
      const px = lon * 111.32 * COS0, pz = lat * 110.54;
      let sw = 0, sh = 0;
      for (const [ax, az, h] of P) {
        const d2 = (px - ax) ** 2 + (pz - az) ** 2;
        const w = 1 / Math.pow(d2 + 900, 1.5);
        sw += w; sh += w * h;
      }
      this.plat[j * PN + i] = sh / sw;
    }
    this.PN = PN; this.PG = PG;
    // base heights (500 m grid, node based) + ruggedness
    const bn = BN + 1;
    this.base = new Float32Array(bn * bn);
    this.rough = new Float32Array(bn * bn);
    const ranges = RANGES.map((r) => {
      const lons = r.pts.map((p) => p[0]), lats = r.pts.map((p) => p[1]);
      const padLon = (r.w * 1.8) / (111.32 * COS0), padLat = (r.w * 1.8) / 110.54;
      return { ...r, box: [Math.min(...lons) - padLon, Math.max(...lons) + padLon, Math.min(...lats) - padLat, Math.max(...lats) + padLat] };
    });
    const summits = LANDMARKS.filter((l) => l.type === 'summit').map((l) => ({ ...ll(l.lon, l.lat), h: l.h }));
    for (let j = 0; j < bn; j++) for (let i = 0; i < bn; i++) {
      const x = -HALF + i * BG, z = -HALF + j * BG;
      const [lon, lat] = toLonLat(x, z);
      const plat = this.platAt(x, z);
      let mount = 0, rough = 0;
      for (const r of ranges) {
        if (lon < r.box[0] || lon > r.box[1] || lat < r.box[2] || lat > r.box[3]) continue;
        const t = polyDistKm(lon, lat, r.pts) / r.w;
        if (t > 1.8) continue;
        const f = Math.exp(-2.2 * t * t);
        const rg = this.ridged(x / (2200 + r.w * 40), z / (2200 + r.w * 40));
        const shape = lerp(0.55 + 0.45 * (this.fbm(this.nC, x / 9000, z / 9000, 2) * 0.5 + 0.5), 0.25 + 1.05 * rg, r.rough);
        mount += r.h * f * shape;
        rough = Math.max(rough, f * r.rough);
      }
      let h = plat + mount;
      for (const s of summits) {
        const d = Math.hypot(x - s.x, z - s.z);
        if (d < 3000) h = Math.max(h, lerp(h, s.h, 1 - smoothstep(0, 3000, d)));
      }
      // river valleys cut through ranges down to the plateau
      const v = sampleCentres(this.valley, n, MG, x, z);
      h = lerp(h, plat - 6, v * 0.92);
      this.base[j * bn + i] = h;
      this.rough[j * bn + i] = rough * (1 - v * 0.8);
    }
    // lake levels: just below the lowest shore
    this.lakes = GEO.lakes.map((lk) => {
      let lo = Infinity;
      for (const r of lk.rings) for (let k = 0; k < r.length; k += 2) lo = Math.min(lo, this.baseAt(r[k] * U, r[k + 1] * U));
      const level = (lk.level ?? 99) <= 1 ? 0 : Math.max(2, Math.round(lo - 3));
      return { name: lk.name, level, rings: lk.rings };
    });
  }

  platAt(x, z) {
    const gx = clamp((x + HALF) / this.PG, 0, this.PN - 1.001), gz = clamp((z + HALF) / this.PG, 0, this.PN - 1.001);
    const i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j, n = this.PN, P = this.plat;
    const k = j * n + i;
    return (P[k] + (P[k + 1] - P[k]) * fx) * (1 - fz) + (P[k + n] + (P[k + n + 1] - P[k + n]) * fx) * fz;
  }
  /** smooth large scale height (no detail, no coast) */
  baseAt(x, z) {
    const bn = BN + 1;
    const gx = clamp((x + HALF) / BG, 0, BN - 0.001), gz = clamp((z + HALF) / BG, 0, BN - 0.001);
    const i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j, B = this.base;
    const k = j * bn + i;
    return (B[k] + (B[k + 1] - B[k]) * fx) * (1 - fz) + (B[k + bn] + (B[k + bn + 1] - B[k + bn]) * fx) * fz;
  }
  roughAt(x, z) {
    const bn = BN + 1;
    const gx = clamp((x + HALF) / BG, 0, BN - 0.001), gz = clamp((z + HALF) / BG, 0, BN - 0.001);
    const i = Math.floor(gx), j = Math.floor(gz), fx = gx - i, fz = gz - j, B = this.rough;
    const k = j * bn + i;
    return (B[k] + (B[k + 1] - B[k]) * fx) * (1 - fz) + (B[k + bn] + (B[k + bn + 1] - B[k + bn]) * fx) * fz;
  }
  coastAt(x, z) { return sampleCentres(this.coast, MN, MG, x, z); }
  urbanAt(x, z) { return sampleCentres(this.urban, MN, MG, x, z); }
  riverAt(x, z) { return sampleCentres(this.riverWater, MN, MG, x, z); }
  /** lake index (1..) of the cell at (x, z) or 0 */
  lakeIdxAt(x, z) {
    const i = Math.floor((x + HALF) / MG), j = Math.floor((z + HALF) / MG);
    if (i < 0 || j < 0 || i >= MN || j >= MN) return 0;
    return this.lakeIdx[j * MN + i];
  }
  /** water surface of a lake at (x, z), or null */
  lakeLevelAt(x, z) {
    if (sampleCentres(this.lakeIn, MN, MG, x, z) < 0.5) return null;
    const idx = this.lakeIdxAt(x, z);
    return idx ? this.lakes[idx - 1].level : null;
  }

  /** natural height (no airport flattening) */
  naturalHeight(x, z) {
    let h = this.baseAt(x, z);
    const sd = this.coastAt(x, z);
    const r = this.roughAt(x, z);
    // detail: gentle in the lowlands, rugged in the mountains
    const amp = 5 + r * 170;
    h += this.fbm(this.nA, x / 1100, z / 1100, 3) * amp * clamp((h - 3) / 25, 0, 1) + this.fbm(this.nC, x / 380, z / 380, 2) * r * 45;
    // coast: shallow sea outside, land rises from the beach
    if (sd < 0) h = -2.5 - Math.min(45, -sd * 0.006);
    else h = 1.8 + (Math.max(h, 2) - 1.8) * smoothstep(0, 1800, sd);
    // lakes and rivers
    const li = sampleCentres(this.lakeIn, MN, MG, x, z);
    if (li > 0) {
      const idx = this.lakeIdxAt(x, z) || this.lakeIdxAt(x + MG, z) || this.lakeIdxAt(x - MG, z) || this.lakeIdxAt(x, z + MG) || this.lakeIdxAt(x, z - MG);
      if (idx) {
        const lvl = this.lakes[idx - 1].level;
        h = Math.min(h, lerp(h, lvl - 7, smoothstep(0.2, 0.55, li)));
      }
    }
    const rw = this.riverAt(x, z);
    if (rw > 0 && sd > 0) h -= rw * 4;
    return h;
  }

  /** height of the finest mesh vertex (i, j) */
  vertexHeight(i, j) {
    const x = -HALF + i * CELL, z = -HALF + j * CELL;
    let h = this.naturalHeight(x, z);
    const fz = this.flatWeight(x, z);
    if (fz.w > 0) h = lerp(h, fz.elev, fz.w);
    // keep land and sea surfaces apart (no coplanar water / terrain)
    if (h > -1.2 && h < 1.2) h = h >= 0 ? 1.2 + h * 0.5 : -1.2 + h * 0.5;
    return h;
  }

  /** Exact height of the finest triangle mesh. */
  heightAt(x, z) {
    const gx = (x + HALF) / CELL, gz = (z + HALF) / CELL;
    if (gx < 0 || gz < 0 || gx >= VN || gz >= VN) return SEA_FLOOR;
    const i = Math.floor(gx), j = Math.floor(gz);
    const fx = gx - i, fz = gz - j;
    const ha = this.vh(i, j), hb = this.vh(i + 1, j), hc = this.vh(i, j + 1), hd = this.vh(i + 1, j + 1);
    if (fx + fz <= 1) return ha + (hb - ha) * fx + (hc - ha) * fz;
    return hd + (hc - hd) * (1 - fx) + (hb - hd) * (1 - fz);
  }
  /** cached vertex height (small hash cache for the physics queries) */
  vh(i, j) {
    const key = i * 4096 + j;
    const c = this._cache || (this._cache = new Map());
    let h = c.get(key);
    if (h === undefined) {
      h = this.vertexHeight(i, j);
      if (c.size > 4000) c.clear();
      c.set(key, h);
    }
    return h;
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

  /** colour of a terrain face (centroid x, h, z; normal y) */
  faceColor(x, h, z, ny, out, size = CELL) {
    const cell = hash2(Math.floor(x / 430), Math.floor(z / 430));
    const jit = (hash2(Math.floor(x * 0.37), Math.floor(z * 0.41)) - 0.5) * 0.05;
    const fw = this.flatZones.length ? this.flatWeight(x, z).w : 0;
    const lvl = h < 900 ? this.lakeLevelAt(x, z) : null;
    if (h < -0.5) out.copy(COL.seabed);
    else if (lvl !== null && h < lvl) out.copy(COL.seabed);
    else if (fw > 0.55) out.copy(COL.airportGrass);
    else if (size <= CELL && this.riverAt(x, z) > 0.45) out.copy(COL.bank); // the water itself is the river ribbon (roads.js)
    else if (h < 6 && this.coastAt(x, z) < 500) out.copy(COL.sand);
    else {
      const u = this.urbanAt(x, z) + this.nA(x / 900, z / 900) * 0.18;
      const r = this.roughAt(x, z);
      const snowLine = 2250 + this.nC(x / 1500, z / 1500) * 180;
      const vil = this.villages && h < 1400 && size <= 2 * CELL ? this.villages.at(x, z) : 0;
      if (u > 0.62 && ny > 0.85) out.copy(COL.urban[Math.floor(cell * 4) % 4]);
      else if (vil > 0.45 && ny > 0.85) out.copy(COL.village[Math.floor(cell * 3) % 3]);
      else if (ny < 0.7 || (r > 0.5 && ny < 0.8)) out.copy(COL.rock[Math.floor(hash2(x | 0, z | 0) * 3)]);
      else if (h > snowLine) out.copy(COL.snow);
      else if (h > 1750) out.copy(COL.alpine).lerp(COL.rock[0], clamp((h - 1750) / 600, 0, 0.6));
      else {
        const forest = this.nC(x / 2400 + 40, z / 2400 - 12) + r * 0.45 + (h > 450 ? 0.12 : h < 150 ? -0.1 : 0) - (u > 0.3 ? 0.5 : 0);
        if (forest > 0.2 && h > 8) out.copy((h > 600 || r > 0.35 ? COL.conifer : COL.forest)[cell > 0.5 ? 1 : 0]);
        else if (u > 0.4) out.copy(COL.suburb[cell > 0.5 ? 1 : 0]);
        else if (h < 700 && ny > 0.96) {
          // coarse faces average a few fields, so far terrain is no mosaic of big triangles
          const ang = this.nB(x / 23000 + 3, z / 23000 - 5) * 2.2;
          if (size <= CELL) this.fieldColor(x, z, out, ang);
          else {
            const d = size * 0.3, c2 = _fc;
            out.setRGB(0, 0, 0);
            for (const [ox, oz] of [[-d, -d], [d, -d], [-d, d], [d, d]]) { this.fieldColor(x + ox, z + oz, c2, ang); out.r += c2.r / 4; out.g += c2.g / 4; out.b += c2.b / 4; }
          }
        }
        else out.copy(COL.grass[Math.floor(cell * 3) % 3]);
      }
    }
    out.offsetHSL(0, 0, jit);
    return out;
  }

  /** field patchwork: rotated strips whose direction changes from region to region */
  fieldColor(x, z, out, ang) {
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const fu = Math.floor((x * ca + z * sa) / 380), fv = Math.floor((-x * sa + z * ca) / 230);
    if (hash2(fu + 7, fv - 3) < 0.82) return out.copy(COL.field[Math.floor(hash2(fu * 3 + 1, fv * 5 + 2) * COL.field.length)]);
    return out.copy(COL.grass[Math.floor(hash2(fu, fv) * 3) % 3]);
  }

  /** is (x, z) covered by forest (same rule as faceColor) */
  isForest(x, z, h) {
    if (h < 8 || h > 1750) return false;
    const u = this.urbanAt(x, z);
    const r = this.roughAt(x, z);
    const forest = this.nC(x / 2400 + 40, z / 2400 - 12) + r * 0.45 + (h > 450 ? 0.12 : h < 150 ? -0.1 : 0) - (u > 0.3 ? 0.5 : 0);
    return forest > 0.2;
  }
}
