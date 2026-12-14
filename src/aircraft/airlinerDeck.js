// Flight-deck details for the airliners: every switch, knob, lever and panel
// that is not animated is merged into two meshes (lit = unlit indicator
// lights and small screens, plain = everything else), so a busy cockpit
// costs only a couple of draw calls.
//
// Base units (A320 size, scaled by cockpit.k): x right, y up, z forward is
// negative. Captain's eye at (-0.55, 0.92, -12.9); main panel face at
// z -13.70; glareshield rear face at z -13.68; pedestal z -13.70 .. -12.55.
import * as THREE from 'three';
import { Merger, canvasTexture } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';

const V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1);
function frame(x, y, z, rx = 0, ry = 0, rz = 0) {
  return new THREE.Matrix4().compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), ONE);
}

/**
 * Plate: a local frame on a surface. u = right, v = up along the surface,
 * w = out of the surface (toward the pilot).
 */
class Plate {
  constructor(mg, F) { this.mg = mg; this.F = F; }
  put(geo, color, u, v, w = 0, rx = 0, ry = 0, rz = 0) {
    this.mg.add(geo, color, this.F.clone().multiply(frame(u, v, w, rx, ry, rz)));
    return this;
  }
  /** box lying on the surface: depth d sticks out of it */
  box(wid, hgt, d, color, u, v, w0 = 0) { return this.put(new THREE.BoxGeometry(wid, hgt, d), color, u, v, w0 + d / 2); }
  /** round knob sticking out of the surface */
  knob(r, d, color, u, v, w0 = 0, seg = 10) { return this.put(new THREE.CylinderGeometry(r, r * 1.08, d, seg), color, u, v, w0 + d / 2, Math.PI / 2); }
}

const COL = {
  key: '#c9ccd0', keyDark: '#2b2f34', knob: '#1d2024', knobCap: '#3a3f45', bezel: '#17191c', plate: '#3d434a',
  white: '#e9ecef', red: '#b8231d', guard: '#c8312a', yellow: '#d6b21b', metal: '#a8adb2', cb: '#16181a',
  litWhite: '#f2f4f2', litAmber: '#ffae2b', litGreen: '#45ff7a', litBlue: '#47b8ff', litRed: '#ff3d2e', amberDim: '#7a4a10', dark: '#0b0d10',
};

function mcduTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 200;
  const g = c.getContext('2d');
  g.fillStyle = '#05080a'; g.fillRect(0, 0, 256, 200);
  g.font = 'bold 15px monospace';
  const line = (t, x, y, col, al = 'left') => { g.fillStyle = col; g.textAlign = al; g.fillText(t, x, y); };
  line('INIT', 128, 20, '#fff', 'center');
  line('CO RTE', 8, 42, '#fff'); line('FROM/TO', 248, 42, '#fff', 'right');
  line('[ ]', 8, 58, '#ff9d2b'); line('EDDF/EDDM', 248, 58, '#47b8ff', 'right');
  line('ALTN/CO RTE', 8, 80, '#fff'); line('FLT NBR', 248, 80, '#fff', 'right');
  line('NONE', 8, 96, '#47b8ff'); line('FAP 123', 248, 96, '#47b8ff', 'right');
  line('COST INDEX', 8, 118, '#fff'); line('ALIGN IRS>', 248, 134, '#fff', 'right');
  line('30', 8, 134, '#47b8ff');
  line('CRZ FL/TEMP', 8, 156, '#fff'); line('TROPO', 248, 156, '#fff', 'right');
  line('FL360/-53°', 8, 172, '#47b8ff'); line('36090', 248, 172, '#47b8ff', 'right');
  return canvasTexture(c);
}

/**
 * @param cp    cockpit group (base units)
 * @param T     airliner type (T.yoke = Boeing style)
 * @param room  { hw(y, z), ceil(x, z), FY, panel }
 */
