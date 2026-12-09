# Nordschleife — development reference and review

Target: the standalone, full clockwise 20,832 m Nordschleife with T13 start/finish. Retain the already playable GP circuit and represent the physical GP connections in the landscape. The 25,378 m 24-hour layout is a separate configuration, not the standalone lap.

## Checked source
- Official length/start line: https://nuerburgring.de/info/nuerburgring/records
- Raw source: centerline-osm.csv; 4,144 samples, nominal 5 m spacing, including a closing segment of about 3.5 m. Polygonal length approximately 20,717.05 m (0.55% below the official nominal distance). Upstream declares planar, Gaussian-smoothed data; no elevation. Source start registration and road boundaries are NOT verified.
- Data © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright. Upstream: https://github.com/pfyhr/kerbhopping/blob/main/tracks/nordschleife.csv (blob 9b810cb73ab14e6020859d451fc97bb5736cddc9).
- Terrain/orthophoto acquisition: https://lvermgeo.rlp.de/geodaten-geoshop/open-data/ (DGM1 1 m, DOP20 20 cm; retain actual acquisition date, attribution and licence). The development build now uses sampled DGM1 and registered DOP20 imagery; the initial reference below remains planar.

## Generate and check the reference
Run from the repository root:
```sh
node tools/prepare-nordschleife.mjs docs/nordschleife/centerline-osm.csv nordschleife-reference.json
node --test tools/prepare-nordschleife.test.mjs
```
This produces a metric, closed planar reference without arbitrarily scaling coordinates to force the nominal distance. Survey validation additionally accepts an optional JSON file containing source, license, referenceSampleCount, referenceLengthM, t13ChainageM and samples: [chainage, absolute elevation, left half-width, right half-width, crossfall ratio] for each point. Passing this plausibility gate does not independently verify survey quality.

## Original development checklist (historical)
1. Acquire georeferenced source centerline and asphalt edges, establish a common metre-based coordinate system and register T13. Reconcile planimetric versus 3D chainage and independently check curve radii against imagery. Survey both asphalt edges, not only nominal track width. Use dense sampling at tight curves and crest/sag transitions.
2. Sample DGM1 and separate bridge decks from bare-earth terrain; verify with orthophotos and other licensed evidence. Add continuous elevation, crossfall, local surface undulations and both banked concrete carousels. Small surface irregularities below terrain-grid resolution require separately measured data; do not invent them and call them surveyed.
3. Audit sections in lap order: T13, Hatzenbach/Hocheichen, Quiddelbacher Höhe/Flugplatz, Schwedenkreuz/Aremberg, Fuchsröhre/Adenauer Forst, Metzgesfeld/Kallenhard, Wehrseifen/Breidscheid, Ex-Mühle/Bergwerk, Kesselchen/Klostertal, Caracciola-Karussell, Hohe Acht/Wippermann, Eschbach/Brünnchen, Eiskurve/Pflanzgarten, Schwalbenschwanz/Kleines Karussell, Galgenkopf/Döttinger Höhe, Antoniusbuche/Tiergarten/Hohenrain. Independently validate the crest, dips, banked geometry and object placement in each.
4. Build world-registered forest boundaries, clearings, terrain, roads, bridges, fencing, guardrails, kerbs, grandstands, marshal buildings, access areas, buildings and GP approach from licensed geodata and imagery. Avoid recycling GP-distance-based furniture and runoff zones onto the Nordschleife. Preserve GP geometry and save IDs.
5. Integrate with race/model/road renderer only after the data is ready: separate track type and scene, asymmetric road widths, track-relative and world-space terrain, mesh/road occlusion, road elevation and collision consistency, bounded per-frame rendering. Include offline and online sprint/time, career progression and saved-game compatibility. Verify whole-lap tests and actual driving views on desktop/mobile before claiming playable or accurately reproduced.

The initial planar reference alone is not playable. The separate Nordschleife development package now provides the playable 3D route and a gated career finale without renumbering existing courses.

## Current evidence and limitations

