"""Reconstruct candidate bridge decks from mapped bridge ways.

The main Nordschleife bridge deck sides follow the existing road edge
vertices; no fabricated change to the driving surface is made. Auxiliary
bridges use endpoint ground estimates and are omitted where the candidate
deck conflicts with the primary ribbon. Tunnels remain unresolved until
their vertical alignment and portals are supported by evidence.
"""
import argparse,json,math,hashlib
from collections import Counter,defaultdict
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,Point
from shapely.ops import linemerge,unary_union
from shapely.strtree import STRtree

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,d):p.write_text(json.dumps(d,separators=(",",":"),allow_nan=False)+"\n")
def tagged(o,k):return o.get(k) not in (None,"no","false","0",False)
def strip(a,b,c,d,out):
    for p in (a,c,b,b,c,d):out.extend(round(float(v),4) for v in p)
def lineparts(g):
    if g.geom_type=="LineString" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for p in g.geoms:yield from lineparts(p)

class Route:
    def __init__(self,rows):
        self.rows=rows
        self.xy=rows[:,1:3]
        self.line=LineString(self.xy)
        self.s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(self.xy,axis=0),axis=1))]
        self.length=self.s[-1]
    def station(self,p):
        return float(self.line.project(Point(p)))
    def sample(self,s):
        s=s%self.length
        i=min(len(self.s)-2,np.searchsorted(self.s,s,side="right")-1)
        t=(s-self.s[i])/(self.s[i+1]-self.s[i])
        return (1-t)*self.rows[i]+t*self.rows[i+1]
    def edge(self,r,side):
        off=-r[5] if side<0 else r[6]
        x,z=r[1:3]+r[3:5]*off
        return np.array([x,r[7 if side<0 else 13]+.18,z])
    def clearance(self,x,z):
        p=Point(x,z)
        s=self.line.project(p);r=self.sample(s)
        offset=float((np.array([x,z])-r[1:3])@r[3:5])
        if not -r[5]-.25<=offset<=r[6]+.25 or self.line.distance(p)>max(r[5:7])+.5:return None
        u=3+3*offset/(r[5] if offset<0 else r[6])
        return float(np.interp(np.clip(u,0,6),np.arange(7),r[7:14]))+.18

def main_mesh(route,line):
    coords=list(line.coords)
    if max(route.line.distance(Point(p)) for p in coords)>2.0:return None
    s=np.array([route.station(p) for p in coords])
    # Unwrap around the timing-line seam; reject non-local matches.
    s=np.unwrap(s*2*np.pi/route.length)*route.length/(2*np.pi)
    lo,hi=float(s.min()),float(s.max())
    if not 2<hi-lo<300 or abs(hi-lo-line.length)>max(4,line.length*.22):return None
    mid=np.concatenate([route.s-route.length,route.s,route.s+route.length])
    stations=np.unique(np.r_[lo,mid[(mid>lo)&(mid<hi)],hi])
    sidewalls=[];underside=[]
    for a,b in zip(stations,stations[1:]):
        r,t=route.sample(a),route.sample(b)
        L,R=route.edge(r,-1),route.edge(r,1)
        M,N=route.edge(t,-1),route.edge(t,1)
        down=np.array([0,.65,0])
        strip(L,L-down,M,M-down,sidewalls);strip(R-down,R,N-down,N,sidewalls)
        strip(L-down,R-down,M-down,N-down,underside)
    return {"deck":[],"structure":sidewalls+underside},[lo%route.length,hi%route.length]

