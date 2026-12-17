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

### Offline save resilience

Local snapshots are serialized per game independently of pending Firebase transactions. Changes made while the network is stalled are backed up locally on subsequent save requests. A cloud transaction is acknowledged only when the returned revision matches the proposed revision; an empty initial Firebase cache or a missing remote node is not treated as a successful save. The central save manager also has browser smoke coverage with an isolated account and a database double.

### Shared expedition save manager

Puzzle Atlas shared campaigns are listed in the central manager by confirmed friend, using the existing canonical pair path. The manager reads only the selected friend's expeditions and displays each participant's solved-room count. A JSON export contains only the current player's progress flags and drafts; it is an informational archive, not an importable or restorable campaign file. Shared campaign state and identity remain authoritative in Firebase. No client-side restore can replace a partner's progress or rewrite the seed. Existing role-specific database rules are unchanged and covered by emulator tests.

### Factory Empire save manager

The central save manager lists Factory Empire's local account snapshots, recovery copies and rotating local daily slots, and downloads the native cloud snapshot only on request (including its segmented payload). Native JSON export/import remains compatible with the in-game save format. A requested restore is saved in a separate account-scoped slot, not written to the live factory. Open Factory Empire → Firma → Werkzeuge → Spielstand to review and apply the staged recovery; the current factory is backed up and the existing revision-aware cloud conflict workflow handles the final choice. Factory daily snapshots are recorded locally after acknowledged saves; the three small cloud history slots do not include large Factory saves.

### Concurrent account progress

The existing `users/<uid>/progress` schema and friend-ranking paths are retained. The client now reconciles updates with the latest database state through a transaction: maximum high scores, minimum positive reaction times, union of achievements/unlocks, and conservative maxima for cumulative match counts. Counts are not exactly additive across concurrent devices because legacy data has no unique match IDs. Mutable preferences use changes relative to the local acknowledged baseline. The reset generation `rs` takes precedence over older progress; a remote update is applied to local game state only outside an active game. This protects general progress on updated clients, not the independent per-game save reset paths or older deployed clients. The existing per-game save protocol remains unchanged.

### Backup history

The save manager stores seven rotating local daily slots and a local pre-change backup. Up to three daily cloud backup slots per centrally managed game are stored under `users/<uid>/gameSaveBackups/<game>/s0..s2`, with a 256 KiB limit per packed snapshot (maximum approximately 7.5 MiB of payload per account for all ten games). Only acknowledged live revisions are eligible. Old slots rotate by UTC day when a signed-in client synchronizes; these are not server-scheduled backups. Local recovery and live synchronization continue when the new rules are not deployed. A restored snapshot is checked against the selected backup identity and the current live revision before being applied. Publish the matching `firebase/database.rules.json` (or its identical console copy) after emulator tests pass. Factory Empire and shared expeditions retain their independent storage paths.

## Puzzle Atlas – Koop-Expeditionen

Beide Spieler melden sich an und wählen einander als bestätigte Freunde. Einer erstellt eine Expedition, der andere öffnet denselben Spielstand über seine Partnerliste. Es sind mehrere Expeditionen pro Freundespaar möglich. Der gemeinsame Seed legt die Aufgaben deterministisch fest. Unter `atlasPairs/<kleinere UID>/<größere UID>/<Expedition>` werden nur Seed, Erstellungszeit, gelöste Räume, Fundstücke und Nonogramm-Entwürfe gespeichert. Die zwei Teilnehmer schreiben getrennte Fortschrittsfelder. Für Hinweise steht der bestehende moderierte Partner-Direktchat aus dem Spiel heraus zur Verfügung. Die früheren Solo-Spielstände bleiben in `gameSaves/atlas` erhalten, werden jedoch nicht in die neue Koop-Kampagne umgerechnet. Aktuelle Firebase-Regeln vor der Nutzung veröffentlichen.

## Plattform-Build und Offline-Assets

