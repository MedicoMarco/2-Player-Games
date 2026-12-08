# Nürburgring GP – Phase 8: renderer reliability and visibility
- Fixed the inherited screen-space crest rejection for the geographic course; GP ribbon sections are projected and depth-sorted rather than skipped based on an arbitrary vertical screen gradient.
- Cached per-frame geographic cross-sections, including headings and widths, rather than recalculating the geographic spline for every offset/pole/detail at the same chainage.
- Added a cached 96 m spatial index for terrain, ground, bridge and background-road chunks; query has the same conservative bounding-box inclusion as a full scan.
- Added a low-detail full-lap world-space road ribbon, independently culled by camera, with wrap-aware exclusion of the existing near-field road. The rest of the circuit is no longer represented solely by grass.
- Reduced excessive distance-dependent asphalt speckle and culled off-screen speckle; restored a checkered timing mark, clipped all grid markings to the fine asphalt ribbon.
- Scope: renderer only. No race physics, progression, saves, course centreline or network changes. Canvas painter ordering and distant terrain approximations remain limitations. The tests use a mock canvas; actual visual output and FPS are not established by those tests.
