# Pulse Circuit — verbindliche Levelbau-Richtlinie

## Kampagne und Lernkurve
Die zwölf Levels einzeln neu bauen, nicht durch automatische Wiederholung eines Templates. Das erste Level First Light r15 ist der Maßstab für Einstieg und Sprungkomfort, nicht eine Vorlage zum Kopieren. Bestehende Level bleiben bis zum jeweiligen Upgrade erhalten. Namen, Editor, Community, Highscores und 240-Hz-Physik erhalten.

| Level | Neue Mechanik / Schwerpunkt |
|---|---|
| 1 First Light | Nur Cube, einzelne Spikes, breite Terrassen, Rampen, sichere Abstiege; keine Pads, Orbs, Tempo- oder Moduswechsel |
| 2 Blue Horizon | Cube vertiefen, normale automatische Pads (auch schwächer/stärker), sichere Landungen |
| 3 Signal Break | Normale Jump-Orbs und unterschiedliche Sprungstärken mit großzügigen Aktivierungsfenstern |
| 4 Sunset Drive | Ship langsam und in breiten Korridoren einführen |
| 5 Emerald Run | Robot, variable Sprunghöhe; Mini erst in einer getrennten Übung |
| 6 Afterimage | UFO, Reverse-Orb, langsam bewegte Hindernisse in getrennten Übungen |
| 7 Violet Rush | Wave mit breitem Korridor; danach erste einfache Tempo-Wechsel |
| 8 Solar Flare | Ball, Schwerkraftportale, Gravity-Pads/Orbs; jeweils zuerst separat |
| 9 Crystal Core | Spider, Teleport-Portale und Teleport-Orbs, Dash- und Gravity-Dash-Orbs; getrennte Lernpassagen |
| 10 Night Shift | Swing, Dual (gleichartige und gemischte Modi), Wiederholung und Abschluss aller noch fehlenden spielrelevanten Mechaniken |
| 11 Redline | Keine neuen Mechaniken: schwierigere Kombinationen, kürzere Reaktionsfenster, dichteres Gameplay |
| 12 Zero Gravity | Keine neuen Mechaniken: anspruchsvollstes Finale aus bereits erlernten Elementen |

Verbindlich: Alle spielrelevanten Mechaniken müssen spätestens bis zum Ende von Level 10 eingeführt und erprobt sein. Levels 11–12 steigern nur die Schwierigkeit. Vor Level 11 eine Abdeckungsmatrix gegen die implementierten Spielmodi, Orb-/Pad-Effekte, Größen-, Tempo-, Schwerkraft- und Teleportportale sowie bewegte Hindernisse prüfen. Plan innerhalb der Levels 1–10 bei Bedarf anhand Spieltests anpassen. Jede neue Mechanik zunächst mit einer sicheren Übungsphrase und sichtbarem Hinweis einführen; nicht mehrere neue Dinge gleichzeitig.

## Geometrie, Flow und Gestaltung
- Mehrere bewusst unterschiedliche Sections: anderer Gameplay-Gedanke, eigene Silhouette, Farben, Hintergrund und Materialmuster. Keine wiederholten fertigen Strukturen in gleichen Abständen.
- Plattformbreiten und Höhen variieren, lange Landeflächen, auch Abwärtswege, Rampen sparsam. Keine horizontal übereinanderliegenden unabhängigen Plattformen oder physische Überschneidungen; Stützen nur gezielt.
- Durchgehender Boden als Standard, insbesondere unter Plattformketten; keine unnötigen bodenlosen Schluchten. Später Lücken nur als klar lesbare eigenständige Aufgabe, nie als zusätzliche Strafe für erfolgreiches Gameplay.
- Erfolgreiche Sprünge müssen echte neue Entscheidungen erlauben. Vor dem nächsten Pflichtsprung vollständig landen können; breite Absprungfenster und mindestens ca. 300 ms Erholungsraum, bei Einsteigerlevels deutlich mehr wo sinnvoll. Keine verdeckten Abhängigkeiten von einer einzigen Referenzroute.
- Pads automatisch sicher: alle Kontaktpositionen mit mehreren Haltedauern testen, tatsächliche Landung plus Erholungsstrecke. Keine unvermeidbaren Kollisionen durch Pad-Aktivierung. Orbs ebenfalls über mehrere Aktivierungspositionen testen, mit anschließendem Recovery-Audit.
- Keine leeren Laufpassagen als künstliche Verlängerung; Herausforderung langsam steigern, verschiedene Abschnitte mit erkennbarer Identität, Hindernisse eindeutig lesbar.
- Keine teuren neuen Render-Effekte pro Frame: statische Grafiken cachen, Sichtbereich beschränken, mobile Performance erhalten.

