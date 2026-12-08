# Nürburgring GP – phase 1: geographical track foundation

## Data and scope
- Configuration: full clockwise Grand Prix circuit, including AMG/Mercedes Arena and chicane, nominal 5,148 m. This is not the sprint course or Nordschleife.
- Geographic source: https://github.com/bacinger/f1-circuits/blob/master/circuits/de-1927.geojson (MIT, copyright 2019–2025 Tomislav Bacinger). Original data is retained in nuerburgring-gp-source.geojson; license in licenses/bacinger-f1-circuits-MIT.txt. Origin 6.947632, 50.335537 (longitude, latitude). Local tangent approximation in metres (east / north), then smooth chord-weighted interpolation and normalization to 5,148 m.
- Original polygonal length ~5136.59 m. Not a surveyed race surface. The rounded centreline can differ from actual racing asphalt by several metres. Start position is the source origin, not independently surveyed.
- Height profile is an authored approximation: 55 m range, high near start/finish, low at Dunlop, descent to turn 7, climb through Schumacher-S. Width anchors are provisional, reflecting published width ranges, not measured left/right boundaries. No verified DGM or lidar samples obtained yet. The height interpolation is continuous and periodic.
- Published reference: https://www.sporttimeracing.com/de/race-track-germany/n%C3%BCrburgring (5,148 m, track width 10–25 m, pit lane 381.4 × 16 m, selected elevations). https://overcut.gg/de/tracks/nurburgring (55.5 m measured relief, approximate track widths). https://www.silverarrows.net/news/eifel-gp-preview-mercedes-excited-to-go-back-to-the-nurburgring/ (high start/finish, low T7). Corner grouping follows conventional 15-turn F1 numbering; different sources count 16 or 17 turns. Distances below are approximate chainages from source vertices, not official timing lines.

## Reference markers
| Turn | Section | Approximate distance |
|---|---|---:|
| 1 | Haug-Haken | 654 m |
| 2 | AMG Arena – Eingang | 799 m |
| 3 | AMG Arena – Links | 1088 m |
| 4 | AMG Arena – Ausgang | 1211 m |
| 5 | Ford-Kurve – Links | 1700 m |
| 6 | Ford-Kurve – Rechts | 1868 m |
| 7 | Dunlop-Kehre | 2494 m |
| 8 | Michael-Schumacher-S – Links | 2872 m |
| 9 | Michael-Schumacher-S – Rechts | 3001 m |
| 10 | Ravenol-Kurve | 3435 m |
| 11 | Bit-Kurve | 3636 m |
| 12 | ADVAN-Bogen | 4076 m |
| 13 | NGK-Schikane – Links | 4532 m |
| 14 | NGK-Schikane – Rechts | 4583 m |
| 15 | Coca-Cola-Kurve | 4883 m |

## Landscape reference checklist – NOT implemented in this phase
Study satellite imagery and licensed mapping before placing actual objects. The source map is at https://commons.wikimedia.org/wiki/File:N%C3%BCrburgring-Grand-Prix.png and overview https://www.racingcircuits.info/europe/germany/nurburgring.html. Use real footprints and elevations rather than repeated scenery. In order around the track: start/finish and pit building/pit lane, start tower and grandstands; turn 1 runoff and AMG Arena with grandstands; exit of arena and B258 crossing context; Ford curves, sprint connector, grass and runoff; downhill to Dunlop with surrounding open slope and grandstands; Schumacher-S uphill and Müllenbach connector; Ravenol/Bit region, access roads and verge; long back straight and grandstands; NGK chicane and final Coca-Cola corner, Nordschleife connection and paddock. Additional landmarks to verify: ring boulevard, media centre, medical centre, control tower, parking zones, service roads, forest boundaries, fences, tyre barriers, gravel traps, curbs, brake boards, pit entry and exit. Existing phase-1 renderer deliberately omits fictional randomly generated stands and scenery on this circuit. Landscape will require a subsequent implementation and visual QA pass.

## Gameplay
Ninth standard career event (following Metropolis GP), selectable in online sprint and time duel after career unlock. Existing 8 event IDs and save version unchanged. The drag variant remains a separate fictional straight; no claim it exists at the real track. No external runtime data requests. No official marks or copied game assets.
