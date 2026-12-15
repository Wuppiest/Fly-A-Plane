// Tab toolbar (like the one in modern flight sims): a bar at the top of the
// screen with windows for the map, weather, time of day, the autopilot and
// the aircraft. The flight goes on while it is open; the mouse is free to
// click, and the keys still fly the aircraft.
import { settings, saveSettings } from './settings.js';
import { WEATHER_PRESETS, WEATHER_ORDER, formatHour, sunPosition } from './world/environment.js';
import { WORLDS, WORLD_LIST } from './world/worlds.js';
import { AIRCRAFT } from './game.js';
import { planeIcon } from './menu.js';

const ICONS = {
  map: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14"/>',
  weather: '<circle cx="9" cy="9" r="3.5"/><path d="M9 2v1.6M9 14.4V16M2 9h1.6M14.4 9H16M4 4l1.1 1.1M12.9 12.9L14 14M4 14l1.1-1.1M12.9 5.1L14 4"/><path d="M10 19h8a3.5 3.5 0 0 0-1-6.9 4.5 4.5 0 0 0-8.4 1.4A2.8 2.8 0 0 0 10 19z"/>',
  time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  ap: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="5"/><path d="M12 9.5v2.5h2.5"/>',
  respawn: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/><path d="M12 8.5v4l2.5 1.5"/>',
  ui: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M6 9h3M6 12h2M15 9h3M16 12h2M9 16h6"/>',
  settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/><path d="M4 12h2M10 12h10"/><circle cx="8" cy="12" r="2.2"/>',
  plane: '<path d="M21 15.5v-1.8l-7.5-4.6V4.3a1.5 1.5 0 0 0-3 0v4.8L3 13.7v1.8l7.5-2.2v4.6l-2 1.4V21l3.5-1 3.5 1v-1.7l-2-1.4v-4.6z"/>',
};
const WX_ICONS = {
  clear: '<circle cx="12" cy="12" r="4.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  few: '<circle cx="9" cy="9" r="3.5"/><path d="M9 2.5v1.5M2.5 9H4M4.4 4.4l1 1"/><path d="M9 19h9a3.3 3.3 0 0 0-.8-6.5 4.3 4.3 0 0 0-8 1.3A2.6 2.6 0 0 0 9 19z"/>',
  scattered: '<path d="M5 13h7a2.8 2.8 0 0 0-.6-5.5 3.6 3.6 0 0 0-6.7 1.1A2.2 2.2 0 0 0 5 13z"/><path d="M10 20h8a3.3 3.3 0 0 0-.8-6.5 4.3 4.3 0 0 0-8 1.3A2.6 2.6 0 0 0 10 20z"/>',
  overcast: '<path d="M6 18h12a4 4 0 0 0-1-7.9 5.5 5.5 0 0 0-10.2 1.6A3.2 3.2 0 0 0 6 18z"/>',
  rain: '<path d="M6 14h12a4 4 0 0 0-1-7.9 5.5 5.5 0 0 0-10.2 1.6A3.2 3.2 0 0 0 6 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  storm: '<path d="M6 13h12a4 4 0 0 0-1-7.9 5.5 5.5 0 0 0-10.2 1.6A3.2 3.2 0 0 0 6 13z"/><path d="M12.5 14l-2.5 4h3l-2 4"/>',
  fog: '<path d="M4 8h16M3 12h18M5 16h14M7 20h10"/>',
  snow: '<path d="M6 13h12a4 4 0 0 0-1-7.9 5.5 5.5 0 0 0-10.2 1.6A3.2 3.2 0 0 0 6 13z"/><path d="M8 17v3M6.7 18.5h2.6M16 17v3M14.7 18.5h2.6M12 18v3M10.7 19.5h2.6"/>',
};
const svg = (p, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const pad3 = (n) => String(((Math.round(n) % 360) + 360) % 360).padStart(3, '0');
const NM = 1852;
const compass = (d) => ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'][Math.round((((d % 360) + 360) % 360) / 45) % 8];

export class Toolbar {
  constructor(game) {
    this.game = game;
    this.open = false;
    this.panel = null;
    this.el = document.createElement('div');
    this.el.id = 'toolbar';
    this.el.className = 'hidden';
    const tabs = [['map', 'Karte'], ['weather', 'Wetter'], ['time', 'Zeit'], ['ap', 'Autopilot'], ['plane', 'Flugzeug'], ['settings', 'Einstellungen']];
    this.el.innerHTML = `
      <div class="tb-bar">
        ${tabs.map(([k, l]) => `<button class="tb-btn" data-p="${k}">${svg(ICONS[k])}<span>${l}</span></button>`).join('')}
        <button class="tb-btn" data-p="respawn">${svg(ICONS.respawn)}<span>Respawn</span></button>
        <div class="tb-sep"></div>
        <button class="tb-btn tb-ui" title="Bildschirm-Anzeigen an/aus">${svg(ICONS.ui)}<span data-k="uilabel">UI aus</span></button>
        <div class="tb-sep"></div>
        <div class="tb-clock"><b data-k="clock">--:--</b><span data-k="wxname"></span></div>
        <button class="tb-close" title="Schließen (Tab)">×</button>
      </div>
      <div class="tb-win" data-w="weather">${this.weatherHtml()}</div>
      <div class="tb-win" data-w="time">${this.timeHtml()}</div>
      <div class="tb-win" data-w="ap">${this.apHtml()}</div>
      <div class="tb-win" data-w="plane"></div>
      <div class="tb-win wide" data-w="settings"></div>
      <div class="tb-win" data-w="respawn"></div>`;
    document.body.appendChild(this.el);
    this.k = {};
    this.el.querySelectorAll('[data-k]').forEach((e) => { this.k[e.dataset.k] = e; });
    this.el.querySelectorAll('.tb-btn').forEach((b) => b.addEventListener('click', () => this.show(this.panel === b.dataset.p ? null : b.dataset.p)));
    this.el.querySelector('.tb-close').addEventListener('click', () => this.toggle(false));
    this.uiBtn = this.el.querySelector('.tb-ui');
    this.uiBtn.addEventListener('click', () => { settings.hud = !settings.hud; saveSettings(); this.game.audio.click(); this.syncUi(); if (this.panel === 'settings') this.refreshSettings(); });
    this.syncUi();
    // never keep focus on a button: Space / arrows belong to the aircraft
    this.el.addEventListener('pointerup', () => setTimeout(() => { const a = document.activeElement; if (a && a !== document.body && a.tagName !== 'SELECT') a.blur(); }, 0));
    this.bindWeather();
    this.bindTime();
    this.bindAp();
    this.acc = 0;
  }

  syncUi() {
    this.uiBtn.classList.toggle('act', !!settings.hud);
    this.k.uilabel.textContent = settings.hud ? 'UI an' : 'UI aus';
  }

  get fm() { return this.game.player.fm; }
  get env() { return this.game.world.env; }

  // ------------------------------------------------------------ open / close
  toggle(force) {
    const on = force === undefined ? !this.open : force;
    if (on === this.open) return;
    this.open = on;
    this.el.classList.toggle('hidden', !on);
    if (!on) { this.game.mapView.toggle(false); }
    else { this.show(this.panel); this.refresh(true); }
    this.game.onToolbar(on);
  }

  show(p) {
    this.panel = p;
    this.el.querySelectorAll('.tb-btn').forEach((b) => b.classList.toggle('on', b.dataset.p === p));
    this.el.querySelectorAll('.tb-win').forEach((w) => w.classList.toggle('show', w.dataset.w === p));
    this.game.mapView.toggle(p === 'map' && this.open);
    if (p === 'plane') this.buildPlane();
    if (p === 'respawn') this.buildRespawn();
    if (p === 'settings') this.buildSettings();
    if (p === 'ap') this.fillAirports();
    this.refresh(true);
  }

  update(dt) {
    if (!this.open) return;
    this.acc += dt;
    if (this.acc < 0.2) return;
    this.acc = 0;
    this.refresh(false);
  }

  refresh(full) {
    const env = this.env, fm = this.fm;
    this.k.clock.textContent = formatHour(env.hour);
    this.k.wxname.textContent = WEATHER_PRESETS[env.weather].label;
    if (this.panel === 'weather') this.refreshWeather(full);
    if (this.panel === 'time') this.refreshTime(full);
    if (this.panel === 'ap') this.refreshAp(full);
    if (this.panel === 'plane') this.refreshPlane();
    if (this.panel === 'settings') this.refreshSettings();
    void fm;
  }

  // ------------------------------------------------------------ weather
  weatherHtml() {
    return `<h4>Wetter</h4>
      <div class="tb-grid wx">${WEATHER_ORDER.map((id) => `<button data-wx="${id}">${svg(WX_ICONS[id], 'wx-ico')}<span>${WEATHER_PRESETS[id].label}</span></button>`).join('')}</div>
      <div class="tb-row"><label>Wind aus</label><input type="range" min="0" max="355" step="5" data-s="windDir"><output data-o="windDir"></output></div>
      <div class="tb-row"><label>Windstärke</label><input type="range" min="0" max="40" step="1" data-s="windKt"><output data-o="windKt"></output></div>
      <div class="tb-row"><label>Turbulenz</label><input type="range" min="0" max="100" step="5" data-s="turb"><output data-o="turb"></output></div>
      <div class="tb-row"><label>Sichtweite</label><input type="range" min="1" max="60" step="1" data-s="vis"><output data-o="vis"></output></div>
      <div class="tb-row"><label>Wolkenuntergrenze</label><input type="range" min="300" max="3000" step="50" data-s="base"><output data-o="base"></output></div>`;
  }

  bindWeather() {
    const w = this.el.querySelector('[data-w="weather"]');
    w.querySelectorAll('[data-wx]').forEach((b) => b.addEventListener('click', () => {
      this.env.setWeather(b.dataset.wx, { keepWind: true });
      this.refreshWeather(true);
    }));
    const on = (k, f) => w.querySelector(`[data-s="${k}"]`).addEventListener('input', (e) => { f(+e.target.value); this.refreshWeather(true); });
    on('windDir', (v) => this.env.setWind(undefined, v));
    on('windKt', (v) => this.env.setWind(v));
    on('turb', (v) => { this.env.turb = v / 100; });
    on('vis', (v) => { this.env.vis = v; this.env.apply(); });
    on('base', (v) => this.env.setCloudBase(v));
  }

  refreshWeather(full) {
    const w = this.el.querySelector('[data-w="weather"]'), env = this.env, wind = this.game.world.wind;
    w.querySelectorAll('[data-wx]').forEach((b) => b.classList.toggle('on', b.dataset.wx === env.weather));
    const vals = { windDir: Math.round(wind.fromDeg / 5) * 5 % 360, windKt: Math.round(wind.speed * 1.944), turb: Math.round(env.turb * 100), vis: Math.round(env.vis), base: Math.round(env.cloudBase / 50) * 50 };
    const p = WEATHER_PRESETS[env.weather];
    const txt = {
      windDir: `${pad3(vals.windDir)}° ${compass(vals.windDir)}`, windKt: vals.windKt ? `${vals.windKt} kt` : 'ruhig', turb: vals.turb ? `${vals.turb} %` : 'keine',
      vis: `${vals.vis} km`, base: p.cumulus || p.deck ? `${Math.round(vals.base * 3.281 / 100) * 100} ft` : '–',
    };
    for (const k in vals) {
      const inp = w.querySelector(`[data-s="${k}"]`);
      if (full && document.activeElement !== inp) inp.value = vals[k];
      w.querySelector(`[data-o="${k}"]`).textContent = txt[k];
    }
    w.querySelector('[data-s="base"]').disabled = !(p.cumulus || p.deck);
  }

  // ------------------------------------------------------------ time
  timeHtml() {
    const quick = [['Sonnenaufgang', 6.2], ['Morgen', 8.5], ['Mittag', 13], ['Nachmittag', 16.5], ['Sonnenuntergang', 20.1], ['Nacht', 23]];
    return `<h4>Tageszeit</h4>
      <div class="tb-bigclock"><b data-t="clock">--:--</b><span data-t="sun"></span></div>
      <input class="tb-wide" type="range" min="0" max="1435" step="5" data-t="slider">
      <div class="tb-ticks"><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
      <div class="tb-grid q">${quick.map(([l, h]) => `<button data-h="${h}">${l}</button>`).join('')}</div>
      <h5>Zeit läuft</h5>
      <div class="tb-seg" data-t="rate">${[[0, 'Angehalten'], [1, 'Echtzeit'], [10, '10×'], [100, '100×']].map(([r, l]) => `<button data-r="${r}">${l}</button>`).join('')}</div>`;
  }

  bindTime() {
    const w = this.el.querySelector('[data-w="time"]');
    w.querySelector('[data-t="slider"]').addEventListener('input', (e) => { this.env.setHour(+e.target.value / 60); this.refreshTime(false); });
    w.querySelectorAll('[data-h]').forEach((b) => b.addEventListener('click', () => { this.env.setHour(+b.dataset.h); this.refreshTime(true); }));
    w.querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => { this.env.rate = +b.dataset.r; this.refreshTime(true); }));
  }

  refreshTime(full) {
    const w = this.el.querySelector('[data-w="time"]'), env = this.env;
    w.querySelector('[data-t="clock"]').textContent = formatHour(env.hour);
    const { el } = sunPosition(env.hour);
    w.querySelector('[data-t="sun"]').textContent = el > 8 ? 'Tag' : el > 0 ? (env.hour < 12 ? 'Sonnenaufgang' : 'Sonnenuntergang') : el > -8 ? 'Dämmerung' : 'Nacht';
    const sl = w.querySelector('[data-t="slider"]');
    if (full || document.activeElement !== sl) sl.value = Math.round(env.hour * 60 / 5) * 5;
    w.querySelectorAll('[data-r]').forEach((b) => b.classList.toggle('on', +b.dataset.r === env.rate));
  }

  // ------------------------------------------------------------ autopilot
  apHtml() {
    const step = (k, steps) => `<div class="ap-val"><label>${k.label}</label><b data-a="${k.id}">---</b><div class="ap-steps">${steps.map((s) => `<button data-st="${k.id}" data-v="${s}">${s > 0 ? '+' : '−'}${Math.abs(s)}</button>`).join('')}</div></div>`;
    return `<h4>Autopilot</h4>
      <div class="ap-top">
        <button class="ap-master" data-ap="ap">AP</button>
        <button class="ap-master small" data-ap="athr">A/THR</button>
        <div class="ap-fma" data-a="fma">AUS</div>
      </div>
      <h5>Seitenführung</h5>
      <div class="tb-seg" data-a="lat"><button data-lat="HDG">Kurs (HDG)</button><button data-lat="NAV">Zum Ziel (NAV)</button><button data-lat="APPR">Landen (APPR)</button></div>
      ${step({ id: 'hdg', label: 'Kurs' }, [-10, -1, 1, 10])}
      <h5>Höhe</h5>
      <div class="tb-seg" data-a="vert"><button data-vert="ALT">Höhe halten / anfliegen</button><button data-vert="VS">Steigrate (V/S)</button></div>
      ${step({ id: 'alt', label: 'Höhe ft' }, [-1000, -100, 100, 1000])}
      ${step({ id: 'vs', label: 'V/S ft/min' }, [-500, -100, 100, 500])}
      ${step({ id: 'spd', label: 'Fahrt kt' }, [-10, -1, 1, 10])}
      <h5>Ziel</h5>
      <div class="ap-dest"><select data-a="target"></select><select data-a="rwy"></select></div>
      <div class="ap-info" data-a="info"></div>
      <div class="ap-hint">Z: Autopilot an/aus · W/S/A/D übersteuern ihn · Leertaste/Shift schalten A/THR ab</div>`;
  }

  bindAp() {
    const w = this.el.querySelector('[data-w="ap"]');
    w.querySelector('[data-ap="ap"]').addEventListener('click', () => this.game.action('ap'));
    w.querySelector('[data-ap="athr"]').addEventListener('click', () => this.game.action('athr'));
    w.querySelectorAll('[data-lat]').forEach((b) => b.addEventListener('click', () => {
      const ap = this.fm.ap;
      ap.setLat(b.dataset.lat);
      if (!ap.on) this.game.action('ap');
      this.fillAirports();
      this.refreshAp(true);
    }));
    w.querySelectorAll('[data-vert]').forEach((b) => b.addEventListener('click', () => { this.fm.ap.setVert(b.dataset.vert); this.refreshAp(true); }));
    w.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => {
      const ap = this.fm.ap, v = +b.dataset.v;
      switch (b.dataset.st) {
        case 'hdg': ap.hdg = ((ap.hdg + v) % 360 + 360) % 360; if (ap.lat !== 'HDG') ap.setLat('HDG'); break;
        case 'alt': ap.alt = Math.max(0, Math.min(45000, ap.alt + v)); break;
        case 'vs': ap.vs = Math.max(-ap.prof.vsMax, Math.min(ap.prof.vsMax, ap.vs + v)); break;
        case 'spd': ap.spd = Math.max(30, Math.min(700, ap.spd + v)); break;
        default: break;
      }
      this.refreshAp(false);
    }));
    w.querySelector('[data-a="target"]').addEventListener('change', (e) => { this.fm.ap.setTarget(e.target.value); this.fillRunways(); this.refreshAp(true); });
    w.querySelector('[data-a="rwy"]').addEventListener('change', (e) => {
      const ap = this.fm.ap;
      const [idx, dir] = e.target.value.split(':').map(Number);
      ap.rwy = { ap: ap.target, idx, dir };
      if (ap.lat === 'APPR') ap.phase = '';
      this.refreshAp(true);
    });
  }

  /** airport list, nearest first */
  fillAirports() {
    const sel = this.el.querySelector('[data-a="target"]'), fm = this.fm, ap = fm.ap;
    const list = [...this.game.world.airports].map((a) => ({ a, d: Math.hypot(a.x - fm.pos.x, a.z - fm.pos.z) })).sort((p, q) => p.d - q.d);
    if (!ap.target) ap.target = list[0].a.id;
    sel.innerHTML = list.map(({ a, d }) => `<option value="${a.id}" ${a.id === ap.target ? 'selected' : ''}>${a.id} · ${a.name} (${(d / NM).toFixed(0)} NM)</option>`).join('');
    this.fillRunways();
  }

  fillRunways() {
    const sel = this.el.querySelector('[data-a="rwy"]'), ap = this.fm.ap;
    if (!ap.rwy || ap.rwy.ap !== ap.target) ap.chooseRunway(true);
    sel.innerHTML = ap.runwayList().map((r) => `<option value="${r.idx}:${r.dir}" ${ap.rwy && r.idx === ap.rwy.idx && r.dir === ap.rwy.dir ? 'selected' : ''}>Piste ${r.name}</option>`).join('');
  }

  refreshAp(full) {
    const w = this.el.querySelector('[data-w="ap"]'), fm = this.fm, ap = fm.ap;
    w.querySelector('[data-ap="ap"]').classList.toggle('on', ap.on);
    w.querySelector('[data-ap="athr"]').classList.toggle('on', ap.athr);
    w.querySelector('[data-a="fma"]').textContent = ap.on || ap.athr ? ap.fma() + (ap.lat === 'APPR' && ap.phase ? ` · ${ap.phase}` : '') : 'Autopilot aus';
    w.querySelectorAll('[data-lat]').forEach((b) => b.classList.toggle('on', ap.on && b.dataset.lat === ap.lat));
    w.querySelectorAll('[data-vert]').forEach((b) => b.classList.toggle('on', b.dataset.vert === ap.vert));
    w.querySelector('[data-a="hdg"]').textContent = `${pad3(ap.hdg)}°`;
    w.querySelector('[data-a="alt"]').textContent = ap.alt.toLocaleString('de-DE');
    w.querySelector('[data-a="vs"]').textContent = `${ap.vs > 0 ? '+' : ''}${ap.vs}`;
    w.querySelector('[data-a="spd"]').textContent = `${ap.spd}`;
    const t = ap.target ? this.game.world.airportById(ap.target) : null;
    let info = '';
    if (t) {
      const dx = t.x - fm.pos.x, dz = t.z - fm.pos.z;
      let brg = Math.atan2(dx, -dz) * 180 / Math.PI; if (brg < 0) brg += 360;
      info = `<b>${t.id}</b> ${t.name}: ${(Math.hypot(dx, dz) / NM).toFixed(1)} NM · Kurs ${pad3(brg)}° · Platzhöhe ${Math.round(t.elev * 3.281)} ft`;
      if (ap.lat === 'APPR' && ap.on) info += `<br>Anflug Piste ${ap.runwayName()} · Anfluggeschwindigkeit ${ap.prof.vapp} kt · Fahrwerk und Landeklappen setzt du selbst`;
    }
    const inf = w.querySelector('[data-a="info"]');
    if (inf.innerHTML !== info) inf.innerHTML = info;
    if (full) this.fillAirports();
  }

  // ------------------------------------------------------------ respawn
  buildRespawn() {
    const w = this.el.querySelector('[data-w="respawn"]'), g = this.game, fm = this.fm;
    const cfg = g.flightCfg || {};
    const home = g.world.airportById(cfg.airport);
    const near = g.world.nearestAirport(fm.pos.x, fm.pos.z).airport;
    const starts = [['runway', 'Startbahn'], ['apron', 'Vorfeld'], ['air', 'In der Luft'], ['final', 'Endanflug']];
    const block = (ap, title) => `<h5>${title}: ${ap.name} (${ap.id})</h5>
      <div class="tb-grid rs">${starts.map(([k, l]) => `<button data-ap="${ap.id}" data-st="${k}">${l}</button>`).join('')}</div>`;
    const label = (starts.find((s) => s[0] === cfg.start) || starts[0])[1];
    w.innerHTML = `<h4>Respawn</h4>
      <button class="tb-repair" data-again>Neu starten wie zuvor · ${home ? home.id : ''} · ${label}</button>
      ${cfg.lesson ? '<div class="ap-hint">Im Tutorial startet die Lektion neu.</div>' : block(near, 'Nächster Flughafen')}
      ${!cfg.lesson && home && home !== near ? block(home, 'Startflughafen') : ''}
      <div class="ap-hint">Wetter und Uhrzeit bleiben, das Flugzeug ist repariert und vollgetankt.</div>`;
    w.querySelector('[data-again]').addEventListener('click', () => this.respawn(cfg.airport, cfg.start));
    w.querySelectorAll('[data-st]').forEach((b) => b.addEventListener('click', () => this.respawn(b.dataset.ap, b.dataset.st)));
  }

  respawn(airport, start) {
    const g = this.game;
    if (!g.flightCfg) return;
    g.audio.click();
    g.ui.hideOverlays();
    g.startFlight({ ...g.flightCfg, airport, start }, true);
  }

  // ------------------------------------------------------------ aircraft
  buildPlane() {
    const w = this.el.querySelector('[data-w="plane"]'), sp = this.game.player.spec;
    const flaps = sp.flaps.none ? '<div class="tb-note">Keine Klappen</div>' : `<div class="tb-seg" data-pl="flaps">${sp.flaps.labels.map((l, i) => `<button data-flap="${i}">${l}</button>`).join('')}</div>`;
    const tut = !!this.game.tutorial;
    const list = AIRCRAFT.filter((a) => a.available);
    w.innerHTML = `<h4>${this.game.aircraftName()}</h4>
      <h5>Flugzeug wechseln</h5>
      ${tut ? '<div class="tb-note">Im Tutorial fliegst du die Cessna.</div>' : `<div class="tb-grid ac">${list.map((a) => `<button data-ac="${a.id}" class="${a.spec === sp ? 'on' : ''}">${planeIcon(a.id)}<span>${a.name.replace(/ \(.*\)$/, '')}<small>${a.info.split(' · ')[0]}</small></span></button>`).join('')}</div>
      <div class="ap-hint" style="margin-top:6px">Wechsel an Ort und Stelle: Position, Kurs und Höhe bleiben. In der Luft mindestens mit der Fluggeschwindigkeit des neuen Flugzeugs.</div>`}
      <h5>Klappen</h5>${flaps}
      <h5>Systeme</h5>
      <div class="tb-grid pl">
        <button data-act="gear">Fahrwerk</button>
        <button data-act="spoiler">${sp.speedbrake ? 'Luftbremse' : 'Spoiler'}</button>
        <button data-act="parkbrake">Parkbremse</button>
        <button data-act="lights">Landelicht</button>
        <button data-act="view">Außenansicht</button>
        <button data-act="assist">Flughilfe</button>
        <button data-act="maneuver">Manövermodus</button>
        <button data-act="refuel">Volltanken</button>
      </div>
      <div class="tb-fuel"><span>Treibstoff</span><div><i data-pl="fuel"></i></div><b data-pl="fueltxt"></b></div>
      <h5>Zustand</h5><ul class="tb-dmg" data-pl="dmg"></ul>
      <button class="tb-repair" data-act="repair">Reparieren (nur am Boden, im Stand)</button>
      <div class="ap-hint" data-pl="hint"></div>`;
    w.querySelectorAll('[data-flap]').forEach((b) => b.addEventListener('click', () => { this.game.action('flapsSet', +b.dataset.flap); this.refreshPlane(); }));
    w.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => { this.game.action(b.dataset.act); this.refreshPlane(); }));
    w.querySelectorAll('[data-ac]').forEach((b) => b.addEventListener('click', () => {
      if (b.classList.contains('on')) return;
      this.game.audio.click();
      if (this.game.switchAircraft(b.dataset.ac)) this.game.player.panel.efb.showFlash(`Flugzeug: ${this.game.aircraftName()}`, 3, '#8fd8ff');
    }));
    this.refreshPlane();
  }

  refreshPlane() {
    const w = this.el.querySelector('[data-w="plane"]'), g = this.game, fm = this.fm, sp = g.player.spec;
    w.querySelectorAll('[data-flap]').forEach((b) => b.classList.toggle('on', +b.dataset.flap === fm.flapIndex));
    const on = {
      gear: fm.gearDown, spoiler: fm.speedbrake, parkbrake: fm.controls.parkingBrake, lights: g.player.landingLight,
      view: g.player.view === 'chase', assist: fm.assist, maneuver: fm.maneuver, refuel: false,
    };
    w.querySelectorAll('[data-act]').forEach((b) => b.classList.toggle('on', !!on[b.dataset.act]));
    const gb = w.querySelector('[data-act="gear"]');
    if (gb) { gb.textContent = !sp.gear.retractable ? 'Fahrwerk (fest)' : fm.gearDown ? 'Fahrwerk: draußen' : 'Fahrwerk: eingefahren'; gb.disabled = !sp.gear.retractable; }
    const sb = w.querySelector('[data-act="spoiler"]');
    if (sb) sb.disabled = !sp.groundSpoilers && !sp.speedbrake;
    const pct = Math.round(((fm.fuel.left + fm.fuel.right) / sp.fuel.capacity) * 100);
    const bar = w.querySelector('[data-pl="fuel"]');
    if (bar) { bar.style.width = `${pct}%`; w.querySelector('[data-pl="fueltxt"]').textContent = `${pct} %`; }
    const dl = w.querySelector('[data-pl="dmg"]');
    if (dl) {
      const lines = fm.damage.summary();
      const key = lines.join('|');
      if (dl.dataset.k !== key) {
        dl.dataset.k = key;
        dl.innerHTML = lines.length ? lines.map((l) => `<li>${l}</li>`).join('') : '<li class="ok">Keine Schäden</li>';
      }
      const rb = w.querySelector('[data-act="repair"]');
      if (rb) rb.disabled = !lines.length || fm.crashed || !fm.state.onGround || fm.vel.length() > 1;
    }
    const hint = w.querySelector('[data-pl="hint"]');
    if (hint) hint.textContent = 'Tasten: F Klappen · G Fahrwerk · R Spoiler · P Parkbremse · L Landelicht · K Kamera · M Manöver';
  }

  // ------------------------------------------------------------ settings + scenario
  buildSettings() {
    const w = this.el.querySelector('[data-w="settings"]'), g = this.game;
    const cfg = g.flightCfg || {};
    if (!this.scn || this.scn.cfg !== cfg) this.scn = { cfg, world: g.world.id, airport: cfg.airport || g.world.def.menuAirport, start: cfg.start || 'runway' };
    const seg = (key, opts, big) => `<div class="tb-seg${big ? ' tall' : ''}" data-seg="${key}">${opts.map(([v, l, sub]) => `<button data-v="${v}">${l}${sub ? `<small>${sub}</small>` : ''}</button>`).join('')}</div>`;
    const sw = (key) => `<button class="tb-switch" data-sw="${key}"></button>`;
    const tut = !!g.tutorial;
    w.innerHTML = `<h4>Einstellungen</h4>
      <h5>Spielmodus</h5>
      ${seg('mode', [['realistic', 'Realistisch', 'Schäden &amp; Abstürze'], ['arcade', 'Arcade', 'unzerstörbar']], true)}
      <h5>Flug</h5>
      <div class="tb-set"><label>Flughilfe<small>Kurvenhilfe, Neigung halten, Schutz vor Überziehen</small></label>${sw('assist')}</div>
      <div class="tb-set"><label>Manövermodus<small>freie Steuerung ohne Begrenzer (M)</small></label>${sw('maneuver')}</div>
      <div class="tb-set"><label>Bildschirm-Anzeigen<small>Fahrt, Höhe, Warnungen (UI)</small></label>${sw('hud')}</div>
      <h5>Welt</h5>
      <div class="tb-set"><label>Flugverkehr</label>${seg('traffic', [['off', 'Aus'], ['few', 'Wenig'], ['normal', 'Normal'], ['many', 'Viel']])}</div>
      <div class="tb-set"><label>Funk vorlesen</label>${sw('radioVoice')}</div>
      <div class="tb-set"><label>Cockpit-Ansagen<small>Höhenansagen bei der Landung (Airliner)</small></label>${sw('callouts')}</div>
      <h5>Szenario</h5>
      ${tut ? '<div class="tb-note">Im Tutorial ist das Szenario fest. Über Respawn startet die Lektion neu.</div>' : `
      ${seg('world', WORLD_LIST.map((x) => [x.id, x.name]))}
      <div style="margin-top:8px"><select class="tb-select" data-scn="airport"></select></div>
      <div style="margin-top:8px">${seg('start', [['runway', 'Startbahn'], ['apron', 'Vorfeld'], ['air', 'In der Luft'], ['final', 'Endanflug']])}</div>
      <button class="primary" data-scn="go" style="width:100%;margin-top:10px;padding:10px">Szenario starten ›</button>
      <div class="ap-hint">Mit dem aktuellen Flugzeug. Wetter und Uhrzeit bleiben, das Flugzeug ist repariert und vollgetankt.</div>`}`;
    w.querySelectorAll('[data-seg]').forEach((sg) => sg.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => this.setSetting(sg.dataset.seg, b.dataset.v))));
    w.querySelectorAll('[data-sw]').forEach((b) => b.addEventListener('click', () => this.setSetting(b.dataset.sw)));
    const sel = w.querySelector('[data-scn="airport"]');
    if (sel) {
      this.fillScenarioAirports();
      sel.addEventListener('change', () => { this.scn.airport = sel.value; });
      w.querySelector('[data-scn="go"]').addEventListener('click', () => {
        const { world, airport, start } = this.scn;
        g.audio.click();
        g.ui.hideOverlays();
        if (g.ui.syncFree) g.ui.syncFree({ world, airport, start });
        g.startFlight({ ...g.flightCfg, world, airport, start }, true);
      });
    }
    this.refreshSettings();
  }

  fillScenarioAirports() {
    const sel = this.el.querySelector('[data-w="settings"] [data-scn="airport"]');
    if (!sel) return;
    const def = WORLDS[this.scn.world] || WORLDS.de;
    if (!def.airports.some((a) => a.id === this.scn.airport)) this.scn.airport = def.menuAirport;
    const groups = [['hub', 'Drehkreuze'], ['large', 'Große Flughäfen'], ['medium', 'Regionalflughäfen'], ['small', 'Flugplätze']];
    sel.innerHTML = groups.map(([size, label]) => {
      const list = def.airports.filter((a) => a.size === size);
      return list.length ? `<optgroup label="${label}">${list.map((a) => `<option value="${a.id}">${a.id} · ${a.name} · ${a.length} m</option>`).join('')}</optgroup>` : '';
    }).join('');
    sel.value = this.scn.airport;
  }

  /** one setting from the settings window (applies at once) */
  setSetting(key, v) {
    const g = this.game, fm = this.fm, efb = g.player.panel.efb;
    g.audio.click();
    switch (key) {
      case 'mode':
        settings.mode = v; saveSettings();
        fm.arcade = v === 'arcade';
        if (g.flightCfg) g.flightCfg.mode = v;
        if (g.ui.syncFree) g.ui.syncFree({ mode: v });
        efb.showFlash(v === 'arcade' ? 'Arcade: das Flugzeug ist unzerstörbar' : 'Realistisch: Schäden und Abstürze', 3, '#8fd8ff');
        break;
      case 'assist': case 'maneuver': g.action(key); break;
      case 'hud': settings.hud = !settings.hud; saveSettings(); this.syncUi(); break;
      case 'radioVoice': settings.radioVoice = !settings.radioVoice; saveSettings(); if (!settings.radioVoice) g.voice.stop(); break;
      case 'callouts': settings.callouts = !settings.callouts; saveSettings(); g.audio.speech = settings.callouts !== false; break;
      case 'traffic': settings.traffic = v; saveSettings(); break;
      case 'world': this.scn.world = v; this.fillScenarioAirports(); break;
      case 'start': this.scn.start = v; break;
    }
    this.refreshSettings();
  }

  refreshSettings() {
    const w = this.el.querySelector('[data-w="settings"]'), fm = this.fm;
    if (!w.firstChild) return;
    const val = { mode: settings.mode || 'realistic', traffic: settings.traffic || 'normal', world: this.scn?.world, start: this.scn?.start };
    w.querySelectorAll('[data-seg]').forEach((sg) => sg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === val[sg.dataset.seg])));
    const on = { assist: fm.assist, maneuver: fm.maneuver, hud: !!settings.hud, radioVoice: !!settings.radioVoice, callouts: settings.callouts !== false };
    w.querySelectorAll('[data-sw]').forEach((b) => b.classList.toggle('on', !!on[b.dataset.sw]));
  }
}
