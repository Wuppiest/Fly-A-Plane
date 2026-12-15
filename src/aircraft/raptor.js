// F-22 Raptor: fighter with afterburner, 2D thrust vectoring, fly-by-wire
// and retractable gear. Faceted low-poly model with a glass cockpit and HUD.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paintByNormal } from '../util/geo.js';
import {
  add, box, beam, mat, vcMat, loft, ringFromHalf, uRingFromHalf, surface, hinged, PROFILE_WEDGE, wheel,
} from './modelkit.js';

const D = Math.PI / 180;

export const RAPTOR = {
  id: 'f22',
  name: 'F-22 Raptor',
  short: 'F-22 RAPTOR',
  build: (o) => buildRaptorModel(o),
  panel: 'jet',
  bodyHalfWidth: 1.6,
  debrisColor: '#8f969d',
  mass: 25000, // with half the fuel; ~28.7 t full
  inertia: [230000, 260000, 40000], // pitch, yaw, roll
  // maneuver mode (M): post-stall with thrust vectoring - cobra, kulbit, J-turn
  maneuver: { q: 150 * D, p: 300 * D, r: 120 * D, authority: 1.5, minAcc: 2.5 },
  eye: [0, 1.1, -4.9],
  chaseDist: 24,
  pilot: { suit: '#5c6448', helmet: '#e8e8e4', visor: '#1a1a22', gloves: '#2a2a2a' },
  lights: { left: [-6.82, -0.02, 3.3], right: [6.82, -0.02, 3.3], tail: [0, 0.15, 9.35] },
  gLimit: 13, // the airframe breaks beyond this (only reachable without the flight assist)
  // fly-by-wire limits (active with the flight assist)
  speedbrake: true, // R: rudders splay outward, flaperons / ailerons deflect
  speedbrakeMax: 1,
  fbw: { pMax: 240 * D, qMax: 26 * D, gMax: 9, gMin: -3, alphaMax: 26 * D },
  aero: {
    S: 78, b: 13.56, c: 7,
    CL0: 0.05, CLa: 3.6, CLflap: 0.35, alphaStall: 30 * D, alphaStallNeg: 18 * D, flapStallReduce: 0, postStallCL: 1.9,
    CD0: 0.02, CDspoiler: 0.11, CDflap: 0.04, k: 0.15, CDgear: 0.025, CDwave: 0.028,
    CYb: -0.8, CYdr: 0.15,
    Clb: -0.06, Clda: 0.07, Clp: -0.3, Clr: 0.05,
    Cm0: 0.0, Cma: -0.3, Cmde: 0.45, Cmq: -6, Cmflap: -0.03,
    Cnb: 0.12, Cnda: 0.0, Cndr: 0.04, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.002,
    assistBankHold: 0.06, assistCnb: 0.08, assistPitchP: 2.0, assistPitchI: 1.2,
    // pitch-loop scaling: same response per elevator unit as the light aircraft
    assistGainRef: 894000, assistGainMin: 0.04,
    assistVminFactor: 1.15, // AoA protection covers the rest
  },
  engine: {
    type: 'jet', idleN: 64, milAt: 0.85, spoolUp: 1.6, spoolDown: 1.2,
    idleThrust: 7000, milThrust: 232000, abThrust: 312000,
    tvArm: 8.5, tvMax: 20 * D, // 2D nozzles, +-20 deg pitch
    gphIdle: 150, gphMil: 1900, gphAb: 6000,
  },
  fuel: { capacity: 2700 },
  flaps: { positions: [0, 10, 25], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 12 },
  gear: {
    retractable: true, transitSec: 4, maxImpact: 5.0, maxCompression: 0.35,
    wheels: [
      { name: 'nose', pos: [0, -2.2, -5.6], k: 500000, c: 50000, steer: 25 * D, steerMin: 0.06, brake: false, retractable: true },
      { name: 'left', main: true, pos: [-1.6, -2.2, 1.2], k: 1400000, c: 140000, brake: true, retractable: true },
      { name: 'right', main: true, pos: [1.6, -2.2, 1.2], k: 1400000, c: 140000, brake: true, retractable: true },
    ],
  },
  crashPoints: [
    { pos: [0, -0.05, -9.3], label: 'Nase hat den Boden berührt' },
    { pos: [-6.78, -0.02, 3.3], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [6.78, -0.02, 3.3], label: 'Rechte Flügelspitze hat den Boden berührt' },
    { pos: [-4.4, 0.12, 9.1], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [4.4, 0.12, 9.1], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [0, -0.35, 9.2], label: 'Heck aufgesetzt', skid: true },
    { pos: [0, -0.66, -6.4], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, -0.88, -1.0], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, -0.8, 4.0], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [-3.16, 3.2, 7.9], label: 'Überschlagen' },
    { pos: [3.16, 3.2, 7.9], label: 'Überschlagen' },
    { pos: [0, 1.47, -4.6], label: 'Überschlagen' },
  ],
  vspeeds: { vs0: 105, vs1: 115, vr: 130, vx: 200, vy: 300, vfe: 250, vno: 600, vne: 800 },
  // start conditions for "in der Luft" / "Endanflug"
  starts: {
    air: { speed: 140, throttle: 0.2, agl: 900, gearUp: true },
    final: { speed: 75, throttle: 0.2, flapIndex: 2, dist: 4000 },
  },
  hud: { x: 0, y: 1.04, z: -5.62, w: 0.28, h: 0.26 },
  efbFooter: 'Leertaste über 85 % = Nachbrenner · G Fahrwerk · F Klappen · R Luftbremse · B Bremse',
};

