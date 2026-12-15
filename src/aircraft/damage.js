// Damage model: the airframe breaks where it hits something instead of
// exploding at the first touch. Contact samples sit on the wings, tail,
// nose / propeller, engines, belly and gear; every impact is rated by its
// speed and the hardness of what was hit and damages that part only:
//   wings      dents (more drag, less lift) or the outer part tears off
//              (lift asymmetry -> roll, aileron lost)
//   tail       elevator / rudder lose authority, stability goes
//   propeller  bent -> engine stops; jet engines fail and may burn
//   gear legs  collapse (the aircraft sinks onto that side)
//   fuselage   only a really violent impact destroys the aircraft (explosion)
import * as THREE from 'three';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const SIDE_NAME = ['Linker', 'Rechter'];

/** contact samples in model coordinates, from the spec's crash points */
function buildSamples(spec, bounds) {
  const S = [];
  const cps = spec.crashPoints || [];
  const tipL = cps.find((c) => /Linke Flügelspitze/.test(c.label));
  const tipR = cps.find((c) => /Rechte Flügelspitze/.test(c.label));
  const engs = spec.engines || [];
  const add = (pos, comp, extra = {}) => S.push({ p: new THREE.Vector3(...pos), comp, contact: false, obs: null, ...extra });
  // wings: tip (crash point) plus three points inboard
  for (const [tip, side] of [[tipL, 0], [tipR, 1]]) {
    if (!tip) continue;
    const [tx, ty, tz] = tip.pos;
    for (const u of [0.3, 0.55, 0.8, 1]) add([tx * u, ty - (1 - u) * 0.05, tz], 'wing', { side, u, label: tip.label });
  }
  let finAdded = false;
  for (const c of cps) {
    if (c === tipL || c === tipR) continue;
    const [x, y, z] = c.pos;
    const L = c.label;
    if (/Propeller/.test(L)) add(c.pos, 'prop', { label: L });
    else if (/Triebwerk/.test(L)) {
      let best = 0, bd = Infinity;
      engs.forEach((e, i) => { const d = Math.abs(e.x - x) + Math.abs(e.z - z) * 0.2; if (d < bd) { bd = d; best = i; } });
      add(c.pos, 'engine', { eng: best, label: L });
    } else if (/Höhenleitwerk/.test(L)) add(c.pos, 'hstab', { side: x < 0 ? 0 : 1, label: L });
    else if (/Heck/.test(L)) add(c.pos, 'tail', { label: L, skid: true });
    else if (/Bauch/.test(L)) add(c.pos, 'belly', { label: L });
    else if (/Nase/.test(L)) add(c.pos, 'body', { label: L, nose: true });
    else if (/Überschlagen/.test(L)) {
      const fin = bounds && z > bounds.max.z * 0.55 && y > 1;
      if (fin) finAdded = true;
      add(c.pos, fin ? 'fin' : 'body', { label: fin ? 'Seitenleitwerk getroffen' : L });
    } else add(c.pos, 'body', { label: L });
  }
  if (bounds) {
    const b = bounds;
    // nose and cabin roof (obstacles), fin and stabiliser if the spec has none
    add([0, (b.min.y + b.max.y) * 0.3, b.min.z + 0.3], 'body', { nose: true, label: 'Frontal aufgeschlagen' });
    add([0, 0, 0], 'body', { label: 'Rumpf aufgeschlagen' });
    if (!finAdded) add([0, b.max.y - 0.25, b.max.z - 0.5], 'fin', { label: 'Seitenleitwerk getroffen' });
    if (!S.some((s) => s.comp === 'hstab')) {
      const tail = cps.find((c) => /Heck/.test(c.label));
      const ty = tail ? tail.pos[1] + 0.2 : 0;
      const hs = (tipR ? tipR.pos[0] : b.max.x) * 0.3;
      for (const side of [0, 1]) add([(side ? 1 : -1) * hs, ty, b.max.z - 0.5], 'hstab', { side, label: 'Höhenleitwerk getroffen' });
    }
  }
  // engine fronts (bird's eye: what hits a tree or a building first)
  engs.forEach((e, i) => add([e.x, e.y, e.z - e.len / 2], 'engine', { eng: i, label: 'Triebwerk getroffen' }));
  // wheels (only against obstacles; the ground is the gear's job)
  (spec.gear.wheels || []).forEach((w, i) => add(w.pos, 'gear', { gear: i, label: 'Fahrwerk getroffen', obstacleOnly: true }));
  return S;
}

