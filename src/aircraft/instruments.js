// Readable cockpit instruments drawn onto canvases that are mapped onto the
// 3D panel. Layering in z (towards the pilot): panel face -0.400, dial -0.398,
// bezel ring -0.401..-0.389, screens -0.390 in front of their -0.392 frames.
import * as THREE from 'three';
import { canvasTexture } from '../util/geo.js';
import { clamp } from '../util/noise.js';
import { HALF, WORLD_SIZE } from '../world/dims.js';
import { layoutJet } from './jetCockpit.js';
import { layoutAirbus } from './airbusCockpit.js';

const PANEL_Z = -0.4;
const FONT = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
export const MONO = '"Consolas", "DejaVu Sans Mono", "Courier New", monospace';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function rad(deg) { return ((deg - 90) * Math.PI) / 180; } // 0deg = 12 o'clock, clockwise
function polar(cx, cy, r, deg) { const a = rad(deg); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
function tick(ctx, cx, cy, r1, r2, deg, w, color = '#fff') {
  const [x1, y1] = polar(cx, cy, r1, deg), [x2, y2] = polar(cx, cy, r2, deg);
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function arc(ctx, cx, cy, r, d0, d1, w, color) {
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(cx, cy, r, rad(d0), rad(d1)); ctx.stroke();
}
export function label(ctx, text, x, y, size, color = '#fff', weight = 'bold', font = FONT) {
  ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}
function needle(ctx, cx, cy, deg, len, width, color = '#f4f4f4', tail = 18) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((deg * Math.PI) / 180);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-width / 2, tail);
  ctx.lineTo(-width / 2, -len + width * 1.5);
  ctx.lineTo(0, -len);
  ctx.lineTo(width / 2, -len + width * 1.5);
  ctx.lineTo(width / 2, tail);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function hub(ctx, cx, cy, r = 9) {
  ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2); ctx.fill();
}
function face(ctx, s) {
  ctx.fillStyle = '#121314';
  ctx.fillRect(0, 0, s, s);
  const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.1, s / 2, s / 2, s / 2);
  g.addColorStop(0, '#1d1f22'); g.addColorStop(1, '#0c0d0e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); ctx.fill();
}

export class CanvasDisplay {
  constructor(w, h, meshW, meshH, { round = false, emissive = 0.55 } = {}) {
    this.canvas = makeCanvas(w, h);
    this.ctx = this.canvas.getContext('2d');
    this.texture = canvasTexture(this.canvas);
    const geo = round ? new THREE.CircleGeometry(meshW / 2, 40) : new THREE.PlaneGeometry(meshW, meshH);
    const mat = new THREE.MeshLambertMaterial({ map: this.texture, emissive: '#ffffff', emissiveMap: this.texture, emissiveIntensity: emissive });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.receiveShadow = true;
    this.meshW = meshW;
    this.meshH = meshH;
    this.static = null;
  }
  bakeStatic(fn) {
    this.static = makeCanvas(this.canvas.width, this.canvas.height);
    fn(this.static.getContext('2d'), this.canvas.width, this.canvas.height);
  }
  begin() {
    if (this.static) this.ctx.drawImage(this.static, 0, 0);
    return this.ctx;
  }
  end() { this.texture.needsUpdate = true; }
}

// ---------------------------------------------------------------- gauges
const S = 256, C = S / 2;

function makeAsiAngle(scale) {
  // compressed below `from`, linear from there up to `max`
  const { max = 205, arcFrom = 40 } = scale || {};
  const k0 = 10 + arcFrom * 0.75;
  const slope = (350 - k0) / (max - arcFrom);
  return (kt) => {
    kt = clamp(kt, 0, max);
    return kt < arcFrom ? 10 + kt * 0.75 : k0 + (kt - arcFrom) * slope;
  };
}

function buildAsi(vs, scale) {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  const asiAngle = makeAsiAngle(scale);
  const { max = 200, arcFrom = 40, labelStep = 20, labelFrom = 40 } = scale || {};
  d.bakeStatic((ctx) => {
    face(ctx, S);
    if (vs.vfe > 0) arc(ctx, C, C, 104, asiAngle(vs.vs0 - 7), asiAngle(vs.vfe), 9, '#f5f5f5');
    arc(ctx, C, C, 113, asiAngle(vs.vs1 - 4), asiAngle(vs.vno), 9, '#2fb24c');
    arc(ctx, C, C, 113, asiAngle(vs.vno), asiAngle(vs.vne), 9, '#f2c230');
    tick(ctx, C, C, 96, 120, asiAngle(vs.vne), 5, '#e0322b');
    for (let k = arcFrom; k <= max; k += 5) tick(ctx, C, C, k % 10 ? 108 : 100, 120, asiAngle(k), k % 10 ? 2 : 3);
    for (let k = labelFrom; k <= max; k += labelStep) {
      const [x, y] = polar(C, C, 78, asiAngle(k));
      label(ctx, String(k), x, y, 21);
    }
    label(ctx, 'AIRSPEED', C, C - 32, 13, '#ddd');
    label(ctx, 'KNOTS', C, C + 36, 14, '#ddd');
  });
  d.update = (st) => {
    const ctx = d.begin();
    needle(ctx, C, C, asiAngle(st.iasKt), 112, 9);
    hub(ctx, C, C);
    d.end();
  };
  return d;
}

