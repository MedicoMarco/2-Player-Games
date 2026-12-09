"""Build real world-space terrain tiles for Garage Republic's Nordschleife.

Input: successful DGM1 reference and original official raster files.
Output: deterministic tiled 5 m ground mesh + 1 m lateral terrain profiles.
These are bare-earth assets, not asphalt or surface/banking measurements.
"""
import argparse
import hashlib
import importlib.util
import json
from functools import lru_cache
from pathlib import Path
from urllib.parse import urljoin

import numpy as np
import rasterio
from pyproj import CRS

spec = importlib.util.spec_from_file_location("terrain_import", Path(__file__).with_name("import-nordschleife-terrain.py"))
source = importlib.util.module_from_spec(spec)
spec.loader.exec_module(source)
STEP = 5
N = 1000 // STEP + 1
HEIGHT_SCALE = 100
BASE_HEIGHT = 300


def save(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, separators=(",", ":"), allow_nan=False) + "\n")


class Ground:
    def __init__(self, cache):
        self.cache = cache
        self.tiles = source.tile_index(source.download(source.TILES, cache/"tile-index.html").read_text())
        self.provenance = {}

    @lru_cache(maxsize=12)
    def raster(self, e, n):
        if (e,n) not in self.tiles:
            raise ValueError(f"No official ground tile {e},{n}")
        year, filename = self.tiles[e,n]
        path = source.download(urljoin(source.TILES, filename), self.cache/filename)
        with rasterio.open(path) as ds:
            # Successful upstream import confirmed compound UTM32 + DHHN2016.
            crs = CRS.from_user_input(ds.crs) if ds.crs else None
            if crs is None or not crs.to_2d().equals(CRS.from_epsg(25832), ignore_axis_order=True):
                raise ValueError(f"Unverified horizontal CRS: {filename}")
            if not any(x.to_epsg() == 7837 for x in crs.sub_crs_list):
                raise ValueError(f"Unverified vertical CRS: {filename}")
            if (ds.width,ds.height)!=(1000,1000) or not np.allclose(ds.res,(1,1),rtol=0,atol=1e-8):
                raise ValueError(f"Wrong resolution: {filename}")
            expected = (e*1000,n*1000,(e+1)*1000,(n+1)*1000)
            if not np.allclose(tuple(ds.bounds),expected,rtol=0,atol=1e-7):
                raise ValueError(f"Wrong bounds: {filename}")
            if abs(ds.transform.b)>1e-8 or abs(ds.transform.d)>1e-8 or ds.transform.a<=0 or ds.transform.e>=0:
                raise ValueError(f"Invalid raster orientation: {filename}")
            v = ds.read(1,masked=True).astype(np.float32).filled(np.nan)
        self.provenance[filename] = {"file":filename,"year":year,"sha256":hashlib.sha256(path.read_bytes()).hexdigest()}
        return v

    def pixels(self, x, y):
        # x and y are global pixel indices, at cell centers +0.5 m.
        shape = x.shape
        x,y = x.ravel().astype(np.int64),y.ravel().astype(np.int64)
        ex,ny = x//1000,y//1000
        out = np.empty(x.shape,dtype=np.float32)
        keys = np.unique(np.column_stack((ex,ny)),axis=0)
        for e,n in keys:
            sel = (ex==e)&(ny==n)
            out[sel] = self.raster(int(e),int(n))[999-y[sel]%1000,x[sel]%1000]
        if not np.isfinite(out).all() or np.any((out<200)|(out>800)):
            raise ValueError("Invalid/missing ground elevation")
        return out.reshape(shape)

    def at(self,x,y):
        # Bilinear interpolation across raster boundaries, not independent
        # edge clamping. Neighboring terrain chunks share exactly one seam.
        x,y=np.asarray(x)-.5,np.asarray(y)-.5
        a,b=np.floor(x).astype(np.int64),np.floor(y).astype(np.int64)
        fx,fy=x-a,y-b
        return ((1-fx)*(1-fy)*self.pixels(a,b)+fx*(1-fy)*self.pixels(a+1,b)+
                (1-fx)*fy*self.pixels(a,b+1)+fx*fy*self.pixels(a+1,b+1))


def quantize(h):
    q = np.rint((h-BASE_HEIGHT)*HEIGHT_SCALE).astype(np.int32)
    # 32 bit signed representation; avoid 16-bit overflow at high elevations.
    return q


