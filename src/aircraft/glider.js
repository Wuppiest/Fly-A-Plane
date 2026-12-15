// Single-seat sailplane inspired by the classic 15 m standard-class gliders:
// slim pod-and-boom fuselage with a long bubble canopy, long tapered wings,
// T-tail, Schempp-Hirth style airbrakes and a single main wheel. No engine:
// it starts behind a winch (throttle up on the runway, cable releases at the
// top) and stays up in thermals under the cumulus clouds.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { paint, paintByNormal } from '../util/geo.js';
import { vcMat, add, box, sideExtrude, wheel, loft, ringFromHalf, uRingFromHalf } from './modelkit.js';

const D = Math.PI / 180;
const SPAN2 = 7.5, ROOT_X = 0.3, DIH = 3 * D, WING_Y = 0.16, TE_Z = 0.62;
const wingY = (x) => WING_Y + (Math.abs(x) - ROOT_X) * Math.tan(DIH);
const leZ = (x) => -0.34 + ((Math.abs(x) - ROOT_X) / (SPAN2 - ROOT_X)) * 0.52;
const GEAR_Y = -0.74;

const COL = { white: '#f6f6f2', red: '#d23a2b', grey: '#8d939a', dark: '#2a2d31', seat: '#3d4a57', interior: '#5b6168', tire: '#1d1d1d', metal: '#a9aeb4' };

export const GLIDER = {
  id: 'glider',
  name: 'Segelflugzeug (Standardklasse)',
  short: 'SEGLER',
  build: (o) => buildGliderModel(o),
  panel: 'glider',
  mass: 380,
  inertia: [650, 2100, 1900], // pitch, yaw, roll (long wings: big roll/yaw inertia)
  maneuver: { q: 50 * D, p: 70 * D, r: 50 * D, authority: 1.2, minAcc: 3 },
  eye: [0, 0.36, -0.95],
  chaseDist: 14,
  pilot: { suit: '#3c5a7a', helmet: '#d8d2c0' },
  lights: { left: [-SPAN2 - 0.02, wingY(SPAN2), 0.45], right: [SPAN2 + 0.02, wingY(SPAN2), 0.45], tail: [0, 0.3, 4.8], strobes: false },
  aero: {
    S: 10.6, b: 15, c: 0.74,
    CL0: 0.55, CLa: 5.6, CLflap: 0, alphaStall: 8.5 * D, alphaStallNeg: 10 * D, flapStallReduce: 0,
    CD0: 0.0085, CDflap: 0, k: 0.016, CDgear: 0, CDspoiler: 0.06,
    CYb: -0.35, CYdr: 0.09,
    Clb: -0.06, Clda: 0.05, Clp: -0.55, Clr: 0.12,
    Cm0: 0.03, Cma: -0.8, Cmde: 0.38, Cmq: -12, Cmflap: 0,
    Cnb: 0.06, Cnda: -0.008, Cndr: 0.022, Cnr: -0.09, Cnp: -0.02,
    stallWingDrop: 0.01,
    assistBankHold: 0.06, assistCnb: 0.06, assistPitchP: 2.0, assistPitchI: 1.2,
  },
  // no engine: a ground winch pulls the glider up on its cable
  engine: { type: 'winch', winchForce: 5200, winchV: 29, winchTopAgl: 420, maxPower: 0, idleRpm: 0, staticRpm: 0, maxRpm: 0, rpmPerMs: 0 },
  fuel: { capacity: 1 },
  flaps: { positions: [0], labels: ['—'], speedDegPerSec: 1, none: true },
  speedbrake: true, speedbrakeMax: 1, airbrakeLift: 0.25, // R: airbrakes out of the wing tops
  gear: {
    retractable: false, restHeight: 0.72, maxImpact: 3.4, maxCompression: 0.2,
    wheels: [
      { name: 'nose', pos: [0, GEAR_Y + 0.03, -2.2], k: 9000, c: 900, steer: 0, brake: false },
      { name: 'left', main: true, pos: [-0.42, GEAR_Y, 0.05], k: 22000, c: 2200, steer: 0, brake: true },
      { name: 'right', main: true, pos: [0.42, GEAR_Y, 0.05], k: 22000, c: 2200, steer: 0, brake: true },
      { name: 'tail', pos: [0, 0.08, 4.6], k: 6000, c: 600, steer: 0, brake: false },
    ],
  },
  crashPoints: [
    { pos: [-SPAN2, wingY(SPAN2), 0.4], label: 'Linke Flügelspitze hat den Boden berührt', skid: true },
    { pos: [SPAN2, wingY(SPAN2), 0.4], label: 'Rechte Flügelspitze hat den Boden berührt', skid: true },
    { pos: [0, -0.15, -3.2], label: 'Nase hat den Boden berührt' },
    { pos: [0, -0.52, -1.4], label: 'Bauchlandung', skid: true },
    { pos: [0, 0.12, 4.75], label: 'Heck aufgesetzt', skid: true },
    { pos: [0, 0.6, -1.2], label: 'Überschlagen' },
  ],
  vspeeds: { vs0: 38, vs1: 39, vr: 45, vx: 48, vy: 50, vfe: 70, vno: 110, vne: 135 },
  asi: { max: 160 },
  starts: {
    air: { speed: 30, throttle: 0, agl: 700 },
    final: { speed: 28, throttle: 0, flapIndex: 0, dist: 1400 },
  },
  flareFt: 18, flareK: 0.25,
  efbFooter: 'Windenstart: Leertaste · Thermik unter Quellwolken · R Bremsklappen',
};

