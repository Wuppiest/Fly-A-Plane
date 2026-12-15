// Airliner glass cockpit (inspired by the A320 family): two primary flight
// displays, two navigation displays, the engine/warning display (E/WD), the
// system display (gear, fuel, spoilers) and the flight control unit strip
// on the glareshield. Everything is drawn on canvases inside the 3D cockpit.
import { clamp } from '../util/noise.js';
import { CanvasDisplay, buildGps, MONO } from './instruments.js';

const RAD = Math.PI / 180;
const KG_PER_GAL = 2.72;
const GREEN = '#36e05a', AMBER = '#ffb020', CYAN = '#3fd2ff', MAG = '#ff5cff', RED = '#ff3b30', WHITE = '#ffffff', GREY = '#8d96a0';

function txt(ctx, t, x, y, size, color, align = 'center') {
  ctx.fillStyle = color; ctx.font = `bold ${size}px ${MONO}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}
function line(ctx, x0, y0, x1, y1) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
const pad3 = (n) => String(((Math.round(n) % 360) + 360) % 360).padStart(3, '0');
const SCREEN = 0.21;
const grossKg = (spec, fm) => spec.mass + (fm.fuel.left + fm.fuel.right) * KG_PER_GAL - spec.fuel.capacity * KG_PER_GAL / 2;

/** throttle in thrust-lever detents */
function thrustMode(th) {
  if (th > 0.97) return 'TOGA';
  if (th > 0.85) return 'FLX';
  if (th > 0.6) return 'CL';
  if (th < 0.02) return 'IDLE';
  return 'MAN';
}

// ---------------------------------------------------------------- PFD
function buildPfd(spec) {
  const S = 512;
  const d = new CanvasDisplay(S, S, SCREEN, SCREEN, { emissive: 0.85 });
  const vs = spec.vspeeds, F = spec.fbw;
  let acc = 0;
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 1 / 24) return;
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, S);
    const cx = 236, cy = 262, ppd = 6.2;

    // ---- attitude
    ctx.save();
    ctx.beginPath(); ctx.rect(96, 84, 284, 330); ctx.clip();
    ctx.translate(cx, cy);
    ctx.rotate(-st.roll * RAD);
    const hy = st.pitch * ppd;
    ctx.fillStyle = '#2a7fd8'; ctx.fillRect(-500, -1000 + hy, 1000, 1000);
    ctx.fillStyle = '#8a5a2e'; ctx.fillRect(-500, hy, 1000, 1000);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 3;
    line(ctx, -500, hy, 500, hy);
    ctx.lineWidth = 2;
    for (let a = -30; a <= 30; a += 2.5) {
      if (!a || Math.abs(a - st.pitch) > 22) continue;
      const y = hy - a * ppd;
      const w = a % 10 === 0 ? 46 : a % 5 === 0 ? 24 : 10;
      line(ctx, -w, y, w, y);
      if (a % 10 === 0) { txt(ctx, String(Math.abs(a)), -w - 18, y, 17, WHITE); txt(ctx, String(Math.abs(a)), w + 18, y, 17, WHITE); }
    }
    // roll scale with the bank protection marks
    ctx.restore();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 150, -Math.PI / 2 - 45 * RAD, -Math.PI / 2 + 45 * RAD); ctx.stroke();
    for (const a of [-45, -30, -20, -10, 0, 10, 20, 30, 45]) {
      const r = -Math.PI / 2 + a * RAD;
      line(ctx, Math.cos(r) * 150, Math.sin(r) * 150, Math.cos(r) * (a % 30 === 0 || a === 0 ? 164 : 158), Math.sin(r) * (a % 30 === 0 || a === 0 ? 164 : 158));
    }
    if (F && F.bankMax) {
      ctx.strokeStyle = GREEN;
      for (const sgn of [-1, 1]) {
        const r = -Math.PI / 2 + sgn * F.bankMax;
        for (const dr of [146, 156]) line(ctx, Math.cos(r - 0.03) * dr, Math.sin(r - 0.03) * dr, Math.cos(r + 0.03) * dr, Math.sin(r + 0.03) * dr);
      }
    }
    // roll pointer + sideslip index
    ctx.rotate(-st.roll * RAD);
    ctx.fillStyle = '#ffe14a';
    ctx.beginPath(); ctx.moveTo(0, -148); ctx.lineTo(-10, -132); ctx.lineTo(10, -132); ctx.closePath(); ctx.fill();
    const slip = clamp(st.beta / RAD, -10, 10) * 2.5;
    ctx.fillRect(-11 + slip, -128, 22, 6);
    ctx.restore();
    // aircraft symbol
    ctx.strokeStyle = '#111'; ctx.lineWidth = 9;
    line(ctx, cx - 92, cy, cx - 40, cy); line(ctx, cx + 40, cy, cx + 92, cy);
    ctx.strokeStyle = '#ffe14a'; ctx.lineWidth = 5;
    line(ctx, cx - 90, cy, cx - 42, cy); line(ctx, cx - 42, cy, cx - 42, cy + 14);
    line(ctx, cx + 42, cy, cx + 90, cy); line(ctx, cx + 42, cy, cx + 42, cy + 14);
    ctx.fillStyle = '#ffe14a'; ctx.fillRect(cx - 5, cy - 5, 10, 10);

    // ---- speed tape (left)
    const ias = Math.max(30, st.iasKt), kpp = 3.4; // px per knot
    ctx.save();
    ctx.beginPath(); ctx.rect(6, 84, 82, 352); ctx.clip();
    ctx.fillStyle = '#3c4249'; ctx.fillRect(6, 84, 82, 352);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 2;
    for (let k = Math.floor((ias - 60) / 10) * 10; k <= ias + 60; k += 10) {
      if (k < 30) continue;
      const y = cy - (k - ias) * kpp;
      line(ctx, 74, y, 88, y);
      if (k % 20 === 0) txt(ctx, String(k), 66, y, 20, WHITE, 'right');
    }
    // alpha protection (amber/black) and alpha max (red) band at the bottom, VMAX at the top
    const vprot = vs.vs0 * (fm.flapIndex ? 1.05 : 1.15), vmax = fm.flapIndex ? vs.vfe : vs.vne;
    const yProt = cy - (vprot - ias) * kpp;
    ctx.fillStyle = AMBER; ctx.fillRect(80, yProt, 8, 400);
    const yMin = cy - (vprot * 0.9 - ias) * kpp;
    ctx.fillStyle = RED; ctx.fillRect(80, yMin, 8, 400);
    const yMax = cy - (vmax - ias) * kpp;
    for (let y = yMax; y > 0; y -= 14) { ctx.fillStyle = RED; ctx.fillRect(80, y - 7, 8, 7); }
    ctx.restore();
    // speed reference line
    ctx.fillStyle = '#ffe14a'; ctx.fillRect(6, cy - 2, 94, 4);
    ctx.beginPath(); ctx.moveTo(96, cy); ctx.lineTo(108, cy - 9); ctx.lineTo(108, cy + 9); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#000'; ctx.fillRect(8, cy - 19, 62, 38);
    txt(ctx, String(Math.round(st.iasKt)), 66, cy + 1, 28, '#ffe14a', 'right');
    txt(ctx, `M.${String(Math.round(clamp(st.mach, 0, 0.99) * 100)).padStart(2, '0')}`, 46, 456, 20, GREEN);

    // ---- altitude tape (right)
    const alt = st.altFt, fpp = 0.42; // px per foot
    ctx.save();
    ctx.beginPath(); ctx.rect(392, 84, 72, 352); ctx.clip();
    ctx.fillStyle = '#3c4249'; ctx.fillRect(392, 84, 72, 352);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 2;
    for (let a = Math.floor((alt - 500) / 100) * 100; a <= alt + 500; a += 100) {
      const y = cy - (a - alt) * fpp;
      line(ctx, 392, y, 404, y);
      if (a % 500 === 0) txt(ctx, String(Math.round(a / 100)), 456, y, 20, WHITE, 'right');
    }
    // ground (radio altitude) as a red band
    const yGnd = cy + st.aglFt * fpp;
    if (yGnd < 440) { ctx.fillStyle = RED; ctx.fillRect(392, yGnd, 10, 400); }
    ctx.restore();
    ctx.fillStyle = '#000'; ctx.fillRect(398, cy - 19, 72, 38);
    ctx.strokeStyle = '#ffe14a'; ctx.strokeRect(398, cy - 19, 72, 38);
    txt(ctx, String(Math.round(alt / 10) * 10), 466, cy + 1, 22, GREEN, 'right');
    // vertical speed scale
    ctx.fillStyle = '#2a2f35'; ctx.fillRect(474, 130, 34, 264);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 2;
    const vsY = (f) => cy - Math.sign(f) * Math.min(1, Math.sqrt(Math.abs(f) / 6000)) * 125;
    for (const f of [-6000, -2000, -1000, 0, 1000, 2000, 6000]) line(ctx, 474, vsY(f), 484, vsY(f));
    const vsv = st.vsLag;
    ctx.strokeStyle = Math.abs(vsv) > 6000 ? AMBER : GREEN; ctx.lineWidth = 4;
    line(ctx, 510, cy, 478, vsY(vsv));
    if (Math.abs(vsv) > 200) txt(ctx, String(Math.round(Math.abs(vsv) / 100)), 491, vsv > 0 ? 118 : 406, 18, GREEN);

    // ---- heading tape (bottom)
    ctx.save();
    ctx.beginPath(); ctx.rect(110, 432, 252, 46); ctx.clip();
    ctx.fillStyle = '#3c4249'; ctx.fillRect(110, 432, 252, 46);
    ctx.strokeStyle = WHITE; ctx.lineWidth = 2;
    for (let h = Math.floor((st.hdg - 25) / 5) * 5; h <= st.hdg + 25; h += 5) {
      const x = cx + (h - st.hdg) * 5.6;
      const hh = ((h % 360) + 360) % 360;
      line(ctx, x, 432, x, hh % 10 === 0 ? 446 : 440);
      if (hh % 10 === 0) txt(ctx, String(hh / 10), x, 462, 18, WHITE);
    }
    ctx.restore();
    ctx.fillStyle = '#ffe14a'; ctx.fillRect(cx - 2, 426, 4, 20);

    // ---- flight mode annunciator (top)
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, 78);
    ctx.strokeStyle = '#59616b'; ctx.lineWidth = 2;
    for (const x of [100, 200, 300, 400]) line(ctx, x, 6, x, 70);
    const th = fm.controls.throttle;
    txt(ctx, thrustMode(th), 50, 22, 19, th > 0.85 ? WHITE : GREEN);
    txt(ctx, `${Math.round(th * 100)}%`, 50, 50, 17, CYAN);
    txt(ctx, fm.flapIndex ? spec.flaps.labels[fm.flapIndex] : 'CLEAN', 150, 22, 16, GREEN);
    txt(ctx, fm.gearPos > 0.99 ? 'GEAR DN' : fm.gearPos < 0.01 ? 'GEAR UP' : 'GEAR ↕', 150, 50, 16, fm.gearPos > 0.01 && fm.gearPos < 0.99 ? AMBER : WHITE);
    const vsHold = Math.round(st.vsLag / 100) * 100;
    txt(ctx, st.onGround ? 'GND' : Math.abs(vsHold) < 150 ? 'ALT' : `V/S${vsHold > 0 ? '+' : ''}${vsHold}`, 250, 22, 16, GREEN);
    txt(ctx, `HDG ${pad3(st.hdg)}`, 250, 50, 16, GREEN);
    txt(ctx, fm.spoilers > 0.05 ? 'SPLR' : '', 350, 22, 18, fm.spoilers > 0.05 ? WHITE : GREEN);
    if (fm.maneuver) txt(ctx, 'MANÖVER', 456, 22, 17, AMBER);
    else if (spec.boeing) txt(ctx, 'ASSIST', 456, 22, 17, fm.assist ? GREEN : AMBER);
    else txt(ctx, fm.assist ? 'NORMAL' : 'DIRECT', 456, 22, 17, fm.assist ? GREEN : AMBER);
    const lawTxt = spec.boeing ? (fm.assist && !fm.maneuver ? 'ON' : 'OFF') : 'LAW';
    txt(ctx, lawTxt, 456, 50, 17, fm.maneuver || !fm.assist ? AMBER : GREEN);
    // warnings
    let warn = '';
    const blink = Math.floor(performance.now() / 300) % 2 === 0;
    if (!st.onGround && st.vsFpm < -1000 && st.aglFt < 2500 && st.aglFt / (-st.vsFpm / 60) < 7) warn = 'PULL UP';
    else if (!st.onGround && !fm.maneuver && st.stall) warn = 'STALL';
    else if (!st.onGround && fm.gearPos < 0.99 && st.aglFt < 750 && st.vsFpm < -200) warn = 'L/G NOT DOWN';
    if (warn && blink) {
      ctx.fillStyle = '#000'; ctx.fillRect(cx - 100, 340, 200, 40);
      txt(ctx, warn, cx, 361, 26, RED);
    }
    // flight mode annunciator (autopilot / autothrottle)
    {
      const ap = fm.ap;
      ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, 70);
      ctx.strokeStyle = '#59616b'; ctx.lineWidth = 2;
      for (const x of [104, 208, 312, 416]) line(ctx, x, 6, x, 64);
      if (ap && (ap.on || ap.athr)) {
        const appr = ap.lat === 'APPR';
        const col = [
          ap.athr ? (ap.phase === 'FLARE' ? 'RETARD' : 'SPEED') : '',
          ap.on ? (appr ? (ap.phase === 'G/S' || ap.phase === 'FLARE' ? (ap.phase === 'FLARE' ? 'FLARE' : 'G/S') : 'ALT') : ap.vert === 'VS' ? 'V/S' : Math.abs(ap.alt - st.altFt) < 60 ? 'ALT' : 'ALT*') : '',
          ap.on ? (appr ? (ap.phase === 'ZUM ANFLUG' ? 'NAV' : ap.phase === 'LOC*' ? 'LOC*' : ap.phase === 'FLARE' ? 'FLARE' : 'LOC') : ap.lat === 'NAV' ? 'NAV' : 'HDG') : '',
          appr && ap.on ? 'CAT 3' : '',
          [ap.on ? 'AP1' : '', ap.athr ? 'A/THR' : ''].filter(Boolean).join(' '),
        ];
        col.forEach((t, i) => { if (t) txt(ctx, t, 52 + i * 104, 26, 19, i === 4 ? WHITE : GREEN); });
        if (ap.on && ap.lat !== 'APPR') txt(ctx, ap.lat === 'HDG' ? String(ap.hdg).padStart(3, '0') : ap.target || '', 260, 52, 16, '#4fd2ff');
        if (ap.on && ap.vert === 'ALT' && ap.lat !== 'APPR') txt(ctx, String(ap.alt), 156, 52, 16, '#4fd2ff');
        if (ap.athr && ap.phase !== 'FLARE') txt(ctx, String(ap.spd), 52, 52, 16, '#4fd2ff');
      }
    }
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- ND (moving map in a compass rose frame)
function buildNd(spec, world, mapImage) {
  const S = 512;
  const d = new CanvasDisplay(S, S, SCREEN, SCREEN, { emissive: 0.8 });
  const gps = buildGps(world, mapImage);
  d.update = (st, fm, dt) => {
    gps.update(st, fm, dt);
    const ctx = d.ctx;
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, S);
    ctx.drawImage(gps.canvas, 0, 74, S, Math.round((S * gps.canvas.height) / gps.canvas.width));
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, 74); ctx.fillRect(0, 74 + 353, S, 100);
    txt(ctx, `GS ${Math.round(st.gs)}`, 14, 24, 20, WHITE, 'left');
    txt(ctx, `TAS ${Math.round(st.tas * 1.944)}`, 14, 52, 20, WHITE, 'left');
    txt(ctx, pad3(st.hdg), S / 2, 30, 30, '#ffe14a');
    txt(ctx, 'MAP', S - 14, 24, 20, GREEN, 'right');
    txt(ctx, 'HDG', S - 14, 52, 20, GREEN, 'right');
    txt(ctx, `ALT ${Math.round(st.altFt / 100) * 100}`, 14, 470, 20, CYAN, 'left');
    txt(ctx, `GW ${(grossKg(spec, fm) / 1000).toFixed(1)} T`, S - 14, 470, 20, GREEN, 'right');
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- E/WD (engines + memo)
function buildEwd(spec) {
  const S = 512;
  const d = new CanvasDisplay(S, S, SCREEN, SCREEN, { emissive: 0.85 });
  const E = spec.engine;
  let acc = 0;
  const four = spec.engine.count >= 4, six = spec.engine.count === 6;
  const R = six ? 29 : four ? 40 : 62, fs = six ? 14 : four ? 18 : 24;
  const dial = (ctx, cx, cy, value, max, label, fmt, red) => {
    const a0 = 150 * RAD, a1 = 390 * RAD;
    ctx.lineWidth = 4; ctx.strokeStyle = WHITE;
    ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke();
    ctx.strokeStyle = RED; ctx.beginPath(); ctx.arc(cx, cy, R, a0 + (a1 - a0) * red, a1); ctx.stroke();
    const f = clamp(value / max, 0, 1.05);
    const a = a0 + (a1 - a0) * f;
    ctx.strokeStyle = GREEN; ctx.lineWidth = 5;
    line(ctx, cx, cy, cx + Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4));
    const bw = six ? 42 : four ? 56 : 74, bh = six ? 22 : four ? 26 : 34;
    ctx.fillStyle = '#05070a'; ctx.fillRect(cx - 6, cy + 6, bw, bh);
    ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cx - 6, cy + 6, bw, bh);
    txt(ctx, fmt(value), cx + bw - 10, cy + 6 + bh / 2, fs, GREEN, 'right');
    if (!four) txt(ctx, label, 256, cy, 20, WHITE);
  };
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 0.1) return;
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, S);
    // N1 follows the spool (idle ~22 %, takeoff ~100 %); EGT follows thrust
    const n1 = fm.engineRunning ? fm.rpm : Math.max(0, fm.rpm);
    const egt = fm.engineRunning ? 380 + fm.spool * 520 : 40;
    const cxs = six ? [40, 120, 200, 296, 376, 456] : four ? [62, 182, 322, 442] : [120, 392];
    for (const cx of cxs) {
      dial(ctx, cx, 92, n1, 110, 'N1 %', (v) => (four ? v.toFixed(0) : v.toFixed(1)), 101 / 110);
      dial(ctx, cx, 222, egt, 1100, 'EGT °C', (v) => String(Math.round(v / 5) * 5), 0.95);
    }
    if (four) { txt(ctx, 'N1 %', 252, 40, 18, WHITE); txt(ctx, 'EGT', 252, 170, 18, WHITE); }
    const ff = fm.engineRunning ? (E.gphIdle + E.gphMil * fm.spool) * KG_PER_GAL / cxs.length : 0;
    txt(ctx, 'FF KG/H', 256, 316, 18, WHITE);
    for (const cx of six ? [56, 136, 216, 312, 392, 472] : four ? [90, 180, 332, 422] : [120, 392]) txt(ctx, String(Math.round(ff / 10) * 10), cx, 316, six ? 15 : four ? 18 : 22, GREEN);
    const fob = (fm.fuel.left + fm.fuel.right) * KG_PER_GAL;
    const low = fob < spec.fuel.capacity * KG_PER_GAL * 0.1;
    txt(ctx, 'FOB:', 24, 362, 22, WHITE, 'left');
    txt(ctx, `${Math.round(fob / 10) * 10} KG`, 220, 362, 24, low ? AMBER : GREEN, 'right');
    // flap position indicator
    txt(ctx, 'FLAP', 392, 346, 18, WHITE);
    const n = spec.flaps.positions.length - 1;
    const fpos = clamp(fm.flapsDeg / spec.flaps.positions[n], 0, 1);
    ctx.strokeStyle = GREY; ctx.lineWidth = 2;
    for (let i = 0; i <= n; i++) { const x = 310 + i * (170 / n); line(ctx, x, 366, x, 376); }
    ctx.fillStyle = fm.flapsMoving ? CYAN : GREEN;
    ctx.fillRect(310 + fpos * 170 - 7, 360, 14, 14);
    txt(ctx, spec.flaps.labels[fm.flapIndex], 392, 392, 18, fm.flapsMoving ? CYAN : GREEN);
    // memo
    ctx.strokeStyle = '#59616b'; line(ctx, 10, 414, S - 10, 414);
    const memo = [];
    if (fm.controls.parkingBrake) memo.push(['PARK BRK', GREEN]);
    if (fm.spoilers > 0.05) memo.push(fm.state.onGround ? ['GND SPLRS', GREEN] : ['SPEED BRK', fm.controls.throttle > 0.5 ? AMBER : GREEN]);
    if (!fm.engineRunning) memo.push(['ENG FAIL', RED]);
    if (low) memo.push(['FUEL LO LVL', AMBER]);
    if (fm.maneuver) memo.push(['FBW OFF – MANÖVER', AMBER]);
    else if (!fm.assist) memo.push([spec.boeing ? 'FLT ASSIST OFF' : 'DIRECT LAW', AMBER]);
    if (fm.gearPos > 0.01 && fm.gearPos < 0.99) memo.push(['L/G IN TRANSIT', AMBER]);
    memo.slice(0, 4).forEach(([t, col], i) => txt(ctx, t, 24 + (i % 2) * 250, 440 + Math.floor(i / 2) * 32, 20, col, 'left'));
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- SD: wheel page
function buildSd(spec) {
  const S = 512;
  const d = new CanvasDisplay(S, S, SCREEN, SCREEN, { emissive: 0.85 });
  let acc = 0;
  const tri = (ctx, x, y, col) => {
    ctx.fillStyle = col;
    for (const dx of [-26, 26]) {
      ctx.beginPath(); ctx.moveTo(x + dx - 18, y - 12); ctx.lineTo(x + dx + 18, y - 12); ctx.lineTo(x + dx, y + 16); ctx.closePath(); ctx.fill();
    }
  };
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 0.1) return;
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, S, S);
    txt(ctx, 'WHEEL', 18, 24, 24, WHITE, 'left');
    ctx.strokeStyle = WHITE; line(ctx, 18, 40, 110, 40);
    const g = fm.gearPos;
    const col = g > 0.99 && fm.gearDown ? GREEN : g < 0.01 ? '#22272d' : RED;
    tri(ctx, 256, 92, col);
    tri(ctx, 130, 200, col);
    tri(ctx, 382, 200, col);
    txt(ctx, g > 0.99 ? 'GEAR DOWN' : g < 0.01 ? 'GEAR UP' : 'GEAR TRANSIT', 256, 150, 20, g > 0.99 ? GREEN : g < 0.01 ? WHITE : AMBER);
    // brakes: temperature grows with braking at speed (just for show)
    const brk = fm.controls.brake > 0 || fm.controls.parkingBrake;
    txt(ctx, 'BRAKES', 256, 252, 18, WHITE);
    for (const x of [100, 160, 352, 412]) {
      ctx.strokeStyle = GREY; ctx.strokeRect(x - 24, 268, 48, 30);
      txt(ctx, brk && st.onGround ? 'ON' : '--', x, 284, 18, brk && st.onGround ? GREEN : GREY);
    }
    if (fm.controls.parkingBrake) txt(ctx, 'PARK BRK', 256, 320, 22, GREEN);
    // spoilers
    txt(ctx, 'SPLRS', 256, 356, 18, WHITE);
    for (let i = 0; i < 10; i++) {
      const x = 60 + i * 44 + (i >= 5 ? 20 : 0);
      const up = fm.spoilers > 0.05 || (i < 5 ? fm.surf.ail > 0.3 : fm.surf.ail < -0.3);
      ctx.fillStyle = up ? GREEN : '#2a3038';
      ctx.beginPath(); ctx.moveTo(x, 392); ctx.lineTo(x + 30, 392); ctx.lineTo(x + 15, up ? 368 : 384); ctx.closePath(); ctx.fill();
    }
    // bottom status line
    ctx.strokeStyle = '#59616b'; line(ctx, 10, 418, S - 10, 418);
    const fob = (fm.fuel.left + fm.fuel.right) * KG_PER_GAL;
    txt(ctx, `GW ${Math.round(grossKg(spec, fm) / 10) * 10} KG`, 18, 446, 20, GREEN, 'left');
    txt(ctx, `FOB ${Math.round(fob)} KG`, S - 18, 446, 20, GREEN, 'right');
    txt(ctx, `G LOAD ${st.gLoad.toFixed(1)}`, 18, 478, 20, Math.abs(st.gLoad - 1) > 1.2 ? AMBER : GREEN, 'left');
    txt(ctx, `CAB ALT ${Math.round(Math.min(st.altFt, 8000) / 50) * 50} FT`, S - 18, 478, 20, GREEN, 'right');
    d.end();
  };
  return d;
}

// ---------------------------------------------------------------- FCU strip on the glareshield
function buildFcu() {
  const W = 1024, H = 64;
  const d = new CanvasDisplay(W, H, 0.9, 0.0563, { emissive: 0.8 });
  let acc = 0;
  d.update = (st, fm, dt) => {
    acc += dt;
    if (acc < 0.2) return;
    acc = 0;
    const ctx = d.ctx;
    ctx.fillStyle = '#5a636e'; ctx.fillRect(0, 0, W, H);
    const win = (x, w, lab, val) => {
      ctx.fillStyle = '#0b0d10'; ctx.fillRect(x, 20, w, 38);
      txt(ctx, lab, x + w / 2, 10, 13, WHITE);
      txt(ctx, val, x + w / 2, 40, 26, '#ff9a3c');
    };
    const ap = fm.ap;
    win(150, 110, 'SPD', ap && ap.athr ? String(ap.spd) : '---');
    win(330, 110, 'HDG', ap && ap.on && ap.lat === 'HDG' ? pad3(ap.hdg) : '---');
    win(520, 150, 'ALT', String(ap ? ap.alt : Math.round(st.altFt / 100) * 100));
    win(740, 130, 'V/S', ap && ap.on && ap.vert === 'VS' ? `${ap.vs >= 0 ? '+' : '-'}${String(Math.round(Math.abs(ap.vs) / 100)).padStart(2, '0')}oo` : '-----');
    // annunciator buttons (FD / LS / AP1 / A/THR)
    for (const [x, t, on] of [[40, 'FD', true], [90, 'LS', !!(ap && ap.lat === 'APPR')], [905, 'AP1', !!(ap && ap.on)], [965, 'A/THR', !!(ap && ap.athr)]]) {
      ctx.fillStyle = '#2b3036'; ctx.fillRect(x - 22, 18, 44, 40);
      if (on) { ctx.fillStyle = GREEN; ctx.fillRect(x - 12, 22, 24, 4); }
      txt(ctx, t, x, 42, 14, WHITE);
    }
    d.end();
  };
  return d;
}

/** fill an InstrumentPanel with the airliner cockpit */
export function layoutAirbus(panel, spec, world, mapImage) {
  const pz = -13.695; // panel face (z -13.70)
  const y = 0.43;
  panel.placeRect(buildPfd(spec), -0.8, y, SCREEN, SCREEN, pz);
  panel.gps = panel.placeRect(buildNd(spec, world, mapImage), -0.555, y, SCREEN, SCREEN, pz);
  panel.placeRect(buildEwd(spec), 0, y, SCREEN, SCREEN, pz);
  panel.placeRect(buildSd(spec), 0, y - 0.235, SCREEN, SCREEN, pz);
  panel.placeRect(buildNd(spec, world, mapImage), 0.555, y, SCREEN, SCREEN, pz);
  panel.placeRect(buildPfd(spec), 0.8, y, SCREEN, SCREEN, pz);
  // FCU on the rear face of the glareshield (z -13.68)
  panel.placeRect(buildFcu(), 0, 0.615, 0.9, 0.0563, -13.676, false);
  // tablet on the captain's side window sill
  panel.placeEfb([-1.02, 0.5, -12.95], [-0.35, 1.05], 0.85);
}
