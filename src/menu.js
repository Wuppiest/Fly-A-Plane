import { settings, saveSettings } from './settings.js';
import { AIRCRAFT } from './game.js';
import { WORLDS, WORLD_LIST } from './world/worlds.js';
import { LESSONS } from './tutorial.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const CONTROLS = [
  ['W / S', 'Nase runter / hoch'],
  ['A / D', 'Rollen links / rechts'],
  ['Q / E', 'Seitenruder links / rechts'],
  ['Leertaste / Shift', 'Mehr / weniger Schub (Jet: über 85 % Nachbrenner)'],
  ['F', 'Klappen: Fliegen → Abheben → Landen'],
  ['G', 'Fahrwerk ein- / ausfahren (F-22)'],
  ['B (halten)', 'Radbremse'],
  ['P', 'Parkbremse'],
  ['R', 'Spoiler / Luftbremse (Jets) · nach Absturz: Neustart'],
  ['Pfeil ↑ / ↓', 'Trimmung Nase runter / hoch'],
  ['Maus', 'Umschauen (Klick ins Bild fängt die Maus)'],
  ['Rechte Maustaste / C', 'Zoom (Instrumente ablesen)'],
  ['Mausrad', 'Stufenloser Zoom'],
  ['K', 'Kamera: Cockpit / Außenansicht'],
  ['Tab', 'Leiste: Karte, Wetter, Zeit, Autopilot, Flugzeug'],
  ['Z', 'Autopilot an / aus (W/S/A/D übersteuern)'],
  ['L', 'Landelicht'],
  ['M', 'Manövermodus: freie Steuerung ohne Begrenzer'],
  ['V', 'Blick zentrieren'],
  ['Esc', 'Pause / Menü'],
  ['iPad: wischen', 'Umschauen'],
  ['iPad: 2 Finger spreizen', 'Zoom'],
  ['iPad: Doppeltipp / 3 Finger', 'Blick zentrieren / Pause'],
  ['iPad: mit 2 Fingern tippen', 'Leiste öffnen / schließen'],
];

export class Menu {
  constructor() {
    this.game = null;
    const w = WORLDS[settings.world] || WORLDS.de;
    this.free = { world: w.id, aircraft: 'c172', airport: w.menuAirport, start: 'runway', time: 'noon', clouds: 'few', wind: 'calm', mode: settings.mode || 'realistic' };
    this.returnTo = 'main';
    this.build();
  }

  attach(game) { this.game = game; }

