// On-screen flight display - only in the third-person (chase) view, where
// the cockpit instruments can't be read. In the cockpit there are no overlays.
const html = `
  <div class="hud-top">
    <div class="hud-badges" data-k="badges"></div>
    <div class="hud-hdg"><span data-k="hdg">000</span><small>°</small></div>
    <div class="hud-badges right" data-k="badges2"></div>
  </div>
  <div class="hud-side left">
    <div class="hud-big"><small>FAHRT</small><b data-k="ias">0</b><i>kt</i></div>
    <div class="hud-row" data-k="mach"></div>
    <div class="hud-row" data-k="gload"></div>
  </div>
  <div class="hud-side right">
    <div class="hud-big"><small>HÖHE</small><b data-k="alt">0</b><i>ft</i></div>
    <div class="hud-row" data-k="vs"></div>
    <div class="hud-row" data-k="agl"></div>
  </div>
  <div class="hud-warn" data-k="warn"></div>
  <div class="hud-flash" data-k="flash"></div>
  <div class="hud-radio" data-k="radio"></div>
  <div class="hud-bottom">
    <div class="hud-card">
      <small>SCHUB</small>
      <div class="hud-bar"><div data-k="thrBar"></div></div>
      <div class="hud-row"><b data-k="thr">0 %</b><span data-k="eng"></span></div>
    </div>
    <div class="hud-card wide" data-k="efbCard">
      <small data-k="efbHead"></small>
      <div class="hud-efb-title" data-k="efbTitle"></div>
      <div class="hud-efb-body" data-k="efbBody"></div>
    </div>
    <div class="hud-card">
      <div class="hud-row"><small>KLAPPEN</small><b data-k="flaps"></b></div>
      <div class="hud-row"><small>FAHRWERK</small><b data-k="gear"></b></div>
      <div class="hud-row"><small>TANK</small><b data-k="fuel"></b></div>
    </div>
  </div>`;

export class ChaseHud {
  constructor() {
    this.el = document.createElement('div');
    this.el.id = 'hud';
    this.el.className = 'hidden';
    this.el.innerHTML = html;
    document.body.appendChild(this.el);
    this.k = {};
    for (const n of this.el.querySelectorAll('[data-k]')) this.k[n.dataset.k] = n;
    this.visible = false;
    this.acc = 0;
    this.cache = {};
  }

  show(on) {
    if (on === this.visible) return;
    this.visible = on;
    this.el.classList.toggle('hidden', !on);
    this.acc = 1; // refresh right away
  }

  // only touch the DOM when a value changed
  set(key, text, prop = 'textContent') {
    const id = key + prop;
    if (this.cache[id] === text) return;
    this.cache[id] = text;
    if (prop === 'hidden-style') this.k[key].style.display = text; else this.k[key][prop] = text;
  }

