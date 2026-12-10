# Test Plan

| Bereich | Abnahme |
|---|---|
| Editor | Snap, Rotation, Spiegelung, Multi-Select, Undo/Redo, Save/Load, Preis/Budget, Info-Button, Touch; invalide Teile/NaN/Überlappungen/fehlender Kern abgewiesen |
| Simulation | Fahrgefühl jeder Bewegungsart, Mischkonstruktionen, Kollisionen, Umkippen, getrennte virtuelle Schadensstufen; kein Durchfallen oder unendliche Geschwindigkeiten; feste Zeitschritte |
| Match | 1v1, FFA bis 8, Koop, Timeout, Unentschieden, Revanche, vollständiger Reset, Highlights |
| Karriere | alle Ligen erreichbar, Gegner unterscheidbar, Forschungsvoraussetzungen, Kauf/Verkauf, kein Geld durch Duplikate, keine monotone Pflichtschleife |
| Cloud | Reload, Offline, Abbruch, Konflikt zweier Geräte, Konto-Wechsel, Quota, Migration, keine doppelte Auszahlung, Entwürfe erhalten |
| Netzwerk | 50/100/200 ms simulierte Latenz, Jitter, Paketverzögerungen, Abbruch/Rejoin, 8 echte Testclients, Serverausfall, keine Rang-/Geldmanipulation |
| Security | ungültige IDs, übergroße Entwürfe, fremde Datenzugriffe, gefälschte Client-Ergebnisse, Replay alter Requests, Galerie-Spam, Tokenablauf, Zugriffstests in Firebase Emulator |
| Balancing | verschiedene Bauweisen bei gleichem Budget; spiegelgleiche Starts, faire Spawnpunkte, unterschiedliche Klassen; kein einzelner Entwurf grundsätzlich überlegen; Daten plus menschliche Playtests |
| Performance | PC und Tablet, Auto/Low/Medium/High/Ultra, acht Roboter, Effekte; Framezeiten/Memory/Ladezeiten, längere Sessions, Ressourcenfreigabe nach Verlassen |
| UI/Audio | Deutsch, klare UI, Touch-Flächen, reduzierte Kameraeffekte, Lautstärkegruppen, Kontrast, keine abgeschnittenen Texte |
| Plattform | andere Spiele, Freunde, Login, Accountwechsel und bestehende Spielstände unverändert funktionsfähig |

Unit-, Integrations-, End-to-End- und manuelle Playtests; CI mit reproduzierbaren Builds. Browser-/Gerätetests und Netzwerkbenchmarks sind noch nicht durchgeführt. Zielwerte nach Messung festschreiben, Fehler und nicht bestandene Tests transparent ausweisen.
