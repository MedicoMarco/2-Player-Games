# Nürburgring GP – Phase 5: connected ground and venue infrastructure

References: [NLS participant guide 2026, overview map p. 14 and paddock p. 15](https://teilnehmer.vln.de/download.php?file=teilnehmer%2FSonstiges%2FGuidelines+2026.pdf), [ADAC fan guide 2026, map p. 45](https://www.adac-nordrhein.de/wp-content/uploads/sites/49/2026/04/Umbruch_24h-Rennen-Fanguide_08-05-2026_A6_RZ_ENGLISCH.pdf). Original hand-authored approximations in local game coordinates. No source map imagery or textures copied. Not a real-world navigation map. B258 crossing locations are adjusted to the game corridor and grandstand placement; surrounding road and lot shapes are illustrative rather than surveyed.

- Connected 24 m terrain mesh, interpolated from the existing GP elevation anchors with smooth regional hills and graded building/parking foundations.
- Separate asphalt strips for main road, perimeter and infield service roads. Two crossings of the race corridor are represented by a raised bridge deck, with parapets, underside and supports outside the racing lanes.
- Eleven reference-inspired parking areas, marked spaces and original low-poly parked vehicles.
- Cached static geometry, frustum culling, distance LOD and near-plane clipping. The existing detailed race ribbon and vehicle physics remain unchanged.
- Limitations: terrain is not based on DGM/LiDAR; building foundations and surrounding grades are approximate; vegetation, detailed footpaths, exact footprints and manual browser visual testing remain to do.
