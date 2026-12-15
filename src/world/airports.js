import * as THREE from 'three';
import { Merger, lambert, canvasTexture } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';
import { AIRPORT_DEFS } from './region.js';
import { ObstacleLayer, recordMerger } from './obstacles.js';

// Surface heights above the flattened terrain. Every layer gets its own height so
// overlapping surfaces never share a plane (no z-fighting).
const H_RUNWAY = 0.25;
const H_GRASS_RWY = 0.10;
const H_TAXI = 0.18;
const H_APRON = 0.12;

export { AIRPORT_DEFS };

function runwayNumber(hdg) {
  let n = Math.round(((hdg % 360) + 360) % 360 / 10) % 36;
  if (n === 0) n = 36;
  return String(n).padStart(2, '0');
}

function speckle(ctx, w, h, base, amount, count, rand) {
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < count; i++) {
    const v = (rand() - 0.5) * amount;
    ctx.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
    ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 2, 1 + rand() * 2);
  }
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

const textureCache = new Map();

function runwayEndTexture(W, endLen, designator) {
  const key = `end-${W}-${endLen}-${designator}`;
  const number = designator.slice(0, 2), letter = designator.slice(2);
  if (textureCache.has(key)) return textureCache.get(key);
  const cw = 512, ch = 2048;
  const c = makeCanvas(cw, ch);
  const ctx = c.getContext('2d');
  const rand = mulberry32(W * 1000 + endLen);
  speckle(ctx, cw, ch, '#5d6068', 0.08, 9000, rand);
  const px = cw / W, py = ch / endLen;
  // meters -> canvas: x = m*px, y = (endLen - d)*py  (d measured from threshold)
  const rect = (x0, d0, w, len) => ctx.fillRect(x0 * px, (endLen - d0 - len) * py, w * px, len * py);
  ctx.fillStyle = '#f2f2ec';
  rect(1.0, 0, 0.9, endLen); // edge lines
  rect(W - 1.9, 0, 0.9, endLen);
  // threshold bar & piano keys
  rect(1.0, 1.5, W - 2, 1.2);
  const nk = Math.max(2, Math.floor((W / 2 - 5) / 3.4));
  for (let k = 0; k < nk; k++) {
    rect(W / 2 + 2.5 + k * 3.4, 6, 1.8, 30);
    rect(W / 2 - 2.5 - k * 3.4 - 1.8, 6, 1.8, 30);
  }
  // number (drawn in metre units for correct proportions)
  ctx.save();
  ctx.translate((W / 2) * px, (endLen - 42) * py);
  ctx.scale(px, py);
  // real markings: ~9 m long digits, ~3 m wide
  ctx.font = 'bold 12px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.save();
  ctx.scale(W >= 30 ? 0.55 : 0.45, 1);
  ctx.fillText(number, 0, 0);
  if (letter) ctx.fillText(letter, 0, -16); // parallel runways: L / C / R beyond the number
  ctx.restore();
  ctx.restore();
  // touchdown zone & aiming point
  if (endLen >= 200) {
    for (const off of [3.5, 6.2]) {
      rect(W / 2 + off, 150, 1.6, 22);
      rect(W / 2 - off - 1.6, 150, 1.6, 22);
    }
  }
  if (endLen >= 290) {
    rect(W / 2 + 4.5, 240, 5, 45);
    rect(W / 2 - 4.5 - 5, 240, 5, 45);
  }
  // centreline
  for (let d = 70; d + 30 < endLen; d += 50) rect(W / 2 - 0.45, d, 0.9, 30);
  const t = canvasTexture(c);
  textureCache.set(key, t);
  return t;
}

