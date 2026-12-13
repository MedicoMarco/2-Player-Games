# Entwicklungsplan – erster Prototyp

Teilfortschritt: Menü/Lazy Loading im Entwicklungszweig; elf vorläufige Modultypen, Rastervalidierung, Undo/Redo, lokale Speicherung, Kamera und Kontrollpunkt-Arena mit KI und Touch. Abnahmekriterien der Phasen 0–4 sind noch nicht vollständig erfüllt. Tests in CI hinzugefügt; manuelle Geräteprüfung offen. Cloud-Saves nutzen den vorhandenen revisionsbasierten Manager; ungewertete Freundesduelle verwenden Host-Simulation und validierte WebRTC-Pakete. Kein autoritativer Server, keine Ranglisten/Online-Belohnungen. Protokoll v2: beidseitige Revanche-Freigabe, Runden- und Sequenzprüfung, Pause bei ausbleibenden Eingaben, weniger Blueprint-Übertragungen und sichtbarer Cloud-Status.
Abhängigkeiten und Abnahmekriterien, keine Zeitversprechen. Erst Grundsysteme, dann Grafik/Inhalte. Kein Merge in die öffentliche Spieleliste vor Abnahme.

- [ ] 0. Architektur/Repo-Audit: Spielintegration, Auth und Speicher prüfen, technische Entscheidungen dokumentieren, Testgeräte/Serverbudget festlegen. Gate: isolierter Entwicklungszweig, reproduzierbarer Build, keine Regression.
- [ ] 1. 3D-Grundgerüst: Renderer, Kamera, Input, Szenenwechsel, Auflösungsanpassung. Gate: PC/Tablet, sauberer Eintritt/Austritt, stabile Demo.
- [ ] 2. Datenmodell/Editor: Katalog, Kern, Snap-Verbindungen, Transformation, Undo/Redo, Kopieren, Spiegeln, Mehrfachauswahl, Info-Raster, Vorschau, Validierung. Gate: Entwürfe ohne Datenverlust laden/speichern, ungültige Konstruktionen abweisen.
- [ ] 3. Virtuelle Fahrphysik: vereinfachte Räder, Ketten, Beine, Mischtypen, Kamera, Kollisionsregeln, Zustandswechsel. Gate: kontrollierbares Spielgefühl, gleiche Regeln unabhängig von Framerate, keine unkontrollierbaren Physikfehler.
- [ ] 4. Arena-Kern: eine graue Testarena, 1v1, KI, Matchtimer, virtuelle Zustände, Ergebnis, Revanche, Testgelände. Gate: vollständige Spielschleife; 8-Teilnehmer-Stresstest mit Platzhalterrobotern.
- [ ] 5. Persistenz und Karriere: Tutorial, Ligen, Wirtschaft, Forschung, Inventarrechte, Garage, Konflikte/Offline. Gate: vollständiger kleiner Karrierepfad, Transaktionen, kein Doppelkauf/-gewinn.
- [ ] 6. Multiplayer-Basis: Auth, autoritative Räume, Eingaben/States, Einladungen, Reconnect, KI-Übernahme. Gate: 1v1 und 8 Teilnehmer bei Netzstörungen, Servervalidierung. Serverhosting zwingende Voraussetzung.
- [ ] 7. Wettbewerb: drei Klassen, normalisierte Upgrade-Stufen, dauerhafte Ränge, Ranglisten, Turnierbaum, Koop, Galerie und Moderation. Gate: kein Client kann Resultate/Freischaltungen fälschen; Fairness-Tests.
- [ ] 8. Grafik/UI/Audio: hochwertige Modelle, Materialien, Garage, Arena-Umgebung, HUD, deutsche Texte, Musik und Kommentator. Gate: visuelle Prüfung PC/Tablet und alle Grafikprofile, Audio-Regler, lizenzierte Inhalte.
- [ ] 9. Inhaltsproduktion: Ziel 80 Typen, 60 Gegner, 6 Arenen, 5 Ligen. Gate: jeder Inhalt einzeln getestet; Karriere ohne monotone Pflichtwiederholung; Balancing durch Playtests.
- [ ] 10. Release: vollständiger Regressionstest, Performance, Sicherheit, Backups, Geräteprüfung; gestufte Veröffentlichung. Gate: dokumentierte Testergebnisse, keine kritischen Fehler, Rollback möglich.

Erster interner Meilenstein: kleiner spielbarer Prototyp aus einem Editor, 8–12 Platzhaltertypen, einem Testgelände, einer Arena und KI. Später alle Modi und Grafik. Keine quantifizierten Fortschrittsprozente ohne überprüfbare Aufgaben.
