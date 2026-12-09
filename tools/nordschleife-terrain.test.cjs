const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../new-games/garage-republic-terrain.js'),'utf8'),context);
const T=context.GarageRepublicTerrain;
assert.equal(typeof T.validateTile,'function');
assert.equal(typeof T.createTerrain,'function');
const make=(e,n)=>({schema:1,stepM:5,size:201,originUTM:[e*1000,n*1000],heightBaseM:300,unitsPerMeter:100,height:Array.from({length:201*201},(_,i)=>10000+((e-354)*200+(i%201))*5+((n-5578)*200+Math.floor(i/201))*3)});
const manifest={schema:1,crs:'EPSG:25832',verticalDatum:'DHHN2016 (EPSG:7837)',originUTM:[354203,5578188],tiles:[[354,5578],[355,5578]].map(([e,n])=>({tile:[e,n],file:'ground-'+e+'-'+n+'.json'}))};
test('metric terrain interpolation and common tile borders',()=>{
 const a=T.validateTile(make(354,5578),354,5578),b=T.validateTile(make(355,5578),355,5578);
 assert.ok(Math.abs(T.height(a,354002.5,5578002.5)-400.04)<1e-10);
 for(let n=0;n<=1000;n+=5)assert.equal(T.height(a,355000,5578000+n),T.height(b,355000,5578000+n));
 assert.equal(T.height(a,355001,5578000),null);
});
test('mesh uses world metres and correct winding at all supported detail levels',()=>{
 const tile=T.validateTile(make(354,5578),354,5578);
 for(const stride of [1,2,4,5,10]){
  const m=T.mesh(tile,manifest.originUTM,stride);
  assert.equal(m.vertices.length,m.size*m.size*3);
  assert.equal(m.indices.length,(m.size-1)**2*6);
  assert.deepEqual(Array.from(m.vertices.slice(0,3)),[-203,400,-188]);
  assert.ok(m.indices.every(i=>i<m.size*m.size));
  const [a,b,c]=Array.from(m.indices.slice(0,3)).map(i=>Array.from(m.vertices.slice(i*3,i*3+3)));
  const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);assert.ok(u[2]*v[0]-u[0]*v[2]>0);
 }
});
test('missing tiles stay missing; loading is deduplicated and bounded',async()=>{
 let calls=0;
 const r=T.createTerrain(manifest,async name=>{calls++;return name.includes('354')?make(354,5578):make(355,5578);},{maxTiles:1});
 assert.equal(r.heightAt(0,0),null);
 await Promise.all([r.load(354,5578),r.load(354,5578)]);
 assert.equal(calls,1);
 assert.ok(Number.isFinite(r.heightAt(0,0)));
 await r.load(355,5578);
 assert.equal(r.loadedCount(),1);assert.equal(r.heightAt(0,0),null);
 await assert.rejects(r.load(356,5578),/outside coverage/);
});
test('invalid grids cannot become playable ground',()=>{
 assert.throws(()=>T.validateTile({...make(354,5578),height:[0]},354,5578));
 assert.throws(()=>T.validateTile(make(354,5578),355,5578));
});
