// Airliner fuselage: a smooth profile (nose, cylinder, tail cone, optional
// upper-deck bubble like the 747 hump) turned into a faceted low-poly shell.
// Windows, doors and cheatlines are painted into a texture instead of being
// cut into the mesh: their outlines stay crisp and nothing overlaps (no
// z-fighting). The cockpit windows are defined by the view from the pilots'
// eyes (azimuth / elevation), so from inside the frames are thin, straight
// and in the right places; the inner lining uses the same picture as an
// alpha cut-out.
// Model frame: +X right, +Y up, -Z forward.
import * as THREE from 'three';

const DEG = 180 / Math.PI;
export const RING_N = 40; // facets around the fuselage
export const LINING_SCALE = 0.96; // inner lining relative to the skin

// ---------------------------------------------------------------- curves
/** monotone cubic interpolation (no overshoot) through (xs, ys) */
function pchip(xs, ys) {
  const n = xs.length;
  if (n === 1) return () => ys[0];
  const h = [], d = [];
  for (let i = 0; i < n - 1; i++) { h.push(xs[i + 1] - xs[i]); d.push((ys[i + 1] - ys[i]) / h[i]); }
  const m = new Array(n);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const t = (x - xs[i]) / h[i], t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1];
  };
}
const channels = (A) => A[0].slice(1).map((_, c) => pchip(A.map((a) => a[0]), A.map((a) => a[c + 1])));

// base tail cone (A320 units, starts at the end of the cylinder, z 9):
// [z, half width, half height, centre height]
const TAIL_BASE = [[9.0, 1.98, 2.07, 0], [12.5, 1.72, 1.78, 0.28], [16.5, 1.12, 1.15, 0.8], [20.2, 0.5, 0.48, 1.3], [21.6, 0.18, 0.18, 1.42]];

/**
 * Fuselage profile of a type. hull = {
 *   body: { rx, ry, y0 }           constant section
 *   nose: [[z, top, bottom, halfWidth], ...]   ends on the body section
 *   cylEnd, tailK (length scale of the tail cone),
 *   hump: [[z, top, halfWidth, halfHeight], ...]   optional upper bubble
 * }
 */
export function makeProfile(H) {
  const B = H.body;
  const kx = B.rx / 1.98, ky = B.ry / 2.07, kz = H.tailK || kx;
  const tail = TAIL_BASE.map(([z, rx, ry, y0]) => [H.cylEnd + (z - 9.0) * kz, B.y0 + ky * (y0 + ry), B.y0 + ky * (y0 - ry), kx * rx]);
  const [nT, nB, nW] = channels(H.nose);
  const [tT, tB, tW] = channels(tail);
  const hump = H.hump ? channels(H.hump) : null;
  const zTip = H.nose[0][0], zNoseEnd = H.nose[H.nose.length - 1][0], zEnd = tail[tail.length - 1][0];
  const hz0 = H.hump ? H.hump[0][0] : 0, hz1 = H.hump ? H.hump[H.hump.length - 1][0] : 0;
  const at = (z) => {
    let top, bot, hw;
    if (z <= zNoseEnd) { top = nT(z); bot = nB(z); hw = nW(z); }
    else if (z <= H.cylEnd) { top = B.y0 + B.ry; bot = B.y0 - B.ry; hw = B.rx; }
    else { top = tT(z); bot = tB(z); hw = tW(z); }
    const s = { z, y0: (top + bot) / 2, ry: Math.max(0.01, (top - bot) / 2), rx: Math.max(0.01, hw), b: null };
    if (hump && z >= hz0 && z <= hz1) {
      const bt = hump[0](z), bw = hump[1](z), br = hump[2](z);
      s.b = { y0: bt - br, ry: br, rx: bw };
    }
    return s;
  };
  return { at, zTip, zNoseEnd, zEnd, cylEnd: H.cylEnd, body: B, hz0, hz1, kx };
}

/** distance from the section centre to the skin along (sn, cs) (angle from the top) */
export function ringR(s, sn, cs) {
  let r = 1 / Math.sqrt((sn / s.rx) ** 2 + (cs / s.ry) ** 2);
  if (s.b) {
    const b = s.b, dy = s.y0 - b.y0;
    const A = (sn / b.rx) ** 2 + (cs / b.ry) ** 2, Bq = (2 * cs * dy) / (b.ry * b.ry), C = (dy / b.ry) ** 2 - 1;
    const disc = Bq * Bq - 4 * A * C;
    if (disc >= 0) r = Math.max(r, (-Bq + Math.sqrt(disc)) / (2 * A));
  }
  return r;
}

