import * as THREE from 'three';
import { Merger, lambert, paint } from '../util/geo.js';
import { mulberry32 } from '../util/noise.js';
import { HALF } from './terrain.js';

const CHUNKS = 4; // 4x4 chunks so off-screen trees get frustum-culled

function pineGeometry() {
  const m = new Merger();
  m.addAt(new THREE.CylinderGeometry(0.12, 0.16, 0.25, 5), '#7a5a3c', 0, 0.125, 0);
  m.addAt(new THREE.ConeGeometry(0.42, 0.55, 6), '#3f7d47', 0, 0.48, 0);
  m.addAt(new THREE.ConeGeometry(0.32, 0.45, 6), '#478a4e', 0, 0.78, 0);
  return m.geometry(); // unit tree ~1 m high, scaled per instance
}

function roundTreeGeometry() {
  const m = new Merger();
  m.addAt(new THREE.CylinderGeometry(0.07, 0.1, 0.4, 5), '#7a5a3c', 0, 0.2, 0);
  m.addAt(new THREE.IcosahedronGeometry(0.36, 0), '#6aa84f', 0, 0.62, 0);
  return m.geometry();
}

function houseGeometry(roof) {
  const m = new Merger();
  m.box(1, 0.7, 1.3, '#f3eee3', 0, 0.35, 0);
  const r = new THREE.CylinderGeometry(0.62, 0.62, 1.42, 3, 1);
  r.rotateX(-Math.PI / 2); // prism axis along z, ridge on top
  m.addAt(r, roof, 0, 0.7 + 0.31, 0, 0, 0, 0, 1, 1, 1);
  return m.geometry();
}

