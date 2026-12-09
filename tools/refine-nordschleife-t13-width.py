"""T13 local width comparison, not a survey or production replacement.

Visual review of the registered DOP20 atlas: pavement-000 and pavement-083.
The separating strip to the right of the main road is visible near column
79 (about +3.9 m); use 4.1 m as a provisional outer bound with uncertainty.
Only narrow the candidate, never move its centerline or center elevation.
"""
import argparse, hashlib, importlib.util, json
from pathlib import Path
import numpy as np
from PIL import Image

def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()

def refine(rows):
    out=rows.copy()
    # Candidate bridge extents from mapped T13 pit ways 199642469 and 32894824.
    # Fade into the existing widths over 30 m on either side.
    s=rows[:,0]
    length=s[-1]
    distance=np.minimum.reduce([np.maximum(np.maximum(lo-(s+shift),(s+shift)-hi),0)
        for lo,hi in [(192.,222.),(20754.,20775.)] for shift in (-length,0,length)])
    w=np.clip(1-distance/30,0,1)
    w=w*w*(3-2*w)
    right=rows[:,6]
    candidate=right-w*np.maximum(right-4.1,0)
    # Propagate only reductions, in both directions around the closed loop,
    # to respect the same longitudinal rate gate as the full route.
    n=len(s)-1
    ss=np.concatenate([s[:-1]-length,s[:-1],s[:-1]+length])
    ww=np.tile(candidate[:-1],3)
    for i in range(1,len(ww)):
        ww[i]=min(ww[i],ww[i-1]+.17*(ss[i]-ss[i-1]))
    for i in range(len(ww)-2,-1,-1):
        ww[i]=min(ww[i],ww[i+1]+.17*(ss[i+1]-ss[i]))
    candidate=np.r_[ww[n:2*n],ww[n]]
    for i in np.flatnonzero(candidate<right-1e-7):
        out[i,6]=round(float(candidate[i]),3)
        out[i,11:14]=np.round(np.interp(np.arange(1,4)*out[i,6]/3,
                                  np.arange(4)*right[i]/3,rows[i,10:14]),4)
        out[i,15]=int(out[i,15])|1
    return out

def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","pavement","output"): p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    base=json.loads(a.surface.read_text()); atlas=json.loads((a.pavement/"manifest.json").read_text())
    if atlas["surfaceSha256"]!=sha(a.surface) or atlas["stepM"]!=.2 or atlas["size"]!=[120,1270]:
        raise ValueError("Unexpected atlas registration")
    evidence=[]
    for index in (0,83):
        entry=next(e for e in atlas["chunks"] if e["chunk"]==index)
        f=a.pavement/entry["file"]
        if sha(f)!=entry["sha256"]: raise ValueError("Image checksum")
        im=Image.open(f)
        if im.size!=(120,1270): raise ValueError("Image dimensions")
        lo,hi=(192,222) if index==0 else (20754,20775)
        top=int((lo-entry["startM"])/.2);bottom=int((hi-entry["startM"])/.2)+1
        crop=im.crop((0,top,120,bottom)).resize((480,(bottom-top)*4))
        a.output.mkdir(parents=True,exist_ok=True)
        crop.save(a.output/f"T13-{index:03d}.png")
        evidence.append({"file":entry["file"],"sha256":entry["sha256"],"rangeM":[lo,hi],"approximateRightEdgeM":4.1})
    x=np.asarray(base["rows"],dtype=float); y=refine(x)
    assert np.array_equal(x[:,:6],y[:,:6]) and np.array_equal(x[:,7:11],y[:,7:11])
    assert np.array_equal(y[0,1:],y[-1,1:])
    rate=np.max(np.abs(np.diff(y[:,5:7],axis=0))/np.diff(y[:,0])[:,None])
    spec=importlib.util.spec_from_file_location("geometry",Path(__file__).with_name("compare-nordschleife-width-geometry.py"))
    geo=importlib.util.module_from_spec(spec);spec.loader.exec_module(geo)
    bad0,pairs0=geo.conflicts(x);bad1,pairs1=geo.conflicts(y)
    if rate>.175 or bad1-bad0 or pairs1-pairs0: raise ValueError("Candidate geometry failed")
    changed=int(np.count_nonzero(x[:,6]!=y[:,6]))
    if not changed: raise ValueError("No changed profiles")
    base["rows"]=y.tolist()
    base["sourceHashes"]["baseSurface"]=sha(a.surface)
    base["widthRefinement"]="T13 visual alternate, not verified"
    base["widthVerified"]=False
    geo.save(a.output/"road-surface-candidates.json",base)
    geo.save(a.output/"T13-review.json",{"status":"manual visual candidate, not survey","evidence":evidence,
        "changedProfiles":changed,"maxNarrowingM":float(np.max(x[:,6]-y[:,6])),
        "maxWidthRate":float(rate),"newInvalidSegments":0,"newOverlaps":0,
        "surfaceSha256":sha(a.output/"road-surface-candidates.json"),"verified":False})
    print("T13 candidate profiles changed:",changed)
if __name__=="__main__": main()
