import * as THREE from 'three';
import { Terrain, HALF, WORLD_SIZE } from './terrain.js';
import { TerrainChunks } from './terrainChunks.js';
import { createAirports } from './airports.js';
import { GEO } from './geodata.js';
import { ll } from './region.js';
import { Scenery } from './scenery.js';
import { Sky } from './sky.js';
import { mulberry32 } from '../util/noise.js';

const SURFACE_PHYS = {
  asphalt: { roll: 0.015, brake: 0.65, lat: 0.85, bumps: 0 },
  grassRunway: { roll: 0.045, brake: 0.38, lat: 0.6, bumps: 0.4 },
  grassTaxi: { roll: 0.05, brake: 0.35, lat: 0.6, bumps: 0.5 },
  grass: { roll: 0.07, brake: 0.3, lat: 0.55, bumps: 1 },
  water: { roll: 0.5, brake: 0.5, lat: 0.5, bumps: 0 },
};

export class World {
  constructor(scene) {
    this.scene = scene;
    this.terrain = new Terrain(7);
    this.terrain.build();
    this.airports = createAirports(this.terrain); // registers flat zones
    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.chunks = new TerrainChunks(this.terrain, this.root);
    this.ready = false;

    this.waterMat = new THREE.MeshPhongMaterial({ color: '#3d9ac6', specular: '#556677', shininess: 40, flatShading: true });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_SIZE * 3, WORLD_SIZE * 3), this.waterMat);
    water.rotation.x = -Math.PI / 2;
    water.receiveShadow = true;
    water.name = 'water';
    this.root.add(water);
    // lakes: flat water at their level (the terrain inside is carved deeper)
    const U = GEO.proj.unit;
    for (const lk of this.terrain.lakes) {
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

    this.sky = new Sky(scene);
    this.scenery = new Scenery(scene, this);
    this.wind = { fromDeg: 240, speed: 0, gust: 0 };
    this.time = 0;
    this._n = new THREE.Vector3();
  }

  /** build terrain and scenery around a position (before the first frame there) */
  prepare(pos) {
    if (!this.ready) { this.chunks.init(pos); this.ready = true; }
    else while (this.chunks.update(pos, 64) > 0);
    this.scenery.updateFocus(pos, true);
  }

  buildDetails(parkedPlaneFactory, treeDensity = 1) {
    const rand = mulberry32(42);
    for (const ap of this.airports) this.root.add(ap.build(parkedPlaneFactory, rand));
    this.scenery.buildTrees(treeDensity);
    this.scenery.buildVillages();
    this.scenery.buildLandmarks();
    this.scenery.buildClouds('few');
  }

  setEnvironment({ time = 'noon', clouds = 'few', wind = 'calm' } = {}) {
    this.sky.apply(time, clouds === 'many' ? 0.75 : 1);
    this.waterMat.color.set(this.sky.preset.water);
    this.scenery.buildClouds(clouds, clouds === 'many' ? 17 : 5);
    const ws = { calm: 0, light: 5, strong: 11 }[wind] ?? 0;
    this.wind.speed = ws;
    this.wind.fromDeg = 240 + (Math.random() - 0.5) * 60;
  }

  /** wind velocity vector (air mass movement) in world space incl. gusts */
  windVector(out, pos) {
    const w = this.wind;
    const toward = THREE.MathUtils.degToRad(w.fromDeg + 180);
    const t = this.time;
    const gust = w.speed > 0 ? (Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9 + 1.3) * 0.3 + Math.sin(t * 4.3) * 0.2) * w.speed * 0.25 : 0;
    // wind weakens close to the ground (boundary layer)
    let factor = 1;
    if (pos) {
      const agl = Math.max(0, pos.y - Math.max(0, this.terrain.heightAt(pos.x, pos.z)));
      factor = 0.55 + 0.45 * Math.min(1, agl / 300);
    }
    const s = (w.speed + gust) * factor;
    out.set(Math.sin(toward) * s, 0, -Math.cos(toward) * s);
    if (w.speed > 0 && pos) out.y = Math.sin(t * 1.3 + pos.x * 0.002) * 0.25 * w.speed * 0.1;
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

  update(dt, focus) {
    this.time += dt;
    if (focus && this.ready) {
      this.chunks.update(focus, 2);
      this.scenery.updateFocus(focus, false);
    }
    for (const ap of this.airports) ap.updateWindsock(this.wind.fromDeg, this.wind.speed, this.time);
    this.scenery.update(dt, this.time, focus);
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
    // unlabelled copy for the big map (Tab), which draws its own crisp labels
    const base = document.createElement('canvas');
    base.width = base.height = size;
    base.getContext('2d').drawImage(c, 0, 0);
    this.mapBase = base;
    const scale = size / WORLD_SIZE;
    const M = (x, z) => [(x + HALF) * scale, (z + HALF) * scale];
    // cities
    ctx.font = `bold ${Math.round(size / 150)}px sans-serif`;
    ctx.textAlign = 'center';
    for (const cty of t.cities) {
      if (cty.r < 600) continue;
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
