// Time of day + weather.
//
// Time:    the sun follows the clock (Germany, late spring: sunrise ~6:20,
//          sunset ~20:20). Sky, light, fog and water colours are blended
//          from key frames over the sun's elevation; at night the moon lights
//          the world, stars come out and towns / runways light up.
// Weather: presets (clear .. thunderstorm, fog, snow) set clouds, an
//          overcast cloud deck, visibility, rain / snow and lightning; wind
//          direction / speed and turbulence can be set on their own.
import * as THREE from 'three';
import { SNOW, snowify } from './snow.js';
import { mulberry32, createNoise2D, clamp, smoothstep } from '../util/noise.js';

const RAD = Math.PI / 180;
const KT = 0.5144;

export const WEATHER_PRESETS = {
  clear: { label: 'Klar', cumulus: 0, deck: null, oc: 0, vis: 60, precip: null, storm: false, turb: 0.05 },
  few: { label: 'Heiter', cumulus: 60, base: 1500, deck: null, oc: 0, vis: 50, precip: null, storm: false, turb: 0.15 },
  scattered: { label: 'Wolkig', cumulus: 150, base: 1150, deck: null, oc: 0.15, vis: 40, precip: null, storm: false, turb: 0.25 },
  overcast: { label: 'Bedeckt', cumulus: 0, deck: 950, oc: 0.8, vis: 22, precip: null, storm: false, turb: 0.15 },
  rain: { label: 'Regen', cumulus: 0, deck: 700, oc: 1, vis: 9, precip: 'rain', amount: 0.7, storm: false, turb: 0.3 },
  storm: { label: 'Gewitter', cumulus: 0, deck: 650, oc: 1.25, vis: 6, precip: 'rain', amount: 1, storm: true, turb: 0.7, windMin: 12 },
  fog: { label: 'Nebel', cumulus: 0, deck: null, oc: 0.55, vis: 0.8, precip: null, storm: false, turb: 0, fog: true },
  snow: { label: 'Schnee', cumulus: 0, deck: 800, oc: 0.9, vis: 4, precip: 'snow', amount: 0.8, storm: false, turb: 0.2 },
};
export const WEATHER_ORDER = ['clear', 'few', 'scattered', 'overcast', 'rain', 'storm', 'fog', 'snow'];

// sky key frames over the sun's elevation (degrees)
const KEYS = [
  [-18, { top: '#03060f', hor: '#0b1324', sun: '#000000', sunI: 0, hs: '#2c3a5c', hg: '#12141a', hI: 0.5, water: '#08111d' }],
  [-8, { top: '#0c1736', hor: '#2a3358', sun: '#000000', sunI: 0, hs: '#3d4c78', hg: '#1a1c26', hI: 0.6, water: '#10203a' }],
  [-2, { top: '#233c78', hor: '#c07a6a', sun: '#ff7a48', sunI: 0, hs: '#6c74a0', hg: '#3a3236', hI: 0.85, water: '#2a4466' }],
  [3, { top: '#3e5ea6', hor: '#ffa070', sun: '#ff9050', sunI: 1.5, hs: '#b0a4c8', hg: '#8a7466', hI: 1.25, water: '#4a6c9a' }],
  [10, { top: '#5a72b4', hor: '#ffc89a', sun: '#ffb070', sunI: 2.2, hs: '#c4bcd8', hg: '#a89080', hI: 1.4, water: '#5a86b4' }],
  [25, { top: '#6aa0dc', hor: '#e6e4d8', sun: '#ffe6c8', sunI: 2.4, hs: '#cfe0f2', hg: '#b8b2a4', hI: 1.5, water: '#4d9cc4' }],
  [50, { top: '#4a93dc', hor: '#cbe5f6', sun: '#fff4e2', sunI: 2.5, hs: '#d8eafb', hg: '#b3b4ad', hI: 1.45, water: '#3d9ac6' }],
].map(([el, k]) => [el, {
  top: new THREE.Color(k.top), hor: new THREE.Color(k.hor), sun: new THREE.Color(k.sun), sunI: k.sunI,
  hs: new THREE.Color(k.hs), hg: new THREE.Color(k.hg), hI: k.hI, water: new THREE.Color(k.water),
}]);

