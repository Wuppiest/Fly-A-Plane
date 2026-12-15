// Collision obstacles: trees, buildings, wind turbines, towers, hangars,
// parked aircraft ... as simple primitives in spatial grids. Every scenery
// chunk, airport and the landmark set is one layer with its own frame
// (airports are rotated to their runway heading), so a layer is dropped
// together with the scenery it belongs to.
//
// Primitives (in the layer frame, y up):
//   box    x, z, y0, y1, hx, hz, c, s   (yaw: c = cos, s = sin)
//   cyl    x, z, y0, y1, r
//   cone   x, z, y0, y1, r              (radius r at y0, 0 at y1)
//   sphere x, y, z, r
//   ring   x, z, y0, y1, r, w           (open cylinder wall of thickness w)
//   disc   x, y, z, r, nx, nz, w        (vertical disc, e.g. a turbine rotor)
// soft: canopies (they slow the aircraft and break, but do not stop it)
import * as THREE from 'three';

const CELL = 50;

export class ObstacleLayer {
  constructor(name, frame = null) {
    this.name = name;
    this.map = new Map();
    this.list = [];
    // frame: { x, z, y, rot } - layer coordinates = world rotated by -rot about y
    this.f = frame ? { x: frame.x, z: frame.z, y: frame.y || 0, c: Math.cos(frame.rot || 0), s: Math.sin(frame.rot || 0) } : null;
    this.x0 = Infinity; this.z0 = Infinity; this.x1 = -Infinity; this.z1 = -Infinity; // world bounds
  }

  add(o) {
    const r = o.type === 'box' ? Math.hypot(o.hx, o.hz) : o.r + (o.w || 0);
    o.br = r;
    const i0 = Math.floor((o.x - r) / CELL), i1 = Math.floor((o.x + r) / CELL);
    const j0 = Math.floor((o.z - r) / CELL), j1 = Math.floor((o.z + r) / CELL);
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const k = i * 100003 + j;
        let a = this.map.get(k);
        if (!a) { a = []; this.map.set(k, a); }
        a.push(o);
      }
    }
    this.list.push(o);
    // world bounds (conservative for rotated frames)
    let wx = o.x, wz = o.z;
    if (this.f) { const w = this.toWorldXZ(o.x, o.z); wx = w[0]; wz = w[1]; }
    this.x0 = Math.min(this.x0, wx - r); this.x1 = Math.max(this.x1, wx + r);
    this.z0 = Math.min(this.z0, wz - r); this.z1 = Math.max(this.z1, wz + r);
    return o;
  }

  // layer frame <-> world (rotation about y like three.js rotation.y = rot)
  toLocal(x, y, z, out) {
    const f = this.f;
    if (!f) { out.x = x; out.y = y; out.z = z; return out; }
    const dx = x - f.x, dz = z - f.z;
    out.x = dx * f.c - dz * f.s; out.z = dx * f.s + dz * f.c; out.y = y - f.y;
    return out;
  }
  dirToWorld(v) {
    const f = this.f;
    if (!f) return v;
    const x = v.x * f.c + v.z * f.s, z = -v.x * f.s + v.z * f.c;
    v.x = x; v.z = z;
    return v;
  }
  toWorldXZ(lx, lz) {
    const f = this.f;
    return [f.x + lx * f.c + lz * f.s, f.z - lx * f.s + lz * f.c];
  }

  /** obstacles whose cells touch the circle (layer coordinates) */
  near(x, z, R, out, stamp) {
    const i0 = Math.floor((x - R) / CELL), i1 = Math.floor((x + R) / CELL);
    const j0 = Math.floor((z - R) / CELL), j1 = Math.floor((z + R) / CELL);
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) {
        const a = this.map.get(i * 100003 + j);
        if (!a) continue;
        for (const o of a) {
          if (o._stamp === stamp || o.broken || (o.tree && o.tree.down)) continue;
          o._stamp = stamp;
          out.push(o);
        }
      }
    }
  }
}

const _l = new THREE.Vector3();

export class Obstacles {
  constructor() {
    this.layers = new Set();
    this.stamp = 0;
    this.cand = []; // [layer, obstacle] pairs of the last gather
  }
  addLayer(layer) { if (layer && layer.list.length) this.layers.add(layer); return layer; }
  removeLayer(layer) { if (layer) this.layers.delete(layer); }

  /** collect candidates around a world point (call once per physics step) */
  gather(x, y, z, R) {
    this.stamp++;
    const cand = this.cand;
    cand.length = 0;
    const tmp = [];
    for (const L of this.layers) {
      if (x < L.x0 - R || x > L.x1 + R || z < L.z0 - R || z > L.z1 + R) continue;
      L.toLocal(x, y, z, _l);
      tmp.length = 0;
      L.near(_l.x, _l.z, R, tmp, this.stamp);
      for (const o of tmp) {
        if (o.y1 !== undefined && (_l.y - R > o.y1 || _l.y + R < o.y0)) continue;
        cand.push(L, o);
      }
    }
    return cand.length / 2;
  }

