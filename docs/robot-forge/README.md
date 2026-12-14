# Robot Forge – Entwicklungsgrundlage

**Status: erster Entwicklungsprototyp im Branch `robot-forge-development`; Abnahme ausstehend.**
Dieses Verzeichnis dokumentiert die Ergebnisse der sechs Fragerunden mit 113 Fragen. Es ist die zentrale Planungsgrundlage für das eigenständige 3D-Spiel innerhalb Play2Gether. Alle Mechaniken betreffen ausschließlich das fiktive Videospiel.

## Einstieg

1. [MASTER_SPEC.md](MASTER_SPEC.md) – verbindliche Anforderungen, Zielumfang, aufgelöste Widersprüche und Prioritäten.
2. [GAME_DESIGN.md](GAME_DESIGN.md) – Editor, Steuerung, virtuelle Arenaduelle, Garage, Karriere, Forschung, Multiplayer.
3. [TECHNICAL_SPEC.md](TECHNICAL_SPEC.md) – Architektur, Speichermodell, Netzwerk, Performance und Quellen.
4. [ART_DIRECTION.md](ART_DIRECTION.md) – visuelle Richtung, UI und Audio.
5. [CONTENT_PLAN.md](CONTENT_PLAN.md) – geplante Bauteilgruppen, Arenen, KI-Gegner und Ligen.
6. [TASKS.md](TASKS.md) – Entwicklungsphasen mit Abnahmekriterien.
7. [TEST_PLAN.md](TEST_PLAN.md) – Qualitätssicherung, Regression, Geräte- und Netzwerktests.

## Regeln für die spätere Implementierung

- Erst nach ausdrücklichem Entwicklungsauftrag beginnen.
- Zuerst Phase 0: bestehende Play2Gether-Architektur prüfen. Robot Forge isolieren, bestehende Spiele und Kontodaten schützen.
- Grundsysteme und kleiner spielbarer Meilenstein vor finaler Grafik und Inhaltsproduktion. Jede Phase erst nach erfüllten Abnahmekriterien abschließen.
- Priorität: Stabilität, Spielgefühl, Performance, Grafik, Umfang. Dies ist ein vorgeschlagener Entscheidungsrahmen, keine zusätzliche Nutzervorgabe.
- Spezifikationsänderungen dokumentieren; Tests und Status wahrheitsgemäß aktualisieren.
- Keine realen Bauanleitungen; nur abstrahierte virtuelle Spielmechaniken.
- Keine künstlichen Wartezeiten, verpflichtenden täglichen Aufgaben oder Zufallskäufe.

## Noch offene technische Entscheidungen

Serverhosting und Betriebskosten; genaue Hardware-Referenzgeräte; Benchmarks der Browserphysik; exakte Punktbudgets, Ökonomie und Forschungswerte; verbindliches Matchmaking und Timeout-Wertung. 80 Bauteiltypen, 60 Gegner, sechs Arenen und fünf Ligen sind Planungswerte innerhalb der gewählten Zielbereiche, nicht getestete oder implementierte Inhalte.

Erster interner Meilenstein: 3D-Editor, 8–12 Platzhaltertypen, Testgelände, eine Arena, KI-Duell, PC-/Tablet-Eingaben und lokale Entwurfsspeicherung. Details siehe TASKS und TEST_PLAN.

**Implementierung:** `robot-forge/` enthält das isolierte Modell, die Canvas-3D-Projektion, die Werkstatt und eine einfache Kontrollpunkt-Arena. Der Entwicklungszweig registriert das Spiel im Play2Gether-Menü. Der Renderer verwendet vorläufig eine eigene orthografische Projektion statt Three.js/Rapier; keine freie Rotation einzelner Teile, echte Physik oder Karriere. Cloud-Saves über den bestehenden revisionsbasierten Spielstandmanager und privates ungewertetes WebRTC-1v1 sind im Code integriert; serverautoritative Wettbewerbe fehlen. Firebase-Regeln müssen vor Deployment aktualisiert werden. Keine Produktionsfreigabe. Lokale Entwürfe sind nach angemeldetem Konto bzw. Gast getrennt.

## Online-Protokoll v2
Private ungewertete Freundesduelle: beide Endpunkte übertragen ihren validierten Entwurf, der Host simuliert, der Gast erhält Zustände. Abgelaufene Eingaben pausieren das Match, Rundenwechsel benötigen beidseitige Zustimmung, Sequenzen und Runden werden geprüft. Der Browser-Test nutzt lokale WebRTC-Peers ohne echtes Firebase-Konto; echte Einladungen über das veröffentlichte Backend sind weiterhin separat zu prüfen.

## Wechsel auf v205
Die eigenständige Codex-Version wird über den Robot-Forge-Eintrag gestartet. Alte Entwürfe bleiben im bisherigen Speicherformat erhalten; keine automatische, verlustbehaftete Konvertierung. Der neue Speicher verwendet getrennte Kontoslots und `users/<uid>/robotForge`. Galerie-Regeln und Kontolöschfunktion müssen bereitgestellt werden. Der separate WebSocket-Server ist noch nicht öffentlich eingerichtet; keine Behauptung über produktives Ranked oder Online-Duelle.

## Kostenloser Direktmodus
Firebase vermittelt Verbindungen; der Gastgeber berechnet die Physik. Unterstützte Modi im Protokoll: Duell, Koop, FFA, Pokal. Kein externer Server im Direktmodus. Gast-Wiederverbindung bei laufendem Gastgeber; kein Hostwechsel, keine Wiederherstellung nach Host-Neustart. STUN ohne TURN kann hinter restriktiven NATs scheitern. Keine serververifizierte Rangliste im Direktmodus. Firebase-Regeln neu veröffentlichen und Kontolöschfunktion aktualisieren. Browser-/Lasttests mit echten Konten vor Live-Freigabe erforderlich.

## Community-Rangliste im Direktmodus
Gegnersuche pro Klasse über einen zeitlich begrenzten Firebase-Ticketplatz, automatische Verbindung und Start; kein externer Dienst. Die letzten 100 begonnenen Duelle je Klasse werden in Erstellungsreihenfolge aus unveränderlichen, getrennten Bestätigungen beider Konten ausgewertet. Fehlende/abweichende Stimmen zählen nicht. Kein Schutz gegen kolludierende Konten oder manipulierte Hostsimulationen; keine serververifizierte Rangliste. Das Fenster kann alte Ergebnisse verdrängen. Neue Regeln und Kontolöschfunktion müssen bereitgestellt werden.
