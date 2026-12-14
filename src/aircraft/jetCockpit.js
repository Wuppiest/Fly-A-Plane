// Fighter glass cockpit: head-up display on the combiner glass (conformal
// pitch ladder and flight path marker), engine/systems page, attitude page,
// moving map and a warning strip. Everything lives in the 3D cockpit.
import * as THREE from 'three';
import { canvasTexture } from '../util/geo.js';
import { clamp } from '../util/noise.js';
import { CanvasDisplay, buildGps, label, MONO } from './instruments.js';

const HUD_COL = '#7dff9a';
const RAD = Math.PI / 180;
const LB_PER_GAL = 6.7;

function txt(ctx, t, x, y, size, color, align = 'center', font = MONO) {
  ctx.fillStyle = color; ctx.font = `bold ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}
function line(ctx, x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
const pad3 = (n) => String(Math.round(n) % 360).padStart(3, '0');

// ---------------------------------------------------------------- HUD
function buildHud(spec, panel) {
  const hud = spec.hud, eye = spec.eye;
  const W = 512, H = Math.round((512 * hud.h) / hud.w);
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  const tex = canvasTexture(canvas);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(hud.w, hud.h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }),
  );
  mesh.position.set(hud.x, hud.y, hud.z);
  mesh.renderOrder = 8;
  // projection: the symbology is drawn for the pilot's eye, so the ladder
  // and the flight path marker sit on the real horizon / flight path
  const d = eye[2] - hud.z;
  const K = (d * W) / hud.w; // px per unit tangent
  const bx = W / 2 + ((eye[0] - hud.x) / hud.w) * W;
  const by = ((hud.y + hud.h / 2 - eye[1]) / hud.h) * H;
  const F = spec.fbw;
  let acc = 0;
  const disp = { mesh };
  disp.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 1 / 30) return;
    acc = 0;
    const blink = Math.floor(performance.now() / 250) % 2 === 0;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = HUD_COL; ctx.fillStyle = HUD_COL; ctx.lineWidth = 4; ctx.lineCap = 'round';
    // dark halo keeps the green readable against bright sky and clouds
    ctx.shadowColor = 'rgba(0, 30, 10, 0.85)'; ctx.shadowBlur = 5;
    const pitch = st.pitch, roll = st.roll;

    // ---- pitch ladder
    ctx.save();
    ctx.beginPath(); ctx.rect(118, 66, W - 236, H - 136); ctx.clip();
    ctx.translate(bx, by);
    ctx.rotate(-roll * RAD);
    for (let a = -90; a <= 90; a += 5) {
      const diff = a - pitch;
      if (Math.abs(diff) > 22) continue;
      const y = -Math.tan(diff * RAD) * K;
      if (a === 0) {
        line(ctx, -230, y, -45, y); line(ctx, 45, y, 230, y);
        continue;
      }
      const tickDir = a > 0 ? 1 : -1;
      ctx.setLineDash(a > 0 ? [] : [12, 9]);
      line(ctx, -115, y, -42, y); line(ctx, 42, y, 115, y);
      ctx.setLineDash([]);
      line(ctx, -115, y, -115, y + tickDir * 12); line(ctx, 115, y, 115, y + tickDir * 12);
      if (a % 10 === 0) {
        txt(ctx, String(Math.abs(a)), -138, y, 27, HUD_COL);
        txt(ctx, String(Math.abs(a)), 138, y, 27, HUD_COL);
      }
    }
    ctx.restore();

    // ---- boresight (waterline) symbol
    line(ctx, bx - 30, by, bx - 15, by); line(ctx, bx - 15, by, bx - 7, by + 9); line(ctx, bx - 7, by + 9, bx, by);
    line(ctx, bx, by, bx + 7, by + 9); line(ctx, bx + 7, by + 9, bx + 15, by); line(ctx, bx + 15, by, bx + 30, by);

    // ---- flight path marker
    if (st.tas > 15) {
      const fx = clamp(bx + Math.tan(clamp(st.beta, -0.5, 0.5)) * K, 110, W - 110);
      const fy = clamp(by + Math.tan(clamp(st.alpha, -0.5, 0.6)) * K, 70, H - 70);
      ctx.beginPath(); ctx.arc(fx, fy, 10, 0, Math.PI * 2); ctx.stroke();
      line(ctx, fx - 28, fy, fx - 10, fy); line(ctx, fx + 10, fy, fx + 28, fy); line(ctx, fx, fy - 10, fx, fy - 22);
    }

    // ---- heading tape
    const hdg = st.hdg;
    ctx.save();
    ctx.beginPath(); ctx.rect(W / 2 - 170, 0, 340, 66); ctx.clip();
    for (let h = Math.floor((hdg - 25) / 5) * 5; h <= hdg + 25; h += 5) {
      const x = W / 2 + (h - hdg) * 7;
      const hh = ((h % 360) + 360) % 360;
      line(ctx, x, 46, x, hh % 10 === 0 ? 32 : 39);
      if (hh % 10 === 0) txt(ctx, String(hh / 10).padStart(2, '0'), x, 15, 27, HUD_COL);
    }
    ctx.restore();
    line(ctx, W / 2, 50, W / 2 - 9, 63); line(ctx, W / 2, 50, W / 2 + 9, 63);
    txt(ctx, pad3(hdg), W / 2, 84, 27, HUD_COL);

    // ---- airspeed (left) and altitude (right) boxes
    ctx.strokeRect(10, by - 24, 104, 48);
    txt(ctx, String(Math.round(st.iasKt)), 106, by + 1, 38, HUD_COL, 'right');
    txt(ctx, `M ${st.mach.toFixed(2)}`, 14, by + 52, 27, HUD_COL, 'left');
    txt(ctx, `G ${st.gLoad.toFixed(1)}`, 14, by + 86, 27, HUD_COL, 'left');
    txt(ctx, `α ${Math.round(st.alpha / RAD)}`, 14, by + 120, 27, HUD_COL, 'left');
    ctx.strokeRect(W - 140, by - 24, 130, 48);
    txt(ctx, String(Math.round(st.altFt / 10) * 10), W - 18, by + 1, 38, HUD_COL, 'right');
    const vs = Math.round(st.vsLag / 10) * 10;
    txt(ctx, `${vs >= 0 ? '+' : ''}${vs}`, W - 14, by + 52, 27, HUD_COL, 'right');
    if (st.aglFt < 5000 && !st.onGround) txt(ctx, `R ${Math.round(st.aglFt / 10) * 10}`, W - 14, by + 86, 27, HUD_COL, 'right');

    // ---- bottom: throttle / afterburner, gear & flaps
    const thrPct = Math.round(fm.controls.throttle * 100);
    txt(ctx, `THR ${thrPct}`, 14, H - 22, 27, HUD_COL, 'left');
    if (fm.ab > 0.05) txt(ctx, 'AB', 150, H - 22, 30, HUD_COL, 'left');
    const gearTxt = fm.gearPos > 0.99 ? 'GEAR DN' : fm.gearPos < 0.01 ? '' : 'GEAR ↕';
    if (gearTxt) txt(ctx, gearTxt, W - 14, H - 22, 27, HUD_COL, 'right');
    if (fm.flapIndex > 0) txt(ctx, fm.spec.flaps.labels[fm.flapIndex], W - 14, H - 54, 24, HUD_COL, 'right');
    if (fm.controls.parkingBrake) txt(ctx, 'PARK', W - 14, H - 86, 24, HUD_COL, 'right');
    if (fm.spoilers > 0.05) txt(ctx, 'SPD BRK', 14, H - 84, 24, HUD_COL, 'left');
    if (fm.maneuver) txt(ctx, 'MANÖVER', 14, H - 54, 24, HUD_COL, 'left');
    if (fm.ap && (fm.ap.on || fm.ap.athr)) txt(ctx, fm.ap.fma().replace(/ · /g, '  '), W / 2, 30, 20, HUD_COL);
    else if (!fm.assist) txt(ctx, 'FBW AUS', 14, H - 54, 24, HUD_COL, 'left');

    // ---- warnings
    let warn = '';
    const fuel = fm.fuel.left + fm.fuel.right;
    if (!st.onGround && st.vsFpm < -1000 && st.aglFt < 3000 && st.aglFt / (-st.vsFpm / 60) < 6) warn = 'PULL UP';
    else if (!st.onGround && F && !fm.maneuver && st.alpha > F.alphaMax - 3 * RAD) warn = 'AOA';
    else if (F && st.gLoad > F.gMax + 0.2) warn = 'OVER G';
    else if (!st.onGround && fm.gearPos < 0.99 && st.aglFt < 1500 && st.iasKt < 200 && st.vsFpm < -200) warn = 'GEAR';
    else if (!fm.engineRunning) warn = 'ENGINE';
    else if (fuel < fm.spec.fuel.capacity * 0.1) warn = 'BINGO FUEL';
    if (warn && blink) {
      txt(ctx, warn, W / 2, by + 150, 46, HUD_COL);
      ctx.strokeRect(W / 2 - 130, by + 124, 260, 56);
    }
    // messages (flaps, gear, landing rating) also appear on the kneeboard tablet
    const fl = panel.efb && panel.efb.flash;
    if (fl) txt(ctx, fl.text.toUpperCase(), W / 2, H - 100, 24, HUD_COL);
    tex.needsUpdate = true;
  };
  return disp;
}

// ---------------------------------------------------------------- engine / systems page
function buildEnginePage(spec) {
  const S = 384;
  const d = new CanvasDisplay(S, S, 0.17, 0.17, { emissive: 0.85 });
  let acc = 0;
  const gauge = (ctx, cx, cy, n, ab, name) => {
    // arc from 7 o'clock (0 %) to 5 o'clock (110 %)
    const a0 = 135 * RAD, a1 = 405 * RAD;
    const f = clamp(n / 110, 0, 1);
    ctx.lineWidth = 10; ctx.strokeStyle = '#2b3a33';
    ctx.beginPath(); ctx.arc(cx, cy, 58, a0, a1); ctx.stroke();
    ctx.strokeStyle = n > 101 ? '#ff5a3c' : '#4be37a';
    ctx.beginPath(); ctx.arc(cx, cy, 58, a0, a0 + (a1 - a0) * f); ctx.stroke();
    txt(ctx, Math.round(n).toString(), cx, cy + 2, 34, '#ffffff');
    txt(ctx, name, cx, cy + 34, 16, '#9fb2a8');
    ctx.fillStyle = ab > 0.05 ? '#ff9a2a' : '#262626';
    ctx.fillRect(cx - 34, cy + 66, 68, 26);
    txt(ctx, 'AB', cx, cy + 80, 18, ab > 0.05 ? '#1a1a1a' : '#555');
  };
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 0.1) return;
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#050807'; ctx.fillRect(0, 0, S, S);
    txt(ctx, 'ENG', 22, 18, 16, '#4be37a', 'left');
    txt(ctx, 'N2 %', S / 2, 18, 16, '#9fb2a8');
    gauge(ctx, 100, 104, fm.rpm, fm.ab, 'L');
    gauge(ctx, 284, 104, fm.rpm, fm.ab, 'R');
    // nozzle angle
    const tv = clamp(fm.surf.elev, -1, 1) * (spec.engine.tvMax || 0) / RAD * Math.min(1, fm.spool * 2);
    txt(ctx, `NOZ ${tv >= 0 ? '+' : ''}${tv.toFixed(0)}°`, S / 2, 214, 20, '#ffffff');
    // fuel
    const fuelLb = (fm.fuel.left + fm.fuel.right) * LB_PER_GAL;
    const ff = ((spec.engine.gphIdle + spec.engine.gphMil * fm.spool + spec.engine.gphAb * fm.ab) * LB_PER_GAL) || 0;
    const low = fuelLb < spec.fuel.capacity * LB_PER_GAL * 0.1;
    txt(ctx, 'FUEL', 22, 252, 18, '#9fb2a8', 'left');
    txt(ctx, `${Math.round(fuelLb / 10) * 10} LB`, S - 22, 252, 22, low ? '#ffb020' : '#ffffff', 'right');
    txt(ctx, 'FF', 22, 280, 18, '#9fb2a8', 'left');
    txt(ctx, fm.engineRunning ? `${Math.round(ff / 100) * 100} PPH` : '0 PPH', S - 22, 280, 22, '#ffffff', 'right');
    // gear
    const g = fm.gearPos;
    const col = g > 0.99 && fm.gearDown ? '#4be37a' : g < 0.01 ? '#262626' : '#ff3b30';
    ['N', 'L', 'R'].forEach((t, i) => {
      const x = 46 + i * 54;
      ctx.fillStyle = col; ctx.fillRect(x - 21, 306, 42, 34);
      txt(ctx, t, x, 324, 18, g < 0.01 ? '#666' : '#111');
    });
    txt(ctx, 'GEAR', 100, 360, 14, '#9fb2a8');
    txt(ctx, 'FLAPS', 290, 308, 14, '#9fb2a8');
    txt(ctx, spec.flaps.labels[fm.flapIndex], 290, 330, 20, fm.flapsMoving ? '#ffb020' : '#ffffff');
    if (fm.controls.parkingBrake) txt(ctx, 'PARK BRK', 290, 360, 16, '#ffb020');
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- attitude page
function buildAttitudePage() {
  const S = 384;
  const d = new CanvasDisplay(S, S, 0.17, 0.17, { emissive: 0.85 });
  let acc = 0;
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 1 / 20) return;
    acc = 0;
    const ctx = d.ctx;
    const cx = S / 2, cy = 190, ppd = 4.2;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, S, S); ctx.clip();
    ctx.translate(cx, cy);
    ctx.rotate(-st.roll * RAD);
    const hy = st.pitch * ppd;
    ctx.fillStyle = '#2f7fd6'; ctx.fillRect(-400, -800 + hy, 800, 800);
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(-400, hy, 800, 800);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    line(ctx, -400, hy, 400, hy);
    ctx.lineWidth = 2;
    for (let a = -80; a <= 80; a += 10) {
      if (!a || Math.abs(a - st.pitch) > 35) continue;
      const y = hy - a * ppd;
      line(ctx, -40, y, 40, y);
      label(ctx, String(Math.abs(a)), -60, y, 16);
      label(ctx, String(Math.abs(a)), 60, y, 16);
    }
    ctx.restore();
    // aircraft symbol
    ctx.strokeStyle = '#ffd400'; ctx.lineWidth = 6;
    line(ctx, cx - 80, cy, cx - 30, cy); line(ctx, cx + 30, cy, cx + 80, cy);
    ctx.fillStyle = '#ffd400'; ctx.fillRect(cx - 4, cy - 4, 8, 8);
    // data
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(0, 0, S, 40); ctx.fillRect(0, S - 40, S, 40);
    ctx.fillRect(6, cy - 20, 92, 40); ctx.fillRect(S - 116, cy - 20, 110, 40);
    txt(ctx, pad3(st.hdg), cx, 21, 24, '#ffffff');
    txt(ctx, String(Math.round(st.iasKt)), 90, cy + 1, 26, '#ffffff', 'right');
    txt(ctx, String(Math.round(st.altFt / 10) * 10), S - 14, cy + 1, 26, '#ffffff', 'right');
    txt(ctx, `G ${st.gLoad.toFixed(1)}   M ${st.mach.toFixed(2)}   α ${Math.round(st.alpha / RAD)}`, cx, S - 20, 20, '#4be37a');
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- warning strip
function buildWarnStrip(spec) {
  const W = 512, H = 72;
  const d = new CanvasDisplay(W, H, 0.26, 0.0366, { emissive: 0.9 });
  const cells = [
    { t: 'PARK BRK', col: '#ffb020', on: (st, fm) => fm.controls.parkingBrake },
    { t: 'ENGINE', col: '#ff3b30', on: (st, fm) => !fm.engineRunning },
    { t: 'LOW FUEL', col: '#ffb020', on: (st, fm) => fm.fuel.left + fm.fuel.right < spec.fuel.capacity * 0.1 },
    { t: 'AOA', col: '#ff3b30', on: (st) => !st.onGround && st.alpha > spec.fbw.alphaMax - 3 * RAD },
  ];
  let last = '';
  d.update = (st, fm) => {
    const states = cells.map((c) => c.on(st, fm));
    const key = states.join();
    if (key === last) return;
    last = key;
    const ctx = d.ctx;
    ctx.fillStyle = '#0d0d0d'; ctx.fillRect(0, 0, W, H);
    cells.forEach((c, i) => {
      const x = 6 + i * 126;
      ctx.fillStyle = states[i] ? c.col : '#2a2a2a';
      ctx.fillRect(x, 8, 118, H - 16);
      label(ctx, c.t, x + 59, H / 2 + 1, 22, states[i] ? '#111' : '#5a5a5a');
    });
    d.end();
  };
  return d;
}

/** fill an InstrumentPanel with the fighter cockpit */
export function layoutJet(panel, spec, world, mapImage) {
  const pz = -5.63; // instrument panel face
  panel.placeRect(buildEnginePage(spec), -0.3, 0.56, 0.17, 0.17, pz);
  panel.gps = panel.placeRect(buildGps(world, mapImage), 0, 0.545, 0.26, 0.179, pz);
  panel.placeRect(buildAttitudePage(), 0.3, 0.56, 0.17, 0.17, pz);
  panel.placeRect(buildWarnStrip(spec), 0, 0.715, 0.26, 0.0366, pz);
  // kneeboard tablet on the left canopy rail
  panel.placeEfb([-0.4, 0.84, -5.32], [-0.5, 0.6], 0.72);
  const hud = buildHud(spec, panel);
  panel.cp.add(hud.mesh);
  panel.hudMesh = hud.mesh;
  panel.list.push(hud);
}
