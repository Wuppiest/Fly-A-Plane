import { RainGlass } from './rainGlass.js';
import { Contrails } from '../fx/contrail.js';
import { WEATHER_PRESETS } from '../world/environment.js';
import * as THREE from 'three';
import { FlightModel } from './flightModel.js';
import { InstrumentPanel } from './instruments.js';
import { clamp } from '../util/noise.js';
import { buildPilot, buildLights } from './exterior.js';

const PHYS_DT = 1 / 240;
const D = Math.PI / 180;
const _m = new THREE.Matrix4();
const _eye = new THREE.Vector3();
const _tgt = new THREE.Vector3();
const _up = new THREE.Vector3();
const _off = new THREE.Vector3();
const _g = {};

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
    // see-through parts (prop / rotor discs, glass) never cast a shadow
    root.traverse((o) => { if (o.isMesh && o.material && o.material.transparent && o.material.depthWrite === false) o.castShadow = false; });
    this.model = root;
    this.parts = parts;
    scene.add(root);
    this.fm = new FlightModel(spec, world);
    root.updateMatrixWorld(true);
    this.bounds = new THREE.Box3().setFromObject(root);
    this.fm.damage.setBounds(this.bounds);
    this.panel = new InstrumentPanel(spec, parts, world, mapImage);
    this.rain = new RainGlass(root, parts, spec);
    this.head = new THREE.Object3D();
    this.head.position.set(...spec.eye);
    this.head.rotation.order = 'YXZ';
    root.add(this.head);
    // landing light (L) and a dim cockpit flood light at night; always in the
    // scene (intensity 0 when off) so switching never recompiles shaders
    const eye = spec.eye;
    this.landingLight = false;
    this.landLight = new THREE.SpotLight('#fff4e0', 0, 3000, 0.3, 0.55, 1);
    this.landLight.position.set(0, eye[1] - 0.8, eye[2] - 1.5);
    this.landLight.target.position.set(0, eye[1] - 45, eye[2] - 500);
    root.add(this.landLight, this.landLight.target);
    this.cockpitLight = new THREE.PointLight('#ffd6a0', 0, 5, 2);
    this.cockpitLight.position.set(eye[0] * 0.3, eye[1] + 0.35, eye[2] - 0.35);
    root.add(this.cockpitLight);
    this.look = { yaw: 0, pitch: -9 * D };
    this.acc = 0;
    this.shake = 0;
    this.headOffset = new THREE.Vector3();
    this.propAngle = 0;
    this.input = { elevator: 0, aileron: 0, rudder: 0 };
    // third-person (chase) view: pilot figure + lights seen from outside
    this.view = 'cockpit';
    this.chase = { yaw: 0, pitch: 10 * D, dist: 1, q: new THREE.Quaternion(), ready: false };
    this.pilot = buildPilot(spec);
    root.add(this.pilot);
    this.updateLights = buildLights(spec, root, parts);
    // own contrails (jets only): from the engine fans / nozzles
    const jet = spec.engine && spec.engine.type === 'jet';
    this.contrails = new Contrails(scene, jet ? (parts.fans || parts.flames || []) : []);
  }

  /** 'cockpit' or 'chase' */
  setView(mode) {
    this.view = mode;
    this.pilot.visible = mode === 'chase';
    if (this.panel.hudMesh) this.panel.hudMesh.visible = mode !== 'chase';
    this.chase.ready = false;
  }

  /** remove from the scene and free GPU buffers (when switching aircraft) */
  dispose(scene) {
    this.contrails.dispose();
    scene.remove(this.model);
    this.model.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material;
      if (m && m.map) m.map.dispose();
    });
  }

  resetView() {
    this.look.yaw = 0; this.look.pitch = this.spec.lookPitch ?? -9 * D; this.wheelZoom = 0;
    this.chase.yaw = 0; this.chase.pitch = 10 * D; this.chase.dist = 1;
  }

  handleInput(input, dt, settings) {
    const fm = this.fm, c = fm.controls;
    const sens = settings.controlSens || 1;
    const axis = (pos, neg) => (input.key(pos) ? 1 : 0) - (input.key(neg) ? 1 : 0);
    // W = nose down, S = nose up, A/D roll, Q/E rudder
    const tgtE = axis('KeyS', 'KeyW');
    const tgtA = axis('KeyD', 'KeyA');
    const tgtR = axis('KeyE', 'KeyQ');
    const move = (cur, tgt, rIn, rOut) => approach(cur, tgt, (tgt === 0 || Math.sign(tgt) !== Math.sign(cur) ? rOut : rIn) * sens, dt);
    // maneuver mode: the stick reaches full deflection quickly (snap figures)
    this.input.elevator = move(this.input.elevator, tgtE, fm.maneuver ? 3.0 : 1.0, fm.maneuver ? 8.0 : 3.0);
    this.input.aileron = move(this.input.aileron, tgtA, fm.maneuver ? 4.0 : 2.2, fm.maneuver ? 8.0 : 3.5);
    this.input.rudder = move(this.input.rudder, tgtR, fm.maneuver ? 4.0 : 2.0, fm.maneuver ? 8.0 : 3.0);
    // soften the surfaces at high speed (stick forces grow with airspeed)
    const ias = fm.state.iasKt || 0;
    // (fly-by-wire aircraft command rates, the computer does the softening)
    const soft = (fm.spec.fbw && fm.assist) || fm.maneuver ? 1 : 1 - 0.4 * clamp((ias - 70) / 60, 0, 1);
    // progressive curve: short taps give fine corrections, holding the key
    // still reaches full deflection
    const e = this.input.elevator;
    c.elevator = (0.35 * e + 0.65 * e * Math.abs(e)) * soft;
    c.aileron = this.input.aileron * soft;
    c.rudder = this.input.rudder;
    // moving the throttle by hand switches the autothrottle off
    if ((input.key('Space') || input.shift()) && fm.ap.athr) fm.ap.setAthr(false, 'Autothrottle AUS – Schub von Hand');
    // thrust reversers (airliners, on the ground): keep Shift held at idle;
    // Space stows them again before the throttle moves
    const canRev = fm.spec.groundSpoilers && fm.spec.engine.type === 'jet' && fm.state.onGround;
    if (!canRev) c.reverse = false;
    if (input.key('Space')) {
      if (c.reverse) c.reverse = false;
      else c.throttle = Math.min(1, c.throttle + 0.5 * dt);
    }
    if (input.shift()) {
      if (c.throttle <= 0 && canRev) { this._revHold = (this._revHold || 0) + dt; if (this._revHold > 0.4 && !c.reverse && (fm.state.gs || 0) > 30) { c.reverse = true; fm.events.push({ type: 'ap', text: 'Schubumkehr', color: '#ffe38a' }); } }
      c.throttle = Math.max(0, c.throttle - 0.5 * dt);
    } else this._revHold = 0;
    // stow automatically when slow, so the aircraft never rolls backwards
    if (c.reverse && (fm.state.gs || 0) < 25) { c.reverse = false; fm.events.push({ type: 'ap', text: 'Schubumkehr eingefahren', color: '#9ff0b5' }); }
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

  updateVisuals(dt, camera, input, settings, zoom, camFree = true) {
    const fm = this.fm, p = this.parts, c = fm.controls;
    const night = this.world.env ? this.world.env.night : 0;
    this.landLight.intensity = this.landingLight ? 260 * (0.1 + 0.9 * night) : 0;
    this.cockpitLight.intensity = this.view === 'cockpit' ? night * 1.4 : 0;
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
    fm._view = this.view;
    if (p.animate) p.animate(fm, c, dt);
    // wheels roll with the ground speed and the struts compress
    if (p.wheels) {
      for (const w of p.wheels) {
        const wh = fm.wheels.find((x) => x.name === w.name);
        if (!wh) continue;
        if (w.y0 === undefined) w.y0 = w.group.position.y;
        if (!wh.contact) wh.spin *= Math.max(0, 1 - dt * 0.6); // free wheel slowly stops
        w.group.rotation.x -= (wh.spin / w.r) * dt;
        if (!w.noComp) w.group.position.y = w.y0 + Math.min(wh.compression || 0, 0.18);
      }
    }
    this.updateLights(dt);
    // rain / snow on the windscreen (below the cloud deck, cockpit view)
    const env = this.world.env;
    const wx = env && WEATHER_PRESETS[env.weather];
    const wet = wx && wx.precip && !env.aboveDeck ? wx.amount || 0.6 : 0;
    this.wet = wet;
    this.contrails.update(dt, fm);
    this.rain.update(dt, wet, fm.state.iasKt || 0, this.view === 'cockpit', wx && wx.precip === 'snow');
    if (this.pilot.visible) {
      const h = this.pilot.userData.head;
      h.rotation.y = approach(h.rotation.y, -c.aileron * 0.35 - c.rudder * 0.2, 1.5, dt);
      h.rotation.x = approach(h.rotation.x, c.elevator * 0.12, 1, dt);
    }
    // turboprops (airliner kit): blades at low speed, a blur disc at speed
    if (p.props && p.props.length) {
      const run = fm.spec.engine.type === 'jet' ? (fm.engineRunning ? 0.35 + 0.65 * fm.spool : Math.min(0.3, fm.state.ias / 120)) : clamp(fm.rpm / 1500, 0, 1);
      this.propAngle += run * 2 * Math.PI * dt * (run > 0.5 ? 2.3 : 6);
      const spin = clamp((run - 0.25) / 0.35, 0, 1);
      p.props[0].disc.material.opacity = spin * (this.view === 'chase' ? 0.28 : 0.05);
      for (const q of p.props) { q.prop.rotation.z = this.propAngle; q.prop.visible = spin < 0.7; }
    }
    // propeller: real blades at low rpm, translucent disc when spinning fast
    if (p.prop) {
      this.propAngle += (fm.rpm / 60) * Math.PI * 2 * dt * (fm.rpm > 900 ? 0.137 : 1);
      p.prop.rotation.z = this.propAngle;
      const spin = clamp((fm.rpm - 500) / 900, 0, 1);
      // from inside a faint disc; from outside a visible blur disc
      p.propDisc.material.opacity = spin * (this.view === 'chase' ? 0.3 : 0.035);
      p.prop.visible = spin < 0.6;
    }

    if (this.view === 'chase') { this.updateChase(dt, camera, input, settings, zoom, camFree); return; }
    if (camFree && camera.parent !== this.head) {
      this.head.add(camera);
      camera.position.set(0, 0, 0);
      camera.quaternion.identity();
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

  /** third-person camera: orbits the aircraft, follows it with some lag */
  updateChase(dt, camera, input, settings, zoom, camFree) {
    const fm = this.fm, ch = this.chase;
    if (input) {
      const [dx, dy, wheel] = input.takeMouse();
      const s = 0.0028 * (settings.mouseSens || 1);
      ch.yaw -= dx * s;
      ch.yaw = Math.atan2(Math.sin(ch.yaw), Math.cos(ch.yaw)); // full circle
      ch.pitch = clamp(ch.pitch + dy * s * (settings.invertY ? -1 : 1), -60 * D, 80 * D);
      ch.dist = clamp(ch.dist * (1 + wheel * 0.12), 0.45, 3.5);
      if (input.key('ArrowLeft')) ch.yaw += 1.6 * dt;
      if (input.key('ArrowRight')) ch.yaw -= 1.6 * dt;
    }
    if (!camFree) return; // crash camera owns the camera
    if (camera.parent !== this.model.parent) this.model.parent.add(camera);
    // the camera frame trails the aircraft attitude (smooth in rolls/loops)
    if (!ch.ready) { ch.q.copy(fm.quat); ch.ready = true; }
    else ch.q.slerp(fm.quat, 1 - Math.exp(-dt * 3.5));
    // never closer than the wing tips, so the camera can't end up inside a wing
    const dist = Math.max((this.spec.chaseDist || 14) * ch.dist, this.spec.aero.b * 0.85);
    // +Z is behind the aircraft
    _off.set(Math.sin(ch.yaw) * Math.cos(ch.pitch), Math.sin(ch.pitch), Math.cos(ch.yaw) * Math.cos(ch.pitch)).multiplyScalar(dist);
    _off.y += dist * 0.08;
    _off.applyQuaternion(ch.q);
    _eye.copy(fm.pos).add(_off);
    _tgt.set(0, dist * 0.08, 0).applyQuaternion(ch.q).add(fm.pos);
    // stay above the ground / water
    const gnd = this.world.groundAt(_eye.x, _eye.z, _g).h + 1.2;
    if (_eye.y < gnd) _eye.y = gnd;
    _up.set(0, 1, 0).applyQuaternion(ch.q);
    // keep the horizon calmer: lean the camera's up vector towards world up
    _up.lerp(THREE.Object3D.DEFAULT_UP, 0.35).normalize();
    // engine / ground rumble and crash shake
    const st = fm.state;
    const rough = st.onGround ? Math.min(1, st.groundSpeedMs / 25) * (st.surface === 'asphalt' ? 0.25 : 1) : 0;
    const t = performance.now() * 0.001;
    const vib = rough * 0.03 + this.shake * 0.15;
    this.shake = Math.max(0, this.shake - dt * 0.6);
    _eye.x += Math.sin(t * 37) * vib;
    _eye.y += Math.sin(t * 53 + 1) * vib;
    camera.position.copy(_eye);
    _m.lookAt(_eye, _tgt, _up);
    camera.quaternion.setFromRotationMatrix(_m);
    const baseFov = settings.fov || 62;
    const targetFov = zoom ? baseFov * 0.45 : baseFov;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, dt * 10);
      camera.updateProjectionMatrix();
    }
    this.panel.update(fm, dt);
  }
}
