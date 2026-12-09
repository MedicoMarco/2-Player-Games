"""Download georeferenced map features for an offline Nordschleife scene.
OSM footprints/lines are reference geometry, not independently surveyed assets.
Retain multipolygon rings including holes, provenance, source IDs and tags.
"""
import argparse
import hashlib
import json
from pathlib import Path
import requests
from pyproj import Transformer
from shapely.geometry import LineString, Polygon, mapping
from shapely.ops import polygonize, unary_union

ENDPOINT="https://overpass-api.de/api/interpreter"
BBOX="50.325,6.905,50.393,7.020"
QUERY=f"""[out:json][timeout:180];(
way["building"]({BBOX});
relation["building"]["type"="multipolygon"]({BBOX});
way["landuse"~"^(forest|grass|meadow|farmland|recreation_ground)$"]({BBOX});
relation["landuse"~"^(forest|grass|meadow|farmland|recreation_ground)$"]["type"="multipolygon"]({BBOX});
way["natural"~"^(wood|scrub|grassland|water|tree_row)$"]({BBOX});
relation["natural"~"^(wood|scrub|grassland|water)$"]["type"="multipolygon"]({BBOX});
way["highway"]({BBOX});
way["barrier"]({BBOX});
way["leisure"~"^(track|stadium|sports_centre)$"]({BBOX});
way["building:part"]({BBOX});
way["amenity"="parking"]({BBOX});
node["natural"="tree"]({BBOX});
nwr["sport"="motor"]({BBOX});
);out geom;"""
PROJECT=Transformer.from_crs("EPSG:4326","EPSG:25832",always_xy=True)

def classify(tags):
    if "building" in tags or "building:part" in tags:return "building"
    if tags.get("natural")=="tree":return "tree"
    if tags.get("natural")=="tree_row":return "tree_row"
    if tags.get("landuse")=="forest" or tags.get("natural")=="wood":return "wood"
    if tags.get("natural")=="water":return "water"
    if "landuse" in tags or "natural" in tags:return "landcover"
    if "barrier" in tags:return "barrier"
    if tags.get("amenity")=="parking":return "parking"
    if "highway" in tags:return "road"
    return "motorsport"

def coords(geom,origin):
    return [(e-origin[0],n-origin[1]) for e,n in (PROJECT.transform(p["lon"],p["lat"]) for p in geom)]

def feature_geometry(item,origin,kind):
    if item["type"]=="node":
        e,n=PROJECT.transform(item["lon"],item["lat"])
        return {"type":"Point","coordinates":[e-origin[0],n-origin[1]]}
    if item["type"]=="way":
        points=coords(item.get("geometry",[]),origin)
        if len(points)<2:raise ValueError("Missing way geometry")
        area=kind in ("building","wood","water","landcover","parking") or item.get("tags",{}).get("area")=="yes"
        if area:
            if len(points)<4 or points[0]!=points[-1]:raise ValueError("Open area")
            g=Polygon(points)
        else:g=LineString(points)
    else:
        outer,inner=[],[]
        for m in item.get("members",[]):
            if m.get("type")!="way" or m.get("role") not in ("outer","inner",""):continue
            p=coords(m.get("geometry",[]),origin)
            if len(p)<2:raise ValueError("Missing multipolygon member")
            (inner if m.get("role")=="inner" else outer).append(LineString(p))
        if not outer:raise ValueError("No outer rings")
        # Polygonize complete rings, preserving holes; never draw member ways as filled forest.
        shell=list(polygonize(outer))
        holes=list(polygonize(inner))
        if not shell or (inner and not holes):raise ValueError("Unassembled multipolygon")
        g=unary_union(shell)
        if holes:g=g.difference(unary_union(holes))
    if g.is_empty or not g.is_valid:raise ValueError("Invalid source geometry")
    return mapping(g)

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--reference",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    p.add_argument("--cache",type=Path,default=Path("nord-cache/osm-scene.json"))
    a=p.parse_args()
    ref=json.loads(a.reference.read_text())
    origin=ref["originUTM"]
    if not a.cache.exists():
        r=requests.post(ENDPOINT,data={"data":QUERY},timeout=(20,210),headers={"User-Agent":"GarageRepublicOfflineMapBuild/1.0"})
        r.raise_for_status()
        data=r.json()
        if data.get("remark") or not data.get("elements"):raise ValueError("Incomplete OSM response")
        a.cache.parent.mkdir(parents=True,exist_ok=True)
        a.cache.write_bytes(r.content)
    data=json.loads(a.cache.read_text())
    if data.get("remark"):raise ValueError(data["remark"])
    items=data["elements"]
    if len(items)<100:raise ValueError("Incomplete geographic coverage")
    features,skipped,counts=[],[],{}
    # Avoid duplicated multipolygon members with the same area classification.
    member_ids={(m["ref"],classify(i.get("tags",{}))) for i in items if i["type"]=="relation" for m in i.get("members",[]) if m["type"]=="way"}
    for i in items:
        tags=i.get("tags",{})
        kind=classify(tags)
        if i["type"]=="way" and (i["id"],kind) in member_ids:continue
        ident=f'{i["type"]}/{i["id"]}'
        try:g=feature_geometry(i,origin,kind)
        except (ValueError,KeyError) as e:
            skipped.append({"id":ident,"category":kind,"reason":str(e)})
            continue
        features.append({"id":ident,"category":kind,"geometry":g,"tags":tags})
        counts[kind]=counts.get(kind,0)+1
    if not all(counts.get(k,0)>0 for k in ("wood","building","road")):raise ValueError("Missing essential scene categories")
    out={"schema":1,"status":"mapped-reference-not-visual-survey","crs":"EPSG:25832","originUTM":origin,
         "source":"OpenStreetMap via Overpass","sourceTimestamp":data.get("osm3s",{}).get("timestamp_osm_base"),
         "sourceSha256":hashlib.sha256(a.cache.read_bytes()).hexdigest(),"license":"ODbL-1.0",
         "attribution":"© OpenStreetMap contributors","counts":counts,"skipped":skipped,"features":features}
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(out,separators=(",",":"),allow_nan=False)+"\n")
    print(json.dumps({"counts":counts,"skipped":len(skipped)},indent=2))

if __name__=="__main__":main()
