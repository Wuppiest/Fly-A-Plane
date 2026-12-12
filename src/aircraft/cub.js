// Piper J-3 Cub: flight data + low-poly model (exterior & cockpit).
// Tandem two-seater with a tailwheel; flown solo from the FRONT seat here so
// the small instrument panel is right in front of the pilot.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paint, paintByNormal } from '../util/geo.js';
import { add, box, beam, frustum, sideExtrude, vcMat, wheel } from './modelkit.js';

const D = Math.PI / 180;

export const PIPER_CUB = {
  id: 'cub',
  name: 'Piper J-3 Cub',
  build: (o) => buildCubModel(o),
  panel: 'cub',
  mass: 500,
  inertia: [950, 1450, 820], // pitch, yaw, roll
  maneuver: { q: 50 * D, p: 110 * D, r: 60 * D, alphaMax: 30 * D, alphaMaxNeg: 22 * D, gMax: 5, authority: 1.4 },
  eye: [0, 0.5, 0.14],
  chaseDist: 12,
  pilot: { suit: '#8a5a3a', helmet: '#5a3e26' },
  lights: { left: [-5.52, 0.985, 0.35], right: [5.52, 0.985, 0.35], tail: [0, 0.7, 0.43], tailOnRudder: true, strobes: false },
  aero: {
    S: 16.6, b: 10.74, c: 1.6,
    CL0: 0.32, CLa: 4.6, CLflap: 0, alphaStall: 15 * D, alphaStallNeg: 12 * D, flapStallReduce: 0,
    CD0: 0.05, CDflap: 0, k: 0.058, CDgear: 0,
    CYb: -0.4, CYdr: 0.11,
    Clb: -0.08, Clda: 0.036, Clp: -0.45, Clr: 0.1,
    Cm0: 0.04, Cma: -0.85, Cmde: 0.32, Cmq: -13, Cmflap: 0,
    Cnb: 0.09, Cnda: 0.0, Cndr: 0.018, Cnr: -0.11, Cnp: -0.01,
    stallWingDrop: 0.008,
    assistBankHold: 0.06, assistCnb: 0.08, assistPitchP: 2.0, assistPitchI: 1.2,
  },
  engine: {
    maxPower: 48500, idleRpm: 550, staticRpm: 2150, maxRpm: 2350, rpmPerMs: 4,
    staticThrustPerWatt: 0.023, propEfficiency: 0.74, windmillDrag: 1.5, slipstream: 0.1, pFactor: 0.03,
    gphIdle: 0.8, gphRange: 3.8,
    tach: { green: [1900, 2300], red: 2350 },
  },
  fuel: { capacity: 12 },
  takeoffTrim: 0.2, // set on the ground: tail comes up only part way, flies off ~45 kt
  flaps: { positions: [0], labels: ['—'], speedDegPerSec: 1, none: true },
  gear: {
    retractable: false, tailwheel: true, groundPitchDeg: 12.2, maxImpact: 3.6, maxCompression: 0.3,
    wheels: [
      { name: 'left', main: true, pos: [-0.9, -1.15, -0.55], k: 26000, c: 2600, brake: true },
      { name: 'right', main: true, pos: [0.9, -1.15, -0.55], k: 26000, c: 2600, brake: true },
      { name: 'tail', pos: [0, -0.1, 4.3], k: 9000, c: 900, steer: -25 * D, brake: false },
    ],
  },
  crashPoints: [
    { pos: [-5.37, 0.95, 0.35], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [5.37, 0.95, 0.35], label: 'Rechte Flügelspitze hat den Boden berührt' },
    { pos: [0, -0.98, -1.97], label: 'Propeller hat den Boden berührt' },
    { pos: [0, -0.7, -0.3], label: 'Bauchlandung' },
    { pos: [0, -0.55, 1.4], label: 'Bauchlandung' },
    { pos: [0, 0.02, 4.8], label: 'Heck aufgesetzt', skid: true },
    { pos: [0, 1.2, 4.6], label: 'Überschlagen' },
    { pos: [0, 1.08, 0.3], label: 'Überschlagen' },
  ],
  vspeeds: { vs0: 33, vs1: 35, vr: 35, vx: 40, vy: 45, vfe: 0, vno: 75, vne: 92 },
  asi: { max: 140, arcFrom: 30, labelStep: 20, labelFrom: 40 },
};

