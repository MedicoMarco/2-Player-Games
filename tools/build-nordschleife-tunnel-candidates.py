"""Build isolated tunnel interior candidates, not installed scenery.

Portal elevations are DGM proxies; dimensions are illustrative unless mapped.
Reject conflicts with the existing driving surface. Terrain openings and
actual portal photographs are required before promotion into the game.
"""
import argparse,hashlib,importlib.util,json
from pathlib import Path
import numpy as np
from shapely.geometry import shape,Point

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def loadmod():
    spec=importlib.util.spec_from_file_location("bridges",Path(__file__).with_name("build-nordschleife-bridges.py"))
    b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b);return b
def approach_floor(portal):
    """Use a stable near-portal approach patch, not a single roof pixel.
    This is still only a provisional endpoint floor estimate."""
    samples=portal["samples"]
    h=np.array([p["groundM"] for p in samples],dtype=float)
    d=np.array([p["distanceFromPortalM"] for p in samples],dtype=float)
    if len(h)<5 or not np.isfinite(h).all() or not np.array_equal(d,np.arange(len(h))):return None
    # Prefer the nearest three consecutive points with <= 0.30 m relief.
    # A distant valley must not be used to manufacture a portal elevation.
    for i in range(min(7,len(h)-2)):
        if np.ptp(h[i:i+3])<=.30:
            slope=(h[i+2]-h[i])/2
            if abs(slope)>.12:continue
            estimate=float(np.median(h[i:i+3])-slope*d[i+1])
            return {"floorProxyM":estimate,"sampleDistanceM":[int(d[i]),int(d[i+2])],
                    "source":"native-DGM1-nearest-stable-approach","verified":False}
    return None

def revised_entry(entry,portals):
    # Match both endpoints to their original connecting way AND coordinates.
    # Never substitute a different approach from another mapped tunnel.
    import copy
    out=copy.deepcopy(entry);evidence=[]
    for endpoint in out["endpoints"]:
        matches=[p for p in portals if p["id"]==out["id"] and endpoint["surfaceConnections"]
                 and p["surfaceWay"]==endpoint["surfaceConnections"][0]["id"]
                 and Point(p["samples"][0]["xz"]).distance(Point(endpoint["xz"]))<=.25]
        if len(matches)!=1:return None
        e=approach_floor(matches[0])
        if e is None:return None
        endpoint["groundElevationM"]=e["floorProxyM"];evidence.append(e)
    out["approachEvidence"]=evidence
    return out

def portal_frame(b,center,normal,direction,width,height,floor):
    """Illustrative concrete frame; opening is not filled by geometry."""
    out=[];t=.25;depth=.35
    def vertex(u,v,w):
        x,z=center+normal*u+direction*w
        return np.array([x,floor+v,z])
    # Three nonoverlapping blocks: two jambs and one lintel.
    for u0,u1,v0,v1 in ((-width/2-t,-width/2,0,height),
                         (width/2,width/2+t,0,height),
                         (-width/2-t,width/2+t,height,height+t)):
        a0,b0,c0,d0=[vertex(u,v,0) for u,v in ((u0,v0),(u1,v0),(u0,v1),(u1,v1))]
        a1,b1,c1,d1=[vertex(u,v,depth) for u,v in ((u0,v0),(u1,v0),(u0,v1),(u1,v1))]
        b.strip(a0,b0,c0,d0,out);b.strip(b1,a1,d1,c1,out)
        b.strip(a1,a0,c1,c0,out);b.strip(b0,b1,d0,d1,out)
        b.strip(c0,d0,c1,d1,out);b.strip(a1,b1,a0,b0,out)
    return out

