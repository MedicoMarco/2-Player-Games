(function(root){
'use strict';
const catalog=Object.freeze([
['core','Steuerungskern',0,0,0,0,'#e1aa54'],['frame','Rahmen',1,0,0,0,'#647786'],['shell','Verkleidung',2,0,5,0,'#9babb4'],['wheel','Radmodul',2,3,0,0,'#41494f'],['track','Kettenmodul',3,2,2,0,'#545d60'],['leg','Laufmodul',3,2,0,1,'#78929a'],['omni','Omni-Modul',3,4,0,0,'#718697'],['cell','Energiezelle',2,0,0,6,'#43a5a7'],['sensor','Sensor',1,0,0,1,'#d9b677'],['shield','Schildmodul',3,0,8,0,'#668eb6'],['trim','Ziermodul',1,0,0,0,'#c07648']
].map(([id,name,cost,drive,shield,energy,color])=>Object.freeze({id,name,cost,drive,shield,energy,color})));
const types=Object.freeze(Object.fromEntries(catalog.map(t=>[t.id,t]))),limit=32,budget=40;
const key=(x,y,z)=>[x,y,z].join(','),dirs=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const clone=b=>b.map(p=>({...p}));
function starter(){return [{type:'core',x:0,y:0,z:0},{type:'wheel',x:-1,y:0,z:0},{type:'wheel',x:1,y:0,z:0},{type:'frame',x:0,y:0,z:-1},{type:'cell',x:0,y:1,z:0}]}
function validate(b){
 if(!Array.isArray(b)||b.length<1||b.length>limit)return 'Ungültige Modulanzahl';
 const cells=new Set();let cores=0,cost=0;
 for(const p of b){if(!p||!Object.hasOwn(types,p.type)||![p.x,p.y,p.z].every(Number.isInteger)||Math.abs(p.x)>4||Math.abs(p.z)>4||p.y<0||p.y>4)return 'Ungültige Position oder Modulart';
 const k=key(p.x,p.y,p.z);if(cells.has(k))return 'Platz belegt';cells.add(k);cost+=types[p.type].cost;
 if(p.type==='core'){cores++;if(k!=='0,0,0')return 'Kern muss am Ursprung bleiben'}}
 if(cores!==1||cost>budget)return 'Kern oder Budget ungültig';
 const reached=new Set(['0,0,0']),q=[[0,0,0]];
 for(let i=0;i<q.length;i++)for(const d of dirs){const n=q[i].map((v,j)=>v+d[j]),k=key(...n);if(cells.has(k)&&!reached.has(k)){reached.add(k);q.push(n)}}
 return reached.size===b.length?'':'Alle Module müssen mit dem Kern verbunden sein';
}
function stats(b){const s=b.reduce((a,p)=>{const t=types[p.type];a.cost+=t.cost;a.drive+=t.drive;a.shield+=t.shield;a.energy+=t.energy;return a},{cost:0,drive:0,shield:0,energy:0});return {...s,speed:s.drive?Math.min(5,1.3+s.drive*.35)/(1+b.length*.025):0}}
function edit(b,p,remove=false){const next=clone(b),i=next.findIndex(v=>key(v.x,v.y,v.z)===key(p.x,p.y,p.z));if(remove){if(i<0||next[i].type==='core')return null;next.splice(i,1)}else{if(i>=0)return null;next.push({...p})}return validate(next)?null:next}
function load(raw){try{const v=JSON.parse(raw);if(v?.version===1&&!validate(v.blueprint))return clone(v.blueprint)}catch(_){}return starter()}
function createMatch(b,training=false,opponent=null){const s=stats(b);return {training,seconds:0,limit:180,player:{x:0,z:5,a:Math.PI,score:0,speed:s.speed},bot:{x:0,z:-5,a:0,score:0,speed:opponent?stats(opponent).speed:2.5},target:0,finished:false,acc:0}}
const targets=[[0,0],[-5,-4],[5,4],[5,-5],[-5,5],[0,-6]];
function step(m,input,dt,remote){
 if(m.finished)return;
 const p=m.player,b=m.bot;const mag=Math.hypot(input.x,input.z)||1;
 const move=(r,x,z,s)=>{if(Math.hypot(x,z)>.01)r.a=Math.atan2(x,z);r.x=Math.max(-8.5,Math.min(8.5,r.x+x*s*dt));r.z=Math.max(-8.5,Math.min(8.5,r.z+z*s*dt))};
 move(p,input.x/mag,input.z/mag,p.speed);if(remote){const mag=Math.max(1,Math.hypot(remote.x,remote.z));move(b,remote.x/mag,remote.z/mag,b.speed)}else if(!m.training){const t=targets[m.target%targets.length],dx=t[0]-b.x,dz=t[1]-b.z,d=Math.hypot(dx,dz)||1;move(b,dx/Math.max(1,d),dz/Math.max(1,d),b.speed)}
 m.seconds+=dt;const t=targets[m.target%targets.length];for(const r of m.training?[p]:[p,b])if(Math.hypot(r.x-t[0],r.z-t[1])<.9){r.score++;m.target++;break}
 if(m.seconds>=m.limit||(!m.training&&(p.score>=10||b.score>=10)))m.finished=true;
}
function tick(m,input,dt,remote){m.acc+=Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0));while(m.acc>=1/60){step(m,input,1/60,remote);m.acc-=1/60}}
root.RobotForgeModel={catalog,types,limit,budget,starter,validate,stats,edit,clone,load,createMatch,tick,targets};
})(globalThis);
