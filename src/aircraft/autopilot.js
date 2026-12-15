// Autopilot + autothrottle for every aircraft.
//
// Outer loops only: the autopilot decides a bank angle and a flight-path
// angle, the flight model's own assist loops (pitch hold with auto-trim,
// roll-rate control) fly them. That keeps it stable for the Cub as well as
// for the A380.
//
// Lateral modes:   HDG  hold the selected heading
//                  NAV  direct to the selected airport
//                  APPR fly to the extended centre line of the selected
//                       runway, capture the localizer and the 3 deg glide
//                       slope, flare and land (autoland)
// Vertical modes:  ALT  climb / descend with the selected V/S to the selected
//                       altitude and hold it
//                  VS   hold the selected vertical speed
//                  (APPR adds G/S and FLARE)
// A/THR:           hold the selected speed with the throttle
import * as THREE from 'three';

const RAD = Math.PI / 180;
const FT = 0.3048;
const KT = 0.5144;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap180 = (d) => ((d % 360) + 540) % 360 - 180;
const GS_ANGLE = 3 * RAD;

export function apProfile(spec) {
  const airliner = !!(spec.fbw && spec.groundSpoilers);
  const jet = spec.engine.type === 'jet';
  const vapp = spec.starts?.final?.speed ? spec.starts.final.speed / KT : spec.vspeeds.vs0 * 1.6;
  return {
    airliner,
    maxBank: (airliner ? 25 : jet ? 30 : 22) * RAD,
    rollRate: (airliner ? 5 : jet ? 15 : 8) * RAD,
    vsDefault: airliner ? 1800 : jet ? 3000 : spec.id === 'cub' ? 400 : 700,
    vsMax: airliner ? 4000 : jet ? 12000 : spec.id === 'cub' ? 700 : 1200,
    flareFt: spec.flareFt || (airliner ? 50 : jet ? 45 : 28),
    vapp: Math.round(vapp),
    cruise: Math.round(airliner ? 250 : jet ? 350 : spec.id === 'cub' ? 65 : 105),
    // jets: no afterburner from the autothrottle
    thrMax: jet ? spec.engine.milAt ?? 1 : 1,
    // the aim point lies this far past the threshold
    aim: airliner ? 350 : jet ? 300 : 150,
  };
}

export class Autopilot {
  constructor(fm) {
    this.fm = fm;
    this.prof = apProfile(fm.spec);
    this.on = false;
    this.athr = false;
    this.lat = 'HDG';
    this.vert = 'ALT';
    this.hdg = 0; // deg
    this.alt = 3000; // ft
    this.vs = this.prof.vsDefault; // fpm (magnitude used by ALT, signed by VS)
    this.spd = this.prof.cruise; // kt
    this.target = null; // airport id for NAV / APPR
    this.rwy = null; // { idx, dir } chosen runway end
    this.phase = ''; // APPR sub phase: 'ZUM ANFLUG', 'LOC', 'G/S', 'FLARE'
    this.bankTgt = null;
    this.gammaTgt = null;
    this._thrI = 0;
    this._iasPrev = 0;
    this._iasRate = 0;
    this._gearWarned = false;
  }

  reset() {
    this.on = false; this.athr = false; this.lat = 'HDG'; this.vert = 'ALT';
    this.phase = ''; this.bankTgt = this.gammaTgt = null; this._gearWarned = false;
  }

  msg(text, color) { this.fm.events.push({ type: 'ap', text, color }); }

