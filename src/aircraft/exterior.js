// Things only seen from outside (third-person view): a low-poly pilot figure
// and navigation lights / strobes. Everything is opaque (no z-fighting).
import * as THREE from 'three';
import { add, box, beam } from './modelkit.js';

/** seated pilot; origin = the aircraft's eye point */
export function buildPilot(spec) {
  const o = spec.pilot || {};
  const suit = o.suit || '#3f6fa8', skin = '#e0b48f', helmet = o.helmet || '#3a2a20';
  const g = new THREE.Group();
  g.position.set(...spec.eye);
  // head turns a little with the controls (looks into the turn)
  const head = new THREE.Group();
  head.position.set(0, -0.06, 0.06);
  g.add(head);
  add(head, new THREE.IcosahedronGeometry(0.105, 1), skin, 0, 0.04, 0);
  // hair / headset or flight helmet covers the back and top of the head
  add(head, new THREE.IcosahedronGeometry(0.118, 1).translate(0, 0.07, 0.03).scale(1, 0.85, 1), helmet);
  if (o.visor) add(head, new THREE.BoxGeometry(0.17, 0.07, 0.06), o.visor, 0, 0.06, -0.09);
  else for (const s of [-1, 1]) add(head, new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8).rotateZ(Math.PI / 2), '#1d1d1d', s * 0.11, 0.03, 0.01);
  // neck, torso, shoulders
  box(g, 0.08, 0.1, 0.08, skin, 0, -0.17, 0.08);
  box(g, 0.38, 0.5, 0.24, suit, 0, -0.45, 0.14);
  // seated legs: thighs forward, shins down
  for (const s of [-1, 1]) {
    box(g, 0.14, 0.14, 0.44, suit, s * 0.1, -0.72, -0.1);
    box(g, 0.12, 0.4, 0.12, suit, s * 0.1, -0.92, -0.32);
    box(g, 0.12, 0.08, 0.2, '#2a2a2a', s * 0.1, -1.1, -0.36);
    // arms reach forward to the controls
    beam(g, [s * 0.22, -0.28, 0.12], [s * 0.24, -0.52, -0.08], 0.09, 0.09, suit);
    beam(g, [s * 0.24, -0.52, -0.08], [s * 0.15, -0.48, -0.34], 0.08, 0.08, suit);
    add(g, new THREE.IcosahedronGeometry(0.045, 0), o.gloves || skin, s * 0.14, -0.48, -0.37);
  }
  g.userData.head = head;
  g.visible = false;
  return g;
}

const lightMats = {};
function lightMat(color) {
  return lightMats[color] || (lightMats[color] = new THREE.MeshBasicMaterial({ color, fog: false }));
}

/**
 * Position lights from spec.lights: { left, right, tail, beacon, strobes }.
 * Each entry is [x,y,z] in model space; `tail` may sit on the rudder
 * (parent: 'rudder'). Returns an update(dt) that blinks strobes/beacon.
 */
export function buildLights(spec, root, parts) {
  const L = spec.lights;
  if (!L) return () => {};
  const geo = new THREE.OctahedronGeometry(0.055, 0);
  const put = (pos, color, parent = root, size = 1) => {
    const m = new THREE.Mesh(geo, lightMat(color));
    m.position.set(...pos);
    m.scale.setScalar(size);
    parent.add(m);
    return m;
  };
  put(L.left, '#ff2a2a');
  put(L.right, '#2aff5a');
  if (L.tail) put(L.tail, '#ffffff', L.tailOnRudder ? parts.rudder : root);
  const strobes = [];
  if (L.strobes !== false) {
    // white strobes next to the wing-tip lights, a little aft
    for (const p of [L.left, L.right]) strobes.push(put([p[0], p[1], p[2] + 0.12], '#ffffff', root, 0.9));
  }
  const beacon = L.beacon ? put(L.beacon, '#ff3020', root, 1.2) : null;
  let t = 0;
  for (const s of strobes) s.visible = false;
  return (dt) => {
    t += dt;
    const ph = t % 1.1;
    const on = ph < 0.06 || (ph > 0.16 && ph < 0.22);
    for (const s of strobes) s.visible = on;
    if (beacon) beacon.visible = (t % 1.4) < 0.35;
  };
}