export function buildDeck(cp, T, room) {
  const mg = new Merger(); // lambert
  const lit = new Merger(); // unlit (lights)
  const rand = mulberry32(T.yoke ? 747 : 320);
  const { hw, ceil, FY } = room;
  const boeing = !!T.yoke;
  const nEng = T.engines.length;

  // ------------------------------------------------ main instrument panel
  const P = new Plate(mg, frame(0, 0, -13.70));
  const PL = new Plate(lit, frame(0, 0, -13.70));
  // display bezels (frames around the screens, never in front of them)
  const S = 0.21, B = 0.014;
  for (const [x, y] of [[-0.8, 0.43], [-0.555, 0.43], [0, 0.43], [0, 0.195], [0.555, 0.43], [0.8, 0.43]]) {
    P.box(S + 2 * B, B, 0.012, COL.bezel, x, y + S / 2 + B / 2);
    P.box(S + 2 * B, B, 0.012, COL.bezel, x, y - S / 2 - B / 2);
    P.box(B, S, 0.012, COL.bezel, x - S / 2 - B / 2, y);
    P.box(B, S, 0.012, COL.bezel, x + S / 2 + B / 2, y);
    // brightness knob and a small button under each outer screen
    if (x === 0) continue;
    P.knob(0.011, 0.014, COL.knob, x + S / 2 - 0.01, y - S / 2 - 0.035);
    P.box(0.03, 0.016, 0.01, COL.keyDark, x - S / 2 + 0.03, y - S / 2 - 0.035);
  }
  // standby instrument (ISIS) and clock left of the centre screens
  P.box(0.1, 0.1, 0.025, COL.bezel, -0.28, 0.46);
  PL.box(0.075, 0.034, 0.003, '#2f7fd8', -0.28, 0.475, 0.025);
  PL.box(0.075, 0.034, 0.003, '#8a5a2c', -0.28, 0.44, 0.025);
  PL.box(0.05, 0.004, 0.0035, '#ffd23a', -0.28, 0.458, 0.025);
  for (const dx of [-0.035, 0.035]) P.knob(0.008, 0.01, COL.knob, -0.28 + dx, 0.398);
  P.knob(0.04, 0.018, COL.bezel, -0.28, 0.3, 0, 16);
  P.knob(0.033, 0.004, '#e8e8e2', -0.28, 0.3, 0.018, 16);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    P.box(0.003, 0.008, 0.002, '#222', -0.28 + Math.sin(a) * 0.027, 0.3 + Math.cos(a) * 0.027, 0.022);
  }
  P.box(0.003, 0.025, 0.002, '#111', -0.28, 0.312, 0.024);
  P.box(0.018, 0.003, 0.002, '#111', -0.271, 0.3, 0.024);
  // terrain / weather buttons
  for (let i = 0; i < 3; i++) { P.box(0.032, 0.028, 0.012, COL.keyDark, -0.33 + i * 0.05, 0.19); PL.box(0.02, 0.005, 0.002, i ? COL.litWhite : COL.litBlue, -0.33 + i * 0.05, 0.18, 0.012); }
  // landing gear indicator, autobrake, brake pressure gauge right of the centre screens
  P.box(0.13, 0.05, 0.008, COL.plate, 0.22, 0.48);
  for (const dx of [-0.04, 0, 0.04]) for (const dy of [0.012, -0.012]) {
    const t = new THREE.CylinderGeometry(0.009, 0.009, 0.003, 3);
    PL.put(t, dy > 0 ? COL.litGreen : '#1d4a28', 0.22 + dx, 0.48 + dy, 0.01, Math.PI / 2, 0, 0);
  }
  for (let i = 0; i < 3; i++) {
    P.box(0.04, 0.032, 0.014, COL.keyDark, 0.2, 0.38 - i * 0.045);
    PL.box(0.026, 0.006, 0.002, i === 1 ? COL.litBlue : '#1c3c55', 0.2, 0.386 - i * 0.045, 0.014);
    PL.box(0.026, 0.006, 0.002, '#1d4a28', 0.2, 0.374 - i * 0.045, 0.014);
  }
  P.knob(0.04, 0.016, COL.bezel, 0.3, 0.3, 0, 16);
  P.knob(0.034, 0.004, '#101214', 0.3, 0.3, 0.016, 16);
  for (const [dx, dy] of [[-0.012, -0.008], [0.012, -0.008], [0, 0.014]]) P.box(0.002, 0.018, 0.002, COL.white, 0.3 + dx, 0.3 + dy, 0.021);
  // A/SKID & N/W STRG switch, gear lever gate
  P.box(0.03, 0.05, 0.01, COL.plate, 0.38, 0.38);
  P.put(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 6), COL.metal, 0.38, 0.39, 0.02, Math.PI / 2 - 0.4);
  P.box(0.06, 0.16, 0.012, COL.plate, 0.33, 0.17);
  P.box(0.012, 0.13, 0.016, COL.bezel, 0.33, 0.17);
  // knob rows below captain's and F/O's screens
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x = s * (0.58 + i * 0.07);
      P.knob(0.014, 0.016, COL.knob, x, 0.24);
      P.box(0.004, 0.012, 0.003, COL.white, x, 0.247, 0.016);
    }
    P.box(0.34, 0.07, 0.006, COL.plate, s * 0.72, 0.14);
    for (let i = 0; i < 6; i++) {
      P.box(0.035, 0.03, 0.012, COL.keyDark, s * (0.59 + i * 0.052), 0.14, 0.006);
      PL.box(0.022, 0.005, 0.002, i % 3 === 0 ? COL.litWhite : '#3b3f45', s * (0.59 + i * 0.052), 0.133, 0.018);
    }
    // loudspeaker grille and console/floor light knobs on the knee panel
    for (let i = 0; i < 6; i++) P.box(0.08, 0.004, 0.004, '#202327', s * 0.95, 0.02 + i * 0.01);
    P.knob(0.016, 0.018, COL.knob, s * 0.82, 0.05);
    P.knob(0.016, 0.018, COL.knob, s * 0.72, 0.05);
    // pull-out table (Airbus) / clip board (Boeing)
    if (!boeing) {
      mg.box(0.44, 0.014, 0.3, '#4a5058', s * 0.55, -0.06, -13.54);
      mg.box(0.12, 0.01, 0.02, COL.metal, s * 0.55, -0.06, -13.395);
    }
  }

  // ------------------------------------------------ glareshield (FCU face at z -13.68)
  const G = new Plate(mg, frame(0, 0, -13.68));
  const GL = new Plate(lit, frame(0, 0, -13.68));
  for (const s of [-1, 1]) {
    // EFIS control panel
    const cx = s * 0.63;
    G.box(0.33, 0.058, 0.006, COL.plate, cx, 0.615);
    G.knob(0.017, 0.016, COL.knob, cx - s * 0.12, 0.616, 0.006, 12); // baro
    G.knob(0.011, 0.01, COL.knobCap, cx - s * 0.12, 0.616, 0.022, 12);
    GL.box(0.04, 0.012, 0.002, COL.amberDim, cx - s * 0.12, 0.641, 0.006);
    for (let i = 0; i < 5; i++) {
      G.box(0.026, 0.02, 0.01, COL.keyDark, cx - s * 0.06 + s * i * 0.032, 0.626, 0.006);
      GL.box(0.016, 0.004, 0.002, i === 2 ? COL.litGreen : '#21452c', cx - s * 0.06 + s * i * 0.032, 0.631, 0.016);
    }
    for (let i = 0; i < 2; i++) { G.box(0.03, 0.018, 0.01, COL.keyDark, cx - s * 0.05 + s * i * 0.045, 0.597, 0.006); GL.box(0.018, 0.004, 0.002, COL.litGreen, cx - s * 0.05 + s * i * 0.045, 0.6, 0.016); }
    G.knob(0.016, 0.016, COL.knob, cx + s * 0.1, 0.606, 0.006, 8); // ND mode
    G.knob(0.016, 0.016, COL.knob, cx + s * 0.142, 0.606, 0.006, 8); // ND range
    // master warning / caution, chrono
    const mx = s * 0.95;
    G.box(0.11, 0.058, 0.006, COL.plate, mx, 0.615);
    G.box(0.034, 0.034, 0.014, COL.dark, mx - 0.025, 0.618, 0.006);
    G.box(0.034, 0.034, 0.014, COL.dark, mx + 0.025, 0.618, 0.006);
    GL.box(0.026, 0.026, 0.002, '#6e1612', mx - 0.025, 0.618, 0.02);
    GL.box(0.026, 0.026, 0.002, '#6e4a0f', mx + 0.025, 0.618, 0.02);
    G.box(0.024, 0.012, 0.01, COL.keyDark, mx, 0.593, 0.006);
  }
  // rubber lip along the glareshield edge
  mg.addAt(new THREE.CylinderGeometry(0.009, 0.009, 2.2, 8), '#15171a', 0, 0.665, -13.68, 0, 0, Math.PI / 2);

  // ------------------------------------------------ pedestal
  // MCDUs on the sloped front part (face up and toward the pilots)
  const tilt = -0.9;
  const mcduTex = mcduTexture();
  for (const s of [-1, 1]) {
    const M = new Plate(mg, frame(s * 0.112, 0.17, -13.46, tilt));
    const ML = new Plate(lit, frame(s * 0.112, 0.17, -13.46, tilt));
    M.box(0.2, 0.27, 0.03, '#33383e', 0, 0, -0.03);
    M.box(0.15, 0.115, 0.004, COL.bezel, 0, 0.065, 0);
    if (mcduTex) {
      const geo = new THREE.PlaneGeometry(0.13, 0.1);
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: mcduTex }));
      m.applyMatrix4(frame(s * 0.112, 0.17, -13.46, tilt).multiply(frame(0, 0.065, 0.0045)));
      m.name = 'mcdu';
      cp.add(m);
    }
    for (let r = 0; r < 6; r++) for (const side of [-1, 1]) M.box(0.016, 0.01, 0.006, COL.key, side * 0.088, 0.106 - r * 0.0165, 0);
    // keyboard: function keys, letters, numbers
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 6; c++) {
        if (r < 2 && c > 4) continue;
        const dark = r < 2;
        M.box(dark ? 0.026 : 0.02, 0.012, 0.006, dark ? '#55595e' : COL.key, -0.075 + c * (dark ? 0.03 : 0.03), -0.0 - r * 0.016, 0);
      }
    }
    ML.box(0.01, 0.004, 0.002, COL.amberDim, -0.088, -0.128, 0.004);
  }
  // ECAM control panel
  mg.box(0.42, 0.012, 0.075, COL.plate, 0, 0.026, -13.255);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) {
    mg.box(0.032, 0.012, 0.024, COL.keyDark, -0.17 + c * 0.048, 0.034, -13.272 + r * 0.035);
    lit.box(0.02, 0.002, 0.005, r === 0 && c === 2 ? COL.litWhite : '#383c42', -0.17 + c * 0.048, 0.041, -13.274 + r * 0.035);
  }
  // thrust quadrant gates with detents
  const qx = nEng === 4 ? 0.165 : 0.105;
  for (const s of [-1, 1]) {
    mg.box(0.014, 0.1, 0.24, '#25292e', s * qx, 0.07, -13.11);
    for (const [k, col] of [[0, '#ffffff'], [1, '#ffffff'], [2, '#ffffff'], [3, '#d22']]) {
      const a = -0.45 + k * 0.3;
      mg.box(0.016, 0.004, 0.012, col, s * qx, 0.02 + 0.19 * Math.cos(a), -13.12 - 0.19 * Math.sin(a));
    }
  }
  mg.box(qx * 2, 0.01, 0.24, '#202327', 0, 0.025, -13.11);
  // speed brake lever (left) and its gate, flap gate (right)
  mg.box(0.012, 0.06, 0.2, '#25292e', -0.215, 0.05, -13.03);
  mg.addAt(new THREE.CylinderGeometry(0.006, 0.006, 0.13, 6), '#2a2d31', -0.19, 0.08, -13.07, -0.35);
  mg.box(0.05, 0.025, 0.035, '#9da3aa', -0.19, 0.142, -13.093);
  mg.box(0.012, 0.06, 0.24, '#25292e', 0.225, 0.05, -12.95);
  for (let i = 0; i < 5; i++) mg.box(0.02, 0.003, 0.008, COL.white, 0.235, 0.082, -12.95 - i * 0.04 + 0.08);
  // engine master / fuel control switches
  mg.box(0.3, 0.012, 0.09, COL.plate, 0, 0.026, -12.85);
  const engX = nEng === 4 ? [-0.09, -0.03, 0.03, 0.09] : [-0.05, 0.05];
  for (const x of engX) {
    mg.addAt(new THREE.CylinderGeometry(0.018, 0.018, 0.006, 12), COL.red, x, 0.035, -12.85);
    mg.addAt(new THREE.CylinderGeometry(0.007, 0.007, 0.04, 8), '#1a1c1f', x, 0.055, -12.85);
    mg.box(0.016, 0.022, 0.03, '#1a1c1f', x, 0.08, -12.85);
    lit.box(0.014, 0.002, 0.004, COL.litWhite, x, 0.0915, -12.85);
  }
  mg.addAt(new THREE.CylinderGeometry(0.02, 0.022, 0.02, 10), COL.knob, nEng === 4 ? 0.13 : 0.11, 0.04, -12.82); // engine mode
  // radio panels (RMP) and transponder, parking brake, rudder trim
  for (const s of [-1, 1]) {
    const R = new Plate(mg, frame(s * 0.115, 0.022, -12.7, -Math.PI / 2));
    const RL = new Plate(lit, frame(s * 0.115, 0.022, -12.7, -Math.PI / 2));
    R.box(0.21, 0.13, 0.008, COL.plate, 0, 0);
    for (const dx of [-0.05, 0.05]) {
      R.box(0.075, 0.025, 0.004, COL.dark, dx, 0.04, 0.008);
      RL.box(0.066, 0.016, 0.002, COL.litAmber, dx, 0.04, 0.012);
    }
    R.box(0.014, 0.025, 0.012, COL.keyDark, 0, 0.04, 0.008);
    for (let i = 0; i < 6; i++) R.box(0.024, 0.018, 0.01, COL.keyDark, -0.075 + i * 0.03, -0.005, 0.008);
    for (let i = 0; i < 6; i++) R.box(0.024, 0.018, 0.01, COL.keyDark, -0.075 + i * 0.03, -0.03, 0.008);
    R.knob(0.019, 0.016, COL.knob, 0.07, -0.045, 0.008, 12);
    R.knob(0.012, 0.012, COL.knobCap, 0.07, -0.045, 0.024, 12);
  }
  mg.box(0.42, 0.01, 0.1, COL.plate, 0, 0.025, -12.6);
  lit.box(0.08, 0.002, 0.022, COL.litAmber, -0.12, 0.031, -12.61);
  mg.addAt(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 10), COL.knob, -0.03, 0.04, -12.6);
  mg.box(0.07, 0.02, 0.03, '#c8ccd0', 0.06, 0.042, -12.6); // parking brake handle
  mg.addAt(new THREE.CylinderGeometry(0.02, 0.02, 0.018, 12), COL.knob, 0.15, 0.04, -12.6); // rudder trim
  // cup holders at the pedestal end
  for (const s of [-1, 1]) mg.addAt(new THREE.CylinderGeometry(0.035, 0.03, 0.02, 12, 1, true), '#222', s * 0.17, 0.035, -12.53);

  // ------------------------------------------------ side consoles
  const CY = 0.06;
  for (const s of [-1, 1]) {
    const x = s * 1.02;
    // nose wheel tiller
    mg.addAt(new THREE.CylinderGeometry(0.02, 0.025, 0.03, 10), COL.knob, x, CY + 0.015, -13.42);
    mg.addAt(new THREE.CylinderGeometry(0.065, 0.065, 0.014, 16), '#202326', x, CY + 0.04, -13.42, 0.25);
    mg.addAt(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 6), '#cfd2d5', x + s * 0.045, CY + 0.065, -13.42);
    if (!boeing) {
      // sidestick armrest and console panels
      mg.box(0.1, 0.05, 0.26, '#2d3238', x, CY + 0.045, -12.85);
      mg.box(0.08, 0.012, 0.22, '#3f464e', x, CY + 0.076, -12.85);
    }
    // oxygen mask box, headset hook, side console plates with knobs
    mg.box(0.16, 0.08, 0.13, '#d8d4c8', x, CY + 0.04, -12.45);
    lit.box(0.06, 0.003, 0.02, COL.litWhite, x, CY + 0.081, -12.48);
    mg.box(0.14, 0.008, 0.18, COL.plate, x, CY + 0.004, -12.65);
    for (let i = 0; i < 3; i++) mg.addAt(new THREE.CylinderGeometry(0.012, 0.012, 0.014, 8), COL.knob, x - s * 0.03 + s * i * 0.03, CY + 0.015, -12.65);
    // wall: window crank, air outlet, flashlight
    const wy = 0.32, wz = -13.05;
    const wx = s * (hw(wy, wz) - 0.012);
    mg.addAt(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12), '#2a2d31', wx, wy, wz, 0, 0, Math.PI / 2);
    mg.box(0.02, 0.02, 0.1, COL.metal, wx - s * 0.02, wy, wz + 0.04);
    const ay = 0.55, az = -12.6, ax = s * (hw(ay, az) - 0.015);
    mg.addAt(new THREE.CylinderGeometry(0.03, 0.035, 0.03, 12), '#1f2225', ax, ay, az, 0, 0, Math.PI / 2);
    mg.addAt(new THREE.CylinderGeometry(0.014, 0.014, 0.018, 10), '#555a60', ax - s * 0.018, ay, az, 0, 0, Math.PI / 2);
    const fy = 0.2, fz = -12.35, fx = s * (hw(fy, fz) - 0.03);
    mg.addAt(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), '#151719', fx, fy, fz, Math.PI / 2);
  }

  // ------------------------------------------------ overhead panel
  {
    const top = (z) => Math.min(ceil(0.52, z), 1.9);
    const under = (z) => top(z) - 0.12;
    const z0 = -13.42, z1 = -12.33;
    const rows = 15, cols = 13;
    for (let r = 0; r < rows; r++) {
      const z = z0 + ((z1 - z0) * (r + 0.5)) / rows;
      const s = (under(z + 0.02) - under(z - 0.02)) / 0.04;
      const th = Math.atan2(1, s);
      const F = frame(0, under(z) - 0.0005, z, th);
      const O = new Plate(mg, F), OL = new Plate(lit, F);
      // panel plate per row group, lighter than the overhead body
      O.box(0.96, 0.066, 0.004, r % 5 === 2 ? '#4b525a' : '#444b53', 0, 0);
      for (let c = 0; c < cols; c++) {
        const u = -0.42 + (c * 0.84) / (cols - 1);
        const k = rand();
        if (k < 0.18) continue;
        if (k < 0.62) { // illuminated pushbutton
          O.box(0.036, 0.036, 0.014, COL.dark, u, 0, 0.004);
          const lr = rand();
          OL.box(0.026, 0.008, 0.002, lr < 0.12 ? COL.litAmber : lr < 0.2 ? COL.litBlue : lr < 0.26 ? COL.litGreen : '#3a3e44', u, 0.008, 0.018);
          OL.box(0.026, 0.008, 0.002, lr > 0.85 ? COL.litWhite : '#2d3136', u, -0.008, 0.018);
        } else if (k < 0.8) { // toggle switch
          O.knob(0.01, 0.008, '#22262a', u, 0, 0.004, 8);
          O.put(new THREE.CylinderGeometry(0.003, 0.004, 0.03, 6), COL.metal, u, 0.006, 0.022, Math.PI / 2 - 0.5);
        } else if (k < 0.93) { // rotary knob with pointer
          O.knob(0.014, 0.014, COL.knob, u, 0, 0.004, 10);
          O.box(0.003, 0.012, 0.002, COL.white, u, 0.005, 0.018);
        } else { // guarded switch (red cover)
          O.box(0.034, 0.04, 0.02, COL.guard, u, 0, 0.004);
        }
      }
    }
    // reading lights and a dome light at the front
    for (const s of [-1, 1]) {
      const z = -12.5, F = frame(s * 0.42, under(z) - 0.03, z);
      mg.add(new THREE.CylinderGeometry(0.025, 0.03, 0.06, 10), '#2a2d31', F);
    }
  }

  // ------------------------------------------------ back wall: circuit breakers
  {
    const z = -11.875;
    const y0 = 0.35, y1 = 1.35;
    for (const s of [-1, 1]) {
      const xo = Math.min(hw(y0, z + 0.03), hw(y1, z + 0.03)) - 0.04;
      const xi = 0.43;
      if (xo - xi < 0.15) continue;
      const cx = s * (xi + xo) / 2, w = xo - xi;
      mg.box(w, y1 - y0, 0.02, '#4a5057', cx, (y0 + y1) / 2, z - 0.01);
      const nc = Math.floor((w - 0.04) / 0.032), nr = 26;
      for (let r = 0; r < nr; r++) {
        if (r % 7 === 6) continue;
        const y = y0 + 0.04 + r * ((y1 - y0 - 0.08) / (nr - 1));
        for (let c = 0; c < nc; c++) {
          const x = cx - ((nc - 1) * 0.032) / 2 + c * 0.032;
          mg.box(0.014, 0.014, 0.012, rand() < 0.04 ? '#c9a227' : COL.cb, x, y, z - 0.026);
        }
      }
    }
    // jump seat folded against the wall, coat hooks
    mg.box(0.42, 0.5, 0.06, '#3c4656', -0.72, 0.0, z - 0.04);
  }

  const mesh = mg.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  mesh.name = 'deck';
  mesh.receiveShadow = true;
  cp.add(mesh);
  const lights = lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }));
  lights.name = 'deck-lights';
  cp.add(lights);
  return { mesh, lights };
}
