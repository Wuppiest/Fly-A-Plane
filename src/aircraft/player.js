import * as THREE from 'three';
import { FlightModel } from './flightModel.js';
import { InstrumentPanel } from './instruments.js';
import { clamp } from '../util/noise.js';

const PHYS_DT = 1 / 240;
const D = Math.PI / 180;

function approach(v, target, rate, dt) {
  const d = target - v;
  const s = rate * dt;
  return Math.abs(d) <= s ? target : v + Math.sign(d) * s;
}

export class PlayerAircraft {
  constructor(scene, world, spec, mapImage) {
    this.spec = spec;
    this.world = world;
    const { root, parts } = spec.build({ interior: true });
    this.model = root;
    this.parts = parts;
    scene.add(root);
    this.fm = new FlightModel(spec, world);
    this.panel = new InstrumentPanel(spec, parts, world, mapImage);
    this.head = new THREE.Object3D();
    this.head.position.set(...spec.eye);
    this.head.rotation.order = 'YXZ';
    root.add(this.head);
    this.look = { yaw: 0, pitch: -9 * D };
    this.acc = 0;
    this.shake = 0;
    this.headOffset = new THREE.Vector3();
    this.propAngle = 0;
    this.input = { elevator: 0, aileron: 0, rudder: 0 };
  }

  /** remove from the scene and free GPU buffers (when switching aircraft) */
  dispose(scene) {
    scene.remove(this.model);
    this.model.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material;
      if (m && m.map) m.map.dispose();
    });
  }

  resetView() { this.look.yaw = 0; this.look.pitch = -9 * D; this.wheelZoom = 0; }

  handleInput(input, dt, settings) {
    const fm = this.fm, c = fm.controls;
    const sens = settings.controlSens || 1;
    const axis = (pos, neg) => (input.key(pos) ? 1 : 0) - (input.key(neg) ? 1 : 0);
    // W = nose down, S = nose up, A/D roll, Q/E rudder
    const tgtE = axis('KeyS', 'KeyW');
    const tgtA = axis('KeyD', 'KeyA');
    const tgtR = axis('KeyE', 'KeyQ');
    const move = (cur, tgt, rIn, rOut) => approach(cur, tgt, (tgt === 0 || Math.sign(tgt) !== Math.sign(cur) ? rOut : rIn) * sens, dt);
    this.input.elevator = move(this.input.elevator, tgtE, 1.0, 3.0);
    this.input.aileron = move(this.input.aileron, tgtA, 2.2, 3.5);
    this.input.rudder = move(this.input.rudder, tgtR, 2.0, 3.0);
    // soften the surfaces at high speed (stick forces grow with airspeed)
    const ias = fm.state.iasKt || 0;
    // (fly-by-wire aircraft command rates, the computer does the softening)
    const soft = fm.spec.fbw && fm.assist ? 1 : 1 - 0.4 * clamp((ias - 70) / 60, 0, 1);
    // progressive curve: short taps give fine corrections, holding the key
    // still reaches full deflection
    const e = this.input.elevator;
    c.elevator = (0.35 * e + 0.65 * e * Math.abs(e)) * soft;
    c.aileron = this.input.aileron * soft;
    c.rudder = this.input.rudder;
    if (input.key('Space')) c.throttle = Math.min(1, c.throttle + 0.5 * dt);
    if (input.shift()) c.throttle = Math.max(0, c.throttle - 0.5 * dt);
    if (input.key('ArrowUp')) c.trim = Math.max(-0.5, c.trim - 0.18 * dt);
    if (input.key('ArrowDown')) c.trim = Math.min(0.5, c.trim + 0.18 * dt);
    c.brake = input.key('KeyB') ? 1 : 0;
  }

  /** advance physics with a fixed time step */
  stepPhysics(dt) {
    this.acc += dt;
    let n = 0;
    while (this.acc >= PHYS_DT && n < 16) {
      this.fm.step(PHYS_DT);
      this.acc -= PHYS_DT;
      n++;
    }
    if (n >= 16) this.acc = 0;
    this.fm.updateState(dt);
  }

  updateVisuals(dt, camera, input, settings, zoom) {
    const fm = this.fm, p = this.parts, c = fm.controls;
    this.model.position.copy(fm.pos);
    this.model.quaternion.copy(fm.quat);
    // control surfaces & cockpit controls
    p.aileronL.rotation.x = c.aileron * 0.35;
    p.aileronR.rotation.x = -c.aileron * 0.35;
    if (p.flapL) {
      const fl = fm.flapsDeg * D;
      p.flapL.rotation.x = fl;
      p.flapR.rotation.x = fl;
    }
    p.elevator.rotation.x = -clamp(c.elevator + c.trim * 0.4, -1, 1) * 0.4;
    p.rudder.rotation.y = c.rudder * 0.4;
    if (p.tailWheel) p.tailWheel.rotation.y = c.rudder * 0.4;
    if (p.animate) p.animate(fm, c, dt);
    // propeller: real blades at low rpm, translucent disc when spinning fast
    if (p.prop) {
      this.propAngle += (fm.rpm / 60) * Math.PI * 2 * dt * (fm.rpm > 900 ? 0.137 : 1);
      p.prop.rotation.z = this.propAngle;
      const spin = clamp((fm.rpm - 500) / 900, 0, 1);
      p.propDisc.material.opacity = spin * 0.035;
      p.prop.visible = spin < 0.6;
    }

    // ---------- head / camera ----------
    if (input) {
      const [dx, dy, wheel] = input.takeMouse();
      const s = 0.0022 * (settings.mouseSens || 1) * (zoom ? 0.5 : 1);
      this.look.yaw = clamp(this.look.yaw - dx * s, -160 * D, 160 * D);
      this.look.pitch = clamp(this.look.pitch - dy * s * (settings.invertY ? -1 : 1), -75 * D, 70 * D);
      this.wheelZoom = clamp((this.wheelZoom || 0) - wheel * 0.1, 0, 1);
      if (input.key('ArrowLeft')) this.look.yaw = Math.min(160 * D, this.look.yaw + 1.6 * dt);
      if (input.key('ArrowRight')) this.look.yaw = Math.max(-160 * D, this.look.yaw - 1.6 * dt);
    }
    // gentle head motion from g-forces, ground rumble and engine vibration
    const st = fm.state;
    const g = (st.gLoad || 1) - 1;
    const rough = st.onGround ? Math.min(1, st.groundSpeedMs / 25) * (st.surface === 'asphalt' ? 0.25 : 1) : 0;
    const t = performance.now() * 0.001;
    const vib = 0.0006 * (fm.rpm / 2700) + rough * 0.004 + this.shake * 0.03;
    this.headOffset.set(
      Math.sin(t * 47) * vib,
      clamp(-g * 0.012, -0.03, 0.03) + Math.sin(t * 61 + 1) * vib,
      0,
    );
    this.shake = Math.max(0, this.shake - dt * 0.6);
    this.head.position.set(this.spec.eye[0] + this.headOffset.x, this.spec.eye[1] + this.headOffset.y, this.spec.eye[2]);
    this.head.rotation.set(this.look.pitch, this.look.yaw, 0);
    const baseFov = settings.fov || 62;
    const targetFov = zoom ? baseFov * 0.45 : baseFov * (1 - (this.wheelZoom || 0) * 0.5);
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 10);
      camera.updateProjectionMatrix();
    }
    this.panel.update(fm, dt);
  }
}
