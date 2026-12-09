"""Detect plausible painted kerb strips in registered aerial material.

A kerb candidate requires repeated red/neutral-white bands close to the
candidate road edge. Its raised surface is a 4 cm illustrative treatment
of the existing terrain triangles, never a measured kerb height.
"""
import argparse,json,hashlib,math
from pathlib import Path
import numpy as np
from PIL import Image
from shapely.geometry import Polygon
from shapely.strtree import STRtree
from shapely import constrained_delaunay_triangles

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,o):p.write_text(json.dumps(o,separators=(",",":"),allow_nan=False)+"\n")
def parts(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for q in g.geoms:yield from parts(q)
def detect(rgb,edge,side,step=.2,half=12):
    # Evaluate three adjacent pixels immediately outside the road. Require
    # a red and a light neutral population and several alternating runs.
    h,w,_=rgb.shape
    u=half+side*(edge[:,None]+np.array([.15,.35,.55,.75]))
    index=np.clip(np.floor(u/step).astype(int),0,w-1)
    color=rgb[np.arange(h)[:,None],index].astype(float)
    r,g,b=color.transpose(2,0,1)
    red=(r>85)&(r-g>23)&(r-b>19)&(r>1.22*g)&(r>1.18*b)
    white=(np.min(color,axis=2)>145)&(np.ptp(color,axis=2)<35)
    near=(u>0)&(u<2*half)
    red&=near;white&=near
    hit=np.zeros(h,dtype=bool)
    for i in range(0,h,5):
        lo=max(0,i-25);hi=min(h,i+30)
        rr=red[lo:hi];ww=white[lo:hi]
        if len(rr)<30:continue
        # The same lateral columns must show both colors, not separate
        # nearby objects. At least two columns must support the strip.
        supported=(rr.mean(axis=0)>.12)&(ww.mean(axis=0)>.12)
        if supported.sum()<2:continue
        redrows=rr[:,supported].mean(axis=1)>=.5
        whiterows=ww[:,supported].mean(axis=1)>=.5
        labels=np.where(redrows,1,np.where(whiterows,2,0))
        labels=labels[labels!=0]
        if len(labels)<12 or np.count_nonzero(np.diff(labels))<3:continue
        if not (red[max(0,i-5):min(h,i+10)].any() or white[max(0,i-5):min(h,i+10)].any()):continue
        hit[i:min(i+5,h)]=True
    # Remove isolated short candidates. Endpoints of the atlas are not
    # extended across a gap without evidence.
    transitions=np.flatnonzero(np.diff(np.r_[False,hit,False]))
    return [(int(a),int(b)) for a,b in transitions.reshape(-1,2) if b-a>=15]
def bands(rows,key,atlas,rgb):
    length=rows[-1,0];step=atlas["stepM"];half=atlas["halfWidthM"]
    texlen=atlas["textureLengthM"];start=key*atlas["chunkM"]
    d=start+(np.arange(len(rgb))+.5)*step
    core=min(len(rgb),int(math.ceil((min(length,start+atlas["chunkM"])-start)/step)))
    result=[]
    for side in (-1,1):
        col=5 if side<0 else 6
        edge=np.interp(d%length,rows[:,0],rows[:,col])
        for a,b in detect(rgb,edge,side,step,half):
            a=max(a,0);b=min(b,core)
            if b-a<15:continue
            # 0.8 m nominal strip, located at the detected candidate
            # pavement edge, clipped to valid atlas coordinates.
            stations=np.arange(a,b+1)*step
            width=np.interp((start+stations)%length,rows[:,0],rows[:,col])
            inner=.5+side*width/(2*half)
            outer=.5+side*np.minimum(width+.8,half-.1)/(2*half)
            v=1-stations/texlen
            poly=Polygon(np.r_[np.column_stack((inner,v)),np.column_stack((outer,v))[::-1]])
            if poly.is_valid and poly.area>1e-8:result.append((poly,side,float(start+a*step),float(start+b*step)))
    return result
# Manually inspected, native-resolution DOP20 excerpts. Coordinates are
# conservative pixel bounds in the exact registered atlas files. They are
# visual candidates only; never carry these annotations to revised imagery.
VISUAL_BANDS={
    "806aae0acaf84c53fe2581723a8b2cfa7b21a4d62926c54ec482e38dfc185fb5":
        [(0,-1,[(720,25,32),(780,25,32),(830,25,32)])],
    "12d1eef104d6adb6b5187fe46ccb4007c1d71589809297ff7a5d8f7df503a6f5":
        [(1,-1,[(40,29,35),(110,29,35),(180,29,35)])],
    "a58317685d6746774e9da38bd1854560cca59f260d8181b8d434f5df00c49b0b":
        [(2,1,[(700,77,83),(780,77,83),(860,76,82),(960,75,81),(980,75,81)])],
    "67001e8710934e5d5f1fc3b94b257b41a1fb3f02d6aee03a5594b2ba6269905e":
        [(6,1,[(1080,74,81),(1140,73,81),(1200,73,81),(1230,74,81)])],
    # Pale repeated edge strips in the registered T13-width revision.
    # Their colors are partly washed out in DOP20; geometry is provisional.
    "66b9b9ec8afcdf095b67f67f5ad7c114b58aac2b4b52029f081649a8036e4542":
        [(9,1,[(560,74,80),(610,74,81),(660,74,81),(710,73,80),(760,72,80),(795,72,79)])],
    "3250b409776c95c815197b8922a9136ce754c216da1b0647070ed26a03b206e3":
        [(12,-1,[(175,32,39),(260,32,39),(350,32,39),(440,32,39),(530,32,39),(620,32,39),(710,33,39),(790,33,39)])],
    "753e180d522069f842b9562336e8d4038599113fa41824249337f6af6cff9b66":
        [(15,1,[(700,74,81),(780,75,82),(860,75,82),(940,76,83),(1020,76,83),(1100,76,83),(1180,77,83)])],
    "7badd668f9a3551463706da2c37215bb0e285293a1d2d18938b6ae2f929f4eb4":
        [(24,-1,[(330,32,39),(500,32,39),(650,32,39),(800,31,38),(1000,31,38),(1190,31,38)])],
    "90a498fa6db10ef8a68bf0abe87a68a946a48a5ccd29bd4543a79ad34bc34275":
        [(25,-1,[(25,32,39),(90,32,39),(170,32,39)])],
    "642f189a165cfa457bac3ed18d245116f166b4aabf271396dcfdcbc63a369682":
        [(26,1,[(40,77,83),(120,83,89),(210,88,94),(300,90,97),(390,91,97)])],
    "6b18aad3fc6147a84cca44e96f0f850e837c6f421daca11beda4779a149465f9":
        [(29,1,[(625,79,86),(750,79,86),(850,79,86),(970,79,85),(1060,79,85)])],
    "a6b5e2dfa3a626eb7241581f6c29d87f33673ad925635e1b8b6b904e762ab1aa":
        [(32,-1,[(20,32,40),(120,33,40),(220,32,39)]),
         (32,-1,[(290,30,38),(380,30,38),(480,29,37),(580,29,36),(650,29,36)])],
    "218141a99e2ed6a35864c2609b8181a5f93bc6e60ace126173f0eba7f7b88dc9":
        [(36,1,[(70,81,88),(150,84,91),(250,85,92),(350,83,90),(440,81,89),(510,81,88)])],
    "6635d99ad582d14b109ccdd60fe11ffde033a2bc1149bb587981916c5dd59d97":
        [(31,1,[(260,81,88),(390,81,88),(520,82,89),(660,82,89),(800,82,89)]),
         (31,-1,[(990,34,41),(1080,34,41),(1190,35,42)])],
}
def visual_bands(rows,entry,atlas):
    result=[]
    step=atlas["stepM"];half=atlas["halfWidthM"]
    if step!=.2 or half!=12 or atlas["size"]!=[120,1270]:return result
    for key,side,points in VISUAL_BANDS.get(entry["sha256"],[]):
        if entry["chunk"]!=key:continue
        samples=np.arange(points[0][0],points[-1][0]+1)
        p=np.asarray(points,dtype=float)
        start=entry["startM"];stations=start+samples*step
        edge=np.interp(stations,rows[:,0],rows[:,5 if side<0 else 6])
        # Respect the actual candidate road envelope; the manual annotation
        # cannot lift pixels inside the drivable road.
        edgepx=(half+side*edge)/step
        lo=np.interp(samples,p[:,0],p[:,1])
        hi=np.interp(samples,p[:,0],p[:,2])
        if side<0:hi=np.minimum(hi,edgepx)
        else:lo=np.maximum(lo,edgepx)
        valid=(hi-lo>=1)&(stations<=entry["endM"])
        changes=np.flatnonzero(np.diff(np.r_[False,valid,False]))
        for a,b in changes.reshape(-1,2):
            if b-a<15:continue
            v=1-samples[a:b]*step/atlas["textureLengthM"]
            poly=Polygon(np.r_[np.column_stack((lo[a:b]/120,v)),np.column_stack((hi[a:b]/120,v))[::-1]])
            if poly.is_valid and poly.area>1e-8:
                result.append((poly,side,float(stations[a]),float(stations[b-1])))
    return result
def unchanged_visual_reference(rows,oldrows,entry,oldentry,atlas,oldatlas):
    """Reuse a source annotation only if the underlying imagery and its
    lateral world registration over the annotated strip are unchanged."""
    if any(atlas[k]!=oldatlas[k] for k in ("sourceAerialSha256","originUTM","stepM","halfWidthM","size","textureLengthM","chunkM")):return False
    if any(entry[k]!=oldentry[k] for k in ("chunk","startM","endM")):return False
    if rows.shape!=oldrows.shape or not np.array_equal(rows[:,:5],oldrows[:,:5]):return False
    for key,side,points in VISUAL_BANDS.get(oldentry["sha256"],[]):
        lo=entry["startM"]+points[0][0]*atlas["stepM"]
        hi=entry["startM"]+points[-1][0]*atlas["stepM"]
        a=max(0,np.searchsorted(rows[:,0],lo)-1)
        b=min(len(rows),np.searchsorted(rows[:,0],hi)+1)
        col=5 if side<0 else 6
        if key!=entry["chunk"] or not np.array_equal(rows[a:b,col],oldrows[a:b,col]):return False
    return True
def build_mesh(shoulder,regions):
    positions=np.asarray(shoulder["positions"],dtype=float).reshape(-1,3,3)
    uv=np.asarray(shoulder["uv"],dtype=float).reshape(-1,3,2)
    polygons=[r[0] for r in regions]
    if not polygons:return [],[]
    tree=STRtree(polygons);out=[];tex=[]
    for tri,coords in zip(positions,uv):
        a,b,c=coords
        m=np.column_stack((b-a,c-a));det=np.linalg.det(m)
        if abs(det)<1e-12:continue
        p=Polygon(coords);inv=np.linalg.inv(m)
        for k in tree.query(p,predicate="intersects"):
            for piece in parts(p.intersection(polygons[int(k)])):
                if piece.area<1e-11:continue
                for t in constrained_delaunay_triangles(piece).geoms:
                    if t.area<1e-12:continue
                    xyz=[];tuv=list(t.exterior.coords)[:3]
                    for point in tuv:
                        v=inv@(np.asarray(point)-a)
                        q=tri[0]+v[0]*(tri[1]-tri[0])+v[1]*(tri[2]-tri[0])
                        q[1]+=.04
                        xyz.append(q)
                    # Winding must face the sky regardless of UV mirroring.
                    if np.cross(xyz[1]-xyz[0],xyz[2]-xyz[0])[1]<0:
                        xyz[1],xyz[2]=xyz[2],xyz[1];tuv[1],tuv[2]=tuv[2],tuv[1]
                    for q,point in zip(xyz,tuv):
                        out.extend(np.round(q,4).tolist());tex.extend(np.round(point,6).tolist())
    return out,tex
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","pavement","roadside","output"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--visual-reference",type=Path)
    p.add_argument("--visual-reference-surface",type=Path)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());atlas=json.loads((a.pavement/"manifest.json").read_text());shoulder=json.loads((a.roadside/"manifest.json").read_text())
    digest=sha(a.surface)
    if atlas["surfaceSha256"]!=digest or shoulder["surfaceSha256"]!=digest or shoulder["pavementSha256"]!=sha(a.pavement/"manifest.json"):raise ValueError("Kerb source mismatch")
    rows=np.asarray(surface["rows"],dtype=float);bykey={e["chunk"]:e for e in shoulder["chunks"]}
    oldatlas=None;oldrows=None;oldentries={}
    if bool(a.visual_reference)!=bool(a.visual_reference_surface):raise ValueError("Both visual reference inputs required")
    if a.visual_reference:
        oldatlas=json.loads((a.visual_reference/"manifest.json").read_text())
        if oldatlas["surfaceSha256"]!=sha(a.visual_reference_surface):raise ValueError("Visual reference registration")
        oldrows=np.asarray(json.loads(a.visual_reference_surface.read_text())["rows"],dtype=float)
        oldentries={e["chunk"]:e for e in oldatlas["chunks"]}
    a.output.mkdir(parents=True,exist_ok=True);entries=[];ranges=[]
    for e in atlas["chunks"]:
        key=e["chunk"]
        if key not in bykey:continue
        img=a.pavement/e["file"];ref=bykey[key];source=a.roadside/ref["file"]
        if sha(img)!=e["sha256"] or sha(source)!=ref["sha256"]:raise ValueError("Kerb source checksum")
        with Image.open(img) as im:rgb=np.asarray(im.convert("RGB"))
        regions=bands(rows,key,atlas,rgb)
        manual=visual_bands(rows,e,atlas)
        old=oldentries.get(key)
        if not manual and old and old["sha256"] in VISUAL_BANDS and unchanged_visual_reference(rows,oldrows,e,old,atlas,oldatlas):
            if sha(a.visual_reference/old["file"])!=old["sha256"]:raise ValueError("Visual source checksum")
            manual=visual_bands(rows,old,atlas)
        # Prevent duplicate raised meshes where automatic and manual evidence
        # overlap. The original photographic colors remain unchanged.
        manual=[q for q in manual if not any(q[0].intersects(p[0]) for p in regions)]
        regions.extend(manual)
        if not regions:continue
        pos,uv=build_mesh(json.loads(source.read_text()),regions)
        if not pos:continue
        if not np.isfinite(pos).all() or len(pos)%9 or len(uv)*3!=len(pos)*2:raise ValueError("Invalid kerb mesh")
        name=f"kerb-{key:03d}.json";path=a.output/name
        save(path,{"schema":1,"chunk":key,"status":"illustrative-painted-kerb-candidates","positions":pos,"uv":uv})
        entries.append({"chunk":key,"file":name,"sha256":sha(path),"triangles":len(pos)//9})
        ranges.extend({"chunk":key,"side":s,"fromM":round(lo,2),"toM":round(hi,2),"verified":False,"evidence":"manual-registered-image" if any(poly is q[0] for q in manual) else "automatic-color-candidate"} for poly,s,lo,hi in regions)
    save(a.output/"manifest.json",{"schema":1,"status":"illustrative-painted-kerb-candidates","originUTM":surface["originUTM"],"surfaceSha256":digest,"roadsideSha256":sha(a.roadside/"manifest.json"),"chunks":entries,"ranges":ranges,"nominalLiftM":.04,"heightVerified":False})
    print(f"{len(entries)} kerb chunks; {len(ranges)} candidate ranges; {sum(e['triangles'] for e in entries)} triangles")
if __name__=="__main__":main()
