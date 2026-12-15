// AI air traffic around the player: airliners and light aircraft land, roll
// out, taxi to the apron and park; others taxi out, wait at the holding
// point, take off and climb away; a few airliners cross the sky en route.
// The tower talks to them (German radio messages shown on the tablet and in
// the on-screen display) and sequences one aircraft at a time on the runway.
// If the player is on the runway, departures hold and arrivals go around.
//
// Movements are scripted (no flight model): ground paths are polylines in
// the airport's runway frame (s along the runway, t across), approaches and
// climbs follow simple profiles. Each AI aircraft is a box obstacle for the
// player's collision test.
import * as THREE from 'three';
import { Merger, lambert } from '../util/geo.js';
import { addParkedJet } from './airports.js';
import { ObstacleLayer } from './obstacles.js';
import { mulberry32 } from '../util/noise.js';

const D = Math.PI / 180;
const TAN3 = Math.tan(3 * D);
const _g = {};
const _v = new THREE.Vector3();
const _e = new THREE.Euler(0, 0, 0, 'YXZ');

const AIRLINES = [
  { name: 'Lufthansa', livery: ['#0a1d3d', '#f9b000'] },
  { name: 'Eurowings', livery: ['#7a1446', '#e9e9e9'] },
  { name: 'Condor', livery: ['#f2b632', '#1d3f7a'] },
  { name: 'Ryanair', livery: ['#073590', '#f1c933'] },
  { name: 'Easy', livery: ['#ff6600', '#ffffff'] },
  { name: 'KLM', livery: ['#00a1de', '#ffffff'] },
  { name: 'Swiss', livery: ['#d52b1e', '#ffffff'] },
  { name: 'Austrian', livery: ['#c8102e', '#ffffff'] },
  { name: 'TUI Jet', livery: ['#70cbf4', '#d40e14'] },
  { name: 'Air France', livery: ['#002157', '#e1000f'] },
];
const LETTERS = 'ABCDEFGHKLMNPRSTUWXYZ';
const ALPHA = { A: 'Alfa', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot', G: 'Golf', H: 'Hotel', I: 'India', K: 'Kilo', L: 'Lima', M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', R: 'Romeo', S: 'Sierra', T: 'Tango', U: 'Uniform', W: 'Whiskey', X: 'X-Ray', Y: 'Yankee', Z: 'Zulu' };

const TYPES = {
  jet: { vApp: 72, vR: 76, vClimb: 120, vTaxi: 9, accel: 2.1, decel: 2.3, climb: 7 * D, final: 11000, td: 380, len: 40, span: 34, height: 12 },
  ga: { vApp: 34, vR: 29, vClimb: 40, vTaxi: 6, accel: 1.5, decel: 1.6, climb: 5 * D, final: 4500, td: 140, len: 8.5, span: 11, height: 2.8 },
};

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

function lightMesh(color, size) {
  return new THREE.Mesh(new THREE.OctahedronGeometry(size, 0), new THREE.MeshBasicMaterial({ color }));
}

export class Traffic {
  /** gaFactory(rand) -> mesh of a light aircraft (the parked Cessna / Cub models) */
  constructor(scene, world, gaFactory) {
    this.scene = scene;
    this.world = world;
    this.gaFactory = gaFactory;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.list = [];
    this.active = new Map(); // airport id -> { ap, nextArr, nextDep, rwyBusy, ... }
    this.enabled = true;
    this.density = 1;
    this.radioQ = [];
    this.radioT = 0;
    this.onRadio = null; // (who, text) => void
    this.layer = null;
    this.t = 0;
    this.mat = lambert('#ffffff', { vertexColors: true });
    this.rand = mulberry32(4711);
  }

  setWorld(world) { this.clear(); this.world = world; }

  clear() {
    for (const a of this.list) this.removeModel(a);
    this.list.length = 0;
    this.active.clear();
    this.radioQ.length = 0;
    if (this.layer) { this.world.obstacles?.removeLayer(this.layer); this.layer = null; }
  }

  // ------------------------------------------------------------ models
  makeModel(kind, airline) {
    const g = new THREE.Group();
    let gear = null;
    if (kind === 'jet') {
      // mostly single-aisle twins, some jumbos (hump) and double-deckers
      const r = Math.random();
      const variant = r < 0.12 ? 'jumbo' : r < 0.2 ? 'super' : 'twin';
      const k = variant === 'jumbo' ? 1.65 : variant === 'super' ? 1.7 : r < 0.4 ? 1.3 : 1;
      const mb = new Merger();
      addParkedJet(mb, this.rand, 0, 0, 0, 0, k, { livery: airline.livery, part: 'body', variant });
      const body = mb.mesh(this.mat);
      body.castShadow = true;
      const mg = new Merger();
      addParkedJet(mg, this.rand, 0, 0, 0, 0, k, { livery: airline.livery, part: 'gear', variant });
      gear = mg.mesh(this.mat);
      g.add(body, gear);
      g.userData.scale = k;
      g.userData.variant = variant;
      const tip = 16.6 * k;
      this.addLights(g, [-tip, 2.4 * k, 4.4 * k], [tip, 2.4 * k, 4.4 * k], [0, 4.9 * k, 21 * k], [0, 0.9 * k, -15 * k], [0, 5.6 * k, 0]);
    } else {
      const m = this.gaFactory(this.rand);
      g.add(m);
      const b = new THREE.Box3().setFromObject(m);
      const y = b.min.y + 0.8 * (b.max.y - b.min.y), z = b.min.z + 0.38 * (b.max.z - b.min.z);
      this.addLights(g, [b.min.x + 0.1, y, z], [b.max.x - 0.1, y, z], [0, b.min.y + 0.5 * (b.max.y - b.min.y), b.max.z - 0.1], [0, b.min.y + 0.45 * (b.max.y - b.min.y), b.min.z + 0.3], null);
      g.userData.scale = 1;
    }
    g.userData.gear = gear;
    this.group.add(g);
    return g;
  }

