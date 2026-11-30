# Freundesranglisten

Die Ranglisten werden pro Spielkarte und über die Trophäe im Spielmenü geöffnet. Sie lesen nur den jeweils ausgewählten Highscore bestätigter Freunde. Keine öffentlichen Profile, keine Fremd-Spielstände. Beide Freundschaftseinträge müssen existieren; Blockierungen und Kontolöschsperren verhindern Zugriffe.

## Aktivierung

Die aktualisierte Datei `firebase/database.rules.json` muss in der verwendeten Firebase Realtime Database veröffentlicht werden (Firebase Console → Realtime Database → Regeln → vollständige Datei übernehmen → Veröffentlichen). Alternativ im eingerichteten Firebase-Projekt: `firebase deploy --only database --config firebase/firebase.json`. Erst danach sind Freundesrekorde serverseitig lesbar.

Vergleich: Solo-Highscores nach Schwierigkeit; Basketball auch Rundendauer; Höllenwacht je Modus/Karte/Schwierigkeit; Pulse Circuit je Level (nur neue, offiziell geprüfte Layouts, kein Training/Editor); Reaction Rush eigene Reaktion gegen Computer (kleinere Zeit besser); Factory Empire bestätigte Cloud-Produktionsrekorde. Alte Basketball-, Reaktions- und Pulse-Circuit-Werte sind nicht eindeutig vergleichbar und werden nicht übernommen. Die persönlichen alten Spielstände bleiben erhalten.

Die Werte werden vom Client gespeichert und sind keine manipulationssicheren Wettbewerbsresultate. Reine lokale Duelle mit nicht eindeutig zuordenbaren Siegen haben keine Rangliste.
