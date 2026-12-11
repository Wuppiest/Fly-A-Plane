import * as THREE from 'three';
import { Merger, lambert, canvasTexture } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';

// Surface heights above the flattened terrain. Every layer gets its own height so
// overlapping surfaces never share a plane (no z-fighting).
const H_RUNWAY = 0.25;
const H_GRASS_RWY = 0.10;
const H_TAXI = 0.18;
const H_APRON = 0.12;

export const AIRPORT_DEFS = [
  { id: 'SFI', name: 'Sonnenfeld International', x: 1750, z: 3750, heading: 75, length: 2200, width: 40, surface: 'asphalt', size: 'large', side: 1 },
  { id: 'SEH', name: 'Seehafen', x: 10250, z: -750, heading: 45, length: 1200, width: 25, surface: 'asphalt', size: 'medium', side: -1 },
  { id: 'TNT', name: 'Tannental', x: -8500, z: -1750, heading: 135, length: 950, width: 22, surface: 'asphalt', size: 'medium', side: 1 },
  { id: 'ADH', name: 'Adlerhorst', x: 3250, z: -3000, heading: 105, length: 700, width: 22, surface: 'grass', size: 'small', side: 1 },
  { id: 'MWI', name: 'Möweninsel', x: 12600, z: 12200, heading: 100, length: 700, width: 22, surface: 'grass', size: 'small', side: -1 },
];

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