`npm run build:pages` synchronisiert die Service-Worker-Assetliste aus `index.html` und dem JSON-Manifest für verzögert geladene Spiele und berechnet die Cache-Version aus den tatsächlichen Dateiinhalten. Für statische Veröffentlichungen ohne Cloudflare-Build vor dem Commit `npm run sync:assets` ausführen; `npm run check:assets` prüft die URL-Liste und Dateiexistenz. Vorschaubilder und verzögert geladene Spiele werden beim ersten Online-Abruf zwischengespeichert, nicht beim Installieren der PWA. Ein noch nie geladenes Spiel benötigt zunächst eine Verbindung.

Konflikte bei nicht automatisch zusammenführbaren Spielständen können im neuen Dialog oder später über **Spielstände klären** bearbeitet werden. Die Auswahl wird gegen die aktuelle Cloud-Revision geprüft; bei Änderungen bleibt der Konflikt offen. Die bisherige lokale Backup-Strategie bleibt erhalten.

Die erste Architekturmigration trennt statische Vorschauen, drei CSS-Blöcke und die rechtliche Oberfläche ab. Die große klassische Spiel- und Online-Logik bleibt vorerst als kompatibler Einstiegspunkt erhalten. Die CSP der Hauptseite beschränkt Skriptquellen, lässt jedoch die vorhandenen Inline-Skripte noch zu; die vollständige Entfernung von Inline-JavaScript ist ein separater Migrationsschritt.

**Vertrauensgrenze:** Bestehende clientseitige Online-Statistiken sind keine serverseitig verifizierten Wettkampfergebnisse. Eine serverautorisierte Match- und Ergebnislogik samt Regelmigration ist noch erforderlich, bevor diese Werte als manipulationssicher gelten können.

### Source structure

The main HTML has no executable inline scripts. `app/core-src/` contains ten ordered source components; `npm run build:core` generates the compatible classic `app/core.js` so existing shared globals and declaration hoisting continue to work. The separate online and preview modules are loaded in their existing order. The script CSP no longer permits arbitrary inline JavaScript. Super Bowling, Pulse Circuit, Traffic Control, Precision Parking and the Atlas expedition engine are loaded on demand; shared preview artwork remains available when possible. A not-yet-loaded game may display its icon until opened.

### Heavy game loading

Factory Empire (except the shared save runtime and yard helper), Abyss Protocol, and Garage Republic's driving renderer, scenery, showroom and game entry point are deferred. Garage Republic's shared model, race definitions and cover art remain eager for friend invitation labels and cover generation. Factory Empire and Abyss Protocol use their existing embedded cover artwork until opened. Online invitations load required engines before signalling; room joins await startup. Already fetched assets remain available in the active service-worker cache; an uncached game needs a connection.

Drift Duell and its Race mode, Vier gewinnt, Schiffe versenken and the procedural Fehlersuche renderer are deferred as well. Online Cup invitations preload the deferred Fehlersuche engine before signalling; other direct invitations load their own engines. The shared drawing and save code stays available. The Garage Republic browser test follows the actual eager script tags and ordered lazy manifest rather than the order in which paths appear in the HTML text.

Kristallfeld, Höllenwacht and Solitär now also use separate on-demand engine scripts. Their registration, icons and rules remain in the startup catalog. The browser smoke test opens every deferred group in an isolated browser context with fullscreen disabled in the test harness, checks the exact requested assets and verifies returning to the menu. Unexpected navigation is reported explicitly.

The remaining sports and puzzle engines with independent definitions (17 more groups) are split into `app/games/`, while registrations retain their original order and labels. Online Cup invitations load all eligible deferred engines before signalling, rather than downloading them on each round. The legacy source-extraction test helper reconstructs deferred source at explicit markers; browser tests use the real, unexpanded runtime. Cards with no saved static cover use the existing game icon until a cover is provided.

### Complete catalog lazy loading

All 44 catalogued game groups now have ordered lazy manifests. Shared room lifecycle, account/chat, save runtime, drawing primitives, and preview dependencies are intentionally eager. The local and online entry points resolve engine scripts before creating games; online Cup prepares all eligible engines before connecting. Previously downloaded files are usable offline in the current service-worker cache; an unvisited deferred game needs a connection. Existing game rules have not been changed by this migration.

## Dashboard

