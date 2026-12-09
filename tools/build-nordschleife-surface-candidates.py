"""Fuse aerial edge candidates with DGM1 cross sections for game review.

This is a candidate surface, NOT a measured asphalt survey. Uncertain widths
and heights are encoded per station. No gaps are promoted to verified data.
"""
import argparse, hashlib, json
from pathlib import Path
import numpy as np

def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()

def cyclic_widths(n,candidates):
    # Keep only internally consistent candidates. Interpolate only between
    # nearby anchors (at most 24 m), never over entire missing sectors.
    width=np.full((n,2),4.5)
    source=np.zeros(n,dtype=np.uint8) # 0 fallback, 1 candidate, 2 short interpolation
    accepted={}
    for c in candidates:
        i=c["sampleIndex"];l,r=c["leftM"],c["rightM"]
        if not isinstance(i,int) or i<0 or i>=n:raise ValueError("Invalid sample index")
        if not np.isfinite([l,r]).all() or not (2.4<=l<=11 and 2.4<=r<=11):continue
        if c["status"]!="candidate-needs-review" or not 5.5<=l+r<=18:continue
        if i in accepted:raise ValueError("Duplicate candidate")
        accepted[i]=np.array([l,r]);width[i]=[l,r];source[i]=1
    keys=sorted(accepted)
    if len(keys)<2:return width,source
    for a,b in zip(keys,keys[1:]+[keys[0]+n]):
        span=b-a
        if span>12 or max(abs(accepted[a%n]-accepted[b%n]))>1.8:continue
        for i in range(a+1,b):
            f=(i-a)/span;width[i%n]=(1-f)*accepted[a%n]+f*accepted[b%n];source[i%n]=2
    return width,source

def regularize_widths(width,source,ds):
    # Candidate anchors remain candidates; long unknown gaps remain flagged.
    # A periodic slope-limited envelope avoids artificial sideways jumps at
    # the interface between measured-looking estimates and fallback widths.
    n=len(width)
    low=width.copy();high=width.copy()
    for _ in range(2):
        for i in range(n):
            j=(i+1)%n;limit=.16*ds[i]
            low[j]=np.minimum(low[j],low[i]+limit)
            high[j]=np.maximum(high[j],high[i]-limit)
        for i in range(n-1,-1,-1):
            j=(i+1)%n;limit=.16*ds[i]
            low[i]=np.minimum(low[i],low[j]+limit)
            high[i]=np.maximum(high[i],high[j]-limit)
    # Center the two Lipschitz envelopes instead of always shrinking the
    # road to its narrowest nearby candidate. Unknown gaps remain flagged.
    result=(low+high)*.5
    result=sum(w*np.roll(result,j-2,axis=0) for j,w in enumerate([1,4,6,4,1]))/16
    changed=np.max(np.abs(result-width),axis=1)
    return result,changed

def fit_surface(raw,width):
    # Seven lateral samples are kept across the provisional paved envelope.
    # This preserves nonplanar cross sections (e.g. bank transitions) rather
    # than extrapolating a single slope from the surrounding terrain.
    frac=np.array([-1,-2/3,-1/3,0,1/3,2/3,1])
    offsets=np.where(frac[None,:]<0,frac[None,:]*width[:,0,None],frac[None,:]*width[:,1,None])
    ix=offsets+24
    lo=np.floor(ix).astype(int);t=ix-lo
    y=np.take_along_axis(raw,lo,axis=1)*(1-t)+np.take_along_axis(raw,lo+1,axis=1)*t
    # Filter at fixed physical lateral offsets, not at changing normalized
    # widths. Otherwise width transitions mix different parts of a bank
    # into the longitudinal elevation estimate.
    ground=sum(w*np.roll(raw,j-2,axis=0) for j,w in enumerate([1,4,6,4,1]))/16
    smooth=np.take_along_axis(ground,lo,axis=1)*(1-t)+np.take_along_axis(ground,lo+1,axis=1)*t
    return offsets,y,smooth

