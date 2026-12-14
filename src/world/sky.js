import * as THREE from 'three';
import { mulberry32 } from '../util/noise.js';

// Sky dome (gradient + sun glow + moon), stars, sun / moon light and fog.
// The Environment decides the colours; the sky only shows them.

const skyVert = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const skyFrag = /* glsl */ `
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 sunColor;
uniform vec3 sunDir;
uniform float sunGlow;
uniform vec3 moonDir;
uniform float moonAlpha;
uniform float flash;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
  if (h < 0.0) col = mix(horizonColor, horizonColor * 0.92, clamp(-h * 4.0, 0.0, 1.0));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * sunGlow * (pow(s, 900.0) * 1.6 + pow(s, 12.0) * 0.22 + pow(s, 3.0) * 0.06);
  float m = dot(d, normalize(moonDir));
  col += vec3(0.85, 0.88, 0.95) * moonAlpha * (smoothstep(0.99955, 0.99975, m) + pow(max(m, 0.0), 60.0) * 0.08);
  col += vec3(0.75, 0.78, 0.9) * flash;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export class Sky {
  constructor(scene) {
    this.scene = scene;
    this.uniforms = {
      topColor: { value: new THREE.Color() },
      horizonColor: { value: new THREE.Color() },
      sunColor: { value: new THREE.Color() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) },
      sunGlow: { value: 1 },
      moonDir: { value: new THREE.Vector3(0, 1, 0) },
      moonAlpha: { value: 0 },
      flash: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), mat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -1000;
    this.dome.name = 'sky';
    scene.add(this.dome);

    // stars: fixed points on the dome, faded in at night
    const rand = mulberry32(77);
    const N = 1800, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const y = 0.04 + rand() * 0.96, a = rand() * Math.PI * 2, r = Math.sqrt(1 - y * y);
      pos.set([Math.cos(a) * r * 950, y * 950, Math.sin(a) * r * 950], i * 3);
      const b = 0.45 + rand() * rand() * 0.55, tint = rand();
      col.set([b * (tint < 0.2 ? 0.8 : 1), b, b * (tint > 0.8 ? 0.8 : 1)], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.starMat = new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, depthTest: false, depthWrite: false, fog: false, transparent: true, opacity: 0 });
    this.stars = new THREE.Points(sg, this.starMat);
    this.stars.frustumCulled = false;
    this.stars.renderOrder = -999;
    this.stars.visible = false;
    this.dome.add(this.stars);

    this.hemi = new THREE.HemisphereLight('#ffffff', '#888866', 1.2);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#ffffff', 2.5);
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -28; sc.right = 28; sc.top = 28; sc.bottom = -28; sc.near = 1; sc.far = 400;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.sunDir = new THREE.Vector3(0, 1, 0); // direction of the light (sun or moon)
    scene.fog = new THREE.Fog('#cbe5f6', 4000, 42000);
  }

  /** apply colours / lights computed by the Environment */
  setState(s) {
    const u = this.uniforms;
    u.topColor.value.copy(s.top);
    u.horizonColor.value.copy(s.horizon);
    u.sunColor.value.copy(s.sunColor);
    u.sunDir.value.copy(s.sunDir);
    u.sunGlow.value = s.sunGlow;
    u.moonDir.value.copy(s.moonDir);
    u.moonAlpha.value = s.moonAlpha;
    u.flash.value = s.flash;
    this.sunDir.copy(s.lightDir);
    this.sun.color.copy(s.lightColor);
    this.sun.intensity = s.lightI;
    this.hemi.color.copy(s.hemiSky);
    this.hemi.groundColor.copy(s.hemiGround);
    this.hemi.intensity = s.hemiI;
    this.scene.fog.color.copy(s.fogColor);
    this.scene.fog.near = s.fogNear;
    this.scene.fog.far = s.fogFar;
    this.starMat.opacity = s.stars;
    this.stars.visible = s.stars > 0.01;
  }

  setShadows(enabled, size = 2048) {
    this.sun.castShadow = enabled;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
  }

  update(camera, focus) {
    this.dome.position.copy(camera.getWorldPosition(new THREE.Vector3()));
    // shadow box follows the aircraft
    this.sun.target.position.copy(focus);
    this.sun.position.copy(focus).addScaledVector(this.sunDir, 200);
  }
}
