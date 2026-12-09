"""Sample native DGM1 at mapped portal endpoints and along their adjoining ways.
These profiles are evidence for a terrain-opening comparison, not a tunnel survey.
"""
import argparse,hashlib,importlib.util,json
from pathlib import Path
import numpy as np
from shapely.geometry import shape,Point

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","review","cache","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    source=json.loads(a.scene.read_text());review=json.loads(a.review.read_text())
    if review["sceneSha256"]!=sha(a.scene):raise ValueError("Wrong tunnel source")
    spec=importlib.util.spec_from_file_location("terrain",Path(__file__).with_name("import-nordschleife-terrain.py"))
    m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
    ways={f["id"]:f for f in source["features"] if f["category"]=="road"}
    origin=np.asarray(source["originUTM"]);positions=[];portals=[]
    for tunnel in review["tunnels"]:
        if not tunnel.get("mainCrossings"):continue
        for endpoint in tunnel["endpoints"]:
            if not endpoint["surfaceConnections"]:continue
            point=Point(endpoint["xz"]);neighbor=endpoint["surfaceConnections"][0]
            line=shape(ways[neighbor["id"]]["geometry"])
            if line.geom_type!="LineString":continue
            at=line.project(point)
            direction=1 if at<line.length/2 else -1
            if line.distance(point)>.25 or min(at,line.length-at)>.25:continue
            records=[]
            for d in np.arange(0,min(15,line.length)+.01,1):
                q=line.interpolate(float(np.clip(at+direction*d,0,line.length)))
                records.append({"distanceFromPortalM":float(d),"xz":[q.x,q.y],"sampleIndex":len(positions)})
                positions.append(np.asarray([q.x,q.y])+origin)
            portals.append({"id":tunnel["id"],"surfaceWay":neighbor["id"],"proxy5mM":endpoint["groundElevationM"],"samples":records})
    if not positions:raise ValueError("No registered portal approaches")
    html=m.download(m.TILES,a.cache/"tile-index.html").read_text()
    h,used=m.sample_terrain(np.asarray(positions),m.tile_index(html),a.cache)
    for portal in portals:
        for s in portal["samples"]:s["groundM"]=float(h[s.pop("sampleIndex")])
        portal["portalProxyDeltaM"]=round(portal["samples"][0]["groundM"]-portal["proxy5mM"],3)
        print(json.dumps(portal,allow_nan=False))
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps({"schema":1,"status":"native-dgm1-portal-approach-review","sourceReviewSha256":sha(a.review),"tiles":used,"attribution":m.ATTRIBUTION,"portals":portals,"verified":False},indent=2,allow_nan=False)+"\n")
if __name__=="__main__":main()