- 10,392 unique candidate road profiles; 208 consecutive 100 m audit windows; 31 mapped named areas. The audit flags 5,647 fallback widths, 7,331 source-review profiles, 438 width transitions, 112 grade transitions and 13 crossfall transitions. These flags overlap and are not counts of confirmed defects.
- DGM1 supplies bare-earth elevation, not independently surveyed asphalt. The full-route detail stage added 222 candidate profiles, retaining the seven existing anchors and both Karussell reconstructions. The maximum added deviation is 0.105 m.
- Successful 3D review run 48398497730 generated all 30 mapped bridge candidates. The T13 refinement reconstructs two adjacent pit decks; official DOM1 upper-surface profiles support the final overpass. Width, underside thickness and individual appearance remain approximate. Three provisional tunnel models including approaches were installed after successful browser and portal-contact tests. Six interiors were generated, but all sixteen mapped tunnel sections lack independently verified vertical alignment. Four previously generated kerb candidates have illustrative 4 cm relief, not surveyed kerb heights; three additional visually annotated stretches are awaiting build verification.
- The centerline consistency report compares differently processed planar sources with shared OSM ancestry, using rigid registration without rescaling. It cannot certify absolute location or curvature accuracy.
- The current published package is identified by `new-games/nordschleife-development/release.json`. Only successful browser-tested packages are installed by the site-assets workflow. The live deployment and device FPS require separate verification.
- The review report distinguishes geometry consistency from survey verification. No 1:1 claim is justified; individual visual checks and multiplayer remain open.

## Release acceptance — current verified baseline

The verified published baseline is 3D review run 48407821578, containing all 30 bridge candidates, three provisional tunnel models, nine clipped approach-road objects and the enabled career and duel protocols. The installed package is tracked separately in release.json. Development geometry is still provisional. Do not equate functional acceptance with a surveyed 1:1 reconstruction.

The existing 33-item project checklist has 28 functionally completed items in the successful build, including the bridge reconstruction. Publication remains a separate acceptance gate. In addition to the previously accepted 23 items, the following are accepted within the current scope:

- Performance: tested high/balanced/low graphics, distant vegetation LOD, and terrain look-ahead; no device-specific FPS guarantee. The browser test for run 48388253904 reported 209316 versus 194220 rendered triangles at the tested viewpoint.
- Scenery: 33 mapped small objects, distinct illustrative broadleaf and conifer crowns, registered ground textures, mapped building footprints; no claim of exact individual object appearances.
- Road surface: all 10392 unique profiles examined, 222 extra detail profiles, original anchors retained; no claim of measured micro-bumps.
- Automated geometry review: 208 audit windows and 31 named areas covered; no claim that each curve was independently surveyed.

Five remaining work items (do not create additional work streams until these are resolved):

1. Multiplayer: automated two-client browser evidence exists; verify the installed package and an actual separate-device peer connection. No career money or rankings.
2. Widths: T13 local revision tested; fallback/estimated profiles elsewhere remain. Independent width measurements are missing.
3. Kerbs: four visually reviewed candidate areas implemented; the remaining route and actual kerb dimensions are unresolved.
4. Tunnels: three provisional models installed; three more interiors pass the mesh check but not the approach-opening check. Seven mapped sections cross the racing route. Independent vertical evidence is unavailable; repeated ramp variants did not increase the accepted count. Park further speculative tunnel geometry until new evidence is available.
5. Final reality comparison: reference consistency checked, but OSM-derived references share ancestry and do not independently establish absolute accuracy.

Prioritize the road envelope, visually evidenced kerbs and full-lap gameplay regression before spending further effort on off-track tunnels. Report counts for each remaining task independently; 28/33 is a coarse functional checklist, not a measured percentage of real-world fidelity. Do not silently relax the original 1:1 target or treat provisional estimates as surveyed geometry.

For a playable release, items 2–4 may be explicitly accepted as provisional limitations, not mislabeled as exact geometry. Full 1:1 acceptance requires independent surveyed road and structure data and visual review. Stop expanding unrelated features. A pending CI run is not completed work, and a published repository package is not proof of live deployment.