  /** engage / disengage; sync the targets to the current flight state */
  setOn(on, reason) {
    const fm = this.fm, st = fm.state;
    if (on && (fm.spec.heli || fm.spec.engine.type === 'winch')) { this.msg(fm.spec.heli ? 'Kein Autopilot im Hubschrauber – die Flughilfe hält die Lage' : 'Kein Autopilot im Segelflugzeug', '#ffb3a8'); return false; }
    if (on && (st.onGround || fm.crashed)) { this.msg('Autopilot nur in der Luft', '#ffb3a8'); return false; }
    if (on === this.on) return true;
    this.on = on;
    if (on) {
      fm.maneuver = false;
      if (this.lat === 'HDG') this.hdg = Math.round(st.hdg);
      if (this.vert === 'ALT' && this._sync !== false) this.alt = Math.round(st.altFt / 100) * 100;
      if (this.vert === 'VS') this.vs = Math.round(st.vsFpm / 100) * 100;
      this.msg('Autopilot AN', '#9ff0b5');
    } else {
      this.bankTgt = this.gammaTgt = null;
      if (this.lat === 'APPR') { this.lat = 'HDG'; this.phase = ''; }
      fm._gammaHold = null; fm._bankHold = null;
      this.msg(reason || 'Autopilot AUS', '#ffcf5a');
    }
    return true;
  }

  setAthr(on, reason) {
    const fm = this.fm;
    if (on && (fm.spec.heli || fm.spec.engine.type === 'winch')) return;
    if (on === this.athr) return;
    this.athr = on;
    if (on) {
      this._thrI = fm.controls.throttle;
      if (fm.state.iasKt > 40) this.spd = Math.round(fm.state.iasKt);
      this.msg('Autothrottle AN', '#9ff0b5');
    } else this.msg(reason || 'Autothrottle AUS', '#ffcf5a');
  }

  setLat(mode) {
    const fm = this.fm;
    if ((mode === 'NAV' || mode === 'APPR') && !this.target) {
      const near = fm.world.nearestAirport(fm.pos.x, fm.pos.z);
      this.target = near.airport.id;
    }
    if (mode === 'HDG' && this.lat !== 'HDG') this.hdg = Math.round(fm.state.hdg);
    this.lat = mode;
    this.phase = '';
    if (mode === 'APPR') {
      this.chooseRunway();
      this._gearWarned = false;
      if (!this.athr) this.setAthr(true);
      this.spd = this.prof.vapp;
    }
  }

  setVert(mode) {
    if (mode === 'VS' && this.vert !== 'VS') this.vs = Math.round(this.fm.state.vsFpm / 100) * 100;
    if (mode === 'ALT' && this.vert !== 'ALT') this.vs = Math.max(Math.abs(this.vs), this.prof.vsDefault);
    this.vert = mode;
  }

  setTarget(id) {
    this.target = id;
    this.rwy = null;
    if (this.lat === 'APPR') this.chooseRunway();
  }

  airport() { return this.target ? this.fm.world.airportById(this.target) : null; }

  /** pick the runway end into the wind (if not chosen by the pilot) */
  chooseRunway(force) {
    const ap = this.airport();
    if (!ap) return;
    if (this.rwy && !force && this.rwy.ap === ap.id) return;
    const w = this.fm.world.wind;
    let dir = 1;
    if (w.speed > 0.5) dir = Math.cos((w.fromDeg - ap.heading) * RAD) >= 0 ? 1 : -1;
    else {
      // calm: the end that is nearer to the aircraft's way in
      const { s } = ap.toLocal(this.fm.pos.x, this.fm.pos.z);
      dir = s < 0 ? 1 : -1;
    }
    this.rwy = { ap: ap.id, idx: 0, dir };
  }

  runwayList() {
    const ap = this.airport();
    if (!ap) return [];
    const out = [];
    ap.runways.forEach((rw, idx) => {
      out.push({ idx, dir: 1, name: rw.desA || ap.numberA });
      out.push({ idx, dir: -1, name: rw.desB || ap.numberB });
    });
    return out;
  }

  runwayName() {
    const ap = this.airport();
    if (!ap || !this.rwy) return '';
    const rw = ap.runways[this.rwy.idx];
    return this.rwy.dir > 0 ? rw.desA || ap.numberA : rw.desB || ap.numberB;
  }

