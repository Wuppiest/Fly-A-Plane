// Double-deck airliner inspired by the Airbus A380: four engines, two
// passenger decks, cockpit between the decks, Airbus fly-by-wire.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;
const doorsMain = [[-26.6, -25.6], [-12.9, -11.9], [0.4, 1.4], [8.8, 9.8]];
const doorsUpper = [[-21.2, -20.2], [-1.9, -0.9], [10.2, 11.2]];

export const A380_TYPE = {
  hull: {
    body: { rx: 3.6, ry: 4.05, y0: 0 },
    nose: [
      [-36.0, -1.15, -1.5, 0.08], [-35.8, -0.3, -2.35, 1.1], [-35.4, 0.45, -3.05, 1.95], [-34.8, 1.2, -3.5, 2.6],
      [-34.0, 2.0, -3.8, 3.05], [-33.0, 2.75, -3.97, 3.35], [-31.8, 3.35, -4.03, 3.52], [-30.3, 3.8, -4.05, 3.58],
      [-28.5, 4.05, -4.05, 3.6],
    ],
    cylEnd: 13.4, tailK: 1.85,
    doors: [
      ...doorsMain.map(([z0, z1]) => ({ z0, z1, y0: -2.35, y1: -0.25 })),
      ...doorsUpper.map(([z0, z1]) => ({ z0, z1, y0: 0.95, y1: 3.0 })),
    ],
    rows: [
      { y: -0.85, z0: -25.0, z1: 11.6, step: 0.53, skip: doorsMain.map(([a, b]) => [a - 0.2, b + 0.2]), h: 0.36, w: 0.25 },
      { y: 2.1, z0: -23.0, z1: 12.2, step: 0.53, skip: doorsUpper.map(([a, b]) => [a - 0.2, b + 0.2]), h: 0.34, w: 0.24 },
    ],
    stripes: [{ y0: 0.5, y1: 0.62, z0: -34, z1: 30, color: '#e0b84a' }],
  },
  cockpit: { k: 1.1, y: 0.95, z: -33.5 },
  wing: {
    y: -2.6, dihedral: 5.6, flapFrac: 0.22, flapStart: 4.3,
    root: { s: 2.6, le: -14.0, te: 6.5, t: 2.0 }, kink: { s: 13.5, le: -4.8, te: 6.0, t: 1.25 }, tip: { s: 39.9, le: 15.5, te: 20.0, t: 0.35 },
    winglet: { h: 2.0, down: 1.1, cant: 0, sweep: 1.6 },
  },
  fairing: { w: 7.0, h: 1.4, d: 22, y: -3.7, z: 0.5 },
  engines: [-1, 1].flatMap((s) => [
    { x: s * 15.1, y: -3.78, z: -5.1, r: 1.5, len: 5.5, pylonH: 1.8 },
    { x: s * 25.7, y: -2.5, z: 3.0, r: 1.5, len: 5.5, pylonH: 1.56 },
  ]),
  hstab: { y: 1.2, dihedral: 6, root: { s: 1.2, le: 26.5, te: 33.0, t: 0.7 }, tip: { s: 15.2, le: 33.5, te: 36.5, t: 0.22 } },
  fin: { y: 2.5, root: { le: 21.5, te: 35.5, t: 0.8 }, tip: { h: 13.0, le: 32.0, te: 37.5, t: 0.3 } },
  gear: {
    nose: { y: -3.5, z: -28, len: 2.35, r: 0.65, w: 0.42, dx: 0.4 },
    mains: [-1, 1].flatMap((s) => [
      { x: s * 6.0, y: -2.9, z: 2.0, len: 2.9, r: 0.7, w: 0.45, bogie: 'quad', retract: 'in' },
      { x: s * 2.1, y: -3.6, z: 5.5, len: 2.2, r: 0.7, w: 0.45, bogie: 'quad', retract: 'fwd' },
    ]),
  },
  livery: { tail: '#0e5f78', stripe: '#e0b84a', band: '#0e5f78', winglet: '#0e5f78' },
};

export const A380 = {
  id: 'a380',
  name: 'Airbus A380',
  short: 'A380',
  build: (o) => buildAirliner(A380_TYPE, o),
  panel: 'airbus',
  mass: 400000, // with half the fuel (starts with full tanks, ~440 t)
  inertia: [85000000, 130000000, 55000000],
  maneuver: { q: 15 * D, p: 35 * D, r: 15 * D, authority: 1.5, minAcc: 0.3 },
  chaseDist: 125,
  pilot: { suit: '#24324a', helmet: '#2e2219' },
  fbw: { pMax: 15 * D, qMax: 6 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 67 * D, bankHoldMax: 33 * D },
  groundSpoilers: true,
  aero: {
    S: 845, b: 79.8, c: 12.0,
    CL0: 0.25, CLa: 5.0, CLflap: 1.0, alphaStall: 14.5 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.022, CDflap: 0.07, k: 0.045, CDgear: 0.018, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.006,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 25000000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 4, idleN: 22, milAt: 1.0, spoolUp: 5.5, spoolDown: 3.5,
    idleThrust: 32000, milThrust: 1240000, abThrust: 1240000, // four engines, no afterburner
    machLapse: [-0.5, 0.25],
    gphIdle: 500, gphMil: 5200, gphAb: 0,
  },
  fuel: { capacity: 30000 },
  flaps: { positions: [0, 20, 35], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 2.5 },
  ...airlinerGeometrySpec(A380_TYPE, { noseK: 6500000, noseC: 700000, mainK: 16000000, mainC: 2200000, transitSec: 12, maxImpact: 4.3 }),
  vspeeds: { vs0: 118, vs1: 140, vr: 150, vx: 190, vy: 250, vfe: 200, vno: 330, vne: 350 },
  starts: {
    air: { speed: 130, throttle: 0.45, agl: 1500, gearUp: true },
    final: { speed: 75, throttle: 0.42, flapIndex: 2, dist: 8000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse · nur lange Pisten (z. B. FRA, MUC)',
};