export class Damage {
  constructor(spec) {
    this.spec = spec;
    this.nEng = Math.max(1, (spec.engines || []).length);
    this.engX = (spec.engines || []).map((e) => e.x);
    this.robust = Math.cbrt(spec.mass / 1100); // big aircraft plough through branches
    this.samples = buildSamples(spec, null);
    this.reset();
  }

  /** the player knows the real model extents (fin, nose ...) */
  setBounds(box) {
    this.samples = buildSamples(this.spec, box);
    this.bounds = box;
  }

  reset() {
    this.wing = [{ hp: 1, lost: 0, fire: 0 }, { hp: 1, lost: 0, fire: 0 }];
    this.hstab = [1, 1];
    this.fin = 1;
    this.body = 1;
    this.prop = 1;
    this.eng = Array.from({ length: this.nEng }, () => ({ hp: 1, failed: false, fire: 0 }));
    this.gear = (this.spec.gear.wheels || []).map(() => false);
    this.destroyed = false;
    this.overloaded = false;
    this.reason = '';
    this.events = []; // { type: 'part' | 'hit' | 'fire' | 'gear' | 'tree', ... } for visuals and messages
    this.version = (this.version || 0) + 1;
    this.any = false;
    for (const s of this.samples || []) { s.contact = false; s.obs = null; }
    this._eff = null;
  }

  /** is the part a sample belongs to still there? */
  alive(s) {
    switch (s.comp) {
      case 'wing': return s.u <= 1 - this.wing[s.side].lost + 0.02;
      case 'hstab': return this.hstab[s.side] > 0;
      case 'fin': return this.fin > 0;
      case 'gear': return !this.gear[s.gear];
      default: return true;
    }
  }

  msg(text, color = '#ffb3a8') { this.events.push({ type: 'msg', text, color }); }

  changed() {
    this.version++; this.any = true; this._eff = null;
    // an engine outboard of a torn-off wing section goes with it
    this.eng.forEach((en, i) => {
      const x = this.engX[i];
      if (x === undefined || en.failed) return;
      const side = x < 0 ? 0 : 1;
      const w = this.wing[side];
      const tip = this.samples.find((s) => s.comp === 'wing' && s.side === side && s.u === 1);
      if (!tip || w.lost <= 0 || Math.abs(x) < Math.abs(tip.p.x) * (1 - w.lost)) return;
      en.failed = true; en.hp = 0; en.lost = true;
      this.events.push({ type: 'part', part: 'engine', eng: i, lost: true });
      this.msg(`Triebwerk ${i + 1} mit dem Flügel abgerissen`);
      this._eff = null;
    });
  }

  /**
   * An impact on a sample. v = impact speed (m/s, into the surface for hard
   * contacts), hard = 0..1 (tree canopy ~0.2, building 1), soft obstacles
   * scale with the aircraft's size. where: world position for the effects.
   * Returns true if the aircraft is destroyed.
   */
  impact(s, v, hard, what, where, soft = false) {
    if (this.arcade) return false; // arcade: nothing breaks
    if (this.destroyed) return true;
    const e = (v * hard) / (soft ? this.robust : 1);
    if (e < 2.5) return false;
    this.events.push({ type: 'hit', comp: s.comp, e, where: where && where.clone(), soft });
    const tag = what ? ` (${what})` : '';
    switch (s.comp) {
      case 'wing': {
        const w = this.wing[s.side];
        const was = w.lost;
        w.hp = Math.max(0, w.hp - (e - 2.5) / 24);
        // the wing breaks where it was hit (more of it in a violent impact)
        if (e > 10 || w.hp <= 0.15) w.lost = Math.max(w.lost, clamp(1 - s.u + 0.06 + Math.max(0, e - 30) / 60, 0.12, 1));
        if (w.lost >= 0.8) w.lost = 1;
        if (w.lost > was) {
          this.events.push({ type: 'part', part: 'wing', side: s.side, from: was, to: w.lost });
          this.msg(w.lost >= 1 ? `${SIDE_NAME[s.side]} Flügel abgerissen${tag}` : `${SIDE_NAME[s.side]} Flügel: Spitze abgerissen${tag}`);
          if (e > 14 && !w.fire) { w.fire = 1; this.events.push({ type: 'fire', part: 'wing', side: s.side }); this.msg('Treibstoff brennt!'); }
        } else this.msg(`${SIDE_NAME[s.side]} Flügel beschädigt${tag}`, '#ffe38a');
        break;
      }
      case 'hstab': {
        const was = this.hstab[s.side];
        this.hstab[s.side] = Math.max(0, was - (e - 3) / 12);
        if (this.hstab[s.side] <= 0.2) this.hstab[s.side] = 0;
        if (this.hstab[s.side] === 0 && was > 0) { this.events.push({ type: 'part', part: 'hstab', side: s.side }); this.msg(`Höhenleitwerk ${s.side ? 'rechts' : 'links'} abgerissen${tag}`); }
        else this.msg(`Höhenleitwerk beschädigt${tag}`, '#ffe38a');
        break;
      }
      case 'fin': {
        const was = this.fin;
        this.fin = Math.max(0, was - (e - 3) / 12);
        if (this.fin <= 0.2) this.fin = 0;
        if (this.fin === 0 && was > 0) { this.events.push({ type: 'part', part: 'fin' }); this.msg(`Seitenleitwerk abgerissen${tag}`); }
        else this.msg(`Seitenleitwerk beschädigt${tag}`, '#ffe38a');
        break;
      }
      case 'prop': {
        if (this.prop > 0) { this.prop = 0; this.events.push({ type: 'part', part: 'prop' }); this.msg(`Propeller verbogen – Motor aus${tag}`); }
        if (e > 9) this.hitBody(e - 3, s, what);
        break;
      }
      case 'engine': {
        const en = this.eng[s.eng] || this.eng[0];
        en.hp = Math.max(0, en.hp - (e - 2.5) / 10);
        if (!en.failed && en.hp < 0.35) {
          en.failed = true;
          this.events.push({ type: 'part', part: 'engine', eng: s.eng });
          this.msg(`Triebwerk ${s.eng + 1} ausgefallen${tag}`);
        } else if (!en.failed) this.msg(`Triebwerk ${s.eng + 1} beschädigt${tag}`, '#ffe38a');
        if (e > 9 && !en.fire) { en.fire = 1; this.events.push({ type: 'fire', part: 'engine', eng: s.eng }); this.msg(`Triebwerk ${s.eng + 1} brennt!`); }
        break;
      }
      case 'gear':
        this.breakGear(s.gear, `Fahrwerk abgerissen${tag}`);
        break;
      case 'tail':
        if (e > 6) this.hitBody(e * 0.6, s, what);
        break;
      case 'belly':
        if (e > 5) this.hitBody(e * 0.85, s, what);
        break;
      default:
        this.hitBody(e, s, what);
    }
    this.changed();
    return this.destroyed;
  }

