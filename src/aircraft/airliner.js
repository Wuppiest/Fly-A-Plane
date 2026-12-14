// Shared builder for the airliners (A320neo, A380, 747). Each type is a
// config: fuselage (nose + cylinder + tail cone from one ring profile),
// optional upper-deck hump, swept wing with flaps / ailerons / spoilers,
// engines, tail, landing gear, livery and a glass cockpit.
//
// The cockpit is always built in "A320 nose units" and scaled with the nose
// (factor k), so windows, panel and seats line up for every size.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintByNormal } from '../util/geo.js';
import { add, box, beam, mat, vcMat, surface, hinged, PROFILE_WEDGE, wheel } from './modelkit.js';
import { buildPilot } from './exterior.js';

const D = Math.PI / 180;

// ---------------------------------------------------------------- ring profile
// half profile angles from the top (right side), mirrored for the left.
// Fine steps in the upper half give clean window edges.
const ANG = [0, 4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 125, 150, 180].map((a) => a * D);
const mirror = (A) => A.concat(A.slice(1, -1).reverse().map((a) => 2 * Math.PI - a));
const RING = mirror(ANG);
// a station may carry its own angle list (st[4]): window edges pinned to ring vertices
const ringPts = ([z, rx, ry, y0, A], k = 1) => (A ? mirror(A) : RING).map((a) => new THREE.Vector3(Math.sin(a) * rx * k, y0 + Math.cos(a) * ry * k, z));
const FIXED = [0, 1, 11, 12, 13, 14]; // top (centre post) and lower half keep their angles
/** angle list with some vertices moved to given angles, the rest spread evenly between */
function pinnedAngles(pins) {
  const A = ANG.slice();
  const anchors = new Map(FIXED.map((i) => [i, ANG[i]]));
  for (const [i, a] of Object.entries(pins)) anchors.set(+i, a);
  const idx = [...anchors.keys()].sort((a, b) => a - b);
  for (let n = 0; n < idx.length - 1; n++) {
    const i0 = idx[n], i1 = idx[n + 1], a0 = anchors.get(i0), a1 = anchors.get(i1);
    for (let i = i0; i <= i1; i++) A[i] = a0 + ((a1 - a0) * (i - i0)) / (i1 - i0);
  }
  return A;
}

// base (A320-sized) nose: z, half width, half height, centre height.
// Low nose crown: the windscreen slopes steeply (good view over the nose).
const NOSE_COCKPIT = [
  [-15.6, 0.04, 0.04, -0.66], [-15.25, 0.62, 0.45, -0.62], [-14.6, 1.18, 0.8, -0.55], [-13.6, 1.62, 1.62, -0.15],
  [-12.2, 1.92, 1.98, -0.04], [-11.6, 1.95, 2.03, -0.02], [-10.5, 1.98, 2.07, 0],
];
// round nose without windows (747 lower deck)
const NOSE_ROUND = [
  [-15.6, 0.04, 0.04, -0.45], [-15.25, 0.8, 0.75, -0.38], [-14.6, 1.35, 1.35, -0.25], [-13.6, 1.72, 1.8, -0.12],
  [-12.2, 1.93, 2.02, -0.03], [-11.6, 1.96, 2.05, -0.01], [-10.5, 1.98, 2.07, 0],
];
// extra rings in the cockpit so window and pillar edges fall on ring lines
const NOSE_Z = [-15.6, -15.25, -14.6, -14.35, -14.1, -13.85, -13.66, -13.52, -13.2, -12.9, -12.76, -12.64, -12.2, -11.75, -11.6, -10.5];
const TAIL_BASE = [[12.5, 1.72, 1.78, 0.28], [16.5, 1.12, 1.15, 0.8], [20.2, 0.5, 0.48, 1.3], [21.6, 0.18, 0.18, 1.42]];
function interp(anchors, z) {
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i], b = anchors[i + 1];
    if (z >= a[0] - 1e-6 && z <= b[0] + 1e-6) {
      const f = (z - a[0]) / (b[0] - a[0]);
      return [z, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f, a[3] + (b[3] - a[3]) * f];
    }
  }
  return anchors[anchors.length - 1];
}
// window edges (base units): windscreen bottom, side window bottom / top
const WS_Y = 0.3, SW_Y0 = 0.38, SW_Y1 = 1.22;
const pinAngle = (y, y0, ry, lo, hi) => {
  const c = (y - y0) / ry;
  if (c >= 1 || c <= -1) return null;
  return Math.min(hi, Math.max(lo, Math.acos(c)));
};
function noseStations(anchors) {
  return NOSE_Z.map((z) => {
    const st = interp(anchors, z);
    if (anchors !== NOSE_COCKPIT) return st;
    const [, , ry, y0] = st;
    let pins = null;
    if (z > -14.5 && z < -13.6) {
      const a = pinAngle(WS_Y, y0, ry, 15 * D, 95 * D);
      if (a) pins = { 8: a };
    } else if (z > -13.6 && z < -11.7) {
      const a5 = pinAngle(SW_Y1, y0, ry, 15 * D, 60 * D), a9 = pinAngle(SW_Y0, y0, ry, 65 * D, 95 * D);
      if (a5 && a9) pins = { 5: a5, 9: a9 };
    }
    return pins ? [...st, pinnedAngles(pins)] : st;
  });
}

