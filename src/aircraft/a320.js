// Airliner inspired by the Airbus A320neo: twin high-bypass turbofans,
// fly-by-wire (normal law: bank protection, load-factor limits), retractable
// gear, flaps, ground spoilers and a glass cockpit with two crew seats.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paintByNormal } from '../util/geo.js';
import { add, box, beam, mat, vcMat, surface, hinged, PROFILE_WEDGE, wheel } from './modelkit.js';
import { buildPilot } from './exterior.js';

const D = Math.PI / 180;

export const A320 = {
  id: 'a320',
  name: 'Airbus A320neo',
  short: 'A320NEO',
  build: (o) => buildA320Model(o),
  panel: 'airbus',
  mass: 58000, // with half the fuel (starts with full tanks, ~63 t)
  inertia: [3100000, 4400000, 1500000], // pitch, yaw, roll
  maneuver: { q: 25 * D, p: 60 * D, r: 25 * D, authority: 1.5, minAcc: 0.6 },
  eye: [-0.55, 0.92, -12.9],
  chaseDist: 60,
  pilot: { suit: '#24324a', helmet: '#2e2219' },
  lights: { left: [-16.98, 0.24, 4.9], right: [16.98, 0.24, 4.9], tail: [0, 1.42, 21.66], beacon: [0, 2.12, -2.0] },
  // fly-by-wire normal law (with the flight assist): roll-rate command,
  // bank protection 67 deg (released it returns to 33 deg), 2.5 g / -1 g
  fbw: { pMax: 15 * D, qMax: 7 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 67 * D, bankHoldMax: 33 * D },
  groundSpoilers: true,
  aero: {
    S: 122.6, b: 35.8, c: 4.29,
    CL0: 0.25, CLa: 5.2, CLflap: 1.0, alphaStall: 15 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.022, CDflap: 0.07, k: 0.04, CDgear: 0.02, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.008,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 1300000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', idleN: 22, milAt: 1.0, spoolUp: 4.5, spoolDown: 3.0,
    idleThrust: 9000, milThrust: 240000, abThrust: 240000, // two engines, no afterburner
    machLapse: [-0.5, 0.25], // high-bypass fans lose thrust with speed
    gphIdle: 180, gphMil: 1900, gphAb: 0,
  },
  fuel: { capacity: 4000 },
  flaps: { positions: [0, 20, 35], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 3 },
  gear: {
    retractable: true, transitSec: 10, maxImpact: 3.8, maxCompression: 0.45,
    wheels: [
      { name: 'nose', pos: [0, -3.75, -11.1], k: 600000, c: 90000, steer: 40 * D, steerMin: 0.08, brake: false, retractable: true },
      { name: 'left', main: true, pos: [-3.8, -3.75, 1.5], k: 2400000, c: 350000, brake: true, retractable: true },
      { name: 'right', main: true, pos: [3.8, -3.75, 1.5], k: 2400000, c: 350000, brake: true, retractable: true },
    ],
  },
  crashPoints: [
    { pos: [0, -1.2, -14.9], label: 'Nase hat den Boden berührt' },
    { pos: [-16.9, 0.2, 4.8], label: 'Linke Flügelspitze hat den Boden berührt' },
    { pos: [16.9, 0.2, 4.8], label: 'Rechte Flügelspitze hat den Boden berührt' },
    { pos: [-5.75, -3.33, -4.0], label: 'Linkes Triebwerk hat den Boden berührt' },
    { pos: [5.75, -3.33, -4.0], label: 'Rechtes Triebwerk hat den Boden berührt' },
    { pos: [-6.3, 0.9, 20.2], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [6.3, 0.9, 20.2], label: 'Höhenleitwerk hat den Boden berührt' },
    { pos: [0, -1.5, 12.5], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, -0.35, 16.5], label: 'Heck aufgesetzt (Tailstrike)', skid: true },
    { pos: [0, -2.07, -8.0], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, -2.25, 0.0], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, -2.07, 7.0], label: 'Bauchlandung – Fahrwerk eingefahren?' },
    { pos: [0, 2.07, -4.0], label: 'Überschlagen' },
    { pos: [0, 7.6, 20.0], label: 'Überschlagen' },
  ],
  vspeeds: { vs0: 116, vs1: 140, vr: 145, vx: 180, vy: 250, vfe: 200, vno: 320, vne: 350 },
  starts: {
    air: { speed: 124, throttle: 0.42, agl: 1200, gearUp: true }, // m/s (~240 kt)
    final: { speed: 73, throttle: 0.38, flapIndex: 2, dist: 7000 }, // m/s (~142 kt)
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · B Bremse · Bodenspoiler automatisch',
};

