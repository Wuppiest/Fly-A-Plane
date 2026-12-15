import { SNOW } from './world/snow.js';
import * as THREE from 'three';
import { World } from './world/world.js';
import { PlayerAircraft } from './aircraft/player.js';
import { BARON } from './aircraft/baron.js';
import { GLIDER } from './aircraft/glider.js';
import { HELI } from './aircraft/heli.js';
import { CESSNA_172, CESSNA_FLOATS, buildParkedCessna } from './aircraft/cessna172.js';
import { PIPER_CUB, buildParkedCub } from './aircraft/cub.js';
import { RAPTOR } from './aircraft/raptor.js';
import { A320 } from './aircraft/a320.js';
import { A380 } from './aircraft/a380.js';
import { AN225 } from './aircraft/an225.js';
import { B747 } from './aircraft/b747.js';
import { B737 } from './aircraft/b737.js';
import { B777 } from './aircraft/b777.js';
import { A350 } from './aircraft/a350.js';
import { E190 } from './aircraft/e190.js';
import { C130 } from './aircraft/c130.js';
import { bakeGroup, lambert } from './util/geo.js';
import { Input } from './input.js';
import { AudioEngine, Voice } from './audio.js';
import { settings, saveSettings, TREE_DENSITY } from './settings.js';
import { WORLDS } from './world/worlds.js';
import { LESSONS, TutorialRunner } from './tutorial.js';
import { Explosion } from './fx/explosion.js';
import { DamageFx } from './fx/damageFx.js';
import { SunGlare } from './fx/sunGlare.js';
import { Traffic, RADIO_SPELL } from './world/traffic.js';
import { DamageVisuals } from './aircraft/damageVisuals.js';
import { smoothstep } from './util/noise.js';
import { ChaseHud } from './hud.js';
import { MapView } from './mapview.js';
import { Toolbar } from './toolbar.js';

export const AIRCRAFT = [
  { id: 'c172', name: 'Cessna 172 Skyhawk', spec: CESSNA_172, available: true, info: 'Schulflugzeug · festes Fahrwerk · 124 kt' },
  { id: 'c172f', name: 'Cessna 172 Wasserflugzeug', spec: CESSNA_FLOATS, available: true, info: 'Amphibie · startet auf Seen und Pisten' },
  { id: 'cub', name: 'Piper J-3 Cub', spec: PIPER_CUB, available: true, info: 'Spornrad-Klassiker · 65 PS · 70 kt' },
  { id: 'baron', name: 'Beechcraft Baron 58', spec: BARON, available: true, info: 'Zweimot · Einziehfahrwerk · 200 kt' },
  { id: 'glider', name: 'Segelflugzeug', spec: GLIDER, available: true, info: 'Windenstart · Thermik · ohne Motor' },
  { id: 'heli', name: 'Hubschrauber', spec: HELI, available: true, info: 'Schweben · senkrecht starten und landen' },
  { id: 'f22', name: 'F-22 Raptor', spec: RAPTOR, available: true, info: 'Kampfjet · Nachbrenner · Schubvektor' },
  { id: 'e190', name: 'Embraer E190', spec: E190, available: true, info: 'Regionaljet · 2 Triebwerke · 100 Sitze' },
  { id: 'a320', name: 'Airbus A320neo', spec: A320, available: true, info: 'Verkehrsflugzeug · 2 Triebwerke · Fly-by-Wire' },
  { id: 'b737', name: 'Boeing 737-800', spec: B737, available: true, info: 'Kurzstrecken-Klassiker · 2 Triebwerke' },
  { id: 'a350', name: 'Airbus A350-900', spec: A350, available: true, info: 'Langstrecke · 2 Triebwerke · gebogene Winglets' },
  { id: 'b777', name: 'Boeing 777-300ER', spec: B777, available: true, info: 'Langstrecke · größte Zweistrahler-Triebwerke' },
  { id: 'b747', name: 'Boeing 747-400', spec: B747, available: true, info: 'Jumbo-Jet · 4 Triebwerke · Oberdeck' },
  { id: 'a380', name: 'Airbus A380', spec: A380, available: true, info: 'Doppelstock-Riese · 4 Triebwerke' },
  { id: 'c130', name: 'Lockheed C-130 Hercules', spec: C130, available: true, info: 'Transporter · 4 Turboprops · Kurzstart' },
  { id: 'an225', name: 'Antonov An-225 Mrija', spec: AN225, available: true, info: 'Größtes Flugzeug der Welt · 6 Triebwerke' },
];

