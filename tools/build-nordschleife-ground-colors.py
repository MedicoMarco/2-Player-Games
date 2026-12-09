"""Build metric terrain color textures from registered official aerial images.

Each pixel represents 1 m of ground. Original 20cm images are averaged
before use. Overlapping windows are feathered; uncovered ground uses a
neutral fallback, never invented aerial detail. OSM scene geometry remains
separate. Road surface texture is not inferred from these ground colors.
"""
import argparse,json,hashlib,math
from pathlib import Path
import numpy as np
from PIL import Image
RES=1
SIZE=1000
FALLBACK=np.array([120.,137.,89.],dtype=np.float32)
FEATHER=18.
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def write(p,obj):p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def resample_window(w,path):
    if sha(path)!=w["sha256"]:raise ValueError("Aerial image checksum mismatch")
    im=Image.open(path).convert("RGB")
    e0,n0,e1,n1=w["bboxUTM"]
    if not np.allclose([e1-e0,n1-n0],np.array(im.size)*.2,rtol=0,atol=.003):raise ValueError("Aerial scale mismatch")
    size=(round((e1-e0)/RES),round((n1-n0)/RES))
    return np.asarray(im.resize(size,Image.Resampling.BOX),dtype=np.float32)
def project_window(rgb,bounds,e,n):
    e0,n0,e1,n1=bounds
    # Pixel centers, north-up texture; coordinates are aligned globally,
    # including windows that start at fractional UTM coordinates.
    x0=max(0,math.ceil((e0-e)/RES-.5))
    x1=min(SIZE,math.ceil((e1-e)/RES-.5))
    y0=max(0,math.ceil((n+1000-n1)/RES-.5))
    y1=min(SIZE,math.ceil((n+1000-n0)/RES-.5))
    if x0>=x1 or y0>=y1:return None
    x=e+(np.arange(x0,x1)+.5)*RES
    y=n+1000-(np.arange(y0,y1)+.5)*RES
    u=np.clip((x-e0)/RES-.5,0,rgb.shape[1]-1)
    v=np.clip((n1-y)/RES-.5,0,rgb.shape[0]-1)
    i=np.minimum(np.floor(u).astype(int),rgb.shape[1]-2);j=np.minimum(np.floor(v).astype(int),rgb.shape[0]-2)
    a=(u-i)[None,:,None];b=(v-j)[:,None,None]
    color=(1-a)*(1-b)*rgb[j[:,None],i[None,:]]+a*(1-b)*rgb[j[:,None],i[None,:]+1]+(1-a)*b*rgb[j[:,None]+1,i[None,:]]+a*b*rgb[j[:,None]+1,i[None,:]+1]
    d=np.minimum(np.minimum(x-e0,e1-x)[None,:],np.minimum(y-n0,n1-y)[:,None])
    weight=np.clip(d/FEATHER,0,1).astype(np.float32);weight=weight*weight*(3-2*weight)
    return (slice(y0,y1),slice(x0,x1)),color.astype(np.float32),weight
def build_tile(windows,e,n):
    accum=np.zeros((SIZE,SIZE,3),np.float32);weights=np.zeros((SIZE,SIZE),np.float32)
    for w,rgb in windows:
        out=project_window(rgb,w["bboxUTM"],e,n)
        if out is None:continue
        region,color,weight=out
        accum[region]+=color*weight[...,None];weights[region]+=weight
    present=weights>0
    if not present.any():return None
    alpha=np.minimum(weights,1)[...,None]
    color=accum/np.maximum(weights[...,None],1e-8)
    color=color*alpha+FALLBACK*(1-alpha)
    return np.clip(np.rint(color),0,255).astype(np.uint8),float(present.mean())
def main():
    p=argparse.ArgumentParser()
    for arg in ("aerial","terrain","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    aerial=json.loads((a.aerial/"manifest.json").read_text())
    ground=json.loads((a.terrain/"manifest.json").read_text())
    if aerial["status"]!="full-aerial-review-not-survey" or aerial["coverageFraction"]<.999 or aerial["crs"]!=ground["crs"] or aerial["pixelSizeM"]!=.2:raise ValueError("Full registered aerial reference required")
    a.output.mkdir(parents=True,exist_ok=True)
    windows=[(w,resample_window(w,a.aerial/w["sourceFile"])) for w in aerial["windows"]]
    result=[]
    for tile in ground["tiles"]:
        e,n=(i*1000 for i in tile["tile"])
        selected=[(w,rgb) for w,rgb in windows if w["bboxUTM"][0]<e+1000 and w["bboxUTM"][2]>e and w["bboxUTM"][1]<n+1000 and w["bboxUTM"][3]>n]
        if not selected:continue
        result_tile=build_tile(selected,e,n)
        if result_tile is None:continue
        rgb,coverage=result_tile
        path=a.output/f"ground-color-{e//1000}-{n//1000}.webp"
        Image.fromarray(rgb,"RGB").save(path,"WEBP",quality=85,method=4)
        result.append({"tile":tile["tile"],"file":path.name,"sha256":sha(path),"coverageFraction":coverage})
    if not result:raise ValueError("No textures generated")
    write(a.output/"manifest.json",{"schema":1,"status":"registered-aerial-ground-colors","crs":ground["crs"],"originUTM":ground["originUTM"],"resolutionM":RES,"size":SIZE,"northUp":True,"fallbackRGB":FALLBACK.astype(int).tolist(),"tiles":result,"sourceAerialSha256":sha(a.aerial/"manifest.json"),"license":aerial["license"],"attribution":aerial["attribution"]})
    print(f"{len(result)} aerial terrain textures; {sum(t['coverageFraction'] for t in result):.2f} km² imagery coverage, {sum((a.output/t['file']).stat().st_size for t in result)/1e6:.2f} MB")
if __name__=="__main__":main()
