# Fly A Plane – Open-World-Flugsimulator (Test-Version 0.5)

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
- **Airbus A320neo** (inspiriert): Verkehrsflugzeug mit zwei Mantelstromtriebwerken,
  einziehbarem Bugfahrwerk und Doppelrädern, Klappen, automatischen Bodenspoilern und
  Fly-by-Wire im Stil des „Normal Law“: A/D steuern die Rollrate (max. 15°/s), losgelassen
  bleibt die Schräglage bis 33° stehen, mehr als 67° lässt der Computer nicht zu; Lastfaktor
  2,5 g / −1 g. Glascockpit mit zwei PFD, zwei Navigationsdisplays, E/WD (N1, EGT,
  Treibstoff, Klappen, Memo), Systemseite (Fahrwerk, Bremsen, Spoiler) und FCU-Leiste,
  Sidesticks, Schubhebel und Kopilot. Start bei ca. 145–160 kt (Klappen ABHEBEN,
  Nase nicht über ~11°, sonst Tailstrike), Anflug ca. 140 kt mit LANDEN und Fahrwerk,
  am besten an einer langen Piste wie Frankfurt (FRA) oder München (MUC)
- **Boeing 747-400** (inspiriert): Jumbo-Jet mit Oberdeck-Buckel, vier Triebwerken,
  Steuerhörnern statt Sidesticks und vier Fahrwerksbeinen. Die Flughilfe begrenzt die
  Schräglage auf 60°. Abheben bei ca. 160 kt nach rund 1500 m, nur an großen Flughäfen (z. B. FRA, MUC, BER).
- **Airbus A380** (inspiriert): Doppelstock-Riese mit hohem, eiförmigem Rumpf, stumpfer Nase,
  80 m Spannweite, vier großen Triebwerken, Vier- und Sechsrad-Drehgestellen und Airbus-Fly-by-Wire wie beim A320. Abheben bei ca. 155 kt
  nach rund 1500 m, nur an großen Flughäfen (z. B. FRA, MUC, BER). Bei beiden Großraumjets: Anflug mit
  ca. 35–45 % Schub, abfangen ab etwa 40–50 ft.
- **Antonov An-225 Mrija** (inspiriert): das größte Flugzeug der Welt – sechs Triebwerke unter dem
  hängenden Schulterdecker-Flügel, Doppelleitwerk, 32 Räder in langen Fahrwerksverkleidungen, Steuerhörner.
  Abheben bei ca. 155 kt nach rund 1500 m, nur an großen Flughäfen. Anflug mit ca. 140 kt und LANDEN-Klappen.
- **Embraer E190** (inspiriert): Regionaljet, schlank, kleine Triebwerke, Winglets. Abheben bei ca. 135–155 kt.
- **Boeing 737-800** (inspiriert): spitze Nase, unten abgeflachte Triebwerke dicht unter dem Flügel, niedriges
  Fahrwerk, hohe Winglets und lange Rückenflosse vor dem Seitenleitwerk. Steuerhörner.
- **Airbus A350-900** (inspiriert): schwarze „Maske“ um die Cockpitfenster, gebogene Winglets, große Triebwerke,
  Fahrwerk mit je vier Rädern. Sidesticks und Airbus-Schutzfunktionen.
- **Boeing 777-300ER** (inspiriert): sehr langer Rumpf, riesige Triebwerke, schräg nach hinten gezogene
  Flügelspitzen ohne Winglets, Fahrwerk mit je sechs Rädern. Nur an großen Flughäfen.
- **Lockheed C-130 Hercules** (inspiriert): Transporter mit hohem Flügel, vier Turboprops mit drehenden
  Vierblatt-Propellern, Hauptfahrwerk in seitlichen Gondeln am Rumpf, hohes Seitenleitwerk. Kurzstart:
  Abheben nach knapp 1000 m mit ABHEBEN-Klappen, Anflug mit ca. 115–120 kt und LANDEN-Klappen.
- **Cessna 172 Wasserflugzeug**: die Cessna auf Amphibien-Schwimmern. Startet und landet auf Seen
  (z. B. Bodensee) und auf Pisten. Q/E lenken auf dem Wasser (Wasserruder). Abheben auf dem Wasser
  dauert länger (ca. 70 kt).