def build(ref,lateral,edges):
    if ref["status"]!="georeferenced-bare-earth-reference" or lateral["status"]!="bare-earth-not-road" or edges["status"]!="unreviewed-edge-candidates":raise ValueError("Unexpected source")
    points=np.asarray(ref["samples"],dtype=float)
    n=len(points)-1
    raw=np.asarray(lateral["rows"],dtype=float)/lateral["unitsPerMeter"]+lateral["heightBaseM"]
    if raw.shape!=(n,49) or not np.isfinite(raw).all() or not np.array_equal(lateral["offsetM"],np.arange(-24,25)) or not np.allclose(lateral["chainageM"],points[:-1,0],atol=.001,rtol=0):raise ValueError("Mismatched ground profiles")
    for c in edges["candidates"]:
        i=c["sampleIndex"]
        if not isinstance(i,int) or not 0<=i<n or abs(c["chainageM"]-points[i,0])>.002:raise ValueError("Edge/reference chainage mismatch")
    width,source=cyclic_widths(n,edges["candidates"])
    ds=np.diff(points[:,0])
    width,width_adjustment=regularize_widths(width,source,ds)
    offsets,y,smooth=fit_surface(raw,width)
    # Compare like-for-like physical lateral offsets when identifying an
    # elevation discontinuity rather than flagging every change of width.
    inner=np.arange(49)[None,:]-24
    same=(inner>=-np.minimum(width[:,0],np.roll(width[:,0],-1))[:,None])&(inner<=np.minimum(width[:,1],np.roll(width[:,1],-1))[:,None])
    grades=np.max(np.where(same,np.abs(np.roll(raw,-1,axis=0)-raw)/ds[:,None],0),axis=1)
    cross=np.max(np.abs(np.diff(y,axis=1)/np.diff(offsets,axis=1)),axis=1)
    correction=np.max(np.abs(smooth-y),axis=1)
    # Reasons bitmask: width fallback, high grade/abrupt change, strong
    # lateral slope, terrain smoothing correction. These are review flags,
    # not assertions that unusual features are wrong or unsafe.
    flags=np.zeros(n,dtype=np.uint8)
    flags[(source==0)|(width_adjustment>.35)]|=1
    flags[grades>.25]|=2
    flags[cross>.32]|=4
    flags[correction>.35]|=8
    for i in np.flatnonzero(flags&2):
        for j in range(-5,7):flags[(i+j)%n]|=2
    xy=points[:-1,1:3]
    tangent=np.roll(xy,-2,axis=0)-np.roll(xy,2,axis=0)
    norm=np.linalg.norm(tangent,axis=1)
    if np.any(norm<.1):raise ValueError("Degenerate heading")
    tangent/=norm[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    rows=[]
    for i in range(n):
        rows.append([round(float(points[i,0]),3),*xy[i].round(3).tolist(),*right[i].round(6).tolist(),*width[i].round(3).tolist(),*smooth[i].round(3).tolist(),int(source[i]),int(flags[i])])
    rows.append([float(points[-1,0]),*rows[0][1:]])
    counts={"directCandidate":int(np.sum(source==1)),"shortInterpolation":int(np.sum(source==2)),"fallback":int(np.sum(source==0)),"widthAdjustmentReview":int(np.sum(width_adjustment>.35)),"maxWidthAdjustmentM":round(float(width_adjustment.max()),3),"gradeReview":int(np.sum((flags&2)!=0)),"crossSectionReview":int(np.sum((flags&4)!=0)),"smoothingReview":int(np.sum((flags&8)!=0))}
    return {"schema":1,"status":"unreviewed-road-surface-candidate","originUTM":ref["originUTM"],"crs":ref["crs"],"verticalDatum":"DHHN2016 (EPSG:7837)",
        "fields":["chainageM","eastM","northM","rightEast","rightNorth","leftWidthM","rightWidthM","heightLeft","heightLeftTwoThirds","heightLeftOneThird","heightCenter","heightRightOneThird","heightRightTwoThirds","heightRight","widthSource","reviewFlags"],
        "widthSourceLegend":{"0":"nominal width with regularized transitions","1":"regularized unreviewed aerial candidate","2":"regularized short interpolation between candidates"},
        "flagLegend":{"1":"width fallback or material adjustment of an aerial candidate","2":"grade transition","4":"strong lateral slope","8":"large smoothing correction"},
        "counts":counts,"widthVerified":False,"heightVerified":False,"bankVerified":False,"startFinishVerified":False,"rows":rows}

def main():
    p=argparse.ArgumentParser()
    for arg in ("reference","lateral","edges","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    ref,lateral,edges=[json.loads(p.read_text()) for p in (a.reference,a.lateral,a.edges)]
    if edges["sourceReferenceSha256"]!=sha(a.reference):raise ValueError("Edge reference checksum mismatch")
    data=build(ref,lateral,edges)
    data["sourceHashes"]={k:sha(getattr(a,k)) for k in ("reference","lateral","edges")}
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(data,separators=(",",":"),allow_nan=False)+"\n")
    print(json.dumps(data["counts"],indent=2))
    print(f"{len(data['rows'])} candidate surface stations, no survey approval")
if __name__=="__main__":main()
