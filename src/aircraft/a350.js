// Long-haul twin inspired by the Airbus A350-900: dark "mask" around the
// cockpit windows, curved winglets, large engines, four-wheel bogies.
// Fly-by-wire with sidesticks and the Airbus protections.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;
const doorsMain = [[-27.0, -26.2], [-14.5, -13.7], [1.8, 2.6], [14.0, 14.8]];

export const A350_TYPE = {
  hull: {
    body: { rx: 2.98, ry: 3.04, y0: 0 },
    nose: [
      [-32.0, -0.7, -0.95, 0.07], [-31.85, 0.0, -1.75, 0.95], [-31.5, 0.62, -2.35, 1.68], [-31.0, 1.18, -2.72, 2.2],
      [-30.3, 1.72, -2.92, 2.56], [-29.5, 2.2, -3.0, 2.78], [-28.5, 2.6, -3.04, 2.9], [-27.3, 2.88, -3.04, 2.96],
      [-25.8, 3.02, -3.04, 2.98], [-24.2, 3.04, -3.04, 2.98],
    ],
    cylEnd: 15.5, tailK: 1.55,
    doors: doorsMain.map(([z0, z1]) => ({ z0, z1, y0: -1.25, y1: 0.75 })),
    rows: [{ y: 0.5, z0: -25.6, z1: 17.0, step: 0.53, skip: doorsMain.map(([a, b]) => [a - 0.2, b + 0.2]), h: 0.32, w: 0.21 }],
    stripes: [{ y0: -0.9, y1: -0.82, z0: -30.5, z1: 28, color: '#2b2f6b' }],
  },
  cockpit: { k: 1.08, y: 1.25, z: -29.3 },
  wing: {
    y: -2.0, dihedral: 6, flapFrac: 0.24, flapStart: 3.4,
    root: { s: 2.5, le: -8.6, te: 4.8, t: 1.6 }, kink: { s: 10.5, le: -2.6, te: 4.4, t: 1.0 }, tip: { s: 30.6, le: 13.0, te: 15.3, t: 0.3 },
    winglet: { curve: true, h: 3.6, cant: 18, sweep: 2.0 },
  },
  fairing: { w: 6.0, h: 1.7, d: 19, y: -2.8, z: -0.2, round: true },
  engines: [-1, 1].map((s) => ({ x: s * 9.4, y: -2.95, z: -5.0, r: 1.6, len: 6.2, pylonH: 1.2 })),
  hstab: { y: 1.0, dihedral: 6, root: { s: 1.2, le: 24.6, te: 29.6, t: 0.5 }, tip: { s: 9.6, le: 29.0, te: 31.6, t: 0.16 } },
  fin: { y: 2.1, root: { le: 22.6, te: 32.4, t: 0.6 }, tip: { h: 8.6, le: 30.0, te: 34.0, t: 0.2 } },
  gear: {
    nose: { y: -2.85, z: -28.0, len: 2.2, r: 0.55, w: 0.38, dx: 0.36 },
    mains: [-1, 1].map((s) => ({ x: s * 4.8, y: -2.1, z: 2.0, len: 2.95, r: 0.55, w: 0.4, bogie: 'quad', retract: 'in' })),
  },
  livery: { tail: '#2b2f6b', stripe: '#9aa7c7', band: '#2b2f6b', winglet: '#2b2f6b', mask: 5 },
};

export const A350 = {
  id: 'a350',
  name: 'Airbus A350-900',
  short: 'A350-900',
  build: (o) => buildAirliner(A350_TYPE, o),
  panel: 'airbus',
  mass: 220000,
  inertia: [37000000, 54000000, 22000000],
  maneuver: { q: 20 * D, p: 45 * D, r: 20 * D, authority: 1.5, minAcc: 0.4 },
  chaseDist: 105,
  pilot: { suit: '#24324a', helmet: '#2e2219' },
  fbw: { pMax: 15 * D, qMax: 7 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 67 * D, bankHoldMax: 33 * D },
  groundSpoilers: true,
  aero: {
    S: 442, b: 64.75, c: 7.0,
    CL0: 0.25, CLa: 5.2, CLflap: 1.0, alphaStall: 15 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.021, CDflap: 0.07, k: 0.04, CDgear: 0.018, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.006,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 7600000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 2, idleN: 22, milAt: 1.0, spoolUp: 5.5, spoolDown: 3.5,
    idleThrust: 18000, milThrust: 750000, abThrust: 750000,
    machLapse: [-0.5, 0.25],
    gphIdle: 300, gphMil: 3300, gphAb: 0,
  },
  fuel: { capacity: 26000 },
  flaps: { positions: [0, 20, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 2.5 },
  ...airlinerGeometrySpec(A350_TYPE, { noseK: 3300000, noseC: 400000, mainK: 10000000, mainC: 1350000, transitSec: 11, maxImpact: 4.0 }),
  vspeeds: { vs0: 115, vs1: 140, vr: 150, vx: 185, vy: 250, vfe: 200, vno: 340, vne: 360 },
  starts: {
    air: { speed: 128, throttle: 0.43, agl: 1400, gearUp: true },
    final: { speed: 74, throttle: 0.4, flapIndex: 2, dist: 8000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse',
};