/** half width of the skin at height y (0 if above / below) */
export function halfWidthAt(s, y) {
  let w = 0;
  const e = (rx, ry, y0) => { const f = (y - y0) / ry; if (f > -1 && f < 1) w = Math.max(w, rx * Math.sqrt(1 - f * f)); };
  e(s.rx, s.ry, s.y0);
  if (s.b) e(s.b.rx, s.b.ry, s.b.y0);
  return w;
}
/** height of the skin's crown at lateral offset x */
export function topAt(s, x) {
  let t = -1e9;
  const e = (rx, ry, y0) => { const f = x / rx; if (f > -1 && f < 1) t = Math.max(t, y0 + ry * Math.sqrt(1 - f * f)); };
  e(s.rx, s.ry, s.y0);
  if (s.b) e(s.b.rx, s.b.ry, s.b.y0);
  return t;
}
/** the same for the inner lining (skin scaled about the section centre) */
export const liningHalfWidth = (s, y) => LINING_SCALE * halfWidthAt(s, s.y0 + (y - s.y0) / LINING_SCALE);
export const liningTop = (s, x) => s.y0 + LINING_SCALE * (topAt(s, x / LINING_SCALE) - s.y0);

// ---------------------------------------------------------------- geometry
/**
 * Shell through the stations zs. u runs along [u0z, u1z], v around (0 at the
 * top, increasing towards +x). inward: winding for the inside view.
 */
