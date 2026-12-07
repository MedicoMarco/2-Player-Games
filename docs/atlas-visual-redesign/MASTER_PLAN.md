# PUZZLE ATLAS – THE LOST WORLDS
## Verbindlicher Masterplan für den visuellen Koop-Neubau

**Status:** Design-Spezifikation, keine fertig implementierte Spielversion.  
**Ziel:** 500 individuell konzipierte Rätselräume, 25 visuell eigenständige Gebiete, zwei asymmetrische Spielerpfade. Jede Expedition soll durch nachvollziehbare, geprüfte Variationen anders spielbar sein. Qualitätsvorrang: logische Eindeutigkeit, interaktive Umgebungen, langfristiger Wiederspielwert, faire Koop-Abhängigkeiten, mobile Bedienbarkeit. Kein Schulmathe-Spiel, kein Fragenkatalog in einer hübschen Box.

## 1. Katalog und Umsetzungsvorrang

| Datei | Gebiete | Rätsel |
|---|---|---:|
| [01–05](01-05-raetsel.md) | Bernsteinarchiv, Versunkene Schleuse, Spiegelobservatorium, Uhrwerkstadt, Hängende Gärten | 100 |
| [06–10](06-10-raetsel.md) | Sternenbibliothek, Unterirdisches Labyrinth, Versunkene Katakomben, Schwebende Zitadelle, Ewiges Uhrwerk | 100 |
| [11–15](11-15-raetsel.md) | Schwarzes Archiv, Kristallmine, Theater der Masken, Kartographeninsel, Farbenlabor | 100 |
| [16–20](16-20-raetsel.md) | Insel der Automaten, Wüstensonnenuhr, Echogalerie, Gläsernes Gewächslabyrinth, Magnetisches Museum | 100 |
| [21–25](21-25-raetsel.md) | Tintenstadt, Spiegelsee, Archiv der Träume, Kammer der Kartographen, Kern des Atlas | 100 |
| **Gesamt** | **25 Gebiete, 250 Rätsel pro Pfad** | **500** |

Jede Katalogzeile ist eine eigenständige **Designvorlage** mit sichtbarer Umgebung, Hotspots, Hinweis, Interaktion/Lösungsbedingung, möglichem Fund und Abhängigkeiten. Verschiedene Aufgaben dürfen eine Engine teilen; es sind nicht 500 völlig unterschiedliche technische Engines. Die endgültige Instanz benötigt zusätzlich ein geprüftes Szenenlayout, vollständige Constraints, Interaktionsparameter und Tests. Keine Aufgabe als fertig markieren, nur weil sie in dieser Liste steht.

Das aktuelle Spiel besitzt eine textlastige, seedbasierte Koop-Kampagne mit 384 Rätseln. Der Neubau ersetzt diese Präsentation und Generatorlogik, nicht den funktionierenden Login, die Freundesliste, das gemeinsame Save-Prinzip oder die Moderation. **Bestehende Expeditionen v1 bleiben spielbar bzw. getrennt archiviert.** Neue Kampagnen erhalten Version 2 und ein explizit eingefrorenes Inhaltsmanifest. Keine stille Seed-Migration.

## 2. Kernidee und Spielschleife

**Bestätigte Spielbalance-Revision:** Leicht bis mittel, kurze lokale Deduktionen (meist zwei Hinweise), wenige notwendige Gegenstände, natürliche Verstecke und keine unnötigen Aktionsketten. Detailansichten als responsive vergrößerte Overlays mit Inventar; die Raumansicht bleibt erhalten. Neue Manifeste nutzen `short-v1` (5–8 je Rolle); alte 10–20-Entwürfe bleiben als separat validierbare historische Referenz, nicht als Kandidaten neuer Runden.

**Room-first-Revision (07.12.2026):** Räume sind zusammenhängende, farbige, reich dekorierte Erkundungsflächen, nicht je eine offen präsentierte Rätselkarte. Mehrere Rätsel-IDs dürfen dieselbe Umgebung nutzen; ihre Mechanismen und Hinweise werden räumlich verteilt. Hotspots haben keine permanenten Lösungsmarkierungen, keine anfänglichen Aufgabenlisten mit Lösungshinweisen. Alltagsobjekte dürfen plausible, irrelevante Befunde haben; Dekoration darf nie die einzige unfair winzige Zielstelle verdecken. Jeder logische Schluss muss aus auffindbaren, unabhängigen Informationen folgen. Mechanismen benötigen passende Objekte (z.B. sechs Siegel und sechs Aufnahmen); keine willkürlichen überzähligen Elemente ohne erzählerische Funktion. Referenz zuerst mit A01/A02 gemeinsam entwickeln, bisherige zwölf Mechaniken gelten als Prototypen und müssen gegen diesen Standard überarbeitet werden. Die 500 stabilen IDs und Koop-Ausgaben bleiben verpflichtend.

Zwei Forscher erkunden getrennte Seiten einer Welt, die sich gegenseitig ergänzen. Ein Spieler sieht nicht automatisch den Raum, die versteckten Hinweise oder die Lösung des anderen. Beide können sich in ihrem Pfad frei zwischen erreichbaren Räumen bewegen. Ein Gebiet fühlt sich wie ein echtes Escape-Room-Areal an, nicht wie eine Sammlung von Fragen.

1. Karte/Umgebung lesen: Landmarken, Licht, Architektur, Geräusche und Gegenstandsformen beobachten.
2. Hotspots untersuchen: Abdeckungen bewegen, Bücher wenden, Klappen öffnen, Gegenstände drehen, Schubladen durchsuchen.
3. Hinweise entdecken: Symbolreihe, Bildfragment, Text, Richtung, Abfolge, Zuordnung, Karte, sichtbarer Gerätezustand.
4. Schlussfolgern: Hinweis aus eigener Szene oder dem Partnerchat mit dem eigenen Mechanismus verbinden.
5. Handeln: drehen, schieben, ziehen, verbinden, sortieren, falten, umlegen, kombinieren, planen oder simulieren.
6. Ergebnis: Animation in der Umgebung, z.B. Licht leitet weiter, Tor entriegelt, Boden hebt sich; nicht nur grüne Meldung.
7. Belohnung: neue Zone, Werkzeug, Fragment, Notiz, Abkürzung oder neues Ziel.
8. Fortschritt wird persistent geteilt. Unterbrochene Expedition jederzeit fortsetzbar.