/** cockpit window openings, in base nose units (face centroid) */
function cockpitWindow(b) {
  if (b.z > -14.55 && b.z < -13.66) return b.y > WS_Y && Math.abs(b.x) > 0.07; // windscreen (centre post)
  if (b.z > -13.52 && b.z < -11.75) return b.y > SW_Y0 && b.y < SW_Y1 && Math.abs(b.z + 12.7) > 0.06; // side windows
  return false;
}

/**
 * Shell from station rings. colour(centroid, j) -> colour or null (face left
 * out). The centroid is taken on the unscaled rings, so a slightly smaller
 * inner lining (scale < 1) leaves out exactly the same faces.
 */
function shell(stations, colour, { inward = false, scale = 1, capStart = false, capEnd = false, capColour = '#888' } = {}) {
  const pos = [], col = [];
  const c = new THREE.Color();
  const push = (pts, colr) => {
    for (const p of pts) pos.push(p.x, p.y, p.z);
    c.set(colr);
    for (let m = 0; m < pts.length; m++) col.push(c.r, c.g, c.b);
  };
  const rings = stations.map((s) => ringPts(s, scale));
  const base = stations.map((s) => ringPts(s, 1));
  const n = RING.length;
  const cen = new THREE.Vector3();
  for (let i = 0; i < rings.length - 1; i++) {
    const r0 = rings[i], r1 = rings[i + 1];
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      cen.copy(base[i][j]).add(base[i][k]).add(base[i + 1][j]).add(base[i + 1][k]).multiplyScalar(0.25);
      const colr = colour(cen, j);
      if (!colr) continue;
      // outward winding (inside: reversed)
      if (inward) push([r0[j], r1[k], r1[j], r0[j], r0[k], r1[k]], colr);
      else push([r0[j], r1[j], r1[k], r0[j], r1[k], r0[k]], colr);
    }
  }
  const cap = (r, z0, plusZ) => {
    const ctr = new THREE.Vector3(0, r.reduce((s, p) => s + p.y, 0) / r.length, z0);
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      push(plusZ ? [ctr, r[k], r[j]] : [ctr, r[j], r[k]], capColour);
    }
  };
  if (capStart) cap(rings[0], stations[0][0], inward);
  if (capEnd) cap(rings[rings.length - 1], stations[stations.length - 1][0], !inward);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** x of the (faceted) hull surface at height y on the right side, and the facet tilt */
function surfAt([, rx, ry, y0], y) {
  for (let i = 0; i < ANG.length - 1; i++) {
    const ya = y0 + Math.cos(ANG[i]) * ry, yb = y0 + Math.cos(ANG[i + 1]) * ry;
    if (y <= ya && y >= yb) {
      const xa = Math.sin(ANG[i]) * rx, xb = Math.sin(ANG[i + 1]) * rx;
      const f = (ya - y) / (ya - yb);
      return { x: xa + (xb - xa) * f, tilt: Math.atan2(xb - xa, ya - yb) };
    }
  }
  return { x: 0, tilt: 0 };
}

/** nose placement: model = k * base + (0, y, off) */
const noseOff = (H) => H.tipZ + 15.6 * H.k;
const toModel = (H, p) => [p[0] * H.k, p[1] * H.k + (H.y || 0), p[2] * H.k + noseOff(H)];

