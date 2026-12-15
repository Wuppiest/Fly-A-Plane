// Regional jet inspired by the Embraer E190: slim fuselage, small engines
// under a low wing, winglets, conventional tail. Fly-by-wire with yokes.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;

export const E190_TYPE = {
  hull: {
    body: { rx: 1.5, ry: 1.6, y0: 0 },
    nose: [
      [-14.4, -0.41, -0.5, 0.04], [-14.28, -0.09, -0.76, 0.35], [-14.08, 0.14, -1.01, 0.61], [-13.84, 0.33, -1.21, 0.84],
      [-13.56, 0.56, -1.36, 1.05], [-13.28, 0.82, -1.45, 1.2], [-13.0, 1.08, -1.51, 1.31], [-12.72, 1.28, -1.56, 1.4],
      [-12.4, 1.44, -1.59, 1.46], [-12.0, 1.55, -1.6, 1.49], [-11.4, 1.6, -1.6, 1.5],
    ],
    cylEnd: 8.0, tailK: 0.95,
    doors: [
      { z0: -11.0, z1: -10.3, y0: -0.45, y1: 1.05 }, { z0: 6.6, z1: 7.3, y0: -0.45, y1: 1.05 },
      { z0: 0.6, z1: 1.05, y0: 0.0, y1: 0.8 },
    ],
    rows: [{ y: 0.38, z0: -9.6, z1: 6.0, step: 0.48, skip: [[0.4, 1.3]], h: 0.25, w: 0.17 }],
    stripes: [{ y0: -0.06, y1: 0.03, z0: -12.6, z1: 11, color: '#e0702a' }],
  },
  cockpit: { k: 0.82, y: 0.7, z: -12.3 },
  yoke: true,
  wing: {
    y: -1.0, dihedral: 5, flapFrac: 0.24, flapStart: 1.5,
    root: { s: 0.9, le: -2.4, te: 2.6, t: 0.6 }, kink: { s: 4.8, le: -0.6, te: 2.2, t: 0.42 }, tip: { s: 13.4, le: 3.3, te: 4.5, t: 0.13 },
    winglet: { h: 1.3, cant: 15, sweep: 1.0 },
  },
  fairing: { w: 3.0, h: 0.85, d: 8.5, y: -1.35, z: 0.3, round: true },
  engines: [-1, 1].map((s) => ({ x: s * 4.3, y: -1.6, z: -2.9, r: 0.78, len: 3.2, pylonH: 0.5 })),
  hstab: { y: 0.45, dihedral: 6, root: { s: 0.9, le: 14.8, te: 17.8, t: 0.25 }, tip: { s: 5.0, le: 17.4, te: 18.9, t: 0.08 } },
  fin: { y: 1.0, root: { le: 12.8, te: 18.8, t: 0.32 }, tip: { h: 5.0, le: 17.2, te: 19.6, t: 0.12 } },
  gear: {
    nose: { y: -1.5, z: -11.2, len: 1.05, r: 0.3, w: 0.2, dx: 0.2 },
    mains: [-1, 1].map((s) => ({ x: s * 2.6, y: -0.85, z: 1.0, len: 1.48, r: 0.52, w: 0.32, bogie: 'twin', retract: 'in' })),
  },
  livery: { tail: '#e0702a', stripe: '#2a3b55', band: '#e0702a', winglet: '#e0702a' },
};

export const E190 = {
  id: 'e190',
  name: 'Embraer E190',
  short: 'E190',
  build: (o) => buildAirliner(E190_TYPE, o),
  panel: 'airbus',
  boeing: true, // yokes and "assist" labels
  mass: 43000,
  inertia: [1700000, 2400000, 800000],
  maneuver: { q: 28 * D, p: 70 * D, r: 28 * D, authority: 1.5, minAcc: 0.7 },
  chaseDist: 50,
  pilot: { suit: '#2a3b55', helmet: '#2e2219' },
  fbw: { pMax: 18 * D, qMax: 8 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 60 * D, bankHoldMax: 33 * D },
  groundSpoilers: true,
  aero: {
    S: 92.5, b: 28.7, c: 3.4,
    CL0: 0.25, CLa: 5.2, CLflap: 1.0, alphaStall: 15 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.023, CDflap: 0.07, k: 0.042, CDgear: 0.02, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.008,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 770000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 2, idleN: 24, milAt: 1.0, spoolUp: 4.0, spoolDown: 2.8,
    idleThrust: 7000, milThrust: 182000, abThrust: 182000,
    machLapse: [-0.5, 0.25],
    gphIdle: 130, gphMil: 1400, gphAb: 0,
  },
  fuel: { capacity: 3400 },
  flaps: { positions: [0, 15, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 3.5 },
  ...airlinerGeometrySpec(E190_TYPE, { noseK: 450000, noseC: 70000, mainK: 1800000, mainC: 260000 }),
  vspeeds: { vs0: 105, vs1: 125, vr: 135, vx: 165, vy: 230, vfe: 190, vno: 300, vne: 320 },
  starts: {
    air: { speed: 118, throttle: 0.42, agl: 1100, gearUp: true },
    final: { speed: 68, throttle: 0.38, flapIndex: 2, dist: 6000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse',
};
