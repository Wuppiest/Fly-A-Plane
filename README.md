# Fly A Plane – Open-World-Flugsimulator (Test-Version 0.1)

Low-Poly-Flugsimulator im Browser (Three.js). Es gibt im Flug keine Bildschirm-Einblendungen –
alle Informationen liest du an den Instrumenten im Cockpit, am GPS und am Tablet an der
Frontscheibe ab. Mit **K** wechselst du zwischen Cockpit und Außenansicht (Verfolgerkamera,
frei um das Flugzeug drehbar).

## Starten

`index.html` einfach im Browser öffnen (Doppelklick genügt, kein Server nötig).
Das fertige Bundle liegt in `dist/game.js`.

Entwicklung:

```bash
npm install
npm run dev     # Watch-Modus + lokaler Server (http://localhost:8000)
npm run build   # erzeugt dist/game.js
```

## Inhalt der Test-Version

- **Hauptmenü** mit Freeflight, Kampagne (bald), Tutorial und Einstellungen
- **Freeflight**: Flughafen, Startposition (Startbahn, Vorfeld, In der Luft, Endanflug),
  Tageszeit, Wolken und Wind wählbar
- **Tutorial**: 3 Lektionen (Cockpit & Start, Kurven & Navigation, Landeanflug) mit
  Aufgaben auf dem Cockpit-Tablet und Fluglehrer-Stimme
- **Cessna 172 Skyhawk** mit begehbarem Low-Poly-Cockpit: Fahrtmesser, künstlicher Horizont,
  Höhenmesser, Wendezeiger mit Kugel, Kurskreisel, Variometer, Drehzahlmesser, Tank-/Öl-Anzeigen,
  Warnlampen, Klappenanzeige, Magnetkompass, GPS-Moving-Map, Funkgeräte; Steuerhorn, Gashebel,
  Pedale, Trimmrad und Klappen bewegen sich sichtbar
- **Piper J-3 Cub**: Spornrad-Klassiker mit 65 PS, offenem Rohrrahmen-Cockpit, Dachfenster,
  Steuerknüppel, Drahtschwimmer als Tankanzeige und Hand-GPS; keine Klappen, steht auf dem
  Spornrad mit der Nase hoch und hebt schon bei etwa 40 kt ab
- **F-22 Raptor**: Kampfjet mit Nachbrenner (Schub über 85 %), Schubvektorsteuerung,
  einziehbarem Fahrwerk (G) und Fly-by-Wire: mit Flughilfe steuern W/S/A/D Nick- und Rollrate
  (bis 9 g, 240°/s, Anstellwinkel-Begrenzung, Rückenflug wird gehalten). Glascockpit mit
  Head-up-Display (Horizontleiter und Flugbahnmarker liegen auf dem echten Horizont),
  Triebwerks-, Karten- und Fluglagebildschirm; Mach 1,6 in großer Höhe. Ohne Flughilfe
  sind Manöver jenseits des Strömungsabrisses möglich, aber über 13 g bricht die Zelle.
- **Insel-Welt** (32 × 32 km) mit Bergen, Wäldern, Feldern, Dörfern, Windrädern, Leuchtturm,
  Booten und 5 Flughäfen (Asphalt- und Graspisten)
- 6-DOF-Flugphysik mit Strömungsabriss, Bodeneffekt, Propellerstrahl, Wind/Böen,
  Fahrwerksfederung, Bremsen und Absturzerkennung; Landebewertung in ft/min
- Synthetischer Sound: Motor, Propeller, Fahrtwind, Rollgeräusch, Überziehwarnung, Klappenmotor

## Steuerung

| Taste | Funktion |
|---|---|
| W / S | Nase runter / hoch |
| A / D | Rollen links / rechts |
| Q / E | Seitenruder links / rechts |
| Leertaste / Shift | Mehr / weniger Schub (Jet: über 85 % Nachbrenner) |
| F | Klappen: Fliegen → Abheben → Landen (die Cub hat keine) |
| G | Fahrwerk ein-/ausfahren (F-22; Cessna und Cub fest) |
| B (halten) | Radbremse |
| P | Parkbremse |
| Pfeil ↑ / ↓ | Trimmung |
| Maus | Umschauen (Klick ins Bild fängt die Maus) |
| Rechte Maustaste / C, Mausrad | Zoom |
| Pfeil ← / → | Kopf drehen |
| K | Kamera wechseln: Cockpit / Außenansicht (Maus/Wischen: um das Flugzeug kreisen, Mausrad/Pinch: Abstand) |
| M | Manövermodus an/aus: Begrenzer aus, Kunstflug (siehe unten) |
| V | Blick zentrieren |
| Esc | Pause |
| iPad: wischen | Umschauen |
| iPad: 2 Finger spreizen / zusammen | Zoom |
| iPad: Doppeltipp | Blick zentrieren |
| iPad: Tipp mit 3 Fingern | Pause |

## Technik-Notizen

- Kein Z-Fighting: Jede Oberfläche hat ihre eigene Höhe (Piste 25 cm, Rollweg 18 cm, Vorfeld 12 cm
  über dem eingeebneten Gelände), Pistenmarkierungen sind in die Textur gemalt statt als Decals
  aufgelegt, das Gelände wird an der Küste vom Wasserspiegel weggeschoben, Cockpit-Teile liegen
  in festen Millimeter-Ebenen, und der Renderer nutzt einen logarithmischen Tiefenpuffer.
- Die Bodenhöhe für die Physik wird exakt aus den gerenderten Dreiecken berechnet, die Räder
  stehen also immer sichtbar auf dem Boden.
- Weitere Flugzeuge lassen sich über eine Spezifikation (wie `src/aircraft/cessna172.js` oder `src/aircraft/raptor.js`)
  ergänzen; das Fahrwerk unterstützt bereits Einziehfahrwerke (Taste G).

## Manövermodus (Taste M)

Schaltet die Begrenzer des Flugcomputers ab: W/S, A/D und Q/E steuern direkt die
Dreh­geschwindigkeit um Quer-, Längs- und Hochachse – auch über den Strömungsabriss hinaus.
Wie viel Ruderwirkung zur Verfügung steht, hängt von der Fahrt ab (beim F-22 zusätzlich vom
Schubvektor). Ein g-Begrenzer bleibt aktiv. Lässt man nach einer Figur los, kommt die Nase
von selbst zur Flugbahn zurück.

- **F-22:** Cobra (bei 200–280 kt S kurz voll ziehen, dann loslassen), Kulbit (S halten),
  J-Turn, Flachtrudeln mit Q/E. Über ~300 kt verhindert der g-Begrenzer die Cobra.
- **Cessna / Cub:** S zieht bis an die Abrissgrenze (sauberer Looping ab ~130 kt bzw.
  ~110 kt), S + Q/E zusammen lässt das Flugzeug trudeln, loslassen beendet das Trudeln.

Im HUD des F-22 steht „MANÖVER“, auf dem Tablet „MANÖVERMODUS“.