function runwayMidTexture(W) {
  const key = `mid-${W}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const cw = 256, ch = 512, len = 50;
  const c = makeCanvas(cw, ch);
  const ctx = c.getContext('2d');
  speckle(ctx, cw, ch, '#5d6068', 0.08, 2500, mulberry32(W));
  const px = cw / W, py = ch / len;
  ctx.fillStyle = '#f2f2ec';
  ctx.fillRect(1.0 * px, 0, 0.9 * px, ch);
  ctx.fillRect((W - 1.9) * px, 0, 0.9 * px, ch);
  ctx.fillRect((W / 2 - 0.45) * px, 10 * py, 0.9 * px, 30 * py);
  const t = canvasTexture(c);
  t.wrapT = THREE.RepeatWrapping;
  textureCache.set(key, t);
  return t;
}

function taxiTexture() {
  if (textureCache.has('taxi')) return textureCache.get('taxi');
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  speckle(ctx, 128, 128, '#666970', 0.07, 600, mulberry32(5));
  ctx.fillStyle = '#e8c330';
  ctx.fillRect(61, 0, 6, 128);
  const t = canvasTexture(c);
  t.wrapT = THREE.RepeatWrapping;
  textureCache.set('taxi', t);
  return t;
}

function apronTexture() {
  if (textureCache.has('apron')) return textureCache.get('apron');
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  speckle(ctx, 256, 256, '#a9a8a2', 0.06, 1500, mulberry32(9));
  ctx.strokeStyle = 'rgba(70,70,70,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
  }
  const t = canvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  textureCache.set('apron', t);
  return t;
}

function grassRunwayTexture() {
  if (textureCache.has('grassrwy')) return textureCache.get('grassrwy');
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#7fbf58' : '#8fca66';
    ctx.fillRect(i * 16, 0, 16, 256);
  }
  const rand = mulberry32(3);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(rand() * 128, rand() * 256, 2, 3);
  }
  const t = canvasTexture(c);
  t.wrapT = THREE.RepeatWrapping;
  textureCache.set('grassrwy', t);
  return t;
}

export class Airport {
  constructor(def, terrain) {
    Object.assign(this, def);
    this.hdgRad = THREE.MathUtils.degToRad(def.heading);
    this.numberA = runwayNumber(def.heading);
    this.numberB = runwayNumber(def.heading + 180);
    const W = def.width, L = def.length, sd = def.side;
    const big = def.size === 'hub' || def.size === 'large';
    const grass = def.surface === 'grass';

    // ---- runways (all parallel to the main one) ----
    this.runways = [{ s0: -L / 2, s1: L / 2, t: 0, w: W }];
    for (const [lat, along, len, wid] of def.extra || []) this.runways.push({ s0: along - len / 2, s1: along + len / 2, t: lat, w: wid });
    // designators: L/C/R as seen from each direction
    const byT = [...this.runways].sort((p, q) => p.t - q.t);
    const letters = byT.length === 2 ? ['L', 'R'] : byT.length === 3 ? ['L', 'C', 'R'] : [''];
    byT.forEach((rw, i) => {
      rw.desA = this.numberA + (letters[i] || '');
      rw.desB = this.numberB + (letters[byT.length - 1 - i] || '');
    });
    this.runway = { s0: -L / 2, s1: L / 2, t0: -W / 2, t1: W / 2 };
    this.surfaces = [];
    const rwyH = grass ? H_GRASS_RWY : H_RUNWAY;
    for (const rw of this.runways) {
      rw.h = rwyH;
      this.surfaces.push({ s0: rw.s0, s1: rw.s1, t0: rw.t - rw.w / 2, t1: rw.t + rw.w / 2, h: rwyH, type: grass ? 'grassRunway' : 'asphalt' });
    }

    // ---- taxiways and apron, in (s, t); `side` puts the apron left or right ----
    const lat = (a, b) => (sd > 0 ? [a, b] : [-b, -a]);
    this.taxis = [];
    const tw = def.size === 'hub' ? 23 : def.size === 'large' ? 20 : def.size === 'medium' ? 15 : 12;
    this.taxiW = tw;
    if (big) {
      const tcD = W / 2 + (def.size === 'hub' ? 95 : 80); // parallel taxiway centre (distance)
      const [a, b] = lat(tcD - tw / 2, tcD + tw / 2);
      this.taxis.push({ s0: -L / 2 + 12, s1: L / 2 - 12, t0: a, t1: b, along: 's' });
      for (const s of [-L / 2 + 25, -L / 4, 0, L / 4, L / 2 - 25]) {
        const [c0, c1] = lat(W / 2, tcD - tw / 2);
        this.taxis.push({ s0: s - tw / 2, s1: s + tw / 2, t0: c0, t1: c1, along: 't' });
      }
      const depth = def.size === 'hub' ? 260 : 170;
      const half = def.size === 'hub' ? Math.min(L / 2 - 200, 800) : Math.min(L / 2 - 200, 420);
      const [p0, p1] = lat(tcD + tw / 2, tcD + tw / 2 + depth);
      this.apron = { s0: -half, s1: half, t0: p0, t1: p1 };
      this.mainTaxiOuter = sd * (tcD + tw / 2);
    } else {
      const gap = def.size === 'medium' ? 55 : 40;
      const [c0, c1] = lat(W / 2, W / 2 + gap);
      this.taxis.push({ s0: -tw / 2, s1: tw / 2, t0: c0, t1: c1, along: 't' });
      const [p0, p1] = lat(W / 2 + gap, W / 2 + gap + (def.size === 'medium' ? 90 : 60));
      this.apron = { s0: def.size === 'medium' ? -140 : -80, s1: def.size === 'medium' ? 140 : 80, t0: p0, t1: p1 };
    }
    // extra runways: own parallel taxiway on the side facing the main runway,
    // connectors, and links into the main taxi system (all rectangles only
    // touch at their edges: no two surfaces of equal height overlap)
    for (const rw of this.runways.slice(1)) {
      const dir = -Math.sign(rw.t); // toward the main runway
      const tE = rw.t + dir * (rw.w / 2 + 80);
      const span = (u, v) => [Math.min(u, v), Math.max(u, v)];
      const [a, b] = span(tE - tw / 2, tE + tw / 2);
      this.taxis.push({ s0: rw.s0 + 12, s1: rw.s1 - 12, t0: a, t1: b, along: 's' });
      for (const s of [rw.s0 + 25, (rw.s0 + rw.s1) / 2, rw.s1 - 25]) {
        const [c0, c1] = span(rw.t + dir * rw.w / 2, tE - dir * tw / 2);
        this.taxis.push({ s0: s - tw / 2, s1: s + tw / 2, t0: c0, t1: c1, along: 't' });
      }
      const near = tE + dir * tw / 2; // edge of that taxiway facing the main runway
      const sameSide = Math.sign(rw.t) === sd && this.mainTaxiOuter !== undefined;
      const from = sameSide ? this.mainTaxiOuter : Math.sign(rw.t) * W / 2;
      const lo = Math.max(-L / 2 + 12, rw.s0 + 12) + tw, hi = Math.min(L / 2 - 12, rw.s1 - 12) - tw;
      let cands = sameSide ? [-(this.apron.s1 + 60), this.apron.s1 + 60] : [lo + 280, hi - 280];
      cands = cands.filter((s) => s >= lo && s <= hi);
      if (!cands.length && hi > lo) cands = [sameSide ? (Math.abs(lo) > Math.abs(hi) ? lo : hi) : (lo + hi) / 2];
      for (const s of cands) {
        const [c0, c1] = span(from, near);
        this.taxis.push({ s0: s - tw / 2, s1: s + tw / 2, t0: c0, t1: c1, along: 't' });
      }
    }
    const taxiType = grass ? 'grassTaxi' : 'asphalt';
    for (const t of this.taxis) this.surfaces.push({ ...t, h: grass ? H_GRASS_RWY - 0.04 : H_TAXI, type: taxiType });
    this.surfaces.push({ ...this.apron, h: grass ? H_GRASS_RWY - 0.05 : H_APRON, type: grass ? 'grassTaxi' : 'asphalt' });

    this.buildingT = sd > 0 ? this.apron.t1 : this.apron.t0;
    const bDepth = def.size === 'hub' ? 260 : def.size === 'large' ? 170 : 80;
    const farT = this.buildingT + sd * bDepth;
    // footprint (s, t) incl. buildings and approach lights
    let sMin = -L / 2 - (big ? 420 : 60), sMax = L / 2 + (big ? 420 : 60), tMin = Math.min(farT, -W / 2), tMax = Math.max(farT, W / 2);
    for (const sf of this.surfaces) { sMin = Math.min(sMin, sf.s0); sMax = Math.max(sMax, sf.s1); tMin = Math.min(tMin, sf.t0); tMax = Math.max(tMax, sf.t1); }
    this.box = { sMin, sMax, tMin, tMax };
    this.extent = Math.hypot(Math.max(-sMin, sMax), Math.max(-tMin, tMax)) + 50;

    // field elevation: follow the terrain under the runways (median)
    const hs = [];
    for (const rw of this.runways) {
      for (let k = 0; k <= 8; k++) {
        const ss = rw.s0 + (rw.s1 - rw.s0) * k / 8;
        for (const dt of [-150, 0, 150]) {
          const q = this.toWorld(ss, rw.t + dt);
          hs.push(terrain.baseAt(q.x, q.z));
        }
      }
    }
    hs.sort((p, q) => p - q);
    this.elev = Math.round(Math.max(4, hs[hs.length >> 1]));

    terrain.addFlatZone({
      cx: def.x, cz: def.z, heading: this.hdgRad, halfL: Math.max(-sMin, sMax) + 120,
      tMin: tMin - 180, tMax: tMax + 180,
      elev: this.elev, blend: def.size === 'hub' ? 1400 : big ? 1000 : 650,
    });
  }

  /** inside the airport grounds (plus a margin)? */
  contains(x, z, pad = 0) {
    const dx = x - this.x, dz = z - this.z;
    if (dx * dx + dz * dz > (this.extent + pad) ** 2) return false;
    const { s, t } = this.toLocal(x, z);
    const b = this.box;
    return s > b.sMin - pad && s < b.sMax + pad && t > b.tMin - pad && t < b.tMax + pad;
  }

  /** world -> local runway coordinates (s along runway, t lateral right) */
  toLocal(x, z) {
    const dx = x - this.x, dz = z - this.z;
    return {
      s: dx * Math.sin(this.hdgRad) - dz * Math.cos(this.hdgRad),
      t: dx * Math.cos(this.hdgRad) + dz * Math.sin(this.hdgRad),
    };
  }

  toWorld(s, t, out = new THREE.Vector3()) {
    out.x = this.x + Math.sin(this.hdgRad) * s + Math.cos(this.hdgRad) * t;
    out.z = this.z - Math.cos(this.hdgRad) * s + Math.sin(this.hdgRad) * t;
    out.y = this.elev;
    return out;
  }

  /** highest paved/mown surface at a point, or null */
  surfaceAt(x, z) {
    const dx = x - this.x, dz = z - this.z;
    if (dx * dx + dz * dz > this.extent * this.extent) return null;
    const { s, t } = this.toLocal(x, z);
    let best = null;
    for (const sf of this.surfaces) {
      if (s >= sf.s0 && s <= sf.s1 && t >= sf.t0 && t <= sf.t1 && (!best || sf.h > best.h)) best = sf;
    }
    return best;
  }

  build(parkedPlaneFactory, rand) {
    const g = new THREE.Group();
    g.position.set(this.x, this.elev, this.z);
    g.rotation.y = -this.hdgRad;
    g.name = `airport-${this.id}`;
    const W = this.width, L = this.length;

    const strip = (sf, h, mat) => {
      const ws = sf.s1 - sf.s0, wt = sf.t1 - sf.t0;
      let geo;
      if (sf.along === 't') {
        geo = new THREE.PlaneGeometry(ws, wt);
        geo.rotateX(-Math.PI / 2);
        geo.rotateY(Math.PI / 2);
      } else {
        geo = new THREE.PlaneGeometry(wt, ws);
        geo.rotateX(-Math.PI / 2);
      }
      const m = new THREE.Mesh(geo, mat);
      m.position.set((sf.t0 + sf.t1) / 2, h, -(sf.s0 + sf.s1) / 2);
      m.receiveShadow = true;
      g.add(m);
      return m;
    };

    if (this.surface === 'asphalt') {
      for (const rw of this.runways) {
        const len = rw.s1 - rw.s0, w = rw.w;
        const endLen = Math.min(300, len * 0.32);
        const endA = new THREE.MeshLambertMaterial({ map: runwayEndTexture(w, endLen, rw.desA) });
        const endB = new THREE.MeshLambertMaterial({ map: runwayEndTexture(w, endLen, rw.desB) });
        const midTex = runwayMidTexture(w).clone();
        midTex.repeat.set(1, (len - 2 * endLen) / 50);
        midTex.needsUpdate = true;
        const t0 = rw.t - w / 2, t1 = rw.t + w / 2;
        strip({ s0: rw.s0, s1: rw.s0 + endLen, t0, t1 }, H_RUNWAY, endA);
        const b = strip({ s0: rw.s1 - endLen, s1: rw.s1, t0, t1 }, H_RUNWAY, endB);
        b.rotation.y = Math.PI;
        strip({ s0: rw.s0 + endLen, s1: rw.s1 - endLen, t0, t1 }, H_RUNWAY, new THREE.MeshLambertMaterial({ map: midTex }));
      }
      for (const t of this.taxis) {
        const tex = taxiTexture().clone();
        const len = t.along === 't' ? t.t1 - t.t0 : t.s1 - t.s0;
        tex.repeat.set(1, len / (t.along === 't' ? t.s1 - t.s0 : t.t1 - t.t0));
        tex.needsUpdate = true;
        strip(t, H_TAXI, new THREE.MeshLambertMaterial({ map: tex }));
      }
      const at = apronTexture().clone();
      at.repeat.set((this.apron.t1 - this.apron.t0) / 40, (this.apron.s1 - this.apron.s0) / 40);
      at.needsUpdate = true;
      strip(this.apron, H_APRON, new THREE.MeshLambertMaterial({ map: at }));
    } else {
      const tex = grassRunwayTexture().clone();
      tex.repeat.set(1, L / 60);
      tex.needsUpdate = true;
      strip({ ...this.runway }, H_GRASS_RWY, new THREE.MeshLambertMaterial({ map: tex }));
      const plain = lambert('#94c96d');
      for (const t of this.taxis) strip(t, H_GRASS_RWY - 0.04, plain);
      strip(this.apron, H_GRASS_RWY - 0.05, lambert('#a3cf7c'));
    }

    // ---- static structures merged into one mesh ----
    const mg = new Merger();
    const sd = this.side;
    const bt = this.buildingT; // apron far edge (signed)
    const away = (d) => bt + sd * d; // further from the runway
    const big = this.size === 'hub' || this.size === 'large';
    if (this.surface === 'grass') {
      for (let s = -L / 2; s <= L / 2 + 0.1; s += 60) {
        for (const t of [-W / 2 - 1.5, W / 2 + 1.5]) mg.box(0.9, 0.35, 0.5, '#f4f4f0', t, 0.17, -s);
      }
    } else {
      const post = new THREE.CylinderGeometry(0.05, 0.05, 0.4, 5), lamp = new THREE.CylinderGeometry(0.12, 0.12, 0.12, 6);
      for (const rw of this.runways) {
        for (let s = rw.s0; s <= rw.s1 + 0.1; s += 60) {
          for (const t of [rw.t - rw.w / 2 - 2, rw.t + rw.w / 2 + 2]) {
            mg.addAt(post.clone(), '#555', t, 0.2, -s);
            mg.addAt(lamp.clone(), '#f3efe0', t, 0.46, -s);
          }
        }
        // approach light bars before both thresholds (main airports)
        if (big) {
          for (const [s0, dir] of [[rw.s0, -1], [rw.s1, 1]]) {
            for (let k = 1; k <= 10; k++) {
              const s = s0 + dir * k * 30;
              const hgt = 0.6 + k * 0.25;
              mg.box(0.25, hgt, 0.25, '#6d6d6d', rw.t, hgt / 2, -s);
              mg.box(k % 5 === 0 ? 24 : 6, 0.25, 0.35, '#f5f2e4', rw.t, hgt + 0.12, -s);
            }
          }
        }
      }
    }

    // buildings, towers, tanks and parked jets from here on are obstacles
    this.obstacleLayer = new ObstacleLayer(`airport-${this.id}`, { x: this.x, z: this.z, y: this.elev, rot: -this.hdgRad });
    const rec = { minH: 2, kind: 'Gebäude' };
    const stopRec = recordMerger(mg, this.obstacleLayer, rec);
    const hangar = (s, depthCenter, w, d, h, wall, roof) => {
      mg.box(d, h, w, wall, depthCenter, h / 2, -s);
      const roofGeo = new THREE.CylinderGeometry(d / 2, d / 2, w, 7, 1, false, 0, Math.PI);
      roofGeo.rotateX(Math.PI / 2).rotateZ(Math.PI / 2);
      mg.addAt(roofGeo, roof, depthCenter, h, -s);
      mg.box(0.3, h * 0.8, w * 0.8, '#7d8a96', depthCenter - sd * (d / 2), h * 0.4, -s);
    };
    const tower = (s, t, h, r) => {
      mg.addAt(new THREE.CylinderGeometry(r * 0.75, r, h, 8), '#e9e6de', t, h / 2, -s);
      mg.addAt(new THREE.CylinderGeometry(r * 1.6, r * 1.25, h * 0.14, 8), '#4e86b8', t, h + h * 0.07, -s);
      mg.addAt(new THREE.CylinderGeometry(r * 1.8, r * 1.8, h * 0.025, 8), '#d6d2c8', t, h * 1.152, -s);
      mg.addAt(new THREE.CylinderGeometry(0.15, 0.15, 4, 5), '#888', t, h * 1.165 + 2, -s);
    };
    const jets = []; // [s, t, yaw] for parked airliners
    const ap = this.apron;
    const half = ap.s1;

    if (this.size === 'hub') {
      // long terminal with glass band, piers reaching into the apron
      const tl = half * 1.7;
      mg.box(70, 22, tl, '#eceee9', away(40), 11, 0);
      mg.box(70.6, 5, tl + 0.6, '#4f86b8', away(40), 13, 0);
      mg.box(72, 1.2, tl + 2, '#c4c8c4', away(40), 22.6, 0);
      const nP = Math.max(2, Math.floor((2 * half - 300) / 300) + 1);
      for (let i = 0; i < nP; i++) {
        const sp = -half + 150 + (i * (2 * half - 300)) / Math.max(1, nP - 1);
        mg.box(150, 9, 18, '#e4e6e2', bt - sd * 75, 4.5, -sp);
        mg.box(150.4, 2.4, 18.4, '#4f86b8', bt - sd * 75, 5.6, -sp);
        for (const side2 of [-1, 1]) {
          for (const dd of [38, 100]) jets.push([sp + side2 * 33, bt - sd * dd, side2 > 0 ? Math.PI : 0]);
        }
      }
      tower(half + 30, away(60), 72, 5);
      for (const s of [-half * 0.55, -half * 0.2, half * 0.3]) mg.box(55, 16, 90, '#b9b4aa', away(140), 8, -s); // parking garages
      for (const s of [-half - 10, half - 120]) hangar(s, away(200), 90, 70, 28, '#d8dde2', '#8fa4b8');
      for (const s of [half - 30, half - 60, half - 90]) mg.addAt(new THREE.CylinderGeometry(11, 11, 14, 12), '#f2f2f2', away(230), 7, -s);
    } else if (this.size === 'large') {
      const tl = half * 1.1;
      mg.box(40, 15, tl, '#eef0ec', away(24), 7.5, -half * 0.1);
      mg.box(40.6, 3.6, tl + 0.6, '#5d93c6', away(24), 9.5, -half * 0.1);
      mg.box(41, 0.9, tl + 1, '#c9ccc8', away(24), 15.45, -half * 0.1);
      for (let s = -half * 0.1 - tl / 2 + 30; s < -half * 0.1 + tl / 2 - 20; s += 46) jets.push([s, bt - sd * 26, -sd * Math.PI / 2]);
      tower(half * 0.75, away(60), 45, 3.4);
      for (const s of [half * 0.6, half * 0.85]) hangar(s, away(40), 50, 44, 18, '#d8dde2', '#9fb3c4');
      mg.box(40, 12, 70, '#b9b4aa', away(100), 6, 0);
      for (const s of [-half + 20, -half + 48]) mg.addAt(new THREE.CylinderGeometry(8, 8, 11, 10), '#f2f2f2', away(90), 5.5, -s);
    } else if (this.size === 'medium') {
      hangar(-80, away(20), 28, 24, 9, '#e6e1d6', '#b5705a');
      hangar(-40, away(20), 28, 24, 9, '#e6e1d6', '#b5705a');
      mg.box(14, 6, 34, '#f1ede2', away(12), 3, 40);
      mg.box(14.4, 1.6, 34.4, '#5d93c6', away(12), 3.8, 40);
      mg.box(15, 0.6, 35, '#b0675a', away(12), 6.3, 40);
      tower(85, away(16), 12, 1.8);
    } else {
      hangar(-30, away(16), 22, 20, 7, '#d9c9a8', '#7c9a6a');
      mg.box(8, 4, 10, '#efe7d6', away(8), 2, 25);
      mg.addAt(new THREE.ConeGeometry(7.5, 2.5, 4, 1), '#a45a4a', away(8), 5.25, 25, 0, Math.PI / 4, 0);
    }
    // parked airliners (one merged mesh)
    const apronH = this.surface === 'grass' ? H_GRASS_RWY - 0.05 : H_APRON;
    rec.kind = 'Flugzeug'; rec.hard = 0.8;
    const gates = [];
    for (const [s, t, yaw] of jets) {
      if (rand() < 0.2) { gates.push({ x: t, z: -s, yaw, k: 1, has: false }); continue; }
      const big = rand() < 0.15;
      const k = big ? 1.35 : 1, back = 19.5 * (k - 1); // keep the nose clear of the wall
      const x = t + back * Math.sin(yaw), z = -s + back * Math.cos(yaw);
      addParkedJet(mg, rand, x, apronH, z, yaw, k, { variant: big ? (rand() < 0.5 ? 'jumbo' : 'super') : 'twin' });
      gates.push({ x, z, yaw, k, has: true });
    }
    stopRec();
    // jet bridges and ground service vehicles at the gates
    if (gates.length) {
      const wall = this.size === 'hub' ? 24 : 30; // nose-side distance to the pier / terminal wall
      for (const gt of gates) {
        const wl = wall + 19.5 * (gt.k - 1);
        addJetBridge(mg, this.obstacleLayer, gt, wl, apronH);
        if (gt.has) addGateVehicles(mg, rand, gt, apronH, wl);
      }
    }
    const struct = mg.mesh(lambert('#ffffff', { vertexColors: true }));
    struct.castShadow = true;
    struct.receiveShadow = true;
    g.add(struct);
    this.buildServiceTraffic(g, rand, apronH, ap, bt, sd);

    // parked light aircraft
    if (parkedPlaneFactory) {
      const n = big ? 3 : this.size === 'medium' ? 3 : 1;
      const apMid = big ? bt - sd * (this.size === 'hub' ? 200 : 80) : (ap.t0 + ap.t1) / 2;
      for (let i = 0; i < n; i++) {
        const s = (big ? ap.s1 - 120 : ap.s0 + 30) + (big ? -i : i) * 26;
        if (s > ap.s1 - 20) break;
        const p = parkedPlaneFactory(rand);
        p.position.set(apMid + (big ? 0 : sd * 15), apronH + 1.18, -s);
        p.rotation.y = sd * Math.PI / 2 + (rand() - 0.5) * 0.3;
        g.add(p);
        const ry = p.rotation.y;
        this.obstacleLayer.add({ type: 'box', x: p.position.x, z: p.position.z, y0: apronH, y1: apronH + 2.8, hx: 5.4, hz: 4.2, c: Math.cos(ry), s: Math.sin(ry), hard: 0.7, kind: 'Flugzeug' });
      }
    }

    // windsock near the threshold on the non-apron side
    const sock = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 6, 6), lambert('#d8d8d8'));
    pole.position.y = 3;
    sock.add(pole);
    const pivot = new THREE.Group();
    pivot.position.y = 6;
    pivot.rotation.order = 'YXZ';
    const sm = new Merger();
    for (let i = 0; i < 5; i++) {
      const r0 = 0.45 - i * 0.05, r1 = 0.45 - (i + 1) * 0.05;
      const seg = new THREE.CylinderGeometry(r1, r0, 0.6, 7, 1, true);
      sm.addAt(seg, i % 2 ? '#f5f5f5' : '#f06a2a', 0, 0, -0.3 - i * 0.6, -Math.PI / 2, 0, 0);
    }
    const sockMesh = sm.mesh(lambert('#ffffff', { vertexColors: true, side: THREE.DoubleSide }));
    pivot.add(sockMesh);
    sock.add(pivot);
    sock.position.set(-sd * (W / 2 + 35), this.surface === 'grass' ? 0 : 0, -(-L / 2 + 160));
    g.add(sock);
    this.sockPivot = pivot;
    this.group = g;
    return g;
  }

  /** a few vehicles driving loops along the apron service road */
  buildServiceTraffic(g, rand, apronH, ap, bt, sd) {
    this.vehicles = [];
    let tRoad, n, s0 = ap.s0 + 25, s1 = ap.s1 - 25;
    if (this.size === 'hub') { tRoad = bt - sd * 157; n = 5; }
    else if (this.size === 'large') { tRoad = bt - sd * 66; n = 3; }
    else if (this.size === 'medium') { tRoad = (ap.t0 + ap.t1) / 2; n = 1; s0 = ap.s0 + 15; s1 = ap.s1 - 15; }
    else return;
    if (this.surface === 'grass') return;
    // closed loop: out on one lane, back on the other (lanes 3.5 m either side)
    const path = [[tRoad - 3.5, -s0], [tRoad - 3.5, -s1], [tRoad + 3.5, -s1], [tRoad + 3.5, -s0]];
    const seg = [];
    let L = 0;
    for (let i = 0; i < 4; i++) {
      const a = path[i], b = path[(i + 1) % 4];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      seg.push({ a, b, l0: L, len });
      L += len;
    }
    const kinds = ['baggage', 'bus', 'car', 'fuel', 'tug', 'catering'];
    const mat = lambert('#ffffff', { vertexColors: true });
    for (let i = 0; i < n; i++) {
      const kind = this.size === 'medium' ? 'car' : kinds[i % kinds.length];
      const units = [];
      const cnt = kind === 'baggage' ? 4 : 1;
      for (let u = 0; u < cnt; u++) {
        const m = new Merger();
        buildVehicle(m, kind === 'baggage' ? (u === 0 ? 'tug' : 'cart') : kind, new THREE.Matrix4());
        const mesh = m.mesh(mat);
        mesh.castShadow = true;
        mesh.rotation.order = 'YXZ';
        g.add(mesh);
        units.push({ mesh, gap: u === 0 ? 0 : 1.6 + u * 3.0 });
      }
      this.vehicles.push({ units, seg, L, p: (i / n) * L + rand() * 30, v: kind === 'bus' ? 7 : 5 + rand() * 4, y: apronH });
    }
  }

  updateVehicles(dt) {
    if (!this.vehicles || !this.group || !this.group.visible) return;
    for (const v of this.vehicles) {
      v.p = (v.p + v.v * dt) % v.L;
      for (const u of v.units) {
        let q = v.p - u.gap;
        if (q < 0) q += v.L;
        let sg = v.seg[0];
        for (const s of v.seg) if (q >= s.l0) sg = s;
        const f = (q - sg.l0) / sg.len;
        const dx = sg.b[0] - sg.a[0], dz = sg.b[1] - sg.a[1];
        u.mesh.position.set(sg.a[0] + dx * f, v.y, sg.a[1] + dz * f);
        // nose of a vehicle model points to -z: heading from the segment direction
        const want = Math.atan2(-dx, -dz);
        let d = want - u.mesh.rotation.y;
        d = Math.atan2(Math.sin(d), Math.cos(d));
        u.mesh.rotation.y += d * Math.min(1, dt * 3.5);
      }
    }
  }

  updateWindsock(windFromDeg, windSpeed, time) {
    if (!this.sockPivot) return;
    const toward = THREE.MathUtils.degToRad(windFromDeg + 180);
    // pivot lives in the airport frame, which is rotated by -hdg
    const flutter = Math.sin(time * 3.1 + this.x) * 0.05 * Math.min(1, windSpeed / 5);
    this.sockPivot.rotation.y = -(toward - this.hdgRad) + flutter;
    this.sockPivot.rotation.x = -(1 - Math.min(1, windSpeed / 13)) * 1.25;
  }
}

const LIVERIES = [['#1d3f7a', '#f2b632'], ['#c8102e', '#ffffff'], ['#0a6e4f', '#e9e9e9'], ['#14316b', '#d6001c'], ['#ef7d00', '#22313f'], ['#5b2a86', '#f0c419']];

/** low-poly parked airliner added to a merger (nose toward -z before yaw) */
/**
 * Simple merged airliner. variant: 'twin' (single aisle, two engines),
 * 'jumbo' (upper-deck hump at the front, four engines) or 'super'
 * (full-length double deck, four big engines).
 */
export function addParkedJet(mg, rand, x, y, z, yaw, k, { livery = null, part = 'all', variant = 'twin' } = {}) {
  const [tail, accent] = livery || LIVERIES[Math.floor(rand() * LIVERIES.length)];
  const body = part !== 'gear', gear = part !== 'body';
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)), new THREE.Vector3(k, k, k));
  const put = (geo, color, px, py, pz, rx = 0, ry = 0, rz = 0, isGear = false) => {
    if (isGear ? !gear : !body) return;
    geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    mg.add(geo, color, m);
  };
  const R = 1.98, cy = 3.2;
  const four = variant !== 'twin', dd = variant === 'super';
  // double deck: the fuselage is stretched upwards (bottom stays put)
  const ky = dd ? 1.3 : 1, fy = cy + R * (ky - 1);
  const tube = (g) => (dd ? g.scale(1, 1, ky) : g); // cylinder radius in z becomes height after the rotation
  put(tube(new THREE.CylinderGeometry(R, R, 26, 12)), '#f4f5f6', 0, fy, -1, Math.PI / 2);
  put(tube(new THREE.CylinderGeometry(R, dd ? 0.9 : 0.45, 5.5, 12)), '#f4f5f6', 0, fy + (dd ? -0.25 : 0.25), -16.75, Math.PI / 2); // nose (narrow end forward)
  put(tube(new THREE.CylinderGeometry(0.6, R, 9, 12)), '#f4f5f6', 0, fy + 0.6, 16.5, Math.PI / 2 - 0.08); // tail cone (narrow end aft, raised)
  if (variant === 'jumbo') {
    // upper-deck hump over the front third, cockpit on top of it
    put(new THREE.SphereGeometry(1, 12, 8).scale(1.4, 1.45, 7.2), '#f4f5f6', 0, cy + 1.05, -11.0);
    put(new THREE.BoxGeometry(1.4, 0.45, 1.0), '#1c232b', 0, cy + 2.05, -16.6, 0.45);
    for (const sgn of [-1, 1]) put(new THREE.BoxGeometry(0.2, 0.3, 7), '#27303a', sgn * 1.36, cy + 1.55, -11.5);
  } else {
    put(new THREE.BoxGeometry(1.6, 0.55, 1.2), '#1c232b', 0, fy + (dd ? 0.2 : 1.05), dd ? -17.4 : -16.0, 0.35); // cockpit windows
  }
  for (const sgn of [-1, 1]) {
    put(new THREE.BoxGeometry(0.2, 0.42, 21), '#27303a', sgn * (R - 0.04), cy + 0.45, -2); // window band
    if (dd) put(new THREE.BoxGeometry(0.2, 0.38, 22), '#27303a', sgn * (R - 0.2), fy + 1.15, -2.5); // upper deck windows
    put(new THREE.BoxGeometry(0.2, 0.22, 24), accent, sgn * (R - 0.1), cy - 0.35, -1.5); // cheat line
  }
  // wings (swept boxes)
  for (const sgn of [-1, 1]) {
    put(new THREE.BoxGeometry(15.5, 0.35, 4.2), '#d9dde1', sgn * 8.6, cy - 1.0, 0.6, 0, -sgn * 0.42, sgn * 0.08);
    put(new THREE.BoxGeometry(0.25, 2.2, 1.6), tail, sgn * 16.2, cy + 0.3, 4.6, 0, 0, sgn * 0.15); // winglet
    const eng = four ? [[5.0, -2.25, -3.4], [10.0, -1.75, -1.2]] : [[5.6, -2.3, -3.2]];
    for (const [ex, ey, ez] of eng) {
      put(new THREE.CylinderGeometry(1.05, 0.9, 4.2, 10), '#c9cdd2', sgn * ex, cy + ey, ez, Math.PI / 2);
      put(new THREE.CylinderGeometry(0.75, 0.75, 0.2, 10), '#2a2f35', sgn * ex, cy + ey, ez - 2.15, Math.PI / 2);
    }
    put(new THREE.BoxGeometry(6.2, 0.22, 2.4), '#d9dde1', sgn * 3.5, cy + 0.9, 17.8, 0, -sgn * 0.5, 0);
    put(new THREE.CylinderGeometry(0.28, 0.28, 0.5, 8), '#222', sgn * 2.5, 0.28, 1.2, 0, 0, Math.PI / 2, true);
  }
  put(new THREE.BoxGeometry(0.35, 6.2, 4.4), tail, 0, fy + 4.2, 17.2, -0.5, 0, 0); // fin
  put(new THREE.CylinderGeometry(0.22, 0.22, 0.4, 8), '#222', 0, 0.22, -11.5, 0, 0, Math.PI / 2, true);
  put(new THREE.BoxGeometry(0.2, 1.2, 0.2), '#888', 0, 0.8, -11.5, 0, 0, 0, true);
  for (const sgn of [-1, 1]) put(new THREE.BoxGeometry(0.25, 1.2, 0.25), '#888', sgn * 2.5, 0.9, 1.2, 0, 0, 0, true);
}

/**
 * Low-poly ground vehicle (nose toward -z, ground at y = 0) into a merger.
 * kinds: tug, cart, fuel, catering, belt, bus, car
 */
export function buildVehicle(mg, kind, matrix) {
  const put = (w, h, d, color, x, y, z, rx = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rx) g.rotateX(rx);
    g.translate(x, y, z);
    mg.add(g, color, matrix);
  };
  const wheels = (hw, zs, r = 0.42) => { for (const z of zs) for (const sx of [-1, 1]) put(0.32, r * 2, r * 2, '#1b1d20', sx * hw, r, z); };
  switch (kind) {
    case 'tug':
      put(1.8, 0.8, 3.0, '#f0c02c', 0, 0.75, 0);
      put(1.5, 0.95, 1.1, '#262b31', 0, 1.6, 0.7);
      put(1.6, 0.12, 1.25, '#f0c02c', 0, 2.12, 0.7);
      wheels(0.95, [-0.95, 0.95], 0.4);
      break;
    case 'cart':
      put(1.4, 0.25, 2.3, '#4d545b', 0, 0.55, 0);
      put(1.34, 1.1, 2.1, '#8f99a3', 0, 1.25, 0);
      put(1.4, 0.1, 2.2, '#2f6db0', 0, 1.85, 0);
      put(0.12, 0.12, 0.8, '#333', 0, 0.55, -1.5);
      wheels(0.62, [-0.75, 0.75], 0.27);
      break;
    case 'fuel':
      put(2.2, 0.5, 7.0, '#2e3238', 0, 0.75, 0);
      put(2.3, 1.7, 1.8, '#f3f3f0', 0, 1.75, -2.6);
      put(2.32, 0.55, 1.2, '#263240', 0, 2.05, -2.9);
      put(2.2, 1.7, 4.6, '#e9e9e4', 0, 2.0, 0.9);
      put(2.24, 0.3, 4.62, '#d23a2a', 0, 1.55, 0.9);
      wheels(1.1, [-2.6, 0.6, 2.3], 0.5);
      break;
    case 'catering':
      put(2.2, 0.5, 6.4, '#2e3238', 0, 0.75, 0);
      put(2.3, 1.7, 1.8, '#f3f3f0', 0, 1.75, -2.3);
      put(2.32, 0.55, 1.2, '#263240', 0, 2.05, -2.6);
      put(1.5, 1.7, 0.25, '#7b8086', 0, 2.0, 1.0, 0.55);
      put(2.4, 2.3, 4.0, '#f4f4f2', 0, 4.1, 1.0);
      put(2.44, 0.4, 4.02, '#2f6db0', 0, 3.3, 1.0);
      wheels(1.1, [-2.3, 2.1], 0.48);
      break;
    case 'belt':
      put(1.7, 0.6, 4.2, '#e7e7e2', 0, 0.75, 0);
      put(1.2, 0.9, 1.2, '#262b31', -0.2, 1.5, 1.2);
      put(0.9, 0.18, 6.4, '#2a2c2f', 0.35, 1.9, -0.6, 0.36);
      wheels(0.9, [-1.3, 1.3], 0.4);
      break;
    case 'bus':
      put(2.6, 2.7, 12, '#2f6db0', 0, 1.75, 0);
      put(2.64, 1.0, 11.2, '#223241', 0, 2.25, 0.2);
      put(2.4, 0.1, 11.6, '#e9edf0', 0, 3.15, 0);
      wheels(1.25, [-4.2, 4.2], 0.5);
      break;
    default: // follow-me car
      put(1.8, 0.75, 4.2, '#f2d01b', 0, 0.75, 0);
      put(1.6, 0.65, 2.1, '#1f252b', 0, 1.45, 0.3);
      put(1.65, 0.1, 2.15, '#f2d01b', 0, 1.82, 0.3);
      put(1.4, 0.55, 0.2, '#1d1d1d', 0, 2.15, 0.3);
      wheels(0.9, [-1.3, 1.3], 0.36);
  }
}

/**
 * Jet bridge from the terminal / pier wall to the front left door of the gate
 * (gate: jet position x, z and yaw in the airport frame, size factor k).
 */
function addJetBridge(mg, layer, gt, wall, y0) {
  const { x, z, yaw, k } = gt;
  const c = Math.cos(yaw), sn = Math.sin(yaw);
  const W = (lx, lz) => [x + lx * c + lz * sn, z - lx * sn + lz * c];
  const [sx, sz] = W(-9, -wall + 2.8); // rotunda centre, just off the wall
  const [ex, ez] = W(-2 * k - 2.2, -13 * k); // cab centre beside the door
  const dx = ex - sx, dz = ez - sz, len = Math.hypot(dx, dz);
  const ry = Math.atan2(-dz, dx); // box x axis along the bridge
  const ux = dx / len, uz = dz / len;
  const fy = y0 + 2.55 * k; // floor at the door sill
  const H = 2.7, hy = fy + H / 2;
  // rotunda on its column
  mg.addAt(new THREE.CylinderGeometry(2.4, 2.4, H + 0.3, 10), '#cdd2d6', sx, hy, sz);
  mg.addAt(new THREE.CylinderGeometry(0.6, 0.7, fy - y0, 8), '#8d9399', sx, (fy + y0) / 2, sz);
  // telescopic tunnel: two sections, the outer one slightly bigger
  const l1 = len * 0.55, l2 = len - l1 + 0.6;
  const m1x = sx + ux * (l1 / 2 + 1.6), m1z = sz + uz * (l1 / 2 + 1.6);
  const m2x = sx + ux * (l1 + 1.6 + l2 / 2 - 0.6), m2z = sz + uz * (l1 + 1.6 + l2 / 2 - 0.6);
  mg.box(l1, H, 2.5, '#d8dbde', m1x, hy, m1z, 0, ry, 0);
  mg.box(l1 * 0.98, 0.7, 2.56, '#4c5966', m1x, hy + 0.35, m1z, 0, ry, 0);
  mg.box(l2, H + 0.2, 2.75, '#e1e3e5', m2x, hy + 0.05, m2z, 0, ry, 0);
  mg.box(l2 * 0.98, 0.7, 2.81, '#4c5966', m2x, hy + 0.4, m2z, 0, ry, 0);
  // cab with bellows toward the door
  const cx = ex + ux * 0.4, cz = ez + uz * 0.4;
  mg.box(3.0, H + 0.5, 3.6, '#c6cacf', cx, hy + 0.1, cz, 0, ry, 0);
  mg.box(1.0, H + 0.3, 3.0, '#2a2e33', cx + ux * 1.9, hy + 0.05, cz + uz * 1.9, 0, ry, 0);
  // drive column with wheel bogie under the outer section
  const qx = sx + ux * (len * 0.72), qz = sz + uz * (len * 0.72);
  for (const o of [-0.8, 0.8]) {
    const px = qx - uz * o, pz = qz + ux * o;
    mg.addAt(new THREE.CylinderGeometry(0.22, 0.22, fy - y0 - 0.4, 6), '#7f858b', px, y0 + (fy - y0) / 2 + 0.1, pz);
  }
  mg.box(1.4, 0.5, 2.6, '#55595e', qx, y0 + 0.75, qz, 0, ry, 0);
  for (const o of [-1.0, 1.0]) mg.box(0.9, 0.9, 0.4, '#1b1d20', qx - uz * o, y0 + 0.45, qz + ux * o, 0, ry, 0);
  // collision: one oriented box along the tunnel, one for the rotunda
  if (layer) {
    const mx = (sx + ex) / 2, mz = (sz + ez) / 2;
    layer.add({ type: 'box', x: mx, z: mz, y0: fy - 0.2, y1: fy + H + 0.4, hx: len / 2 + 1.5, hz: 1.5, c: Math.cos(ry), s: Math.sin(ry), hard: 0.8, kind: 'Fluggastbrücke' });
    layer.add({ type: 'box', x: qx, z: qz, y0, y1: fy, hx: 1.2, hz: 1.4, c: Math.cos(ry), s: Math.sin(ry), hard: 0.8, kind: 'Fluggastbrücke' });
  }
}

/** service vehicles around a parked jet (static, merged) */
function addGateVehicles(mg, rand, gt, y0, wall) {
  const { x, z, yaw, k } = gt;
  const c = Math.cos(yaw), sn = Math.sin(yaw);
  const put = (kind, lx, lz, lyaw) => {
    const wx = x + lx * c + lz * sn, wz = z - lx * sn + lz * c;
    const m = new THREE.Matrix4().compose(new THREE.Vector3(wx, y0, wz), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw + lyaw, 0)), new THREE.Vector3(1, 1, 1));
    buildVehicle(mg, kind, m);
  };
  // right side (local +x): belt loader at the forward hold, baggage train, fuel truck at the wing
  if (rand() < 0.8) {
    put('belt', 2.0 * k + 3.6, -7.5 * k, Math.PI / 2);
    const n = 2 + Math.floor(rand() * 3);
    for (let i = 0; i < n; i++) put(i === 0 ? 'tug' : 'cart', 6.5 * k, -10 * k + 3.4 + i * 3.0, 0);
  }
  if (rand() < 0.55) put('fuel', 13 * k, -6 * k, 0.1); // ahead of the wing, outboard of the engines
  if (rand() < 0.45) put('catering', 2.0 * k + 3.4, 9.5 * k, -Math.PI / 2);
  if (19.5 * k + 4.5 < wall && rand() < 0.5) put('tug', 0, -19.5 * k - 2.2, 0); // pushback tug in front of the nose
}

export function createAirports(terrain, defs = AIRPORT_DEFS) {
  return defs.map((d) => new Airport(d, terrain));
}
