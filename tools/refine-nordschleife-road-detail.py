"""Conservative full-route refinement of the provisional DGM1 road mesh.

Retain all existing seven anchors and both separately reviewed Karussell
profiles. Add detail only when the 1 m bare-earth samples show a persistent,
small, plausible residual. This is not a survey of asphalt microgeometry.
"""
import argparse,json,hashlib
from pathlib import Path
import numpy as np

F=np.linspace(-1,1,25)
ANCHORS=np.arange(0,25,4)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def smooth(x):return x*x*(3-2*x)
def candidate(row,raw):
    f=np.where(F<0,F*row[5],F*row[6])
    base=np.interp(F,np.linspace(-1,1,7),row[7:14])
    sampled=np.interp(f,np.arange(-24,25),raw)
    # Remove discrepancies at the original 7 anchors; retain only
    # sub-profile structure, not a second inconsistent bank estimate.
    residual=sampled-base
    delta=residual-np.interp(F,F[ANCHORS],residual[ANCHORS])
    delta[ANCHORS]=0
    return base,delta,f
def build(surface,lateral,local):
    rows=np.asarray(surface["rows"],dtype=float)
    raw=np.asarray(lateral["rows"],dtype=float)/lateral["unitsPerMeter"]+lateral["heightBaseM"]
    if local["status"]!="local-dgm1-road-detail-candidates" or local["columns"]!=25 or local["originUTM"]!=surface["originUTM"] or lateral["status"]!="bare-earth-not-road":raise ValueError("Source mismatch")
    if raw.shape!=(len(rows)-1,49) or not np.isfinite(raw).all() or not np.allclose(lateral["chainageM"],rows[:-1,0],atol=.001,rtol=0) or not np.array_equal(lateral["offsetM"],np.arange(-24,25)):raise ValueError("Lateral registration")
    n=len(raw);ground=(np.roll(raw,1,axis=0)+2*raw+np.roll(raw,-1,axis=0))/4
    bases=[];deltas=[];offsets=[]
    allowed=np.zeros(n,dtype=bool);significant=np.zeros(n,dtype=bool)
    existing={int(k) for k in local["profiles"]}
    for i,r in enumerate(rows[:-1]):
        base,delta,off=candidate(r,ground[i])
        bases.append(base);deltas.append(delta);offsets.append(off)
        # Exclude fallback width, flagged height/crossfall, and existing
        # local geometry. Do not extrapolate around unsupported anchors.
        slope=np.abs(np.diff(base+delta)/np.diff(off))
        allowed[i]=i not in existing and r[14]>0 and int(r[15])==0 and np.max(np.abs(delta))<=.12 and np.max(slope)<=.24
        significant[i]=allowed[i] and np.max(np.abs(delta))>=.025
    # Require nearby evidence; taper over two rows at each boundary.
    supported=significant&(sum(np.roll(significant.astype(np.uint8),k) for k in range(-2,3))>=3)
    weights=np.zeros(n)
    for k,w in [(0,1),(-1,.74),(1,.74),(-2,.26),(2,.26)]:
        weights=np.maximum(weights,np.roll(supported,k)*w)
    weights*=allowed
    # Never introduce detail immediately beside excluded or invalid rows.
    weights=np.minimum(weights,np.where(np.roll(allowed,1)&np.roll(allowed,-1),1,.25))
    result=dict(local);profiles=dict(local["profiles"]);maxdelta=0;added=0
    for i in np.flatnonzero(weights>0):
        h=np.round(bases[i]+deltas[i]*weights[i],3)
        h[ANCHORS]=rows[i,7:14]
        if np.max(np.abs(h-bases[i]))<.005:continue
        profiles[str(int(i))]=h.tolist();added+=1
        maxdelta=max(maxdelta,float(np.max(np.abs(h-bases[i]))))
    result["profiles"]=profiles
    result["fullRouteRefinement"]={"status":"conservative-bare-earth-candidate","examinedProfiles":n,"addedProfiles":added,"supportedProfiles":int(supported.sum()),"maxDeltaM":round(maxdelta,3),"preservedAnchorCount":7,"verified":False}
    return result
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","lateral","local","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface,lateral,local=[json.loads(p.read_text()) for p in (a.surface,a.lateral,a.local)]
    if local["surfaceSha256"]!=sha(a.surface) or local["lateralSha256"]!=sha(a.lateral):raise ValueError("Input checksum mismatch")
    result=build(surface,lateral,local)
    result["localDetailSha256"]=sha(a.local)
    a.output.write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print("Full route surface refinement",json.dumps(result["fullRouteRefinement"]))
if __name__=="__main__":main()