const C = {
  white: '#f2f3f5', door: '#d6dbe1', belly: '#cfd5dc', window: '#1a2331', blue: '#1f4e9e', blueLight: '#3d7fd6', grey: '#a9b0b8',
  dark: '#2b2f35', fan: '#24272b', metal: '#c2c7cc', tire: '#1d1d1d', gear: '#d9dcdf', inlet: '#8d939a',
  interior: '#c8c4bb', interiorDark: '#6d6a64', panel: '#3a3f46', glare: '#23262b', seat: '#3c4656', floor: '#4b4d52',
};

// ---------------------------------------------------------------- fuselage
// half profile angles from the top (right side), mirrored for the left
const ANG = [0, 20, 40, 62, 82, 100, 130, 158, 180].map((a) => a * D);
const RING = ANG.concat(ANG.slice(1, -1).reverse().map((a) => 2 * Math.PI - a));
// z, half width, half height, centre height
const STATIONS = [
  [-15.6, 0.04, 0.04, -0.66],
  [-15.25, 0.62, 0.45, -0.62],
  [-14.6, 1.18, 0.8, -0.55], // low nose crown: the windscreen slopes steeply (good view over the nose)
  [-13.6, 1.62, 1.62, -0.15],
  [-12.2, 1.92, 1.98, -0.04],
  [-11.6, 1.95, 2.03, -0.02],
  [-10.5, 1.98, 2.07, 0],
  [-9.7, 1.98, 2.07, 0],
  [1.55, 1.98, 2.07, 0],
  [2.05, 1.98, 2.07, 0],
  [2.3, 1.98, 2.07, 0],
  [2.8, 1.98, 2.07, 0],
  [8.0, 1.98, 2.07, 0],
  [8.8, 1.98, 2.07, 0],
  [9.0, 1.98, 2.07, 0],
  [12.5, 1.72, 1.78, 0.28],
  [16.5, 1.12, 1.15, 0.8],
  [20.2, 0.5, 0.48, 1.3],
  [21.6, 0.18, 0.18, 1.42],
];
const ringPts = ([z, rx, ry, y0], k = 1) => RING.map((a) => new THREE.Vector3(Math.sin(a) * rx * k, y0 + Math.cos(a) * ry * k, z));
// windscreen and cockpit side windows by segment (and the z of the segment's middle)
// segments 0..7 run down the right side, 8..15 up the left (15 - j mirrors j)
const SEG_WINDSCREEN = [0, 1, 2, 13, 14, 15];
const SEG_SIDE = [2, 3, 12, 13];
const isWindow = (z, j) => (z > -14.6 && z < -13.6 && SEG_WINDSCREEN.includes(j)) || (z > -13.6 && z < -11.6 && SEG_SIDE.includes(j));
// doors: grey panels on the skin, built into the shell (no overlapping faces)
const isDoor = (z, j) => {
  const side = j === 3 || j === 4 || j === 11 || j === 12;
  if ((z > -10.5 && z < -9.7) || (z > 8.0 && z < 8.8)) return side;
  if ((z > 1.55 && z < 2.05) || (z > 2.3 && z < 2.8)) return j === 3 || j === 12; // over-wing exits
  return false;
};