**Nicht erwünscht:** Textbox mit 500 zufällig ausgetauschten Zahlen, monotone Passwortfelder, einfarbige identische Gitter, zufälliges Abklappern von fünf Kisten, zwingender Partnerhinweis in jedem Raum, Aufgaben die auf Farberkennung ohne Symbole angewiesen sind, Zeitdruck im Chat.

### Kampagnenumfang

- **Verbindlicher Umfang pro Spielstand / Expedition:** 5–8 eigenständige, zusammenhängende Pflicht-Rätsel pro Spieler (10–16 insgesamt), einschließlich rollenbezogener Abschlussrätsel. Optionales Untersuchen, Teilaktionen und Funde zählen nicht als zusätzliche Rätsel. Beide Rollen besitzen vergleichbare Aufgabenlast.
- **500er-Atlas als Inhaltsbibliothek:** 25 Gebiete mit je 10 Rätseln pro Rolle bleiben das langfristige Inhaltsziel, nicht die Pflichtlänge eines einzelnen Spiels. Ein Gebiet bietet mehrere kompakte, einzeln abschließbare Expeditionen mit 5–8 Rätseln je Rolle. Die 10 katalogisierten IDs je Rolle sind keine vorgeschriebene Rundengröße. Jede Kombination und jede Abschlussvariante muss eigens gestaltet und vollständig validiert sein. Keine beliebige Mischung oder Kürzung von Rätseln.
- **Zusammenhang und Finale:** Jede Expedition hat einen eigenen Einstieg, nachvollziehbare räumliche/inhaltliche Entwicklung und gemeinsamen Abschluss. Quellen für Items, Hinweise und Historienaufgaben müssen im selben Spielstand erreichbar sein. Kapitelübergreifende Vorlagen, insbesondere 24/25, dürfen erst nach Gestaltung und Prüfung eigenständiger Varianten mit gleichwertigen Quellen innerhalb des 5–8-Limits freigegeben werden. Originale Katalog-IDs und historische Vollkampagnen-Entwürfe bleiben erhalten; keine stillschweigende Freigabe fehlender Abzeichen und keine Abhängigkeit von anderen Partner-Spielständen. Optionale Atlas-Sammlung über mehrere abgeschlossene Expeditionen darf keine Pflichtvoraussetzung für eine einzelne neue Expedition sein.
- **Seed-Variante:** bei jeder neuen Expedition neue Symbolzuordnungen, Karten, echte alternative Lösungswege, Objektlagen, Textvarianten, optionale Verstecke und je nach Gebiet andere zugelassene Raumreihenfolgen.
- Spielerrollen werden bei Neuanlage fair verteilt (seedgesteuert oder wählbar) und bleiben über einen Spielstand hinweg fest. In einer zweiten Expedition dürfen A/B wechseln; kein Spieler soll dauerhaft nur Texte und der andere nur Symbole bekommen.

## 3. Visuelles Konzept

### 3.1 Bildschirmaufbau

Desktop ab etwa 1000 px:
- Kopfzeile: Rückkehr, Kapitel, Raumname, eigener/Partner-Fortschritt, Verbindungs- und Speicherstatus, Chat.
- Linke Seitenleiste ca. 200–230 px: Gebietskarte mit Wegen, verschlossenen Toren, ungelösten Räumen und gefundenen Geheimräumen. Nur tatsächlich sichtbare/verfügbare Informationen.
- Mitte: skalierbare, interaktive Spielszene im logischen Format 1280×720. Hauptbereich belegt 65–75 % des Platzes. Klare Tiefenebenen: Hintergrund, Szene, interaktive Objekte, Effekte, Werkzeugleiste.
- Rechte Seitenleiste ca. 180–230 px: Inventar mit 6–10 sichtbaren Slots, scrollbare Restliste, Kategorien „Werkzeuge“, „Fundstücke“, „Schlüssel/Fragmente“. Hinweisbuch als eigener Tab.
- Untere Aktionsleiste: untersuchen, benutzen, drehen, zurücksetzen, Denkhinweis. Kontextabhängig, keine toten Buttons.
- Detailansicht: Klick auf ein Objekt öffnet vergrößerte Inspektion, dreht Vorder-/Rückseite oder zeigt Mechanik. Escape/Zurück schließt nur Detail, nicht die Expedition.
- Auf Mobilgeräten: zentrale Szene groß, Karte und Inventar als Drawer, Chat als kompakter Drawer, mindestens 44×44 CSS-Pixel aktive Bereiche. Pinch-Zoom im Szenenbereich optional, Buttons und Text bleiben unabhängig lesbar. Keine horizontale Seitenüberbreite.

### 3.2 Visuelle Sprache

Hochwertiger illustrierter 2D-/leichter 2.5D-Stil. Die isometrischen Dioramen sind selektiv, wenn sie ein Rätsel tragen; reine Optik darf das Lesen der Szene nicht erschweren. Pro Gebiet eine Palette, Architektur, Materialien und charakteristische Silhouetten. Keine überall identischen Panels oder übertriebene Neon-Effekte. Symbolformen sind klar auseinanderzuhalten (Sonne mit Strahlen, Halbmond, Welle, Auge, Feder, Turm, Blatt, Rabe etc.). Dieselben Bedeutungen werden nur innerhalb eines ausdrücklich markierten Zeichensystems verwendet.