  addLights(g, left, right, tail, nose, beacon) {
    const s = g.userData.scale || 1;
    const L = { red: lightMesh('#ff3b30', 0.22 * s), green: lightMesh('#35e06a', 0.22 * s), tail: lightMesh('#ffffff', 0.2 * s), strobes: [], land: lightMesh('#fffbe8', 0.45 * s) };
    L.red.position.set(...left); L.green.position.set(...right); L.tail.position.set(...tail);
    L.land.position.set(...nose);
    g.add(L.red, L.green, L.tail, L.land);
    for (const p of [left, right]) { const st = lightMesh('#ffffff', 0.3 * s); st.position.set(...p); st.visible = false; g.add(st); L.strobes.push(st); }
    if (beacon) { L.beacon = lightMesh('#ff2a1a', 0.3 * s); L.beacon.position.set(...beacon); g.add(L.beacon); }
    g.userData.lights = L;
  }

  removeModel(a) {
    if (!a.model) return;
    this.group.remove(a.model);
    a.model.traverse((o) => { if (o.geometry && o.isMesh && o.material === this.mat) o.geometry.dispose(); });
    a.model = null;
  }

  // ------------------------------------------------------------ airports
  /** runway in use (into the wind), holding points, exits, apron */
  airportInfo(ap) {
    const w = this.world.wind;
    const head = w.speed > 0 ? Math.cos((w.fromDeg - ap.heading) * D) : 1;
    const dir = head < -0.1 ? -1 : 1;
    const L = ap.length, W = ap.width, sd = ap.side || 1;
    const big = ap.mainTaxiOuter !== undefined;
    const tw = ap.taxiW || 15;
    const tTaxi = big ? ap.mainTaxiOuter - sd * tw / 2 : null; // parallel taxiway centre
    const conns = big ? [-L / 2 + 25, -L / 4, 0, L / 4, L / 2 - 25] : [0];
    const des = dir > 0 ? ap.runways[0].desA : ap.runways[0].desB;
    const thr = ap.toWorld(-dir * L / 2, 0, new THREE.Vector3());
    thr.y = this.world.groundAt(thr.x, thr.z, _g).h;
    // how far out can an approach start (clear of hills)?
    const info = { ap, dir, L, W, sd, big, tw, tTaxi, conns, des, thr, hdg: ap.hdgRad + (dir < 0 ? Math.PI : 0) };
    info.finalMax = {};
    for (const kind of ['jet', 'ga']) {
      let ok = 0;
      for (let d = 400; d <= TYPES[kind].final; d += 200) {
        const p = ap.toWorld(-dir * (L / 2 + d), 0, _v);
        if (thr.y + d * TAN3 + 15 - this.world.terrain.heightAt(p.x, p.z) < Math.min(60, 20 + d * 0.01)) break;
        ok = d;
      }
      info.finalMax[kind] = ok;
    }
    // departures must also climb out clear of terrain
    info.climbOk = true;
    for (let d = 800; d <= 9000; d += 400) {
      const p = ap.toWorld(dir * (L / 2 + d), 0, _v);
      if (thr.y + (d + L * 0.6) * Math.tan(6 * D) - this.world.terrain.heightAt(p.x, p.z) < 80) { info.climbOk = false; break; }
    }
    return info;
  }

  /** a free spot on the apron (s, t) and the heading that faces the taxiway */
  apronSpot(info) {
    const a = info.ap.apron, sd = info.sd;
    for (let k = 0; k < 12; k++) {
      const s = rnd(a.s0 + 30, a.s1 - 30);
      const near = sd > 0 ? a.t0 : a.t1;
      const t = near + sd * rnd(info.big ? 45 : 18, info.big ? 75 : 30);
      if (!this.list.some((o) => o.ap === info.ap && o.spot && Math.abs(o.spot.s - s) < 55)) return { s, t };
    }
    return null;
  }

  canUse(ap, kind) {
    if (kind === 'jet') return ap.surface !== 'grass' && ap.length >= 1700;
    return ap.size !== 'hub';
  }

  // ------------------------------------------------------------ spawning
  newAircraft(info, role) {
    const ap = info.ap;
    const jets = ap.size === 'hub' || ap.size === 'large' ? 1 : ap.size === 'medium' ? 0.45 : 0;
    let kind = Math.random() < jets ? 'jet' : 'ga';
    if (!this.canUse(ap, kind)) kind = kind === 'jet' ? 'ga' : 'jet';
    if (!this.canUse(ap, kind)) return null;
    const airline = kind === 'jet' ? pick(AIRLINES) : null;
    const cs = airline
      ? `${airline.name} ${Math.ceil(Math.random() * 9)}${pick(LETTERS)}${pick(LETTERS)}`
      : `D-E${pick(LETTERS)}${pick(LETTERS)}${pick(LETTERS)}`;
    const T = TYPES[kind];
    const a = {
      kind, T, cs, ap, info, role, phase: '', t: 0, model: this.makeModel(kind, airline || {}),
      pos: new THREE.Vector3(), hdg: info.hdg, pitch: 0, roll: 0, v: 0, gamma: 0, gearDown: true,
      path: null, pathPos: 0, hold: null, said: {}, spot: null, ground: true, exitHdg: 0,
    };
    this.list.push(a);
    return a;
  }

  spawnArrival(info, dist) {
    const a = this.newAircraft(info, 'arr');
    if (!a) return null;
    const max = info.finalMax[a.kind];
    if (max < 1500) { this.remove(a); return null; }
    a.final = Math.min(dist ?? a.T.final, max);
    // keep a gap to the other arrivals (runway occupancy ~ 1 minute)
    const waiting = this.list.some((o) => o.ap === info.ap && o.phase === 'holding');
    const gap = (a.kind === 'jet' ? 8000 : 3000) * (waiting ? 1.4 : 1);
    const uTd = -info.L / 2 + a.T.td;
    if (this.list.some((o) => o !== a && o.ap === info.ap && o.phase === 'final' && Math.abs((uTd - o.u) - a.final) < gap)) { this.remove(a); return null; }
    a.u = -info.L / 2 + a.T.td - a.final; // along-runway coordinate (in landing direction)
    a.phase = 'final';
    a.v = a.T.vApp;
    a.ground = false;
    this.say(a, 'checkin');
    return a;
  }

  spawnDeparture(info) {
    if (!info.climbOk) return null;
    const a = this.newAircraft(info, 'dep');
    if (!a) return null;
    const spot = this.apronSpot(info);
    if (!spot) { this.remove(a); return null; }
    a.spot = spot;
    a.phase = 'startup';
    a.t = rnd(4, 20);
    const p = info.ap.toWorld(spot.s, spot.t, a.pos);
    p.y = this.world.groundAt(p.x, p.z, _g).h;
    a.hdg = info.ap.hdgRad + (info.sd > 0 ? -Math.PI / 2 : Math.PI / 2); // nose toward the taxiway
    return a;
  }

