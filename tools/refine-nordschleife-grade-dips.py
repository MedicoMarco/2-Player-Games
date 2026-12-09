"""Repair five implausible bare-earth dips in the provisional driving surface.

DGM1 measures terrain, not the top of grade-separated racing surfaces.
These local reconstructions interpolate stable approach elevations; they
are not surveyed bridge decks. Preserve all unaffected road profiles,
the real horizontal metric scale and the full-loop elevation variation.
"""
import argparse,hashlib,json
from pathlib import Path
import numpy as np

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def grades(rows):
    return np.diff(rows[:,10])/np.linalg.norm(np.diff(rows[:,1:3],axis=0),axis=1)
def repair(rows):
    n=len(rows)-1;s=rows[:,0];length=s[-1]
    out=rows.copy();report=[]
    windows=[(180.,244.),(1916.,1984.),(8018.,8084.),(17888.,17956.),(20730.,length+20.)]
    def index(d):
        lap=int(np.floor(d/length));return int(np.searchsorted(s[:-1],d-lap*length))+lap*n
    def station(i):return float(s[i%n]+(i//n)*length)
    def row(i):return rows[i%n]
    for lo,hi in windows:
        a,b=index(lo),index(hi);s0,s1=station(a),station(b);span=s1-s0
        y0,y1=row(a)[10],row(b)[10]
        m0=(y0-row(a-5)[10])/(s0-station(a-5));m1=(row(b+5)[10]-y1)/(station(b+5)-s1)
        if max(abs(m0),abs(m1))>.12:raise ValueError("Unstable approach anchors")
        ids=np.arange(a+1,b)%n
        # Reject applying the hard-coded windows to a substantially different
        # source revision. Each correction is an isolated steep dip.
        raw=rows[ids,10]
        if min(y0,y1)-min(raw)<3:raise ValueError("Original anomaly absent")
        maxdelta=0.
        for i in range(a+1,b):
            t=(station(i)-s0)/span
            h=(2*t**3-3*t*t+1)*y0+(t**3-2*t*t+t)*span*m0+(-2*t**3+3*t*t)*y1+(t**3-t*t)*span*m1
            q=out[i%n]
            # Blend relative cross sections of the two stable anchors,
            # avoiding the implausible DGM-derived banks within the dip.
            smooth=t*t*(3-2*t)
            left=row(a)[7:14]-y0;right=row(b)[7:14]-y1
            q[7:14]=np.round(h+(1-smooth)*left+smooth*right,4)
            maxdelta=max(maxdelta,abs(q[10]-rows[i%n,10]))
            q[15]=int(q[15])|2
        report.append({"startM":s0,"endM":s1,"changedProfiles":len(ids),"maxCenterCorrectionM":round(maxdelta,4),"heightVerified":False})
    out[-1,1:]=out[0,1:]
    return out,report

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--surface",type=Path,required=True);p.add_argument("--output",type=Path,required=True)
    a=p.parse_args();base=json.loads(a.surface.read_text());x=np.asarray(base["rows"],dtype=float)
    y,report=repair(x)
    assert np.array_equal(x[:,:7],y[:,:7])
    assert np.array_equal(y[0,1:],y[-1,1:])
    assert np.isfinite(y).all()
    g0,g1=grades(x),grades(y)
    if np.max(np.abs(g1))>.18:raise ValueError("Excessive residual local grade")
    mask=np.any(x[:-1,7:14]!=y[:-1,7:14],axis=1)
    if mask.sum()>250:raise ValueError("Correction affects too much of lap")
    base["rows"]=y.tolist();base["sourceHashes"]["preGradeRepairSurface"]=sha(a.surface)
    base["heightRefinement"]="five localized bare-earth dip reconstructions, not surveyed"
    dest=a.output/"road-surface-candidates.json";save(dest,base)
    result={"status":"provisional-grade-repair-not-survey","regions":report,"changedProfiles":int(mask.sum()),
            "maxGradeBefore":float(np.max(np.abs(g0))),"maxGradeAfter":float(np.max(np.abs(g1))),
            "profilesOver25PercentBefore":int(np.count_nonzero(np.abs(g0)>.25)),"profilesOver25PercentAfter":int(np.count_nonzero(np.abs(g1)>.25)),
            "surfaceSha256":sha(dest),"verified":False}
    save(a.output/"grade-repair.json",result);print(json.dumps(result,indent=2))
if __name__=="__main__":main()
