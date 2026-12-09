"""Review the unresolved bridge against an official 1 m surface raster.

This tool does not generate geometry. The DOM records visible upper surfaces,
including vegetation; it is not an underside or clearance survey.
Use the official GeoShop DOM1 tile in EPSG:25832 / DHHN2016.
"""
import argparse,hashlib,json
from pathlib import Path
import numpy as np
import rasterio
from pyproj import CRS
from shapely.geometry import LineString,Point

WAY="way/29898554"
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()

def review(tile,scene,surface):
    road=np.asarray(surface["rows"],dtype=float)
    origin=np.asarray(surface["originUTM"])
    objects=[o for o in scene["objects"] if o.get("id")==WAY and o["type"]=="road"]
    if len(objects)!=1:raise ValueError("Missing or duplicate mapped bridge")
    pts=np.asarray(objects[0]["points"],dtype=float)
    xy=pts[:,[0,2]]
    axis=LineString(xy)
    route=LineString(road[:,1:3])
    rs=np.r_[0,np.cumsum(np.linalg.norm(np.diff(road[:,1:3],axis=0),axis=1))]
    crossings=axis.intersection(route)
    if crossings.geom_type!="Point":raise ValueError("Ambiguous crossing")
    center=axis.project(crossings)
    samples=[]
    with rasterio.open(tile) as ds:
        crs=CRS.from_user_input(ds.crs)
        horizontal=crs.sub_crs_list[0] if crs.is_compound else crs
        if horizontal.to_epsg()!=25832 or not np.allclose(ds.res,[1,1]):
            raise ValueError("Unexpected DOM1 grid")
        if ds.transform.b or ds.transform.d:raise ValueError("Rotated raster")
        for station in np.arange(0,axis.length+.01,1):
            p=axis.interpolate(float(station))
            t=axis.interpolate(min(axis.length,station+.5))
            b=axis.interpolate(max(0,station-.5))
            v=np.array([t.x-b.x,t.y-b.y]);v/=np.linalg.norm(v)
            n=np.array([-v[1],v[0]])
            positions=np.array([p.x,p.y])+origin+np.arange(-5,5.1,1)[:,None]*n
            values=[]
            for pos,raw in zip(positions,ds.sample(positions,masked=True)):
                val=raw[0]
                if not(ds.bounds.left<=pos[0]<ds.bounds.right and ds.bounds.bottom<pos[1]<=ds.bounds.top) or np.ma.is_masked(val) or not np.isfinite(val):
                    raise ValueError("DOM missing sample")
                values.append(round(float(val),3))
            samples.append({"stationM":round(float(station),3),"upperSurfaceM":values})
    s=route.project(crossings)
    roadH=float(np.interp(s,rs,road[:,10]))
    return {"schema":1,"status":"upper-surface-review-not-survey","id":WAY,
            "source":"https://geoshop.rlp.de/opendata-dom1.html",
            "sourceSha256":sha(tile),"attribution":"GeoBasis-DE / LVermGeoRP, dl-de/by-2-0; acquisition metadata required",
            "crossingBridgeStationM":round(center,3),"candidateRoadElevationM":round(roadH,3),
            "candidateRoadChainageM":round(float(np.interp(s,rs,road[:,0])),3),
            "offsetsM":list(range(-5,6)),"profiles":samples,"heightVerified":False}
def main():
    p=argparse.ArgumentParser()
    for arg in ("tile","scene","surface","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    out=review(a.tile,json.loads(a.scene.read_text()),json.loads(a.surface.read_text()))
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(out,indent=2,allow_nan=False)+"\n")
    print("DOM cross sections:",len(out["profiles"]))
if __name__=="__main__":main()
