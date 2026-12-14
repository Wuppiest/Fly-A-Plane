// Tutorial lessons. Instructions appear on the cockpit tablet (EFB) and are
// spoken by the instructor voice — no screen overlays.

const elevFt = (ctx) => ctx.airport.elev * 3.281;

export const LESSONS = [
  {
    id: 'basics',
    title: 'Lektion 1: Cockpit & Start',
    desc: 'Instrumente kennenlernen, Parkbremse lösen, Startlauf und Steigflug.',
    start: { airport: 'FDH', start: 'runway', parkingBrake: true },
    steps: [
      { title: 'Willkommen im Cockpit!', body: 'Schau dich mit der Maus um (iPad: wischen). Rechte Maustaste zoomt (iPad: zwei Finger spreizen). Dieses Tablet zeigt dir jeden Schritt an.', check: (c) => c.t > 9 },
      { title: 'Die sechs Hauptinstrumente', body: 'Oben: Fahrtmesser, künstlicher Horizont, Höhenmesser.\nUnten: Wendezeiger, Kurskreisel, Variometer.', check: (c) => c.t > 10 },
      { title: 'Parkbremse lösen', body: 'Drücke P. Die gelbe Lampe PARK BRK oben am Panel geht aus.', check: (c) => !c.fm.controls.parkingBrake },
      { title: 'Klappen: ABHEBEN', body: 'Drücke F, bis unter der Karte in der Panelmitte ABHEBEN leuchtet. Der Klappenhebel daneben rastet ein.', check: (c) => c.fm.flapIndex === 1 },
      { title: 'Vollgas geben', body: 'Halte die LEERTASTE, bis der Gashebel ganz drin ist. Der Drehzahlmesser zeigt etwa 2300 RPM.', check: (c) => c.fm.controls.throttle > 0.95 },
      { title: 'Spur halten', body: 'Halte die Mittellinie mit Q und E (Seitenruder). Beobachte den Fahrtmesser oben links.', check: (c) => c.st.iasKt > 50 },
      { title: 'Abheben!', body: 'Ab 55 Knoten: halte S gedrückt und hebe die Nase sanft an.', check: (c) => !c.st.onGround && c.st.aglFt > 60 },
      { title: 'Steigflug', body: 'Steige mit 70 bis 80 Knoten. Halte die Flügel mit A und D gerade. Ziel: 1000 Fuß über dem Platz.', check: (c) => c.st.altFt - elevFt(c) > 1000 },
      { title: 'Klappen: FLIEGEN', body: 'Sicher in der Luft: Drücke F, bis FLIEGEN leuchtet. Die Klappen fahren ein.', check: (c) => c.fm.flapIndex === 0 },
      { title: 'Reiseflug', body: 'Gas zurück mit SHIFT auf etwa 2300 RPM. Drücke die Nase mit W leicht nach unten, bis der Horizont gerade ist.', check: (c) => c.hold(c.fm.rpm < 2450 && Math.abs(c.st.pitch) < 6, 3) },
      { title: 'Trimmen', body: 'Lass W und S los: Die Flughilfe trimmt automatisch und hält die Höhe, Variometer nahe null. Ohne Flughilfe trimmst du selbst mit Pfeil hoch und runter.', check: (c) => c.hold(Math.abs(c.st.vsLag) < 200 && Math.abs(c.fm.controls.elevator) < 0.05, 4) },
      { title: 'Lektion geschafft!', body: 'Stark! Fliege frei weiter oder öffne mit ESC das Menü und starte Lektion 2.', final: true },
    ],
  },
  {
    id: 'turns',
    title: 'Lektion 2: Kurven & Navigation',
    desc: 'Koordinierte Kurven, Kurs halten und mit dem GPS einen anderen Platz finden.',
    start: { airport: 'FDH', start: 'air' },
    steps: [
      { title: 'Geradeausflug', body: 'Du fliegst in 1600 Fuß über Grund. Lass die Steuerung los und beobachte den künstlichen Horizont.', check: (c) => c.t > 7 },
      { title: 'Rechtskurve', body: 'Neige das Flugzeug mit D auf etwa 20 Grad nach rechts. Die Querlage liest du oben am künstlichen Horizont ab.', check: (c) => c.hold(c.st.roll > 14, 1.5) },
      { title: 'Kurve halten', body: 'Lass die Tasten los: Das Flugzeug hält die Schräglage und die Höhe. Warte, bis der Kurskreisel etwa 155 zeigt.', check: (c) => c.headingNear(c.startHdg + 90, 12) },
      { title: 'Ausleiten', body: 'Stelle die Flügel mit A wieder gerade.', check: (c) => c.hold(Math.abs(c.st.roll) < 5, 1.5) },
      { title: 'Linkskurve', body: 'Jetzt eine Linkskurve mit A zurück auf Kurs 064. Etwas Seitenruder mit Q hält die Kugel im Wendezeiger mittig.', check: (c) => c.headingNear(c.startHdg, 10) && Math.abs(c.st.roll) < 10 },
      { title: 'Navigation mit GPS', body: 'Die Karte in der Mitte zeigt pinke Flughäfen. Fliege nach Zürich (ZRH), etwa 18 km im Südwesten. Unten im GPS stehen Entfernung und Kurs.', check: (c) => c.distTo('ZRH') < 3500 },
      { title: 'Zürich in Sicht!', body: 'Sehr gut navigiert. In Lektion 3 lernst du das Landen.', final: true },
    ],
  },
  {
    id: 'landing',
    title: 'Lektion 3: Landeanflug',
    desc: 'Endanflug mit Klappen, Sinkrate mit dem Gas steuern, abfangen und ausrollen.',
    start: { airport: 'FDH', start: 'final' },
    steps: [
      { title: 'Endanflug', body: 'Du bist im Endanflug auf Friedrichshafen am Bodensee. Halte 65 bis 70 Knoten und ziele auf den Anfang der Piste.', check: (c) => c.t > 7 },
      { title: 'Klappen: LANDEN', body: 'Drücke F, bis unter der Karte LANDEN leuchtet. Die Nase senkt sich etwas und das Flugzeug sinkt steiler, das ist gewollt.', check: (c) => c.fm.flapIndex === 2 },
      { title: 'Gleitweg', body: 'Sinkrate mit dem Gas steuern: etwa 500 Fuß pro Minute am Variometer. Mit W und S hältst du die Geschwindigkeit.', check: (c) => c.st.aglFt < 280 },
      { title: 'Gas raus', body: 'Über der Schwelle das Gas ganz raus mit SHIFT.', check: (c) => c.st.aglFt < 40 || c.st.onGround },
      { title: 'Abfangen', body: 'Kurz über der Piste sanft mit S ziehen, bis die Nase leicht oben ist. Lass das Flugzeug aufsetzen.', check: (c) => c.st.onGround && c.fm._groundRoll > 1 },
      { title: 'Ausrollen', body: 'Gelandet! Halte B zum Bremsen, bis das Flugzeug steht.', check: (c) => c.st.onGround && c.st.gs < 2 },
      { title: 'Glückwunsch, Pilot!', body: 'Alle Lektionen abgeschlossen. Im Freeflight wartet ganz Deutschland auf dich.', final: true },
    ],
  },
];