def build(b,route,line,entry):
    if not entry.get("mainCrossings"):return None,"outside-main-route-review"
    if line.geom_type!="LineString" or len(entry.get("endpoints",[]))!=2:return None,"geometry"
    ends=entry["endpoints"]
    if any(not e["surfaceConnections"] or e["surfaceConnections"][0]["distanceM"]>.25 or e["groundElevationM"] is None for e in ends):return None,"portal-evidence"
    if any(Point(e["xz"]).distance(Point(line.coords[i]))>.01 for e,i in zip(ends,[0,-1])):return None,"endpoint-registration"
    length=line.length
    if not 5<=length<=100 or abs(length-entry["lengthM"])>.01:return None,"extent"
    y0,y1=[e["groundElevationM"] for e in ends]
    if abs(y1-y0)/length>.16:return None,"endpoint-grade"
    tags=entry["sourceTags"];foot=entry.get("highway") in ("path","footway","pedestrian")
    try:width=float(tags.get("width",2.5 if foot else 4.0))
    except (ValueError,TypeError):return None,"width-tag"
    if not 1<=width<=8:return None,"width"
    height=2.2 if foot else 3.2
    try:height=max(height,float(tags.get("maxheight",height)))
    except (ValueError,TypeError):return None,"height-tag"
    if height>6:return None,"height"
    s=np.linspace(0,length,int(np.ceil(length/.5))+1)
    xy=np.array([line.interpolate(float(v)).coords[0] for v in s])
    tangent=np.gradient(xy,axis=0);norm=np.linalg.norm(tangent,axis=1)
    if np.min(norm)<1e-6:return None,"degenerate"
    n=np.column_stack((tangent[:,1],-tangent[:,0]))/norm[:,None]
    left=xy-n*width/2;right=xy+n*width/2
    y=y0+(y1-y0)*s/length+.12
    clear=[]
    for i in range(len(s)):
        for t in np.linspace(0,1,7):
            x,z=(1-t)*left[i]+t*right[i]
            road=route.clearance(x,z)
            if road is not None:clear.append(road-y[i]-height-.25)
    if not clear or min(clear)<.25:return None,"roof-conflicts-with-road"
    floor=[];walls=[];ceiling=[]
    up=np.array([0,height,0])
    for i in range(len(s)-1):
        a,c=[np.array([left[j,0],y[j],left[j,1]]) for j in (i,i+1)]
        d,e=[np.array([right[j,0],y[j],right[j,1]]) for j in (i,i+1)]
        b.strip(a,d,c,e,floor)
        b.strip(a+up,a,c+up,c,walls);b.strip(d,d+up,e,e+up,walls)
        b.strip(d+up,a+up,e+up,c+up,ceiling)
    portals=[];portalSections=[]
    for i,sign in ((0,-1),(-1,1)):
        direction=tangent[i]/norm[i]*sign
        frame=portal_frame(b,xy[i],n[i],direction,width,height,y[i])
        # Do not place a nominal facade over the primary racing surface.
        for x,h,z in np.asarray(frame).reshape(-1,3):
            road=route.clearance(x,z)
            if road is not None and h>=road-.25:return None,"portal-conflicts-with-road"
        portals.extend(frame)
        portalSections.append({"centerXZ":xy[i].tolist(),"outwardXZ":direction.tolist(),
            "normalXZ":n[i].tolist(),"floorM":float(y[i]),"widthM":width,"heightM":height})
    meshes={"floor":floor,"walls":walls,"ceiling":ceiling,"portalFrames":portals}
    if not all(len(m)%9==0 and np.isfinite(m).all() for m in meshes.values()):raise ValueError("Invalid tunnel mesh")
    return {"id":entry["id"],"status":"provisional-interior-not-installed","meshes":meshes,"widthM":width,
        "widthMapped":"width" in tags,"nominalInteriorHeightM":height,"minimumCandidateRoofMarginM":round(min(clear),3),
        "portalSections":portalSections,"portalVerified":False,"heightVerified":False},None

def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","surface","review","output"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--portal-dgm",type=Path)
    a=p.parse_args()
    source=json.loads(a.scene.read_text());surface=json.loads(a.surface.read_text());review=json.loads(a.review.read_text())
    if review["surfaceSha256"]!=sha(a.surface) or review["sceneSha256"]!=sha(a.scene):raise ValueError("Input registration")
    native=None
    if a.portal_dgm:
        native=json.loads(a.portal_dgm.read_text())
        if native["sourceReviewSha256"]!=sha(a.review) or native["status"]!="native-dgm1-portal-approach-review":raise ValueError("Portal data registration")
    b=loadmod();route=b.Route(np.asarray(surface["rows"],dtype=float))
    features={f["id"]:f for f in source["features"] if f["category"]=="road"}
    a.output.mkdir(parents=True,exist_ok=True)
    report=[]
    for entry in review["tunnels"]:
        line=shape(features[entry["id"]]["geometry"])
        mesh,reason=build(b,route,line,entry)
        if native and entry.get("mainCrossings"):
            refined=revised_entry(entry,native["portals"])
            if refined is not None:
                alternate,altreason=build(b,route,line,refined)
                if alternate is not None:
                    alternate["approachEvidence"]=refined["approachEvidence"]
                    alternate["portalDgmSha256"]=sha(a.portal_dgm)
                    mesh,reason=alternate,None
        if mesh:
            file=entry["id"].replace("/","-")+".json"
            (a.output/file).write_text(json.dumps(mesh,separators=(",",":"),allow_nan=False))
            report.append({"id":entry["id"],"candidate":True,"file":file,"sha256":sha(a.output/file)})
        else:report.append({"id":entry["id"],"candidate":False,"reason":reason})
    out={"status":"isolated-tunnel-interior-review","sourceReviewSha256":sha(a.review),"candidateCount":sum(r["candidate"] for r in report),"verifiedCount":0,"report":report}
    (a.output/"manifest.json").write_text(json.dumps(out,indent=2))
    print(json.dumps(out,indent=2))
if __name__=="__main__":main()