- **Beechcraft Baron 58** (inspiriert): zweimotoriges Reiseflugzeug mit Tiefdecker-Flügel, zwei
  Dreiblatt-Propellern und Einziehfahrwerk (G). Abheben bei ca. 85 kt, Reiseflug bis ca. 200 kt,
  Anflug mit ca. 95 kt. Grüne/rote Fahrwerkslampen im Panel (GEAR DN / GEAR).
- **Segelflugzeug** (Standardklasse, inspiriert): ohne Motor. **Windenstart:** auf der Piste Leertaste
  geben, das Seil zieht, dann mit S steil steigen; in ca. 400 m klinkt das Seil aus (oder vorher mit
  Shift auf 0 %). **Thermik:** unter jeder Quellwolke (Wetter Heiter/Wolkig, 9–19 Uhr) steigt die Luft
  mit 1,5–4 m/s; eng kreisen hält dich oben. Variometer mit Piepton (je schneller, desto stärker das
  Steigen), Wollfaden auf der Haube zeigt Schiebeflug. **R** fährt die Bremsklappen aus (für den
  Landeanflug). Gleitzahl ca. 1:34 bei 55 kt.
- **Hubschrauber** (leichter Viersitzer, inspiriert): Glaskuppel, Zweiblatt-Rotor, Heckrotor, Kufen.
  Steuerung: **Leertaste/Shift = Kollektiv**, W/S/A/D = Steuerknüppel (zyklisch), Q/E = Pedale.
  Am Boden läuft der Rotor erst einige Sekunden hoch. **Mit Flughilfe** (Standard): Kollektiv 50 %
  hält die Höhe, darüber steigt, darunter sinkt er (dicht am Boden automatisch sanft); Knüppel
  loslassen = er bremst von selbst in den Schwebeflug ab; Kurven werden automatisch koordiniert.
  **Ohne Flughilfe:** Kollektiv wirkt direkt (Schweben bei ca. 70 %), der Knüppel steuert Drehraten
  und das Rotor-Drehmoment dreht den Hubschrauber, wenn man nicht mit den Pedalen gegenhält.
  Rotorblätter, die den Boden oder Bäume berühren, beenden den Flug. Kein Autopilot.
- **Zwei Karten** (Auswahl unter Freeflight → Karte): **Festland** (Deutschland und Nachbarländer) und
  **Insel** (die 32 × 32 km große Ferieninsel mit 5 Flugplätzen). Das Tutorial spielt auf dem Festland.
- **Festland** im Maßstab 1:4 (232 × 232 km Spielwelt) mit echter Küste, Seen und Flüssen
  (Natural Earth, gemeinfrei), nachmodellierten Mittelgebirgen und Alpen, rund 140 Städten und Orten an
  ihren echten Stellen, echten Stadtflächen (Natural Earth Urban Areas, z. B. Ruhrgebiet, Rhein-Main),
  Autobahnen, Bundesstraßen und Bahnstrecken (Natural Earth Roads/Railroads) mit Brücken über die
  Flüsse und Autoverkehr auf den Autobahnen. Dazwischen Tausende Dörfer mit Kirche und Verbindungsstraßen,
  Bauernhöfe, Gewerbegebiete, Solarparks, Windparks mit drehenden Rotoren (viele im Norden),
  Felder in wechselnden Ausrichtungen und Wälder. Wahrzeichen: Fernsehtürme (Berlin, München, Stuttgart,
  Düsseldorf, Hamburg, Frankfurt, Dortmund), Kölner Dom, Ulmer Münster, Michel, Elbphilharmonie,
  Hamburger Hafen, Reichstag, Brandenburger Tor, Völkerschlachtdenkmal, Allianz Arena, Neuschwanstein,
  Braunkohlekraftwerke mit Kühltürmen im Rheinland und in der Lausitz. Die Landschaft wird in Kacheln
  um das Flugzeug herum nachgeladen.
- **22 Flughäfen** an ihren echten Positionen und mit echten Pistenrichtungen und -längen: Drehkreuze mit
  Parallelpisten (FRA, MUC, BER, AMS), große Flughäfen (HAM, DUS, CGN, STR, HAJ, LEJ, NUE, BRE, BRU, ZRH,
  VIE, PRG), Regionalflughäfen (FDH, INN, Sylt, Freiburg) und Graspisten (Wasserkuppe, Rügen).
  Flughäfen selbst sind in voller Größe gebaut, nur die Abstände dazwischen sind verkleinert.
  An den großen Flughäfen führen Fluggastbrücken an die Türen der geparkten Jets; daneben stehen
  Gepäckwagen, Förderband-Lader, Tank- und Cateringwagen und Schlepper. Auf der Vorfeldstraße
  fahren Busse, Gepäckzüge, Tankwagen und Follow-me-Autos.