  /** an airliner crossing the area: high with contrails, or lower climbing / descending */
  spawnOverflight(player, near = false) {
    const ang = Math.random() * Math.PI * 2;
    const R = near ? rnd(6000, 14000) : 24000;
    const airline = pick(AIRLINES);
    const a = {
      kind: 'jet', T: TYPES.jet, cs: `${airline.name} ${Math.ceil(Math.random() * 9)}${pick(LETTERS)}${pick(LETTERS)}`, role: 'over', phase: 'cruise',
      model: this.makeModel('jet', airline), pos: new THREE.Vector3(player.x + Math.sin(ang) * R, 0, player.z - Math.cos(ang) * R),
      hdg: 0, pitch: 0, roll: 0, v: 0, gamma: 0, gearDown: false, said: {}, ground: false,
    };
    // aim somewhere near the player
    const tx = player.x + rnd(-7000, 7000), tz = player.z + rnd(-7000, 7000);
    a.hdg = Math.atan2(tx - a.pos.x, -(tz - a.pos.z));
    if (near) a.hdg += Math.PI * (Math.random() < 0.5 ? 0 : 1) + rnd(-0.6, 0.6); // already passing by
    const ground = this.world.terrain.heightAt(a.pos.x, a.pos.z);
    const r = Math.random();
    if (r < 0.5) { a.pos.y = rnd(8500, 11500); a.v = rnd(220, 245); a.gamma = 0; } // cruise
    else if (r < 0.8) { a.pos.y = rnd(3000, 7000); a.v = rnd(150, 200); a.gamma = rnd(-2.5, 3) * D; } // climb / descent
    else { a.pos.y = rnd(1500, 3000); a.v = rnd(120, 150); a.gamma = rnd(-2, 2.5) * D; } // low, near the airports
    a.pos.y = Math.max(a.pos.y, ground + 900);
    this.addContrail(a);
    this.list.push(a);
    return a;
  }

  /** white trails behind the engines (only shown up high) */
  addContrail(a) {
    const k = a.model.userData.scale || 1;
    const geo = new THREE.CylinderGeometry(7, 0.9, 1400, 6, 1, true).rotateX(Math.PI / 2).translate(0, 0, 700 + 14);
    const mat = this.contrailMat || (this.contrailMat = new THREE.MeshLambertMaterial({ color: '#f4f7fa', emissive: '#c9d3dd', side: THREE.DoubleSide }));
    const g = new THREE.Group();
    for (const x of [-5.6 * k, 5.6 * k]) { const m = new THREE.Mesh(geo, mat); m.position.set(x, 0.9 * k, 0); g.add(m); }
    g.visible = false;
    a.model.add(g);
    a.contrail = g;
  }

  /** a light aircraft flying around near the player (sightseeing, training) */
  spawnVfr(player) {
    const ang = Math.random() * Math.PI * 2;
    const R = rnd(3500, 9000);
    const a = {
      kind: 'ga', T: TYPES.ga, cs: `D-E${pick(LETTERS)}${pick(LETTERS)}${pick(LETTERS)}`, role: 'vfr', phase: 'wander',
      model: this.makeModel('ga', {}), pos: new THREE.Vector3(player.x + Math.sin(ang) * R, 0, player.z - Math.cos(ang) * R),
      hdg: Math.random() * Math.PI * 2, pitch: 0, roll: 0, v: rnd(42, 58), gamma: 0, gearDown: true, said: {}, ground: false,
      agl: rnd(300, 1100), wp: null,
    };
    a.pos.y = this.world.terrain.heightAt(a.pos.x, a.pos.z) + a.agl;
    this.list.push(a);
    return a;
  }

  /** light aircraft flying circuits (touch-and-go) at a small / medium field */
  spawnCircuit(info) {
    if (!this.canUse(info.ap, 'ga') || info.finalMax.ga < 1500) return null;
    const a = this.newAircraft(info, 'circ');
    if (!a) return null;
    if (a.kind !== 'ga') { this.remove(a); return null; }
    a.phase = 'circuit';
    a.ground = false;
    a.v = 40;
    a.leg = Math.floor(Math.random() * 3); // start somewhere in the pattern
    const wp = this.circuitPoints(info)[a.leg];
    a.pos.copy(wp);
    a.hdg = info.hdg + Math.PI;
    return a;
  }

  /** the pattern in world space: upwind, crosswind, downwind, base, final (left or right of the runway) */
  circuitPoints(I) {
    if (I.circ) return I.circ;
    const { L, dir, sd } = I;
    const side = -sd; // pattern on the side away from the apron
    const h = I.thr.y;
    const P = (s, t, y, min = 150) => { const v = I.ap.toWorld(dir * s, side * t * dir, new THREE.Vector3()); v.y = Math.max(h + y, this.world.terrain.heightAt(v.x, v.z) + min); return v; };
    // the last point is where the final approach (glide path) takes over
    const uF = TYPES.ga.td - Math.min(1500, I.finalMax.ga);
    I.circ = [P(L / 2 + 900, 0, 230), P(L / 2 + 1300, 1100, 300), P(-L / 2 - 1300, 1100, 300), P(-L / 2 + uF - 250, 350, 160), P(-L / 2 + uF, 0, (TYPES.ga.td - uF) * TAN3 + 0.3, 30)];
    return I.circ;
  }

  remove(a) {
    this.removeModel(a);
    const i = this.list.indexOf(a);
    if (i >= 0) this.list.splice(i, 1);
  }

  // ------------------------------------------------------------ paths
  toWorldPath(info, pts) {
    return pts.map(([s, t]) => { const p = info.ap.toWorld(s, t, new THREE.Vector3()); return { x: p.x, z: p.z }; });
  }

  /** apron spot -> holding point -> runway entry (runway frame points) */
  taxiOutPath(a) {
    const I = a.info, { L, W, sd, dir } = I, sp = a.spot;
    const sThr = -dir * (L / 2 - (I.big ? 25 : 40));
    const holdT = sd * (W / 2 + (a.kind === 'jet' ? 45 : 22));
    if (I.big) {
      return { pts: [[sp.s, sp.t], [sp.s, I.tTaxi], [sThr, I.tTaxi], [sThr, holdT]], entry: [[sThr, holdT], [sThr, 0]], start: sThr };
    }
    return { pts: [[sp.s, sp.t], [0, sp.t], [0, holdT]], entry: [[0, holdT], [0, 0], [sThr, 0]], start: sThr };
  }