const COLORS = {
  top: '#9aa1a8', side: '#878e96', bottom: '#7a8189', dark: '#2a2d31', inlet: '#16181b', nozzle: '#5e6166',
  nozzleIn: '#1d1e20', tire: '#1f1f1f', gear: '#d6d9dc', interior: '#3c4249', panel: '#25282c', seat: '#4a4f55',
  black: '#141414', yellow: '#e5c228', metal: '#9ea3a8', glare: '#1c1e21',
};
const skin = (n) => (n.y > 0.45 ? COLORS.top : n.y < -0.45 ? COLORS.bottom : COLORS.side);

// fuselage half sections (right side, top centre -> bottom centre)
const SECTIONS = [
  [-9.3, [[0, 0.0], [0.015, -0.02], [0.03, -0.05], [0.015, -0.08], [0, -0.1]]],
  [-8.4, [[0, 0.22], [0.18, 0.17], [0.38, -0.05], [0.2, -0.28], [0, -0.33]]],
  [-7.2, [[0, 0.5], [0.36, 0.45], [0.75, 0.0], [0.42, -0.48], [0, -0.56]]],
  [-6.4, [[0, 0.66], [0.48, 0.64], [0.92, 0.05], [0.55, -0.6], [0, -0.66]]],
  [-4.6, [[0, 0.74], [0.52, 0.7], [1.1, 0.1], [0.62, -0.72], [0, -0.8]]],
  [-3.0, [[0, 0.8], [0.56, 0.74], [1.5, 0.2], [1.0, -0.8], [0, -0.85]]],
  [-1.0, [[0, 0.86], [0.9, 0.82], [2.05, 0.28], [1.6, -0.78], [0, -0.88]]],
  [3.0, [[0, 0.8], [1.15, 0.76], [2.1, 0.3], [1.7, -0.72], [0, -0.82]]],
  [6.4, [[0, 0.6], [1.3, 0.55], [1.85, 0.28], [1.45, -0.5], [0, -0.58]]],
  [8.7, [[0, 0.38], [1.25, 0.36], [1.5, 0.1], [1.25, -0.32], [0, -0.38]]],
];