/** fuselage stations of a hull config */
function hullStations(H) {
  const k = H.k, off = noseOff(H), y = H.y || 0;
  const st = noseStations(H.nose === 'round' ? NOSE_ROUND : NOSE_COCKPIT).map(([z, rx, ry, y0, A]) => [k * z + off, k * rx, k * ry, k * y0 + y, A]);
  const zc0 = st[st.length - 1][0];
  const cuts = [...new Set(H.cuts || [])].filter((z) => z > zc0 + 0.05 && z < H.cylEnd - 0.05).sort((a, b) => a - b);
  for (const z of cuts) st.push([z, k * 1.98, k * 2.07, y]);
  if (H.taper) {
    for (const s of H.taper) st.push(s); // custom end (747 hump sinks into the main deck)
  } else {
    st.push([H.cylEnd, k * 1.98, k * 2.07, y]);
    const ts = H.tailStretch || 1;
    for (const [z, rx, ry, y0] of TAIL_BASE) st.push([H.cylEnd + (z - 9.0) * k * ts, k * rx, k * ry, k * y0 + y]);
  }
  return st;
}

/** the eye point of a type (captain's seat) */
export function airlinerEye(T) {
  const H = T.cockpitHull === 'hump' ? T.hump : T.hull;
  return toModel(H, [-0.55, 0.92, -12.9]);
}