  build() {
    // aircraft cards
    $('#aircraft-list').innerHTML = AIRCRAFT.map((a) => `
      <button class="card ${a.available ? '' : 'locked'} ${a.id === this.free.aircraft ? 'selected' : ''}" data-aircraft="${a.id}" ${a.available ? '' : 'disabled'}>
        <div class="card-icon">${planeIcon(a.id)}</div>
        <div class="card-title">${a.name}</div>
        <div class="card-sub">${a.info}</div>
        ${a.available ? '' : '<em class="badge">BALD</em>'}
      </button>`).join('');
    $('#world-list').innerHTML = WORLD_LIST.map((w) => `
      <button class="card world-card ${w.id === this.free.world ? 'selected' : ''}" data-world="${w.id}">
        <div class="card-icon">${worldIcon(w.id)}</div>
        <div class="card-title">${w.name}</div>
        <div class="card-sub">${w.desc}</div>
      </button>`).join('');
    this.buildAirports();
    $('#lesson-list').innerHTML = LESSONS.map((l, i) => `
      <button class="lesson" data-lesson="${l.id}">
        <div class="lesson-num">${i + 1}</div>
        <div><div class="card-title">${l.title.split(': ')[1]}</div><div class="card-sub">${l.desc}</div></div>
        <div class="go">Start ›</div>
      </button>`).join('');
    const ctl = CONTROLS.map(([k, v]) => `<div class="key"><kbd>${k}</kbd><span>${v}</span></div>`).join('');
    $$('.controls-ref').forEach((el) => { el.innerHTML = ctl; });

    // navigation
    $$('[data-go]').forEach((b) => b.addEventListener('click', () => this.show(b.dataset.go)));
    $$('[data-back]').forEach((b) => b.addEventListener('click', () => this.show(this.returnTo === 'pause' && b.closest('#scr-settings') ? 'pause' : 'main')));
    $$('[data-aircraft]').forEach((b) => b.addEventListener('click', () => this.pick('aircraft', b)));
    $$('[data-world]').forEach((b) => b.addEventListener('click', () => this.pickWorld(b.dataset.world)));
    $$('.seg').forEach((seg) => {
      const key = seg.dataset.key;
      $$('button', seg).forEach((b) => {
        if (b.dataset.v === this.free[key]) b.classList.add('selected');
        b.addEventListener('click', () => {
          $$('button', seg).forEach((x) => x.classList.remove('selected'));
          b.classList.add('selected');
          this.free[key] = b.dataset.v;
          if (key === 'mode') { settings.mode = b.dataset.v; saveSettings(); }
        });
      });
    });
    $('#btn-fly').addEventListener('click', () => this.game.startFlight({ ...this.free }));
    $$('[data-lesson]').forEach((b) => b.addEventListener('click', () => {
      const l = LESSONS.find((x) => x.id === b.dataset.lesson);
      this.game.startFlight({ world: 'de', airport: l.start.airport, start: l.start.start, parkingBrake: l.start.parkingBrake, time: 'noon', clouds: 'few', wind: 'calm', lesson: l.id });
    }));
    // pause & crash
    $('#btn-resume').addEventListener('click', () => { this.hideOverlays(); this.game.resume(); });
    $('#btn-restart').addEventListener('click', () => this.game.restart());
    $('#btn-pause-settings').addEventListener('click', () => { this.returnTo = 'pause'; $('#pause').classList.add('hidden'); this.show('settings'); });
    $('#btn-pause-menu').addEventListener('click', () => { this.hideOverlays(); this.game.toMenu(); this.show('main'); });
    $('#btn-crash-restart').addEventListener('click', () => this.game.restart());
    $('#btn-crash-menu').addEventListener('click', () => { this.hideOverlays(); this.game.toMenu(); this.show('main'); });
    this.buildSettings();
  }

  buildAirports() {
    const w = WORLDS[this.free.world] || WORLDS.de;
    const groups = [['hub', 'Drehkreuze'], ['large', 'Große Flughäfen'], ['medium', 'Regionalflughäfen'], ['small', 'Flugplätze']];
    $('#airport-list').innerHTML = groups.map(([size, label]) => {
      const list = w.airports.filter((a) => a.size === size);
      if (!list.length) return '';
      return `<div class="row-group">${label}</div>` + list.map((a) => `
      <button class="row ${a.id === this.free.airport ? 'selected' : ''}" data-airport="${a.id}">
        <b>${a.id}</b><span>${a.name}<i>${a.city && a.city !== a.name ? ' · ' + a.city : ''}</i></span><small>${1 + (a.extra?.length || 0) > 1 ? (1 + a.extra.length) + ' Pisten · ' : ''}${a.length} m · ${a.surface === 'grass' ? 'Gras' : 'Asphalt'}</small>
      </button>`).join('');
    }).join('');
    $$('[data-airport]').forEach((b) => b.addEventListener('click', () => this.pick('airport', b)));
  }

  /** choose the map: rebuilds the world (loading screen) and the airport list */
  async pickWorld(id) {
    if (id === this.free.world && this.game.world?.id === id) return;
    $$('[data-world]').forEach((b) => b.classList.toggle('selected', b.dataset.world === id));
    this.free.world = id;
    this.free.airport = WORLDS[id].menuAirport;
    this.buildAirports();
    await this.game.switchWorld(id);
    this.show('free');
  }

  showLoading(on) {
    const el = $('#loading');
    if (on) { $('#load-bar').style.width = '0%'; el.classList.remove('gone'); }
    else el.classList.add('gone');
  }

  setLoadingProgress(p, text) {
    $('#load-bar').style.width = `${Math.round(p * 100)}%`;
    $('#load-text').textContent = text;
  }

