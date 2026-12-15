// Contrails behind the player's own jet: a world-space trail per engine that
// stays in the sky where it was made, widens with age and tapers to nothing
// at its old end (opaque, so no transparency sorting / flicker).
import * as THREE from 'three';

const N = 96;          // points per trail
const STEP = 0.25;     // seconds between points (~24 s of trail)
const MIN_ALT = 7800;  // m, contrails only form in the cold air up high
const _p = new THREE.Vector3();

export class Contrails {
  constructor(scene, sources) {
    this.scene = scene;
    this.sources = sources; // Object3D list (engine fans / nozzles)
    this.trails = [];
    this.timer = 0;
    if (!sources.length) return;
    this.mat = new THREE.MeshLambertMaterial({ color: '#f4f7fa', emissive: '#b9c4cf', side: THREE.DoubleSide });
    for (let i = 0; i < sources.length; i++) {
      // two crossed strips (flat + upright) so the trail has body from any side
      const pos = new Float32Array(N * 4 * 3);
      const idx = [];
      for (let s = 0; s < 2; s++) {
        const o = s * N * 2;
        for (let k = 0; k < N - 1; k++) {
          const a = o + k * 2, b = a + 1, c = a + 2, d = a + 3;
          idx.push(a, b, c, b, d, c);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
      geo.setIndex(idx);
      const mesh = new THREE.Mesh(geo, this.mat);
      mesh.frustumCulled = false;
      mesh.castShadow = mesh.receiveShadow = false;
      mesh.visible = false;
      scene.add(mesh);
      this.trails.push({ mesh, pts: [], live: false });
    }
  }

  /** @param fm flight model (position, power), dt seconds */
  update(dt, fm) {
    if (!this.trails.length) return;
    const st = fm.state;
    const alt = fm.pos.y;
    const make = alt > MIN_ALT && !st.onGround && !fm.crashed && fm.engineRunning !== false && fm.rpm > 35;
    this.timer += dt;
    const sample = this.timer >= STEP;
    if (sample) this.timer = 0;
    for (let i = 0; i < this.trails.length; i++) {
      const T = this.trails[i];
      this.sources[i].getWorldPosition(_p);
      if (sample) {
        for (const q of T.pts) q.age += STEP;
        while (T.pts.length && T.pts[T.pts.length - 1].age > (N - 2) * STEP) T.pts.pop();
        if (make) T.pts.unshift({ x: _p.x, y: _p.y, z: _p.z, age: 0, start: !T.live });
        T.live = make;
      }
      this.write(T, make ? _p : null);
    }
  }

  write(T, head) {
    const pts = T.pts;
    const mesh = T.mesh;
    if (pts.length < 2 && !(head && pts.length)) { mesh.visible = false; return; }
    mesh.visible = true;
    const arr = mesh.geometry.attributes.position.array;
    // list: live head (engine, a few metres back) then the stored points
    const list = head ? [{ x: head.x, y: head.y, z: head.z, age: 0 }, ...pts] : pts;
    const last = list.length - 1;
    const maxAge = (N - 2) * STEP;
    for (let s = 0; s < 2; s++) {
      const o = s * N * 2 * 3;
      for (let k = 0; k < N; k++) {
        const q = list[Math.min(k, last)];
        const prev = list[Math.max(0, Math.min(k, last) - 1)];
        const next = list[Math.min(last, Math.min(k, last) + 1)];
        // trail direction for the flat strip's sideways vector
        let dx = prev.x - next.x, dz = prev.z - next.z;
        const dl = Math.hypot(dx, dz) || 1;
        dx /= dl; dz /= dl;
        const t = q.age / maxAge;
        // thin right behind the engine, widest in the middle, tapering out
        let w = (0.4 + 9 * Math.min(1, q.age / 6)) * (1 - Math.pow(t, 3));
        if (k >= last) w = 0; // close the open end of the strip
        if (q.start) w = 0;   // trail starts thin where it began
        const i = o + k * 6;
        if (s === 0) { // horizontal
          arr[i] = q.x - dz * w; arr[i + 1] = q.y; arr[i + 2] = q.z + dx * w;
          arr[i + 3] = q.x + dz * w; arr[i + 4] = q.y; arr[i + 5] = q.z - dx * w;
        } else {       // vertical
          arr[i] = q.x; arr[i + 1] = q.y - w; arr[i + 2] = q.z;
          arr[i + 3] = q.x; arr[i + 4] = q.y + w; arr[i + 5] = q.z;
        }
      }
    }
    mesh.geometry.attributes.position.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  }

  dispose() {
    for (const T of this.trails) { this.scene.remove(T.mesh); T.mesh.geometry.dispose(); }
    if (this.mat) this.mat.dispose();
    this.trails = [];
  }
}