export class TutorialRunner {
  constructor(lesson, game) {
    this.lesson = lesson;
    this.game = game;
    this.index = -1;
    this.t = 0;
    this.holdT = 0;
    this.startHdg = game.player.fm.state.hdg;
    this.next();
  }

  get step() { return this.lesson.steps[this.index]; }

  next() {
    this.index++;
    this.t = 0;
    this.holdT = 0;
    const s = this.step;
    if (!s) return;
    const n = this.lesson.steps.length;
    this.game.player.panel.efb.setPage({
      header: this.lesson.title.split(':')[0].toUpperCase(),
      progress: `${Math.min(this.index + 1, n)}/${n}`,
      title: s.title,
      body: s.body,
      footer: s.final ? 'ESC: Menü' : 'Aufgabe erfüllen, um weiterzukommen',
      accent: s.final ? '#2fae5b' : '#3a8ee6',
    });
    this.game.voice.say(`${s.title} ${s.body}`);
  }

  update(dt) {
    const s = this.step;
    if (!s || s.final) return;
    this.t += dt;
    const fm = this.game.player.fm;
    const world = this.game.world;
    const ctx = {
      t: this.t, fm, st: fm.state, airport: this.game.startAirport, startHdg: this.startHdg,
      hold: (cond, secs) => { this.holdT = cond ? this.holdT + dt : 0; return this.holdT >= secs; },
      headingNear: (h, tol) => { let d = ((fm.state.hdg - h) % 360 + 540) % 360 - 180; return Math.abs(d) < tol; },
      distTo: (id) => { const a = world.airportById(id); return Math.hypot(a.x - fm.pos.x, a.z - fm.pos.z); },
    };
    if (s.check(ctx)) {
      this.game.audio.chime();
      this.next();
    }
  }
}