function buildAlt() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  d.bakeStatic((ctx) => {
    face(ctx, S);
    for (let i = 0; i < 50; i++) tick(ctx, C, C, i % 5 ? 108 : 96, 120, i * 7.2, i % 5 ? 2 : 4);
    for (let i = 0; i < 10; i++) { const [x, y] = polar(C, C, 78, i * 36); label(ctx, String(i), x, y, 26); }
    label(ctx, 'ALT', C, C - 38, 14, '#ddd');
    label(ctx, '100 FEET', C, C + 50, 11, '#ddd');
    ctx.fillStyle = '#000'; ctx.fillRect(C + 38, C - 11, 54, 22);
    ctx.strokeStyle = '#666'; ctx.lineWidth = 2; ctx.strokeRect(C + 38, C - 11, 54, 22);
    label(ctx, '29.92', C + 65, C + 1, 15, '#eee', 'normal', MONO);
  });
  d.update = (st) => {
    const ctx = d.begin();
    const a = Math.max(-1000, st.altFt);
    needle(ctx, C, C, (a / 100000) * 360, 116, 3, '#e8e8e8', 0); // 10 000 ft pointer
    needle(ctx, C, C, (a / 10000) * 360, 68, 13, '#f4f4f4', 14);
    needle(ctx, C, C, (a / 1000) * 360, 110, 7, '#f4f4f4', 20);
    hub(ctx, C, C);
    d.end();
  };
  return d;
}

function vsiAngle(fpm) { return 270 + clamp(fpm / 2000, -1, 1) * 170; }
function buildVsi() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  d.bakeStatic((ctx) => {
    face(ctx, S);
    for (let f = -2000; f <= 2000; f += 100) tick(ctx, C, C, f % 500 ? 108 : 96, 120, vsiAngle(f), f % 500 ? 2 : 4);
    for (const f of [0, 5, 10, 15, 20]) {
      for (const sg of f ? [-1, 1] : [1]) {
        const [x, y] = polar(C, C, 80, vsiAngle(sg * f * 100));
        label(ctx, String(f), x, y, 22);
      }
    }
    label(ctx, 'UP', C - 46, C - 24, 13, '#ddd');
    label(ctx, 'DOWN', C - 46, C + 26, 13, '#ddd');
    label(ctx, 'VERTICAL SPEED', C + 18, C - 22, 10, '#ccc');
    label(ctx, '100 FT/MIN', C + 22, C + 22, 10, '#ccc');
  });
  d.update = (st) => {
    const ctx = d.begin();
    needle(ctx, C, C, vsiAngle(st.vsLag), 112, 9);
    hub(ctx, C, C);
    d.end();
  };
  return d;
}

/** glider variometer: ±5 m/s, green above zero, red below */
function buildVario() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  const ang = (ms) => 270 + clamp(ms / 5, -1, 1) * 165;
  d.bakeStatic((ctx) => {
    face(ctx, S);
    arc(ctx, C, C, 114, ang(0), ang(5), 9, '#2fb24c');
    arc(ctx, C, C, 114, ang(-5), ang(0), 9, '#c8402f');
    for (let v = -5; v <= 5; v += 0.5) tick(ctx, C, C, v % 1 ? 104 : 94, 120, ang(v), v % 1 ? 2 : 4);
    for (let v = -4; v <= 4; v += 2) { const [x, y] = polar(C, C, 76, ang(v)); label(ctx, String(Math.abs(v)), x, y, 22); }
    label(ctx, 'STEIGEN', C + 10, C - 30, 12, '#9fe0a8');
    label(ctx, 'SINKEN', C + 10, C + 32, 12, '#f0a39a');
    label(ctx, 'm/s', C + 30, C, 13, '#ddd');
  });
  d.update = (st) => {
    const ctx = d.begin();
    needle(ctx, C, C, ang(st.vsLag / 196.85), 112, 9);
    hub(ctx, C, C);
    d.end();
  };
  return d;
}

function buildAttitude() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true, emissive: 0.6 });
  const ppd = 3.2;
  d.update = (st) => {
    const ctx = d.ctx;
    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath(); ctx.arc(C, C, C, 0, Math.PI * 2); ctx.clip();
    ctx.translate(C, C);
    ctx.rotate((-st.roll * Math.PI) / 180);
    const off = clamp(st.pitch, -40, 40) * ppd;
    ctx.fillStyle = '#3d8fd9'; ctx.fillRect(-300, -600 + off, 600, 600);
    ctx.fillStyle = '#8c5a2e'; ctx.fillRect(-300, off, 600, 600);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-300, off); ctx.lineTo(300, off); ctx.stroke();
    ctx.lineWidth = 2;
    for (let p = -30; p <= 30; p += 5) {
      if (!p) continue;
      const y = off - p * ppd;
      const w = p % 10 ? 16 : 32;
      ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.stroke();
      if (!(p % 10)) { label(ctx, String(Math.abs(p)), -w - 14, y, 13); label(ctx, String(Math.abs(p)), w + 14, y, 13); }
    }
    // bank pointer on the rotating card
    ctx.fillStyle = '#f5f5f5';
    ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(-9, -80); ctx.lineTo(9, -80); ctx.closePath(); ctx.fill();
    ctx.restore();
    // fixed bank scale on the case
    ctx.strokeStyle = '#111'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(C, C, C - 13, 0, Math.PI * 2); ctx.stroke();
    for (const b of [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60]) {
      const big = b === 0 || Math.abs(b) === 30 || Math.abs(b) === 60;
      tick(ctx, C, C, big ? 102 : 108, 124, b, big ? 4 : 2.5, b === 0 ? '#f39c12' : '#fff');
    }
    // fixed aircraft symbol
    ctx.strokeStyle = '#f39c12'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(C - 62, C); ctx.lineTo(C - 22, C); ctx.lineTo(C - 12, C + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(C + 62, C); ctx.lineTo(C + 22, C); ctx.lineTo(C + 12, C + 10); ctx.stroke();
    ctx.fillStyle = '#f39c12'; ctx.beginPath(); ctx.arc(C, C, 5, 0, Math.PI * 2); ctx.fill();
    ctx.lineCap = 'butt';
    d.end();
  };
  return d;
}