- **Leben am Boden:** Autos und Lastwagen auf Autobahnen und Bundesstraßen, Züge auf den Bahnstrecken
  (ICE, Regionalzüge, Güterzüge mit Lok), Binnenschiffe auf Rhein, Elbe, Main und den anderen großen
  Flüssen, Frachter und Fähren auf Nord- und Ostsee, Segelboote auf Seen und an den Küsten. Alles fährt;
  Fahrzeuge erscheinen in den Kacheln um das Flugzeug herum.
- **Fahrwerk und Triebwerke im Detail:** Drehgestelle mit 4 oder 6 Rädern (747, 777, A350, A380) hängen
  in der Luft schräg; beim Aufsetzen berühren zuerst die hinteren Räder, dann klappt das Gestell flach
  auf die Piste. Federbeine federn ein, das Bugrad lenkt sichtbar mit, beim Aufsetzen auf Asphalt
  qualmen die Reifen. Die Fans der Triebwerke drehen sich mit der Drehzahl, bei der Schubumkehr
  gleiten die hinteren Verkleidungen nach hinten.
- **Feinschliff:** Regentropfen und Schneeflocken auf der Frontscheibe, die mit der Fahrt nach oben
  wandern; Verkehrsflugzeuge haben Scheibenwischer. Eigene Kondensstreifen ab etwa 7800 m (nur
  Jets). Sonnenblendung mit Linsenreflexen, die vom Gelände, von Wolken und vom eigenen Cockpitrahmen
  verdeckt wird. Geräusche: Hydraulik und Verriegeln des Fahrwerks, Rütteln von Spoilern und
  ausgefahrenem Fahrwerk, Schubumkehr, Regen auf der Scheibe und Höhenansagen bei der Landung
  („one thousand … fifty, forty, thirty, twenty, ten“, beim Airbus „retard“; abschaltbar).
- **Schnee:** In den Alpen liegt oberhalb von etwa 2000 m Schnee auf flachen Hängen. Bei Wetter
  „Schnee“ wird die ganze Landschaft weiß (Bäume und Dächer eingeschlossen), Pisten und Straßen
  bleiben geräumt; nach dem Schneefall taut es langsam wieder.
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
| Shift halten (am Boden, Leerlauf) | Schubumkehr bei Verkehrsflugzeugen (ab ca. 30 kt; Leertaste fährt sie ein, unter 25 kt automatisch) |
| F | Klappen: Fliegen → Abheben → Landen (die Cub hat keine) |
| G | Fahrwerk ein-/ausfahren (alle Jets, C-130 und Baron; Cessna, Cub und Segler fest) |
| B (halten) | Radbremse |
| P | Parkbremse |
| Pfeil ↑ / ↓ | Trimmung |
| Maus | Umschauen (Klick ins Bild fängt die Maus) |
| Rechte Maustaste / C, Mausrad | Zoom |
| Pfeil ← / → | Kopf drehen |
| K | Kamera wechseln: Cockpit / Außenansicht (Maus/Wischen: um das Flugzeug kreisen, Mausrad/Pinch: Abstand) |
| M | Manövermodus an/aus: Begrenzer aus, Kunstflug (siehe unten) |
| V | Blick zentrieren |
| R | Spoiler / Luftbremse |
| Z | Autopilot an/aus (mit Autoschub) |
| L | Landelicht |
| Tab | Werkzeugleiste: Karte, Wetter, Zeit, Autopilot, Flugzeug, Einstellungen, Respawn |
| Esc | Leiste schließen bzw. Pause |
| iPad: wischen | Umschauen |
| iPad: 2 Finger spreizen / zusammen | Zoom |
| iPad: Doppeltipp | Blick zentrieren |
| iPad: Tipp mit 3 Fingern | Pause |

## Technik-Notizen

- Kein Z-Fighting: Jede Oberfläche hat ihre eigene Höhe (Piste 25 cm, Rollweg 18 cm, Vorfeld 12 cm
  über dem eingeebneten Gelände), Pistenmarkierungen sind in die Textur gemalt statt als Decals
  aufgelegt, das Gelände wird an der Küste vom Wasserspiegel weggeschoben, Cockpit-Teile liegen
  in festen Millimeter-Ebenen, und der Renderer nutzt einen logarithmischen Tiefenpuffer.