  hitBody(e, s, what) {
    if (e < 6 || this.arcade) return;
    this.body = Math.max(0, this.body - (e - 6) / 22);
    // a really violent impact (or a wrecked hull) destroys the aircraft
    if (e > 27 || this.body <= 0) {
      this.destroyed = true;
      this.reason = what ? `Aufprall auf ${what}` : (s && s.label) || 'Schwerer Aufprall';
    } else this.msg(s && s.nose ? 'Nase / Cockpit beschädigt' : 'Rumpf beschädigt', '#ffe38a');
  }

  breakGear(i, text = 'Fahrwerk gebrochen') {
    if (this.arcade || this.gear[i] === undefined || this.gear[i]) return;
    this.gear[i] = true;
    this.events.push({ type: 'gear', gear: i });
    this.msg(text);
    this.changed();
  }

  /** continuous scraping along the ground (wing tip, nacelle, propeller) */
  scrape(s, vt, dt) {
    if (vt < 4 || this.arcade) return;
    if (s.comp === 'wing') {
      const w = this.wing[s.side];
      w.hp = Math.max(0, w.hp - (vt * dt) / 260);
      if (w.hp <= 0.15 && w.lost < 0.2) { w.lost = 0.2; this.events.push({ type: 'part', part: 'wing', side: s.side, from: 0, to: 0.2 }); this.msg(`${SIDE_NAME[s.side]} Flügelspitze abgeschliffen`); }
      this.changed();
    } else if (s.comp === 'engine') {
      const en = this.eng[s.eng] || this.eng[0];
      en.hp = Math.max(0, en.hp - (vt * dt) / 120);
      if (!en.failed && en.hp < 0.35) { en.failed = true; this.events.push({ type: 'part', part: 'engine', eng: s.eng }); this.msg(`Triebwerk ${s.eng + 1} ausgefallen (Bodenkontakt)`); }
      this.changed();
    } else if (s.comp === 'prop' && this.prop > 0) {
      this.prop = 0; this.events.push({ type: 'part', part: 'prop' }); this.msg('Propeller hat den Boden berührt – Motor aus'); this.changed();
    } else if (s.comp === 'hstab' && this.hstab[s.side] > 0) {
      this.hstab[s.side] = Math.max(0, this.hstab[s.side] - (vt * dt) / 200); this.changed();
    }
  }

