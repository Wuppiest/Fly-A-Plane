// Generic 6-DOF rigid body flight model.
// Body frame: +X right wing, +Y up, -Z forward (nose).
// omega (body rates): x = pitch-up, y = yaw-left, z = roll-left (right-hand rule).
import * as THREE from 'three';
import { Autopilot } from './autopilot.js';
import { Damage } from './damage.js';
import { clamp, smoothstep } from '../util/noise.js';

const G = 9.81;
const RAD = Math.PI / 180;
const MS_TO_KT = 1.943844;
const M_TO_FT = 3.28084;

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

// scratch objects (no allocations in the hot loop)
const _qInv = new THREE.Quaternion();
const _airW = new THREE.Vector3();
const _vb = new THREE.Vector3();
const _d = new THREE.Vector3();
const _lift = new THREE.Vector3();
const _Fb = new THREE.Vector3();
const _Fw = new THREE.Vector3();
const _Tw = new THREE.Vector3();
// maneuver mode limits when an aircraft defines none (rad/s, rad, g)
const DEFAULT_MANEUVER = { q: 90 * Math.PI / 180, p: 180 * Math.PI / 180, r: 80 * Math.PI / 180, authority: 1.5, minAcc: 2.5 };
const _tmp = new THREE.Vector3();
const _tmp2 = new THREE.Vector3();
const _r = new THREE.Vector3();
const _hit = { depth: 0, o: null, layer: null, n: new THREE.Vector3(), tmpN: new THREE.Vector3() };
const _wp = new THREE.Vector3();
const _pv = new THREE.Vector3();
const _omW = new THREE.Vector3();
const _fwd = new THREE.Vector3();
const _right = new THREE.Vector3();
const _up = new THREE.Vector3();
const _wf = new THREE.Vector3();
const _ws = new THREE.Vector3();
const _F = new THREE.Vector3();
const _dq = new THREE.Quaternion();
const _wind = new THREE.Vector3();
const _ground = { normal: new THREE.Vector3() };
const _Iw = new THREE.Vector3();
const _sfAcc = new THREE.Vector3();

export function airDensity(alt) {
  return 1.225 * Math.pow(Math.max(0.2, 1 - 2.2558e-5 * alt), 4.2559);
}

const FLOAT_WATER = { roll: 0.07, brake: 0.05, lat: 0.3, bumps: 0 };

export class FlightModel {
  constructor(spec, world) {
    this.spec = spec;
    this.world = world;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.omega = new THREE.Vector3();
    this.controls = { elevator: 0, aileron: 0, rudder: 0, throttle: 0, trim: 0, brake: 0, parkingBrake: false };
    this.assist = true; // stabilising flight assist (settings)
    this.maneuver = false; // maneuver mode (M): stick = rate command without limiters
    this.flapIndex = 0;
    this.flapsDeg = 0;
    this.gearDown = true;
    this.gearPos = 1;
    this.rpm = 0;
    this.spool = 0; // jet: core speed 0 (idle) .. 1 (military power)
    this.ab = 0; // jet: afterburner 0..1
    this.surf = { elev: 0, ail: 0, rud: 0 }; // actual surface commands (after the flight assist)
    this.engineRunning = true;
    this.fuel = { left: spec.fuel.capacity / 2, right: spec.fuel.capacity / 2 };
    this.wheels = spec.gear.wheels.map((w) => ({
      ...w, p: new THREE.Vector3(...w.pos), compression: 0, contact: false, wasContact: false, spin: 0,
    }));
    // height of the CG above the ground when level on the wheels (for AGL)
    this.restHeight = spec.gear.restHeight ?? (-Math.min(...spec.gear.wheels.map((w) => w.pos[1])) - 0.07);
    this.damage = new Damage(spec); // per-part damage from ground and obstacle contacts
    this._arcade = false;
    this.crashed = false;
    this.wrecked = false; // came to rest damaged (no explosion)
    this.ditched = false;
    this._wreckT = 0;
    this.crashReason = '';
    this.events = []; // touchdown, crash, ... consumed by the game
    this.ap = new Autopilot(this);
    this.state = {
      ias: 0, tas: 0, gs: 0, alpha: 0, beta: 0, altFt: 0, aglFt: 0, vsFpm: 0, vsLag: 0,
      pitch: 0, roll: 0, hdg: 0, track: 0, turnRate: 0, ball: 0, onGround: true, stall: false,
      gLoad: 1, surface: 'asphalt', groundSpeedMs: 0, mach: 0,
    };
    this._prevHdg = 0;
    this._airborneTime = 0;
    this._groundRoll = 0;
  }

  /** place the aircraft; onGround => resting on its wheels at (x,z) */
  reset({ x, z, y, headingDeg, speed = 0, onGround = true, flapIndex = 0, throttle = 0, pitchDeg = 0, gearUp = false }) {
    this.revPos = 0; this.controls.reverse = false;
    this.speedbrake = false;
    this.spoilers = 0;
    if (this.ap) this.ap.reset();
    if (this.damage) this.damage.reset();
    this.wrecked = false;
    this.ditched = false;
    this._wreckT = 0;
    this.crashed = false;
    this.crashReason = '';
    this.events.length = 0;
    const h = THREE.MathUtils.degToRad(headingDeg);
    const A = this.spec.aero;
    this.flapIndex = clamp(flapIndex, 0, this.spec.flaps.positions.length - 1);
    this.flapsDeg = this.spec.flaps.positions[this.flapIndex];
    const fpos = this.spec.flaps.positions;
    const flapFrac = fpos[fpos.length - 1] > 0 ? this.flapsDeg / fpos[fpos.length - 1] : 0;
    // pitchDeg = flight-path angle; in the air the nose is raised by the trim angle of attack
    const gamma = THREE.MathUtils.degToRad(pitchDeg);
    let alpha = 0, trim = 0;
    if (!onGround && speed > 5) {
      const qd = 0.5 * airDensity(y) * speed * speed;
      const clReq = (this.spec.mass * G * Math.cos(gamma)) / (qd * A.S);
      alpha = clamp((clReq - A.CL0 - A.CLflap * flapFrac) / A.CLa, -0.05, 0.2);
      trim = clamp(-(A.Cm0 + A.Cma * alpha + A.Cmflap * flapFrac) / A.Cmde, -0.5, 0.5);
    }
    const groundPitch = THREE.MathUtils.degToRad(this.spec.gear.groundPitchDeg || 0);
    this.quat.setFromEuler(new THREE.Euler(onGround ? groundPitch : gamma + alpha, -h, 0, 'YXZ'));
    this.omega.set(0, 0, 0);
    if (onGround) {
      const g = this.world.groundAt(x, z, _ground);
      let rest = this.restHeight;
      if (this.spec.gear.groundPitchDeg) {
        // sit on all wheels at the ground attitude, springs slightly loaded
        let lowest = 0;
        for (const w of this.wheels) lowest = Math.min(lowest, _r.copy(w.p).applyQuaternion(this.quat).y);
        rest = -lowest - 0.05;
      }
      this.pos.set(x, g.h + rest, z);
    } else {
      this.pos.set(x, y, z);
    }
    this.vel.x = Math.sin(h) * Math.cos(gamma) * speed;
    this.vel.z = -Math.cos(h) * Math.cos(gamma) * speed;
    this.vel.y = Math.sin(gamma) * speed;
    this.controls.elevator = 0; this.controls.aileron = 0; this.controls.rudder = 0;
    this._bankHold = null;
    this._gammaHold = null;
    this._pitchI = 0;
    this.controls.throttle = throttle;
    this.controls.trim = onGround ? (this.spec.takeoffTrim || 0) : trim;
    this.controls.brake = 0;
    this.controls.parkingBrake = false;
    const E = this.spec.engine;
    if (E.type === 'jet') {
      this.spool = Math.min(1, throttle / E.milAt);
      this.ab = 0;
      this.rpm = E.idleN + (100 - E.idleN) * this.spool;
    } else if (E.type === 'heli') {
      // on the ground the rotor starts from standstill (engine start); in the air it turns
      this.rotor = onGround ? 0 : 1;
      this.rpm = this.rotor * E.maxRpm;
      this.heliColl = throttle;
    } else if (E.type === 'winch') {
      this.rpm = 0;
      this.winch = onGround ? 'ready' : 'off';
      this.controls.throttle = 0;
    } else {
      this.rpm = throttle > 0 || !onGround ? E.idleRpm + throttle * 1500 : E.idleRpm;
    }
    this.engineRunning = true;
    this.fuel.left = this.fuel.right = this.spec.fuel.capacity / 2;
    this.gearDown = !(gearUp && !onGround && this.spec.gear.retractable);
    this.gearPos = this.gearDown ? 1 : 0;
    for (const w of this.wheels) { w.contact = w.wasContact = onGround; w.compression = 0; }
    this._airborneTime = onGround ? 0 : 30;
    this.state.onGround = onGround;
    this._prevHdg = headingDeg;
    this.state.vsLag = 0;
    this.updateState(0.016);
  }

