"""Build explicitly provisional visible road ribbon from registered ground data.

No measured road boundaries are available yet. Use a constant preview width
and robust local elevation fitting; retain flags for every unverified station.
Never export this asset under the measured-road schema.
"""
import argparse,json,math,hashlib
from pathlib import Path
import numpy as np

def smooth_periodic(values,weights):
    half=len(weights)//2
    return sum(w*np.roll(values,j-half) for j,w in enumerate(weights))/sum(weights)

def build(ref,lateral):
    samples=np.asarray(ref["samples"],dtype=float)
    raw=np.asarray(lateral["rows"],dtype=float)/lateral["unitsPerMeter"]+lateral["heightBaseM"]
    chain=np.asarray(lateral["chainageM"],dtype=float)
    offsets=np.asarray(lateral["offsetM"],dtype=float)
    if ref["status"]!="georeferenced-bare-earth-reference" or lateral["status"]!="bare-earth-not-road":
        raise ValueError("Wrong provenance")
    if len(raw)!=len(samples)-1 or not np.allclose(chain,samples[:-1,0],atol=.001,rtol=0) or not np.isfinite(raw).all():
        raise ValueError("Lateral profile registration mismatch")
    if not np.array_equal(offsets,np.arange(-24,25)) or raw.shape!=(len(chain),49):
        raise ValueError("Unexpected lateral sampling")
    ds=np.diff(samples[:,0])
    # Median across inner 3 metres reduces pixel noise and isolated terrain
    # artifacts without treating the outer verge as road.
    h=np.median(raw[:,23:26],axis=1)
    grades=(np.roll(h,-1)-h)/ds
    flags=np.flatnonzero(np.abs(grades)>.25)
    # Do not silently flatten bridge transitions or banked corners. Keep raw
    # profiles and mark a review radius. Display mesh omits these intervals.
    uncertain=np.zeros(len(h),dtype=bool)
    for i in flags:
        for j in range(-10,12):uncertain[(i+j)%len(h)]=True
    center=smooth_periodic(h,[1,4,6,4,1])
    widths=np.full(len(h),4.5)
    xy=samples[:-1,1:3]
    tangent=np.roll(xy,-2,axis=0)-np.roll(xy,2,axis=0)
    norm=np.linalg.norm(tangent,axis=1)
    if np.any(norm<.1):raise ValueError("Degenerate heading")
    tangent/=norm[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    # An assumed 9m preview envelope is NOT a measured track width.
    # Do not infer crossfall from ground outside the mapped asphalt.
    rows=[]
    for i in range(len(h)):
        x,z=xy[i]
        rows.append([round(float(chain[i]),3),round(float(x),3),round(float(z),3),round(float(center[i]),3),round(float(right[i,0]),6),round(float(right[i,1]),6),float(widths[i]),bool(uncertain[i])])
    rows.append([float(samples[-1,0]),*rows[0][1:]])
    return {"schema":1,"status":"provisional-road-preview-only",
        "originUTM":ref["originUTM"],"crs":ref["crs"],"widthSource":"assumed constant 9m",
        "heightSource":"smoothed inner DGM1 ground samples, not asphalt survey",
        "crossfallSource":"none","fields":["chainageM","eastM","northM","groundEstimateM","rightEast","rightNorth","halfWidthM","reviewFlag"],
        "widthVerified":False,"heightVerified":False,"startFinishVerified":False,
        "flaggedStations":int(uncertain.sum()),"rows":rows}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--reference",type=Path,required=True)
    p.add_argument("--lateral",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    a=p.parse_args()
    result=build(json.loads(a.reference.read_text()),json.loads(a.lateral.read_text()))
    result["referenceSha256"]=hashlib.sha256(a.reference.read_bytes()).hexdigest()
    result["lateralSha256"]=hashlib.sha256(a.lateral.read_bytes()).hexdigest()
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print(f"{len(result['rows'])} provisional road rows, {result['flaggedStations']} flagged for review")
if __name__=="__main__":main()