## Prüfung und Veröffentlichung
1. Authored blueprint mit `strictPlatformLayout: true`, individuellen Section-Themes und Referenzroute.
2. Fünf oder mehr vollständige verzögerte Replays, alle Checkpoints, kein dauerhaftes Halten/Loslassen als vollständiger Bypass. Bei Einsteigerlevels mindestens 85 % Standard-Timing-Toleranz, möglichst 100 %.
3. Breite unabhängige Timing-Samples für alle vorgesehenen Sprungfolgen, nicht nur ±2 Ticks der Referenz. `tools/pulse-ground-chain-audit.cjs` für einfache Cube-Phrasen; `tools/pulse-pad-safety.cjs` für normale Pads; bei neuen Mechaniken erweiterte Audits ergänzen. Melde tatsächliche Abdeckung und Grenzen.
4. Bei den ersten Levels keine irreversiblen Fehlzustände nach erfolgreicher Landung. Zwischenzustände tatsächlich weiter simulieren. Geometrie statt Physics-Tuning korrigieren.
5. Als Revision registrieren; Live-Aktivierung nur mit ausdrücklicher Freigabe, ältere Layouts und Rekorde erhalten. Browser-/Touch-Spieltest nicht behaupten, wenn er nicht erfolgt ist. Für jedes Level neue Regressionstests, Release Note und Cache-Version.

## Erkenntnisse r10–r15
r12 führte eigenständige Themen und Spielmodi ein; r13 entfernte Bodenlücken und entkoppelte Einstiegssprünge; r14 korrigierte die gefährliche Pad-Landebahn (216 geprüfte Kontakte) und erweiterte Landeflächen. r15 übernimmt diese Gestaltung und Sicherheitsprinzipien, verschiebt fortgeschrittene Mechaniken in spätere Levels und nutzt durchgehenden Boden. Die breite Ground-Chain-Prüfung prüft auch nachfolgende Entscheidungen aus tatsächlichen Landeständen. Spielerische Freigabe bleibt zusätzlich erforderlich.

Blue Horizon r1: fünf neue Kapitel, sechs Pads, keine Bodenlücken, keine Orbs oder Moduswechsel. Pad- und Ground-Chain-Audits gemeinsam ausführen; eine erfolgreiche Pad-Landung ersetzt keinen Test der Folgepassage.

Signal Break r1: normale Jump-Orbs (650/740/850), erst bodennah, danach in der Luft; sechs Orbs und zwei Pads. `tools/pulse-orb-recovery.cjs` prüft tatsächliche Aktivierungen aus den vorangegangenen Landeständen. Ansteigende Rampen statt hoher senkrechter Landekanten, nachfolgende Terrassen absteigend. Alle Mechaniken spätestens in Level 10, danach ausschließlich Schwierigkeit steigern.

Sunset Drive r1 (Vorschau): drei getrennte Ship-Lernpassagen wechseln mit drei Cube-Kapiteln; Standardtempo, keine Bodenlücken. Die breite Flugroute verhindert kumulierte Timingfehler besser als eine lange ununterbrochene Ship-Passage. Automatische Zertifizierung bestanden; manueller Spieltest und Freigabe ausstehend.

Emerald Run r1 (Vorschau): sechs Kapitel mit Robot-Kurz- und Langsprung sowie separater Mini-Robot-Passage, Rückkehr zur Normalgröße. Alle 60 Timing-Proben bei ±2 und ±4 Ticks bestanden, 58/60 bei ±8. Neue Hinweise vor den Lernhindernissen; manueller Spieltest und Freigabe offen.