Hotspots sind Bestandteil der Umgebung, keine schwebenden generischen Kreise über allen Objekten. Auf Hover/Focus dezentes Feedback, beim Inspektionsmodus erkennbare Kontur. Verstecke ohne Pixeljagd: sichtbare Naht, abweichender Schatten, lockerer Griff, Spalt, fehlende Staubschicht, ungewöhnliche Spiegelung, formkodierte Markierung. Keine rein zufällige unsichtbare Position.

Alle Farben zusätzlich durch Form/Muster/Text gekennzeichnet. Klänge haben Pulsbänder; Bewegungsabläufe sind stoppbar und wiederholbar; Animationen berücksichtigen reduced motion. Die Szene besitzt eine tastaturbedienbare Hotspot-Liste mit sinnvollen Namen, ohne vorab geheime Lösungsdetails zu verraten.

### 3.3 Asset-Pipeline

Pro Kapitel: ein modularer Raumhintergrundsatz, ein Set Materialtexturen, ikonische Landmarken, Requisitenbibliothek und UI-Akzent. Pro Rätsel: konkrete Szenenkomposition, mindestens ein sinnvoller Umgebungshinweis, interaktive Zustände der Requisiten (geschlossen/offen/gedreht/entnommen/gelöst), verständliche Fokus- und Touchflächen. Wiederverwendung von Requisiten und Renderern ist erwünscht, Wiederholung identischer Raumaufgaben nicht.

SVG und Canvas für präzise Kacheln, Rohre, Linien, Spiegelstrahlen, Schatten, Schalter und Dioramen; DOM für barrierefreie Bedienung, Text und Inventar. Keine zwingenden externen Bild- oder Audio-Downloads zur Spielzeit. Assets lokal versionieren, Lazy Loading pro Gebiet, Cache nur für aktuelle bzw. kürzlich besuchte Zonen.

## 4. Gebietsstruktur und Schwierigkeit

Die Katalognummern sind stabile IDs, **nicht** zwingend die endgültige Laufrichtung. Die häufige A01–A10/B01–B10-Struktur ist eine lesbare Autorenstruktur; daraus keine identischen Viererräume oder gleichförmige Tor-Routine erzeugen. Unterschiedliche Topologien bei gleichbleibenden Abhängigkeiten:

| Gebiet | Vorgeschlagene räumliche Topologie / Besonderheit |
|---|---|
| 01 Archiv | Einstiegshub mit zwei Nebenräumen; kurze, eindeutig beobachtbare Hinweise; höchstens zwei gleichzeitige offene Ziele |
| 02 Schleuse | Zwei Ringe mit sichtbarem Modell-Wasserzustand; Erkundung vor Pumpenfreigabe |
| 03 Observatorium | Kuppel mit radialen Seitenkammern; optische Bank, Projektionsbilder und Rückseiten |
| 04 Uhrwerkstadt | Werkstattkette mit Abzweig; kombinierte mechanische Abhängigkeiten, eigene Zustände |
| 05 Gärten | Terrassen mit Abkürzungen; frei begehbare Blatt-/Rankenräume, mehrere Wege zum Sammelpunkt |
| 06 Bibliothek | Lesesaal-Hub, Regalgänge und vertikale Galerien; Hinweise als frei auffindbare Archivseiten |
| 07 Labyrinth | Karte enthüllt sich bei Erkundung; Orientierung statt ausschließlich linearer Aufgaben |
| 08 Katakomben | Gabelungen um zwei Mosaikhallen; Rückkehr mit passenden Reliefteilen |
| 09 Zitadelle | Plattforminseln mit beweglichen Brücken; Modellzustände öffnen echte neue Wegverbindungen |
| 10 Ewiges Uhrwerk | Zustandsabhängiger Maschinenring; mehrstufige Mechanismen, keine Echtzeitpflicht |
| 11 Schwarzes Archiv | Beweistafel als Hub; mehrere Informationsquellen, logischer Ausschluss und Widersprüche |
| 12 Kristallmine | Förderstrecken verbinden Werkstätten; visuelle Netz- und Sortiermechanik |
| 13 Theater | Backstage, Bühne, Zuschauerraum; frei wechselbare Blickrichtungen |
| 14 Kartographeninsel | Verzweigte Inselroute; Kartenüberlagerung und alternative Perspektiven |
| 15 Farbenlabor | Galerie mit parallel zugänglichen Ateliers; kombinierte Form-, Schicht- und Negativrätsel |
| 16 Automateninsel | Zwei Werkbänke, Testparcours, wechselseitige Signal- und Programmketten |
| 17 Wüste | Große Sonnenuhr als Zentrum; Tageszustände, frühere Archivnotiz optional wiederverwendbar |
| 18 Echogalerie | Ring aus Klangkammern; grafische Pulsfolgen und Rücksignale |
| 19 Glaslabyrinth | Zwei Ebenen, sichtbare und reflektierte Korridore; räumliche Wahrnehmung |
| 20 Magnetmuseum | Flexible Exponaträume, gemeinsame Kraft-/Bewegungsmodelle, versteckte Eigenschaften erschließen |
| 21 Tintenstadt | Pop-up-Stadt; Wege ändern sich durch Falten, Brief- und Ortslogik |
| 22 Spiegelsee | Zwei Ufer, Inseln, Spiegelperspektiven, veränderlicher Modellpegel |
| 23 Traumarchiv | Perspektiven- und Regelwechsel; sichtbare, konsistente Zustandslogik |
| 24 Kartographenkammer | Vertikale Ebenen und Aufzüge; kombiniert alte und neue Kartentechniken |
| 25 Kern | Mehrere parallele Erinnerungsketten; frühere Kapitelabzeichen, gemeinsame Zustandsmechanismen, beidseitige finale Bestätigung |

