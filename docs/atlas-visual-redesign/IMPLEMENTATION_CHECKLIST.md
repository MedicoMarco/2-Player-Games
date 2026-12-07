# Umsetzung – verbindliche Qualitätsgates

Diese Datei ist eine Arbeitsliste für Codex. Sie ist **kein Fortschrittsbericht einer bereits erfolgten Implementierung**. Nur den Dokumentationskatalog und dessen Strukturprüfung als erledigt betrachten. Weitere Kästchen erst nach tatsächlicher Implementierung und überprüfbarem Test abhaken.

## Phase 0 – Bestand und Verträge
- [x] 500 individuell beschriebene Rätselentwürfe / 25 Gebiete / 250 je Rolle katalogisieren.
- [x] Masterplan mit visueller Ausrichtung, Spiellogik, Generator, Speicher- und Teststrategie ausarbeiten.
- [ ] Bestehendes Atlas-v1-System, Menü, Firebase-Regeln, Freundes-/Chat-Schnittstellen, GameSaves, Service Worker und Tests prüfen; nichts aus anderen Spielen beschädigen.
- [ ] Katalogzeilen als versionierte, maschinenlesbare Definitionsdateien überführen. Stabile IDs und Quellen erhalten. Metadaten: engine, scene, hotspot, initial state, clue payload, item lifecycle, constraints, canonical solution, variation modes, tests.
- [ ] Datenvertrag/Engine-Interface definieren; read-only Legacy-Loader, getrennte v2-Run-Version.
- [ ] Architektur für rollengetrennte Hinweise und gemeinsame Transaktionen entwerfen; Testemulator einrichten.

- [ ] Expeditionsmanifest validieren: 5–8 Pflicht-Rätsel je Rolle, 10–16 insgesamt; eindeutige IDs, alle Hint-/Itemquellen innerhalb derselben Expedition, azyklischer Abhängigkeitsgraph, erreichbare Einstiegspunkte und gemeinsames Finale. Keine Abhängigkeit von fremden Spielständen.

### Zwischenstand 0.1 (Entwicklung, keine Freigabe)
- 500/500 Designrecords maschinenlesbar; Engine-, Layout- und Testparameter fehlen für die meisten Räume. Das vollständige Datenvertrags-Gate bleibt offen.
- Bernsteinarchiv-Manifest (10/10) mit DAG, Quell- und Finalprüfung; alle 20 Knoten im abstrakten Graph erreichbar. 200 Engine-Instanzen (100 Seeds je 01-A01 / 01-B01) in der JavaScript-Testausführung geprüft, inkl. eindeutiger Lösung, Reset, ungültiger Aktion und Draft-Roundtrip. Node-CI separat abzuwarten.
- Zwei reine Mechaniken mit separater visueller Entwicklungsansicht (SVG-/DOM-Räume, Klick/Drag, Karte, Hinweisbuch). Noch keine Browserprüfung und keine vollständige Szenenarchitektur; 0/20 Räume nach Definition of Done freigegeben. Keine Firebase-Regeländerung; keine Browser-/Koop-Tests.

### Zwischenstand 0.2 (Entwicklung, keine Freigabe)
- 01-A02 und 01-B02 als eigene mehrstufige Mechaniken und interaktive Szenen umgesetzt; Fundstücke erscheinen nach gültiger Entnahme im eigenen Vorschauinventar. 200 zusätzliche Instanzen in JavaScript geprüft (eindeutiges Zielobjekt, Aktionseinschränkungen, Draft-Roundtrip, keine doppelte Entnahme, Erhalt bereits entnommener Items bei Reset). Keine vollständige strukturelle Seedvariation.
- 4/20 Mechaniken mit Vorschau, 0/20 nach vollständiger Definition of Done freigegeben. Keine Browser-, Live-Koop- oder Firebase-Tests für diese Änderung; keine produktive Menüaktivierung.

### Zwischenstand 0.3 (Entwicklung, keine Freigabe)
- 01-A03 und 01-B03 als visuelle Runenscheiben- und Schnurmechanik; Quellraum-Gate, manuelle Befundfreigabe in lokaler Rollensimulation. 200 weitere Engine-Instanzen in JavaScript erfolgreich geprüft; kein echter Online-Chat, keine Browserprüfung.
- Generator-Auswahlmodul für validierte 10–20-Räume-Manifeste je Rolle, Präferenz für noch unbenutzte IDs anhand Paarhistorie, seedbasierte Auswahl bei Gleichstand. Tests mit synthetischen Kandidaten in CI; kein produktiver Generator und keine Cloud-Historie. Alle 500 Rätsel bleiben verpflichtendes Inhaltsziel.
- 6/20 Mechaniken in Vorschau, 0/20 nach vollständiger Definition of Done freigegeben.

