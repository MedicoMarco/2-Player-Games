'use strict';
/* Geometry anchors on global half-beats. */
function align(x,{originX,originTime,speed,bpm,min,max,limit=24}){
 if(![x,originX,originTime,speed,bpm,min,max,limit].every(Number.isFinite)||speed<=0||bpm<=0||limit<0||min>max||x<min||x>max)return {x,delta:0};
 const grid=30/bpm,time=originTime+(x-originX)/speed,target=Math.round(time/grid)*grid,ideal=originX+(target-originTime)*speed;
 const moved=Math.max(min,Math.min(max,x+Math.round(Math.max(-limit,Math.min(limit,ideal-x))))),before=Math.abs(time-target),after=Math.abs(originTime+(moved-originX)/speed-target);
 return after+1e-8<before?{x:moved,delta:moved-x,beforeMs:before*1000,afterMs:after*1000}:{x,delta:0,beforeMs:before*1000,afterMs:before*1000};
}
function groundVariants(geometry,slot,section,clock,bpm,enabled){
 const original={...geometry,alignment:null},all=[...geometry.o,...geometry.g];
 if(!enabled||!all.length||!Number.isFinite(clock.musicTime)||clock.speed!==section.speed)return [original];
 const anchor=Math.min(...all.map(o=>o.x)),end=Math.max(...all.map(o=>o.x+o.w));
 const a=align(anchor,{originX:clock.x,originTime:clock.musicTime,speed:section.speed,bpm,min:Math.max(slot+32,clock.x+48,section.start+32),max:slot+21*32-(end-anchor)});
 if(!a.delta)return [original];
 return [{o:geometry.o.map(o=>({...o,x:o.x+a.delta})),g:geometry.g.map(o=>({...o,x:o.x+a.delta})),alignment:{anchor,position:a.x,delta:a.delta,beforeMs:a.beforeMs,afterMs:a.afterMs}},original];
}
function gateWidth(pos,width,stop,section,clock,bpm,enabled){
 const edge=pos+width;
 if(!enabled||!clock||edge>=stop)return {width,alignment:null};
 const a=align(edge,{originX:clock.x,originTime:clock.musicTime,speed:section.speed,bpm,min:pos+Math.min(width,48),max:stop-16,limit:16});
 return a.delta?{width:a.x-pos,alignment:{anchor:edge,position:a.x,delta:a.delta,beforeMs:a.beforeMs,afterMs:a.afterMs}}:{width,alignment:null};
}
module.exports={align,groundVariants,gateWidth};