// ---------------------------------------------------------------- model
export function buildAirliner(T, { interior = false } = {}) {
  const root = new THREE.Group();
  const parts = {};
  const L = T.livery;
  const C = {
    white: '#f2f3f5', door: '#d3d9df', belly: L.belly || '#cfd5dc', window: '#1a2331', grey: '#a9b0b8', dark: '#2b2f35',
    fan: '#24272b', metal: '#c2c7cc', tire: '#1d1d1d', gear: '#d9dcdf', inlet: '#8d939a',
  };

  // ---------------- fuselage (+ hump), windows, doors ----------------
  const paintHull = (H, withCockpit) => {
    const st = hullStations(H);
    const ry = H.k * 2.07, y = H.y || 0, off = noseOff(H);
    const b = new THREE.Vector3();
    const geo = shell(st, (c) => {
      if (withCockpit) {
        b.set(c.x / H.k, (c.y - y) / H.k, (c.z - off) / H.k);
        if (cockpitWindow(b)) return C.window;
      }
      for (const d of H.doors || []) {
        if (c.z > d.z0 && c.z < d.z1 && c.y > d.y0 && c.y < d.y1 && Math.abs(c.x) > H.k * 0.8) return C.door;
      }
      if (H.cheat && Math.abs(c.x) > H.k * 1.2 && c.y > H.cheat[0] && c.y < H.cheat[1] && c.z > H.cheat[2] && c.z < H.cheat[3]) return L.cheat;
      return c.y < y - ry * 0.5 ? C.belly : C.white;
    }, { capEnd: true, capColour: C.grey });
    add(root, geo, vcMat);
    // passenger windows: small dark boxes standing proud of the skin facet
    const geos = [];
    const ring = [0, H.k * 1.98, H.k * 2.07, y];
    for (const row of H.rows || []) {
      const { x, tilt } = surfAt(ring, row.y);
      for (let z = row.z0; z <= row.z1 + 1e-6; z += row.step) {
        if ((row.skip || []).some(([a, bb]) => z > a && z < bb)) continue;
        for (const s of [-1, 1]) geos.push(new THREE.BoxGeometry(0.06, row.h, row.w).rotateZ(s * tilt).translate(s * (x + 0.004), row.y, z));
      }
    }
    if (geos.length) add(root, mergeGeometries(geos), C.window);
  };
  paintHull(T.hull, T.cockpitHull !== 'hump');
  if (T.hump) paintHull(T.hump, T.cockpitHull === 'hump');

  // ---------------- wings ----------------
  const W = T.wing;
  const dih = Math.tan(W.dihedral * D);
  const lerp = (A, B, s) => {
    const f = (s - A.s) / (B.s - A.s);
    return { s, le: A.le + (B.le - A.le) * f, te: A.te + (B.te - A.te) * f, t: A.t + (B.t - A.t) * f };
  };
  const wAt = (s) => (s <= W.kink.s ? lerp(W.root, W.kink, s) : lerp(W.kink, W.tip, s));
  const wingY = (s) => W.y + (s - W.root.s) * dih;
  const skinW = (n) => (n.y > -0.3 ? C.white : C.belly);
  const span = W.tip.s;
  const F = W.flapFrac || 0.24;
  const cs = (s) => (wAt(s).te - wAt(s).le) * F; // control surface chord
  const sIn = W.flapStart, sK = W.kink.s, sOut = span * 0.72, sAil = span * 0.95;
  parts.flaps = []; parts.ailerons = []; parts.spoilers = [];
  for (const side of [-1, 1]) {
    const map = (s, cz, nn) => [side * s, wingY(s) + nn, cz];
    const seg = (a, b) => add(root, paintByNormal(surface(map, a, b), skinW), vcMat);
    const cutAt = (s) => ({ ...wAt(s), te: wAt(s).te - cs(s) });
    seg(wAt(W.root.s), wAt(sIn));
    seg(cutAt(sIn), cutAt(sK));
    seg(cutAt(sK), cutAt(sOut));
    seg(cutAt(sOut), cutAt(sAil));
    seg(wAt(sAil), wAt(span));
    const surf = (s0, s1) => {
      const a = wAt(s0), b = wAt(s1);
      const ra = { s: s0, le: a.te - cs(s0), te: a.te, t: a.t * 0.3 };
      const rb = { s: s1, le: b.te - cs(s1), te: b.te, t: b.t * 0.3 };
      const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), skinW);
      return hinged(root, g, vcMat, map(s0, ra.le, 0), map(s1, rb.le, 0));
    };
    const gap = 0.02 * span / 17;
    parts.flaps.push({ pivot: surf(sIn + gap, sK - gap), side });
    parts.flaps.push({ pivot: surf(sK + gap, sOut - gap), side });
    parts.ailerons.push({ pivot: surf(sOut + gap, sAil - gap), side });
    // spoiler panels on the upper surface, ahead of the flaps
    for (const [s0, s1] of [[sIn + (sK - sIn) * 0.25, sK - gap * 3], [sK + gap * 3, sK + (sOut - sK) * 0.85]]) {
      const a = wAt(s0), b = wAt(s1);
      const ca = (a.te - a.le) * 0.16, cb = (b.te - b.le) * 0.16;
      const ya = a.t * 0.18 + 0.005, yb = b.t * 0.18 + 0.005;
      const pa = map(s0, a.te - cs(s0) - ca, ya), pb = map(s1, b.te - cs(s1) - cb, yb);
      const q = [pa, pb, map(s1, b.te - cs(s1) - 0.04, yb * 0.6), map(s0, a.te - cs(s0) - 0.04, ya * 0.6)];
      const P = [q[0], q[1], q[2], q[0], q[2], q[3]];
      const ordered = side > 0 ? [P[0], P[2], P[1], P[3], P[5], P[4]] : P;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(ordered.flat(), 3));
      g.computeVertexNormals();
      parts.spoilers.push({ pivot: hinged(root, paintByNormal(g, () => C.white), vcMat, pa, pb), side });
    }
    // winglet / sharklet
    if (W.winglet) {
      const wl = W.winglet, t = W.tip;
      const map2 = (h, cz, nn) => [side * (span + nn * 0.2 + h * Math.tan(wl.cant * D)), wingY(span) + h, cz];
      add(root, paintByNormal(surface(map2, { s: 0, le: t.le, te: t.te, t: t.t }, { s: wl.h, le: t.le + wl.sweep, te: t.te + wl.sweep * 0.4, t: t.t * 0.35 }), () => L.winglet), vcMat);
      if (wl.down) {
        const map3 = (h, cz, nn) => [side * (span + nn * 0.2), wingY(span) - h, cz];
        add(root, paintByNormal(surface(map3, { s: 0, le: t.le, te: t.te, t: t.t }, { s: wl.down, le: t.le + wl.sweep * 0.5, te: t.te, t: t.t * 0.4 }), () => L.winglet), vcMat);
      }
    }
  }
  // wing-to-body fairing
  {
    const f = T.fairing;
    add(root, paintByNormal(new THREE.BoxGeometry(f.w, f.h, f.d).translate(0, f.y, f.z), () => C.belly), vcMat);
  }

  // ---------------- engines ----------------
  const inletMat = new THREE.MeshLambertMaterial({ color: C.inlet, side: THREE.BackSide, flatShading: true });
  for (const e of T.engines) {
    const g = new THREE.Group();
    g.position.set(e.x, e.y, e.z);
    root.add(g);
    const r = e.r, Ln = e.len;
    // rotateX(-90deg) puts the cylinder's top radius at the front (-z)
    add(g, new THREE.CylinderGeometry(r, r * 0.85, Ln, 14, 1, true).rotateX(-Math.PI / 2), C.white);
    add(g, new THREE.CylinderGeometry(r * 0.9, r * 0.79, Ln, 14, 1, true).rotateX(-Math.PI / 2), inletMat);
    add(g, new THREE.RingGeometry(r * 0.9, r, 14, 1), C.metal, 0, 0, -Ln / 2).rotation.y = Math.PI;
    add(g, new THREE.CircleGeometry(r * 0.885, 14), C.fan, 0, 0, -Ln / 2 + r * 0.46).rotation.y = Math.PI;
    add(g, new THREE.ConeGeometry(r * 0.28, r * 0.5, 10).rotateX(-Math.PI / 2), C.metal, 0, 0, -Ln / 2 + r * 0.25);
    add(g, new THREE.CylinderGeometry(r * 0.6, r * 0.5, r, 12).rotateX(-Math.PI / 2), C.grey, 0, -0.04 * r, Ln / 2 + r * 0.45);
    add(g, new THREE.ConeGeometry(r * 0.35, r * 0.85, 10).rotateX(Math.PI / 2), C.dark, 0, -0.04 * r, Ln / 2 + r * 1.35);
    add(g, new THREE.CylinderGeometry(r * 1.012, r * 0.99, r * 0.42, 14, 1, true).rotateX(-Math.PI / 2), L.band, 0, 0, -Ln / 2 + r * 0.8);
    // pylon up into the wing
    box(g, r * 0.27, e.pylonH, Ln * 0.98, C.white, 0, r * 0.4 + e.pylonH / 2, Ln * 0.2);
  }

  // ---------------- tail ----------------
  parts.elevators = [];
  const HS = T.hstab, FN = T.fin;
  for (const side of [-1, 1]) {
    const map = (s, cz, nn) => [side * s, HS.y + (s - HS.root.s) * Math.tan(HS.dihedral * D) + nn, cz];
    const A0 = HS.root, A1 = HS.tip;
    const ch0 = (A0.te - A0.le) * 0.27, ch1 = (A1.te - A1.le) * 0.33;
    add(root, paintByNormal(surface(map, { ...A0, te: A0.te - ch0 }, { ...A1, te: A1.te - ch1 }), () => L.hstab || C.white), vcMat);
    const ra = { s: A0.s + 0.02, le: A0.te - ch0, te: A0.te, t: A0.t * 0.3 }, rb = { s: A1.s - 0.02, le: A1.te - ch1, te: A1.te, t: A1.t * 0.35 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), () => L.hstab || C.white);
    parts.elevators.push({ pivot: hinged(root, g, vcMat, map(ra.s, ra.le, 0), map(rb.s, rb.le, 0)), side });
  }
  {
    const map = (h, cz, nn) => [nn, FN.y + h, cz];
    const F0 = FN.root, F1 = FN.tip;
    const ch0 = (F0.te - F0.le) * 0.23, ch1 = (F1.te - F1.le) * 0.32;
    add(root, paintByNormal(surface(map, { s: 0, ...F0, te: F0.te - ch0 }, { s: F1.h, ...F1, te: F1.te - ch1 }), () => L.tail), vcMat);
    const ra = { s: 0.05, le: F0.te - ch0, te: F0.te, t: F0.t * 0.3 }, rb = { s: F1.h - 0.05, le: F1.te - ch1, te: F1.te, t: F1.t * 0.35 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), () => L.tail);
    parts.rudderReal = hinged(root, g, vcMat, map(ra.s, ra.le, 0), map(rb.s, rb.le, 0));
    // stripe across the fin (slightly thicker than the fin, so no shared faces)
    if (L.stripe) {
      const h0 = F1.h * 0.4, h1 = F1.h * 0.5;
      const at = (h) => { const f = h / F1.h; return { s: h, le: F0.le + (F1.le - F0.le) * f, te: F0.te - ch0 + (F1.te - ch1 - F0.te + ch0) * f, t: (F0.t + (F1.t - F0.t) * f) * 1.06 }; };
      add(root, paintByNormal(surface(map, at(h0), at(h1)), () => L.stripe), vcMat);
    }
  }
  // the player code drives these generic parts; animate() moves the real surfaces
  parts.elevator = new THREE.Object3D();
  parts.rudder = new THREE.Object3D();
  parts.aileronL = new THREE.Object3D();
  parts.aileronR = new THREE.Object3D();

  // ---------------- landing gear ----------------
  parts.gear = [];
  parts.wheels = [];
  const tireMat = mat(C.tire), gearMat = mat(C.gear);
  {
    const N = T.gear.nose;
    const g = new THREE.Group();
    g.position.set(0, N.y, N.z);
    root.add(g);
    beam(g, [0, 0, 0], [0, -N.len, 0], N.r * 0.5, N.r * 0.5, gearMat);
    beam(g, [0, -N.len * 0.35, -N.len * 0.42], [0, -N.len * 0.07, 0.07], N.r * 0.2, N.r * 0.2, gearMat);
    for (const dx of [-N.dx, N.dx]) parts.wheels.push({ name: 'nose', r: N.r, group: wheel(g, N.r, N.w, dx, -N.len, 0, tireMat, gearMat) });
    parts.gear.push({ group: g, retract: (k) => { g.rotation.x = k * 1.55; } });
    for (const s of [-1, 1]) {
      const door = new THREE.Group();
      door.position.set(s * N.r * 1.1, N.y - 0.03, N.z - N.len * 0.35);
      root.add(door);
      box(door, 0.04, N.len * 0.5, N.len * 1.6, C.belly, 0, -N.len * 0.25, 0);
      parts.gear.push({ group: door, door: true, retract: (k) => { door.rotation.z = -s * k * 1.4; } });
    }
  }
  for (const M of T.gear.mains) {
    const s = Math.sign(M.x) || 1;
    const g = new THREE.Group();
    g.position.set(M.x, M.y, M.z);
    root.add(g);
    beam(g, [0, 0, 0], [0, -M.len, 0], M.r * 0.45, M.r * 0.45, gearMat);
    beam(g, [-s * M.len * 0.75, -M.len * 0.07, 0.3 * M.r], [0, -M.len * 0.48, 0], M.r * 0.17, M.r * 0.17, gearMat);
    const name = M.x < 0 ? 'left' : 'right';
    if (M.bogie === 'quad') {
      box(g, M.w * 2.6, M.r * 0.3, M.r * 3.6, gearMat, 0, -M.len, 0);
      for (const dz of [-M.r * 1.15, M.r * 1.15]) for (const dx of [-M.w * 0.85, M.w * 0.85]) {
        parts.wheels.push({ name, r: M.r, group: wheel(g, M.r, M.w, dx, -M.len, dz, tireMat, gearMat, 12) });
      }
    } else {
      box(g, M.w * 3, M.r * 0.3, M.r * 0.38, gearMat, 0, -M.len, 0);
      for (const dx of [-M.w * 1.15, M.w * 1.15]) parts.wheels.push({ name, r: M.r, group: wheel(g, M.r, M.w, dx, -M.len, 0, tireMat, gearMat, 12) });
    }
    // wing gear folds inwards, body gear forwards
    if (M.retract === 'fwd') parts.gear.push({ group: g, retract: (k) => { g.rotation.x = -k * 1.5; } });
    else parts.gear.push({ group: g, retract: (k) => { g.rotation.z = -s * k * 1.5; } });
  }

  if (interior) buildInterior(root, parts, T);

  parts.animate = (fm, c) => {
    const sf = fm.surf;
    // hinge axes point outboard on both sides: trailing edge down is +x on
    // the right, -x on the left
    for (const f of parts.flaps) f.pivot.rotation.x = f.side * fm.flapsDeg * D * 0.9;
    for (const a of parts.ailerons) a.pivot.rotation.x = -sf.ail * 0.4;
    // roll spoilers on the up-going aileron side + ground spoilers
    const gs = fm.spoilers || 0;
    for (const sp of parts.spoilers) {
      const roll = Math.max(0, -sp.side * sf.ail) * 0.5;
      sp.pivot.rotation.x = -sp.side * Math.max(roll, gs * 0.85);
    }
    for (const e of parts.elevators) e.pivot.rotation.x = -e.side * THREE.MathUtils.clamp(sf.elev, -1, 1) * 0.4;
    parts.rudderReal.rotation.x = c.rudder * 0.45;
    const k = 1 - fm.gearPos; // 0 = down, 1 = up
    for (const gp of parts.gear) {
      gp.group.visible = gp.door ? fm.gearPos > 0.01 : fm.gearPos > 0.03;
      gp.retract(gp.door ? Math.min(1, k * 3) : k);
    }
    if (parts.thrustLevers) {
      for (const st of parts.sticks) { st.rotation.x = -c.elevator * 0.3; st.rotation.z = -c.aileron * 0.3; }
      for (const y of parts.yokes) { y.column.position.z = y.z0 - c.elevator * 0.06; y.wheel.rotation.z = -c.aileron * 1.2; }
      for (const t of parts.thrustLevers) t.rotation.x = -0.45 + c.throttle * 0.9;
      parts.gearHandle.position.y = parts.gearHandle.userData.y0 + (fm.gearDown ? -0.03 : 0.03);
      parts.flapLever.position.z = parts.flapLever.userData.z0 - fm.flapIndex * 0.04;
      for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.05;
    }
  };

  root.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