The new dashboard lives in `app/dashboard.js` and `app/dashboard.css`; game implementations and Firebase rules are unchanged. Existing menu controls remain wired through their original APIs. All games can be browsed with mode and genre filters regardless of the global play mode. Recent games and personal records use actual existing state; unvisited games show no fabricated progress. Per-game launch settings are device-local and scoped to the current account/guest; applying them temporarily uses the existing game launch options, while the original global preferences remain in local/cloud preference records and are restored when returning to the menu. Local standard-gamepad input is limited to the supported keyboard-based games, while menu navigation supports D-pad/stick and A/B. Direct peer sessions continue to use their existing input implementation.

### Direct WebRTC connection recovery

Established direct matches keep their peer connection during a transient ICE interruption. The host can initiate at most two ICE restart attempts per interruption within a 45-second recovery window, with generation-tagged SDP and ICE candidates. The guest answers the new offer without reinitializing the game. Existing Firebase match permissions are retained. The HUD displays measured ICE candidate-pair RTT where available (not end-to-end video/input latency). Closed peer connections, page reloads, unsupported older clients and independent Firebase room games are not yet supported by this recovery path. No TURN relay is added.

### Central multiplayer lobby entry

The Multiplayer dashboard has a common game selector for existing direct invitations, room games and cooperative expeditions. A validated 20-character room code resolves the room's game identifier through the existing authenticated read rule and then delegates to the original seat reservation and game engine. Existing waiting rooms can share a link containing the room code in the URL fragment. Incoming links prefill the central join form; they do not automatically join or grant access. Room membership, block checks, and existing capacity rules remain authoritative. Public lobby discovery, invitation-only ACLs, and rejoining a running room after reload are not introduced by this change.

### Public waiting-room directory

Room games remain unlisted by default. Hosts can explicitly publish an open waiting room using the in-game toolbar. A separate Firebase `lobbyDirectory/<hostUid>` entry contains only game, room code, current human seat count, free seat count and server timestamp. The rules require a real waiting room owned by that host and validate its seat counts; authenticated queries must be time-bounded and limited to 50 entries. The entry is refreshed every 45 seconds, hidden after 120 seconds without renewal, and removal is requested when unlisting or leaving the waiting room. An offline removal may not be immediate. The ordinary room membership and block rules still decide whether a join is allowed. Unlisted rooms are code-based, not an invitation-only ACL; someone who already knows the code can still request a seat under the existing rules. Publish the updated database rules after emulator validation. Direct matches and Puzzle Atlas remain on their existing friend-based paths.

### Guest rejoin after reload

Mensch ärgere dich nicht and Mau-Mau retain an account-scoped resume ticket in the current tab's session storage. The central Multiplayer page offers an explicit resume action while the ticket is less than ten minutes old. The current room is read using existing member permissions, the same occupied guest seat and host heartbeat are verified, and the original guest action sequence is restored from the maximum of the stored high-water mark and the current action record. Only the normal membership heartbeat is refreshed; no new seat is claimed, and no move is resent by the recovery routine. The original host must still be running the game. Explicit leave and sign-out remove the matching ticket. This is not host migration, cross-device session transfer, or a mechanism for restoring closed games. Other room games and direct matches do not yet support reload recovery.

### Real-time guest recovery

Guest rejoin also supports Nereid and Drift Race. Nereid restores the public round snapshot and obtains the player's existing private state through the existing per-player listener. Drift Race verifies the race roster and packet sequence and resumes rendering the current race. Both keep action counters above the saved/current input high-water mark, and save recovery tickets at most once per second during ordinary snapshots, with a forced refresh on pagehide. A recoverable Drift Race guest no longer explicitly abandons the seat on page reload. Rejoining does not undo actions or elapsed time while absent. Existing host and membership authority remains unchanged.

### Local Pong rendering (direct matches)

Pong negotiates a versioned state-only display after the WebRTC control channel opens. The host remains authoritative and sends nine numeric state values at up to 30 Hz, with reliable initial and periodic keyframes, stale-frame rejection and a bounded interpolation buffer. The guest reuses Pong's existing drawing routine and acknowledges successful rendering before the host suspends its video sender. A renderer failure or stale state requests the original video track again; older clients retain video. The guest does not simulate scoring or collision logic. This is limited to direct Pong matches, not mixed-game cups. The buffer adds a 50 ms presentation delay to smooth packet arrival; this is not input prediction or rollback. Actual bandwidth, latency and browser compatibility require end-to-end testing.

