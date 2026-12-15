// Light four-seat piston helicopter (inspired by the classic light trainers):
// glass bubble cabin, two-blade main rotor on a mast, slim tail boom with a
// two-blade tail rotor, skids. Flown with collective (Space/Shift), cyclic
// (W/S/A/D) and pedals (Q/E); the physics lives in FlightModel.heliStep().
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity
// (right under the rotor mast).
import * as THREE from 'three';
import { paint, paintByNormal } from '../util/geo.js';
import { vcMat, add, box, beam, loft, ringFromHalf, uRingFromHalf } from './modelkit.js';

const D = Math.PI / 180;
const ROTOR_R = 5.0, ROTOR_Y = 1.98, TR_R = 0.74, TR_Z = 6.15, TR_Y = 1.0;
const SKID_Y = -0.58, SKID_X = 1.08;

const COL = { white: '#f3f2ee', dark: '#26292d', grey: '#9aa0a6', metal: '#b4b9be', seat: '#4b3c32', interior: '#5d6166', blade: '#2b2d30' };

export const HELI = {
  id: 'heli',
  name: 'Hubschrauber (Leichthubschrauber)',
  short: 'HELI',
  build: (o) => buildHeliModel(o),
  panel: 'heli',
  heli: {
    R: ROTOR_R,
    thrustMax: 1.4, // x weight at full collective (hover ~70 % without the assist)
    vsMax: 6, // m/s climb / sink commanded by the collective with the assist
    pitchMax: 24 * D, rollMax: 30 * D, yawRate: 70 * D,
    CdA: [4.5, 9, 1.7], // side, vertical (rotor disc), forward
  },
  mass: 1050,
  inertia: [1900, 1700, 900], // pitch, yaw, roll
  eye: [0.33, 0.83, -0.62],
  chaseDist: 15,
  pilot: { suit: '#2f4a64', helmet: '#d8d2c0' },
  lights: { left: [-0.72, 0.2, -1.2], right: [0.72, 0.2, -1.2], tail: [0, TR_Y + 0.25, TR_Z + 0.2], beacon: [0, 1.52, 0.6], strobes: false },
  // the fixed-wing parts of the flight model see an aircraft without wings
  aero: {
    S: 1, b: 10, c: 1,
    CL0: 0, CLa: 0, CLflap: 0, alphaStall: 80 * D, alphaStallNeg: 80 * D, flapStallReduce: 0,
    CD0: 0, CDflap: 0, k: 0, CDgear: 0,
    CYb: 0, CYdr: 0, Clb: 0, Clda: 0.01, Clp: 0, Clr: 0,
    Cm0: 0, Cma: 0, Cmde: 0.01, Cmq: 0, Cmflap: 0,
    Cnb: 0, Cnda: 0, Cndr: 0.01, Cnr: 0, Cnp: 0, stallWingDrop: 0,
    assistBankHold: 0, assistCnb: 0, assistPitchP: 0, assistPitchI: 0,
  },
  engine: { type: 'heli', maxPower: 180000, idleRpm: 0, staticRpm: 2700, maxRpm: 2700, rpmPerMs: 0, gphIdle: 4, gphRange: 12, tach: { green: [2550, 2750], red: 2780 } },
  fuel: { capacity: 48 },
  flaps: { positions: [0], labels: ['—'], speedDegPerSec: 1, none: true },
  gear: {
    retractable: false, skids: true, restHeight: -SKID_Y, maxImpact: 3.0, maxCompression: 0.25,
    wheels: [
      { name: 'lf', main: true, skid: true, pos: [-SKID_X, SKID_Y, -1.35], k: 40000, c: 6000, brake: true },
      { name: 'rf', main: true, skid: true, pos: [SKID_X, SKID_Y, -1.35], k: 40000, c: 6000, brake: true },
      { name: 'lr', main: true, skid: true, pos: [-SKID_X, SKID_Y, 0.95], k: 40000, c: 6000, brake: true },
      { name: 'rr', main: true, skid: true, pos: [SKID_X, SKID_Y, 0.95], k: 40000, c: 6000, brake: true },
    ],
  },
  crashPoints: [
    { pos: [-ROTOR_R, ROTOR_Y, 0], label: 'Rotorblatt (Propeller) hat den Boden berührt' },
    { pos: [ROTOR_R, ROTOR_Y, 0], label: 'Rotorblatt (Propeller) hat den Boden berührt' },
    { pos: [0, ROTOR_Y, -ROTOR_R], label: 'Rotorblatt (Propeller) hat den Boden berührt' },
    { pos: [0, ROTOR_Y, ROTOR_R], label: 'Rotorblatt (Propeller) hat den Boden berührt' },
    { pos: [0, -0.2, -2.2], label: 'Kanzel hat den Boden berührt' },
    { pos: [0, -0.22, -0.4], label: 'Bauchlandung' },
    { pos: [0, TR_Y - TR_R, TR_Z], label: 'Heckrotor hat den Boden berührt' },
    { pos: [0, 0.85, 5.2], label: 'Heck aufgesetzt', skid: true },
  ],
  vspeeds: { vs0: 20, vs1: 20, vr: 0, vx: 50, vy: 55, vfe: 0, vno: 110, vne: 130 },
  asi: { max: 140 },
  starts: {
    air: { speed: 25, throttle: 0.5, agl: 250 },
    final: { speed: 20, throttle: 0.42, flapIndex: 0, dist: 1200 },
  },
  efbFooter: 'Leertaste/Shift Kollektiv (50 % = Höhe halten) · W/S/A/D zyklisch · Q/E Pedale',
};