Afterimage r1 (Vorschau): zwei getrennte UFO-Kapitel, ein Reverse-Orb auf einer absteigenden Terrasse und ein langsam bewegliches Hindernis in getrennten Lernpassagen. Alle fünf verzögerten Referenzläufe aktivieren den Reverse-Orb. Timing-Proben ±2: 104/104, ±4: 104/104, ±8: 88/104, Bewegungsphasen 16/16. Reverse-Orb ist eine optionale Übung; Aktivierung auf allen Referenzläufen, keine Pflichtmechanik. Manueller Spieltest und Freigabe offen.

Violet Rush r1 (Vorschau): sechs Kapitel, zwei getrennte breite Wave-Passagen, erste Tempoerhöhung von 267.904 auf 332.352 px/s in Cube-Passagen und Rückkehr zum langsameren Tempo. Keine Tempoänderung während der Wave-Lernpassagen. Timing-Proben ±2: 140/140, ±4: 140/140, ±8: 125/140. Manuelle Freigabe offen.

## Verbindliche Gameplay-Integration (ab Level 8, rückwirkend r2)
Jeder Orb und jedes Pad muss auf allen fünf verzögerten Referenzläufen aktiviert werden. Jede einzelne Deaktivierung muss die Referenzroute durch eine echte Kollision scheitern lassen. Portale müssen den tatsächlichen Spielzustand ändern und eine nachfolgende Aufgabe haben; neu eingeführte Mechaniken zusätzlich mit Gegenprobe ohne Portal testen. Ein Rückkehrportal darf auf einer alternativen Route umgehbar sein; eine bloße Dekoration oder wirkungslose Platzierung ist nicht zulässig. Keine Behauptung absoluter Unumgehbarkeit aus einem begrenzten Referenztest. Neue Entwürfe mit `mechanicIntegration: true` zertifizieren. `pulse-mechanic-integration.test.cjs` prüft die überarbeiteten Revisionen.
Blue Horizon r2: erstes Pad mit höherer Landefläche. Signal Break r2: sechs Orb-abhängige erhöhte Landeflächen, 84/84 Proben je ±2, ±4, ±8 Ticks. Emerald Run r2: niedriger Mini-Tunnel, Gegenprobe ohne Größenportal scheitert. Afterimage r2: stärkerer Reverse-Orb und niedrige Decke, alle fünf Referenzläufe ohne Orb scheitern. Alle r2 als Vorschauen; frühere Rekorde bleiben erhalten; manuelle Freigabe offen.

Solar Flare r1 (Vorschau): sieben Kapitel mit drei notwendigen Ball-Schwerkraftwechseln, getrennten Cube-Schwerkraftportalen, zwei Gravity-Pads und zwei Gravity-Orbs. Jede Einzeldeaktivierung scheitert bei allen fünf Referenzverzögerungen; alle vier Portale scheitern in der Gegenprobe. 156/156 Eingabeproben bei ±2/4/8 Ticks bestanden, sechs Checkpoints. Manuelle Freigabe offen.

Crystal Core r1 (Vorschau): acht Kapitel, drei notwendige Spider-Wechsel, Teleport-Portal zur erhöhten Brücke, zwei Teleport-Orbs, Dash und Gravity-Dash in getrennten Korridoren. Vier Orbs einzeln deaktiviert: alle fünf verzögerten Referenzläufe scheitern; alle vier Portale bestehen Zustands- und Gegenprobe. 192/192 Timing-Tests, sieben Checkpoints. Manuelle Freigabe offen.

Night Shift r1 (Vorschau): sieben Kapitel, getrennte Swing-, Dual-Ship- und Ship/Wave-Lernpassagen. Alle drei neuen Modusportale scheitern in der Gegenprobe. Eingabeproben ±2: 108/112, ±4: 108/112, ±8: 103/112. Manuelle Freigabe offen. Vor Level 11 Abdeckung aller spielrelevanten Mechaniken erneut prüfen.

