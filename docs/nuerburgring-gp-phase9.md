# Nürburgring GP – Phase 9: continuous vertical geometry and DGM1 import preparation

The 27 reference-based anchors and 55 m range are retained; **no surveyed heights have been retrieved in this phase**. The interpolation is now a periodic monotone cubic Hermite curve with nonuniform knot spacing. It preserves extrema, permits nonzero slopes at intermediate knots, and uses the same analytic gradient for the simulated GP's acceleration. The terrain next to the road uses the interpolated projection on the centreline segment, not a stepped nearest-sample height. Network simulation version increases from 13 to 14 to reject mismatched physics clients.

## Measured-data workflow (not yet executed)
Source: https://hoehendaten.de/api-gpxrequest.html ; attribution list: https://hoehendaten.de/index.html (Rheinland-Pfalz DGM1, © GeoBasis-DE / LVermGeoRP (2025), Datenlizenz Deutschland – Namensnennung 2.0). The API supports a bulk POST of a GPX file. The current tool environment cannot execute that POST; no data from the service have been stored or claimed.

Run from repository root with Node 20+:
- `node scripts/garage-republic-gp-dgm.mjs --export > gp-samples.gpx` exports 430 named positions using the original geographic centreline's coordinate transform, undoing the game normalization.
- `node scripts/garage-republic-gp-dgm.mjs --fetch > gp-dgm-proposal.json` performs one explicit bulk request and writes a reviewable proposal.
- `node scripts/garage-republic-gp-dgm.mjs --response api-response.json` validates an already downloaded API response instead.

No automatic changes to game files: proposal records raw elevations, attribution, datum, a periodic relative height profile and sanity warnings. Check road-centre accuracy, bridge artefacts, relative grade, terrain foundations, lap times and visual appearance before replacing the estimated profile. DGM measures bare ground, not bridges or exact camber; metre-resolution terrain is not automatically a surveyed racing surface.

Next: obtain and validate actual DGM samples, update provenance and regression expectations, adjust the surroundings and complete actual browser testing.