export function buildRaptorModel({ interior = false } = {}) {
  const root = new THREE.Group();
  const parts = {};

  // ---------------- fuselage: nose, cockpit section, aft body ----------------
  const fwd = loft(SECTIONS.slice(0, 4).map(([z, h]) => ringFromHalf(h, z)), { capEnd: true });
  add(root, paintByNormal(fwd, (n) => (n.z > 0.9 ? COLORS.dark : skin(n))), vcMat);
  const mid = SECTIONS.slice(3, 6);
  const midGeo = interior
    // open on top: the cockpit tub sits inside, under the canopy
    ? loft(mid.map(([z, h]) => uRingFromHalf(h.slice(1), z)), { closed: false })
    : loft(mid.map(([z, h]) => ringFromHalf(h, z)));
  add(root, paintByNormal(midGeo, skin), vcMat);
  const aft = loft(SECTIONS.slice(5).map(([z, h]) => ringFromHalf(h, z)), { capStart: true, capEnd: true });
  add(root, paintByNormal(aft, (n, c) => (c.z > 8.6 && n.z > 0.9 ? COLORS.nozzleIn : skin(n))), vcMat);

  // ---------------- caret intakes (with the boundary-layer gap) ----------------
  for (const s of [-1, 1]) {
    const rings = [
      [[0.92 * s, 0.42, -4.75], [1.9 * s, 0.22, -4.45], [1.85 * s, -0.7, -3.95], [0.95 * s, -0.72, -4.15]],
      [[0.95 * s, 0.46, -3.2], [1.97 * s, 0.27, -3.2], [1.9 * s, -0.74, -3.2], [0.98 * s, -0.77, -3.2]],
      [[1.0 * s, 0.45, -0.6], [1.9 * s, 0.27, -0.6], [1.55 * s, -0.7, -0.6], [1.0 * s, -0.72, -0.6]],
    ];
    const g = loft(rings, { capStart: true });
    add(root, paintByNormal(g, (n, c) => (c.z < -3.9 && n.z < -0.5 ? COLORS.inlet : skin(n))), vcMat);
  }

  // ---------------- wings (slight anhedral) with flaperons and ailerons ----------------
  const wingY = 0.24, anh = Math.tan(-3.25 * D);
  const W = { s0: 1.7, s1: 6.78, le0: -2.6, le1: 2.6, te0: 5.8, te1: 4.0, t0: 0.22, t1: 0.05 };
  const wAt = (s) => {
    const f = (s - W.s0) / (W.s1 - W.s0);
    return { s, le: W.le0 + (W.le1 - W.le0) * f, te: W.te0 + (W.te1 - W.te0) * f, t: W.t0 + (W.t1 - W.t0) * f };
  };
  const SURF_C = 0.65; // control surface chord
  const cut = (st) => ({ ...st, te: st.te - SURF_C });
  parts.flaperons = [];
  for (const side of [-1, 1]) {
    const map = (s, c, n) => [side * s, wingY + (s - W.s0) * anh + n, c];
    const wingMat = vcMat;
    const seg = (a, b) => add(root, paintByNormal(surface(map, a, b), skin), wingMat);
    seg(wAt(1.7), wAt(2.0));
    seg(cut(wAt(2.0)), cut(wAt(6.5)));
    seg(wAt(6.5), wAt(6.78));
    // control surfaces hinged on the cut trailing edge
    const surf = (s0, s1) => {
      const a = wAt(s0), b = wAt(s1);
      const ra = { s: s0, le: a.te - SURF_C, te: a.te, t: a.t * 0.35 };
      const rb = { s: s1, le: b.te - SURF_C, te: b.te, t: b.t * 0.35 };
      const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), skin);
      return hinged(root, g, vcMat, map(s0, ra.le, 0), map(s1, rb.le, 0));
    };
    const flaperon = surf(2.02, 4.3);
    const aileron = surf(4.32, 6.48);
    parts.flaperons.push({ pivot: flaperon, side });
    if (side < 0) parts.aileronL = aileron; else parts.aileronR = aileron;
  }

  // ---------------- all-moving horizontal stabilators ----------------
  const stabPivot = new THREE.Group();
  stabPivot.position.set(0, 0.12, 7.8);
  root.add(stabPivot);
  for (const side of [-1, 1]) {
    const map = (s, c, n) => [side * s, n, c - 7.8];
    // diamond planform like the wing: swept leading edge, forward-swept trailing edge
    const g = surface(map, { s: 1.25, le: 6.3, te: 9.75, t: 0.12 }, { s: 4.42, le: 9.0, te: 9.2, t: 0.03 });
    add(stabPivot, paintByNormal(g, skin), vcMat);
  }
  parts.elevator = stabPivot;

  // ---------------- canted twin tails with rudders ----------------
  const cant = 28 * D;
  parts.rudders = [];
  for (const side of [-1, 1]) {
    const map = (h, c, n) => [side * (1.75 + h * Math.sin(cant)) + n * Math.cos(cant), 0.55 + h * Math.cos(cant) - side * n * Math.sin(cant), c];
    const F = { h0: 0, h1: 3.0, le0: 4.2, le1: 7.05, te0: 8.35, te1: 8.15, t0: 0.15, t1: 0.04 };
    const fAt = (h) => {
      const f = h / F.h1;
      return { s: h, le: F.le0 + (F.le1 - F.le0) * f, te: F.te0 + (F.te1 - F.te0) * f, t: F.t0 + (F.t1 - F.t0) * f };
    };
    const seg = (a, b) => add(root, paintByNormal(surface(map, a, b), skin), vcMat);
    seg(fAt(0), fAt(0.3));
    seg(cut(fAt(0.3)), cut(fAt(1.75)));
    seg(fAt(1.75), fAt(3.0));
    const a = fAt(0.32), b = fAt(1.73);
    const ra = { s: 0.32, le: a.te - SURF_C, te: a.te, t: a.t * 0.35 };
    const rb = { s: 1.73, le: b.te - SURF_C, te: b.te, t: b.t * 0.35 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), skin);
    parts.rudders.push(hinged(root, g, vcMat, map(0.32, ra.le, 0), map(1.73, rb.le, 0)));
  }
  parts.rudder = new THREE.Object3D(); // the player code drives this; the rudders follow in animate()

  // ---------------- 2D thrust-vectoring nozzles + afterburner ----------------
  parts.nozzleFlaps = [];
  parts.flames = [];
  const flameMat = new THREE.MeshBasicMaterial({ color: '#ff8a2a' });
  const coreMat = new THREE.MeshBasicMaterial({ color: '#fff0a6' });
  for (const s of [-1, 1]) {
    const x = s * 0.62;
    add(root, paintByNormal(new THREE.BoxGeometry(0.95, 0.56, 1.0).translate(x, 0.02, 8.75), (n) => (n.z > 0.9 ? COLORS.nozzleIn : COLORS.nozzle)), vcMat);
    for (const [y, dir] of [[0.3, 1], [-0.26, -1]]) {
      const pv = new THREE.Group();
      pv.position.set(x, y, 9.25);
      root.add(pv);
      box(pv, 0.95, 0.05, 0.5, COLORS.nozzle, 0, -dir * 0.025, 0.25);
      parts.nozzleFlaps.push(pv);
    }
    const fl = new THREE.Group();
    fl.position.set(x, 0.02, 9.3);
    fl.visible = false;
    fl.userData.noBake = true;
    root.add(fl);
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.3, 3.2, 7).rotateX(Math.PI / 2).translate(0, 0, 1.6), flameMat);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.17, 1.8, 6).rotateX(Math.PI / 2).translate(0, 0, 0.92), coreMat);
    fl.add(outer, inner);
    parts.flames.push(fl);
  }

  // ---------------- canopy (gold tinted bubble) ----------------
  const CAN = [
    [-7.0, [[-0.4, 0.5], [-0.36, 0.53], [-0.2, 0.555], [0, 0.56], [0.2, 0.555], [0.36, 0.53], [0.4, 0.5]]],
    [-6.0, [[-0.5, 0.66], [-0.42, 0.95], [-0.22, 1.18], [0, 1.24], [0.22, 1.18], [0.42, 0.95], [0.5, 0.66]]],
    [-4.6, [[-0.55, 0.7], [-0.48, 1.08], [-0.26, 1.4], [0, 1.47], [0.26, 1.4], [0.48, 1.08], [0.55, 0.7]]],
    [-3.2, [[-0.58, 0.74], [-0.5, 1.02], [-0.28, 1.3], [0, 1.36], [0.28, 1.3], [0.5, 1.02], [0.58, 0.74]]],
    [-1.8, [[-0.5, 0.8], [-0.4, 0.86], [-0.2, 0.9], [0, 0.91], [0.2, 0.9], [0.4, 0.86], [0.5, 0.8]]],
  ];
  const canGeo = loft(CAN.map(([z, r]) => r.map(([x, y]) => [x, y, z])), { closed: false });
  const outerGlass = new THREE.Mesh(canGeo, new THREE.MeshLambertMaterial({ color: '#c9a24a', transparent: true, opacity: 0.55, depthWrite: false, side: THREE.FrontSide }));
  const innerGlass = new THREE.Mesh(canGeo, new THREE.MeshBasicMaterial({ color: '#ffe9b0', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.BackSide }));
  outerGlass.renderOrder = 5; innerGlass.renderOrder = 5;
  outerGlass.userData.noBake = true; innerGlass.userData.noBake = true;
  root.add(outerGlass, innerGlass);
  // canopy sill rails
  for (const s of [-1, 1]) beam(root, [s * 0.505, 0.68, -6.4], [s * 0.565, 0.735, -3.05], 0.05, 0.05, COLORS.dark);

  // ---------------- retractable landing gear ----------------
  parts.gear = [];
  const tireMat = mat(COLORS.tire), gearMat = mat(COLORS.gear);
  // nose gear retracts forward
  {
    const g = new THREE.Group();
    g.position.set(0, -0.62, -5.6);
    root.add(g);
    beam(g, [0, 0, 0], [0, -1.26, 0], 0.11, 0.11, gearMat);
    beam(g, [0, -0.3, -0.25], [0, -0.05, 0.05], 0.05, 0.05, gearMat);
    parts.wheels = [{ name: 'nose', r: 0.31, group: wheel(g, 0.31, 0.22, 0, -1.26, 0, tireMat, gearMat) }];
    parts.gear.push({ group: g, retract: (k) => { g.rotation.x = k * 1.5; } });
    for (const s of [-1, 1]) {
      const door = new THREE.Group();
      door.position.set(s * 0.26, -0.64, -5.9);
      root.add(door);
      box(door, 0.03, 0.42, 1.2, COLORS.bottom, 0, -0.21, 0);
      parts.gear.push({ group: door, door: true, retract: (k) => { door.rotation.z = -s * k * 1.45; } });
    }
  }
  // main gear retracts inward into the fuselage sides
  for (const s of [-1, 1]) {
    const g = new THREE.Group();
    g.position.set(s * 1.25, -0.72, 1.2);
    root.add(g);
    beam(g, [0, 0, 0], [s * 0.35, -1.0, 0], 0.14, 0.14, gearMat);
    beam(g, [0, -0.2, -0.45], [s * 0.2, -0.6, 0], 0.06, 0.06, gearMat);
    parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.48, group: wheel(g, 0.48, 0.3, s * 0.35, -1.0, 0, tireMat, gearMat, 12) });
    parts.gear.push({ group: g, retract: (k) => { g.rotation.z = -s * k * 1.45; } });
    const door = new THREE.Group();
    door.position.set(s * 1.72, -0.7, 1.2);
    root.add(door);
    box(door, 0.03, 0.6, 1.3, COLORS.bottom, 0, -0.3, 0);
    parts.gear.push({ group: door, door: true, retract: (k) => { door.rotation.z = s * k * 1.4; } });
  }

  if (interior) buildInterior(root, parts);

  parts.animate = (fm, c) => {
    const sf = fm.surf;
    // hinge axes point outboard on both sides, so "trailing edge down" is +x
    // on the right and -x on the left; roll right = right TE up, left TE down
    for (const f of parts.flaperons) f.pivot.rotation.x = f.side * fm.flapsDeg * D * 0.9 - sf.ail * 0.3;
    parts.aileronL.rotation.x = -sf.ail * 0.35;
    parts.aileronR.rotation.x = -sf.ail * 0.35;
    parts.elevator.rotation.x = -sf.elev * 0.35;
    const sbk = fm.spoilers || 0;
    parts.rudders.forEach((r, i) => { r.rotation.x = c.rudder * 0.4 + (i ? -1 : 1) * sbk * 0.55; });
    const tv = THREE.MathUtils.clamp(sf.elev, -1, 1) * (fm.spec.engine.tvMax || 0) * Math.min(1, fm.spool * 2);
    for (const nf of parts.nozzleFlaps) nf.rotation.x = -tv;
    const ab = fm.ab;
    for (const f of parts.flames) {
      f.visible = ab > 0.03;
      f.rotation.x = -tv;
      f.scale.set(0.7 + 0.3 * ab, 0.7 + 0.3 * ab, 0.3 + 0.7 * ab * (0.92 + Math.random() * 0.16));
    }
    const k = 1 - fm.gearPos; // 0 = down, 1 = up
    for (const gp of parts.gear) {
      gp.group.visible = gp.door ? fm.gearPos > 0.01 : fm.gearPos > 0.03;
      gp.retract(gp.door ? Math.min(1, k * 3) : k);
    }
    if (parts.stick) {
      parts.stick.rotation.x = -c.elevator * 0.22;
      parts.stick.rotation.z = -c.aileron * 0.22;
      parts.throttle.position.z = parts.throttle.userData.z0 - c.throttle * 0.13;
      parts.gearHandle.rotation.x = fm.gearDown ? 0.5 : -0.5;
      for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.04;
    }
  };

  root.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

