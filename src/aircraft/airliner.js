// Shared builder for the airliners (A320neo, A380, 747). Each type is a
// config: fuselage (nose + cylinder + tail cone from one ring profile),
// optional upper-deck hump, swept wing with flaps / ailerons / spoilers,
// engines, tail, landing gear, livery and a glass cockpit.
//
// The cockpit is always built in "A320 nose units" and scaled with the nose
// (factor k), so windows, panel and seats line up for every size.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paintByNormal } from '../util/geo.js';
import { add, box, beam, mat, vcMat, surface, hinged, PROFILE_WEDGE, wheel, sideExtrude } from './modelkit.js';
import { buildPilot } from './exterior.js';
import { buildDeck } from './airlinerDeck.js';
import { makeProfile, shellGeometry, capGeometry, hullTextures, liningHalfWidth, liningTop, LINING_SCALE, cockpitMargin } from './airlinerHull.js';

const D = Math.PI / 180;

// ---------------------------------------------------------------- frames
// The cockpit is built in "base units" (A320 sized, captain's eye at EB) in a
// group scaled by cockpit.k and moved so that EB lands on the type's eye.
const EB = [-0.55, 0.92, -12.9];
function cockpitOf(T) {
  const C = T.cockpit, k = C.k;
  const eye = [EB[0] * k, C.y, C.z];
  return { k, eye, off: [0, C.y - EB[1] * k, C.z - EB[2] * k] };
}
/** stations of the shell between z0 and z1, about every step metres, plus extra z values */
function stations(z0, z1, step, extra = []) {
  const n = Math.max(1, Math.ceil((z1 - z0) / step));
  const zs = [];
  for (let i = 0; i <= n; i++) zs.push(z0 + ((z1 - z0) * i) / n);
  for (const z of extra) if (z > z0 + 0.05 && z < z1 - 0.05) zs.push(z);
  return [...new Set(zs)].sort((a, b) => a - b);
}

/** the eye point of a type (captain's seat) */
export function airlinerEye(T) {
  return cockpitOf(T).eye;
}