### Zwischenstand 0.4 (Entwicklung, keine Freigabe)
- 01-A04 und 01-B04 mit Gegenstandsabhängigkeiten, geometrischer Plakettenausrichtung, Riegeln, Lampenstellung und zwei Schlössern. Eigene Fundstücke in Inventar auswählbar; neue Belohnungen bleiben nach Reset erhalten. 200 zusätzliche Mechanikinstanzen, vier Plaketten- und sechs Regal-Konfigurationen in JavaScript geprüft. Keine vollständige strukturelle Variation oder Browserprüfung.
- 8/20 Mechaniken in Vorschau, 0/20 nach vollständiger Definition of Done freigegeben. Keine Firebase-Regeländerung; echte Koop-/Spielstandintegration fehlt.

### Zwischenstand 0.5 (Entwicklung, keine Freigabe)
- 01-A05 und 01-B05 mit visueller Bildfragmentmontage, Rückseitenhinweis, diskretem Schattenmodell, Licht-/Objektrotation und Vergleichsraster. 200 zusätzliche Mechanikinstanzen in JavaScript geprüft, inkl. eindeutiger Zielzustände, ungültiger Aktionen, Draft-Roundtrip und Befundfreigabe.
- 10/20 Mechaniken in Vorschau, 0/20 nach vollständiger Definition of Done freigegeben. Keine vollständige Strukturvariation, Browser-, Cloud- oder Koop-Playtests.

### Zwischenstand 0.6 (Entwicklung, keine Freigabe)
- 01-A06 und 01-B06 als Faltgeometrie mit vier Achsen, Reihenfolge, Rückfaltung sowie visuelles Symbolverzeichnis mit sechs Schubladen und Partnerquelle A05. Faltkarte und Siegelwachs im eigenen Vorschauinventar. 200 zusätzliche Mechanikinstanzen in JavaScript geprüft; 4 Faltziele, variable Schubladenanordnung.
- 12/20 Mechaniken in Vorschau, 0/20 nach vollständiger Definition of Done freigegeben. Keine vollständige Strukturvariation, Browser-, Cloud- oder Koop-Playtests.

### Zwischenstand 0.7 – Room-first-Revision (Entwicklung, keine Freigabe)
- Spielerfeedback: bisher zu offen, zu leicht, visuell zu monoton; 12 alte Mechanikprototypen sind keine freigegebenen Rätsel.
- A01/A02 teilen eine neu gezeichnete, farbige SVG-Schreiberkammer mit 23 inspizierbaren Objekten, sechs verteilten Tierplättchen und sechs Sockeln, drei unabhängigen logischen Hinweisquellen, Pinsel, zwei kombinierten Schubladenhinweisen und Fundstück. Keine sichtbaren Hotspot-Markierungen im Raum. Alte Ausgaben A01:H/A02:I bleiben unverändert.
- 100 Engine-Seeds, 720 Siegelpermutationen, Eindeutigkeit und Unentbehrlichkeit aller drei Quellen, Schubladen-Eindeutigkeit und zwei notwendige Quellen getestet. Kein Browser- oder Playtest; Renderer und Integration noch nicht freigegeben.
- [ ] Room-first-Qualitätsprüfung für alle 500 IDs: räumliche Entdeckung, Dekoration, faire logische Deduktion, sinnvolle Gegenstände, mehrere Mechanismen pro Szene, echte Playtests.

### Zwischenstand 0.8 – bestätigte kompakte Runden
- Neuer Auswahlvertrag `short-v1`: 5–8 je Rolle, alte Manifestvalidierung separat erhalten, Legacy-Kandidaten für neue Runden ausgeschlossen. Keine Migration von Spielständen.
- Kompaktes Entwicklungsmanifest Bernsteinarchiv mit A01–A05/B01–B05 und jeweils neu spezifiziertem A10/B10-Finale; Varianten der beiden stabilen Katalog-IDs nutzen bereits vorhandene Funde und Hinweise. DAG, Quellabschluss, Freigabesperre und reine Finale-Reducer/Solver werden getestet. Kein integrierter Szenenrenderer für diese Tore; vorherige Mechaniken müssen noch auf leicht-mittel und Room-first überarbeitet werden.
- [ ] Overlay-Detailansichten für alle relevanten Requisiten mit nutzbarem Inventar, responsive, Fokus/Schließen und Zustandserhalt im Raum testen.

