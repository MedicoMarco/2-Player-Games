# Atlas v2 – Entwicklungsstand 0.6

Nicht im produktiven Menü registriert. Atlas v1 bleibt unverändert. 

- `content/design/`: 500 aus den fünf verbindlichen Katalogen abgeleitete Designrecords (keine spielbaren Definitionen); die historischen kapitelübergreifenden Abhängigkeiten bleiben ausdrücklich erhalten.
- `content/bernsteinarchiv.manifest.json`: 20 Pflichtaufgaben, zehn je Rolle; der Westabschluss setzt alle 18 Nichtfinalräume voraus, Ostabschluss folgt nach West. Diese zusätzliche Progressionsregel verhindert, dass Pflichtaufgaben umgangen werden; sie ist ein Entwicklungsentwurf, kein Playtest-Ergebnis.
- `manifest.js`: prüft Umfang, eindeutige IDs, vorhandene Wissens-/Itemquellen, Itemtyp, Zyklen und Pflichtabschluss. Die Graphprüfung ersetzt keine tatsächliche Wissen-/Item-Synchronisation oder Solver der übrigen Räume.
- `engines/archive-intro.js`: pure Reducer, Startzustand, Zustandsvalidierung, Draft-Codec und exhaustiver Solver für 01-A01 und 01-B01; Befunde erst nach gelöster Mechanik. Seed variiert Anordnung, noch keine drei Strukturvarianten.

Test: `node new-games/atlas-v2/tests/foundation.test.mjs`. Lokale Entwicklungsansicht: `preview.html` über einen HTTP-Server öffnen. Enthält zwölf unterschiedliche SVG-/DOM-Räume, rollenbezogene Umschaltung, anklickbare Hinweise, Kartenwenden, Tierplättchen mit Auswahl und Drag/Drop sowie responsive CSS. Kein produktiver Menüeintrag, kein echter Koop- oder Speichertest. Noch offen: vollständiger Szenenrenderer, restliche 8 Mechaniken, echte Koop-Zustände/Firebase, Undo, UI- und Playtests. Kein Raum ist nach vollständiger Definition of Done freigegeben.

- `engines/archive-discovery.js`: 01-A02 (Pinsel, Staubfelder, Schublade, Doppelboden, Messingplakette) und 01-B02 (Widmung, Folianten, Wenden, Geheimfach, Archivschlüssel). Reine Zustandslogik, Draft-Roundtrip und idempotente Fundentnahme; abgeschlossene Funde bleiben bei Reset erhalten. `node new-games/atlas-v2/tests/discovery.test.mjs` prüft 200 Instanzen. Vorschauinventar ist nur im Arbeitsspeicher; noch kein Cloud-Save. Seed ändert Buchreihenfolge, nicht die Struktur aller Rätsel.

- `archive-coop.js`: 01-A03 und 01-B03; Partnerquellen sperren die Mechanik bis zur Lösung. Manuelles Teilen von Befunden in der lokalen Rollensimulation, noch keine echte Chatverbindung. 200 zusätzliche Mechanikinstanzen geprüft; feste kanonische Ziele, keine strukturelle Variation.
- `generator/select-expedition.js`: wählt ausschließlich vollständige validierte Kandidatenmanifeste mit 10–20 Räumen je Rolle; bevorzugt unbekannte IDs anhand partnerspezifisch zu speichernder Nutzungshäufigkeiten, seedbasierter Gleichstand. Kein blindes Mischen, keine freigegebenen v2-Manifeste. Tests mit synthetischen Kandidaten via CI.

- `archive-locks.js`: 01-A04 und 01-B04 benötigen die real im lokalen Vorschauinventar erworbenen Gegenstands-IDs. Plakettenrotation mit drei geometrischen Pins und zwei Riegeln, beleuchtete Regalrückwand mit zwei Schlössern, neue Fundstücke und Pergamentbefund. 200 Testläufe, vier Plaketten- und sechs Regal-Konfigurationen (Parameter-/Layoutvariation, keine völlig neuen Strukturvarianten). Inventar bleibt lokal; keine Firebase-Freigabe.

- `archive-visual.js`, `scene/archive-visual-scene.js`: 01-A05 mit vier gerissenen Bildquadranten, drei Bildpaletten und Rückseitenbefund; 01-B05 mit vier Objektformen, vier Licht- und vier Objektstellungen, diskretem Schattenmodell und sichtbarer Vergleichsprojektion. 200 zusätzliche Mechaniktests, keine Browser-/Playtests; Bildpaletten und Startstellungen sind keine vollständigen Strukturvarianten.

- `archive-fold.js`, `scene/archive-fold-scene.js`: 01-A06 (geometrische Punktspiegelung an zwei von vier Faltachsen, Reihenfolge, Rückfaltung und Faltkarten-Fund); 01-B06 (vier Symbolkarten, sechs beschriftete Schubladen, Partnerbefund A05, Siegelwachs). 200 weitere Engine-Testfälle, vier Zielkoordinaten und variable Schubladenanordnung. Faltmodell diskret, kein physikalischer Papiermesh; Browser-/Cloud-Tests offen.

## Room-first-Revision 0.7

`room-first/index.html` ist die neue separate Referenz für A01 und A02 im selben Erkundungsraum. 23 inspizierbare Objekte, farbige SVG-Szene, keine permanenten Hotspotmarkierungen, verteilte Siegel und unabhängige Hinweise. Die vorherige 12-Raum-Vorschau bleibt als Mechanik-Labor erhalten und erfüllt nicht den neuen Qualitätsstandard. Noch keine Browser- oder Onlineprüfung, kein produktiver Menüeintrag.

