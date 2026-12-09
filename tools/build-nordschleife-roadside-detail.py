"""Overlay high-resolution aerial colors on existing roadside terrain.

This is a material detail layer, NOT an additional paved road or inferred
kerb geometry. Clip each strip against the actual cutout terrain triangles,
so its heights follow the rendered ground and never cover the racing mesh.
The same 20 cm pavement atlas is reused; no extra texture downloads.
"""
import argparse,json,hashlib,math
from pathlib import Path
from collections import defaultdict
import numpy as np
from shapely.geometry import Polygon,box
from shapely.strtree import STRtree
from shapely import constrained_delaunay_triangles

CHUNK=250
MARGIN=3.
HALF=12.
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def parts(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for q in g.geoms:yield from parts(q)
def triangle_map(xy,values):
    a,b,c=np.asarray(xy,dtype=float)
    mat=np.column_stack((b-a,c-a))
    if abs(np.linalg.det(mat))<1e-8:return None
    inv=np.linalg.inv(mat)
    v=np.asarray(values,dtype=float)
    return lambda p:v[0]+(inv@(np.asarray(p)-a))@(v[1:]-v[0])
def strips(rows,atlas):
    result=[]
    tex_length=atlas["textureLengthM"]
    for i,(a,b) in enumerate(zip(rows[:-1],rows[1:])):
        key=math.floor(a[0]/CHUNK)
        for side in (-1,1):
            wcol=5 if side<0 else 6
            def coords(r,outer):
                w=r[wcol]
                off=side*(min(HALF-.2,w+MARGIN) if outer else w)
                p=r[1:3]+r[3:5]*off
                uv=[.5+off/(2*HALF),1-(r[0]-key*CHUNK)/tex_length]
                return p,uv
            A,B,C,D=coords(a,False),coords(a,True),coords(b,False),coords(b,True)
            for verts in ((A,C,B),(B,C,D)):
                xy=[v[0] for v in verts];uv=[v[1] for v in verts]
                poly=Polygon(xy)
                if not poly.is_valid or poly.area<1e-5:continue
                mapper=triangle_map(xy,uv)
                if mapper is not None:result.append((key,poly,mapper))
    return result
def overlay(tri,strip,uv,positions,texcoords):
    xy=tri[:,[0,2]]
    height=triangle_map(xy,tri[:,1])
    if height is None:return 0
    area=0
    for piece in parts(Polygon(xy).intersection(strip)):
        if piece.area<1e-7:continue
        for t in constrained_delaunay_triangles(piece).geoms:
            if t.area<1e-8:continue
            pts=list(t.exterior.coords)[:3]
            a,b,c=pts
            if (b[1]-a[1])*(c[0]-a[0])-(b[0]-a[0])*(c[1]-a[1])<0:pts=[a,c,b]
            for x,z in pts:
                u,v=uv((x,z))
                if not -.002<=u<=1.002 or not -.002<=v<=1.002:raise ValueError("Shoulder UV outside atlas")
                positions.extend([round(x,4),round(float(height((x,z))),4),round(z,4)])
                texcoords.extend([round(float(np.clip(u,0,1)),6),round(float(np.clip(v,0,1)),6)])
            area+=t.area
    return area
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","cutout","pavement","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());cut=json.loads((a.cutout/"manifest.json").read_text());atlas=json.loads((a.pavement/"manifest.json").read_text())
    digest=sha(a.surface)
    if cut["surfaceSha256"]!=digest or atlas["surfaceSha256"]!=digest or cut["originUTM"]!=surface["originUTM"] or atlas["originUTM"]!=surface["originUTM"] or atlas["halfWidthM"]!=HALF or atlas["chunkM"]!=CHUNK:raise ValueError("Unregistered shoulder sources")
    origin=np.asarray(surface["originUTM"]);rows=np.asarray(surface["rows"],dtype=float)
    candidates=strips(rows,atlas);polygons=[s[1] for s in candidates];index=STRtree(polygons)
    groups=defaultdict(lambda:{"positions":[],"uv":[],"areaM2":0.})
    for entry in cut["tiles"]:
        path=a.cutout/entry["file"]
        if sha(path)!=entry["sha256"]:raise ValueError("Cutout checksum mismatch")
        t=json.loads(path.read_text())
        e,n=entry["tile"];x,z=np.array([e*1000,n*1000])-origin
        ids=index.query(box(x,z,x+1000,z+1000),predicate="intersects")
        if not len(ids):continue
        vertices=np.asarray(t["positions"],dtype=float).reshape(-1,3)
        tris=vertices[np.asarray(t["indices"]).reshape(-1,3)]
        # Spatially index all actual terrain triangles in this tile.
        terrain_polys=[Polygon(q[:,[0,2]]) for q in tris]
        ti=STRtree(terrain_polys)
        for i in ids:
            key,poly,uv=candidates[int(i)]
            g=groups[key]
            for j in ti.query(poly,predicate="intersects"):
                g["areaM2"]+=overlay(tris[int(j)],poly,uv,g["positions"],g["uv"])
    a.output.mkdir(parents=True,exist_ok=True)
    entries=[]
    for key,g in sorted(groups.items()):
        if not g["positions"]:continue
        if not np.isfinite(g["positions"]).all() or len(g["positions"])%9 or len(g["uv"])*3!=len(g["positions"])*2:raise ValueError("Invalid shoulder mesh")
        name=f"shoulder-{key:03d}.json";path=a.output/name
        save(path,{"schema":1,"chunk":key,"status":"aerial-roadside-material-only","positions":g["positions"],"uv":g["uv"]})
        entries.append({"chunk":key,"file":name,"sha256":sha(path),"triangles":len(g["positions"])//9,"areaM2":round(g["areaM2"],3)})
    if len(entries)<80:raise ValueError("Incomplete roadside detail")
    save(a.output/"manifest.json",{"schema":1,"status":"aerial-roadside-material-only","originUTM":surface["originUTM"],"surfaceSha256":digest,"pavementSha256":sha(a.pavement/"manifest.json"),"chunks":entries,"maxShoulderM":MARGIN,"kerbGeometryVerified":False})
    print(f"{len(entries)} high-resolution roadside chunks; {sum(e['triangles'] for e in entries)} overlay triangles; {sum(e['areaM2'] for e in entries):.1f} m²")
if __name__=="__main__":main()