const COLORS = {
  yellow: '#f2c230', yellowDark: '#d9a91f', black: '#1b1b1b', interior: '#c9b896', interiorDark: '#8d7c5e',
  tube: '#6f6a5c', panel: '#2d2f33', seat: '#6b4f3a', floor: '#5a5048', metal: '#9ea3a8', chrome: '#c9cdd2',
  tire: '#222222', wood: '#8a5a2b', cyl: '#4a4c50', red: '#c0392b',
};

// keep one wing aerofoil for wing, centre section and ailerons: (z, y) pairs
const WING = [
  [-0.45, 0.935], [-0.42, 0.99], [-0.3, 1.04], [-0.05, 1.07], [0.35, 1.065], [0.8, 1.03], [1.15, 0.975],
  [1.15, 0.955], [0.6, 0.905], [0.0, 0.895], [-0.3, 0.9], [-0.43, 0.915],
];

/** clip a closed (z, y) polygon to zmin <= z <= zmax */
function clipZ(poly, zmin, zmax) {
  const clip = (pts, keep, edge) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const ka = keep(a[0]), kb = keep(b[0]);
      if (ka) out.push(a);
      if (ka !== kb) { const t = (edge - a[0]) / (b[0] - a[0]); out.push([edge, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  };
  return clip(clip(poly, (z) => z >= zmin, zmin), (z) => z <= zmax, zmax);
}

export function buildCubModel({ interior = true, livery = 0 } = {}) {
  const root = new THREE.Group();
  root.name = 'cub';
  const parts = {};
  const body = [COLORS.yellow, '#e8e2d0', '#c8452f', '#5d8fc9'][livery % 4];
  const trim = livery % 4 === 0 ? COLORS.black : '#2a2a2a';

  // ---------------- cabin walls with side windows ----------------
  const wallOutline = [[-0.78, -0.72], [0.9, -0.72], [0.9, 0.9], [-0.45, 0.9], [-0.78, 0.36]];
  const window = [[-0.62, 0.3], [0.82, 0.3], [0.82, 0.85], [-0.44, 0.85], [-0.62, 0.52]];
  for (const side of [-1, 1]) {
    const g = sideExtrude(wallOutline, 0.03, [window]);
    g.translate(side < 0 ? -0.36 : 0.33, 0, 0);
    const inner = side < 0 ? 1 : -1;
    add(root, paintByNormal(g, (n) => (n.x * inner > 0.5 ? COLORS.interior : n.x * inner < -0.5 ? body : COLORS.interiorDark)), vcMat);
    // door / window frame post, lightning stripe (stands 4 mm proud of the skin)
    box(root, 0.036, 0.56, 0.04, body, side * 0.345, 0.575, 0.12);
    box(root, 0.008, 0.07, 1.66, trim, side * 0.364, -0.08, 0.06);
  }
  // belly / cabin floor (sides sit between the wall faces, never coplanar)
  add(root, paintByNormal(new THREE.BoxGeometry(0.69, 0.14, 1.68).translate(0, -0.71, 0.06), (n) => (n.y > 0.5 ? COLORS.floor : body)), vcMat);

  // ---------------- cowling with exposed cylinders ----------------
  const cowl = frustum({ z: -0.78, x0: -0.345, x1: 0.345, y0: -0.66, y1: 0.36 }, { z: -1.86, x0: -0.27, x1: 0.27, y0: -0.45, y1: 0.2 });
  add(root, paintByNormal(cowl, (n) => (n.z > 0.9 ? COLORS.interiorDark : body)), vcMat);
  box(root, 0.4, 0.2, 0.04, COLORS.black, 0, -0.17, -1.875); // nose bowl intakes
  for (const side of [-1, 1]) {
    for (const z of [-1.18, -1.52]) {
      box(root, 0.13, 0.15, 0.17, COLORS.cyl, side * 0.37, 0.0, z);
      for (let k = 0; k < 4; k++) box(root, 0.15, 0.012, 0.15, COLORS.cyl, side * 0.37, -0.06 + k * 0.035, z);
      box(root, 0.09, 0.05, 0.12, COLORS.metal, side * 0.36, 0.1, z);
    }
  }
  beam(root, [0.12, -0.6, -1.5], [0.16, -0.78, -1.1], 0.04, 0.04, COLORS.metal); // exhaust
  // fuel cap + float wire gauge in front of the windshield
  add(root, new THREE.CylinderGeometry(0.045, 0.045, 0.03, 10), COLORS.chrome, 0, 0.345, -0.98);
  const wire = new THREE.Group();
  wire.position.set(0, 0.36, -0.98);
  root.add(wire);
  add(wire, new THREE.CylinderGeometry(0.004, 0.004, 0.2, 5), COLORS.black, 0, 0.1, 0);
  box(wire, 0.05, 0.006, 0.006, COLORS.red, 0.02, 0.2, 0);
  parts.fuelWire = wire;

  // ---------------- propeller (wooden, small hub) ----------------
  const hub = new THREE.Group();
  hub.position.set(0, -0.1, -1.93);
  root.add(hub);
  add(hub, new THREE.CylinderGeometry(0.07, 0.09, 0.1, 8).rotateX(Math.PI / 2), COLORS.metal, 0, 0, 0);
  const blades = new THREE.Group();
  hub.add(blades);
  for (const s of [-1, 1]) {
    add(blades, new THREE.BoxGeometry(0.11, 0.8, 0.03), COLORS.wood, 0, s * 0.47, -0.04, 0, s * 0.3, 0);
    add(blades, new THREE.BoxGeometry(0.112, 0.08, 0.032), COLORS.yellow, 0, s * 0.83, -0.04, 0, s * 0.3, 0);
  }
  parts.prop = blades;
  const disc = new THREE.Mesh(
    new THREE.RingGeometry(0.1, 0.9, 32, 1),
    new THREE.MeshBasicMaterial({ color: '#3a2a1a', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  disc.position.z = -0.05;
  disc.renderOrder = 10;
  disc.userData.noBake = true;
  hub.add(disc);
  parts.propDisc = disc;

  // ---------------- tail cone, fin, rudder, stabiliser ----------------
  const tail = frustum({ z: 4.78, x0: -0.05, x1: 0.05, y0: 0.06, y1: 0.32 }, { z: 0.9, x0: -0.36, x1: 0.36, y0: -0.72, y1: 0.9 });
  add(root, paintByNormal(tail, (n) => (n.z < -0.9 ? COLORS.interiorDark : body)), vcMat);
  for (const side of [-1, 1]) box(root, 0.008, 0.06, 3.7, trim, side * 0.205, 0.06, 2.78, -0.062, -side * 0.081, 0);
  add(root, paint(sideExtrude([[3.95, 0.3], [4.74, 0.3], [4.74, 1.18], [4.5, 1.22]], 0.06).translate(-0.03, 0, 0), body), vcMat);
  const rudder = new THREE.Group();
  rudder.position.set(0, 0, 4.74);
  root.add(rudder);
  add(rudder, paint(sideExtrude([[0, 0.06], [0.22, 0.1], [0.38, 0.32], [0.42, 0.75], [0.32, 1.1], [0, 1.22]], 0.05).translate(-0.025, 0, 0), body), vcMat);
  parts.rudder = rudder;
  box(root, 3.0, 0.05, 0.6, body, 0, 0.32, 4.36);
  const elevator = new THREE.Group();
  elevator.position.set(0, 0.32, 4.66);
  root.add(elevator);
  for (const s of [-1, 1]) box(elevator, 1.42, 0.04, 0.42, body, s * 0.78, 0, 0.21);
  parts.elevator = elevator;
  for (const s of [-1, 1]) beam(root, [s * 0.05, 0.1, 4.2], [s * 1.0, 0.31, 4.3], 0.015, 0.015, COLORS.metal); // stab struts

  // ---------------- wing (outer panels, centre section with skylight) ----------------
  const inner = WING;
  const outer = clipZ(WING, -0.45, 0.8);
  const ail = clipZ(WING, 0.8, 1.15).map(([z, y]) => [z - 0.8, y - 1.0]);
  for (const s of [-1, 1]) {
    // inner panel (full chord), outer panel (ahead of the aileron)
    const gi = sideExtrude(inner, 2.24).translate(s < 0 ? -2.6 : 0.36, 0, 0);
    add(root, paint(gi, body), vcMat);
    const go = sideExtrude(outer, 2.77).translate(s < 0 ? -5.37 : 2.6, 0, 0);
    add(root, paint(go, body), vcMat);
    // rounded wing tip: flattened ellipsoid, inner half buried in the wing
    const tip = add(root, new THREE.SphereGeometry(1, 8, 4), body, s * 5.37, 0.985, 0.35);
    tip.scale.set(0.14, 0.07, 0.78);
  }
  // aileron surfaces hinge at z = 0.8
  const mkAil = (x0, x1) => {
    const g = new THREE.Group();
    g.position.set(0, 1.0, 0.8);
    add(g, paint(sideExtrude(ail, x1 - x0).translate(x0, 0, 0), body), vcMat);
    root.add(g);
    return g;
  };
  parts.aileronL = mkAil(-5.33, -2.62);
  parts.aileronR = mkAil(2.62, 5.33);
  // centre section over the cabin: front & rear spars, skylight between
  add(root, paint(sideExtrude(clipZ(WING, -0.45, -0.05), 0.72).translate(-0.36, 0, 0), body), vcMat);
  add(root, paint(sideExtrude(clipZ(WING, 0.75, 1.15), 0.72).translate(-0.36, 0, 0), body), vcMat);
  // V-struts and jury struts
  for (const s of [-1, 1]) {
    beam(root, [s * 0.36, -0.62, -0.42], [s * 3.1, 0.9, -0.25], 0.03, 0.07, COLORS.metal);
    beam(root, [s * 0.36, -0.62, 0.55], [s * 3.1, 0.9, 0.85], 0.03, 0.07, COLORS.metal);
    beam(root, [s * 1.6, 0.06, -0.35], [s * 1.6, 0.9, -0.3], 0.02, 0.02, COLORS.metal);
  }

  // ---------------- landing gear ----------------
  for (const s of [-1, 1]) {
    beam(root, [s * 0.28, -0.72, -0.8], [s * 0.86, -0.92, -0.55], 0.035, 0.035, COLORS.metal);
    beam(root, [s * 0.28, -0.72, -0.25], [s * 0.86, -0.92, -0.55], 0.035, 0.035, COLORS.metal);
    beam(root, [s * 0.04, -0.78, -0.55], [s * 0.86, -0.92, -0.55], 0.03, 0.03, COLORS.metal);
    parts.wheels = parts.wheels || [];
    parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.23, group: wheel(root, 0.23, 0.14, s * 0.9, -0.92, -0.55, COLORS.tire, COLORS.yellowDark) });
  }
  beam(root, [0, 0.08, 4.12], [0, -0.03, 4.3], 0.04, 0.012, COLORS.black);
  const tw = new THREE.Group();
  tw.position.set(0, -0.03, 4.3);
  root.add(tw);
  parts.wheels.push({ name: 'tail', r: 0.07, group: wheel(tw, 0.07, 0.05, 0, 0, 0.02, COLORS.tire, COLORS.metal, 8) });
  parts.tailWheel = tw;

  if (interior) buildInterior(root, parts, body);
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

function buildInterior(root, parts, body) {
  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  root.add(cp);
  // panel board (front face z = -0.45) and the deck up to the windshield
  box(cp, 0.66, 0.21, 0.04, COLORS.panel, 0, 0.245, -0.47);
  box(cp, 0.66, 0.02, 0.29, COLORS.interiorDark, 0, 0.345, -0.635);
  // windshield glass + centre post + frame
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.625),
    new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide }),
  );
  glass.position.set(0, 0.628, -0.613);
  glass.rotation.x = 0.557;
  glass.renderOrder = 5;
  cp.add(glass);
  beam(cp, [0, 0.37, -0.765], [0, 0.89, -0.46], 0.018, 0.018, body);
  // skylight glass between the spars
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.78),
    new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide }),
  );
  sky.position.set(0, 1.0, 0.35);
  sky.rotation.x = -Math.PI / 2;
  sky.renderOrder = 5;
  cp.add(sky);
  // steel tube frame visible on the inside walls (2 cm inboard of the fabric)
  for (const s of [-1, 1]) {
    beam(cp, [s * 0.31, -0.6, -0.7], [s * 0.31, 0.28, 0.1], 0.02, 0.02, COLORS.tube);
    beam(cp, [s * 0.31, 0.28, 0.1], [s * 0.31, -0.6, 0.85], 0.02, 0.02, COLORS.tube);
    beam(cp, [s * 0.31, 0.29, -0.6], [s * 0.31, 0.29, 0.85], 0.02, 0.02, COLORS.tube);
  }
  // seats: front (pilot) and rear
  box(cp, 0.5, 0.08, 0.42, COLORS.seat, 0, -0.42, 0.33);
  box(cp, 0.5, 0.55, 0.07, COLORS.seat, 0, -0.12, 0.58, 0.15, 0, 0);
  box(cp, 0.56, 0.08, 0.42, COLORS.seat, 0, -0.38, 1.12);
  box(cp, 0.56, 0.6, 0.07, COLORS.seat, 0, -0.05, 1.38, 0.12, 0, 0);
  // control stick (pivot on the floor)
  const stick = new THREE.Group();
  stick.position.set(0, -0.6, -0.08);
  cp.add(stick);
  add(stick, new THREE.CylinderGeometry(0.012, 0.014, 0.62, 8), COLORS.metal, 0, 0.31, 0);
  add(stick, new THREE.CylinderGeometry(0.02, 0.02, 0.1, 8), COLORS.black, 0, 0.6, 0);
  box(stick, 0.08, 0.04, 0.08, COLORS.black, 0, 0.02, 0); // boot
  parts.stick = stick;
  // throttle knob on the left wall, sliding fore/aft
  box(cp, 0.03, 0.03, 0.24, COLORS.interiorDark, -0.31, 0.05, -0.27);
  const thr = new THREE.Group();
  thr.position.set(-0.29, 0.08, -0.2);
  cp.add(thr);
  add(thr, new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), COLORS.chrome, 0, -0.025, 0);
  add(thr, new THREE.SphereGeometry(0.022, 8, 6), COLORS.black, 0, 0.005, 0);
  parts.throttle = thr;
  // trim crank (upper left)
  const tc = new THREE.Group();
  tc.position.set(-0.3, 0.42, 0.05);
  cp.add(tc);
  add(tc, new THREE.CylinderGeometry(0.04, 0.04, 0.012, 10).rotateZ(Math.PI / 2), COLORS.black, 0, 0, 0);
  box(tc, 0.03, 0.01, 0.01, COLORS.chrome, 0.02, 0.035, 0);
  parts.trimCrank = tc;
  // rudder pedals with heel brakes
  parts.pedals = [];
  for (const [x, side] of [[-0.12, -1], [0.12, 1]]) {
    const pg = new THREE.Group();
    pg.position.set(x, -0.55, -0.6);
    cp.add(pg);
    box(pg, 0.07, 0.12, 0.02, COLORS.metal, 0, 0, 0, -0.5, 0, 0);
    box(pg, 0.06, 0.03, 0.04, COLORS.black, 0, -0.07, 0.05);
    parts.pedals.push({ group: pg, side, z0: -0.6 });
  }
  parts.cockpit = cp;

  parts.animate = (fm, c) => {
    parts.stick.rotation.x = c.elevator * 0.28;
    parts.stick.rotation.z = -c.aileron * 0.28;
    parts.throttle.position.z = -0.2 - c.throttle * 0.1;
    for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.04;
    parts.trimCrank.rotation.x = c.trim * 8;
    // float wire: about 3 cm at empty, 20 cm with a full tank
    const frac = (fm.fuel.left + fm.fuel.right) / fm.spec.fuel.capacity;
    parts.fuelWire.position.y = 0.36 - 0.17 + frac * 0.17;
  };
}

/** cheap single-mesh version for parked aircraft */
export function buildParkedCub(livery = 0) {
  const { root, parts } = buildCubModel({ interior: false, livery });
  parts.propDisc.visible = false;
  return root;
}
