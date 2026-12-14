// Villages: one possible site per grid cell (jittered, hash based, so any
// place can ask "is there a village here?" without generating the rest).
// The terrain paints village ground with it (visible from far away), the
// scenery puts houses and a church on it and the road net connects
// neighbouring villages with small roads.
import { hash2, smoothstep } from '../util/noise.js';

export class VillageField {
  /**
   * @param terrain  terrain of the map
   * @param opts     { grid: cell size (m), prob: base chance of a village per cell }
   */
  constructor(terrain, { grid = 900, prob = 0.55 } = {}) {
    this.t = terrain;
    this.G = grid;
    this.prob = prob;
    this.cache = new Map();
  }

  /** the village of grid cell (a, b) or null */
  site(a, b) {
    const key = a * 100003 + b;
    let s = this.cache.get(key);
    if (s !== undefined) return s;
    s = this.makeSite(a, b);
    this.cache.set(key, s);
    return s;
  }

  makeSite(a, b) {
    const t = this.t, G = this.G;
    const h1 = hash2(a * 3 + 17, b * 5 - 9), h2 = hash2(a * 7 - 3, b * 3 + 41), h3 = hash2(a + 101, b - 77), h4 = hash2(a * 11 + 5, b * 13 + 7);
    const x = (a + 0.18 + 0.64 * h1) * G, z = (b + 0.18 + 0.64 * h2) * G;
    const half = t.size / 2;
    if (Math.abs(x) > half - 1200 || Math.abs(z) > half - 1200) return null;
    const h = t.baseAt(x, z);
    if (h < 4 || h > 1350) return null;
    if (t.coastAt(x, z) < 350) return null;
    if (t.lakeLevelAt(x, z) !== null || t.riverAt(x, z) > 0.05) return null;
    const u = t.urbanAt(x, z);
    if (u > 0.32) return null;
    if (t.flatZones.length && t.flatWeight(x, z).w > 0) return null;
    let p = this.prob;
    const rough = t.roughAt(x, z);
    if (rough > 0.35) p *= 0.35;
    if (t.isForest(x, z, h + 10)) p *= 0.3;
    if (h > 900) p *= 0.5;
    if (h3 > p) return null;
    // size: mostly small villages, sometimes a little town
    const big = h4 > 0.86;
    const r = big ? 230 + h4 * 120 : 75 + h4 * 160;
    return { x, z, r, h, big, id: a * 100003 + b, a, b, rot: hash2(a - 5, b + 13) * Math.PI };
  }

  /** all villages whose centre lies in the rectangle */
  sitesIn(x0, z0, x1, z1) {
    const G = this.G, out = [];
    for (let b = Math.floor(z0 / G); b <= Math.floor(z1 / G); b++) {
      for (let a = Math.floor(x0 / G); a <= Math.floor(x1 / G); a++) {
        const s = this.site(a, b);
        if (s && s.x >= x0 && s.x < x1 && s.z >= z0 && s.z < z1) out.push(s);
      }
    }
    return out;
  }

  /** 0..1: how much (x, z) is inside a village (for the ground colour) */
  at(x, z) {
    const G = this.G, a0 = Math.floor(x / G), b0 = Math.floor(z / G);
    let best = 0;
    for (let b = b0 - 1; b <= b0 + 1; b++) {
      for (let a = a0 - 1; a <= a0 + 1; a++) {
        const s = this.site(a, b);
        if (!s) continue;
        const d = Math.hypot(x - s.x, z - s.z);
        if (d < s.r * 1.1) best = Math.max(best, 1 - smoothstep(s.r * 0.6, s.r * 1.1, d));
      }
    }
    return best;
  }

  /** the two nearest neighbours of a village (within reach) */
  neighbours(s) {
    if (s.nb) return s.nb;
    const G = this.G, list = [];
    for (let b = s.b - 2; b <= s.b + 2; b++) {
      for (let a = s.a - 2; a <= s.a + 2; a++) {
        if (a === s.a && b === s.b) continue;
        const o = this.site(a, b);
        if (!o) continue;
        const d = Math.hypot(o.x - s.x, o.z - s.z);
        if (d < G * 2.3) list.push([d, o]);
      }
    }
    list.sort((p, q) => p[0] - q[0]);
    s.nb = list.slice(0, s.big ? 3 : 2).map((e) => e[1]);
    return s.nb;
  }

  /** small roads between neighbouring villages that touch the rectangle */
  roadsIn(x0, z0, x1, z1) {
    const m = this.G * 2.5;
    const sites = this.sitesIn(x0 - m, z0 - m, x1 + m, z1 + m);
    const seen = new Set(), out = [];
    for (const s of sites) {
      for (const o of this.neighbours(s)) {
        const key = s.id < o.id ? `${s.id}:${o.id}` : `${o.id}:${s.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (Math.max(s.x, o.x) < x0 || Math.min(s.x, o.x) > x1 || Math.max(s.z, o.z) < z0 || Math.min(s.z, o.z) > z1) continue;
        // gently curved: two bends offset sideways
        const dx = o.x - s.x, dz = o.z - s.z, L = Math.hypot(dx, dz);
        const nx = -dz / L, nz = dx / L;
        const k1 = (hash2(s.a + o.a, s.b - o.b) - 0.5) * 0.22 * L, k2 = (hash2(s.b + o.b, s.a - o.a + 3) - 0.5) * 0.22 * L;
        out.push({ cls: 4, pts: [s.x, s.z, s.x + dx * 0.33 + nx * k1, s.z + dz * 0.33 + nz * k1, s.x + dx * 0.67 + nx * k2, s.z + dz * 0.67 + nz * k2, o.x, o.z] });
      }
    }
    return out;
  }
}
