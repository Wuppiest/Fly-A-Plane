import * as THREE from 'three';

export const TIME_PRESETS = {
  morning: {
    label: 'Morgen', sunAz: 110, sunEl: 13,
    top: '#78a9e0', horizon: '#f3dcc6', sun: '#ffd6a6', sunI: 2.3,
    hemiSky: '#cfe0f2', hemiGround: '#b8b2a4', hemiI: 1.5, water: '#4d9cc4',
  },
  noon: {
    label: 'Mittag', sunAz: 165, sunEl: 55,
    top: '#4a93dc', horizon: '#cbe5f6', sun: '#fff4e2', sunI: 2.5,
    hemiSky: '#d8eafb', hemiGround: '#b3b4ad', hemiI: 1.45, water: '#3d9ac6',
  },
  evening: {
    label: 'Abend', sunAz: 255, sunEl: 8,
    top: '#5867aa', horizon: '#ffb98c', sun: '#ffaa66', sunI: 2.2,
    hemiSky: '#b9abd2', hemiGround: '#a88d7c', hemiI: 1.45, water: '#5a86b4',
  },
};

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
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
  if (h < 0.0) col = mix(horizonColor, horizonColor * 0.92, clamp(-h * 4.0, 0.0, 1.0));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunColor * (pow(s, 900.0) * 1.6 + pow(s, 12.0) * 0.22 + pow(s, 3.0) * 0.06);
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
    this.sunDir = new THREE.Vector3();
    scene.fog = new THREE.Fog('#cbe5f6', 2500, 26000);
    this.preset = null;
  }

  apply(name, visibility = 1) {
    const p = TIME_PRESETS[name] || TIME_PRESETS.noon;
    this.preset = p;
    const az = THREE.MathUtils.degToRad(p.sunAz), el = THREE.MathUtils.degToRad(p.sunEl);
    this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
    this.uniforms.topColor.value.set(p.top);
    this.uniforms.horizonColor.value.set(p.horizon);
    this.uniforms.sunColor.value.set(p.sun);
    this.uniforms.sunDir.value.copy(this.sunDir);
    this.sun.color.set(p.sun);
    this.sun.intensity = p.sunI;
    this.hemi.color.set(p.hemiSky);
    this.hemi.groundColor.set(p.hemiGround);
    this.hemi.intensity = p.hemiI;
    this.scene.fog.color.set(p.horizon);
    this.scene.fog.near = 2500 * visibility;
    this.scene.fog.far = 26000 * visibility;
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