### Zwischenstand 0.9 – Erkundungsräume A/B
- A01/A02 vereinfacht: drei statt sechs Siegel und zwei statt drei Reihenfolgehinweise; drei Pinselbereiche, vergrößerte Schublade und Inventar im Overlay. 100 Engine-Seeds.
- B01/B02 neuer zusammenhängender Depotraum (19 Requisiten), Kartenorientierung und Hohlband. Zwei unabhängige Hinweise je Mechanik, Fund/Befund mit den bisherigen IDs. 100 Engine-Seeds, Eindeutigkeit und negative Aktionen getestet.
- Vier der zwölf Pflichtmechaniken der kompakten Expedition als getrennte Room-first-Prototypen; keine zusammenhängende persistente Expedition, kein Browser-/Koop-Test, keine Freigabe.

### Zwischenstand 1.0 – Folgeräume und lokale Verkettung
- A03/A04 und B03/B04 als zwei weitere zusammenhängende Erkundungsräume mit Detaildialogen, Partnerbefund, Gegenstandsabhängigkeiten und vereinfachter Mechanik. 200 reine Engine-Fälle inklusive fehlender Quelle, fehlendem Item und eindeutiger Plakettenlage.
- Lokale Aktionsjournal-Sitzung für vier Räume; manuelle Befundfreigabe, abgeleitete Fundstücke, Wiederaufnahme im selben Tab. Integrationstest für acht Pflichtmechaniken in CI. Noch keine Online-Synchronisation, Browserprüfung oder Produktionsfreigabe.

### Zwischenstand 1.1 – lokaler Abschluss
- A05/B05 und A10/B10 als zwei weitere Räume mit verteilten Bildfragmenten, Schattenmodellen und gemeinsamen Toren. Alle zwölf Pflichtmechaniken sind lokal über das Aktionsjournal verbunden. 200 zusätzliche Engine-Fälle und vollständiger Journaltest in CI vorgesehen. Keine Browser-/Onlinefreigabe.

## Phase 1 – Vertikalschnitt (Bernsteinarchiv 01)
Ziel: erste eigenständige Expedition mit 6 zusammenhängenden Rätseln je Rolle (12 Pflicht-Rätsel einschließlich Abschluss), keine Dummy-Rätsel und kein generisches Quiz.

- [ ] Szenenrenderer, Kamera/Detailzoom, UI, Maus/Touch/Keyboard, responsive Karte und Inventar.
- [ ] Drag/Drop, Drehung, Hotspot-Inspektion, Klappen, Objektentnahme, Werkzeugnutzung und Undo/Reset.
- [ ] Katalog 01-A01 bis 01-B10 einzeln in konkrete Layouts mit Hotspot-Koordinaten, visuellen Zuständen, vollständigen Constraints und Solver überführen.
- [ ] Engine-Familien aus Kapitel 01 (Symbolfolge, Kartenorientierung, Inspektion, Fragment, Falten, Licht/Schatten, Weglogik, Gegenstand, asymmetrische Gates).
- [ ] Eigenes und fremdes Hinweisbuch, freiwillige Hinweisfreigabe, existierenden Chat integrieren.
- [ ] Gemeinsame Spielstände, lokale Offline-Queue, Wiederaufnahme, mehrere Partner/Expeditionen, atomare Itemübergaben.
- [ ] Vollständige Browser-/Mobiltests und zwei unabhängige Koop-Playtests; Fehler beheben.
- [ ] Erst danach Designbasis für weitere Gebiete einfrieren. Vertikalschnitt als solcher kennzeichnen.

## Phase 2 – Mechanikbibliothek und erste Welt
- [ ] Kapitel 02–05: 80 weitere Räume. Strömung, optische Bank, mechanische Übertragung, Pflanzen-/Lichtsysteme.
- [ ] Kapitel 06–10: 100 weitere Räume. Transparente Schichten, Orientierung, Labyrinthe, Windmodelle, gekoppelter Zustand.
- [ ] Separate Umgebungsstile, sichtbare Zustandsänderungen, verschiedene Kartentopologien.
- [ ] Mindestens drei sinnvolle Strukturvarianten je fertig implementierter Vorlage; Testgenerator und automatisierte Qualitätsberichte.
- [ ] Alle bisherigen Räume spielbar, keine Ersatzaufgaben aus Schulmathe.

