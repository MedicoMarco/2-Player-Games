'use strict';
// Rebuild an orb phrase in a ground motif, then certify it against the real game.
function upgrade(ctx){
 const {LEVELS,fresh,step,STEP}=ctx.PulseCircuit,F=372,T=32;
 const old=ctx.PulseVerified.levels, output=[],report=[];
 function input(p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,STEP*5);step(p,!!h,STEP)}
 function run(l,actions,delay=0,collect=false){
  const p=fresh(l),trace=[],used=new Set(),guide=[],starts={};let ci=1,last=false;
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const h=i>=delay?actions[i-delay]:0,prev=p.orb;
   if(collect)trace.push({x:p.x,y:p.y,vy:p.vy,on:p.on,held:p.held,mode:p.mode});
   input(p,h);
   if(p.orb!==prev&&p.orb>=0)used.add(p.orb);
   if(collect){
    while(ci<l.checkpoints.length&&p.x>=l.checkpoints[ci]){const {level,...state}=p;starts[l.checkpoints[ci++]]={tick:i+1,state}}
    if(['ship','wave','ufo'].includes(p.mode)){if(i%24===0)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'flight'})}
    else if(h&&!last)guide.push({x:Math.round(p.x+16),y:Math.round(p.y+16),kind:'press'});
   }last=h;
  }
  return {p,trace,used,guide,starts};
 }
 function compact(actions){const route=[];for(const h of actions){if(route.at(-1)?.[0]===h)route.at(-1)[1]++;else route.push([h,1])}return route}
 for(let li=0;li<LEVELS.length;li++){
  const l=LEVELS[li],v=old[li],actions=v.route.flatMap(([h,n])=>Array(n).fill(h)),original=run(l,actions,0,true),trace=original.trace;
  if(!original.p.win)throw Error('Baseline failed '+l.name);
  if(v.orbRevision){output.push(v);report.push({name:l.name,existing:true});continue}
  const at=x=>{let lo=0,hi=trace.length;while(lo<hi){const m=(lo+hi)>>1;if(trace[m].x<x)lo=m+1;else hi=m}return lo};
  let accepted=null;
  const slots=l.sections.filter(s=>s.mode==='cube').flatMap(sec=>{const out=[];for(let x=sec.start+2*T;x+22*T<=sec.end-3*T;x+=22*T)out.push({x,sec});return out});
  // Different strengths, landing heights and two-orb variants at moderate speeds.
  for(const {x,sec} of slots){
   if(accepted)break;
   const a=at(Math.max(sec.start+2,x-1.5*T)),b0=at(x+19*T),b1=at(Math.min(sec.end-2,x+24*T));
   let b=b0;while(b<b1&&(!trace[b]?.on||trace[b].y!==340||trace[b].held||trace[b].mode!=='cube'))b++;
   if(b>=b1)continue;
   const retained=l.objects.filter(o=>o.x<x||o.x>=x+22*T),gaps=l.gaps.filter(g=>g.x<x||g.x>=x+22*T);
   const vpx=sec.speed,normalReach=vpx*2*582/2460;
   const variations=li>=3&&vpx<=340?[[2,740,700],[1,820],[1,740],[1,900],[1,930],[1,700]]:[[1,li%3===0?760:li%3===1?850:790],[1,850],[1,760],[1,900],[1,930],[1,700]];
   for(const [count,power,power2] of variations){
    if(accepted)break;
    for(const offset of [2.4,2.0,2.8,3.2,3.6,4.0,4.4]){
     if(accepted)break;
     const jump=at(x+offset*T),orbTick=jump+Math.round(.22/STEP),second=orbTick+Math.round(.47/STEP);
     const eventTicks=count===2?[orbTick,second]:[orbTick];
     const next=actions.slice();next.fill(0,a,b);next[jump]=1;for(const t of eventTicks)next[t]=1;
     const newObjects=retained.slice();
     const temp={...l,objects:newObjects,gaps,practiceStarts:null};
     const p=fresh(temp);let lastOrbY=0,lastOrbX=0,lastPower=power,ok=true;
     for(let i=0;i<=eventTicks.at(-1);i++){
      if(eventTicks.includes(i)){
       const strength=i===orbTick?power:power2;
       const orb={type:'orb',x:Math.round(p.x+p.speed*STEP+16)-11,y:Math.round(p.y+16)-11,w:22,h:22,strength,phrase:'verified-orb',phraseOrder:eventTicks.indexOf(i)+1,phraseTotal:count};
       newObjects.push(orb);newObjects.sort((a,b)=>a.x-b.x);lastOrbY=p.y;lastOrbX=p.x+p.speed*STEP;lastPower=strength;
      }
      input(p,next[i]);if(p.dead){ok=false;break}
     }
     if(!ok||p.orb<0)continue;
     // Leave a safe landing margin, but make the open gap longer than a flat jump.
     const flight=(lastPower+Math.sqrt(lastPower*lastPower+2*2460*(340-lastOrbY)))/2460;
     const gapStart=Math.ceil((trace[jump].x+52)/T)*T;
     const gapEnd=Math.floor((lastOrbX+flight*vpx-40)/T)*T;
     if(gapEnd-gapStart<normalReach+24||gapEnd>x+20.5*T)continue;
     const phraseGap={x:gapStart,w:gapEnd-gapStart};
     for(const landing of [li%2?32:0,0]){
      const geometry=newObjects.slice();
      if(landing)geometry.push({type:'block',x:gapEnd,w:2*T,h:landing,y:F-landing,style:'platform'});
      geometry.sort((a,b)=>a.x-b.x);
      const candidate={...l,objects:geometry,gaps:[...gaps,phraseGap].sort((a,b)=>a.x-b.x),practiceStarts:null};
      const phraseIndices=geometry.map((o,i)=>o.phrase==='verified-orb'?i:-1).filter(i=>i>=0);
      if(phraseIndices.length!==count)continue;
      let cert=run(candidate,next,0,true);
      if(!cert.p.win||!phraseIndices.every(i=>cert.used.has(i)))continue;
      let fair=true;
      for(let delay=1;delay<=v.lag;delay++){const q=run(candidate,next,delay);if(!q.p.win||!phraseIndices.every(i=>q.used.has(i))){fair=false;break}}
      if(!fair)continue;
      const noOrb={...candidate,objects:geometry.filter(o=>o.phrase!=='verified-orb')};
      if(run(noOrb,next).p.win)continue;
      accepted={data:{...v,objects:geometry,gaps:candidate.gaps,route:compact(next),practiceStarts:cert.starts,practiceGuide:cert.guide,orbRevision:1},report:{name:l.name,orbs:count,gapTiles:phraseGap.w/T,normalJumpTiles:+(normalReach/T).toFixed(2),landing,delayChecks:v.lag+1,checkpoints:Object.keys(cert.starts).length}};
      break;
     }
    }
   }
  }
  if(!accepted){output.push(v);report.push({name:l.name,skipped:true});continue}
  output.push(accepted.data);report.push(accepted.report);
 }
 return {data:output,report};
}
module.exports=upgrade;
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','verified-layouts','campaign','game'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
 // Existing certified courses are kept unchanged; the tool can be rerun safely.
 const {data,report}=upgrade(ctx);console.log(JSON.stringify(report,null,2));
 fs.writeFileSync(path.join(root,'pulse-circuit','verified-layouts.js'),"/* Campaign 7 + certified orb phrases. */\n(function(root){'use strict';\nconst verified="+JSON.stringify(data)+";\nroot.PulseVerified={levels:verified};\n})(typeof window==='object'?window:globalThis);\n");
}