Schwierigkeitsanstieg:
- Kapitel 01–05: eindeutige lokale Hinweise, direkte Beobachtung, 2–4 Elemente pro Kernrätsel, ein Schritt/kleine Kombination.
- 06–10: 4–8 Elemente, mehr als eine Perspektive, 2–3 zusammenhängende Operationen.
- 11–15: mehrstufige Deduktion, widersprüchliche bzw. unvollständige Informationen mit expliziter Regel, Kreuzbeziehungen, längere Rückwege.
- 16–20: Zustandsautomaten, gekoppelte Mechanismen, bedingte Regeln, systemische Simulation.
- 21–24: kombinierte Engines, 3–6 Teilschritte, Hinweise aus weiter entfernten Räumen, echte räumliche Schlüsse.
- 25: anspruchsvolle Kombination bereits erklärter Mechaniken. Kein neues, unkommuniziertes Regelsystem.

Schwierigkeitswerte nicht nur nach Kapitel: Solver erfasst minimalen Lösungsweg, Verzweigungsfaktor, Zahl plausibler Fehlwege, visuelle Komplexität, Anzahl zwingender Hinweise, notwendige Rückschritte. In jeder Zone kurze Erholungsaufgaben und einzelne Höhepunkte. Testspieler bewerten Spaß und Verständlichkeit, nicht nur Lösungszeit.

Zielverteilung der Kernanforderungen (Rätsel können mehreren Gruppen angehören): viele lokale Aufgaben, 25–40 % zwingender Informationsaustausch, 15–25 % Inventar-/Werkzeugkombinationen, 10–20 % systemische Mehrschrittaufgaben. Nicht jedes Rätsel braucht Items oder Chat. Die realen Kataloganteile vor Implementierung messen; bei Konflikt logische Qualität und keine Deadlocks vor Quoten.

## 5. Rätsel-Engine-Bibliothek

Wiederverwendbare Mechanikmodule mit separatem Renderer, Zustandsmodell, Constraints und Solver. Eine Engine ist nicht gleich ein Rätsel: neue Constraints, andere Topologie, mehrere Operationen und anderer Wissensfluss erzeugen echte neue Aufgaben.

| Mechanikfamilie | Bedienung / Lösungsprüfung |
|---|---|
| Symbolreihen, Domino, visuelle Sequenzen | Plättchen greifen, drehen, in Reihenfolge/Slots legen; prüft Nachbarschaft und Constraints |
| Form-/Silhouettenzuordnung | Objekte zu Negativformen, Profilen, Schatten zuordnen; prüft Geometrie, Rotation, Perspektive |
| Logikgitter / Rollen / Beziehungen | Karten und Figuren auf Plätze ziehen; prüft alle eindeutigen Relationsregeln |
| Ausschluss und Widerspruch | Beweiskarten verbinden, falsche Aussage markieren; prüft konsistentes Modell |
| Fragmentpuzzle | Risskanten, Bildlinien, Umrisse zusammensetzen; prüft vollständige Deckung und Anschluss |
| Überlagerung / Transparenz / Maske | Folien positionieren und drehen; prüft resultierende sichtbare Muster |
| Spiegel und Strahloptik | Spiegel drehen, Lichtquellen aktivieren, Filter einsetzen; Raycast, Zielpunkte und verbotene Empfänger |
| Schiebekachel / Leitungsnetz | Rohre, Wege, Gleise, Strom-/Lichtleitungen drehen und verschieben; Graphverbindung, keine falschen Anschlüsse |
| Karten / Routen / Kompass | Karten orientieren und überlagern, Pfad zeichnen; korrekter Graph, Richtung, Pflichtpunkte, Sperrfelder |
| Zustandslabyrinth | Raum-/Tor-/Objektzustände ändern; BFS über Position + Mechanikzustand |
| Gekoppelte Schalter / Register | Hebel und Zellen schalten; Zielzustand durch nachvollziehbare Kopplungsmatrix |
| Physische Dioramen | Brücken, Stützen, Plattformen, Aufzüge bewegen; Kollisions- und Anschlussbedingungen |
| Wasser / Strömung / Wind (virtuell) | Wehre, Klappen und Kanäle steuern; deterministische Modellzustände, keine reale Physiksimulation nötig |
| Mechanische Übertragung | Zahnräder, Wellen, Kupplungen, Seilzüge; Drehrichtung, Phasen, Rastungen |
| Faltlogik / Pop-up | Flächen an Kanten falten, Klappen öffnen; geometrische Kantenbeziehungen und Zielansicht |
| 3D-Perspektive / Querschnitt | Kamera in definierte Blickwinkel drehen; Projektionen, Occlusion und Zielumrisse |
| Grafische Rhythmen / Echo | Pulsfolgen legen und Impulse simulieren; diskrete Phasen und Zielmuster, ohne Hörpflicht |
| Visuelle Programme | Pfeile, Schleifen, bedingte Befehle legen; Simulation aller vorgeschriebenen Ausgangslagen |
| Magnetmodelle | Pole drehen, Objekte verschieben, Kräfte schematisch visualisieren; diskrete Regeln statt unkontrollierbarer Physik |
| Suche / Inspektion | Objekte wenden, beleuchten, Klappen öffnen, Abklatsche erstellen; prüft vorherige Entdeckungen, nicht bloßen Zufall |
| Inventarkombination | Fundstück auf logische Aufnahme ziehen, passend ausrichten, kombinieren; gültige Item-/Socket-Typen und Zustand |
| Text-/Symbolübersetzung | Kurze Textfragmente, Bildlegenden, Wortstreifen; akzeptiert logische Synonyme nur bei eindeutigem Modell |
| Asymmetrische Kooperation | getrennte Beobachtung, Partnercode/Symbol/Objekt oder gemeinsame Zustandsmechanik; unabhängige Bestätigung, kein Timer |
| Erinnerungsaufgabe | Hinweisarchiv, Abzeichen und frühere Zustände kombinieren; referenziert tatsächlich absolvierte Quellen |

## 6. Hinweise, Items und Zusammenarbeit

### Hinweisobjekte

