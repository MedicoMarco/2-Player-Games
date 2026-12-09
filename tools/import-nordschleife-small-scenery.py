"""Import mapped small scenery objects for the game, not a visual survey.

Only public OSM point features are accepted. Positions stay georeferenced;
models and dimensions are illustrative. Objects inside the driving ribbon
are omitted rather than moved to invented locations.
"""
import argparse,json,hashlib,math,importlib.util
from collections import Counter
from pathlib import Path
import numpy as np
import requests
from pyproj import Transformer
from shapely.geometry import Point,LineString,Polygon
from shapely.strtree import STRtree

BBOX="50.325,6.905,50.393,7.020"
QUERY=f"""[out:json][timeout:120];(
node["amenity"~"^(bench|waste_basket|shelter|drinking_water|bicycle_parking)$"]({BBOX});
node["highway"="street_lamp"]({BBOX});
node["tourism"="information"]["information"~"^(board|map|guidepost)$"]({BBOX});
);out body;"""
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def kind(t):
    if t.get("highway")=="street_lamp":return "lamp"
    if t.get("tourism")=="information":return "information"
    return {"bench":"bench","waste_basket":"bin","shelter":"shelter","drinking_water":"water","bicycle_parking":"bikeRack"}.get(t.get("amenity"))
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","terrain","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());origin=surface["originUTM"]
    spec=importlib.util.spec_from_file_location("scene",Path(__file__).with_name("build-nordschleife-scene.py"))
    scene=importlib.util.module_from_spec(spec);spec.loader.exec_module(scene)
    ground=scene.Ground(a.terrain,origin)
    if ground.manifest["originUTM"]!=origin:raise ValueError("Terrain registration mismatch")
    rows=np.asarray(surface["rows"],dtype=float);xy=rows[:,1:3]
    left=xy-rows[:,3:5]*rows[:,5,None];right=xy+rows[:,3:5]*rows[:,6,None]
    ribbon=[Polygon([left[i],left[i+1],right[i+1],right[i]]) for i in range(len(rows)-1)]
    index=STRtree(ribbon);route=LineString(xy)
    response=requests.post("https://overpass-api.de/api/interpreter",data={"data":QUERY},timeout=(20,150),headers={"User-Agent":"GarageRepublicOfflineMapBuild/1.0"})
    response.raise_for_status();data=response.json()
    if data.get("remark") or not isinstance(data.get("elements"),list):raise ValueError("Incomplete small-object source")
    project=Transformer.from_crs("EPSG:4326","EPSG:25832",always_xy=True)
    objects=[];skipped=Counter();seen=set()
    for e in data["elements"]:
        tags=e.get("tags",{});typ=kind(tags);ident=f"node/{e['id']}"
        if not typ or ident in seen:continue
        seen.add(ident)
        x,z=np.asarray(project.transform(e["lon"],e["lat"]))-origin
        point=Point(x,z)
        if route.distance(point)>600:continue
        if len(index.query(point.buffer(2),predicate="intersects")):
            skipped["near-road"]+=1;continue
        y=ground.at(x,z)
        if y is None:skipped["missing-ground"]+=1;continue
        # OSM direction is clockwise from north. No direction tag means a
        # default orientation, clearly labelled as inferred.
        direction=tags.get("direction")
        try:yaw=float(direction);assert math.isfinite(yaw)
        except (ValueError,TypeError,AssertionError):yaw=0;direction=None
        objects.append({"id":ident,"type":typ,"p":[round(float(v),3) for v in (x,y,z)],"yawDeg":yaw%360,"orientationSource":"mapped" if direction is not None else "default","name":str(tags.get("name",""))[:120],"appearanceVerified":False})
    a.output.parent.mkdir(parents=True,exist_ok=True)
    report={"schema":1,"status":"mapped-small-scenery-candidates","originUTM":origin,"surfaceSha256":sha(a.surface),"sourceSha256":hashlib.sha256(response.content).hexdigest(),"sourceTimestamp":data.get("osm3s",{}).get("timestamp_osm_base"),"attribution":"© OpenStreetMap contributors","license":"ODbL-1.0","counts":dict(Counter(o["type"] for o in objects)),"skipped":dict(skipped),"objects":objects}
    a.output.write_text(json.dumps(report,separators=(",",":"),allow_nan=False)+"\n")
    print("Mapped small scenery",json.dumps({"counts":report["counts"],"skipped":report["skipped"]}))
if __name__=="__main__":main()
