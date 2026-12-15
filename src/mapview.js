// Map window of the Tab toolbar. North up, centred on the aircraft; mouse
// wheel or the +/- buttons zoom from the whole country down to a few km.
// Clicking an airport makes it the autopilot's destination.
import { HALF, WORLD_SIZE } from './world/dims.js';

const NM = 1852;

export class MapView {
  constructor(world) {
    this.world = world;
    this.el = document.createElement('div');
    this.el.id = 'bigmap';
    this.el.className = 'hidden';
    this.el.innerHTML = `
      <canvas></canvas>
      <div class="bm-zoom"><button data-z="-1">+</button><button data-z="1">−</button></div>
      <div class="bm-hint">Flughafen anklicken = Ziel für den Autopiloten</div>
      <div class="bm-info"></div>`;
    document.body.appendChild(this.el);
    this.el.querySelectorAll('.bm-zoom button').forEach((b) => b.addEventListener('click', () => this.zoomBy(+b.dataset.z * 2)));
    this.el.addEventListener('wheel', (e) => { e.preventDefault(); this.zoomBy(Math.sign(e.deltaY)); }, { passive: false });
    this.el.querySelector('canvas').addEventListener('click', (e) => this.pick(e));
    this.onPick = null;
    this.canvas = this.el.querySelector('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.info = this.el.querySelector('.bm-info');
    this.open = false;
    this.zoom = 3; // 1 = whole map fits the screen
    this.acc = 0;
    this.trail = [];
    this.trailT = 0;
  }

  /** click: nearest airport within reach becomes the autopilot destination */
  pick(e) {
    const v = this._view;
    if (!v || !this.onPick) return;
    const r = this.canvas.getBoundingClientRect();
    const px = (e.clientX - r.left) * v.dpr, py = (e.clientY - r.top) * v.dpr;
    let best = null, bd = 30 * v.dpr;
    for (const ap of this.world.airports) {
      const d = Math.hypot(v.W / 2 + (ap.x - v.cx) * v.sc - px, v.H / 2 + (ap.z - v.cz) * v.sc - py);
      if (d < bd) { bd = d; best = ap; }
    }
    if (best) { this.onPick(best); this.acc = 1; }
  }

  toggle(force) {
    this.open = force === undefined ? !this.open : force;
    this.el.classList.toggle('hidden', !this.open);
    this.acc = 1;
  }

  resetTrail() { this.trail = []; this.trailT = 0; }

  /** wheel steps (+ = out) */
  zoomBy(steps) {
    if (!steps) return;
    this.zoom = Math.min(24, Math.max(1, this.zoom * Math.pow(1.25, -steps)));
    this.acc = 1;
  }

  update(dt, fm) {
    // trail of the flight, kept also while the map is closed
    this.trailT += dt;
    if (this.trailT > 2 && !fm.crashed) {
      this.trailT = 0;
      const last = this.trail[this.trail.length - 1];
      if (!last || Math.hypot(last[0] - fm.pos.x, last[1] - fm.pos.z) > 60) this.trail.push([fm.pos.x, fm.pos.z]);
      if (this.trail.length > 3000) this.trail.splice(0, 500);
    }
    if (!this.open) return;
    this.acc += dt;
    if (this.acc < 1 / 20) return;
    this.acc = 0;
    this.draw(fm);
  }

  draw(fm) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round((this.el.clientWidth || window.innerWidth) * dpr), H = Math.round((this.el.clientHeight || window.innerHeight) * dpr);
    const cv = this.canvas;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    const ctx = this.ctx;
    const world = this.world;
    const fit = (Math.min(W, H) * 0.94) / WORLD_SIZE;
    const sc = fit * this.zoom; // px per metre
    // centre on the aircraft, but keep the map on screen when zoomed out
    const clampC = (p, span) => {
      const half = span / 2 / sc;
      if (half >= HALF) return 0;
      return Math.min(HALF - half, Math.max(-HALF + half, p));
    };
    const cx = clampC(fm.pos.x, W), cz = clampC(fm.pos.z, H);
    const X = (x) => W / 2 + (x - cx) * sc, Y = (z) => H / 2 + (z - cz) * sc;
    this._view = { cx, cz, sc, W, H, dpr };
    const u = dpr;

    ctx.fillStyle = '#0d2a47';
    ctx.fillRect(0, 0, W, H);
    const img = world.mapBase;
    if (img) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, X(-HALF), Y(-HALF), WORLD_SIZE * sc, WORLD_SIZE * sc);
    }
    // rivers and roads as crisp lines
    ctx.lineCap = ctx.lineJoin = 'round';
    const poly = (pts) => {
      ctx.beginPath();
      for (let k = 0; k < pts.length; k += 2) {
        const px = X(pts[k]), py = Y(pts[k + 1]);
        if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.stroke();
    };
    ctx.strokeStyle = 'rgba(70,140,205,0.9)';
    for (const r of world.rivers) { ctx.lineWidth = Math.max(1 * u, [0, 40, 60, 95][r.w] * sc); poly(r.pts); }
    const lines = world.roadNet.lines;
    if (this.zoom > 2.2) {
      ctx.strokeStyle = 'rgba(70,60,55,0.55)';
      ctx.setLineDash([4 * u, 3 * u]);
      ctx.lineWidth = 1.2 * u;
      for (const l of lines) if (l.cls === 5) poly(l.pts);
      ctx.setLineDash([]);
    }
    for (const [cls, color, w, minZoom] of [[3, 'rgba(235,235,225,0.7)', 1.1, 3], [2, 'rgba(250,240,200,0.85)', 1.5, 1.6], [1, '#f2b33d', 2.4, 0]]) {
      if (this.zoom < minZoom) continue;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(w * u, (cls === 1 ? 26 : 11) * sc);
      for (const l of lines) if (l.cls === cls) poly(l.pts);
    }
    // flown path
    if (this.trail.length > 1) {
      ctx.strokeStyle = 'rgba(255,90,210,0.85)';
      ctx.lineWidth = 2.5 * u;
      ctx.setLineDash([7 * u, 5 * u]);
      ctx.beginPath();
      this.trail.forEach(([x, z], i) => (i ? ctx.lineTo(X(x), Y(z)) : ctx.moveTo(X(x), Y(z))));
      ctx.lineTo(X(fm.pos.x), Y(fm.pos.z));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const label = (text, x, y, size, color, weight = 700, align = 'center') => {
      ctx.font = `${weight} ${Math.round(size * u)}px Inter, system-ui, sans-serif`;
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.5 * u;
      ctx.strokeStyle = 'rgba(10,20,30,0.75)';
      ctx.strokeText(text, x, y);
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    };
    // cities: bigger ones first, smaller ones appear when zooming in
    const minR = 1500 / this.zoom;
    for (const c of world.terrain.cities) {
      if (c.r < minR) continue;
      const x = X(c.x), y = Y(c.z);
      if (x < -100 || y < -50 || x > W + 100 || y > H + 50) continue;
      const big = c.sky >= 2;
      ctx.fillStyle = big ? '#fff' : 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.arc(x, y, (big ? 3.5 : 2.5) * u, 0, Math.PI * 2); ctx.fill();
      label(c.name, x, y + 12 * u, big ? 15 : 12.5, big ? '#ffffff' : '#e8eef3', big ? 800 : 600);
    }
    // airports with their runways
    for (const ap of world.airports) {
      const x = X(ap.x), y = Y(ap.z);
      if (x < -80 || y < -80 || x > W + 80 || y > H + 80) continue;
      ctx.strokeStyle = '#ff6fe0';
      ctx.lineWidth = 2 * u;
      ctx.beginPath(); ctx.arc(x, y, 9 * u, 0, Math.PI * 2); ctx.stroke();
      for (const rw of ap.runways) {
        const a = ap.toWorld(rw.s0, rw.t), b = ap.toWorld(rw.s1, rw.t);
        ctx.strokeStyle = '#f4f4f4';
        ctx.lineWidth = Math.max(2 * u, rw.w * sc * 1.2);
        ctx.beginPath(); ctx.moveTo(X(a.x), Y(a.z)); ctx.lineTo(X(b.x), Y(b.z)); ctx.stroke();
      }
      label(ap.id, x + 13 * u, y - 10 * u, 13, '#ff9bea', 800, 'left');
      if (this.zoom > 5) label(ap.name, x + 13 * u, y + 6 * u, 11, '#ffd6f5', 600, 'left');
    }
    // autopilot destination: magenta course line
    const apl = fm.ap;
    if (apl && apl.target) {
      const t = world.airportById(apl.target);
      ctx.strokeStyle = 'rgba(255,80,220,0.9)'; ctx.lineWidth = 3 * u; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(X(fm.pos.x), Y(fm.pos.z)); ctx.lineTo(X(t.x), Y(t.z)); ctx.stroke();
      ctx.beginPath(); ctx.arc(X(t.x), Y(t.z), 15 * u, 0, Math.PI * 2); ctx.stroke();
    }
    // AI traffic: small planes (white on the ground, cyan in the air), call signs when zoomed in
    if (this.traffic) {
      for (const m of this.traffic.markers()) {
        const x = X(m.x), y = Y(m.z);
        if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
        ctx.save();
        ctx.translate(x, y); ctx.rotate(m.hdg);
        ctx.fillStyle = m.ground ? '#e8edf2' : '#5fd0ff';
        ctx.strokeStyle = '#0b1622'; ctx.lineWidth = 1.5 * u;
        const k = 0.6 * u;
        ctx.beginPath();
        ctx.moveTo(0, -12 * k); ctx.lineTo(2.5 * k, -3 * k); ctx.lineTo(11 * k, 3 * k); ctx.lineTo(2.5 * k, 2 * k); ctx.lineTo(2 * k, 8 * k);
        ctx.lineTo(5 * k, 11 * k); ctx.lineTo(-5 * k, 11 * k); ctx.lineTo(-2 * k, 8 * k); ctx.lineTo(-2.5 * k, 2 * k); ctx.lineTo(-11 * k, 3 * k); ctx.lineTo(-2.5 * k, -3 * k);
        ctx.closePath(); ctx.stroke(); ctx.fill();
        ctx.restore();
        if (sc > 0.012 && !m.ground) {
          ctx.fillStyle = '#bfeaff'; ctx.font = `${11 * u}px sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          ctx.fillText(`${m.cs} · ${Math.round(m.alt * 3.281 / 100) * 100} ft`, x + 10 * u, y - 8 * u);
        }
      }
    }
    // aircraft symbol
    {
      const x = X(fm.pos.x), y = Y(fm.pos.z);
      const st = fm.state;
      const a = ((st.gs > 15 ? st.track : st.hdg) * Math.PI) / 180;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.fillStyle = '#ffd23a';
      ctx.strokeStyle = '#1b1b1b';
      ctx.lineWidth = 2 * u;
      ctx.beginPath();
      ctx.moveTo(0, -15 * u); ctx.lineTo(3 * u, -4 * u); ctx.lineTo(14 * u, 3 * u); ctx.lineTo(14 * u, 6 * u); ctx.lineTo(3 * u, 3 * u);
      ctx.lineTo(2 * u, 10 * u); ctx.lineTo(6 * u, 13 * u); ctx.lineTo(-6 * u, 13 * u); ctx.lineTo(-2 * u, 10 * u); ctx.lineTo(-3 * u, 3 * u);
      ctx.lineTo(-14 * u, 6 * u); ctx.lineTo(-14 * u, 3 * u); ctx.lineTo(-3 * u, -4 * u); ctx.closePath();
      ctx.stroke(); ctx.fill();
      // heading line: where the aircraft will be in 2 minutes
      if (st.gs > 15) {
        const len = st.gs * 0.5144 * 120 * sc;
        ctx.strokeStyle = 'rgba(255,210,58,0.8)';
        ctx.setLineDash([4 * u, 4 * u]);
        ctx.beginPath(); ctx.moveTo(0, -16 * u); ctx.lineTo(0, -16 * u - len); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    // scale bar and north arrow
    {
      const target = 160 * u / sc; // metres in ~160 px
      const steps = [1, 2, 5, 10, 20, 25, 50, 100];
      let km = steps.find((s) => s * 1000 >= target * 0.6) || 100;
      const px = km * 1000 * sc;
      const x0 = 28 * u, y0 = H - 34 * u;
      ctx.fillStyle = 'rgba(10,20,30,0.6)';
      ctx.fillRect(x0 - 10 * u, y0 - 26 * u, px + 20 * u, 38 * u);
      ctx.fillStyle = '#fff';
      ctx.fillRect(x0, y0, px, 3 * u);
      ctx.fillRect(x0, y0 - 6 * u, 2 * u, 9 * u);
      ctx.fillRect(x0 + px - 2 * u, y0 - 6 * u, 2 * u, 9 * u);
      label(`${km} km · ${(km * 1000 / NM).toFixed(1)} NM`, x0 + px / 2, y0 - 13 * u, 12, '#fff', 700);
      const nx = W - 46 * u, ny = 90 * u;
      ctx.fillStyle = 'rgba(10,20,30,0.6)';
      ctx.beginPath(); ctx.arc(nx, ny, 22 * u, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ff5a4a';
      ctx.beginPath(); ctx.moveTo(nx, ny - 16 * u); ctx.lineTo(nx + 6 * u, ny + 2 * u); ctx.lineTo(nx - 6 * u, ny + 2 * u); ctx.closePath(); ctx.fill();
      label('N', nx, ny + 10 * u, 11, '#fff', 800);
    }
    // info panel
    const st = fm.state;
    const near = world.nearestAirport(fm.pos.x, fm.pos.z);
    const ap = near.airport;
    let brg = (Math.atan2(ap.x - fm.pos.x, -(ap.z - fm.pos.z)) * 180) / Math.PI;
    if (brg < 0) brg += 360;
    const txt = `<b>${Math.round(st.gs)} kt</b> Grundgeschw. · <b>${Math.round(st.altFt).toLocaleString('de-DE')} ft</b> · Kurs <b>${String(Math.round(st.hdg) % 360).padStart(3, '0')}°</b><br>
      Nächster Platz: <b>${ap.id}</b> ${ap.name} · ${(near.dist / NM).toFixed(1)} NM · Kurs ${String(Math.round(brg) % 360).padStart(3, '0')}°`;
    if (txt !== this._txt) { this._txt = txt; this.info.innerHTML = txt; }
  }
}
