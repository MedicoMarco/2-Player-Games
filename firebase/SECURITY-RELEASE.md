# Security hardening – release gate

## Guarantees and limits
- Production game code and campaign levels are static GitHub/Cloudflare assets, not writable through player accounts. Restrict deployment credentials to maintainers. Public source visibility is not write permission.
- Owner-only user writes and default-deny database access are preserved. Own profile/name deletion now requires authentication within five minutes. Client deletion checks the atomic profile/name operation before deleting Auth.
- Community levels are owner-writable; deletion by non-owners requires a separate operator-controlled `operations/levelModerators/<uid> = true`. Chat moderators no longer inherit this privilege. Never grant this role to ordinary players.
- Client-generated stats and host-authoritative game snapshots are not trustworthy competitive results. Do not treat them as verified scores. Server-authoritative simulation/validation is a separate migration.
- Keep existing large save compatibility; quotas and per-account aggregate limits require backend enforcement. Client-only limits are insufficient.

## Before public release (operator actions)
1. Require green Firebase security rules workflow. Verify two existing test accounts can login, save, publish, unpublish and delete their own account on a staging database. Test legacy cached clients and registration. Deploy updated frontend before rules; then publish the **matching** rules from firebase/database.rules.json in Firebase console and confirm active rules. Do not assume GitHub updates deploy RTDB rules.
2. Enable Firebase App Check with reCAPTCHA Enterprise for the web app, register approved domains, integrate SDK and monitor legitimate traffic before enforcement. Enable Auth password policy for new accounts (12+ characters), abuse prevention, restricted authorized domains and enumeration protection where available. Existing accounts must remain able to sign in until a migration. Synthetic emails do not support email password recovery; plan a verified recovery method.
3. Enable Firebase/Cloud billing and usage alerts, operational quotas where available, and incident shutdown procedures. Alerts alone are not a hard spending cap. Preserve Factory Empire saves until per-account storage migration and backup/restore have been tested.
4. Protect main in GitHub settings with required review/checks (where available), block force pushes/deletion, restrict Actions permissions, require 2FA/passkeys for maintainer accounts, rotate any exposed credentials and audit Git history. Restrict Cloudflare deployments, IAM/service accounts and secret access. Never put private credentials in client files.
5. Review user-generated HTML rendering and test XSS, audit headers on actual hosting, stage a CSP before enforcing. Add moderation retention/deletion, account recovery and abuse reporting processes. Review privacy notice, operator identity and age-appropriate community safeguards. 
6. Add server-authoritative game validation, aggregate request/write quotas and a recovery/backup plan before wider release. Account deletion currently has browser cleanup limitations; deploying and migrating to the authenticated deletion function needs a separate tested rollout.
7. For public access begin with invite-only testers, then widen access after regression and abuse tests pass. No guarantee of full security without independent review and deployed-environment tests.

## Additional browser boundary
Direct WebRTC host overlay markup is reconstructed using an allowlist of inert HTML elements, presentation styles and game actions. Remote scripts, URLs, embedded content and arbitrary attributes are rejected. Cloudflare Pages static responses have baseline security headers via `_headers`; verify effective headers on the deployed host (GitHub Pages does not consume this configuration). A full script CSP and comprehensive XSS review remain separate tasks.

Direct-peer result packets now require a live session tied to the active account and an allowed result value. Repeated results are ignored until the guest explicitly requests another round and the next round starts. This prevents unsolicited repeated writes, not a dishonest host from reporting a false single result. Server-authoritative results remain necessary for competitive trust.

## Confirmed-result migration

The new direct 1-v-1 statistics use server-written receipts in `confirmedResults/<uid>`; the old `users/<uid>/stats` fields are immutable under the updated rules. The player explicitly confirms the outcome in a locally created dialog. Both reports must agree. This is not a replay or authoritative gameplay proof. Staging and deployment of `confirmMatchResult` and `expireConfirmedMatches` is required. Check result confirmation and rejection, match teardown, rematches, retry idempotency, expired matches and atomic deletion with two accounts. Do not deploy new rules alone with old cached clients. Existing local and cloud high scores are still client reported.

Vier gewinnt additionally requires two matching complete move transcripts that independently replay to the declared outcome. This validates game rules, not whether two colluding clients actually played the match.
