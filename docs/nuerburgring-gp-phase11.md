# Nürburgring GP – Phase 11: rendering efficiency
- Cached face subsets by detail level; no repeated iteration over thousands of hidden seat/tyre details.
- Simplified distant grandstand terrace surfaces (four bands), retaining foundation, rear walls and original roofs, with all original near detail preserved.
- Terrain 4×4 block proxies use the same boundary vertices as the original mesh, only for uniform cover, low interpolation error (≤1.1 m at source vertices) and away from the racing corridor, building footprints, parking and road infrastructure. Select one level for each block and keep close terrain unchanged. Shared terrain vertices projected once per frame.
- Subpixel decorative architecture faces rejected. No changes to race physics, progression, saves, track geometry or online state.
- Mock canvas comparison measures drawing commands, not browser frame time or FPS. Real-browser QA and measured terrain import are still outstanding.
