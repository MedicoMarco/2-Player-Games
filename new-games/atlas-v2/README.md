# Atlas v2 – Entwicklungsstand 0.1

Nicht im produktiven Menü registriert. Atlas v1 bleibt unverändert. 

- `content/design/`: 500 aus den fünf verbindlichen Katalogen abgeleitete Designrecords (keine spielbaren Definitionen); die historischen kapitelübergreifenden Abhängigkeiten bleiben ausdrücklich erhalten.
- `content/bernsteinarchiv.manifest.json`: 20 Pflichtaufgaben, zehn je Rolle; der Westabschluss setzt alle 18 Nichtfinalräume voraus, Ostabschluss folgt nach West. Diese zusätzliche Progressionsregel verhindert, dass Pflichtaufgaben umgangen werden; sie ist ein Entwicklungsentwurf, kein Playtest-Ergebnis.
- `manifest.js`: prüft Umfang, eindeutige IDs, vorhandene Wissens-/Itemquellen, Itemtyp, Zyklen und Pflichtabschluss. Die Graphprüfung ersetzt keine tatsächliche Wissen-/Item-Synchronisation oder Solver der übrigen Räume.
- `engines/archive-intro.js`: pure Reducer, Startzustand, Zustandsvalidierung, Draft-Codec und exhaustiver Solver für 01-A01 und 01-B01; Befunde erst nach gelöster Mechanik. Seed variiert Anordnung, noch keine drei Strukturvarianten.

Test: `node new-games/atlas-v2/tests/foundation.test.mjs`. Lokale Entwicklungsansicht: `preview.html` über einen HTTP-Server öffnen. Enthält zwei unterschiedliche SVG-/DOM-Räume, rollenbezogene Umschaltung, anklickbare Hinweise, Kartenwenden, Tierplättchen mit Auswahl und Drag/Drop sowie responsive CSS. Kein produktiver Menüeintrag, kein echter Koop- oder Speichertest. Noch offen: vollständiger Szenenrenderer, restliche 18 Mechaniken, echte Koop-Zustände/Firebase, Undo, UI- und Playtests. Kein Raum ist nach vollständiger Definition of Done freigegeben.
