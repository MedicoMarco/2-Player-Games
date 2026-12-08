# Nürburgring GP – Phase 6: Eifel vegetation and skyline

Reference images: [Hocheifel tourism GP aerial panorama](https://www.hocheifel-nuerburgring.de/pois/grand-prix-strecke), [aerial panorama near the Dunlop hairpin](https://www.memo-media.de/special/eventlocation-special/Nuerburgring_gruene_Hoelle-1959.html), [Wikimedia aerial view](https://commons.wikimedia.org/wiki/File:N%C3%BCrburgring_111x.jpg). The broad woodland/open-meadow distribution is interpreted manually from these views, not imported GIS data. Original code-generated artwork only, no copied photo textures.

- 12 irregular woodland polygons and six open meadow polygons. Dense forest around the southern loop, mixed tree groups along slopes and open infield/venue grounds.
- Stable seeded world-coordinate tree placement, separate conifers, deciduous trees and low scrub, varied dimensions and eight forms, cached near/far sprites.
- Plant roots follow actual rendered ground triangles (or the fine race ribbon near the roadside). Exclusion zones include race barriers, pit lane, building footprints, parking and service roads.
- Local woodland terrain tones and a separate continuous yaw-indexed Eifel skyline replace the fictional city silhouettes.
- A 64 m spatial grid, viewport culling, two sprite LODs and deterministic far thinning limit rendering costs. Actual browser frame rate not measured.
- Terrain, road and vegetation positions remain approximations rather than a surveyed digital twin. No change to physics, saves, online protocol or race layout. Remaining: detailed course furniture and terrain accuracy, visual testing/optimisation.