function halfEllipse(cy, hw, hh, n = 6) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI / 2 - (i / n) * Math.PI;
    out.push([i === 0 || i === n ? 0 : hw * Math.cos(a), cy + hh * Math.sin(a)]);
  }
  return out;
}
function halfBelow(cy, hw, hh, sill, n = 5) {
  const a0 = Math.asin(Math.max(-1, Math.min(1, (sill - cy) / hh)));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 - (i / n) * (a0 + Math.PI / 2);
    out.push([i === n ? 0 : hw * Math.cos(a), cy + hh * Math.sin(a)]);
  }
  return out;
}
function flip(g) {
  const p = g.attributes.position.array;
  for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
  g.attributes.position.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

export function buildHeliModel({ interior = true, livery = 0 } = {}) {
  const root = new THREE.Group();
  root.name = 'heli';
  const parts = {};
  const accent = ['#c0392b', '#1f4e8c', '#e0a21c', '#2e8b57'][livery % 4];
  const SILL = 0.45;

  // ---------------- cabin: open tub + glass bubble ----------------
  const st = [[-2.2, 0.35, 0.25, 0.35], [-1.85, 0.4, 0.6, 0.65], [-1.15, 0.5, 0.72, 0.75], [-0.35, 0.55, 0.72, 0.8], [0.45, 0.6, 0.65, 0.75]];
  const tub = loft(st.map(([z, cy, hw, hh]) => uRingFromHalf(halfBelow(cy, hw, hh, SILL), z)), { closed: false });
  add(root, paint(tub, accent), vcMat);
  const tubIn = flip(loft(st.map(([z, cy, hw, hh]) => uRingFromHalf(halfBelow(cy, hw - 0.025, hh - 0.025, SILL - 0.004), z)), { closed: false }));
  add(root, paint(tubIn, COL.interior), vcMat);
  // nose cap & rear bulkhead of the tub
  add(root, paint(loft([ringFromHalf(halfEllipse(0.35, 0.25, 0.35), -2.2), ringFromHalf(halfEllipse(0.33, 0.04, 0.06), -2.26)], { capEnd: true }), accent), vcMat);
  // cabin floor
  box(root, 1.2, 0.04, 2.3, COL.dark, 0, -0.17, -0.85);
  // canopy arches: glass in front, painted roof/rear
  const arch = ([z, , hw], h) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI - (i / 10) * Math.PI; pts.push([hw * Math.cos(a), SILL + h * Math.sin(a), z]); }
    return pts;
  };
  const H = [0.12, 0.55, 0.82, 0.86, 0.72];
  const glassGeo = loft(st.slice(0, 4).map((s, i) => arch(s, H[i])), { closed: false });
  const glass = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({ color: '#9fc6e0', transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }));
  glass.renderOrder = 6;
  glass.userData.noBake = true;
  root.add(glass);
  const roof = loft([arch(st[3], H[3]), arch(st[4], H[4])], { closed: false });
  add(root, paint(roof, COL.white), vcMat);
  add(root, paint(flip(loft([arch(st[3], H[3] - 0.02), arch(st[4], H[4] - 0.02)], { closed: false })), COL.interior), vcMat);
  // door frames / canopy bows
  for (const i of [1, 3]) {
    const r = arch(st[i], H[i]);
    for (let k = 0; k < r.length - 1; k++) {
      const a = new THREE.Vector3(...r[k]), b = new THREE.Vector3(...r[k + 1]);
      const m = add(root, new THREE.BoxGeometry(0.035, 0.035, a.distanceTo(b) + 0.03), COL.dark, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(a, b, new THREE.Vector3(0, 0, 1)));
    }
  }
  // roof spine under the mast
  box(root, 0.36, 0.08, 1.3, COL.white, 0, 1.33, 0.0);

  // ---------------- engine bay, tail boom, tail ----------------
  const rear = [[0.45, 0.78, 0.6, 0.65], [1.1, 0.84, 0.5, 0.55], [1.7, 0.9, 0.28, 0.3], [3.5, 0.97, 0.13, 0.14], [TR_Z + 0.1, 1.02, 0.07, 0.08]];
  const rearGeo = loft(rear.map(([z, cy, hw, hh]) => ringFromHalf(halfEllipse(cy, hw, hh), z)), { capStart: true, capEnd: true });
  add(root, paintByNormal(rearGeo, (n) => (n.z < -0.9 ? COL.interior : COL.white)), vcMat);
  for (const s of [-1, 1]) {
    box(root, 0.01, 0.25, 0.4, COL.dark, s * 0.56, 0.85, 0.9); // engine vents
    box(root, 0.006, 0.06, 2.6, accent, s * 0.2, 0.92, 2.6, 0, -s * 0.07, 0.02 * s);
  }
  // vertical fin (up and down) and horizontal stabiliser
  add(root, paint(new THREE.BoxGeometry(0.05, 1.1, 0.45).translate(0, 0, 0), accent), vcMat).position.set(0, TR_Y + 0.05, TR_Z - 0.15);
  root.children[root.children.length - 1].rotation.x = -0.35;
  box(root, 1.1, 0.04, 0.32, COL.white, 0, 0.95, 5.2);
  // tail rotor gearbox
  add(root, new THREE.CylinderGeometry(0.09, 0.09, 0.2, 8).rotateZ(Math.PI / 2), COL.grey, -0.12, TR_Y, TR_Z);
  // tail rotor (left side)
  const tr = new THREE.Group();
  tr.position.set(-0.26, TR_Y, TR_Z);
  root.add(tr);
  const trBlades = new THREE.Group();
  tr.add(trBlades);
  box(trBlades, 0.02, TR_R * 2, 0.1, COL.blade, 0, 0, 0);
  box(trBlades, 0.022, 0.12, 0.102, '#e8e8e8', 0, TR_R - 0.06, 0);
  box(trBlades, 0.022, 0.12, 0.102, '#e8e8e8', 0, -TR_R + 0.06, 0);
  const discMat = new THREE.MeshBasicMaterial({ color: '#1e1e1e', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const trDisc = new THREE.Mesh(new THREE.CircleGeometry(TR_R, 20).rotateY(Math.PI / 2), discMat);
  trDisc.renderOrder = 10; trDisc.userData.noBake = true;
  tr.add(trDisc);

  // ---------------- mast & main rotor ----------------
  add(root, new THREE.CylinderGeometry(0.07, 0.1, ROTOR_Y - 1.36, 8), COL.metal, 0, (ROTOR_Y + 1.36) / 2, 0);
  add(root, new THREE.CylinderGeometry(0.2, 0.26, 0.18, 10), COL.white, 0, 1.43, 0); // mast fairing
  const rotor = new THREE.Group();
  rotor.position.set(0, ROTOR_Y, 0);
  root.add(rotor);
  add(rotor, new THREE.CylinderGeometry(0.1, 0.1, 0.12, 10), COL.grey, 0, 0, 0);
  const blades = new THREE.Group();
  rotor.add(blades);
  for (const s of [-1, 1]) {
    box(blades, ROTOR_R - 0.15, 0.04, 0.26, COL.blade, s * (ROTOR_R / 2 + 0.07), 0, 0, s * 0.02, 0, 0);
    box(blades, 0.22, 0.042, 0.262, '#e8e8e8', s * (ROTOR_R - 0.18), 0, 0);
  }
  const disc = new THREE.Mesh(new THREE.RingGeometry(0.15, ROTOR_R, 40, 1).rotateX(-Math.PI / 2), discMat);
  disc.renderOrder = 10; disc.userData.noBake = true;
  rotor.add(disc);

  // ---------------- skids ----------------
  for (const s of [-1, 1]) {
    const x = s * SKID_X;
    add(root, new THREE.CylinderGeometry(0.04, 0.04, 2.6, 6).rotateX(Math.PI / 2), COL.metal, x, SKID_Y + 0.04, -0.15);
    beam(root, [x, SKID_Y + 0.04, -1.45], [x, SKID_Y + 0.3, -1.85], 0.07, 0.07, COL.metal);
    for (const z of [-0.95, 0.65]) beam(root, [x, SKID_Y + 0.04, z], [s * 0.45, -0.12, z], 0.06, 0.06, COL.metal);
  }
  for (const z of [-0.95, 0.65]) box(root, 0.95, 0.05, 0.05, COL.metal, 0, -0.12, z);

  // dummy fixed-wing surfaces (the player animates these on every aircraft)
  for (const k of ['aileronL', 'aileronR', 'elevator', 'rudder']) { parts[k] = new THREE.Group(); root.add(parts[k]); }

  // ---------------- cockpit ----------------
  if (interior) {
    const cp = new THREE.Group();
    cp.name = 'cockpit';
    cp.userData.noBake = true;
    root.add(cp);
    parts.cockpit = cp;
    for (const x of [-0.33, 0.33]) {
      box(cp, 0.5, 0.1, 0.5, COL.seat, x, 0.08, -0.35);
      box(cp, 0.5, 0.7, 0.1, COL.seat, x, 0.45, -0.07, 0.12, 0, 0);
    }
    // centre instrument tower and console
    box(cp, 0.62, 0.34, 0.08, COL.dark, 0, 0.5, -1.55, -0.35, 0, 0);
    box(cp, 0.3, 0.5, 0.5, COL.dark, 0, 0.0, -1.35);
    box(cp, 0.62, 0.05, 0.25, COL.dark, 0, 0.69, -1.66);
    // cyclic (one centre T-bar like the light trainers)
    const cyc = new THREE.Group();
    cyc.position.set(0, -0.12, -0.92);
    cp.add(cyc);
    add(cyc, new THREE.CylinderGeometry(0.018, 0.022, 0.55, 6), COL.dark, 0, 0.27, 0);
    beam(cyc, [0, 0.53, 0], [0.33, 0.6, 0.18], 0.025, 0.025, COL.dark);
    add(cyc, new THREE.CylinderGeometry(0.022, 0.022, 0.12, 8).rotateZ(Math.PI / 2), '#111', 0.33, 0.6, 0.18);
    parts.cyclic = cyc;
    // collective lever at the pilot's left hand
    const col = new THREE.Group();
    col.position.set(0.05, 0.05, -0.55);
    cp.add(col);
    add(col, new THREE.CylinderGeometry(0.018, 0.018, 0.5, 6).rotateX(Math.PI / 2), COL.metal, 0, 0, -0.22);
    add(col, new THREE.CylinderGeometry(0.026, 0.026, 0.12, 8).rotateX(Math.PI / 2), '#111', 0, 0, -0.42);
    parts.collective = col;
    parts.pedals = [];
    for (const [x, side] of [[0.22, -1], [0.44, 1]]) {
      const pg = new THREE.Group();
      pg.position.set(x, -0.1, -1.6);
      cp.add(pg);
      box(pg, 0.09, 0.13, 0.025, COL.metal, 0, 0, 0, -0.6, 0, 0);
      parts.pedals.push({ group: pg, side, z0: -1.6 });
    }
  }

  // ---------------- animation ----------------
  let ang = 0, tang = 0;
  parts.animate = (fm, c, dt) => {
    const k = fm.rotor ?? 0;
    ang += k * 2 * Math.PI * dt * (k > 0.6 ? 1.3 : 6) ;
    tang += k * 2 * Math.PI * dt * 7;
    blades.rotation.y = ang;
    trBlades.rotation.x = tang;
    const spin = Math.max(0, Math.min(1, (k - 0.35) / 0.4));
    const outside = fm._view === 'chase';
    discMat.opacity = spin * (outside ? 0.22 : 0.05);
    blades.visible = spin < 0.9;
    trBlades.visible = spin < 0.9;
    // the rotor disc tilts with the cyclic
    rotor.rotation.x = -(fm.heliCyc?.[0] || 0) * 0.08;
    rotor.rotation.z = -(fm.heliCyc?.[1] || 0) * 0.08;
    if (parts.cyclic) {
      parts.cyclic.rotation.x = -c.elevator * 0.2;
      parts.cyclic.rotation.z = -c.aileron * 0.2;
      parts.collective.rotation.x = (fm.heliColl ?? c.throttle) * 0.45;
      for (const pd of parts.pedals) pd.group.position.z = pd.z0 - c.rudder * pd.side * 0.04;
    }
  };

  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, parts };
}
