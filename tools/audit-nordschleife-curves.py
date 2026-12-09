"""Full-route candidate geometry audit, not a survey or real driving guide.
Review flags are for game mesh consistency. No road geometry is modified."""
import argparse,hashlib,json
from pathlib import Path
import numpy as np

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def audit(surface,detail,landmarks):
    r=np.asarray(surface["rows"],dtype=float)
    n=len(r)-1
    if n<20 or not np.isfinite(r).all() or np.any(np.diff(r[:,0])<=0):raise ValueError("Invalid source geometry")
    if surface["originUTM"]!=detail["originUTM"] or surface["originUTM"]!=landmarks["originUTM"]:raise ValueError("Registration mismatch")
    d=r[:,0];length=d[-1];xy=r[:-1,1:3];h=r[:-1,10];w=r[:-1,5:7]
    s=d[:-1]
    def around(v,k):return np.roll(v,-k,axis=0)
    def distance(k):return (around(s,k)-s)%length if k>0 else (s-around(s,k))%length
    # Differences over a fixed neighbourhood in the existing ~2 m grid.
    # This avoids interpreting single polyline vertices as actual radii.
    tangent=around(xy,2)-around(xy,-2)
    if np.min(np.linalg.norm(tangent,axis=1))<.01:raise ValueError("Degenerate tangent")
    heading=np.arctan2(tangent[:,0],tangent[:,1])
    delta=(around(heading,2)-around(heading,-2)+np.pi)%(2*np.pi)-np.pi
    span=distance(2)+distance(-2)
    curvature=delta/span
    grade=(around(h,2)-around(h,-2))/span
    gradechange=np.abs(around(grade,2)-around(grade,-2))/span
    widthchange=np.max(np.abs(around(w,1)-w),axis=1)/distance(1)
    crossfall=(r[:-1,13]-r[:-1,7])/w.sum(axis=1)
    crosschange=np.abs(around(crossfall,1)-crossfall)/distance(1)
    masks={"fallbackWidth":r[:-1,14]==0,"sourceReview":r[:-1,15]!=0,
           "widthTransition":widthchange>.12,"gradeTransition":gradechange>.012,
           "crossfallTransition":crosschange>.035,"tightCurve":np.abs(curvature)>.045}
    # Fixed consecutive audit windows cover every reference sample exactly once.
    # These are review units, not official named corner boundaries.
    windows=[]
    for start in range(0,int(np.ceil(length)),100):
        end=min(length,start+100);ids=np.flatnonzero((s>=start)&(s<end))
        if not len(ids):continue
        counts={key:int(mask[ids].sum()) for key,mask in masks.items()}
        priority=sum(counts[k] for k in ("sourceReview","widthTransition","gradeTransition","crossfallTransition"))
        windows.append({"startM":start,"endM":round(end,3),"sampleCount":len(ids),"reviewCounts":counts,"priority":priority,
                        "detailProfiles":sum(str(i) in detail["profiles"] for i in ids),"verified":False})
    if sum(w["sampleCount"] for w in windows)!=n:raise ValueError("Incomplete coverage")
    # Keep named areas linked to all original OSM candidates, never select
    # an unverified location as the definitive sector boundary.
    named=[]
    for sector in landmarks["sectors"]:
        ids=sorted({min(len(windows)-1,int(c["chainageM"]//100)) for c in sector["candidates"]})
        named.append({"name":sector["name"],"windowIndices":ids,"verified":False})
    return {"schema":1,"status":"full-route-geometry-review-not-survey","originUTM":surface["originUTM"],"planarLengthM":length,"sampleCount":n,
            "windowM":100,"windowCount":len(windows),"flagCounts":{k:int(v.sum()) for k,v in masks.items()},"windows":windows,"namedAreas":named,
            "verifiedCount":0,"thresholds":{"widthTransitionMPerM":.12,"gradeTransitionPerM":.012,"crossfallTransitionPerM":.035,"tightCurveAbsCurvature":.045}}
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","detail","landmarks","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface,detail,landmarks=[json.loads(p.read_text()) for p in (a.surface,a.detail,a.landmarks)]
    if detail["surfaceSha256"]!=sha(a.surface):raise ValueError("Detail checksum mismatch")
    result=audit(surface,detail,landmarks)
    result["surfaceSha256"]=sha(a.surface);result["detailSha256"]=sha(a.detail);result["landmarksSha256"]=sha(a.landmarks)
    a.output.write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print("Full geometry audit",json.dumps({k:result[k] for k in ("sampleCount","windowCount","flagCounts","verifiedCount")}))
if __name__=="__main__":main()