/** sun direction for a clock time (hour 0..24); returns elevation / azimuth in degrees */
export function sunPosition(hour) {
  const lat = 50 * RAD, dec = 12 * RAD;
  const H = (hour - 13.3) * 15 * RAD;
  const el = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H));
  let az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat)) + Math.PI;
  return { el: el / RAD, az: az / RAD };
}

export function formatHour(h) {
  const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

const dirFrom = (az, el, out) => out.set(Math.sin(az * RAD) * Math.cos(el * RAD), Math.sin(el * RAD), -Math.cos(az * RAD) * Math.cos(el * RAD));
const gray = (c, f, out) => { const l = (c.r * 0.3 + c.g * 0.55 + c.b * 0.15) * f; return out.setRGB(l * 0.96, l, l * 1.04); };

// ---------------------------------------------------------------------------
// overcast deck: a bumpy low-poly sheet (grey underside, white top) that
// follows the camera in whole grid steps, the bumps stay fixed to the ground
class CloudDeck {
  constructor(parent) {
    this.N = 64;
    this.size = 56000;
    this.cell = this.size / this.N;
    this.noise = createNoise2D(911);
    const make = (top) => {
      const g = new THREE.PlaneGeometry(this.size, this.size, this.N, this.N);
      g.rotateX(top ? -Math.PI / 2 : Math.PI / 2);
      g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
      return g;
    };
    this.matBottom = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, color: '#9aa1aa' });
    this.matTop = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, color: '#ffffff', emissive: new THREE.Color('#888888') });
    this.bottom = new THREE.Mesh(make(false), this.matBottom);
    this.top = new THREE.Mesh(make(true), this.matTop);
    for (const m of [this.bottom, this.top]) { m.frustumCulled = false; m.name = 'cloud-deck'; m.visible = false; parent.add(m); }
    this.ci = null; this.cj = null;
    this.base = 900; this.thick = 380;
  }

  set(base, thick) {
    if (base === null) { this.bottom.visible = this.top.visible = false; return; }
    this.base = base; this.thick = thick;
    this.bottom.visible = this.top.visible = true;
    this.ci = null;
  }

  update(focus) {
    if (!this.bottom.visible) return;
    const ci = Math.round(focus.x / this.cell), cj = Math.round(focus.z / this.cell);
    if (ci === this.ci && cj === this.cj) return;
    this.ci = ci; this.cj = cj;
    const ox = ci * this.cell, oz = cj * this.cell;
    for (const [mesh, top] of [[this.bottom, false], [this.top, true]]) {
      const p = mesh.geometry.attributes.position;
      const c = mesh.geometry.attributes.color;
      for (let k = 0; k < p.count; k++) {
        // the rotated plane keeps x, z in the same order for both sheets
        const lx = p.getX(k), lz = p.getZ(k);
        const wx = lx + ox, wz = lz + oz;
        const n = this.noise(wx / 2600, wz / 2600) * 0.65 + this.noise(wx / 900, wz / 900) * 0.35;
        // fade the edge into the deck plane so the border is never seen as a cliff
        const r = Math.max(Math.abs(lx), Math.abs(lz)) / (this.size / 2);
        const e = 1 - smoothstep(0.75, 1, r);
        const y = top ? this.base + this.thick * (0.55 + n * 0.45 * e) : this.base - 120 * Math.max(0, n) * e;
        p.setY(k, y);
        const shade = top ? 0.92 + n * 0.08 : 0.85 - Math.max(0, n) * 0.25;
        c.setXYZ(k, shade, shade, shade * (top ? 1 : 1.03));
      }
      p.needsUpdate = true; c.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
      mesh.position.set(ox, 0, oz);
    }
  }

  dispose() { for (const m of [this.bottom, this.top]) { m.parent?.remove(m); m.geometry.dispose(); } }
}