Redline r1 (Vorschau): sieben Kapitel, erhöhte Grundgeschwindigkeit und schnellere Wave, Cube-Pad-Landung, Robot-Terrasse, zwei Gravity-Orbs, Ship und Spider. 5/5 Referenzläufe und 6/6 Checkpoints. Timing ±2: 150/164, ±4: 145/164, ±8: 111/164. Mechanik-Abdeckung Level 1–10: {"mode:cube":[1,2,3,4,5,6,7,8,9,10],"pad:normal":[2,3],"orb:normal":[3],"mode:ship":[4],"portal:mode":[4,5,6,7,8,9,10],"mode:robot":[5],"portal:mini":[5],"portal:normal-size":[5],"mode:ufo":[6],"orb:reverse":[6],"motion:moving-hazard":[6],"mode:wave":[7],"portal:speed":[7],"mode:ball":[8],"orb:gravity":[8],"pad:gravity":[8],"portal:gravity":[8,9],"portal:inverted":[8],"portal:normal-gravity":[8,9],"mode:spider":[9],"orb:teleport":[9],"orb:dash":[9],"orb:gravityDash":[9],"portal:teleport":[9],"mode:swing":[10],"mode:dual":[10],"mode:dualWave":[10]}. Benutzerdefinierte Dual-Paare und reine Editor-Trigger nicht Teil der Kernkampagne; keine vollständige Abdeckung aller Editorobjekte behauptet. Manuelle Freigabe offen.

Zero Gravity r1 (Vorschau): sieben individuell gebaute Kapitel, durchgehend Tempo 1.25× (413.248 px/s), zwei Gravity-Pads und zwei Gravity-Orbs in notwendigen Gegenproben, fünf wirksame Portale mit Kollisionsgegenprobe, drei Ball- und vier Spider-Wechsel. 5/5 Referenzläufe, 6/6 Checkpoints, volle Timing-Proben ±2/4/8 jeweils 64/64. Manuelle Freigabe und vollständige CI offen; keine aktive Revision verändert. Periodische Eingabe 64 kann Abschnitt 3 überwinden, aber nicht das gesamte Level.

## Kampagnenfreigabe Level 1–12
Auf ausdrückliche Freigabe des Projektinhabers wurden die neuesten zertifizierten Revisionen (15,2,2,1,2,2,1,1,1,1,1,1) aktiviert. `ownerApproved` dokumentiert die Freigabe getrennt von `reviewed` (manueller Spieltest). Frühere Revisionen und deren Score-IDs bleiben erhalten; die vollständige manuelle Prüfung wird nicht behauptet. Cache-Version 152.


## Bonus-Demon-Entwürfe: Schwierigkeit ohne Tempo
Diese Bonus-Entwürfe verwenden durchgehend Stufe 0 (267,904 px/s). Die Kapitel besitzen eigene Eingaberhythmen und Kollisionsgeometrie statt kopierter Strukturvorlagen. Quellen zur Designanalyse: https://geometrydash.wiki.gg/wiki/Windy_Landscape ; https://geometrydash.wiki.gg/wiki/Nine_Circles ; https://geometrydash.wiki.gg/wiki/Shukketsu ; https://geometrydash.wiki.gg/wiki/Future_Funk . Die Bonus-Entwürfe bleiben im Vorschau-Modus (`?pulse-bonus=1`), bis ein manueller Spieltest und Freigabe erfolgen. Die Referenzroute, zeitversetzte Replays und Shortcut-Stichproben belegen keine menschliche Demon-Einstufung oder vollständige Unumgehbarkeit.


## Bonus-Überarbeitung r2 nach Spielerfeedback
Die erste Version der drei Bonusstrecken war laut Spielerfeedback zu schwer und zu repetitiv. Neue Bonusstrecken folgen getrennten, handgeschriebenen Geometrie-Konzepten. Normaltempo bleibt fest. Zertifizierung mit neun Verzögerungen (0–8 Ticks) und Checkpoint-Replays; zusätzlich ±8/±16-Tick-Stichproben. Kein numerischer Schwierigkeitsrang ist ohne tatsächlichen Spieltest bestätigt. Frühere Entwürfe bleiben im Review-Katalog, neue Entwürfe ersetzen sie nur im Bonus-Testmenü.

- 13 Needlework: 25.5s, 21 Referenz-Klicks, ±8 Ticks 40/50, ±16 Ticks 22/50.
- 14 Counterphase: 27s, 17 Referenz-Klicks, ±8 Ticks 49/56, ±16 Ticks 24/56.
- 15 Fracture: 26.1s, 31 Referenz-Klicks, ±8 Ticks 50/56, ±16 Ticks 32/56.
- 16 Tidal Drift: 28.5s, 29 Referenz-Klicks, ±8 Ticks 50/56, ±16 Ticks 29/56.
- 17 Afterburn: 28.7s, 26 Referenz-Klicks, ±8 Ticks 44/56, ±16 Ticks 25/56.
- 18 Clockwork: 28.2s, 41 Referenz-Klicks, ±8 Ticks 41/56, ±16 Ticks 22/56.