  /**
   * test a world point against the gathered candidates.
   * Returns the deepest hit { o, layer, depth, n (world normal) } or null.
   */
  test(x, y, z, res) {
    const cand = this.cand;
    let best = null;
    for (let k = 0; k < cand.length; k += 2) {
      const L = cand[k], o = cand[k + 1];
      if (o.broken || (o.tree && o.tree.down)) continue;
      L.toLocal(x, y, z, _l);
      const d = penetrate(o, _l.x, _l.y, _l.z, res.tmpN);
      if (d > 0 && (!best || d > res.depth)) {
        best = o;
        res.depth = d; res.o = o; res.layer = L;
        res.n.copy(res.tmpN);
      }
    }
    if (!best) return null;
    res.layer.dirToWorld(res.n);
    return res;
  }
}

/** penetration depth (> 0 inside) and outward normal of a point in an obstacle */
function penetrate(o, x, y, z, n) {
  switch (o.type) {
    case 'box': {
      if (y < o.y0 || y > o.y1) return 0;
      const dx = x - o.x, dz = z - o.z;
      const lx = dx * o.c - dz * o.s, lz = dx * o.s + dz * o.c;
      const px = o.hx - Math.abs(lx), pz = o.hz - Math.abs(lz), py = o.y1 - y;
      if (px <= 0 || pz <= 0) return 0;
      if (py < px && py < pz) { n.set(0, 1, 0); return py; }
      if (px < pz) { const sx = Math.sign(lx) || 1; n.set(sx * o.c, 0, -sx * o.s); return px; }
      const sz = Math.sign(lz) || 1; n.set(sz * o.s, 0, sz * o.c); return pz;
    }
    case 'cyl': case 'cone': {
      if (y < o.y0 || y > o.y1) return 0;
      const r = o.type === 'cone' ? o.r * (o.y1 - y) / (o.y1 - o.y0) : o.r;
      const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz);
      if (d >= r) return 0;
      const top = o.y1 - y;
      if (o.type === 'cyl' && top < r - d) { n.set(0, 1, 0); return top; }
      if (d < 1e-6) n.set(1, 0, 0); else n.set(dx / d, 0, dz / d);
      return r - d;
    }
    case 'sphere': {
      const dx = x - o.x, dy = y - o.y, dz = z - o.z, d = Math.hypot(dx, dy, dz);
      if (d >= o.r) return 0;
      if (d < 1e-6) n.set(0, 1, 0); else n.set(dx / d, dy / d, dz / d);
      return o.r - d;
    }
    case 'ring': {
      if (y < o.y0 || y > o.y1) return 0;
      const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz);
      const p = o.w / 2 - Math.abs(d - (o.r - o.w / 2));
      if (p <= 0) return 0;
      const s = d > o.r - o.w / 2 ? 1 : -1;
      if (d < 1e-6) n.set(1, 0, 0); else n.set((s * dx) / d, 0, (s * dz) / d);
      return p;
    }
    case 'disc': {
      const dx = x - o.x, dy = y - o.y, dz = z - o.z;
      const a = dx * o.nx + dz * o.nz;
      if (Math.abs(a) > o.w / 2) return 0;
      const rx = dx - a * o.nx, rz = dz - a * o.nz;
      if (rx * rx + dy * dy + rz * rz > o.r * o.r) return 0;
      const s = a >= 0 ? 1 : -1;
      n.set(s * o.nx, 0, s * o.nz);
      return o.w / 2 - Math.abs(a) + 0.01;
    }
    default: return 0;
  }
}

/**
 * Record the pieces a Merger receives as box / ring obstacles (their bounding
 * boxes in the merger's frame). Returns a function that stops recording.
 * filter(geo, color) -> false skips a piece.
 */
export function recordMerger(mg, layer, opts = {}) {
  const { minH = 1.5, minTop = 1, filter = null } = opts;
  const add = mg.add;
  const bb = new THREE.Box3();
  mg.add = function (geo, color, matrix) {
    const params = geo.parameters;
    const type = geo.type;
    const res = add.call(this, geo, color, matrix);
    if (filter && filter(geo, color, type) === false) return res;
    const g = this.parts[this.parts.length - 1];
    g.computeBoundingBox();
    bb.copy(g.boundingBox);
    const sx = bb.max.x - bb.min.x, sy = bb.max.y - bb.min.y, sz = bb.max.z - bb.min.z;
    if (Math.max(sx, sy, sz) < minH || bb.max.y < minTop) return res;
    const kind = opts.kind || 'Gebäude', hard = opts.hard ?? 1;
    const x = (bb.min.x + bb.max.x) / 2, z = (bb.min.z + bb.max.z) / 2;
    if (type === 'CylinderGeometry' && params && params.openEnded && Math.max(params.radiusTop, params.radiusBottom) > 20) {
      layer.add({ type: 'ring', x, z, y0: bb.min.y, y1: bb.max.y, r: Math.max(sx, sz) / 2, w: 6, hard, kind });
    } else {
      layer.add({ type: 'box', x, z, y0: bb.min.y, y1: bb.max.y, hx: Math.max(0.3, sx / 2), hz: Math.max(0.3, sz / 2), c: 1, s: 0, hard, kind });
    }
    return res;
  };
  return () => { mg.add = add; };
}
