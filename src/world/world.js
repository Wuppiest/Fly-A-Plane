import * as THREE from 'three';
import { SNOW, snowify } from './snow.js';
import { HALF, WORLD_SIZE, setWorldSize } from './dims.js';
import { TerrainChunks } from './terrainChunks.js';
import { createAirports } from './airports.js';
import { GEO } from './geodata.js';
import { Scenery } from './scenery.js';
import { Sky } from './sky.js';
import { Environment } from './environment.js';
import { NightLights } from './nightLights.js';
import { VillageField } from './villages.js';
import { RoadNet, RoadLayer, Traffic } from './roads.js';
import { WORLDS } from './worlds.js';
import { Obstacles } from './obstacles.js';
import { mulberry32 } from '../util/noise.js';

const SURFACE_PHYS = {
  asphalt: { roll: 0.015, brake: 0.65, lat: 0.85, bumps: 0 },
  grassRunway: { roll: 0.045, brake: 0.38, lat: 0.6, bumps: 0.4 },
  grassTaxi: { roll: 0.05, brake: 0.35, lat: 0.6, bumps: 0.5 },
  grass: { roll: 0.07, brake: 0.3, lat: 0.55, bumps: 1 },
  water: { roll: 0.5, brake: 0.5, lat: 0.5, bumps: 0 },
};

