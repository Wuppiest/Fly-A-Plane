// Cessna 172 Skyhawk: flight data + low-poly model (exterior & cockpit).
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paint, paintByNormal, beamMatrix } from '../util/geo.js';

const D = Math.PI / 180;

export const CESSNA_172 = {
  id: 'c172',
  name: 'Cessna 172 Skyhawk',
  mass: 1050,
  inertia: [1825, 2667, 1285], // pitch, yaw, roll
  eye: [-0.27, 0.62, 0.32],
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
    { pos: [0, -1.1, -2.3], label: 'Propeller hat den Boden berührt' },
    { pos: [0, -0.62, -1.1], label: 'Bauchlandung' },
    { pos: [0, -0.62, 0.9], label: 'Bauchlandung' },
    { pos: [0, 0.05, 4.9], label: 'Heck aufgesetzt', skid: true },
  ],
  vspeeds: { vs0: 40, vs1: 48, vr: 55, vx: 62, vy: 74, vfe: 85, vno: 129, vne: 163 },
};

const COLORS = {
  white: '#f4f3ee', stripe: '#c4473a', stripe2: '#2f5d8a', interior: '#cdc4b3', interiorDark: '#8f8778',
  panel: '#3a3d43', glare: '#24262a', seat: '#56707e', carpet: '#4d4946', metal: '#a9aeb4',
  tire: '#222222', prop: '#2b2b2b', chrome: '#c9cdd2', black: '#151515', red: '#c0392b',
};

const matCache = new Map();
function mat(color) {
  if (!matCache.has(color)) matCache.set(color, new THREE.MeshLambertMaterial({ color, flatShading: true }));
  return matCache.get(color);
}
const vcMat = new THREE.MeshLambertMaterial({ color: '#ffffff', vertexColors: true, flatShading: true });

function add(parent, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color) : color);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(parent, w, h, d, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  return add(parent, new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
}
function beam(parent, a, b, w, d, color) {
  const { matrix, len } = beamMatrix(new THREE.Vector3(...a), new THREE.Vector3(...b));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), mat(color));
  m.applyMatrix4(matrix);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
/** hexahedron between two axis-aligned rectangles at z0 and z1 */
function frustum(r0, r1) {
  // r = {z, x0, x1, y0, y1}
  const v = [
    [r0.x0, r0.y0, r0.z], [r0.x1, r0.y0, r0.z], [r0.x1, r0.y1, r0.z], [r0.x0, r0.y1, r0.z],
    [r1.x0, r1.y0, r1.z], [r1.x1, r1.y0, r1.z], [r1.x1, r1.y1, r1.z], [r1.x0, r1.y1, r1.z],
  ];
  // r0 is the rear (larger z), r1 the front: faces wound outward
  const quads = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]];
  const pos = [];
  for (const [a, b, c, d] of quads) pos.push(...v[a], ...v[b], ...v[c], ...v[a], ...v[c], ...v[d]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
/** shape given in (z, y) pairs, extruded along +x by `depth` starting at x0 */
function sideExtrude(points, depth, holes = []) {
  const toShapePts = (pts) => pts.map(([z, y]) => new THREE.Vector2(-z, y));
  const shape = new THREE.Shape(toShapePts(points));
  for (const h of holes) shape.holes.push(new THREE.Path(toShapePts(h)));
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  g.rotateY(Math.PI / 2); // shape X(-z) -> world z, extrusion -> +x
  return g;
}

export function buildCessnaModel({ interior = true, livery = 0 } = {}) {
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
  add(root, paint(sideExtrude([[3.9, 0.4], [5.0, 0.4], [5.0, 1.95], [4.72, 1.95]], 0.07).translate(-0.035, 0, 0), COLORS.white), vcMat);
  const rudder = new THREE.Group();
  rudder.position.set(0, 0, 5.0);
  root.add(rudder);
  add(rudder, paint(sideExtrude([[0, 0.2], [0.42, 0.32], [0.36, 1.95], [0, 1.95]], 0.06).translate(-0.03, 0, 0), stripeCol), vcMat);
  parts.rudder = rudder;
  // horizontal stabiliser & elevator
  box(root, 3.4, 0.06, 0.62, COLORS.white, 0, 0.3, 4.64);
  const elevator = new THREE.Group();
  elevator.position.set(0, 0.3, 4.95);
  root.add(elevator);
  box(elevator, 3.3, 0.045, 0.36, COLORS.white, 0, 0, 0.18);
  parts.elevator = elevator;

  // ---------------- wing ----------------
  const wingProfile = [[-0.47, 0.99], [-0.4, 1.04], [-0.2, 1.08], [0.3, 1.075], [0.72, 1.02], [0.72, 0.945], [0.2, 0.932], [-0.3, 0.932], [-0.44, 0.95]];
  const wing = sideExtrude(wingProfile, 11.0).translate(-5.5, 0, 0);
  add(root, paint(wing, COLORS.white), vcMat);
  for (const s of [-1, 1]) box(root, 0.1, 0.18, 1.22, stripeCol, s * 5.53, 1.0, 0.13);
  const teProfile = [[0, 1.02 - 0.98], [0.34, 0.978 - 0.98], [0, 0.945 - 0.98]];
  const mkSurface = (x0, x1, color) => {
    const g = new THREE.Group();
    g.position.set(0, 0.98, 0.72);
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
  for (const s of [-1, 1]) {
    beam(root, [s * 0.5, -0.6, 0.45], [s * 1.2, -1.0, 0.45], 0.05, 0.09, COLORS.metal);
    add(root, new THREE.CylinderGeometry(0.25, 0.25, 0.14, 10).rotateZ(Math.PI / 2), COLORS.tire, s * 1.25, -1.0, 0.45);
    add(root, new THREE.CylinderGeometry(0.11, 0.11, 0.15, 8).rotateZ(Math.PI / 2), COLORS.metal, s * 1.25, -1.0, 0.45);
    const pant = add(root, new THREE.SphereGeometry(1, 8, 5), stripeCol === COLORS.stripe ? COLORS.white : COLORS.white, s * 1.25, -0.93, 0.42);
    pant.scale.set(0.12, 0.2, 0.55);
  }
  add(root, new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), COLORS.chrome, 0, -0.78, -1.75);
  add(root, new THREE.CylinderGeometry(0.2, 0.2, 0.12, 10).rotateZ(Math.PI / 2), COLORS.tire, 0, -1.05, -1.75);
  add(root, new THREE.CylinderGeometry(0.09, 0.09, 0.13, 8).rotateZ(Math.PI / 2), COLORS.metal, 0, -1.05, -1.75);
  const npant = add(root, new THREE.SphereGeometry(1, 8, 5), COLORS.white, 0, -0.98, -1.77);
  npant.scale.set(0.1, 0.17, 0.42);

  // ---------------- cockpit ----------------
  if (interior) buildInterior(root, parts);
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}

function buildInterior(root, parts) {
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
}

/** cheap single-mesh version for parked aircraft */
export function buildParkedCessna(livery = 0) {
  const { root, parts } = buildCessnaModel({ interior: false, livery });
  parts.propDisc.visible = false;
  return root;
}
