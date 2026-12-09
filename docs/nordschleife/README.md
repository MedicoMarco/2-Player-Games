# Nordschleife — phase 1 (planar reference only)

Target: the standalone, full clockwise 20,832 m Nordschleife with T13 start/finish. Retain the already playable GP circuit and represent the physical GP connections in the landscape. The 25,378 m 24-hour layout is a separate configuration, not the standalone lap.

## Checked source
- Official length/start line: https://nuerburgring.de/info/nuerburgring/records
- Raw source: centerline-osm.csv; 4,144 samples, nominal 5 m spacing, including a closing segment of about 3.5 m. Polygonal length approximately 20,717.05 m (0.55% below the official nominal distance). Upstream declares planar, Gaussian-smoothed data; no elevation. Source start registration and road boundaries are NOT verified.
- Data © OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright. Upstream: https://github.com/pfyhr/kerbhopping/blob/main/tracks/nordschleife.csv (blob 9b810cb73ab14e6020859d451fc97bb5736cddc9).
- Terrain/orthophoto acquisition: https://lvermgeo.rlp.de/geodaten-geoshop/open-data/ (DGM1 1 m, DOP20 20 cm; retain actual acquisition date, attribution and licence). These raster files have NOT been downloaded or sampled.

## Generate and check the reference
Run from the repository root:
```sh
node tools/prepare-nordschleife.mjs docs/nordschleife/centerline-osm.csv nordschleife-reference.json
node --test tools/prepare-nordschleife.test.mjs
```
This produces a metric, closed planar reference without arbitrarily scaling coordinates to force the nominal distance. Survey validation additionally accepts an optional JSON file containing source, license, referenceSampleCount, referenceLengthM, t13ChainageM and samples: [chainage, absolute elevation, left half-width, right half-width, crossfall ratio] for each point. Passing this plausibility gate does not independently verify survey quality.

## Remaining game work — not implemented yet
1. Acquire georeferenced source centerline and asphalt edges, establish a common metre-based coordinate system and register T13. Reconcile planimetric versus 3D chainage and independently check curve radii against imagery. Survey both asphalt edges, not only nominal track width. Use dense sampling at tight curves and crest/sag transitions.
2. Sample DGM1 and separate bridge decks from bare-earth terrain; verify with orthophotos and other licensed evidence. Add continuous elevation, crossfall, local surface undulations and both banked concrete carousels. Small surface irregularities below terrain-grid resolution require separately measured data; do not invent them and call them surveyed.
3. Audit sections in lap order: T13, Hatzenbach/Hocheichen, Quiddelbacher Höhe/Flugplatz, Schwedenkreuz/Aremberg, Fuchsröhre/Adenauer Forst, Metzgesfeld/Kallenhard, Wehrseifen/Breidscheid, Ex-Mühle/Bergwerk, Kesselchen/Klostertal, Caracciola-Karussell, Hohe Acht/Wippermann, Eschbach/Brünnchen, Eiskurve/Pflanzgarten, Schwalbenschwanz/Kleines Karussell, Galgenkopf/Döttinger Höhe, Antoniusbuche/Tiergarten/Hohenrain. Independently validate the crest, dips, banked geometry and object placement in each.
4. Build world-registered forest boundaries, clearings, terrain, roads, bridges, fencing, guardrails, kerbs, grandstands, marshal buildings, access areas, buildings and GP approach from licensed geodata and imagery. Avoid recycling GP-distance-based furniture and runoff zones onto the Nordschleife. Preserve GP geometry and save IDs.
5. Integrate with race/model/road renderer only after the data is ready: separate track type and scene, asymmetric road widths, track-relative and world-space terrain, mesh/road occlusion, road elevation and collision consistency, bounded per-frame rendering. Include offline and online sprint/time, career progression and saved-game compatibility. Verify whole-lap tests and actual driving views on desktop/mobile before claiming playable or accurately reproduced.

No runtime course is registered by this phase. The GP renderer contains GP-specific scenery; inserting the planar reference into its course list would incorrectly reuse that scenery and omit the real elevations. Do not label this reference a 1:1 recreation.