## Phase 3 – Tiefe und langfristige Progression
- [ ] Kapitel 11–15: 100 weitere Räume. Deduktion, Beweise, Kristall-/Schienennetze, Theaterperspektiven, Kartographie, Muster.
- [ ] Kapitel 16–20: 100 weitere Räume. Visuelle Programme, Modelle, Echo, Magnetik, echte Kreuzabhängigkeiten.
- [ ] Frühere Hinweise und Werkzeuge wiederverwendbar, Abkürzungen und sinnvolle Rückkehrmechanismen. Kein Verlust zwingender Gegenstände.
- [ ] Chapter-UI zeigt nur notwendige öffentliche Teamdaten; Partner muss Wissen selbst entdecken und übermitteln.
- [ ] Anzahl an gleichzeitigen offenen lokalen Aufgaben, Wartezeiten und Itemnutzung anhand Playtests optimieren.

## Phase 4 – Ende und Wiederspielwert
- [ ] Kapitel 21–25: letzte 100 Räume. Faltwelten, Spiegelperspektiven, Traumregeln, mehrstöckige Karten, kapitelübergreifendes Finale.
- [ ] Für kapitelübergreifende Vorlagen, insbesondere Kern des Atlas, authored eigenständige Varianten mit gleichwertigen Hinweisen und Abzeichenquellen innerhalb der Expedition entwickeln und testen; keine künstlich erfüllten Voraussetzungen, keine echte Gleichzeitigkeit erforderlich. Historischen Katalogentwurf erhalten.
- [ ] Vollständige Inhaltsbibliothek 500/500 erreicht; alle freigegebenen neuen Expeditionen enthalten 5–8 zusammenhängende Rätsel je Rolle, sind unabhängig abschließbar und erfüllen den Abhängigkeitsabschluss.
- [ ] Seed-Variation und Wiederholungs-Audit über alle 500 IDs; unterschiedliche Start-/Zielzustände, Hinweise, Verstecke und Topologien.
- [ ] Vollständige Tests, echte Cross-Device-Synchronisierung, Datenschutz- und Rules-Emulatorprüfung, Migration/Backup.
- [ ] Changelog, Menü, Cover (echte Szene), Service-Worker-Version, vollständigen Firebase-Regeltext aktualisieren. Erst nach geprüfter Freigabe Hauptversion aktivieren.

## Definition of Done je Rätsel

1. ID stimmt mit Katalog überein; kein stiller Ersatz einer Aufgabe durch einfacheres Quiz.
2. Eigenständiges, verständliches Szenenlayout mit tatsächlichen interaktiven Requisiten und allen sichtbaren Zuständen.
3. Hinweisinhalt ist korrekt, auffindbar, nachvollziehbar und sprachlich sauber. Keine unsichtbare Pixeljagd, kein Raten eines Zahlencodes.
4. Bei Coop-Anforderung fehlt wirklich notwendiges Wissen bzw. Objekt; Quelle ist erreichbar, Übergabe/Information funktioniert; keine beidseitige Sperre.
5. Mindestens eine nachweislich erreichbare Lösung; Eindeutigkeit oder explizit zulässige äquivalente Lösungen. Anfang nicht bereits gelöst.
6. Gegenstände und freigeschaltete Zustände bleiben nach Reload korrekt. Undo, Reset und Reconnect verlieren keinen zwingenden Fund.
7. Maus, Touch und Tastatur erfolgreich getestet. Farben/Klang nicht alleinige Informationsquelle.
8. Seedvarianten sind logisch valide und unterscheiden sich strukturell, nicht nur kosmetisch.
9. Tests und echte Screenshots vorhanden; Leistung im Zielgerät gemessen.
10. Code committed; keine ungetestete „fertig“-Behauptung.

## Bericht pro Implementierungsschritt

- Geänderte Dateien, Commit SHA, Branch, Tests und genaue Ergebnisse.
- Neue Puzzle-IDs / Anzahl tatsächlich implementiert (nicht Anzahl geplant).
- Geprüfte Seedanzahl, Solverbefunde und bekannte Lücken.
- Welche Firebase-Regeln sich ändern, ob Emulator/Live geprüft, ob manuelle Veröffentlichung notwendig.
- Offen verbleibende Punkte und nächste konkrete Aufgaben.

Die Priorität liegt auf Qualität. Lieber Kapitel einzeln fertigstellen und verifizieren als 500 visuell gleichförmige oder unlösbare Räume in einem Commit vortäuschen.
