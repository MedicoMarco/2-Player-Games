# Technical Specification (Entwurf)

## Architektur
Separater Robot-Forge-Modulbaum innerhalb Play2Gether; keine Erweiterung des bestehenden monolithischen Canvas-Game-Loops um vollständige 3D-Logik. TypeScript, Vite, Three.js/WebGL2, Rapier (WASM), HTML/CSS-UI. Shared-Spielmodell ohne Rendering; Editor, Simulation, Karriere, Rendering, Input, Audio, Persistenz, Netcode getrennt. Statische Website lädt Spiel bei Bedarf; Lebenszyklus für Eintritt/Verlassen, GPU-Ressourcen, Audio und Event-Handler.

## Modell und Simulation
Versionierter Katalog mit stabilen IDs und virtuellen Eigenschaften. Blueprint: ID, Revision, Kern, Modulinstanzen, abstrakte Steckverbindungen, Transformation/Farbe, Katalogversion. Validierung: endliche Werte, eindeutige IDs, erlaubte Verbindungen, Budget, freigeschaltete Typen, Größen-/Anzahllimits, keine Überlappungen, verbunden mit Kern. Keine realweltlichen Konstruktionsdaten. Renderingmodelle getrennt von vereinfachten Kollisionsformen. Spielsimulation mit festem Zeitschritt (Startwert 60 Hz, benchmarkabhängig), interpolierte Bilder; vereinfachte Fahrzeug-/Laufmodelle und Spielzustände, modulare visuelle Ablösung. Physik niemals von FPS abhängig. begrenzte Lebensdauer rein visueller Fragmente. Keine vollständige physikalische Materialzerstörung oder realistische Beinrobotik. Highlights über begrenzte Aufzeichnung von Zustands-Snapshots und Ereignissen.

## Online
Empfohlen: autoritativer Node.js/TypeScript-Matchserver, z.B. Colyseus, über WebSocket. Firebase Auth für Identität, vorhandene Freunde/Einladungen, RTDB für geeignete persistente Daten. Server validiert Blueprint, Klasse, Entitlements, Eingaben, Ergebnisse und Belohnungen. Clients senden Eingaben, nicht Ergebnisse. Serverzustand in begrenzter Frequenz synchronisieren, Interpolation/Prediction testen; keine Annahme exakter deterministischer Clientphysik. Reconnect mit Sitzreservierung und KI-Übernahme. Match-IDs, idempotente Auszahlung, serverseitiges Rating, Rate-Limits, Größenlimits, Moderation, least privilege. Hosting und Budget noch offen; statisches GitHub Pages + Firebase allein sind kein autoritativer Matchserver.

## Persistenz
IndexedDB lokale Entwürfe und ausstehende Aktionen pro Nutzer, automatische Synchronisation mit Cloud, Revisionen/Transaktionen und Konfliktstrategie. Entwürfe bei Konflikt als Kopie bewahren; abgeschlossene verifizierte Wettbewerbe als eindeutige Ereignisse. Währungen/Käufe atomar und nicht durch Max-/Union-Merge duplizieren. Offline-Fortschritt separat als vorläufig behandeln, kompetitive Freischaltungen und Geld serverseitig bestätigen; Offline-Training ohne Rang-/Geldauszahlung als sichere Startlösung. Keine Kontodaten vermischen. Bei Schemawechsel Migration und Sicherung. Quota, Fehler, Accountwechsel, Wiederverbindung testen.

## Performance
Messziele: 60 FPS auf definierten mittleren Geräten, stabiler 30-FPS-Fallback; keine Garantie. Referenzgeräte PC und iPad/Android-Tablet festlegen. Instancing für Zuschauer und wiederholte Meshes, LOD, Materialteilung, glTF-Kompression, asynchrones Laden, Objektpools, adaptive Pixelratio und Schatten. Benchmarks mit acht Robotern, UI, Effekten, Wärme/Memory. WebGL2-Featurecheck, verständliche Fehlermeldung. Bei schlechter Performance zuerst visuelle Last reduzieren.

## Primärquellen (geprüft 10.12.2026)
- https://threejs.org/docs/pages/WebGLRenderer
- https://rapier.rs/docs/user_guides/javascript/rigid_bodies/
- https://rapier.rs/docs/user_guides/javascript/joints/
- https://rapier.rs/docs/user_guides/javascript/integration_parameters/
- https://docs.colyseus.io/
- https://docs.colyseus.io/state
- https://firebase.google.com/docs/database/web/read-and-write
- https://firebase.google.com/docs/database/security