function buildInterior(root, parts) {
  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  root.add(cp);
  const C = COLORS;
  // tub: side walls, floor, instrument panel and glareshield
  for (const s of [-1, 1]) box(cp, 0.03, 0.53, 3.3, C.interior, s * 0.47, 0.415, -4.7);
  box(cp, 0.95, 0.03, 3.3, C.interior, 0, 0.13, -4.7);
  box(cp, 0.92, 0.42, 0.06, C.panel, 0, 0.56, -5.66);
  box(cp, 0.88, 0.04, 0.42, C.glare, 0, 0.79, -5.84);
  // side consoles
  for (const s of [-1, 1]) box(cp, 0.14, 0.08, 1.2, C.panel, s * 0.38, 0.6, -4.75);
  // HUD projector + combiner frame (the symbology itself is the panel's job)
  box(cp, 0.16, 0.045, 0.14, C.panel, 0, 0.83, -5.76);
  for (const s of [-1, 1]) beam(cp, [s * 0.142, 0.84, -5.68], [s * 0.145, 1.172, -5.635], 0.006, 0.006, C.panel);
  box(cp, 0.296, 0.006, 0.006, C.panel, 0, 1.175, -5.635);
  // ejection seat with headrest and the yellow handle
  box(cp, 0.5, 0.12, 0.5, C.seat, 0, 0.4, -4.5);
  box(cp, 0.5, 0.95, 0.12, C.seat, 0, 0.9, -4.22, -0.12, 0, 0);
  box(cp, 0.34, 0.26, 0.16, C.seat, 0, 1.42, -4.18, -0.12, 0, 0);
  box(cp, 0.16, 0.05, 0.04, C.yellow, 0, 0.5, -4.79);
  box(cp, 0.04, 0.08, 0.04, C.black, -0.07, 0.48, -4.79);
  box(cp, 0.04, 0.08, 0.04, C.black, 0.07, 0.48, -4.79);
  // side stick on the right console
  const stick = new THREE.Group();
  stick.position.set(0.38, 0.64, -4.95);
  cp.add(stick);
  add(stick, new THREE.CylinderGeometry(0.012, 0.016, 0.1, 8), C.black, 0, 0.05, 0);
  box(stick, 0.04, 0.09, 0.05, C.black, 0, 0.13, -0.005, 0.2, 0, 0);
  box(stick, 0.015, 0.015, 0.015, C.yellow, 0, 0.18, -0.02);
  parts.stick = stick;
  // twin throttle grips on the left console
  box(cp, 0.03, 0.02, 0.26, C.black, -0.38, 0.645, -4.92);
  const thr = new THREE.Group();
  thr.position.set(-0.38, 0.66, -4.82);
  thr.userData.z0 = -4.82;
  cp.add(thr);
  for (const dx of [-0.025, 0.025]) box(thr, 0.035, 0.09, 0.06, C.black, dx, 0.045, 0, -0.25, 0, 0);
  parts.throttle = thr;
  // gear handle (left panel edge, wheel-shaped knob)
  const gh = new THREE.Group();
  gh.position.set(-0.4, 0.42, -5.62);
  cp.add(gh);
  box(gh, 0.012, 0.012, 0.08, C.metal, 0, 0, 0.04);
  add(gh, new THREE.CylinderGeometry(0.022, 0.022, 0.016, 10).rotateX(Math.PI / 2), '#ececec', 0, 0, 0.085);
  parts.gearHandle = gh;
  // rudder pedals
  parts.pedals = [];
  for (const [x, side] of [[-0.15, -1], [0.15, 1]]) {
    const pg = new THREE.Group();
    pg.position.set(x, 0.3, -5.9);
    cp.add(pg);
    box(pg, 0.08, 0.14, 0.02, C.metal, 0, 0, 0, -0.4, 0, 0);
    parts.pedals.push({ group: pg, side, z0: -5.9 });
  }
  parts.cockpit = cp;
}
