// Generic 6-DOF rigid body flight model.
// Body frame: +X right wing, +Y up, -Z forward (nose).
// omega (body rates): x = pitch-up, y = yaw-left, z = roll-left (right-hand rule).
import * as THREE from 'three';
import { clamp } from '../util/noise.js';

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
const _tmp = new THREE.Vector3();
const _tmp2 = new THREE.Vector3();
const _r = new THREE.Vector3();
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
    this.flapIndex = 0;
    this.flapsDeg = 0;
    this.gearDown = true;
    this.gearPos = 1;
    this.rpm = 0;
    this.engineRunning = true;
    this.fuel = { left: spec.fuel.capacity / 2, right: spec.fuel.capacity / 2 };
    this.wheels = spec.gear.wheels.map((w) => ({
      ...w, p: new THREE.Vector3(...w.pos), compression: 0, contact: false, wasContact: false, spin: 0,
    }));
    // height of the CG above the ground when level on the wheels (for AGL)
    this.restHeight = spec.gear.restHeight ?? (-Math.min(...spec.gear.wheels.map((w) => w.pos[1])) - 0.07);
    this.points = spec.crashPoints.map((c) => ({ ...c, p: new THREE.Vector3(...c.pos) }));
    this.crashed = false;
    this.crashReason = '';
    this.events = []; // touchdown, crash, ... consumed by the game
    this.state = {
      ias: 0, tas: 0, gs: 0, alpha: 0, beta: 0, altFt: 0, aglFt: 0, vsFpm: 0, vsLag: 0,
      pitch: 0, roll: 0, hdg: 0, track: 0, turnRate: 0, ball: 0, onGround: true, stall: false,
      gLoad: 1, surface: 'asphalt', groundSpeedMs: 0,
    };
    this._prevHdg = 0;
    this._airborneTime = 0;
    this._groundRoll = 0;
  }

  /** place the aircraft; onGround => resting on its wheels at (x,z) */
  reset({ x, z, y, headingDeg, speed = 0, onGround = true, flapIndex = 0, throttle = 0, pitchDeg = 0 }) {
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
    this.rpm = throttle > 0 || !onGround ? this.spec.engine.idleRpm + throttle * 1500 : this.spec.engine.idleRpm;
    this.engineRunning = true;
    this.fuel.left = this.fuel.right = this.spec.fuel.capacity / 2;
    this.gearDown = true; this.gearPos = 1;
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

    // ---------- systems ----------
    const flapTarget = sp.flaps.positions[this.flapIndex];
    const fs = sp.flaps.speedDegPerSec * dt;
    this.flapsMoving = Math.abs(this.flapsDeg - flapTarget) > 0.01;
    this.flapsDeg += clamp(flapTarget - this.flapsDeg, -fs, fs);
    const flapMax = sp.flaps.positions[sp.flaps.positions.length - 1];
    const flapFrac = flapMax > 0 ? this.flapsDeg / flapMax : 0;

    const rho = airDensity(this.pos.y);
    const sigma = rho / 1.225;
    const fuelTotal = this.fuel.left + this.fuel.right;
    if (fuelTotal <= 0.01) this.engineRunning = false;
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

    // ---------- engine & propeller ----------
    const thr = this.engineRunning ? c.throttle : 0;
    const targetRpm = this.engineRunning
      ? E.idleRpm + thr * (E.staticRpm - E.idleRpm) + Math.min(V, 70) * E.rpmPerMs * (0.3 + 0.7 * thr)
      : Math.min(V, 70) * 12;
    this.rpm += (Math.min(targetRpm, E.maxRpm) - this.rpm) * Math.min(1, dt / 0.7);
    const power = this.engineRunning ? E.maxPower * Math.pow(sigma, 1.1) * (0.04 + 0.96 * thr) : 0;
    let thrust = Math.min(power * E.staticThrustPerWatt, (power * E.propEfficiency) / Math.max(V, 1));
    thrust -= (1 - thr) * V * E.windmillDrag;
    if (this.engineRunning) {
      const gph = (E.gphIdle ?? 1.8) + (E.gphRange ?? 9.5) * thr * sigma;
      const burn = (gph / 3600) * dt;
      this.fuel.left = Math.max(0, this.fuel.left - burn / 2);
      this.fuel.right = Math.max(0, this.fuel.right - burn / 2);
    }
    // slipstream: extra dynamic pressure over the tail from the propeller
    const qTail = qd + E.slipstream * Math.max(0, thrust);

    // ---------- aerodynamic coefficients ----------
    const p = -this.omega.z, qr = this.omega.x, r = -this.omega.y; // std roll/pitch/yaw rates
    const S = A.S, b = A.b, cbar = A.c;
    const aStall = (A.alphaStall - flapFrac * A.flapStallReduce);
    const clLin = A.CL0 + A.CLflap * flapFrac + A.CLa * alpha;
    let CL;
    if (alpha > aStall) {
      const clMax = A.CL0 + A.CLflap * flapFrac + A.CLa * aStall;
      const t = clamp((alpha - aStall) / (8 * RAD), 0, 1);
      CL = clMax * (1 - t) + (1.05 * Math.sin(2 * alpha)) * t;
      CL = Math.min(CL, clMax);
    } else if (alpha < -A.alphaStallNeg) {
      const clMin = A.CL0 + A.CLflap * flapFrac - A.CLa * A.alphaStallNeg;
      const t = clamp((-A.alphaStallNeg - alpha) / (8 * RAD), 0, 1);
      CL = clMin * (1 - t) + (1.05 * Math.sin(2 * alpha)) * t;
    } else CL = clLin;
    const stalled = alpha > aStall;
    // ground effect
    const agl = this.state.aglM ?? 100;
    const hb = Math.max(0.05, agl / b);
    const ge = (16 * hb * hb) / (1 + 16 * hb * hb);
    const CD = A.CD0 + A.CDflap * flapFrac + A.k * CL * CL * ge + 1.1 * Math.sin(alpha) ** 2 + (stalled ? 0.05 : 0) + (this.gearPos * (A.CDgear || 0));
    const CY = A.CYb * beta + A.CYdr * c.rudder * (qTail / Math.max(qd, 1)) * 0.6;

    // stall buffet / wing drop
    let stallRoll = 0;
    if (stalled && V > 10) stallRoll = Math.sin(performance.now() * 0.011) * 0.02 + A.stallWingDrop * Math.sign(beta || 0.01);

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
    const assist = this.assist && !this.state.onGround;
    let elevIn = c.elevator;
    let levelRoll = 0;
    if (assist) {
      _right.set(1, 0, 0).applyQuaternion(q);
      _up.set(0, 1, 0).applyQuaternion(q);
      const bank = Math.atan2(-_right.y, _up.y);
      const cb = Math.cos(bank);
      // turn assist: add the back pressure a level banked turn needs:
      // extra lift (n = 1/cos bank) plus the turn's own pitch rate, which
      // the pitch damping would otherwise fight
      if (Math.abs(bank) < 1.05 && qd > 50 && Math.abs(c.elevator) < 0.6) {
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
      if (Math.abs(c.aileron) > 0.05 || Math.abs(bank) > 65 * RAD) this._bankHold = null;
      else if (this._bankHold === null && Math.abs(p) < 4 * RAD) this._bankHold = Math.abs(bank) < 4 * RAD ? 0 : bank;
      if (this._bankHold !== null) levelRoll = clamp(-A.assistBankHold * (bank - this._bankHold), -0.01, 0.01);
      // pitch hold with automatic trim: as soon as W/S are released, hold
      // the current flight path (near level -> exactly
      // level). Kills the phugoid, so the nose no longer rears up or
      // porpoises on its own when power or speed change.
      const aLimit = aStall - 3 * RAD;
      const cbc = Math.max(cb, 0.5);
      const qT = Math.abs(bank) < 1.05 ? (G / Math.max(V, 20)) * (1 / cbc - cbc) : 0;
      const qBody = qr - qT; // pitch rate apart from the turn itself
      const gamma = Math.asin(clamp(this.vel.y / Math.max(this.vel.length(), 1), -1, 1));
      if (Math.abs(c.elevator) > 0.04 || Math.abs(bank) > 65 * RAD || qd < 50) this._gammaHold = null;
      else if (this._gammaHold === null) {
        // lead the capture by the pitch motion the pilot started, so a short tap counts
        const g = gamma + clamp(qBody, -8 * RAD, 8 * RAD) * 0.25;
        this._gammaHold = Math.abs(g) < 1.2 * RAD ? 0 : clamp(g, -15 * RAD, 8 * RAD);
      }
      if (this._gammaHold !== null) {
        // never hold a climb the wing cannot sustain: ease the target down when slow
        const vMin = (sp.vspeeds.vs1 * (1 - flapFrac) + sp.vspeeds.vs0 * flapFrac) * 0.5144 * 1.3;
        // (with climb power it only gives way down to level flight)
        const floor = c.throttle > 0.7 ? Math.min(this._gammaHold, 0) : -20 * RAD;
        const tgt = Math.max(floor, this._gammaHold - Math.max(0, vMin - V) * 0.06);
        let qCmd = clamp((tgt - gamma) * 0.5, -4 * RAD, 4 * RAD);
        // close to the stall: lower the nose briskly, whatever the hold says
        if (alpha > aLimit) qCmd = Math.min(qCmd, -(alpha - aLimit) * 3);
        const qErr = qCmd - qBody;
        const gain = clamp(980 / Math.max(qTail, 1), 0.4, 2.5); // elevator power grows with q
        if (!(alpha > aLimit && qErr > 0)) this._pitchI = clamp(this._pitchI + qErr * A.assistPitchI * gain * dt, -0.7, 0.7);
        elevIn += qErr * A.assistPitchP * gain;
      }
      elevIn += this._pitchI;
      // stall protection: the elevator cannot hold the wing past ~3 deg below
      // the stall; beyond that it pushes the nose down by itself
      if (alpha > aLimit) elevIn = Math.min(elevIn, 0.15) - (alpha - aLimit) * 3 * -A.Cma / A.Cmde;
    } else {
      this._gammaHold = null;
      if (this.state.onGround || !this.assist) this._pitchI = 0;
    }
    const elev = clamp(elevIn + c.trim, -1, 1);
    const Cnb = A.Cnb + (assist ? A.assistCnb : 0); // assist: auto-coordination (kills sideslip)
    const rateK = 0.25 * rho * V * S; // qd*S * (x / 2V)
    const Lroll = qd * S * b * (A.Clb * beta + A.Clda * c.aileron + stallRoll + levelRoll) + rateK * b * b * (A.Clp * p + A.Clr * r);
    const Mpitch = qd * S * cbar * (A.Cm0 + A.Cma * alpha + A.Cmflap * flapFrac) + qTail * S * cbar * A.Cmde * elev + rateK * cbar * cbar * A.Cmq * qr
      + thrust * (E.thrustPitchArm || 0);
    let Nyaw = qd * S * b * (Cnb * beta + A.Cnda * c.aileron) + qTail * S * b * A.Cndr * c.rudder + rateK * b * b * (A.Cnr * r + A.Cnp * p)
      - (this.assist ? 0 : thrust * (E.pFactor || 0) * (this.state.onGround ? 1 : 0.3));
    // tailwheel aircraft want to swap ends on the ground (ground loop); the
    // assist damps the yaw rate there like an attentive pilot on the pedals
    if (this.assist && this.state.onGround && sp.gear.tailwheel && Math.abs(c.rudder) < 0.05) Nyaw -= r * sp.mass * 9;
    // body torque in our axes: x pitch-up, y yaw-left, z roll-left
    _Tw.set(Mpitch, -Nyaw, -Lroll);

    // to world
    _Fw.copy(_Fb).applyQuaternion(q);
    _sfAcc.copy(_Fw); // specific force (non-gravity) accumulator
    _Fw.y -= sp.mass * G;

    // ---------- ground contact ----------
    _omW.copy(this.omega).applyQuaternion(q);
    _fwd.set(0, 0, -1).applyQuaternion(q);
    _up.set(0, 1, 0).applyQuaternion(q);
    let anyContact = false;
    let surfaceType = null;
    const torqueW = _tmp2.set(0, 0, 0);
    for (const wh of this.wheels) {
      if (!this.gearDown && wh.retractable) { wh.contact = false; continue; }
      _r.copy(wh.p).applyQuaternion(q);
      const wx = this.pos.x + _r.x, wy = this.pos.y + _r.y, wz = this.pos.z + _r.z;
      const g = this.world.groundAt(wx, wz, _ground);
      const pen = g.h - wy;
      wh.wasContact = wh.contact;
      if (pen <= 0) { wh.contact = false; wh.compression = 0; continue; }
      if (g.type === 'water') { this.crash('Im Wasser gelandet'); return; }
      wh.contact = true;
      anyContact = true;
      surfaceType = g.type;
      wh.compression = pen;
      const n = g.normal;
      _pv.crossVectors(_omW, _r).add(this.vel);
      const vn = _pv.dot(n);
      if (!wh.wasContact && -vn > sp.gear.maxImpact) { this.crash(`Fahrwerk gebrochen (${Math.round(-vn * 196.85)} ft/min)`); return; }
      if (pen > sp.gear.maxCompression) { this.crash('Fahrwerk zusammengebrochen'); return; }
      if (!wh.wasContact && wh.main) this.events.push({ type: 'touch', vs: vn, wheel: wh.name });
      let Fn = wh.k * pen - wh.c * vn;
      if (Fn < 0) Fn = 0;
      // wheel direction on the ground plane
      const steer = wh.steer ? -c.rudder * wh.steer * clamp(1.2 - this.state.gs / 40, 0.25, 1) : 0;
      _wf.copy(_fwd);
      if (steer) _wf.applyAxisAngle(_up, steer);
      _wf.addScaledVector(n, -_wf.dot(n)).normalize();
      _ws.crossVectors(_wf, n).normalize();
      const vf = _pv.dot(_wf), vs = _pv.dot(_ws);
      const ph = g.phys;
      const brake = wh.brake ? Math.max(c.brake, c.parkingBrake ? 1 : 0) : 0;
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
    // structural contact points (wing tips, propeller, tail, belly)
    for (const cp of this.points) {
      _r.copy(cp.p).applyQuaternion(q);
      const px = this.pos.x + _r.x, py = this.pos.y + _r.y, pz = this.pos.z + _r.z;
      const g = this.world.groundAt(px, pz, _ground);
      const pen = g.h - py;
      if (pen <= 0) continue;
      if (cp.skid && g.type !== 'water') {
        _pv.crossVectors(_omW, _r).add(this.vel);
        const vn = _pv.dot(g.normal);
        if (-vn > 3) { this.crash(cp.label); return; }
        const Fn = Math.max(0, 60000 * pen - 4000 * vn);
        _F.copy(g.normal).multiplyScalar(Fn);
        _tmp.copy(_pv).addScaledVector(g.normal, -vn);
        if (_tmp.lengthSq() > 1e-4) _F.addScaledVector(_tmp.normalize(), -0.5 * Fn);
        _Fw.add(_F);
        _tmp.crossVectors(_r, _F);
        torqueW.add(_tmp);
        this.events.push({ type: 'scrape' });
        continue;
      }
      this.crash(g.type === 'water' ? 'Ins Wasser gestürzt' : cp.label);
      return;
    }
    // body/terrain catch-all (e.g. flying into a mountain side)
    const gc = this.world.groundAt(this.pos.x, this.pos.z, _ground);
    if (this.pos.y < gc.h + 0.3) { this.crash(gc.type === 'water' ? 'Ins Wasser gestürzt' : 'Bodenberührung'); return; }

    // ---------- integrate ----------
    const m = sp.mass + (this.fuel.left + this.fuel.right) * 2.72 - sp.fuel.capacity * 1.36;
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
    this.state.onGround = anyContact;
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
  }

  crash(reason) {
    if (this.crashed) return;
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