  /** runway exit after the rollout -> apron spot */
  taxiInPath(a, uStop) {
    const I = a.info, { L, sd, dir } = I;
    const sStop = dir * uStop;
    let spot = null;
    for (let k = 0; k < 6 && !spot; k++) {
      const c = this.apronSpot(I);
      if (c && (!I.big || dir * c.s <= dir * sStop + 200 || k === 5)) spot = c;
    }
    spot = spot || { s: 0, t: (I.ap.apron.t0 + I.ap.apron.t1) / 2 };
    a.spot = spot;
    // first exit ahead of the stopping point, else turn around at the end
    const ahead = I.conns.filter((s) => dir * s >= dir * sStop - 10).sort((p, q) => dir * p - dir * q);
    const pts = [[sStop, 0]];
    let sx;
    if (ahead.length) sx = ahead[0];
    else {
      pts.push([dir * (L / 2 - 30), 0]);
      sx = I.conns.slice().sort((p, q) => dir * q - dir * p)[0];
    }
    pts.push([sx, 0]);
    const edge = sd * (I.W / 2 + 8);
    pts.push([sx, edge]);
    if (I.big) pts.push([sx, I.tTaxi], [spot.s, I.tTaxi], [spot.s, spot.t]);
    else pts.push([sx, spot.t], [spot.s, spot.t]);
    a.exitS = sx;
    return pts;
  }

  setPath(a, pts) {
    a.path = this.toWorldPath(a.info, pts);
    a.seg = 0; a.segPos = 0;
    a.pos.x = a.path[0].x; a.pos.z = a.path[0].z;
  }

  /** move along the path; heading looks ahead (smooth turns), pivots on sharp corners */
  followPath(a, dt, vMax) {
    const P = a.path;
    if (!P || a.seg >= P.length - 1) return true;
    const A = P[a.seg], B = P[a.seg + 1];
    const len = Math.hypot(B.x - A.x, B.z - A.z) || 0.01;
    const left = len - a.segPos;
    // speed limit before a corner
    let vT = vMax;
    if (a.seg + 2 < P.length) {
      const C = P[a.seg + 2];
      const h1 = Math.atan2(B.x - A.x, -(B.z - A.z)), h2 = Math.atan2(C.x - B.x, -(C.z - B.z));
      const turn = Math.abs(wrap(h2 - h1));
      const vc = turn > 1.9 ? 0.6 : turn > 0.6 ? Math.min(vMax, 5) : vMax;
      vT = Math.min(vT, vc + Math.sqrt(Math.max(0, left) * 2 * 0.8));
    } else vT = Math.min(vT, 0.4 + Math.sqrt(Math.max(0, left) * 2 * 0.6));
    if (a.hold) vT = 0;
    // pivot: don't move until roughly aligned with the segment
    const segH = Math.atan2(B.x - A.x, -(B.z - A.z));
    const off = Math.abs(wrap(segH - a.hdg));
    if (off > 0.5) vT = Math.min(vT, 1.2);
    a.v += Math.max(-2.5 * dt, Math.min(1.2 * dt, vT - a.v));
    a.v = Math.max(0, a.v);
    a.segPos += a.v * dt;
    while (a.seg < P.length - 1) {
      const A2 = P[a.seg], B2 = P[a.seg + 1];
      const l2 = Math.hypot(B2.x - A2.x, B2.z - A2.z) || 0.01;
      if (a.segPos < l2) break;
      a.segPos -= l2; a.seg++;
    }
    if (a.seg >= P.length - 1) { const E = P[P.length - 1]; a.pos.x = E.x; a.pos.z = E.z; return true; }
    const A3 = P[a.seg], B3 = P[a.seg + 1];
    const l3 = Math.hypot(B3.x - A3.x, B3.z - A3.z) || 0.01;
    const k = a.segPos / l3;
    a.pos.x = A3.x + (B3.x - A3.x) * k;
    a.pos.z = A3.z + (B3.z - A3.z) * k;
    // look-ahead point for the heading
    let look = Math.max(6, a.v * 1.6), seg = a.seg, pos = a.segPos;
    let lx = a.pos.x, lz = a.pos.z;
    while (seg < P.length - 1) {
      const Q0 = P[seg], Q1 = P[seg + 1];
      const lq = Math.hypot(Q1.x - Q0.x, Q1.z - Q0.z) || 0.01;
      const rest = lq - pos;
      if (look <= rest) { const kk = (pos + look) / lq; lx = Q0.x + (Q1.x - Q0.x) * kk; lz = Q0.z + (Q1.z - Q0.z) * kk; break; }
      look -= rest; seg++; pos = 0; lx = Q1.x; lz = Q1.z;
    }
    const hT = Math.hypot(lx - a.pos.x, lz - a.pos.z) > 0.5 ? Math.atan2(lx - a.pos.x, -(lz - a.pos.z)) : segH;
    const rate = (a.kind === 'jet' ? 18 : 30) * D;
    a.hdg += Math.max(-rate * dt, Math.min(rate * dt, wrap(hT - a.hdg)));
    return false;
  }

  // ------------------------------------------------------------ runway use
  runway(info) {
    const st = this.active.get(info.ap.id);
    return st;
  }

  /** is the player on (or just above) this runway? */
  playerOnRunway(info, player) {
    if (!player) return false;
    const ap = info.ap;
    const dx = player.pos.x - ap.x, dz = player.pos.z - ap.z;
    const s = dx * Math.sin(ap.hdgRad) - dz * Math.cos(ap.hdgRad);
    const t = dx * Math.cos(ap.hdgRad) + dz * Math.sin(ap.hdgRad);
    const agl = player.pos.y - info.thr.y;
    return Math.abs(s) < info.L / 2 + 150 && Math.abs(t) < info.W / 2 + 12 && agl < 60;
  }