- Straßen, Bahnstrecken und Flüsse sind Bänder, die exakt auf der jeweiligen Detailstufe ihrer
  Geländekachel liegen (beim Wechsel der Stufe werden sie neu gebaut), knapp darüber angehoben und
  im Shader minimal zur Kamera verschoben; jede Straßenklasse hat ihre eigene Höhe, damit sich auch
  Kreuzungen nie überlagern.
- Die Bodenhöhe für die Physik wird exakt aus den gerenderten Dreiecken berechnet, die Räder
  stehen also immer sichtbar auf dem Boden.
- Weitere Flugzeuge lassen sich über eine Spezifikation (wie `src/aircraft/cessna172.js` oder `src/aircraft/raptor.js`)
  ergänzen; das Fahrwerk unterstützt bereits Einziehfahrwerke (Taste G).

## Manövermodus (Taste M)

Freie Steuerung ohne Begrenzer (wie „volle Kontrolle“ in War Thunder): W/S, A/D und Q/E
drehen das Flugzeug direkt um Quer-, Längs- und Hochachse – kein Anstellwinkel-Limit, kein
g-Begrenzer, keine automatische Korrektur und kein Zerbrechen bei hoher Last. Die Ruder
wirken stärker, je schneller das Flugzeug ist, ein Minimum bleibt aber immer – auch wenn es
fast stillsteht. Lässt man nach einer Figur los, wirkt nur noch die Aerodynamik: Die Nase
fällt von selbst in den Fahrtwind zurück. Im normalen Flug hilft die Flughilfe wie gewohnt.

- **Cobra:** S ca. 0,7 s voll drücken, loslassen – die Nase fällt von selbst zurück.
- **Kulbit:** S halten, das Flugzeug überschlägt sich auf der Stelle.
- **Trudeln:** S + Q/E im Strömungsabriss. Flachtrudeln, Hammerhead usw. mit Q/E.
- **Looping:** S antippen bzw. dosieren – voll gehalten dreht die Cessna schneller,
  als die Flugbahn folgen kann, und überschlägt sich.

Im HUD des F-22 steht „MANÖVER“, in der Außenansicht ein oranges Schild.

## Außenansicht (Taste K)

Bildschirm-Anzeigen sind standardmäßig aus – innen wie außen. Über den Knopf **UI** in
der Tab-Leiste lassen sie sich einschalten (gilt dann für Cockpit und Außenansicht):
Fahrt, Höhe, Steigrate, Kurs, Schub, Klappen, Fahrwerk, Tank, Warnungen und die
Tablet-Seite (Tutorial-Aufgabe bzw. nächster Flughafen).

## Werkzeugleiste (Taste Tab)
Oben erscheint eine Leiste wie in modernen Flugsimulatoren; die Maus ist dann frei, das Spiel läuft weiter.
- **Karte:** Vollbildkarte, Flughafen anklicken = Ziel für den Autopiloten (pinke Linie).
- **Wetter:** Klar, Heiter, Wolkig, Bedeckt, Regen, Gewitter (Blitz + Donner), Nebel, Schnee;
  Regler für Windrichtung, Windstärke, Turbulenz, Sichtweite und Wolkenuntergrenze.
- **Zeit:** Uhrzeit frei einstellbar, Zeit angehalten / Echtzeit / 10× / 100×.
  Nachts leuchten Städte, Dörfer, Pisten-, Anflug- und Vorfeldbefeuerung, Autobahnen (Laternen,
  Scheinwerfer und Rücklichter); Sterne und Mond.
- **Autopilot:** AP und A/THR (Autoschub); seitlich HDG (Kurs), NAV (direkt zum Ziel) oder
  APPR (automatische Landung auf der gewählten Piste); vertikal Höhe halten oder Steigrate.
  Jede Eingabe mit W/S/A/D trennt den Autopiloten, Leertaste/Shift den Autoschub.
  Fahrwerk und Klappen setzt man selbst – der Autopilot erinnert daran.
- **Respawn:** neu starten wie zuvor oder am nächsten Flughafen bzw. am Startflughafen (Startbahn, Vorfeld,
  In der Luft, Endanflug); Wetter und Uhrzeit bleiben.