// ---------------------------------------------------------------- model
export function buildAirliner(T, { interior = false } = {}) {
  const root = new THREE.Group();
  const parts = {};
  const L = T.livery;
  const C = {
    white: L.base || '#f2f3f5', door: '#d3d9df', belly: L.belly || '#cfd5dc', window: '#1a2331', grey: '#a9b0b8', dark: '#2b2f35',
    fan: '#24272b', metal: '#c2c7cc', tire: '#1d1d1d', gear: '#d9dcdf', inlet: '#8d939a',
  };

  // ---------------- fuselage: textured shell ----------------
  const prof = makeProfile(T.hull);
  const cockpit = cockpitOf(T);
  // windscreen test for the rain drops (lining points inside a cockpit window)
  parts.glassAt = (p) => cockpitMargin(cockpit.eye, cockpit.k, p.x, p.y, p.z) > 0.8;
  const split = cockpit.eye[2] + 1.6 * cockpit.k; // nose texture (cockpit windows) ends here
  const tex = hullTextures(T, prof, cockpit, split, interior);
  const kx = prof.kx;
  const humpZ = T.hull.hump ? stations(prof.hz0, prof.hz1, 1.2 * kx) : [];
  const zsNose = stations(prof.zTip, split, 0.2 * kx);
  const zsBody = [...new Set([
    ...stations(split, Math.max(split + 0.1, prof.zNoseEnd), 0.2 * kx),
    ...humpZ.filter((z) => z > split), prof.cylEnd,
    ...stations(prof.cylEnd, prof.zEnd, 0.9 * kx),
  ])].sort((a, b) => a - b);
  const skin = (map) => new THREE.MeshLambertMaterial({ map, flatShading: true });
  add(root, shellGeometry(prof, zsNose, prof.zTip, split), skin(tex.nose));
  add(root, shellGeometry(prof, zsBody, split, prof.zEnd), skin(tex.body));
  add(root, capGeometry(prof, prof.zEnd, 1, true), C.grey);
  parts.profile = prof;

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
    // flap-track fairings ("canoes") under the wing: the front half is fixed,
    // the rear half rides on the flap
    {
      const fIn = parts.flaps[parts.flaps.length - 2].pivot, fOut = parts.flaps[parts.flaps.length - 1].pivot;
      const rP = 0.2 * kx;
      const onPivot = (pivot, geo) => {
        const h = pivot.parent;
        geo.translate(-h.position.x, -h.position.y, -h.position.z);
        geo.applyQuaternion(h.quaternion.clone().invert());
        add(pivot, geo, C.belly);
      };
      const pods = [[sIn + (sK - sIn) * 0.55, fIn], [sK + (sOut - sK) * 0.3, fOut], [sK + (sOut - sK) * 0.68, fOut]];
      for (const [s, pivot] of pods) {
        const w = wAt(s), c = w.te - w.le, hinge = w.te - cs(s);
        const y = wingY(s) - w.t * 0.12 - rP * 0.55;
        const z0 = w.le + c * 0.42, z1 = hinge, z2 = w.te + c * 0.22;
        add(root, new THREE.SphereGeometry(1, 10, 6).scale(rP * 0.8, rP, (z1 - z0) / 2 + rP).translate(side * s, y, (z0 + z1) / 2), C.belly);
        onPivot(pivot, new THREE.SphereGeometry(1, 10, 6).scale(rP * 0.75, rP * 0.92, (z2 - z1) / 2).translate(side * s, y, (z1 + z2) / 2));
      }
    }
    // spoiler panels on the upper surface, ahead of the flaps
    for (const [s0, s1] of [[sIn + (sK - sIn) * 0.25, sK - gap * 3], [sK + gap * 3, sK + (sOut - sK) * 0.85]]) {
      const a = wAt(s0), b = wAt(s1);
      const ca = (a.te - a.le) * 0.16, cb = (b.te - b.le) * 0.16;
      // closed thin wedge (not a single-sided panel), so a raised spoiler is
      // visible from behind and below as well; its underside is darker
      const ta = Math.max(0.035, a.t * 0.06), tb = Math.max(0.03, b.t * 0.06);
      const ya = a.t * 0.18 + 0.005, yb = b.t * 0.18 + 0.005;
      const yoff = (s) => ya + (yb - ya) * (s - s0) / (s1 - s0);
      const mapS = (s, cz, nn) => map(s, cz, nn + yoff(s));
      const ra = { s: s0, le: a.te - cs(s0) - ca, te: a.te - cs(s0) - 0.04, t: ta };
      const rb = { s: s1, le: b.te - cs(s1) - cb, te: b.te - cs(s1) - 0.04, t: tb };
      const g = paintByNormal(surface(mapS, ra, rb, PROFILE_WEDGE), (n) => (n.y > 0.2 ? C.white : '#9aa1a8'));
      parts.spoilers.push({ pivot: hinged(root, g, vcMat, mapS(s0, ra.le, 0), mapS(s1, rb.le, 0)), side });
    }
    // winglet / sharklet
    if (W.winglet && W.winglet.curve) {
      // curved (blended) winglet: segments turning up from the wing plane
      const wl = W.winglet, t = W.tip, cants = [72, 48, wl.cant];
      let x0 = span, y0 = wingY(span), h0 = 0;
      for (let i = 0; i < 3; i++) {
        const hs = wl.h / 3, ca = cants[i] * D;
        const f0 = h0 / wl.h, f1 = (h0 + hs) / wl.h;
        const sec = (f) => ({ le: t.le + wl.sweep * f, te: t.te + (wl.sweep * 0.4 - (t.te - t.le) * 0.45) * f, t: t.t * (1 - 0.65 * f) });
        const bx = x0, by = y0;
        const map2 = (h, cz, nn) => [side * (bx + nn * 0.2 * Math.cos(ca) + (h - h0) * Math.sin(ca)), by + (h - h0) * Math.cos(ca) - nn * 0.2 * Math.sin(ca), cz];
        add(root, paintByNormal(surface(map2, { s: h0, ...sec(f0) }, { s: h0 + hs, ...sec(f1) }), () => L.winglet), vcMat);
        x0 += hs * Math.sin(ca); y0 += hs * Math.cos(ca); h0 += hs;
      }
    } else if (W.winglet) {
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
  for (const p of T.pods || []) {
    add(root, paintByNormal(new THREE.SphereGeometry(1, 24, 10).scale(p.w / 2, p.h / 2, p.d / 2).translate(p.x || 0, p.y, p.z), () => (p.top ? C.white : C.belly)), vcMat);
  }
  if (T.fairing) {
    const f = T.fairing;
    const g = f.round
      ? new THREE.SphereGeometry(1, 24, 10).scale(f.w / 2, f.h / 2, f.d / 2).translate(0, f.y, f.z)
      : new THREE.BoxGeometry(f.w, f.h, f.d).translate(0, f.y, f.z);
    add(root, paintByNormal(g, () => C.belly), vcMat);
  }

  // ---------------- engines ----------------
  const inletMat = new THREE.MeshLambertMaterial({ color: C.inlet, side: THREE.BackSide, flatShading: true });
  parts.props = [];
  parts.fans = [];
  parts.sleeves = [];
  const discMat = new THREE.MeshBasicMaterial({ color: '#2a2d31', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  for (const e of T.engines) {
    if (e.prop) {
      // turboprop: slim nacelle under the wing, spinner and a four-blade propeller
      const g = new THREE.Group();
      g.position.set(e.x, e.y, e.z);
      root.add(g);
      const r = e.r, Ln = e.len, P = e.prop;
      add(g, new THREE.CylinderGeometry(r * 0.92, r * 0.55, Ln, 12).rotateX(-Math.PI / 2), C.white, 0, 0, 0);
      add(g, new THREE.SphereGeometry(1, 12, 8).scale(r * 0.95, r * 0.95, r * 1.2), C.white, 0, 0, -Ln / 2);
      add(g, new THREE.BoxGeometry(r * 0.5, r * 0.6, Ln * 0.5), C.dark, 0, -r * 0.75, -Ln * 0.18); // oil cooler intake
      box(g, r * 0.5, e.pylonH, Ln * 0.6, C.white, 0, r * 0.5 + e.pylonH / 2, Ln * 0.1);
      const hub = new THREE.Group();
      hub.position.set(0, 0, -Ln / 2 - r * 1.25);
      g.add(hub);
      add(hub, new THREE.ConeGeometry(r * 0.55, r * 1.1, 12).rotateX(-Math.PI / 2), C.grey, 0, 0, -r * 0.15);
      const prop = new THREE.Group();
      hub.add(prop);
      for (let i = 0; i < 4; i++) {
        const b = new THREE.Group();
        b.rotation.z = (i * Math.PI) / 2;
        prop.add(b);
        const bl = add(b, new THREE.BoxGeometry(P.chord, P.r - r * 0.35, P.chord * 0.18), C.dark, 0, r * 0.35 + (P.r - r * 0.35) / 2, 0);
        bl.rotation.y = 0.35; // blade pitch
        add(b, new THREE.BoxGeometry(P.chord * 1.02, P.r * 0.08, P.chord * 0.2), '#f4d03f', 0, P.r * 0.95, 0); // tip
      }
      const disc = add(hub, new THREE.CircleGeometry(P.r, 28), discMat, 0, 0, 0.02);
      disc.renderOrder = 2;
      parts.props.push({ prop, disc });
      continue;
    }
    const g = new THREE.Group();
    g.position.set(e.x, e.y, e.z);
    if (e.flatY) g.scale.y = e.flatY; // flattened nacelle (737-style)
    root.add(g);
    const r = e.r, Ln = e.len;
    // rotateX(-90deg) puts the cylinder's top radius at the front (-z)
    // outer cowl in two parts: the fixed front and the reverser sleeve, which
    // slides aft and opens the dark cascade band in between
    const LF = Ln * 0.68, rJ = r - (r * 0.15) * 0.68;
    add(g, new THREE.CylinderGeometry(r, rJ, LF, 14, 1, true).rotateX(-Math.PI / 2), C.white, 0, 0, -Ln / 2 + LF / 2);
    const sleeve = new THREE.Group();
    g.add(sleeve);
    add(sleeve, new THREE.CylinderGeometry(rJ, r * 0.85, Ln - LF, 14, 1, true).rotateX(-Math.PI / 2), C.white, 0, 0, Ln / 2 - (Ln - LF) / 2);
    add(g, new THREE.CylinderGeometry(rJ * 0.985, rJ * 0.985, Ln * 0.2, 14, 1, true).rotateX(-Math.PI / 2), C.dark, 0, 0, -Ln / 2 + LF + Ln * 0.1);
    parts.sleeves.push({ group: sleeve, travel: Ln * 0.2 });
    add(g, new THREE.CylinderGeometry(r * 0.9, r * 0.79, Ln, 14, 1, true).rotateX(-Math.PI / 2), inletMat);
    add(g, new THREE.RingGeometry(r * 0.9, r, 14, 1), C.metal, 0, 0, -Ln / 2).rotation.y = Math.PI;
    add(g, new THREE.CircleGeometry(r * 0.885, 14), C.fan, 0, 0, -Ln / 2 + r * 0.5).rotation.y = Math.PI;
    // fan: spinner and blades turn with the core (N1)
    const fan = new THREE.Group();
    fan.position.set(0, 0, -Ln / 2 + r * 0.38);
    g.add(fan);
    add(fan, new THREE.ConeGeometry(r * 0.28, r * 0.5, 10).rotateX(-Math.PI / 2), C.metal, 0, 0, -r * 0.13);
    box(fan, r * 0.05, r * 0.2, 0.02, C.white, 0, r * 0.12, -r * 0.27); // spinner mark (shows the turning)
    for (let i = 0; i < 12; i++) {
      const bl = new THREE.Group();
      bl.rotation.z = (i / 12) * Math.PI * 2;
      fan.add(bl);
      box(bl, r * 0.15, r * 0.6, r * 0.04, C.inlet, 0, r * 0.56, 0).rotation.y = 0.5;
    }
    parts.fans.push(fan);
    add(g, new THREE.CylinderGeometry(r * 0.6, r * 0.5, r, 12).rotateX(-Math.PI / 2), C.grey, 0, -0.04 * r, Ln / 2 + r * 0.45);
    add(g, new THREE.ConeGeometry(r * 0.35, r * 0.85, 10).rotateX(Math.PI / 2), C.dark, 0, -0.04 * r, Ln / 2 + r * 1.35);
    add(g, new THREE.CylinderGeometry(r * 1.012, r * 0.99, r * 0.42, 14, 1, true).rotateX(-Math.PI / 2), L.band, 0, 0, -Ln / 2 + r * 0.8);
    // pylon up into the wing
    box(g, r * 0.27, e.pylonH / (e.flatY || 1), Ln * 0.98, C.white, 0, r * 0.4 + e.pylonH / (e.flatY || 1) / 2, Ln * 0.2);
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
  if (FN.dorsal) {
    // dorsal fin fillet running forward along the crown into the fin
    const d = FN.dorsal, F0 = FN.root;
    const g = sideExtrude([[F0.le - d.len, FN.y - 0.35], [F0.le + d.len * 0.25, FN.y - 0.35], [F0.le + d.len * 0.25, FN.y + d.h], [F0.le, FN.y + d.h]], F0.t * 0.8);
    g.translate(-F0.t * 0.4, 0, 0);
    add(root, paintByNormal(g, () => L.tail), vcMat);
  }
  parts.rudders = [];
  for (const fx of FN.xs || [0]) {
    const map = (h, cz, nn) => [fx + nn, FN.y + h, cz];
    const F0 = FN.root, F1 = FN.tip;
    const ch0 = (F0.te - F0.le) * 0.23, ch1 = (F1.te - F1.le) * 0.32;
    add(root, paintByNormal(surface(map, { s: 0, ...F0, te: F0.te - ch0 }, { s: F1.h, ...F1, te: F1.te - ch1 }), () => L.tail), vcMat);
    const ra = { s: 0.05, le: F0.te - ch0, te: F0.te, t: F0.t * 0.3 }, rb = { s: F1.h - 0.05, le: F1.te - ch1, te: F1.te, t: F1.t * 0.35 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), () => L.tail);
    parts.rudders.push(hinged(root, g, vcMat, map(ra.s, ra.le, 0), map(rb.s, rb.le, 0)));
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
  parts.bogies = [];
  const tireMat = mat(C.tire), gearMat = mat(C.gear);
  {
    const N = T.gear.nose;
    const g = new THREE.Group();
    g.position.set(0, N.y, N.z);
    root.add(g);
    beam(g, [0, 0, 0], [0, -N.len, 0], N.r * 0.5, N.r * 0.5, gearMat);
    beam(g, [0, -N.len * 0.35, -N.len * 0.42], [0, -N.len * 0.07, 0.07], N.r * 0.2, N.r * 0.2, gearMat);
    // steerable lower part (turns about the strut axis)
    const ns = new THREE.Group();
    g.add(ns);
    box(ns, N.dx * 2 - N.w * 0.6, N.r * 0.25, N.r * 0.5, gearMat, 0, -N.len + N.r * 0.1, 0);
    parts.noseSteer = ns;
    for (const dx of [-N.dx, N.dx]) parts.wheels.push({ name: 'nose', r: N.r, group: wheel(ns, N.r, N.w, dx, -N.len, 0, tireMat, gearMat) });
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
    if (M.bogie === 'quad' || M.bogie === 'six') {
      // the bogie beam pivots at the strut's lower end: tilted (aft wheels down)
      // in flight, the aft wheels touch first and it swings flat on the runway
      const rows = M.bogie === 'six' ? [-M.r * 2.3, 0, M.r * 2.3] : [-M.r * 1.15, M.r * 1.15];
      const bog = new THREE.Group();
      bog.position.set(0, -M.len, 0);
      g.add(bog);
      box(bog, M.w * 2.6, M.r * 0.3, M.r * (M.bogie === 'six' ? 5.9 : 3.6), gearMat, 0, 0, 0);
      beam(bog, [0, M.r * 0.15, 0], [0, M.len * 0.3, -M.r * 1.2], M.r * 0.12, M.r * 0.12, gearMat); // pitch damper
      for (const dz of rows) for (const dx of [-M.w * 0.85, M.w * 0.85]) {
        parts.wheels.push({ name, r: M.r, noComp: true, group: wheel(bog, M.r, M.w, dx, 0, dz, tireMat, gearMat, 12) });
      }
      parts.bogies.push({ group: bog, name, x: M.x, z: M.z, d: rows[rows.length - 1], tilt: 0.42 });
    } else if (M.bogie === 'single') {
      parts.wheels.push({ name, r: M.r, group: wheel(g, M.r, M.w, 0, -M.len, 0, tireMat, gearMat, 12) });
    } else {
      box(g, M.w * 3, M.r * 0.3, M.r * 0.38, gearMat, 0, -M.len, 0);
      for (const dx of [-M.w * 1.15, M.w * 1.15]) parts.wheels.push({ name, r: M.r, group: wheel(g, M.r, M.w, dx, -M.len, 0, tireMat, gearMat, 12) });
    }
    // wing gear folds inwards, body gear forwards
    if (M.retract === 'fwd') parts.gear.push({ group: g, retract: (k) => { g.rotation.x = -k * 1.5; } });
    else if (M.retract === 'up') parts.gear.push({ group: g, stay: true, retract: (k) => { g.position.y = M.y + k * (M.len + M.r * 0.6); } }); // into the sponson
    else parts.gear.push({ group: g, retract: (k) => { g.rotation.z = -s * k * 1.5; } });
  }

  if (interior) buildInterior(root, parts, T, prof, cockpit, tex.lining);

  parts.animate = (fm, c, dt = 0.016) => {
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
    for (const r of parts.rudders) r.rotation.x = c.rudder * 0.45;
    animateGear(parts, fm, c, dt);
    // fans (N1) and reverser sleeves
    const n1 = fm.engineRunning ? 0.25 + 0.75 * (fm.spool || 0) : Math.min(0.15, (fm.state.iasKt || 0) / 600);
    parts.fanAngle = (parts.fanAngle || 0) + n1 * 15 * dt;
    for (const f of parts.fans) f.rotation.z = parts.fanAngle;
    for (const sl of parts.sleeves) sl.group.position.z = (fm.revPos || 0) * sl.travel;
    const k = 1 - fm.gearPos; // 0 = down, 1 = up
    for (const gp of parts.gear) {
      gp.group.visible = gp.door ? fm.gearPos > 0.01 : gp.stay || fm.gearPos > 0.03;
      gp.retract(gp.door ? Math.min(1, k * 3) : k);
    }
    if (parts.thrustLevers) {
      for (const st of parts.sticks) { st.rotation.x = -c.elevator * 0.3; st.rotation.z = -c.aileron * 0.3; }
      for (const y of parts.yokes) { y.column.position.z = y.z0 - c.elevator * 0.06; y.wheel.rotation.z = -c.aileron * 1.2; }
      for (const t of parts.thrustLevers) t.rotation.x = -0.45 + c.throttle * 0.9;
      parts.gearHandle.position.y = parts.gearHandle.userData.y0 + (fm.gearDown ? -0.03 : 0.03);
      parts.flapLever.position.z = parts.flapLever.userData.z0 - fm.flapIndex * 0.04;
      parts.speedbrakeLever.rotation.x = -0.35 + (fm.spoilers || 0) * 0.75;
      for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.05;
    }
  };

  root.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

// ---------------------------------------------------------------- cockpit
/**
 * Closed block along z: at each sample z the cross-section is the rectangle
 * [xl(z), xr(z)] x [bot(z), top(z)]. Faces are oriented outwards.
 */
function block(zs, xl, xr, bot, top) {
  const pos = [];
  const sec = zs.map((z) => [[xl(z), bot(z), z], [xr(z), bot(z), z], [xr(z), top(z), z], [xl(z), top(z), z]]);
  const tri = (a, b, c, ctr) => {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
    const m = [(a[0] + b[0] + c[0]) / 3 - ctr[0], (a[1] + b[1] + c[1]) / 3 - ctr[1], (a[2] + b[2] + c[2]) / 3 - ctr[2]];
    if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) pos.push(...a, ...c, ...b); else pos.push(...a, ...b, ...c);
  };
  const centre = (pts) => pts.reduce((c, p) => [c[0] + p[0] / pts.length, c[1] + p[1] / pts.length, c[2] + p[2] / pts.length], [0, 0, 0]);
  for (let i = 0; i < zs.length - 1; i++) {
    const A = sec[i], B = sec[i + 1], ctr = centre([...A, ...B]);
    for (let e = 0; e < 4; e++) {
      const f = (e + 1) % 4;
      tri(A[e], B[e], B[f], ctr); tri(A[e], B[f], A[f], ctr);
    }
  }
  for (const [S, other] of [[sec[0], sec[1]], [sec[sec.length - 1], sec[sec.length - 2]]]) {
    const ctr = centre([...S, ...other]);
    tri(S[0], S[1], S[2], ctr); tri(S[0], S[2], S[3], ctr);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

// built in base units inside a group scaled with cockpit.k
function buildInterior(root, parts, T, prof, cockpit, liningTex) {
  const C = {
    panel: T.yoke ? '#4a4f55' : '#56616c', glare: '#23262b', seat: '#3c4656', floor: '#4b4d52', console: '#454b53',
    dark: '#2b2f35', metal: '#c2c7cc', wall: '#9d998f', door: '#7f7b73',
  };
  const { k, off } = cockpit;
  // inner lining (model units): the skin's rings a little smaller, seen from
  // inside, with the windows cut out of its texture (alpha test)
  const zL0 = off[2] + -14.95 * k, zL1 = off[2] + -11.85 * k;
  const zs = [];
  for (let i = 0; i <= 24; i++) zs.push(zL0 + ((zL1 - zL0) * i) / 24);
  const split = cockpit.eye[2] + 1.6 * k;
  const lining = new THREE.Mesh(shellGeometry(prof, zs, prof.zTip, split, { scale: LINING_SCALE, inward: true }),
    new THREE.MeshLambertMaterial({ map: liningTex, alphaTest: 0.5, flatShading: true }));
  lining.name = 'lining';
  root.add(lining);
  add(root, capGeometry(prof, zL0, LINING_SCALE, true), C.wall); // front (behind the panel)
  add(root, capGeometry(prof, zL1, LINING_SCALE, false), C.wall); // back wall, faces forward

  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  cp.position.set(...off);
  cp.scale.setScalar(k);
  root.add(cp);
  // room available inside the lining, in base units
  const M = 0.02;
  const sAt = (zb) => prof.at(zb * k + off[2]);
  const hw = (yb, zb) => Math.max(0.05, liningHalfWidth(sAt(zb), yb * k + off[1]) / k - M);
  const ceil = (xb, zb) => (liningTop(sAt(zb), xb * k) - off[1]) / k - M;
  const hwMin = (yb, z0, z1) => Math.min(...range(z0, z1, 6).map((z) => hw(yb, z)));

  // floor
  const FY = -0.42;
  add(cp, block(range(-13.95, -11.86, 8), (z) => -hw(FY, z), (z) => hw(FY, z), () => FY - 0.05, () => FY), C.floor);
  // main instrument panel: vertical, face at z -13.70, fitted to the lining
  {
    const PZ = -13.75, y0 = -0.28, y1 = 0.58;
    const ys = range(y0, y1, 12);
    const shape = new THREE.Shape();
    ys.forEach((y, i) => { const x = Math.min(1.7, hwMin(y, PZ, PZ + 0.05)); if (i) shape.lineTo(x, y); else shape.moveTo(x, y); });
    for (let i = ys.length - 1; i >= 0; i--) shape.lineTo(-Math.min(1.7, hwMin(ys[i], PZ, PZ + 0.05)), ys[i]);
    add(cp, new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false }).translate(0, 0, PZ), C.panel);
  }
  // glareshield: from the windscreen base back over the panel; rear face at z -13.68 carries the FCU
  {
    const z0 = -14.12, z1 = -13.68;
    const top = (z) => 0.6 + ((z - z0) / (z1 - z0)) * 0.065;
    const w = (z) => Math.min(1.15, hw(top(z), z));
    add(cp, block(range(z0, z1, 6), (z) => -w(z), w, (z) => top(z) - 0.1, top), C.glare);
  }
  // centre pedestal with thrust levers, flap lever
  add(cp, block([-13.70, -12.55], () => -0.23, () => 0.23, () => FY, (z) => (z < -13.3 ? 0.08 : 0.02)), C.panel);
  parts.thrustLevers = [];
  const nEng = T.engines.length;
  const lx = nEng === 6 ? [-0.125, -0.075, -0.025, 0.025, 0.075, 0.125] : nEng === 4 ? [-0.12, -0.04, 0.04, 0.12] : [-0.06, 0.06];
  for (const dx of lx) {
    const t = new THREE.Group();
    t.position.set(dx, 0.02, -13.12);
    cp.add(t);
    box(t, 0.03, 0.2, 0.03, C.dark, 0, 0.1, 0);
    box(t, nEng === 6 ? 0.04 : nEng === 4 ? 0.06 : 0.07, 0.04, 0.06, '#d8d8d8', 0, 0.2, 0);
    parts.thrustLevers.push(t);
  }
  const fl = new THREE.Group();
  fl.position.set(0.19, 0.02, -12.95);
  fl.userData.z0 = -12.95;
  cp.add(fl);
  box(fl, 0.03, 0.08, 0.03, C.dark, 0, 0.04, 0);
  box(fl, 0.06, 0.03, 0.04, '#e8e8e8', 0, 0.09, 0);
  parts.flapLever = fl;
  // speed brake lever (left of the thrust levers): pulled back = spoilers out
  const sb = new THREE.Group();
  sb.position.set(-0.19, 0.02, -13.03);
  cp.add(sb);
  add(sb, new THREE.CylinderGeometry(0.006, 0.006, 0.13, 6), '#2a2d31', 0, 0.065, 0);
  box(sb, 0.05, 0.025, 0.035, '#9da3aa', 0, 0.13, 0);
  parts.speedbrakeLever = sb;
  // gear lever on the centre panel, right of the lower display
  const gh = new THREE.Group();
  gh.position.set(0.33, 0.17, -13.70);
  gh.userData.y0 = 0.17;
  cp.add(gh);
  box(gh, 0.02, 0.02, 0.06, C.metal, 0, 0, 0.03);
  add(gh, new THREE.CylinderGeometry(0.025, 0.025, 0.02, 10).rotateX(Math.PI / 2), '#ececec', 0, 0, 0.07);
  parts.gearHandle = gh;
  parts.sticks = [];
  parts.yokes = [];
  parts.pedals = [];
  for (const s of [-1, 1]) {
    // side console up to the wall
    const CY = 0.06;
    const outer = (z) => Math.max(0.98, hw(CY, z));
    add(cp, block(range(-13.6, -12.1, 6), (z) => (s < 0 ? -outer(z) : 0.92), (z) => (s < 0 ? -0.92 : outer(z)), () => FY, () => CY), C.console);
    if (T.yoke) {
      // control column with a yoke (Boeing style)
      const column = new THREE.Group();
      column.position.set(s * 0.55, FY, -13.45);
      cp.add(column);
      beam(column, [0, 0, 0], [0, 0.7, 0.05], 0.07, 0.07, C.dark);
      box(column, 0.16, 0.05, 0.16, C.dark, 0, 0.02, 0);
      const wh = new THREE.Group();
      wh.position.set(0, 0.74, 0.07);
      wh.rotation.x = -0.25;
      column.add(wh);
      box(wh, 0.1, 0.07, 0.05, '#2a2d31', 0, 0, 0); // hub
      box(wh, 0.085, 0.06, 0.004, '#d8d8d2', 0, 0.002, 0.027); // checklist clip
      for (const dx of [-1, 1]) {
        beam(wh, [dx * 0.04, -0.02, 0], [dx * 0.15, -0.035, 0], 0.035, 0.03, '#2a2d31');
        beam(wh, [dx * 0.15, -0.045, 0], [dx * 0.17, 0.1, 0], 0.036, 0.036, '#1e2124'); // horn grip
        box(wh, 0.03, 0.015, 0.02, '#c9a227', dx * 0.168, 0.085, 0.012); // trim switch
        box(wh, 0.02, 0.012, 0.02, C.dark, dx * 0.12, -0.04, 0.02);
      }
      parts.yokes.push({ column, wheel: wh, z0: -13.45 });
    } else {
      const st = new THREE.Group();
      st.position.set(s * 1.0, CY, -13.15);
      cp.add(st);
      add(st, new THREE.CylinderGeometry(0.035, 0.04, 0.02, 10), '#1c1f22', 0, 0.01, 0); // boot
      add(st, new THREE.CylinderGeometry(0.014, 0.02, 0.1, 8), C.dark, 0, 0.05, 0);
      box(st, 0.045, 0.11, 0.055, C.dark, 0, 0.14, -0.005, 0.2, 0, 0);
      box(st, 0.012, 0.012, 0.012, '#c11', -s * 0.02, 0.2, 0.0); // takeover button
      box(st, 0.012, 0.025, 0.012, '#111', 0, 0.12, -0.035); // trigger
      parts.sticks.push(st);
    }
    // seat
    box(cp, 0.52, 0.1, 0.52, C.seat, s * 0.55, 0.0, -12.72);
    box(cp, 0.3, 0.42, 0.3, C.dark, s * 0.55, -0.26, -12.72);
    box(cp, 0.52, 0.82, 0.12, C.seat, s * 0.55, 0.44, -12.42, -0.12, 0, 0);
    box(cp, 0.3, 0.2, 0.1, C.seat, s * 0.55, 0.96, -12.34, -0.12, 0, 0);
    for (const dx of [-0.29, 0.29]) box(cp, 0.06, 0.06, 0.4, C.seat, s * 0.55 + dx, 0.2, -12.7);
    for (const [dx, side] of [[-0.13, -1], [0.13, 1]]) {
      const pg = new THREE.Group();
      pg.position.set(s * 0.55 + dx, -0.3, -13.55);
      cp.add(pg);
      box(pg, 0.09, 0.16, 0.025, C.metal, 0, 0, 0, -0.4, 0, 0);
      parts.pedals.push({ group: pg, side, z0: -13.55 });
    }
  }
  // overhead panel under the ceiling
  {
    const top = (z) => Math.min(ceil(0.52, z), 1.9);
    add(cp, block(range(-13.45, -12.3, 5), () => -0.5, () => 0.5, (z) => top(z) - 0.12, top), C.panel);
    for (let i = 0; i < 5; i++) box(cp, 0.85, 0.01, 0.02, C.dark, 0, ceil(0.52, -13.3 + i * 0.22) - 0.125, -13.3 + i * 0.22);
  }
  buildDeck(cp, T, { hw, ceil, FY });
  // cockpit door in the back wall
  box(cp, 0.75, 1.75, 0.04, C.door, 0, FY + 0.875, -11.87);
  // first officer in the right seat
  const fo = buildPilot({ eye: [0.55, 0.92, -12.9], pilot: { suit: '#24324a', helmet: '#4a3424' } });
  fo.visible = true;
  cp.add(fo);
  parts.firstOfficer = fo;
  parts.cockpit = cp;
  parts.lining = lining;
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
  const P = makeProfile(T.hull);
  const bottom = (z) => { const s = P.at(z); return s.y0 - s.ry; };
  const crown = (z) => { const s = P.at(z); return s.b ? Math.max(s.y0 + s.ry, s.b.y0 + s.b.ry) : s.y0 + s.ry; };
  const len = P.zEnd - P.zTip, tl = P.zEnd - P.cylEnd;
  const zMid = P.zTip + 0.4 * len;
  const eng = T.engines;
  const zNose = P.zTip + 0.03 * len;
  const pts = [
    { pos: [0, bottom(zNose), zNose], label: 'Nase hat den Boden berührt' },
    { pos: [-span, tipY, W.tip.le + 1], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [span, tipY, W.tip.le + 1], label: 'Rechte Flügelspitze hat den Boden berührt' },
    ...eng.map((e) => ({ pos: [e.x, e.y - e.r, e.z], label: `${e.x < 0 ? 'Linkes' : 'Rechtes'} Triebwerk hat den Boden berührt` })),
    { pos: [-T.hstab.tip.s, T.hstab.y, T.hstab.tip.le], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [T.hstab.tip.s, T.hstab.y, T.hstab.tip.le], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [0, bottom(P.cylEnd + 0.28 * tl), P.cylEnd + 0.28 * tl], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, bottom(P.cylEnd + 0.6 * tl), P.cylEnd + 0.6 * tl], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, bottom(zMid), zMid], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    ...(T.fairing ? [{ pos: [0, T.fairing.y - T.fairing.h / 2, T.fairing.z], label: 'Bauchlandung – Fahrwerk eingefahren?' }] : []),
    ...(T.pods || []).filter((p) => !p.top).map((p) => ({ pos: [p.x || 0, p.y - p.h / 2, p.z], label: 'Bauchlandung – Fahrwerk eingefahren?' })),
    { pos: [0, bottom(P.cylEnd - 2), P.cylEnd - 2], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, crown(P.zTip + 0.3 * len), P.zTip + 0.3 * len], label: 'Überschlagen' },
    ...(T.fin.xs || [0]).map((fx) => ({ pos: [fx, T.fin.y + T.fin.tip.h, T.fin.tip.le + 1], label: 'Überschlagen' })),
  ];
  const tailS = P.at(P.zEnd);
  return {
    eye: airlinerEye(T),
    lookPitch: -11 * D,
    lights: {
      left: [-span - 0.08, tipY + 0.05, W.tip.le + (W.tip.te - W.tip.le) * 0.5],
      right: [span + 0.08, tipY + 0.05, W.tip.le + (W.tip.te - W.tip.le) * 0.5],
      tail: [0, tailS.y0, P.zEnd + 0.06],
      beacon: [0, crown(-2.0) + 0.05, -2.0],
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
    engines: eng.map((e) => ({ x: e.x, y: e.y, z: e.z, r: e.r, len: e.len })),
  };
}

const _f = new THREE.Vector3();
/**
 * Bogie tilt and nose wheel steering. A tilted bogie may hang only as far as
 * the ground lets its aft wheels: with the gear a height h above the runway
 * the beam can tilt at most asin(h / d) (d = centre to aft axle), so the aft
 * wheels touch first and the beam swings flat as the strut comes down.
 * On the ground it lies along the runway, whatever the body pitch.
 */
function animateGear(parts, fm, c, dt) {
  _f.set(0, 0, -1).applyQuaternion(fm.quat);
  const pitch = Math.asin(Math.max(-1, Math.min(1, _f.y)));
  for (const b of parts.bogies) {
    if (!b.wh) {
      let best = null, bd = Infinity;
      for (const w of fm.wheels) { if (!w.main) continue; const d = Math.hypot(w.p.x - b.x, w.p.z - b.z); if (d < bd) { bd = d; best = w; } }
      b.wh = best;
      b.zp = best ? best.p.z : b.z;
    }
    const wh = b.wh;
    const down = fm.gearPos > 0.98 && wh;
    // height of this bogie's centre above the ground (the body pitch moves aft gear lower)
    const gap = down ? (wh.contact ? -wh.compression : wh.gap ?? 5) - (b.z - b.zp) * Math.sin(pitch) : 5;
    const geomMax = Math.asin(Math.max(-1, Math.min(1, gap / b.d))) - pitch;
    const free = gap > 0.02 ? b.tilt : -pitch;
    let t = b.cur ?? b.tilt;
    t += (free - t) * Math.min(1, dt * (gap > 0.02 ? 1.5 : 12));
    t = Math.min(t, geomMax, b.tilt);
    if (gap <= 0.02) t = -pitch;
    b.cur = t;
    b.group.rotation.x = t;
    // strut compression moves the bogie up
    b.group.position.y = (b.y0 ??= b.group.position.y) + Math.min(Math.max(0, -gap), 0.25);
  }
  if (parts.noseSteer) {
    const nw = fm.wheels.find((w) => w.name === 'nose');
    const want = nw && nw.contact ? nw.steerAngle || 0 : 0;
    parts.noseSteer.rotation.y += (want - parts.noseSteer.rotation.y) * Math.min(1, dt * 6);
  }
}
