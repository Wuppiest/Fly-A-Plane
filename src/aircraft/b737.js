// Narrow-body inspired by the Boeing 737-800: pointed nose, flattened engine
// nacelles close under the wing, low stance, tall blended winglets and the
// long dorsal fin. Control yokes; the flight assist only holds bank and climb.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;
const doorsMain = [[-14.1, -13.3], [9.3, 10.1]];

export const B737_TYPE = {
  hull: {
    body: { rx: 1.88, ry: 2.0, y0: 0 },
    nose: [
      [-17.6, -0.45, -0.6, 0.05], [-17.4, -0.05, -0.98, 0.42], [-17.1, 0.25, -1.28, 0.74], [-16.7, 0.55, -1.52, 1.04],
      [-16.25, 0.9, -1.72, 1.3], [-15.8, 1.25, -1.85, 1.5], [-15.3, 1.55, -1.94, 1.66], [-14.8, 1.78, -1.98, 1.77],
      [-14.2, 1.93, -2.0, 1.84], [-13.4, 2.0, -2.0, 1.88],
    ],
    cylEnd: 10.2,
    doors: [
      ...doorsMain.map(([z0, z1]) => ({ z0, z1, y0: -0.55, y1: 1.25 })),
      { z0: 0.9, z1: 1.4, y0: 0.0, y1: 0.95 }, { z0: 2.0, z1: 2.5, y0: 0.0, y1: 0.95 },
    ],
    rows: [{ y: 0.47, z0: -12.6, z1: 8.6, step: 0.51, skip: [[0.7, 2.7]], h: 0.27, w: 0.19 }],
    stripes: [{ y0: -0.08, y1: 0.04, z0: -16.4, z1: 13.5, color: '#0f6b5a' }, { y0: -0.16, y1: -0.11, z0: -16.0, z1: 13.5, color: '#f2a93b' }],
  },
  cockpit: { k: 0.95, y: 0.88, z: -14.95 },
  yoke: true,
  wing: {
    y: -1.35, dihedral: 6, flapFrac: 0.24, flapStart: 1.9,
    root: { s: 1.1, le: -3.2, te: 3.9, t: 0.8 }, kink: { s: 6.0, le: -0.9, te: 2.9, t: 0.55 }, tip: { s: 16.9, le: 4.5, te: 6.0, t: 0.17 },
    winglet: { h: 2.5, cant: 8, sweep: 1.9 },
  },
  fairing: { w: 3.8, h: 1.05, d: 10.5, y: -1.72, z: 0.6, round: true },
  // CFM56-style nacelles: flattened at the bottom, mounted far forward and high
  engines: [-1, 1].map((s) => ({ x: s * 4.9, y: -2.0, z: -4.4, r: 1.0, len: 3.7, pylonH: 0.45, flatY: 0.86 })),
  hstab: { y: 0.6, dihedral: 7, root: { s: 1.2, le: 17.0, te: 20.6, t: 0.3 }, tip: { s: 7.0, le: 20.2, te: 21.7, t: 0.1 } },
  fin: { y: 1.35, root: { le: 14.6, te: 21.6, t: 0.4 }, tip: { h: 6.2, le: 19.8, te: 22.2, t: 0.14 }, dorsal: { len: 4.6, h: 1.45 } },
  gear: {
    nose: { y: -1.9, z: -14.6, len: 1.05, r: 0.34, w: 0.22, dx: 0.22 },
    mains: [-1, 1].map((s) => ({ x: s * 2.85, y: -1.15, z: 1.7, len: 1.58, r: 0.56, w: 0.36, bogie: 'twin', retract: 'in' })),
  },
  livery: { tail: '#0f6b5a', stripe: '#f2a93b', band: '#0f6b5a', winglet: '#0f6b5a' },
};

export const B737 = {
  id: 'b737',
  name: 'Boeing 737-800',
  short: 'B737-800',
  build: (o) => buildAirliner(B737_TYPE, o),
  panel: 'airbus',
  boeing: true,
  mass: 62000,
  inertia: [3400000, 4900000, 1600000],
  maneuver: { q: 25 * D, p: 60 * D, r: 25 * D, authority: 1.5, minAcc: 0.6 },
  chaseDist: 60,
  pilot: { suit: '#22303f', helmet: '#3a2a20' },
  fbw: { pMax: 16 * D, qMax: 7 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 60 * D, bankHoldMax: 35 * D },
  groundSpoilers: true,
  aero: {
    S: 124.6, b: 35.8, c: 3.96,
    CL0: 0.25, CLa: 5.2, CLflap: 1.0, alphaStall: 15 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.023, CDflap: 0.07, k: 0.041, CDgear: 0.02, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.008,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 1210000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 2, idleN: 22, milAt: 1.0, spoolUp: 4.5, spoolDown: 3.0,
    idleThrust: 9000, milThrust: 244000, abThrust: 244000,
    machLapse: [-0.5, 0.25],
    gphIdle: 180, gphMil: 1950, gphAb: 0,
  },
  fuel: { capacity: 4200 },
  flaps: { positions: [0, 15, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 3 },
  ...airlinerGeometrySpec(B737_TYPE, { noseK: 650000, noseC: 95000, mainK: 2600000, mainC: 380000 }),
  vspeeds: { vs0: 118, vs1: 142, vr: 150, vx: 180, vy: 250, vfe: 200, vno: 320, vne: 340 },
  starts: {
    air: { speed: 124, throttle: 0.43, agl: 1200, gearUp: true },
    final: { speed: 74, throttle: 0.39, flapIndex: 2, dist: 7000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse',
};
