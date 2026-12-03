'use strict';
/* Certified replay rhythm diagnostics; no collision or score changes. */
function audit(level,trace,actions,{subdivisions=2,toleranceMs=45}={}){
 const hz=240, beat=60/level.bpm, round=n=>Math.round(n*1000)/1000;
 if(!Number.isFinite(beat)||beat<=0)throw Error('Invalid BPM');
 if(![1,2,4,8].includes(subdivisions)||!Number.isFinite(toleranceMs)||toleranceMs<0||toleranceMs>250)throw Error('Invalid rhythm audit options');
 if(!trace.win||!trace.states.length)throw Error('Rhythm audit requires a winning trace');
 const states=trace.states,sections=level.sections,events=[],grid=beat/subdivisions;
 const sectionAt=x=>sections.findIndex(s=>x>=s.start&&x<s.end);
 const timeAt=(s,i)=>Number.isFinite(s.musicTime)?s.musicTime:i/hz;
 const emit=(kind,tick,p,extra={})=>{
  const time=timeAt(p,tick),nearest=Math.round(time/grid),offset=(time-nearest*grid)*1000;
  events.push({kind,tick,section:sectionAt(p.x),x:round(p.x),seconds:round(time),beat:round(time/beat),nearestSubdivision:nearest,offsetMs:round(offset),aligned:Math.abs(offset)<=toleranceMs,...extra});
 };
 for(let i=0;i<states.length;i++){
  const p=states[i],prev=states[i-1],held=!!actions[i],oldHeld=i>0&&!!actions[i-1];
  if(held!==oldHeld)emit(held?'press':'release',i,p);
  if(!prev)continue;
  const portalChanged=p.portalIndex!==prev.portalIndex;
  if(portalChanged){
   for(let j=prev.portalIndex;j<p.portalIndex;j++)emit('portal',i,p,{portal:j,mode:level.portals[j]?.mode??p.mode});
  }
  for(const [body,before,after] of [['primary',prev,p],['secondary',prev.dual,p.dual]]){
   if(!before||!after)continue;
   if(!portalChanged&&!before.on&&after.on)emit('landing',i,p,{body});
   for(const kind of ['orb','pad']){
    const index=after[kind];
    if(index>=0&&index!==before[kind]&&level.objects[index]?.type===kind)emit(kind,i,p,{body,index});
   }
  }
 }
 const summarize=items=>{
  const counts={};
  for(const kind of ['press','release','landing','orb','pad','portal']){
   const list=items.filter(e=>e.kind===kind);
   counts[kind]={count:list.length,aligned:list.filter(e=>e.aligned).length,meanAbsoluteOffsetMs:list.length?round(list.reduce((a,e)=>a+Math.abs(e.offsetMs),0)/list.length):null};
  }
  return counts;
 };
 const reports=sections.map((s,section)=>{
  const items=events.filter(e=>e.section===section),presses=items.filter(e=>e.kind==='press');
  const first=states.findIndex(p=>p.x>=s.start),next=states.findIndex(p=>p.x>=s.end);
  const end=next<0?states.length:next;
  const startSeconds=first>=0?timeAt(states[first],first):null;
  const endSeconds=end<states.length?timeAt(states[end],end):timeAt(states.at(-1),states.length-1)+1/hz;
  // Four consecutive press intervals, quantized to eighths of a beat; scale
  // is tempo-independent, and patterns never cross a section/mode boundary.
  const intervals=presses.slice(1).map((p,i)=>Math.round((p.tick-presses[i].tick)/hz/beat*8));
  const patterns=new Map();
  for(let i=0;i+4<=intervals.length;i++){
   const key=intervals.slice(i,i+4).join(',');
   if(!patterns.has(key))patterns.set(key,[]);
   patterns.get(key).push({start:presses[i].tick,end:presses[i+4].tick});
  }
  const repeated=[...patterns].filter(([,occurrences])=>occurrences.some(o=>o.start>=occurrences[0].end));
  // Longest unchanged input includes beginning and end of the section.
  let longest=0,run=0,last=null;
  for(let i=Math.max(first,0);first>=0&&i<end;i++){
   const h=!!actions[i];run=h===last?run+1:1;last=h;longest=Math.max(longest,run);
  }
  return {section,mode:s.mode,phase:s.kind??null,actualStartSeconds:startSeconds===null?null:round(startSeconds),actualEndSeconds:round(endSeconds),startBeat:startSeconds===null?null:round(startSeconds/beat),events:summarize(items),pressIntervalPatterns:patterns.size,repeatedPatterns:repeated.map(([key,ticks])=>({intervalsInEighthBeats:key.split(',').map(Number),startTicks:ticks.map(o=>o.start)})),longestUnchangedInputSeconds:round(longest/hz)};
 });
 return {version:1,bpm:level.bpm,subdivisions,toleranceMs,events,sections:reports,totals:summarize(events),audioAnalyzed:false,humanFlowVerified:false,notes:['Uses the actual fixed-step music clock, including speed changes.','Alignment is descriptive; not every input needs to land on a beat.','Repeated rhythm and long holds may be intentional; no automatic quality score.']};
}
module.exports={audit};
