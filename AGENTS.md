# Repository instructions

For every player-visible change, append a short German release note with a new immutable ID to `updates.js` in the same commit. Preserve all prior IDs and entries. Run `node updates.test.cjs`. Increase the service-worker cache version when app assets change. Do not expose secrets, private data, or internal-only changes in player-facing notes.