/** ellipse half-section (top centre -> bottom centre, x >= 0) */
function halfEllipse(cy, hw, hh, n = 6) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI / 2 - (i / n) * Math.PI;
    out.push([Math.abs(hw * Math.cos(a)) < 1e-6 ? 0 : hw * Math.cos(a), cy + hh * Math.sin(a)]);
  }
  return out;
}
/** half-section from the canopy sill (y = sill) down to the bottom centre */
function halfBelow(cy, hw, hh, sill, n = 5) {
  const a0 = Math.asin(Math.max(-1, Math.min(1, (sill - cy) / hh)));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 - (i / n) * (a0 + Math.PI / 2);
    out.push([i === n ? 0 : hw * Math.cos(a), cy + hh * Math.sin(a)]);
  }
  return out;
}
function flip(g) {
  const p = g.attributes.position.array;
  for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
  g.attributes.position.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}
function wingRing(x) {
  const z0 = leZ(x), c = TE_Z - z0, y0 = wingY(x);
  const pts = [[0, 0], [0.05, 0.045], [0.2, 0.075], [0.42, 0.075], [0.72, 0.042], [1, 0.004], [0.7, -0.01], [0.35, -0.03], [0.1, -0.03], [0.02, -0.016]];
  return pts.map(([u, v]) => [x, y0 + v * c, z0 + u * c]);
}

