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
- Unterstützt Cube, Robot, Ship, Wave und UFO. Die vorhandenen 22 Boden-Motive werden nach bisheriger Verwendung priorisiert; Fluggeometrie entsteht entlang einer simulierten Route. Keine neue Physik wird erfunden.
- Die Ausgabe enthält das Runtime-Level, die komprimierte Eingabesequenz, Checkpoint-Zustände, mehrere vollständige Replay-Prüfungen mit Eingabeverzögerungen, Stichproben lokaler früher/später Eingaben, Motivvielfalt, Abschnittsdichte und Prüfungen gegen konstantes Halten/Nichthalten.
- Schlägt die Zertifizierung fehl, wird ein anderer deterministischer Kandidat versucht. Nach dem Limit schlägt die Generierung mit Ursachen fehl. Das CLI überschreibt keine bestehende Datei.

## Grenzen und nächste Ausbaustufen

Ein Zertifikat beweist eine erfolgreiche Referenzroute, nicht ihre Einzigartigkeit oder Spielspaß. Lokale Timing-Fehler werden ausgewiesen, nicht als universeller Fairnessbeweis gewertet. Eine menschliche Qualitätsprüfung bleibt nötig. Das JSON ist ein Runtime-Level für die bestehende Physik, kein importierbarer V2-Editor-Entwurf; eine Editor-Import-/Veröffentlichungsoberfläche ist noch nicht angebunden. Ball, Spider, Swing, Dual, Größen- und Gravitationswechsel, vollständiger 50-Phrasen-Katalog, Musikdatei-Analyse und ein vollständiger Abkürzungssolver benötigen weitere Engine-Arbeit. Bestehende Kampagnen- und Spielerstände werden nicht geändert.