export class World {
  /**
   * @param scene  three.js scene
   * @param id     map id ('de' Festland, 'island' Insel), see worlds.js
   * @param sky    the sky of a previous world (kept when switching maps)
   */
  constructor(scene, id = 'de', sky = null) {
    this.scene = scene;
    this.def = WORLDS[id] || WORLDS.de;
    this.id = this.def.id;
    setWorldSize(this.def.size);
    this.terrain = this.def.createTerrain();
    SNOW.line.value = this.id === 'island' ? 1000 : 2000; // permanent snow on flat ground above this
    this.terrain.build();
    this.airports = createAirports(this.terrain, this.def.airports); // registers flat zones
    this.villages = new VillageField(this.terrain, this.def.villages);
    this.terrain.villages = this.villages;
    this.rivers = this.def.rivers();
    this.roadNet = new RoadNet(this, this.def.lines(), this.rivers);
    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.chunks = new TerrainChunks(this.terrain, this.root);
    this.roads = new RoadLayer(this, this.roadNet, this.chunks, this.root);
    this.traffic = new Traffic(this.root);
    this.roads.traffic = this.traffic;
    this.ready = false;

    this.waterMat = new THREE.MeshPhongMaterial({ color: '#3d9ac6', specular: '#556677', shininess: 40, flatShading: true });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(WORLD_SIZE * 3, 400000), Math.max(WORLD_SIZE * 3, 400000)), this.waterMat);
    water.rotation.x = -Math.PI / 2;
    water.receiveShadow = true;
    water.name = 'water';
    this.root.add(water);
    // lakes: flat water at their level (the terrain inside is carved deeper)
    const U = GEO.proj.unit;
    for (const lk of this.terrain.lakes || []) {
      if (lk.level <= 0) continue;
      const toV = (r) => { const v = []; for (let k = 0; k < r.length; k += 2) v.push(new THREE.Vector2(r[k] * U, -r[k + 1] * U)); return v; };
      const shape = new THREE.Shape(toV(lk.rings[0]));
      for (const h of lk.rings.slice(1)) shape.holes.push(new THREE.Path(toV(h)));
      const g = new THREE.ShapeGeometry(shape);
      g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, this.waterMat);
      m.position.y = lk.level;
      m.receiveShadow = true;
      m.name = `lake-${lk.name}`;
      this.root.add(m);
    }

    this.obstacles = new Obstacles(); // trees, buildings, turbines ... for collisions
    this.sky = sky || new Sky(scene);
    this.scenery = new Scenery(scene, this);
    this.wind = { fromDeg: 240, speed: 0, gust: 0 };
    this.env = new Environment(this);
    this.time = 0;
    this._n = new THREE.Vector3();
  }

  /** build terrain and scenery around a position (before the first frame there) */
  prepare(pos) {
    if (!this.ready) { this.chunks.init(pos); this.ready = true; }
    else while (this.chunks.update(pos, 64) > 0);
    this.roads.flush();
    this.scenery.updateFocus(pos, true);
  }

  buildDetails(parkedPlaneFactory, treeDensity = 1) {
    const rand = mulberry32(42);
    for (const ap of this.airports) { this.root.add(ap.build(parkedPlaneFactory, rand)); this.obstacles.addLayer(ap.obstacleLayer); }
    this.scenery.buildTrees(treeDensity);
    this.scenery.buildVillages();
    this.scenery.buildLandmarks();
    this.scenery.buildClouds('few');
    this.nightLights = new NightLights(this);
  }

  /**
   * menu presets: time ('morning' | 'noon' | 'evening' | 'night' or an hour),
   * weather preset id (or the old cloud names), wind ('calm' | 'light' | 'strong')
   */
  setEnvironment({ time = 'noon', clouds = 'few', weather, wind = 'calm' } = {}) {
    const hour = typeof time === 'number' ? time : { morning: 8, noon: 13, evening: 19.3, night: 23 }[time] ?? 13;
    const wx = weather || { none: 'clear', few: 'few', many: 'scattered' }[clouds] || clouds;
    const ws = { calm: 0, light: 5, strong: 11 }[wind] ?? 0;
    this.wind.speed = ws;
    this.wind.fromDeg = 240 + (Math.random() - 0.5) * 60;
    this.env.hour = hour;
    this.env.setWeather(wx, { keepWind: wind !== 'calm' });
  }

  /** wind velocity vector (air mass movement) in world space incl. gusts */
  windVector(out, pos) {
    const w = this.wind;
    const toward = THREE.MathUtils.degToRad(w.fromDeg + 180);
    const t = this.time;
    const gust = w.speed > 0 ? (Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9 + 1.3) * 0.3 + Math.sin(t * 4.3) * 0.2) * w.speed * 0.25 : 0;
    // wind weakens close to the ground (boundary layer)
    let factor = 1, thermal = 0;
    if (pos) {
      const agl = Math.max(0, pos.y - Math.max(0, this.terrain.heightAt(pos.x, pos.z)));
      factor = 0.55 + 0.45 * Math.min(1, agl / 300);
      // thermals: weak close to the ground, full strength from ~250 m up to the cloud base
      if (agl > 20 && this.scenery && this.scenery.thermalAt) thermal = this.scenery.thermalAt(pos.x, pos.y, pos.z, this.env ? this.env.hour : 13) * Math.min(1, agl / 250);
    }
    const s = (w.speed + gust) * factor;
    out.set(Math.sin(toward) * s, 0, -Math.cos(toward) * s);
    if (w.speed > 0 && pos) out.y = Math.sin(t * 1.3 + pos.x * 0.002) * 0.25 * w.speed * 0.1;
    out.y += thermal;
    // turbulence: bumps that change with time and place (stronger with wind, weaker very low)
    const tb = this.env ? this.env.turb : 0;
    if (tb > 0 && pos) {
      const k = tb * (2.2 + w.speed * 0.12) * (0.4 + 0.6 * factor);
      const px = pos.x * 0.013, pz = pos.z * 0.011;
      out.y += k * (Math.sin(t * 2.3 + px) * 0.5 + Math.sin(t * 5.1 + pz * 1.7) * 0.3 + Math.sin(t * 9.7 + px * 2.9 + pz) * 0.2);
      out.x += k * 0.6 * Math.sin(t * 1.7 + pz * 1.3);
      out.z += k * 0.6 * Math.sin(t * 2.1 + px * 1.1);
    }
    return out;
  }

  /** Ground query for the physics: exact mesh height + paved surfaces. */
  groundAt(x, z, out) {
    let h = this.terrain.heightAt(x, z);
    let type = 'grass';
    out.normal = out.normal || new THREE.Vector3();
    this.terrain.normalAt(x, z, out.normal);
    for (const ap of this.airports) {
      const sf = ap.surfaceAt(x, z);
      if (sf) {
        h = ap.elev + sf.h;
        type = sf.type;
        out.normal.set(0, 1, 0);
        break;
      }
    }
    if (h < 0) { h = 0; type = 'water'; out.normal.set(0, 1, 0); }
    else if (type === 'grass' && h < 900) {
      const lvl = this.terrain.lakeLevelAt(x, z);
      if (lvl !== null && h < lvl) { h = lvl; type = 'water'; out.normal.set(0, 1, 0); }
    }
    out.h = h;
    out.type = type;
    out.phys = SURFACE_PHYS[type];
    return out;
  }

  nearestAirport(x, z) {
    let best = null, bd = Infinity;
    for (const ap of this.airports) {
      const d = Math.hypot(ap.x - x, ap.z - z);
      if (d < bd) { bd = d; best = ap; }
    }
    return { airport: best, dist: bd };
  }

  airportById(id) { return this.airports.find((a) => a.id === id) || this.airports[0]; }

  update(dt, focus, vel = null, minDist = 6) {
    this.time += dt;
    this.env.update(dt, focus, vel, minDist);
    SNOW.update(dt);
    if (this.nightLights) this.nightLights.update(focus);
    if (focus && this.ready) {
      this.chunks.update(focus, 2);
      if ((this._flushT = (this._flushT || 0) + dt) > 0.5) { this._flushT = 0; this.roads.flush(); }
      this.scenery.updateFocus(focus, false);
    }
    for (const ap of this.airports) ap.updateWindsock(this.wind.fromDeg, this.wind.speed, this.time);
    for (const ap of this.airports) ap.updateVehicles(dt);
    this.scenery.update(dt, this.time, focus);
    this.traffic.update(dt);
  }

  /** remove everything of this map from the scene (the sky stays) */
  dispose() {
    this.env.dispose();
    if (this.nightLights) this.nightLights.dispose();
    this.roads.dispose();
    this.traffic.dispose();
    this.chunks.dispose();
    this.scenery.dispose();
    this.root.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    this.scene.remove(this.root);
  }

  /** Pre-rendered top-down map used by the GPS moving map. */
  createMapImage(size = 2048) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const t = this.terrain;
    for (let py = 0; py < size; py++) {
      const z = -HALF + ((py + 0.5) / size) * WORLD_SIZE;
      for (let px = 0; px < size; px++) {
        const x = -HALF + ((px + 0.5) / size) * WORLD_SIZE;
        const sd = t.coastAt(x, z);
        let r, g, b;
        const h = t.baseAt(x, z);
        if (sd < 0 || t.lakeLevelAt(x, z) !== null) { r = 26; g = 56; b = 97; }
        else if (t.riverAt(x, z) > 0.35) { r = 60; g = 110; b = 170; }
        else if (t.urbanAt(x, z) > 0.6) { r = 150; g = 140; b = 128; }
        else if (h < 200) { r = 51 + h * 0.13; g = 92 + h * 0.08; b = 46; }
        else if (h < 700) { r = 77 + (h - 200) * 0.12; g = 108 - (h - 200) * 0.02; b = 56; }
        else if (h < 1800) { r = 140 - (h - 700) * 0.02; g = 120 - (h - 700) * 0.01; b = 92; }
        else { r = 215; g = 215; b = 222; }
        const i = (py * size + px) * 4;
        img.data[i] = r; img.data[i + 1] = g; img.data[i + 2] = b; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const scale = size / WORLD_SIZE;
    const M = (x, z) => [(x + HALF) * scale, (z + HALF) * scale];
    // villages as small dots
    ctx.fillStyle = 'rgba(150,132,108,0.55)';
    for (const s of this.villages.sitesIn(-HALF, -HALF, HALF, HALF)) {
      const [px, pz] = M(s.x, s.z);
      ctx.beginPath(); ctx.arc(px, pz, Math.max(0.7, s.r * scale * 0.7), 0, Math.PI * 2); ctx.fill();
    }
    // motorways and federal roads
    ctx.lineCap = ctx.lineJoin = 'round';
    for (const [cls, color, w] of [[2, 'rgba(240,232,200,0.75)', 0.9], [1, '#e8a634', Math.max(1.4, size / 1400)]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = w;
      for (const l of this.roadNet.lines) {
        if (l.cls !== cls) continue;
        ctx.beginPath();
        for (let k = 0; k < l.pts.length; k += 2) { const [px, pz] = M(l.pts[k], l.pts[k + 1]); if (k) ctx.lineTo(px, pz); else ctx.moveTo(px, pz); }
        ctx.stroke();
      }
    }
    // unlabelled copy for the big map (Tab), which draws its own crisp labels
    const base = document.createElement('canvas');
    base.width = base.height = size;
    base.getContext('2d').drawImage(c, 0, 0);
    this.mapBase = base;
    // cities
    ctx.font = `bold ${Math.round(size / 150)}px sans-serif`;
    ctx.textAlign = 'center';
    for (const cty of t.cities) {
      if (cty.r < (this.id === 'island' ? 300 : 600)) continue;
      const [cx, cz] = M(cty.x, cty.z);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fillText(cty.name, cx, cz - Math.max(4, cty.r * scale) - 2);
    }
    // runways
    for (const ap of this.airports) {
      for (const rw of ap.runways) {
        const a = ap.toWorld(rw.s0, rw.t), b = ap.toWorld(rw.s1, rw.t);
        ctx.strokeStyle = '#e8e8e8';
        ctx.lineWidth = Math.max(2, rw.w * scale * 1.5);
        ctx.beginPath(); ctx.moveTo(...M(a.x, a.z)); ctx.lineTo(...M(b.x, b.z)); ctx.stroke();
      }
    }
    return c;
  }
}
