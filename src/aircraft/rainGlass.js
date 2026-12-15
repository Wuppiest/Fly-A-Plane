// Rain on the windscreen (cockpit view): drops land on the glass, run up and
// sideways in the airflow when fast, slide down slowly when standing still,
// and the wipers of the airliners sweep them away. The glass surface is found
// once by casting rays from the pilot's eye at the aircraft's own glass
// (transparent meshes, or the airliner lining where its windows are).
import * as THREE from 'three';

const STEP = 2 * Math.PI / 180; // grid step (rad)
const AZ = [-62, 62], EL = [-26, 34]; // degrees around straight ahead
const MAX = 420;

const _m = new THREE.Matrix4(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
const _q = new THREE.Quaternion();

export class RainGlass {
  constructor(root, parts, spec) {
    this.root = root;
    this.parts = parts;
    this.spec = spec;
    this.built = false;
    this.drops = [];
    this.wipe = 0;
    this.wipers = [];
  }

  /** cast the grid of rays (model at the origin, unrotated) */
  build() {
    this.built = true;
    const root = this.root, parts = this.parts;
    const targets = [];
    root.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (parts.glassAt ? o.name === 'lining' : m && m.transparent && m.opacity >= 0.03 && !/disc/i.test(o.name)) targets.push(o);
    });
    if (!targets.length) return;
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    const rc = new THREE.Raycaster();
    rc.far = 8;
    const eye = new THREE.Vector3(...this.spec.eye).applyMatrix4(root.matrixWorld);
    const nA = Math.round((AZ[1] - AZ[0]) * Math.PI / 180 / STEP), nE = Math.round((EL[1] - EL[0]) * Math.PI / 180 / STEP);
    this.nA = nA; this.nE = nE;
    this.grid = new Array((nA + 1) * (nE + 1)).fill(null);
    const dir = new THREE.Vector3();
    const nm = new THREE.Matrix3();
    let count = 0;
    for (let j = 0; j <= nE; j++) {
      const el = EL[0] * Math.PI / 180 + j * STEP;
      for (let i = 0; i <= nA; i++) {
        const az = AZ[0] * Math.PI / 180 + i * STEP;
        dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).transformDirection(root.matrixWorld);
        rc.set(eye, dir);
        const hits = rc.intersectObjects(targets, false);
        const h = hits[0];
        if (!h || !h.face) continue;
        const p = h.point.clone().applyMatrix4(inv);
        if (parts.glassAt && !parts.glassAt(p)) continue;
        nm.getNormalMatrix(h.object.matrixWorld);
        const n = h.face.normal.clone().applyMatrix3(nm).normalize().transformDirection(inv);
        // normal toward the eye, the drop sits a few millimetres inside the glass
        const toEye = new THREE.Vector3(...this.spec.eye).sub(p);
        if (n.dot(toEye) < 0) n.negate();
        p.addScaledVector(n, 0.006);
        this.grid[j * (nA + 1) + i] = { p, n };
        count++;
      }
    }
    if (!count) return;
    const geo = new THREE.PlaneGeometry(1, 1);
    const mat = new THREE.MeshBasicMaterial({ color: '#d6e4ef', transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
    this.mesh = new THREE.InstancedMesh(geo, mat, MAX);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    root.add(this.mesh);
    if (parts.glassAt) this.buildWipers();
  }

  cell(i, j) {
    const a = Math.round(i), b = Math.round(j);
    if (a < 0 || b < 0 || a > this.nA || b > this.nE) return null;
    return this.grid[b * (this.nA + 1) + a];
  }

  /** two wipers (airliners) at the bottom of the left and right windscreen */
  buildWipers() {
    const ia = Math.round((-14 - AZ[0]) / 2); // a little outboard of straight ahead (left seat)
    let base = null, bj = 0;
    for (let j = 0; j <= this.nE && !base; j++) { const c = this.cell(ia, j); if (c) { base = c; bj = j; } }
    if (!base) return;
    const up = this.cell(ia, bj + 4);
    if (!up) return;
    const L = Math.min(0.75, up.p.distanceTo(base.p) * 2);
    const mat = new THREE.MeshLambertMaterial({ color: '#1c1e21' });
    for (const side of [1, -1]) {
      const P = base.p.clone(); P.x *= side;
      const U = up.p.clone(); U.x *= side;
      const N = base.n.clone(); N.x *= side;
      const Y = U.sub(P).normalize();
      const X = new THREE.Vector3().crossVectors(Y, N).normalize();
      Y.crossVectors(N, X).normalize();
      const g = new THREE.Group();
      g.position.copy(P).addScaledVector(N, 0.01);
      g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, N));
      const arm = new THREE.Group();
      g.add(arm);
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.018, L, 0.012), mat);
      blade.position.y = L / 2;
      arm.add(blade);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.03, 8).rotateX(Math.PI / 2), mat);
      arm.add(hub);
      this.root.add(g);
      this.wipers.push({ g, arm, side, P: P.clone(), X, Y, L });
    }
  }

  /**
   * amount: 0..1 rain on the glass (0 = dry), ias in kt; visible only in the
   * cockpit view
   */
  update(dt, amount, ias, visible, snow = false) {
    if (!this.built) { if (amount <= 0) return; this.build(); }
    if (!this.mesh) return;
    this.mesh.visible = visible;
    for (const w of this.wipers) w.g.visible = visible;
    const wiping = !!this.wipers.length && amount > 0.05;
    // wipers: sweep while it rains, park when it stops
    // parked lying along the bottom of the glass (pointing inboard), sweeping up to near vertical
    const TWO = Math.PI * 2;
    if (wiping) this.wipe += dt * 2.6;
    else if (this.wipe > 0) { const nx = this.wipe + dt * 2.6; this.wipe = Math.floor(nx / TWO) > Math.floor(this.wipe / TWO) ? 0 : nx; }
    for (const w of this.wipers) {
      w.prev = w.arm.rotation.z;
      w.arm.rotation.z = -w.side * (1.5 - 1.3 * (1 - Math.cos(this.wipe)) * 0.5);
    }
    // new drops
    const rate = amount * (snow ? 40 : 110) * (1 + Math.min(1.5, ias / 120));
    this._acc = (this._acc || 0) + rate * dt;
    while (this._acc >= 1 && this.drops.length < MAX) {
      this._acc -= 1;
      const i = Math.random() * this.nA, j = Math.random() * this.nE;
      if (!this.cell(i, j)) continue;
      this.drops.push({ i, j, size: (snow ? 0.008 : 0.004) + Math.random() * (snow ? 0.006 : 0.005), age: 0, life: 2 + Math.random() * 5, slide: Math.random() });
    }
    if (this._acc > 1) this._acc = 0;
    // airflow: drops run up (and spread) over the glass when fast; slide down when slow
    const up = ias > 35 ? Math.min(14, (ias - 35) / 7) : -0.25 * Math.random();
    let n = 0;
    for (const d of this.drops) {
      d.age += dt;
      d.j += up * dt * (0.6 + d.slide);
      d.i += (d.i - this.nA / 2) * 0.04 * dt * Math.max(0, up);
      const c = this.cell(d.i, d.j);
      if (!c || d.age > d.life * (ias > 60 ? 0.5 : 1)) { d.dead = true; continue; }
      // wiped away?
      for (const w of this.wipers) {
        _p.copy(c.p).sub(w.P);
        const r = _p.length();
        if (r > w.L * 1.05) continue;
        const a = Math.atan2(-_p.dot(w.X), _p.dot(w.Y));
        const a1 = w.arm.rotation.z, a0 = w.prev ?? a1;
        if (a1 !== a0 && a >= Math.min(a0, a1) - 0.05 && a <= Math.max(a0, a1) + 0.05) d.dead = true;
      }
      if (d.dead) continue;
      // oriented quad: x along the glass rows, y up the glass, z = normal; streaks when fast
      const c2 = this.cell(d.i, d.j + 1) || c;
      _y.copy(c2.p).sub(c.p); if (_y.lengthSq() < 1e-8) _y.set(0, 1, 0);
      _y.normalize();
      _z.copy(c.n);
      _x.crossVectors(_y, _z).normalize();
      _y.crossVectors(_z, _x);
      const stretch = 1 + Math.min(4, Math.max(0, up) * 0.35);
      _m.makeBasis(_x, _y, _z);
      _q.setFromRotationMatrix(_m);
      _s.set(d.size * (snow ? 1 : stretch > 1.5 ? 0.45 : 0.85), d.size * (snow ? 1 : stretch), 1);
      _m.compose(c.p, _q, _s);
      this.mesh.setMatrixAt(n++, _m);
      if (n >= MAX) break;
    }
    this.drops = this.drops.filter((d) => !d.dead);
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.material.color.set(snow ? '#f4f7fa' : '#d6e4ef');
    this.mesh.material.opacity = snow ? 0.85 : 0.5;
  }

  clear() { this.drops = []; if (this.mesh) this.mesh.count = 0; }
}
