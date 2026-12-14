// Airliner inspired by the Airbus A320neo: twin high-bypass turbofans,
// fly-by-wire (normal law: bank protection, load-factor limits), retractable
// gear, flaps, ground spoilers and a glass cockpit with two crew seats.
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import { buildAirliner, airlinerGeometrySpec } from './airliner.js';

const D = Math.PI / 180;

/** geometry (see airliner.js) */
export const A320_TYPE = {
  hull: {
    body: { rx: 1.98, ry: 2.07, y0: 0 },
    // side profile of the nose: z, crown, keel, half width
    nose: [
      [-15.6, -0.52, -0.64, 0.05], [-15.45, -0.12, -0.98, 0.45], [-15.2, 0.18, -1.3, 0.78], [-14.9, 0.42, -1.55, 1.08],
      [-14.55, 0.72, -1.74, 1.34], [-14.2, 1.05, -1.86, 1.54], [-13.85, 1.38, -1.94, 1.68], [-13.5, 1.64, -2.0, 1.79],
      [-13.1, 1.84, -2.04, 1.87], [-12.6, 1.97, -2.06, 1.93], [-12.0, 2.04, -2.07, 1.97], [-11.2, 2.07, -2.07, 1.98],
    ],
    cylEnd: 9.0,
    doors: [
      { z0: -10.5, z1: -9.7, y0: -0.55, y1: 1.3 }, { z0: 8.0, z1: 8.8, y0: -0.55, y1: 1.3 },
      { z0: 1.55, z1: 2.05, y0: 0.0, y1: 0.95 }, { z0: 2.3, z1: 2.8, y0: 0.0, y1: 0.95 },
    ],
    rows: [{ y: 0.5, z0: -9.15, z1: 7.6, step: 0.53, skip: [[1.35, 3.0]], h: 0.27, w: 0.19 }],
    stripes: [{ y0: -0.02, y1: 0.08, z0: -13.5, z1: 12.5, color: '#1f4e9e' }],
  },
  cockpit: { k: 1, y: 0.92, z: -12.9 },
  wing: {
    y: -1.25, dihedral: 5.5, flapFrac: 0.24, flapStart: 1.9,
    root: { s: 1.2, le: -3.6, te: 3.05, t: 0.75 }, kink: { s: 6.2, le: -1.4, te: 2.7, t: 0.55 }, tip: { s: 16.9, le: 4.05, te: 5.6, t: 0.18 },
    winglet: { h: 2.4, cant: 10, sweep: 1.95 },
  },
  fairing: { w: 3.4, h: 0.7, d: 9.0, y: -1.9, z: 0.2 },
  engines: [-1, 1].map((s) => ({ x: s * 5.75, y: -2.13, z: -4.0, r: 1.2, len: 4.3, pylonH: 0.75 })),
  hstab: { y: 0.55, dihedral: 6, root: { s: 1.4, le: 15.9, te: 19.4, t: 0.32 }, tip: { s: 6.25, le: 19.0, te: 20.5, t: 0.1 } },
  fin: { y: 1.35, root: { le: 13.6, te: 20.6, t: 0.4 }, tip: { h: 6.1, le: 18.6, te: 21.1, t: 0.14 } },
  gear: {
    nose: { y: -1.95, z: -11.1, len: 1.42, r: 0.38, w: 0.26, dx: 0.24 },
    mains: [-1, 1].map((s) => ({ x: s * 3.8, y: -1.1, z: 1.5, len: 2.07, r: 0.58, w: 0.4, bogie: 'twin', retract: 'in' })),
  },
  livery: { tail: '#1f4e9e', stripe: '#3d7fd6', band: '#1f4e9e', winglet: '#1f4e9e' },
};

export const A320 = {
  id: 'a320',
  name: 'Airbus A320neo',
  short: 'A320NEO',
  build: (o) => buildAirliner(A320_TYPE, o),
  panel: 'airbus',
  mass: 58000, // with half the fuel (starts with full tanks, ~63 t)
  inertia: [3100000, 4400000, 1500000], // pitch, yaw, roll
  maneuver: { q: 25 * D, p: 60 * D, r: 25 * D, authority: 1.5, minAcc: 0.6 },
  chaseDist: 60,
  pilot: { suit: '#24324a', helmet: '#2e2219' },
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
    type: 'jet', count: 2, idleN: 22, milAt: 1.0, spoolUp: 4.5, spoolDown: 3.0,
    idleThrust: 9000, milThrust: 240000, abThrust: 240000, // two engines, no afterburner
    machLapse: [-0.5, 0.25], // high-bypass fans lose thrust with speed
    gphIdle: 180, gphMil: 1900, gphAb: 0,
  },
  fuel: { capacity: 4000 },
  flaps: { positions: [0, 20, 35], labels: ['FLIEGEN', 'ABHEBEN', 'LANDEN'], speedDegPerSec: 3 },
  ...airlinerGeometrySpec(A320_TYPE, { noseK: 600000, noseC: 90000, mainK: 2400000, mainC: 350000 }),
  vspeeds: { vs0: 116, vs1: 140, vr: 145, vx: 180, vy: 250, vfe: 200, vno: 320, vne: 350 },
  starts: {
    air: { speed: 124, throttle: 0.42, agl: 1200, gearUp: true }, // m/s (~240 kt)
    final: { speed: 73, throttle: 0.38, flapIndex: 2, dist: 7000 }, // m/s (~142 kt)
  },
  efbFooter: 'Schub: Leertaste/Shift · F Klappen · G Fahrwerk · B Bremse · Bodenspoiler automatisch',
};