const QUALITY = {
  low: { pixelRatio: 0.75, shadowSize: 1024 },
  medium: { pixelRatio: 1.25, shadowSize: 2048 },
  high: { pixelRatio: 2, shadowSize: 4096 },
};

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ui = ui; // callbacks into the menu layer
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, logarithmicDepthBuffer: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(settings.fov, 1, 0.03, 60000);
    this.menuCam = new THREE.PerspectiveCamera(55, 1, 1, 60000);
    this.glare = new SunGlare(this.scene);
    this.input = new Input(canvas);
    this.audio = new AudioEngine();
    this.voice = new Voice();
    this.state = 'loading';
    this.lastT = performance.now();
    this.menuT = 0;
    this.crashTimer = 0;
    this.tutorial = null;
    this.flightCfg = null;
    this.ignoreUnlock = false;
    window.addEventListener('resize', () => this.resize());
    document.addEventListener('pointerlockchange', () => {
      // the toolbar needs a free mouse: a lock that arrives late is given back
      if (document.pointerLockElement && this.toolbar && this.toolbar.open) { this.ignoreUnlock = true; this.input.releaseLock(); return; }
      const justClosed = performance.now() - (this.toolbarClosedAt || 0) < 800; // re-lock races after closing the toolbar
      if (!document.pointerLockElement && this.state === 'flying' && !this.ignoreUnlock && !justClosed && !(this.toolbar && this.toolbar.open)) this.pause();
      this.ignoreUnlock = false;
    });
    canvas.addEventListener('click', () => { if (this.state === 'flying' && !this.input.locked && !(this.toolbar && this.toolbar.open)) this.input.requestLock(); });
  }

  /** heavy world generation, split so the loading screen can paint */
  async load(progress) {
    await this.buildWorld(WORLDS[settings.world] ? settings.world : 'de', progress);
    this.explosion = new Explosion(this.scene, this.world);
    this.damageFx = this.damageFx || new DamageFx(this.scene, this.world);
    this.felled = this.felled || [];
    this.crashCam = null;
    this.hud = new ChaseHud(); // optional on-screen display (UI button in the Tab bar)
    this.mapView = new MapView(this.world); // map window of the toolbar
    if (this.traffic) this.mapView.traffic = this.traffic;
    this.toolbar = new Toolbar(this); // Tab: map, weather, time, autopilot, aircraft
    this.toolbar.el.appendChild(this.mapView.el);
    this.mapView.onPick = (ap) => {
      const a = this.player.fm.ap;
      a.setTarget(ap.id);
      this.player.panel.efb.showFlash(`Ziel: ${ap.id} ${ap.name}`, 3, '#ffb3f0');
      this.audio.click();
    };
    this.applySettings();
    progress(0.95, 'Shader werden vorbereitet …');
    await new Promise((r) => setTimeout(r, 16));
    this.resize();
    this.renderer.compile(this.scene, this.menuCam);
    progress(1, 'Bereit');
    this.state = 'menu';
    this.loop();
  }

  /** build a map (Festland / Insel); replaces the current one */
  async buildWorld(id, progress) {
    const tick = () => new Promise((r) => setTimeout(r, 16));
    const def = WORLDS[id] || WORLDS.de;
    progress(0.05, def.loading);
    await tick();
    let sky = null;
    if (this.world) { sky = this.world.sky; this.world.dispose(); this.world = null; }
    this.world = new World(this.scene, def.id, sky);
    progress(0.4, 'Flughäfen, Straßen & Dörfer …');
    await tick();
    const mat = lambert('#ffffff', { vertexColors: true });
    const parked = (rand) => {
      const r = rand();
      const g = r < 0.3 ? buildParkedCub(Math.floor(rand() * 4)) : buildParkedCessna(Math.floor(rand() * 4));
      const m = bakeGroup(g, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };
    this.world.buildDetails(parked, TREE_DENSITY[settings.trees] ?? 1);
    if (!this.traffic) {
      this.traffic = new Traffic(this.scene, this.world, parked);
      this.traffic.onRadio = (who, text) => this.radio(who, text);
      if (this.mapView) this.mapView.traffic = this.traffic;
    } else { this.traffic.setWorld(this.world); this.traffic.gaFactory = parked; }
    progress(0.7, 'Karten & Instrumente …');
    await tick();
    this.mapImage = this.world.createMapImage(2048);
    this.menuCenter = this.world.airportById(def.menuAirport);
    this.world.prepare(this.menuFocus());
    // the cockpit GPS shows the map of the world: rebuild the aircraft
    const acId = this.player ? AIRCRAFT.find((a) => a.spec === this.player.spec)?.id : 'c172';
    if (this.player) {
      if (this.camera.parent) this.camera.parent.remove(this.camera);
      this.player.dispose(this.scene);
      this.player = null;
    }
    this.setAircraft(acId || 'c172');
    this.player.model.visible = false;
    if (this.explosion) this.explosion.world = this.world;
    if (this.damageFx) { this.damageFx.world = this.world; this.damageFx.clear(); }
    this.felled = [];
    if (this.mapView) this.mapView.world = this.world;
    this.world.env.onThunder = (d) => this.audio.thunder(d);
    if (this._env) this.restoreEnv(this._env);
    else this.world.setEnvironment({ time: 'evening', clouds: 'few', wind: 'light' });
  }

  /** switch the map from the menu (shows the loading screen meanwhile) */
  async switchWorld(id) {
    if (this.world && this.world.id === id) return;
    if (this.switching) return this.switching;
    const was = this.state;
    this.state = 'loading';
    this.ui.showLoading(true);
    this.switching = this.buildWorld(id, (p, t) => this.ui.setLoadingProgress(p, t)).then(() => {
      settings.world = this.world.id;
      saveSettings();
      this.applySettings();
      this.renderer.compile(this.scene, this.menuCam);
      this.state = was === 'loading' ? 'menu' : was;
      this.ui.showLoading(false);
      this.switching = null;
    });
    return this.switching;
  }

  applySettings() {
    const q = QUALITY[settings.quality] || QUALITY.medium;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatio));
    this.world.sky.setShadows(!!settings.shadows, q.shadowSize);
    this.renderer.shadowMap.enabled = !!settings.shadows;
    this.renderer.shadowMap.needsUpdate = true;
    this.scene.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.needsUpdate = true; });
    this.camera.fov = settings.fov;
    this.camera.updateProjectionMatrix();
    this.audio.setVolume(settings.volume);
    this.voice.enabled = !!settings.voice;
    this.audio.speech = settings.callouts !== false;
    if (this.player) this.player.fm.assist = settings.assist !== false;
    this.resize();
  }

  rebuildTrees() { this.world.scenery.buildTrees(TREE_DENSITY[settings.trees] ?? 1); }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    for (const c of [this.camera, this.menuCam]) { c.aspect = w / h; c.updateProjectionMatrix(); }
  }

  /** the menu flies around Frankfurt: between the airport and the skyline */
  menuFocus() {
    const ap = this.menuCenter, [ox, oz] = this.world.def.menuOffset;
    return { x: ap.x + ox, y: ap.elev, z: ap.z + oz };
  }

  // ------------------------------------------------------------ flights
  startPosition(ap, start) {
    const w = this.world.wind;
    const L = ap.length;
    let reversed = false;
    if (w.speed > 0 && (start === 'runway' || start === 'final' || start === 'air')) {
      const head = Math.cos(THREE.MathUtils.degToRad(w.fromDeg - ap.heading));
      reversed = head < -0.1;
    }
    const dir = reversed ? -1 : 1;
    const hdg = (ap.heading + (reversed ? 180 : 0)) % 360;
    const p = new THREE.Vector3();
    switch (start) {
      case 'apron': {
        const s = ap.apron.s1 - 35;
        const t = (ap.apron.t0 + ap.apron.t1) / 2 - ap.side * 10;
        ap.toWorld(s, t, p);
        return { x: p.x, z: p.z, headingDeg: (ap.heading - 90 * ap.side + 360) % 360, onGround: true };
      }
      case 'air': {
        const a = this.player.spec.starts?.air || { speed: 50, throttle: 0.62, agl: 490 };
        ap.toWorld(dir * (-L / 2 - 4500), 0, p);
        // stay clear of hills along the way in (mountain airports)
        let y = ap.elev + a.agl;
        const q = new THREE.Vector3();
        for (let d = -1500; d <= 6000; d += 250) {
          for (const t of [-600, 0, 600]) {
            ap.toWorld(dir * (-L / 2 - 4500 + d), t, q);
            y = Math.max(y, this.world.terrain.heightAt(q.x, q.z) + 260);
          }
        }
        return { x: p.x, z: p.z, y, headingDeg: hdg, onGround: false, speed: a.speed, throttle: a.throttle, pitchDeg: 0, gearUp: !!a.gearUp };
      }
      case 'final': {
        const f = this.player.spec.starts?.final || { speed: 36, throttle: 0.3, flapIndex: 1, dist: 2600 };
        // start as far out as asked, but no further than the glide path stays clear of hills
        const tan3 = Math.tan(THREE.MathUtils.degToRad(3));
        let d = 300;
        for (let x = 300; x <= f.dist; x += 100) {
          ap.toWorld(dir * (-L / 2 - x), 0, p);
          if (ap.elev + x * tan3 + 18 - this.world.groundAt(p.x, p.z, {}).h < 40) break;
          d = x;
        }
        d = Math.max(d, Math.min(f.dist, 1200));
        ap.toWorld(dir * (-L / 2 - d), 0, p);
        return { x: p.x, z: p.z, y: ap.elev + d * Math.tan(THREE.MathUtils.degToRad(3)) + 18, headingDeg: hdg, onGround: false, speed: f.speed, throttle: f.throttle, flapIndex: f.flapIndex, pitchDeg: -3 };
      }
      default: {
        ap.toWorld(dir * (-L / 2 + 28), 0, p);
        return { x: p.x, z: p.z, headingDeg: hdg, onGround: true };
      }
    }
  }

  /** build the player's aircraft (only when it changes) */
  setAircraft(id) {
    const a = AIRCRAFT.find((x) => x.id === id && x.available) || AIRCRAFT[0];
    if (this.player && this.player.spec === a.spec) return;
    if (this.player) {
      if (this.camera.parent) this.camera.parent.remove(this.camera);
      this.player.dispose(this.scene);
    }
    this.player = new PlayerAircraft(this.scene, this.world, a.spec, this.mapImage);
    if (!this.damageFx) this.damageFx = new DamageFx(this.scene, this.world);
    this.damageVis = new DamageVisuals(this.player, this.damageFx);
    this.player.head.add(this.camera);
    this.camera.position.set(0, 0, 0);
    this.camera.quaternion.identity();
    this.player.fm.assist = settings.assist !== false;
    this.player.setView(this.viewMode || 'cockpit');
    this.player.fm.maneuver = !!this.maneuverMode;
  }

  /** AI traffic around the player (off in tutorials and when switched off) */
  updateTraffic(dt, fm, menu = false) {
    const T = this.traffic;
    if (!T) return;
    T.density = { off: 0, few: 0.5, normal: 1, many: 1.8 }[settings.traffic] ?? 1;
    T.mute = menu;
    T.update(dt, fm, T.density > 0 && !this.tutorial);
  }

  /** a radio message: tablet, on-screen display, optionally read out */
  radio(who, text) {
    if (this.traffic.mute || this.state !== 'flying') return;
    const efb = this.player.panel.efb;
    if (efb.showRadio) efb.showRadio(who, text);
    if (settings.radioVoice && !this.tutorial) this.voice.say(RADIO_SPELL(text));
  }

  /** snapshot / restore of time + weather (restart after a crash keeps them) */
  snapshotEnv() {
    const e = this.world.env, w = this.world.wind;
    return { hour: e.hour, rate: e.rate, weather: e.weather, vis: e.vis, turb: e.turb, base: e.cloudBase, wind: w.speed, dir: w.fromDeg };
  }

  restoreEnv(s) {
    const e = this.world.env, w = this.world.wind;
    w.speed = s.wind; w.fromDeg = s.dir;
    e.hour = s.hour; e.rate = s.rate;
    e.setWeather(s.weather, { keepWind: true });
    e.vis = s.vis; e.turb = s.turb;
    if (s.base) e.setCloudBase(s.base);
    e.apply();
  }

  startFlight(cfg, keepEnv = false) {
    if (cfg.world && this.world.id !== cfg.world) {
      const env = keepEnv ? this.snapshotEnv() : null;
      this.switchWorld(cfg.world).then(() => { if (env) this.restoreEnv(env); this.startFlight(cfg, keepEnv); });
      return;
    }
    this.setAircraft(cfg.aircraft || 'c172');
    this.flightCfg = cfg;
    this.audio.init();
    this.world.env.refElev = this.world.airportById(cfg.airport).elev;
    if (!keepEnv) this.world.setEnvironment({ time: cfg.time, clouds: cfg.clouds, wind: cfg.wind });
    SNOW.amount.value = SNOW.target; // a new flight starts with the ground already covered (or bare)
    this._env = null;
    const ap = this.world.airportById(cfg.airport);
    this.startAirport = ap;
    const sp = this.startPosition(ap, cfg.start);
    this.world.prepare({ x: sp.x, y: sp.y ?? ap.elev, z: sp.z });
    const fm = this.player.fm;
    fm.reset(sp);
    this.traffic.clear();
    if (cfg.parkingBrake || cfg.start === 'apron') fm.controls.parkingBrake = true;
    this.afterReset();
    this.tutorial = null;
    this.voice.stop();
    if (cfg.lesson) {
      const lesson = LESSONS.find((l) => l.id === cfg.lesson);
      this.tutorial = new TutorialRunner(lesson, this);
    } else {
      this.freeflightPage(true);
    }
    this.input.reset();
    this.input.enabled = true;
    this.state = 'flying';
    this.input.requestLock();
    this.ui.onFlightStarted();
  }

  /** common state after the aircraft was placed (new flight, respawn, aircraft change) */
  afterReset() {
    // repaired aircraft, trees stand again
    this.damageFx.clear();
    this.damageVis.reset();
    for (const t of this.felled) { this.world.scenery.standTree(t); t.down = false; }
    this.felled.length = 0;
    this.wreckTimer = 0;
    this.player.fm.arcade = settings.mode === 'arcade';
    this.endCrashCam();
    this.toolbar.toggle(false);
    this.mapView.resetTrail();
    this.player.landingLight = this.world.env.night > 0.3;
    this.player.model.visible = true;
    this.player.resetView();
    this.player.acc = 0;
    this.player.shake = 0;
    this.player.input = { elevator: 0, aileron: 0, rudder: 0 };
    this.player.panel.efb.flash = null;
    this.crashTimer = 0;
  }

  /** change the aircraft in flight: same place, heading and (at least flyable) speed */
  switchAircraft(id) {
    const a = AIRCRAFT.find((x) => x.id === id && x.available);
    if (!a || this.tutorial || !this.flightCfg) return false;
    const old = this.player.fm;
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(old.quat);
    const headingDeg = ((Math.atan2(f.x, -f.z) * 180) / Math.PI + 360) % 360;
    const air = !old.state.onGround && !old.crashed && old.pos.y - this.world.groundAt(old.pos.x, old.pos.z, {}).h > 15;
    const pos = old.pos.clone(), speed = old.vel.length();
    const camView = this.viewMode;
    this.setAircraft(id);
    const fm = this.player.fm, sp = this.player.spec;
    if (air) {
      const s = sp.starts?.air || { speed: 50, throttle: 0.62 };
      const ground = this.world.groundAt(pos.x, pos.z, {}).h;
      fm.reset({ x: pos.x, z: pos.z, y: Math.max(pos.y, ground + 150), headingDeg, onGround: false,
        speed: Math.max(speed, s.speed), throttle: s.throttle, pitchDeg: 0, gearUp: !!s.gearUp });
    } else {
      fm.reset({ x: pos.x, z: pos.z, headingDeg, onGround: true });
      fm.controls.parkingBrake = true;
    }
    this.flightCfg = { ...this.flightCfg, aircraft: id };
    if (this.ui.syncFree) this.ui.syncFree({ aircraft: id });
    this.afterReset();
    this.viewMode = camView;
    this.freeflightPage(false);
    this.input.reset();
    return true;
  }

  freeflightPage(initial) {
    const fm = this.player.fm;
    const near = this.world.nearestAirport(fm.pos.x, fm.pos.z);
    const ap = near.airport;
    let brg = (Math.atan2(ap.x - fm.pos.x, -(ap.z - fm.pos.z)) * 180) / Math.PI;
    if (brg < 0) brg += 360;
    const w = this.world.wind;
    const windTxt = w.speed > 0 ? `Wind ${String(Math.round(w.fromDeg)).padStart(3, '0')}° / ${Math.round(w.speed * 1.944)} kt` : 'Wind ruhig';
    this.player.panel.efb.setPage({
      header: `FREEFLIGHT · ${this.player.spec.short || (this.player.spec.id === 'cub' ? 'J-3 CUB' : 'C172')}`,
      progress: initial ? '' : '',
      title: near.dist < 2500 ? `${ap.name} (${ap.id})` : `Nächster Platz: ${ap.name}`,
      body: `${(near.dist / 1852).toFixed(1)} NM · Kurs ${String(Math.round(brg) % 360).padStart(3, '0')}° · Piste ${ap.numberA}/${ap.numberB}\n${windTxt} · Platzhöhe ${Math.round(ap.elev * 3.281)} ft`,
      footer: fm.maneuver ? 'MANÖVERMODUS · M zum Ausschalten' : this.player.spec.efbFooter || (this.player.spec.flaps.none ? 'B Bremse (vorsichtig!) · P Parkbremse · Q/E am Boden lenken' : 'F Klappen · B Bremse · P Parkbremse · ↑↓ Trimm'),
      accent: '#3a8ee6',
    });
  }

  freeflightPageSafe() { if (!this.tutorial) this.freeflightPage(false); }

  restart() { if (this.flightCfg) { this.ui.hideOverlays(); this.startFlight(this.flightCfg, true); } }

  pause() {
    if (this.state !== 'flying') return;
    this.state = 'paused';
    this.input.enabled = false;
    this.toolbar.toggle(false);
    if (document.pointerLockElement) { this.ignoreUnlock = true; this.input.releaseLock(); }
    this.audio.mute(true);
    if (window.speechSynthesis) window.speechSynthesis.pause();
    this.ui.onPause();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'flying';
    this.input.reset();
    this.input.enabled = true;
    this.lastT = performance.now();
    if (window.speechSynthesis) window.speechSynthesis.resume();
    this.input.requestLock();
  }

  toMenu() {
    this.state = 'menu';
    this.input.enabled = false;
    this.ignoreUnlock = true;
    this.input.releaseLock();
    this.audio.mute(true);
    this.voice.stop();
    this.endCrashCam();
    this.player.model.visible = false;
    this.toolbar.toggle(false);
    this.world.setEnvironment({ time: 'evening', clouds: 'few', wind: 'light' });
  }

  // ---------- crash: explosion + camera pulled out of the cockpit ----------
  startCrash() {
    const p = this.player, fm = p.fm, cam = this.camera;
    p.model.updateMatrixWorld(true);
    this.explosion.start(fm.pos, fm.vel);
    // detach the camera from the head but keep its current world transform
    this.scene.attach(cam);
    // look from upwind and a bit to the side, so the smoke drifts away from
    // the camera; pick the side closer to where the aircraft came from
    const from = this.world.wind.fromDeg * Math.PI / 180;
    const upwind = new THREE.Vector3(Math.sin(from), 0, -Math.cos(from));
    const came = fm.vel.clone().setY(0).negate();
    const a = new THREE.Vector3().copy(upwind).applyAxisAngle(THREE.Object3D.DEFAULT_UP, 0.9);
    const b = new THREE.Vector3().copy(upwind).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -0.9);
    const back = came.lengthSq() > 1 && b.dot(came) > a.dot(came) ? b : a;
    this.crashCam = {
      t: 0, from: cam.position.clone(), fromQ: cam.quaternion.clone(),
      target: this.explosion.origin.clone(), back, ang: 0, hidden: false,
      look: new THREE.Object3D(), end: new THREE.Vector3(), g: {},
    };
    const fl = document.getElementById('flash');
    if (fl) { fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); }
  }

  updateCrash(dt) {
    const c = this.crashCam;
    if (!c) return;
    c.t += dt;
    this.explosion.update(dt);
    // the airframe is gone once the fireball has engulfed it
    if (!c.hidden && c.t > 0.12) { this.player.model.visible = false; c.hidden = true; }
    const cam = this.camera;
    const k = smoothstep(0.15, 1.9, c.t);
    c.ang += dt * 0.035 * k;
    c.end.copy(c.back).applyAxisAngle(THREE.Object3D.DEFAULT_UP, c.ang).multiplyScalar(32).add(c.target);
    c.end.y += 12;
    c.end.y = Math.max(c.end.y, this.world.groundAt(c.end.x, c.end.z, c.g).h + 4);
    cam.position.copy(c.from).lerp(c.end, k);
    c.look.position.copy(cam.position);
    c.look.lookAt(c.target.x, c.target.y + 2.5, c.target.z);
    // Object3D.lookAt points +Z at the target; a camera looks down -Z
    c.look.rotateY(Math.PI);
    cam.quaternion.copy(c.fromQ).slerp(c.look.quaternion, k);
    // blast shake, strongest at the start
    const sh = Math.max(0, 1 - c.t / 1.6) ** 2 * 0.5;
    if (sh > 0) cam.position.add(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(sh));
  }

  endCrashCam() {
    this.crashCam = null;
    if (this.explosion) this.explosion.clear();
    if (this.camera.parent !== this.player.head) {
      this.player.head.add(this.camera);
    }
    this.camera.position.set(0, 0, 0);
    this.camera.quaternion.identity();
  }

  aircraftName() { return (AIRCRAFT.find((a) => a.spec === this.player.spec) || AIRCRAFT[0]).name; }

  /** the toolbar opened / closed: free the mouse while it is open */
  onToolbar(open) {
    if (this.state !== 'flying') return;
    if (open) { if (document.pointerLockElement) { this.ignoreUnlock = true; this.input.releaseLock(); } }
    else { this.toolbarClosedAt = performance.now(); this.input.requestLock(); }
  }

  /** aircraft / system actions shared by keys and the toolbar */
  action(name, arg) {
    const p = this.player, fm = p.fm, sp = p.spec, efb = p.panel.efb;
    const no = (t) => efb.showFlash(t, 2.5, '#ffb3a8');
    switch (name) {
      case 'flaps': case 'flapsSet': {
        if (sp.flaps.none) { no('Keine Klappen an diesem Flugzeug'); break; }
        const i = name === 'flaps' ? fm.cycleFlaps(1) : (fm.flapIndex = Math.max(0, Math.min(sp.flaps.positions.length - 1, arg)));
        this.audio.click();
        efb.showFlash(`Klappen: ${sp.flaps.labels[i]}`, 2);
        break;
      }
      case 'gear':
        if (!sp.gear.retractable) no('Festes Fahrwerk – nicht einziehbar');
        else if (fm.state.onGround && fm.gearDown) no('Fahrwerk gesperrt: Flugzeug steht am Boden');
        else {
          fm.gearDown = !fm.gearDown;
          this.audio.click();
          efb.showFlash(fm.gearDown ? 'Fahrwerk wird ausgefahren' : 'Fahrwerk wird eingefahren', 2);
        }
        break;
      case 'parkbrake':
        fm.controls.parkingBrake = !fm.controls.parkingBrake;
        this.audio.click();
        efb.showFlash(fm.controls.parkingBrake ? 'Parkbremse gesetzt' : 'Parkbremse gelöst', 2);
        break;
      case 'maneuver':
        this.maneuverMode = fm.maneuver = !fm.maneuver;
        if (fm.maneuver && fm.ap.on) fm.ap.setOn(false, 'Autopilot AUS – Manövermodus');
        this.audio.click();
        efb.showFlash(fm.maneuver ? 'Manövermodus AN – Begrenzer aus' : 'Manövermodus AUS', 3, fm.maneuver ? '#ffcf5a' : undefined);
        this.freeflightPageSafe();
        break;
      case 'view':
        this.viewMode = p.view === 'chase' ? 'cockpit' : 'chase';
        p.setView(this.viewMode);
        this.audio.click();
        break;
      case 'spoiler':
        if (!sp.groundSpoilers && !sp.speedbrake) { no('Keine Spoiler an diesem Flugzeug'); break; }
        fm.speedbrake = !fm.speedbrake;
        this.audio.click();
        efb.showFlash(fm.speedbrake ? (sp.speedbrake ? 'Luftbremse ausgefahren' : 'Spoiler ausgefahren') : (sp.speedbrake ? 'Luftbremse eingefahren' : 'Spoiler eingefahren'), 2);
        break;
      case 'lights':
        p.landingLight = !p.landingLight;
        this.audio.click();
        efb.showFlash(p.landingLight ? 'Landelicht AN' : 'Landelicht AUS', 2);
        break;
      case 'assist':
        settings.assist = !(settings.assist !== false);
        saveSettings();
        fm.assist = settings.assist;
        this.audio.click();
        efb.showFlash(fm.assist ? 'Flughilfe AN' : 'Flughilfe AUS', 2);
        break;
      case 'repair':
        if (fm.crashed || !fm.state.onGround || fm.vel.length() > 1) break;
        {
          // whole again, standing on its wheels where it was
          const f = new THREE.Vector3(0, 0, -1).applyQuaternion(fm.quat);
          fm.reset({ x: fm.pos.x, z: fm.pos.z, headingDeg: Math.atan2(f.x, -f.z) * 180 / Math.PI, onGround: true });
          fm.controls.parkingBrake = true;
        }
        this.wreckTimer = 0;
        this.damageVis.reset();
        this.damageFx.clear();
        this.audio.chime();
        efb.showFlash('Flugzeug repariert', 2.5, '#9ff0b5');
        break;
      case 'refuel':
        fm.fuel.left = fm.fuel.right = sp.fuel.capacity / 2;
        fm.engineRunning = true;
        this.audio.click();
        efb.showFlash('Vollgetankt', 2);
        break;
      case 'ap':
        if (fm.ap.on) { fm.ap.setOn(false); this.audio.apOff(); } else if (fm.ap.setOn(true)) this.audio.chime();
        break;
      case 'athr':
        if (fm.ap.athr) fm.ap.setAthr(false); else if (!fm.state.onGround) fm.ap.setAthr(true); else no('Autothrottle nur in der Luft');
        this.audio.click();
        break;
      default: break;
    }
    if (this.toolbar && this.toolbar.open) this.toolbar.refresh(false);
  }

  handleKeys() {
    const fm = this.player.fm;
    for (const code of this.input.takePresses()) {
      switch (code) {
        case 'KeyF': this.action('flaps'); break;
        case 'KeyG': this.action('gear'); break;
        case 'KeyP': this.action('parkbrake'); break;
        case 'KeyV': this.player.resetView(); break;
        case 'KeyM': this.action('maneuver'); break; // no flight-computer limits (cobra, kulbit, spins)
        case 'KeyK': this.action('view'); break; // cockpit <-> third person
        case 'KeyL': this.action('lights'); break;
        case 'KeyZ': this.action('ap'); break;
        case 'Tab': this.toolbar.toggle(); this.audio.click(); break;
        case 'KeyR':
          if (fm.crashed || fm.wrecked) { this.restart(); break; }
          this.action('spoiler');
          break;
        case 'Escape': if (this.toolbar.open) this.toolbar.toggle(false); else this.pause(); break;
        default: break;
      }
    }
  }

  /** tyre smoke where the main wheels spin up (more on a fast, heavy jet; none on water or grass) */
  touchSmoke(fm, ev) {
    const gs = fm.state.gs || 0; // kt
    if (gs < 25 || !this.damageFx) return;
    const tw = this._tw || (this._tw = { p: new THREE.Vector3(), f: new THREE.Vector3() });
    const big = fm.spec.mass > 20000;
    const kind = this.world.groundAt(fm.pos.x, fm.pos.z, {}).type;
    if (kind !== 'asphalt') return; // no tyre smoke on grass, terrain or water
    const n = Math.round(Math.min(1, (gs - 25) / 90) * (big ? 16 : 5) + Math.min(6, -ev.vs * 2));
    tw.f.set(0, 0, -1).applyQuaternion(fm.quat);
    const pw = this.player.parts && this.player.parts.wheels;
    for (const wh of fm.wheels) {
      if (!wh.main || wh.name !== ev.wheel) continue;
      tw.p.copy(wh.p).applyQuaternion(fm.quat).add(fm.pos);
      const r = (pw && pw.find((w) => w.name === wh.name)?.r) || 0.35;
      this.damageFx.tireSmoke(tw.p, fm.vel, n, Math.max(0.5, r * 1.6), tw.f, big ? r * 2.2 : 0);
    }
  }

  handleEvents() {
    const fm = this.player.fm;
    for (const ev of fm.events) {
      if (ev.type === 'touch') {
        const fpm = Math.round(-ev.vs * 196.85);
        const intensity = Math.min(1, Math.max(0, fpm / 700));
        this.audio.touchdown(intensity);
        this.touchSmoke(fm, ev);
        this.player.shake = Math.max(this.player.shake, intensity * 0.6);
        if (fm._airborneTime > 5) {
          let rating = 'Harte Landung!', col = '#ffb3a8';
          if (fpm < 120) { rating = 'Butterweich!'; col = '#9ff0b5'; }
          else if (fpm < 300) { rating = 'Gute Landung'; col = '#9ff0b5'; }
          else if (fpm < 550) { rating = 'Etwas hart'; col = '#ffe38a'; }
          this.player.panel.efb.showFlash(`${rating}  ${fpm} ft/min`, 5, col);
          fm._airborneTime = 0;
        }
      } else if (ev.type === 'ap') {
        this.player.panel.efb.showFlash(ev.text, 3, ev.color);
        if (/AUS – /.test(ev.text) && /Autopilot/.test(ev.text)) this.audio.apOff();
      } else if (ev.type === 'scrape') {
        this.audio.scrape();
      } else if (ev.type === 'tree') {
        this.world.scenery.fellTree(ev.tree, ev.dx, ev.dz);
        this.felled.push(ev.tree);
      } else if (ev.type === 'wreck') {
        // came to rest broken but in one piece: no explosion, end card after a moment
        this.wreckReason = ev.reason;
        this.wreckTimer = 3.5;
        this.audio.scrape();
      } else if (ev.type === 'crash') {
        this.audio.crash();
        this.audio.explosion();
        this.player.shake = 1.2;
        this.crashTimer = 4.2;
        this.startCrash();
        this.voice.stop();
      }
    }
    fm.events.length = 0;
    // damage: visuals first (debris, smoke), then messages and sounds
    const dm = fm.damage;
    this.damageVis.update();
    for (const ev of dm.events) {
      if (ev.type === 'msg') {
        this.player.panel.efb.showFlash(ev.text, 4, ev.color);
      } else if (ev.type === 'hit') {
        const k = Math.min(1, ev.e / 25);
        if (ev.soft) this.audio.burst({ freq: 700, q: 0.4, dur: 0.35, gain: 0.12 + k * 0.2 });
        else { this.audio.touchdown(k); this.audio.scrape(); }
        this.player.shake = Math.max(this.player.shake, 0.15 + k * 0.6);
      } else if (ev.type === 'part' || ev.type === 'gear') {
        this.audio.burst({ freq: 260, q: 0.6, dur: 0.5, gain: 0.45, type: 'lowpass' });
        this.player.shake = Math.max(this.player.shake, 0.6);
      }
    }
    dm.events.length = 0;
  }

  loop() {
    requestAnimationFrame(() => this.loop());
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0, (now - this.lastT) / 1000));
    this.lastT = now;
    if (this.state === 'loading') return; // a map is being built
    let cam = this.camera;
    if (this.state === 'flying' || this.state === 'paused') {
      const p = this.player;
      if (this.state === 'flying') {
        this.handleKeys();
        if (!p.fm.crashed) p.handleInput(this.input, dt, settings);
        p.stepPhysics(dt);
        this.handleEvents();
        if (this.tutorial) this.tutorial.update(dt);
        else if (Math.floor(this.world.time) !== Math.floor(this.world.time - dt)) this.freeflightPage(false);
        if (this.wreckTimer > 0 && !p.fm.crashed) {
          this.wreckTimer -= dt;
          if (this.wreckTimer <= 0) {
            this.state = 'paused';
            this.input.enabled = false;
            this.ignoreUnlock = true;
            this.input.releaseLock();
            this.audio.mute(true);
            this.toolbar.toggle(false);
            const dm = p.fm.damage;
            this.ui.onCrash(this.wreckReason, p.fm.ditched ? 'Notwasserung' : 'Bruchlandung', dm.summary());
          }
        }
        if (this.crashTimer > 0) {
          this.crashTimer -= dt;
          if (this.crashTimer <= 0) {
            this.state = 'paused';
            this.input.enabled = false;
            this.ignoreUnlock = true;
            this.input.releaseLock();
            this.audio.mute(true);
            this.toolbar.toggle(false);
            this.ui.onCrash(p.fm.crashReason, 'Absturz!', p.fm.damage.summary());
          }
        }
        const big = p.spec.fbw && p.spec.groundSpoilers;
        this.world.update(dt, this.camera.getWorldPosition(this._focus || (this._focus = new THREE.Vector3())), p.fm.vel, p.view === 'cockpit' ? (big ? 9 : 4.5) : 2.5);
        this.toolbar.update(dt);
        this.audio.update(p.fm, { wet: p.wet || 0, cockpit: p.view === 'cockpit' });
        this.updateTraffic(dt, p.fm);
      }
      // the explosion keeps burning behind the crash screen
      if (this.crashCam) this.updateCrash(dt);
      this.damageFx.update(this.state === 'flying' ? dt : 0, p.fm.crashed ? null : p.fm.vel);
      this.mapView.update(this.state === 'flying' ? dt : 0, p.fm);
      const zoom = this.state === 'flying' && (this.input.rightDown || this.input.key('KeyC'));
      p.updateVisuals(this.state === 'flying' ? dt : 0, this.camera, this.state === 'flying' ? this.input : null, settings, zoom, !this.crashCam);
      this.world.sky.update(this.camera, p.fm.pos);
      this.glare.update(dt, this.camera, this.world, p.model);
      this.hud.show(settings.hud && this.state === 'flying' && !this.crashCam && !p.fm.crashed);
      this.hud.update(dt, p, !!this.tutorial);
    } else if (this.state === 'menu') {
      this.hud.show(false);
      cam = this.menuCam;
      this.menuT += dt;
      const a = this.menuT * 0.018 + 2.2;
      const r = 4200;
      const { x: cx, z: cz, y: cy } = this.menuFocus();
      this.menuCam.position.set(cx + Math.cos(a) * r, cy + 520 + Math.sin(this.menuT * 0.05) * 80, cz + Math.sin(a) * r);
      const ta = a + 0.65;
      this.menuCam.lookAt(cx + Math.cos(ta) * r * 0.35, cy + 60, cz + Math.sin(ta) * r * 0.35);
      this.world.update(dt, this.menuCam.position);
      this.world.sky.update(this.menuCam, this.menuCam.position);
      this.glare.update(dt, this.menuCam, this.world, null);
      // the menu background has traffic too (no radio)
      if (this.traffic) {
        const f = this.menuFocus();
        this._menuPilot = this._menuPilot || { pos: new THREE.Vector3(), state: { onGround: false } };
        this._menuPilot.pos.set(f.x, f.y + 3000, f.z);
        this.updateTraffic(dt, this._menuPilot, true);
      }
    }
    this.renderer.render(this.scene, cam);
  }
}
