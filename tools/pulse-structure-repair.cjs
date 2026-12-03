/* Local non-destructive geometry edits for authored repair. */
'use strict';
const clone=v=>JSON.parse(JSON.stringify(v));
function variants(o){
 if(o.motion||o.physicalGroup!==undefined||o.vertices||!['spike','saw','hazard','block'].includes(o.type))return [];
 const out=[],add=(kind,patch)=>out.push({kind,object:{...o,...patch}});
 for(const d of [8,-8,16,-16,24,-24,32,-32])add('shift-x',{x:o.x+d});
 if(o.type==='saw'){
  for(const d of [8,-8,16,-16,24,-24])add('shift-y',{y:o.y+d});
  for(const d of [8,16,-4])if(o.w+d>=12&&o.w+d<=64)add('resize',{x:o.x-d/2,y:o.y-d/2,w:o.w+d,h:o.h+d});
 }else{
  for(const d of [8,16,24,-8])if(o.w+d>=16)add('width',{w:o.w+d});
  if(!['left','right'].includes(o.direction))for(const d of [8,16,24,-8])if(o.h+d>=12)add('height',{y:o.side==='top'||o.direction==='down'?o.y:o.y-d,h:o.h+d});
 }
 return out;
}
function apply(config,c){
 const next=clone(config),s=next.blueprint.sections[c.section];
 if(!s)throw Error('Structure repair: missing section');
 if(c.index===undefined)(s.objects??=[]).push(clone(c.object));
 else{
  if(!s.objects?.[c.index]||JSON.stringify(s.objects[c.index])!==JSON.stringify(c.before))throw Error('Structure repair: stale object');
  s.objects[c.index]=clone(c.object);
 }
 return next;
}
const overlap=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function proposals(config,level,added,limit){
 const list=[],seen=new Set();
 // Use witness-targeted insertion positions as hints for nearby existing
 // geometry edits. Exact replay/certification is performed by the caller.
 for(const c of added){
  const sec=level.sections[c.section],objects=config.blueprint.sections[c.section].objects??[];
  const target=c.object;
  for(const [index,before] of objects.entries()){
   if(Math.abs(before.x-target.x)>96||Math.abs(before.y-target.y)>96)continue;
   for(const v of variants(before)){
    const o=v.object;
    if(o.x<64||o.x+o.w>sec.end-sec.start-64||o.y<54||o.y+o.h>372||!overlap(o,target))continue;
    const world={...o,x:o.x+sec.start},oldWorld={...before,x:before.x+sec.start};
    const geometry=[...level.objects,...level.movingHazards,...level.movingPlatforms,...level.physicalHazards].filter(q=>q.type!=='deco'&&!(q.type===before.type&&q.x===oldWorld.x&&q.y===before.y&&q.w===before.w&&q.h===before.h));
    if(geometry.some(q=>overlap(world,q)&&!overlap(oldWorld,q)))continue;
    const key=c.section+':'+index+':'+JSON.stringify(o);
    if(seen.has(key))continue;seen.add(key);
    list.push({...c,...v,index,before});
    if(list.length>=limit)return list;
   }
  }
 }
 return list;
}
module.exports={variants,apply,proposals};
