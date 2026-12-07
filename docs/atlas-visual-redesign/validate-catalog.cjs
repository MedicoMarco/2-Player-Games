/* Validate the authored design catalogue, not actual puzzle solvability. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const parts=['01-05','06-10','11-15','16-20','21-25'];
const records=[];
for(const part of parts){
  const source=fs.readFileSync(path.join(__dirname,part+'-raetsel.md'),'utf8');
  const rows=source.split('\n').filter(line=>/^\| \d\d-[AB]\d\d \|/.test(line));
  assert.equal(rows.length,100,part);
  for(const row of rows){
    const cells=row.slice(2,-2).split(' | ');
    assert.equal(cells.length,7,row);
    const [id,title,scene,hint,solution,reward,dependency]=cells;
    assert.ok(cells.every(v=>v.trim().length),id);
    assert.ok(scene.length>=20&&hint.length>=15&&solution.length>=15,id+' incomplete description');
    records.push({id,title,scene,hint,solution,reward,dependency});
  }
}
const byId=new Map(records.map(x=>[x.id,x]));
assert.equal(records.length,500);
assert.equal(byId.size,500,'duplicate puzzle IDs');
assert.equal(new Set(records.map(x=>x.title)).size,500,'duplicate puzzle titles');
for(let ch=1;ch<=25;ch++){
  const prefix=String(ch).padStart(2,'0');
  for(const role of ['A','B'])for(let i=1;i<=10;i++)assert.ok(byId.has(prefix+'-'+role+String(i).padStart(2,'0')));
}
const edges=new Map();
let count=0,crossRole=0,crossChapter=0,itemReferences=0;
for(const row of records){
  const refs=[];
  for(const match of row.dependency.matchAll(/(?:(\d\d)-)?([AB]\d\d):([HI])/g)){
    const ref=(match[1]||row.id.slice(0,2))+'-'+match[2];
    const source=byId.get(ref);
    assert.ok(source,row.id+' missing source '+ref);
    if(match[3]==='I'){assert.ok(/^I\d\d[AB]/.test(source.reward),row.id+' references non-item '+ref);itemReferences++;}
    if(ref.slice(0,2)!==row.id.slice(0,2))crossChapter++;
    if(ref[3]!==row.id[3])crossRole++;
    assert.ok(Number(ref.slice(0,2))<=Number(row.id.slice(0,2)),row.id+' depends on future chapter');
    refs.push(ref);count++;
  }
  // Both final confirmations explicitly depend on earlier chapter completion.
  if(row.id==='25-A10'||row.id==='25-B10'){
    for(let i=1;i<=24;i++)for(const role of ['A','B'])refs.push(String(i).padStart(2,'0')+'-'+role+'10');
  }
  edges.set(row.id,refs);
}
const active=new Set(),visited=new Set();
function visit(id){
  assert.ok(!active.has(id),'dependency cycle: '+id);
  if(visited.has(id))return;
  active.add(id);
  for(const ref of edges.get(id)||[])visit(ref);
  active.delete(id);visited.add(id);
}
for(const row of records)visit(row.id);
console.log(JSON.stringify({puzzles:records.length,uniqueTitles:500,chapters:25,roleA:250,roleB:250,explicitReferences:count,crossRoleReferences:crossRole,crossChapterReferences:crossChapter,itemReferences,implicitFinalPrerequisites:96,missingReferences:0,cycles:0,scope:'catalogue structure only; not solver, browser, or gameplay validation'},null,2));