  cycleFlaps(dir = 1) {
    const n = this.spec.flaps.positions.length;
    this.flapIndex = (this.flapIndex + dir + n) % n;
    return this.flapIndex;
  }

  step(dt) {
    if (this.crashed) {
      this.vel.multiplyScalar(Math.max(0, 1 - dt * 3));
      this.omega.multiplyScalar(Math.max(0, 1 - dt * 3));
      this.pos.addScaledVector(this.vel, dt);
      return;
    }
    const sp = this.spec, A = sp.aero, c = this.controls;
    const q = this.quat;
    _qInv.copy(q).invert();
    this.ap.update(dt);
    const apOn = this.ap.on && !this.state.onGround;

    // ---------- systems ----------
    const flapTarget = sp.flaps.positions[this.flapIndex];
    const fs = sp.flaps.speedDegPerSec * dt;
    this.flapsMoving = Math.abs(this.flapsDeg - flapTarget) > 0.01;
    this.flapsDeg += clamp(flapTarget - this.flapsDeg, -fs, fs);
    const flapMax = sp.flaps.positions[sp.flaps.positions.length - 1];
    const flapFrac = flapMax > 0 ? this.flapsDeg / flapMax : 0;

    if (sp.gear.retractable) {
      const gt = dt / (sp.gear.transitSec || 5);
      const tgt = this.gearDown ? 1 : 0;
      this.gearMoving = Math.abs(tgt - this.gearPos) > 1e-4;
      this.gearPos += clamp(tgt - this.gearPos, -gt, gt);
    }
    const rho = airDensity(this.pos.y);
    const sigma = rho / 1.225;
    const fuelTotal = this.fuel.left + this.fuel.right;
    if (fuelTotal <= 0.01) this.engineRunning = false;
    const DM = this.damage, DE = DM.eff;
    if (DE.dead) this.engineRunning = false; // propeller bent / all engines failed
    const E = sp.engine;

    // ---------- air data ----------
    this.world.windVector(_wind, this.pos);
    _airW.copy(this.vel).sub(_wind);
    _vb.copy(_airW).applyQuaternion(_qInv);
    const V = _airW.length();
    const u = -_vb.z, w = -_vb.y, v = _vb.x;
    const alpha = V > 0.5 ? Math.atan2(w, Math.abs(u) < 1e-4 ? 1e-4 : u) : 0;
    const beta = V > 0.5 ? Math.asin(clamp(v / V, -1, 1)) : 0;
    const qd = 0.5 * rho * V * V;

    // ---------- engine ----------
    const Ta = Math.max(216.65, 288.15 - 0.0065 * this.pos.y);
    const mach = V / (20.05 * Math.sqrt(Ta));
    let thrust, qTail, gph = 0;
    if (E.type === 'jet') {
      // turbofan: the core spools up with a lag, the afterburner lights above military power
      // thrust reversers: the sleeves slide aft, the engines spool to reverse power
      const rev = !!(c.reverse && this.state.onGround);
      this.revPos = (this.revPos || 0) + ((rev ? 1 : 0) - (this.revPos || 0)) * Math.min(1, dt / 1.2);
      const thr = this.engineRunning ? (this.revPos > 0.9 && rev ? 0.75 : rev ? 0 : c.throttle) : 0;
      const dry = Math.min(thr / E.milAt, 1);
      const abCmd = thr > E.milAt ? (thr - E.milAt) / (1 - E.milAt) : 0;
      this.spool += (dry - this.spool) * Math.min(1, dt / (dry > this.spool ? E.spoolUp : E.spoolDown));
      this.ab += ((this.spool > 0.92 ? abCmd : 0) - this.ab) * Math.min(1, dt / 0.5);
      if (this.engineRunning) {
        this.rpm = E.idleN + (100 - E.idleN) * this.spool;
        thrust = (E.idleThrust + (E.milThrust - E.idleThrust) * this.spool + (E.abThrust - E.milThrust) * this.ab)
          * Math.pow(sigma, 0.75) * (E.machLapse ? Math.max(0.3, 1 + E.machLapse[0] * mach + E.machLapse[1] * mach * mach) : 1 + 0.18 * mach * mach);
        gph = (E.gphIdle + E.gphMil * this.spool + E.gphAb * this.ab) * sigma;
        if (this.revPos > 0.05) thrust *= 1 - 1.45 * this.revPos; // about 45 % of the thrust pointing forward
      } else {
        this.spool = 0; this.ab = 0;
        this.rpm += (Math.min(V * 0.2, 25) - this.rpm) * Math.min(1, dt / 3);
        thrust = -0.004 * qd * A.S;
      }
      qTail = qd;
    } else if (E.type === 'heli') {
      // helicopter: the rotor thrust is worked out in heliStep()
      thrust = 0;
      qTail = qd;
      if (this.engineRunning) gph = (E.gphIdle ?? 4) + (E.gphRange ?? 12) * (this.heliColl ?? c.throttle) * sigma;
    } else if (E.type === 'winch') {
      // winch launch: throttle up on the ground hooks on and the cable pulls,
      // holding about the launch speed; it lets go at the top, or when the
      // pilot pulls the release (throttle back to zero once airborne)
      const agl = this.state.aglM ?? 0;
      if (this.winch === 'ready' && c.throttle > 0.4 && this.state.onGround) {
        this.winch = 'on';
        this.events.push({ type: 'ap', text: 'Seil straff – die Winde zieht!', color: '#9ff0b5' });
      }
      if (this.winch === 'on' && (agl > E.winchTopAgl || (!this.state.onGround && agl > 15 && c.throttle < 0.05) || this.crashed)) {
        this.winch = 'off';
        this.events.push({ type: 'ap', text: 'Seil ausgeklinkt – such dir Thermik unter den Wolken!', color: '#9ff0b5' });
      }
      thrust = this.winch === 'on' ? clamp(E.winchForce * (1 - (V - E.winchV) / 8), 0, E.winchForce * 1.3) : 0;
      this.rpm = 0;
      qTail = qd;
    } else {
      const thr = this.engineRunning ? c.throttle : 0;
      const targetRpm = this.engineRunning
        ? E.idleRpm + thr * (E.staticRpm - E.idleRpm) + Math.min(V, 70) * E.rpmPerMs * (0.3 + 0.7 * thr)
        : Math.min(V, 70) * 12;
      this.rpm += (Math.min(targetRpm, E.maxRpm) - this.rpm) * Math.min(1, dt / 0.7);
      const power = this.engineRunning ? E.maxPower * Math.pow(sigma, 1.1) * (0.04 + 0.96 * thr) : 0;
      thrust = Math.min(power * E.staticThrustPerWatt, (power * E.propEfficiency) / Math.max(V, 1));
      thrust -= (1 - thr) * V * E.windmillDrag;
      if (this.engineRunning) gph = (E.gphIdle ?? 1.8) + (E.gphRange ?? 9.5) * thr * sigma;
      // slipstream: extra dynamic pressure over the tail from the propeller
      qTail = qd + E.slipstream * Math.max(0, thrust);
    }
    const thrust0 = thrust;
    if (thrust > 0) thrust *= DE.thrust;
    if (gph > 0) {
      const burn = (gph / 3600) * dt;
      this.fuel.left = Math.max(0, this.fuel.left - burn / 2);
      this.fuel.right = Math.max(0, this.fuel.right - burn / 2);
    }

    // ---------- aerodynamic coefficients ----------
    const p = -this.omega.z, qr = this.omega.x, r = -this.omega.y; // std roll/pitch/yaw rates
    const S = A.S, b = A.b, cbar = A.c;
    const aStall = (A.alphaStall - flapFrac * A.flapStallReduce);
    const clLin = A.CL0 + A.CLflap * flapFrac + A.CLa * alpha;
    let CL;
    if (alpha > aStall) {
      const clMax = A.CL0 + A.CLflap * flapFrac + A.CLa * aStall;
      const t = clamp((alpha - aStall) / (8 * RAD), 0, 1);
      CL = clMax * (1 - t) + ((A.postStallCL ?? 1.05) * Math.sin(2 * alpha)) * t;
      CL = Math.min(CL, clMax);
    } else if (alpha < -A.alphaStallNeg) {
      const clMin = A.CL0 + A.CLflap * flapFrac - A.CLa * A.alphaStallNeg;
      const t = clamp((-A.alphaStallNeg - alpha) / (8 * RAD), 0, 1);
      CL = clMin * (1 - t) + (1.05 * Math.sin(2 * alpha)) * t;
    } else CL = clLin;
    if (sp.groundSpoilers || sp.speedbrake) {
      // R: speed brake (in flight only part of the travel); airliners also
      // deploy the ground spoilers by themselves after touchdown
      const onGnd = this.state.onGround;
      const ground = sp.groundSpoilers && onGnd && c.throttle < 0.05 && V > 15;
      // like the real Airbus/Boeing: in the air the brakes retract by themselves
      // close to the stall angle (the lever stays out and they return once faster)
      const prot = !onGnd && this.assist && sp.groundSpoilers && sp.fbw && alpha > sp.fbw.alphaMax - 2.5 * RAD;
      const want = ground ? 1 : this.speedbrake && !prot ? (onGnd ? 1 : sp.speedbrakeMax ?? 0.85) : 0;
      this.spoilers = (this.spoilers || 0) + clamp(want - (this.spoilers || 0), -dt * 1.2, dt * 3);
      if (sp.groundSpoilers) CL *= 1 - (onGnd ? 0.6 : 0.12) * this.spoilers;
      if (sp.airbrakeLift) CL *= 1 - sp.airbrakeLift * this.spoilers;
    }
    const stalled = alpha > aStall;
    const CLwing = CL;
    CL *= DE.lift; // lost wing area
    // ground effect
    const agl = this.state.aglM ?? 100;
    const hb = Math.max(0.05, agl / b);
    const ge = (16 * hb * hb) / (1 + 16 * hb * hb);
    const CD = A.CD0 + (this.spoilers || 0) * (A.CDspoiler ?? 0.34) + A.CDflap * flapFrac + A.k * CL * CL * ge + 1.1 * Math.sin(alpha) ** 2 + (stalled ? 0.05 : 0) + (this.gearPos * (A.CDgear || 0))
      + (A.CDwave ? A.CDwave * (smoothstep(0.85, 1.02, mach) - 0.3 * smoothstep(1.2, 2.0, mach)) : 0) + DE.cd;
    const CY = A.CYb * beta + A.CYdr * c.rudder * (qTail / Math.max(qd, 1)) * 0.6;

    // stall buffet / wing drop
    let stallRoll = 0;
    this._simT = (this._simT || 0) + dt;
    if (stalled && V > 10) stallRoll = Math.sin(this._simT * 11) * 0.02 + A.stallWingDrop * Math.sign(beta || 0.01);

    // forces (body frame)
    _d.copy(_vb).divideScalar(Math.max(V, 1e-3));
    _lift.set(0, -_d.z, _d.y);
    const ll = _lift.length();
    if (ll > 1e-6) _lift.divideScalar(ll);
    _Fb.set(0, 0, 0);
    if (V > 0.5) {
      _Fb.addScaledVector(_lift, qd * S * CL);
      _Fb.addScaledVector(_d, -qd * S * CD);
      _Fb.x += qd * S * CY;
    }
    _Fb.z -= thrust;

    // moments (standard sign: roll right, pitch up, yaw right)
    const assist = (this.assist || apOn) && !this.state.onGround;
    // fly-by-wire (fighters, with the assist on): the stick commands pitch
    // and roll rates, the computer moves the surfaces and keeps g and AoA in limits
    const F = assist && sp.fbw ? sp.fbw : null;
    let elevIn = F ? 0 : c.elevator;
    let ailIn = c.aileron;
    let levelRoll = 0;
    if (assist) {
      _right.set(1, 0, 0).applyQuaternion(q);
      _up.set(0, 1, 0).applyQuaternion(q);
      const bank = Math.atan2(-_right.y, _up.y);
      const cb = Math.cos(bank);
      // turn assist: add the back pressure a level banked turn needs:
      // extra lift (n = 1/cos bank) plus the turn's own pitch rate, which
      // the pitch damping would otherwise fight
      if (!F && Math.abs(bank) < 1.05 && qd > 50 && Math.abs(c.elevator) < 0.6) {
        const cbc = Math.max(cb, 0.5);
        const clTrim = (sp.mass * G) / (qd * S);
        const dAlpha = (1 / cbc - 1) * clTrim / A.CLa;
        const qTurn = (G / Math.max(V, 20)) * (1 / cbc - cbc); // body pitch rate in a level turn
        const dCm = -A.Cma * dAlpha - A.Cmq * qTurn * cbar / (2 * V);
        elevIn += clamp(dCm / A.Cmde * (qd / qTail), 0, 0.4);
      }
      // bank hold: once the ailerons are released and the roll has stopped,
      // keep that bank (shallow banks snap to wings level). Nothing pulls
      // the aircraft back out of a turn the pilot has set up.
      // (fly-by-wire also holds inverted flight; near 180 deg it snaps to exactly inverted)
      const inverted = F && Math.abs(bank) > 115 * RAD;
      const holdMax = F && F.bankHoldMax; // airliner: released beyond this the bank returns to it
      if (Math.abs(c.aileron) > 0.05 || (Math.abs(bank) > 65 * RAD && !inverted && !holdMax)) this._bankHold = null;
      else if (this._bankHold === null && Math.abs(p) < 4 * RAD) {
        this._bankHold = Math.abs(bank) < 4 * RAD ? 0 : inverted && Math.abs(bank) > 160 * RAD ? Math.PI * Math.sign(bank) : bank;
        if (holdMax && Math.abs(this._bankHold) > holdMax) this._bankHold = holdMax * Math.sign(bank);
      }
      if (F) {
        // roll-rate command with feed-forward: the same roll rate at any speed
        let pCmd = 0;
        if (Math.abs(c.aileron) > 0.05) {
          pCmd = c.aileron * F.pMax;
          // bank angle protection (airliner normal law)
          if (F.bankMax && !this.maneuver) {
            if (bank > F.bankMax) pCmd = Math.min(pCmd, -(bank - F.bankMax) * 2);
            if (bank < -F.bankMax) pCmd = Math.max(pCmd, (-F.bankMax - bank) * 2);
          }
        }
        else if (this._bankHold !== null) {
          let e = bank - this._bankHold;
          if (e > Math.PI) e -= 2 * Math.PI; else if (e < -Math.PI) e += 2 * Math.PI;
          pCmd = clamp(-e * 2, -0.5, 0.5);
        }
        const ff = (-A.Clp * b) / (2 * Math.max(V, 20) * A.Clda);
        ailIn = clamp((pCmd + 1.5 * (pCmd - p)) * ff, -1, 1);
      } else if (this._bankHold !== null) levelRoll = clamp(-A.assistBankHold * (bank - this._bankHold), -0.01, 0.01);
      // autopilot: fly the commanded bank with a roll-rate loop (any aircraft)
      if (apOn && this.ap.bankTgt !== null) {
        let e = this.ap.bankTgt - bank;
        const pCmd = clamp(e * 0.8, -this.ap.prof.rollRate, this.ap.prof.rollRate);
        const ff = (-A.Clp * b) / (2 * Math.max(V, 20) * A.Clda);
        ailIn = clamp((pCmd + 1.5 * (pCmd - p)) * ff, -1, 1);
        levelRoll = 0;
        this._bankHold = null;
      }
      // pitch hold with automatic trim: as soon as W/S are released, hold
      // the current flight path (near level -> exactly
      // level). Kills the phugoid, so the nose no longer rears up or
      // porpoises on its own when power or speed change.
      const aLimit = aStall - 3 * RAD;
      const cbc = Math.max(cb, 0.5);
      const qT = Math.abs(bank) < 1.05 ? (G / Math.max(V, 20)) * (1 / cbc - cbc) : 0;
      const qBody = qr - qT; // pitch rate apart from the turn itself
      const gamma = Math.asin(clamp(this.vel.y / Math.max(this.vel.length(), 1), -1, 1));
      const stick = Math.abs(c.elevator) > 0.04;
      if (stick) this._lastHold = null;
      // (an airliner's bank protection goes to ~67 deg: keep the path hold up to there)
      const bankFree = F && F.bankMax ? F.bankMax + 6 * RAD : 65 * RAD;
      if (stick || (Math.abs(bank) > bankFree && !inverted) || qd < 50) {
        // remember the path held before a roll, so rolling through doesn't leave a dive behind
        if (!stick && this._gammaHold !== null) this._lastHold = this._gammaHold;
        this._gammaHold = null;
      } else if (this._gammaHold === null) {
        // lead the capture by the pitch motion the pilot started, so a short tap counts
        let g = gamma + clamp(qBody, -8 * RAD, 8 * RAD) * 0.25;
        if (this._lastHold != null && Math.abs(g - this._lastHold) < 12 * RAD) g = this._lastHold;
        this._lastHold = null;
        // fly-by-wire only holds moderate climbs/dives; steeper it simply holds the attitude
        if (!F) this._gammaHold = Math.abs(g) < 1.2 * RAD ? 0 : clamp(g, -15 * RAD, 8 * RAD);
        else if (Math.abs(g) < 30 * RAD) this._gammaHold = Math.abs(g) < 1.2 * RAD ? 0 : g;
      }
      if (apOn && this.ap.gammaTgt !== null && !stick) this._gammaHold = this.ap.gammaTgt;
      let qCmd = null;
      if (F && stick) {
        const vv = Math.max(V, 30);
        // power-approach mode with the gear down: half the pitch rate for a fine flare
        const qm = F.qMax * (this.gearPos > 0.5 ? 0.5 : 1);
        qCmd = c.elevator > 0
          ? c.elevator * Math.min(qm, ((F.gMax - 1) * G) / vv)
          : c.elevator * Math.min(qm, ((1 - F.gMin) * G) / vv);
      } else if (this._gammaHold !== null) {
        // never hold a climb the wing cannot sustain: ease the target down when slow
        const vMin = (sp.vspeeds.vs1 * (1 - flapFrac) + sp.vspeeds.vs0 * flapFrac) * 0.5144 * (A.assistVminFactor ?? 1.3);
        // (with climb power it only gives way down to level flight)
        const floor = c.throttle > 0.7 ? Math.min(this._gammaHold, 0) : -20 * RAD;
        const tgt = Math.max(floor, this._gammaHold - Math.max(0, vMin - V) * 0.06);
        const flare = apOn && this.ap.phase === 'FLARE'; // autoland: a brisker pitch loop for the flare
        qCmd = F ? clamp((tgt - gamma) * 0.8, -6 * RAD, 6 * RAD) : clamp((tgt - gamma) * (flare ? (A.flareGain || 1.3) : 0.5), (flare ? -8 : -4) * RAD, (flare ? 8 : 4) * RAD);
        if (inverted) qCmd = -qCmd; // upside down, "nose up" points at the ground
      } else if (F) qCmd = 0; // steep or inverted: hold the attitude
      if (qCmd !== null) {
        // close to the stall: lower the nose briskly, whatever was commanded
        if (alpha > aLimit) qCmd = Math.min(qCmd, -(alpha - aLimit) * 3);
        if (F) {
          if (alpha > F.alphaMax) qCmd = Math.min(qCmd, -(alpha - F.alphaMax) * 3);
          const n = this.state.gLoad;
          if (n > F.gMax) qCmd = Math.min(qCmd, -(n - F.gMax) * 0.2);
          if (n < F.gMin) qCmd = Math.max(qCmd, (F.gMin - n) * 0.2);
        }
        const qErr = qCmd - qBody;
        // elevator power (tail + thrust vectoring) sets the loop gain
        const Mde = qTail * S * cbar * A.Cmde + Math.max(0, thrust) * (E.tvArm || 0) * (E.tvMax || 0);
        const gain = clamp((A.assistGainRef ?? 980 * S * cbar * A.Cmde) / Math.max(Mde, 1), A.assistGainMin ?? 0.4, 2.5);
        if (F) {
          // model-based feed-forward: the elevator that gives the commanded pitch
          // rate in steady state (lift for the load factor, pitch damping)
          const qTot = qCmd + qT;
          const n = (V * qTot) / G + Math.cos(gamma) * cb;
          const mNow = sp.mass + (this.fuel.left + this.fuel.right) * 2.72 - sp.fuel.capacity * 1.36;
          const aReq = clamp((n * mNow * G / Math.max(qd * S, 1) - A.CL0 - A.CLflap * flapFrac) / A.CLa, -A.alphaStallNeg, F.alphaMax);
          const cmReq = A.Cm0 + A.Cma * aReq + A.Cmflap * flapFrac + A.Cmq * qTot * cbar / (2 * Math.max(V, 20));
          elevIn += clamp((-cmReq * qd * S * cbar) / Math.max(Mde, 1), -1, 1);
        }
        if (!(alpha > aLimit && qErr > 0)) this._pitchI = clamp(this._pitchI + qErr * A.assistPitchI * gain * dt, -0.7, 0.7);
        elevIn += qErr * A.assistPitchP * gain;
      }
      elevIn += this._pitchI;
      // stall protection: the elevator cannot hold the wing past ~3 deg below
      // the stall; beyond that it pushes the nose down by itself
      if (alpha > aLimit) elevIn = Math.min(elevIn, 0.15) - (alpha - aLimit) * 3 * -A.Cma / A.Cmde;
    } else {
      this._gammaHold = null;
      const fbwGround = this.assist && sp.fbw && this.state.onGround && V > 30;
      if (fbwGround) {
        // fly-by-wire ground mode: gentle rotation on takeoff (no tail strike) and,
        // after touchdown, the flare trim bleeds off so the nose comes down softly
        this._pitchI *= Math.max(0, 1 - dt * 0.7);
        elevIn = clamp(c.elevator * 0.7 + this._pitchI - qr * 9, -1, 1);
      } else if (this.state.onGround || !this.assist) this._pitchI = 0;
    }
    const elev = clamp(elevIn + c.trim, -1, 1);
    const Cnb = A.Cnb + (assist ? A.assistCnb : 0); // assist: auto-coordination (kills sideslip)
    const rateK = 0.25 * rho * V * S; // qd*S * (x / 2V)
    this.surf.elev = elev; this.surf.ail = ailIn; this.surf.rud = c.rudder;
    let Lroll = qd * S * b * (A.Clb * beta + A.Clda * ailIn * DE.aileron + stallRoll + levelRoll + 0.22 * CLwing * DE.liftAsym) + rateK * b * b * (A.Clp * p + A.Clr * r);
    let Mpitch = qd * S * cbar * (A.Cm0 + A.Cma * alpha * DE.pitchStab + A.Cmflap * flapFrac) + qTail * S * cbar * A.Cmde * elev * DE.elevator + rateK * cbar * cbar * A.Cmq * qr * DE.pitchStab
      + thrust * (E.thrustPitchArm || 0)
      + Math.max(0, thrust) * (E.tvArm || 0) * Math.sin(elev * (E.tvMax || 0)); // thrust vectoring
    let Nyaw = qd * S * b * (Cnb * beta * DE.yawStab + A.Cnda * ailIn) + qTail * S * b * A.Cndr * c.rudder * DE.rudder + rateK * b * b * (A.Cnr * r * DE.yawStab + A.Cnp * p)
      + Math.max(0, thrust0) * DE.yawArm // asymmetric thrust (failed engine)
      - (this.assist ? 0 : thrust * (E.pFactor || 0) * (this.state.onGround ? 1 : 0.3));
    // tailwheel aircraft want to swap ends on the ground (ground loop); the
    // assist damps the yaw rate there like an attentive pilot on the pedals
    if (this.assist && this.state.onGround && sp.gear.tailwheel && Math.abs(c.rudder) < 0.05) Nyaw -= r * sp.mass * 9;
    // ---------- maneuver mode ----------
    // Free control (like "full real" in War Thunder without an instructor):
    // the keys command pitch / roll / yaw rates directly - no AoA limit, no
    // g-limiter, no automatic recovery. The surfaces get more power the more
    // air flows over them, but a minimum is always there, so the aircraft
    // can be turned even when it hangs in the air. Released past the stall
    // nothing helps: pure aerodynamics (the nose weathervanes back into the
    // airflow by itself - that is what ends a cobra). Back in normal flight
    // the regular flight assist takes over again.
    this.maneuverActive = false;
    const MV = this.maneuver && !this.state.onGround && V > 2 ? (sp.maneuver || DEFAULT_MANEUVER) : null;
    if (MV) {
      const I = sp.inertia;
      const tv = Math.max(0, thrust) * (E.tvArm || 0) * Math.sin(E.tvMax || 0);
      const auth = MV.authority ?? 1.5;
      const minAcc = MV.minAcc ?? 2.5; // rad/s^2 that are always available
      // --- pitch ---
      const pitchStick = Math.abs(c.elevator) > 0.04;
      const offNormal = alpha > aStall - 2 * RAD || alpha < -A.alphaStallNeg;
      if (pitchStick) {
        const qCmd = c.elevator * MV.q;
        const accMax = Math.max((qTail * S * cbar * A.Cmde * auth + tv) / I[0], minAcc);
        const acc = clamp((qCmd - qr) * 6, -accMax, accMax);
        Mpitch = I[0] * acc;
        this.surf.elev = clamp(acc / accMax, -1, 1);
        this._gammaHold = null; this._pitchI = 0;
        this.maneuverActive = true;
      } else if (offNormal) {
        // hands off past the stall: no computer, only the airframe's own
        // stability (sin keeps it sensible at any angle, even tail first)
        Mpitch = qd * S * cbar * (A.Cm0 + A.Cma * Math.sin(alpha) + A.Cmflap * flapFrac)
          + qTail * S * cbar * A.Cmde * c.trim + rateK * cbar * cbar * A.Cmq * qr;
        this.surf.elev = c.trim;
        this._gammaHold = null; this._pitchI = 0;
        this.maneuverActive = true;
      }
      // --- roll ---
      const rollAcc = Math.max((qd * S * b * A.Clda * auth + tv * 0.15) / I[2], minAcc * 2);
      const rudderIn = Math.abs(c.rudder) > 0.05;
      if (Math.abs(c.aileron) > 0.05) {
        const acc = clamp((c.aileron * MV.p - p) * 8, -rollAcc, rollAcc);
        Lroll = I[2] * acc;
        this.surf.ail = clamp(acc / rollAcc, -1, 1);
        this._bankHold = null;
        this.maneuverActive = true;
      } else if (rudderIn && alpha > aStall) {
        // rudder in a stall: the inner wing autorotates (spin)
        Lroll = I[2] * clamp((c.rudder * MV.r * 1.3 - p) * 4, -rollAcc, rollAcc);
        this._bankHold = null;
      } else if (offNormal) {
        // stalled, hands off: natural roll (wing drop included)
        Lroll = qd * S * b * (A.Clb * beta + stallRoll) + rateK * b * b * (A.Clp * p + A.Clr * r);
        this.surf.ail = 0;
        this._bankHold = null;
      }
      // --- yaw ---
      if (rudderIn) {
        const accMax = Math.max((qTail * S * b * A.Cndr * auth * 2 + tv * 0.3) / I[1], minAcc);
        Nyaw = I[1] * clamp((c.rudder * MV.r - r) * 5, -accMax, accMax);
        this.maneuverActive = true;
      }
    }

    if (sp.heli) {
      const hm = this.heliStep(dt, V, sigma, rho, DE);
      Mpitch = hm[0]; Lroll = hm[1]; Nyaw = hm[2];
      this.surf.elev = c.elevator; this.surf.ail = c.aileron;
    }
    // body torque in our axes: x pitch-up, y yaw-left, z roll-left
    _Tw.set(Mpitch, -Nyaw, -Lroll);

    // to world
    _Fw.copy(_Fb).applyQuaternion(q);
    _sfAcc.copy(_Fw); // specific force (non-gravity) accumulator
    const m = sp.mass + (this.fuel.left + this.fuel.right) * 2.72 - sp.fuel.capacity * 1.36;
    _Fw.y -= m * G;

    // ---------- ground contact ----------
    _omW.copy(this.omega).applyQuaternion(q);
    _fwd.set(0, 0, -1).applyQuaternion(q);
    _up.set(0, 1, 0).applyQuaternion(q);
    let anyContact = false;
    let surfaceType = null;
    const torqueW = _tmp2.set(0, 0, 0);
    const DMg = DM.gear;
    for (let wi = 0; wi < this.wheels.length; wi++) {
      const wh = this.wheels[wi];
      if ((wh.retractable && this.gearPos < 0.98) || DMg[wi]) { wh.contact = false; wh.compression = 0; continue; }
      _r.copy(wh.p).applyQuaternion(q);
      const wx = this.pos.x + _r.x, wy = this.pos.y + _r.y, wz = this.pos.z + _r.z;
      const g = this.world.groundAt(wx, wz, _ground);
      const pen = g.h - wy;
      wh.gap = -pen;
      wh.wasContact = wh.contact;
      if (pen <= 0) { wh.contact = false; wh.compression = 0; continue; }
      // the hull takes over on water (ditching); floats and arcade mode ride on it
      if (g.type === 'water' && !this.arcade && !sp.gear.floats) { wh.contact = false; wh.compression = 0; continue; }
      wh.contact = true;
      anyContact = true;
      surfaceType = g.type;
      wh.compression = pen;
      const n = g.normal;
      _pv.crossVectors(_omW, _r).add(this.vel);
      const vn = _pv.dot(n);
      // too hard: this leg collapses (the airframe then rests on belly / wing / nacelle)
      // design limit exceeded: a warning; half as much again: the leg breaks
      if (!wh.wasContact && -vn > sp.gear.maxImpact && -vn <= sp.gear.maxImpact * 1.5 && wh.main) DM.msg('Sehr harte Landung – Fahrwerk überlastet', '#ffe38a');
      if (!this.arcade && ((!wh.wasContact && -vn > sp.gear.maxImpact * 1.5) || pen > sp.gear.maxCompression * 1.25)) {
        DM.breakGear(wi, `Fahrwerk gebrochen (${Math.round(-vn * 196.85)} ft/min)`);
        if (-vn > sp.gear.maxImpact * 2.2) DM.hitBody(-vn * 1.6, { label: `Aufschlag mit ${Math.round(-vn * 196.85)} ft/min` }, null);
        if (DM.destroyed) { this.crash(DM.reason); return; }
        wh.contact = false; wh.compression = 0;
        continue;
      }
      if (!wh.wasContact && wh.main) this.events.push({ type: 'touch', vs: vn, wheel: wh.name });
      let Fn = wh.k * pen - wh.c * vn;
      if (Fn < 0) Fn = 0;
      // wheel direction on the ground plane
      const steer = wh.steer ? -c.rudder * wh.steer * clamp(1.2 - this.state.gs / 40, wh.steerMin ?? 0.25, 1) : 0;
      wh.steerAngle = steer;
      _wf.copy(_fwd);
      if (steer) _wf.applyAxisAngle(_up, steer);
      _wf.addScaledVector(n, -_wf.dot(n)).normalize();
      _ws.crossVectors(_wf, n).normalize();
      const vf = _pv.dot(_wf), vs = _pv.dot(_ws);
      // floats on water: little drag once on the step, strong sideways grip of the keels
      const ph = g.type === 'water' && sp.gear.floats ? FLOAT_WATER : g.phys;
      const brake = wh.skid ? 1 : wh.brake ? Math.max(c.brake, c.parkingBrake ? 1 : 0) : 0;
      const muLong = ph.roll + brake * ph.brake;
      const ramp = brake > 0 ? 0.08 : 0.4;
      const Ff = -clamp(vf / ramp, -1, 1) * muLong * Fn;
      const Fs = -clamp(vs / 0.15, -1, 1) * ph.lat * Fn;
      _F.copy(n).multiplyScalar(Fn).addScaledVector(_wf, Ff).addScaledVector(_ws, Fs);
      _Fw.add(_F);
      _sfAcc.add(_F);
      _tmp.crossVectors(_r, _F);
      torqueW.add(_tmp);
      wh.spin = vf;
    }
    // ---------- airframe contacts: ground, water and obstacles ----------
    // every sample belongs to a part; an impact damages that part (see damage.js)
    const kG = sp.mass * 60, cG = sp.mass * 4;
    const O = this.world.obstacles;
    const span = sp.aero.b / 2;
    const nCand = O ? O.gather(this.pos.x, this.pos.y, this.pos.z, span * 1.15 + 6 + this.vel.length() * dt) : 0;
    let hullContact = false, bellyContact = false;
    for (const sm of DM.samples) {
      if (!DM.alive(sm)) { sm.contact = false; sm.obs = null; continue; }
      _r.copy(sm.p).applyQuaternion(q);
      const px = this.pos.x + _r.x, py = this.pos.y + _r.y, pz = this.pos.z + _r.z;
      _pv.crossVectors(_omW, _r).add(this.vel);
      // --- ground / water
      if (!sm.obstacleOnly) {
        const g = this.world.groundAt(px, pz, _ground);
        const pen = g.h - py;
        if (pen > 0) {
          const n = g.normal;
          const vn = _pv.dot(n);
          _tmp.copy(_pv).addScaledVector(n, -vn);
          const vt = _tmp.length();
          const water = g.type === 'water';
          if (!sm.contact) {
            // ditching works only slow and flat (about the approach speed, gentle sink)
            if (water && !this.arcade && (this.vel.length() > Math.max(30, (sp.vspeeds?.vs0 || 50) * 0.5144 * 1.5) || -vn > 6.5)) { this.crash('Ins Wasser gestürzt'); return; }
            const vImp = Math.max(0, -vn) + (sm.comp === 'belly' || sm.comp === 'tail' || sm.comp === 'body' ? 0 : 0.08 * vt);
            _wp.set(px, py, pz);
            if (DM.impact(sm, vImp, water ? 0.6 : 1, water ? 'Wasser' : null, _wp)) { this.crash(DM.reason); return; }
            if (water && !this.ditched && !this.arcade) { this.ditched = true; DM.msg('Notwasserung!', '#9fd3ff'); }
            if (!water) this.events.push({ type: 'scrape' });
          } else {
            DM.scrape(sm, vt, dt);
            if (vt > 6 && Math.random() < dt * 8) this.events.push({ type: 'scrape' });
          }
          sm.contact = true;
          hullContact = true;
          if (sm.comp !== 'tail') bellyContact = true;
          const Fn = Math.max(0, kG * pen - cG * vn);
          _F.copy(n).multiplyScalar(Fn);
          if (vt > 1e-3) _F.addScaledVector(_tmp, -(water ? 0.9 : g.type === 'grass' ? 0.55 : 0.42) * Fn / Math.max(vt, 0.5));
          _Fw.add(_F);
          _tmp.crossVectors(_r, _F);
          torqueW.add(_tmp);
          if (sm.comp === 'engine' && water) DM.scrape(sm, 200, dt); // flooded
          continue;
        }
        sm.contact = false;
      }
      // --- obstacles (trees, buildings, turbines, parked aircraft ...)
      if (!nCand) { sm.obs = null; continue; }
      const hit = O.test(px, py, pz, _hit);
      if (!hit) { sm.obs = null; continue; }
      const o = hit.o, n = hit.n;
      const vn = _pv.dot(n);
      const speed = _pv.length();
      _wp.set(px, py, pz);
      if (o.soft || o.tree || o.type === 'disc') {
        // branches / a trunk / rotor blades: one blow, then the thing breaks
        if (sm.obs !== o) {
          sm.obs = o;
          if (DM.impact(sm, speed, o.hard, o.kind, _wp, !!o.tree)) { this.crash(DM.reason); return; }
          const J = o.tree ? (o.soft ? 1400 : 2600) * (o.tree.sc / 18) : 9000;
          if (speed > 1) {
            _F.copy(_pv).multiplyScalar(-Math.min(J / speed, sp.mass * 0.35) / dt);
            _Fw.add(_F);
            _tmp.crossVectors(_r, _F);
            torqueW.add(_tmp);
          }
          if (o.tree) { o.tree.down = true; this.events.push({ type: 'tree', tree: o.tree, dx: this.vel.x, dz: this.vel.z }); }
          else o.broken = true;
        }
        continue;
      }
      // solid: buildings, masts, hangars, parked aircraft
      if (sm.obs !== o) {
        sm.obs = o;
        _tmp.copy(_pv).addScaledVector(n, -vn);
        const vImp = Math.max(0, -vn) + 0.25 * _tmp.length();
        if (DM.impact(sm, vImp, o.hard, o.kind, _wp)) { this.crash(DM.reason); return; }
        this.events.push({ type: 'scrape' });
      }
      bellyContact = true;
      const Fn = Math.max(0, kG * Math.min(hit.depth, 2) - cG * vn);
      _F.copy(n).multiplyScalar(Fn);
      _tmp.copy(_pv).addScaledVector(n, -vn);
      const vt = _tmp.length();
      if (vt > 1e-3) _F.addScaledVector(_tmp, -0.45 * Fn / Math.max(vt, 0.5));
      _Fw.add(_F);
      _tmp.crossVectors(_r, _F);
      torqueW.add(_tmp);
    }
    // deep inside the terrain (e.g. straight into a mountain side)
    const gc = this.world.groundAt(this.pos.x, this.pos.z, _ground);
    if (this.pos.y < gc.h - 0.6 && this.vel.length() > 8) {
      if (!this.arcade) { this.crash(gc.type === 'water' ? 'Ins Wasser gestürzt' : 'Ins Gelände geflogen'); return; }
      // arcade: pushed back out of the ground, the sink stops
      this.pos.y = gc.h - 0.6;
      const vn = this.vel.dot(gc.normal);
      if (vn < 0) this.vel.addScaledVector(gc.normal, -vn);
    }
    this.state.hullContact = hullContact;

    // ---------- integrate ----------
    this.vel.addScaledVector(_Fw, dt / m);
    this.pos.addScaledVector(this.vel, dt);

    _tmp.copy(torqueW).applyQuaternion(_qInv);
    _Tw.add(_tmp);
    const I = sp.inertia; // [pitch, yaw, roll]
    _Iw.set(I[0] * this.omega.x, I[1] * this.omega.y, I[2] * this.omega.z);
    _tmp.crossVectors(this.omega, _Iw);
    _Tw.sub(_tmp);
    this.omega.x += (_Tw.x / I[0]) * dt;
    this.omega.y += (_Tw.y / I[1]) * dt;
    this.omega.z += (_Tw.z / I[2]) * dt;
    const om = this.omega.length();
    if (om > 1e-9) {
      _dq.setFromAxisAngle(_tmp.copy(this.omega).divideScalar(om), om * dt);
      this.quat.multiply(_dq).normalize();
    }

    // ---------- bookkeeping ----------
    this.state.onGround = anyContact || bellyContact;
    if (surfaceType) this.state.surface = surfaceType;
    if (anyContact) this._groundRoll += dt; else this._groundRoll = 0;
    if (!anyContact) this._airborneTime += dt; else if (this._groundRoll > 1) this._airborneTime = 0;
    this.state.alpha = alpha;
    this.state.beta = beta;
    this.state.tas = V;
    this.state.ias = V * Math.sqrt(sigma);
    this.state.stall = !anyContact && alpha > aStall - 4.5 * RAD && V > 8;
    this.state.stalled = stalled && !anyContact;
    this.state.thrust = thrust;
    _sfAcc.divideScalar(m).applyQuaternion(_qInv);
    this.state.ballRaw = _sfAcc.x / G;
    this.state.gLoad = _sfAcc.y / G;
    this.state.mach = mach;
    if (sp.gLimit && !this.maneuver && !anyContact && (this.state.gLoad > sp.gLimit || this.state.gLoad < -sp.gLimit * 0.5)) {
      DM.overload(this.state.gLoad);
    }
    // came to rest damaged (belly landing, collapsed gear, ditching, lost wing ...)
    if (!this.wrecked && !this.arcade && (anyContact || hullContact) && this.vel.length() < 0.8 && (DM.severe || this.ditched || bellyContact)) {
      this._wreckT += dt;
      if (this._wreckT > 2.5) {
        this.wrecked = true;
        const r = this.ditched ? 'Notwasserung – das Flugzeug treibt im Wasser' : DM.severe || bellyContact ? 'Notlandung – das Flugzeug ist beschädigt liegen geblieben' : '';
        this.events.push({ type: 'wreck', reason: r });
      }
    } else if (!this.wrecked) this._wreckT = 0;
  }

