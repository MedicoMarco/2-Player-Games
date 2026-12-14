# Öffentlicher Robot-Forge-Server v205

Status: Server und Client sind im Repository. Ein öffentlich erreichbarer Host, TLS-Zertifikat und eine dauerhafte Datenablage müssen noch eingerichtet und verifiziert werden. GitHub Pages allein stellt keine WebSocket-Server bereit.

## Betrieb

- Node 22.13+; alternativ Docker. Ein dauerhaft laufender Prozess, eine Instanz, persistenter Speicher für SQLite.
- Vom Repository-Stamm: `docker build -f robot-forge/server/Dockerfile -t robot-forge .`
- Auf einem Server mit HTTPS-Reverse-Proxy: `docker run -d --name robot-forge --restart unless-stopped -p 127.0.0.1:8787:8787 -e ROBOT_FORGE_ORIGINS=https://medicomarco.github.io -v robot-forge-data:/data robot-forge`
- Bei anderen tatsächlichen Play2Gether-Domains diese zusätzlich (kommagetrennt, inklusive https:// und ohne Pfad) in ROBOT_FORGE_ORIGINS eintragen. Keine Wildcards.
- Proxy leitet GET /health und WebSocket-Upgrade /robot-forge/socket an 127.0.0.1:8787 weiter. TLS muss öffentlich gültig sein.
- Bei Plattform-Hosting mit gemanagtem TLS sind PORT, ROBOT_FORGE_HOST=0.0.0.0, ROBOT_FORGE_DB=/data/ranks.sqlite und eine persistente Datenablage zu konfigurieren. Nicht mehrere Instanzen verwenden; Räume werden pro Prozess verwaltet.
- Erst nach erfolgreicher Prüfung den tatsächlichen wss://…/robot-forge/socket-Endpunkt in play2gether-config.js unter Play2GetherRobotForgeServer eintragen.

## Abnahme

1. /health liefert status ok, protocol 205 und alle fünf Modi (duel, coop, ffa, cup, ranked).
2. Im Spiel Mehrspieler → Verbindung prüfen. Zwei unabhängige Browser/Geräte testen Raumcode, Start, Eingabe, Zustandsabgleich und Wiederverbindung.
3. Koop, FFA (bis 8), Pokal und Ranked testen; Rangwerte müssen einen Serverneustart überstehen. Browser-Rangprofile sind derzeit server- und browsergebunden, nicht automatisch geräteübergreifend.
4. Neue Firebase-Regeln und Kontolöschfunktion bereitstellen, dann mit echten Testkonten Cloud-Speicher, Konflikte und Galerie prüfen.
5. Vor öffentlichem Betrieb Betreiber, tatsächlichen Hostinganbieter, Aufbewahrung und Löschung der Rangdaten in Datenschutzerklärung dokumentieren. Keine unbekannten Server als offiziellen Endpunkt eintragen.

Die Docker-Konfiguration stellt keinen Hostingdienst bereit und löst keine kostenpflichtige Buchung aus.