## Räumliche Gameplay-Strukturen (Bonus 19+)
GD-Referenzen: Fingerdash (Spider-Wechsel zur nächsten festen Fläche), Nine Circles (diagonale Wave), Calculator Core (Straight-Fly zwischen Spitzen), Waterfall (Flow und Orbs). Quellen: https://geometrydash.wiki.gg/wiki/Fingerdash ; https://geometrydash.wiki.gg/wiki/Nine_Circles ; https://geometrydash.wiki.gg/wiki/Calculator_Core ; https://geometrydash.wiki.gg/wiki/Waterfall ; https://github.com/GDCreatorSchool/gdcs2/blob/main/content/docs/guides/the-editor/static-objects.md . Eigene Layouts, keine Kopien. Markierte `layered`-Plattformen dürfen sich horizontal überdecken, wenn `layeredPlatformLayout` explizit aktiviert ist und zwischen den Bounding-Boxen mindestens 52 px Freiraum bleiben. Physische Überlappungen bleiben verboten. Wave-Wände aus konvexen Polygonen haben echte diagonale Kollision. Straight-Fly erhält feste, frei schwebende obere und untere Rails mit entgegengesetzt ausgerichteten Spitzen. Zwischenflächen durch tatsächliche Support-Kontakte auf dem Referenzpfad überprüfen, nicht nur durch vorhandene Geometrie.
- 19 Subsurface: {"sections":[{"name":"Reef ledges","mode":"ball","surfaces":[128,167,221,275,318],"clicks":7},{"name":"Coral staircase","mode":"spider","surfaces":[123,172,175,224,232,284,318],"clicks":7},{"name":"Reef tunnels","mode":"ship","surfaces":[],"clicks":9},{"name":"Rising tides","mode":"wave","surfaces":[],"clicks":5}],"objects":71,"seconds":27.1,"lag":9,"orbs":0,"timing8":"41/56","shortcuts":1}


Weitere räumliche Bonusstrecken:
- 20 Skyline Relay: {"sections":[{"name":"Suspended metro","mode":"spider","surfaces":[110,136,178,248,290,295],"clicks":9},{"name":"Switching floors","mode":"ball","surfaces":[118,148,190,264,304],"clicks":6},{"name":"Archive transfer","mode":"cube","surfaces":[136,180,300],"clicks":4},{"name":"Station approach","mode":"ship","surfaces":[248],"clicks":14}],"objects":75,"seconds":28.2,"lag":9,"orbs":3,"timing8":"45/56","shortcuts":1}


## Pattern-first Bonusstrecken
Eingaberhythmus zuerst komponieren: kurze und lange Klicks, Pausen, unterschiedliche Haltezeiten und Moduswechsel; danach Geometrie, die auf die Bewegungsbahn reagiert. Keine Eingabesperren oder künstlichen Tastenprüfungen. Jede Referenzroute muss bei 0–4 Ticks Versatz gewinnen und alle Orbs/Pads funktional integrieren. Zusätzlich Einzelklick-Auslassung prüfen: ein verlorener Replay belegt die Notwendigkeit im jeweiligen Referenzkontext, nicht globale Einzigartigkeit. Quellen: https://github.com/GDCreatorSchool/gdcs2/blob/main/content/docs/guides/gameplay-1/gameplay-objects.md und https://github.com/GDCreatorSchool/gdcs2/blob/main/content/docs/guides/gameplay-1/making-duals.md .
- 21 {"name":"Prism Shift","seconds":19.2,"clicks":47,"required":37,"sections":[{"name":"Faceted staircase","mode":"wave","clicks":10,"required":10,"objects":38},{"name":"Pressure lens","mode":"ship","clicks":14,"required":6,"objects":16},{"name":"Fractured resonance","mode":"cube","clicks":9,"required":7,"objects":16},{"name":"Micro-refractions","mode":"wave","clicks":14,"required":14,"objects":34}],"replays":5,"orbs":5,"shortcuts":1,"near":0.9583333333333334}
- 22 {"name":"Parallax","seconds":21.7,"clicks":39,"required":35,"sections":[{"name":"Twin gravity","mode":"dualCustom","clicks":8,"required":8,"objects":13},{"name":"Offset reflections","mode":"wave","clicks":12,"required":12,"objects":30},{"name":"Long short long","mode":"robot","clicks":7,"required":4,"objects":8},{"name":"Phase pendulum","mode":"swing","clicks":12,"required":11,"objects":14}],"replays":5,"orbs":0,"shortcuts":2,"near":0.9375}

