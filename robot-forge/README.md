# Robot Forge

Robot Forge startet aus dem Play2Gether-Spielekatalog. Konstruktionen, Karriere und Einstellungen werden lokal im Browser gespeichert. Für Editor und Arenen benötigt der Browser WebGL 2.

## Lokale Prüfung

Unter Windows öffnet `Start-Robot-Forge.cmd` das Spiel und startet bei Bedarf den lokalen HTTP-Server. Auf anderen Plattformen kann der Server im Projektverzeichnis gestartet werden.

```powershell
python -m http.server 8767 --bind 127.0.0.1
```

In Play2Gether findet man die Spielekarte unter **Geschick**. Der direkte Einstieg liegt unter `http://127.0.0.1:8767/robot-forge/index.html`.

```powershell
node --test robot-forge/*.test.js
```

## Kampfphysik

Im [KI-Duell mit Vulcan und Komet](http://127.0.0.1:8767/robot-forge/index.html#modus=duell) kannst du beide Bots wechseln. Unter **Dein Bot** stehen der eigene Entwurf und neun Arena-Bots zur Wahl. Die geliehenen Bots fahren auf Grundstufe. Garage, Freischaltungen und Rangliste bleiben unverändert.

* **Rammen** – Triff mit dem Prallmodul frontal. Ein Treffer neben dem Schwerpunkt dreht den Gegner weg. Bei einem Streifschuss geht weniger Energie ins getroffene Teil. Schleuderst du den Gegner mit einem kräftigen Treffer direkt gegen die Bande, gibt es dafür zusätzlichen Schaden und Punkte.
* **Bodenhaftung** – Beschleunigung und Seitenführung teilen sich den verfügbaren Grip. Schiebe eine Keilflanke unter den Gegner, um Räder anzuheben. In der Luft haben die Räder keinen Vortrieb.
* **Wirbel, Orbit und Duo** – Aktiviere die Waffe schon während der Anfahrt. Ab 75 % leuchtet die Anzeige gelb. Volle Drehzahl bringt den stärksten Stoß. Die Walze hebt an, die Scheibe schleudert zur Seite und die Doppelkreisel verdrehen das Chassis. Nach einem Treffer kostet der nächste Anlauf Zeit. Abstand hilft beim Hochdrehen.
* **Katapult** – Aktiviere die Gabel kurz vor dem Kontakt. Eine niedrige Anfahrt mit Schwung hebt den Gegner höher. Liegt dein Bot auf dem Rücken, warte bis die Gabel den Boden erreichen kann und löse sie erneut aus. Masseverteilung und Beschädigungen entscheiden mit, ob das Aufrichten gelingt.

**Q** aktiviert das erste funktionsfähige Stützmodul. Beim Duell gegen eine Walze oder ein Katapult hilft es, sich kurz vor dem Einschlag abzustützen.

## Karriere und Forschung

Für jeden der 60 Gegner gibt es drei dauerhafte Sterne. Einen erhältst du für den Sieg, einen für die angezeigte Aufgabe und einen für einen schnellen Sieg. Die Aufgabe zählt auch bei einer Niederlage. Die beiden Zusatzsterne bringen beim ersten Mal jeweils 60 Spielgeld und einen Forschungspunkt. Unter **Lack** stehen acht neue Vorlagen bereit, die du mit Sternen freischaltest. Nach einer abgeschlossenen Liga bekommst du weitere Duelle für fehlende Sterne.

Für einen **Boost-Treffer** kurz vor dem Zusammenstoß den Boost aktivieren. Ein Treffer verkürzt die verbleibende Ladezeit um 1,25 Sekunden. Weitere Anfahrten innerhalb von sechs Sekunden bringen eine Trefferfolge.

Für ein **Freundesduell** bei 2 Player Games anmelden, einen fahrbaren Bot mit maximal 280 BP aktivieren und im Mehrspielerbereich **Freund einladen** wählen. Die Einladung startet eine direkte Partie ohne Raumcode und ohne Rangwertung. Der Gastgeber berechnet die Spielphysik.

Besiege in **Spielen → Karriere** die elf Gegner der Reihe nach und gewinne das Finale, um aufzusteigen. Die ersten vier Siege, der siebte Sieg und das Finale bringen Baupläne. Je nach Liga gibt es weitere Pläne bei Sieg fünf, sechs, neun oder zehn. Drei Niederlagen in Folge in deiner aktuellen Liga führen ab Liga 2 zum Abstieg. Mit einem Sieg im bereits freigespielten Finale kannst du sofort wieder aufsteigen. Titel und Baupläne bleiben erhalten.

Öffne **Forschung → Skilltree**. Vom Kern führen vier Hauptäste zu **Antriebe**, **Waffen**, **Schutz** und **Technik**. Tippe auf einen Bereich, um seine drei Unterzweige zu öffnen. Die Teile folgen von oben nach unten der Reihenfolge ihrer Freischaltung. Der Kern führt zurück zum Forschungsziel oder zum nächsten verfügbaren Teil. Mit dem Stern merkst du dir ein Ziel. Wähle einen freigespielten Bauplan und kaufe das Teil mit Forschungspunkten (FP). Fehlende Voraussetzungen kannst du direkt anwählen. Mit **Einbauen** öffnest du die Werkstatt mit dem Teil in der Hand und setzt es selbst auf einen freien Pluspunkt. Spielgeld brauchst du für Upgrades und Garagenplätze.

Unter **Freiwillige Aufträge & Rivale** wartet pro Liga ein Rivale. Nach deinem ersten Sieg wechselt er Arena und Fahrstil. Nach zwei Siegen kannst du die Belohnung abholen und das Botdesign auf einen freien Garagenplatz kopieren.

Das erste Duell und das Finale jeder Liga finden in ihrer eigenen Arena statt. Die Liga-Challenge zählt in jedem gewerteten Karriereduell dieser Liga und lässt sich einmal pro Liga abholen.

| Liga | Arena | Challenge |
| --- | --- | --- |
| Einsteigerliga | Frosthafen | In höchstens 90 Sekunden gewinnen |
| Regionalliga | Jadepark | Mit mindestens 70 % Kernzustand gewinnen |
| Profiliga | Prisma | Mit höchstens 70 Baupunkten gewinnen |
| Eliteliga | Neonhöhe | Ohne Modulverlust gewinnen |
| Meisterliga | Goldkrone | Zwei verschiedene Gegner direkt hintereinander besiegen |

## Lobby

Über das Symbol links oben öffnest du die große Botansicht. Wähle **Vorn**, **Seite** oder **Oben** für einen festen Blickwinkel. **360°** dreht die Ansicht, bis du erneut tippst oder selbst ziehst. Beim Schließen kehrst du zu deinem bisherigen Blickwinkel zurück.

Am Anfang hast du nur **Funke** mit Kern, zwei Rädern, Prallmodul und Trägerplatte. Baue ihn in der Werkstatt aus oder beginne mit **+ Neuer Bot**. Sobald du mehrere Bots hast, wechselst du mit den Pfeilen zwischen ihnen. Über **Bot wechseln** öffnest du die Auswahl mit 3D-Vorschaubildern. Die Plattform steht still. Beim Ziehen folgt die Vorderseite des Bots der seitlichen Bewegung. Beim Botwechsel bleibt der Blickwinkel erhalten. Unter **Einstellungen → Kamera in Lobby und Werkstatt umkehren** kannst du beide Achsen umkehren.

**Spielen** öffnet KI-Duell, Karriere, Turniere, Mehrspieler und Testgelände. Arena-Bots sind Gegner im KI-Duell. Unter **Ausrüstung** findest du Karosserie, Tasten und Schadensprobe.

Unter **Spielen → Turniere** können Spieler in den freigeschalteten Ligen einen lokalen Pokal mit acht Startern spielen. Der Turnierbaum bleibt nach dem Schließen des Spiels erhalten. Der erste Pokalsieg je Liga bringt Spielgeld und Forschungspunkte.

Unter **Bot wechseln → Meine Bots → Baupläne** speicherst und lädst du Entwürfe als JSON. Importierte Module behalten ihre Freischaltanforderungen in der Karriere.

## Lackierung

Unter **Werkstatt → Lack** oder **Ausrüstung → Lackierung** wählst du bei eigenen Bots eine Vorlage oder kombinierst zwei Farben mit einem Muster. Tippe auf die Farbfelder, um eigene Farben zu wählen. Der Doppelpfeil tauscht Basis und Akzent. Die Basis und die Vorlagen färben alle Module. Änderungen an Muster und Akzent lassen die einzelnen Modulfarben erhalten.

Mit den Pfeilen oben rechts wechselst du in der Lackansicht direkt die Karosserie. Unter dem Namen steht der jeweilige Bonus. Ein Wechsel wird wie eine Lackierung gespeichert und lässt sich rückgängig machen.

Für Details tippst du außerhalb der Lackansicht auf ein Modul und wählst seine Farbe unter **Bearbeiten**. Änderungen werden automatisch gespeichert. Die Pfeile oben machen sie rückgängig oder stellen sie wieder her. Lackierungen verändern keine Leistungswerte.

## Werkstatt

**Bauteile** öffnet den Katalog. Wähle ein Modul und tippe auf ein Plus neben oder auf dem Bot. Ein Tipp auf ein verbautes Teil öffnet die Bearbeitung. Eine türkis-weiße Kontur zeigt jedes ausgewählte Modul. Tippe ins Leere, um mit dem zuletzt gewählten Bauteil weiterzubauen. Erst der nächste Tipp platziert es. Verdeckte Teile kannst du unter **Bearbeiten → Verbaute Module** auswählen. Das darüberliegende Modul wird dann durchsichtig. Ziehen mit der Maus oder einem Finger dreht die Ansicht. Zum Zoomen nutze das Mausrad oder zwei Finger. Der runde Pfeil setzt die Ansicht zurück. Über **?** erreichst du die Bauhilfe. **Bearbeiten** zeigt Lackierung, Budget und die eingebauten Teile. Tippe erneut auf die aktive Schaltfläche, um das Fenster einzuklappen.

Der Katalog enthält 56 Bauteile. 14 sind von Anfang an verfügbar. Für die übrigen 42 sammelst du Baupläne in der Karriere. Das **i** öffnet die Modellvorschau und die technischen Werte. Tippe auf ein gesperrtes Teil und dann auf **Zum Skilltree**, um seinen Bauplan zu finden.

Das **Rückfahrgetriebe** erhöht das Tempo beim Zurücksetzen. Die **Anfahrhilfe** gibt aus dem Stand in beiden Richtungen mehr Schub. Beide arbeiten automatisch. Für kurze Wendemanöver gibt es die **Wendekette**, für schnelle Seitwärtsfahrt das **Vektorrad**. Die **Kielplatte** stabilisiert den Bot, der **Verbundpanzer** dämpft Kollisionen und Impulse am eigenen Bauteil.

**Boostkühler** und **Stützkühler** wirken nur auf ihre jeweilige Funktion. Pro Funktion zählt der stärkste Kühlbonus. Bei halber Haltbarkeit halbiert sich der Bonus, bei Ausfall übernimmt ein vorhandenes Reservemodul.

Mit **Verbaut** siehst du die eingebauten Teile und ihre Anzahl. Die Suche durchsucht alle Kategorien. Türkise Pluszeichen zeigen passende Steckplätze für deine aktuelle Auswahl. Die Anzeige **BP frei** gibt an, wie viele Baupunkte noch übrig sind. [Werkstatt lokal öffnen](http://127.0.0.1:8767/robot-forge/index.html#modus=werkstatt)

Im KI-Duell wählst du zusätzlich zu den beiden Bots die Arena. Im [Schleusenwerk](http://127.0.0.1:8767/robot-forge/index.html#arena=gates) bewegen sich zwei Tore in der Mitte und zwei Schlitten auf den Außenbahnen.

Unter **Einstellungen → Kamerahöhe beim Fahren** stehen **Tief**, **Mittel** (Standard), **Erhöht** und **Hoch** zur Wahl. Auch beim Rückwärtsfahren an die Bande bleiben Höhe und Abstand zum Bot gleich. Die Kamera blendet verdeckende Arenawände aus. Die Kämpfe laufen ohne Zeitlupe.

Nach dem Kampf kannst du die **Wiederholung** in normalem Tempo ansehen, pausieren und auf der Zeitleiste springen. **Zum Ergebnis** oder **Esc** führt zur Wertung zurück. Die Aufnahme bleibt im Arbeitsspeicher, bis du die Runde verlässt oder neu startest.

Unter **Einstellungen → Waffentasten** kannst du für jeden der neun Typen eine Taste festlegen. Das geht für die montierten Typen auch direkt in der Werkstatt oder der Bot-Vorschau. Wählst du eine belegte Taste, tauschen die beiden Typen ihre Tasten. Deine Auswahl gilt für alle deine Roboter. **Automatische Belegung** verteilt die Tasten wieder in der Reihenfolge der montierten Typen.

Bei einem Eigenbau mit zwei Boxfäusten und einem Duo startet **E** standardmäßig beide Boxfäuste und **F** das Duo. Alle intakten Exemplare eines Typs starten gleichzeitig. Jeder Typ hat eine eigene Abklingzeit und auf Touchscreens einen eigenen Knopf. In der Arena siehst du die verbleibende Anzahl und den Status pro Typ.

**Wirbel, Orbit und Duo** ziehen bei anhaltendem Kontakt alle 0,2 bis 0,25 Sekunden ein wenig Haltbarkeit ab. Sobald die Bots auseinanderfahren, endet der Schaden. Bei erneutem Kontakt während derselben Drehung geht es weiter.

Eine breite Basis und ein tiefer Schwerpunkt helfen gegen Umkippen. Einseitige Aufbauten und verlorene Seitenteile machen den Bot anfälliger. Nach einem Überschlag kannst du mit einem Kreiselheber auf **Q** oder einer intakten Katapultgabel versuchen, dich wieder aufzurichten.

Die Leertaste aktiviert den Boost und **Q** die Stabilitätsfunktion. Bei diesen beiden Funktionen hat jeweils das zuerst montierte funktionsfähige Modul Vorrang. Mit einer Haltebremse auf **Q** kannst du eine Zone halten, mit einem Kreiselheber einen gekippten Roboter wieder aufrichten. Das Kühlgebläse beschleunigt das Nachladen aller Gruppen. Mehrere Gebläse erhöhen den Bonus nicht.

Im Kampf zeigen die kleinen Modulbilder den Zustand jedes Teils. Der Balken über einem anderen Bot zeigt die Lebenspunkte seines Kerns. Das Menü links oben enthält die Steuerung und die Arenaregeln. Lokale Runden pausieren im Menü, Online-Runden laufen weiter.

Ein Kern startet ohne Upgrades und Karosseriebonus mit 70 Lebenspunkten. Klemmt dich ein Gegner von hinten ein, halte die gewünschte Lenkrichtung. Wenn dein Bot mit funktionierendem Antrieb kaum vorankommt oder dreht, nimmt er kurz Gas weg und schwenkt seitlich aus. Das funktioniert auch bei gedrückter Vorwärtstaste.

Mit **Schadensprobe** unter **Ausrüstung** oder auf dem Testgelände kannst du einzelne Bauteile außer dem Kern testen. Wähle das Teil und drehe die Nahansicht durch Ziehen. Jeder Klick auf **Treffer** kostet ein Viertel der maximalen Haltbarkeit. Bei 75 %, 50 % und 25 % nimmt der sichtbare Schaden zu. Bei 0 % löst sich das Teil. **Fahren** übernimmt den Zustand in die laufende Probefahrt. **Zurücksetzen** startet sie mit intaktem Bot neu. Der gespeicherte Entwurf bleibt unverändert.

### Grafikqualität

Unter **Einstellungen → Grafikqualität** wählst du ein Profil für das ganze Spiel. In der **Schadensprobe** kannst du es am selben beschädigten Teil wechseln und vergleichen. Beide Menüs speichern dieselbe Wahl. Ältere Spielstände behalten ihre allgemeine Grafikqualität. Das Profil ersetzt die früheren Einzeloptionen für Schäden und Partikel.

| Profil | Licht und Arena | Roboter und Treffer | Vorschau in der Garage |
| --- | --- | --- | --- |
| Niedrig | Bodenschatten, leere Tribünen | Vereinfachte Details, Farbspuren und wenige Funken | Bis 30 FPS |
| Mittel | Reflexionen, dynamische Schatten, eine Zuschauerreihe | Kratzer, Ruß, Rauch und Splitter | Bis 45 FPS |
| Hoch | Scheinwerfer, feinere Schatten, zwei Reihen | Alle Details, Beulen, Lackschäden und Leuchtspuren | Bis 60 FPS |
| Ultra | Höchste Schattenauflösung, drei Reihen | Wie Hoch mit mehr Rauch, Splittern und Funken | Ohne Begrenzung |

**Automatisch** wählt Niedrig, wenn der Browser bis zu vier logische Prozessorkerne oder bis zu 4 GB Gerätespeicher meldet. Sonst wählt das Spiel auf Geräten mit primärer Touchbedienung Mittel und auf anderen Geräten Hoch. Im Menü steht die gewählte Stufe. Die Auflösung der 3D-Ansicht hängt vom Profil, der Fenstergröße und der Pixeldichte des Bildschirms ab.

Auf Hoch und Ultra hängt die Trefferreaktion von der Position des Bauteils und dem verlorenen Anteil seiner Haltbarkeit ab. Fahrverhalten, Punkte, Haltbarkeit und Kampftempo bleiben auf allen Stufen gleich.

Unter **Karosserie** in der Garage und in der Konstruktion kannst du zwischen Sprint, Bastion, Turbine und der bisherigen offenen Form wählen. Sprint erhöht das Tempo um 8 %, Bastion die Trefferpunkte des Kerns um 12 %, Turbine die Boostdauer um 12 % und Offen das Drehtempo um 10 %. Die Radabdeckungen passen sich an freie Montageplätze an. Sprint und Bastion öffnen beim Fahren die Lüftungsklappen, bei Turbine beschleunigen die Lüfter. Das Erscheinungsbild hängt vom verbauten Fahrwerk ab. Bei eigenen Bots wird die Wahl gespeichert.

Bei einem Update auch den laufenden Spielserver neu starten. Der Statusendpunkt zeigt unter `parts` die Anzahl der geladenen Bauteile.

## Online-Pokal

Im [Online-Pokal](http://127.0.0.1:8767/robot-forge/index.html#modus=online-pokal) lädt der Gastgeber zwei bis acht Spieler einschließlich sich selbst in einen privaten Raum ein. Der Spielserver lost den Turnierbaum aus und vergibt freie Plätze als Freilose. Die Duelle laufen nacheinander. Wer gerade nicht spielt, schaut live zu. Nach sieben Sekunden startet das nächste Duell. Unentschieden werden wiederholt. Bei einer Trennung übernimmt die KI. Mit **Duell aufgeben** scheidest du aus und kannst weiter zuschauen. Der Pokal erscheint am Ende im Raum und auf dem Ergebnisbildschirm. Er wird nicht im Karriereprofil gespeichert.

## Jeder gegen jeden

Unter **Mehrspieler → Jeder gegen jeden** kannst du die Arena und die Leistungsklasse wählen. Mit **Allein gegen 7 KI-Roboter** startet das Training direkt im Browser. Die sieben verschiedenen Entwürfe aus der Karriere erfüllen das gewählte Baubudget. Das Training braucht keinen Mehrspieler-Server und verändert den Karrierestand nicht.

Für eine private Runde erstellt der Gastgeber einen Raum. Sobald zwei bis acht Spieler verbunden sind, kann die Runde starten. Freie Plätze bleiben leer. Nach dem Start ist nur die Rückkehr auf einen reservierten Platz möglich.

Der letzte aktive Kern gewinnt. Nach drei Minuten entscheiden die gerundeten Punkte der noch aktiven Roboter. Wer später ausscheidet, steht vor früher ausgeschiedenen Spielern. Gleiche Punktzahlen unter den aktiven Robotern oder ein gleichzeitiges Ausscheiden ergeben einen geteilten Platz. Im Assembly Dome erhält nur ein einzelner aktiver Roboter in der Zone Punkte.

Der Pfeil auf der Karte zeigt die Blickrichtung des verfolgten Roboters. Die Farben entsprechen den Ringen und der Tabelle. Nach einem Ausfall folgt die Kamera einem noch aktiven Roboter. Nach der Schlusswertung kann der Gastgeber im Raum eine Revanche starten.

## Steuerung

Auf dem [Testgelände](http://127.0.0.1:8767/robot-forge/index.html#modus=probefahrt) fährt **W** vorwärts und **S** rückwärts. **A** lenkt aus der Verfolgerperspektive nach links, **D** nach rechts. Das gilt auch für Pfeiltasten und Touch-Joystick. Mit einem seitwärtsfähigen Antrieb wechselst du über **Umschalt** oder **Seitwärts** vom Lenken zur seitlichen Fahrt. In der Konstruktion orientieren sich die Pfeiltasten an der gedrehten Kamera.

## Rangliste

Unter [Mehrspieler → Rangliste](http://127.0.0.1:8767/robot-forge/index.html#modus=rangliste) startet **Gegner suchen** ein gewertetes 1-gegen-1. Für einen lokalen Test werden zwei getrennte Browserprofile benötigt. Die Suche beginnt mit maximal 100 Punkten Abstand. Alle zehn Sekunden steigt die Grenze um 50 bis auf 400 Punkte. Innerhalb dieses Bereichs zählt zuerst der Abstand der Baukosten, dann der Rangpunkte. Für private Räume und KI-Runden gibt es keine Rangpunkte.

| Klasse | Baupunkte |
|---|---|
| Leicht | bis 65 |
| Mittel | 66 bis 82 |
| Schwer | 83 bis 100 |

Der Server bestimmt die Klasse aus den verbauten Teilen und spielt mit einheitlichen Modulstufen. Jede Klasse hat eine eigene Tabelle. Bronze ist der Einstiegsrang mit 1.000 Punkten. Silber beginnt bei 1.100, Gold bei 1.200, Platin bei 1.300, Diamant bei 1.400 und Champion bei 1.500. Die Wertung folgt dem Elo-Verfahren mit Faktor 48. Es gibt keine saisonale Rücksetzung.

Bei Verbindungsverlust pausiert die Runde. Jeder Spieler hat insgesamt 45 Sekunden für die Rückkehr über **Mehrspieler → Verbindung wiederherstellen**. Wer aufgibt oder die Frist überschreitet, verliert das Duell. Sind beide Spieler bei Ablauf getrennt, entfällt die Wertung.

Das Rangprofil ist ein separates Browserprofil pro Spielserver. Der Browser speichert den Zugang in seinen Websitedaten. Ein Löschen dieser Daten trennt den Zugang dauerhaft. Die Play2Gether-Kontosicherung enthält die Rangschlüssel nicht. Der Server speichert einen Schlüssel-Hash, den zuletzt gewerteten Roboternamen und die Bilanz pro Klasse. Die Top 10 sind für Teilnehmer des Spielservers sichtbar. Für einen öffentlichen Wettbewerb fehlt noch die Bindung an verifizierte Konten.

## Spielserver

```powershell
npm ci --prefix robot-forge/server
npm start --prefix robot-forge/server
```

Der lokale Spielserver verwendet Port 8787. Weitere Browserfenster auf demselben PC können unter **Mehrspieler** per Code oder Einladungslink beitreten. Eine Adresse mit `127.0.0.1` funktioniert nur auf dem jeweiligen Rechner. Der Server simuliert Fahrzeuge und Treffer, prüft das vereinbarte Baubudget und verwendet einheitliche Modulstufen. Bei einem Verbindungsabbruch bleibt der Platz 45 Sekunden reserviert. In privaten Räumen steuert die KI den Roboter bis zur Rückkehr oder zum Ende der Runde weiter.

Der Server benötigt Node.js ab 22.13 mit integriertem SQLite. Die Ranglisten liegen standardmäßig in `.robot-forge-ranks.sqlite` im Benutzerverzeichnis des Serverprozesses. Für einen anderen Speicherort kann `ROBOT_FORGE_DB` auf einen dauerhaften Dateipfad außerhalb des Webverzeichnisses gesetzt werden.

Nach der einmaligen Installation der Server-Abhängigkeiten startet `Start-Robot-Forge.cmd` unter Windows bei Bedarf auch den Spielserver.

Im Raummodus **Koop gegen Titan** spielen beide Teilnehmer im selben Team. Sie haben drei Minuten, um Titans Kern zu deaktivieren. Solange mindestens ein Teamroboter aktiv ist, läuft der Bosskampf weiter. Nach dem eigenen K. o. folgt die Kamera dem verbleibenden Mitspieler. Teamschaden ist deaktiviert, Zusammenstöße bleiben physisch spürbar. Titans Haltbarkeit richtet sich nach der gewählten Leistungsklasse.

Für einen öffentlichen Betrieb braucht der Spielserver einen dauerhaft laufenden Node-Prozess ab Version 22.13. Ein TLS-Proxy leitet WebSocket-Verbindungen auf `/robot-forge/socket` zu diesem Prozess. `PORT` setzt den internen Port und `ROBOT_FORGE_HOST` die interne Bind-Adresse. `ROBOT_FORGE_ORIGINS` enthält die zugelassenen HTTPS-Origins der Spieleoberfläche, durch Kommas getrennt. Der Statusendpunkt ist `GET /health`. Liegt der Proxy unter einer anderen Domain als die Spieleoberfläche, kann die vollständige Spielserver-Adresse unter **Mehrspieler** eingetragen werden.

```powershell
npm test --prefix robot-forge/server
```

## Kontosicherung

Robot Forge verwendet die Anmeldung aus Play2Gether, wenn beide Seiten unter derselben Adresse laufen. Der erste Abgleich erfolgt über **Einstellungen → Kontosicherung**. Ein vorhandener Kontostand kann geladen werden. Alternativ kann der lokale Stand ins Konto übernommen werden. Bei unabhängigen Änderungen auf zwei Geräten hält die automatische Sicherung an, bis ein Stand gewählt wurde. Die Sicherung speichert die Karriere als Ganzes, inklusive Ausgaben, Freischaltungen und Konstruktionen.

Der private Datensatz liegt unter `users/<uid>/robotForge`. Für den Betrieb müssen die entsprechenden Realtime-Database-Regeln aus `firebase/database.rules.json` in der Zielumgebung veröffentlicht sein.

## Community-Galerie

Angemeldete Spieler können je einen Entwurf veröffentlichen, ersetzen oder entfernen. Die Galerie zeigt die letzten 40 Veröffentlichungen mit 3D-Vorschau. Wenn der Ersteller es zulässt, kann ein Plan in die Garage kopiert oder als JSON heruntergeladen werden.

Für den Betrieb braucht die Galerie die Datenbankregeln und die aktuelle Firebase-Funktion zur Kontolöschung. Sie entfernt den öffentlichen Entwurf gemeinsam mit dem Konto.
