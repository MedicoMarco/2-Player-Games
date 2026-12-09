"""Isolated test of portal approach excavations on existing terrain triangles.

Only modify off-track terrain outside the road and textured shoulder ribbon.
The original terrain and race assets are never overwritten. The openings
are illustrative game models, not surveyed portal geometry.
"""
import argparse,hashlib,json,math
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon,Point,LineString,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import constrained_delaunay_triangles

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,d):p.write_text(json.dumps(d,separators=(",",":"),allow_nan=False)+"\n")
def parts(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for q in g.geoms:yield from parts(q)
def triangulate(g):
    for p in parts(g):
        for t in constrained_delaunay_triangles(p).geoms:
            if t.area>1e-8:yield np.asarray(t.exterior.coords[:3])
def upward(p):
    p=np.asarray(p)
    if np.cross(p[1]-p[0],p[2]-p[0])[1]<0:p=p[[0,2,1]]
    return p
def quad(a,b,c,d):
    return [*a,*b,*c,*b,*d,*c]

class Tile:
    def __init__(self,data):
        self.data=data
        self.v=np.asarray(data["positions"],dtype=float).reshape(-1,3)
        self.idx=np.asarray(data["indices"],dtype=int).reshape(-1,3)
        self.tris=self.v[self.idx]
        self.polys=[Polygon(t[:,[0,2]]) for t in self.tris]
        self.index=STRtree(self.polys)
    def interpolate(self,i,p):
        t=self.tris[i];a,b,c=t[:,[0,2]]
        u,v=np.linalg.solve(np.column_stack((b-a,c-a)),np.asarray(p)-a)
        return float(t[0,1]+u*(t[1,1]-t[0,1])+v*(t[2,1]-t[0,1]))
    def height(self,p):
        pt=Point(p);ids=self.index.query(pt.buffer(.00001),predicate="intersects")
        if not len(ids):raise ValueError("Missing approach terrain")
        i=min(ids,key=lambda i:self.polys[i].distance(pt))
        return self.interpolate(i,p)
    def cut(self,holes):
        patch=unary_union(holes);v=self.v.tolist();idx=[];removed=0.
        touched=set(self.index.query(patch,predicate="intersects"))
        for i,tri in enumerate(self.idx):
            if i not in touched:idx.extend(tri.tolist());continue
            p=self.polys[i];rest=p.difference(patch);area=0.
            for xy in triangulate(rest):
                xyz=upward([[x,self.interpolate(i,(x,z)),z] for x,z in xy])
                idx.extend(range(len(v),len(v)+3));v.extend(xyz.tolist());area+=Polygon(xy).area
            if abs(area-rest.area)>.0001:raise ValueError("Cut triangulation coverage")
            removed+=p.area-area
        if abs(removed-patch.area)>.001:raise ValueError("Incomplete or overlapping portal cuts")
        return {**self.data,"positions":np.round(np.asarray(v).ravel(),5).tolist(),"indices":idx,
                "portalCutAreaM2":round(removed,5)}

def ramp_profile(stations,base,floor,grade=.18,max_fill=0.):
    """Fit a grade-limited excavation below existing ground, keeping both ends.
    Prefer the straight ramp, then lower it only as much as terrain requires.
    No raising of existing ground or alteration of the racing ribbon.
    """
    s=np.asarray(stations,dtype=float);base=np.asarray(base,dtype=float)
    end=base[-1];length=s[-1]
    if np.max(np.abs(end-floor))/length>grade+1e-8:return None
    y=floor+(s[:,None]/length)*(end-floor)
    if np.min(base-y)<-max(.12,max_fill):
        # The lower envelope is continuous and grade limited in the
        # longitudinal direction, including across a shallow terrain dip.
        envelope=np.min(base[None,:,:]+max_fill+grade*np.abs(s[:,None,None]-s[None,:,None]),axis=1)
        y=np.minimum(y,envelope)
        if np.max(np.abs(y[0]-floor))>.00001 or np.max(np.abs(y[-1]-end))>.00001:return None
        # Limit the alternative excavation depth and lateral slope.
        if np.max(base-y)>5.:return None
    if np.max(np.abs(np.diff(y,axis=0))/np.diff(s)[:,None])>grade+1e-7:return None
    if np.min(base-y)<-max(.12,max_fill)-1e-8:return None
    if max_fill and np.max(base-y)>5.:return None
    return y

def opening(section,tile,protected,diagnostics=None,max_fill=0.):
    c=np.asarray(section["centerXZ"]);n=np.asarray(section["normalXZ"]);d=np.asarray(section["outwardXZ"])
    floor=section["floorM"];w=section["widthM"]/2+.25
    if not np.allclose([np.linalg.norm(n),np.linalg.norm(d),n@d],[1,1,0],atol=.001):return None
    rejected=[]
    for length in (6.,8.,10.,12.,15.,7.,9.,11.,13.,14.,16.,18.,20.):
        def p(s,u):return c+d*s+n*u
        poly=Polygon([p(0,-w),p(length,-w),p(length,w),p(0,w)])
        if protected.intersects(poly):
            rejected.append([length,'protected-ribbon']);continue
        try:
            stations=np.linspace(0,length,int(length*4)+1)
            lateral=np.linspace(-w,w,9)
            base=np.array([[tile.height(p(s,u)) for u in lateral] for s in stations])
            y=ramp_profile(stations,base,floor,max_fill=max_fill)
            if y is None:
                rejected.append([length,'grade-or-terrain-support']);continue
            if np.max(np.abs(np.diff(y,axis=1))/np.diff(lateral)[None,:])>.35:
                rejected.append([length,'cross-slope']);continue
        except ValueError:
            rejected.append([length,'missing-terrain']);continue
        ramp=[];walls=[]
        for i in range(len(stations)-1):
            for j in range(len(lateral)-1):
                def v(a,b):
                    x,z=p(stations[a],lateral[b]);return np.array([x,y[a,b],z])
                for t in ([v(i,j),v(i+1,j),v(i,j+1)],[v(i,j+1),v(i+1,j),v(i+1,j+1)]):
                    ramp.extend(upward(t).ravel().tolist())
            for j in (0,-1):
                def q(a,top):
                    x,z=p(stations[a],lateral[j]);return [x,base[a,j] if top else y[a,j],z]
                walls.extend(quad(q(i,False),q(i,True),q(i+1,False),q(i+1,True)))
        return poly,{"ramp":ramp,"retainingWalls":walls,"lengthM":length,"maxGrade":float(np.max(np.abs(np.diff(y,axis=0))/np.diff(stations)[:,None])),"maxFillM":round(float(max(0.,np.max(y-base))),4),"maxCutM":round(float(max(0.,np.max(base-y))),4),"fillIsProvisional":bool(max_fill)}
    if diagnostics is not None:diagnostics.extend(rejected)
    return None

def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","cutout","candidates","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());cm=json.loads((a.cutout/"manifest.json").read_text())
    if cm["surfaceSha256"]!=sha(a.surface):raise ValueError("Surface registration")
    rows=np.asarray(surface["rows"]);xy=rows[:,1:3];n=rows[:,3:5]
    l=xy-n*(rows[:,5,None]+3.2);r=xy+n*(rows[:,6,None]+3.2)
    protected=unary_union([Polygon([l[i],l[i+1],r[i+1],r[i]]).buffer(0) for i in range(len(l)-1)])
    origin=np.asarray(surface["originUTM"])
    manifest=json.loads((a.candidates/"manifest.json").read_text())
    tiles={tuple(t["tile"]):t for t in cm["tiles"]};cache={};holes={};reports=[]
    a.output.mkdir(parents=True,exist_ok=True)
    for entry in manifest["report"]:
        if not entry["candidate"]:continue
        f=a.candidates/entry["file"]
        if sha(f)!=entry["sha256"]:raise ValueError("Candidate checksum")
        obj=json.loads(f.read_text());proposals=[];diagnostics=[]
        for section in obj["portalSections"]:
            c=np.asarray(section["centerXZ"]);key=tuple(int(v) for v in np.floor((c+origin)/1000))
            if key not in tiles:break
            if key not in cache:
                path=a.cutout/tiles[key]["file"]
                if sha(path)!=tiles[key]["sha256"]:raise ValueError("Terrain checksum")
                cache[key]=Tile(json.loads(path.read_text()))
            item=opening(section,cache[key],protected,diagnostics)
            if item is None:
                # Preserve all previously accepted cuts. A bounded fill is
                # a separate visual candidate with retaining walls to ground.
                item=opening(section,cache[key],protected,diagnostics,max_fill=.6)
            if item is None:break
            poly,mesh=item
            x,z=np.asarray(key)*1000-origin
            if not box(x,z,x+1000,z+1000).covers(poly):break
            if any(poly.intersects(q) for q in holes.get(key,[])):break
            proposals.append((key,poly,mesh))
        if len(proposals)!=2:
            reports.append({"id":entry["id"],"accepted":False,"reason":"approach-opening-conflict-or-grade","failedPortalIndex":len(proposals),"lengthTrials":diagnostics});continue
        if proposals[0][1].intersects(proposals[1][1]):
            reports.append({"id":entry["id"],"accepted":False,"reason":"overlapping-openings"});continue
        for key,poly,mesh in proposals:holes.setdefault(key,[]).append(poly)
        file=entry["file"];save(a.output/file,{**obj,"status":"isolated-tunnel-and-approaches-not-installed","approaches":[m for _,_,m in proposals]})
        reports.append({"id":entry["id"],"accepted":True,"file":file,"sha256":sha(a.output/file)})
    output=[]
    for key,polys in holes.items():
        name=tiles[key]["file"];save(a.output/name,cache[key].cut(polys))
        output.append({"tile":list(key),"file":name,"sha256":sha(a.output/name)})
    result={"status":"isolated-portal-opening-review-not-installed","surfaceSha256":sha(a.surface),
            "sourceCutoutSha256":sha(a.cutout/"manifest.json"),"acceptedCount":sum(r["accepted"] for r in reports),
            "tiles":output,"report":reports}
    save(a.output/"manifest.json",result);print(json.dumps(result,indent=2))
if __name__=="__main__":main()
