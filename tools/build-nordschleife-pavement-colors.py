"""Build surface-aligned pavement textures from official 20 cm aerial windows.

Unwrap the registered candidate road in chainage/lateral coordinates, using
the same station interpolation and triangle diagonal as the driving mesh.
No fabricated concrete/kerb material boundaries or banking measurements.
"""
import argparse,json,math,hashlib
from pathlib import Path
from functools import lru_cache
import numpy as np
from PIL import Image

STEP=.2
CHUNK=250
HALF=12.
WIDTH=120
HEIGHT=1270 # 254 m, including overlap for cross-chunk triangles
FALLBACK=np.array([85.,89.,90.],dtype=np.float32)
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")

def world_points(rows,stations,offsets):
    i=np.searchsorted(rows[:,0],stations,side="right")-1
    i=np.clip(i,0,len(rows)-2)
    a,b=rows[i],rows[i+1]
    t=(stations-a[:,0])/(b[:,0]-a[:,0])
    # At a given station, use the same normalized road cross-section
    # triangles as GarageRepublicNordschleife. Extend outside the edge
    # for texture padding only; no extra asphalt is generated.
    widths=a[:,5:7]*(1-t[:,None])+b[:,5:7]*t[:,None]
    off=np.broadcast_to(offsets[None,:],(len(stations),len(offsets)))
    side=np.clip(off,-widths[:,0,None],widths[:,1,None])
    u=np.clip(np.where(side<0,3+3*side/widths[:,0,None],3+3*side/widths[:,1,None]),0,6)
    j=np.minimum(5,np.floor(u).astype(int))
    v=u-j
    def vertex(r,column):
        f=(column-3)/3
        lateral=np.where(f<0,f*r[:,5,None],f*r[:,6,None])
        return r[:,None,1:3]+r[:,None,3:5]*lateral[...,None]
    A,B,C,D=vertex(a,j),vertex(a,j+1),vertex(b,j),vertex(b,j+1)
    T=t[:,None,None];V=v[...,None]
    p=np.where(T+V<=1,A+T*(C-A)+V*(B-A),D+(1-T)*(B-D)+(1-V)*(C-D))
    normal=a[:,3:5]*(1-t[:,None])+b[:,3:5]*t[:,None]
    normal/=np.maximum(np.linalg.norm(normal,axis=1)[:,None],1e-8)
    return p+normal[:,None,:]*(off-side)[...,None]

def sample(im,x,y):
    i=np.clip(np.floor(x).astype(int),0,im.shape[1]-2)
    j=np.clip(np.floor(y).astype(int),0,im.shape[0]-2)
    a=np.clip(x-i,0,1)[...,None];b=np.clip(y-j,0,1)[...,None]
    return (1-a)*(1-b)*im[j,i]+a*(1-b)*im[j,i+1]+(1-a)*b*im[j+1,i]+a*b*im[j+1,i+1]

def build(surface,aerial,folder,out):
    if surface["status"]!="unreviewed-road-surface-candidate" or aerial["status"]!="full-aerial-review-not-survey" or aerial["coverageFraction"]<.999 or aerial["pixelSizeM"]!=STEP or surface["crs"]!=aerial["crs"]:raise ValueError("Registered full-lap sources required")
    rows=np.asarray(surface["rows"],dtype=float)
    length=rows[-1,0];origin=np.asarray(surface["originUTM"])
    windows=aerial["windows"]
    @lru_cache(maxsize=6)
    def load(i):
        w=windows[i];p=folder/w["sourceFile"]
        if sha(p)!=w["sha256"]:raise ValueError("Aerial checksum mismatch")
        with Image.open(p) as im:return np.asarray(im.convert("RGB"),dtype=np.float32)
    offsets=(np.arange(WIDTH)+.5)*STEP-HALF
    entries=[];covered=0;total=0
    for key in range(math.ceil(length/CHUNK)):
        start=key*CHUNK;end=min(length,start+CHUNK)
        # Pad beyond 250m to cover the last triangle in each mesh chunk.
        d=(start+(np.arange(HEIGHT)+.5)*STEP)%length
        p=world_points(rows,d,offsets)+origin
        x,z=p[:,:,0],p[:,:,1]
        colors=np.zeros((HEIGHT,WIDTH,3),np.float32)
        weights=np.zeros((HEIGHT,WIDTH),np.float32)
        for k,w in enumerate(windows):
            e0,n0,e1,n1=w["bboxUTM"]
            if x.max()<e0 or x.min()>e1 or z.max()<n0 or z.min()>n1:continue
            mask=(x>e0+STEP)&(x<e1-STEP)&(z>n0+STEP)&(z<n1-STEP)
            if not mask.any():continue
            xx,zz=x[mask],z[mask]
            wgt=np.clip(np.minimum(np.minimum(xx-e0,e1-xx),np.minimum(zz-n0,n1-zz))/8,0,1).astype(np.float32)
            wgt=wgt*wgt*(3-2*wgt)
            im=load(k)
            rgb=sample(im,(xx-e0)/STEP-.5,(n1-zz)/STEP-.5)
            colors[mask]+=rgb*wgt[:,None];weights[mask]+=wgt
        valid=weights>0
        # Core road region (all permitted half-widths) must be covered.
        inner=(np.abs(offsets)<=11)
        covered+=int(valid[:,inner].sum());total+=HEIGHT*int(inner.sum())
        colors=np.where(valid[...,None],colors/np.maximum(weights[...,None],1e-8),FALLBACK)
        image=Image.fromarray(np.clip(np.rint(colors),0,255).astype(np.uint8),"RGB")
        path=out/f"pavement-{key:03d}.webp"
        image.save(path,"WEBP",quality=90,method=4)
        entries.append({"chunk":key,"startM":start,"endM":end,"file":path.name,"sha256":sha(path),"coverageFraction":float(valid.mean())})
    if covered/total<.999:raise ValueError(f"Incomplete pavement texture coverage {covered/total:.3%}")
    return {"schema":1,"status":"registered-aerial-pavement-colors-not-survey","originUTM":surface["originUTM"],"crs":surface["crs"],"stepM":STEP,"chunkM":CHUNK,"halfWidthM":HALF,"size":[WIDTH,HEIGHT],"textureLengthM":HEIGHT*STEP,"rowsOrder":"increasing chainage from image top","coreCoverageFraction":covered/total,"chunks":entries,"license":aerial["license"],"attribution":aerial["attribution"],"surfaceVerified":False}

def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","aerial","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    a.output.mkdir(parents=True,exist_ok=True)
    result=build(json.loads(a.surface.read_text()),json.loads((a.aerial/"manifest.json").read_text()),a.aerial,a.output)
    result["surfaceSha256"]=sha(a.surface);result["sourceAerialSha256"]=sha(a.aerial/"manifest.json")
    save(a.output/"manifest.json",result)
    print(f"{len(result['chunks'])} pavement texture chunks, {result['coreCoverageFraction']:.3%} core coverage, {sum((a.output/e['file']).stat().st_size for e in result['chunks'])/1e6:.2f} MB")
if __name__=="__main__":main()
