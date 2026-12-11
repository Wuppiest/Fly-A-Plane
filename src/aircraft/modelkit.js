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

