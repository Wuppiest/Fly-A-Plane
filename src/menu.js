import { settings, saveSettings } from './settings.js';
import { AIRCRAFT } from './game.js';
import { AIRPORT_DEFS } from './world/airports.js';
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
  ['Tab', 'Karte öffnen / schließen (Mausrad: Zoom)'],
  ['M', 'Manövermodus: freie Steuerung ohne Begrenzer'],
  ['V', 'Blick zentrieren'],
  ['Esc', 'Pause / Menü'],
  ['iPad: wischen', 'Umschauen'],
  ['iPad: 2 Finger spreizen', 'Zoom'],
  ['iPad: Doppeltipp / 3 Finger', 'Blick zentrieren / Pause'],
  ['iPad: mit 2 Fingern tippen', 'Karte öffnen / schließen'],
];

export class Menu {
  constructor() {
    this.game = null;
    this.free = { aircraft: 'c172', airport: 'FRA', start: 'runway', time: 'noon', clouds: 'few', wind: 'calm' };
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
    const groups = [['hub', 'Drehkreuze'], ['large', 'Große Flughäfen'], ['medium', 'Regionalflughäfen'], ['small', 'Flugplätze']];
    $('#airport-list').innerHTML = groups.map(([size, label]) => `<div class="row-group">${label}</div>` + AIRPORT_DEFS.filter((a) => a.size === size).map((a) => `
      <button class="row ${a.id === this.free.airport ? 'selected' : ''}" data-airport="${a.id}">
        <b>${a.id}</b><span>${a.name}<i>${a.city !== a.name ? ' · ' + a.city : ''}</i></span><small>${1 + (a.extra?.length || 0) > 1 ? (1 + a.extra.length) + ' Pisten · ' : ''}${a.length} m · ${a.surface === 'grass' ? 'Gras' : 'Asphalt'}</small>
      </button>`).join('')).join('');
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
    $$('[data-airport]').forEach((b) => b.addEventListener('click', () => this.pick('airport', b)));
    $$('.seg').forEach((seg) => {
      const key = seg.dataset.key;
      $$('button', seg).forEach((b) => {
        if (b.dataset.v === this.free[key]) b.classList.add('selected');
        b.addEventListener('click', () => {
          $$('button', seg).forEach((x) => x.classList.remove('selected'));
          b.classList.add('selected');
          this.free[key] = b.dataset.v;
        });
      });
    });
    $('#btn-fly').addEventListener('click', () => this.game.startFlight({ ...this.free }));
    $$('[data-lesson]').forEach((b) => b.addEventListener('click', () => {
      const l = LESSONS.find((x) => x.id === b.dataset.lesson);
      this.game.startFlight({ airport: l.start.airport, start: l.start.start, parkingBrake: l.start.parkingBrake, time: 'noon', clouds: 'few', wind: 'calm', lesson: l.id });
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
  onCrash(reason) {
    $('#crash-reason').textContent = reason || 'Das Flugzeug ist abgestürzt.';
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

function planeIcon(id) {
  const shapes = {
    c172: '<path d="M8 30h48M30 30l-4-14h8l-4 14M30 30v20M22 50h16" />',
    cub: '<path d="M10 28h44M32 28v22M24 50h16M32 14v14" />',
    baron: '<path d="M6 30h52M18 26v8M46 26v8M32 18v32M24 50h16" />',
    jet: '<path d="M32 8v44M12 36l20-10 20 10M24 52h16" />',
    a320: '<path d="M32 6c3 0 4 3 4 7v13l18 10v5l-18-5v12l7 5v4l-11-3-11 3v-4l7-5V36l-18 5v-5l18-10V13c0-4 1-7 4-7z" />',
    b747: '<path d="M32 4c3 0 4 4 4 8v12l20 12v5l-20-6v13l7 5v4l-11-3-11 3v-4l7-5V35l-20 6v-5l20-12V12c0-4 1-8 4-8zM16 32v6M48 32v6" />',
    a380: '<path d="M32 4c4 0 5 4 5 8v12l21 13v5l-21-6v12l8 6v4l-13-3-13 3v-4l8-6V36l-21 6v-5l21-13V12c0-4 1-8 5-8zM14 34v6M50 34v6" />',
    f22: '<path d="M32 6l5 14 15 16v6l-15-3-2 9 7 5v4H22v-4l7-5-2-9-15 3v-6l15-16z" />',
  };
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${shapes[id] || shapes.c172}</svg>`;
}