def auxiliary_mesh(route,points,width):
    xy=np.array([(p[0],p[2]) for p in points],dtype=float)
    distance=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))]
    length=distance[-1]
    if length<2 or length>350:return None,"extent"
    y0,y1=points[0][1]+.18,points[-1][1]+.18
    if abs(y1-y0)/length>.16:return None,"endpoint-grade"
    tangent=np.empty_like(xy);tangent[0]=xy[1]-xy[0];tangent[-1]=xy[-1]-xy[-2]
    tangent[1:-1]=xy[2:]-xy[:-2]
    norm=np.linalg.norm(tangent,axis=1)
    if np.any(norm<.001):return None,"degenerate"
    tangent/=norm[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    y=y0+(y1-y0)*distance/length
    left=xy-right*width/2;right=xy+right*width/2
    # Reject any near-primary overlap unless the entire inferred bridge
    # is clearly above it. This is a conservative visualization check,
    # not a certified clearance or road survey.
    for i in range(len(xy)-1):
        for t in np.linspace(0,1,max(2,math.ceil(distance[i+1]-distance[i])+1)):
            for u in (-1,-.5,0,.5,1):
                a=(1-u)*left[i]/2+(1+u)*right[i]/2
                b=(1-u)*left[i+1]/2+(1+u)*right[i+1]/2
                x,z=(1-t)*a+t*b
                main=route.clearance(x,z)
                if main is not None and (1-t)*y[i]+t*y[i+1]-.65<main+3.0:return None,"primary-overlap-or-clearance"
    top=[];structure=[]
    for i in range(len(xy)-1):
        L=np.array([left[i,0],y[i],left[i,1]])
        R=np.array([right[i,0],y[i],right[i,1]])
        M=np.array([left[i+1,0],y[i+1],left[i+1,1]])
        N=np.array([right[i+1,0],y[i+1],right[i+1,1]])
        down=np.array([0,.65,0])
        strip(L,R,M,N,top);strip(L,L-down,M,M-down,structure)
        strip(R-down,R,N-down,N,structure);strip(L-down,R-down,M-down,N-down,structure)
    return {"deck":top,"structure":structure},None

def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","surface"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    mf=a.scene/"manifest.json";m=json.loads(mf.read_text());surface=json.loads(a.surface.read_text())
    if m["originUTM"]!=surface["originUTM"] or m.get("gradeSeparated"):raise ValueError("Wrong scene registration")
    route=Route(np.asarray(surface["rows"],dtype=float))
    counts=Counter();report=[];byid=defaultdict(list)
    for entry in m["chunks"]:
        f=a.scene/entry["file"]
        if sha(f)!=entry["sha256"]:raise ValueError("Scene checksum mismatch")
        d=json.loads(f.read_text())
        for o in d["objects"]:
            if o["type"]=="road" and (tagged(o,"bridge") or tagged(o,"tunnel")):
                byid[o["id"]].append((entry,o))
    updates=defaultdict(list)
    for ident,items in sorted(byid.items()):
        obj=items[0][1]
        if tagged(obj,"tunnel"):
            counts["unresolvedTunnels"]+=1
            report.append({"id":ident,"name":obj.get("name"),"status":"tunnel-vertical-alignment-unresolved"});continue
        lines=[];heights={}
        for entry,o in items:
            coords=[(x,z) for x,y,z in o["points"]]
            if len(coords)<2:continue
            for x,y,z in o["points"]:heights[(x,z)]=y
            line=LineString(coords)
            if line.length>.1:lines.append(line)
        if not lines:continue
        merged=unary_union(lines)
        if merged.geom_type=="MultiLineString":merged=linemerge(merged)
        pieces=list(lineparts(merged))
        # Never fit a separate bridge deck to disconnected clipped ways.
        if len(pieces)!=1:
            counts["unresolvedBridges"]+=1;report.append({"id":ident,"status":"disconnected-map-segments"});continue
        line=pieces[0]
        main=main_mesh(route,line) if obj.get("subtype")=="raceway" else None
        width=obj.get("width");mapped=isinstance(width,(int,float)) and 1<=width<=30
        width=float(width) if mapped else (3.0 if obj.get("subtype") in ("footway","path","cycleway") else 8.0)
        if main:
            meshes,extent=main;kind="primary-candidate-structure";counts["primaryBridges"]+=1
        else:
            coords=list(line.coords)
            if any(p not in heights for p in coords):
                counts["unresolvedBridges"]+=1;report.append({"id":ident,"status":"unregistered-intersection-vertex"});continue
            meshes,reason=auxiliary_mesh(route,[(x,heights[x,z],z) for x,z in coords],width)
            if meshes is None:
                counts["unresolvedBridges"]+=1;report.append({"id":ident,"name":obj.get("name"),"status":reason});continue
            kind="auxiliary-endpoint-height-candidate";extent=None;counts["auxiliaryBridges"]+=1
        if not all(len(v)%9==0 and np.isfinite(v).all() for v in meshes.values()):raise ValueError("Invalid bridge mesh")
        # Assign to its original chunk nearest the midpoint. Full objects
        # are retained, avoiding deck seams across chunk boundaries.
        center=line.interpolate(.5,normalized=True)
        entry=min((e for e,o in items),key=lambda e:(center.x-(e["chunk"][0]+.5)*250)**2+(center.y-(e["chunk"][1]+.5)*250)**2)
        updates[entry["file"]].append({"type":"bridgeStructure","id":ident,"name":obj.get("name"),"status":kind,"meshes":meshes,"heightVerified":False,"widthVerified":False})
        report.append({"id":ident,"name":obj.get("name"),"status":kind,"mappedWidthUsed":mapped,"extentM":extent})
        counts["triangles"]+=sum(len(v)//9 for v in meshes.values())
    for entry in m["chunks"]:
        if entry["file"] not in updates:continue
        f=a.scene/entry["file"];d=json.loads(f.read_text());d["objects"].extend(updates[entry["file"]]);save(f,d);entry["sha256"]=sha(f);entry["objects"]=len(d["objects"])
    m["counts"]["bridgeStructure"]=counts["primaryBridges"]+counts["auxiliaryBridges"]
    m["gradeSeparated"]={"status":"mapped-bridge-candidates-not-survey","counts":dict(counts),"report":report,"surfaceSha256":sha(a.surface),"heightVerified":False}
    save(mf,m);print(json.dumps(m["gradeSeparated"]["counts"],indent=2))
if __name__=="__main__":main()