// ---------------------------------------------------------------- cockpit
// built in base nose units inside a group scaled with the nose
function buildInterior(root, parts, T) {
  const C = {
    interior: '#c8c4bb', interiorDark: '#6d6a64', panel: '#3a3f46', glare: '#23262b', seat: '#3c4656', floor: '#4b4d52',
    dark: '#2b2f35', metal: '#c2c7cc',
  };
  const H = T.cockpitHull === 'hump' ? T.hump : T.hull;
  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  cp.position.set(0, H.y || 0, noseOff(H));
  cp.scale.setScalar(H.k);
  root.add(cp);
  // inner lining: the cockpit rings slightly smaller, facing inwards, with the
  // window openings left out (the outer skin is invisible from inside)
  const ST = noseStations(NOSE_COCKPIT).filter(([z]) => z >= -14.6 - 1e-6 && z <= -11.6 + 1e-6);
  const lining = shell(ST, (c) => (cockpitWindow(c) ? null : c.y < 0.3 ? C.interiorDark : C.interior),
    { inward: true, scale: 0.95, capStart: true, capEnd: true, capColour: C.interiorDark });
  add(cp, lining, vcMat);
  // floor
  box(cp, 2.4, 0.06, 2.25, C.floor, 0, -0.42, -12.775);
  // main instrument panel (screens are placed by the panel layout) and glareshield
  box(cp, 2.1, 0.7, 0.06, C.panel, 0, 0.1, -13.75);
  box(cp, 1.9, 0.07, 0.24, C.glare, 0, 0.485, -13.78);
  // centre pedestal with thrust levers, flap lever, and side consoles
  box(cp, 0.46, 0.39, 1.0, C.panel, 0, -0.195, -13.18);
  parts.thrustLevers = [];
  const nEng = T.engines.length;
  const lx = nEng === 4 ? [-0.12, -0.04, 0.04, 0.12] : [-0.06, 0.06];
  for (const dx of lx) {
    const t = new THREE.Group();
    t.position.set(dx, 0.0, -13.38);
    cp.add(t);
    box(t, 0.03, 0.2, 0.03, C.dark, 0, 0.1, 0);
    box(t, nEng === 4 ? 0.06 : 0.07, 0.04, 0.06, '#d8d8d8', 0, 0.2, 0);
    parts.thrustLevers.push(t);
  }
  const fl = new THREE.Group();
  fl.position.set(0.19, 0.0, -13.22);
  fl.userData.z0 = -13.22;
  cp.add(fl);
  box(fl, 0.03, 0.08, 0.03, C.dark, 0, 0.04, 0);
  box(fl, 0.06, 0.03, 0.04, '#e8e8e8', 0, 0.09, 0);
  parts.flapLever = fl;
  // gear lever on the centre panel
  const gh = new THREE.Group();
  gh.position.set(0.3, -0.05, -13.72);
  gh.userData.y0 = -0.05;
  cp.add(gh);
  box(gh, 0.02, 0.02, 0.06, C.metal, 0, 0, 0.03);
  add(gh, new THREE.CylinderGeometry(0.025, 0.025, 0.02, 10).rotateX(Math.PI / 2), '#ececec', 0, 0, 0.07);
  parts.gearHandle = gh;
  parts.sticks = [];
  parts.yokes = [];
  parts.pedals = [];
  for (const s of [-1, 1]) {
    box(cp, 0.3, 0.45, 1.0, C.panel, s * 1.18, -0.15, -13.0);
    if (T.yoke) {
      // control column with a yoke (Boeing style)
      const column = new THREE.Group();
      column.position.set(s * 0.55, -0.4, -13.42);
      cp.add(column);
      beam(column, [0, 0, 0], [0, 0.42, -0.04], 0.05, 0.05, C.dark);
      const wh = new THREE.Group();
      wh.position.set(0, 0.44, -0.02);
      column.add(wh);
      box(wh, 0.3, 0.035, 0.035, C.dark, 0, 0, 0);
      for (const dx of [-0.15, 0.15]) box(wh, 0.035, 0.14, 0.035, C.dark, dx, 0.055, 0);
      parts.yokes.push({ column, wheel: wh, z0: -13.42 });
    } else {
      const st = new THREE.Group();
      st.position.set(s * 1.12, 0.08, -13.15);
      cp.add(st);
      add(st, new THREE.CylinderGeometry(0.014, 0.02, 0.1, 8), C.dark, 0, 0.05, 0);
      box(st, 0.045, 0.11, 0.055, C.dark, 0, 0.14, -0.005, 0.2, 0, 0);
      parts.sticks.push(st);
    }
    box(cp, 0.55, 0.12, 0.55, C.seat, s * 0.55, -0.1, -12.75);
    box(cp, 0.55, 0.85, 0.12, C.seat, s * 0.55, 0.38, -12.42, -0.1, 0, 0);
    box(cp, 0.3, 0.22, 0.1, C.seat, s * 0.55, 0.92, -12.36, -0.1, 0, 0);
    for (const [dx, side] of [[-0.13, -1], [0.13, 1]]) {
      const pg = new THREE.Group();
      pg.position.set(s * 0.55 + dx, -0.3, -13.5);
      cp.add(pg);
      box(pg, 0.09, 0.16, 0.025, C.metal, 0, 0, 0, -0.4, 0, 0);
      parts.pedals.push({ group: pg, side, z0: -13.5 });
    }
  }
  // overhead panel
  box(cp, 1.1, 0.06, 1.0, C.panel, 0, 1.47, -12.75, 0.12, 0, 0);
  // first officer in the right seat (pilot figure in base units, scaled with the cockpit)
  const fo = buildPilot({ eye: [0.55, 0.92, -12.9], pilot: { suit: '#24324a', helmet: '#4a3424' } });
  fo.visible = true;
  cp.add(fo);
  parts.firstOfficer = fo;
  parts.cockpit = cp;
}

