// Giant freighter inspired by the Antonov An-225 Mriya: six turbofans under a
// high wing with anhedral, twin end-plate fins on a straight tailplane, a
// blunt nose with the cockpit high up, and 32 wheels (14 main legs in long
// fairings along the lower fuselage). Control yokes, no fly-by-wire
// protections: the flight assist holds bank and climb like on the 747.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;

// main gear: seven legs per side, two wheels each
const MAIN_Z = [-4.5, -2.0, 0.5, 3.0, 5.5, 8.0, 10.5];

export const AN225_TYPE = {
  hull: {
    // tall freighter section (7.3 m wide, 8.4 m high), upper crew deck inside
    body: { rx: 3.65, ry: 4.2, y0: 0 },
    // rounded "dolphin" nose: low tip (cargo visor), long smooth forehead up
    // to the cockpit near the crown
    nose: [
      [-40.5, -0.2, -0.9, 0.1], [-40.35, 0.55, -1.8, 1.2], [-39.9, 1.25, -2.65, 2.1], [-39.1, 1.9, -3.35, 2.8],
      [-38.0, 2.5, -3.85, 3.25], [-36.6, 3.05, -4.1, 3.5], [-35.0, 3.5, -4.2, 3.62], [-33.2, 3.85, -4.2, 3.65],
      [-31.2, 4.1, -4.2, 3.65], [-29.0, 4.2, -4.2, 3.65],
    ],
    // short constant section, long upswept tail cone
    cylEnd: 12.0, tailK: 2.4,
    doors: [
      { z0: -32.6, z1: -31.8, y0: -2.6, y1: -0.6 },
      { z0: -24.0, z1: -23.3, y0: 1.6, y1: 3.2 },
    ],
    rows: [
      { y: 2.55, z0: -28.5, z1: -9.0, step: 1.9, skip: [[-24.2, -23.1]], h: 0.3, w: 0.26 },
    ],
    // blue and yellow cheat lines
    stripes: [
      { y0: -0.75, y1: -0.3, z0: -39.6, z1: 33, color: '#1f4e9e' },
      { y0: -0.3, y1: -0.05, z0: -39.6, z1: 33, color: '#f2c12e' },
    ],
  },
  cockpit: { k: 1.1, y: 2.5, z: -35.6 },
  yoke: true,
  wing: {
    // high wing with anhedral, passing over the fuselage
    y: 3.5, dihedral: -4, flapFrac: 0.24, flapStart: 2.6,
    root: { s: 0.3, le: -9.0, te: 7.0, t: 2.3 }, kink: { s: 16.0, le: 1.0, te: 8.2, t: 1.4 }, tip: { s: 44.2, le: 17.5, te: 21.3, t: 0.35 },
  },
  fairing: null,
  pods: [
    // wing-box fairing on top of the fuselage
    { x: 0, y: 4.05, z: -0.5, w: 5.2, h: 1.9, d: 21, top: true },
    // long main-gear fairings along the lower fuselage
    { x: -3.05, y: -3.35, z: 3.0, w: 2.7, h: 2.6, d: 24 },
    { x: 3.05, y: -3.35, z: 3.0, w: 2.7, h: 2.6, d: 24 },
  ],
  engines: [-1, 1].flatMap((s) => [
    { x: s * 10.0, y: 0.41, z: -3.7, r: 1.3, len: 5.8, pylonH: 2.1 },
    { x: s * 17.5, y: 0.03, z: 1.0, r: 1.3, len: 5.8, pylonH: 1.95 },
    { x: s * 25.5, y: -0.43, z: 5.65, r: 1.3, len: 5.8, pylonH: 1.85 },
  ]),
  // straight tailplane on top of the tail cone, fins at its tips
  hstab: { y: 3.75, dihedral: 0, root: { s: 1.0, le: 30.5, te: 38.5, t: 0.95 }, tip: { s: 16.3, le: 34.8, te: 40.3, t: 0.4 } },
  fin: { xs: [-16.3, 16.3], y: 1.4, root: { le: 33.4, te: 41.2, t: 0.6 }, tip: { h: 10.8, le: 37.8, te: 42.4, t: 0.3 } },
  gear: {
    nose: { y: -3.9, z: -36.0, len: 1.6, r: 0.6, w: 0.4, dx: 0.75 },
    mains: [-1, 1].flatMap((s) => MAIN_Z.map((z) => ({ x: s * 3.05, y: -4.2, z, len: 1.3, r: 0.6, w: 0.4, bogie: 'twin', retract: 'fwd' }))),
  },
  livery: { tail: '#f2f3f5', stripe: '#1f4e9e', band: '#1f4e9e', hstab: '#f2f3f5' },
};