- **UI:** Bildschirm-Anzeigen an/aus (grün = an), wird gespeichert.
- **Flugzeug:** **Flugzeug wechseln** im Flug (Position, Kurs und Höhe bleiben; in der Luft mindestens mit der
  Fluggeschwindigkeit des neuen Typs), Klappen, Fahrwerk, Spoiler, Parkbremse, Landelicht, Ansicht, Flughilfe,
  Manövermodus, Volltanken, Schadensliste und **Reparieren** (nur am Boden im Stand).
- **Einstellungen:** Spielmodus **Realistisch / Arcade**, Flughilfe, Manövermodus, Bildschirm-Anzeigen, Flugverkehr,
  Funk vorlesen und **Szenario**: Karte, Flughafen und Startposition (Startbahn, Vorfeld, In der Luft, Endanflug)
  wählen und direkt starten – wie im Startmenü, ohne zurück ins Menü.

## Spielmodus: Realistisch oder Arcade
Im Freeflight-Menü über „Abheben“ (und jederzeit in Tab → Einstellungen):
- **Realistisch:** Schäden an einzelnen Teilen, Bruchlandungen, Notwasserung und Explosion bei schweren Abstürzen.
- **Arcade:** das Flugzeug ist unzerstörbar – kein Schaden, kein Absturz. Wer in den Boden fliegt, wird abgefangen
  und fliegt weiter; auf dem Wasser rollt man wie auf einer Piste.

## Kollisionen und Schäden

- Bäume, Häuser, Kirchen, Hochhäuser, Windräder, Hangars, Terminals, Türme, Wahrzeichen und geparkte
  oder rollende Flugzeuge sind Hindernisse.
- Schaden entsteht dort, wo das Flugzeug etwas trifft:
  - **Flügel:** verbeult (mehr Widerstand, weniger Auftrieb) oder die Spitze bzw. der ganze Flügel reißt ab
    (das Flugzeug rollt zur kaputten Seite, Querruder fällt aus, Treibstoff kann brennen).
  - **Leitwerk:** Höhen- bzw. Seitenruder verlieren Wirkung oder reißen ab.
  - **Propeller / Triebwerke:** Propeller verbogen = Motor aus; Triebwerke fallen aus und können brennen.
  - **Fahrwerk:** bricht bei zu harter Landung, das Flugzeug sackt auf die Seite bzw. den Bauch.
- Abgerissene Teile fallen sichtbar herunter, beschädigte Triebwerke und Flügel ziehen Rauch und Feuer hinter sich her.
  Bäume knicken um und verlieren Blätter.
- Nur ein wirklich heftiger Aufprall (Sturzflug, frontal in ein Gebäude, zu schnell ins Wasser) lässt das Flugzeug
  explodieren. Bleibt ein beschädigtes Flugzeug liegen (Bauchlandung, Notwasserung …), erscheint eine Karte mit
  der Schadensliste („Bruchlandung“ / „Notwasserung“).

## Flugverkehr und Funk

- KI-Flugzeuge an den Flughäfen in der Nähe (bis zu drei): Verkehrsflugzeuge in Airline-Farben (Zweistrahler,
  Jumbos mit Buckel und Doppelstock-Riesen) und Kleinflugzeuge
  landen, rollen zum Vorfeld und parken; andere rollen zum Rollhalt, warten auf die Freigabe und starten.
- **Luftverkehr:** Verkehrsflugzeuge überqueren die Gegend in Reiseflughöhe (mit Kondensstreifen) oder tiefer im
  Steig- bzw. Sinkflug; Kleinflugzeuge fliegen in 300–1100 m über Grund um den Spieler herum (folgen dem Gelände);
  an kleinen und mittleren Plätzen fliegen Kleinflugzeuge Platzrunden mit Aufsetzen und Durchstarten.
- Der Turm gibt die Piste immer nur einem Flugzeug frei. Steht der Spieler auf der Piste, warten Abflüge und
  Anflüge starten durch.
- Funksprüche erscheinen auf dem Tablet (blaues Band „FUNK“) und bei eingeschalteter UI oben rechts; in den
  Einstellungen können sie vorgelesen werden.
- Die Karte (Tab) zeigt den Verkehr (weiß am Boden, hellblau in der Luft, beim Hineinzoomen mit Rufzeichen und Höhe).
- Einstellungen → Flugverkehr: Aus / Wenig / Normal / Viel. Im Tutorial ist kein Verkehr unterwegs.