export function buildGliderModel({ interior = true, livery = 0 } = {}) {
  const root = new THREE.Group();
  root.name = 'glider';
  const parts = {};
  const accent = [COL.red, '#2f6db0', '#2e8b57', '#e08a1c'][livery % 4];
  const SILL = 0.12;

  // ---------------- fuselage: nose, open cockpit tub, tail boom ----------------
  const noseSt = [[-3.25, -0.12, 0.04, 0.04], [-3.0, -0.13, 0.2, 0.22], [-2.7, -0.14, 0.28, 0.32], [-2.4, -0.15, 0.32, 0.36]];
  const nose = loft(noseSt.map(([z, cy, hw, hh]) => ringFromHalf(halfEllipse(cy, hw, hh), z)), { capStart: true, capEnd: true });
  add(root, paintByNormal(nose, (n) => (n.z > 0.9 ? COL.interior : COL.white)), vcMat);
  const tubSt = [[-2.4, -0.15, 0.32, 0.36], [-1.6, -0.12, 0.35, 0.42], [-0.9, -0.08, 0.36, 0.46], [-0.25, -0.04, 0.35, 0.48]];
  const tubOuter = loft(tubSt.map(([z, cy, hw, hh]) => uRingFromHalf(halfBelow(cy, hw, hh, SILL), z)), { closed: false });
  add(root, paint(tubOuter, COL.white), vcMat);
  const tubInner = flip(loft(tubSt.map(([z, cy, hw, hh]) => uRingFromHalf(halfBelow(cy, hw - 0.02, hh - 0.02, SILL - 0.005), z)), { closed: false }));
  add(root, paint(tubInner, COL.interior), vcMat);
  // sill rims close the gap between outer and inner skin
  for (const s of [-1, 1]) box(root, 0.03, 0.012, 2.15, COL.dark, s * 0.345, SILL, -1.32);
  const boomSt = [[-0.25, -0.04, 0.35, 0.48], [0.6, 0.02, 0.3, 0.42], [1.5, 0.12, 0.17, 0.25], [3.0, 0.2, 0.1, 0.14], [4.5, 0.25, 0.07, 0.09], [4.85, 0.26, 0.04, 0.05]];
  const boom = loft(boomSt.map(([z, cy, hw, hh]) => ringFromHalf(halfEllipse(cy, hw, hh), z)), { capStart: true, capEnd: true });
  add(root, paintByNormal(boom, (n) => (n.z < -0.9 ? COL.interior : COL.white)), vcMat);
  // nose accent and registration-free stripes
  for (const s of [-1, 1]) box(root, 0.006, 0.05, 2.6, accent, s * 0.24, 0.14, 1.6, 0, -s * 0.105, 0.03 * s);

  // ---------------- canopy ----------------
  const canSt = [[-2.4, 0.3, 0.16], [-1.95, 0.33, 0.36], [-1.3, 0.35, 0.48], [-0.7, 0.35, 0.47], [-0.25, 0.34, 0.37]];
  const canRing = ([z, hw, h]) => {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI - (i / 8) * Math.PI;
      pts.push([hw * Math.cos(a), SILL + h * Math.sin(a), z]);
    }
    return pts;
  };
  const glassGeo = loft(canSt.map(canRing), { closed: false });
  const glass = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({ color: '#a9cfe8', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
  glass.renderOrder = 6;
  glass.userData.noBake = true;
  root.add(glass);
  // canopy frame: front & rear bows
  for (const st of [canSt[0], canSt[canSt.length - 1]]) {
    const r = canRing(st);
    for (let i = 0; i < r.length - 1; i++) {
      const a = new THREE.Vector3(...r[i]), b = new THREE.Vector3(...r[i + 1]);
      const m = add(root, new THREE.BoxGeometry(0.025, 0.025, a.distanceTo(b) + 0.02), COL.dark, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      m.quaternion.copy(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(a, b, new THREE.Vector3(0, 0, 1))));
    }
  }

  // ---------------- wing ----------------
  const wing = loft([wingRing(-SPAN2), wingRing(-ROOT_X), wingRing(ROOT_X), wingRing(SPAN2)], { capStart: true, capEnd: true });
  add(root, paint(wing, COL.white), vcMat);
  for (const s of [-1, 1]) {
    const r = wingRing(s * SPAN2);
    // small winglet-like tip fairing in the accent colour
    add(root, paint(loft([r, r.map(([x, y, z]) => [x + s * 0.12, y + 0.06, z + 0.06])], { capEnd: true }), accent), vcMat);
  }
  const teProfile = [[0, 0.018], [0.16, 0.0], [0, -0.012]];
  const mkSurface = (x0, x1) => {
    const outer = new THREE.Group();
    const xm = (x0 + x1) / 2;
    outer.position.set(xm, wingY(xm) + 0.003, TE_Z - 0.004);
    outer.rotation.z = Math.sign(xm) * DIH;
    root.add(outer);
    const inner = new THREE.Group();
    outer.add(inner);
    const len = Math.abs(x1 - x0) / Math.cos(DIH);
    add(inner, paint(sideExtrude(teProfile, len).translate(-len / 2, 0, 0), COL.white), vcMat);
    return inner;
  };
  parts.aileronL = mkSurface(-7.2, -4.2);
  parts.aileronR = mkSurface(4.2, 7.2);
  // airbrake paddles (rise vertically out of the upper wing surface)
  parts.airbrakes = [];
  for (const s of [-1, 1]) {
    const x = s * 2.4;
    const z = leZ(x) + (TE_Z - leZ(x)) * 0.5;
    const g = new THREE.Group();
    g.position.set(x, wingY(x) + 0.02, z);
    g.rotation.z = s * DIH;
    root.add(g);
    box(g, 1.1, 0.16, 0.02, COL.metal, 0, -0.08, 0);
    box(g, 1.1, 0.012, 0.06, COL.white, 0, 0.0, 0);
    parts.airbrakes.push(g);
  }

  // ---------------- T-tail ----------------
  add(root, paint(sideExtrude([[3.75, 0.32], [4.7, 0.26], [4.72, 1.36], [4.32, 1.36]], 0.06).translate(-0.03, 0, 0), COL.white), vcMat);
  const rudder = new THREE.Group();
  rudder.position.set(0, 0, 4.72);
  root.add(rudder);
  add(rudder, paint(sideExtrude([[0, 0.22], [0.32, 0.3], [0.26, 1.33], [0, 1.33]], 0.05).translate(-0.025, 0, 0), COL.white), vcMat);
  box(rudder, 0.055, 0.3, 0.26, accent, 0, 1.12, 0.13);
  parts.rudder = rudder;
  box(root, 2.9, 0.04, 0.4, COL.white, 0, 1.385, 4.42);
  const elevator = new THREE.Group();
  elevator.position.set(0, 1.385, 4.62);
  root.add(elevator);
  box(elevator, 2.9, 0.03, 0.2, COL.white, 0, 0, 0.1);
  for (const s of [-1, 1]) box(elevator, 0.02, 0.032, 0.19, accent, s * 1.4, 0, 0.1);
  parts.elevator = elevator;

  // ---------------- gear: single main wheel, nose wheel, tail skid ----------------
  parts.wheels = [];
  parts.wheels.push({ name: 'left', r: 0.18, group: wheel(root, 0.18, 0.1, 0, GEAR_Y + 0.18, 0.05, COL.tire, COL.metal, 12) });
  parts.wheels.push({ name: 'nose', r: 0.1, group: wheel(root, 0.1, 0.06, 0, GEAR_Y + 0.13, -2.2, COL.tire, COL.metal, 10) });
  box(root, 0.04, 0.06, 0.25, COL.dark, 0, 0.11, 4.6);

  // ---------------- cockpit ----------------
  if (interior) {
    const cp = new THREE.Group();
    cp.name = 'cockpit';
    cp.userData.noBake = true;
    root.add(cp);
    parts.cockpit = cp;
    // reclined seat pan & back
    box(cp, 0.5, 0.05, 0.55, COL.seat, 0, -0.42, -0.7, 0.15, 0, 0);
    box(cp, 0.5, 0.6, 0.06, COL.seat, 0, -0.12, -0.32, -0.55, 0, 0);
    box(cp, 0.3, 0.14, 0.06, COL.seat, 0, 0.24, -0.15, -0.4, 0, 0);
    // instrument pod on its pedestal
    box(cp, 0.46, 0.2, 0.06, COL.dark, 0, 0.12, -1.78);
    box(cp, 0.46, 0.03, 0.14, COL.dark, 0, 0.235, -1.82);
    box(cp, 0.08, 0.25, 0.08, COL.dark, 0, -0.1, -1.83);
    // control stick between the knees
    const stick = new THREE.Group();
    stick.position.set(0, -0.42, -1.25);
    cp.add(stick);
    add(stick, new THREE.CylinderGeometry(0.012, 0.014, 0.42, 6), COL.metal, 0, 0.21, 0);
    add(stick, new THREE.CylinderGeometry(0.02, 0.02, 0.1, 8), COL.dark, 0, 0.44, 0);
    parts.stick = stick;
    // rudder pedals
    parts.pedals = [];
    for (const s of [-1, 1]) {
      const pg = new THREE.Group();
      pg.position.set(s * 0.1, -0.42, -2.05);
      cp.add(pg);
      box(pg, 0.08, 0.12, 0.02, COL.metal, 0, 0, 0, -0.5, 0, 0);
      parts.pedals.push({ group: pg, side: s, z0: -2.05 });
    }
    // airbrake handle (blue) and release knob (yellow) on the left side
    const ab = new THREE.Group();
    ab.position.set(-0.27, -0.05, -0.95);
    cp.add(ab);
    add(ab, new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6).rotateX(Math.PI / 2), COL.metal, 0, 0, 0);
    add(ab, new THREE.BoxGeometry(0.03, 0.03, 0.05), '#2f6db0', 0, 0, -0.1);
    parts.abHandle = ab;
    add(cp, new THREE.SphereGeometry(0.022, 8, 6), '#e8c21c', -0.12, 0.0, -1.7);
    // yaw string on the canopy in front of the pilot
    const ys = new THREE.Group();
    ys.position.set(0, 0.43, -1.85);
    cp.add(ys);
    add(ys, new THREE.BoxGeometry(0.004, 0.003, 0.12), '#e0322b', 0, 0, 0.06);
    parts.yawString = ys;
  }

  parts.animate = (fm, c) => {
    const k = fm.spoilers || 0;
    for (const g of parts.airbrakes) g.position.y = wingY(g.position.x) + 0.02 + k * 0.16;
    if (parts.stick) {
      parts.stick.rotation.x = -c.elevator * 0.25;
      parts.stick.rotation.z = -c.aileron * 0.25;
      for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.04;
      parts.abHandle.position.z = -0.95 + k * 0.12;
      // the yaw string streams with the sideslip
      parts.yawString.rotation.y = Math.max(-0.8, Math.min(0.8, (fm.state.beta || 0) * 6));
    }
  };

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}