### Shared direct-game state transport

Air Hockey now uses the same negotiated state transport as Pong, with a separate wire message namespace and 14 numeric fields for puck position/velocity, both mallets, scores, serve delay and the latest hit effect. Pong's v1 message names remain compatible. State packets are bounded and validated per game. Both renderers use a short interpolation buffer, hold the old score until the new score's sample time, and avoid interpolating across a reset. Switching between video and local rendering releases captured guest pointers. Failed video restoration is retried while the connection remains healthy. These are direct-match features; mixed-game cups still use their original transport. Measured end-to-end bandwidth and responsiveness on two physical devices remain unverified.

### Basketball and foosball state rendering

Direct Basketball and Tischkicker matches use the negotiated shared state transport. Basketball sends 38 numeric fields (ball position and height, ownership, scores, game/shot clocks, player movement and shot-meter state, and bounded notice identifiers). Foosball sends 16 fields (ball, score, phase, timer and team rod movement/kick state). Remote instances reuse the normal renderer with CPU/solo display disabled; they never run game simulation or result recording. Ownership and phase changes are discrete; continuous fields are interpolated. Held sports touch actions are cancelled before a renderer switch, rather than released as shots. The transport remains compatible with video-only clients and does not change mixed-game cups. Simulated state tests cover 40 seconds per engine; physical-device rendering, bandwidth and latency measurements are still pending.

### Penalty shootout and volleyball state rendering

Direct Elfmeterschießen and Volleyball matches share the negotiated local rendering transport. The penalty adapter sends 30 numeric fields for the ball, goalkeeper, current phase, shot meter, attempts, recent results and bounded status identifiers. Volleyball sends 13 fields for the ball, rotation, players, scores and serve state. Remote renderers do not run the physics or record results. Turn, score, serve and goalkeeper dive changes remain discrete. On a renderer switch a pending penalty gesture is cancelled rather than fired. Both games retain the original video fallback; mixed-game cups are unchanged. Simulation and adapter regression tests cover the actual engines, but end-to-end rendering and bandwidth measurements are still pending.

### Adaptive state presentation and Tug of War

Direct Tug of War matches now share the state transport (nine numeric fields for rope position, bonus window, round result and player animation). All seven migrated direct-match games use an adaptive presentation buffer rather than a fixed 50 ms delay. It estimates packet arrival variation with sequence-gap compensation and an observed cadence, targets 35–150 ms of buffering, increases the delay faster than it decreases it, and prevents presentation time from moving backwards within a round. A new round or an interruption exceeding 500 ms resets the estimator. The receive buffer remains bounded at 16 snapshots. This is smoothing for network jitter, not client-side prediction or server rewind. Automated transport tests cover steady and irregular delivery; real-device latency and bandwidth remain unmeasured.

### Local Pong input prediction

The guest's own paddle now responds locally to keyboard and pointer input before the next host snapshot. The presentation-only prediction uses measured RTT where available, the adaptive display buffer, and a bounded projection (at most 100 ms and 65 canvas units away from the latest authoritative paddle position). It reconciles smoothly to incoming states and disables prediction during countdowns, overlays, disconnections, and snapshots older than 250 ms. Only the displayed guest paddle changes: the host still determines collisions, ball movement, scores and game results. Keyboard aliases are tracked independently to prevent releasing a direction while another equivalent key remains held. This is not acknowledged input replay or rollback, and a predicted paddle may temporarily differ from its true collision position. The other six migrated games still use adaptive interpolation only. Real-device responsiveness remains unmeasured.

### Air Hockey and Volleyball input prediction

Air Hockey predicts only the guest's own mallet, capped at 65 canvas units of Euclidean displacement from the latest host snapshot and constrained to the guest's half. Volleyball predicts only horizontal movement, capped at 35 canvas units, with the original touch priority; vertical jumping stays host-authoritative because the existing snapshot has no vertical velocity. All three prediction-enabled games suppress prediction across score changes, stale snapshots, overlays and connection interruptions. Physical key aliases are tracked separately and released on focus loss. No predicted positions change the host's ball physics, collision decisions or scores. Twenty shared transport/prediction regression tests passed in the isolated simulation; full CI and actual device tests remain pending.