// ---------------------------------------------------------------------------
// rain (streaks along the relative wind) and snow (flakes), in a box around the camera
class Precip {
  constructor(parent) {
    this.R = 70; this.H = 90;
    this.N = 4000;
    const rand = mulberry32(5);
    this.p = new Float32Array(this.N * 3);
    for (let i = 0; i < this.N; i++) this.p.set([(rand() - 0.5) * 2 * this.R, (rand() - 0.5) * this.H, (rand() - 0.5) * 2 * this.R], i * 3);
    this.sway = Float32Array.from({ length: this.N }, () => rand() * 6.28);
    // rain
    const rg = new THREE.BufferGeometry();
    this.rainPos = new Float32Array(this.N * 6);
    rg.setAttribute('position', new THREE.BufferAttribute(this.rainPos, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: '#c9d4de', transparent: true, opacity: 0.45, fog: true, depthWrite: false });
    this.rain = new THREE.LineSegments(rg, this.rainMat);
    // snow
    const sg = new THREE.BufferGeometry();
    this.snowPos = new Float32Array(this.N * 3);
    sg.setAttribute('position', new THREE.BufferAttribute(this.snowPos, 3));
    this.snowMat = new THREE.PointsMaterial({ color: '#ffffff', size: 2.6, sizeAttenuation: false, fog: true, transparent: true, opacity: 0.9, depthWrite: false });
    this.snow = new THREE.Points(sg, this.snowMat);
    for (const m of [this.rain, this.snow]) { m.frustumCulled = false; m.visible = false; m.renderOrder = 5; parent.add(m); }
    this.type = null; this.amount = 0;
    this.t = 0;
  }

  set(type, amount) {
    this.type = type; this.amount = amount;
    this.rain.visible = type === 'rain';
    this.snow.visible = type === 'snow';
  }

  /** cam: world position; vel: the aircraft's velocity (rain streaks), wind: air mass */
  update(dt, cam, vel, wind, minDist, light) {
    if (!this.type) return;
    this.t += dt;
    const R = this.R, H = this.H, rain = this.type === 'rain';
    const fall = rain ? 9 : 1.4;
    const n = Math.floor(this.N * clamp(this.amount, 0.05, 1));
    const md2 = minDist * minDist;
    // relative velocity of the drops seen from the aircraft
    const rx = wind.x - vel.x, ry = -fall - vel.y, rz = wind.z - vel.z;
    const L = 0.035;
    const P = this.p;
    for (let i = 0; i < this.N; i++) {
      const k = i * 3;
      if (i >= n) { if (rain) this.rainPos.fill(0, i * 6, this.N * 6); else this.snowPos.fill(0, k, this.N * 3); break; }
      // move with the air, wrap around the camera box
      P[k] += (wind.x + (rain ? 0 : Math.sin(this.t * 0.9 + this.sway[i]) * 0.6)) * dt;
      P[k + 1] -= fall * dt;
      P[k + 2] += (wind.z + (rain ? 0 : Math.cos(this.t * 0.7 + this.sway[i]) * 0.6)) * dt;
      let x = P[k] - cam.x, y = P[k + 1] - cam.y, z = P[k + 2] - cam.z;
      x = ((x + R) % (2 * R) + 2 * R) % (2 * R) - R;
      y = ((y + H / 2) % H + H) % H - H / 2;
      z = ((z + R) % (2 * R) + 2 * R) % (2 * R) - R;
      // keep them out of the cockpit
      if (x * x + y * y + z * z < md2) y = (y >= 0 ? 1 : -1) * Math.max(Math.abs(y), minDist);
      P[k] = cam.x + x; P[k + 1] = cam.y + y; P[k + 2] = cam.z + z;
      if (rain) {
        const j = i * 6;
        this.rainPos[j] = P[k]; this.rainPos[j + 1] = P[k + 1]; this.rainPos[j + 2] = P[k + 2];
        this.rainPos[j + 3] = P[k] + rx * L; this.rainPos[j + 4] = P[k + 1] + ry * L; this.rainPos[j + 5] = P[k + 2] + rz * L;
      } else {
        this.snowPos[k] = P[k]; this.snowPos[k + 1] = P[k + 1]; this.snowPos[k + 2] = P[k + 2];
      }
    }
    const m = rain ? this.rain : this.snow;
    m.geometry.attributes.position.needsUpdate = true;
    (rain ? this.rainMat : this.snowMat).color.setScalar(0.35 + 0.65 * light);
  }

