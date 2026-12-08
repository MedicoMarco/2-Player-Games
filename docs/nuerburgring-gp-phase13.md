# Nürburgring GP – Phase 13: repeatable real-browser verification

All Garage Republic HTML and service worker asset URL versions were aligned to v15, and the PWA cache generation increased to 185. This avoids stale script versions on different devices. No changes to player saves or race simulation.

The new Chromium test loads the actual repository scripts in their production order and real game stylesheet, without contacting Firebase or touching real user accounts. It captures 90 camera/section/preset combinations and exercises the actual graphics setting on desktop and a mobile viewport, checking backing resolution, visible canvas, save callback and network-frame stability. Screenshots and JSON diagnostics are uploaded as a GitHub Actions artifact even if a test fails. Software rendering timings are diagnostic only. Local command: install Playwright 1.56.1 and Chromium (see workflow), then run `node scripts/garage-republic-browser.test.mjs`.

The test code is syntax checked; a workflow run is needed to establish actual browser success. Visual inspection of screenshots and surveyed elevation import remain outstanding.
