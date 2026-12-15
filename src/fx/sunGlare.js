// Sun glare: a soft bloom around the sun and a few lens ghosts on the line
// through the screen centre, plus a faint warm veil when looking straight
// into it. Blocked by terrain, clouds / fog and the aircraft's own frame
// (raycast, so the cockpit roof and pillars shade the sun).
import * as THREE from 'three';
import { smoothstep, clamp } from '../util/noise.js';

function radialTex(stops, size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function hexTex(size = 128) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.translate(size / 2, size / 2);
  g.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * size * 0.45, Math.sin(a) * size * 0.45);
  }
  g.closePath();
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.fill();
  g.lineWidth = size * 0.05;
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const _v = new THREE.Vector3();
const _cam = new THREE.Vector3();
const _q = new THREE.Quaternion();

export class SunGlare {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.renderOrder = 999;
    this.group.frustumCulled = false;
    scene.add(this.group);
    const glow = radialTex([[0, 'rgba(255,255,255,1)'], [0.08, 'rgba(255,250,235,0.9)'], [0.25, 'rgba(255,230,190,0.35)'], [0.6, 'rgba(255,210,160,0.08)'], [1, 'rgba(255,200,150,0)']]);
    const ring = radialTex([[0, 'rgba(255,255,255,0)'], [0.62, 'rgba(255,255,255,0)'], [0.75, 'rgba(255,255,255,0.6)'], [0.85, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]);
    const soft = radialTex([[0, 'rgba(255,255,255,0.8)'], [0.5, 'rgba(255,255,255,0.25)'], [1, 'rgba(255,255,255,0)']]);
    const hex = hexTex();
    this.textures = [glow, ring, soft, hex];
    // [texture, size (fraction of screen height), position along sun->centre->beyond (0 = sun), colour, strength]
    const defs = [
      [glow, 0.8, 0, '#fff3dc', 0.6],
      [soft, 0.16, 0.45, '#7fd3ff', 0.18],
      [hex, 0.07, 0.75, '#9fff9a', 0.16],
      [hex, 0.11, 1.15, '#ffd27a', 0.14],
      [ring, 0.36, 1.45, '#c99bff', 0.12],
      [soft, 0.05, 1.7, '#ff9a7a', 0.2],
      [hex, 0.16, 2.0, '#88b8ff', 0.1],
    ];
    this.elements = defs.map(([map, size, along, col, k]) => {
      const mat = new THREE.SpriteMaterial({ map, color: col, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, fog: false, toneMapped: false });
      const s = new THREE.Sprite(mat);
      s.renderOrder = 999;
      s.frustumCulled = false;
      this.group.add(s);
      return { s, size, along, k, base: new THREE.Color(col) };
    });
    // veiling glare over the whole view when looking into the sun
    this.veil = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: '#fff1d6', blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true, fog: false, toneMapped: false }));
    this.veil.renderOrder = 999;
    this.veil.frustumCulled = false;
    this.group.add(this.veil);
    this.vis = 0;      // smoothed visibility 0..1
    this.blocked = 0;  // last occlusion test result
    this.testT = 0;
    this.ray = new THREE.Raycaster();
    this.ray.far = 80;
    this.group.visible = false;
  }

  /** occlusion by the aircraft itself (cockpit frame, wings), ignores glass */
  frameBlocks(model, origin, dir) {
    if (!model) return false;
    this.ray.set(origin, dir);
    const hits = this.ray.intersectObject(model, true);
    for (const h of hits) {
      const o = h.object, m = o.material;
      if (!o.visible || !m || Array.isArray(m)) continue;
      if (m.transparent && m.opacity < 0.6) continue; // glass, discs, rain
      if (o.isSprite || o.isPoints || o.isLine) continue;
      let vis = true;
      for (let p = o; p; p = p.parent) if (!p.visible) { vis = false; break; }
      if (vis) return true;
    }
    return false;
  }

  update(dt, camera, world, model) {
    const env = world && world.env;
    const s = env && env._s;
    if (!s) { this.group.visible = false; return; }
    const sun = s.sunDir;
    camera.updateWorldMatrix(true, false); // matrices are otherwise a frame old
    camera.getWorldPosition(_cam);
    // sky conditions: sun up, not overcast, not in fog / cloud
    let target = smoothstep(-0.02, 0.05, sun.y) * clamp((s.sunGlow - 0.35) / 0.6, 0, 1) * smoothstep(2500, 9000, s.fogFar);
    // in front of the camera and on (or near) the screen
    _v.copy(sun).multiplyScalar(1000).add(_cam).project(camera);
    const inFront = _v.z < 1;
    const ndcX = _v.x, ndcY = _v.y;
    const edge = Math.max(Math.abs(ndcX), Math.abs(ndcY));
    target *= inFront ? 1 - smoothstep(1.0, 1.35, edge) : 0;
    // occlusion (terrain + own aircraft), tested ten times a second
    this.testT -= dt;
    if (target > 0.001 && this.testT <= 0) {
      this.testT = 0.1;
      let hit = false;
      const T = world.terrain;
      if (T && sun.y < 0.5) {
        for (const d of [150, 400, 900, 1800, 3200, 5200, 8000, 12000]) {
          const x = _cam.x + sun.x * d, y = _cam.y + sun.y * d, z = _cam.z + sun.z * d;
          if (T.heightAt(x, z) > y) { hit = true; break; }
        }
      }
      if (!hit && model) { model.updateMatrixWorld(true); hit = this.frameBlocks(model, _cam, sun); }
      this.blocked = hit ? 1 : 0;
    }
    if (target <= 0.001) this.blocked = 0;
    target *= 1 - this.blocked;
    const rate = target > this.vis ? 8 : 5;
    this.vis += clamp(target - this.vis, -rate * dt, rate * dt);
    if (this.vis < 0.004) { this.group.visible = false; return; }
    this.group.visible = true;

    // place sprites on a plane 1 unit in front of the camera
    this.group.position.copy(_cam);
    this.group.quaternion.copy(camera.getWorldQuaternion(_q));
    const th = Math.tan((camera.fov * Math.PI) / 360);
    const tw = th * camera.aspect;
    const warm = s.sunColor;
    const center = 1 - Math.min(1, Math.hypot(ndcX, ndcY * 0.8));
    for (const e of this.elements) {
      const f = 1 - e.along; // along=0 at the sun, 1 at centre, >1 beyond
      const x = ndcX * f * tw, y = ndcY * f * th;
      e.s.position.set(x, y, -1);
      const sz = e.size * 2 * th * (e.along === 0 ? 0.8 + 0.5 * center : 1);
      e.s.scale.set(sz, sz, 1);
      e.s.material.color.copy(e.base).multiply(warm).multiplyScalar(e.k * this.vis * (e.along === 0 ? 1 : 0.6 + 0.8 * center));
    }
    // the veil covers the screen, strongest with the sun near the centre
    this.veil.position.set(0, 0, -1);
    this.veil.scale.set(tw * 4.5, tw * 4.5, 1);
    this.veil.material.color.set('#fff1d6').multiply(warm).multiplyScalar(0.14 * this.vis * center * center);
  }

  dispose() {
    this.group.parent && this.group.parent.remove(this.group);
    for (const t of this.textures) t.dispose();
    for (const e of this.elements) e.s.material.dispose();
    this.veil.material.dispose();
  }
}