Ein Hinweis ist ein eigenständiges, versioniertes Objekt: `id, sourceRoom, ownerRole, kind, payload, discovered, shareable`. Arten: Bild-/Symbolfolge, Textfragment, Karte, Richtung, Objektform, beobachteter Zustand, Reihenfolge, Regel, Beweiskarte. Hinweise sind nicht mit physischem Inventar vermischt. Das Hinweisbuch zeigt Fundort, Zeitpunkt und vergrößerbare Darstellung; bereits gelesene Hinweise bleiben nach Reload abrufbar.

Partner sieht standardmäßig nicht den Inhalt eines fremden, noch nicht geteilten Hinweises. Er darf ihn per Chat beschreiben oder einen **bereits gefundenen** Hinweis gezielt als Symbolkarte teilen. Kein automatischer Hinweis-Push, der den Denkprozess ersetzt. Karten können im Chat vergrößert werden und führen zum Fundort zurück, sofern eigene Quelle. Keine Übertragung von Lösungen oder fremden Raumdaten als Standard.

Beispiele: „Auf der Rückseite steht Vogel vor Mond“, Symbolfolge ☀ → ◇ → ☾ mit eindeutiger Legende, drehbare Kartenhälfte, Text „Die offene Tür darf nie neben dem Spiegel stehen“, sichtbarer Zustand „linke Welle aktiv“.

### Versteckte Fundstücke

Jedes Item: `id, definitionId, originRoom, ownerRole, state, scope, allowedSockets, reusable, transferPolicy, examined`. Zustände: `hidden / discovered / available / offered / held / inserted / consumed`. Die UI zeigt nur entdeckte Items, nicht den Inhalt aller Verstecke. Items besitzen Vorder-/Rückseite, verständliche Form, Material, optionale Beschriftung, Herkunft und kurze Beschreibung.

- Werkzeuge (Pinsel, Lupe, Spiegel, Haken) sind wiederverwendbar und können mehrere Türen/Hotspots nutzbar machen.
- Teile (Linse, Ring, Zahnrad, Blattfragment) werden nur in passenden Mechanismen eingesetzt; der Spieler muss Position/Orientierung selbst ableiten.
- Schlüssel und einmalige Fragmente nur verbrauchen, wenn keine spätere zwingende Verwendung existiert. Kein dauerhaftes Fallenlassen notwendiger Objekte.
- Übernahme vom Partner: Angebot aus Inventar, explizite Annahme oder gemeinsamer Mechanismus mit beiden Freigaben. Besitzerwechsel atomar; keine doppelte Kopie. Wiederverwendbare gemeinsam benötigte Werkzeuge können als Teamwerkzeuge registriert werden.
- Für spätere Erinnerungen wird der historische Fund im Hinweisbuch erhalten, auch wenn ein physisches Teil eingesetzt ist.
- Geöffnete Fächer, eingesetzte Items, verschobene Gegenstände und benutzte Hebel bleiben gespeichert. Rücksetzen eines Rätsels stellt Mechanikzustand auf Start zurück, verliert aber keine korrekt gefundenen notwendigen Gegenstände und setzt gemeinsame bestätigte Ziele nicht still zurück.

### Hinweise bei Blockade

Drei optionale Hilfestufen:
1. Beobachtungslenkung: „Die Rückseite der Karte sieht anders aus.“
2. Mechanikhinweis: „Lege den Kompass auf die Nordmarke; die Karte ist gedreht.“
3. Konkreter nächster Schritt: markiert eine sinnvolle Aktion, nie automatisch die ganze Aufgabe.

Wenn ein Partnerhinweis noch nicht entdeckt wurde: Status „Partner sucht noch im Raum …“, keine Lösung verraten. Alternative lokale Räume bleiben erreichbar. Falls beide offline unterschiedlich weit sind, können sie ihre offenen lokalen Rätsel fortsetzen und kehren später zu gemeinsamen Verschlüssen zurück. Keine Zwangssynchronisation auf Frame-Ebene.

### Chat

Vorhandenen Play2Gether-Direktchat bzw. einen darauf aufbauenden geschützten Expeditionskanal nutzen; nicht einen unmoderierten zweiten Chat implementieren. Aus der Szene erreichbar, Tastatur-/Touch-Eingabe darf keine Rätselaktionen auslösen. Nachrichten, Blockierungen, Meldungen, Ratenlimits und bisherige Moderation respektieren. Ein eigener Expeditionsfilter ordnet geteilte Hinweiskarten dem passenden Spielstand zu. Keine automatisch gesendeten Lösungen. Reconnect lädt letzte Nachrichten; Spielzustand und Chat bleiben getrennt.

## 7. Beispiel: vollständig spezifizierter Raumablauf

### 03-A04 Doppelprisma – optische Bank

**Szene 1280×720:** linke Lichtquelle (x=180,y=350); Linsensockel (420,350); zwei Prismendrehsockel (650,250) und (650,460); Empfänger oben rechts (1050,250, Sternsymbol) und unten rechts (1050,460, Wellensymbol); Wandtafel (860,90); Werkzeugablage (120,620). Hintergrund Glasfenster, violettes Sternlicht, matter Messingtisch. Keine Überdeckung mit Inventar/UI.

**Hotspots:** Lichtschalter, leerer Sockel, obere und untere Prismenscheibe, Zieltafel, Empfänger. Interaktionsflächen großzügig, per Tastatur fokussierbar. Der Sockel wird beim Untersuchen vergrößert; Kerbe zeigt Halbmondform. Die in 03-A02 gefundene Halbmondlinse kann darauf gezogen werden. Falsche Gegenstände werden mit Erklärung abgelehnt, nicht verbraucht.

**Hinweis:** Wandtafel zeigt zwei Strahlen von gemeinsamer Quelle zu verschiedenen formkodierten Empfängern. Linse zeigt Halbmondkerbe. Eigene Lichtfarbe zusätzlich mit Strich-/Punktmuster unterscheidbar. Keine Zahleneingabe.

