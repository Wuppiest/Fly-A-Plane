// Synthesised cockpit sounds (no audio files needed): engine, propeller,
// wind, rolling rumble, stall horn, flap motor, touchdown chirps, crash.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.volume = 0.8;
    this.ready = false;
    this._lastScrape = 0;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.master.connect(ctx.destination);
    // cabin "muffling"
    this.cabin = ctx.createBiquadFilter();
    this.cabin.type = 'lowpass';
    this.cabin.frequency.value = 1800;
    this.cabin.connect(this.master);

    const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = 0.98 * b + 0.02 * w; d[i] = w * 0.5 + b * 4; }
    this.noiseBuf = noiseBuf;
    const noise = () => { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; s.start(); return s; };

    // engine: firing pulses (saw + square sub) through a resonant low-pass
    this.engOsc = ctx.createOscillator(); this.engOsc.type = 'sawtooth';
    this.engSub = ctx.createOscillator(); this.engSub.type = 'square';
    this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.Q.value = 4;
    this.engGain = ctx.createGain(); this.engGain.gain.value = 0;
    const subGain = ctx.createGain(); subGain.gain.value = 0.5;
    this.engOsc.connect(this.engFilter); this.engSub.connect(subGain); subGain.connect(this.engFilter);
    this.engFilter.connect(this.engGain); this.engGain.connect(this.cabin);
    this.engOsc.start(); this.engSub.start();
    // propeller buzz
    this.propOsc = ctx.createOscillator(); this.propOsc.type = 'triangle';
    this.propGain = ctx.createGain(); this.propGain.gain.value = 0;
    this.propOsc.connect(this.propGain); this.propGain.connect(this.cabin); this.propOsc.start();
    // engine noise layer
    const en = noise();
    this.engNoiseFilter = ctx.createBiquadFilter(); this.engNoiseFilter.type = 'bandpass'; this.engNoiseFilter.Q.value = 0.8;
    this.engNoiseGain = ctx.createGain(); this.engNoiseGain.gain.value = 0;
    en.connect(this.engNoiseFilter); this.engNoiseFilter.connect(this.engNoiseGain); this.engNoiseGain.connect(this.cabin);
    // wind
    const wn = noise();
    this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.Q.value = 0.6;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    wn.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.master);
    // rolling rumble
    const rn = noise();
    this.rumbleFilter = ctx.createBiquadFilter(); this.rumbleFilter.type = 'lowpass'; this.rumbleFilter.frequency.value = 140;
    this.rumbleGain = ctx.createGain(); this.rumbleGain.gain.value = 0;
    rn.connect(this.rumbleFilter); this.rumbleFilter.connect(this.rumbleGain); this.rumbleGain.connect(this.master);
    // stall horn
    this.hornOsc = ctx.createOscillator(); this.hornOsc.type = 'square'; this.hornOsc.frequency.value = 1550;
    const hornF = ctx.createBiquadFilter(); hornF.type = 'bandpass'; hornF.frequency.value = 1550; hornF.Q.value = 3;
    this.hornGain = ctx.createGain(); this.hornGain.gain.value = 0;
    this.hornOsc.connect(hornF); hornF.connect(this.hornGain); this.hornGain.connect(this.master); this.hornOsc.start();
    // flap motor
    this.flapOsc = ctx.createOscillator(); this.flapOsc.type = 'sawtooth'; this.flapOsc.frequency.value = 180;
    const flapF = ctx.createBiquadFilter(); flapF.type = 'lowpass'; flapF.frequency.value = 600;
    this.flapGain = ctx.createGain(); this.flapGain.gain.value = 0;
    this.flapOsc.connect(flapF); flapF.connect(this.flapGain); this.flapGain.connect(this.master); this.flapOsc.start();
    // jet: turbine whine, core roar (engine noise layer) and afterburner rumble
    this.whineOsc = ctx.createOscillator(); this.whineOsc.type = 'sine';
    this.whineGain = ctx.createGain(); this.whineGain.gain.value = 0;
    this.whineOsc.connect(this.whineGain); this.whineGain.connect(this.cabin); this.whineOsc.start();
    const an = noise();
    this.abFilter = ctx.createBiquadFilter(); this.abFilter.type = 'lowpass'; this.abFilter.frequency.value = 160;
    this.abGain = ctx.createGain(); this.abGain.gain.value = 0;
    an.connect(this.abFilter); this.abFilter.connect(this.abGain); this.abGain.connect(this.master);
    // gear: hydraulic pump whine while the gear travels
    this.gearOsc = ctx.createOscillator(); this.gearOsc.type = 'sawtooth'; this.gearOsc.frequency.value = 95;
    const gearF = ctx.createBiquadFilter(); gearF.type = 'lowpass'; gearF.frequency.value = 420; gearF.Q.value = 2;
    this.gearGain = ctx.createGain(); this.gearGain.gain.value = 0;
    this.gearOsc.connect(gearF); gearF.connect(this.gearGain); this.gearGain.connect(this.cabin); this.gearOsc.start();
    // airframe buffet: spoilers / speed brake and gear hanging in the wind
    const bn = noise();
    this.buffetFilter = ctx.createBiquadFilter(); this.buffetFilter.type = 'lowpass'; this.buffetFilter.frequency.value = 110; this.buffetFilter.Q.value = 1.5;
    this.buffetGain = ctx.createGain(); this.buffetGain.gain.value = 0;
    bn.connect(this.buffetFilter); this.buffetFilter.connect(this.buffetGain); this.buffetGain.connect(this.master);
    // rain drumming on the windscreen
    const pn = noise();
    this.rainFilter = ctx.createBiquadFilter(); this.rainFilter.type = 'highpass'; this.rainFilter.frequency.value = 2600;
    this.rainGain = ctx.createGain(); this.rainGain.gain.value = 0;
    pn.connect(this.rainFilter); this.rainFilter.connect(this.rainGain); this.rainGain.connect(this.master);
    this._gearWasMoving = false;
    this.callouts = { said: {}, raOff: null, retard: false };
    this.ready = true;
  }

  setVolume(v) {
    this.volume = v;
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  /** silence the continuous sounds (menu/pause) */
  mute(on) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    if (on) for (const g of [this.engGain, this.propGain, this.engNoiseGain, this.windGain, this.rumbleGain, this.hornGain, this.flapGain, this.whineGain, this.abGain, this.gearGain, this.buffetGain, this.rainGain]) g.gain.setTargetAtTime(0, t, 0.08);
  }

  update(fm, extra = {}) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const st = fm.state;
    const rpm = fm.rpm;
    const run = fm.engineRunning && !fm.crashed;
    if (fm.spec.engine.type === 'jet') {
      this.updateJet(fm, t, run);
      if (fm.spec.engine.turboprop) {
        // turboprop: constant-speed propellers drone over a softer turbine whine
        const n = fm.spool;
        this.propOsc.frequency.setTargetAtTime(run ? 62 + 10 * n : 20, t, 0.2);
        this.propGain.gain.setTargetAtTime(run ? 0.07 + 0.11 * n : 0, t, 0.15);
        this.whineGain.gain.setTargetAtTime(run ? 0.015 + 0.02 * n : 0, t, 0.15);
      }
    } else if (fm.spec.engine.type === 'winch') {
      // no engine: silence, plus the variometer's climb beeps
      for (const g of [this.engGain, this.propGain, this.engNoiseGain, this.whineGain, this.abGain]) g.gain.setTargetAtTime(0, t, 0.1);
      this.updateVario(fm, t);
    } else {
      this.whineGain.gain.setTargetAtTime(0, t, 0.1);
      this.abGain.gain.setTargetAtTime(0, t, 0.1);
      this.updatePiston(fm, t, rpm, run);
    }
    if (fm.spec.engine.type !== 'winch' && this.varioGain) this.varioGain.gain.setTargetAtTime(0, t, 0.05);
    const v = st.tas || 0;
    this.windFilter.frequency.setTargetAtTime(400 + v * 18, t, 0.1);
    this.windGain.gain.setTargetAtTime(fm.crashed ? 0 : Math.min(0.32, (v / 60) ** 2 * 0.16), t, 0.1);
    const rumble = st.onGround && !fm.crashed ? Math.min(0.5, st.groundSpeedMs / 20) * (st.surface === 'asphalt' ? 0.5 : 1) : 0;
    this.rumbleGain.gain.setTargetAtTime(rumble, t, 0.05);
    this.hornGain.gain.setTargetAtTime(st.stall && !fm.crashed ? 0.11 : 0, t, 0.03);
    this.flapGain.gain.setTargetAtTime(fm.flapsMoving ? 0.03 : 0, t, 0.05);
    this.updateDetails(fm, t, v, extra);
  }

  /** gear pump and lock clunk, spoiler / gear buffet, reverser roar, rain, callouts */
  updateDetails(fm, t, v, extra) {
    const sp = fm.spec, st = fm.state;
    const dead = fm.crashed;
    // gear: pump whine while moving, a heavy clunk when it locks
    const moving = !!fm.gearMoving && !dead;
    this.gearGain.gain.setTargetAtTime(moving ? 0.035 : 0, t, 0.08);
    this.gearOsc.frequency.setTargetAtTime(moving ? 95 + 25 * (fm.gearPos || 0) : 80, t, 0.3);
    if (this._gearWasMoving && !moving && !dead) {
      this.burst({ freq: 70, q: 0.8, dur: 0.35, gain: 0.45, type: 'lowpass', toCabin: true });
      this.burst({ freq: 900, q: 1.5, dur: 0.08, gain: 0.12, toCabin: true });
    }
    this._gearWasMoving = moving;
    // buffet: spoilers in the airflow, extended gear doors / legs
    const q = (v / 75) ** 2;
    const gearOut = sp.gear.retractable ? (fm.gearPos || 0) : 0;
    const buffet = dead ? 0 : Math.min(0.5, q * ((fm.spoilers || 0) * 0.32 + gearOut * 0.07));
    this.buffetGain.gain.setTargetAtTime(buffet, t, 0.12);
    this.buffetFilter.frequency.setTargetAtTime(80 + 60 * Math.min(1, q), t, 0.2);
    // thrust reverser: louder, lower roar
    if ((fm.revPos || 0) > 0.05 && !dead) {
      const r = fm.revPos;
      this.engNoiseGain.gain.setTargetAtTime(0.05 + 0.32 * r * (0.4 + 0.6 * (fm.spool || 0)), t, 0.15);
      this.engNoiseFilter.frequency.setTargetAtTime(180 + 260 * (fm.spool || 0), t, 0.15);
    }
    // rain on the glass (only heard inside, stronger with speed)
    const wet = extra.wet || 0;
    this.rainGain.gain.setTargetAtTime(dead ? 0 : wet * (extra.cockpit ? 0.05 : 0.015) * (0.6 + Math.min(0.8, v / 120)), t, 0.3);
    this.updateCallouts(fm, st);
  }

  /** airliner radio-altitude callouts and "retard" (Airbus) on landing */
  updateCallouts(fm, st) {
    const sp = fm.spec;
    const C = this.callouts;
    if (!(sp.groundSpoilers && sp.engine.type === 'jet' && !sp.engine.turboprop && sp.fbw) || fm.crashed || !this.speech) return;
    if (st.onGround) { C.said = {}; C.retard = false; return; }
    // radio altitude above the lowest wheel (wheel gaps are only known with the gear down)
    let gap = Infinity;
    for (const wh of fm.wheels) if (wh.gap != null && (!wh.retractable || (fm.gearPos || 0) > 0.98)) gap = Math.min(gap, wh.gap);
    const ra = gap < Infinity ? gap * 3.281 : st.aglFt;
    if (ra > 1300) { C.said = {}; C.retard = false; return; }
    const desc = st.vsFpm < -100;
    const gearDown = !sp.gear.retractable || (fm.gearPos || 0) > 0.95;
    if (!desc || !gearDown) return;
    const calls = sp.boeing
      ? [[1000, 'one thousand'], [500, 'five hundred'], [100, 'one hundred'], [50, 'fifty'], [40, 'forty'], [30, 'thirty'], [20, 'twenty'], [10, 'ten']]
      : [[1000, 'one thousand'], [500, 'five hundred'], [100, 'hundred'], [50, 'fifty'], [40, 'forty'], [30, 'thirty'], [20, 'twenty'], [10, 'ten']];
    // say only the lowest altitude just passed (skip the ones overtaken by a fast descent)
    let next = null;
    for (const [h, w] of calls) if (ra < h && !C.said[h]) { next = [h, w]; }
    if (next) {
      for (const [h] of calls) if (h >= next[0]) C.said[h] = true;
      if (next[0] - ra < 60 || next[0] >= 500) this.speak(next[1]);
    }
    // Airbus: "retard" until the thrust levers are back at idle
    if (!sp.boeing && ra < 20 && !C.retard && fm.controls.throttle > 0.05) { C.retard = true; setTimeout(() => this.speak('retard'), 700); }
  }

  /** short synthetic cockpit voice (English, like the real aircraft) */
  speak(text) {
    const S = window.speechSynthesis;
    if (!S || !this.speech) return;
    if (S.speaking) S.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (!this._enVoice) {
      const vs = S.getVoices();
      this._enVoice = vs.find((x) => /en[-_]US/i.test(x.lang)) || vs.find((x) => /^en/i.test(x.lang)) || null;
    }
    if (this._enVoice) u.voice = this._enVoice;
    u.lang = 'en-US';
    u.rate = 1.25; u.pitch = 0.75;
    u.volume = Math.min(1, this.volume * 1.1);
    S.speak(u);
  }

  /** glider variometer: beeps faster and higher the stronger the climb, a low tone in strong sink */
  updateVario(fm, t) {
    const ctx = this.ctx;
    if (!this.varioOsc) {
      this.varioOsc = ctx.createOscillator(); this.varioOsc.type = 'sine';
      this.varioGain = ctx.createGain(); this.varioGain.gain.value = 0;
      this.varioOsc.connect(this.varioGain); this.varioGain.connect(this.master); this.varioOsc.start();
    }
    const st = fm.state, v = st.onGround || fm.crashed ? 0 : (st.vsLag ?? st.vsFpm) / 196.85; // m/s
    let on = false;
    if (v > 0.2) {
      const period = Math.max(0.12, 0.6 - v * 0.1);
      on = (t % period) < period * 0.55;
      this.varioOsc.frequency.setTargetAtTime(600 + v * 120, t, 0.03);
    } else if (v < -2.5) {
      on = true;
      this.varioOsc.frequency.setTargetAtTime(260, t, 0.1);
    }
    this.varioGain.gain.setTargetAtTime(on ? 0.05 : 0, t, 0.01);
  }

  updatePiston(fm, t, rpm, run) {
    const fire = (rpm / 60) * 2; // 4-cyl 4-stroke firing frequency
    this.engOsc.frequency.setTargetAtTime(Math.max(20, fire), t, 0.05);
    this.engSub.frequency.setTargetAtTime(Math.max(10, fire / 2), t, 0.05);
    this.engFilter.frequency.setTargetAtTime(250 + rpm * 0.35, t, 0.05);
    const load = run ? 0.1 + 0.16 * fm.controls.throttle + rpm / 2700 * 0.08 : 0;
    this.engGain.gain.setTargetAtTime(load, t, 0.08);
    this.propOsc.frequency.setTargetAtTime(Math.max(10, (rpm / 60) * 2), t, 0.05);
    this.propGain.gain.setTargetAtTime(run ? 0.05 + 0.08 * (rpm / 2700) : Math.min(0.04, rpm / 20000), t, 0.08);
    this.engNoiseFilter.frequency.setTargetAtTime(300 + rpm * 0.5, t, 0.1);
    this.engNoiseGain.gain.setTargetAtTime(run ? 0.02 + 0.05 * fm.controls.throttle : 0, t, 0.1);
  }

  updateJet(fm, t, run) {
    const n = fm.spool, ab = fm.ab;
    for (const g of [this.engGain, this.propGain]) g.gain.setTargetAtTime(0, t, 0.1);
    this.whineOsc.frequency.setTargetAtTime(380 + fm.rpm * 9, t, 0.15);
    this.whineGain.gain.setTargetAtTime(run ? 0.025 + 0.035 * n : Math.min(0.02, fm.rpm / 1500), t, 0.15);
    this.engNoiseFilter.frequency.setTargetAtTime(220 + 520 * n, t, 0.15);
    this.engNoiseGain.gain.setTargetAtTime(run ? 0.04 + 0.16 * n : 0, t, 0.2);
    this.abGain.gain.setTargetAtTime(run ? ab * 0.55 : 0, t, 0.25);
  }

  burst({ freq = 800, q = 1, dur = 0.2, gain = 0.3, type = 'bandpass', toCabin = false }) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(toCabin ? this.cabin : this.master);
    s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }

  tone(freq, dur, gain = 0.12, type = 'sine', delay = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }

  touchdown(intensity) { this.burst({ freq: 2200, q: 2, dur: 0.18 + intensity * 0.2, gain: 0.08 + intensity * 0.25 }); this.burst({ freq: 120, q: 0.7, dur: 0.25, gain: 0.2 + intensity * 0.4, type: 'lowpass' }); }
  scrape() { const n = performance.now(); if (n - this._lastScrape < 250) return; this._lastScrape = n; this.burst({ freq: 1400, q: 0.5, dur: 0.3, gain: 0.15 }); }
  crash() { this.burst({ freq: 90, q: 0.5, dur: 1.6, gain: 0.9, type: 'lowpass' }); this.burst({ freq: 900, q: 0.4, dur: 1.0, gain: 0.5 }); this.burst({ freq: 3000, q: 0.6, dur: 0.6, gain: 0.25 }); }
  explosion() {
    // deep boom, a second rolling thunder and crackle
    this.burst({ freq: 55, q: 0.4, dur: 3.2, gain: 1.0, type: 'lowpass' });
    this.burst({ freq: 160, q: 0.5, dur: 2.2, gain: 0.7, type: 'lowpass' });
    this.burst({ freq: 1800, q: 0.3, dur: 1.4, gain: 0.35 });
  }
  click() { this.burst({ freq: 3000, q: 4, dur: 0.04, gain: 0.12, toCabin: true }); }
  apOff() { for (let i = 0; i < 3; i++) { this.tone(1500, 0.12, 0.09, 'square', i * 0.22); this.tone(1100, 0.1, 0.07, 'square', i * 0.22 + 0.11); } }
  thunder(distKm = 3) {
    if (!this.ready) return;
    // sound needs ~3 s per km; louder and sharper when close
    const delay = Math.min(9, distKm * 2.9) * 1000;
    const g = Math.max(0.15, 0.9 - distKm * 0.1);
    setTimeout(() => {
      this.burst({ freq: 70, q: 0.3, dur: 3.5 + distKm * 0.3, gain: g, type: 'lowpass' });
      this.burst({ freq: 180, q: 0.4, dur: 2.2, gain: g * 0.6, type: 'lowpass' });
      if (distKm < 2.5) this.burst({ freq: 1200, q: 0.3, dur: 0.5, gain: g * 0.4 });
    }, delay);
  }
  chime() { this.tone(880, 0.35, 0.1); this.tone(1320, 0.5, 0.08, 'sine', 0.12); }
}

// German instructor voice via the Web Speech API (if the browser offers it)
export class Voice {
  constructor() { this.enabled = true; this.voice = null; this._pick(); if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = () => this._pick(); }
  _pick() {
    if (!window.speechSynthesis) return;
    const vs = window.speechSynthesis.getVoices();
    this.voice = vs.find((v) => v.lang && v.lang.toLowerCase().startsWith('de')) || null;
  }
  say(text) {
    if (!this.enabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    if (this.voice) u.voice = this.voice;
    u.rate = 1.05;
    window.speechSynthesis.speak(u);
  }
  stop() { if (window.speechSynthesis) window.speechSynthesis.cancel(); }
}
