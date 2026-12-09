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
from shapely.geometry import LineString,Point,Polygon
from shapely import constrained_delaunay_triangles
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
    # Validate the complete mapped way, not just its vertices. Sparse map
    # segments can cut across a bend even when both endpoints match the route.
    if not route.line.buffer(2.0).covers(line):return None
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

def auxiliary_mesh(route,points,width,deck_heights=None):
    xy=np.array([(p[0],p[2]) for p in points],dtype=float)
    distance=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))]
    length=distance[-1]
    if length<2 or length>350:return None,"extent"
    y0,y1=points[0][1]+.18,points[-1][1]+.18
    if deck_heights is None and abs(y1-y0)/length>.16:return None,"endpoint-grade"
    tangent=np.empty_like(xy);tangent[0]=xy[1]-xy[0];tangent[-1]=xy[-1]-xy[-2]
    tangent[1:-1]=xy[2:]-xy[:-2]
    norm=np.linalg.norm(tangent,axis=1)
    if np.any(norm<.001):return None,"degenerate"
    tangent/=norm[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    y=y0+(y1-y0)*distance/length if deck_heights is None else np.asarray(deck_heights,dtype=float)
    if y.shape!=distance.shape or not np.isfinite(y).all():return None,"invalid-deck-heights"
    if np.any(np.abs(np.diff(y))/np.maximum(np.diff(distance),1e-8)>.16):return None,"deck-grade"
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

def dom_bridge_mesh(route,line,review):
    # DOM1 resolves the upper deck, not the structural underside. A four
    # metre illustrative width and 0.65 m nominal thickness remain inferred.
    if review.get("status")!="upper-surface-review-not-survey" or review.get("id")!="way/29898554" or review.get("offsetsM")!=list(range(-5,6)):
        return None,"invalid-dom-reference"
    crossing=line.intersection(route.line)
    if crossing.geom_type!="Point":return None,"dom-crossing"
    at=line.project(crossing)
    rs=route.station(crossing.coords[0])
    if abs(at-review["crossingBridgeStationM"])>.05 or abs(route.sample(rs)[10]-review["candidateRoadElevationM"])>.05:
        return None,"dom-registration"
    stations=np.asarray([p["stationM"] for p in review["profiles"]],dtype=float)
    values=np.asarray([p["upperSurfaceM"] for p in review["profiles"]],dtype=float)
    if len(stations)<3 or values.shape!=(len(stations),11) or not np.isfinite(values).all() or not np.array_equal(stations,np.arange(len(stations))) or not 0<=line.length-stations[-1]<1.01:
        return None,"dom-profile-coverage"
    central=values[:,4:7]
    h=np.median(central,axis=1)
    # A single contaminated endpoint pixel may come from the adjoining
    # terrain/vegetation. Require two agreeing central samples, and allow
    # at most one such row at either endpoint, never inside the deck.
    spread=np.ptp(central,axis=1)
    noisy=np.flatnonzero(spread>.25)
    if len(noisy)>1 or any(i not in (0,len(h)-1) for i in noisy):
        return None,"dom-inconsistent-deck"
    if np.any(np.sum(np.abs(central-h[:,None])<=.125,axis=1)<2):
        return None,"dom-inconsistent-deck"
    if np.max(np.abs(np.diff(h)))>.16:return None,"dom-steep-deck"
    # Preserve surveyed upper-surface sample stations; extend only the
    # final sub-metre interval using the last measured elevation.
    s=np.r_[stations,line.length] if line.length-stations[-1]>.001 else stations
    xy=np.asarray([line.interpolate(float(v)).coords[0] for v in s])
    heights=np.interp(s,stations,h)
    return auxiliary_mesh(route,[(x,y,z) for (x,z),y in zip(xy,heights)],4.,deck_heights=heights)

def unresolved_alignment(route,line,width,mapped):
    """Report source geometry and its relation to the candidate road.
    These values guide independent image/survey review; they are not measurements
    of the actual deck and never change the road or relax clearance checks.
    """
    stations=np.linspace(0,line.length,max(2,int(math.ceil(line.length))+1))
    gaps=[];chainage=[]
    for s in stations:
        p=line.interpolate(float(s))
        at=route.station((p.x,p.y));row=route.sample(at)
        offset=float((np.array([p.x,p.y])-row[1:3])@row[3:5])
        gaps.append(abs(offset)-row[5 if offset<0 else 6])
        chainage.append(at)
    return {"lengthM":round(float(line.length),3),"candidateWidthM":width,
            "mappedWidthUsed":mapped,"midpointXZ":[round(float(v),3) for v in line.interpolate(.5,normalized=True).coords[0]],
            "routeChainageM":[round(float(v),3) for v in (chainage[0],chainage[len(chainage)//2],chainage[-1])],
            "candidateEdgeGapM":[round(float(min(gaps)),3),round(float(max(gaps)),3)]}

def polygonparts(g):
    if g.geom_type=="Polygon" and not g.is_empty:yield g
    elif hasattr(g,"geoms"):
        for p in g.geoms:yield from polygonparts(p)

def adjacent_pit_mesh(route,points,width):
    """Separate an adjacent, nearly parallel mapped pit deck from the
    primary candidate ribbon. No inferred deck is placed across the road.
    This is a conservative visual approximation, not a measured bridge."""
    xy=np.asarray([(p[0],p[2]) for p in points],dtype=float)
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))]
    length=s[-1]
    if not 2<length<350 or np.min(np.diff(s))<.001:return None,"pit-extent"
    y0,y1=points[0][1]+.18,points[-1][1]+.18
    if abs(y1-y0)/length>.16:return None,"pit-endpoint-grade"
    # Check all metre-spaced samples for parallelism, separation, and
    # a consistent side. A crossing or a centerline on the main road
    # is not an adjacent pit lane.
    stations=np.linspace(0,length,int(math.ceil(length))+1)
    p=np.column_stack([np.interp(stations,s,xy[:,k]) for k in (0,1)])
    signed=[]
    for i,pt in enumerate(p):
        r=route.sample(route.station(pt))
        normal=r[3:5];normal=normal/max(1e-8,np.linalg.norm(normal))
        t=p[min(i+1,len(p)-1)]-p[max(0,i-1)]
        t=t/max(1e-8,np.linalg.norm(t))
        d=float((pt-r[1:3])@normal);w=r[5 if d<0 else 6]
        if abs(t@normal)>.42 or abs(d)<w+.1 or abs(d)>w+20:return None,"pit-not-parallel-or-separated"
        signed.append(d)
    if min(signed)*max(signed)<=0:return None,"pit-crossing"
    # Construct the exact candidate main ribbon and clip each pit quad
    # against it, including a small separation margin. The clipping uses
    # XY only; vertical levels remain inferred from mapped endpoints.
    rows=route.rows;left=rows[:,1:3]-rows[:,3:5]*rows[:,5,None];right=rows[:,1:3]+rows[:,3:5]*rows[:,6,None]
    # Include every intersecting segment, even on a long sparse pit way.
    area=LineString(xy).buffer(width+2)
    main=[]
    for i in range(len(rows)-1):
        poly=Polygon([left[i],left[i+1],right[i+1],right[i]])
        if poly.is_valid and poly.intersects(area):main.append(poly)
    protected=unary_union(main).buffer(.12)
    tangent=np.empty_like(xy);tangent[0]=xy[1]-xy[0];tangent[-1]=xy[-1]-xy[-2];tangent[1:-1]=xy[2:]-xy[:-2]
    norms=np.linalg.norm(tangent,axis=1)
    if np.min(norms)<.001:return None,"pit-degenerate"
    tangent/=norms[:,None];normal=np.column_stack((tangent[:,1],-tangent[:,0]))
    L=xy-normal*width/2;R=xy+normal*width/2
    total=0.;retained=0.;deck=[];structure=[]
    for i in range(len(xy)-1):
        q=Polygon([L[i],L[i+1],R[i+1],R[i]])
        if not q.is_valid or q.area<.01:return None,"pit-invalid-quad"
        total+=q.area
        axis=xy[i+1]-xy[i];den=float(axis@axis)
        def lift(pt,depth=0):
            x,z=pt;t=float(np.clip((np.asarray(pt)-xy[i])@axis/den,0,1))
            h=y0+(y1-y0)*(s[i]+t*(s[i+1]-s[i]))/length-depth
            return np.array([x,h,z])
        for piece in polygonparts(q.difference(protected)):
            if piece.area<.01:continue
            retained+=piece.area
            for tri in constrained_delaunay_triangles(piece).geoms:
                if tri.area<1e-8:continue
                coords=list(tri.exterior.coords)[:3]
                top=[lift(p) for p in coords]
                if np.cross(top[1]-top[0],top[2]-top[0])[1]<0:top[1],top[2]=top[2],top[1]
                for p in top:deck.extend(np.round(p,4).tolist())
                for p in top[::-1]:structure.extend(np.round(p-np.array([0,.65,0]),4).tolist())
            for ring in [piece.exterior,*piece.interiors]:
                for a,b in zip(ring.coords,list(ring.coords)[1:]):
                    A,B=lift(a),lift(b)
                    strip(A,A-np.array([0,.65,0]),B,B-np.array([0,.65,0]),structure)
    # Do not publish a largely severed deck. Reject overly small remnants.
    if not deck or retained/total<.75:return None,"pit-excessive-clipping"
    return {"deck":deck,"structure":structure},None

def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","surface"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--dom-review",type=Path)
    a=p.parse_args()
    dom=json.loads(a.dom_review.read_text()) if a.dom_review else None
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
        if not lines:
            counts["unresolvedBridges"]+=1;report.append({"id":ident,"name":obj.get("name"),"status":"no-valid-map-segments"});continue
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
            kind="auxiliary-endpoint-height-candidate"
            if meshes is None and reason=="primary-overlap-or-clearance" and ident=="way/29898554" and dom is not None:
                if len(items)!=1:raise ValueError("DOM source way was split")
                source_line=LineString([(x,z) for x,y,z in obj["points"]])
                meshes,reason=dom_bridge_mesh(route,source_line,dom)
                if meshes is not None:
                    kind="dom1-upper-surface-candidate";counts["domBridges"]+=1
            if meshes is None and reason=="primary-overlap-or-clearance" and obj.get("name")=="Boxengasse an T13":
                meshes,reason=adjacent_pit_mesh(route,[(x,heights[x,z],z) for x,z in coords],width)
                if meshes is not None:
                    kind="adjacent-pit-clipped-deck-candidate";counts["adjacentPitBridges"]+=1
            if meshes is None:
                counts["unresolvedBridges"]+=1;report.append({"id":ident,"name":obj.get("name"),"status":reason,**unresolved_alignment(route,line,width,mapped)});continue
            extent=None;counts["auxiliaryBridges"]+=1
        if not all(len(v)%9==0 and np.isfinite(v).all() for v in meshes.values()):raise ValueError("Invalid bridge mesh")
        # Assign to its original chunk nearest the midpoint. Full objects
        # are retained, avoiding deck seams across chunk boundaries.
        center=line.interpolate(.5,normalized=True)
        entry=min((e for e,o in items),key=lambda e:(center.x-(e["chunk"][0]+.5)*250)**2+(center.y-(e["chunk"][1]+.5)*250)**2)
        updates[entry["file"]].append({"type":"bridgeStructure","id":ident,"name":obj.get("name"),"status":kind,"meshes":meshes,"heightVerified":False,"widthVerified":False})
        report.append({"id":ident,"name":obj.get("name"),"status":kind,"mappedWidthUsed":mapped,"extentM":extent,**({"domReviewSha256":sha(a.dom_review),"domRasterSha256":dom["sourceSha256"],"candidateDeckWidthM":4.0,"nominalThicknessM":.65} if kind=="dom1-upper-surface-candidate" else {})})
        counts["triangles"]+=sum(len(v)//9 for v in meshes.values())
    for entry in m["chunks"]:
        if entry["file"] not in updates:continue
        f=a.scene/entry["file"];d=json.loads(f.read_text());d["objects"].extend(updates[entry["file"]]);save(f,d);entry["sha256"]=sha(f);entry["objects"]=len(d["objects"])
    m["counts"]["bridgeStructure"]=counts["primaryBridges"]+counts["auxiliaryBridges"]
    m["gradeSeparated"]={"status":"mapped-bridge-candidates-not-survey","counts":dict(counts),"report":report,"surfaceSha256":sha(a.surface),"heightVerified":False}
    save(mf,m);print(json.dumps(m["gradeSeparated"]["counts"],indent=2))
    print(json.dumps({"unresolvedBridgeReview":[r for r in report if not r["status"].endswith("-candidate") and r["status"]!="primary-candidate-structure" and not r["status"].startswith("tunnel-")]},indent=2))
if __name__=="__main__":main()