  /** the flight setup changed in flight (Tab menu): keep the Freeflight screen in step */
  syncFree(p) {
    const worldChanged = p.world && p.world !== this.free.world;
    Object.assign(this.free, p);
    if (worldChanged) this.buildAirports();
    $$('[data-aircraft]').forEach((b) => b.classList.toggle('selected', b.dataset.aircraft === this.free.aircraft));
    $$('[data-world]').forEach((b) => b.classList.toggle('selected', b.dataset.world === this.free.world));
    $$('[data-airport]').forEach((b) => b.classList.toggle('selected', b.dataset.airport === this.free.airport));
    $$('.seg').forEach((seg) => $$('button', seg).forEach((b) => b.classList.toggle('selected', b.dataset.v === this.free[seg.dataset.key])));
  }

  pick(key, btn) {
    $$(`[data-${key}]`).forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    this.free[key] = btn.dataset[key];
  }

  buildSettings() {
    const bind = (id, key, parse = (v) => v, after) => {
      const el = $(id);
      if (el.type === 'checkbox') el.checked = !!settings[key];
      else el.value = settings[key];
      const out = $(`${id}-val`);
      const show = () => { if (out) out.textContent = el.type === 'range' ? (key === 'volume' ? Math.round(el.value * 100) + '%' : key === 'fov' ? el.value + '°' : Number(el.value).toFixed(1)) : ''; };
      show();
      el.addEventListener('input', () => {
        settings[key] = el.type === 'checkbox' ? el.checked : parse(el.value);
        show();
        saveSettings();
        if (this.game && this.game.world) { this.game.applySettings(); if (after) after(); }
      });
    };
    bind('#set-quality', 'quality');
    bind('#set-shadows', 'shadows');
    bind('#set-trees', 'trees', (v) => v, () => this.game.rebuildTrees());
    bind('#set-fov', 'fov', Number);
    bind('#set-mouse', 'mouseSens', Number);
    bind('#set-control', 'controlSens', Number);
    bind('#set-invert', 'invertY');
    bind('#set-assist', 'assist');
    bind('#set-volume', 'volume', Number);
    bind('#set-voice', 'voice');
    bind('#set-traffic', 'traffic');
    bind('#set-radio', 'radioVoice');
    bind('#set-callouts', 'callouts');
  }

  show(name) {
    $('#menu').classList.remove('hidden');
    $$('#menu .screen').forEach((s) => s.classList.add('hidden'));
    if (name === 'pause') { $('#menu').classList.add('hidden'); $('#pause').classList.remove('hidden'); this.returnTo = 'main'; return; }
    if (name === 'main') this.returnTo = 'main';
    $(`#scr-${name}`).classList.remove('hidden');
    $('#menu').classList.toggle('dim', this.returnTo === 'pause');
  }

  setLoading(p, text) {
    $('#load-bar').style.width = `${Math.round(p * 100)}%`;
    $('#load-text').textContent = text;
    if (p >= 1) setTimeout(() => { $('#loading').classList.add('gone'); if (!this.game || this.game.state === 'menu') this.show('main'); }, 250);
  }

  onFlightStarted() { this.hideOverlays(); $('#menu').classList.add('hidden'); }
  onPause() { this.returnTo = 'main'; $('#pause').classList.remove('hidden'); }
  onCrash(reason, title = 'Absturz!', lines = []) {
    $('#crash h2').textContent = title;
    $('#crash-reason').textContent = reason || 'Das Flugzeug ist abgestürzt.';
    const list = $('#crash-damage');
    list.innerHTML = '';
    for (const l of lines.slice(0, 8)) { const li = document.createElement('li'); li.textContent = l; list.appendChild(li); }
    list.classList.toggle('hidden', !lines.length);
    // no full fade: the wreck keeps burning behind the crash card
    setTimeout(() => $('#crash').classList.remove('hidden'), 200);
  }
  hideOverlays() {
    $('#pause').classList.add('hidden');
    $('#crash').classList.add('hidden');
    $('#fade').classList.remove('on');
    $('#menu').classList.add('hidden');
    $('#menu').classList.remove('dim');
  }
}