  /** wings fold in a structural overload */
  overload(g) {
    if (this.overloaded || this.arcade) return;
    this.overloaded = true;
    for (const side of [0, 1]) {
      const w = this.wing[side];
      const from = w.lost;
      w.lost = Math.max(w.lost, side === (g > 0 ? 0 : 1) ? 1 : 0.55);
      w.hp = 0;
      this.events.push({ type: 'part', part: 'wing', side, from, to: w.lost });
    }
    this.msg(`Struktur überlastet (${g.toFixed(1)} g) – Flügel gebrochen`);
    this.changed();
  }

  /** aerodynamic / engine effect factors (cached per damage state) */
  get eff() {
    if (this._eff) return this._eff;
    const w = this.wing;
    const sideLift = w.map((x) => clamp(1 - x.lost * 1.1 - (1 - x.hp) * 0.12, 0, 1));
    const ail = w.map((x) => clamp(1 - x.lost / 0.3, 0, 1) * (0.6 + 0.4 * x.hp));
    const hs = (this.hstab[0] + this.hstab[1]) / 2;
    const engF = this.eng.map((en) => (en.failed ? 0 : 0.55 + 0.45 * en.hp));
    const thrust = this.spec.engine.type === 'jet' || this.nEng > 1 ? engF.reduce((a, b) => a + b, 0) / this.nEng : this.prop > 0 ? engF[0] : 0;
    // yaw from asymmetric thrust (right engine pushing -> nose left)
    let yawArm = 0;
    if (this.engX.length > 1) yawArm = -this.engX.reduce((a, x, i) => a + x * engF[i], 0) / this.nEng;
    this._eff = {
      lift: (sideLift[0] + sideLift[1]) / 2,
      liftAsym: (sideLift[0] - sideLift[1]) / 2, // > 0: left wing lifts more -> roll right
      aileron: (ail[0] + ail[1]) / 2,
      elevator: hs,
      pitchStab: 0.2 + 0.8 * hs,
      rudder: this.fin,
      yawStab: 0.15 + 0.85 * this.fin,
      cd: 0.012 * (2 - w[0].hp - w[1].hp) + 0.035 * (w[0].lost + w[1].lost) + 0.02 * (1 - this.body) + 0.015 * (2 - this.hstab[0] - this.hstab[1])
        + 0.01 * this.gear.filter(Boolean).length,
      thrust,
      yawArm, // N = yawArm * thrust per engine count
      dead: thrust <= 0.01,
    };
    return this._eff;
  }

  /** the aircraft can no longer roll or fly normally */
  get severe() {
    return this.gear.some(Boolean) || this.wing.some((w) => w.lost > 0.15) || this.body < 0.55 || this.eff.dead
      || this.hstab.some((h) => h === 0) || this.fin === 0;
  }

  /** short list for the aircraft window / the end card */
  summary() {
    const out = [];
    const pct = (v) => `${Math.round(v * 100)} %`;
    this.wing.forEach((w, i) => {
      if (w.lost >= 1) out.push(`${SIDE_NAME[i]} Flügel: abgerissen`);
      else if (w.lost > 0) out.push(`${SIDE_NAME[i]} Flügel: ${pct(w.lost)} der Spannweite verloren`);
      else if (w.hp < 0.98) out.push(`${SIDE_NAME[i]} Flügel: beschädigt (${pct(w.hp)})`);
    });
    if (this.hstab.some((h) => h < 0.98)) out.push(this.hstab.some((h) => h === 0) ? 'Höhenleitwerk: abgerissen' : `Höhenleitwerk: ${pct((this.hstab[0] + this.hstab[1]) / 2)}`);
    if (this.fin < 0.98) out.push(this.fin === 0 ? 'Seitenleitwerk: abgerissen' : `Seitenleitwerk: ${pct(this.fin)}`);
    if (this.spec.engine.type !== 'jet' && this.prop <= 0) out.push('Propeller: verbogen, Motor aus');
    this.eng.forEach((en, i) => {
      if (en.failed) out.push(`Triebwerk ${i + 1}: ausgefallen${en.fire ? ', brennt' : ''}`);
      else if (en.hp < 0.98) out.push(`Triebwerk ${i + 1}: ${pct(en.hp)}`);
    });
    const names = (this.spec.gear.wheels || []).map((w) => ({ nose: 'Bugrad', tail: 'Spornrad', left: 'Hauptfahrwerk links', right: 'Hauptfahrwerk rechts' }[w.name] || 'Fahrwerk'));
    this.gear.forEach((b, i) => { if (b) out.push(`${names[i]}: gebrochen`); });
    if (this.body < 0.98) out.push(`Rumpf: ${pct(this.body)}`);
    if (this.wing.some((w) => w.fire)) out.push('Treibstoffbrand am Flügel');
    return out;
  }
}
