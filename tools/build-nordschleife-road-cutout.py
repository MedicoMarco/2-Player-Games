"""Build terrain meshes with an exact planar cutout for the candidate road.

The DGM1 terrain outside the road stays in its original metric coordinates.
A narrow transition mesh connects the candidate road edge to the original
ground. Neither reconstructed asphalt nor transitions are survey approved.
"""
import argparse,json,math,hashlib
from pathlib import Path
import numpy as np
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union
from shapely import constrained_delaunay_triangles
from shapely.strtree import STRtree

def write(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(obj,separators=(",",":"),allow_nan=False)+"\n")
def polygon_parts(g):
    if g.geom_type=="Polygon" and not g.is_empty:return [g]
    if hasattr(g,"geoms"):return [p for a in g.geoms for p in polygon_parts(a)]
    return []
def edges(rows):
    xy=rows[:,1:3];normal=rows[:,3:5]
    return xy-normal*rows[:,5,None],xy+normal*rows[:,6,None]
def terrain_height(tile,x,z,origin):
    e,n=tile["originUTM"];u=(x+origin[0]-e)/tile["stepM"];v=(z+origin[1]-n)/tile["stepM"]
    size=tile["size"];u=np.clip(u,0,size-1);v=np.clip(v,0,size-1)
    i,j=min(size-2,int(u)),min(size-2,int(v));f,g=u-i,v-j
    h=tile["_height"]
    return float((1-f)*(1-g)*h[j,i]+f*(1-g)*h[j,i+1]+(1-f)*g*h[j+1,i]+f*g*h[j+1,i+1])
def transition_height(edge,base,distance):
    # Keep a nearly level 1 m verge. Use a longer, smooth transition
    # only where the repaired road differs greatly from the terrain.
    # Preserve the source terrain outside a bounded 18 m corridor.
    delta=abs(base-edge)
    reach=min(18.,max(2.,2.+delta*2.5))
    if distance>=reach:return base
    f=max(0.,min(1.,(distance-.65)/(reach-.65)))
    f=f*f*(3-2*f)
    return edge+(base-edge)*f

def boundary_height(x,z,rows,segments,index,tile,origin):
    # Find nearest exact candidate edge segment, including neighbouring
    # stations. Transition vertices on the cut boundary share road height.
    point=Point(x,z)
    nearest=index.nearest(point)
    if nearest is None:return terrain_height(tile,x,z,origin)
    line=segments[int(nearest)]
    dist=line.distance(point)
    if dist>=18.0:return terrain_height(tile,x,z,origin)
    side=int(nearest)//(len(rows)-1);i=int(nearest)%(len(rows)-1)
    t=line.project(point,normalized=True)
    hcol=7 if side==0 else 13
    y=(1-t)*rows[i,hcol]+t*rows[i+1,hcol]+.18
    base=terrain_height(tile,x,z,origin)
    return float(transition_height(y,base,dist))
def orient_exported_triangles(positions,indices):
    # Orient AFTER quantization, including the float32 conversion performed
    # by WebGL. Narrow cut-boundary slivers can flip after rounding.
    v=np.asarray(positions,dtype=np.float32).reshape(-1,3).astype(float)
    idx=np.asarray(indices,dtype=int).reshape(-1,3).copy()
    t=v[idx]
    y=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])[:,1]
    inverted=y<0
    idx[inverted,1:]=idx[inverted,1:][:,::-1]
    # Remove only projected zero-area faces; they have no ground coverage.
    valid=y!=0
    return idx[valid].ravel().tolist(),int(inverted.sum()),int((~valid).sum())

