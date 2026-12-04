# Pulse Circuit – Gameplay-Bibliothek

80 eigenständige Gameplay-Archetypen (10 je Modus). Abgeleitet aus dokumentierten GD-Levelbeschreibungen und Creator-Ressourcen; keine kopierten Original-Layouts. Der Katalog beschreibt Designideen, nicht 80 bereits implementierte oder zertifizierte Abschnitte. Varianten sind unabhängig von der scrollenden Geschwindigkeit zu bewerten.

## Referenzanalyse

- [GD Creator School – Gameplay Objects](https://github.com/GDCreatorSchool/gdcs2/blob/main/content/docs/guides/gameplay-1/gameplay-objects.md): Orb-/Pad-/Portal-Eigenschaften und Größen-/Modusunterschiede.
- [GD Creator School – Making Duals](https://github.com/GDCreatorSchool/gdcs2/blob/main/content/docs/guides/gameplay-1/making-duals.md): Symmetrische und asymmetrische Duals, Fokuswechsel.
- [Portals](https://geometrydash.wiki.gg/wiki/Portals): Physikalische Eigenschaften der acht Formen; Mini-Unterschiede.
- [Nine Circles](https://geometrydash.wiki.gg/wiki/Nine_Circles): Wave als eigenständige Hauptmechanik, Ball mit Orbs/Gravitätsportalen.
- [Windy Landscape](https://geometrydash.wiki.gg/wiki/Windy_Landscape): Ball-Timings, Mini-Ship und anspruchsvolle Übergänge.
- [Sidestep](https://geometrydash.wiki.gg/wiki/Sidestep): Kurze Wechsel zwischen Formen, Orb- und Dual-Timings.
- [Wasureta](https://geometrydash.wiki.gg/wiki/Wasureta): Klickfolgen mit UFO, Orb, Wave und kurzen Straight-Fly-Einschüben.
- [Sinister Silence](https://geometrydash.wiki.gg/wiki/Sinister_Silence): Wechsel von Orb-Klickfolgen, präziser Wave, Ship-Manövern.
- [Flamewall](https://geometrydash.wiki.gg/wiki/Flamewall): Kurze kombinierte Moduswechsel, Größenwechsel, Orb-Timings.
- [Zodiac](https://geometrydash.wiki.gg/wiki/Zodiac): Wechsel zwischen Straight-Fly, Cube-Timings, Wave-Bursts, Spider und Mini-Ball.
- [Congregation](https://geometrydash.wiki.gg/wiki/Congregation): Präzision in Cube/Ball/Robot ohne Schwierigkeit nur durch Tempo.
- [Kyouki](https://geometrydash.wiki.gg/wiki/Kyouki): Flow durch sehr kurze Modusabschnitte.
- [Change of Scene](https://geometrydash.wiki.gg/wiki/Change_of_Scene): Abwechslungsreiche ruhigere Formwechsel und zusammenhängendes Thema.
- [Acu](https://geometrydash.wiki.gg/wiki/Acu): Präzise Klicks und Wechsel aus Dash-Halten zu Orb-Tap.
- [Dream flower](https://geometrydash.wiki.gg/wiki/Dream_flower): Pads, Mini-Timings, Spider- und Robot-Übergänge.
- [LIMBO](https://geometrydash.wiki.gg/wiki/LIMBO): Ball/Spider-Wechsel, Mini-Wave und UFO; Lesbarkeit statt unsichtbarer Fallen als eigene Designregel.
- [Acheron](https://geometrydash.wiki.gg/wiki/Acheron): Aufsteigende Ship-Korridore, anschließende Wave-Manöver und Orb-Timings.
- [Sakupen Circles](https://geometrydash.wiki.gg/wiki/Sakupen_circles_%28Nick24%29): Kontrollierte Mini-Wave-Bursts in engem Korridor; Extremwerte nicht blind übernehmen.
- [Mechanism](https://geometrydash.wiki.gg/wiki/Mechanism): Viele unterschiedliche Wechsel, auch One-Click-Ship und kurze Ball-Abschnitte.
- [Dreamy](https://geometrydash.wiki.gg/wiki/Dreamy): UFO mit Slopes und Hindernissen, Mini-Robot als Kontrast.

## Verbindlicher Bauprozess

1. Levelidentität und Zielschwierigkeit festlegen. Pro Kapitel eine klar erkennbare andere Strukturform und Input-Signatur wählen. Keine direkt aufeinanderfolgenden identischen Archetypen. Keine Wiederverwendung desselben Rhythmus durch bloßes Verschieben.
2. Einen Seed und konkrete Varianten festlegen (Höhen, Breiten, Haltezeiten, Abstände). Klick-/Hold-Muster vor Geometrie komponieren; Pausen und Rückkehr in sichere Zustände planen.
3. Bewegungsbahn mit echter Engine simulieren; erst dann passende feste Flächen, Slopes, Spikes, Sägen, Orbs und sichtbare Portale anordnen. Kein reiner Dekorationsorb, keine ungewollte Randspur, kein Überlappen fester Blöcke. Bewusst übereinander angeordnete Stege nur mit ausreichendem Freiraum.
4. Jede alternative Route mit erheblich anderer Höhe oder erheblich weniger Eingaben als Reparaturkandidat behandeln. Alternativen mit ähnlicher Bewegung/Schwierigkeit dürfen bestehen. Beim Finden einer Umgehung gezielte Struktur ergänzen, nicht wahllos Spikes streuen. Alternative Search plus periodische Eingaben, Eingabeauslassungen, Interaktions-Deaktivierung; begrenzte Suche ist kein Beweis.
5. Timing pro Ein- und Ausgabekante ±4/±8 Ticks messen, Mini-Modi separat. Erfolgreiche Timing-Proben und verzögerte Referenzpfade bei Korrekturen erhalten. Zu enge Einzelstellen zuerst beheben. Keine unsichtbare Eingabesquenz-Sperre. Nicht jeder erforderliche Klick muss exakt denselben Zeitpunkt haben.
6. Schwierigkeit stufenweise aus dichterem Rhythmus, kontrollierten Kurven, Haltezeitvarianz, Reaktionsfenstern und Ausdauer aufbauen; Tempo ist nur ein Parameter. Menschlicher Test erforderlich.
7. Alle Checkpoints, Übergänge, Mini-Physik v2, Portale, Bewegungs- und Kollisionsformen prüfen. Nicht unterstützte Mechaniken zuerst in der Engine implementieren/testen, nicht vortäuschen. Vorschau vor Freigabe, alte Rekorde erhalten.

## Cube (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| cube.ledge-late | Kanten-Timing | Versetzte kurze Plattformen, Randspikes, Lücken | spät tippen – fallen lassen – früh tippen | Kantenabstand, Plattformbreite, Lückentiefe | Absprung zu früh oder zu spät trifft sichtbare Spitzen; kein Bodenweg |
| cube.orb-burst | Orb-Akkord | 2–4 Orbs in verschiedenen Höhen, schwebende Hindernisinseln | kurz-kurz-Pause-kurz; gezielte Orb-Aktivierung | Orb-Stärke, vertikale Abstände, Akkordlänge | Einzelne Orbs deaktivieren; Referenz muss scheitern |
| cube.roof-hop | Niedrige Decke | Bodenstufen, begrenzende Überhänge, niedrige Spikes | ein kurzer Sprung, bewusstes Nichtklicken, nächster Sprung | Dachhöhe, Anlauf, Stufentiefe | Dauerhalten scheitert an Überhang; kein unsichtbares Hindernis |
| cube.pad-drop | Pad und Absturz | Sprungpad, hohe Terrasse, tiefer Zielsteg | automatischer Start, lange Pause, später präziser Klick | Pad-Stärke, Landeposition, Terrassenhöhe | Pad ist notwendig; nicht über den Zielsteg springen |
| cube.gravity-stair | Invertierte Treppe | Gravitationsportal, Deckenstufen, Spitzen auf Unterseiten | Sprung – Richtungswechsel – versetzte Landung | Stufenanzahl, Höhenwechsel, Gravitation | Boden- und Deckenausweichweg schließen |
| cube.dash-release | Dash-Abwurf | Dash-Orb, langer schwebender Kanal, versetztes Ende | Orb treffen – halten – früh/ spät lösen | Haltedauer, Ausstiegsposition, Anschlussorb | Zu langes Halten und zu frühes Lösen treffen lesbare Hindernisse |
| cube.spider-ring | Teleport-Takt | Teleport-Orbs, gegenüberliegende Stege auf Zwischenhöhen | kurz, Pause, Doppelklick mit ausreichender Distanz | Flächenabstand, Orb-Position, Zwischenpause | Orb-Auslassung und Zielkontakt testen |
| cube.drop-rebound | Fallender Rücksprung | Absteigende Inseln, Säge unter Landesteg, Sprungorb | ohne Klick abfallen, im Fall tippen, kurz nach Landung springen | Fallhöhe, Inselbreite, Orb-Stärke | Sicherheitsfläche ist nicht ohne geplanten Wechsel erreichbar |
| cube.rhythm-gates | Polyrhythmus | Einzelspikes, Doppelspikes, kurze Blöcke und ungleichmäßige Abstände | lang-kurz-kurz-lang-Pause | Abstände unabhängig von bloßer Geschwindigkeit | Periodische Eingaben und Dauerklick prüfen |
| cube.dual-sync | Dual-Cube-Kontrapunkt | Zwei versetzte Pfade mit unterschiedlichen Hindernissen | gemeinsame Sprünge, Pausen, gegensätzliche Gravitation | Versatz, Plattformhöhen, gemeinsame Klickfenster | Beide Figuren benötigen den Klick; keine getrennte Autospur |

## Ship (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| ship.straight | Straight-Fly | Obere und untere Stachelreihen an massiven Rails | kleine regelmäßige Korrekturen | Korridorhöhe, Länge, Spikegröße | Keine Außenroute oberhalb oder unterhalb der Rails |
| ship.ascending | Steigende Röhre | Durchgehende diagonale Wände, ansteigendes Ende | länger halten, kurz lösen | Steigung, Höhenversatz, Einfahrt | Korridor begrenzt beide Seiten; nicht überfliegbar |
| ship.swoop | Tiefer Sturzflug | Schwebende Insel, tiefer Durchlass, danach hohe Öffnung | lange lösen – abfangen – halten | Tiefe, Wendebereich, Öffnung | Abkürzung geradeaus durch Insel blockiert |
| ship.slalom | Säulen-Slalom | Abwechselnd oben und unten angeschlossene Säulen, kleine Sägen | kurz/lang wechseln | Säulenbreite, Abstand, Höhenwechsel | Korridorzugänge versetzen, Außenränder schließen |
| ship.needle | Nadelöhr | Breite Kammer, kurze enge Spitze zwischen zwei Zähnen | ruhiger Anflug, einzelne genaue Korrektur, Erholung | Öffnung, Länge, Eintrittswinkel | Ausgang nicht blind, keine unnötig lange enge Passage |
| ship.saw-orbit | Sägen-Kurven | Kreise/Sägen, durchgehende Randhindernisse | bogenförmiger Wechsel von Halten/Lösen | Sägedurchmesser, vertikaler Abstand, Anordnung | Unter- und Überfliegen ohne Kurve ausschließen |
| ship.mini-canal | Mini-Trägheit | Größenportal, kurzer Kanal, dann breite Kammer | kleinere Korrekturen nach Größenwechsel | Mini-Kanalhöhe, Übergangslänge, Beschleunigung | Mit Mini-Physik v2 prüfen, normalgroße Route separat |
| ship.brake-step | Bremsstufen | Mehrere versetzte schmale Öffnungen, nicht periodische Abstände | abfangen – kurz halten – länger lösen | Öffnungsposition, Zwischenraum, Anstieg | Konstantes Halten und periodische Spam-Routen prüfen |
| ship.moving-shutters | Bewegliche Schleusen | Bewegliche, sichtbar animierte Gefahrenflächen und feste Wandsegmente | Korrektur synchron zu geöffnetem Fenster | Bewegungsphase, Öffnungsbreite, Startzustand | Zeitabhängige Kollision und Checkpoint-Replay prüfen |
| ship.dual-flight | Dual-Korridor | Zwei unterschiedliche Kanäle für Dual-Ship oder Ship/Wave | gemeinsames Halten/Lösen mit zwei sichtbaren Bahnen | Kanalversatz, Krümmung, Partnerform | Beide Körper müssen Route ausführen; kein sicherer Nebenweg |

## Wave (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| wave.diagonal | Diagonaler Zickzack | Zusammenhängende schräge Polygonwände | lange gleichgerichtete Segmente, klare Umkehrpunkte | Wandwinkel, Segmentlänge, Kanalbreite | Echte polygonale Kollision und beide Seiten geschlossen |
| wave.spam-burst | Kontrollierter Wave-Spam | Kurzer enger horizontaler Stachelkanal | schnelle gleichmäßige Halten/Lösen-Folge | Burst-Länge, Breite, Eingabefrequenz | Nur kurze Spitzenbelastung; definierte Ausfahrt |
| wave.long-short | Unregelmäßige Sägezähne | Lange und kurze Slopes kombiniert | lang-kurz-kurz-lang | Winkel, Wechselabstände, asymmetrische Zacken | Gleichförmige Eingabe verfehlt mindestens ein Segment |
| wave.diamond-thread | Kristall-Labyrinth | Rauten und Keile, von Rand zu Rand verbundene Wände | abwechselnd durch obere und untere Lücken | Rautengröße, Lückenoffset, Versatz | Nicht um gesamte Rautenreihe herumfliegen |
| wave.mini-switch | Mini-Reflexion | Miniportal, steilere diagonale Wände, Normalportal | kurze steile Haltefolgen, danach längere Eingaben | Größenwechsel, Länge, Kanalbreite | Physik v2; Übergang muss sichtbar und spielbar sein |
| wave.slope-release | Slope-Ausgang | Geneigte Wände mit plötzlichem Knick und breiter Kammer | langer Hold – kurze Korrektur – deutliches Loslassen | Knickwinkel, Korrekturdauer, Auslauf | Kein gerader Durchflug durch Knick möglich |
| wave.zig-stair | Treppenkanal | Horizontale kurze Stege und steile Diagonalen | zwei kurze, eine lange Richtungsphase | Stufenhöhe, Stufenanzahl, Pausen | Nicht mit konstantem Wave-Spam durchkommen |
| wave.offset-pulse | Versetzter Puls | Abwechselnd breite Kammern und enge Einschnürungen | ruhiger langer Hold, zwei schnelle Wechsel, wieder ruhig | Kammergröße, Burstzahl, Rhythmus | Pausen und Wechsel anhand alternativer Routen prüfen |
| wave.saw-windows | Sägenfenster | Sägen mit wechselnden Höhen, flankierende Slopes | diagonal ausweichen, enge Wendung, freier Auslauf | Sägedurchmesser, Anzahl, Fenster | Kein Randflug und keine unsichtbaren Hitboxen |
| wave.dual-prism | Dual-Prisma | Zwei versetzte Wave-Bahnen oder Ship/Wave-Paar | gemeinsame Wechsel, asymmetrische Phasen | Versatz, Breite, Größenwechsel falls unterstützt | Kollision beider Figuren nachweisen |

## Ball (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| ball.short-long | Kurzer/langer Fall | Abwechselnd nahe und weit entfernte Zwischenflächen | Flip – kurze Pause – Flip – lange Pause | Flächenabstand, Länge, x-Versatz | Alte Fläche durch sichtbaren Spike/Endkante verlassen |
| ball.shelf-ladder | Etagentreppe | Versetzte schwebende Blöcke mit Zwischenebenen | mehrere Gravitationswechsel mit wechselnder Fallzeit | Höhenfolge, Plattformbreite, Fallstrecke | Boden- und Deckenumgehung blockieren |
| ball.ledge-off | Kantenabfall | Offene Plattformenden, tiefer Nachbarsteg | absichtlich nicht klicken, fallen, aufsetzen, flippen | Steglücke, Fallrichtung, Zielhöhe | Dauerklicken führt in falsche Ebene |
| ball.tight-flip | Kontaktfenster | Kurze Auflage, Spike nahe Ende, Gegenfläche | auf Kontakt warten, dann früh flippen | Auflagebreite, Gefahrenabstand, Gegenfläche | Früh- und Spätversuch testen; ausreichende Toleranz |
| ball.orb-bridge | Orb-Unterbrechung | Normaler unterstützter Sprungorb in Fallbahn, zweite Auflage | Flip – Orb während Flug – Pause | Orb-Höhe, Stärke, Landung | Orb entfernbar testen; Gravitätsorb nur bei Engine-Support |
| ball.reverse-shelves | S-Kurven-Etagen | Nicht monotone Plattformhöhen, Gegenflächen auf beiden Seiten | mehrere unterschiedlich lange Flips | Höhenverlauf, x-Überdeckung, Eingabepausen | Falsche Flächen führen in sichtbare Sackgasse |
| ball.mini-fall | Mini-Ball-Takt | Miniportal und engere Zwischenflächen | kürzere Wartezeiten, nicht schnelleres Scrollen | Fallzeit, Abstand, Normalportal | Mini-Physik v2 und Kontaktzeiten prüfen |
| ball.saw-drop | Fall um Sägen | Versetzte Zwischenstege, Sägen zwischen den Falllinien | früh flippen, kurze Landung, später flippen | Sägeposition, Höhe, Fallbreite | Sägen verhindern falschen Fallweg, nicht bloß Deko |
| ball.moving-landing | Bewegliche Landefläche | Vertikal bewegliche Plattform und feste Gegenfläche | sichtbare Phase abwarten, dann flippen | Bewegungsweg, Phase, Kontaktfenster | Checkpoint-Zeitpunkt und bewegliche Flächen prüfen |
| ball.dual-ball | Doppelter Gravitationsrhythmus | Dual-Ball oder Cube/Ball mit zwei versetzten Auflagen | gemeinsame Klicks; unterschiedliche Fallzeiten | Auflagenabstand, Partnersprung, Pausen | Beide Pfade müssen tatsächlich beteiligt sein |

## Spider (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| spider.snap-burst | Teleport-Burst | Drei bis fünf kurze überdeckte Gegenflächen mit Randspikes | kurz-kurz-kurz, danach Pause | Teleportstrecke, Plattformende, Klickabstand | Jede ausgelassene Eingabe landet in falscher Lane |
| spider.wide-narrow | Fern-Nah-Wechsel | Sehr weite Teleportstrecke gefolgt von kurzen Abständen | lang warten, zwei kurze Taps | Flächenabstand, Überdeckung, Wartezeit | Flächenwahl erzwingen, nicht nur Boden/Decke |
| spider.drop-gap | Abfall vor Teleport | Endende Auflage, tiefer Steg, gegenüberliegende Insel | bewusst nicht klicken, Landung abwarten, teleportieren | Abfallhöhe, Steglänge, Folgeteleport | Klick in der Luft muss nicht fälschlich auslösen |
| spider.cross-lanes | Gekreuzte Lanes | Versetzte Überlappungen von 3–4 Plattformhöhen | früher oder später Klick bestimmt nächste Ebene | x-Überdeckung, Flächendicke, Höhenversatz | Nächstgelegene feste Oberfläche muss korrekt getroffen werden |
| spider.edge-switch | Kantensprung | Sehr kurze sichere Kontaktbereiche, Spitzen vor und hinter | einzeln getimte Klicks statt Burst | Kontaktbereich, Spikehöhe, Plattformende | Zu früh/zu spät sichtbar scheitern |
| spider.inside-out | Innen-/Außenkanal | Schwebende Insel, Wechsel von Unterseite zu Außensteg | Pause – Doppelklick – langer Lauf | Inselbreite, Seitenöffnung, Höhenwechsel | Keine dauerhafte obere oder untere Freispur |
| spider.mini-pocket | Mini-Taschen | Miniportal und kleine Plattformtaschen | schnelle kurze Einzeltaps, gleicher Instant-Teleport | Taschenhöhe, Plattformbreite, Normalportal | Nur Hitbox ändert sich, kein künstlicher Teleport-Speed |
| spider.motion-snap | Bewegliches Gegenlager | Vertikal bewegliche feste Zielplattform | richtigen Kontaktzeitpunkt abwarten und tippen | Phase, Zielhöhe, Verweilzeit | Nächstes Ziel und Bewegung bei Wiederholung prüfen |
| spider.orb-handoff | Spider-Übergabe | Spider-Wechsel zu Cube mit Teleport-Orb und weiteren Stegen | kurzer Spider-Tap, Pause, Orb-Tap | Modusübergang, Höhenversatz, Orb-Abstand | Mechanikwechsel statt identische Spider-Wechsel |
| spider.dual-spider | Asymmetrischer Dual-Spider | Zwei überlappende, ungleich verteilte Stegreihen | abwechselnd kurze und lange gemeinsame Klickintervalle | Versatz, unterschiedliche Teleporthöhen, Partnerform | Beide Zielkontakte prüfen; kein autolaufender Partner |

## Ufo (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| ufo.hop-arch | Bogenhüpfer | Säge unter der Mitte, Deckenüberhang am Ausgang | einzelner Tap, langer Fall, Tap | Bogenhöhe, Abstände, Öffnung | Früher Zusatzklick trifft Dach |
| ufo.double-tap | Doppelklick-Fenster | Versetzte Schwebeblöcke mit hohem zweiten Ausgang | kurz-kurz-Pause | Zeit zwischen Taps, Höhe der zweiten Öffnung | Ein Tap zu wenig oder zu viel trifft Begrenzung |
| ufo.staccato | Staccato-Kanal | Kurze, wechselnde Decken- und Bodenzähne | kurze unregelmäßige Taps | Klickabstand, Engstellenlänge, Höhenband | Kein Dauerklick durch ganze Passage |
| ufo.freefall | Freifall-Fenster | Hohe Einfahrt, tiefer Durchlass, danach Bodenkeil | lang nichts drücken, knapp vor Keil tippen | Fallhöhe, Abfangpunkt, Ausgang | Frühe Klicks blockiert durch Dach |
| ufo.slalom | Schwebende Inseln | Diamanten, Sägen und seitlich versetzte Öffnungen | lang-kurz-lang-Tap | Inselgröße, Öffnungshöhe, Abstand | Kein durchgehend freier Randkanal |
| ufo.orb-hop | Orb-Höhenwechsel | Unterstützte Normal-/Reverse-Orbs, schwebende Plattformen | Tap auf Orb – andere Sprunghöhe – nächster Tap | Orb-Stärke, vertikaler Versatz, Folgefenster | Orb-Nutzung auf jeder Lag-Route nachweisen |
| ufo.mini-bounce | Mini-UFO | Größenportal, kürzere Hüpfer, tiefere Kammern | kürzere Pause zwischen Taps | Mini-Gravitation, Kanalbreite, Länge | Mini v2, nicht einfach normale Route verkleinern |
| ufo.landing-hop | Aufsetzen und Hüpfen | Sichere kurze Zwischenflächen, Spitzen am Ende | fallen lassen, aufsetzen, gezielter Tap | Landefläche, Spikeabstand, Bogen | Dauertap verhindert geplante Landung |
| ufo.tempo-chord | Tempo-Akzente | Breite Übergänge, unterschiedlich dicht stehende Bögen | Rhythmus bei Tempoportal gezielt ändern | Tempo, Anzahl Taps, Auslauf | Nicht Geschwindigkeit allein zur Schwierigkeit machen |
| ufo.dual-ufo | Doppelbogen | Dual-UFO oder UFO/Robot mit versetzten Hindernissen | gemeinsame Taps mit gezielten Pausen | Partnerhöhe, Bogenfenster, Versatz | Beide Körper benötigen Eingaben |

## Robot (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| robot.height-ladder | Sprunghöhenleiter | Stufen unterschiedlicher Höhe und Breite | kurz halten – mittel – lang – kurz | Stufenhöhe, Haltezeit, Landesteg | Einheits-Haltezeit reicht nicht |
| robot.low-roof | Flachsprung unter Dach | Niedrige Überhänge und kurze Bodenhindernisse | sehr kurz tippen, warten | Dachhöhe, Spikehöhe, Kantenabstand | Langes Halten scheitert |
| robot.long-leap | Weitsprung | Große Bodenlücke, erhöhte Landefläche | lange halten, rechtzeitig lösen | Lückenbreite, Landesteg, Höhe | Kurzer Sprung reicht nicht; kein Bodenweg |
| robot.step-down | Abstiegsrhythmus | Absteigende Terrassen, kleine Zwischenlücken | fallen lassen – kurz tippen – länger halten | Fallhöhe, Terrassenbreite, Landung | Nicht alle Stufen überspringbar |
| robot.orb-extension | Sprungverlängerung | Hoher Block, Orb in Sprungbahn, zweite Insel | halten – lösen – Orb-Tap | Orb-Stärke, Start-Hold, Zielhöhe | Orb tatsächlich nötig und für alle Lags erreichbar |
| robot.ceiling-run | Invertierte Höhenstaffel | Gravitationsportal, Deckenstufen, Spikes | kurze und lange invertierte Sprünge | Deckenhöhe, Wechselabstände, Portal | Kamera/Lesbarkeit und Gravitation testen |
| robot.mini-sprint | Mini-Feinarbeit | Größenportal, kurze Lücken, niedrige Dachsegmente | kurze abgestufte Haltezeiten | Mini-Sprungdauer, Dachhöhe, Ausgang | Mini v2 und ausreichende Zeitreserve |
| robot.moving-lift | Kolbensteg | Vertikal beweglicher Block, feste Gegenstufe | Haltedauer an sichtbare Plattformphase anpassen | Hub, Phase, Sprunghöhe | Kein Zwang zu exaktem Einzel-Tick |
| robot.saw-valley | Sprungtal | Sägen in verschiedenen Höhen zwischen Landestegen | kurzer Sprung unter Säge, langer über zweite | Sägeposition, Plattformhöhe, Absprung | Sichere Bodenumgehung verhindern |
| robot.dual-robot | Doppelter Sprungbogen | Dual-Robot oder Robot/Cube mit unterschiedlichem Höhenbedarf | gemeinsames Halten, individuelle Sprunghöhen | Höhenbedarf, Partner, Zeitfenster | Jeder Körper ist aktiv; Hold-Dauer testen |

## Swing (10)

| ID | Archetyp | Geometrie | Eingabe | Seed-Varianten | Routenprüfung |
|---|---|---|---|---|---|
| swing.pendulum | Pendel | Abwechselnde Öffnungen an Boden und Decke | regelmäßige Flips mit einzelnen langen Phasen | Trägheit, Öffnungsabstand, Amplitude | Konstante Richtung scheitert |
| swing.brake-before | Vorzeitiges Bremsen | Engstelle nach langer Beschleunigung, versetzte Öffnung | vor Engstelle flippen, dann Gegenflip | Bremsweg, Einlauf, Öffnung | Trägheit erzwingt rechtzeitige Eingabe |
| swing.double-reversal | Doppelumkehr | Versetzte Rauten, schmaler S-förmiger Kanal | zwei schnelle Flips – lange Phase | Tapabstand, Öffnungshöhe, Radius | Einzelner Flip oder Spam verfehlt Ausgang |
| swing.straight-swing | Pendel-Straight | Kurzer horizontaler Stachelkanal | kontrollierte kurze Flips um Mittelpunkt | Kanalhöhe, Dauer, erlaubte Amplitude | Kein dauerhaft freier Boden- oder Deckenweg |
| swing.climb-arc | Steigende Schleuse | Ansteigende diagonale Wände und breite Wende | längere Aufwärtsphase, früher Gegenflip | Steigung, Beschleunigung, Bremszone | Direkter Durchflug schneidet Wand |
| swing.fall-catch | Fall abfangen | Breiter Fallraum, tiefes Nadelöhr, aufsteigender Auslauf | lange abwärts, früher Flip, zweiter Flip | Falltiefe, Auslaufhöhe, Bremsreserve | Nicht ohne Richtungswechsel erreichbar |
| swing.mini-inertia | Mini-Trägheitswechsel | Miniportal, kurze Kurven, Normalportal | kürzere Flips und frühere Gegensteuerung | Mini v2, Wendepunkt, Übergänge | Größenwechsel benötigt neue Route |
| swing.island-swing | Insel-Achter | Mehrere Sägen und polygonale Inseln mit Randwänden | lang-kurz-lang-kurz, asymmetrische Kurven | Inselhöhe, Abstände, Öffnungen | Keine Randumgehung |
| swing.shutter-swing | Dynamischer Bogen | Bewegliche Gefahrenfläche und feste kurvige Wand | Flip vor beweglicher Öffnung, dann kontrolliert bremsen | Phase, Öffnung, Bewegungshub | Zeitabhängig testen, visuell ankündigen |
| swing.dual-swing | Doppelpendel | DualCustom mit Swing und geeignetem Partner | gemeinsame unregelmäßige Flips | Partnerform, Offset, Trägheit | Beide Körper tatsächlich steuern; Engine-Support vorab prüfen |

## Geplante zehn Level (24–33, noch nicht implementiert)

- **24 – Glassworks** (Kristallwerkstatt): wave.diagonal, ship.brake-step, cube.orb-burst, robot.low-roof, wave.offset-pulse. Breite Diagonalen → gezielte kurze Einschnürungen; klare Ausläufe.
- **25 – Tectonic** (Tektonische Schichten): ball.ledge-off, spider.cross-lanes, robot.step-down, cube.drop-rebound, ball.reverse-shelves. Unregelmäßige Höhenfolge statt identischer Gegenflächen.
- **26 – Vector Cathedral** (Kathedrale aus Winkeln): ship.ascending, wave.diamond-thread, ufo.hop-arch, cube.roof-hop, ship.needle. Unterschiedliche schräge und gebogene Formen; kein Randflug.
- **27 – Metronome** (Musikalisches Uhrwerk): cube.rhythm-gates, ufo.double-tap, robot.height-ladder, spider.snap-burst, wave.long-short. Rhythmuswechsel mit lesbaren Pausen und unterschiedlich langen Holds.
- **28 – Deep Signal** (Tiefsee-Ruinen): ball.saw-drop, ship.swoop, spider.drop-gap, ufo.freefall, swing.fall-catch. Abstieg mit kurzem Aufwärtsbruch; unregelmäßige Öffnungen.
- **29 – Chromatic** (Prismen und optische Linsen): wave.mini-switch, ship.mini-canal, ball.mini-fall, robot.mini-sprint, cube.gravity-stair. Größenwechsel als eigenes Gameplay; Mini-Toleranz gesondert messen.
- **30 – Clock Divide** (Industrielle Zeitmaschinen): robot.moving-lift, ship.moving-shutters, spider.motion-snap, ball.moving-landing, swing.shutter-swing. Bewegung synchron zum Gameplay; Checkpoint-Zeit stabil.
- **31 – Double Exposure** (Zwei kontrastierende Welten): cube.dual-sync, ball.dual-ball, ship.dual-flight, wave.dual-prism, robot.dual-robot. Partnerpfade separat verifizieren, keine künstliche Schwierigkeit durch schlechte Sicht.
- **32 – Pulse Break** (Abstrakter Musikfluss): cube.dash-release, spider.orb-handoff, wave.spam-burst, ufo.staccato, swing.double-reversal. Kurze Bursts und Erholungsstellen; kein dauerhafter Spam.
- **33 – Event Horizon** (Orbitale Architektur): ship.straight, wave.slope-release, ball.tight-flip, spider.inside-out, swing.brake-before, cube.orb-burst. Anspruchsvoller Abschluss mit unterschiedlichen Skill-Anforderungen, keine einzelne Extremstelle.
