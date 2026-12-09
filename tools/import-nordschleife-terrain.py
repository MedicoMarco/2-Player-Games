"""Build an offline terrain reference for the Nordschleife game asset.

Requires Python 3.11+, numpy, pyproj, rasterio, requests.
This produces bare-earth samples, NOT certified asphalt elevation or road widths.
"""
import argparse
import hashlib
import json
import math
import re
from pathlib import Path
from urllib.parse import urljoin

import numpy as np
import requests
import rasterio
from pyproj import CRS as PyCRS, Transformer

GEOMETRY = "https://racetrackatlas.com/assets/circuits/geometry.json"
TILES = "https://geobasis-rlp.de/data/dgm1/current/tif/"
LAYOUT = "nuerburgring-nordschleife"
# Approximate T13 area reference, not a surveyed timing line.
T13 = (6.951175132660068, 50.33770735927043)
CRS = "EPSG:25832"
ATTRIBUTION = "© GeoBasis-DE / LVermGeoRP2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]"


def download(url, path):
    path = Path(path)
    if path.exists():
        return path
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".part")
    try:
        with requests.get(url, timeout=(15, 90), stream=True) as response:
            response.raise_for_status()
            with tmp.open("wb") as out:
                for chunk in response.iter_content(1024 * 256):
                    out.write(chunk)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)
    return path


def project_layout(data):
    layouts = [x for x in data["layouts"] if x["id"] == LAYOUT]
    if len(layouts) != 1:
        raise ValueError("Missing or duplicate Nordschleife layout")
    layout = layouts[0]
    if layout["official_length_m"] != 20832:
        raise ValueError("Wrong circuit configuration")
    ll = np.asarray(layout["coordinates"], dtype=float)
    if ll.ndim != 2 or ll.shape[1] != 2 or len(ll) < 400 or not np.isfinite(ll).all():
        raise ValueError("Incomplete geographic route")
    bounds = [ll.min(axis=0).tolist(), ll.max(axis=0).tolist()]
    print(f"Geographic route bounds (lon,lat): {bounds}", flush=True)
    if not ((ll[:, 0] > 6.90) & (ll[:, 0] < 7.04) &
            (ll[:, 1] > 50.32) & (ll[:, 1] < 50.40)).all():
        raise ValueError(f"Geographic bounds mismatch: {bounds}")
    transform = Transformer.from_crs("EPSG:4326", CRS, always_xy=True)
    east, north = transform.transform(ll[:, 0], ll[:, 1])
    xy = np.column_stack((east, north))
    xy = xy[np.r_[True, np.linalg.norm(np.diff(xy, axis=0), axis=1) > .01]]
    if np.linalg.norm(xy[-1] - xy[0]) < .02:
        xy = xy[:-1]
    if np.linalg.norm(xy[-1] - xy[0]) > 350:
        raise ValueError("Unclosed source route")
    # Locate closest point on a segment, not closest vertex; rotate closed route.
    target = np.array(transform.transform(*T13))
    next_xy = np.roll(xy, -1, axis=0)
    delta = next_xy - xy
    f = np.clip(np.sum((target-xy)*delta, axis=1)/np.sum(delta*delta, axis=1), 0, 1)
    nearest = xy + f[:, None]*delta
    i = int(np.argmin(np.linalg.norm(nearest-target, axis=1)))
    start = nearest[i]
    offset = float(np.linalg.norm(start-target))
    if offset > 30:
        raise ValueError("T13 landmark too far from route")
    route = np.vstack((start, xy[i+1:], xy[:i+1], start))
    route = route[np.r_[True, np.linalg.norm(np.diff(route, axis=0), axis=1) > .001]]
    # In east/north coordinates clockwise has negative signed area.
    local = route - start
    area = np.sum(local[:-1,0]*local[1:,1]-local[1:,0]*local[:-1,1])/2
    if area >= 0:
        route = route[::-1].copy()
    print(f"Source direction normalized to clockwise; signed area before normalization: {area:.1f}", flush=True)
    ds = np.linalg.norm(np.diff(route, axis=0), axis=1)
    chain = np.r_[0, np.cumsum(ds)]
    length = float(chain[-1])
    print(f"Planar length: {length:.2f} m; T13 landmark offset: {offset:.2f} m", flush=True)
    if not 20500 < length < 21000:
        raise ValueError("Invalid planar length")
    return route, chain, offset


def sample_route(route, chain, step=2.0):
    d = np.linspace(0, chain[-1], int(math.ceil(chain[-1]/step))+1)
    xy = np.column_stack([np.interp(d, chain, route[:, axis]) for axis in (0,1)])
    return d, xy


def tile_index(html):
    result = {}
    for filename in set(re.findall(r"dgm1_32_(\d{3})_(\d{4})_1_rp_(\d{4})\.tif\b", html)):
        e, n, year = map(int, filename)
        key = (e,n)
        name = f"dgm1_32_{e}_{n}_1_rp_{year}.tif"
        if key not in result or year > result[key][0]:
            result[key] = (year, name)
    if not result:
        raise ValueError("No matching official tiles")
    return result


