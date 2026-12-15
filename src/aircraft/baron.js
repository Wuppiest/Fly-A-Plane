// Twin piston "Baron 58"-inspired light twin: low wing, two engines in
// nacelles, retractable tricycle gear. Model frame: +X right, +Y up,
// -Z forward, origin = centre of gravity. The cabin and cockpit reuse the
// Cessna parts (same cabin size), so the panel layout is the 'c172' one.
import * as THREE from 'three';
import { paint, paintByNormal } from '../util/geo.js';
import { vcMat, add, box, beam, frustum, sideExtrude, wheel, loft } from './modelkit.js';
import { COLORS, buildInterior } from './cessna172.js';

const D = Math.PI / 180;
const ENG_X = 1.75, ENG_Y = -0.55, PROP_Z = -2.12;
const DIH = 6 * D;
const WING_Y0 = -0.7, ROOT_X = 0.58, TIP_X = 5.75;
const wingY = (x) => WING_Y0 + (Math.abs(x) - ROOT_X) * Math.tan(DIH);
const TE_Z = 1.05; // straight trailing edge
const leZ = (x) => -0.85 + ((Math.abs(x) - ROOT_X) / (TIP_X - ROOT_X)) * 0.75; // swept-back leading edge
const GEAR_Y = -1.78; // tyre bottoms (contact points)

