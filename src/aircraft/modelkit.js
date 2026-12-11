// Shared low-poly modelling helpers for aircraft (flat-shaded Lambert).
// Model frame: +X right, +Y up, -Z forward, origin = centre of gravity.
import * as THREE from 'three';
import { beamMatrix } from '../util/geo.js';

const matCache = new Map();
export function mat(color) {
  if (!matCache.has(color)) matCache.set(color, new THREE.MeshLambertMaterial({ color, flatShading: true }));
  return matCache.get(color);
}
export const vcMat = new THREE.MeshLambertMaterial({ color: '#ffffff', vertexColors: true, flatShading: true });

export function add(parent, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color) : color);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
export function box(parent, w, h, d, color, x, y, z, rx = 0, ry = 0, rz = 0) {
  return add(parent, new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
}
export function beam(parent, a, b, w, d, color) {
  const { matrix, len } = beamMatrix(new THREE.Vector3(...a), new THREE.Vector3(...b));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), typeof color === 'string' ? mat(color) : color);
  m.applyMatrix4(matrix);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
/** hexahedron between two axis-aligned rectangles at z0 and z1 */
export function frustum(r0, r1) {
  // r = {z, x0, x1, y0, y1}
  const v = [
    [r0.x0, r0.y0, r0.z], [r0.x1, r0.y0, r0.z], [r0.x1, r0.y1, r0.z], [r0.x0, r0.y1, r0.z],
    [r1.x0, r1.y0, r1.z], [r1.x1, r1.y0, r1.z], [r1.x1, r1.y1, r1.z], [r1.x0, r1.y1, r1.z],
  ];
  // r0 is the rear (larger z), r1 the front: faces wound outward
  const quads = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]];
  const pos = [];
  for (const [a, b, c, d] of quads) pos.push(...v[a], ...v[b], ...v[c], ...v[a], ...v[c], ...v[d]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
/** shape given in (z, y) pairs, extruded along +x by `depth` starting at x0 */
export function sideExtrude(points, depth, holes = []) {
  const toShapePts = (pts) => pts.map(([z, y]) => new THREE.Vector2(-z, y));
  const shape = new THREE.Shape(toShapePts(points));
  for (const h of holes) shape.holes.push(new THREE.Path(toShapePts(h)));
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  g.rotateY(Math.PI / 2); // shape X(-z) -> world z, extrusion -> +x
  return g;
}


const _v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
const _e1 = new THREE.Vector3(), _e2 = new THREE.Vector3(), _n = new THREE.Vector3(), _ctr = new THREE.Vector3(), _in = new THREE.Vector3();
function ringCentroid(r) {
  const c = new THREE.Vector3();
  for (const p of r) { c.x += p[0]; c.y += p[1]; c.z += p[2]; }
  return c.divideScalar(r.length);
}
/** push triangle a,b,c wound so its normal points away from `inside` */
function pushTri(pos, a, b, c, inside) {
  _v[0].set(...a); _v[1].set(...b); _v[2].set(...c);
  _e1.subVectors(_v[1], _v[0]); _e2.subVectors(_v[2], _v[0]);
  _n.crossVectors(_e1, _e2);
  if (_n.lengthSq() < 1e-14) return; // degenerate
  _ctr.copy(_v[0]).add(_v[1]).add(_v[2]).divideScalar(3);
  if (_n.dot(_ctr.sub(inside)) < 0) pos.push(...a, ...c, ...b);
  else pos.push(...a, ...b, ...c);
}
/**
 * Skin through a list of rings ([x,y,z] points, same count each), faceted.
 * closed: last point connects back to the first (else an open strip, e.g. a U).
 * Faces are oriented outward from the rings' centroids, so convex sections
 * never end up inside out.
 */
export function loft(rings, { closed = true, capStart = false, capEnd = false } = {}) {
  const pos = [];
  const cents = rings.map(ringCentroid);
  for (let i = 0; i < rings.length - 1; i++) {
    const r0 = rings[i], r1 = rings[i + 1], c0 = cents[i], c1 = cents[i + 1];
    const n = r0.length;
    const segs = closed ? n : n - 1;
    for (let j = 0; j < segs; j++) {
      const k = (j + 1) % n;
      // inside point weighted like the triangle's vertices (2 on one ring, 1 on the other)
      pushTri(pos, r0[j], r0[k], r1[k], _in.copy(c0).multiplyScalar(2 / 3).addScaledVector(c1, 1 / 3));
      pushTri(pos, r0[j], r1[k], r1[j], _in.copy(c0).multiplyScalar(1 / 3).addScaledVector(c1, 2 / 3));
    }
  }
  const cap = (r, c, other) => {
    // fan; "inside" lies behind the cap, towards the neighbouring ring
    const inside = c.clone().addScaledVector(other.clone().sub(c), 0.5);
    const cc = [c.x, c.y, c.z];
    for (let j = 0; j < r.length; j++) {
      const k = (j + 1) % r.length;
      if (!closed && k === 0) break;
      pushTri(pos, cc, r[j], r[k], inside);
    }
  };
  if (capStart) cap(rings[0], cents[0], cents[1]);
  if (capEnd) cap(rings[rings.length - 1], cents[rings.length - 1], cents[rings.length - 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}
/** mirror a right-hand half section (top centre -> bottom centre, x >= 0) into a closed ring at z */
export function ringFromHalf(half, z) {
  const right = half.map(([x, y]) => [x, y, z]);
  const left = half.slice(1, -1).reverse().map(([x, y]) => [-x, y, z]);
  return right.concat(left);
}
/** open U ring (left rim -> bottom -> right rim) from a half section rim -> bottom centre */
export function uRingFromHalf(half, z) {
  const left = half.map(([x, y]) => [-x, y, z]);
  const right = half.slice(0, -1).reverse().map(([x, y]) => [x, y, z]);
  return left.concat(right);
}
// aerofoil-ish profiles as (chord fraction, thickness fraction) around the section
export const PROFILE_DIAMOND = [[0, 0], [0.4, 0.5], [1, 0], [0.4, -0.5]];
export const PROFILE_WEDGE = [[0, 0.5], [1, 0], [0, -0.5]];
/**
 * Lifting surface between a root and a tip station.
 * map(s, c, n) -> [x,y,z] places span position s, chord position c and
 * thickness offset n in the model frame. Stations: { s, le, te, t }.
 */
export function surface(map, root, tip, profile = PROFILE_DIAMOND, caps = [true, true]) {
  const ring = (st) => profile.map(([f, k]) => map(st.s, st.le + (st.te - st.le) * f, k * st.t));
  return loft([ring(root), ring(tip)], { capStart: caps[0], capEnd: caps[1] });
}
/**
 * Mount geometry (built in model coordinates) on a hinge running a -> b.
 * Returns the pivot; pivot.rotation.x deflects the surface about the hinge.
 */
export function hinged(parent, geo, material, a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  const holder = new THREE.Group();
  holder.position.copy(A);
  holder.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), B.clone().sub(A).normalize());
  parent.add(holder);
  const pivot = new THREE.Group();
  holder.add(pivot);
  geo.translate(-A.x, -A.y, -A.z);
  geo.applyQuaternion(holder.quaternion.clone().invert());
  const m = new THREE.Mesh(geo, material);
  m.castShadow = m.receiveShadow = true;
  pivot.add(m);
  return pivot;
}
/**
 * Wheel that can spin: a group at the axle with tyre, hub and a spoke bar
 * (so the rotation is visible from outside). The group's rotation.x rolls it.
 */
export function wheel(parent, r, w, x, y, z, tire, hub, segs = 10) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  add(g, new THREE.CylinderGeometry(r, r, w, segs).rotateZ(Math.PI / 2), tire);
  add(g, new THREE.CylinderGeometry(r * 0.45, r * 0.45, w + 0.01, 8).rotateZ(Math.PI / 2), hub);
  box(g, w + 0.024, r * 1.5, r * 0.22, hub, 0, 0, 0);
  return g;
}
