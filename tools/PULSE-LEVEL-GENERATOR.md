# Pulse Circuit: allgemeiner Levelgenerator

Das bestehende Kampagnen-Rebuild-Werkzeug akzeptiert jetzt unabhängige Levelpläne. Das neue CLI erzeugt ein vollständiges Level inklusive Physik-Zertifikat und Diagnose als JSON; bestehende Kampagnenlevels bleiben unverändert.

```json
{"name":"Crystal Transit","seed":123,"difficulty":0,"bpm":120,"theme":3,"sections":[{"mode":"cube","tiles":50},{"mode":"ship","beats":24}]}
```

Speichere die Konfiguration beispielsweise als `level-config.json`. Dann:
```sh
node tools/generate-pulse-level.cjs level-config.json crystal-transit.json
node tools/generate-pulse-level.test.cjs
```

- Seed und Parameter erzeugen reproduzierbare Kandidaten. Ohne Abschnitte erstellt der Planer automatisch eine Abfolge (`sectionCount`, Standard 5).
- Schwierigkeit 0–11, BPM 60–220, 1–12 Abschnitte, vier Geschwindigkeitsstufen; Abschnittslänge 30–128 Rastereinheiten. Je Abschnitt genau eine Längenangabe in Beats oder Tiles. Beats werden mit der tatsächlichen Abschnittsgeschwindigkeit in Strecke umgerechnet.
- Unterstützt Cube, Robot, Ship, Wave und UFO. Die vorhandenen 34 Boden-Motive werden nach bisheriger Verwendung priorisiert; Fluggeometrie entsteht entlang einer simulierten Route. Keine neue Physik wird erfunden.
- Die Ausgabe enthält das Runtime-Level, die komprimierte Eingabesequenz, Checkpoint-Zustände, mehrere vollständige Replay-Prüfungen mit Eingabeverzögerungen, Stichproben lokaler früher/später Eingaben, Motivvielfalt, Abschnittsdichte und Prüfungen gegen konstantes Halten/Nichthalten.
- Schlägt die Zertifizierung fehl, wird ein anderer deterministischer Kandidat versucht. Nach dem Limit schlägt die Generierung mit Ursachen fehl. Das CLI überschreibt keine bestehende Datei.

## Grenzen und nächste Ausbaustufen

Ein Zertifikat beweist eine erfolgreiche Referenzroute, nicht ihre Einzigartigkeit oder Spielspaß. Lokale Timing-Fehler werden ausgewiesen, nicht als universeller Fairnessbeweis gewertet. Eine menschliche Qualitätsprüfung bleibt nötig. Das JSON ist ein Runtime-Level für die bestehende Physik, kein importierbarer V2-Editor-Entwurf; eine Editor-Import-/Veröffentlichungsoberfläche ist noch nicht angebunden. Ball, Spider, Swing, Dual, Größen- und Gravitationswechsel, qualitative Erweiterung des inzwischen 50 Einträge umfassenden Phrasen-Katalogs, Musikdatei-Analyse und ein vollständiger Abkürzungssolver benötigen weitere Engine-Arbeit. Bestehende Kampagnen- und Spielerstände werden nicht geändert.

## Architektur-Katalog v2
Die 34 Boden-Motive sind in sechs Familien gruppiert (Höhenwechsel, Brücken, Überhänge, Pads, Gefahren, Orbs). Der Generator bevorzugt wenig verwendete Motive und vermeidet aufeinanderfolgende Familien, sofern der Solver Alternativen findet. Zwölf neue Motive wurden in isolierten Abschnitten bei 267,904 px/s mit jeweils neun vollständigen Eingabeverzögerungs-Replays geprüft. 23 Modus/Motiv-Kombinationen bestanden; Guarded tower ist vorerst nur für Cube freigegeben. Vier gescheiterte Entwürfe wurden nicht übernommen. Andere Geschwindigkeiten und Kombinationen müssen weiterhin bei jeder Platzierung neu zertifiziert werden. Der Bericht enthält Namen, Familie, Position, Objektzahl und beobachtete Orb-/Pad-Nutzung der Referenzroute; eine Nutzung beweist keine zwingende Aktivierung.

## Flugarchitektur v3
16 benannte Flugphrasen ergänzen die 34 Bodenmotive: 6 Ship, 5 Wave, 5 UFO. Die Flugprofile unterscheiden sich nach Höhe, Reihenfolge und Dauer; die Geometriegrammatik erzeugt gestufte Korridore, Kammern, freistehende Inseln, Sägen und Torstrukturen aus der simulierten Bewegungs-Hüllkurve. Es handelt sich um Stufen aus den vorhandenen Kollisionsformen, nicht um echte geneigte Rampen oder animierte Hindernisse. Die Auswahl vermeidet wiederholte Phrasen und Familien. Jede Platzierung benötigt vollständige Zertifizierung. Optional kann ein Abschnitt eine passende `flightPhrase`-ID festlegen, z.B. `ship-rotors` ab Schwierigkeit 1. Der Qualitätsbericht nennt die tatsächlich verwendeten IDs, Familien, vertikale Spanne und Hindernisse. Alle 16 wurden isoliert auf der niedrigsten Geschwindigkeitsstufe mit neun vollständigen Replays sowie konstantem Halten/Nichthalten getestet. Die Bibliothek zählt 50 Vorlagen, nicht 50 menschlich bewertete Qualitätsnachweise.

