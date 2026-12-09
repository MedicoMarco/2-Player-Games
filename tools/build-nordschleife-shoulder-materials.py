"""Classify game shoulder material candidates from the registered aerial atlas.

The output is NOT a surveyed surface map. Only persistent, asphalt-like or
vegetation-like observations override the existing conservative game default.
Light bare ground is reported as ambiguous (gravel versus concrete etc).
"""
import argparse,json,hashlib
from pathlib import Path
from collections import Counter
import numpy as np
from PIL import Image

STEP=.5
BINS=6
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def classify(patch,center):
    rgb=np.asarray(patch,dtype=float).reshape(-1,3)
    center=np.asarray(center,dtype=float).reshape(-1,3)
    if len(rgb)<8 or len(center)<8:return 0
    med=np.median(rgb,axis=0);base=np.median(center,axis=0)
    r,g,b=rgb.T
    # Yellow-green and dark green vegetation, requiring a majority of pixels.
    green=(g-r>5)&(g-b>8)&(g>35)
    if green.mean()>=.70:return 2
    # Compare with adjacent actual track pixels, not one universal gray.
    dist=np.linalg.norm(rgb-base,axis=1)
    neutral=np.ptp(rgb,axis=1)<32
    if np.ptp(base)<32 and (neutral&(dist<30)).mean()>=.78 and np.linalg.norm(med-base)<21:return 1
    return 0
def build(surface,atlas,folder):
    rows=np.asarray(surface["rows"],dtype=float)
    n=len(rows)-1;length=rows[-1,0];half=atlas["halfWidthM"];pix=atlas["stepM"];chunk=atlas["chunkM"]
    if pix!=.2 or half!=12 or chunk!=250 or atlas["coreCoverageFraction"]<.999:raise ValueError("Unexpected atlas registration")
    entries={e["chunk"]:e for e in atlas["chunks"]}
    raw=np.zeros((n,2,BINS),dtype=np.uint8)
    for key,e in sorted(entries.items()):
        p=folder/e["file"]
        if sha(p)!=e["sha256"]:raise ValueError("Atlas checksum mismatch")
        with Image.open(p) as im:rgb=np.asarray(im.convert("RGB"))
        if [rgb.shape[1],rgb.shape[0]]!=atlas["size"]:raise ValueError("Atlas dimensions")
        ids=np.flatnonzero((rows[:-1,0]>=key*chunk)&(rows[:-1,0]<(key+1)*chunk))
        for i in ids:
            r=rows[i];cy=int((r[0]-key*chunk)/pix)
            lo=max(0,cy-5);hi=min(len(rgb),cy+6)
            center=rgb[lo:hi,55:65]
            for j,side in enumerate((-1,1)):
                w=r[5+j]
                for k in range(BINS):
                    offsets=[w+k*STEP,w+(k+1)*STEP]
                    if offsets[1]>half-.1:continue
                    a,b=sorted((half+side*v)/pix for v in offsets)
                    a=max(0,int(np.ceil(a-.5)));b=min(rgb.shape[1],int(np.ceil(b-.5)))
                    if b>a:raw[i,j,k]=classify(rgb[lo:hi,a:b],center)
    # A classification must be supported by three of five neighbouring
    # stations, including the station itself. Uncertain cells stay unknown.
    out=np.zeros_like(raw)
    for value in (1,2):
        hit=raw==value
        support=sum(np.roll(hit.astype(np.uint8),k,axis=0) for k in range(-2,3))
        out[hit&(support>=3)]=value
    counts=Counter(map(int,out.ravel()))
    return {"schema":1,"status":"aerial-shoulder-material-candidates","originUTM":surface["originUTM"],"stepM":STEP,"binsPerSide":BINS,
            "labels":{"0":"unknown","1":"asphalt-like","2":"vegetation-like"},"counts":{"unknown":counts[0],"asphaltLike":counts[1],"vegetationLike":counts[2]},
            "verified":False,"rows":[[float(r[0]),*map(int,out[i].ravel())] for i,r in enumerate(rows[:-1])]+[[float(rows[-1,0]),*map(int,out[0].ravel())]]}
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","pavement","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());mp=a.pavement/"manifest.json";atlas=json.loads(mp.read_text())
    digest=sha(a.surface)
    if atlas["surfaceSha256"]!=digest or atlas["originUTM"]!=surface["originUTM"]:raise ValueError("Surface registration")
    result=build(surface,atlas,a.pavement)
    result["surfaceSha256"]=digest;result["pavementSha256"]=sha(mp)
    a.output.write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print("Shoulder material candidates",json.dumps(result["counts"]))
if __name__=="__main__":main()
