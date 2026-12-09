"""Stage the tested tunnel candidates in a separate viewer package.

This is not a survey or production release. The road surface, road-detail
mesh and shoulder materials must remain byte-identical to the base build.
"""
import argparse,hashlib,json,math,shutil
from collections import defaultdict
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon,Point,LineString
from shapely.ops import unary_union

def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def load(p):return json.loads(p.read_text())
def save(p,d):p.write_text(json.dumps(d,separators=(",",":"),allow_nan=False)+"\n")
def mesh_array(values):
    a=np.asarray(values,dtype=float)
    if a.ndim!=1 or len(a)%9 or not np.isfinite(a).all():raise ValueError("Invalid tunnel triangles")
    return a.reshape(-1,3)
def clip_surface_road(o,patch):
    # Match the viewer's original per-segment ribbon and preserve its
    # height interpolation outside the portal excavation.
    from shapely import constrained_delaunay_triangles
    points=np.asarray(o["points"],dtype=float)
    width=float(o.get("width") or 4.)
    positions=[];changed=False
    for a,b in zip(points[:-1],points[1:]):
        delta=b[[0,2]]-a[[0,2]];length=np.linalg.norm(delta)
        if length<.001:continue
        axis=delta/length;n=np.array([axis[1],-axis[0]])*width/2
        A=a[[0,2]]-n;B=a[[0,2]]+n;C=b[[0,2]]-n;D=b[[0,2]]+n
        for corners in ([A,C,B],[B,C,D]):
            poly=Polygon(corners)
            if poly.intersects(patch):
                rest=poly.difference(patch)
                changed |= rest.area<poly.area-1e-8
                pieces=list(constrained_delaunay_triangles(rest).geoms)
                triangles=[list(t.exterior.coords)[:3] for t in pieces if t.area>1e-8]
            else:triangles=[corners]
            for triangle in triangles:
                p=np.asarray(triangle,dtype=float)
                if np.cross(np.r_[p[1]-p[0],0],np.r_[p[2]-p[0],0])[2]>0:p=p[[0,2,1]]
                for x,z in p:
                    u=np.clip((np.array([x,z])-a[[0,2]])@axis/length,0,1)
                    positions.extend([float(x),float(a[1]+u*(b[1]-a[1])+.12),float(z)])
    if not changed:return o
    return {**o,"type":"clippedSurfaceRoad","positions":positions,"sourceType":"road"}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--assets",type=Path,required=True)
    p.add_argument("--openings",type=Path,required=True)
    a=p.parse_args();assets=a.assets
    source=load(a.openings/"manifest.json");cut=assets/"cutout";scene=assets/"scene"
    cm=load(cut/"manifest.json");sm=load(scene/"manifest.json")
    surface=assets/"road-surface-candidates.json";digest=sha(surface)
    if source["status"]!="isolated-portal-opening-review-not-installed" or source["surfaceSha256"]!=digest or source["sourceCutoutSha256"]!=sha(cut/"manifest.json") or cm["surfaceSha256"]!=digest:
        raise ValueError("Wrong tunnel base revision")
    if sm["gradeSeparated"]["surfaceSha256"]!=digest or sm["counts"].get("tunnelStructure",0):
        raise ValueError("Wrong scene revision")
    origin=np.asarray(cm["originUTM"])
    ramps=defaultdict(list);objs=defaultdict(list);footprints=defaultdict(list)
    accepted=[r for r in source["report"] if r["accepted"]]
    if len(accepted)!=source["acceptedCount"] or not accepted:raise ValueError("No accepted candidates")
    tunnel_ids={r["id"] for r in accepted}
    stations=[]
    rows=np.asarray(load(surface)["rows"],dtype=float)
    line=LineString(rows[:,1:3])
    for entry in accepted:
        f=a.openings/entry["file"]
        if sha(f)!=entry["sha256"]:raise ValueError("Tunnel checksum")
        t=load(f)
        if t["id"]!=entry["id"] or t["status"]!="isolated-tunnel-and-approaches-not-installed" or len(t["approaches"])!=2:
            raise ValueError("Unexpected tunnel candidate")
        meshes={key:mesh_array(t["meshes"][key]).ravel().tolist() for key in ("floor","walls","ceiling","portalFrames")}
        meshes["ramps"]=[];meshes["retainingWalls"]=[]
        for section,approach in zip(t["portalSections"],t["approaches"]):
            center=np.asarray(section["centerXZ"]);tile=tuple(int(x) for x in np.floor((center+origin)/1000))
            ramp=mesh_array(approach["ramp"])
            ramps[tile].append(ramp)
            # Ground contact uses the true ramp surface. A small visual offset
            # prevents z-fighting between textured terrain and asphalt.
            visual=ramp.copy();visual[:,1]+=.025
            meshes["ramps"].extend(visual.ravel().tolist())
            meshes["retainingWalls"].extend(mesh_array(approach["retainingWalls"]).ravel().tolist())
            w=section["widthM"]/2+.25;d=np.asarray(section["outwardXZ"]);n=np.asarray(section["normalXZ"]);end=center+d*approach["lengthM"]
            footprint=Polygon([center-n*w,end-n*w,end+n*w,center+n*w])
            footprints[tile].append(footprint)
        midpoint=np.mean([p["centerXZ"] for p in t["portalSections"]],axis=0)
        key=tuple(int(x) for x in np.floor(midpoint/250))
        objs[key].append({"type":"tunnelStructure","id":t["id"],"status":"provisional-tunnel-visual-candidate","meshes":meshes,"heightVerified":False})
        portal_views=[]
        for section,approach in zip(t["portalSections"],t["approaches"]):
            center=np.asarray(section["centerXZ"]);direction=np.asarray(section["outwardXZ"])
            distance=min(3.,approach["lengthM"]*.5)
            eye=center+direction*distance
            portal_views.append({"centerXZ":center.tolist(),"outwardXZ":direction.tolist(),
                "floorM":section["floorM"],"heightM":section["heightM"],
                "eyeXZ":eye.tolist(),"rampLengthM":approach["lengthM"]})
        stations.append({"id":t["id"],"stationM":float(line.project(Point(midpoint))),"portalViews":portal_views})
    cutindex={tuple(e["tile"]):e for e in cm["tiles"]}
    if set(ramps)!={tuple(e["tile"]) for e in source["tiles"]}:raise ValueError("Approach tile mismatch")
    for e in source["tiles"]:
        key=tuple(e["tile"]);old=cutindex[key];f=a.openings/e["file"]
        if sha(f)!=e["sha256"] or old["file"]!=e["file"]:raise ValueError("Cutout checksum")
        d=load(f);v=d["positions"];indices=d["indices"]
        for ramp in ramps[key]:
            start=len(v)//3;v.extend(ramp.ravel().tolist());indices.extend(range(start,start+len(ramp)))
        # Retain exact terrain area outside openings; the removed ground
        # footprint is now covered by ramp collision triangles.
        dst=cut/e["file"];save(dst,d);old["sha256"]=sha(dst)
    save(cut/"manifest.json",cm)
    index={tuple(e["chunk"]):e for e in sm["chunks"]}
    # Hide generated trees inside the excavation; leave mapped trees and
    # all buildings untouched for explicit visual review.
    for key in list(index):
        x,z=np.asarray(key)*250
        tile=tuple(int(v) for v in np.floor((np.asarray([x,z])+origin)/1000))
        patches=[p for ps in footprints.values() for p in ps if p.bounds[0]<=x+250 and p.bounds[2]>=x and p.bounds[1]<=z+250 and p.bounds[3]>=z]
        if key not in objs and not patches:continue
        e=index[key];f=scene/e["file"]
        if sha(f)!=e["sha256"]:raise ValueError("Scene checksum")
        d=load(f);before=len(d["objects"])
        if patches:
            region=unary_union(patches)
            d["objects"]=[o for o in d["objects"] if not(o["type"]=="tree" and o.get("positionSource")=="generated-inside-mapped-wood" and region.covers(Point(o["p"][0],o["p"][2])))]
            d["objects"]=[clip_surface_road(o,region) if o["type"]=="road" and not o.get("bridge") and not o.get("tunnel") and o.get("subtype")!="raceway" else o for o in d["objects"]]
        sm["counts"]["tree"]-=before-len(d["objects"])
        d["objects"].extend(objs.pop(key,[]));save(f,d);e["objects"]=len(d["objects"]);e["sha256"]=sha(f)
    if objs:raise ValueError("Missing streamed scene chunks")
    clipped=0
    for e in sm["chunks"]:
        d=load(scene/e["file"])
        clipped+=sum(o["type"]=="clippedSurfaceRoad" for o in d["objects"])
    sm["counts"]["clippedSurfaceRoad"]=clipped
    sm["counts"]["road"]-=clipped
    sm["counts"]["tunnelStructure"]=len(accepted)
    sm["tunnelVisualReview"]={"count":len(accepted),"status":"provisional-not-survey","sourceSha256":sha(a.openings/"manifest.json"),"stations":stations}
    # Leave all unresolvedTunnels flags intact: the interiors are not surveyed.
    save(scene/"manifest.json",sm)
    print(json.dumps(sm["tunnelVisualReview"],indent=2))
if __name__=="__main__":main()