  update(dt, player, tutorialActive) {
    if (!this.visible) return;
    this.acc += dt;
    if (this.acc < 1 / 15) return;
    this.acc = 0;
    const fm = player.fm, st = fm.state, sp = fm.spec, c = fm.controls;
    const jet = sp.engine.type === 'jet';
    this.set('ias', String(Math.max(0, Math.round(st.iasKt || 0))));
    this.set('alt', Math.round(st.altFt || 0).toLocaleString('de-DE'));
    this.set('hdg', String(Math.round(st.hdg || 0) % 360).padStart(3, '0'));
    const vs = Math.round((st.vsFpm || 0) / 10) * 10;
    this.set('vs', `${vs > 0 ? '▲' : vs < 0 ? '▼' : '●'} ${Math.abs(vs).toLocaleString('de-DE')} ft/min`);
    this.set('agl', !st.onGround && st.aglFt < 2500 ? `Boden ${Math.round(st.aglFt)} ft` : '');
    const winch = sp.engine.type === 'winch';
    this.set('mach', jet ? `Mach ${(st.mach || 0).toFixed(2)}` : winch ? `Vario ${((st.vsLag || 0) / 196.85).toFixed(1)} m/s` : `${Math.round(fm.rpm)} U/min`);
    this.set('gload', `${(st.gLoad || 1).toFixed(1)} g · α ${Math.round((st.alpha || 0) * 57.3)}°`);
    // engine
    const thr = Math.round(c.throttle * 100);
    this.set('thr', winch ? (fm.winch === 'on' ? 'Seil' : fm.winch === 'ready' ? 'Winde bereit' : '–') : `${thr} %`);
    this.k.thrBar.style.width = `${thr}%`;
    this.k.thrBar.classList.toggle('ab', jet && fm.ab > 0.05);
    this.set('eng', !fm.engineRunning ? 'MOTOR AUS' : jet && fm.ab > 0.05 ? 'NACHBRENNER' : '');
    // configuration
    this.set('flaps', sp.flaps.none ? '–' : sp.flaps.labels[fm.flapIndex] + (fm.flapsMoving ? ' …' : ''));
    this.set('gear', !sp.gear.retractable ? 'fest' : fm.gearPos > 0.99 ? 'AUSGEFAHREN' : fm.gearPos < 0.01 ? 'eingefahren' : 'fährt …');
    const fuel = fm.fuel.left + fm.fuel.right;
    this.set('fuel', `${Math.round((fuel / sp.fuel.capacity) * 100)} %`);
    // badges
    const b = [];
    if (fm.maneuver) b.push('<span class="hud-badge man">MANÖVER</span>');
    if (!fm.assist) b.push('<span class="hud-badge">FLUGHILFE AUS</span>');
    if (fm.spoilers > 0.05) b.push(`<span class="hud-badge">${sp.speedbrake ? 'LUFTBREMSE' : 'SPOILER'}</span>`);
    if (fm.ap && (fm.ap.on || fm.ap.athr)) b.push(`<span class="hud-badge ap">${fm.ap.fma()}</span>`);
    this.set('badges', b.join(''), 'innerHTML');
    const b2 = [];
    if (c.parkingBrake) b2.push('<span class="hud-badge">PARKBREMSE</span>');
    else if (c.brake > 0) b2.push('<span class="hud-badge">BREMSE</span>');
    this.set('badges2', b2.join(''), 'innerHTML');
    // warnings (same rules as the cockpit lights / HUD)
    let warn = '';
    if (!st.onGround && st.vsFpm < -1000 && st.aglFt < 3000 && st.aglFt / (-st.vsFpm / 60) < 6) warn = 'PULL UP';
    else if (st.stall && !fm.maneuver) warn = 'STALL';
    else if (sp.gear.retractable && !st.onGround && fm.gearPos < 0.99 && st.aglFt < 1000 && st.vsFpm < -200 && st.iasKt < 200) warn = 'FAHRWERK!';
    else if (!fm.engineRunning && !fm.crashed) warn = 'MOTOR AUS';
    else if (fuel < sp.fuel.capacity * 0.1) warn = 'WENIG SPRIT';
    this.set('warn', warn);
    this.k.warn.classList.toggle('on', !!warn);
    // tablet: flash message + the current page (tutorial task / next airport)
    const efb = player.panel.efb;
    const fl = efb && efb.flash && efb.flash.until > performance.now() ? efb.flash : null;
    this.set('flash', fl ? fl.text : '');
    this.k.flash.classList.toggle('on', !!fl);
    // radio log: the last messages of the past 20 s
    const now = performance.now();
    const log = efb && efb.radioLog ? efb.radioLog.filter((m) => now - m.t < 20000).slice(-3) : [];
    const key = log.map((m) => m.t).join(',');
    if (this._radioKey !== key) {
      this._radioKey = key;
      this.k.radio.innerHTML = log.map((m) => `<div><b>${m.who}</b> ${m.text}</div>`).join('');
    }
    this.k.radio.classList.toggle('on', log.length > 0);
    if (efb) {
      const p = efb.page;
      this.set('efbHead', p.header || '');
      this.set('efbTitle', p.title || '');
      this.set('efbBody', p.body || '');
      this.k.efbCard.classList.toggle('task', !!tutorialActive);
      // in the cockpit the real tablet shows this page and the card would cover the instruments
      this.set('efbCard', player.view === 'chase' ? '' : 'none', 'hidden-style');
    }
  }
}