  dispose() { for (const m of [this.rain, this.snow]) { m.parent?.remove(m); m.geometry.dispose(); } }
}

// ---------------------------------------------------------------------------
export class Environment {
  constructor(world) {
    this.world = world;
    this.scene = world.scene;
    this.sky = world.sky;
    this.hour = 13;
    this.rate = 1; // game seconds per real second (0 = time stands still)
    this.weather = 'few';
    this.vis = WEATHER_PRESETS.few.vis; // km
    this.turb = 0.15;
    this.cloudBase = 1500;
    this.refElev = 0; // cloud bases count from here (the start airport)
    this.aboveDeck = false;
    this.flash = 0;
    this._lightningT = 8;
    this.night = 0;
    this.light = 1; // daylight 0..1
    this.deck = new CloudDeck(world.root);
    this.precip = new Precip(world.root);
    this._s = {
      top: new THREE.Color(), horizon: new THREE.Color(), sunColor: new THREE.Color(), sunDir: new THREE.Vector3(),
      sunGlow: 1, moonDir: new THREE.Vector3(), moonAlpha: 0, flash: 0, lightDir: new THREE.Vector3(),
      lightColor: new THREE.Color(), lightI: 1, hemiSky: new THREE.Color(), hemiGround: new THREE.Color(), hemiI: 1,
      fogColor: new THREE.Color(), fogNear: 4000, fogFar: 42000, stars: 0,
    };
    this.water = new THREE.Color();
    this._tmp = new THREE.Color(); this._tmp2 = new THREE.Color();
    this._wind = new THREE.Vector3();
    this._zero = new THREE.Vector3();
    this.listeners = new Set();
  }

  /** preset + optional overrides; wind: speed in kt, fromDeg */
  setWeather(id, { keepWind = false } = {}) {
    const p = WEATHER_PRESETS[id] || WEATHER_PRESETS.few;
    this.weather = WEATHER_PRESETS[id] ? id : 'few';
    this.vis = p.vis;
    this.turb = p.turb;
    if (p.windMin && this.world.wind.speed < p.windMin) this.world.wind.speed = p.windMin;
    if (!keepWind && p.storm && this.world.wind.speed < 8) this.world.wind.speed = 12;
    this.cloudBase = (p.deck ?? p.base ?? 1500) + this.refElev;
    this.world.scenery.buildClouds(p.cumulus ? (p.cumulus > 100 ? 'many' : 'few') : 'none', p.cumulus > 100 ? 17 : 5, this.cloudBase);
    this.deck.set(p.deck ? this.cloudBase : null, p.storm ? 900 : 420);
    this.aboveDeck = false;
    this.precip.set(p.precip, p.amount || 0);
    SNOW.target = p.precip === 'snow' ? 1 : 0;
    this.apply();
    this.emit();
  }

  /** move the cloud base (m); rebuilds cumulus / moves the deck */
  setCloudBase(m) {
    const p = WEATHER_PRESETS[this.weather];
    this.cloudBase = m;
    if (p.deck) this.deck.set(m, p.storm ? 900 : 420);
    else if (p.cumulus) this.world.scenery.buildClouds(p.cumulus > 100 ? 'many' : 'few', p.cumulus > 100 ? 17 : 5, m);
    this.emit();
  }

