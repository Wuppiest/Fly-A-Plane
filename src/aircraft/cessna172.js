// Cessna 172 Skyhawk: flight data + low-poly model (exterior & cockpit).
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paint, paintByNormal } from '../util/geo.js';
import { mat, vcMat, add, box, beam, frustum, sideExtrude, wheel, loft } from './modelkit.js';
import { flapRowY } from './instruments.js';

const D = Math.PI / 180;

export const CESSNA_172 = {
  id: 'c172',
  name: 'Cessna 172 Skyhawk',
  build: (o) => buildCessnaModel(o),
  panel: 'c172',
  mass: 1050,
  inertia: [1825, 2667, 1285], // pitch, yaw, roll
  maneuver: { q: 60 * D, p: 160 * D, r: 80 * D, authority: 1.4, minAcc: 3 },
  eye: [-0.27, 0.62, 0.32],
  chaseDist: 13,
  lights: { left: [-5.5, 0.98, 0.3], right: [5.5, 0.98, 0.3], tail: [0, 0.34, 0.44], tailOnRudder: true, beacon: [0, 2.0, 5.2] },
  aero: {
    S: 16.2, b: 11.0, c: 1.49,
    CL0: 0.28, CLa: 4.9, CLflap: 0.72, alphaStall: 15.5 * D, alphaStallNeg: 12 * D, flapStallReduce: 2 * D,
    CD0: 0.031, CDflap: 0.07, k: 0.054, CDgear: 0,
    CYb: -0.45, CYdr: 0.1,
    Clb: -0.09, Clda: 0.042, Clp: -0.47, Clr: 0.1,
    Cm0: 0.035, Cma: -0.95, Cmde: 0.3, Cmq: -14, Cmflap: -0.115,
    Cnb: 0.1, Cnda: 0.0, Cndr: 0.016, Cnr: -0.12, Cnp: -0.01,
    stallWingDrop: 0.012,
    assistBankHold: 0.06, assistCnb: 0.08, assistPitchP: 2.0, assistPitchI: 1.2,
  },
  engine: {
    maxPower: 112000, idleRpm: 650, staticRpm: 2300, maxRpm: 2750, rpmPerMs: 7,
    staticThrustPerWatt: 0.022, propEfficiency: 0.8, windmillDrag: 3, slipstream: 0.12, pFactor: 0.04,
  },
  fuel: { capacity: 53 },
  flaps: { positions: [0, 10, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 6 },
  gear: {
    retractable: false, restHeight: 1.18, maxImpact: 4.3, maxCompression: 0.4,
    wheels: [
      { name: 'nose', pos: [0, -1.25, -1.75], k: 32000, c: 3200, steer: 12 * D, brake: false },
      { name: 'left', main: true, pos: [-1.25, -1.25, 0.45], k: 56000, c: 5600, brake: true },
      { name: 'right', main: true, pos: [1.25, -1.25, 0.45], k: 56000, c: 5600, brake: true },
    ],
  },
  crashPoints: [
    { pos: [-5.45, 0.98, 0.3], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [5.45, 0.98, 0.3], label: 'Rechte Flügelspitze hat den Boden berührt' },
    { pos: [0, -0.97, -2.3], label: 'Propeller hat den Boden berührt' },
    { pos: [0, -0.62, -1.1], label: 'Bauchlandung' },
    { pos: [0, -0.62, 0.9], label: 'Bauchlandung' },
    { pos: [0, 0.05, 4.9], label: 'Heck aufgesetzt', skid: true },
  ],
  vspeeds: { vs0: 40, vs1: 48, vr: 55, vx: 62, vy: 74, vfe: 85, vno: 129, vne: 163 },
};

export const COLORS = {
  white: '#f4f3ee', stripe: '#c4473a', stripe2: '#2f5d8a', interior: '#cdc4b3', interiorDark: '#8f8778',
  panel: '#3a3d43', glare: '#24262a', seat: '#56707e', carpet: '#4d4946', metal: '#a9aeb4',
  tire: '#222222', prop: '#2b2b2b', chrome: '#c9cdd2', black: '#151515', red: '#c0392b',
};

export function buildCessnaModel({ interior = true, livery = 0, floats = false } = {}) {
  const root = new THREE.Group();
  root.name = 'c172';
  const parts = {};
  const stripeCol = [COLORS.stripe, '#2f6db0', '#2e8b57', '#d38a1c'][livery % 4];

  // ---------------- fuselage ----------------
  const wallOutline = [[-0.62, -0.55], [1.3, -0.55], [1.3, 0.9], [-0.1, 0.9], [-0.62, 0.38]];
  const winFront = [[-0.36, 0.14], [0.6, 0.14], [0.6, 0.8], [-0.06, 0.8], [-0.36, 0.5]];
  const winRear = [[0.72, 0.14], [1.18, 0.14], [1.18, 0.76], [0.72, 0.8]];
  for (const side of [-1, 1]) {
    const g = sideExtrude(wallOutline, 0.04, [winFront, winRear]);
    g.translate(side < 0 ? -0.6 : 0.56, 0, 0);
    const inner = side < 0 ? 1 : -1;
    const wall = paintByNormal(g, (n) => (n.x * inner > 0.5 ? COLORS.interior : n.x * inner < -0.5 ? COLORS.white : COLORS.interiorDark));
    add(root, wall, vcMat);
    // livery stripes (5 mm proud of the skin, never coplanar)
    box(root, 0.01, 0.09, 1.92, stripeCol, side * 0.605, -0.02, 0.34);
    box(root, 0.01, 0.025, 1.92, COLORS.stripe2, side * 0.605, -0.1, 0.34);
    // armrest & door handle (interior)
    if (interior) {
      box(root, 0.07, 0.05, 0.5, COLORS.interiorDark, side * 0.53, 0.06, 0.35);
      box(root, 0.03, 0.02, 0.12, COLORS.chrome, side * 0.545, 0.2, 0.02);
    }
  }
  // floor / belly
  add(root, paintByNormal(new THREE.BoxGeometry(1.16, 0.17, 1.92).translate(0, -0.535, 0.34), (n) => (n.y > 0.5 ? COLORS.carpet : COLORS.white)), vcMat);
  // roof
  add(root, paintByNormal(new THREE.BoxGeometry(1.24, 0.06, 1.36).translate(0, 0.89, 0.62), (n) => (n.y < -0.5 ? COLORS.interior : COLORS.white)), vcMat);
  // windshield top frame & A-pillars
  box(root, 1.24, 0.05, 0.08, COLORS.white, 0, 0.885, -0.1);
  for (const side of [-1, 1]) beam(root, [side * 0.588, 0.36, -0.63], [side * 0.588, 0.9, -0.09], 0.046, 0.04, COLORS.interior);
  // cowling (rear face doubles as the firewall seen from the footwell)
  const cowl = frustum({ z: -0.62, x0: -0.58, x1: 0.58, y0: -0.6, y1: 0.37 }, { z: -2.2, x0: -0.34, x1: 0.34, y0: -0.42, y1: 0.12 });
  add(root, paintByNormal(cowl, (n) => (n.z > 0.9 ? COLORS.interiorDark : COLORS.white)), vcMat);
  // air intakes & exhaust
  box(root, 0.18, 0.08, 0.05, COLORS.black, -0.16, -0.32, -2.215);
  box(root, 0.18, 0.08, 0.05, COLORS.black, 0.16, -0.32, -2.215);
  add(root, new THREE.CylinderGeometry(0.03, 0.03, 0.25, 6), COLORS.metal, 0.2, -0.47, -1.6, 0, 0, 0);
  // spinner + propeller
  const propHub = new THREE.Group();
  propHub.position.set(0, -0.15, -2.27);
  root.add(propHub);
  add(propHub, new THREE.ConeGeometry(0.17, 0.32, 8).rotateX(-Math.PI / 2), COLORS.white, 0, 0, -0.16);
  const blades = new THREE.Group();
  propHub.add(blades);
  for (const s of [-1, 1]) {
    const bl = add(blades, new THREE.BoxGeometry(0.1, 0.82, 0.025), COLORS.prop, 0, s * 0.52, -0.05, 0, s * 0.25, 0);
    add(blades, new THREE.BoxGeometry(0.104, 0.1, 0.027), COLORS.red, 0, s * 0.88, -0.05, 0, s * 0.25, 0);
    void bl;
  }
  parts.prop = blades;
  const discMat = new THREE.MeshBasicMaterial({ color: '#202020', transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.95, 32, 1), discMat);
  disc.position.z = -0.06;
  disc.renderOrder = 10;
  disc.userData.noBake = true;
  propHub.add(disc);
  parts.propDisc = disc;

  // tail cone (front face = rear cabin bulkhead)
  // frustum expects r0 = the rear rectangle (larger z)
  const tailGeo = frustum({ z: 5.0, x0: -0.09, x1: 0.09, y0: 0.08, y1: 0.42 }, { z: 1.3, x0: -0.6, x1: 0.6, y0: -0.62, y1: 0.92 });
  add(root, paintByNormal(tailGeo, (n) => (n.z < -0.9 ? COLORS.interiorDark : COLORS.white)), vcMat);
  box(root, 0.008, 0.07, 2.5, stripeCol, -0.426, 0.06, 2.6, -0.06, 0.137, 0);
  box(root, 0.008, 0.07, 2.5, stripeCol, 0.426, 0.06, 2.6, -0.06, -0.137, 0);
  // fin & rudder
  // swept fin with the long dorsal fillet typical of the type
  add(root, paint(sideExtrude([[2.3, 0.7], [5.0, 0.4], [5.0, 1.92], [4.5, 1.92], [3.55, 0.92], [2.65, 0.8]], 0.07).translate(-0.035, 0, 0), COLORS.white), vcMat);
  // rear "omni-vision" window behind the wing
  box(root, 0.74, 0.012, 0.62, '#26313d', 0, 0.874, 1.68, 0.134, 0, 0);
  const rudder = new THREE.Group();
  rudder.position.set(0, 0, 5.0);
  root.add(rudder);
  add(rudder, paint(sideExtrude([[0, 0.2], [0.42, 0.32], [0.3, 1.92], [0, 1.92]], 0.06).translate(-0.03, 0, 0), stripeCol), vcMat);
  parts.rudder = rudder;
  // horizontal stabiliser & elevator
  box(root, 3.4, 0.06, 0.62, COLORS.white, 0, 0.3, 4.64);
  const elevator = new THREE.Group();
  elevator.position.set(0, 0.3, 4.95);
  root.add(elevator);
  box(elevator, 3.3, 0.045, 0.36, COLORS.white, 0, 0, 0.18);
  parts.elevator = elevator;

  // ---------------- wing ----------------
  // constant-chord centre section and tapered outer panels (leading edge
  // swept back, trailing edge straight), like the real wing
  const WTE = 0.9, cK = 1.37 / 1.19;
  const wingProfile = [[-0.47, 0.99], [-0.4, 1.04], [-0.2, 1.08], [0.3, 1.075], [0.72, 1.02], [0.72, 0.945], [0.2, 0.932], [-0.3, 0.932], [-0.44, 0.95]]
    .map(([z, y]) => [-0.47 + (z + 0.47) * cK, y]);
  const wing = sideExtrude(wingProfile, 5.2).translate(-2.6, 0, 0);
  add(root, paint(wing, COLORS.white), vcMat);
  const tipK = 0.68;
  const ringAt = (x, k) => wingProfile.map(([z, y]) => [x, 0.98 + (y - 0.98) * (0.7 + 0.3 * k), WTE - (WTE - z) * k]);
  for (const s of [-1, 1]) {
    add(root, paint(loft([ringAt(s * 2.6, 1), ringAt(s * 5.5, tipK)], { capEnd: true }), COLORS.white), vcMat);
    box(root, 0.08, 0.15, (WTE + 0.47) * tipK + 0.32, stripeCol, s * 5.52, 0.995, WTE - ((WTE + 0.47) * tipK) / 2 + 0.16);
  }
  const teProfile = [[0, 1.02 - 0.98], [0.34, 0.978 - 0.98], [0, 0.945 - 0.98]];
  const mkSurface = (x0, x1, color) => {
    const g = new THREE.Group();
    g.position.set(0, 0.98, WTE);
    add(g, paint(sideExtrude(teProfile, x1 - x0).translate(x0, 0, 0), color), vcMat);
    root.add(g);
    return g;
  };
  parts.flapL = mkSurface(-2.95, -0.63, COLORS.white);
  parts.flapR = mkSurface(0.63, 2.95, COLORS.white);
  parts.aileronL = mkSurface(-5.3, -2.97, COLORS.white);
  parts.aileronR = mkSurface(2.97, 5.3, COLORS.white);
  // wing struts
  for (const s of [-1, 1]) beam(root, [s * 0.63, -0.42, 0.28], [s * 2.6, 0.935, 0.12], 0.035, 0.1, COLORS.white);
  // fuel caps & stall warning vent (left wing leading edge)
  box(root, 0.08, 0.02, 0.06, COLORS.metal, -0.9, 1.085, -0.05);
  box(root, 0.08, 0.02, 0.06, COLORS.metal, 0.9, 1.085, -0.05);

  // ---------------- landing gear ----------------
  if (floats) buildFloats(root, parts, stripeCol);
  else for (const s of [-1, 1]) {
    beam(root, [s * 0.5, -0.6, 0.45], [s * 1.2, -1.0, 0.45], 0.05, 0.09, COLORS.metal);
    parts.wheels = parts.wheels || [];
    parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.25, group: wheel(root, 0.25, 0.14, s * 1.25, -1.0, 0.45, COLORS.tire, COLORS.metal) });
    const pant = add(root, new THREE.SphereGeometry(1, 8, 5), stripeCol === COLORS.stripe ? COLORS.white : COLORS.white, s * 1.25, -0.93, 0.42);
    pant.scale.set(0.12, 0.2, 0.55);
  }
  if (!floats) {
    add(root, new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), COLORS.chrome, 0, -0.78, -1.75);
    parts.wheels.push({ name: 'nose', r: 0.2, group: wheel(root, 0.2, 0.12, 0, -1.05, -1.75, COLORS.tire, COLORS.metal) });
    const npant = add(root, new THREE.SphereGeometry(1, 8, 5), COLORS.white, 0, -0.98, -1.77);
    npant.scale.set(0.1, 0.17, 0.42);
  }

  // ---------------- cockpit ----------------
  if (interior) buildInterior(root, parts);
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