**Mechanik:** Licht erst nach Einsetzen der Linse aktivieren; Prismenscheiben besitzen definierte diskrete Drehpositionen. Die interne Lösung wird per Strahlverfolgung über Spiegelkanten/Filtertypen validiert. Ein Generator baut zuerst eine gültige Strahlroute und platziert anschließend Ablenkungen; er prüft Eindeutigkeit. Zwischenzustände sind sichtbar. Das Ziel ist genau beide Empfänger aktiv und kein unerwünschter Empfänger.

**Erfolg:** Beide Empfänger leuchten, Tischfach öffnet sich animiert, das Doppelprisma wird als I04A entnehmbar. Der Spieler kann es später in 03-B07 anbieten, nachdem B den passenden Mechanismus untersucht hat. Das eigene Rätsel bleibt als gelöst markiert. Kein erneutes Lösen zur Wiederbeschaffung.

**Fehler:** Strahl endet sichtbar an Wand/Blindempfänger; kein Schaden, kein Timer. Reset dreht Prismen zurück; Linse bleibt verfügbar. Speichern umfasst Linsenzustand, Drehpositionen, Lichtzustand, Fachstatus und Prismaentnahme.

### 11-A03 Alibikarten – asymmetrische Deduktion

A sieht vier Figuren und Raumplätze, mehrere belegbare Aussagen sowie eine Karte des beobachteten Raums. B besitzt die entscheidende Information über verlässlichen Zeugen aus B01. A kann ohne B lokale Positionen durch eindeutige sichtbare Bedingungen einschränken, hat aber bis zum fehlenden Hinweis mehrere plausible Zuordnungen. B teilt „linker Zeuge verlässlich“. Erst dann gibt es eine eindeutige Lösung. Der Generator prüft Anzahl der Lösungen vor/nach vollständiger Information. Das UI ermöglicht Drag&Drop, Auswahl per Klick und Rückgängig; kein Codefeld.

### 16-A05 Wenn-dann-Straße – systemische Logik

A setzt Befehlskacheln auf ein Programmregal; auf einem Miniaturboden zeigen Pfeil, Sensor, Ziel und Hindernisse die Regeln. Zwei getrennte Startlagen sind auswählbar. Das Programm muss beide erfolgreich bewältigen, ohne die Regeln zwischen Testläufen zu ändern. Keine echte Programmiersprache nötig. Die Simulation läuft schrittweise, pausierbar, zeigt aktiven Befehl. Parser und Solver arbeiten auf derselben diskreten Zustandsmaschine. Generator begrenzt maximale Schleifenlänge und Abbruchschritte, damit Tests terminieren.

Diese Beispiele sind Formatvorgaben für die nachfolgende konkrete Szenenausarbeitung **aller** Katalogeinträge. Kein Live-Release einer Aufgabe ohne vollständigen Instanzvertrag.

## 8. Prozedurale Expeditionen statt Zufallszahlen

### 8.1 Schichten

- **Katalogvorlage**: stabile Puzzle-ID, Engine, authored Szenenkomposition, Lore-/Textbausteine, semantische Hinweisbeziehungen, Itemquellen, Rollen, Qualitätsziele.
- **Kapitelmanifest**: verfügbare Räume, Knoten/Wege, Freischaltbedingungen, Rollen, Abzeichen, vorherige Kapitelabhängigkeiten.
- **Instanz**: Seed + eingefrorene Generator-/Katalog-/Asset-Version erzeugt konkrete Figuren, Texte, Objektzustände, Lösungsconstraints.
- **Spielzustand**: nur Veränderungen zur Instanz speichern.

### 8.2 Algorithmus

1. Gemeinsamen zufälligen Seed erzeugen; keine personenbezogenen Daten als Seed.
2. Deterministische Untersaaten aus Version + Kapitel-ID + Raum-ID + Variante ableiten. Unabhängig von Besuchsreihenfolge und Clients.
3. Ein geprüftes Expeditionsmanifest mit 5–8 Pflicht-Rätseln je Rolle auswählen. Kapitelroute und DAG erzeugen. Sämtliche Quellen müssen in diesem Manifest enthalten und erreichbar sein; kapitelübergreifende Vorlagen benötigen separat spezifizierte, gleichwertige Varianten. Reject bei fehlenden Quellen, Zyklen, nicht erreichbarem gemeinsamem Finale oder Über-/Unterschreitung des Umfangs.
4. Engine wählt geprüfte Mechanikvariante und baut einen gültigen Zielzustand oder eine gültige Lösung zuerst.
5. Aus Zielzustand sichtbare Hinweise, Symbollegende, Item-Fundort, Anfangsstellung und Störvarianten ableiten. Text aus semantischen Daten rendern; nicht unabhängig zufällig erzeugen.
6. Solver prüft Eindeutigkeit oder akzeptierte äquivalente Lösungen. Für Koop-Aufgaben prüft er, ob die fehlende Information tatsächlich gebraucht wird und mit allen erreichbaren Hinweisen lösbar ist.
7. DAG und Item-Lifecycle prüfen: keine fehlenden Quellen, keine Deadlocks, kein später benötigtes verbrauchtes Item, kein von der Zukunft abhängiger Start.
8. Visuelle QA: alle Hotspots erreichbar, Platzierung verständlich, keine Überdeckung, alle Hinweise auffindbar, kein Start bereits gelöst.
9. Fehlinstanz deterministisch erneut generieren (begrenzt); bei mehrfacher Ablehnung eine separat geprüfte Reserveinstanz derselben Vorlage wählen. Keine endlose Schleife.
10. Manifest-Version, Seed und deterministischen Prüfhash speichern. Client kann bei Versionskonflikt ältere Engine laden statt Fortschritt zu verändern.

### 8.3 Wiederspielwert