## Kompakte Runden 0.8

Bestätigter Standard: 5–8 Pflicht-Rätsel je Spieler, weiterhin 500 Katalog-IDs. `content/bernsteinarchiv.short.manifest.json` enthält sechs je Rolle einschließlich eines neu entworfenen Finales. `short-v1`-Profile werden bei neuer Auswahl vorausgesetzt; das historische 10/10-Manifest bleibt separat validierbar. Die Varianten der beiden Finale-IDs liegen in chapter-01.json, die pure Engine in `engines/archive-short-gates.js`. Noch nicht an Szenen, Inventarübergaben oder Cloud angebunden. Kein Produktionsrelease. Zielniveau leicht bis mittel und vergrößerte Detailoverlays mit Inventar.

## Raumrevision 0.9

Schreiberkammer A01/A02 vereinfacht auf drei Siegel/Sockel, zwei unabhängige Reihenfolgehinweise und drei Pinselbereiche. Gegenstandsauswahl auch im nativen Detaildialog; vergrößerte Schubladenansicht. `room-first/depot.html` ist die neue separate B01/B02-Szene (19 Requisiten): Wandkarten mit zwei unabhängigen Richtungsinformationen, gerahmte Hinweise, Buchverzeichnis, vier Folianten mit sichtbaren Rückseiten, Schlüssel im Hohlband. A/B-Seiten lokal getrennt; Navigation zwischen ihnen, noch keine gemeinsame Sitzung, Firebase oder Browser-Playtests. Ausgaben der vier Katalog-IDs erhalten.

## Raumrevision 1.0 (Entwicklung)

Lichtgalerie A03/A04 und Siegeldepot B03/B04 als neue getrennte Szenen mit Detaildialogen, vereinfachter Symbol-/Schnurmechanik, geometrischer Messingplakette und zwei beleuchtbaren Schlössern. `session.js` rekonstruiert den lokalen Teststand aus einem Aktionsjournal in sessionStorage; Raumwechsel/Reload im selben Tab, manuelles Teilen der Befunde, aus Quellen abgeleitete Gegenstände. Kein echter Online-Chat, kein Cloud-Save, keine Sicherheitsgrenze. 200 zusätzliche Engine-Fälle plus integrierter Node-Journaltest; Browser-/Koop-Prüfung offen. Acht der zwölf kompakten Pflichtmechaniken als Room-first-Entwicklungsvorschau.

## Raumrevision 1.1 (Entwicklung)

Chronikkammer A05/A10 und Schattenkammer B05/B10 schließen die lokale 6+6-Expedition. Drei verteilte Bildfragmente bzw. drei Schattenmodelle, einfache Richtungswahl, manuell übermittelte Abschlussbefunde, Fundstücke aus A04/B04, West-vor-Ost und Pflichtabschluss aller zehn Voraufgaben. `sessionStorage`-Journal, keine echte Online-Synchronisierung. Diskretes Schattenmodell, keine physikalische Projektion. CI prüft 200 finale Engine-Fälle und vollständigen lokalen Ablauf mit Reload und Reset; Browser-/Koop-Prüfung bleibt offen.

## Versunkene Schleuse – Entwicklung
Pegelhalle/Kartenstube (02-A01/A02/B01/B02), Verteiler- und Pumpenhalle/Papierwerk und Kanalgitter (02-A03/A04/B03/B04) als vier erkundbare lokale Szenen. Fundstücke und explizit geteilte Befunde aus den ersten Räumen werden aus den lokalen Aktionsjournalen abgeleitet. Diskrete Ventil-/Gittermodelle; noch kein vollständiges Kapitel, keine Online- oder Browserfreigabe. 20 implementierte Katalog-IDs insgesamt.

Versunkene Schleuse: Bojenhalle und Pontonkammer mit Kreiselbojen/Brückenstützen und kompakten Schlussvarianten A10/B10. Vollständiges lokales 6+6-Entwicklungsmanifest, Fundstücke und manuell gesendete Partnerbefunde, West-vor-Ost. 24 implementierte IDs über zwei Gebiete. Keine Produktionsfreigabe; Browser/Online offen.

## Spiegelobservatorium – Entwicklung
Optische Werkstatt (03-A01/A02) und Sternkartengalerie (03-B01/B02), farbige Kuppelszenen mit Detaildialogen, Spiegelrunen, Linsen, Sternkarten und verschachtelten Rahmen. Lokale Befundfreigabe und Fundstücke vorbereitet; Folgeräume, Browserprüfung und Onlineintegration fehlen. 28 implementierte Katalog-IDs insgesamt.

Spiegelobservatorium: Projektionskammer (03-A03/A04) und Konstellationsgalerie (03-B03/B04) mit eindeutiger Sternmaske, diskreten Prismenstrahlen, spiegelverkehrter Schrift und verschiebbaren Folienstreifen. Lokale Fundstücke und manuell gesendete Partnerbefunde aus den Einstiegsräumen sind angebunden. 32 implementierte IDs; finale Räume sowie Browser-/Onlinefreigabe offen.

Spiegelobservatorium: Fensterkammer und Sternzeitkuppel (03-A05/B05, kompakte A10/B10-Finalvarianten). Sechs gekoppelte Fensterlamellen, zwei konzentrische Sternringe, Prisma/Sternschablone im gemeinsamen Kuppelfinale. Alle zwölf Pflichtmechaniken lokal implementiert, 36 IDs insgesamt. 200 Engine-Fälle plus 64 mögliche Fensterstarts und vollständiger lokaler Journaltest in CI; Browser-/Onlinefreigabe offen.
