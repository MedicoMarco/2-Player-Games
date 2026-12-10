"""Locally refine both Karussell candidate road meshes using DGM1 profiles.

The original edge/center heights and horizontal geometry are preserved.
25 columns retain more of the measured ground cross-section than 7 columns;
this is interpolation of 1 m source data, NOT a finer ground survey.
"""
import argparse,json,hashlib
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,shape,Point

N=25
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def smoothstep(t):
    t=np.clip(t,0,1)
    return t*t*(3-2*t)
def local_heights(raw,width,base):
    f=np.linspace(-1,1,N)
    offsets=np.where(f<0,f*width[0],f*width[1])
    sampled=np.interp(offsets,np.arange(-24,25),raw)
    baseline=np.interp(f,np.linspace(-1,1,7),base)
    # Anchor to the unchanged road edges and center. Smoothly distribute
    # their small differences from the raw terrain across each half.
    residual=sampled-baseline
    anchors=np.interp(f,[-1,0,1],residual[[0,N//2,-1]])
    detail=residual-anchors
    return baseline,detail
def build(surface,lateral,landmarks):
    if surface["originUTM"]!=landmarks["originUTM"] or surface["status"]!="unreviewed-road-surface-candidate" or lateral["status"]!="bare-earth-not-road":raise ValueError("Source mismatch")
    rows=np.asarray(surface["rows"],dtype=float)
    raw=np.asarray(lateral["rows"],dtype=float)/lateral["unitsPerMeter"]+lateral["heightBaseM"]
    if raw.shape!=(len(rows)-1,49) or not np.isfinite(raw).all() or not np.allclose(lateral["chainageM"],rows[:-1,0],atol=.001,rtol=0):raise ValueError("Unregistered lateral samples")
    if not np.array_equal(lateral["offsetM"],np.arange(-24,25)):raise ValueError("Unexpected lateral grid")
    ground=sum(w*np.roll(raw,j-1,axis=0) for j,w in enumerate([1,2,1]))/4
    xy=rows[:,1:3];route=LineString(xy)
    arc=np.r_[0,np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))]
    details={};sectors=[]
    for name in ("Caracciola-Karussell","Kleines Karussell"):
        sector=next(s for s in landmarks["sectors"] if s["name"]==name)
        candidates=[c for c in sector["candidates"] if c["category"]=="road" and c["sourceGeometry"]["type"]=="LineString" and c["offsetM"]<5]
        if len(candidates)!=1:raise ValueError("Ambiguous mapped Karussell geometry "+name)
        candidate=candidates[0];g=shape(candidate["sourceGeometry"])
        projected=np.array([np.interp(route.project(Point(x,z)),arc,rows[:,0]) for x,z in g.coords])
        start,end=float(projected.min()),float(projected.max())
        if not 30<end-start<800 or not start-35>=0 or end+35>=rows[-1,0]:raise ValueError("Unexpected mapped sector extent")
        idx=np.flatnonzero((rows[:-1,0]>=start-30)&(rows[:-1,0]<=end+30))
        maxchange=0;slopes=[];active=0
        for i in idx:
            r=rows[i];d=r[0];weight=float(smoothstep(min((d-start+30)/30,(end+30-d)/30)))
            baseline,delta=local_heights(ground[i],r[5:7],r[7:14])
            # Retain evidence-derived shape. Flag large departures for
            # review rather than silently asserting they represent asphalt.
            h=baseline+weight*delta
            h[[0,N//2,-1]]=r[[7,10,13]]
            if not np.isfinite(h).all():raise ValueError("Invalid detailed height")
            change=float(np.max(np.abs(h-baseline)));maxchange=max(maxchange,change)
            if change>.03:active+=1
            offsets=np.where(np.linspace(-1,1,N)<0,np.linspace(-1,1,N)*r[5],np.linspace(-1,1,N)*r[6])
            slopes.extend(np.abs(np.diff(h)/np.diff(offsets)).tolist())
            # Preserve the registered boundary and center elevations exactly;
            # width-refined source rows can carry four decimal places.
            export=np.round(h,3)
            export[[0,N//2,-1]]=r[[7,10,13]]
            details[str(int(i))]=export.tolist()
        sectors.append({"name":name,"sourceId":candidate["sourceId"],"mappedExtentM":[round(start,3),round(end,3)],"profileCount":len(idx),"changedProfiles":active,"maxDetailDeltaM":round(maxchange,3),"maxLocalCrossfallRatio":round(max(slopes),4),"verified":False})
    return {"schema":1,"status":"local-dgm1-road-detail-candidates","originUTM":surface["originUTM"],"columns":N,"sourceSpacingM":1,"sourceLongitudinalSpacingM":2,"sectors":sectors,"profiles":details,"surfaceVerified":False}
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","lateral","landmarks","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    d=build(*[json.loads(p.read_text()) for p in (a.surface,a.lateral,a.landmarks)])
    d["surfaceSha256"]=sha(a.surface);d["lateralSha256"]=sha(a.lateral);d["landmarkSha256"]=sha(a.landmarks)
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(d,separators=(",",":"),allow_nan=False)+"\n")
    print(json.dumps(d["sectors"],indent=2))
if __name__=="__main__":main()