**Verbindliche Auswahl pro neuem Spiel:** Alle 500 Vorlagen implementieren und über geeignete Expeditionsmanifeste zugänglich machen. Zufällige Auswahl nur aus logisch, räumlich und erzählerisch kompatiblen, bereits validierten Kombinationen. Bevorzugt bislang ungenutzte Katalog-IDs im Verlauf des jeweiligen Freundespaares; bei Gleichstand seedbasierte Auswahl. Wiederholungen erst bei fehlenden passenden neuen Quellen oder erschöpftem Angebot, dann bevorzugt wenig verwendete Räume und geprüfte Varianten. Manifest beim Erstellen einfrieren; die Historie darf einen bestehenden Spielstand nicht verändern. Nicht freigegebene Kandidaten niemals als spielbar anbieten.


Nicht nur andere Farben oder andere Symbolnamen. Jede Vorlage erhält je nach Engine mindestens drei sinnvolle Strukturvarianten (z.B. andere Netzform, andere Sichtachse, andere gültige Regel-/Constraintmenge, andere versteckte Objektzustände). Layout und Clue-Format dürfen variieren, sofern logisch gleichwertig und zur Umgebung passend. Ziel langfristig: mehr als drei Instanzen pro Vorlage, etwa 500 × mindestens 3 = 1500 überprüfbare Strukturinstanzen, anschließend parametrische Variation. Diese Varianten sind ein **Umsetzungsziel**, nicht Teil der bereits ausgearbeiteten 500 Grundentwürfe.

Generator speichert einen anonymen, begrenzten Signaturverlauf pro Expedition/Freundespaar, um offensichtliche Wiederholungen zu reduzieren. Kein endloser Zwang zur absoluten globalen Einzigartigkeit; bei endlichem Katalog sind Wiederholungen von Mechaniken normal. Ein neuer Seed soll jedoch nicht dieselbe vollständige Folge von Aufgabeninstanzen erzeugen. Symmetrische Lösungen und äquivalente Zustände normalisieren; nicht durch willkürliche Zeichenvariationen künstlich Unterschiedlichkeit behaupten.

## 9. Datenmodell, Cloud und Sicherheit

Vorhandenes Firebase-Auth-/Freundessystem und bestehende Regelpfade prüfen. **Keine Freigabe mit globalem `read: true` oder `write: true`.** Für v2 neuer versionierter Bereich oder explizit versionierte Migration mit Kompatibilitätstests. Gemeinsame Runs unter sortiertem UID-Paar, beliebig viele Expeditionen pro Paar im Rahmen transparenter Speichergrenzen; keine Überschreibung anderer Partner-Runs.

Konzeptionelles Modell (nicht unverändert als produktive Firebase-Regel ausgeben):

```ts
type ExpeditionV2 = {
  v: 2; seed: string; catalogVersion: string; generatorVersion: string;
  manifestHash: string; createdAt: number; revision: number;
  participants: { A: string; B: string };
  shared: {
    chapterBits: string; // kompakte Bitmaske / versionierter Codec
    gates: Record<string, { state: number; rev: number }>;
    itemOwners: Record<string, { role: 'A'|'B'|'team'; status: number; rev: number }>;
    complete?: boolean;
  };
  roles: {
    A: RoleState; B: RoleState;
  };
};
type RoleState = {
  solvedBits: string; discoveredBits: string; clueBits: string;
  rooms: Record<string, RoomDelta>;
  inventory: Record<string, ItemDelta>;
  notes: Record<string, NoteDelta>;
  activeRoom?: string;
};
type RoomDelta = {
  v: number; objects?: Record<string, number|string|boolean>;
  puzzle?: number[]|string; steps?: number; rev: number;
};
```

Statische Rätseldefinitionen, Texte, Lösungen, komplette Bilder und wiederholte Standardzustände werden **nicht** als Cloud-Spielstand gespeichert. Seed + versioniertes Manifest reproduzieren sie. Nur Abweichungen persistieren; Bitsets für Flags, kurze stabile IDs, sparse Maps für veränderte Zimmer, kompakte numerische Enums. Ungelöste Entwürfe verlustfrei behalten; gelöste Zwischenstände nur dann verwerfen, wenn exakt aus Seed und gelöster Instanz rekonstruierbar oder bewusst irrelevante temporäre Animation. Hinweise, Item-Herkunft, Besitz, mechanische Zustände und Rückkehrpunkte dürfen nicht fehlen. Codec-Version explizit, JSON/GZIP nur verwenden wenn kleiner und sicher dekodierbar. Keine unkontrolliert großen Strings, keine Speicherung von Assets in RTDB.

Sichere Synchronisation:
- getrennte Rollenfelder, beide Teilnehmer lesen nur notwendige öffentliche Teamdaten; eigene private Hinweise separat geschützt. Nicht blind die komplette Datenbank an beide Clients liefern.
- Relevante gemeinsame Fortschrittsübergänge und Itemtransfer atomar mit Revision/Transaktion. Idempotente Operations-IDs; doppelte Requests haben keinen doppelten Effekt.
- Lokale IndexedDB-Warteschlange für nicht bestätigte Deltas, sichtbarer Syncstatus. Offline eigene Aufgaben möglich, gemeinsame Tür oder Itemübergabe erst nach Serverbestätigung.
- Serverseitige vertrauenswürdige Prüfung kritischer Übergänge (Cloud Function/Backend falls erforderlich). Browser-only-Lösungsprüfung ist kein Cheatschutz. Lösungscode im Client ist prinzipiell inspizierbar; keine Geheimhaltungsversprechen ohne Serverarchitektur.
- Sicherheitsregeln: bestätigte Teilnehmer, Freund-/Block-/Löschstatus, keine fremden Rollenupdates, zulässige Felder/Typen/Größen, unveränderbare Seed-/Versionsfelder, validierte Revisionen. Emulator-Tests mit zwei realen Auth-Identitäten und drittem fremdem Konto.
- Wenn ein Spieler Freundschaft beendet/blockiert, bestehende Datenschutz- und Sperrregeln befolgen. Kein heimliches Fortführen/Chatten mit gesperrtem Nutzer.
- Versionierung und Backup vor Migration; alte v1-Spiele nicht überschreiben.
- Bei Kontowechsel Listener sauber abbauen, lokale Daten nach Konto isolieren; aktive Spielstände vor Logout sicher flushen, Fehler anzeigen.
- Keine produktiven Firebase-Regeln deployen, bevor die neuen Regeln im Emulator bestanden haben; Regeln im Repo + als vollständigen kopierbaren Klartext bereitstellen.

