import * as THREE from 'three';
import { Terrain, HALF, WORLD_SIZE } from './terrain.js';
import { createAirports } from './airports.js';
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
    this.airports = createAirports(this.terrain); // registers flat zones
    this.terrain.build();
    this.root = new THREE.Group();
    this.root.name = 'world';
    scene.add(this.root);
    this.terrainMesh = this.terrain.createMesh();
    this.root.add(this.terrainMesh);

    this.waterMat = new THREE.MeshPhongMaterial({ color: '#3d9ac6', specular: '#556677', shininess: 40, flatShading: true });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_SIZE * 8, WORLD_SIZE * 8), this.waterMat);
    water.rotation.x = -Math.PI / 2;
    water.receiveShadow = true;
    water.name = 'water';
    this.root.add(water);

    this.sky = new Sky(scene);
    this.scenery = new Scenery(scene, this);
    this.wind = { fromDeg: 240, speed: 0, gust: 0 };
    this.time = 0;
    this._n = new THREE.Vector3();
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

  update(dt) {
    this.time += dt;
    for (const ap of this.airports) ap.updateWindsock(this.wind.fromDeg, this.wind.speed, this.time);
    this.scenery.update(dt, this.time);
  }

  /** Pre-rendered top-down map used by the GPS moving map. */
  createMapImage(size = 1024) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const col = new THREE.Color();
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const x = -HALF + (px + 0.5) / size * WORLD_SIZE;
        const z = -HALF + (py + 0.5) / size * WORLD_SIZE;
        const h = this.terrain.heightAt(x, z);
        if (h < 0) col.setRGB(0.10, 0.22, 0.38);
        else if (h < 7) col.setRGB(0.55, 0.52, 0.38);
        else if (h < 200) col.setRGB(0.20 + h / 2000, 0.36 + h / 3000, 0.18);
        else if (h < 600) col.setRGB(0.32 + (h - 200) / 1600, 0.40, 0.22);
        else if (h < 1000) col.setRGB(0.55, 0.47, 0.36);
        else col.setRGB(0.85, 0.85, 0.88);
        const i = (py * size + px) * 4;
        img.data[i] = col.r * 255; img.data[i + 1] = col.g * 255; img.data[i + 2] = col.b * 255; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // hillshade-ish contour emphasis
    const scale = size / WORLD_SIZE;
    for (const ap of this.airports) {
      const a = ap.toWorld(-ap.length / 2, 0), b = ap.toWorld(ap.length / 2, 0);
      ctx.strokeStyle = '#e8e8e8';
      ctx.lineWidth = Math.max(2, ap.width * scale * 1.5);
      ctx.beginPath();
      ctx.moveTo((a.x + HALF) * scale, (a.z + HALF) * scale);
      ctx.lineTo((b.x + HALF) * scale, (b.z + HALF) * scale);
      ctx.stroke();
    }
    return c;
  }
}