/** amphibious floats: two pontoons on struts, small wheels in their keels */
const FLOAT_X = 1.3, FLOAT_Y = -1.32; // centre line of the pontoons (top ~ -1.1, keel ~ -1.62)
function buildFloats(root, parts, stripeCol) {
  parts.wheels = [];
  const prof = (z) => {
    // half width, top, keel of the pontoon at z (bow -2.9 .. stern 3.3, step at 0.55)
    const bow = Math.min(1, (z + 2.9) / 1.4), stern = Math.min(1, (3.3 - z) / 2.0);
    const hw = 0.06 + 0.22 * Math.sqrt(Math.max(0, Math.min(bow, 1))) * (z > 0.55 ? 0.6 + 0.4 * stern : 1);
    const top = FLOAT_Y + 0.22 - 0.1 * (1 - Math.min(bow, 1)) * 0;
    const keel = z < -1.5 ? FLOAT_Y - 0.3 + 0.32 * ((-1.5 - z) / 1.4) ** 1.6 : z < 0.55 ? FLOAT_Y - 0.3 : FLOAT_Y - 0.3 + 0.24 * ((z - 0.55) / 2.75);
    return { hw, top, keel };
  };
  for (const s of [-1, 1]) {
    const rings = [];
    for (const z of [-2.9, -2.75, -2.5, -2.1, -1.5, -0.6, 0.55, 0.56, 1.5, 2.4, 3.3]) {
      const p = prof(z), x = s * FLOAT_X;
      const mid = (p.top + p.keel) / 2;
      rings.push([[x - p.hw, p.top, z], [x + p.hw, p.top, z], [x + p.hw * 1.05, mid, z], [x + p.hw * 0.35, p.keel, z], [x - p.hw * 0.35, p.keel, z], [x - p.hw * 1.05, mid, z]]);
    }
    add(root, paintByNormal(loft(rings, { capStart: true, capEnd: true }), (n) => (n.y > 0.6 ? stripeCol : n.y < -0.3 ? '#3b4148' : COLORS.white)), vcMat);
    // struts (two V pairs up to the fuselage)
    for (const z of [-1.2, 0.9]) {
      beam(root, [s * FLOAT_X, FLOAT_Y + 0.2, z], [s * 0.5, -0.58, z + 0.05], 0.03, 0.05, COLORS.metal);
      beam(root, [s * FLOAT_X, FLOAT_Y + 0.2, z], [s * 0.55, -0.58, z + 0.55], 0.025, 0.04, COLORS.metal);
    }
    beam(root, [s * FLOAT_X, FLOAT_Y + 0.2, -1.2], [-s * FLOAT_X * 0.2, FLOAT_Y + 0.25, -0.9], 0.02, 0.03, COLORS.metal); // spreader bar
    // retractable-looking wheels in the keel (amphibian) and a water rudder
    parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.16, group: wheel(root, 0.16, 0.1, s * FLOAT_X, FLOAT_Y - 0.26, 0.12, COLORS.tire, COLORS.metal) });
    parts.wheels.push({ name: s < 0 ? 'lbow' : 'rbow', r: 0.12, group: wheel(root, 0.12, 0.08, s * FLOAT_X, FLOAT_Y - 0.22, -1.9, COLORS.tire, COLORS.metal) });
    box(root, 0.02, 0.22, 0.16, '#3b4148', s * FLOAT_X, FLOAT_Y - 0.12, 3.38);
  }
}