export function shellGeometry(prof, zs, u0z, u1z, { scale = 1, inward = false } = {}) {
  const N = RING_N;
  const rings = zs.map((z) => {
    const s = prof.at(z);
    const pts = [];
    for (let j = 0; j <= N; j++) {
      const a = (j / N) * Math.PI * 2, sn = Math.sin(a), cs = Math.cos(a);
      const r = ringR(s, sn, cs) * scale;
      pts.push([sn * r, s.y0 + cs * r, z]);
    }
    return pts;
  });
  const pos = [], uv = [];
  const P = (i, j) => { pos.push(...rings[i][j]); uv.push((zs[i] - u0z) / (u1z - u0z), j / N); };
  for (let i = 0; i < zs.length - 1; i++) {
    for (let j = 0; j < N; j++) {
      const quad = inward ? [[i, j], [i + 1, j + 1], [i + 1, j], [i, j], [i, j + 1], [i + 1, j + 1]] : [[i, j], [i + 1, j], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i, j + 1]];
      for (const [a, b] of quad) P(a, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

/** flat disc closing a ring of the shell at z (facing -z or +z) */
export function capGeometry(prof, z, scale, facePlusZ) {
  const s = prof.at(z), N = RING_N;
  const pts = [];
  for (let j = 0; j <= N; j++) {
    const a = (j / N) * Math.PI * 2, r = ringR(s, Math.sin(a), Math.cos(a)) * scale;
    pts.push([Math.sin(a) * r, s.y0 + Math.cos(a) * r, z]);
  }
  const c = [0, s.y0, z], pos = [];
  for (let j = 0; j < N; j++) pos.push(...c, ...(facePlusZ ? pts[j + 1] : pts[j]), ...(facePlusZ ? pts[j] : pts[j + 1])); // counter-clockwise seen from the side it faces
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------- windows
// cockpit windows as seen from the pilot's eye: azimuth (0 ahead, + outboard)
// and elevation ranges in degrees
const COCKPIT_WINDOWS = [
  { az0: -90, az1: 27, el0: -17, el1: 13, post: true }, // windscreen (inboard edge: centre post)
  { az0: 31, az1: 66, el0: -15, el1: 11 }, // side window
  { az0: 70, az1: 104, el0: -13, el1: 9 }, // sliding window
];
const POST = 0.045; // half width of the centre post (base units)

/** signed distance in degrees to the nearest cockpit window edge (> 0 inside) */
export function cockpitMargin(eye, kc, x, y, z) {
  const ax = Math.abs(x);
  const dx = ax - Math.abs(eye[0]), dy = y - eye[1], dz = z - eye[2];
  const hz = Math.hypot(dx, dz), dist = Math.hypot(hz, dy);
  if (dist > 3.4 * kc || dist < 0.2) return -99;
  const az = Math.atan2(dx, -dz) * DEG, el = Math.atan2(dy, hz) * DEG;
  let best = -99;
  for (const W of COCKPIT_WINDOWS) {
    let m = Math.min(az - W.az0, W.az1 - az, el - W.el0, W.el1 - el);
    if (W.post) m = Math.min(m, ((ax - POST * kc) / dist) * DEG);
    if (m > best) best = m;
  }
  return best;
}

// ---------------------------------------------------------------- textures
const rgb = (hex) => { const c = new THREE.Color(hex); return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)]; };

function dataTexture(data, w, h) {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/** signed distance to a rounded rectangle (half sizes hw, hh, corner radius r); < 0 inside */
function sdRound(du, dv, hw, hh, r) {
  const qx = Math.abs(du) - (hw - r), qy = Math.abs(dv) - (hh - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
/** coverage of an edge at signed distance d (< 0 inside) with a soft width w */
const cover = (d, w) => clamp01(0.5 - d / w);
const mix = (out, c, a) => { if (a <= 0) return; for (let i = 0; i < 3; i++) out[i] += (c[i] - out[i]) * a; };

/**
 * Livery painter: returns a function (x, y, z, s, out) writing an RGB colour.
 * T.hull: rows (passenger windows), doors, stripes; T.livery: belly etc.
 * Edges are blended over about one texel, so they stay smooth.
 */
function makePainter(T, eye, kc) {
  const H = T.hull, L = T.livery;
  const C = {
    white: rgb(L.base || '#f2f3f5'), belly: rgb(L.belly || '#cfd5dc'), win: rgb('#1b2431'), winHi: rgb('#3a4f66'), frame: rgb('#14181d'),
    door: rgb('#9aa3ab'), paxWin: rgb('#1e2733'), paxRim: rgb('#b4bbc2'),
  };
  const stripes = (H.stripes || []).map((s) => ({ ...s, c: rgb(s.color) }));
  const rows = H.rows || [];
  const doors = H.doors || [];
  const W = 0.012; // soft edge width in metres (about a texel of the body texture)
  const tmp = [0, 0, 0];
  return (x, y, z, s, out) => {
    // base: white / belly with a soft line
    const fb = cover(y - (s.y0 - 0.42 * s.ry), 0.03);
    for (let i = 0; i < 3; i++) out[i] = C.white[i] + (C.belly[i] - C.white[i]) * fb;
    const sideness = Math.abs(x) / s.rx; // 1 at the widest point
    for (const st of stripes) {
      if (z < st.z0 || z > st.z1 || sideness < 0.3) continue;
      mix(out, st.c, Math.min(cover(st.y0 - y, W), cover(y - st.y1, W)));
    }
    if (sideness > 0.45) {
      for (const r of rows) {
        const dv = y - r.y;
        if (Math.abs(dv) > r.h / 2 + 0.05 || z < r.z0 - r.w || z > r.z1 + r.w) continue;
        const n = Math.max(0, Math.min(Math.round((r.z1 - r.z0) / r.step), Math.round((z - r.z0) / r.step)));
        const zc = r.z0 + n * r.step;
        if ((r.skip || []).some(([a, b]) => zc > a && zc < b)) continue;
        const d = sdRound(z - zc, dv, r.w / 2, r.h / 2, r.w * 0.45);
        mix(out, C.paxRim, cover(d - 0.018, W));
        mix(out, C.paxWin, cover(d, W));
      }
      for (const d of doors) {
        const zc = (d.z0 + d.z1) / 2, yc = (d.y0 + d.y1) / 2;
        const sd = sdRound(z - zc, y - yc, (d.z1 - d.z0) / 2, (d.y1 - d.y0) / 2, 0.16);
        mix(out, C.door, cover(Math.abs(sd) - 0.016, W));
        mix(out, C.paxWin, cover(sdRound(z - zc, y - (d.y1 - 0.42), 0.09, 0.12, 0.08), W));
      }
    }
    // cockpit windows (eye based, margin in degrees)
    const m = cockpitMargin(eye, kc, x, y, z);
    const mask = L.mask || 0; // dark painted surround of the windows ("raccoon mask")
    if (m > -1.5 - mask) {
      const dist = Math.hypot(x - Math.sign(x) * Math.abs(eye[0]), y - eye[1], z - eye[2]);
      const wDeg = (W / dist) * 57.3;
      if (mask) mix(out, C.frame, cover(-m - mask, wDeg * 2));
      mix(out, C.frame, cover(-m - 0.45, wDeg));
      const f = clamp01((y - eye[1] + 0.2 * kc) / (0.6 * kc)); // a little sky reflection at the top
      for (let i = 0; i < 3; i++) tmp[i] = C.win[i] + (C.winHi[i] - C.win[i]) * f;
      mix(out, tmp, cover(-m, wDeg));
    }
  };
}

/** paint a W x H texture over [z0, z1] x the full ring; fn(x, y, z, s, outRGB) -> alpha (optional) */
function paintTexture(prof, z0, z1, W, Hh, fn, { liningFn = null } = {}) {
  const data = new Uint8Array(W * Hh * 4);
  const lin = liningFn ? new Uint8Array(W * Hh * 4) : null;
  const sn = new Float32Array(Hh), cs = new Float32Array(Hh);
  for (let j = 0; j < Hh; j++) { const a = ((j + 0.5) / Hh) * Math.PI * 2; sn[j] = Math.sin(a); cs[j] = Math.cos(a); }
  const out = [0, 0, 0];
  for (let i = 0; i < W; i++) {
    const z = z0 + ((i + 0.5) / W) * (z1 - z0);
    const s = prof.at(z);
    for (let j = 0; j < Hh; j++) {
      const r = ringR(s, sn[j], cs[j]);
      const x = sn[j] * r, y = s.y0 + cs[j] * r;
      const o = (j * W + i) * 4;
      fn(x, y, z, s, out);
      data[o] = out[0]; data[o + 1] = out[1]; data[o + 2] = out[2]; data[o + 3] = 255;
      if (lin) {
        const a = liningFn(x * LINING_SCALE, s.y0 + (y - s.y0) * LINING_SCALE, z, s, out);
        lin[o] = out[0]; lin[o + 1] = out[1]; lin[o + 2] = out[2]; lin[o + 3] = a;
      }
    }
  }
  return { tex: dataTexture(data, W, Hh), lining: lin ? dataTexture(lin, W, Hh) : null };
}

const cache = new WeakMap();
/**
 * Hull textures of a type (cached): nose (high resolution, cockpit windows),
 * body, and the cockpit lining (alpha cut-out) when withLining.
 */
export function hullTextures(T, prof, cockpit, split, withLining) {
  let c = cache.get(T);
  const eye = cockpit.eye, kc = cockpit.k;
  const paint = () => makePainter(T, eye, kc);
  if (!c) {
    c = {};
    c.body = paintTexture(prof, split, prof.zEnd, 4096, 1024, paint()).tex;
    cache.set(T, c);
  }
  if (!c.nose || (withLining && !c.lining)) {
    const IN = { hi: rgb('#cfcbc2'), lo: rgb('#8a867e'), rim: rgb('#6c6962'), ceil: rgb('#bdb9b0') };
    const liningFn = withLining ? (x, y, z, s, out) => {
      const m = cockpitMargin(eye, kc, x, y, z);
      out[0] = IN.lo[0]; out[1] = IN.lo[1]; out[2] = IN.lo[2];
      mix(out, IN.hi, cover(eye[1] - 0.42 * kc - y, 0.03 * kc));
      mix(out, IN.ceil, cover(eye[1] + 0.35 * kc - y, 0.03 * kc) < 1 ? 1 - cover(eye[1] + 0.35 * kc - y, 0.03 * kc) : 0);
      mix(out, IN.rim, cover(-m - 0.8, 0.6));
      // alpha as a little distance field: the 0.5 line is the window edge,
      // bilinear filtering keeps it smooth
      return Math.round(255 * clamp01(0.5 - m / 0.6));
    } : null;
    const r = paintTexture(prof, prof.zTip, split, 1024, 2048, paint(), { liningFn });
    c.nose = r.tex;
    if (r.lining) c.lining = r.lining;
  }
  return c;
}
