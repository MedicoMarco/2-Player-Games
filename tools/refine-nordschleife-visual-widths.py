"""Conservative manual edge corrections from the registered DOP20 atlas.
Only shrink clearly excessive candidate widths. The bounds include visual
uncertainty; they are not survey measurements. Keep all centerline samples.
"""
import argparse,hashlib,importlib.util,json
from pathlib import Path
import numpy as np
from PIL import Image

# chunk, side, first row, last row, conservative outer pixel boundary, digest
REGIONS=[
 (3,1,40,1200,81,"7f84b0c94e65059c3714ddedded6e80c751dbd8f2c0a6abe2446584b4acc78e8"),
 (4,1,300,1220,82,"6934f096afdca402c80db52e0ddcf9fc606cf45ea2ab067bfc5ac8e4ffebcbf6"),
 (7,1,40,690,81,"97f227f5c886edcd64b121a45b6dc5c598fab3316729107793e8797547c0e180"),
 (8,1,40,310,80,"2307bf3e3081f1637dcbe930229350115dbbe7b43edd9e077903752b85b2fbdb"),
 (8,1,570,1170,81,"2307bf3e3081f1637dcbe930229350115dbbe7b43edd9e077903752b85b2fbdb"),
 (9,1,40,450,79,"66b9b9ec8afcdf095b67f67f5ad7c114b58aac2b4b52029f081649a8036e4542"),
 (13,1,30,1220,81,"186459f1c80ddb37efa4e12450bac3efa5a9898e7c81a14530af38b1977055b1"),
 (21,-1,210,1100,33,"fbc281f947ed6092e63d35dd455930b62eb6b42d66a3f6cd8f5e56af968603af"),
 (22,-1,50,400,37,"45e7758aa2db6ca5af36f8e5fa01420fd7dc3b646722fbfc008ba14eb9780cb8"),
]
# Second review on the published corrected-elevation package. Use only
# visually distinguishable asphalt edges, retaining a conservative margin.
# On the Döttinger Höhe, the grass verge and parallel service areas are
# not part of the race surface. Avoid ambiguous shadows and pit merges.
LATE_LAP_REGIONS=[
 (67,1,400,700,90,"a13e0021bf866d35186cd6f3e855e940515ebe08de4a596825af4d2e3a0c251f"),
 (72,1,180,1230,91,"b91a0b6506b363f2a396a5f1f00ac29152c11e33523b66df867c93c843020126"),
 (72,-1,560,1230,24,"b91a0b6506b363f2a396a5f1f00ac29152c11e33523b66df867c93c843020126"),
 (73,1,20,1240,91,"e98622221fb8cf9c85d9e652e4a8072a8f8bcec2a25e7021e0f5c82cc11e4fe7"),
 (73,-1,20,1240,23,"e98622221fb8cf9c85d9e652e4a8072a8f8bcec2a25e7021e0f5c82cc11e4fe7"),
 (74,1,20,1240,91,"7a40b20b6c073141530399bb745f274c21bd1f1fdd217e0fa47e663a1f737e9a"),
 (74,-1,20,1240,23,"7a40b20b6c073141530399bb745f274c21bd1f1fdd217e0fa47e663a1f737e9a"),
 (75,1,20,1200,92,"75df7f3ec9d641e656eb320df6d5bfd123786d8449ab68275b00922f94ed61b1"),
 (76,1,20,940,91,"2d824047d5e0aa739b2b77b0b824f2c489a2f43501abade073ba4330cdcb99a4"),
 (77,1,20,400,92,"9611936dd49ceb638fc17b31d02fee9c23ead2f1c59d7fdbcfd1f5cd21b0cf9f"),
]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,obj):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def refine(rows,bounds):
    out=rows.copy();s=rows[:,0];length=s[-1];n=len(s)-1
    ss=np.r_[s[:-1]-length,s[:-1],s[:-1]+length]
    for side in (-1,1):
        col=5 if side<0 else 6
        cap=rows[:,col].copy()
        for direction,lo,hi,width in bounds:
            if side!=direction:continue
            dist=np.minimum.reduce([np.maximum(np.maximum(lo-(s+shift),(s+shift)-hi),0) for shift in (-length,0,length)])
            weight=np.clip(1-dist/30,0,1);weight=weight*weight*(3-2*weight)
            cap=np.minimum(cap,rows[:,col]-weight*np.maximum(rows[:,col]-width,0))
        v=np.tile(cap[:-1],3)
        for i in range(1,len(v)):v[i]=min(v[i],v[i-1]+.17*(ss[i]-ss[i-1]))
        for i in range(len(v)-2,-1,-1):v[i]=min(v[i],v[i+1]+.17*(ss[i+1]-ss[i]))
        w=np.r_[v[n:2*n],v[n]]
        for i in np.flatnonzero(w<rows[:,col]-1e-7):
            old=rows[i,col];new=round(float(w[i]),3);out[i,col]=new
            if side<0:
                out[i,7:10]=np.round(np.interp(np.arange(3,0,-1)*(-new/3),np.linspace(-old,0,4),rows[i,7:11]),4)
            else:
                out[i,11:14]=np.round(np.interp(np.arange(1,4)*(new/3),np.linspace(0,old,4),rows[i,10:14]),4)
            out[i,15]=int(out[i,15])|1
    out[-1,1:]=out[0,1:]
    return out