  // ------------------------------------------------------------ update
  update(dt, player, enabled = true) {
    if (!dt) return;
    this.t += dt;
    const fmPos = player ? player.pos : null;
    if (!enabled || !fmPos) {
      if (this.list.length) this.clear();
      this.flushRadio(dt);
      return;
    }
    this.manage(dt, player);
    const night = this.world.env ? this.world.env.night : 0;
    for (const a of [...this.list]) {
      this.step(a, dt, player);
      if (!a.model) continue;
      const g = a.model;
      g.position.copy(a.pos);
      _e.set(a.pitch, -a.hdg, a.roll, 'YXZ');
      g.quaternion.setFromEuler(_e);
      if (g.userData.gear) g.userData.gear.visible = a.gearDown;
      const L = g.userData.lights;
      if (L) {
        const blink = (this.t + (a.model.id % 7) * 0.13) % 1.1;
        for (const s of L.strobes) s.visible = blink < 0.06 && !a.parkedOff;
        if (L.beacon) L.beacon.visible = !a.parkedOff && ((this.t * 1.2 + 0.4) % 1) < 0.15;
        L.land.visible = night > 0.3 && (a.phase === 'final' || a.phase === 'roll' || a.phase === 'climb');
        const nav = !a.parkedOff;
        L.red.visible = L.green.visible = L.tail.visible = nav;
      }
    }
    this.updateObstacles();
    this.flushRadio(dt);
  }

