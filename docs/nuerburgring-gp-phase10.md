# Nürburgring GP – Phase 10: daylight and material depth
- Shared GP daylight palette: cached, quantized distance haze for geometry; opacity of translucent decals preserved. Bounded normal-axis lighting for building and furniture faces, avoiding inconsistent source winding. Roofs and façades now have more separation.
- Asphalt has subtle stable patches rather than strong alternating road bands; matching haze for the road edges, curbs, gravel, infrastructure and nearby geometry. Generic horizon overlays suppressed for the GP.
- Grounded building-footprint shadows and tree-crown shadows projected onto the actual approximated terrain. These are artistic daylight approximations, not ray-traced shadows or verified real lighting. Fine road ribbon still draws over ground shadows.
- Cached distance-tinted tree sprites preserve transparency, with a corrected trunk baseline. No new external textures or dependencies.
- No changes to layout, physics, career or online protocol. Real measured elevations, visual quality and frame rate on a real browser still need verification.
