"""Convert mapped Nordschleife scene reference into chunked game assets.

Positions and footprints are real mapped geometry. Untagged building height,
roof style, vegetation species and individual tree positions are inferred,
never labelled measured. Ground elevation is sampled from the DGM1 mesh.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
from collections import defaultdict, Counter

import numpy as np
from shapely.geometry import shape, Point, box, Polygon, MultiPolygon, LineString
from shapely.ops import triangulate

CHUNK=250
TREE_SPACING=7
def write(p,obj):
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def seed(s):
    return int.from_bytes(hashlib.sha256(s.encode()).digest()[:8],"big")
class Ground:
    def __init__(self,dir,origin):
        self.dir=dir;self.origin=np.array(origin);self.cache={}
        self.manifest=json.loads((dir/"manifest.json").read_text())
        self.allowed={tuple(t["tile"]):t for t in self.manifest["tiles"]}
    def at(self,x,z):
        e,n=np.array([x,z])+self.origin
        key=(math.floor(e/1000),math.floor(n/1000))
        if key not in self.allowed:return None
        if key not in self.cache:
            p=self.dir/self.allowed[key]["file"]
            if hashlib.sha256(p.read_bytes()).hexdigest()!=self.allowed[key]["sha256"]:raise ValueError("Ground checksum mismatch")
            t=json.loads(p.read_text());self.cache[key]=np.asarray(t["height"]).reshape(t["size"],t["size"])/t["unitsPerMeter"]+t["heightBaseM"]
        a=self.cache[key]
        u,v=(e-key[0]*1000)/5,(n-key[1]*1000)/5
        i,j=min(199,math.floor(u)),min(199,math.floor(v));f,g=u-i,v-j
        return float((1-f)*(1-g)*a[j,i]+f*(1-g)*a[j,i+1]+(1-f)*g*a[j+1,i]+f*g*a[j+1,i+1])
def rounded(v):return round(float(v),3)
def polys(g):
    if g.geom_type=="Polygon":return [g]
    if g.geom_type=="MultiPolygon":return list(g.geoms)
    return []
def lines(g):
    if g.geom_type=="LineString":return [g]
    if g.geom_type=="MultiLineString":return list(g.geoms)
    if g.geom_type=="GeometryCollection":return [l for part in g.geoms for l in lines(part)]
    if g.geom_type in ("Polygon","MultiPolygon"):return lines(g.boundary)
    return []
def length_tag(tags,k):
    try:
        v=str(tags[k]).strip().lower().removesuffix(" m").removesuffix("m").strip()
        n=float(v)
        return n if math.isfinite(n) and 0<n<150 else None
    except (ValueError,KeyError):return None
def building_height(tags):
    h=length_tag(tags,"height")
    if h is not None:return h,"mapped-height"
    levels=length_tag(tags,"building:levels")
    if levels is not None:return levels*3.1,"estimated-from-mapped-levels"
    return (3.4 if tags.get("building") in ("garage","shed","hut") else 6.5),"estimated-default"
def point3(ground,x,z):
    y=ground.at(x,z)
    return None if y is None else [rounded(x),rounded(y),rounded(z)]
def rings(g):
    return [[[rounded(x),rounded(z)] for x,z in r.coords] for r in [g.exterior,*g.interiors]]
def surface_tris(g,ground):
    # Constrained Delaunay preserves holes and irregular outlines.
    from shapely import constrained_delaunay_triangles
    result=[]
    for t in constrained_delaunay_triangles(g).geoms:
        p=[point3(ground,x,z) for x,z in list(t.exterior.coords)[:3]]
        if all(v is not None for v in p):result.append(p)
    return result
def main():
    p=argparse.ArgumentParser()
    p.add_argument("--scene",type=Path,required=True)
    p.add_argument("--terrain",type=Path,required=True)
    p.add_argument("--reference",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    a=p.parse_args()
    s=json.loads(a.scene.read_text());r=json.loads(a.reference.read_text())
    if s["crs"]!="EPSG:25832" or s["originUTM"]!=r["originUTM"]:raise ValueError("Scene/reference registration mismatch")
    ground=Ground(a.terrain,r["originUTM"])
    if ground.manifest["originUTM"]!=r["originUTM"]:raise ValueError("Terrain registration mismatch")
    route=LineString([(x,z) for _,x,z,_ in r["samples"]])
    # Full 600 m scene corridor plus the original GP/paddock area where mapped.
    region=route.buffer(600)
    gp=box(-1450,-1650,450,400)
    region=region.union(gp)
    features=defaultdict(list);counts=Counter();skipped=Counter()
    def chunk(x,z):return (math.floor(x/CHUNK),math.floor(z/CHUNK))
    def add(key,obj):features[key].append(obj);counts[obj["type"]]+=1
    # Keep vegetation outside the mapped raceway and all mapped buildings.
    from shapely.ops import unary_union
    from shapely.prepared import prep
    from shapely.strtree import STRtree
    building_shapes=[shape(f["geometry"]) for f in s["features"] if f["category"]=="building" and shape(f["geometry"]).intersects(region)]
    building_index=STRtree(building_shapes)
    road_shapes=[]
    for f in s["features"]:
        if f["category"]=="road":
            g=shape(f["geometry"])
            if g.intersects(region):
                w=length_tag(f["tags"],"width") or (10 if f["tags"].get("highway")=="raceway" else 6)
                road_shapes.append(g.buffer(w/2+2))
    road_index=STRtree(road_shapes)
    route_clear=prep(route.buffer(10))
    tree_cells=set()
    for f in sorted(s["features"],key=lambda f:(f["category"]!="tree",f["id"])):
        g=shape(f["geometry"]);kind=f["category"];tags=f["tags"]
        if not g.is_valid or not g.intersects(region):continue
        if kind=="building":
            h,quality=building_height(tags)
            for i,b in enumerate(polys(g)):
                c=b.representative_point()
                points=[point3(ground,x,z) for ring in [b.exterior,*b.interiors] for x,z in ring.coords]
                if not all(v is not None for v in points):skipped["building-ground"]+=1;continue
                base=min(v[1] for v in points);top=max(v[1] for v in points)+h
                add(chunk(c.x,c.y),{"type":"building","id":f["id"]+":"+str(i),"rings":rings(b),
                    "baseY":rounded(base),"roofY":rounded(top),"heightSource":quality,
                    "roofShape":tags.get("roof:shape"),"name":tags.get("name"),"building":tags.get("building")})
        elif kind in ("wood","landcover","parking","water"):
            for i,b in enumerate(polys(g.intersection(region))):
                minx,minz,maxx,maxz=b.bounds
                for cx in range(math.floor(minx/CHUNK),math.floor(maxx/CHUNK)+1):
                    for cz in range(math.floor(minz/CHUNK),math.floor(maxz/CHUNK)+1):
                        cell=box(cx*CHUNK,cz*CHUNK,(cx+1)*CHUNK,(cz+1)*CHUNK)
                        for part in polys(b.intersection(cell)):
                            if part.area<1:continue
                            add((cx,cz),{"type":"landcover","kind":kind,"id":f["id"],"rings":rings(part),"landuse":tags.get("landuse"),"natural":tags.get("natural")})
                            if kind!="wood":continue
                            prepared=prep(part);rng=np.random.default_rng(seed(f"{f['id']}:{cx}:{cz}"))
                            px,pz=part.bounds[:2];qx,qz=part.bounds[2:]
                            for x in range(math.floor(px/TREE_SPACING),math.ceil(qx/TREE_SPACING)):
                                for z in range(math.floor(pz/TREE_SPACING),math.ceil(qz/TREE_SPACING)):
                                    tx=(x+.5+rng.uniform(-.35,.35))*TREE_SPACING
                                    tz=(z+.5+rng.uniform(-.35,.35))*TREE_SPACING
                                    point=Point(tx,tz);key=(x,z)
                                    if key in tree_cells or not prepared.contains(point) or route_clear.intersects(point) or len(road_index.query(point,predicate="intersects")) or len(building_index.query(point,predicate="intersects")):continue
                                    v=point3(ground,tx,tz)
                                    if v is None:continue
                                    tree_cells.add(key)
                                    add(chunk(tx,tz),{"type":"tree","p":v,"height":rounded(rng.uniform(9,24)),"variant":int(rng.integers(0,6)),"positionSource":"generated-inside-mapped-wood"})
        elif kind=="tree":
            if g.geom_type!="Point":continue
            if route_clear.intersects(g):skipped["tree-near-raceway"]+=1;continue
            v=point3(ground,g.x,g.y)
            if v is not None:
                tree_cells.add((math.floor(g.x/TREE_SPACING),math.floor(g.y/TREE_SPACING)))
                add(chunk(g.x,g.y),{"type":"tree","id":f["id"],"p":v,"height":length_tag(tags,"height") or 14,"variant":seed(f["id"])%6,"positionSource":"mapped-tree","heightSource":"mapped" if length_tag(tags,"height") else "estimated"})
        elif kind in ("barrier","road","tree_row","motorsport"):
            for l in lines(g.intersection(region)):
                # Split world lines at chunk boundaries so nearby geometry
                # is never culled because its original start is far away.
                minx,minz,maxx,maxz=l.bounds
                for cx in range(math.floor(minx/CHUNK),math.floor(maxx/CHUNK)+1):
                    for cz in range(math.floor(minz/CHUNK),math.floor(maxz/CHUNK)+1):
                        for part in lines(l.intersection(box(cx*CHUNK,cz*CHUNK,(cx+1)*CHUNK,(cz+1)*CHUNK))):
                            if part.length<.05:continue
                            # Sample at <= 5 m for terrain conformity.
                            d=np.linspace(0,part.length,max(2,math.ceil(part.length/5)+1))
                            points=[point3(ground,*part.interpolate(float(v)).coords[0]) for v in d]
                            if any(v is None for v in points):skipped["line-ground"]+=1;continue
                            add((cx,cz),{"type":kind,"id":f["id"],"points":points,
                                "subtype":tags.get("barrier") or tags.get("highway") or tags.get("leisure"),"bridge":tags.get("bridge"),"tunnel":tags.get("tunnel"),"name":tags.get("name"),"width":length_tag(tags,"width")})
    manifest=[]
    for (x,z),objs in sorted(features.items()):
        name=f"scene-{x}-{z}.json"
        write(a.output/name,{"schema":1,"chunk":[x,z],"sizeM":CHUNK,"objects":objs})
        manifest.append({"file":name,"chunk":[x,z],"objects":len(objs),"sha256":hashlib.sha256((a.output/name).read_bytes()).hexdigest()})
    write(a.output/"manifest.json",{"schema":1,"status":"mapped-scene-with-inferred-visual-details",
        "originUTM":r["originUTM"],"crs":"EPSG:25832","chunkSizeM":CHUNK,"chunks":manifest,"counts":dict(counts),"skipped":dict(skipped),
        "sourceSceneSha256":hashlib.sha256(a.scene.read_bytes()).hexdigest(),
        "attribution":[s["attribution"],ground.manifest["attribution"]],"licenses":["ODbL-1.0","dl-de/by-2-0"],
        "roadSurfaceVerified":False,"individualVisualDetailsVerified":False})
    print(json.dumps({"chunks":len(manifest),"counts":dict(counts),"skipped":dict(skipped)},indent=2))
if __name__=="__main__":main()
