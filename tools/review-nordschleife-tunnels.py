"""Review mapped tunnel segments using original uncut ways and terrain.

Do not infer underground elevations from DGM. Portal candidates are mapped
way endpoints with adjoining surface-road evidence, not verified openings.
"""
import argparse,hashlib,importlib.util,json
from pathlib import Path
import numpy as np
from shapely.geometry import shape,Point,LineString
from shapely.strtree import STRtree

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def tagged(tags,key):return tags.get(key) not in (None,"no","false","0",False)
def review(source,surface,ground,ids):
    rows=np.asarray(surface["rows"],dtype=float)
    route=LineString(rows[:,1:3])
    roads=[f for f in source["features"] if f["category"]=="road"]
    open_roads=[f for f in roads if not tagged(f["tags"],"tunnel") and not tagged(f["tags"],"bridge")]
    geom=[shape(f["geometry"]) for f in open_roads];tree=STRtree(geom)
    result=[]
    for f in roads:
        if f["id"] not in ids:continue
        g=shape(f["geometry"]);tags=f["tags"]
        if g.geom_type!="LineString" or g.length<.05:
            result.append({"id":f["id"],"status":"unsupported-map-geometry"});continue
        ends=[]
        for point in (Point(g.coords[0]),Point(g.coords[-1])):
            neighbors=[]
            for j in tree.query(point.buffer(2),predicate="intersects"):
                j=int(j);d=geom[j].distance(point)
                neighbors.append({"id":open_roads[j]["id"],"distanceM":round(d,3),"highway":open_roads[j]["tags"].get("highway")})
            ends.append({"xz":list(point.coords[0]),"groundElevationM":ground.at(point.x,point.y),
                         "surfaceConnections":sorted(neighbors,key=lambda e:e["distanceM"])[:6],
                         "portalVerified":False})
        crossing=g.intersection(route)
        points=[crossing] if crossing.geom_type=="Point" else list(crossing.geoms) if crossing.geom_type=="MultiPoint" else []
        samples=[]
        for s in np.linspace(0,g.length,int(np.ceil(g.length))+1):
            p=g.interpolate(float(s))
            samples.append([round(float(s),3),ground.at(p.x,p.y)])
        result.append({"id":f["id"],"name":tags.get("name"),"highway":tags.get("highway"),
            "sourceTags":{k:tags[k] for k in ("tunnel","layer","width","maxheight","covered","incline","surface") if k in tags},
            "lengthM":round(g.length,3),"distanceToMainM":round(g.distance(route),3),
            "mainCrossings":[{"xz":list(p.coords[0]),"roadChainageM":round(route.project(p),3)} for p in points],
            "crossingType":crossing.geom_type if not crossing.is_empty else "none",
            "endpoints":ends,"groundProfiles":samples,"status":"mapped-tunnel-review-not-verified"})
    found={r["id"] for r in result}
    if found!=ids:raise ValueError("Missing mapped tunnel IDs: "+str(ids-found))
    return sorted(result,key=lambda r:r["id"])

def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","surface","terrain","manifest","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    source=json.loads(a.scene.read_text());surface=json.loads(a.surface.read_text());m=json.loads(a.manifest.read_text())
    if source["originUTM"]!=surface["originUTM"] or m["originUTM"]!=surface["originUTM"]:raise ValueError("Registration mismatch")
    spec=importlib.util.spec_from_file_location("scene",Path(__file__).with_name("build-nordschleife-scene.py"))
    mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
    ground=mod.Ground(a.terrain,surface["originUTM"])
    if ground.manifest["originUTM"]!=surface["originUTM"]:raise ValueError("Terrain registration mismatch")
    ids={r["id"] for r in m["gradeSeparated"]["report"] if r["status"].startswith("tunnel-")}
    result=review(source,surface,ground,ids)
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps({"schema":1,"status":"tunnel-source-review-only","surfaceSha256":sha(a.surface),
        "sceneSha256":sha(a.scene),"count":len(result),"verifiedCount":0,"tunnels":result},indent=2,allow_nan=False)+"\n")
    for r in result:
        print(json.dumps({k:v for k,v in r.items() if k!="groundProfiles"},allow_nan=False))
if __name__=="__main__":main()
