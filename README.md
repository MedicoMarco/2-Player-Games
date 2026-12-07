# 2-Player-Games
2-Player-Games Website

## Online-Poker veröffentlichen

Poker erscheint bei den Kartenspielen und ist auch aus dem Mau-Mau-Menü erreichbar. Lokal kann man sofort gegen bis zu neun Computergegner spielen.

Online-Poker und Online-Blackjack verwenden Firebase-Räume. Veröffentliche vor dem ersten Online-Spiel [die aktualisierten Regeln](firebase/database.rules.json) in der Realtime Database des Projekts `play2gether-c4e05`. Das geht im Firebase-Dashboard unter **Realtime Database → Regeln → Veröffentlichen** oder mit der Firebase CLI aus dem Ordner `firebase`.

```sh
firebase deploy --only database --project play2gether-c4e05
```

Zum Testen einen Poker-Raum erstellen, einen Freund einladen und gegebenenfalls offene Plätze auf **Aus** oder **Computer** stellen. Jedes Gerät sieht bis zum Showdown nur seine eigenen Karten.

## Update-Hinweise

Bei jeder sichtbaren Änderung einen neuen Eintrag mit dauerhaft eindeutiger ID an `entries` in `updates.js` anhängen. Alte Einträge nicht löschen oder umbenennen: auch Nutzer, die mehrere Versionen übersprungen haben, sehen alle ungelesenen Änderungen. Gelesen-IDs werden im Browser gespeichert. Bei Änderungen an App-Dateien die Service-Worker-Cache-Version erhöhen. `node updates.test.cjs` prüft die Historie.

## Spielstände im Konto

Dauerhafter Spielfortschritt wird getrennt pro Spiel unter `users/<uid>/gameSaves` synchronisiert. Die Speicherung wählt zwischen kompaktem JSON und GZIP/Base64 nach tatsächlicher Größe. Factory Empire behält sein bestehendes segmentiertes Speicherformat; öffentliche Ranglisten bleiben im bisherigen Fortschrittsformat. Vor der Nutzung der neuen Spielstände müssen die aktuellen Firebase-Realtime-Database-Regeln veröffentlicht werden (`firebase deploy --only database --project play2gether-c4e05` im Ordner `firebase`). Bei einem Konflikt bleiben beide Versionen erhalten, bis der Spieler ausdrücklich eine auswählt; der verdrängte Stand bleibt als lokales Backup erhalten. Einzelne gewöhnliche laufende Matches werden nicht als dauerhafte Kampagnenspeicher behandelt.

## Puzzle Atlas – Koop-Expeditionen

Beide Spieler melden sich an und wählen einander als bestätigte Freunde. Einer erstellt eine Expedition, der andere öffnet denselben Spielstand über seine Partnerliste. Es sind mehrere Expeditionen pro Freundespaar möglich. Der gemeinsame Seed legt die Aufgaben deterministisch fest. Unter `atlasPairs/<kleinere UID>/<größere UID>/<Expedition>` werden nur Seed, Erstellungszeit, gelöste Räume, Fundstücke und Nonogramm-Entwürfe gespeichert. Die zwei Teilnehmer schreiben getrennte Fortschrittsfelder. Für Hinweise steht der bestehende moderierte Partner-Direktchat aus dem Spiel heraus zur Verfügung. Die früheren Solo-Spielstände bleiben in `gameSaves/atlas` erhalten, werden jedoch nicht in die neue Koop-Kampagne umgerechnet. Aktuelle Firebase-Regeln vor der Nutzung veröffentlichen.
