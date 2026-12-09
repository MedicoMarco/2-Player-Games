"""Restore mapped auxiliary raceway surfaces (GP approach, pit and links).

The primary candidate Nordschleife ribbon is excluded. The other mapped
raceways are visual surroundings only, not additional driveable courses.
Mapped widths are retained; missing widths use a clearly labelled estimate.
Mesh triangles lie on the same 10 m terrain grid as the review renderer.
"""
import argparse, hashlib, json, math
from collections import defaultdict, Counter
from functools import lru_cache
from pathlib import Path
import numpy as np
from shapely import constrained_delaunay_triangles
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union
from shapely.prepared import prep

CHUNK=250
STEP=10
CLEARANCE=2.1
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def write(p,obj):p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def polygons(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for child in g.geoms:yield from polygons(child)

def primary_corridor(rows):
    xy=rows[:,1:3];normal=rows[:,3:5]
    left=xy-normal*rows[:,5,None];right=xy+normal*rows[:,6,None]
    parts=[]
    for i in range(len(rows)-1):
        p=Polygon([left[i],left[i+1],right[i+1],right[i]])
        if not p.is_valid:p=p.buffer(0)
        if not p.is_empty:parts.append(p)
    return unary_union(parts).buffer(CLEARANCE)

class Ground:
    def __init__(self,dir,origin):
        self.dir=dir;self.origin=np.asarray(origin)
        m=json.loads((dir/"manifest.json").read_text())
        if m["originUTM"]!=list(origin):raise ValueError("Ground registration mismatch")
        self.tiles={tuple(t["tile"]):t for t in m["tiles"]}
    @lru_cache(maxsize=12)
    def tile(self,e,n):
        entry=self.tiles.get((e,n))
        if entry is None:return None
        p=self.dir/entry["file"]
        if sha(p)!=entry["sha256"]:raise ValueError("Ground checksum mismatch")
        d=json.loads(p.read_text())
        if d["size"]!=201 or d["stepM"]!=5:raise ValueError("Unexpected terrain grid")
        return np.asarray(d["height"],dtype=float).reshape(201,201)[::2,::2]/d["unitsPerMeter"]+d["heightBaseM"]
    def cell(self,e,n,i,j):
        a=self.tile(e,n)
        if a is None:return None
        return float(a[j,i]),float(a[j,i+1]),float(a[j+1,i]),float(a[j+1,i+1])

def drape(poly,ground):
    # Iterate cells in the global UTM grid, not a local grid offset from
    # terrain vertices. Split at the same diagonal used by groundMesh().
    e0,n0,e1,n1=np.array(poly.bounds)+np.tile(ground.origin,2)
    result=[]
    prepared=prep(poly)
    for gx in range(math.floor(e0/STEP),math.ceil(e1/STEP)):
        for gz in range(math.floor(n0/STEP),math.ceil(n1/STEP)):
            x=gx*STEP-ground.origin[0];z=gz*STEP-ground.origin[1]
            cell=box(x,z,x+STEP,z+STEP)
            if not prepared.intersects(cell):continue
            h=ground.cell(gx//100,gz//100,gx%100,gz%100)
            if h is None:continue
            a,b,c,d=h
            triangles=[(Polygon([(x,z),(x,z+STEP),(x+STEP,z)]),False),(Polygon([(x+STEP,z),(x,z+STEP),(x+STEP,z+STEP)]),True)]
            for tri,upper in triangles:
                for piece in polygons(poly.intersection(tri)):
                    if piece.area<1e-8:continue
                    for t in constrained_delaunay_triangles(piece).geoms:
                        if t.area<1e-8:continue
                        vertices=list(t.exterior.coords)[:3]
                        (ax,az),(bx,bz),(cx,cz)=vertices
                        if (bz-az)*(cx-ax)-(bx-ax)*(cz-az)<0:
                            vertices[1],vertices[2]=vertices[2],vertices[1]
                        for px,pz in vertices:
                            u=(px-x)/STEP;v=(pz-z)/STEP
                            y=d+(1-u)*(c-d)+(1-v)*(b-d) if upper else a+u*(b-a)+v*(c-a)
                            result.extend([round(px,4),round(y+.075,4),round(pz,4)])
    return result

def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","terrain","surface"):p.add_argument("--"+arg,type=Path,required=True)
    args=p.parse_args()
    manifest_path=args.scene/"manifest.json"
    manifest=json.loads(manifest_path.read_text())
    surface=json.loads(args.surface.read_text())
    if manifest["originUTM"]!=surface["originUTM"]:raise ValueError("Scene registration mismatch")
    if manifest.get("auxiliaryRaceways"):raise ValueError("Use original scene chunks")
    corridor=primary_corridor(np.asarray(surface["rows"],dtype=float))
    ground=Ground(args.terrain,surface["originUTM"])
    parts=defaultdict(list);counts=Counter()
    for entry in manifest["chunks"]:
        path=args.scene/entry["file"]
        if sha(path)!=entry["sha256"]:raise ValueError("Scene checksum mismatch")
        chunk=json.loads(path.read_text())
        for obj in chunk["objects"]:
            if obj["type"]!="road" or obj.get("subtype")!="raceway":continue
            if any(obj.get(k) not in (None,"no","false","0",False) for k in ("bridge","tunnel")):
                counts["unresolvedGradeSeparated"]+=1;continue
            points=[(x,z) for x,y,z in obj["points"]]
            if len(points)<2:continue
            line=LineString(points)
            if line.length<.05:continue
            w=obj.get("width");mapped=isinstance(w,(float,int)) and 2<=w<=30
            w=float(w) if mapped else 10.
            poly=line.buffer(w/2,cap_style=2,join_style=1).difference(corridor)
            if poly.is_empty or poly.area<.1:continue
            counts["mappedWidthSegments" if mapped else "estimatedWidthSegments"]+=1
            minx,minz,maxx,maxz=poly.bounds
            for cx in range(math.floor(minx/CHUNK),math.floor(maxx/CHUNK)+1):
                for cz in range(math.floor(minz/CHUNK),math.floor(maxz/CHUNK)+1):
                    clipped=poly.intersection(box(cx*CHUNK,cz*CHUNK,(cx+1)*CHUNK,(cz+1)*CHUNK))
                    if clipped.area>.01:parts[(cx,cz)].append(clipped)
    entries={tuple(e["chunk"]):e for e in manifest["chunks"]}
    for (cx,cz),items in sorted(parts.items()):
        merged=unary_union(items)
        # Exact overlap check before triangulating.
        if merged.intersection(corridor).area>1e-5:raise ValueError("Primary road overlap")
        positions=drape(merged,ground)
        if not positions:continue
        if not np.isfinite(positions).all() or len(positions)%9:raise ValueError("Bad auxiliary geometry")
        entry=entries.get((cx,cz))
        if entry is None:
            filename=f"scene-{cx}-{cz}.json";entry={"file":filename,"chunk":[cx,cz]}
            manifest["chunks"].append(entry);entries[(cx,cz)]=entry
            chunk={"schema":1,"chunk":[cx,cz],"sizeM":CHUNK,"objects":[]}
        else:chunk=json.loads((args.scene/entry["file"]).read_text())
        chunk["objects"].append({"type":"auxiliaryRaceway","positions":positions,"status":"mapped-planar-candidate","widthVerified":False})
        path=args.scene/entry["file"];write(path,chunk)
        entry["objects"]=len(chunk["objects"]);entry["sha256"]=sha(path)
        counts["chunks"]+=1;counts["triangles"]+=len(positions)//9
        counts["areaM2"]+=merged.area
    if counts["chunks"]==0:raise ValueError("No auxiliary raceways found")
    manifest["counts"]["auxiliaryRaceway"]=counts["chunks"]
    manifest["auxiliaryRaceways"]={"status":"mapped-surroundings-only","counts":dict(counts),"surfaceSha256":sha(args.surface),"clearanceM":CLEARANCE,"widthVerified":False,"heightVerified":False}
    write(manifest_path,manifest)
    print(json.dumps(manifest["auxiliaryRaceways"],indent=2))
if __name__=="__main__":main()
