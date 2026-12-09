"""Download official DOP20 aerial review images with metric centerline overlays.
Aerial imagery is a visual reference, not a road-edge extraction algorithm.
The default pilot samples the entire lap at equal intervals. Full coverage is
opt-in; do not make hundreds of repeated requests to the public WMS in CI.
"""
import argparse
import hashlib
import io
import json
import time
import xml.etree.ElementTree as ET
from pathlib import Path
import numpy as np
import requests
from PIL import Image, ImageDraw

WMS="https://geo4.service24.rlp.de/wms/rp_dop20.fcgi"
LAYER="rp_dop20"
CRS="EPSG:25832"
SIZE=1000
RESOLUTION=.2
SIDE=SIZE*RESOLUTION
ATTRIBUTION="©GeoBasis-DE / LVermGeoRP (2026), dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]"

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--reference",type=Path,required=True)
    p.add_argument("--output",type=Path,required=True)
    p.add_argument("--count",type=int,default=16)
    a=p.parse_args()
    if not 1<=a.count<=32:raise ValueError("Choose 1–32 review windows per request batch")
    ref=json.loads(a.reference.read_text())
    if ref["crs"]!=CRS or ref["status"]!="georeferenced-bare-earth-reference":raise ValueError("Wrong reference")
    points=np.array(ref["samples"],dtype=float)
    xy=points[:,1:3]+np.array(ref["originUTM"])
    a.output.mkdir(parents=True,exist_ok=True)
    session=requests.Session()
    session.headers["User-Agent"]="GarageRepublicOfflineMapBuild/1.0"
    caps=session.get(WMS,params={"SERVICE":"WMS","VERSION":"1.3.0","REQUEST":"GetCapabilities"},timeout=45)
    caps.raise_for_status()
    root=ET.fromstring(caps.content)
    ns={"w":"http://www.opengis.net/wms"}
    matches=[l for l in root.findall(".//w:Layer",ns) if l.findtext("w:Name",namespaces=ns)==LAYER]
    if not matches:raise ValueError("Official DOP20 layer not advertised")
    (a.output/"capabilities.xml").write_bytes(caps.content)
    windows=[]
    for j in range(a.count):
        d=j*float(points[-1,0])/a.count
        i=int(np.searchsorted(points[:,0],d))
        e,n=xy[i]
        bbox=[e-SIDE/2,n-SIDE/2,e+SIDE/2,n+SIDE/2]
        params={"SERVICE":"WMS","VERSION":"1.3.0","REQUEST":"GetMap","LAYERS":LAYER,
                "STYLES":"","CRS":CRS,"BBOX":",".join(f"{v:.3f}" for v in bbox),
                "WIDTH":SIZE,"HEIGHT":SIZE,"FORMAT":"image/png","TRANSPARENT":"FALSE"}
        stem=f"review-{j:02d}-{round(d):05d}m"
        raw=a.output/(stem+".png")
        if not raw.exists():
            response=session.get(WMS,params=params,timeout=60)
            response.raise_for_status()
            if "image/" not in response.headers.get("Content-Type",""):raise ValueError("WMS returned no aerial image")
            im=Image.open(io.BytesIO(response.content))
            if im.size!=(SIZE,SIZE):raise ValueError("Unexpected WMS image dimensions")
            raw.write_bytes(response.content)
            time.sleep(.6)
        image=Image.open(raw).convert("RGB")
        if image.size!=(SIZE,SIZE):raise ValueError("Invalid cached aerial image")
        pixels=np.column_stack(((xy[:,0]-bbox[0])/RESOLUTION,(bbox[3]-xy[:,1])/RESOLUTION))
        draw=ImageDraw.Draw(image)
        # Draw only segments close to the window. Avoid connecting unrelated
        # nearby pieces of circuit with a single straight line.
        for u,v in zip(pixels[:-1],pixels[1:]):
            if min(u[0],v[0])>SIZE+2 or max(u[0],v[0])<-2 or min(u[1],v[1])>SIZE+2 or max(u[1],v[1])<-2:continue
            draw.line([tuple(u),tuple(v)],fill=(255,190,20),width=2)
        draw.rectangle((0,SIZE-38,SIZE,SIZE),fill=(15,20,20))
        draw.text((10,SIZE-29),f"Chainage {d:.1f} m | 0.2 m/pixel | centerline only",fill="white")
        image.save(a.output/(stem+"-overlay.png"))
        windows.append({"chainageM":d,"bboxUTM":bbox,"sourceFile":raw.name,
                        "overlayFile":stem+"-overlay.png","sha256":hashlib.sha256(raw.read_bytes()).hexdigest(),
                        "roadEdgesVerified":False})
    manifest={"schema":1,"status":"pilot-aerial-review-not-survey","wms":WMS,"layer":LAYER,
              "crs":CRS,"pixelSizeM":RESOLUTION,"license":"dl-de/by-2-0","attribution":ATTRIBUTION,
              "imageryAcquisitionDatesVerified":False,"windows":windows}
    (a.output/"manifest.json").write_text(json.dumps(manifest,indent=2)+"\n")
    print(f"{len(windows)} official aerial review windows, {SIDE:g} m per side; not continuous coverage")

if __name__=="__main__":main()
