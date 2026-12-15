// Military transport inspired by the C-130 Hercules: high wing, four
// turboprops with four-blade propellers, main gear in fuselage sponsons,
// upswept tail with a tall fin. Short-field performance, control yokes.
// The turboprops use the jet engine model (fast spool, thrust falling with
// speed); the propellers are animated by the player code.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;

export const C130_TYPE = {
  hull: {
    body: { rx: 2.2, ry: 2.2, y0: 0 },
    // blunt nose with the radome low and the cockpit high up
    nose: [
      [-14.0, -0.7, -1.0, 0.08], [-13.85, -0.05, -1.6, 0.9], [-13.5, 0.45, -1.95, 1.45], [-13.0, 0.85, -2.12, 1.8],
      [-12.4, 1.25, -2.18, 2.0], [-11.8, 1.65, -2.2, 2.1], [-11.1, 1.95, -2.2, 2.17], [-10.2, 2.15, -2.2, 2.2], [-9.2, 2.2, -2.2, 2.2],
    ],
    cylEnd: 4.5, tailK: 0.9,
    doors: [{ z0: -9.6, z1: -8.8, y0: -1.6, y1: 0.2 }, { z0: 6.4, z1: 7.3, y0: -1.7, y1: 0.4 }],
    rows: [{ y: 0.5, z0: -6.5, z1: 3.5, step: 3.3, h: 0.36, w: 0.36 }],
    stripes: [{ y0: -1.25, y1: -1.2, z0: 7.6, z1: 14.5, color: '#5f676d' }], // cargo ramp seam
  },
  cockpit: { k: 0.95, y: 0.85, z: -11.5 },
  yoke: true,
  wing: {
    y: 2.25, dihedral: 1.5, flapFrac: 0.28, flapStart: 2.4,
    root: { s: 1.0, le: -2.3, te: 2.6, t: 0.85 }, kink: { s: 8.0, le: -2.0, te: 2.3, t: 0.6 }, tip: { s: 20.2, le: -1.0, te: 1.7, t: 0.25 },
    winglet: null,
  },
  fairing: null,
  pods: [
    { x: 0, y: 2.4, z: 0.2, w: 2.4, h: 0.9, d: 5.5, top: true }, // wing box on the roof
    { x: -2.2, y: -1.55, z: 0.4, w: 1.3, h: 1.6, d: 8.0 }, { x: 2.2, y: -1.55, z: 0.4, w: 1.3, h: 1.6, d: 8.0 }, // gear sponsons
  ],
  engines: [-1, 1].flatMap((s) => [
    { x: s * 5.0, y: 1.55, z: -1.8, r: 0.62, len: 7.0, pylonH: 0.25, prop: { r: 2.05, chord: 0.32 } },
    { x: s * 10.1, y: 1.72, z: -1.6, r: 0.62, len: 6.6, pylonH: 0.25, prop: { r: 2.05, chord: 0.32 } },
  ]),
  hstab: { y: 1.85, dihedral: 0, root: { s: 0.5, le: 11.6, te: 15.0, t: 0.35 }, tip: { s: 8.0, le: 13.2, te: 15.4, t: 0.12 } },
  fin: { y: 1.9, root: { le: 9.8, te: 15.7, t: 0.45 }, tip: { h: 7.0, le: 13.6, te: 16.2, t: 0.15 }, dorsal: { len: 3.5, h: 0.7 } },
  gear: {
    nose: { y: -1.7, z: -10.5, len: 0.9, r: 0.48, w: 0.3, dx: 0.3 },
    // tandem main wheels in the sponsons, retracting straight up
    mains: [-1, 1].flatMap((s) => [-0.8, 1.6].map((z) => ({ x: s * 2.35, y: -2.0, z, len: 0.6, r: 0.48, w: 0.36, bogie: 'single', retract: 'up' }))),
  },
  livery: { base: '#a3abb0', belly: '#8e979c', tail: '#7d868c', band: '#6f787e', winglet: '#7d868c' },
};

export const C130 = {
  id: 'c130',
  name: 'Lockheed C-130 Hercules',
  short: 'C-130',
  build: (o) => buildAirliner(C130_TYPE, o),
  panel: 'airbus',
  boeing: true,
  mass: 52000, // light cargo
  inertia: [3200000, 4800000, 2600000],
  maneuver: { q: 25 * D, p: 50 * D, r: 22 * D, authority: 1.5, minAcc: 0.6 },
  chaseDist: 55,
  pilot: { suit: '#5b6650', helmet: '#3a2a20' },
  fbw: { pMax: 20 * D, qMax: 8 * D, gMax: 2.5, gMin: -1, alphaMax: 14 * D, bankMax: 60 * D, bankHoldMax: 35 * D },
  groundSpoilers: false,
  aero: {
    S: 162.1, b: 40.4, c: 4.16,
    CL0: 0.42, CLa: 5.5, CLflap: 1.3, alphaStall: 16 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.028, CDflap: 0.09, k: 0.042, CDgear: 0.015, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.22,
    Clb: -0.08, Clda: 0.06, Clp: -0.5, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.85, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.16, Cnda: 0.0, Cndr: 0.07, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.008,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 1660000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', turboprop: true, count: 4, idleN: 70, milAt: 1.0, spoolUp: 2.2, spoolDown: 1.8,
    idleThrust: 6000, milThrust: 210000, abThrust: 210000,
    machLapse: [-1.4, 0.6], // propeller thrust falls off with speed
    gphIdle: 200, gphMil: 1300, gphAb: 0,
  },
  fuel: { capacity: 6700 },
  flaps: { positions: [0, 25, 50], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 5 },
  ...airlinerGeometrySpec(C130_TYPE, { noseK: 500000, noseC: 80000, mainK: 2600000, mainC: 400000, maxImpact: 4.5 }),
  vspeeds: { vs0: 85, vs1: 100, vr: 105, vx: 120, vy: 150, vfe: 160, vno: 290, vne: 320 },
  starts: {
    air: { speed: 100, throttle: 0.6, agl: 900, gearUp: true },
    final: { speed: 60, throttle: 0.45, flapIndex: 2, dist: 5000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · B Bremse · Kurzstart auch auf kleinen Plätzen',
};
