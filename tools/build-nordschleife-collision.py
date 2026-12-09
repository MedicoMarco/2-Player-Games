"""Game-only collision limits from mapped, visible trackside barriers.

A normal ray must hit a roughly parallel mapped guard rail or wall outside
the candidate road. Reject incompatible elevations and isolated hits.
Missing data retains an explicitly synthetic gameplay boundary.
"""
import argparse,json,hashlib,math
from pathlib import Path
from collections import Counter
import numpy as np
from shapely.geometry import LineString
from shapely.strtree import STRtree

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def candidate(row,side,segments,tree):
    p=np.asarray(row[1:3]);n=np.asarray(row[3:5])*side
    w=row[5 if side<0 else 6];edge_y=row[7 if side<0 else 13]+.18
    ray=LineString([p+n*(w+.15),p+n*min(24,w+12)])
    best=None
    for j in tree.query(ray,predicate="intersects"):
        a,b,source=segments[int(j)]
        v=b[[0,2]]-a[[0,2]]
        norm=np.linalg.norm(v)
        if norm<.1 or abs(v@n)/norm>.45:continue
        den=cross(n,v)
        if abs(den)<1e-8:continue
        q=a[[0,2]]-p
        d=cross(q,v)/den;t=cross(q,n)/den
        if not w+.15<=d<=min(24,w+12) or not -.001<=t<=1.001:continue
        y=a[1]+(b[1]-a[1])*t
        if abs(y-edge_y)>max(1.25,(d-w)*.30):continue
        if best is None or d<best[0]:best=(float(d),source)
    return best
def main():
    p=argparse.ArgumentParser()
    for arg in ("scene","surface","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    m=json.loads((a.scene/"manifest.json").read_text());surface=json.loads(a.surface.read_text())
    if m["originUTM"]!=surface["originUTM"]:raise ValueError("Unregistered collision sources")
    rows=np.asarray(surface["rows"],dtype=float);n=len(rows)-1
    segments=[];lines=[];ids=set()
    for e in m["chunks"]:
        path=a.scene/e["file"]
        if sha(path)!=e["sha256"]:raise ValueError("Scene checksum mismatch")
        for o in json.loads(path.read_text())["objects"]:
            if o["type"]!="barrier" or o.get("subtype") not in ("guard_rail","crash_barrier","wall","retaining_wall"):continue
            for x,y in zip(o["points"],o["points"][1:]):
                x,y=np.asarray(x,dtype=float),np.asarray(y,dtype=float)
                line=LineString([x[[0,2]],y[[0,2]]])
                if line.length<.1:continue
                segments.append((x,y,o["id"]));lines.append(line);ids.add(o["id"])
    if not segments:raise ValueError("No mapped barriers")
    tree=STRtree(lines);out=[];counts=Counter()
    for side in (-1,1):
        raw=[candidate(r,side,segments,tree) for r in rows[:-1]]
        limits=[]
        for i,r in enumerate(rows[:-1]):
            w=r[5 if side<0 else 6];fallback=w+3.7
            hit=raw[i]
            neighbors=[raw[j%n] for j in range(i-2,i+3)]
            consistent=hit is not None and sum(q is not None and abs(q[0]-hit[0])<2.0 for q in neighbors)>=3
            # Preserve a conservative playable corridor and never constrain
            # the candidate asphalt. Transitional segments are labelled.
            limits.append([max(w+.15,hit[0]) if consistent else fallback,1 if consistent else 0])
        arr=np.asarray(limits);d=arr[:,0].copy()
        # Taper discontinuities into neighbouring unknown segments. Never
        # move accepted mapped hits farther from the road.
        for _ in range(2):
            for i in range(n):
                j=(i+1)%n;d[j]=min(d[j],d[i]+.5*(rows[i+1,0]-rows[i,0]))
            for i in range(n-1,-1,-1):
                j=(i+1)%n;d[i]=min(d[i],d[j]+.5*(rows[i+1,0]-rows[i,0]))
        w=rows[:-1,5 if side<0 else 6];d=np.maximum(d,w+.15)
        result=[]
        for i in range(n):
            flag=int(arr[i,1])
            if abs(d[i]-arr[i,0])>.05:flag=2
            result.append([round(float(d[i]),3),flag]);counts[("left" if side<0 else "right")+["Fallback","Mapped","Transition"][flag]]+=1
        out.append(result)
    profiles=[[rows[i,0],out[0][i][0],out[1][i][0],out[0][i][1],out[1][i][1]] for i in range(n)]
    profiles.append([rows[-1,0],*profiles[0][1:]])
    data={"schema":1,"status":"gameplay-barrier-candidates","originUTM":surface["originUTM"],"surfaceSha256":sha(a.surface),"sceneSha256":sha(a.scene/"manifest.json"),"mappedWays":len(ids),"counts":dict(counts),"verified":False,"rows":profiles}
    a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text(json.dumps(data,separators=(",",":"),allow_nan=False)+"\n")
    print(json.dumps(data["counts"],indent=2))
if __name__=="__main__":main()