export const AN225 = {
  id: 'an225',
  name: 'Antonov An-225 Mrija',
  short: 'AN-225',
  build: (o) => buildAirliner(AN225_TYPE, o),
  panel: 'airbus', // same glass layout as the other heavies (PFD / ND / engine page)
  boeing: true, // yokes, assist labels without Airbus laws
  mass: 420000, // empty, with half the fuel
  inertia: [100000000, 165000000, 68000000],
  maneuver: { q: 12 * D, p: 28 * D, r: 12 * D, authority: 1.4, minAcc: 0.25 },
  chaseDist: 140,
  pilot: { suit: '#2d3b2a', helmet: '#3a2a20' },
  fbw: { pMax: 12 * D, qMax: 5 * D, gMax: 2.5, gMin: -1, alphaMax: 13 * D, bankMax: 50 * D, bankHoldMax: 30 * D },
  groundSpoilers: true,
  aero: {
    S: 905, b: 88.4, c: 11.4,
    CL0: 0.27, CLa: 5.0, CLflap: 1.0, alphaStall: 14.5 * D, alphaStallNeg: 12 * D, flapStallReduce: 3 * D,
    CD0: 0.024, CDflap: 0.07, k: 0.045, CDgear: 0.022, CDwave: 0.03,
    CYb: -0.9, CYdr: 0.2,
    Clb: -0.1, Clda: 0.05, Clp: -0.45, Clr: 0.12,
    Cm0: 0.05, Cma: -1.1, Cmde: 0.8, Cmq: -26, Cmflap: -0.12,
    Cnb: 0.15, Cnda: 0.0, Cndr: 0.06, Cnr: -0.25, Cnp: -0.02,
    stallWingDrop: 0.006,
    assistBankHold: 0.06, assistCnb: 0.1, assistPitchP: 3.5, assistPitchI: 1.5,
    assistGainRef: 30000000, assistGainMin: 0.04,
    assistVminFactor: 1.2,
  },
  engine: {
    type: 'jet', count: 6, idleN: 22, milAt: 1.0, spoolUp: 6, spoolDown: 4,
    idleThrust: 40000, milThrust: 1377000, abThrust: 1377000, // six engines, no afterburner
    machLapse: [-0.5, 0.25],
    gphIdle: 600, gphMil: 6200, gphAb: 0,
  },
  fuel: { capacity: 30000 },
  flaps: { positions: [0, 20, 35], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 2.5 },
  ...airlinerGeometrySpec(AN225_TYPE, { noseK: 4000000, noseC: 500000, mainK: 19000000, mainC: 2600000, transitSec: 14, maxImpact: 4.3 }),
  vspeeds: { vs0: 112, vs1: 135, vr: 145, vx: 185, vy: 240, vfe: 200, vno: 320, vne: 340 },
  starts: {
    air: { speed: 128, throttle: 0.45, agl: 1500, gearUp: true },
    final: { speed: 73, throttle: 0.42, flapIndex: 2, dist: 8000 },
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · R Spoiler · B Bremse · nur lange Pisten (z. B. FRA, MUC)',
};