### Invitation-only lobbies, connection diagnostics and local match history

Room hosts can select `Zugang: nur Einladung`. Firebase requires an unexpired invitation from the actual host before a new guest can look up the game identifier or claim a seat. Existing players retain their normal membership rights. Invitation-only rooms cannot be publicly advertised; the public entry must be removed before changing access. The public directory still requires authentication, a timestamp-indexed start bound and a maximum of 50 results; the client filters the last two minutes. Previously public metadata may remain queryable until removed by expiry cleanup. Deploy both identical database rule files only after successful emulator validation.

Firebase room games show Firebase connection state and the last confirmed room heartbeat response time; this is not WebRTC ping. Direct matches retain measured ICE RTT and expose sampled RTT variation, adaptive presentation buffer and skipped state sequence numbers in the status tooltip (the sequence gap count is not actual packet loss). No additional periodic heartbeat writes are introduced.

The Multiplayer page now stores up to 40 completed direct-match results per account on the current browser using IndexedDB, plus at most five replays of validated public rendering state for the seven state-transport games. Replays record at most the first five minutes at approximately 10 Hz; guest replays reflect received states and may omit missing frames. Playback is read-only and does not simulate or record a new result. No video or chat is stored, and the local history can be cleared explicitly. These are local records, not server-verified competitive results or cross-device cloud saves. Spectator mode, multi-friend tournament brackets, full host migration and remaining room-game reload recovery are not included yet. No further prediction or rollback changes are made.


### Lokaler Speicher (IndexedDB)

Die App lädt `app/storage.js` vor dem eigentlichen Spielcode. Die zentralen Spielfortschritte, Pulse-Circuit-Entwürfe, Quiz-Sitzungen, Factory-Empire-Spielstände und Robot-Forge-Lokaldaten werden im IndexedDB-Speicher `play2gether-storage-v1` verwaltet. Vorhandene native IndexedDB-Sicherungen von Factory Empire und Robot Forge bleiben lesbar. Firebase-Anmeldung und kleine Einstellungen bleiben getrennt. Bestehende localStorage-Daten werden erst nach erfolgreichem atomarem IndexedDB-Commit entfernt. Abweichende Altstände bzw. konkurrierende Tab-Schreibvorgänge werden im Store `archive` erhalten und können über die Spielstandverwaltung lokal exportiert werden. Bei nicht verfügbarem IndexedDB vor der ersten Migration bleibt der bisherige Speicher aktiv; nach einer Migration wird bei einem Datenbankfehler nicht mit einem leeren Spielstand gestartet. Neue Schreibvorgänge werden asynchron bestätigt; ein fehlgeschlagener Schreibvorgang wird angezeigt und erneut versucht. Ein erzwungenes Schließen vor Abschluss einer Speicherung kann wie bei jeder asynchronen Speicherung noch nicht bestätigte Änderungen verlieren. Firebase-Regeln und Cloud-Speicherformat bleiben unverändert.

## Werwolf online (0.38)

Werwolf runs in the game library. Solo games are local; private online rooms use the Cloudflare Pages `/api/werwolf/*` worker and the existing server-only `PLAY2GETHER_FIREBASE_SERVICE_ACCOUNT` binding. The GitHub Pages frontend calls the same HTTPS API at `https://2-player-games.pages.dev`. The endpoint must be deployed and its config health check must pass before online play works. No Firebase admin credential is sent to browsers. The private `werwolfServerV1` database namespace is denied to ordinary Firebase clients by the existing root rules. The backend verifies account identity, requires mutual friendship with the host for joining, checks blocks at join time, and returns only a viewer-specific projection. Room codes alone do not authorize actions. ETag compare-and-swap protects concurrent mutations. Rooms without active players expire from access after 24 hours; online room listing and reconnection are account-scoped. The source and committed worker both contain the route. Run `node tests/werwolf/worker.test.mjs` for a complete simulated account match, and verify the deployed endpoint `/api/werwolf/config` and a real private group before treating the online deployment as verified.