- 23 {"name":"Switch Theory","seconds":23.7,"clicks":40,"required":38,"sections":[{"name":"Crossed junctions","mode":"spider","clicks":12,"required":12,"surfaces":[178,285,206,330,116,250,154,298,222,340,130,275],"objects":24},{"name":"Mechanical accents","mode":"robot","clicks":8,"required":6,"surfaces":[],"objects":10},{"name":"Falling counterpoint","mode":"ball","clicks":8,"required":8,"surfaces":[192,303,145,260,184,335,110,305],"objects":16},{"name":"Signal bursts","mode":"ufo","clicks":12,"required":12,"surfaces":[],"objects":10}],"replays":5,"orbs":0,"shortcuts":2,"near":1}


## Mini-Physik v2
Neue Mini-Physik in Community-/Editor-Strecken und explizit migrierten Kampagnenrevisionen. Wave: vertikal ±2× horizontale Geschwindigkeit, Ship: 1375 statt 850 px/s², Ball: 1,45× Gravitation, Swing: 1700 statt 1150 px/s², Cube/Robot: kürzere Sprünge, UFO: kleinere Sprünge bei stärkerer Gravitation, Spider: unverändert sofortiger Teleport. Diese numerischen Parameter (außer Wave-Steigung) sind abgestimmte Näherungen, nicht aus RobTop-Quellcode. Bestehende zertifizierte Layouts ohne Versionsfeld behalten das bisherige Verhalten. Quelle: https://geometrydash.wiki.gg/wiki/Portals . Migrierte Strecken: Afterburn, Prism Shift.


## Materiale Routenabweichungen und Timing-Reserven
`node tools/pulse-route-quality.cjs "Switch Theory"` prüft periodische Eingaben mit unterschiedlichen Phasen, Tastverhältnissen und Perioden sowie eine begrenzte alternative Beam-Suche. Wesentliche Abweichungen sind >=48 px während >=20% eines Abschnittes oder >=50% weniger Eingabewechsel bei mindestens sechs Referenzwechseln. Lokale Abschnittserfolge und vollständige Levelsiege getrennt erfassen. ±4/±8 Tick-Proben getrennt ausweisen; angrenzende, unmögliche Eingabeverschiebungen nicht als Kollisionsfehler zählen. Die erste Diagnose ist in `tools/pulse-route-quality-report.json` gespeichert (periodische Suche, ohne Beam). Vor Änderung alle bereits erfolgreichen Timing-Stichproben schützen. Kleine Abweichungen dürfen weiterhin möglich sein. Keine künstliche Eingabesequenz-Sperre. Keine globale Eindeutigkeit behaupten.


## Verbindliche Gameplay-Bibliothek
Neue Level und Überarbeitungen verwenden `GAMEPLAY_CATALOG.md` und `gameplay-catalog.json` als Designgrundlage. 80 Archetypen, zehn je Form, seedbasierte Varianten, Routen-/Timing-Prüfungen und zehn geplante Levelkonzepte. Neue Level erst als implementiert bezeichnen, nachdem Geometrie, Referenz, Alternativen und Checkpoints geprüft sind.


Glassworks (24): five catalog-driven chapters, bounded periodic route checks; visual/manual review remains.


Tectonic (25): initial passive drops on distinct Ball ledges, irregular Spider cross-lanes, Robot descending terraces, mid-fall Cube rebound orb, variable Ball landing heights. Bounded periodic route checks; visual/manual review remains.


Vector Cathedral (26): ship recovery chambers, sloped ascent, Wave diamonds, UFO arches and Cube roof-hop. Bounded periodic route checks; visual/manual review remains.
