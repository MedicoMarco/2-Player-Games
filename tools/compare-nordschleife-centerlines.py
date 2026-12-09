"""Compare two differently processed metric planar references.

Rigid registration only (rotation and translation, no scaling). Both
sources can share OSM ancestry; this is a cross-source consistency check,
not independent surveying. No geometry is modified.
"""
import argparse,json,hashlib
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,Point
from shapely import points,distance,line_locate_point,line_interpolate_point,get_coordinates

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def closed(x):
    x=np.asarray(x,dtype=float)
    if x.ndim!=2 or x.shape[1]!=2 or len(x)<20 or not np.isfinite(x).all():raise ValueError("Invalid reference")
    return x if np.allclose(x[0],x[-1],atol=1e-8,rtol=0) else np.vstack([x,x[0]])
def resample(x,n):
    x=closed(x)
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(x,axis=0),axis=1))]
    if np.min(np.diff(s))<=0:raise ValueError("Degenerate source")
    d=np.arange(n)*s[-1]/n
    return np.column_stack([np.interp(d,s,x[:,j]) for j in (0,1)]),float(s[-1])
def rigid(a,b):
    ca,cb=a.mean(axis=0),b.mean(axis=0)
    u,_,v=np.linalg.svd((a-ca).T@(b-cb))
    fix=np.eye(2);fix[-1,-1]=np.linalg.det(u@v)
    rot=u@fix@v
    return rot,cb-ca@rot
def register(source,target):
    # Coarse phase search using equal normalized lap fractions for the
    # initial estimate only. Then refine against nearest points on lines.
    a,_=resample(source,512);b,_=resample(target,512)
    best=None
    for direction in (1,-1):
        p=a[::direction]
        for shift in range(len(p)):
            q=np.roll(p,shift,axis=0);rot,t=rigid(q,b)
            err=np.mean(np.sum((q@rot+t-b)**2,axis=1))
            if best is None or err<best[0]:best=(err,rot,t,direction)
    _,rot,t,direction=best
    dense,_=resample(source,4096)
    line=LineString(closed(target))
    # Robust rigid ICP: trim worst matches without altering scale.
    for _ in range(35):
        transformed=dense@rot+t
        nearest=get_coordinates(line_interpolate_point(line,line_locate_point(line,points(transformed))))
        err=np.linalg.norm(transformed-nearest,axis=1)
        keep=err<=np.quantile(err,.85)
        rot,t=rigid(dense[keep],nearest[keep])
    return rot,t,direction
def stats(v):
    return {"medianM":round(float(np.median(v)),3),"p95M":round(float(np.quantile(v,.95)),3),"maxM":round(float(np.max(v)),3)}
def compare(surface,source):
    rows=np.asarray(surface["rows"],dtype=float)
    target=closed(rows[:,1:3])
    source=closed(source)
    rot,t,direction=register(source,target)
    fitted=source@rot+t
    targetLine=LineString(target);sourceLine=LineString(fitted)
    dist=distance(sourceLine,points(target[:-1]))
    reverse=distance(targetLine,points(fitted[:-1]))
    windows=[]
    for start in range(0,int(np.ceil(rows[-1,0])),100):
        mask=(rows[:-1,0]>=start)&(rows[:-1,0]<start+100)
        if mask.any():windows.append({"startM":start,"endM":min(float(rows[-1,0]),start+100),"sampleCount":int(mask.sum()),**stats(dist[mask]),"verified":False})
    if sum(w["sampleCount"] for w in windows)!=len(target)-1:raise ValueError("Coverage mismatch")
    return {"schema":1,"status":"shared-source-planar-consistency-not-survey","originUTM":surface["originUTM"],"method":"rigid rotation and translation, trimmed nearest-point registration; no scaling","sourceDirection":direction,"sourceLengthM":sourceLine.length,"targetLengthM":targetLine.length,"targetToSource":stats(dist),"sourceToTarget":stats(reverse),"windows":windows,"verified":False}
def read_planar_csv(path):
    # Skip arbitrary upstream comment preambles; validate the real header.
    import io
    lines=[line.strip() for line in path.read_text().splitlines() if line.strip() and not line.lstrip().startswith("#")]
    if not lines or lines[0]!="s_m,x_m,y_m,psi_rad,kappa_1pm":raise ValueError("Unexpected planar reference header")
    raw=np.loadtxt(io.StringIO("\n".join(lines[1:])),delimiter=",",ndmin=2)
    if raw.shape[1]!=5 or len(raw)<4000 or not np.isfinite(raw).all() or not np.allclose(raw[:,0],np.arange(len(raw))*5,atol=.001,rtol=0):raise ValueError("Unexpected planar reference")
    return raw

def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","csv","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text())
    raw=read_planar_csv(a.csv)
    report=compare(surface,raw[:,1:3])
    report.update(surfaceSha256=sha(a.surface),sourceSha256=sha(a.csv),sourceAttribution="© OpenStreetMap contributors, ODbL 1.0; pfyhr/kerbhopping")
    a.output.write_text(json.dumps(report,separators=(",",":"),allow_nan=False)+"\n")
    print("Centerline consistency",json.dumps({k:report[k] for k in ("sourceLengthM","targetLengthM","targetToSource","sourceToTarget","verified")}))
if __name__=="__main__":main()