## 10. Projektstruktur (Vorschlag, an Repo anpassen)

```
new-games/atlas-v2/
  entry.js                # Menü/Integration, v1/v2 Auswahl
  scene/                  # SceneGraph, Kamera, Hotspots, Input
  ui/                     # Karte, Inventar, Hinweisbuch, Chat-Adapter
  engines/                # einzelne Mechanikmodule
  generator/              # Seed, DAG, Instanzen, Solver, Qualitätsfilter
  content/
    catalog-manifest.json # eindeutige 500 IDs und Versionen
    chapter-01/
    ...
    chapter-25/
  save/                   # Codec, State-Store, Sync, Migration
  assets/                 # lokale modulare Szenen-/Requisitenassets
  tests/                  # Engine-, Generator-, Integrations- und UI-Tests
docs/atlas-visual-redesign/
  MASTER_PLAN.md
  01-05-raetsel.md
  ...
  21-25-raetsel.md
  IMPLEMENTATION_CHECKLIST.md
  validate-catalog.cjs
```

Engine-Interface:
```ts
interface PuzzleEngine<Definition, State, Action> {
  generate(seed: string, constraints: unknown): Definition;
  initial(def: Definition): State;
  reduce(def: Definition, state: State, action: Action): State;
  validate(def: Definition, state: State, knowledge: unknown): boolean;
  solve(def: Definition, knowledge: unknown): { count: number; path: Action[] };
  serialize(state: State): unknown;
  deserialize(raw: unknown): State;
  render(def: Definition, state: State): unknown;
}
```

Reducer rein deterministisch, Rendering ohne Speichermutation. Aktionen aus UI validiert, Touch und Tastatur teilen dieselbe Engine. Keine Engine darf direkt globale Spielzustände oder Partnerdaten verändern. Geteilte Aktionen laufen über den Sync-Layer.

## 11. Teststrategie und Freigabe

**Designprüfung:** IDs eindeutig, vollständige Szenen/Hinweise/Interaktionen/Funde, Referenzen existent, keine DAG-Zyklen. Katalogvalidator ist nur eine Strukturprüfung, kein Beweis, dass alle visuellen Rätsel in einer echten Implementierung eindeutig oder spaßig sind.

**Engine-Tests:** gültige/ungültige Züge, Undo/Reset, Grenzwerte, Serialization Roundtrip, Gleichheit von Solver und Runtime, akzeptierte Symmetrien. Testgenerator für viele Seeds, keine Timeouts/Endlosschleifen.

**Generator-Tests:** mindestens 100 Seeds pro Vorlage als Ziel vor Freigabe (50.000 Instanzen); bei teuren Solvern gestaffelte CI und nächtlicher ausführlicher Audit. Rätsel vollständig erzeugen, lösen, Anfangszustand ungelöst, valide Hinweise, wiederholbare Instanz, keine unlösbare Variation. Bericht je ID mit Anzahl Instanzen, Eindeutigkeit, Lösungsweglänge, Varianz, Fallbackquote. Kein Durchwinken von Fallbacks ohne Review.

**Koop-Tests:** zwei Clients, unterschiedliche Rollen und Reihenfolgen; A/B gleichzeitig lösen, Itemübergabe während Reconnect, wiederholte Nachrichten, offline/online, Kontowechsel, zwei Expeditionen mit gleichem Freund und mit verschiedenen Freunden. Simuliere beide möglichen Reihenfolgen, wenn ein Rätsel von früherem Wissen abhängt. Teste mit drittem unberechtigtem Konto. Prüfe, dass Partnerwissen nicht ungefragt in UI oder Netzantwort des anderen landet.

**UI-/Accessibility-Tests:** 360×800, 768×1024, 1366×768, 1920×1080; realer Touch und Desktop; Tastaturnavigation, sichtbarer Fokus, Zoom, Chat neben Szene, Inventar-Drawer, Scrollen, kleine Hotspots; Farbenblindheit und stummgeschalteter Ton. Browser-Screenshots pro Kapitel und pro Mechanikfamilie. Keine erfundenen Prüfresultate.

**Performance:** kein Laden aller 500 Szenen beim Start. Assets/Engines nach Bedarf; begrenzter Cache, Rendering nur bei Bedarf bzw. Animation. Ziel flüssige 60 FPS auf typischen Geräten bei bewegten Szenen, stabile Eingabe und geringer Speicherverbrauch. Messwerte vor Optimierung und nachher dokumentieren.

**Playtests:** mindestens zwei voneinander unabhängige Teams pro neuem Kapitel als Ziel, insbesondere Erstspieler ohne Hilfe des Autors. Notieren: unverständlicher Hinweis, unbeabsichtigte Abkürzung, zu lange Wartezeit, verstecktes Item zu schwer/zu zufällig, Wiederholungsgefühl, Fehler bei Touch. Nicht jede Aufgabe muss schwer sein; faire, erlernbare Herausforderung wichtiger als Zeit.

**Freigabe:** Kapitel einzeln in einem Testbranch entwickeln, nach Review/Test auf main integrieren. Jede fertige Änderung direkt auf GitHub committen, Cache-Version/Changelog aktualisieren. Keine Behauptung „fertig“ bis definierte Akzeptanzkriterien erfüllt sind. Eine Expedition erst sichtbar schalten, wenn alle ihre 10–16 Pflicht-Rätsel implementiert, geprüft und erreichbar sind. Bernsteinarchiv als erste vollständige Referenzexpedition separat kennzeichnen. Den gesamten 500er-Atlas erst als vollständig bezeichnen, wenn sämtliche katalogisierten Vorlagen in freigegebenen Expeditionen spielbar sind.
