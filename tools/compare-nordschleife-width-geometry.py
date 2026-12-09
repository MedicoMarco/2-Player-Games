"""Check alternative road-width geometry and report section-level changes.

No candidate is promoted to measured truth. Prevent accidental changes to
the world registration, centerline and lap height when refining widths.
"""
import argparse,json,math,hashlib
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon
from shapely.strtree import STRtree

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def geometry(r):
    xy=r[:,1:3];normal=r[:,3:5]
    l=xy-normal*r[:,5,None];q=xy+normal*r[:,6,None]
    return [Polygon([l[i],l[i+1],q[i+1],q[i]]) for i in range(len(r)-1)]
def conflicts(r):
    poly=geometry(r)
    bad={i for i,p in enumerate(poly) if not p.is_valid or p.area<.01}
    usable=[i for i in range(len(poly)) if i not in bad]
    tree=STRtree([poly[i] for i in usable])
    pairs=set()
    for i in usable:
        for j in tree.query(poly[i],predicate="intersects"):
            k=usable[int(j)]
            if k<=i:continue
            if poly[i].intersection(poly[k]).area>.01:pairs.add((i,k))
    return bad,pairs
def groups(mask):
    return [q.tolist() for q in np.split(np.flatnonzero(mask),np.flatnonzero(np.diff(np.flatnonzero(mask))>1)+1) if len(q)]
def main():
    p=argparse.ArgumentParser()
    for arg in ("base","alternate","report","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    base,alt,source=[json.loads(path.read_text()) for path in (a.base,a.alternate,a.report)]
    if alt["sourceHashes"]["baseSurface"]!=sha(a.base) or base["originUTM"]!=alt["originUTM"]:raise ValueError("Surface registration")
    x,y=np.asarray(base["rows"],dtype=float),np.asarray(alt["rows"],dtype=float)
    if x.shape!=y.shape or not np.isfinite(y).all():raise ValueError("Invalid surface")
    if not np.array_equal(x[:,:5],y[:,:5]) or not np.array_equal(x[:,10],y[:,10]):raise ValueError("Centerline or center elevation changed")
    if not np.array_equal(y[0,1:],y[-1,1:]):raise ValueError("Open road seam")
    if np.min(y[:,5:7])<2.4 or np.max(y[:,5:7])>11:raise ValueError("Invalid width")
    ds=np.diff(y[:,0]);rate=np.max(np.abs(np.diff(y[:,5:7],axis=0))/ds[:,None],axis=1)
    if float(rate.max())>.175:raise ValueError("Abrupt width transition")
    bad0,pairs0=conflicts(x);bad1,pairs1=conflicts(y)
    addedBad=bad1-bad0;addedPairs=pairs1-pairs0
    delta=np.max(np.abs(x[:-1,5:7]-y[:-1,5:7]),axis=1)
    segments=[]
    for idx in groups(delta>.5):
        peak=max(idx,key=lambda i:delta[i]);segments.append({"startM":float(y[idx[0],0]),"endM":float(y[idx[-1]+1,0]),"maxHalfWidthChangeM":round(float(delta[peak]),3),"peakM":float(y[peak,0]),"oldHalfWidthsM":x[peak,5:7].tolist(),"newHalfWidthsM":y[peak,5:7].tolist()})
    result={"schema":1,"status":"alternate-width-geometry-review","baseSurfaceSha256":sha(a.base),"alternateSurfaceSha256":sha(a.alternate),"newCandidateCount":source["newCandidateCount"],"oldFallback":source["oldFallback"],"newFallback":source["newFallback"],"maxWidthRate":round(float(rate.max()),5),"invalidBaseSegments":len(bad0),"invalidAlternateSegments":len(bad1),"overlappingBasePairs":len(pairs0),"overlappingAlternatePairs":len(pairs1),"newInvalidSegments":sorted(addedBad),"newOverlappingPairs":sorted(addedPairs),"largeChangeSegments":sorted(segments,key=lambda e:-e["maxHalfWidthChangeM"]),"eligibleForComparison":not addedBad and not addedPairs and source["newFallback"]<source["oldFallback"],"verified":False}
    save(a.output,result)
    print(json.dumps({k:v for k,v in result.items() if k not in ("largeChangeSegments","newInvalidSegments","newOverlappingPairs")},indent=2))
    print("New invalid segments:",len(addedBad),"new overlapping pairs:",len(addedPairs),"large-change ranges:",len(segments))
if __name__=="__main__":main()
