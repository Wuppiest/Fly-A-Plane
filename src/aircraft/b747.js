// Jumbo jet inspired by the Boeing 747-400: four engines, upper-deck hump
// with the cockpit on top, winglets, control yokes (no Airbus protections:
// the flight assist only holds bank and climb).
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;
const doorsMain = [[-26.8, -26.0], [-15.5, -14.7], [-1.5, -0.7], [9.5, 10.3]];

export const B747_TYPE = {
  hull: {
    body: { rx: 3.07, ry: 3.21, y0: 0 },
    nose: [
      [-33.0, -0.75, -1.05, 0.08], [-32.75, 0.15, -1.85, 1.0], [-32.3, 0.95, -2.45, 1.75], [-31.6, 1.75, -2.85, 2.35],
      [-30.8, 2.4, -3.07, 2.75], [-29.8, 2.9, -3.17, 2.98], [-28.6, 3.15, -3.21, 3.06], [-27.0, 3.21, -3.21, 3.07],
    ],
    // upper deck: z, crown, half width, half height of the bubble
    hump: [
      [-31.9, 1.2, 0.6, 0.5], [-31.2, 2.35, 1.35, 1.3], [-30.4, 3.25, 1.75, 1.75], [-29.5, 3.95, 1.95, 2.0],
      [-28.5, 4.6, 2.08, 2.15], [-27.0, 4.9, 2.14, 2.2], [-24.0, 4.98, 2.16, 2.2], [-17.5, 4.98, 2.16, 2.2],
      [-15.0, 4.82, 2.08, 2.12], [-12.6, 4.35, 1.82, 1.82], [-10.6, 3.72, 1.3, 1.22], [-9.2, 3.2, 0.8, 0.6],
    ],
    cylEnd: 14, tailK: 1.55,
    doors: [
      ...doorsMain.map(([z0, z1]) => ({ z0, z1, y0: -1.35, y1: 0.75 })),
      { z0: -21.6, z1: -20.9, y0: 3.25, y1: 4.55 },
    ],
    stripes: [{ y0: 1.2, y1: 1.5, z0: -32.5, z1: 18, color: '#c0392b' }, { y0: 1.55, y1: 1.62, z0: -32.5, z1: 18, color: '#f4d03f' }],
    rows: [
      { y: 0.45, z0: -27.6, z1: 12.0, step: 0.53, skip: doorsMain.map(([a, b]) => [a - 0.2, b + 0.2]), h: 0.3, w: 0.2 },
      { y: 3.95, z0: -26.0, z1: -15.2, step: 0.53, skip: [[-21.8, -20.7]], h: 0.26, w: 0.18 },
    ],
  },
  cockpit: { k: 1.0, y: 3.72, z: -28.1 },
  yoke: true,
  wing: {
    y: -1.9, dihedral: 7, flapFrac: 0.24, flapStart: 3.4,
    root: { s: 2.4, le: -11.0, te: 5.0, t: 1.7 }, kink: { s: 11.5, le: -3.6, te: 4.6, t: 1.1 }, tip: { s: 32.2, le: 13.4, te: 16.8, t: 0.3 },
    winglet: { h: 1.8, cant: 25, sweep: 1.4 },
  },
  fairing: { w: 6.6, h: 1.9, d: 21, y: -2.85, z: 0.0, round: true },
  engines: [-1, 1].flatMap((s) => [
    { x: s * 11.9, y: -2.82, z: -4.9, r: 1.38, len: 5.6, pylonH: 1.6 },
    { x: s * 21.2, y: -1.55, z: 2.75, r: 1.38, len: 5.6, pylonH: 1.45 },
  ]),
  hstab: { y: 1.0, dihedral: 7, root: { s: 1.2, le: 22.0, te: 28.5, t: 0.6 }, tip: { s: 11.0, le: 28.5, te: 31.2, t: 0.2 } },
  fin: { y: 2.2, root: { le: 19.5, te: 31.5, t: 0.7 }, tip: { h: 10.5, le: 29.0, te: 33.6, t: 0.25 } },
  gear: {
    nose: { y: -2.9, z: -26, len: 1.98, r: 0.62, w: 0.4, dx: 0.38 },
    mains: [-1, 1].flatMap((s) => [
      { x: s * 5.3, y: -2.0, z: 1.0, len: 2.88, r: 0.62, w: 0.42, bogie: 'quad', retract: 'in' },
      { x: s * 1.9, y: -2.8, z: 4.0, len: 2.08, r: 0.62, w: 0.42, bogie: 'quad', retract: 'fwd' },
    ]),
  },
  livery: { tail: '#c0392b', stripe: '#f4d03f', band: '#c0392b', winglet: '#c0392b', cheat: '#c0392b' },
};

export const B747 = {
  id: 'b747',
  name: 'Boeing 747-400',
  short: 'B747-400',
  build: (o) => buildAirliner(B747_TYPE, o),
  panel: 'airbus', // same glass layout (PFD / ND / EICAS)
  boeing: true,
  mass: 300000, // with half the fuel (starts with full tanks, ~340 t)
  inertia: [55000000, 80000000, 32000000],
  maneuver: { q: 18 * D, p: 40 * D, r: 18 * D, authority: 1.5, minAcc: 0.35 },
  chaseDist: 110,
  pilot: { suit: '#2a2a33', helmet: '#3a2a20' },
  // flight assist: roll-rate command, load limits and a gentler bank limit (60 deg)
  fbw: { pMax: 18 * D, qMax: 6 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 60 * D, bankHoldMax: 35 * D },
  groundSpoilers: true,
  aero: {
    S: 541, b: 64.4, c: 8.3,
    CL0: 0.25, CLa: 5.0, CLflap: 1.0, alphaStall: 14.5 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.023, CDflap: 0.07, k: 0.045, CDgear: 0.018, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.006,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 11000000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 4, idleN: 22, milAt: 1.0, spoolUp: 5.5, spoolDown: 3.5,
    idleThrust: 25000, milThrust: 1000000, abThrust: 1000000,
    machLapse: [-0.5, 0.25],
    gphIdle: 450, gphMil: 4500, gphAb: 0,
  },
  fuel: { capacity: 30000 },
  flaps: { positions: [0, 20, 30], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 2.5 },
  ...airlinerGeometrySpec(B747_TYPE, { noseK: 4500000, noseC: 500000, mainK: 13000000, mainC: 1700000, transitSec: 12, maxImpact: 4.3 }),
  vspeeds: { vs0: 120, vs1: 145, vr: 155, vx: 190, vy: 250, vfe: 200, vno: 340, vne: 365 },
  starts: {
    air: { speed: 130, throttle: 0.45, agl: 1500, gearUp: true },
    final: { speed: 77, throttle: 0.42, flapIndex: 2, dist: 8000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse · nur lange Pisten (z. B. FRA, MUC)',
};