function buildHeading() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  const card = makeCanvas(S, S);
  {
    const ctx = card.getContext('2d');
    face(ctx, S);
    const names = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
    for (let h = 0; h < 360; h += 5) tick(ctx, C, C, h % 10 ? 110 : 100, 122, h, h % 10 ? 2 : 3);
    for (let h = 0; h < 360; h += 30) {
      const [x, y] = polar(C, C, 82, h);
      ctx.save(); ctx.translate(x, y); ctx.rotate((h * Math.PI) / 180);
      label(ctx, names[h] || String(h / 10), 0, 0, names[h] ? 26 : 21, names[h] ? '#fff' : '#ddd');
      ctx.restore();
    }
  }
  d.update = (st) => {
    const ctx = d.ctx;
    ctx.save(); ctx.translate(C, C); ctx.rotate((-st.hdg * Math.PI) / 180); ctx.drawImage(card, -C, -C); ctx.restore();
    // case markings
    for (const a of [45, 90, 135, 180, 225, 270, 315]) tick(ctx, C, C, 118, 127, a, 4, '#f39c12');
    ctx.fillStyle = '#f39c12'; ctx.beginPath(); ctx.moveTo(C, 30); ctx.lineTo(C - 9, 12); ctx.lineTo(C + 9, 12); ctx.closePath(); ctx.fill();
    // aircraft silhouette
    ctx.fillStyle = '#f4f4f4';
    ctx.fillRect(C - 4, C - 40, 8, 66);
    ctx.fillRect(C - 38, C - 12, 76, 9);
    ctx.fillRect(C - 16, C + 18, 32, 7);
    d.end();
  };
  return d;
}

function buildTurnCoordinator() {
  const d = new CanvasDisplay(S, S, 0.086, 0.086, { round: true });
  d.bakeStatic((ctx) => {
    face(ctx, S);
    // level marks (9 / 3 o'clock) and standard-rate marks (20 deg below)
    tick(ctx, C, C, 92, 120, 270, 5); tick(ctx, C, C, 92, 120, 90, 5);
    tick(ctx, C, C, 92, 120, 250, 5); tick(ctx, C, C, 92, 120, 110, 5);
    label(ctx, 'L', 52, 160, 20); label(ctx, 'R', S - 52, 160, 20);
    label(ctx, 'TURN COORDINATOR', C, 46, 11, '#ddd');
    label(ctx, '2 MIN', C, 214, 12, '#ddd');
    label(ctx, 'NO PITCH INFORMATION', C, 232, 8, '#aaa', 'normal');
    // inclinometer tube
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.arc(C, -40, 220, Math.PI / 2 - 0.36, Math.PI / 2 + 0.36); ctx.stroke();
    ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(C, -40, 220, Math.PI / 2 - 0.355, Math.PI / 2 + 0.355); ctx.stroke();
    ctx.strokeStyle = '#ddd'; ctx.lineWidth = 2;
    for (const x of [-16, 16]) { ctx.beginPath(); ctx.moveTo(C + x, 166); ctx.lineTo(C + x, 192); ctx.stroke(); }
  });
  d.update = (st, fm) => {
    const ctx = d.begin();
    const rollRate = -fm.omega.z * 57.3;
    const a = clamp((st.turnRate / 3) * 20 + rollRate * 0.08, -32, 32);
    // ball
    const ang = Math.PI / 2 - clamp(st.ball, -1, 1) * 0.3;
    const bx = C + Math.cos(ang) * 220, by = -40 + Math.sin(ang) * 220;
    ctx.fillStyle = '#0b0b0b'; ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#444'; ctx.beginPath(); ctx.arc(bx - 3, by - 3, 3, 0, Math.PI * 2); ctx.fill();
    // aircraft
    ctx.save(); ctx.translate(C, C + 6); ctx.rotate((a * Math.PI) / 180);
    ctx.fillStyle = '#f4f4f4';
    ctx.fillRect(-92, -4, 184, 8);
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-3, -30, 6, 22);
    ctx.fillRect(-20, -32, 40, 5);
    ctx.restore();
    d.end();
  };
  return d;
}

