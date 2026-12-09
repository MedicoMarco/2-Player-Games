"""Search offset-tolerant painted kerb candidates for manual visual review.

The registered 20 cm aerial atlas is used at its native pixel resolution.
Search follows the candidate edge but allows lateral registration error.
No output is installed as geometry and no candidate is automatically approved.
"""
import argparse,json,hashlib
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def runs(mask):
    return np.flatnonzero(np.diff(np.r_[False,mask,False])).reshape(-1,2)
def detect(rgb,edge,side,step=.2,half=12):
    rgb=np.asarray(rgb,dtype=float);h,w=rgb.shape[:2]
    results=[]
    # Search a 4 m corridor around the uncertain candidate edge.
    # Require repeated red and pale stripes in the same narrow band.
    for shift in np.arange(-2,2.01,.4):
        u=half+side*(edge[:,None]+shift+np.array([-.2,0,.2]))
        valid=(u>=0)&(u<2*half)
        colors=rgb[np.arange(h)[:,None],np.clip(np.floor(u/step).astype(int),0,w-1)]
        r,g,b=colors.transpose(2,0,1)
        red=(r>70)&(r-g>15)&(r-b>12)&(r>1.16*g)&(r>1.12*b)&valid
        white=(np.min(colors,axis=2)>120)&(np.ptp(colors,axis=2)<39)&valid
        label=np.where(red.sum(axis=1)>=2,1,np.where(white.sum(axis=1)>=2,2,0))
        for lo in range(0,h-40,10):
            hi=min(h,lo+60);v=label[lo:hi]
            rr=np.count_nonzero(v==1);ww=np.count_nonzero(v==2)
            if rr<7 or ww<7 or rr+ww<.45*len(v):continue
            # Collapse consecutive equal labels, retaining unknown gaps;
            # reject isolated stains and isolated white line crossings.
            nonzero=v[v!=0]
            switches=int(np.count_nonzero(np.diff(nonzero)))
            if switches<3 or switches>18:continue
            if max(np.diff(np.r_[-1,np.flatnonzero(v),len(v)]))>10:continue
            score=(rr+ww)/len(v)*min(rr,ww)/max(rr,ww)*min(1,switches/5)
            if score<.18:continue
            results.append((lo,hi,float(shift),float(score),switches))
    # Suppress overlapping windows, preferring stronger support; do not
    # join disconnected hits or extrapolate a continuous kerb.
    selected=[]
    for q in sorted(results,key=lambda q:-q[3]):
        if any(min(q[1],p[1])-max(q[0],p[0])>10 and abs(q[2]-p[2])<1.6 for p in selected):continue
        selected.append(q)
    return sorted(selected)
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","pavement","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    surface=json.loads(a.surface.read_text());atlas=json.loads((a.pavement/"manifest.json").read_text())
    if atlas["surfaceSha256"]!=sha(a.surface) or atlas["originUTM"]!=surface["originUTM"] or atlas["stepM"]!=.2 or atlas["halfWidthM"]!=12:raise ValueError("Unregistered atlas")
    rows=np.asarray(surface["rows"]);length=rows[-1,0];out=[];a.output.mkdir(parents=True,exist_ok=True)
    for e in atlas["chunks"]:
        img=a.pavement/e["file"]
        if sha(img)!=e["sha256"]:raise ValueError("Atlas checksum mismatch")
        with Image.open(img) as im:rgb=np.asarray(im.convert("RGB"))
        start=e["startM"];core=min(len(rgb),int((e["endM"]-start)/.2));rgb=rgb[:core]
        d=start+(np.arange(core)+.5)*.2
        for side in (-1,1):
            edge=np.interp(d,rows[:,0],rows[:,5 if side<0 else 6])
            for lo,hi,shift,score,switches in detect(rgb,edge,side):
                index=len(out)
                # Native image excerpt and marked comparison, both enlarged
                # by nearest-neighbour so no detail is invented.
                y0=max(0,lo-15);y1=min(core,hi+15)
                crop=Image.fromarray(rgb[y0:y1]).resize((rgb.shape[1]*3,(y1-y0)*3),Image.Resampling.NEAREST)
                marked=crop.copy();draw=ImageDraw.Draw(marked)
                for offset,col in [(0,"yellow"),(shift,"cyan")]:
                    pts=[((12+side*(edge[i]+offset))/.2*3,(i-y0)*3+1) for i in range(y0,y1)]
                    if len(pts)>1:draw.line(pts,fill=col,width=2)
                sheet=Image.new("RGB",(crop.width*2,crop.height+24),(28,28,28))
                sheet.paste(crop,(0,24));sheet.paste(marked,(crop.width,24))
                ImageDraw.Draw(sheet).text((5,5),f"Candidate {index+1} | Original / edge (yellow), candidate (cyan)",fill="white")
                filename=f"candidate-{index+1:04d}.png";sheet.save(a.output/filename)
                out.append({"chunk":e["chunk"],"side":side,"fromM":round(start+lo*.2,2),"toM":round(start+hi*.2,2),"offsetFromEdgeM":round(shift,2),"score":round(score,4),"alternations":switches,"image":filename,"approved":False})
    result={"schema":1,"status":"kerb-image-review-only","surfaceSha256":sha(a.surface),"atlasSha256":sha(a.pavement/"manifest.json"),"candidateCount":len(out),"approvedCount":0,"candidates":out}
    (a.output/"review.json").write_text(json.dumps(result,separators=(",",":"),allow_nan=False)+"\n")
    print("Offset tolerant kerb review",json.dumps({"candidateCount":len(out),"approvedCount":0}))
if __name__=="__main__":main()