export const BARON = {
  id: 'baron',
  name: 'Beechcraft Baron 58',
  short: 'BARON 58',
  build: (o) => buildBaronModel(o),
  panel: 'c172',
  mass: 2350,
  inertia: [3300, 5600, 4600],
  maneuver: { q: 50 * D, p: 120 * D, r: 60 * D, authority: 1.3, minAcc: 3 },
  eye: [-0.27, 0.62, 0.32],
  chaseDist: 16,
  lights: { left: [-TIP_X - 0.05, wingY(TIP_X) + 0.04, 0.3], right: [TIP_X + 0.05, wingY(TIP_X) + 0.04, 0.3], tail: [0, 0.42, 5.9], beacon: [0, 1.92, 5.35] },
  engines: [-1, 1].map((s) => ({ x: s * ENG_X, y: ENG_Y, z: -0.5, r: 0.3, len: 3.0 })),
  aero: {
    S: 18.5, b: 11.5, c: 1.62,
    CL0: 0.1, CLa: 4.9, CLflap: 0.5, alphaStall: 14 * D, alphaStallNeg: 12 * D, flapStallReduce: 2 * D,
    CD0: 0.025, CDflap: 0.07, k: 0.05, CDgear: 0.016,
    CYb: -0.5, CYdr: 0.11,
    Clb: -0.09, Clda: 0.045, Clp: -0.47, Clr: 0.1,
    Cm0: 0.03, Cma: -0.95, Cmde: 0.42, Cmq: -14, Cmflap: -0.07,
    Cnb: 0.1, Cnda: 0.0, Cndr: 0.018, Cnr: -0.13, Cnp: -0.01,
    stallWingDrop: 0.012,
    assistBankHold: 0.06, assistCnb: 0.08, assistPitchP: 2.0, assistPitchI: 1.2, flareGain: 2.6,
  },
  engine: {
    maxPower: 448000, idleRpm: 700, staticRpm: 2400, maxRpm: 2700, rpmPerMs: 6,
    staticThrustPerWatt: 0.019, propEfficiency: 0.82, windmillDrag: 6, slipstream: 0.05, pFactor: 0,
    tach: { green: [2000, 2700], red: 2700 },
  },
  fuel: { capacity: 375 },
  flaps: { positions: [0, 15, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 5 },
  gear: {
    retractable: true, transitSec: 6, restHeight: 1.72, maxImpact: 4.5, maxCompression: 0.35,
    wheels: [
      { name: 'nose', pos: [0, GEAR_Y, -2.55], k: 70000, c: 7000, steer: 14 * D, brake: false, retractable: true },
      { name: 'left', main: true, pos: [-ENG_X, GEAR_Y, 0.38], k: 130000, c: 13000, brake: true, retractable: true },
      { name: 'right', main: true, pos: [ENG_X, GEAR_Y, 0.38], k: 130000, c: 13000, brake: true, retractable: true },
    ],
  },
  crashPoints: [
    { pos: [-TIP_X, wingY(TIP_X), 0.4], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [TIP_X, wingY(TIP_X), 0.4], label: 'Rechte Flügelspitze hat den Boden berührt' },
    { pos: [-ENG_X, ENG_Y - 0.95, PROP_Z], label: 'Linkes Triebwerk: Propeller hat den Boden berührt' },
    { pos: [ENG_X, ENG_Y - 0.95, PROP_Z], label: 'Rechtes Triebwerk: Propeller hat den Boden berührt' },
    { pos: [0, -0.4, -3.45], label: 'Nase hat den Boden berührt' },
    { pos: [0, -0.68, -1.3], label: 'Bauchlandung' },
    { pos: [0, -0.68, 1.0], label: 'Bauchlandung' },
    { pos: [0, 0.02, 5.6], label: 'Heck aufgesetzt', skid: true },
  ],
  starts: {
    air: { speed: 80, throttle: 0.7, agl: 700, gearUp: true },
    final: { speed: 49, throttle: 0.45, flapIndex: 2, dist: 3500 },
  },
  vspeeds: { vs0: 62, vs1: 72, vr: 85, vx: 95, vy: 105, vfe: 122, vno: 195, vne: 223 },
  asi: { max: 240 },
  flareFt: 35, flareK: 0.3, retardFt: 12,
  efbFooter: 'Zweimotorig · G Fahrwerk · F Klappen · Leertaste/Shift Schub',
};

/** low-wing airfoil ring at span station x, chord from leZ(x) to TE_Z */
function wingRing(x) {
  const z0 = leZ(x), c = TE_Z - z0, y0 = wingY(x);
  const pts = [[0, 0], [0.04, 0.05], [0.16, 0.085], [0.38, 0.09], [0.68, 0.055], [1, 0.006], [0.68, -0.02], [0.3, -0.035], [0.08, -0.03], [0.02, -0.018]];
  return pts.map(([u, v]) => [x, y0 + v * c, z0 + u * c]);
}

/** rounded-rectangle ring at z (for nacelles and the nose) */
function rrRing(z, cx, cy, hw, hh, r = 0.45) {
  const out = [];
  const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (const [sx, sy] of corners) {
    const a0 = Math.atan2(sy, sx) - Math.PI / 4;
    for (let k = 0; k <= 2; k++) {
      const a = a0 + (k / 2) * (Math.PI / 2);
      const ex = Math.cos(a), ey = Math.sin(a);
      out.push([cx + sx * hw * (1 - r) + ex * hw * r, cy + sy * hh * (1 - r) + ey * hh * r, z]);
    }
  }
  return out.reverse(); // consistent winding with the loft helper (outward faces)
}

export function buildBaronModel({ interior = true, livery = 0 } = {}) {
  const root = new THREE.Group();
  root.name = 'baron';
  const parts = {};
  const accent = ['#1f4e8c', '#8c1f2a', '#1f6b4a', '#6b5a1f'][livery % 4];
  const gold = '#c9a227';
  const white = COLORS.white;

  // ---------------- cabin (same box as the Cessna cabin, low wing below) ----------------
  const wallOutline = [[-0.62, -0.62], [1.3, -0.62], [1.3, 0.88], [-0.1, 0.88], [-0.62, 0.36]];
  const winFront = [[-0.38, 0.14], [0.42, 0.14], [0.42, 0.74], [-0.06, 0.78], [-0.38, 0.48]];
  const winRear = [[0.56, 0.16], [1.12, 0.16], [1.12, 0.66], [0.56, 0.72]];
  for (const side of [-1, 1]) {
    const g = sideExtrude(wallOutline, 0.04, [winFront, winRear]);
    g.translate(side < 0 ? -0.6 : 0.56, 0, 0);
    const inner = side < 0 ? 1 : -1;
    add(root, paintByNormal(g, (n) => (n.x * inner > 0.5 ? COLORS.interior : n.x * inner < -0.5 ? white : COLORS.interiorDark)), vcMat);
    // cheat line: accent + gold pin stripe, 5 mm proud of the skin
    box(root, 0.01, 0.08, 1.92, accent, side * 0.605, -0.04, 0.34);
    box(root, 0.01, 0.02, 1.92, gold, side * 0.605, -0.115, 0.34);
  }
  add(root, paintByNormal(new THREE.BoxGeometry(1.16, 0.2, 1.92).translate(0, -0.55, 0.34), (n) => (n.y > 0.5 ? COLORS.carpet : white)), vcMat);
  // curved-looking roof: two slanted strips + flat top
  add(root, paintByNormal(new THREE.BoxGeometry(0.9, 0.06, 1.38).translate(0, 0.9, 0.61), (n) => (n.y < -0.5 ? COLORS.interior : white)), vcMat);
  for (const s of [-1, 1]) box(root, 0.22, 0.05, 1.38, white, s * 0.52, 0.875, 0.61, 0, 0, -s * 0.35);
  box(root, 1.2, 0.05, 0.08, white, 0, 0.875, -0.1);
  for (const side of [-1, 1]) beam(root, [side * 0.588, 0.34, -0.63], [side * 0.588, 0.88, -0.09], 0.046, 0.04, COLORS.interior);

  // ---------------- long nose (baggage compartment) ----------------
  const nose = loft([
    rrRing(-0.62, 0, -0.13, 0.6, 0.5, 0.3),
    rrRing(-1.6, 0, -0.17, 0.5, 0.42, 0.45),
    rrRing(-2.7, 0, -0.24, 0.32, 0.27, 0.6),
    rrRing(-3.3, 0, -0.3, 0.12, 0.11, 0.8),
  ], { capStart: true, capEnd: true });
  add(root, paintByNormal(nose, (n) => (n.z > 0.95 ? COLORS.interiorDark : white)), vcMat);
  // nose baggage door outline
  for (const s of [-1, 1]) box(root, 0.01, 0.3, 0.7, '#d9d8d2', s * 0.52, -0.12, -1.45, 0, s * 0.09, 0);

  // ---------------- tail cone, fin, stabiliser ----------------
  const tail = frustum({ z: 5.7, x0: -0.08, x1: 0.08, y0: 0.0, y1: 0.36 }, { z: 1.3, x0: -0.6, x1: 0.6, y0: -0.62, y1: 0.9 });
  add(root, paintByNormal(tail, (n) => (n.z < -0.9 ? COLORS.interiorDark : white)), vcMat);
  for (const s of [-1, 1]) box(root, 0.008, 0.07, 3.0, accent, s * 0.39, -0.07, 3.0, 0.0, -s * 0.122, 0.03 * s);
  // rear side windows
  for (const s of [-1, 1]) box(root, 0.01, 0.34, 0.42, '#26313d', s * 0.565, 0.42, 1.62, 0, -s * 0.12, 0);
  add(root, paint(sideExtrude([[3.6, 0.42], [5.45, 0.3], [5.45, 1.9], [5.1, 1.9], [4.2, 0.62]], 0.08).translate(-0.04, 0, 0), white), vcMat);
  const rudder = new THREE.Group();
  rudder.position.set(0, 0, 5.45);
  root.add(rudder);
  add(rudder, paint(sideExtrude([[0, 0.34], [0.42, 0.42], [0.36, 1.9], [0, 1.9]], 0.07).translate(-0.035, 0, 0), white), vcMat);
  box(rudder, 0.075, 0.12, 0.38, accent, 0, 1.7, 0.18);
  parts.rudder = rudder;
  // stabiliser (slightly swept) and elevator
  for (const s of [-1, 1]) {
    const stab = sideExtrude([[4.75, 0.235], [4.95, 0.27], [5.38, 0.27], [5.38, 0.215]], 2.3);
    stab.translate(0, 0, 0);
    if (s < 0) stab.translate(-2.3, 0, 0);
    add(root, paint(stab, white), vcMat);
  }
  const elevator = new THREE.Group();
  elevator.position.set(0, 0.243, 5.38);
  root.add(elevator);
  box(elevator, 4.5, 0.04, 0.38, white, 0, 0, 0.19);
  for (const s of [-1, 1]) box(elevator, 0.02, 0.042, 0.36, accent, s * 2.2, 0, 0.19);
  parts.elevator = elevator;

  // ---------------- wing (tapered, 6° dihedral) ----------------
  const wing = loft([wingRing(-TIP_X), wingRing(-ROOT_X), wingRing(ROOT_X), wingRing(TIP_X)], { capStart: true, capEnd: true });
  add(root, paint(wing, white), vcMat);
  // wing tips in the accent colour
  for (const s of [-1, 1]) {
    const r = wingRing(s * TIP_X);
    const tipGeo = loft([r, r.map(([x, y, z]) => [x + s * 0.06, y + 0.004, z + 0.02])], { capStart: false, capEnd: true });
    add(root, paint(tipGeo, accent), vcMat);
  }
  // control surfaces: hinge along the trailing edge, tilted with the dihedral
  const teProfile = [[0, 0.03], [0.32, 0.0], [0, -0.025]];
  const mkSurface = (x0, x1) => {
    const outer = new THREE.Group();
    const xm = (x0 + x1) / 2;
    outer.position.set(xm, wingY(xm) + 0.005, TE_Z - 0.005);
    outer.rotation.z = Math.sign(xm) * DIH;
    root.add(outer);
    const inner = new THREE.Group();
    outer.add(inner);
    const len = Math.abs(x1 - x0) / Math.cos(DIH);
    add(inner, paint(sideExtrude(teProfile, len).translate(-len / 2, 0, 0), white), vcMat);
    return inner;
  };
  parts.flapL = mkSurface(-3.6, -0.66);
  parts.flapR = mkSurface(0.66, 3.6);
  parts.aileronL = mkSurface(-5.55, -3.65);
  parts.aileronR = mkSurface(3.65, 5.55);

  // ---------------- nacelles & propellers ----------------
  const discMat = new THREE.MeshBasicMaterial({ color: '#202020', transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide });
  parts.props = [];
  for (const s of [-1, 1]) {
    const x = s * ENG_X;
    const nac = loft([
      rrRing(-2.05, x, ENG_Y + 0.02, 0.2, 0.2, 0.9),
      rrRing(-1.85, x, ENG_Y, 0.3, 0.3, 0.6),
      rrRing(-0.9, x, ENG_Y - 0.02, 0.32, 0.31, 0.5),
      rrRing(0.6, x, ENG_Y - 0.06, 0.27, 0.27, 0.5),
      rrRing(1.55, x, ENG_Y - 0.02, 0.1, 0.12, 0.8),
    ], { capStart: true, capEnd: true });
    add(root, paint(nac, white), vcMat);
    // intake & cowl flaps, exhaust stack
    box(root, 0.3, 0.08, 0.04, COLORS.black, x, ENG_Y - 0.12, -2.03);
    add(root, new THREE.CylinderGeometry(0.035, 0.035, 0.3, 6).rotateX(Math.PI / 2), COLORS.metal, x + s * 0.3, ENG_Y - 0.16, -0.6);
    // spinner + 3-blade prop
    const hub = new THREE.Group();
    hub.position.set(x, ENG_Y + 0.02, PROP_Z);
    root.add(hub);
    add(hub, new THREE.ConeGeometry(0.16, 0.36, 10).rotateX(-Math.PI / 2), white, 0, 0, -0.16);
    const blades = new THREE.Group();
    hub.add(blades);
    for (let i = 0; i < 3; i++) {
      const bl = new THREE.Group();
      bl.rotation.z = (i / 3) * Math.PI * 2;
      blades.add(bl);
      box(bl, 0.11, 0.84, 0.025, COLORS.prop, 0, 0.55, -0.04, 0, 0.3, 0);
      box(bl, 0.114, 0.09, 0.027, '#e8c21c', 0, 0.93, -0.04, 0, 0.3, 0);
    }
    const disc = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.98, 32, 1), discMat);
    disc.position.z = -0.05;
    disc.renderOrder = 10;
    disc.userData.noBake = true;
    hub.add(disc);
    parts.props.push({ prop: blades, disc });
  }

  // ---------------- retractable gear ----------------
  parts.gear = [];
  parts.wheels = [];
  // mains fold inboard into the wing/nacelle well
  for (const s of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(s * ENG_X, ENG_Y - 0.25, 0.38);
    root.add(leg);
    add(leg, new THREE.CylinderGeometry(0.045, 0.045, 0.9, 6), COLORS.chrome, 0, -0.45, 0);
    beam(leg, [0, -0.2, 0], [0, -0.7, -0.25], 0.03, 0.03, COLORS.metal);
    const w = wheel(leg, 0.3, 0.17, s * 0.03, -0.68, 0, COLORS.tire, COLORS.metal, 12);
    parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.3, group: w });
    parts.gear.push({ group: leg, retract: (k) => { leg.rotation.z = -s * k * 1.5; } });
  }
  // nose leg folds aft into the nose
  const nleg = new THREE.Group();
  nleg.position.set(0, -0.45, -2.55);
  root.add(nleg);
  add(nleg, new THREE.CylinderGeometry(0.035, 0.035, 0.95, 6), COLORS.chrome, 0, -0.5, 0);
  const nw = wheel(nleg, 0.22, 0.13, 0, -1.11, 0, COLORS.tire, COLORS.metal, 10);
  parts.wheels.push({ name: 'nose', r: 0.22, group: nw });
  parts.gear.push({ group: nleg, retract: (k) => { nleg.rotation.x = -k * 1.5; } });

  // ---------------- cockpit ----------------
  if (interior) {
    buildInterior(root, parts);
    // gear selector (wheel-shaped knob) left of the throttle quadrant
    const gl = new THREE.Group();
    gl.position.set(-0.13, 0.04, -0.4);
    parts.cockpit.add(gl);
    add(gl, new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6).rotateX(Math.PI / 2), COLORS.chrome, 0, 0, 0.0);
    add(gl, new THREE.CylinderGeometry(0.02, 0.02, 0.012, 12), '#f0f0f0', 0, 0, 0.03);
    parts.gearLever = gl;
    // second throttle / prop / mixture lever trio for the twin
    const levers = [];
    for (const [x, col] of [[-0.075, COLORS.black], [-0.05, COLORS.black], [-0.02, '#3b6fd0'], [0.005, '#3b6fd0'], [0.09, COLORS.red]]) {
      const lv = new THREE.Group();
      lv.position.set(x, -0.04, -0.4);
      parts.cockpit.add(lv);
      add(lv, new THREE.CylinderGeometry(0.004, 0.004, 0.08, 6).rotateX(Math.PI / 2), COLORS.chrome, 0, 0, 0);
      add(lv, new THREE.BoxGeometry(0.018, 0.024, 0.018), col, 0, 0, 0.04);
      levers.push(lv);
    }
    if (parts.throttle) parts.throttle.visible = false;
    const baseAnimate = parts.animate;
    parts.animate = (fm, c, dt) => {
      baseAnimate(fm, c, dt);
      for (let i = 0; i < 2; i++) levers[i].position.z = -0.44 + (1 - c.throttle) * 0.06;
      gl.position.y = fm.gearDown ? 0.0 : 0.05;
      animGear(fm);
    };
  } else parts.animate = (fm) => animGear(fm);

  function animGear(fm) {
    const k = 1 - fm.gearPos; // 0 = down, 1 = up
    for (const gp of parts.gear) {
      gp.retract(k);
      gp.group.visible = gp.door ? true : fm.gearPos > 0.03;
    }
  }

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}