// ---------------------------------------------------------------- spec helpers
/** gear contact points, lights and crash points derived from the geometry */
export function airlinerGeometrySpec(T, g) {
  const N = T.gear.nose;
  const groundY = N.y - N.len - N.r;
  const mainsOf = (sgn) => T.gear.mains.filter((m) => Math.sign(m.x) === sgn);
  const avg = (arr, f) => arr.reduce((s, m) => s + f(m), 0) / arr.length;
  const mainPos = (sgn) => [avg(mainsOf(sgn), (m) => m.x), groundY, avg(mainsOf(sgn), (m) => m.z)];
  const W = T.wing, span = W.tip.s;
  const tipY = W.y + (span - W.root.s) * Math.tan(W.dihedral * D);
  const H = T.hull, k = H.k, ts = H.tailStretch || 1;
  const tailZ = (zb) => H.cylEnd + (zb - 9.0) * k * ts;
  const bellyY = (H.y || 0) - k * 2.07;
  const eng = T.engines;
  const pts = [
    { pos: toModel(H, [0, -1.2, -14.9]), label: 'Nase hat den Boden berührt' },
    { pos: [-span, tipY, W.tip.le + 1], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [span, tipY, W.tip.le + 1], label: 'Rechte Flügelspitze hat den Boden berührt' },
    ...eng.map((e) => ({ pos: [e.x, e.y - e.r, e.z], label: `${e.x < 0 ? 'Linkes' : 'Rechtes'} Triebwerk hat den Boden berührt` })),
    { pos: [-T.hstab.tip.s, T.hstab.y, T.hstab.tip.le], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [T.hstab.tip.s, T.hstab.y, T.hstab.tip.le], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [0, k * (0.28 - 1.78) + (H.y || 0), tailZ(12.5)], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, k * (0.8 - 1.15) + (H.y || 0), tailZ(16.5)], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, bellyY, H.tipZ + 0.4 * (H.cylEnd - H.tipZ)], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, T.fairing.y - T.fairing.h / 2, T.fairing.z], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, bellyY, H.cylEnd - 2], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, (T.hump ? T.hump.y + T.hump.k * 2.07 : k * 2.07), H.tipZ + 0.45 * (H.cylEnd - H.tipZ)], label: 'Überschlagen' },
    { pos: [0, T.fin.y + T.fin.tip.h, T.fin.tip.le + 1], label: 'Überschlagen' },
  ];
  return {
    eye: airlinerEye(T),
    lights: {
      left: [-span - 0.08, tipY + 0.05, W.tip.le + (W.tip.te - W.tip.le) * 0.5],
      right: [span + 0.08, tipY + 0.05, W.tip.le + (W.tip.te - W.tip.le) * 0.5],
      tail: [0, k * 1.42 + (H.y || 0), tailZ(21.6) + 0.06],
      beacon: [0, (T.hump ? T.hump.y + T.hump.k * 2.07 : k * 2.07) + 0.05, -2.0],
    },
    gear: {
      retractable: true, transitSec: g.transitSec || 10, maxImpact: g.maxImpact || 3.8, maxCompression: 0.45,
      wheels: [
        { name: 'nose', pos: [0, groundY, N.z], k: g.noseK, c: g.noseC, steer: 40 * D, steerMin: 0.08, brake: false, retractable: true },
        { name: 'left', main: true, pos: mainPos(-1), k: g.mainK, c: g.mainC, brake: true, retractable: true },
        { name: 'right', main: true, pos: mainPos(1), k: g.mainK, c: g.mainC, brake: true, retractable: true },
      ],
    },
    crashPoints: pts,
  };
}