def build(ref,ground,out):
    if ref["status"]!="georeferenced-bare-earth-reference" or ref["crs"]!="EPSG:25832":
        raise ValueError("Expected registered DGM1 reference")
    samples=np.asarray(ref["samples"],dtype=float)
    if len(samples)<10000 or not np.isfinite(samples).all() or samples.shape[1]!=4:
        raise ValueError("Incomplete source")
    origin=np.asarray(ref["originUTM"])
    xy=samples[:,:0+3][:,1:3]+origin
    # Cover all occupied 1 km tiles and one surrounding ring, not only road.
    route_keys=set(map(tuple,np.floor(xy/1000).astype(int)))
    keys=sorted({(e+de,n+dn) for e,n in route_keys for de in (-1,0,1) for dn in (-1,0,1)})
    manifest=[]
    edges={}
    for e,n in keys:
        x,y=np.meshgrid(e*1000+np.arange(N)*STEP,n*1000+np.arange(N)*STEP)
        h=quantize(ground.at(x,y))
        name=f"ground-{e}-{n}.json"
        save(out/name,{"schema":1,"originUTM":[int(e*1000),int(n*1000)],"stepM":STEP,
                       "size":N,"heightBaseM":BASE_HEIGHT,"unitsPerMeter":HEIGHT_SCALE,
                       "order":"south-to-north rows, west-to-east columns","height":h.ravel().tolist()})
        manifest.append({"file":name,"tile":[int(e),int(n)],"sha256":hashlib.sha256((out/name).read_bytes()).hexdigest()})
        edges[e,n]=(h[0,:].copy(),h[-1,:].copy(),h[:,0].copy(),h[:,-1].copy())
    seams=0
    for (e,n),(south,north,west,east) in edges.items():
        if (e+1,n) in edges:
            if not np.array_equal(east,edges[e+1,n][2]):raise ValueError("East/west seam")
            seams+=1
        if (e,n+1) in edges:
            if not np.array_equal(north,edges[e,n+1][0]):raise ValueError("North/south seam")
            seams+=1
    # Dense 1 m lateral sections +/- 24 m. Tangent estimated over 10 m,
    # including periodic wrap. This is diagnostic ground, not road banking.
    center=xy[:-1]
    tangent=np.roll(center,-3,axis=0)-np.roll(center,3,axis=0)
    tangent/=np.linalg.norm(tangent,axis=1)[:,None]
    right=np.column_stack((tangent[:,1],-tangent[:,0]))
    offsets=np.arange(-24,25,dtype=float)
    points=center[:,None,:]+right[:,None,:]*offsets[None,:,None]
    lateral=ground.at(points[:,:,0],points[:,:,1])
    q=quantize(lateral)
    save(out/"lateral-ground.json",{"schema":1,"status":"bare-earth-not-road",
         "chainageM":samples[:-1,0].tolist(),"offsetM":offsets.tolist(),
         "heightBaseM":BASE_HEIGHT,"unitsPerMeter":HEIGHT_SCALE,"rows":q.tolist()})
    center_h=lateral[:,24]
    ds=np.diff(samples[:,0])
    dz=np.roll(center_h,-1)-center_h
    grade=dz/ds
    # Mark anomalous terrain transitions for bridge/road-surface inspection.
    flagged=np.flatnonzero(np.abs(grade)>.25)
    report={"schema":1,"status":"terrain-reference-not-racing-surface",
            "sourceReferenceSha256":None,"originUTM":origin.tolist(),"crs":"EPSG:25832",
            "verticalDatum":"DHHN2016 (EPSG:7837)","license":"dl-de/by-2-0",
            "attribution":source.ATTRIBUTION,"tiles":manifest,"sourceTiles":list(ground.provenance.values()),
            "seamsChecked":seams,"lateralProfiles":len(center),
            "groundProfileLowestM":float(center_h.min()),"groundProfileHighestM":float(center_h.max()),
            "groundProfile3dLengthM":float(np.hypot(np.linalg.norm(np.roll(center,-1,axis=0)-center,axis=1),dz).sum()),
            "groundGradeFlags":[{"chainageM":float(samples[i,0]),"grade":round(float(grade[i]),4)} for i in flagged],
            "roadSurfaceVerified":False,"widthVerified":False,"objectsVerified":False}
    return report


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--reference",type=Path,required=True)
    parser.add_argument("--cache",type=Path,default=Path("nord-cache"))
    parser.add_argument("--output",type=Path,required=True)
    args=parser.parse_args()
    ref=json.loads(args.reference.read_text())
    report=build(ref,Ground(args.cache),args.output)
    report["sourceReferenceSha256"]=hashlib.sha256(args.reference.read_bytes()).hexdigest()
    save(args.output/"manifest.json",report)
    print(f"{len(report['tiles'])} world terrain tiles, {report['seamsChecked']} exact shared seams, {report['lateralProfiles']} lateral profiles, {len(report['groundGradeFlags'])} flagged grade transitions")
    print(f"Ground-derived 3D polyline length: {report['groundProfile3dLengthM']:.2f} m (not official road length)")

if __name__=="__main__":
    main()