function rpmAngle(rpm) { return -125 + clamp(rpm / 3500, 0, 1) * 250; }
function buildTach(cfg = { green: [2100, 2700], red: 2700 }) {
  const d = new CanvasDisplay(S, S, 0.076, 0.076, { round: true });
  d.bakeStatic((ctx) => {
    face(ctx, S);
    arc(ctx, C, C, 112, rpmAngle(cfg.green[0]), rpmAngle(cfg.green[1]), 10, '#2fb24c');
    tick(ctx, C, C, 98, 122, rpmAngle(cfg.red), 5, '#e0322b');
    for (let r = 0; r <= 3500; r += 100) tick(ctx, C, C, r % 500 ? 110 : 98, 122, rpmAngle(r), r % 500 ? 2 : 3.5);
    for (let r = 0; r <= 35; r += 5) { const [x, y] = polar(C, C, 76, rpmAngle(r * 100)); label(ctx, String(r), x, y, 23); }
    label(ctx, 'RPM', C, C - 34, 15, '#ddd');
    label(ctx, 'x100', C, C + 34, 12, '#bbb');
    ctx.fillStyle = '#000'; ctx.fillRect(C - 34, C + 52, 68, 20);
    label(ctx, '1127.4', C, C + 62, 14, '#eee', 'normal', MONO);
  });
  d.update = (st) => {
    const ctx = d.begin();
    needle(ctx, C, C, rpmAngle(st.rpm), 112, 9);
    hub(ctx, C, C);
    d.end();
  };
  return d;
}

