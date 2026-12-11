// Geometry helpers for the low-poly look.
// Rule of thumb used everywhere in this project to avoid z-fighting:
// no two visible faces may lie in the same plane. Parts either abut exactly
// (touching faces point in opposite directions and are hidden) or are offset
// by at least a few millimetres (cockpit) / centimetres (world).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _c = new THREE.Color();

export function lambert(color, opts = {}) {
  return new THREE.MeshLambertMaterial({ color, flatShading: true, ...opts });
}

/** Converts to non-indexed, strips uv, paints a flat vertex color. */
export function paint(geo, color) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.uv1) g.deleteAttribute('uv1');
  if (!g.attributes.normal) g.computeVertexNormals();
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  _c.set(color);
  for (let i = 0; i < n; i++) { col[i * 3] = _c.r; col[i * 3 + 1] = _c.g; col[i * 3 + 2] = _c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

/** Paints faces depending on their normal (e.g. interior vs exterior side of a wall). */
export function paintByNormal(geo, fn) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  if (g.attributes.uv) g.deleteAttribute('uv');
  if (g.attributes.uv1) g.deleteAttribute('uv1');
  const pos = g.attributes.position;
  const n = pos.count;
  const col = new Float32Array(n * 3);
  const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1); c.fromBufferAttribute(pos, i + 2);
    centroid.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    v.crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize();
    _c.set(fn(v, centroid));
    for (let k = 0; k < 3; k++) { col[(i + k) * 3] = _c.r; col[(i + k) * 3 + 1] = _c.g; col[(i + k) * 3 + 2] = _c.b; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();

export function makeMatrix(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _p.set(x, y, z);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

/** Collects many coloured primitives and merges them into one draw call. */
export class Merger {
  constructor() { this.parts = []; }
  add(geo, color, matrix) {
    const g = color === null ? geo : paint(geo, color);
    if (matrix) g.applyMatrix4(matrix);
    this.parts.push(g);
    return this;
  }
  addAt(geo, color, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    return this.add(geo, color, makeMatrix(x, y, z, rx, ry, rz, sx, sy, sz));
  }
  /** box with its min corner semantics avoided: centred at x,y,z */
  box(w, h, d, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.addAt(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
  }
  geometry() {
    if (!this.parts.length) return null;
    const merged = mergeGeometries(this.parts, false);
    this.parts.forEach((p) => p.dispose());
    this.parts = [];
    return merged;
  }
  mesh(material) {
    const g = this.geometry();
    if (!g) return new THREE.Group();
    const m = new THREE.Mesh(g, material);
    return m;
  }
}

/** Beam (box) between two points. */
export function beamMatrix(a, b, up = new THREE.Vector3(0, 1, 0)) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  dir.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  return { matrix: new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)), len };
}

/** Bakes a whole group (with plain coloured materials) into a single vertex-coloured mesh. */
export function bakeGroup(group, material) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const merger = new Merger();
  group.traverse((o) => {
    if (!o.isMesh || o.userData.noBake) return;
    let skip = false;
    let p = o.parent;
    while (p) { if (p.userData.noBake) skip = true; p = p.parent; }
    if (skip) return;
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    if (mat.transparent) return;
    const g = o.geometry.clone();
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    if (g.attributes.color) {
      let gg = g.index ? g.toNonIndexed() : g;
      if (gg.attributes.uv) gg.deleteAttribute('uv');
      if (!gg.attributes.normal) gg.computeVertexNormals();
      gg.applyMatrix4(m);
      merger.parts.push(gg);
    } else {
      merger.add(g, mat.color.getHex(), m);
    }
  });
  return merger.mesh(material);
}

export function canvasTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
