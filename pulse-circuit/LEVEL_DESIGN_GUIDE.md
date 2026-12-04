# Pulse Circuit — verbindliche Levelbau-Richtlinie

## Kampagne und Lernkurve
Die zwölf Levels einzeln neu bauen, nicht durch automatische Wiederholung eines Templates. Das erste Level First Light r15 ist der Maßstab für Einstieg und Sprungkomfort, nicht eine Vorlage zum Kopieren. Bestehende Level bleiben bis zum jeweiligen Upgrade erhalten. Namen, Editor, Community, Highscores und 240-Hz-Physik erhalten.

| Level | Neue Mechanik / Schwerpunkt |
|---|---|
| 1 First Light | Nur Cube, einzelne Spikes, breite Terrassen, Rampen, sichere Abstiege; keine Pads, Orbs, Tempo- oder Moduswechsel |
| 2 Blue Horizon | Cube vertiefen, normale automatische Pads einzeln erklären |
| 3 Signal Break | Normale Jump-Orbs mit großzügigen Aktivierungsfenstern |
| 4 Sunset Drive | Ship langsam und in breiten Korridoren einführen |
| 5 Emerald Run | Robot und variable Sprunghöhe |
| 6 Afterimage | UFO und einzelne gut lesbare Kombinationen |
| 7 Violet Rush | Wave mit breitem Korridor |
| 8 Solar Flare | Ball und Schwerkraftwechsel; zunächst separat |
| 9 Crystal Core | Spider, Mini und erste Tempo-Wechsel, jeweils mit Einstieg |
| 10 Night Shift | Swing, anspruchsvollere bekannte Mechaniken |
| 11 Redline | Fortgeschrittene Orbs/Gravitation, behutsame Kombinationen |
| 12 Zero Gravity | Finale aus erlernten Mechaniken, optional Dual erst hier |

Plan ist die aktuelle Designentscheidung, bei Bedarf anhand Spieltests anpassen. Jede neue Mechanik zunächst mit einer sicheren Übungsphrase und sichtbarem Hinweis einführen; nicht mehrere neue Dinge gleichzeitig.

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