  /** approach geometry: distance to the aim point, cross track, course */
  geometry() {
    const ap = this.airport();
    const fm = this.fm;
    const rw = ap.runways[this.rwy.idx];
    const dir = this.rwy.dir;
    const { s, t } = ap.toLocal(fm.pos.x, fm.pos.z);
    const sAim = dir > 0 ? rw.s0 + this.prof.aim : rw.s1 - this.prof.aim;
    const sThr = dir > 0 ? rw.s0 : rw.s1;
    const D = (sAim - s) * dir; // metres before the aim point
    const xte = (t - rw.t) * dir; // + = right of the centre line (looking down the approach)
    const crs = (ap.heading + (dir > 0 ? 0 : 180)) % 360;
    return { ap, rw, dir, D, xte, crs, sAim, sThr, distThr: (sThr - s) * dir };
  }

  /** bank angle that turns onto a track (deg) */
  bankForTrack(trk, useTrack = true) {
    const st = this.fm.state;
    const cur = useTrack && st.gs > 20 ? st.track : st.hdg;
    const err = wrap180(trk - cur);
    return clamp(err * 2.2 * RAD, -this.prof.maxBank, this.prof.maxBank);
  }

  update(dt) {
    const fm = this.fm, st = fm.state, c = fm.controls;
    // airspeed trend for the autothrottle
    if (dt > 0) {
      const r = (st.iasKt - this._iasPrev) / dt;
      this._iasRate += (r - this._iasRate) * Math.min(1, dt * 2);
      this._iasPrev = st.iasKt;
    }
    if (fm.crashed) { if (this.on || this.athr) { this.on = false; this.athr = false; } return; }

    if (this.on) {
      // the pilot takes over by moving the stick
      if (Math.abs(c.elevator) > 0.05 || Math.abs(c.aileron) > 0.08) this.setOn(false, 'Autopilot AUS – Pilot steuert');
      else if (fm.maneuver) this.setOn(false, 'Autopilot AUS – Manövermodus');
      else if (st.onGround) {
        this.setOn(false, this.phase === 'FLARE' ? 'Aufgesetzt – Autopilot AUS. B bremsen!' : 'Autopilot AUS – Bodenkontakt');
        if (this.athr) { this.athr = false; c.throttle = 0; }
      }
    }
    if (this.athr && st.onGround && st.gs < 5 && !this.on) this.setAthr(false);

    if (this.on) this.updateModes(dt);
    else { this.bankTgt = this.gammaTgt = null; }

    if (this.athr) {
      let tgt = this.spd;
      // protections: never below 1.25 x stall with the current flaps, never above Vno
      const vs = fm.spec.vspeeds;
      const flapFrac = fm.flapsDeg / Math.max(1e-3, fm.spec.flaps.positions[fm.spec.flaps.positions.length - 1] || 1);
      const vMin = (vs.vs1 * (1 - flapFrac) + vs.vs0 * flapFrac) * 1.25;
      tgt = clamp(tgt, vMin, vs.vno);
      if (this.phase === 'FLARE') {
        // retard: idle in the flare
        if (st.aglFt < (fm.spec.retardFt || 1e9)) c.throttle = Math.max(0, c.throttle - dt * 0.6);
        this._thrI = c.throttle;
      } else {
        const err = tgt - (st.iasKt + this._iasRate * 4);
        this._thrI = clamp(this._thrI + err * 0.004 * dt * 4, 0, this.prof.thrMax);
        c.throttle = clamp(this._thrI + err * 0.03, 0, this.prof.thrMax);
      }
    }
  }

