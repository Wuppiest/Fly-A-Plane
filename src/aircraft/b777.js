// Long-haul twin inspired by the Boeing 777-300ER: very long fuselage,
// huge engines, raked wing tips (no winglets) and six-wheel main bogies.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;
const doorsMain = [[-30.6, -29.8], [-19.0, -18.2], [-2.0, -1.2], [9.8, 10.6], [22.5, 23.3]];

export const B777_TYPE = {
  hull: {
    body: { rx: 3.1, ry: 3.2, y0: 0 },
    nose: [
      [-36.0, -0.8, -1.0, 0.08], [-35.85, -0.05, -1.85, 1.05], [-35.5, 0.6, -2.5, 1.8], [-35.0, 1.2, -2.9, 2.35],
      [-34.3, 1.8, -3.1, 2.72], [-33.5, 2.3, -3.18, 2.95], [-32.5, 2.75, -3.2, 3.06], [-31.3, 3.05, -3.2, 3.1],
      [-29.8, 3.18, -3.2, 3.1], [-28.0, 3.2, -3.2, 3.1],
    ],
    cylEnd: 18, tailK: 1.6,
    doors: doorsMain.map(([z0, z1]) => ({ z0, z1, y0: -1.3, y1: 0.75 })),
    rows: [{ y: 0.5, z0: -29.0, z1: 25.0, step: 0.53, skip: doorsMain.map(([a, b]) => [a - 0.2, b + 0.2]), h: 0.3, w: 0.2 }],
    stripes: [{ y0: -0.12, y1: 0.1, z0: -33.5, z1: 30, color: '#14325c' }],
  },
  cockpit: { k: 1.1, y: 1.3, z: -33.4 },
  yoke: true,
  wing: {
    y: -2.2, dihedral: 6, flapFrac: 0.24, flapStart: 3.6,
    root: { s: 2.6, le: -9.5, te: 4.6, t: 1.6 }, kink: { s: 10.5, le: -3.2, te: 4.2, t: 1.05 }, tip: { s: 32.4, le: 15.6, te: 17.0, t: 0.25 },
    winglet: null, // raked tips
  },
  fairing: { w: 6.4, h: 1.8, d: 20, y: -2.95, z: -0.5, round: true },
  // GE90-size engines
  engines: [-1, 1].map((s) => ({ x: s * 9.6, y: -3.4, z: -6.0, r: 1.95, len: 7.0, pylonH: 1.3 })),
  hstab: { y: 1.1, dihedral: 7, root: { s: 1.3, le: 27.5, te: 33.0, t: 0.55 }, tip: { s: 10.9, le: 32.4, te: 35.0, t: 0.18 } },
  fin: { y: 2.3, root: { le: 25.5, te: 36.0, t: 0.65 }, tip: { h: 9.3, le: 33.2, te: 37.4, t: 0.22 } },
  gear: {
    nose: { y: -3.0, z: -31.0, len: 2.4, r: 0.62, w: 0.4, dx: 0.38 },
    mains: [-1, 1].map((s) => ({ x: s * 5.4, y: -2.3, z: 2.5, len: 3.1, r: 0.62, w: 0.42, bogie: 'six', retract: 'in' })),
  },
  livery: { tail: '#14325c', stripe: '#c8a24a', band: '#14325c', winglet: '#14325c' },
};

export const B777 = {
  id: 'b777',
  name: 'Boeing 777-300ER',
  short: 'B777-300ER',
  build: (o) => buildAirliner(B777_TYPE, o),
  panel: 'airbus',
  boeing: true,
  mass: 235000, // lightly loaded (wing loading like the 747 here)
  inertia: [55000000, 78000000, 30000000],
  maneuver: { q: 18 * D, p: 40 * D, r: 18 * D, authority: 1.5, minAcc: 0.35 },
  chaseDist: 115,
  pilot: { suit: '#14325c', helmet: '#3a2a20' },
  fbw: { pMax: 15 * D, qMax: 6 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 60 * D, bankHoldMax: 35 * D },
  groundSpoilers: true,
  aero: {
    S: 436.8, b: 64.8, c: 7.4,
    CL0: 0.25, CLa: 5.1, CLflap: 1.0, alphaStall: 14.5 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.022, CDflap: 0.07, k: 0.042, CDgear: 0.018, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.006,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 7950000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 2, idleN: 22, milAt: 1.0, spoolUp: 6.0, spoolDown: 3.8,
    idleThrust: 22000, milThrust: 1030000, abThrust: 1030000,
    machLapse: [-0.5, 0.25],
    gphIdle: 400, gphMil: 4200, gphAb: 0,
  },
  fuel: { capacity: 30000 },
  flaps: { positions: [0, 20, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 2.5 },
  ...airlinerGeometrySpec(B777_TYPE, { noseK: 4000000, noseC: 450000, mainK: 12500000, mainC: 1600000, transitSec: 12, maxImpact: 4.2 }),
  vspeeds: { vs0: 120, vs1: 145, vr: 160, vx: 190, vy: 250, vfe: 200, vno: 330, vne: 360 },
  starts: {
    air: { speed: 130, throttle: 0.45, agl: 1500, gearUp: true },
    final: { speed: 77, throttle: 0.42, flapIndex: 2, dist: 8000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse · nur lange Pisten (z. B. FRA, MUC)',
};