def build_tile(tile,entry,origin,road,rows,left,right,edge_segments,edge_index):
    tile["_height"]=np.array(tile["height"],dtype=float).reshape(tile["size"],tile["size"])/tile["unitsPerMeter"]+tile["heightBaseM"]
    x0,z0=np.asarray(tile["originUTM"])-origin
    bounds=box(x0,z0,x0+1000,z0+1000)
    local=road.intersection(bounds)
    near=road.buffer(18).intersection(bounds)
    if near.is_empty:return None
    from shapely.prepared import prep
    near=prep(near)
    # Match the existing viewer's 10m grid at tile boundaries. The road
    # boundary itself follows its much denser source vertices, rather
    # than being rounded to terrain cells.
    step=10;size=101
    positions=[];indices=[];lookup={};cut=0;area=0.0
    def vert(x,z):
        key=(round(float(x),6),round(float(z),6))
        if key in lookup:return lookup[key]
        y=boundary_height(*key,rows,edge_segments,edge_index,tile,origin) if near.intersects(Point(*key)) else terrain_height(tile,*key,origin)
        i=len(positions)//3;lookup[key]=i;positions.extend([round(key[0],5),round(y,4),round(key[1],5)])
        return i
    p=prep(local)
    for j in range(size-1):
        for i in range(size-1):
            x=x0+i*step;z=z0+j*step
            cell=box(x,z,x+step,z+step)
            if p.contains(cell):cut+=1;continue
            if not p.intersects(cell):
                a,b,c,d=vert(x,z),vert(x+step,z),vert(x,z+step),vert(x+step,z+step)
                indices.extend([a,c,b,b,c,d]);area+=step*step;continue
            cut+=1
            rest=cell.difference(local)
            for poly in polygon_parts(rest):
                for tri in constrained_delaunay_triangles(poly).geoms:
                    pts=list(tri.exterior.coords)[:3]
                    if tri.area<1e-10:continue
                    a,b,c=[vert(*q) for q in pts]
                    if len({a,b,c})<3:continue
                    cross=(pts[1][1]-pts[0][1])*(pts[2][0]-pts[0][0])-(pts[1][0]-pts[0][0])*(pts[2][1]-pts[0][1])
                    # X/Z counterclockwise winding points DOWN in a Y-up world.
                    indices.extend([a,c,b] if cross>0 else [a,b,c]);area+=tri.area
    expected=bounds.area-local.area
    if abs(area-expected)>.01:raise ValueError(f"Terrain coverage error {entry['tile']}: {area-expected}")
    if not positions or not indices or len(indices)%3 or max(indices)>=len(positions)//3:raise ValueError("Invalid cutout mesh")
    # Verify the exported, rounded triangle coordinates (not only Shapely's
    # source polygons). Mixed winding caused dark or sharply lit slivers
    # where regular terrain met the cutout around the racing surface.
    indices,flipped,degenerate=orient_exported_triangles(positions,indices)
    v=np.asarray(positions,dtype=np.float32).reshape(-1,3).astype(float)
    t=v[np.asarray(indices,dtype=int).reshape(-1,3)]
    y=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])[:,1]
    if np.any(y<=0):raise ValueError("Invalid exported terrain triangles")
    if abs(y.sum()*.5-expected)>.5:raise ValueError("Quantized terrain coverage error")
    return {"schema":1,"status":"candidate-road-cutout-not-survey","tile":entry["tile"],"positions":positions,"indices":indices,"cutCells":cut,"coverageErrorM2":round(area-expected,7),"invertedTriangles":0,"reorientedAfterQuantization":flipped,"zeroAreaFacesRemoved":degenerate}
def main():
    p=argparse.ArgumentParser()
    for arg in ("terrain","surface","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    manifest=json.loads((a.terrain/"manifest.json").read_text());surface=json.loads(a.surface.read_text())
    if surface["originUTM"]!=manifest["originUTM"] or surface["status"]!="unreviewed-road-surface-candidate":raise ValueError("Surface registration mismatch")
    origin=np.asarray(surface["originUTM"],dtype=float);rows=np.asarray(surface["rows"],dtype=float)
    left,right=edges(rows)
    # Union of actual ribbon segments rather than buffering the centerline
    # by an arbitrary constant width.
    polys=[]
    for i in range(len(rows)-1):
        p=Polygon([left[i],left[i+1],right[i+1],right[i]])
        if not p.is_valid:p=p.buffer(0)
        if not p.is_empty:polys.append(p)
    road=unary_union(polys)
    segments=[LineString([edge[i],edge[i+1]]) for edge in (left,right) for i in range(len(rows)-1)]
    index=STRtree(segments)
    output=[];total=0
    transition_zone=road.buffer(18)
    for entry in manifest["tiles"]:
        e,n=entry["tile"];tilebounds=box(e*1000-origin[0],n*1000-origin[1],(e+1)*1000-origin[0],(n+1)*1000-origin[1])
        if not transition_zone.intersects(tilebounds):continue
        tile=json.loads((a.terrain/entry["file"]).read_text())
        data=build_tile(tile,entry,origin,road,rows,left,right,segments,index)
        if data is None:continue
        path=a.output/f"cut-{e}-{n}.json";write(path,data)
        output.append({"tile":entry["tile"],"file":path.name,"cutCells":data["cutCells"],"sha256":hashlib.sha256(path.read_bytes()).hexdigest()})
        total+=data["cutCells"]
    write(a.output/"manifest.json",{"schema":1,"status":"candidate-road-cutout-not-survey","originUTM":surface["originUTM"],"surfaceSha256":hashlib.sha256(a.surface.read_bytes()).hexdigest(),"tiles":output,"cutCells":total})
    print(f"{len(output)} terrain cutout tiles; {total} intersected or removed cells")
if __name__=="__main__":main()
