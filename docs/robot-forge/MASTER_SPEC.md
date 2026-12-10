# Robot Forge – Master Specification
Status: Planung, keine Implementierung. Sprache Deutsch. Grundlage: sechs Fragerunden, 113 Fragen. Verbindlich sind die Nutzervorgaben; alle konkretisierten Zahlen außerhalb dieser Vorgaben sind Entwurfswerte.

## Produkt
Eigenständiges Hauptspiel in Play2Gether. Hochwertiges stilisiertes 3D, industrielle Maschinen in Autogröße, actionorientierter virtueller Arenasport. Kernschleife: bauen → testen → antreten → Belohnungen erhalten → erforschen → umbauen. Zielumfang: 50–100 Bauteile, 50–75 benannte KI-Roboter, 5–8 Arenen, 10–20 Stunden Hauptkarriere; 3–5 Minuten pro Match; bis acht Roboter; PC und Tablet gleichwertig.

## Prioritäten (Vorschlag)
Korrektheit und Stabilität > Spielgefühl und Zugänglichkeit > Performance > Grafikdetails > Inhaltsmenge. Keine falschen Erfolgsmeldungen. Kein Entwicklungsbeginn ohne Auftrag. Keine zeitgebundenen Pflichten, Zufallskäufe, Echtgeldvorteile oder künstlichen Wartezeiten.

## Aufgelöste Widersprüche
- Freie Position/Rotation im Editor: Vorschau frei, endgültige Platzierung an kompatiblen Steckpunkten; Rotationsvarianten innerhalb der zulässigen Spielverbindung. Keine frei schwebenden Teile.
- Mittlere Baukomplexität: vorgefertigte Spielmodule, keine realen technischen Bauanleitungen. Einheitliche WASD-/Touch-Steuerung; Beine/Ketten spielmechanisch abstrahiert.
- Energieverbrauch vs. keine Energiebegrenzung: kein Batterie- oder Kraftstoffmanagement; Energie als optionaler Informationswert entfällt zugunsten von klaren Cooldowns für Spezialfunktionen.
- Seltenheit vs. keine Seltenheitsstufen: spätere Entscheidung hat Vorrang; nur Freischaltvoraussetzungen und Funktionen.
- Begehbare Garage vs. feste Kamera: interaktiver 3D-Raum mit festen Kamerastationen und Navigation, keine freie Spielfigur.
- Nichtlineare Karriere vs. aufsteigende Ligen: Ligen werden nacheinander geöffnet, Wettbewerbe darin frei wählbar. Turniere bestehen aus Einzelduellen.
- Einmaliger Kauf, beliebige Nutzung vs. Verkauf: vorgeschlagen ist Rückgabe des Nutzungsrechts gegen Teilbetrag; verkaufte Typen müssen vor erneuter Nutzung wieder gekauft werden. Vorhandene Designs bleiben als Entwürfe erhalten. Kein Geld durch Duplizieren. Forschung bleibt erhalten.
- Kein Sandbox-Modus: Testgelände und Beispielroboter verwenden nur bereits verfügbare Teile; Beispielroboter mit gesperrten Teilen nur Vorschau.
- Bewegungsunfähigkeit als Siegbedingung vs. Matchdauer: kurze Inaktivitätsprüfung, bei Zeitablauf Punktentscheidung anhand abstraktem Zustand; Gleichstand ergibt Unentschieden (Vorschlag).
- Verschiedene sichtbare Schadensstufen und ablösbare Module: Spielzustände intakt, beeinträchtigt, deaktiviert/gelöst. Automatische Wiederherstellung nach jedem Match.
- Drei Onlineklassen: feste Punktegrenzen, nur freigeschaltete Teile; Ranked-Upgrades auf einheitliche Stufe. Matchmaking primär Klasse/Budget, optional Rating als sekundäre Sortierung. Dauerhaftes Rating.
- KI bei Abbruch: befristete Übernahme, Rückkehr mit aktuellem Spielzustand, kein Vorteil durch absichtlichen Disconnect.
- Gleichwertiges Tablet-Erlebnis bedeutet dieselben Regeln/Funktionen, nicht identische Grafik oder Eingabegeräte.

## Abgrenzung
Keine reale Robotik-Bauanleitung. Alle Teile, Schäden, Arenaeffekte und Fähigkeiten sind ausschließlich abstrahierte Videospielmechaniken. Online-Serverbetrieb und Kosten vor Implementierung entscheiden. Keine Garantie für Bildrate oder Popularität ohne Test.