  updateModes(dt) {
    const fm = this.fm, st = fm.state;
    const V = Math.max(fm.vel.length(), 15);
    let bank = 0, vsT = 0; // vsT: m/s
    let vertMode = this.vert;

    // ---- lateral ----
    if (this.lat === 'HDG') bank = this.bankForTrack(this.hdg, false);
    else if (this.lat === 'NAV') {
      const ap = this.airport();
      if (!ap) { this.lat = 'HDG'; this.hdg = Math.round(st.hdg); }
      else {
        const dx = ap.x - fm.pos.x, dz = ap.z - fm.pos.z;
        const d = Math.hypot(dx, dz);
        let brg = Math.atan2(dx, -dz) / RAD;
        if (brg < 0) brg += 360;
        if (d < 1500) {
          this.lat = 'HDG'; this.hdg = Math.round(st.hdg);
          this.msg(`${ap.id} erreicht – Kurs halten`, '#9ff0b5');
        }
        bank = this.bankForTrack(brg);
        this.navInfo = { dist: d, brg };
      }
    } else if (this.lat === 'APPR') {
      if (!this.rwy) this.chooseRunway();
      const g = this.geometry();
      const iaf = this.prof.airliner ? 16000 : fm.spec.engine.type === 'jet' ? 12000 : 7500;
      // in the capture cone ahead of the runway? otherwise fly to a point on the centre line
      const inCone = g.D > iaf * 0.6 && Math.abs(g.xte) < g.D * 0.36 + 300 && Math.abs(wrap180(st.track - g.crs)) < 100;
      if (this.phase === '' || this.phase === 'ZUM ANFLUG') {
        if (inCone) this.phase = 'LOC*';
        else this.phase = 'ZUM ANFLUG';
      }
      if (this.phase === 'ZUM ANFLUG') {
        // point on the extended centre line
        const p = g.ap.toWorld(g.sAim - g.dir * iaf, g.rw.t, new THREE.Vector3());
        const dx = p.x - fm.pos.x, dz = p.z - fm.pos.z;
        let brg = Math.atan2(dx, -dz) / RAD;
        if (brg < 0) brg += 360;
        if (Math.hypot(dx, dz) < 1800) this.phase = 'LOC*';
        bank = this.bankForTrack(brg);
        this.navInfo = { dist: Math.hypot(dx, dz), brg };
      } else {
        // localizer: intercept angle shrinks as the centre line comes closer
        const k = g.D < 4000 ? 0.09 : 0.05; // deg per metre
        const corr = clamp(-g.xte * k, -45, 45);
        bank = this.bankForTrack(g.crs + corr);
        if (Math.abs(g.xte) < 120 && Math.abs(wrap180(st.track - g.crs)) < 15 && this.phase === 'LOC*') this.phase = 'LOC';
        if (g.D < -200 && this.phase !== 'FLARE' && this.phase !== 'G/S' || g.D < -900 && this.phase === 'G/S') { this.phase = 'ZUM ANFLUG'; this.msg('Durchstarten – neuer Anflug', '#ffcf5a'); }
        this.navInfo = { dist: Math.max(0, g.distThr), brg: g.crs };
      }
      // before the glide slope: descend (or climb) to the height of the glide
      // slope at the turn-in point, but stay clear of the terrain ahead
      if (this.phase === 'ZUM ANFLUG' || this.phase === 'LOC*') {
        const yInt = g.ap.elev + fm.restHeight + iaf * Math.tan(GS_ANGLE) - 40;
        const yTerr = this.terrainAhead() + (this.prof.airliner ? 450 : 300);
        this.apprAlt = Math.round(Math.max(Math.min(this.alt * FT, yInt), yTerr) / FT / 100) * 100;
        vertMode = 'APPRALT';
      }
      // ---- glide slope ----
      if (this.phase === 'LOC' || this.phase === 'G/S' || this.phase === 'FLARE') {
        const yGs = g.ap.elev + fm.restHeight + Math.max(0, g.D) * Math.tan(GS_ANGLE);
        const nominal = -st.groundSpeedMs * Math.tan(GS_ANGLE);
        const dev = yGs - fm.pos.y;
        // (also captured from above: then it descends more steeply onto the path)
        if (this.phase === 'LOC') { this.phase = 'G/S'; this._gsCap = false; }
        if (!this._gsCap && Math.abs(dev) < 30) { this._gsCap = true; this.msg('Gleitpfad erfasst', '#9ff0b5'); }
        if (this.phase === 'G/S' || this.phase === 'FLARE') {
          vertMode = 'GS';
          vsT = clamp(nominal + dev * 0.18, nominal * 2.6, 0.5);
          if (!this._gearWarned && g.D < (this.prof.airliner ? 9000 : 4000) && (!fm.gearDown || fm.flapIndex < fm.spec.flaps.positions.length - 1)) {
            this._gearWarned = true;
            const need = [];
            if (!fm.gearDown && fm.spec.gear.retractable) need.push('Fahrwerk (G)');
            if (!fm.spec.flaps.none && fm.flapIndex < fm.spec.flaps.positions.length - 1) need.push('Klappen LANDEN (F)');
            if (need.length) this.msg(need.join(' + ') + ' nicht vergessen!', '#ffcf5a');
          }
          const agl = st.aglFt;
          if (this.phase === 'G/S' && agl > 0 && (agl < this.prof.flareFt || st.aglM < -fm.vel.y * 2.2)) { this.phase = 'FLARE'; this.msg('FLARE', '#9ff0b5'); }
          if (this.phase === 'FLARE') {
            const h = Math.max(0, st.aglM);
            vsT = -(0.4 + h * (fm.spec.flareK || 0.2));
            // keep the wings level and straight on the centre line
            bank = clamp(bank, -5 * RAD, 5 * RAD);
          }
        }
      }
    }

    // ---- vertical ----
    if (vertMode === 'ALT' || vertMode === 'APPRALT') {
      const err = ((vertMode === 'ALT' ? this.alt : this.apprAlt) - st.altFt) * FT;
      const lim = Math.abs(this.vs) / 196.85;
      vsT = clamp(err * 0.09, -lim, lim);
    } else if (vertMode === 'VS') {
      vsT = this.vs / 196.85;
    }
    // don't fly into the ground with V/S down (except on the glide slope)
    if (vertMode !== 'GS' && st.aglFt < 300 && vsT < 0) vsT *= clamp((st.aglFt - 100) / 200, 0, 1);

    this.bankTgt = bank;
    this.gammaTgt = Math.asin(clamp(vsT / V, -0.35, 0.3));
    this.vertActive = vertMode;
  }