  /** arcade mode: the aircraft cannot be damaged or crash */
  /**
   * Helicopter: rotor thrust along the mast, drag of body and rotor disc,
   * and moments from cyclic and pedals. With the flight assist the cyclic
   * commands an attitude (released: level), the collective a climb rate
   * (50 % = hold the height) and the tail follows a banked turn by itself.
   * Without it the cyclic commands rates, the collective the rotor thrust
   * directly and the torque of the rotor yaws the helicopter.
   * Sets _Fb (body force) and returns [Mpitch, Lroll, Nyaw].
   */
  heliStep(dt, V, sigma, rho, DE) {
    const sp = this.spec, H = sp.heli, c = this.controls, st = this.state, q = this.quat;
    const run = this.engineRunning && !this.crashed;
    this.rotor = clamp((this.rotor ?? 1) + (run ? dt / 6 : -dt / 15), 0, 1);
    this.rpm = this.rotor * sp.engine.maxRpm;
    _right.set(1, 0, 0).applyQuaternion(q);
    _up.set(0, 1, 0).applyQuaternion(q);
    _fwd.set(0, 0, -1).applyQuaternion(q);
    const bank = Math.atan2(-_right.y, _up.y);
    const pitch = Math.asin(clamp(_fwd.y, -1, 1));
    const p = -this.omega.z, qr = this.omega.x, r = -this.omega.y;
    const m = sp.mass + (this.fuel.left + this.fuel.right) * 2.72 - sp.fuel.capacity * 1.36;
    const assist = this.assist;
    const onGnd = st.onGround;
    // ---- rotor thrust ----
    const agl = st.aglM ?? 100;
    const ige = 1 + 0.12 * clamp(1 - agl / (H.R * 2), 0, 1); // ground effect
    const etl = 1 + 0.12 * clamp((V - 8) / 12, 0, 1); // translational lift
    const k = this.rotor * this.rotor * DE.thrust;
    const Tmax = H.thrustMax * m * G * Math.pow(sigma, 0.9) * ige * etl * k;
    let coll;
    if (assist) {
      let cin = (c.throttle - 0.5) * 2;
      if (Math.abs(cin) < 0.06) cin = 0;
      let vsT = cin * H.vsMax;
      // cushion: the sink rate shrinks close to the ground for a soft touchdown
      if (vsT < 0 && !onGnd) vsT = Math.max(vsT, -(0.35 + Math.max(0, agl - 0.6) * 0.45));
      const tilt = Math.max(0.5, _up.y);
      const Treq = (m * (G + 1.6 * (vsT - this.vel.y))) / tilt;
      coll = clamp(Treq / Math.max(1, Tmax), 0, 1);
    } else coll = c.throttle;
    this.heliColl += (coll - (this.heliColl ?? coll)) * Math.min(1, dt * 6);
    const T = this.heliColl * Tmax;
    // ---- body forces: thrust + drag (side, vertical incl. rotor disc, forward) ----
    const kd = 0.5 * rho * V;
    _Fb.set(-kd * H.CdA[0] * _vb.x, T - kd * H.CdA[1] * _vb.y, -kd * H.CdA[2] * _vb.z);
    // ---- moments ----
    const I = sp.inertia;
    const ctl = this.rotor * (onGnd ? 0.35 : 1);
    const beta = V > 3 ? Math.asin(clamp(_vb.x / V, -1, 1)) : 0;
    const vane = beta * 1.4 * clamp((V - 5) / 20, 0, 1); // the tail weathervanes into the airflow
    let qT, pT, rT;
    if (assist) {
      // hands off the cyclic: the assist flies towards a hover (nose up to
      // brake, rolls against sideways drift)
      const hx = _fwd.x, hz = _fwd.z, hl = Math.hypot(hx, hz) || 1;
      const vF = (this.vel.x * hx + this.vel.z * hz) / hl, vS = (this.vel.x * -hz + this.vel.z * hx) / hl;
      const pitchT = Math.abs(c.elevator) > 0.04 ? c.elevator * H.pitchMax : clamp(vF * 0.03, -0.18, 0.22);
      const rollT = Math.abs(c.aileron) > 0.04 ? c.aileron * H.rollMax : V < 18 ? clamp(-vS * 0.06, -0.2, 0.2) : 0;
      qT = (pitchT - pitch) * 2.2;
      pT = (rollT - bank) * 2.6;
      // coordinated turn in forward flight
      const turn = V > 12 ? (G * Math.tan(clamp(bank, -0.8, 0.8)) / V) * clamp((V - 12) / 10, 0, 1) : 0;
      rT = c.rudder * H.yawRate + turn + vane;
    } else {
      qT = c.elevator * 0.75;
      pT = c.aileron * 1.1;
      rT = c.rudder * H.yawRate + vane - (this.heliColl - 0.45) * 0.5; // rotor torque
    }
    if (onGnd) { qT = Math.min(qT, 0.3); pT = clamp(pT, -0.3, 0.3); }
    const acc = 3.2 * ctl + 0.3;
    this.heliCyc = [c.elevator, c.aileron];
    return [
      I[0] * clamp((qT - qr) * 5, -acc, acc),
      I[2] * clamp((pT - p) * 5, -acc * 1.4, acc * 1.4),
      I[1] * clamp((rT - r) * 4, -acc, acc),
    ];
  }