function worldIcon(id) {
  const shapes = {
    de: '<path d="M22 6l10 3 8-2 4 6 6 2-2 8 6 6-3 8 4 7-5 6-8 1-3 6-9-2-7 3-4-6 2-8-5-6 3-8-3-7 5-5z" />',
    island: '<path d="M8 40c6-6 14-12 22-12s18 4 26 12" /><path d="M26 28l6-12 6 12" /><path d="M6 50c6-3 10-3 16 0s10 3 16 0 10-3 16 0" />',
  };
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${shapes[id] || shapes.de}</svg>`;
}

export function planeIcon(id) {
  const shapes = {
    c172: '<path d="M8 30h48M30 30l-4-14h8l-4 14M30 30v20M22 50h16" />',
    c172f: '<path d="M8 24h48M30 24l-4-12h8l-4 12M30 24v18M22 42h16M14 50h36M24 42v8M36 42v8" />',
    cub: '<path d="M10 28h44M32 28v22M24 50h16M32 14v14" />',
    baron: '<path d="M6 30h52M18 26v8M46 26v8M32 18v32M24 50h16" />',
    glider: '<path d="M2 31h60M32 22v28M26 50h12M29 26h6" />',
    heli: '<path d="M10 16h44M32 16v8M22 24h18a8 8 0 0 1 0 16H24a6 6 0 0 1-6-6v-4a6 6 0 0 1 4-6zM40 32h18M58 28v8M20 46h24M24 40v6M38 40v6" />',
    jet: '<path d="M32 8v44M12 36l20-10 20 10M24 52h16" />',
    a320: '<path d="M32 6c3 0 4 3 4 7v13l18 10v5l-18-5v12l7 5v4l-11-3-11 3v-4l7-5V36l-18 5v-5l18-10V13c0-4 1-7 4-7z" />',
    b747: '<path d="M32 4c3 0 4 4 4 8v12l20 12v5l-20-6v13l7 5v4l-11-3-11 3v-4l7-5V35l-20 6v-5l20-12V12c0-4 1-8 4-8zM16 32v6M48 32v6" />',
    a380: '<path d="M32 4c4 0 5 4 5 8v12l21 13v5l-21-6v12l8 6v4l-13-3-13 3v-4l8-6V36l-21 6v-5l21-13V12c0-4 1-8 5-8zM14 34v6M50 34v6" />',
    an225: '<path d="M32 4c3 0 4 3 4 7v12l22 9v5l-22-4v14l12 3v4H18v-4l12-3V33l-22 4v-5l22-9V11c0-4 1-7 4-7zM14 30v6M21 28v6M43 28v6M50 30v6M18 50v-7M46 50v-7" />',
    b737: '<path d="M32 6c2 0 3 2 3 5v12l19 11v5l-19-6v13l7 5v4l-10-2-10 2v-4l7-5V33l-19 6v-5l19-11V11c0-3 1-5 3-5zM20 32v5M44 32v5M54 34l3-5M10 34l-3-5" />',
    e190: '<path d="M32 8c2 0 2.5 2 2.5 4v12l16 10v4l-16-5v12l6 4v4l-8.5-2-8.5 2v-4l6-4V33l-16 5v-4l16-10V12c0-2 .5-4 2.5-4zM23 31v5M41 31v5" />',
    a350: '<path d="M32 4c3 0 4 3 4 6v13l22 12v5l-22-6v14l8 5v4l-12-2-12 2v-4l8-5V34l-22 6v-5l22-12V10c0-3 1-6 4-6zM20 31v6M44 31v6M58 35c1-2 2-4 1-6M6 35c-1-2-2-4-1-6" />',
    b777: '<path d="M32 3c3 0 4 3 4 6v14l23 13v5l-23-7v14l8 6v4l-12-3-12 3v-4l8-6V34l-23 7v-5l23-13V9c0-3 1-6 4-6zM19 31v7M45 31v7" />',
    c130: '<path d="M32 6c3 0 4 3 4 6v10h22v5l-22 3v14l9 3v4H23v-4l9-3V30l-22-3v-5h22V12c0-3 1-6 4-6zM14 18v8M22 18v8M42 18v8M50 18v8" />',
    f22: '<path d="M32 6l5 14 15 16v6l-15-3-2 9 7 5v4H22v-4l7-5-2-9-15 3v-6l15-16z" />',
  };
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${shapes[id] || shapes.c172}</svg>`;
}
