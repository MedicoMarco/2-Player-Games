"""Extract tentative asphalt boundaries from official DOP20 review windows.
The candidates are NOT measurements certified for use as road geometry.
Shadows, kerbs, junctions and concrete are deliberately flagged for review.
"""
import argparse, hashlib, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

OFFSETS=np.arange(-14,14.01,.2)
ALONG=np.arange(-4,4.01,.4)

def bilinear(im,x,y):
    i=np.floor(x).astype(int);j=np.floor(y).astype(int)
    if np.any(i<0) or np.any(j<0) or np.any(i+1>=im.shape[1]) or np.any(j+1>=im.shape[0]):
        return None
    a=(x-i)[...,None];b=(y-j)[...,None]
    return (1-a)*(1-b)*im[j,i]+a*(1-b)*im[j,i+1]+(1-a)*b*im[j+1,i]+a*b*im[j+1,i+1]

def estimate(profile):
    # Color differences between the interior and exterior strips,
    # combined with vegetation and texture changes. A bright painted
    # edge line alone is not sufficient evidence for the asphalt boundary.
    if profile.shape!=(len(ALONG),len(OFFSETS),3):raise ValueError("Invalid image strip")
    rgb=np.median(profile,axis=0)
    gray=rgb.mean(axis=1)
    green=rgb[:,1]-(rgb[:,0]+rgb[:,2])/2
    tex=np.mean(np.std(profile,axis=0),axis=1)
    center=rgb[np.abs(OFFSETS)<=1.2]
    base=np.median(center,axis=0)
    dist=np.linalg.norm(rgb-base,axis=1)
    candidates=[]
    for side in (-1,1):
        possible=[]
        for i in np.flatnonzero((OFFSETS*side>=2.4)&(OFFSETS*side<=11)):
            a=i-side*np.arange(2,7);b=i+side*np.arange(2,7)
            delta=np.linalg.norm(rgb[a].mean(axis=0)-rgb[b].mean(axis=0))
            vegetation=max(0,green[b].mean()-green[a].mean())
            texture=max(0,tex[b].mean()-tex[a].mean())
            consistency=max(0,dist[b].mean()-dist[a].mean())
            score=delta+.8*vegetation+.6*texture+.7*consistency
            possible.append((float(score),i))
        possible.sort(reverse=True)
        score,i=possible[0]
        other=max((s for s,j in possible if abs(j-i)>7),default=0)
        candidates.append((float(OFFSETS[i]),score,score-other))
    l,r=candidates
    width=r[0]-l[0]
    good=5.5<=width<=18 and min(l[1],r[1])>=14 and min(l[2],r[2])>=2
    return {"leftM":round(-l[0],2),"rightM":round(r[0],2),"widthM":round(width,2),
            "leftScore":round(l[1],2),"rightScore":round(r[1],2),
            "leftMargin":round(l[2],2),"rightMargin":round(r[2],2),
            "status":"candidate-needs-review" if good else "ambiguous-needs-review"}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--reference",type=Path,required=True)
    p.add_argument("--aerial",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    args=p.parse_args()
    ref=json.loads(args.reference.read_text())
    manifest=json.loads((args.aerial/"manifest.json").read_text())
    if ref["crs"]!=manifest["crs"] or manifest["pixelSizeM"]!=.2:raise ValueError("Imagery registration mismatch")
    rows=np.asarray(ref["samples"],dtype=float)
    xy=rows[:-1,1:3]+np.asarray(ref["originUTM"])
    tangent=np.roll(xy,-2,axis=0)-np.roll(xy,2,axis=0)
    tangent/=np.linalg.norm(tangent,axis=1)[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    args.output.mkdir(parents=True,exist_ok=True)
    found={}
    reports=[]
    for w in manifest["windows"]:
        path=args.aerial/w["sourceFile"]
        if hashlib.sha256(path.read_bytes()).hexdigest()!=w["sha256"]:raise ValueError("Aerial checksum mismatch")
        image=Image.open(path).convert("RGB")
        im=np.asarray(image,dtype=np.float32)
        e0,n0,e1,n1=w["bboxUTM"]
        if not np.allclose([e1-e0,n1-n0],np.array(image.size)*.2,rtol=0,atol=.002):raise ValueError("Unexpected aerial window scale")
        inside=np.flatnonzero((xy[:,0]>e0+17)&(xy[:,0]<e1-17)&(xy[:,1]>n0+17)&(xy[:,1]<n1-17))
        draw=ImageDraw.Draw(image)
        count=0
        for i in inside:
            if i%2:continue
            points=xy[i]+ALONG[:,None,None]*tangent[i]+OFFSETS[None,:,None]*right[i]
            px=(points[:,:,0]-e0)/.2-.5;py=(n1-points[:,:,1])/.2-.5
            sampled=bilinear(im,px,py)
            if sampled is None:continue
            c=estimate(sampled);c["chainageM"]=float(rows[i,0]);c["sampleIndex"]=int(i);c["sourceFile"]=path.name
            c["approved"]=False
            found.setdefault(int(i),[]).append(c)
            endpoints=xy[i]+np.array([-c["leftM"],c["rightM"]])[:,None]*right[i]
            pixels=[((x-e0)/.2-.5,(n1-z)/.2-.5) for x,z in endpoints]
            color=(255,185,20) if c["status"]=="candidate-needs-review" else (255,65,65)
            for x,y in pixels:draw.ellipse((x-2,y-2,x+2,y+2),fill=color)
            count+=1
        output=path.stem+"-edges.png";image.save(args.output/output)
        reports.append({"source":path.name,"overlay":output,"samples":count})
    candidates=[]
    for i,observations in sorted(found.items()):
        best=max(observations,key=lambda c:(c["status"]=="candidate-needs-review",min(c["leftScore"],c["rightScore"])))
        best=best.copy()
        best["observations"]=len(observations)
        best["overlapAgreementM"]=round(max(max(abs(o["leftM"]-best["leftM"]),abs(o["rightM"]-best["rightM"])) for o in observations),3)
        if best["overlapAgreementM"]>.8:best["status"]="ambiguous-needs-review"
        candidates.append(best)
    if not candidates:raise ValueError("No visible candidate cross sections")
    # Adjacent widths should be locally consistent; disconnected windows
    # are not interpolated into apparently verified missing sections.
    for a,b in zip(candidates[:-1],candidates[1:]):
        if b["sampleIndex"]-a["sampleIndex"]==2 and max(abs(a["leftM"]-b["leftM"]),abs(a["rightM"]-b["rightM"]))>1.5:
            a["status"]=b["status"]="ambiguous-needs-review"
    # Assess local consistency without interpolating across missing coverage.
    by_index={c["sampleIndex"]:c for c in candidates}
    n=len(xy)
    for c in candidates:
        nearby=[by_index[(c["sampleIndex"]+j)%n] for j in (-6,-4,-2,2,4,6) if (c["sampleIndex"]+j)%n in by_index]
        if len(nearby)>=4:
            l,r=np.median([[v["leftM"],v["rightM"]] for v in nearby],axis=0)
            deviation=max(abs(c["leftM"]-l),abs(c["rightM"]-r))
            c["localDeviationM"]=round(float(deviation),3)
            if deviation>1.0:c["status"]="ambiguous-needs-review"
        else:c["localDeviationM"]=None
    expected=(len(xy)+1)//2
    coverage=len(candidates)/expected
    if manifest.get("status")=="full-aerial-review-not-survey" and coverage<.999:
        raise ValueError(f"Full-lap cross-section coverage incomplete: {coverage:.2%}")
    result={"schema":1,"status":"unreviewed-edge-candidates","coverageFraction":coverage,"pixelSizeM":.2,
            "sourceReferenceSha256":hashlib.sha256(args.reference.read_bytes()).hexdigest(),
            "attribution":manifest["attribution"],"license":manifest["license"],
            "windows":reports,"candidates":candidates,"approvedCount":0,
            "candidateCount":len(candidates),"ambiguousCount":sum(c["status"].startswith("ambiguous") for c in candidates)}
    (args.output/"edge-candidates.json").write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print(f"{len(candidates)} candidate cross sections; {result['ambiguousCount']} ambiguous; 0 visually approved; coverage {coverage:.2%}")

if __name__=="__main__":main()