export class Scenery {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.group = new THREE.Group();
    this.group.name = 'scenery';
    scene.add(this.group);
    this.treeGroup = null;
    this.cloudMesh = null;
    this.turbines = [];
  }

  okSpot(x, z, minH = 6, maxH = 1000, minNy = 0.82, airportPad = 250) {
    const t = this.world.terrain;
    const h = t.heightAt(x, z);
    if (h < minH || h > maxH) return null;
    const n = t.normalAt(x, z, new THREE.Vector3());
    if (n.y < minNy) return null;
    for (const ap of this.world.airports) {
      const { s, t: tt } = ap.toLocal(x, z);
      if (Math.abs(s) < ap.length / 2 + 260 + airportPad && tt > Math.min(-ap.width / 2, ap.buildingT) - 230 - airportPad && tt < Math.max(ap.width / 2, ap.buildingT) + 230 + airportPad) return null;
    }
    return h;
  }

  buildTrees(density = 1) {
    if (this.treeGroup) {
      this.group.remove(this.treeGroup);
      this.treeGroup.traverse((o) => o.geometry && o.geometry.dispose());
    }
    const tg = new THREE.Group();
    this.treeGroup = tg;
    const terrain = this.world.terrain;
    const rand = mulberry32(1234);
    const mat = lambert('#ffffff', { vertexColors: true });
    const geos = [pineGeometry(), roundTreeGeometry()];
    const buckets = [];
    for (let i = 0; i < CHUNKS * CHUNKS * 2; i++) buckets.push([]);
    const target = Math.round(14000 * density);
    const chunkSize = (HALF * 2) / CHUNKS;
    let tries = 0, placed = 0;
    while (placed < target && tries < target * 12) {
      tries++;
      const x = (rand() * 2 - 1) * HALF * 0.85, z = (rand() * 2 - 1) * HALF * 0.85;
      const forest = terrain.nC(x / 1700 + 40, z / 1700 - 12);
      const p = forest > 0.18 ? 0.95 : forest > 0.0 ? 0.18 : 0.04;
      if (rand() > p) continue;
      const h = this.okSpot(x, z, 7, 980, 0.8, 120);
      if (h === null) continue;
      const type = h > 420 || forest > 0.35 ? (rand() < 0.85 ? 0 : 1) : rand() < 0.35 ? 0 : 1;
      const cx = Math.min(CHUNKS - 1, Math.floor((x + HALF) / chunkSize));
      const cz = Math.min(CHUNKS - 1, Math.floor((z + HALF) / chunkSize));
      buckets[(cz * CHUNKS + cx) * 2 + type].push([x, h, z, type === 0 ? 9 + rand() * 9 : 7 + rand() * 6, rand()]);
      placed++;
    }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const col = new THREE.Color();
    buckets.forEach((list, idx) => {
      if (!list.length) return;
      const type = idx % 2;
      const im = new THREE.InstancedMesh(geos[type], mat, list.length);
      list.forEach(([x, h, z, sc, r], i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), r * 6.28);
        // sink the trunk 0.6 m into the ground so it never floats on slopes
        p.set(x, h - 0.6, z);
        s.set(sc * (0.85 + r * 0.3), sc, sc * (0.85 + r * 0.3));
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
        col.setHSL(0.0, 0.0, 0.88 + r * 0.24);
        im.setColorAt(i, col);
      });
      im.castShadow = false;
      im.receiveShadow = false;
      im.computeBoundingSphere();
      tg.add(im);
    });
    this.group.add(tg);
  }

  buildVillages() {
    const rand = mulberry32(777);
    const terrain = this.world.terrain;
    const mat = lambert('#ffffff', { vertexColors: true });
    const roofs = ['#b8584a', '#6f7f99', '#9a6b4f'];
    const lists = roofs.map(() => []);
    const centers = [];
    // a village near each airport + a few random ones
    for (const ap of this.world.airports) {
      const ang = rand() * Math.PI * 2;
      centers.push([ap.x + Math.cos(ang) * 1700, ap.z + Math.sin(ang) * 1700, 30]);
    }
    for (let i = 0; i < 14; i++) centers.push([(rand() * 2 - 1) * 11000, (rand() * 2 - 1) * 9000, 12 + Math.floor(rand() * 20)]);
    for (const [cx, cz, count] of centers) {
      let n = count;
      for (let k = 0; k < count * 3 && n > 0; k++) {
        const x = cx + (rand() - 0.5) * 700, z = cz + (rand() - 0.5) * 700;
        const h = this.okSpot(x, z, 6, 450, 0.93, 80);
        if (h === null) continue;
        lists[Math.floor(rand() * roofs.length)].push([x, h, z, rand()]);
        n--;
      }
    }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const col = new THREE.Color();
    lists.forEach((list, idx) => {
      if (!list.length) return;
      const im = new THREE.InstancedMesh(houseGeometry(roofs[idx]), mat, list.length);
      list.forEach(([x, h, z, r], i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.floor(r * 4) * (Math.PI / 2) + r * 0.3);
        const sc = 7 + r * 5;
        p.set(x, h - 0.8, z);
        s.set(sc, sc * (0.9 + r * 0.4), sc);
        m4.compose(p, q, s);
        im.setMatrixAt(i, m4);
        col.setHSL(0.08, 0.3, 0.9 + r * 0.1);
        im.setColorAt(i, col);
      });
      im.computeBoundingSphere();
      this.group.add(im);
    });
  }

  buildLandmarks() {
    const rand = mulberry32(99);
    const terrain = this.world.terrain;
    // wind turbines on coastal hills
    const towerMat = lambert('#f4f4f4');
    let placed = 0;
    for (let i = 0; i < 400 && placed < 9; i++) {
      const a = rand() * Math.PI * 2;
      const r = 8000 + rand() * 3500;
      const x = Math.cos(a) * r * 1.15, z = Math.sin(a) * r;
      const h = this.okSpot(x, z, 30, 300, 0.9, 600);
      if (h === null) continue;
      const g = new THREE.Group();
      g.position.set(x, h - 1, z);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.2, 80, 8), towerMat);
      tower.position.y = 40;
      g.add(tower);
      const nac = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 7), towerMat);
      nac.position.set(0, 80, 0);
      g.add(nac);
      const rotor = new THREE.Group();
      rotor.position.set(0, 80, -4);
      const bm = new Merger();
      for (let b = 0; b < 3; b++) {
        const blade = new THREE.BoxGeometry(1.6, 34, 0.4);
        blade.translate(0, 18, 0);
        blade.rotateZ((b * Math.PI * 2) / 3);
        bm.add(blade, '#f7f7f7');
      }
      bm.addAt(new THREE.ConeGeometry(1.6, 3, 8), '#e6e6e6', 0, 0, -1.2, -Math.PI / 2, 0, 0);
      rotor.add(bm.mesh(lambert('#ffffff', { vertexColors: true })));
      g.add(rotor);
      g.rotation.y = -0.6; // face the prevailing wind
      this.group.add(g);
      this.turbines.push({ rotor, speed: 0.6 + rand() * 0.4 });
      placed++;
    }
    // lighthouse on the southern cape
    for (let i = 0; i < 200; i++) {
      const x = -4000 + rand() * 8000, z = 7000 + rand() * 4000;
      const h = terrain.heightAt(x, z);
      if (h < 3 || h > 25) continue;
      const lm = new Merger();
      for (let k = 0; k < 6; k++) {
        lm.addAt(new THREE.CylinderGeometry(2.6 - (k + 1) * 0.15, 2.6 - k * 0.15, 4, 10), k % 2 ? '#f5f5f5' : '#d8453c', 0, 2 + k * 4, 0);
      }
      lm.addAt(new THREE.CylinderGeometry(2.4, 2.4, 0.5, 10), '#333', 0, 24.25, 0);
      lm.addAt(new THREE.CylinderGeometry(1.4, 1.4, 2.5, 10), '#ffe9a0', 0, 25.75, 0);
      lm.addAt(new THREE.ConeGeometry(2.0, 2.2, 10), '#d8453c', 0, 28.1, 0);
      const lh = lm.mesh(lambert('#ffffff', { vertexColors: true }));
      lh.position.set(x, h - 1, z);
      this.group.add(lh);
      break;
    }
    // a few sailing boats
    const boatMerger = new Merger();
    let boats = 0;
    for (let i = 0; i < 400 && boats < 14; i++) {
      const x = (rand() * 2 - 1) * 15000, z = (rand() * 2 - 1) * 15000;
      if (terrain.heightAt(x, z) > -8) continue;
      const ry = rand() * Math.PI * 2;
      const hull = new THREE.BoxGeometry(2.4, 1.2, 8);
      const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, 0.3, z);
      boatMerger.add(hull, '#f2efe6', m);
      const sail = new THREE.ConeGeometry(2.2, 9, 3);
      sail.scale(0.15, 1, 1);
      boatMerger.add(sail, '#ffffff', new THREE.Matrix4().makeRotationY(ry).setPosition(x, 5.8, z));
      boats++;
    }
    this.group.add(boatMerger.mesh(lambert('#ffffff', { vertexColors: true })));
  }

  buildClouds(coverage = 'few', seed = 5) {
    if (this.cloudMesh) {
      this.group.remove(this.cloudMesh);
      this.cloudMesh.geometry.dispose();
      this.cloudMesh = null;
    }
    const rand = mulberry32(seed);
    const count = coverage === 'none' ? 0 : coverage === 'few' ? 55 : 150;
    if (!count) return;
    const base = coverage === 'few' ? 1500 : 1050;
    const m = new Merger();
    for (let i = 0; i < count; i++) {
      const cx = (rand() * 2 - 1) * 19000, cz = (rand() * 2 - 1) * 19000;
      const cy = base + rand() * 500;
      const blobs = 4 + Math.floor(rand() * 5);
      const size = 120 + rand() * 220;
      for (let b = 0; b < blobs; b++) {
        const g = new THREE.IcosahedronGeometry(1, 1);
        const sx = size * (0.6 + rand() * 0.6);
        const sy = sx * (0.42 + rand() * 0.2);
        m.addAt(g, b % 3 === 0 ? '#f3f6fa' : '#ffffff', cx + (rand() - 0.5) * size * 2.2, cy + rand() * size * 0.25, cz + (rand() - 0.5) * size * 1.4,
          0, rand() * 3, 0, sx, sy, sx * (0.8 + rand() * 0.4));
      }
    }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, emissive: new THREE.Color('#9aa3ad') });
    this.cloudMesh = m.mesh(mat);
    this.cloudMesh.name = 'clouds';
    this.group.add(this.cloudMesh);
  }

  update(dt, time) {
    for (const t of this.turbines) t.rotor.rotation.z += dt * t.speed;
  }
}

export { paint };