  /** which airports are busy, spawn / despawn */
  manage(dt, player) {
    const p = player.pos;
    const near = this.world.airports
      .map((ap) => ({ ap, d: Math.hypot(ap.x - p.x, ap.z - p.z) }))
      .filter((o) => o.d < 32000)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3);
    const keep = new Set(near.map((o) => o.ap.id));
    for (const id of [...this.active.keys()]) if (!keep.has(id)) this.active.delete(id);
    for (const { ap, d } of near) {
      let st = this.active.get(ap.id);
      const rate = { hub: 90, large: 140, medium: 240, small: 330 }[ap.size] || 300;
      if (!st) {
        st = { info: this.airportInfo(ap), nextArr: 0, nextDep: 0, busy: null, seeded: false };
        this.active.set(ap.id, st);
      }
      st.dist = d;
      if (!this.density) continue;
      const per = rate / this.density;
      const mine = this.list.filter((a) => a.ap === ap && a.phase !== 'parked');
      if (!st.seeded) {
        st.seeded = true;
        // something already going on when we arrive
        if (Math.random() < 0.85) this.spawnArrival(st.info, rnd(3000, 9000));
        if (Math.random() < 0.7) this.spawnDeparture(st.info);
        if (ap.size === 'hub' && Math.random() < 0.7) { const a = this.spawnDeparture(st.info); if (a) a.t = rnd(30, 70); }
        st.nextArr = this.t + rnd(0.4, 1) * per;
        st.nextDep = this.t + rnd(0.3, 0.9) * per;
      }
      const cap = Math.round({ hub: 7, large: 5, medium: 3, small: 2 }[ap.size] * Math.min(1.6, this.density));
      if (this.t > st.nextArr) {
        st.nextArr = this.t + per * rnd(0.7, 1.3);
        if (mine.length < cap && mine.filter((a) => a.role === 'arr' && !a.ground).length < 2 && !this.spawnArrival(st.info)) st.nextArr = this.t + 15;
      }
      if (this.t > st.nextDep) {
        st.nextDep = this.t + per * rnd(0.7, 1.3);
        if (mine.length < cap && mine.filter((a) => a.role === 'dep' && a.ground).length < 2) this.spawnDeparture(st.info);
      }
    }
    // traffic in the air: airliners en route, light aircraft around the player, circuits
    const over = this.list.filter((a) => a.role === 'over').length;
    if (this.density && over < Math.round(5 * this.density)) {
      if (!this._airSeeded) { this._airSeeded = true; for (let i = 0; i < Math.round(3 * this.density); i++) this.spawnOverflight(p, true); }
      else if (Math.random() < dt / 12) this.spawnOverflight(p);
    }
    const vfr = this.list.filter((a) => a.role === 'vfr').length;
    if (this.density && vfr < Math.round(3 * this.density) && Math.random() < dt / 8) this.spawnVfr(p);
    for (const { ap } of near) {
      const st = this.active.get(ap.id);
      if (!st || !this.density || !(ap.size === 'small' || ap.size === 'medium')) continue;
      const circ = this.list.filter((a) => a.ap === ap && a.role === 'circ').length;
      if (circ < (ap.size === 'small' ? 2 : 1) && Math.random() < dt / 20) this.spawnCircuit(st.info);
    }
    // despawn what is far away or done
    for (const a of [...this.list]) {
      const d = Math.hypot(a.pos.x - p.x, a.pos.z - p.z);
      if (a.role === 'over' && d > 30000) this.remove(a);
      else if (a.role === 'vfr') { if (d > 16000) this.remove(a); }
      else if (a.role !== 'over' && !this.active.has(a.ap.id)) this.remove(a);
      else if ((a.phase === 'gone' || a.phase === 'away') && d > 12000) this.remove(a);
      else if (a.phase === 'parked' && a.t > 240 && d > 500) this.remove(a);
    }
  }

  step(a, dt, player) {
    const I = a.info;
    const st = I ? this.active.get(I.ap.id) : null;
    a.t += dt;
    switch (a.phase) {
      case 'cruise': {
        a.pos.x += Math.sin(a.hdg) * a.v * dt;
        a.pos.z -= Math.cos(a.hdg) * a.v * dt;
        // level off at a sensible altitude, climb over mountains ahead
        const T = this.world.terrain;
        const hi = Math.max(T.heightAt(a.pos.x, a.pos.z), T.heightAt(a.pos.x + Math.sin(a.hdg) * 4000, a.pos.z - Math.cos(a.hdg) * 4000));
        if ((a.gamma > 0 && a.pos.y > 10500) || (a.gamma < 0 && a.pos.y < hi + 900)) a.gamma *= Math.max(0, 1 - dt);
        if (a.pos.y < hi + 800) a.gamma = Math.max(a.gamma, 4 * D);
        a.pos.y += a.v * Math.sin(a.gamma) * dt;
        a.pitch = 1.5 * D + a.gamma; a.roll = 0;
        if (a.contrail) a.contrail.visible = a.pos.y > 7800;
        return;
      }
      case 'wander': {
        // fly to random points around the player, following the terrain
        const P = player.pos;
        if (!a.wp || Math.hypot(a.wp.x - a.pos.x, a.wp.z - a.pos.z) < 400) {
          const ang = Math.random() * Math.PI * 2, r = rnd(1500, 8000);
          a.wp = { x: P.x + Math.sin(ang) * r, z: P.z - Math.cos(ang) * r };
          if (Math.random() < 0.3) a.agl = rnd(300, 1100);
        }
        this.flyTo(a, dt, a.wp.x, a.wp.z, null, 5 * D);
        const TR = this.world.terrain;
        let gy = TR.heightAt(a.pos.x, a.pos.z);
        for (const look of [400, 900, 1600]) gy = Math.max(gy, TR.heightAt(a.pos.x + Math.sin(a.hdg) * look, a.pos.z - Math.cos(a.hdg) * look));
        const yT = gy + a.agl;
        const vs = Math.max(-3.5, Math.min(9, (yT - a.pos.y) * 0.06));
        a.pos.y += vs * dt;
        a.pos.y = Math.max(a.pos.y, TR.heightAt(a.pos.x, a.pos.z) + 120); // never into a mountain
        a.pitch = Math.atan2(vs, a.v) + 2 * D;
        return;
      }
      case 'circuit': {
        const C = this.circuitPoints(I);
        const wp = C[a.leg];
        const dist = Math.hypot(wp.x - a.pos.x, wp.z - a.pos.z);
        this.flyTo(a, dt, wp.x, wp.z, wp.y, 7 * D);
        if (a.leg === 4) {
          // final: ask for touch-and-go, land on the runway or go around
          if (!a.said.tg) {
            a.said.tg = 1;
            if (st && !st.busy && !this.playerOnRunway(I, player)) { st.busy = a; a.cleared = true; this.say(a, 'touchgo'); } else { a.cleared = false; this.say(a, 'lowpass'); }
          }
        }
        if (dist < (a.leg === 4 ? 60 : 250)) {
          if (a.leg === 4) {
            a.said.tg = 0;
            if (a.cleared) {
              // join the normal arrival logic for the last part, then take off again
              a.phase = 'final'; a.role = 'arr'; a.touchGo = true; a.v = a.T.vApp;
              a.u = -I.L / 2 + a.T.td - Math.min(1500, I.finalMax.ga);
              a.cleared = true;
              return;
            }
            // low pass along the runway
            a.leg = 0;
          } else a.leg++;
        }
        return;
      }
      // ---------------- arrival
      case 'final': {
        a.u += a.v * dt;
        const uTd = -I.L / 2 + a.T.td;
        const togo = uTd - a.u;
        let h = Math.max(0, togo * TAN3) + 0.3;
        // flare over the last part
        const fl = a.kind === 'jet' ? 260 : 120;
        if (togo < fl) h = 0.3 + 15 * (a.kind === 'jet' ? 1 : 0.45) * (Math.max(0, togo) / fl) ** 1.8;
        I.ap.toWorld(I.dir * a.u, 0, a.pos);
        a.pos.y = I.thr.y + h;
        a.hdg = I.hdg;
        a.pitch = (togo < fl ? 4.5 : 2.5) * D * (a.kind === 'jet' ? 1 : 0.7);
        a.roll = 0;
        a.gearDown = togo < 9000;
        // runway clearance
        if (!a.cleared && togo < 6500) {
          if (st && !st.busy && !this.playerOnRunway(I, player)) { a.cleared = true; st.busy = a; this.say(a, 'cleared'); }
          else if (!a.said.wait) { a.said.wait = 1; this.say(a, 'continue'); }
        }
        const blocked = this.playerOnRunway(I, player) || (st && st.busy && st.busy !== a);
        if (togo < 1600 && (!a.cleared || blocked)) {
          this.say(a, this.playerOnRunway(I, player) ? 'goaroundPlayer' : 'goaround');
          if (st && st.busy === a) st.busy = null;
          a.phase = 'climb'; a.role = 'dep'; a.goAround = true; a.gamma = 0; a.climbT = 0;
          a.exitHdg = I.hdg + (Math.random() < 0.5 ? -1 : 1) * rnd(40, 100) * D;
          return;
        }
        if (togo <= 0) {
          a.phase = 'rollout'; a.ground = true; a.u = uTd;
          this.say(a, 'landed');
        }
        return;
      }
      case 'rollout': {
        a.v = Math.max(a.T.vTaxi * 1.8, a.v - a.T.decel * dt);
        a.u += a.v * dt;
        I.ap.toWorld(I.dir * a.u, 0, a.pos);
        a.pos.y = this.world.groundAt(a.pos.x, a.pos.z, _g).h;
        a.pitch = Math.max(0, a.pitch - 2.5 * D * dt);
        if (a.touchGo && a.v < a.T.vR * 0.8) {
          // touch-and-go: full power, off again, back into the pattern
          a.phase = 'roll'; a.role = 'circ'; a.touchGo = false; a.pitch = 0;
          return;
        }
        if (a.v <= a.T.vTaxi * 1.8 + 0.01) {
          const pts = this.taxiInPath(a, a.u);
          this.setPath(a, pts);
          a.phase = 'taxiIn';
          a.vacate = true;
        }
        return;
      }
      case 'taxiIn': {
        const done = this.followPath(a, dt, a.vacate ? a.T.vTaxi * 1.7 : a.T.vTaxi);
        this.groundY(a);
        this.avoid(a, player, dt);
        // off the runway: free it
        if (a.vacate && this.offRunway(a)) {
          a.vacate = false;
          if (st && st.busy === a) st.busy = null;
          this.say(a, 'vacated');
        }
        if (done) { a.phase = 'parked'; a.t = 0; a.parkedOff = false; if (st && st.busy === a) st.busy = null; }
        return;
      }
      case 'parked': {
        if (a.t > 20) a.parkedOff = true;
        return;
      }
      // ---------------- departure
      case 'startup': {
        this.groundY(a);
        if (a.t > 0) {
          const tp = this.taxiOutPath(a);
          this.setPath(a, tp.pts);
          a.entry = tp.entry; a.startS = tp.start;
          a.phase = 'taxiOut'; a.t = 0;
          this.say(a, 'taxi');
        }
        return;
      }
      case 'taxiOut': {
        const done = this.followPath(a, dt, a.T.vTaxi);
        this.groundY(a);
        this.avoid(a, player, dt);
        if (done) { a.phase = 'holding'; a.t = 0; a.v = 0; this.say(a, 'ready'); }
        return;
      }
      case 'holding': {
        // wait for a free runway and no arrival close in
        const arrClose = this.list.some((o) => o.ap === a.ap && o.phase === 'final' && (-I.L / 2 + o.T.td - o.u) < (a.kind === 'jet' ? 4000 : 2500));
        const free = st && (!st.busy || st.busy === a) && !arrClose && !this.playerOnRunway(I, player);
        if (free && a.t > 4) {
          st.busy = a;
          this.say(a, 'takeoff');
          this.setPath(a, a.entry); // small fields: backtrack on the runway, then turn around
          a.phase = 'lineup'; a.t = 0;
        } else if (!a.said.hold && a.t > 3) { a.said.hold = 1; this.say(a, this.playerOnRunway(I, player) ? 'holdPlayer' : 'hold'); }
        return;
      }
      case 'lineup': {
        const done = this.followPath(a, dt, 5);
        this.groundY(a);
        if (done) {
          // turn onto the runway heading, then roll
          const off = wrap(I.hdg - a.hdg);
          const rate = (a.kind === 'jet' ? 14 : 30) * D;
          a.hdg += Math.max(-rate * dt, Math.min(rate * dt, off));
          if (Math.abs(off) < 0.03) {
            a.hdg = I.hdg;
            a.phase = 'roll'; a.v = 0;
            const sNow = (a.pos.x - I.ap.x) * Math.sin(I.ap.hdgRad) - (a.pos.z - I.ap.z) * Math.cos(I.ap.hdgRad);
            a.u = I.dir * sNow;
          }
        }
        return;
      }
      case 'roll': {
        if (this.playerOnRunway(I, player) && a.v < a.T.vR * 0.6) { a.v = Math.max(0, a.v - 3 * dt); return; } // abort
        a.v += a.T.accel * dt;
        a.u += a.v * dt;
        I.ap.toWorld(I.dir * a.u, 0, a.pos);
        a.pos.y = this.world.groundAt(a.pos.x, a.pos.z, _g).h;
        if (a.v > a.T.vR) a.pitch = Math.min(8 * D, a.pitch + 3 * D * dt);
        if (a.pitch > 6 * D) {
          a.ground = false;
          if (a.role === 'circ') { a.phase = 'circuit'; a.leg = 0; if (st && st.busy === a) st.busy = null; a.pitch = 4 * D; return; }
          a.phase = 'climb'; a.gamma = 0; a.climbT = 0; a.exitHdg = I.hdg + rnd(-70, 70) * D;
        }
        return;
      }
      case 'climb': {
        a.climbT += dt;
        const agl = a.pos.y - (I ? I.thr.y : 0);
        const gT = agl < 1500 ? a.T.climb : 2 * D;
        a.gamma += Math.max(-0.05 * dt, Math.min(0.04 * dt, gT - a.gamma));
        a.v = Math.min(a.T.vClimb, a.v + 1.2 * dt);
        a.pitch += Math.max(-2 * D * dt, Math.min(2 * D * dt, a.gamma + 3 * D - a.pitch));
        if (a.climbT > 5 && a.kind === 'jet') a.gearDown = false;
        if (st && st.busy === a && (a.climbT > 6 || a.goAround)) { st.busy = null; }
        if (agl > 350 && a.climbT > 15) {
          const off = wrap(a.exitHdg - a.hdg);
          const rate = 2.5 * D;
          a.hdg += Math.max(-rate * dt, Math.min(rate * dt, off));
          a.roll += Math.max(-0.2 * dt, Math.min(0.2 * dt, Math.max(-0.4, Math.min(0.4, off * 1.5)) - a.roll));
        }
        if (!a.said.contact && a.climbT > 25) { a.said.contact = 1; this.say(a, a.goAround ? 'goaroundContact' : 'contact'); }
        a.pos.x += Math.sin(a.hdg) * a.v * Math.cos(a.gamma) * dt;
        a.pos.z -= Math.cos(a.hdg) * a.v * Math.cos(a.gamma) * dt;
        a.pos.y += a.v * Math.sin(a.gamma) * dt;
        if (a.climbT > 30) a.phase = 'away';
        return;
      }
      case 'away': {
        a.pos.x += Math.sin(a.hdg) * a.v * dt;
        a.pos.z -= Math.cos(a.hdg) * a.v * dt;
        a.pos.y += a.v * Math.sin(a.gamma) * dt;
        a.roll *= Math.max(0, 1 - dt);
        a.v = Math.min(a.T.vClimb * 1.3, a.v + dt);
        return;
      }
      default:
    }
  }

  /** steer toward (x, z) with a turn rate, bank into the turn, climb / descend toward y */
  flyTo(a, dt, x, z, y, rate) {
    const hT = Math.atan2(x - a.pos.x, -(z - a.pos.z));
    const off = wrap(hT - a.hdg);
    a.hdg += Math.max(-rate * dt, Math.min(rate * dt, off));
    a.roll += Math.max(-0.5 * dt, Math.min(0.5 * dt, Math.max(-0.45, Math.min(0.45, off * 1.2)) - a.roll));
    a.pos.x += Math.sin(a.hdg) * a.v * dt;
    a.pos.z -= Math.cos(a.hdg) * a.v * dt;
    if (y !== null && y !== undefined) {
      const d = Math.max(200, Math.hypot(x - a.pos.x, z - a.pos.z));
      const vs = Math.max(-4, Math.min(4, ((y - a.pos.y) / d) * a.v));
      a.pos.y += vs * dt;
      a.pitch = Math.atan2(vs, a.v) + 2 * D;
    }
  }

  groundY(a) {
    a.pos.y = this.world.groundAt(a.pos.x, a.pos.z, _g).h;
    a.pitch = 0; a.roll = 0;
  }

  /** stop when the player or another taxiing aircraft is just ahead */
  avoid(a, player, dt = 1 / 60) {
    const fx = Math.sin(a.hdg), fz = -Math.cos(a.hdg);
    const reach = a.T.len * 0.5 + 22;
    const ax = a.pos.x + fx * reach, az = a.pos.z + fz * reach;
    const blocks = (x, z, r) => Math.hypot(x - ax, z - az) < r && (x - a.pos.x) * fx + (z - a.pos.z) * fz > 0;
    let hold = null;
    if (player && player.state.onGround && blocks(player.pos.x, player.pos.z, 30)) hold = 'player';
    if (!hold && !(a.ignoreT > 0)) {
      for (const b of this.list) {
        if (b === a || !b.ground || b.ap !== a.ap || b.phase === 'final') continue;
        if (blocks(b.pos.x, b.pos.z, b.T.len * 0.5 + 16)) { hold = b; break; }
      }
    }
    if (a.ignoreT > 0) a.ignoreT -= dt;
    a.holdT = hold ? (a.holdT || 0) + dt : 0;
    // two aircraft waiting for each other: the arrival gives way for a moment
    if (hold && hold !== 'player' && a.holdT > 20) { a.ignoreT = 10; a.holdT = 0; hold = null; }
    a.hold = hold;
  }

  offRunway(a) {
    const I = a.info, ap = I.ap;
    const dx = a.pos.x - ap.x, dz = a.pos.z - ap.z;
    const t = dx * Math.cos(ap.hdgRad) + dz * Math.sin(ap.hdgRad);
    return Math.abs(t) > I.W / 2 + a.T.len * 0.6;
  }

  /** every AI aircraft is a box obstacle (fuselage + wing) for the player */
  updateObstacles() {
    const O = this.world.obstacles;
    if (!O) return;
    if (this.layer) O.removeLayer(this.layer);
    const L = new ObstacleLayer('traffic');
    for (const a of this.list) {
      if (!a.model) continue;
      const k = a.model.userData.scale || 1, T = a.T;
      const c = Math.cos(-a.hdg), s = Math.sin(-a.hdg);
      const y = a.pos.y;
      L.add({ type: 'box', x: a.pos.x, z: a.pos.z, y0: y, y1: y + T.height * k, hx: 2.2 * k * (a.kind === 'jet' ? 1 : 0.5), hz: T.len * 0.5 * k, c, s, hard: 1, kind: 'Flugzeug' });
      L.add({ type: 'box', x: a.pos.x, z: a.pos.z, y0: y + (a.kind === 'jet' ? 1.5 : 1.6) * k, y1: y + (a.kind === 'jet' ? 3.4 : 2.4) * k, hx: T.span * 0.5 * k, hz: (a.kind === 'jet' ? 4 : 0.9) * k, c, s, hard: 0.9, kind: 'Flugzeug' });
    }
    this.layer = L;
    O.addLayer(L);
  }

  // ------------------------------------------------------------ radio
  say(a, what) {
    if (!a.ap) return;
    const I = a.info, st = this.active.get(a.ap.id);
    if (!st || st.dist > 22000) return; // only the airport around the player ...
    for (const o of this.active.values()) if (o.dist < st.dist) return; // ... the nearest one
    const city = a.ap.name.split(' ')[0];
    const twr = `${city} Turm`;
    const rw = `Piste ${I.des}`;
    const cs = a.cs;
    const w = this.world.wind;
    const wind = w.speed > 0.5 ? `Wind ${String(Math.round(w.fromDeg) || 360).padStart(3, '0')} Grad, ${Math.round(w.speed * 1.944)} Knoten` : 'Wind ruhig';
    const side = (s) => s;
    const lines = {
      checkin: [[cs, `${twr}, ${cs}, Endanflug ${rw}.`]],
      cleared: [['Turm', `${cs}, ${wind}, ${rw}, Landung frei.`], [cs, `Landung frei ${rw}, ${cs}.`]],
      continue: [['Turm', `${cs}, Anflug fortsetzen, Verkehr auf der Piste.`]],
      goaround: [['Turm', `${cs}, durchstarten, ich wiederhole, durchstarten!`], [cs, `Durchstarten, ${cs}.`]],
      goaroundPlayer: [['Turm', `Achtung, Luftfahrzeug auf der ${rw}! ${cs}, durchstarten!`], [cs, `Durchstarten, ${cs}.`]],
      landed: [],
      vacated: [['Turm', `${cs}, rollen Sie zum Vorfeld.`], [cs, side(`Zum Vorfeld, ${cs}.`)]],
      taxi: [[cs, `${twr}, ${cs}, rollbereit.`], ['Turm', `${cs}, rollen Sie zum Rollhalt ${rw}.`]],
      ready: [[cs, `${cs}, abflugbereit ${rw}.`]],
      hold: [['Turm', `${cs}, vor ${rw} warten, Verkehr im Endanflug.`]],
      holdPlayer: [['Turm', `${cs}, vor ${rw} warten, die Piste ist belegt.`]],
      takeoff: [['Turm', `${cs}, ${wind}, ${rw}, Start frei.`], [cs, `Start frei ${rw}, ${cs}.`]],
      contact: [['Turm', `${cs}, rufen Sie Langen Radar auf 120,8. Tschüss!`], [cs, `120,8, ${cs}, tschüss.`]],
      touchgo: [[cs, `${twr}, ${cs}, Endanflug ${rw}, Aufsetzen und Durchstarten.`], ['Turm', `${cs}, ${rw}, Aufsetzen und Durchstarten frei.`]],
      lowpass: [['Turm', `${cs}, Piste belegt, Überflug in 500 Fuß, Platzrunde fortsetzen.`]],
      goaroundContact: [['Turm', `${cs}, Platzrunde, melden Sie sich wieder im Gegenanflug.`]],
    }[what] || [];
    for (const [who, text] of lines) this.radioQ.push({ who, text, t: this.t });
  }

  flushRadio(dt) {
    this.radioT -= dt;
    // drop stale messages
    while (this.radioQ.length && this.t - this.radioQ[0].t > 25) this.radioQ.shift();
    if (this.radioT > 0 || !this.radioQ.length) return;
    const m = this.radioQ.shift();
    this.radioT = 2.2 + m.text.length * 0.055;
    if (this.onRadio) this.onRadio(m.who, m.text);
  }

  /** positions for the map */
  markers() {
    return this.list.filter((a) => a.model).map((a) => ({ x: a.pos.x, z: a.pos.z, hdg: a.hdg, ground: a.ground && a.phase !== 'final', cs: a.cs, alt: a.pos.y }));
  }
}

export const RADIO_SPELL = (cs) => cs.replace(/^D-E([A-Z]{3})$/, (_, l) => `Delta Echo ${l.split('').map((c) => ALPHA[c] || c).join(' ')}`);