function buildEngineCluster(withFuel = true) {
  const all = [
    { key: 'fuelL', label: 'FUEL L', min: 0, max: 26.5, green: [5, 26.5], unit: 'GAL' },
    { key: 'fuelR', label: 'FUEL R', min: 0, max: 26.5, green: [5, 26.5], unit: 'GAL' },
    { key: 'oilT', label: 'OIL °F', min: 75, max: 250, green: [100, 245], unit: '' },
    { key: 'oilP', label: 'OIL PSI', min: 0, max: 115, green: [50, 90], unit: '' },
  ];
  const rows = withFuel ? all : all.slice(2);
  const W = 256, H = 20 + rows.length * 52;
  const d = new CanvasDisplay(W, H, 0.09, 0.09 * H / W);
  const x0 = 96, x1 = 236;
  d.bakeStatic((ctx) => {
    ctx.fillStyle = '#121314'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#555'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, W - 4, H - 4);
    rows.forEach((r, i) => {
      const y = 34 + i * 52;
      ctx.fillStyle = '#ddd'; ctx.font = `bold 18px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(r.label, 12, y);
      ctx.fillStyle = '#333'; ctx.fillRect(x0, y - 5, x1 - x0, 10);
      const gx0 = x0 + ((r.green[0] - r.min) / (r.max - r.min)) * (x1 - x0);
      const gx1 = x0 + ((r.green[1] - r.min) / (r.max - r.min)) * (x1 - x0);
      ctx.fillStyle = '#2fb24c'; ctx.fillRect(gx0, y - 5, gx1 - gx0, 10);
      if (r.key.startsWith('fuel')) { ctx.fillStyle = '#e0322b'; ctx.fillRect(x0, y - 5, gx0 - x0, 10); }
      ctx.fillStyle = '#ddd';
      for (let k = 0; k <= 4; k++) ctx.fillRect(x0 + (k * (x1 - x0)) / 4 - 1, y + 6, 2, 8);
    });
  });
  d.update = (st, fm) => {
    const ctx = d.begin();
    const running = fm.engineRunning;
    const vals = {
      fuelL: fm.fuel.left, fuelR: fm.fuel.right,
      oilT: running ? 120 + (fm.rpm / fm.spec.engine.maxRpm) * 80 : 95,
      oilP: running ? 30 + Math.min(1, fm.rpm / 1800) * 45 : 0,
    };
    rows.forEach((r, i) => {
      const y = 34 + i * 52;
      const x = x0 + clamp((vals[r.key] - r.min) / (r.max - r.min), 0, 1) * (x1 - x0);
      ctx.fillStyle = '#f4f4f4';
      ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x - 8, y - 16); ctx.lineTo(x + 8, y - 16); ctx.closePath(); ctx.fill();
    });
    d.end();
  };
  return d;
}

function buildAnnunciator(spec) {
  const W = 512, H = 72;
  const d = new CanvasDisplay(W, H, 0.17, 0.024, { emissive: 0.9 });
  const cells = [
    { t: 'PARK BRK', col: '#ffb020', on: (st, fm) => fm.controls.parkingBrake },
    { t: 'OIL PRESS', col: '#ff3b30', on: (st, fm) => !fm.engineRunning },
    { t: 'LOW FUEL', col: '#ffb020', on: (st, fm) => fm.fuel.left + fm.fuel.right < spec.fuel.capacity * 0.15 },
    { t: 'STALL', col: '#ff3b30', on: (st) => st.stall },
  ];
  if (spec.gear.retractable) {
    cells.push({ t: 'GEAR DN', col: '#34c759', on: (st, fm) => fm.gearPos > 0.99 });
    cells.push({ t: 'GEAR', col: '#ff3b30', on: (st, fm) => fm.gearMoving || (fm.gearPos < 0.99 && st.aglFt < 500 && fm.controls.throttle < 0.3) });
  }
  const cw = (W - 12) / cells.length;
  let last = '';
  d.update = (st, fm) => {
    const states = cells.map((c) => c.on(st, fm));
    const key = states.join();
    if (key === last) return;
    last = key;
    const ctx = d.ctx;
    ctx.fillStyle = '#0d0d0d'; ctx.fillRect(0, 0, W, H);
    cells.forEach((c, i) => {
      const x = 6 + i * cw;
      ctx.fillStyle = states[i] ? c.col : '#2a2a2a';
      ctx.fillRect(x, 8, cw - 8, H - 16);
      label(ctx, c.t, x + (cw - 8) / 2, H / 2 + 1, cells.length > 4 ? 17 : 22, states[i] ? '#111' : '#5a5a5a');
    });
    d.end();
  };
  return d;
}

// Flap selector placard: one row per situation (FLIEGEN / ABHEBEN / LANDEN).
// The orange pointer shows where the flaps actually are while they travel.
export const FLAP_SCALE = { x: 0.125, y: 0.08, w: 0.07, h: 0.0525, W: 128, H: 96, row0: 16, rowStep: 32 };
// world-space y (cockpit frame) of placard row i, so the lever lines up with it
export function flapRowY(i) {
  const S = FLAP_SCALE;
  return S.y + S.h / 2 - ((S.row0 + i * S.rowStep) / S.H) * S.h;
}

function buildFlapScale(spec) {
  const S = FLAP_SCALE;
  const { W, H } = S;
  const d = new CanvasDisplay(W, H, S.w, S.h);
  const labels = spec.flaps.labels;
  const pos = spec.flaps.positions;
  d.update = (st, fm) => {
    const ctx = d.ctx;
    ctx.fillStyle = '#2f3237'; ctx.fillRect(0, 0, W, H);
    labels.forEach((l, i) => {
      const y = S.row0 + i * S.rowStep;
      const active = fm.flapIndex === i;
      if (active) { ctx.fillStyle = '#454a52'; ctx.fillRect(2, y - 13, W - 30, 26); }
      label(ctx, l, 50, y, 17, active ? '#ffffff' : '#9aa0a8');
    });
    // continuous row coordinate from the real flap angle (piecewise between positions)
    let r = 0;
    for (let i = 0; i < pos.length - 1; i++) {
      if (fm.flapsDeg >= pos[i]) r = i + Math.min(1, (fm.flapsDeg - pos[i]) / (pos[i + 1] - pos[i]));
    }
    const y = S.row0 + r * S.rowStep;
    ctx.fillStyle = '#f39c12';
    ctx.beginPath(); ctx.moveTo(104, y); ctx.lineTo(122, y - 9); ctx.lineTo(122, y + 9); ctx.closePath(); ctx.fill();
    d.end();
  };
  return d;
}

function buildRadioStack() {
  const W = 256, H = 320;
  const d = new CanvasDisplay(W, H, 0.17, 0.2125, { emissive: 0.7 });
  const ctx = d.ctx;
  ctx.fillStyle = '#1b1c1f'; ctx.fillRect(0, 0, W, H);
  const unit = (y, h, title, lines) => {
    ctx.fillStyle = '#2a2c31'; ctx.fillRect(6, y, W - 12, h - 6);
    ctx.fillStyle = '#060807'; ctx.fillRect(16, y + 10, W - 32, h - 28);
    label(ctx, title, 40, y + h - 12, 10, '#9aa');
    lines.forEach((l, i) => label(ctx, l, W / 2, y + 26 + i * 22, 19, '#41ff7a', 'normal', MONO));
  };
  unit(4, 70, 'AUDIO', ['COM1  MKR  PA']);
  unit(74, 92, 'COM 1', ['122.800  121.500', 'NAV 110.50  114.10']);
  unit(166, 70, 'ADF', ['ADF 0372']);
  unit(236, 80, 'XPDR', ['7000   ALT']);
  d.end();
  d.update = () => {};
  return d;
}

function buildCompass() {
  const W = 256, H = 96;
  const d = new CanvasDisplay(W, H, 0.06, 0.0225, { emissive: 0.6 });
  let shown = 0, vel = 0;
  d.update = (st, fm, dt) => {
    // damped "whiskey compass" with a little overshoot
    let err = st.hdg - shown; if (err > 180) err -= 360; if (err < -180) err += 360;
    vel += (err * 6 - vel * 3.2) * dt;
    shown = (shown + vel * dt + 360) % 360;
    const ctx = d.ctx;
    ctx.fillStyle = '#e9e2cf'; ctx.fillRect(0, 0, W, H);
    const ppd = 4;
    for (let k = -40; k <= 40; k++) {
      const hd = Math.round(shown) + k;
      const v = ((hd % 360) + 360) % 360;
      // read from behind: values decrease to the right
      const x = W / 2 - (hd - shown) * ppd;
      if (v % 5 === 0) { ctx.fillStyle = '#222'; ctx.fillRect(x - 1, 0, 2, v % 10 ? 14 : 22); }
      if (v % 30 === 0) {
        const t = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[v] || String(v / 10);
        label(ctx, t, x, 56, 30, '#1a1a1a');
      }
    }
    ctx.fillStyle = '#d0302a'; ctx.fillRect(W / 2 - 2, 0, 4, H);
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- GPS
export function buildGps(world, mapImage) {
  const W = 512, H = 352;
  const d = new CanvasDisplay(W, H, 0.19, 0.1306, { emissive: 0.8 });
  let rangeM = 9000; // vertical span shown above the aircraft (grows with speed)
  let acc = 0;
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 0.1) return;
    const want = Math.min(60000, Math.max(9000, st.gs * 0.5144 * 420));
    rangeM += (want - rangeM) * Math.min(1, acc * 0.5);
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#0a1a2c'; ctx.fillRect(0, 0, W, H);
    const px = W / 2, py = H * 0.66;
    const scale = (H * 0.62) / rangeM; // px per metre
    const imgScale = scale * (WORLD_SIZE / mapImage.width);
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 34, W, H - 66); ctx.clip();
    ctx.translate(px, py);
    ctx.rotate((-st.track * Math.PI) / 180);
    ctx.translate(-(fm.pos.x + HALF) * scale, -(fm.pos.z + HALF) * scale);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(mapImage, 0, 0, mapImage.width * imgScale, mapImage.height * imgScale);
    // airports
    for (const ap of world.airports) {
      const ax = (ap.x + HALF) * scale, az = (ap.z + HALF) * scale;
      ctx.save(); ctx.translate(ax, az); ctx.rotate((st.track * Math.PI) / 180);
      ctx.strokeStyle = '#ff4fd8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.stroke();
      label(ctx, ap.id, 0, -22, 20, '#ff9bea');
      ctx.restore();
    }
    ctx.restore();
    // range ring
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(px, py, rangeM / 2 * scale, Math.PI, 2 * Math.PI); ctx.stroke();
    label(ctx, `${(rangeM / 2 / 1852).toFixed(1)}NM`, px + rangeM / 2 * scale - 30, py - 10, 14, '#ccc', 'normal');
    // ownship
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(px, py - 16); ctx.lineTo(px - 11, py + 10); ctx.lineTo(px, py + 4); ctx.lineTo(px + 11, py + 10); ctx.closePath(); ctx.fill();
    // data bars
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, 34); ctx.fillRect(0, H - 32, W, 32);
    const f = (t, x, y, c = '#fff', a = 'left') => { ctx.fillStyle = c; ctx.font = `bold 20px ${MONO}`; ctx.textAlign = a; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y); };
    f(`GS ${String(Math.round(st.gs)).padStart(3)}KT`, 8, 17, '#41ff7a');
    f(`TRK ${String(Math.round(st.track) % 360).padStart(3, '0')}°`, W / 2, 17, '#41ff7a', 'center');
    f(`${String(Math.round(st.altFt)).padStart(5)}FT`, W - 8, 17, '#41ff7a', 'right');
    const near = world.nearestAirport(fm.pos.x, fm.pos.z);
    const ap = near.airport;
    let brg = (Math.atan2(ap.x - fm.pos.x, -(ap.z - fm.pos.z)) * 180) / Math.PI;
    if (brg < 0) brg += 360;
    f(`NRST ${ap.id} ${(near.dist / 1852).toFixed(1)}NM ${String(Math.round(brg) % 360).padStart(3, '0')}°`, 8, H - 16, '#ff9bea');
    f(`ELEV ${Math.round(ap.elev * 3.281)}`, W - 8, H - 16, '#ccc', 'right');
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- EFB tablet
function wrapText(ctx, text, maxW) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines;
}

function buildEfb() {
  const W = 768, H = 540;
  const d = new CanvasDisplay(W, H, 0.22, 0.1547, { emissive: 0.95 });
  d.page = { header: '', title: '', body: '', footer: '', progress: null, accent: '#3aa0ff' };
  d.flash = null;
  d.dirty = true;
  let acc = 0;
  d.setPage = (p) => { d.page = { ...d.page, ...p }; d.dirty = true; };
  d.showFlash = (text, secs = 3, color = '#ffd34d') => { d.flash = { text, until: performance.now() + secs * 1000, color }; d.dirty = true; };
  // tower radio: the latest message in a band above the footer, plus a short log
  d.radio = null;
  d.radioLog = [];
  d.showRadio = (who, text) => {
    const now = performance.now();
    d.radio = { who, text, until: now + Math.max(5000, text.length * 90) };
    d.radioLog.push({ who, text, t: now });
    if (d.radioLog.length > 6) d.radioLog.shift();
    d.dirty = true;
  };
  d.update = (st, fm, dt) => {
    acc += dt;
    if (d.flash && performance.now() > d.flash.until) { d.flash = null; d.dirty = true; }
    if (d.radio && performance.now() > d.radio.until) { d.radio = null; d.dirty = true; }
    if (!d.dirty && acc < 0.5) return;
    acc = 0;
    d.dirty = false;
    const ctx = d.ctx, p = d.page;
    ctx.fillStyle = '#f4f6f8'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = p.accent; ctx.fillRect(0, 0, W, 64);
    ctx.fillStyle = '#fff'; ctx.font = `bold 30px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(p.header, 22, 33);
    if (p.progress) { ctx.textAlign = 'right'; ctx.fillText(p.progress, W - 22, 33); }
    ctx.fillStyle = '#1c2733'; ctx.font = `bold 46px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    let y = 80;
    for (const l of wrapText(ctx, p.title, W - 40)) { ctx.fillText(l, 20, y); y += 52; }
    ctx.fillStyle = '#22303e'; ctx.font = `600 39px ${FONT}`;
    y += 6;
    for (const para of String(p.body).split('\n')) {
      for (const l of wrapText(ctx, para, W - 40)) { if (y < H - 100) ctx.fillText(l, 20, y); y += 46; }
    }
    if (p.footer) {
      ctx.fillStyle = '#e3e8ee'; ctx.fillRect(0, H - 62, W, 62);
      ctx.fillStyle = '#4b5b6b'; ctx.font = `28px ${FONT}`; ctx.textBaseline = 'middle';
      ctx.fillText(p.footer, 22, H - 31);
    }
    if (d.radio && !d.flash) {
      ctx.fillStyle = '#16324f'; ctx.fillRect(0, H - 162, W, 100);
      ctx.fillStyle = '#8cc8ff'; ctx.font = `bold 26px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(`FUNK · ${d.radio.who}`, 20, H - 156);
      ctx.fillStyle = '#ffffff'; ctx.font = `600 27px ${FONT}`;
      const rl = wrapText(ctx, d.radio.text, W - 40);
      rl.slice(0, 2).forEach((l, k) => ctx.fillText(l, 20, H - 124 + k * 30));
    }
    if (d.flash) {
      ctx.fillStyle = d.flash.color; ctx.fillRect(0, H - 150, W, 88);
      ctx.fillStyle = '#111'; ctx.font = `bold 38px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(d.flash.text, W / 2, H - 106, W - 30);
    }
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- assembly
export class InstrumentPanel {
  constructor(spec, parts, world, mapImage) {
    this.spec = spec;
    this.list = [];
    this.cp = parts.cockpit;
    if (spec.panel === 'cub') this.layoutCub(spec, world, mapImage);
    else if (spec.panel === 'jet') layoutJet(this, spec, world, mapImage);
    else if (spec.panel === 'airbus') layoutAirbus(this, spec, world, mapImage);
    else if (spec.panel === 'glider') this.layoutGlider(spec, world, mapImage);
    else if (spec.panel === 'heli') this.layoutHeli(spec, world, mapImage);
    else this.layoutC172(spec, world, mapImage);
  }

  /** round gauge, scaled to radius r, with a bezel ring; faces +z at panel z pz */
  placeRound(disp, x, y, r, pz = PANEL_Z) {
    disp.mesh.scale.setScalar((2 * r) / disp.meshW);
    disp.mesh.position.set(x, y, pz + 0.002);
    this.cp.add(disp.mesh);
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(r + 0.001, 0.0055, 6, 28), new THREE.MeshLambertMaterial({ color: '#1a1b1d' }));
    bezel.position.set(x, y, pz + 0.005);
    this.cp.add(bezel);
    this.list.push(disp);
    return disp;
  }

  /** rectangular screen in a frame (frame spans pz-0.008..pz+0.008, screen at pz+0.01) */
  placeRect(disp, x, y, w, h, pz = PANEL_Z, frame = true) {
    disp.mesh.scale.set(w / disp.meshW, h / disp.meshH, 1);
    disp.mesh.position.set(x, y, pz + 0.01);
    this.cp.add(disp.mesh);
    if (frame) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(w + 0.012, h + 0.012, 0.016), new THREE.MeshLambertMaterial({ color: '#1a1b1d' }));
      f.position.set(x, y, pz);
      this.cp.add(f);
    }
    this.list.push(disp);
    return disp;
  }

  /** magnetic compass in a housing whose front face is at zFront */
  placeCompass(x, y, zFront) {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.05, 0.06), new THREE.MeshLambertMaterial({ color: '#1c1c1c' }));
    housing.position.set(x, y, zFront - 0.03);
    this.cp.add(housing);
    const compass = buildCompass();
    compass.mesh.position.set(x, y, zFront + 0.0015);
    this.cp.add(compass.mesh);
    this.list.push(compass);
  }

  /** EFB tablet on a mount arm */
  placeEfb(pos, rot, scale = 1) {
    this.efb = buildEfb();
    const tab = new THREE.Group();
    tab.position.set(...pos);
    tab.rotation.set(rot[0], rot[1], 0, 'YXZ');
    tab.scale.setScalar(scale);
    this.cp.add(tab);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.236, 0.168, 0.01), new THREE.MeshLambertMaterial({ color: '#2b2e33' }));
    body.position.z = -0.0055;
    tab.add(body);
    this.efb.mesh.position.z = 0.0005; // 0.5 mm in front of the case
    tab.add(this.efb.mesh);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 6).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#555' }));
    arm.position.set(0, 0.03, -0.04);
    tab.add(arm);
    this.list.push(this.efb);
  }

  layoutC172(spec, world, mapImage) {
    const cp = this.cp;
    const vs = spec.vspeeds;
    this.placeRound(buildAsi(vs, spec.asi), -0.42, 0.245, 0.043);
    this.placeRound(buildAttitude(), -0.3, 0.245, 0.043);
    this.placeRound(buildAlt(), -0.18, 0.245, 0.043);
    this.placeRound(buildTurnCoordinator(), -0.42, 0.135, 0.043);
    this.placeRound(buildHeading(), -0.3, 0.135, 0.043);
    this.placeRound(buildVsi(), -0.18, 0.135, 0.043);
    this.placeRound(buildTach(spec.engine.tach), -0.065, 0.245, 0.038);
    this.placeRect(buildEngineCluster(true), -0.065, 0.135, 0.09, 0.08);
    this.placeRect(buildAnnunciator(spec), -0.3, 0.314, 0.17, 0.024);
    this.gps = this.placeRect(buildGps(world, mapImage), 0.125, 0.205, 0.19, 0.1306);
    this.placeRect(buildRadioStack(), 0.385, 0.19, 0.17, 0.2125);
    this.placeRect(buildFlapScale(spec), FLAP_SCALE.x, FLAP_SCALE.y, FLAP_SCALE.w, FLAP_SCALE.h);
    // decorative switch row + ignition
    const sw = new THREE.MeshLambertMaterial({ color: '#d8d8d8' });
    const swRed = new THREE.MeshLambertMaterial({ color: '#c0392b' });
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.03, 0.014), i < 2 ? swRed : sw);
      s.position.set(-0.52 + i * 0.026, 0.02, PANEL_Z + 0.006);
      cp.add(s);
    }
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 12).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#888' }));
    key.position.set(-0.5, -0.05, PANEL_Z + 0.006);
    cp.add(key);
    // magnetic compass on the glareshield
    this.placeCompass(0.0, 0.405, -0.49);
    // EFB tablet suction-mounted in the lower left windshield corner
    this.placeEfb([-0.4, 0.462, -0.43], [-0.22, 0.32]);
  }

  layoutCub(spec, world, mapImage) {
    const cp = this.cp;
    const pz = -0.45; // front face of the small Cub panel board
    const vs = spec.vspeeds;
    this.placeRound(buildAsi(vs, spec.asi), -0.18, 0.255, 0.035, pz);
    this.placeRound(buildAlt(), -0.06, 0.255, 0.035, pz);
    this.placeRound(buildTach(spec.engine.tach), 0.06, 0.255, 0.035, pz);
    this.placeRect(buildEngineCluster(false), 0.19, 0.255, 0.08, 0.0388, pz);
    this.placeRect(buildAnnunciator(spec), 0, 0.178, 0.17, 0.024, pz);
    // magneto switch & primer knob
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 12).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#888' }));
    key.position.set(-0.25, 0.18, pz + 0.006);
    cp.add(key);
    const primer = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 10).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#d8d8d8' }));
    primer.position.set(0.25, 0.18, pz + 0.01);
    cp.add(primer);
    // compass on top of the panel deck
    this.placeCompass(0, 0.383, -0.47);
    // handheld GPS on a mount at the top right of the panel
    const gpsMount = new THREE.Group();
    gpsMount.position.set(0.2, 0.42, -0.5);
    gpsMount.rotation.set(-0.13, -0.29, 0, 'YXZ');
    cp.add(gpsMount);
    const gps = buildGps(world, mapImage);
    gps.mesh.scale.setScalar(0.55);
    gps.mesh.position.z = 0.0005;
    gpsMount.add(gps.mesh);
    const gbody = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.085, 0.024), new THREE.MeshLambertMaterial({ color: '#2a2c30' }));
    gbody.position.z = -0.0125;
    gpsMount.add(gbody);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.07, 6), new THREE.MeshLambertMaterial({ color: '#333' }));
    stalk.position.set(0, -0.06, -0.02);
    gpsMount.add(stalk);
    this.list.push(gps);
    this.gps = gps;
    // EFB tablet clamped to the upper left windshield frame
    this.placeEfb([-0.24, 0.63, -0.5], [0.15, 0.36], 0.8);
  }

  layoutGlider(spec, world, mapImage) {
    const pz = -1.75; // front face of the instrument pod
    this.placeRound(buildAsi(spec.vspeeds, spec.asi), -0.15, 0.12, 0.055, pz);
    this.placeRound(buildVario(), 0, 0.12, 0.055, pz);
    this.placeRound(buildAlt(), 0.15, 0.12, 0.055, pz);
    this.placeCompass(0, 0.28, -1.765);
    // handheld GPS on the left cockpit wall, EFB tablet on the right
    const m = new THREE.Group();
    m.position.set(-0.23, 0.06, -1.45);
    m.rotation.set(-0.55, 0.6, 0, 'YXZ');
    this.cp.add(m);
    const gps = buildGps(world, mapImage);
    gps.mesh.scale.setScalar(0.6);
    gps.mesh.position.z = 0.0005;
    m.add(gps.mesh);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.092, 0.024), new THREE.MeshLambertMaterial({ color: '#2a2c30' }));
    body.position.z = -0.0125;
    m.add(body);
    this.list.push(gps);
    this.gps = gps;
    this.placeEfb([0.22, 0.06, -1.42], [-0.55, -0.6], 0.75);
  }

  layoutHeli(spec, world, mapImage) {
    // instrument face on the centre tower, tilted back towards the pilots
    const g = new THREE.Group();
    g.position.set(0, 0.5, -1.505);
    g.rotation.x = -0.35;
    this.cp.add(g);
    const cp = this.cp;
    this.cp = g;
    const pz = 0.0;
    this.placeRound(buildAsi(spec.vspeeds, spec.asi), -0.2, 0.07, 0.048, pz);
    this.placeRound(buildAttitude(), -0.07, 0.07, 0.048, pz);
    this.placeRound(buildAlt(), 0.07, 0.07, 0.048, pz);
    this.placeRound(buildTach(spec.engine.tach), 0.2, 0.07, 0.048, pz);
    this.placeRound(buildVsi(), -0.2, -0.06, 0.042, pz);
    this.placeRound(buildHeading(), -0.07, -0.06, 0.042, pz);
    this.placeRect(buildEngineCluster(true), 0.07, -0.06, 0.08, 0.07, pz);
    this.placeRect(buildAnnunciator(spec), 0.2, -0.06, 0.1, 0.022, pz);
    this.cp = cp;
    this.placeCompass(0.0, 0.76, -1.66);
    // GPS on the console, EFB at the pilot's knee board
    this.gps = this.placeRect(buildGps(world, mapImage), 0, 0.2, 0.16, 0.11, -1.1);
    this.placeEfb([0.6, 0.55, -1.15], [-0.3, -0.7], 0.8);
  }

  update(fm, dt) {
    const st = fm.state;
    for (const d of this.list) d.update(st, fm, dt);
  }
}
