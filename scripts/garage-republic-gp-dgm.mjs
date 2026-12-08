// Offline-only DGM1 acquisition and validation. Node 20+; no npm dependencies.
// The generated proposal is NOT automatically applied to the live game.
import fs from 'node:fs/promises';
import '../new-games/garage-republic-model.js';
import '../new-games/garage-republic-race.js';

const R=globalThis.GarageRepublicRace,track=R.tracks.find(t=>t.geoReference);
const origin=[6.947632,50.335537],xf=111319.49*Math.cos(origin[1]*Math.PI/180),zf=111132;
const scale=track.sourceLength/track.length,step=12;
const points=Array.from({length:Math.ceil(track.length/step)+1},(_,i)=>{
 const d=Math.min(track.length,i*step),p=track.at(d);
 return {d,lon:origin[0]+p.x*scale/xf,lat:origin[1]+p.z*scale/zf};
});
function gpx(){
 return '<?xml version="1.0" encoding="UTF-8"?>\n<gpx xmlns="http://www.topografix.com/GPX/1/1" version="1.1" creator="Garage Republic">\n'+
 points.map(p=>'<wpt lat="'+p.lat.toFixed(8)+'" lon="'+p.lon.toFixed(8)+'"><name>GP-'+p.d+'</name></wpt>').join('\n')+'\n</gpx>\n';
}
function parseResponse(data){
 const a=data?.Attributes;
 if(data?.Type!=='GPXResponse'||!a||a.IsError!==false||a.GPXPoints!==points.length||a.DGMPoints!==points.length||
    typeof a.GPXData!=='string'||!Array.isArray(a.Attributions)||!a.Attributions.length||
    !a.Attributions.every(s=>typeof s==='string'&&s.includes('DE-RP')&&/LVermGeoRP/i.test(s)))throw Error('Incomplete DGM1 response or missing Rheinland-Pfalz attribution');
 const xml=Buffer.from(a.GPXData,'base64').toString('utf8'),found=new Map();
 for(const match of xml.matchAll(/<wpt\b([^>]*)>([\s\S]*?)<\/wpt>/g)){
   const attrs=match[1],body=match[2];
   const lat=Number(attrs.match(/\blat="([^"]+)"/)?.[1]),lon=Number(attrs.match(/\blon="([^"]+)"/)?.[1]);
   const d=Number(body.match(/<name>GP-(\d+)<\/name>/)?.[1]),ele=Number(body.match(/<ele>([^<]+)<\/ele>/)?.[1]);
   if(![lat,lon,d,ele].every(Number.isFinite)||found.has(d)||ele<500||ele>750)throw Error('Invalid or duplicate DGM waypoint');
   found.set(d,{d,lat,lon,ele});
 }
 if(found.size!==points.length)throw Error('Unexpected waypoint count');
 const raw=points.map(p=>{
   const q=found.get(p.d);
   if(!q||Math.hypot((q.lon-p.lon)*xf,(q.lat-p.lat)*zf)>.3)throw Error('Waypoint mismatch at '+p.d);
   return q;
 });
 if(Math.abs(raw[0].ele-raw.at(-1).ele)>.25)throw Error('Inconsistent loop closure');
 // Remove isolated measurement spikes using a periodic three-point median.
 // Retain original measurements separately for audit. No automatic import.
 const ring=raw.slice(0,-1),n=ring.length;
 const heights=ring.map((p,i)=>{
   const a=ring[(i+n-1)%n].ele,b=p.ele,c=ring[(i+1)%n].ele;
   return Math.abs(b-(a+c)/2)>1.8?[a,b,c].sort((a,b)=>a-b)[1]:b;
 });
 const datum=heights[0],profile=ring.map((p,i)=>[p.d,Math.round((heights[i]-datum)*100)/100]);
 profile.push([track.length,0]);
 const curve=R.makeElevationProfile(profile,track.length);
 let min=Infinity,max=-Infinity,maxGrade=0;
 for(let d=0;d<track.length;d++){
   const h=curve.at(d);min=Math.min(min,h);max=Math.max(max,h);maxGrade=Math.max(maxGrade,Math.abs(curve.gradeAt(d)));
 }
 const warnings=[];
 if(max-min<40||max-min>75)warnings.push('Unexpected height range: verify layout and DEM.');
 if(maxGrade>.12)warnings.push('Slope above 12%; inspect road surface, bridge artefacts or GPS offset.');
 return {status:'review-required',source:'DGM1 via hoehendaten.de',attribution:a.Attributions,
    datum,profile,raw,stats:{points:raw.length,min,max,relief:max-min,maxGrade},warnings};
}
const args=process.argv.slice(2);
if(args[0]==='--export'||args.length===0)process.stdout.write(gpx());
else if(args[0]==='--response'&&args[1]){
 const data=JSON.parse(await fs.readFile(args[1],'utf8'));
 process.stdout.write(JSON.stringify(parseResponse(data),null,2)+'\n');
}else if(args[0]==='--fetch'){
 const response=await fetch('https://api.hoehendaten.de:14444/v1/gpx',{
   method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
   body:JSON.stringify({Type:'GPXRequest',ID:'garage-republic-gp',Attributes:{GPXData:Buffer.from(gpx()).toString('base64')}}),
   signal:AbortSignal.timeout(90000)
 });
 if(!response.ok)throw Error('DGM service HTTP '+response.status);
 process.stdout.write(JSON.stringify(parseResponse(await response.json()),null,2)+'\n');
}else throw Error('Use --export, --response FILE or --fetch');