def main():
    p=argparse.ArgumentParser()
    for arg in ("surface","pavement","output"):p.add_argument("--"+arg,type=Path,required=True)
    p.add_argument("--late-lap",action="store_true")
    a=p.parse_args();base=json.loads(a.surface.read_text());atlas=json.loads((a.pavement/"manifest.json").read_text())
    if atlas["surfaceSha256"]!=sha(a.surface) or atlas["originUTM"]!=base["originUTM"] or atlas["size"]!=[120,1270] or atlas["stepM"]!=.2 or atlas["chunkM"]!=250:raise ValueError("Unregistered aerial atlas")
    bykey={e["chunk"]:e for e in atlas["chunks"]};bounds=[];evidence=[]
    for chunk,side,lo,hi,pixel,digest in (LATE_LAP_REGIONS if a.late_lap else REGIONS):
        e=bykey[chunk];f=a.pavement/e["file"]
        if e["sha256"]!=digest or sha(f)!=digest:raise ValueError("Manual image revision mismatch")
        with Image.open(f) as im:
            if im.size!=(120,1270):raise ValueError("Image dimensions")
        width=side*(pixel-60)*.2
        bounds.append((side,e["startM"]+lo*.2,e["startM"]+hi*.2,width))
        evidence.append({"chunk":chunk,"side":side,"rangeM":list(bounds[-1][1:3]),"maxHalfWidthM":width,"sourceSha256":digest})
    x=np.asarray(base["rows"],dtype=float);y=refine(x,bounds)
    assert np.array_equal(x[:,:5],y[:,:5]) and np.array_equal(x[:,10],y[:,10])
    assert np.all(y[:,5:7]<=x[:,5:7]+1e-6) and np.min(y[:,5:7])>=2.4
    spec=importlib.util.spec_from_file_location("geometry",Path(__file__).with_name("compare-nordschleife-width-geometry.py"))
    geo=importlib.util.module_from_spec(spec);spec.loader.exec_module(geo)
    bad0,pairs0=geo.conflicts(x);bad1,pairs1=geo.conflicts(y)
    rate=float(np.max(np.abs(np.diff(y[:,5:7],axis=0))/np.diff(y[:,0])[:,None]))
    if rate>.175 or bad1-bad0 or pairs1-pairs0:raise ValueError("Geometry gate rejected candidate")
    changed=np.any(x[:-1,5:7]!=y[:-1,5:7],axis=1)
    if not changed.any():raise ValueError("No improvements")
    base["rows"]=y.tolist();base["sourceHashes"]["baseSurface"]=sha(a.surface)
    base["widthRefinement"]="registered visual envelope corrections, not verified"
    dest=a.output/"road-surface-candidates.json";save(dest,base)
    report={"status":"visual-envelope-candidate-not-survey","evidence":evidence,"changedProfiles":int(changed.sum()),"profilesOver14MBefore":int(np.count_nonzero(x[:-1,5]+x[:-1,6]>14)),"profilesOver14MAfter":int(np.count_nonzero(y[:-1,5]+y[:-1,6]>14)),"maxNarrowingM":float(np.max(x[:,5:7]-y[:,5:7])),"maxWidthRate":rate,"newInvalidSegments":0,"newOverlaps":0,"surfaceSha256":sha(dest),"verified":False}
    save(a.output/"width-review.json",report);print(json.dumps(report,indent=2))
if __name__=="__main__":main()