export function buildInterior(root, parts) {
  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  root.add(cp);
  // instrument panel & glareshield
  box(cp, 1.11, 0.455, 0.12, COLORS.panel, 0, 0.1075, -0.46);
  box(cp, 1.11, 0.043, 0.245, COLORS.glare, 0, 0.3565, -0.4925);
  // pedestal
  box(cp, 0.14, 0.33, 0.24, COLORS.panel, 0, -0.285, -0.4);
  // seats
  for (const x of [-0.27, 0.27]) {
    box(cp, 0.46, 0.1, 0.5, COLORS.seat, x, -0.2, 0.42);
    box(cp, 0.46, 0.7, 0.1, COLORS.seat, x, 0.17, 0.72, 0.18, 0, 0);
    box(cp, 0.3, 0.16, 0.08, COLORS.seat, x, 0.6, 0.8, 0.18, 0, 0);
    box(cp, 0.3, 0.26, 0.4, COLORS.interiorDark, x, -0.37, 0.42);
  }
  box(cp, 1.0, 0.12, 0.4, COLORS.seat, 0, -0.22, 1.08);
  box(cp, 1.0, 0.6, 0.09, COLORS.seat, 0, 0.12, 1.22, 0.1, 0, 0);
  // sun visors
  for (const x of [-0.28, 0.28]) box(cp, 0.32, 0.012, 0.15, COLORS.interiorDark, x, 0.852, -0.02, 0.25, 0, 0);
  // windshield glass (very faint, no depth write)
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.74),
    new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide }),
  );
  glass.position.set(0, 0.635, -0.36);
  glass.rotation.x = Math.PI / 4 - 0.01;
  glass.renderOrder = 5;
  cp.add(glass);

  // yokes
  parts.yokes = [];
  for (const x of [-0.27, 0.27]) {
    const yk = new THREE.Group();
    yk.position.set(x, 0.03, -0.22);
    cp.add(yk);
    add(yk, new THREE.CylinderGeometry(0.016, 0.016, 0.36, 8).rotateX(Math.PI / 2), COLORS.chrome, 0, 0, -0.18);
    const head = new THREE.Group();
    yk.add(head);
    box(head, 0.08, 0.05, 0.04, COLORS.black, 0, 0, 0);
    box(head, 0.3, 0.028, 0.035, COLORS.black, 0, -0.01, 0.005);
    for (const s of [-1, 1]) box(head, 0.034, 0.12, 0.04, COLORS.black, s * 0.15, 0.04, 0.005, 0, 0, -s * 0.12);
    box(head, 0.05, 0.03, 0.005, COLORS.chrome, 0, 0.005, 0.0225);
    parts.yokes.push({ group: yk, head });
  }
  // throttle (black) & mixture (red)
  const thr = new THREE.Group();
  thr.position.set(-0.03, -0.04, -0.4);
  cp.add(thr);
  add(thr, new THREE.CylinderGeometry(0.005, 0.005, 0.1, 6).rotateX(Math.PI / 2), COLORS.chrome, 0, 0, 0.0);
  add(thr, new THREE.CylinderGeometry(0.02, 0.02, 0.028, 10).rotateX(Math.PI / 2), COLORS.black, 0, 0, 0.05);
  parts.throttle = thr;
  const mix = new THREE.Group();
  mix.position.set(0.06, -0.04, -0.4);
  cp.add(mix);
  add(mix, new THREE.CylinderGeometry(0.005, 0.005, 0.03, 6).rotateX(Math.PI / 2), COLORS.chrome, 0, 0, 0.0);
  add(mix, new THREE.CylinderGeometry(0.017, 0.017, 0.024, 10).rotateX(Math.PI / 2), COLORS.red, 0, 0, 0.022);
  // flap lever
  const flapLever = new THREE.Group();
  flapLever.position.set(0.018, 0.0975, -0.395);
  cp.add(flapLever);
  box(flapLever, 0.012, 0.012, 0.04, COLORS.chrome, 0, 0, 0.02);
  box(flapLever, 0.045, 0.022, 0.016, '#f0f0f0', 0, 0, 0.045);
  parts.flapLever = flapLever;
  // trim wheel on the pedestal (left side)
  const trim = new THREE.Group();
  trim.position.set(-0.08, -0.25, -0.33);
  cp.add(trim);
  add(trim, new THREE.CylinderGeometry(0.075, 0.075, 0.018, 14).rotateZ(Math.PI / 2), COLORS.black, 0, 0, 0);
  box(trim, 0.02, 0.012, 0.012, '#f0f0f0', 0, 0.07, 0);
  parts.trimWheel = trim;
  // rudder pedals
  parts.pedals = [];
  for (const [x, side] of [[-0.37, -1], [-0.17, 1], [0.17, -1], [0.37, 1]]) {
    const pg = new THREE.Group();
    pg.position.set(x, -0.36, -0.56);
    cp.add(pg);
    box(pg, 0.08, 0.13, 0.02, COLORS.metal, 0, 0, 0, -0.5, 0, 0);
    add(pg, new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6), COLORS.metal, 0, -0.08, -0.03, 0.4, 0, 0);
    parts.pedals.push({ group: pg, side, z0: -0.56 });
  }
  // fuel selector on the floor
  box(cp, 0.1, 0.01, 0.1, COLORS.black, 0, -0.445, -0.18);
  box(cp, 0.02, 0.02, 0.08, COLORS.red, 0, -0.43, -0.18);
  // EFB tablet mount (screen added by the instrument module)
  parts.cockpit = cp;

  // cockpit controls follow the flight controls
  parts.animate = (fm, c) => {
    for (const y of parts.yokes) {
      y.group.position.z = -0.22 + c.elevator * 0.06;
      y.head.rotation.z = -c.aileron * 0.7;
    }
    parts.throttle.position.z = -0.44 + (1 - c.throttle) * 0.06;
    for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.04;
    parts.flapLever.position.y = flapRowY(fm.flapIndex);
    parts.trimWheel.rotation.x = c.trim * 8;
  };
}