  get arcade() { return this._arcade; }
  set arcade(v) { this._arcade = !!v; this.damage.arcade = !!v; }

  crash(reason) {
    if (this.crashed || this.arcade) return;
    this.crashed = true;
    this.crashReason = reason;
    this.events.push({ type: 'crash', reason, speed: this.vel.length() });
  }

  /** derived values for instruments; call once per frame */
  updateState(dt) {
    const s = this.state;
    const q = this.quat;
    _fwd.set(0, 0, -1).applyQuaternion(q);
    _right.set(1, 0, 0).applyQuaternion(q);
    _up.set(0, 1, 0).applyQuaternion(q);
    s.pitch = Math.asin(clamp(_fwd.y, -1, 1)) / RAD;
    s.roll = Math.atan2(-_right.y, _up.y) / RAD;
    let hdg = Math.atan2(_fwd.x, -_fwd.z) / RAD;
    if (hdg < 0) hdg += 360;
    s.hdg = hdg;
    let dh = hdg - this._prevHdg;
    if (dh > 180) dh -= 360; if (dh < -180) dh += 360;
    if (dt > 0) s.turnRate += ((dh / dt) - s.turnRate) * Math.min(1, dt * 4);
    this._prevHdg = hdg;
    s.gs = Math.hypot(this.vel.x, this.vel.z) * MS_TO_KT;
    s.groundSpeedMs = Math.hypot(this.vel.x, this.vel.z);
    let trk = Math.atan2(this.vel.x, -this.vel.z) / RAD;
    if (trk < 0) trk += 360;
    s.track = s.gs > 3 ? trk : hdg;
    s.altFt = this.pos.y * M_TO_FT;
    const g = this.world.groundAt(this.pos.x, this.pos.z, _ground);
    s.aglM = this.pos.y - this.restHeight - g.h + 0.07;
    s.aglFt = s.aglM * M_TO_FT;
    s.vsFpm = this.vel.y * 196.85;
    s.vsLag += (s.vsFpm - s.vsLag) * Math.min(1, dt / 1.2);
    s.ball += (clamp(-(s.ballRaw || 0) * 2.5, -1, 1) - s.ball) * Math.min(1, dt * 3);
    s.iasKt = s.ias * MS_TO_KT;
    s.rpm = this.rpm;
    s.flapsDeg = this.flapsDeg;
    s.airborneTime = this._airborneTime;
  }
}
