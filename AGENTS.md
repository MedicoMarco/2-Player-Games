# Repository instructions

For every player-visible change, append a short German release note with a new immutable ID to `updates.js` in the same commit. Preserve all prior IDs and entries. Run `node updates.test.cjs`. Increase the service-worker cache version when app assets change. Do not expose secrets, private data, or internal-only changes in player-facing notes.

For Pulse Circuit campaign upgrades, follow `pulse-circuit/LEVEL_DESIGN_GUIDE.md` as the persistent level-building and progression policy. Preserve old revisions, certify new ones, and distinguish automated checks from manual playtests.

The main app is split into ordered classic source files under `app/core-src/`; edit those files instead of generated `app/core.js`. Run `npm run build:core` and `npm run sync:assets` before committing source changes. Online logic lives in `app/online.js`; update regression tests against `scripts/app-source.cjs` when they need source extraction.
