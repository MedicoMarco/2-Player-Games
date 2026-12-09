"""Locate named Nordschleife review sectors using existing map geometry.
Only map-derived candidates are reported; names and positions must be reviewed.
No hard-coded chainage or guessed coordinates are used.
"""
import argparse,json,re,unicodedata
from pathlib import Path
import numpy as np
from shapely.geometry import shape,LineString,Point
from shapely.ops import nearest_points
SECTORS=[
 ("T13",["T13","Tribüne 13","Tribune 13"]),
 ("Hatzenbach",["Hatzenbach"]),("Hocheichen",["Hocheichen"]),
 ("Quiddelbacher Höhe",["Quiddelbacher Höhe","Quiddelbacher Hoehe"]),
 ("Flugplatz",["Flugplatz"]),("Schwedenkreuz",["Schwedenkreuz"]),
 ("Aremberg",["Aremberg"]),("Fuchsröhre",["Fuchsröhre","Fuchsroehre"]),
 ("Adenauer Forst",["Adenauer Forst"]),("Metzgesfeld",["Metzgesfeld"]),
 ("Kallenhard",["Kallenhard"]),("Wehrseifen",["Wehrseifen"]),
 ("Breidscheid",["Breidscheid"]),("Ex-Mühle",["Ex-Mühle","Exmühle","Ex-Muehle"]),
 ("Bergwerk",["Bergwerk"]),("Kesselchen",["Kesselchen"]),
 ("Klostertal",["Klostertal"]),("Caracciola-Karussell",["Caracciola-Karussell","Caracciola Karussell","Karussell"]),
 ("Hohe Acht",["Hohe Acht"]),("Wippermann",["Wippermann"]),
 ("Eschbach",["Eschbach"]),("Brünnchen",["Brünnchen","Bruennchen"]),
 ("Eiskurve",["Eiskurve"]),("Pflanzgarten",["Pflanzgarten"]),
 ("Schwalbenschwanz",["Schwalbenschwanz"]),("Kleines Karussell",["Kleines Karussell","Mini-Karussell","Mini Karussell"]),
 ("Galgenkopf",["Galgenkopf"]),("Döttinger Höhe",["Döttinger Höhe","Doettinger Hoehe"]),
 ("Antoniusbuche",["Antoniusbuche"]),("Tiergarten",["Tiergarten"]),("Hohenrain",["Hohenrain"])
]
def normalized(v):
    v=unicodedata.normalize("NFKD",v.casefold().replace("ä","ae").replace("ö","oe").replace("ü","ue"))
    return re.sub(r"[^a-z0-9]","",v)
def matches(name,aliases):
    key=normalized(name)
    return any(key==normalized(a) or (key.startswith(normalized(a)) and len(key)-len(normalized(a))<=12) for a in aliases)
def main():
    p=argparse.ArgumentParser()
    for arg in ("reference","scene","surface","output"):p.add_argument("--"+arg,type=Path,required=True)
    a=p.parse_args()
    ref,scene,surface=[json.loads(p.read_text()) for p in (a.reference,a.scene,a.surface)]
    if not ref["originUTM"]==scene["originUTM"]==surface["originUTM"]:raise ValueError("Origin mismatch")
    rows=np.asarray(surface["rows"],dtype=float);xy=rows[:,1:3]
    route=LineString(xy)
    stations=np.concatenate(([0.],np.cumsum(np.linalg.norm(np.diff(xy,axis=0),axis=1))))
    result=[]
    for name,aliases in SECTORS:
        found=[]
        for f in scene["features"]:
            tags=f.get("tags",{})
            label=tags.get("name","")
            if not isinstance(label,str) or not matches(label,aliases):continue
            g=shape(f["geometry"])
            if g.is_empty or not g.is_valid:continue
            offset=g.distance(route)
            if offset>180:continue
            track_point,feature_point=nearest_points(route,g)
            d=float(np.interp(route.project(track_point),stations,rows[:,0]))
            # Restrict the profile to a review window, not a purported
            # surveyed sector boundary. Include geometry provenance.
            center=int(np.argmin(np.abs(rows[:,0]-d)))
            ids=np.arange(center-25,center+26)%(len(rows)-1)
            local=rows[ids]
            found.append({"sourceId":f["id"],"name":label,"category":f["category"],
                "chainageM":round(d,2),"offsetM":round(offset,2),
                "sourceGeometry":f["geometry"],"localElevationRangeM":[round(float(local[:,10].min()),2),round(float(local[:,10].max()),2)],
                "localCrossfallRange":[round(float(np.min((local[:,13]-local[:,7])/(local[:,5]+local[:,6]))),4),round(float(np.max((local[:,13]-local[:,7])/(local[:,5]+local[:,6]))),4)],
                "unconfirmedWidthCount":int(np.sum((local[:,15].astype(int)&1)!=0)),"verified":False})
        found.sort(key=lambda c:(c["offsetM"],c["sourceId"]))
        result.append({"name":name,"status":"mapped-candidate-needs-review" if found else "missing-mapped-name","candidates":found[:12]})
    out={"schema":1,"status":"landmark-review-not-survey","originUTM":ref["originUTM"],"sectors":result,
        "mappedCount":sum(bool(r["candidates"]) for r in result),"verifiedCount":0,"attribution":scene["attribution"]}
    a.output.parent.mkdir(parents=True,exist_ok=True)
    a.output.write_text(json.dumps(out,separators=(",",":"),allow_nan=False)+"\n")
    print(f"{out['mappedCount']} of {len(result)} named sectors have mapped candidates; no manual approval")
    print("Missing:",", ".join(r["name"] for r in result if not r["candidates"]))
if __name__=="__main__":main()