  setHour(h) { this.hour = ((h % 24) + 24) % 24; this.apply(); this.emit(); }
  setWind(kt, fromDeg) {
    if (kt !== undefined) this.world.wind.speed = kt * KT;
    if (fromDeg !== undefined) this.world.wind.fromDeg = ((fromDeg % 360) + 360) % 360;
    this.emit();
  }
  emit() { for (const f of this.listeners) f(this); }

  /** compute all colours for the current hour + weather */
  apply() {
    const s = this._s, p = WEATHER_PRESETS[this.weather];
    const { el, az } = sunPosition(this.hour);
    // key frame blend
    let a = KEYS[0], b = KEYS[KEYS.length - 1], t = 0;
    if (el <= KEYS[0][0]) { b = a; } else if (el >= b[0]) { a = b; } else {
      for (let i = 0; i < KEYS.length - 1; i++) if (el >= KEYS[i][0] && el <= KEYS[i + 1][0]) { a = KEYS[i]; b = KEYS[i + 1]; t = (el - a[0]) / (b[0] - a[0]); break; }
    }
    const A = a[1], B = b[1];
    s.top.copy(A.top).lerp(B.top, t);
    s.horizon.copy(A.hor).lerp(B.hor, t);
    s.sunColor.copy(A.sun).lerp(B.sun, t);
    let sunI = A.sunI + (B.sunI - A.sunI) * t;
    s.hemiSky.copy(A.hs).lerp(B.hs, t);
    s.hemiGround.copy(A.hg).lerp(B.hg, t);
    let hemiI = A.hI + (B.hI - A.hI) * t;
    this.water.copy(A.water).lerp(B.water, t);
    this.night = 1 - smoothstep(-9, -1, el);
    this.light = smoothstep(-10, 12, el);

    // weather: grey sky, less sun
    // above the deck the sun shines (the deck itself stays grey below)
    const above = this.aboveDeck;
    const oc = above ? 0 : Math.min(1, p.oc), dark = p.oc > 1 ? 0.62 : 0.85 + 0.15 * (1 - oc);
    if (oc > 0) {
      const bright = 0.25 + 0.75 * this.light;
      s.top.lerp(gray(s.horizon, 0.78 * dark, this._tmp), oc);
      s.horizon.lerp(gray(s.horizon, 0.92 * dark, this._tmp), oc);
      s.hemiSky.lerp(gray(s.hemiSky, dark, this._tmp), oc);
      s.hemiGround.lerp(gray(s.hemiGround, dark, this._tmp), oc * 0.6);
      this.water.lerp(gray(this.water, 0.9 * dark, this._tmp), oc * 0.7);
      sunI *= 1 - 0.82 * oc;
      hemiI *= (1 - 0.12 * oc) * (p.oc > 1 ? 0.8 : 1) * (0.9 + 0.1 * bright);
    }
    if (p.fog && !above) {
      const f = gray(s.horizon, 1.0, this._tmp2);
      s.top.lerp(f, 0.75); s.horizon.lerp(f, 0.9);
    }
    // lightning
    s.flash = this.flash;
    hemiI += this.flash * 2.5;
    s.top.r += this.flash * 0.3; s.top.g += this.flash * 0.3; s.top.b += this.flash * 0.35;

    // sun and moon
    dirFrom(az, el, s.sunDir);
    s.sunGlow = (1 - oc * 0.9) * (p.fog ? 0.3 : 1);
    dirFrom(150, 38, s.moonDir);
    s.moonAlpha = this.night * (1 - oc);
    const sunPart = smoothstep(-3, 2, el);
    if (sunPart > 0.001) {
      s.lightDir.copy(s.sunDir);
      if (s.lightDir.y < 0.05) { s.lightDir.y = 0.05; s.lightDir.normalize(); }
      s.lightColor.copy(s.sunColor);
      s.lightI = sunI * sunPart;
    } else {
      s.lightDir.copy(s.moonDir);
      s.lightColor.set('#8fa6d8');
      s.lightI = 0.45 * this.night * (1 - 0.7 * oc);
    }
    s.hemiI = hemiI;
    s.stars = this.night * (1 - oc) * (p.fog ? 0 : 1);

    // fog / visibility
    const vis = (above ? Math.max(this.vis, 40) : this.vis) * 1000;
    s.fogColor.copy(s.horizon);
    s.fogNear = Math.min(4000, vis * 0.08);
    s.fogFar = Math.min(42000, vis);
    this.sky.setState(s);

    // water, roads (rivers), clouds
    const w = this.world;
    w.waterMat.color.copy(this.water);
    w.roads.setWaterColor('#' + this.water.getHexString());
    const cm = w.scenery.cloudMat;
    const cl = (0.25 + 0.75 * this.light) * (oc > 0 ? 0.85 : 1);
    if (cm) { cm.emissive.setRGB(0.6, 0.64, 0.68).multiplyScalar(cl); cm.color.setScalar(0.4 + 0.6 * cl); }
    this.deck.matBottom.color.copy(gray(s.horizon, 0.85, this._tmp)).multiplyScalar(0.9);
    this.deck.matTop.emissive.setScalar(0.55 * cl);
    this.deck.matTop.color.setScalar(0.5 + 0.5 * cl);
    if (w.nightLights) w.nightLights.setLevel(this.night);
  }