  /** highest terrain in the next ~3 km along the track */
  terrainAhead() {
    const fm = this.fm, t = this.fm.world.terrain;
    const v = fm.vel, gs = Math.max(1, Math.hypot(v.x, v.z));
    let h = -1e9;
    for (let d = 0; d <= 3000; d += 500) {
      h = Math.max(h, t.heightAt(fm.pos.x + (v.x / gs) * d, fm.pos.z + (v.z / gs) * d));
    }
    return Math.max(h, 0);
  }

  /** short mode line like a flight-mode annunciator */
  fma() {
    if (!this.on && !this.athr) return '';
    const parts = [];
    if (this.athr) parts.push(this.phase === 'FLARE' ? 'RETARD' : `SPD ${this.spd}`);
    if (this.on) {
      if (this.lat === 'APPR') parts.push(this.phase === 'ZUM ANFLUG' ? 'NAV' : this.phase === 'LOC*' ? 'LOC*' : this.phase === 'FLARE' ? 'FLARE' : 'LOC', this.phase === 'G/S' ? 'G/S' : this.phase === 'FLARE' ? '' : `ALT ${this.apprAlt ?? this.alt} · G/S*`);
      else parts.push(this.lat === 'HDG' ? `HDG ${String(this.hdg).padStart(3, '0')}` : `NAV ${this.target}`, this.vert === 'ALT' ? `ALT ${this.alt}` : `V/S ${this.vs > 0 ? '+' : ''}${this.vs}`);
      parts.push('AP');
    }
    return parts.filter(Boolean).join(' · ');
  }
}
