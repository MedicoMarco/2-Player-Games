const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx=vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../new-games/garage-republic-measured-road.js'),'utf8'),ctx);
const R=ctx.GarageRepublicMeasuredRoad;
function fixture(){
 const radius=50,n=160,length=2*Math.PI*radius;
 const rows=Array.from({length:n},(_,i)=>{
   const a=i/n*2*Math.PI,h=500+4*Math.sin(a);
   return [i/n*length,Math.sin(a)*radius,Math.cos(a)*radius,h,4,5,h-.8,h-.4,h+.5,h+1];
 });
 rows.push([length,...rows[0].slice(1)]);
 return {schema:1,status:'road-survey-reference',crs:'EPSG:25832',verticalDatum:'DHHN2016 (EPSG:7837)',originUTM:[354000,5578000],source:'synthetic test circle only',license:'test fixture',rows};
}
test('metric radius, periodic grade, closed surface and asymmetric width',()=>{
 const road=R.createRoad(fixture()),a=road.section(0),b=road.section(road.length);
 assert.equal(a.x,b.x);assert.equal(a.z,b.z);assert.equal(a.y,b.y);assert.equal(a.grade,b.grade);
 for(let d=0;d<road.length;d+=.3){
   const s=road.section(d);
   assert.ok(Math.abs(Math.hypot(s.x,s.z)-50)<.002);
   assert.ok(Math.abs(Math.abs(s.curvature)-.02)<.0002);
   assert.equal(s.left,4);assert.equal(s.right,5);
   const p=road.at(d,5),q=road.at(d,-4);
   assert.ok(Math.abs(p.y-q.y-1.8)<1e-8);
   assert.ok(Math.abs(p.bank-Math.atan(.2))<1e-8);
   assert.equal(road.at(d,5.1),null);
 }
 const p=road.section(road.length-.0001),q=road.section(.0001);
 assert.ok(Math.abs(p.grade-q.grade)<1e-5);
});
test('road mesh contains measured edge and center positions',()=>{
 const r=R.createRoad(fixture()),m=r.mesh(0,20,{step:1,columns:8});
 assert.equal(m.stationCount,21);assert.equal(m.columns,9);
 assert.equal(m.vertices.length,21*9*3);
 assert.equal(m.indices.length,20*8*6);
 assert.ok(m.indices.every(x=>x<21*9));
 for(const [j,l] of [[0,-4],[4,0],[8,5]]){
   const p=r.at(0,l),v=Array.from(m.vertices.slice(j*3,j*3+3));
   assert.ok(Math.hypot(v[0]-p.x,v[1]-p.y,v[2]-p.z)<1e-4);
 }
 const [a,b,c]=Array.from(m.indices.slice(0,3)).map(i=>Array.from(m.vertices.slice(i*3,i*3+3)));
 const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);
 assert.ok(u[2]*v[0]-u[0]*v[2]>0);
});
test('reject terrain-only data, missing widths and broken seams',()=>{
 assert.throws(()=>R.createRoad({...fixture(),status:'georeferenced-bare-earth-reference'}),/Measured road/);
 const missing=fixture();missing.rows[20][4]=0;assert.throws(()=>R.createRoad(missing),/Invalid road row/);
 const broken=fixture();broken.rows.at(-1)[3]++;assert.throws(()=>R.createRoad(broken),/not closed/);
});