  /**
   * per frame: clock, lightning, deck + precipitation around the camera,
   * "in the clouds" fog
   */
  update(dt, cam, vel, minDist = 6) {
    const p = WEATHER_PRESETS[this.weather];
    let dirty = false;
    if (this.rate > 0 && dt > 0) {
      const before = this.hour;
      this.hour = (this.hour + (dt * this.rate) / 3600) % 24;
      // recolour about every game minute (or every frame when time runs fast)
      if (Math.floor(before * 60) !== Math.floor(this.hour * 60)) { dirty = true; if (Math.floor(before * 12) !== Math.floor(this.hour * 12)) this.emit(); }
    }
    if (p.storm && dt > 0) {
      this._lightningT -= dt;
      if (this._lightningT < 0) {
        this._lightningT = 5 + Math.random() * 14;
        this._strike = { t: 0, dist: 1 + Math.random() * 6 };
        if (this.onThunder) this.onThunder(this._strike.dist);
      }
    }
    if (this._strike) {
      const k = this._strike;
      k.t += dt;
      const f = (k.t < 0.08 ? 1 : k.t < 0.16 ? 0.2 : k.t < 0.26 ? 0.8 : 0) * (1.2 - k.dist * 0.12);
      if (k.t > 0.4) this._strike = null;
      if (f !== this.flash) { this.flash = Math.max(0, f); dirty = true; }
    } else if (this.flash) { this.flash = 0; dirty = true; }
    if (dirty) this.apply();
    if (cam) {
      this.deck.update(cam);
      this.precip.update(dt, cam, vel || this._zero, this.world.windVector(this._wind, null), minDist, this.light);
      // above the deck: blue sky and sun
      const above = this.deck.bottom.visible && cam.y > this.deck.base + this.deck.thick * 0.9;
      if (above !== this.aboveDeck) { this.aboveDeck = above; this.apply(); }
      // inside the deck: grey-out
      const fog = this.scene.fog;
      if (this.deck.bottom.visible) {
        const inside = cam.y > this.deck.base - 60 && cam.y < this.deck.base + this.deck.thick * 0.9;
        if (inside !== this._inside || inside) {
          this._inside = inside;
          if (inside) { fog.near = 5; fog.far = 140; fog.color.copy(gray(this._s.horizon, 1.05, this._tmp)); }
          else this.sky.setState(this._s);
        }
      }
      // light rain: also fog a bit more inside the rain
    }
  }

  dispose() { this.deck.dispose(); this.precip.dispose(); }
}