/** build a shell from station rings; colour(zMid, j) or null = leave the face out */
function shell(stations, colour, { inward = false, scale = 1, capStart = false, capEnd = false, capColour } = {}) {
  const pos = [], col = [];
  const c = new THREE.Color();
  const tri = (a, b, d, colr) => {
    const v = inward ? [a, d, b] : [a, b, d];
    for (const p of v) pos.push(p.x, p.y, p.z);
    c.set(colr);
    for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
  };
  const rings = stations.map((s) => ringPts(s, scale));
  const n = RING.length;
  for (let i = 0; i < rings.length - 1; i++) {
    const r0 = rings[i], r1 = rings[i + 1];
    for (let j = 0; j < n; j++) {
      const colr = colour((stations[i][0] + stations[i + 1][0]) / 2, j);
      if (!colr) continue;
      const k = (j + 1) % n;
      // outward winding: looking from outside the ring runs clockwise
      tri(r0[j], r1[j], r1[k], colr);
      tri(r0[j], r1[k], r0[k], colr);
    }
  }
  // caps: plusZ = the face looks towards +z (backwards)
  const cap = (r, z0, plusZ) => {
    const ctr = new THREE.Vector3(0, r.reduce((s, p) => s + p.y, 0) / r.length, z0);
    c.set(capColour);
    for (let j = 0; j < n; j++) {
      const k = (j + 1) % n;
      for (const p of plusZ ? [ctr, r[k], r[j]] : [ctr, r[j], r[k]]) pos.push(p.x, p.y, p.z);
      for (let m = 0; m < 3; m++) col.push(c.r, c.g, c.b);
    }
  };
  // outside: front cap looks forward, end cap backward; inside the other way round
  if (capStart) cap(rings[0], stations[0][0], inward);
  if (capEnd) cap(rings[rings.length - 1], stations[stations.length - 1][0], !inward);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

export function buildA320Model({ interior = false } = {}) {
  const root = new THREE.Group();
  const parts = {};

  // fuselage skin: white top, grey belly, dark cockpit windows
  const hull = shell(STATIONS, (z, j) => {
    if (isWindow(z, j)) return C.window;
    if (isDoor(z, j)) return C.door;
    return j >= 5 && j <= 10 ? C.belly : C.white;
  }, { capEnd: true, capColour: C.grey });
  add(root, hull, vcMat);

  // passenger windows and doors (thin boxes standing proud of the skin)
  {
    // the skin facet between 62 and 82 deg sits at x ~1.91 at window height (y 0.45), tilted 17 deg
    const geos = [];
    const win = (s, y, z, h, w) => {
      const x = 1.748 + 0.213 * ((0.972 - y) / 0.684);
      geos.push(new THREE.BoxGeometry(0.06, h, w).rotateZ(s * 17.3 * D).translate(s * (x + 0.004), y, z));
    };
    for (const s of [-1, 1]) {
      for (let z = -9.2; z <= 7.7; z += 0.5) {
        if ((z > 1.4 && z < 2.95)) continue; // over-wing exits
        win(s, 0.45, z, 0.24, 0.17);
      }
      for (const z of [-10.1, 8.4]) win(s, 0.6, z, 0.22, 0.16); // windows in the doors
    }
    add(root, mergeGeometries(geos), C.window);
  }

  // ---------------- wings: swept, 5.5 deg dihedral, sharklets ----------------
  const wingY = -1.25, dih = Math.tan(5.5 * D);
  const ROOT = { s: 1.2, le: -3.6, te: 3.05, t: 0.75 }; // root buried in the fuselage
  const KINK = { s: 6.2, le: -1.4, te: 2.7, t: 0.55 };
  const TIP = { s: 16.9, le: 4.05, te: 5.6, t: 0.18 };
  const lerp = (A, B, s) => {
    const f = (s - A.s) / (B.s - A.s);
    return { s, le: A.le + (B.le - A.le) * f, te: A.te + (B.te - A.te) * f, t: A.t + (B.t - A.t) * f };
  };
  const wAt = (s) => (s <= KINK.s ? lerp(ROOT, KINK, s) : lerp(KINK, TIP, s));
  const skinW = (n) => (n.y > -0.3 ? C.white : C.belly);
  parts.flaps = []; parts.ailerons = []; parts.spoilers = [];
  for (const side of [-1, 1]) {
    const map = (s, cz, nn) => [side * s, wingY + (s - ROOT.s) * dih + nn, cz];
    const seg = (a, b) => add(root, paintByNormal(surface(map, a, b), skinW), vcMat);
    const cutAt = (s, ch) => ({ ...wAt(s), te: wAt(s).te - ch });
    // spans with their trailing-edge surface chord
    const SP = [[1.2, 1.9, 0], [1.9, 6.2, 1.3], [6.2, 12.5, 1.0], [12.5, 16.2, 0.8], [16.2, 16.9, 0]];
    for (const [s0, s1, ch] of SP) seg(ch ? cutAt(s0, ch) : wAt(s0), ch ? cutAt(s1, ch) : wAt(s1));
    // flaps & aileron hinged on the cut trailing edge
    const surf = (s0, s1, ch) => {
      const a = wAt(s0), b = wAt(s1);
      const ra = { s: s0, le: a.te - ch, te: a.te, t: a.t * 0.3 };
      const rb = { s: s1, le: b.te - ch, te: b.te, t: b.t * 0.3 };
      const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), skinW);
      return hinged(root, g, vcMat, map(s0, ra.le, 0), map(s1, rb.le, 0));
    };
    parts.flaps.push({ pivot: surf(1.92, 6.18, 1.3), side });
    parts.flaps.push({ pivot: surf(6.22, 12.48, 1.0), side });
    parts.ailerons.push({ pivot: surf(12.52, 16.18, 0.8), side });
    // spoiler panels on the upper surface, ahead of the flaps
    for (const [s0, s1] of [[3.0, 6.0], [6.4, 11.5]]) {
      const a = wAt(s0), b = wAt(s1);
      const ch = s0 < 6 ? 1.3 : 1.0;
      const ya = a.t * 0.18 + 0.005, yb = b.t * 0.18 + 0.005;
      const pa = map(s0, a.te - ch - 0.9, ya), pb = map(s1, b.te - ch - 0.9, yb);
      const g = new THREE.BufferGeometry();
      const q = [pa, map(s1, b.te - ch - 0.9, yb), map(s1, b.te - ch - 0.05, yb * 0.6), map(s0, a.te - ch - 0.05, ya * 0.6)];
      const P = [q[0], q[1], q[2], q[0], q[2], q[3]];
      // top face points up (wind the triangles so the normal is +y on both sides)
      const ordered = side > 0 ? [P[0], P[2], P[1], P[3], P[5], P[4]] : P;
      g.setAttribute('position', new THREE.Float32BufferAttribute(ordered.flat(), 3));
      g.computeVertexNormals();
      const pv = hinged(root, paintByNormal(g, () => C.white), vcMat, pa, pb);
      parts.spoilers.push({ pivot: pv, side });
    }
    // sharklet
    const shark = (h, cz, nn) => [side * (16.9 + nn * 0.2 + h * 0.18), wingY + (16.9 - ROOT.s) * dih + h, cz];
    add(root, paintByNormal(surface(shark, { s: 0, le: 4.05, te: 5.6, t: 0.18 }, { s: 2.4, le: 6.0, te: 6.6, t: 0.06 }), () => C.blue), vcMat);
  }
  // wing-to-body fairing (belly bulge between the wing roots)
  add(root, paintByNormal(new THREE.BoxGeometry(3.4, 0.7, 9.0).translate(0, -1.9, 0.2), (n) => (n.y > 0.5 ? C.belly : C.belly)), vcMat);

  // ---------------- engines (big neo fans) ----------------
  for (const s of [-1, 1]) {
    const g = new THREE.Group();
    g.position.set(s * 5.75, -2.13, -4.0);
    root.add(g);
    // nacelle: outer shell, open intake with fan and spinner
    // rotateX(-90deg) puts the cylinder's top radius at the front (-z)
    const outer = new THREE.CylinderGeometry(1.2, 1.02, 4.3, 14, 1, true).rotateX(-Math.PI / 2);
    add(g, outer, C.white, 0, 0, 0);
    add(g, new THREE.CylinderGeometry(1.08, 0.95, 4.3, 14, 1, true).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: C.inlet, side: THREE.BackSide, flatShading: true }), 0, 0, 0);
    // lip ring (front face)
    add(g, new THREE.RingGeometry(1.08, 1.2, 14, 1), C.metal, 0, 0, -2.15).rotation.y = Math.PI;
    // fan disc + spinner, set back inside the intake
    add(g, new THREE.CircleGeometry(1.06, 14), C.fan, 0, 0, -1.6).rotation.y = Math.PI;
    add(g, new THREE.ConeGeometry(0.34, 0.6, 10).rotateX(-Math.PI / 2), C.metal, 0, 0, -1.85);
    // core nozzle and exhaust cone at the back
    add(g, new THREE.CylinderGeometry(0.72, 0.6, 1.2, 12).rotateX(-Math.PI / 2), C.grey, 0, -0.05, 2.7);
    add(g, new THREE.ConeGeometry(0.42, 1.0, 10).rotateX(Math.PI / 2), C.dark, 0, -0.05, 3.75);
    // blue accent band on the cowling
    add(g, new THREE.CylinderGeometry(1.215, 1.19, 0.5, 14, 1, true).rotateX(-Math.PI / 2), C.blue, 0, 0, -1.2);
    // pylon up into the wing
    box(g, 0.32, 0.75, 4.2, C.white, 0, 0.98, 0.9);
  }

  // ---------------- tail: horizontal stabiliser with elevators, fin with rudder ----------------
  parts.elevators = [];
  for (const side of [-1, 1]) {
    const map = (s, cz, nn) => [side * s, 0.55 + (s - 1.4) * Math.tan(6 * D) + nn, cz];
    const A0 = { s: 1.4, le: 15.9, te: 19.4, t: 0.32 }, A1 = { s: 6.25, le: 19.0, te: 20.5, t: 0.1 };
    const ch0 = 0.95, ch1 = 0.5;
    add(root, paintByNormal(surface(map, { ...A0, te: A0.te - ch0 }, { ...A1, te: A1.te - ch1 }), () => C.white), vcMat);
    const ra = { s: 1.42, le: A0.te - ch0, te: A0.te, t: 0.1 }, rb = { s: 6.23, le: A1.te - ch1, te: A1.te, t: 0.04 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), () => C.white);
    parts.elevators.push({ pivot: hinged(root, g, vcMat, map(1.42, ra.le, 0), map(6.23, rb.le, 0)), side });
  }
  {
    const map = (h, cz, nn) => [nn, 1.35 + h, cz];
    const F0 = { s: 0, le: 13.6, te: 20.6, t: 0.4 }, F1 = { s: 6.1, le: 18.6, te: 21.1, t: 0.14 };
    const ch0 = 1.6, ch1 = 0.8;
    add(root, paintByNormal(surface(map, { ...F0, te: F0.te - ch0 }, { ...F1, te: F1.te - ch1 }), () => C.blue), vcMat);
    const ra = { s: 0.05, le: F0.te - ch0, te: F0.te, t: 0.12 }, rb = { s: 6.05, le: F1.te - ch1, te: F1.te, t: 0.05 };
    const g = paintByNormal(surface(map, ra, rb, PROFILE_WEDGE), () => C.blue);
    parts.rudderReal = hinged(root, g, vcMat, map(0.05, ra.le, 0), map(6.05, rb.le, 0));
    // light blue stripe across the fin
    const stripe = (h, cz, nn) => [nn, 1.35 + h, cz];
    add(root, paintByNormal(surface(stripe, { s: 2.4, le: 15.95, te: 18.6, t: 0.345 }, { s: 3.0, le: 16.45, te: 18.95, t: 0.31 }), () => C.blueLight), vcMat);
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
    // nose gear: twin wheels, retracts forward into the bay under the cockpit
    const g = new THREE.Group();
    g.position.set(0, -1.95, -11.1);
    root.add(g);
    beam(g, [0, 0, 0], [0, -1.42, 0], 0.2, 0.2, gearMat);
    beam(g, [0, -0.5, -0.6], [0, -0.1, 0.1], 0.08, 0.08, gearMat);
    for (const dx of [-0.24, 0.24]) parts.wheels.push({ name: 'nose', r: 0.38, group: wheel(g, 0.38, 0.26, dx, -1.42, 0, tireMat, gearMat) });
    parts.gear.push({ group: g, retract: (k) => { g.rotation.x = k * 1.55; } });
    for (const s of [-1, 1]) {
      const door = new THREE.Group();
      door.position.set(s * 0.42, -1.98, -11.6);
      root.add(door);
      box(door, 0.04, 0.75, 2.4, C.belly, 0, -0.37, 0);
      parts.gear.push({ group: door, door: true, retract: (k) => { door.rotation.z = -s * k * 1.4; } });
    }
  }
  for (const s of [-1, 1]) {
    // main gear: twin wheels on a long leg, retracts inward into the belly
    const g = new THREE.Group();
    g.position.set(s * 3.8, -1.1, 1.5);
    root.add(g);
    beam(g, [0, 0, 0], [0, -2.07, 0], 0.26, 0.26, gearMat);
    beam(g, [-s * 1.6, -0.15, 0.3], [0, -1.0, 0], 0.1, 0.1, gearMat);
    box(g, 1.2, 0.18, 0.22, gearMat, 0, -2.07, 0);
    for (const dx of [-0.46, 0.46]) parts.wheels.push({ name: s < 0 ? 'left' : 'right', r: 0.58, group: wheel(g, 0.58, 0.4, dx, -2.07, 0, tireMat, gearMat, 12) });
    parts.gear.push({ group: g, retract: (k) => { g.rotation.z = -s * k * 1.5; } });
    const door = new THREE.Group();
    door.position.set(s * 3.55, -1.15, 1.5);
    root.add(door);
    box(door, 0.05, 1.6, 1.4, C.belly, 0, -0.8, 0);
    parts.gear.push({ group: door, door: true, retract: (k) => { door.rotation.z = s * k * 1.45; } });
  }

  if (interior) buildInterior(root, parts);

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
    if (parts.sticks) {
      for (const st of parts.sticks) { st.rotation.x = -c.elevator * 0.3; st.rotation.z = -c.aileron * 0.3; }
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
function buildInterior(root, parts) {
  const cp = new THREE.Group();
  cp.name = 'cockpit';
  cp.userData.noBake = true;
  root.add(cp);
  // inner lining: the same rings slightly smaller, facing inwards, with the
  // window openings left out (the outer skin is invisible from inside)
  const ST = STATIONS.slice(2, 6);
  const lining = shell(ST, (z, j) => (isWindow(z, j) ? null : j >= 4 && j <= 11 ? C.interiorDark : C.interior),
    { inward: true, scale: 0.95, capStart: true, capEnd: true, capColour: C.interiorDark });
  add(cp, lining, vcMat);
  // window frames: posts between windscreen and side windows, centre post
  // ring indices: 0 top, 2 = 40 deg, 3 = 62 deg, 4 = 82 deg (left side: 16 - i)
  for (const s of [-1, 1]) {
    const a = ringPts(STATIONS[3], 0.94), b = ringPts(STATIONS[4], 0.94);
    const I = (i) => (s > 0 ? i : 16 - i);
    beam(cp, a[I(2)].toArray(), a[I(3)].toArray(), 0.045, 0.045, C.interiorDark); // pillar windscreen / side window
    beam(cp, b[I(2)].toArray(), b[I(4)].toArray(), 0.05, 0.05, C.interiorDark); // between the side windows
  }
  {
    const a = ringPts(STATIONS[2], 0.94), b = ringPts(STATIONS[3], 0.94);
    beam(cp, a[0].toArray(), b[0].toArray(), 0.06, 0.06, C.interiorDark);
  }
  // floor
  box(cp, 2.4, 0.06, 2.25, C.floor, 0, -0.42, -12.775);
  // main instrument panel (screens are placed by the panel layout) and glareshield
  box(cp, 2.1, 0.7, 0.06, C.panel, 0, 0.1, -13.75);
  box(cp, 1.9, 0.07, 0.24, C.glare, 0, 0.485, -13.78);
  // centre pedestal with thrust levers, flap lever, and side consoles
  box(cp, 0.46, 0.39, 1.0, C.panel, 0, -0.195, -13.18);
  parts.thrustLevers = [];
  for (const dx of [-0.06, 0.06]) {
    const t = new THREE.Group();
    t.position.set(dx, 0.0, -13.38);
    cp.add(t);
    box(t, 0.035, 0.2, 0.035, C.dark, 0, 0.1, 0);
    box(t, 0.07, 0.04, 0.06, '#d8d8d8', 0, 0.2, 0);
    parts.thrustLevers.push(t);
  }
  const fl = new THREE.Group();
  fl.position.set(0.17, 0.0, -13.22);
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
  parts.pedals = [];
  for (const s of [-1, 1]) {
    // side console with the side stick
    box(cp, 0.3, 0.45, 1.0, C.panel, s * 1.18, -0.15, -13.0);
    const st = new THREE.Group();
    st.position.set(s * 1.12, 0.08, -13.15);
    cp.add(st);
    add(st, new THREE.CylinderGeometry(0.014, 0.02, 0.1, 8), C.dark, 0, 0.05, 0);
    box(st, 0.045, 0.11, 0.055, C.dark, 0, 0.14, -0.005, 0.2, 0, 0);
    parts.sticks.push(st);
    // seat
    box(cp, 0.55, 0.12, 0.55, C.seat, s * 0.55, -0.1, -12.75);
    box(cp, 0.55, 0.85, 0.12, C.seat, s * 0.55, 0.38, -12.42, -0.1, 0, 0);
    box(cp, 0.3, 0.22, 0.1, C.seat, s * 0.55, 0.92, -12.36, -0.1, 0, 0);
    // rudder pedals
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
  // first officer in the right seat
  const fo = buildPilot({ eye: [0.55, 0.92, -12.9], pilot: { suit: '#24324a', helmet: '#4a3424' } });
  fo.visible = true;
  cp.add(fo);
  parts.firstOfficer = fo;
  parts.cockpit = cp;
}
