/* Append-only player-facing release notes. Never reuse or remove a published ID. */
(function(root){
'use strict';
const entries=[
 {id:'pulse-architecture',title:'Pulse Circuit',body:'Individuell gestaltete Kampagnenlevel, abwechslungsreichere Strukturen und neue Orb-Kombinationen.'},
 {id:'sudoku-pencil',title:'Sudoku',body:'Automatische Kandidaten ausgeblendet; eigene Notizen sind möglich.'},
 {id:'td-endless',title:'Höllenwacht',body:'Endlosmodus auf allen acht Karten mit Rekorden und wiederkehrenden Bossen.'},
 {id:'pulse-routes',title:'Pulse Circuit',body:'Physikalisch geprüfte Levelrouten und verbesserte Trainingshilfen.'},
 {id:'friend-ranks',title:'Freundesranglisten',body:'Vergleiche persönliche Bestleistungen mit bestätigten Freunden.'},
 {id:'td-balance',title:'Höllenwacht – Balance',body:'Stärkerer Lavamörser und Pestturm, günstigerer Dunkelblitz, schnelleres Höllenfeuer mit voll ausgebauter Seelenkette und 5–20 Seelen Frühstartbonus.'},
 {id:'streetball-v2',title:'Basketball – neues 1v1',body:'Gemeinsames Spielfeld, freie Bewegung, Wurftiming, Sprint, Steals, Blocks, Rebounds und Golden Basket. Neue Highscores werden getrennt von alten gespeichert.'},
 {id:'unread-updates',title:'Play2Gether',body:'Alle noch ungelesenen Änderungen erscheinen gesammelt beim nächsten Laden.'},
 {id:'pulse-editor-grid-v2',title:'Pulse Circuit – neuer Level-Editor',body:'Echtes zweidimensionales Raster mit zehn Höhenreihen, mehr als 30 Bauteilen, frei platzierbaren Plattformen, Spitzen, Sägen, Orbs, Pads, Portalen und Deko.'},
 {id:'pulse-flight-collisions-v1',title:'Pulse Circuit – Physik',body:'Ship, Wave und UFO können Boden, Decken und sichere Plattformen berühren. Präzisere Hitboxen für Flugmodi; Spitzen, Sägen und gefährliche Blöcke bleiben gefährlich.'},
 {id:'pulse-vertical-campaign-v7',title:'Pulse Circuit – neue Kampagne',body:'Alle zwölf Strecken neu aufgebaut: mehrstöckige Plattformen, Brücken, Höhenwechsel und abwechslungsreiche Flugpassagen. Neue Routen und Checkpoints physikalisch geprüft. Bestehende Rekorde bleiben erhalten.'},
 {id:'streetball-cpu-balance-v1',title:'Basketball – fairere Bots',body:'Langsamere KI, spürbare Reaktionszeit, weniger aggressive Steals und Blocks sowie ungenauere Würfe je nach Schwierigkeit.'},
 {id:'pulse-orb-course-v1',title:'Pulse Circuit – neue Orb-Passagen',body:'8 Kampagnenlevel mit neuen Orb-Herausforderungen über lange Abgründe. Flugbahnen, Eingabeverzögerungen und Trainings-Checkpoints erneut geprüft.'},
 {id:'pulse-orb-course-v2',title:'Pulse Circuit – weitere Orb-Routen',body:'4 weitere Level mit geprüften Orb-Abgründen. Insgesamt 12 von 12 Leveln mit neuen Orb-Herausforderungen.'},
 {id:'pulse-flight-features-v1',title:'Pulse Circuit – abwechslungsreichere Flugrouten',body:'128 neue schwebende Sägen, Zacken und Hindernisinseln in Ship-, Wave- und UFO-Passagen. Alle Referenzrouten und Trainings-Checkpoints erneut geprüft.'},
 {id:'pulse-ground-architecture-v1',title:'Pulse Circuit – neue Bodenarchitektur',body:'112 zusätzliche Hindernisse in Cube- und Robot-Passagen: niedrige Überhänge, Spitzen auf Plattformen, Bodenzacken und schwebende Sägen. Referenzrouten und Checkpoints erneut geprüft.'},
 {id:'pulse-saw-render-size-v1',title:'Pulse Circuit – präzisere Darstellung',body:'Sägen werden jetzt entsprechend ihrer tatsächlichen Größe dargestellt.'},
 {id:'pulse-diagonal-geometry-v1',title:'Pulse Circuit – diagonale Geometrie',body:'Die Level-Engine unterstützt schräge Gefahrenflächen mit passenden Hitboxen für zukünftige Level.'},
 {id:'pulse-ramp-geometry-v1',title:'Pulse Circuit – Rampenphysik',body:'Die Level-Engine unterstützt begehbare Rampen und geneigte Oberflächen für zukünftige Level.'},
 {id:'pulse-ball-mode-v1',title:'Pulse Circuit – Ball',body:'Neuer Ball-Modus im Level-Editor: Wechsle am Boden und an der Decke die Schwerkraft.'},
 {id:'pulse-spider-mode-v1',title:'Pulse Circuit – Spider',body:'Neuer Spider-Modus im Level-Editor mit sofortigem Wechsel zur gegenüberliegenden Oberfläche und getrennten Modus- und Tempoportalen.'},
 {id:'pulse-swing-mode-v1',title:'Pulse Circuit – Swing',body:'Neuer Swing-Flugmodus im Level-Editor: Jeder neue Tastendruck kehrt die Schwerkraft um, auch in der Luft.'},
 {id:'pulse-dual-ship-v1',title:'Pulse Circuit – Dual Ship',body:'Steuere zwei Schiffe gleichzeitig im neuen Dual-Modus des Level-Editors. Beide Figuren müssen die Strecke überstehen.'},
 {id:'pulse-dual-wave-v1',title:'Pulse Circuit – Ship + Wave',body:'Neues asymmetrisches Dual-Portal: Steuere ein Schiff und eine Wave gleichzeitig durch getrennte Flugbahnen.'},
 {id:'pulse-gravity-portals-v1',title:'Pulse Circuit – Gravitation',body:'Cube und Robot können mit neuen Editor-Portalen zwischen normaler und umgekehrter Schwerkraft wechseln.'},
 {id:'pulse-size-portals-v1',title:'Pulse Circuit – Mini-Modi',body:'Neue Größenportale für Cube, Robot, Ship und Wave mit kleinerer Hitbox und angepasster Bewegung.'},
 {id:'pulse-special-interactions-v1',title:'Pulse Circuit – neue Sprungobjekte',body:'Gravity-Orbs, Reverse-Orbs, Gravity-Pads und Decken-Pads erweitern den Level-Editor.'},
 {id:'pulse-dash-orb-v1',title:'Pulse Circuit – Dash-Orb',body:'Mit Dash-Orbs kannst du Cube und Robot vorübergehend auf einer horizontalen Flugbahn halten. Neue Spezialobjekt-Kategorie im Editor.'},
 {id:'bowling-manual-throw-v1',title:'Super Bowling – aktive Würfe',body:'Wirf die Kugel selbst per Wischbewegung oder mit zwei Timing-Stopps. Kraft, Richtung und Kurve hängen von deiner Ausführung ab.'},
 {id:'bowling-timing-precision-v1',title:'Super Bowling – präziseres Timing',body:'Die Richtungsanzeige startet jetzt außerhalb der Trefferzone. Markierungen zeigen verbliebene Pins, und ein Anlauf lässt sich auch per Taste abbrechen.'},
 {id:'bowling-active-swing-v2',title:'Super Bowling – anspruchsvoller Wurf',body:'Hole selbst aus, beschleunige die Kugel und lasse sie im richtigen Bereich los. Tastaturwürfe erfordern aktives Zielen und Abwurftiming.'},
 {id:'basketball-cpu-balance-v3',title:'Street Basketball – leicht stärkere Bots',body:'Alle drei KI-Stufen reagieren etwas schneller, laufen rund 4–6 % schneller und werfen etwas präziser. Die Spielerphysik und Online-Steuerung bleiben unverändert.'},
 {id:'pulse-first-light-vertical-preview-v1',title:'Pulse Circuit – First Light Testrevision',body:'Neu gestaltete Höhenrouten, Brückenpfeiler, schwebende Plattformen und Orb-Übergänge. Testrevision über ?pulse-layout=0-r8 aufrufen; die Live-Kampagne bleibt unverändert.'},
 {id:'pulse-first-light-platform-flow-v1',title:'Pulse Circuit – neue Plattformroute',body:'Unregelmäßige Plattformlängen, Zacken auf erhöhten Laufwegen, größere Fallpassagen und weniger Stützen. Vorschau: ?pulse-layout=0-r9.'},
 {id:'pulse-first-light-varied-v1',title:'Pulse Circuit – First Light r10',body:'Sechs unterschiedlich lange Passagen, Tunnel, asymmetrische Plattformen und geprüfte überschneidungsfreie Laufwege. Vorschau: ?pulse-layout=0-r10.'},
 {id:'elf-precision-shootout-v1',title:'Elfmeterschießen – Precision Shootout',body:'Vier Schussarten, freies Zielen, aktives Krafttiming, Torwartpositionierung, Ballkurven und Pfostentreffer. Neue KI und detailliertes Schussfeedback.'},
 {id:'elf-precision-shootout-v2',title:'Elfmeterschießen – finale Spielmechanik',body:'Animierter Anlauf, begrenzte Torwartsprünge, genauere Körper- und Handschuhkollisionen, sichtbare Abpraller und verbesserte Online-Eingaben.'},
 {id:'kicker-table-football-v1',title:'Neues Spiel – Tischkicker',body:'Vier Stangen und elf Figuren pro Mannschaft, aktive Schüsse, Ballphysik, drei Torziele, Computergegner und lokale sowie Online-Duelle.'},
 {id:'kicker-accessibility-v2',title:'Tischkicker – leichtere Steuerung',body:'Automatische Stangenwahl, Ballkontrolle, Schusspuffer, langsamerer Ball, direktere Touch-Steuerung und schwächere einfache KI. Manuelle Auswahl bleibt möglich.'},
 {id:'kicker-free-ball-v3',title:'Tischkicker – freier Ball',body:'Automatisches Festhalten des Balls entfernt. Der Ball prallt wieder direkt von Figuren ab; automatische Stangenwahl und Schusspuffer bleiben erhalten.'},
 {id:'kicker-team-control-v4',title:'Tischkicker – neues Spielsystem',body:'Alle vier Stangen gemeinsam verschieben und mit einer Taste schießen. Keine Stangenauswahl, kein Festhalten; neue Touch-Steuerung, gemeinsame Abklingzeit und angepasste KI.'},
 {id:'kicker-online-v1',title:'Tischkicker – Online-Duelle',body:'Tischkicker für direkte Freundesduelle freigegeben. Spiele in Echtzeit mit gemeinsamer Teamsteuerung und den gewählten Torzielen.'},
 {id:'maumau-jack-stack-v1',title:'Mau-Mau – Bube auf Bube',body:'Buben dürfen jetzt auf andere Buben gelegt werden. Dabei kann erneut eine Farbe gewünscht werden.'},
 {id:'pulse-first-light-r11',title:'Pulse Circuit – First Light r11',body:'Überarbeitete Plattformprofile, Abgründe und abwechslungsreichere Höhenwechsel. Physikalisch geprüfte Testrevision über ?pulse-layout=0-r11; Live-Kampagne unverändert.'},
 {id:'pulse-first-light-r12',title:'Pulse Circuit – First Light r12',body:'Sechs unterschiedliche Kapitel mit eigenen Farben, Hintergründen und Blockmustern. Cube, Ship, Robot und Wave mit neuen Flugkorridoren und Plattformpassagen; Vorschau über ?pulse-layout=0-r12.'},
 {id:'pulse-first-light-r13',title:'Pulse Circuit – First Light r13',body:'Geschlossener Boden, großzügigere Landeflächen und unabhängige Einstiegssprünge. Sechs thematische Kapitel bleiben erhalten. Testversion: ?pulse-layout=0-r13.'},
 {id:'pulse-first-light-r14',title:'Pulse Circuit – First Light r14',body:'Pad-Landebahn korrigiert, größere Plattformen, offenere Flugkorridore und mehr Erholungsraum. Kontaktpositionen und Pad-Flug physikalisch geprüft. Testversion: ?pulse-layout=0-r14.'},
 {id:'pulse-render-performance-v1',title:'Pulse Circuit – Performance',body:'Zwischengespeicherte Hintergründe und Blockgrafiken, weniger Zeichenoperationen und angepasste Tablet-Auflösung. Die 240-Hz-Spielphysik bleibt unverändert.'},
 {id:'pulse-first-light-r15',title:'Pulse Circuit – neues erstes Level',body:'First Light ist jetzt als reguläres Kampagnenlevel aktiv: fünf individuell gestaltete Cube-Abschnitte, durchgehender Boden und großzügige Sprungfenster. Weitere Mechaniken werden in späteren Levels eingeführt.'},
 {id:'pulse-blue-horizon-r1',title:'Pulse Circuit – neues zweites Level',body:'Blue Horizon führt automatische Sprungpads in fünf neuen Abschnitten ein. Sichere Landungen, abwechslungsreiche Terrassen und durchgehender Boden; alle Spielmechaniken werden bis Level 10 eingeführt.'},
 {id:'pulse-signal-break-r1',title:'Pulse Circuit – neues drittes Level',body:'Signal Break führt normale Orbs und verschiedene Sprungstärken ein. Fünf neue Kapitel, sichtbare Steuerungshinweise, geprüfte Orb- und Pad-Landungen sowie durchgehender Boden.'},
 {id:'td-biomes-12',title:'Höllenwacht – neue Welten',body:'Vier neue Karten: Jadegarten, Dünenarchiv, Mondhafen und Uhrwerkbastion. Individuelle Wege, neue Landschaftsdetails, Bossphasen und Endlosrekorde. Die acht bisherigen Karten bleiben erhalten.'},
 {id:'online-sports-v2',title:'Basketball & Tischkicker – Online',body:'Direkter Online-Start gegen Freunde, getrennte Spielersteuerung mit WASD/Pfeiltasten, Sprint und Schuss sowie zuverlässigere Touch-Eingaben. Lokale Modi und Computer bleiben verfügbar.'},
 {id:'online-all-games-v1',title:'Online – direkter Einstieg',body:'Alle 30 unterstützten Online-Spiele haben einen eigenen Online-Button. Duellspiele öffnen die Freundesauswahl, Raumspiele ihre Raumverwaltung. Solo-Spiele bleiben unverändert.'},
 {id:'four-new-games-v1',title:'Vier neue Spiele',body:'Vier gewinnt und Schiffe versenken kannst du online gegen Freunde, zu zweit am selben Gerät oder gegen den Computer spielen. In Traffic Control regelst du den Verkehr auf fünf Karten. In Precision Parking parkst du vier Fahrzeugtypen in sechs Leveln ein.'},
 {id:'fleet-traffic-parking-v2',title:'Neue Flotte, mehr Verkehr und engere Parkkurse',body:'Schiffe versenken hat gemalte Schiffe und Wasser mit klaren Rasterlinien. Traffic Control bringt acht Stadtteile, Abbiegemanöver, Rettungswagen und Sterne. Precision Parking bietet zehn Kurse, acht Fahrzeugtypen und einen Modus zum feineren Rangieren.'},
 {id:'drift-duell-v1',title:'Drift Duell',body:'Fahre im Hafenring, am Kupferpass und auf der Neonhöhe um Driftpunkte. Saubere Kurven bauen eine Serie auf. Spiele online gegen Freunde, zu zweit am selben Gerät, gegen den Computer oder allein.'},
 {id:'drift-endlos-v1',title:'Drift Duell – endlose Strecken',body:'Jede Fahrt führt über eine neue Straße durch fünf Landschaften. Die Kamera folgt deinem Wagen. Duelle werten unterwegs einzelne Sektoren. Erreiche Technikziele und wähle deine freigeschalteten Lackierungen in der Garage.'},
 {id:'drift-linien-geist-v1',title:'Drift Duell – Goldlinien und Rekordgeist',body:'Lenken reicht zum Losfahren. Die Kamera zeigt die verbreiterte Straße näher. Riskiere mehr Punkte auf der Goldlinie oder fahre solo dieselbe Route gegen den Rekordgeist deiner ersten drei Sektoren.'},
 {id:'drift-race-zehn-v1',title:'Drift Duell – Race und Fahrserie',body:'Fahre bis zur Ziellinie und sieh unterwegs Fortschritt und Platzierung. Im Online-Raum ist Platz für zehn Fahrer. Nach sechs Fahrprüfungen geht es in der Rivalentour weiter. Erreiche dort die geforderte Platzierung, um auf der nächsten Strecke anzutreten.'},
 {id:'drift-race-moduswahl-v1',title:'Drift Duell – Modus wählen',body:'Öffne Drift Duell und wähle direkt zwischen Endlos und Race. Die Fahrserie, die Rivalentour und die Rennlobby findest du im Race-Menü.'},
 {id:'garage-republic-v1',title:'Garage Republic',body:'Baut zu zweit am selben Gerät eine eigene Motorsport-Werkstatt auf. Verbessert eure Fahrzeuge, fahrt gemeinsam durch fünf Rennserien und investiert das Preisgeld in neue Autos und Werkstattausrüstung.'},
 {id:'garage-republic-werkstatt-v2',title:'Garage Republic – Werkstatt und Cockpit',body:'Richte deine eigene Garage ein und montiere Reifen, Bremsen, Motor- und Karosserieteile in getrennten Werkstattansichten. Fahre im Cockpit oder mit Verfolgerkamera gegen Bots und tritt online mit deinem eigenen Wagen gegen Freunde an.'},
 {id:'garage-republic-showgaragen-v3',title:'Garage Republic – Showgaragen und neue Fahrphysik',body:'Sieh die Autos und Figuren in den Online-Showgaragen und fordere Kontakte zum Streckenduell, Drag Race oder Zeitduell heraus. Die Werkstatt zeigt Alt- und Neuteile im Inventar. Die Rennen haben echte Lenkwege, neue Perspektiven und zwei geschlossene Rundkurse.'},
 {id:'garage-republic-rennoptik-v4',title:'Garage Republic – Rennoptik und Qualifikation',body:'Detaillierte Fahrzeugmodelle, mehr Streckendetails und eine dynamische Verfolgerkamera. Garage und Rennkalender haben ein neues Layout. Für die nächste Strecke zählen Platzierung, Zielzeit und gewertete Läufe.'},
 {id:'garage-republic-startaufstellung-v4',title:'Garage Republic – Startaufstellung',body:'Beim Start der Solorennen haben beide Autos einer Startreihe ausreichend Platz nebeneinander.'},
 {id:'garage-republic-leitplanken-v4',title:'Garage Republic – Leitplanken',body:'Die unteren Streben der Leitplanken folgen jetzt dem Streckenverlauf.'},
 {id:'garage-republic-rennkontakt-v5',title:'Garage Republic – Kollisionen und Tempo',body:'Autos und Leitplanken reagieren auf Berührungen. Die Gegner weichen aus und zeigen drehende Räder, Lenkeinschlag und Bremslichter. Bei hohem Tempo wird das Sichtfeld weiter und die Streckendetails ziehen sichtbar schneller vorbei.'},
 {id:'drift-duell-aktiver-drift-v2',title:'Drift Duell – Drifts selbst einleiten',body:'Lenke in einer Wertungszone ein und halte die Drift-Taste. Punkte gibt es für anhaltende Drifts mit Tempo und Schräglage. Im Race kosten die ersten zwei fehlenden gewerteten Drifts je fünf Sekunden.'},
 {id:'precision-parking-experten-v3',title:'Precision Parking – zehn Expertenkurse',body:'Knappe Lücken, Rückwärtsmanöver und strengere Kollisionsgrenzen in Level 11 bis 20. Fahre Stadtflitzer, GT-Sportwagen, Shuttlebus, Werkstatt-Lkw und Rallye-Buggy.'},
 {id:'schiffe-versenken-umbau-v3',title:'Schiffe versenken – Flotte umstellen',body:'Auswählen, ziehen und drehen geht bei jedem platzierten Schiff bis zur Bestätigung. Bei ungültigen Zielen bleibt das Schiff an seiner bisherigen Position.'},
 {id:'drift-duell-direkte-lenkung-v3',title:'Drift Duell – freie Lenkung',body:'Du lenkst selbst. Bei Tempo und kräftigem Einlenken bricht das Heck aus. Verlässt du die Straße, verlierst du Tempo und deine laufende Driftserie.'},
 {id:'precision-parking-zufahrten-v4',title:'Precision Parking – Baustellen und enge Zufahrten',body:'Gebäude, parkende Autos und Baugruben machen schon die Anfahrt anspruchsvoll. Der Bus schwenkt aus, der Lkw bremst schwerer und der neue Kettenbagger dreht auf der Stelle.'},
 {id:'schiffe-versenken-zielwahl-v4',title:'Schiffe versenken – erst zielen, dann feuern',body:'Wähle ein Zielfeld und bestätige den Schuss getrennt. Nach einem gegnerischen Schuss kannst du das Ergebnis lesen und deinen nächsten Zug selbst beginnen.'},
 {id:'drift-duell-mehr-tempo-v4',title:'Drift Duell – mehr Tempo',body:'Die Autos beschleunigen kräftiger und erreichen auf Geraden mehr Tempo. In engen Kurven regelt das automatische Gas früher zurück.'},
 {id:'precision-parking-eigene-kurse-v5',title:'Precision Parking – 20 neue Kurslayouts',body:'Rangiere am Fähranleger, in der Boxengasse, am Busbahnhof oder im Palettenlager. Jeder Kurs hat ein eigenes Fahrzeug. Neu sind Formelwagen, Stadtlinienbus, Gabelstapler, Tandemwalze, Abschleppwagen und Flughafen-Servicewagen.'},
 {id:'puzzle-atlas-v1',title:'Neues Spiel – Puzzle Atlas',body:'Löse Lichtgitter, Pfadnetze, Schalterfelder und Schiebebilder in 240 miteinander verbundenen Räumen. Vier Fähigkeiten führen zurück in frühere Gebiete und öffnen 24 versteckte Räume.'},
 {id:'precision-parking-axles-v6',title:'Precision Parking – Lenkung und neue Fahrzeuge',body:'Sichtbarer Radeinschlag, achsengerechte Lenkung und tempoabhängiger Schaden. Vier neue Kurse mit Rennkart, Rettungswagen, Kehrmaschine und Drehleiterwagen.'},
 {id:'account-game-saves-v1',title:'Spielstände im Konto',body:'Garage Republic, Puzzle Atlas, Drift Duell, Precision Parking, Traffic Control und Pulse Circuit (inklusive Editor) erhalten verlustfreie, kompakte Cloud-Spielstände. Konflikte werden nicht automatisch überschrieben.'},
 {id:'parking-precision-v7',title:'Precision Parking – anspruchsvollere Kampagne',body:'Alle 24 Kurse verlangen genaueres Einparken, kürzere Zeiten und mit späteren Leveln steigende Präzision.'},
 {id:'drift-momentum-v8',title:'Drift Duell – mehr Schwung',body:'Weniger Tempoverlust beim Driften, mehr Leistung unter Schlupf und keine automatische Bremsung während kontrollierter Drifts.'},
 {id:'atlas-coop-v1',title:'Puzzle Atlas – Koop-Expeditionen',body:'Spielt zu zweit in zwölf Gebieten mit 384 pro Expedition neu generierten Rätseln, Partnerhinweisen, versteckten Fundstücken, Inventar und gemeinsamen Cloud-Spielständen.'},
 {id:'atlas-menu-v2',title:'Puzzle Atlas – neues Expeditionsmenü',body:'Neue Partnerkarten, übersichtliche gemeinsame Spielstände mit Fortschrittsanzeige und ein eigenständiges Expeditionsdesign.'},
 {id:'security-account-20261207',title:'Kontosicherheit',body:'Neue Konten benötigen längere Passwörter; die Kontolöschung prüft die Datenbankänderung vor dem Entfernen der Anmeldung. Online-Spielanzeigen wurden zusätzlich abgesichert.'},
 {id:'security-online-results-20261207',title:'Online-Partien',body:'Wiederholte oder ungültige Ergebnismeldungen werden verworfen. Eine Revanche erfordert die Zustimmung des eigenen Spielers.'},
 {id:'platform-assets-saves-20261211',title:'Schnellerer Start und Spielstände',body:'Vorschaubilder werden bei Bedarf geladen. Super Bowling lädt erst beim Öffnen. Konflikte zwischen lokalem und Cloud-Spielstand lassen sich in einem eigenen Fenster sicher klären.'},
 {id:'platform-modular-lazy-20261211',title:'Technischer Plattform-Umbau',body:'Weitere Spiele laden ihre Module erst bei Bedarf. Der Hauptseiten-Code wurde aufgeteilt und die Ausführung fremder Inline-Skripte stärker eingeschränkt.'},
 {id:'platform-heavy-games-lazy-20261211',title:'Schnellerer Start großer Spiele',body:'Factory Empire, Abyss Protocol und weitere Module von Garage Republic werden erst beim Öffnen geladen. Bereits geladene Module können offline aus dem Cache genutzt werden.'},
 {id:'platform-more-lazy-20261211',title:'Spiele schneller öffnen',body:'Drift Duell, Vier gewinnt, Schiffe versenken, Fehlersuche, Kristallfeld, Höllenwacht und Solitär laden ihre Spielmodule bei Bedarf statt beim Seitenstart.'},
 {id:'platform-classic-engines-20261211',title:'Kompaktere Spielübersicht',body:'Weitere 17 Sport- und Rätselspiele laden ihre Spiel-Engine erst beim Öffnen. Online-Cups bereiten benötigte Spielmodule vor dem Verbindungsaufbau vor.'},
 {id:'platform-all-game-loaders-20261211',title:'Spiele bei Bedarf laden',body:'Auch die übrigen klassischen Spiele und Raumspiele laden ihre Spielmodule erst beim Start. Gemeinsame Konto-, Chat- und Speicherfunktionen bleiben direkt verfügbar.'},
 {id:'platform-dashboard-20261211',title:'Play2Gether – neue Oberfläche',body:'Startseite mit Highlights und Weiterspielen, dauerhafte Navigation, größere Spielkarten, Modus- und Genrefilter, Spieldetails, lokale Startwerte, Freundesstatus, Ranglisten und eine jederzeit sichtbare Update-Historie. Tastatur- und Controller-Navigation ergänzen die Touch-Bedienung.'},
 {id:'platform-dashboard-first-paint-20261211',title:'Play2Gether – sauberer Seitenstart',body:'Die neue Startseite erscheint direkt nach dem Laden. Die alte Spielübersicht wird nicht mehr zwischenzeitlich aufgebaut oder angezeigt.'},
 {id:'platform-cloud-save-manager-20261211',title:'Cloud-Spielstände verwalten',body:'Für die zentral verwalteten Spielstände gibt es lokale Tagesbackups, eine Sicherung vor Änderungen, JSON-Export und -Import einzelner Spielstände sowie einen verbesserten Abgleich konkurrierender Geräte.'},
 {id:'platform-cloud-backup-history-20261211',title:'Geräteübergreifende Cloud-Sicherungen',body:'Nach Veröffentlichung der neuen Datenbankregeln können bis zu drei bestätigte Tagesstände pro unterstütztem Spiel aus der Cloud wiederhergestellt werden. Größere Spielstände behalten ihre lokalen Sicherungen.'},
 {id:'platform-progress-concurrent-20261211',title:'Rekorde auf mehreren Geräten',body:'Highscores, Bestzeiten und Erfolge werden beim Speichern mit dem aktuellen Cloud-Stand abgeglichen. Der Fortschrittsreset erhält Vorrang vor älteren Rekorden; laufende Spiele werden nicht durch eingehende Änderungen unterbrochen.'},
 {id:'platform-factory-save-manager-20261211',title:'Factory Empire – Spielstandverwaltung',body:'Lokale Factory-Stände, Wiederherstellungspunkte und der native Cloud-Spielstand lassen sich zentral auswählen und exportieren. Importe und Wiederherstellungen werden separat vorbereitet und im Spiel bestätigt.'},
 {id:'platform-coop-save-manager-20261211',title:'Gemeinsame Koop-Spielstände',body:'Puzzle-Atlas-Expeditionen können in der zentralen Spielstandverwaltung nach Partner ausgewählt werden. Der Teamfortschritt ist sichtbar und der eigene Pfad lässt sich als Archiv exportieren. Gemeinsame Stände können nicht durch Importe überschrieben werden.'},
 {id:'platform-save-offline-resilience-20261211',title:'Spielstände bei Verbindungsproblemen',body:'Lokale Spielstände werden auch während ausstehender Cloud-Transaktionen weiter gesichert. Eine Cloud-Speicherung wird erst nach Bestätigung der richtigen Revision als erfolgreich behandelt.'},
 {id:'platform-direct-reconnect-20261211',title:'Online-Matches – Verbindungswiederherstellung',body:'Bei vorübergehendem Ausfall einer bestehenden WebRTC-Direktverbindung versucht der Host, dieselbe Verbindung wiederherzustellen. Die Spielleiste zeigt den Verbindungsstatus und die gemessene RTT an, sofern verfügbar.'},
 {id:'platform-multiplayer-lobby-hub-20261211',title:'Gemeinsamer Multiplayer-Einstieg',body:'Online-Spiele können zentral ausgewählt werden. Ein Raumcode erkennt das passende Spiel automatisch; Einladungslinks führen zur Lobby-Auswahl und müssen bestätigt werden.'},
 {id:'platform-public-lobbies-20261211',title:'Öffentliche und nicht gelistete Lobbys',body:'Raumspiele bleiben standardmäßig nicht gelistet. Der Host kann offene Räume freiwillig veröffentlichen. Die Multiplayer-Seite zeigt aktuelle Spielräume und freie Plätze an. Die neuen Datenbankregeln müssen zuvor veröffentlicht werden.'},
 {id:'platform-guest-room-resume-20261211',title:'Online-Partien nach Neuladen fortsetzen',body:'Gäste in Mensch ärgere dich nicht und Mau-Mau können über Multiplayer einen noch vorhandenen Sitzplatz im selben Tab wiederverwenden. Der Host muss die Partie weiterhin offen halten.'},
 {id:'platform-realtime-guest-resume-20261211',title:'Nereid und Drift Race – Wiederbeitritt',body:'Gäste können im selben Tab nach einem Neuladen ihren vorhandenen Platz in einer noch laufenden Nereid- oder Drift-Race-Partie fortsetzen. Eingabesequenzen und der aktuelle Spielzustand werden berücksichtigt.'},
 {id:'platform-pong-state-rendering-20261211',title:'Pong – lokales Online-Rendering',body:'Direkte Pong-Matches können den Spielzustand statt des Videobildes übertragen. Der Gast zeichnet das Spiel lokal; ältere Browser-Versionen und Darstellungsfehler behalten die Video-Rückfalloption.'},
 {id:'platform-hockey-state-rendering-20261211',title:'Air Hockey – lokales Online-Rendering',body:'Air Hockey und Pong verwenden einen gemeinsamen Spielzustandstransport mit lokaler Grafik und Video-Rückfalloption. Treffer, Schlägerpositionen und Punktestände werden abgeglichen; beim Wechsel der Darstellung werden gehaltene Eingaben freigegeben.'},
 {id:'platform-basketball-foosball-state-rendering-20261211',title:'Basketball und Tischkicker – lokales Online-Rendering',body:'Beide Spiele nutzen bei Direktmatches den gemeinsamen Spielzustandstransport. Ballbesitz, Spielzeiten, Wurf- und Schussanimationen werden lokal dargestellt; Video bleibt als Rückfalloption verfügbar.'},
 {id:'platform-penalty-volleyball-state-rendering-20261211',title:'Elfmeterschießen und Volleyball – lokales Online-Rendering',body:'Beide Spiele übertragen bei Direktmatches den Spielzustand und zeichnen lokal. Schussphasen, Torwart, Ballbewegungen und Punktestände werden abgeglichen; Video bleibt als Rückfalloption verfügbar.'},
 {id:'platform-tug-adaptive-interpolation-20261211',title:'Tauziehen und adaptive Online-Darstellung',body:'Tauziehen zeichnet Direktmatches lokal. Alle sieben umgestellten Spiele passen ihren Interpolationspuffer an unregelmäßige Paketankunft an. Die Video-Rückfalloption bleibt erhalten.'}
];
const KEY='play2gether.seenUpdates.v1';
function parse(raw){try{const a=JSON.parse(raw||'[]');return new Set(Array.isArray(a)?a.filter(x=>typeof x==='string'):[])}catch(_){return new Set()}}
function unread(list,seen){return list.filter(e=>!seen.has(e.id))}
function mark(seen,shown){return new Set([...seen,...shown.map(e=>e.id)])}
function mount(doc,storage){
 let shown,seen;try{seen=parse(storage.getItem(KEY))}catch(_){seen=new Set()}
 shown=unread(entries,seen);if(!shown.length)return null;
 const el=(tag,cls,txt)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const style=el('style');style.textContent=`
 .p2g-updates{box-sizing:border-box;width:min(560px,calc(100vw - 28px));max-height:calc(100dvh - 28px);padding:0;border:1px solid #53647b;border-radius:20px;background:#172337;color:#eef3fb;box-shadow:0 20px 70px #0009;font-family:system-ui,sans-serif;overflow:hidden}
 .p2g-updates::backdrop{background:#07101bd9;backdrop-filter:blur(4px)}
 .p2g-updates-shell{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);padding:22px;gap:14px}
 .p2g-updates small{color:#8fbef7;font-weight:700;letter-spacing:.08em}
 .p2g-updates h2{margin:4px 0;font-size:26px;line-height:1.15;color:#fff;text-align:left}
 .p2g-updates p{margin:0;line-height:1.45;color:#c5d3e6;font-size:14px}
 .p2g-updates-list{overflow-y:auto;min-height:0;overscroll-behavior:contain;display:grid;gap:9px;padding-right:3px}
 .p2g-updates-entry{border:1px solid #ffffff16;background:#ffffff08;border-radius:12px;padding:12px;text-align:left}
 .p2g-updates-entry strong{display:block;color:#fff;margin-bottom:4px;font-size:15px}
 .p2g-updates button{border:0;border-radius:12px;background:#82b5fa;color:#10243e;padding:12px;font:700 15px system-ui;cursor:pointer;min-height:44px;width:100%}
 .p2g-updates button:focus-visible{outline:2px solid white;outline-offset:3px}
 `;doc.head.append(style);
 const box=el('dialog','p2g-updates'),shell=el('div','p2g-updates-shell'),header=el('header'),title=el('h2','','Was ist neu?'),count=el('p'),list=el('div','p2g-updates-list'),ok=el('button','','Alles gelesen');
 title.id='p2g-updates-title';box.setAttribute('aria-labelledby',title.id);ok.type='button';
 header.append(el('small','','PLAY2GETHER · UPDATE'),title,count);shell.append(header,list,ok);box.append(shell);doc.body.append(box);
 function render(){count.textContent=shown.length+' ungelesene Änderung'+(shown.length===1?'':'en');list.replaceChildren();for(const e of [...shown].reverse()){const row=el('article','p2g-updates-entry');row.append(el('strong','',e.title),el('p','',e.body));list.append(row)}}
 function cleanup(){if(box.open)box.close();box.remove();style.remove();root.removeEventListener?.('storage',sync)}
 function sync(e){if(e.key!==KEY)return;shown=unread(shown,parse(e.newValue));if(!shown.length)cleanup();else render()}
 ok.addEventListener('click',()=>{try{storage.setItem(KEY,JSON.stringify([...mark(parse(storage.getItem(KEY)),shown)]))}catch(_){}cleanup()});
 // Closing without acknowledgement leaves the updates unread.
 box.addEventListener('cancel',e=>{e.preventDefault();cleanup()});
 root.addEventListener?.('storage',sync);render();box.showModal();ok.focus();return box;
}
root.Play2GetherUpdates={entries,KEY,parse,unread,mark,mount};
if(typeof document!=='undefined'){
 const start=()=>{try{mount(document,root.localStorage)}catch(_){}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
}
})(globalThis);