def sample_terrain(xy, tiles, cache):
    groups = {}
    for i, (e,n) in enumerate(xy):
        key = (int(e//1000), int(n//1000))
        groups.setdefault(key, []).append(i)
    heights = np.full(len(xy), np.nan)
    used = []
    for key, indices in sorted(groups.items()):
        if key not in tiles:
            raise ValueError(f"Missing official tile {key}")
        year, filename = tiles[key]
        print(f"Sampling {filename}: {len(indices)} positions", flush=True)
        path = download(urljoin(TILES, filename), cache / filename)
        with rasterio.open(path) as ds:
            # GeoTIFFs can carry a compound horizontal + vertical CRS or
            # no embedded CRS (the official dataset metadata specifies UTM32).
            # Accept a missing CRS only after independently checking the exact
            # kilometre grid, affine transform and raster size below.
            horizontal = PyCRS.from_user_input(ds.crs).to_2d() if ds.crs else None
            expected = PyCRS.from_epsg(25832)
            if horizontal is not None and not horizontal.equals(expected, ignore_axis_order=True):
                raise ValueError(f"Wrong tile CRS: {filename}, {horizontal.to_string()}")
            expected_bounds = (key[0]*1000,key[1]*1000,(key[0]+1)*1000,(key[1]+1)*1000)
            if not np.allclose(tuple(ds.bounds), expected_bounds, atol=1.01, rtol=0):
                raise ValueError(f"Tile grid mismatch: {filename}, {ds.bounds}, expected {expected_bounds}")
            if ds.width not in (1000,1001) or ds.height not in (1000,1001) or abs(ds.transform.b)>1e-8 or abs(ds.transform.d)>1e-8:
                raise ValueError(f"Invalid tile dimensions or rotation: {filename}")
            print(f"Tile CRS: {ds.crs}; bounds: {ds.bounds}", flush=True)
            if not all(ds.bounds.left <= xy[i,0] < ds.bounds.right and ds.bounds.bottom < xy[i,1] <= ds.bounds.top for i in indices):
                raise ValueError(f"Tile bounds do not contain requested points: {filename}, {ds.bounds}")
            if not np.allclose(ds.res, (1,1), atol=.001):
                raise ValueError(f"Wrong tile resolution: {filename}")
            for i, val in zip(indices, ds.sample(xy[indices], masked=True)):
                if not np.ma.is_masked(val[0]):
                    heights[i] = float(val[0])
        used.append({"file":filename,"year":year,"sha256":hashlib.sha256(path.read_bytes()).hexdigest(),"embeddedCRS":str(ds.crs) if ds.crs else None})
    if not np.isfinite(heights).all() or np.any((heights < 250)|(heights > 750)):
        raise ValueError("Incomplete or implausible terrain coverage")
    return heights, used


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--cache", type=Path, default=Path("nord-cache"))
    parser.add_argument("--output", type=Path, default=Path("nordschleife-terrain.json"))
    args = parser.parse_args()
    geo = download(GEOMETRY, args.cache/"geometry.json")
    route, chain, offset = project_layout(json.loads(geo.read_text()))
    d, xy = sample_route(route, chain)
    html = download(TILES, args.cache/"tile-index.html").read_text()
    heights, used = sample_terrain(xy, tile_index(html), args.cache)
    if abs(heights[0]-heights[-1]) > .01:
        raise ValueError("Elevation does not close")
    relief = float(np.ptp(heights))
    if not 250 <= relief <= 360:
        raise ValueError(f"Unexpected relief: {relief}")
    origin = xy[0]
    local = xy-origin
    samples = np.column_stack((d, local, heights)).round(3).tolist()
    result = {
        "schema": 2, "status": "georeferenced-bare-earth-reference",
        "crs": CRS, "originUTM": origin.tolist(), "officialLengthM":20832,
        "planarLengthM":float(chain[-1]), "t13AreaOffsetM":offset,
        "startFinishVerified":False, "roadSurfaceVerified":False,
        "widthVerified":False, "heightDatum":"See official DGM1 metadata",
        "sourceGeometry":GEOMETRY, "geometryLicense":"ODbL-1.0",
        "geometryAttribution":"© OpenStreetMap contributors",
        "geometrySha256":hashlib.sha256(geo.read_bytes()).hexdigest(),
        "terrainSource":TILES, "terrainLicense":"dl-de/by-2-0",
        "terrainAttribution":ATTRIBUTION, "tiles":used,
        "sampleFields":["planarChainageM","eastM","northM","terrainElevationM"],
        "lowestM":float(heights.min()), "highestM":float(heights.max()),
        "reliefM":relief, "samples":samples,
    }
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(result,separators=(",",":"))+"\n")
    print(json.dumps({k:v for k,v in result.items() if k not in ("samples","tiles")},indent=2))
    print(f"{len(samples)} samples, {len(used)} official terrain tiles")


if __name__ == "__main__":
    main()