## Automatisches Blockdesign v4
Der Generator erstellt eine rein visuelle Ebene mit 12 Themen: foundry, crystal, ruins, metro, orbital, ocean, volcanic, glacier, machine, abstract, garden und digital. `artTheme` wählt das Thema unabhängig von Physik und Gameplay; ohne Angabe wird `theme` als Index verwendet. Jedes Thema hat eine eigene Palette, Materialmuster und Hintergrundform. Die Runtime rendert gestufte Materialien mit Konturen, Lichtkanten und zweischichtiger Parallaxe; Gefahren erhalten eine einheitliche Warnkante. Die Größe von Sägen entspricht jetzt ihrer tatsächlichen Geometrie. Die Art-Pipeline verändert weder Kollisionskoordinaten noch Objektreihenfolge oder Checkpoints. Bestehende Level ohne Visual-Metadaten verwenden den bisherigen Stil. 12 Themen wurden mit Canvas-Mock-Aufrufen sowie 108 vollständigen Replays desselben Testlevels geprüft; eine echte visuelle Browserprüfung fehlt noch. Animierte Effekte, Editor-Import und Vorschau-UI sind nicht Teil dieses Schritts.

## Diagonale Geometrie v5
Wave-Wände werden als konvexe Trapeze/Dreiecke mit lokalen Eckpunkten erzeugt. Eine lineare Grenze wird so nach außen verschoben, dass alle simulierten Spielerpositionen einschließlich Eingabeverzögerungen und horizontaler Körperbreite Platz haben. Die Runtime prüft konvexe Gefahrenpolygone mittels swept SAT; der Renderer zeichnet dieselben Eckpunkte. Rechteckige Kollisionsobjekte und bestehende Kampagnenlayouts bleiben erhalten. Alle fünf Wave-Phrasen wurden bei vier Geschwindigkeiten mit insgesamt 140 vollständigen Replays getestet. Das sind schräge Gefahrenflächen, noch keine begehbaren Rampen, keine beliebigen konkaven Polygone und kein Editor-Werkzeug. Eine visuelle Browserprüfung fehlt.

## Begehbare Rampen v6
Sechs zusätzliche Bodenmotive (IDs 38–43) erweitern den Katalog auf 40 Boden- und 16 Flugvorlagen. Rampen besitzen lineare Oberflächen und konvexe Kollisionspolygone. Cube/Robot folgen der höchsten Stelle unter ihrem horizontalen Kollisionskörper, können aufsteigen, absteigen, abspringen und auf angrenzende Plattformen wechseln. Die Sprite-Rotation folgt der Oberfläche. Rampenkontakt wird im Qualitätsbericht als Anzahl Referenzticks gemessen. Die acht reinen Gehstrecken über Aufstieg, Plateau und Abstieg wurden bei vier Geschwindigkeiten pro Modus geprüft; jede konkrete Motivplatzierung bleibt zertifizierungspflichtig. Nicht alle Kombinationen werden garantiert erzeugt. Rampen sind noch nicht im Editor platzierbar. Keine visuellen Browsertests.

## Timing- und Fairnessprüfung v7
Der Generator prüft bis zu 24 repräsentative Eingabewechsel (mindestens zwei pro Abschnitt, soweit vorhanden) bei ±2 und ±4 Physikticks. Nicht verschiebbare Wechsel zählen als Fehler. Eine begrenzte deterministische Suche verschiebt kritische Eingaben nur, wenn sich die Stichprobe verbessert, die ±2-Tick-Quote nicht sinkt und alle verzögerten Referenzreplays weiterhin bestehen. Nach Änderungen werden die Checkpoint-Zustände, Trainingsmarkierungen und Kontaktstatistiken aus der neuen Route rekonstruiert. Kandidaten unter der konfigurierbaren `minTimingPass`-Quote werden verworfen und mit anderem Seed neu erzeugt (Standard 0,70/0,60/0,50 nach Schwierigkeit). Pro Abschnitt werden sieben einfache Eingabemuster ab dem Referenzzustand getestet (konstant und periodisch). Erfolge sind diagnostische mögliche Abkürzungen, kein Beweis unfairer Routen; sie werden noch nicht automatisch blockiert. Der Bericht misst pro Abschnitt Wechselrate, Stichprobenabdeckung, Timing-Erfolg und kritische Eingaben, aber vergibt keine unvalidierte menschliche Schwierigkeitsnote. Keine Änderung an bestehender Kampagne.