function runwayEndTexture(W, endLen, number) {
  const key = `end-${W}-${endLen}-${number}`;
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
    this.elev = Math.round(Math.max(10, terrain.naturalHeight(def.x, def.z)));
    this.numberA = runwayNumber(def.heading);
    this.numberB = runwayNumber(def.heading + 180);
    this.surfaces = [];
    const W = def.width, L = def.length, sd = def.side;
    this.runway = { s0: -L / 2, s1: L / 2, t0: -W / 2, t1: W / 2 };
    const rwyH = def.surface === 'grass' ? H_GRASS_RWY : H_RUNWAY;
    this.surfaces.push({ ...this.runway, h: rwyH, type: def.surface === 'grass' ? 'grassRunway' : 'asphalt' });

    // layout in (s, t) — lateral distances are signed with `side`
    const lat = (a, b) => (sd > 0 ? [a, b] : [-b, -a]);
    this.taxis = [];
    if (def.size === 'large') {
      const tw = 18, tc = W / 2 + 70; // parallel taxiway centre
      const [a, b] = lat(tc - tw / 2, tc + tw / 2);
      this.taxis.push({ s0: -L / 2 + 10, s1: L / 2 - 10, t0: a, t1: b, along: 's' });
      for (const s of [-L / 2 + 19, 0, L / 2 - 19]) {
        const [c0, c1] = lat(W / 2, tc - tw / 2);
        this.taxis.push({ s0: s - 9, s1: s + 9, t0: c0, t1: c1, along: 't' });
      }
      const [p0, p1] = lat(tc + tw / 2, tc + tw / 2 + 130);
      this.apron = { s0: -260, s1: 260, t0: p0, t1: p1 };
    } else {
      const tw = def.size === 'medium' ? 15 : 12;
      const gap = def.size === 'medium' ? 55 : 40;
      const [c0, c1] = lat(W / 2, W / 2 + gap);
      this.taxis.push({ s0: -tw / 2, s1: tw / 2, t0: c0, t1: c1, along: 't' });
      const [p0, p1] = lat(W / 2 + gap, W / 2 + gap + (def.size === 'medium' ? 90 : 60));
      this.apron = { s0: def.size === 'medium' ? -140 : -80, s1: def.size === 'medium' ? 140 : 80, t0: p0, t1: p1 };
    }
    const taxiType = def.surface === 'grass' ? 'grassTaxi' : 'asphalt';
    for (const t of this.taxis) this.surfaces.push({ ...t, h: def.surface === 'grass' ? H_GRASS_RWY - 0.04 : H_TAXI, type: taxiType });
    this.surfaces.push({ ...this.apron, h: def.surface === 'grass' ? H_GRASS_RWY - 0.05 : H_APRON, type: def.surface === 'grass' ? 'grassTaxi' : 'asphalt' });

    const farT = sd > 0 ? this.apron.t1 + 70 : this.apron.t0 - 70;
    this.buildingT = sd > 0 ? this.apron.t1 : this.apron.t0;
    this.extent = Math.hypot(L / 2 + 300, Math.abs(farT) + 300);
    terrain.addFlatZone({
      cx: def.x, cz: def.z, heading: this.hdgRad, halfL: L / 2 + 260,
      tMin: Math.min(-W / 2, farT) - 230, tMax: Math.max(W / 2, farT) + 230,
      elev: this.elev, blend: def.size === 'large' ? 900 : 650,
    });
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
      const endLen = Math.min(300, L * 0.32);
      const midLen = L - 2 * endLen;
      const endA = new THREE.MeshLambertMaterial({ map: runwayEndTexture(W, endLen, this.numberA) });
      const endB = new THREE.MeshLambertMaterial({ map: runwayEndTexture(W, endLen, this.numberB) });
      const midTex = runwayMidTexture(W).clone();
      midTex.repeat.set(1, midLen / 50);
      midTex.needsUpdate = true;
      const mid = new THREE.MeshLambertMaterial({ map: midTex });
      strip({ s0: -L / 2, s1: -L / 2 + endLen, t0: -W / 2, t1: W / 2 }, H_RUNWAY, endA);
      const b = strip({ s0: L / 2 - endLen, s1: L / 2, t0: -W / 2, t1: W / 2 }, H_RUNWAY, endB);
      b.rotation.y = Math.PI;
      strip({ s0: -L / 2 + endLen, s1: L / 2 - endLen, t0: -W / 2, t1: W / 2 }, H_RUNWAY, mid);
      for (const t of this.taxis) {
        const tex = taxiTexture().clone();
        const len = t.along === 't' ? t.t1 - t.t0 : t.s1 - t.s0;
        tex.repeat.set(1, len / ((t.along === 't' ? t.s1 - t.s0 : t.t1 - t.t0) * 1.0));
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
    // edge markers (white blocks) for grass strips, edge lights for asphalt
    if (this.surface === 'grass') {
      for (let s = -L / 2; s <= L / 2 + 0.1; s += 60) {
        for (const t of [-W / 2 - 1.5, W / 2 + 1.5]) mg.box(0.9, 0.35, 0.5, '#f4f4f0', t, 0.17, -s);
      }
    } else {
      for (let s = -L / 2; s <= L / 2 + 0.1; s += 60) {
        for (const t of [-W / 2 - 2, W / 2 + 2]) {
          mg.addAt(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 5), '#555', t, 0.2, -s);
          mg.addAt(new THREE.CylinderGeometry(0.12, 0.12, 0.12, 6), '#f3efe0', t, 0.46, -s);
        }
      }
    }

    const hangar = (s, depthCenter, w, d, h, wall, roof) => {
      // w along s, d along t; door faces the runway
      mg.box(d, h, w, wall, depthCenter, h / 2, -s);
      const roofGeo = new THREE.CylinderGeometry(d / 2, d / 2, w, 7, 1, false, 0, Math.PI);
      roofGeo.rotateX(Math.PI / 2).rotateZ(Math.PI / 2); // dome up, axis along the runway
      mg.addAt(roofGeo, roof, depthCenter, h, -s);
      // door slab protrudes 15 cm from the wall (never coplanar)
      mg.box(0.3, h * 0.8, w * 0.8, '#7d8a96', depthCenter - sd * (d / 2), h * 0.4, -s);
    };

    if (this.size === 'large') {
      // terminal
      const tc = away(26);
      mg.box(24, 11, 150, '#eef0ec', tc, 5.5, 0);
      mg.box(24.6, 2.6, 150.6, '#5d93c6', tc, 7.2, 0); // window band (wraps the building)
      mg.box(25, 0.8, 151, '#c9ccc8', tc, 11.4, 0); // roof cap
      // tower
      const tw = { s: 120, t: away(55) };
      mg.addAt(new THREE.CylinderGeometry(2.2, 2.8, 26, 8), '#e9e6de', tw.t, 13, -tw.s);
      mg.addAt(new THREE.CylinderGeometry(4.2, 3.4, 4.5, 8), '#4e86b8', tw.t, 28.25, -tw.s);
      mg.addAt(new THREE.CylinderGeometry(4.8, 4.8, 0.8, 8), '#d6d2c8', tw.t, 30.9, -tw.s);
      mg.addAt(new THREE.CylinderGeometry(0.15, 0.15, 4, 5), '#888', tw.t, 33.3, -tw.s);
      for (const s of [-210, -160, 170, 220]) hangar(s, away(30), 40, 36, 13, '#d8dde2', '#9fb3c4');
      for (const s of [260, 285]) mg.addAt(new THREE.CylinderGeometry(6, 6, 9, 10), '#f2f2f2', away(20), 4.5, -s);
    } else if (this.size === 'medium') {
      hangar(-80, away(20), 28, 24, 9, '#e6e1d6', '#b5705a');
      hangar(-40, away(20), 28, 24, 9, '#e6e1d6', '#b5705a');
      mg.box(14, 6, 34, '#f1ede2', away(12), 3, 40);
      mg.box(14.4, 1.6, 34.4, '#5d93c6', away(12), 3.8, 40);
      mg.box(15, 0.6, 35, '#b0675a', away(12), 6.3, 40);
      mg.addAt(new THREE.CylinderGeometry(1.4, 1.8, 12, 8), '#ece8df', away(16), 6, 85);
      mg.addAt(new THREE.CylinderGeometry(2.8, 2.4, 3, 8), '#4e86b8', away(16), 13.5, 85);
      mg.addAt(new THREE.CylinderGeometry(3.2, 3.2, 0.6, 8), '#d6d2c8', away(16), 15.3, 85);
    } else {
      hangar(-30, away(16), 22, 20, 7, '#d9c9a8', '#7c9a6a');
      mg.box(8, 4, 10, '#efe7d6', away(8), 2, 25);
      mg.addAt(new THREE.ConeGeometry(7.5, 2.5, 4, 1), '#a45a4a', away(8), 5.25, 25, 0, Math.PI / 4, 0);
    }
    const struct = mg.mesh(lambert('#ffffff', { vertexColors: true }));
    struct.castShadow = true;
    struct.receiveShadow = true;
    g.add(struct);

    // parked aircraft on the apron
    if (parkedPlaneFactory) {
      const n = this.size === 'large' ? 5 : this.size === 'medium' ? 3 : 1;
      const apMid = (this.apron.t0 + this.apron.t1) / 2;
      for (let i = 0; i < n; i++) {
        const s = this.apron.s0 + 30 + i * 26;
        if (s > this.apron.s1 - 20) break;
        const p = parkedPlaneFactory(rand);
        const apronH = this.surface === 'grass' ? H_GRASS_RWY - 0.05 : H_APRON;
        p.position.set(apMid + sd * 15, apronH + 1.18, -s);
        p.rotation.y = sd * Math.PI / 2 + (rand() - 0.5) * 0.3;
        g.add(p);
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

  updateWindsock(windFromDeg, windSpeed, time) {
    if (!this.sockPivot) return;
    const toward = THREE.MathUtils.degToRad(windFromDeg + 180);
    // pivot lives in the airport frame, which is rotated by -hdg
    const flutter = Math.sin(time * 3.1 + this.x) * 0.05 * Math.min(1, windSpeed / 5);
    this.sockPivot.rotation.y = -(toward - this.hdgRad) + flutter;
    this.sockPivot.rotation.x = -(1 - Math.min(1, windSpeed / 13)) * 1.25;
  }
}

export function createAirports(terrain) {
  return AIRPORT_DEFS.map((d) => new Airport(d, terrain));
}
