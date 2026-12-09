"""Re-evaluate ambiguous road-edge candidates using longitudinal image evidence.

The registered 20 cm pavement atlas allows comparison of adjacent sections
without image-window boundaries. New estimates are candidates only; the
existing accepted anchors are never overwritten. The alternate surface is
built and reported separately, not silently installed into the game.
"""
import argparse,json,hashlib,math,importlib.util
from pathlib import Path
from functools import lru_cache
import numpy as np
from PIL import Image

STEP=.2
HALF=12.
GRID=(np.arange(120)+.5)*STEP-HALF
CHOICES=np.flatnonzero((GRID>=2.5)&(GRID<=10.5))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def moving_mean(x,radius):
    return sum(np.roll(x,i,axis=0) for i in range(-radius,radius+1))/(2*radius+1)
class Atlas:
    def __init__(self,dir,manifest,length):
        self.dir=dir;self.m=manifest;self.length=length
        self.entries={int(e["chunk"]):e for e in manifest["chunks"]}
        if manifest["stepM"]!=STEP or manifest["halfWidthM"]!=HALF or manifest["size"][0]!=120 or manifest["chunkM"]!=250:raise ValueError("Unexpected atlas registration")
    @lru_cache(maxsize=5)
    def load(self,key):
        e=self.entries[key];p=self.dir/e["file"]
        if sha(p)!=e["sha256"]:raise ValueError("Atlas checksum mismatch")
        with Image.open(p) as im:
            if list(im.size)!=self.m["size"]:raise ValueError("Atlas dimensions")
            return np.asarray(im.convert("RGB"),dtype=np.float32)
    def strip(self,d):
        # 9 m along the road, crossing chunk boundaries and lap seam.
        s=(d+np.linspace(-4.4,4.4,23))%self.length
        rows=[]
        for x in s:
            key=int(x//250);a=self.load(key);y=(x-key*250)/STEP-.5
            i=int(np.clip(np.floor(y),0,len(a)-2));t=float(np.clip(y-i,0,1))
            rows.append((1-t)*a[i]+t*a[i+1])
        return np.asarray(rows)
def evidence(strip):
    """Return left/right edge scores on a common positive half-width grid."""
    center=np.median(strip[:,np.abs(GRID)<1.2,:].reshape(-1,3),axis=0)
    def one(im):
        rgb=np.median(im,axis=0)
        green=rgb[:,1]-(rgb[:,0]+rgb[:,2])/2
        dist=np.linalg.norm(rgb-center,axis=1)
        texture=np.mean(np.std(im,axis=0),axis=1)
        scores=[]
        for i in CHOICES:
            a=np.arange(i-6,i-1);b=np.arange(i+2,i+7)
            color=np.linalg.norm(rgb[a].mean(axis=0)-rgb[b].mean(axis=0))
            veg=max(0,green[b].mean()-green[a].mean())
            change=max(0,dist[b].mean()-dist[a].mean())
            tex=max(0,texture[b].mean()-texture[a].mean())
            # Painted lines have little persistent change between adjacent
            # strips on both sides. Prefer a material transition.
            inner_penalty=max(0,green[a].mean()-5)*.8
            scores.append(color+.9*veg+.7*change+.4*tex-inner_penalty)
        return scores
    return np.asarray([one(strip[:,::-1,:]),one(strip)])
def select(scores):
    """Require local longitudinal agreement, not just a single bright edge."""
    n=len(scores)
    sm=moving_mean(scores,2)
    # Median of the five local peaks provides a robustness test.
    raw=np.argmax(scores,axis=2)
    peak=np.argmax(sm,axis=2)
    widths=GRID[CHOICES[peak]]
    good=np.ones(n,dtype=bool);quality=[]
    for i in range(n):
        best=[];margin=[];agreement=[]
        for side in range(2):
            k=int(peak[i,side]);v=sm[i,side]
            far=np.abs(np.arange(len(CHOICES))-k)>4
            best.append(float(v[k]));margin.append(float(v[k]-np.max(v[far])))
            local=raw[(np.arange(i-2,i+3)%n),side]
            agreement.append(int(np.sum(np.abs(local-k)<=3)))
        good[i]=min(best)>=19 and min(margin)>=3.5 and min(agreement)>=4 and 6<=sum(widths[i])<=16
        quality.append({"score":best,"margin":margin,"localAgreement":agreement})
    return widths,good,quality
def main():
    p=argparse.ArgumentParser()
    for arg in ("reference","lateral","edges","surface","pavement","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    ref,lateral,edges,surface=[json.loads(path.read_text()) for path in (a.reference,a.lateral,a.edges,a.surface)]
    m=json.loads((a.pavement/"manifest.json").read_text())
    if m["surfaceSha256"]!=sha(a.surface) or m["originUTM"]!=ref["originUTM"] or edges["sourceReferenceSha256"]!=sha(a.reference):raise ValueError("Source registration mismatch")
    rows=np.asarray(surface["rows"],dtype=float)
    if len(rows)!=len(ref["samples"]) or not np.allclose(rows[:,0],np.asarray(ref["samples"])[:,0],atol=.001,rtol=0):raise ValueError("Surface chainage mismatch")
    atlas=Atlas(a.pavement,m,rows[-1,0])
    c=edges["candidates"]
    ids=np.array([v["sampleIndex"] for v in c])
    if not np.array_equal(ids,np.arange(0,len(rows)-1,2)):raise ValueError("Incomplete edge sequence")
    scores=np.asarray([evidence(atlas.strip(rows[i,0])) for i in ids])
    widths,good,quality=select(scores)
    # Only use a new candidate if it belongs to a locally consistent run
    # of at least three stations and does not contradict trusted anchors
    # within 12 m. This remains the same imagery, not independent survey.
    original=np.asarray([[v["leftM"],v["rightM"]] for v in c])
    accepted=np.asarray([v["status"]=="candidate-needs-review" for v in c])
    replacements=[];out=[]
    for j,v in enumerate(c):
        w=v.copy()
        neighbor=(np.arange(j-3,j+4)%len(c))
        near=neighbor[accepted[neighbor]]
        consistent=not len(near) or np.max(np.abs(original[near]-widths[j]))<=1.2
        contiguous=any(np.all(good[(np.arange(k,k+3)%len(c))]) and np.max(np.abs(widths[(np.arange(k,k+3)%len(c))]-widths[j]))<=.8 for k in range(j-2,j+1))
        if not accepted[j] and good[j] and consistent and contiguous:
            l,r=map(float,widths[j])
            w.update({"leftM":round(l,2),"rightM":round(r,2),"widthM":round(l+r,2),"status":"candidate-needs-review","approved":False,"estimator":"longitudinal-atlas-evidence"})
            replacements.append({"sampleIndex":int(ids[j]),"chainageM":w["chainageM"],"leftM":w["leftM"],"rightM":w["rightM"],**quality[j]})
        out.append(w)
    candidate=dict(edges,candidates=out,approvedCount=0,ambiguousCount=sum(v["status"]!="candidate-needs-review" for v in out))
    spec=importlib.util.spec_from_file_location("surface_builder",Path(__file__).with_name("build-nordschleife-surface-candidates.py"))
    builder=importlib.util.module_from_spec(spec);spec.loader.exec_module(builder)
    new=builder.build(ref,lateral,candidate)
    new["sourceHashes"]={"reference":sha(a.reference),"lateral":sha(a.lateral),"edges":sha(a.edges),"baseSurface":sha(a.surface),"pavementAtlas":sha(a.pavement/"manifest.json")}
    new["widthRefinement"]="longitudinal-image-evidence-not-survey"
    if new["counts"]["fallback"]>surface["counts"]["fallback"]:raise ValueError("Width refinement regressed coverage")
    a.output.mkdir(parents=True,exist_ok=True)
    save(a.output/"alternate-edge-candidates.json",candidate)
    save(a.output/"alternate-road-surface.json",new)
    changed=np.max(np.abs(np.asarray(new["rows"])[:-1,5:7]-rows[:-1,5:7]),axis=1)
    report={"status":"alternate-width-candidates-not-installed","newCandidateCount":len(replacements),"oldFallback":surface["counts"]["fallback"],"newFallback":new["counts"]["fallback"],"changedStations":int(np.sum(changed>.05)),"maxWidthChangeM":round(float(changed.max()),3),"verifiedCount":0,"replacementEvidence":replacements}
    save(a.output/"width-refinement-report.json",report)
    print(json.dumps({k:v for k,v in report.items() if k!="replacementEvidence"},indent=2))
if __name__=="__main__":main()
