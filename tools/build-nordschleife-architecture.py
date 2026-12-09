"""Generate differentiated architectural geometry from mapped footprints.

Grandstand tiers are clipped to the actual mapped polygon and oriented to
the nearest mapped raceway. Tier count, seat color, facade design and roof
construction are illustrative, NOT surveyed. Existing mapped heights and
building boundaries remain authoritative for this candidate representation.
"""
import argparse,json,hashlib,math
from pathlib import Path
from collections import Counter
import numpy as np
from shapely import constrained_delaunay_triangles
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import nearest_points
from shapely.strtree import STRtree

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,d):p.write_text(json.dumps(d,separators=(",",":"),allow_nan=False)+"\n")
def parts(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for q in g.geoms:yield from parts(q)
def horizontal(poly,y,out):
    for tri in constrained_delaunay_triangles(poly).geoms:
        p=list(tri.exterior.coords)[:3]
        if tri.area<1e-8:continue
        a,b,c=p
        if (b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])<0:p=[a,c,b]
        for x,z in p:out.extend([round(x,4),round(y,4),round(z,4)])
def walls(poly,lo,hi,out):
    if hi-lo<.005:return
    for ring in [poly.exterior,*poly.interiors]:
        for (x,z),(u,v) in zip(ring.coords,list(ring.coords)[1:]):
            if math.hypot(u-x,v-z)<.001:continue
            for px,py,pz in [(x,lo,z),(u,lo,v),(u,hi,v),(x,lo,z),(u,hi,v),(x,hi,z)]:
                out.extend([round(px,4),round(py,4),round(pz,4)])
def stand(o,poly,road):
    center=np.array(poly.centroid.coords[0])
    target=np.array(nearest_points(poly.centroid,road)[1].coords[0])
    direction=target-center;norm=np.linalg.norm(direction)
    if norm<.1:return None
    front=direction/norm;side=np.array([-front[1],front[0]])
    xy=np.asarray(poly.exterior.coords)
    local=(xy-center)@front;along=(xy-center)@side
    lo,hi=float(local.min()),float(local.max())
    depth=hi-lo
    if depth<2:return None
    y0,y1=o["baseY"],o["roofY"]
    rise=max(.2,(y1-y0)*.72)
    count=max(3,min(24,math.ceil(depth/1.05)))
    edge=np.linspace(lo,hi,count+1)
    span=max(abs(along.min()),abs(along.max()))+2
    meshes={"concrete":[],"seat":[],"trim":[]}
    area=0
    for i in range(count):
        a,b=edge[i:i+2]
        clip=Polygon([center+front*a-side*span,center+front*b-side*span,center+front*b+side*span,center+front*a+side*span])
        for piece in parts(poly.intersection(clip)):
            if piece.area<1e-6:continue
            area+=piece.area
            top=y0+.25+rise*(count-i)/count
            horizontal(piece,top,meshes["concrete"])
            walls(piece,y0,top,meshes["concrete"])
            # Narrow seat bands, inset from riser edges, clipped to footprint.
            aa=a+(b-a)*.16;bb=a+(b-a)*.56
            seatclip=Polygon([center+front*aa-side*span,center+front*bb-side*span,center+front*bb+side*span,center+front*aa+side*span])
            for seat in parts(piece.intersection(seatclip)):
                if seat.area<1e-6:continue
                horizontal(seat,top+.13,meshes["seat"])
                walls(seat,top,top+.13,meshes["seat"])
    if abs(area-poly.area)>max(.01,poly.area*1e-6):raise ValueError("Stand footprint coverage")
    return {"type":"architecture","id":o["id"],"name":o.get("name"),"style":"grandstand","status":"mapped-footprint-inferred-architecture","meshes":meshes,"tiers":count,"footprintAreaM2":round(area,3),"frontDirection":front.round(5).tolist(),"verified":False}
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--scene",type=Path,required=True)
    a=p.parse_args()
    path=a.scene/"manifest.json";m=json.loads(path.read_text())
    if m.get("architecture"):raise ValueError("Original scene required")
    roads=[];targets=[]
    for entry in m["chunks"]:
        f=a.scene/entry["file"]
        if sha(f)!=entry["sha256"]:raise ValueError("Scene checksum mismatch")
        chunk=json.loads(f.read_text())
        for o in chunk["objects"]:
            if o["type"]=="road" and o.get("subtype")=="raceway" and len(o["points"])>=2:
                line=LineString([(x,z) for x,y,z in o["points"]])
                if line.length>.1:roads.append(line)
            if o["type"]=="building" and o.get("building") in ("grandstand","stand"):targets.append(entry["file"])
    if not roads or not targets:raise ValueError("Missing mapped architecture")
    index=STRtree(roads);counts=Counter()
    for entry in m["chunks"]:
        if entry["file"] not in targets:continue
        f=a.scene/entry["file"];chunk=json.loads(f.read_text())
        objects=[]
        for o in chunk["objects"]:
            if o["type"]!="building" or o.get("building") not in ("grandstand","stand"):
                objects.append(o);continue
            poly=Polygon(o["rings"][0],o["rings"][1:])
            if not poly.is_valid or poly.area<2:
                counts["unresolved"]+=1;objects.append(o);continue
            road=roads[int(index.nearest(poly.centroid))]
            if road.distance(poly.centroid)>300:
                counts["unresolved"]+=1;objects.append(o);continue
            result=stand(o,poly,road)
            if result is None:counts["unresolved"]+=1;objects.append(o);continue
            objects.append(result)
            counts["grandstands"]+=1;counts["tiers"]+=result["tiers"]
            counts["triangles"]+=sum(len(v)//9 for v in result["meshes"].values())
        chunk["objects"]=objects;save(f,chunk);entry["sha256"]=sha(f);entry["objects"]=len(objects)
    if not counts["grandstands"]:raise ValueError("No grandstands reconstructed")
    m["architecture"]={"status":"mapped-footprints-inferred-architecture","counts":dict(counts),"visualDetailsVerified":False}
    m["counts"]["architecture"]=counts["grandstands"]
    save(path,m);print(json.dumps(m["architecture"],indent=2))
if __name__=="__main__":main()