/** cheap single-mesh version for parked aircraft */
export const CESSNA_FLOATS = {
  ...CESSNA_172,
  id: 'c172f',
  name: 'Cessna 172 Wasserflugzeug',
  short: 'C172 FLOAT',
  build: (o) => buildCessnaModel({ ...o, floats: true }),
  mass: 1160,
  inertia: [2050, 3000, 1500],
  chaseDist: 14,
  aero: { ...CESSNA_172.aero, CD0: 0.042, Cnb: 0.11 },
  gear: {
    retractable: false, restHeight: 1.67, maxImpact: 4.3, maxCompression: 0.35,
    floats: true, // contact on water as well as on runways (amphibian)
    wheels: [
      { name: 'lbow', pos: [-FLOAT_X, -1.66, -1.9], k: 30000, c: 3600, steer: 0, brake: false },
      { name: 'rbow', pos: [FLOAT_X, -1.66, -1.9], k: 30000, c: 3600, steer: 0, brake: false },
      { name: 'left', main: true, pos: [-FLOAT_X, -1.74, 0.12], k: 52000, c: 6000, steer: 14 * D, brake: true },
      { name: 'right', main: true, pos: [FLOAT_X, -1.74, 0.12], k: 52000, c: 6000, steer: 14 * D, brake: true },
    ],
  },
  crashPoints: [
    ...CESSNA_172.crashPoints.filter((p) => !/Bauchlandung/.test(p.label)),
    { pos: [-FLOAT_X, -1.36, 2.8], label: 'Schwimmer aufgesetzt', skid: true },
    { pos: [FLOAT_X, -1.36, 2.8], label: 'Schwimmer aufgesetzt', skid: true },
  ],
  efbFooter: 'Starten und Landen auf Seen und Pisten · F Klappen · Q/E lenken (Wasserruder)',
};

export function buildParkedCessna(livery = 0) {
  const { root, parts } = buildCessnaModel({ interior: false, livery });
  parts.propDisc.visible = false;
  return root;
}
