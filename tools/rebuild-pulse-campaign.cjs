/* Offline deterministic campaign authoring and certification. The game never runs this generator. */
'use strict';
const catalog=require('./pulse-ground-catalog.cjs');
const flight=require('./pulse-flight-catalog.cjs');
const beatArchitecture=require('./pulse-beat-architecture.cjs');
function rebuild(ctx,log=()=>{},options={}){
const {LEVELS,fresh,step}=ctx.PulseCampaign,dt=1/240,F=372,T=32;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const data=[],report=[];
function input(p,h){if(h&&!p.held)p.buffer=Math.max(p.buffer||0,dt*5);step(p,h,dt)}
function start(l,lag){return {ps:Array.from({length:lag+1},()=>fresh(l)),q:0,last:0,path:""}}
function advance(node,h,n){const ps=node.ps.map(p=>({...p}));let q=node.q;for(let i=0;i<n;i++){q=((q<<1)|h)&1023;for(let j=0;j<ps.length;j++){input(ps[j],Boolean((q>>j)&1));if(ps[j].dead)return null}}return {ps,q,last:h,path:node.path+String(h).repeat(n)}}
function key(n){return [n.ps[0],n.ps[Math.floor(n.ps.length/2)],n.ps.at(-1)].map(p=>[Math.round(p.y/6),Math.round(p.vy/45),p.on?1:0,p.gravity||1,p.size??32,p.orb,p.pad,Math.round(p.boost*25),Math.round((p.dash||0)*240),p.held?1:0].join(",")).join("|")+":"+n.q}
function solve(initial,end,wide=false){let beam=[{...initial,path:""}],count=0;
 const stride=wide?4:8,limit=wide?100:40;
 while(beam[0].ps[0].x<end){if(++count>650)return null;const map=new Map();for(const n of beam)for(const h of [0,1]){const a=advance(n,h,stride);if(!a)continue;const k=key(a);if(!map.has(k))map.set(k,a)}
 if(!map.size)return null;
 const remaining=end-[...map.values()][0].ps[0].x;
 const rank=n=>{const p=n.ps[0],y=p.gravity===-1?394-p.y:p.y-(32-(p.size??32)),div=Math.max(...n.ps.map(q=>q.y))-Math.min(...n.ps.map(q=>q.y));return (remaining<100?Math.abs(y-340)*.7+Math.abs(p.vy)*.055+(p.on?0:8):Math.abs(y-285)*.05+Math.abs(p.vy)*.008)+div*.25+(n.last?1:0)};
 beam=[...map.values()].sort((a,b)=>rank(a)-rank(b)).slice(0,limit)
 }
 const cost=n=>n.ps.reduce((s,p)=>s+Math.abs((p.gravity===-1?394-p.y:p.y-(32-(p.size??32)))-340)+Math.abs(p.vy)*.05,0);
 return beam.sort((a,b)=>cost(a)-cost(b))[0]
}
function groundGeometry(x,kind,hard,mode){
 const o=[],g=[];const add=(type,t,w,h,y=F-h,extra={})=>o.push({type,x:x+t*T,w:w*T,h,y,...extra});
 const b=(t,w,h)=>add("block",t,w,h*T),f=(t,w,h)=>add("block",t,w,T,F-h*T,{style:"platform"}),s=(t,h=0,n=1)=>{for(let k=0;k<n;k++)add("spike",t+k,1,30,F-h*T-30)},gap=(t,w)=>g.push({x:x+t*T,w:w*T}),pad=t=>add("pad",t,1,8),orb=(t,h,strength)=>o.push({type:"orb",x:x+t*T+5,w:22,h:22,y:F-h-11,strength}),saw=(t,h)=>add("saw",t,1,32,F-h*T-32);
 const r=(t,w,left,right)=>{const a=F-left*T,b=F-right*T,y=Math.min(a,b),h=F-y;add('ramp',t,w,h,y,{riseLeft:a-y,riseRight:b-y,vertices:[[0,a-y],[w*T,b-y],[w*T,h],[0,h]]})};
 switch(kind){
 case 0:b(3,3,1);b(6,4,2);b(10,4,3);b(14,3,2);b(17,2,1);break;
 case 1:gap(4,11);f(4,4,1);f(8,3,2);f(11,4,1);b(15,3,1);break;
 case 2:b(3,5,1);f(5,5,5);s(11,0,hard?2:1);b(15,4,2);break;
 case 3:pad(3);b(6,5,3);b(11,4,2);b(15,3,1);break;
 case 4:b(3,4,1);s(6,1);b(10,4,2);f(14,4,4);b(15,4,1);break;
 case 5:s(3,0,hard?2:1);orb(8,68,850);gap(9,hard?8:6);f(12,3,1);b(17,3,1);break;
 case 6:b(3,4,mode==="robot"?2:1);b(7,4,3);gap(11,6);f(12,4,2);b(17,3,1);break;
 case 7:f(3,5,5);b(5,4,1);s(10);f(12,4,4);b(14,5,2);break;
 case 8:b(3,4,1);b(7,5,2);s(9,2);b(12,4,1);gap(17,3);break;
 case 9:b(3,5,1);gap(8,6);f(8,3,2);f(11,3,1);b(15,4,1);break;
 case 10:b(3,4,1);b(7,5,2);b(12,5,1);break;
 case 11:b(3,5,1);f(10,5,4);s(12);b(16,3,1);break;
 // Long approaches and wider ledges preserve timing at the highest speed.
 case 12:gap(5,6);f(5,6,1);b(13,5,1);break;
 case 13:b(4,6,1);f(6,5,5);b(13,6,1);break;
 case 14:gap(5,10);f(5,5,1);f(10,5,1);b(16,3,1);break;
 case 15:pad(4);b(8,7,3);b(15,4,1);break;
 case 16:b(4,5,2);f(13,4,5);s(18);break;
 case 17:f(4,5,6);b(7,6,1);b(16,3,1);break;
 case 18:b(4,5,1);saw(12,0);f(16,4,5);break;
 case 19:gap(6,8);f(6,8,2);f(15,4,1);break;
 case 20:b(4,5,1);f(9,4,5);b(14,5,1);break;
 case 21:b(6,7,1);f(16,3,5);break;
 case 22:gap(4,12);f(4,4,1);f(8,4,2);f(12,4,3);b(16,3,1);break;
 case 23:b(3,4,1);f(7,7,5);b(10,4,1);s(16);b(18,2,1);break;
 case 24:b(3,5,1);b(8,6,2);saw(10,2);b(14,3,1);s(19);break;
 case 25:gap(4,4);f(4,4,1);b(8,3,1);gap(11,7);f(11,3,2);f(14,4,1);b(18,2,1);break;
 case 26:pad(3);f(7,6,3);b(13,3,2);b(16,4,1);break;
 case 27:b(3,4,1);b(7,4,2);f(11,6,5);b(13,4,1);s(19);break;
 case 29:b(3,4,1);gap(7,5);f(7,5,1);saw(10,1);b(13,5,1);break;
 case 30:b(3,3,1);b(6,3,2);b(10,3,1);b(14,4,2);b(18,2,1);break;
 case 31:b(3,4,1);saw(9,4);b(10,5,1);gap(16,4);f(16,4,1);break;
 case 32:b(3,3,1);orb(7,85,740);gap(8,9);f(10,3,2);orb(14,90,760);b(17,3,2);break;
 case 34:gap(3,15);f(3,5,1);f(9,4,2);f(14,4,1);b(18,2,1);break;
 case 36:b(3,4,1);s(5,1);b(9,4,2);saw(15,0);b(18,3,1);break;
 case 38:r(3,4,0,2);b(7,4,2);r(11,4,2,0);s(17);break;
 case 39:gap(4,12);r(4,4,0,2);f(8,4,2);r(12,4,2,0);s(18);break;
 case 40:r(3,3,0,1);b(6,3,1);r(9,4,1,3);b(13,3,3);r(16,4,3,1);break;
 case 41:r(3,4,0,2);saw(9,2);b(7,5,2);r(12,4,2,0);s(18);break;
 case 42:pad(3);r(6,5,1,3);b(11,4,3);r(15,4,3,1);break;
 case 43:b(3,3,1);r(6,3,1,0);s(11);r(14,4,0,2);b(18,2,2);break;
 case 45:b(3,3,1);o.push({type:'orb',x:x+7*T,w:22,h:22,y:252,effect:'dash',strength:0,required:true});gap(8,7);f(15,4,1);s(19);break;
 case 44: add('pad',3,2,8,F-8,{effect:'gravity',strength:250,required:true});add('hazard',9,2,48,F-48);add('pad',11,3,8,54,{mount:'ceiling',effect:'gravity',strength:250,required:true});add('hazard',15,2,64,54);b(18,3,1);s(19,1);break;
 default:throw Error('Unknown ground motif '+kind);
 }
 return {o:o.sort((a,b)=>a.x-b.x),g}
}
const patterns=[[0,1,2,9,10,3,7,5],[2,9,3,0,1,8,6,5],[7,1,4,9,2,5,0,8],[6,0,3,1,8,4,9,2],[9,4,1,7,3,8,5,0],[3,7,8,1,6,2,4,9],[1,6,4,0,9,7,5,8],[6,3,9,8,1,4,2,7],[8,1,5,6,4,0,9,7],[7,4,0,9,6,8,1,5],[4,6,8,3,9,5,7,1],[9,8,6,1,4,7,3,5]];
const entries=options.entries??LEVELS.map((level,difficulty)=>({level,difficulty,variant:difficulty}));
for(const entry of entries){
 const {level:base,difficulty:li,variant=li}=entry;
 const random=entry.random;
 const lag=entry.lag??(li<3?8:li<8?6:4), l={...base,objects:[],gaps:[],practiceStarts:null,practiceGuide:null};
 let n=start(l,lag),actions="",motifs=[],groundPhrases=[],flightPhrases=[],flights=0;
 const rhythmArchitecture=[];
 const append=a=>{n={...a,path:""};actions+=a.path};
 const plain=end=>{while(n.ps[0].x<end){const a=advance(n,0,1);if(!a)throw Error("plain died "+li+" "+end);append(a)}};
 for(const [si,sec] of l.sections.entries()){
  const mode=sec.mode,air=["ship","wave","ufo","swing"].includes(mode),st=sec.start,en=sec.end,localDifficulty=sec.designDifficulty??li;
  if(mode==="dual"||mode==="dualWave"){
   const before=n,segments=[],samples=[];let a={...n,path:""},held=0,tick=0;
   const profiles=[[106,135,130,86,88,130,135,100,106],[106,85,90,135,132,90,90,130,106]];
   const prof=profiles[(variant+si)%profiles.length];
   while(a.ps[0].x<en){
    const p=a.ps[0],u=clamp((p.x-st)/(en-st),0,.999999)*(prof.length-1),idx=Math.floor(u),f=u-idx,target=prof[idx]+(prof[idx+1]-prof[idx])*f;
    if(tick%8===0){
     if(mode==="dualWave"){
      const waveTarget=clamp(250-(p.y-target)*.9-p.vy*.34,180,310);
      const y=p.dual?.y??250;
      if(y>waveTarget+3)held=1;else if(y<waveTarget-3)held=0;
     }else{const prediction=(p.dual?(p.y+p.dual.y-144)/2:p.y)+p.vy*.24;if(prediction>target+3)held=1;else if(prediction<target-3)held=0}
    }
    const next=advance(a,held,1);if(!next)throw Error("dual simulation failed");a=next;tick++;
    if(a.ps.every(p=>p.dual))samples.push({x:a.ps[0].x,top:Math.min(...a.ps.flatMap(p=>[p.y,p.dual.y])),upperBottom:Math.max(...a.ps.map(p=>p.y+32)),lowerTop:Math.min(...a.ps.map(p=>p.dual.y)),bottom:Math.max(...a.ps.flatMap(p=>[p.y+32,p.dual.y+32]))});
   }
   const margin=localDifficulty<3?18:localDifficulty<6?16:localDifficulty<9?12:10;
   let j=0;for(let x=st+5*T;x<en-5*T;){
    const w=Math.min([2,3,2,4][j%4]*T,en-5*T-x),range=samples.filter(s=>s.x+36>=x&&s.x<=x+w+4);
    if(!range.length)break;
    const add=(y,h,side)=>{if(h>=8)segments.push({type:'hazard',x,w,y,h,side,style:base.architecture,dualGate:true})};
    const top=Math.max(54,Math.floor((Math.min(...range.map(s=>s.top))-margin)/4)*4),bottom=Math.min(F,Math.ceil((Math.max(...range.map(s=>s.bottom))+margin)/4)*4);
    add(54,top-54,'top');add(bottom,F-bottom,'bottom');
    const middleTop=Math.ceil((Math.max(...range.map(s=>s.upperBottom))+margin)/4)*4,middleBottom=Math.floor((Math.min(...range.map(s=>s.lowerTop))-margin)/4)*4;
    add(middleTop,middleBottom-middleTop,'island');
    x+=w+T;j++;
   }
   if(!segments.some(o=>o.side==='island'))throw Error("dual missing separate lanes");
   l.objects.push(...segments);
   let replay={...before,path:""};
   for(const h of a.path){const next=advance(replay,Number(h),1);if(!next)throw Error("dual geometry collision "+li+" "+si);replay=next}
   append(replay);flights+=j;
   flightPhrases.push({id:(mode==='dualWave'?'dual-wave-':'dual-lanes-')+((variant+si)%profiles.length),name:mode==='dualWave'?'Mixed ship and wave lanes':'Parallel flight lanes',family:mode==='dualWave'?'dual-wave':'dual-lanes',mode,geometry:'parallel',section:si,start:st,end:en,gates:j,objects:segments.length,verticalRange:Math.round(Math.max(...samples.map(s=>s.bottom))-Math.min(...samples.map(s=>s.top))),saws:0,islands:segments.filter(o=>o.side==='island').length,polygonWalls:0,slopedWalls:0});
  }else if(mode==="spider"){
   const before=n,segments=[],switches=[];let a={...n,path:""},nextSwitch=st+4*T;
   const spacing=Math.max(sec.speed*.55,(localDifficulty<4?9:localDifficulty<8?8:7)*T);
   while(a.ps[0].x<en){
    let pulse=0;if(a.ps[0].x>=nextSwitch&&a.ps[0].x<en-7*T&&a.ps.every(p=>p.mode==="spider"&&p.on)){pulse=1;switches.push(a.ps[0].x);nextSwitch+=spacing}
    const next=advance(a,pulse,1);if(!next)throw Error("spider simulation failed");a=next;
   }
   if(switches.length<2)throw Error("spider section too short");
   for(let j=0;j<switches.length;j++){
    const up=j%2===0,start=Math.ceil((switches[j]+sec.speed*lag*dt+40)/4)*4,end=Math.floor((Math.min(switches[j+1]??en,en-2*T)-40)/4)*4;
    if(end-start<32)throw Error("spider gate too narrow");
    const width=Math.min(end-start,(j%3===0?3:j%3===1?2:4)*T),h=localDifficulty<4?64:localDifficulty<8?88:112;
    if(j%3===1){const size=32;segments.push({type:"saw",x:start+(width-size)/2,w:size,h:size,y:up?F-size:54,spiderGate:true});}
    else if(j%3===2){for(let x=start;x+T<=start+width;x+=T)segments.push({type:"spike",direction:up?"up":"down",x,w:T,h:30,y:up?F-30:54,spiderGate:true});}
    else segments.push({type:"hazard",x:start,w:width,h,y:up?F-h:54,side:up?"bottom":"top",style:base.architecture,spiderGate:true});
   }
   l.objects.push(...segments);let replay={...before,path:""};
   for(const h of a.path){replay=advance(replay,Number(h),1);if(!replay)throw Error("spider geometry collision "+li+" "+si)}
   append(replay);flights+=segments.length;
  }else if(mode==="ball"){
   const before=n,snapshots=[],segments=[];let a={...n,path:""},flip=0;
   const spacing=Math.max(sec.speed*.90,(localDifficulty<4?12:localDifficulty<8?10:9)*T);
   const positions=[];for(let x=st+3*T;x+sec.speed*.57+4*T<en;x+=spacing)positions.push(x);
   if(positions.length<2)throw Error("ball section too short for two switches");
   while(a.ps[0].x<en){
    let pulse=0;
    if(flip<positions.length&&a.ps.every(p=>p.mode==='ball'&&p.on)&&a.ps[0].x>=positions[flip]){pulse=1;flip++}
    const next=advance(a,pulse,1);if(!next)throw Error("ball route simulation failed");a=next;
    snapshots.push({x:a.ps[0].x,gravity:a.ps[0].gravity,on:a.ps.every(p=>p.on&&p.gravity===a.ps[0].gravity)});
   }
   for(let j=0;j<positions.length;j++){
    const x0=positions[j],x1=positions[j+1]??en,gravity=j%2===0?-1:1;
    const settled=snapshots.filter(s=>s.x>=x0&&s.x<x1&&s.gravity===gravity&&s.on);
    if(!settled.length)throw Error("ball route missing settled contact");
    const start=Math.ceil((settled[0].x+8)/4)*4,end=Math.floor((Math.min(settled.at(-1).x,x1-36)-4)/4)*4;
    if(end-start<24)throw Error("ball route missing safe gate "+JSON.stringify({j,start,end,spacing,mode,localDifficulty}));
    const width=Math.min(end-start,(j%3===0?3:j%3===1?2:4)*T),x=start;
    const h=localDifficulty<4?68:localDifficulty<8?88:108;
    segments.push({type:'hazard',x,w:width,h,y:gravity<0?F-h:54,side:gravity<0?'bottom':'top',style:base.architecture,ballGate:true});
   }
   l.objects.push(...segments);
   let replay={...before,path:""};for(const h of a.path){replay=advance(replay,Number(h),1);if(!replay)throw Error("ball geometry collision "+li+" "+si)}
   append(replay);flights+=segments.length;
  }else if(!air){
   let slot=0;
   const inverted=sec.gravity===-1,transition=inverted||l.sections[si-1]?.gravity===-1;
   const approach=transition?Math.ceil(sec.speed*.55/T)*T+2*T:2*T;
   for(let x=st+approach;x+22*T<=en-3*T;x+=22*T){
    if(n.ps[0].x<x-2*T)plain(x-2*T);
    const k=patterns[variant%patterns.length][(si*3+slot++)%8],os=l.objects.length,gs=l.gaps.length,fast=sec.speed>=490;
    let ok=null;
    const alternate=[12,13,14,15,16,17,18,19,20];
    const shifted=alternate.slice((si+slot+li)%alternate.length).concat(alternate.slice(0,(si+slot+li)%alternate.length));
    const candidates=entry.motifIds??(random?catalog.candidates({mode,difficulty:localDifficulty,used:motifs,random,specialInteractions:sec.specialInteractions===true&&!inverted}):[k,(k+3)%10,...shifted,1,0,10,11,21]);
    for(const kind of [...new Set(candidates)]){
     if(motifs.at(-1)===kind&&kind!==21)continue;
     const original=groundGeometry(x,kind,localDifficulty>4,mode);if(inverted&&(original.g.length||original.o.some(o=>o.type==='pad'||o.type==='ramp')))continue;
     for(const geometry of beatArchitecture.groundVariants(original,x,sec,n.ps[0],base.bpm,entry.rhythmArchitecture===true&&!catalog.byId(kind).special)){
     ok=null;
     const o=inverted?geometry.o.map(o=>({...o,y:426-o.y-o.h,...(o.type==='spike'?{direction:'down'}:{}),inverted:true})):geometry.o,g=geometry.g;l.objects.push(...o);l.gaps.push(...g);
     if(kind===44){let a={...n,path:''};while(a&&a.ps[0].x<x+15*T)a=advance(a,0,1);if(a&&a.ps.every(p=>p.gravity!==-1&&p.pad===os+2)){const tail=solve(a,Math.min(x+22*T,en-2*T),true);if(tail)ok={...tail,path:a.path+tail.path}}}else ok=solve(n,Math.min(x+22*T,en-2*T),false);
     if(!ok&&fast&&kind>=12&&kind!==44)ok=solve(n,Math.min(x+22*T,en-2*T),true);
     if(ok&&kind===45&&!ok.ps.every(p=>p.orb===os+1))ok=null;
     if(ok&&kind===44&&(!ok.ps.every(p=>p.gravity!==-1&&p.pad===os+2)))ok=null;
     if(ok){
      if(geometry.alignment)rhythmArchitecture.push({section:si,kind:'ground',motif:kind,...geometry.alignment});
      motifs.push(kind);
      const meta=catalog.byId(kind);
      groundPhrases.push({id:kind,name:meta.name,family:meta.family,mode,start:x,end:Math.min(x+22*T,en-2*T),section:si,objectCount:o.length,gapCount:g.length,referenceOrbUsed:ok.ps[0].orb>=os&&ok.ps[0].orb<os+o.length,referencePadUsed:ok.ps[0].pad>=os&&ok.ps[0].pad<os+o.length});
      break
     }
     l.objects.length=os;l.gaps.length=gs;
     }
     if(ok)break;
    }
    if(!ok)throw Error(JSON.stringify({error:"ground motif unsolved",li,si,x,mode,k,states:n.ps.map(p=>({x:p.x,y:p.y,vy:p.vy}))}));
    append(ok);
   }
   plain(en);
  }else{
   const before=n, snapshots=[], segments=[],length=en-st;
   const profiles=[[194,286,260,104,75,215,285,194],[194,100,75,225,288,165,90,194],[194,280,105,260,90,285,145,194],[194,90,240,290,130,70,260,194],[194,320,330,180,85,110,275,194],[194,110,270,120,280,100,230,194]];
   const phrase=(random||entry.flightId||sec.flightPhrase)?flight.choose(mode,localDifficulty,flightPhrases,random||(()=>0),entry.flightId||sec.flightPhrase):null;
   const prof=phrase?phrase.profile:profiles[(li*2+si)%profiles.length],amp=localDifficulty<3?.78:localDifficulty<6?.9:1;
   let a={...n,path:""},held=0,tick=0;
   while(a.ps[0].x<en){
    const p=a.ps[0],u=clamp((p.x-st)/length,0,.999999)*(prof.length-1),idx=Math.floor(u),f0=u-idx,target=194+amp*(prof[idx]+(prof[idx+1]-prof[idx])*f0-194);
    if(mode==="ship"){const prediction=p.y+p.vy*.24; if(tick%8===0){if(prediction>target+4)held=1;else if(prediction<target-4)held=0}}
    else if(mode==="wave"){if(tick%8===0){if(p.y>target+6)held=1;else if(p.y<target-6)held=0}}
    else if(mode==="swing"){const predicted=p.y+p.vy*.24;if(tick%12===0)held=!p.held&&((p.gravity>0&&predicted>target+8)||(p.gravity<0&&predicted<target-8))?1:0;else if(tick%12===6)held=0}
    else{held=(tick%8===0&&!p.held&&(p.y+p.vy*.15>target+12||p.y>290))?1:0}
    const next=advance(a,held,1);if(!next)throw Error("flight simulation "+li+" "+si+" "+tick);a=next;tick++;
    snapshots.push({x:a.ps[0].x,musicTime:a.ps[0].musicTime,top:Math.min(...a.ps.map(p=>p.y)),bottom:Math.max(...a.ps.map(p=>p.y+(p.size??32)))})
   }
   let pos=st+5*T,j=0;
   if(phrase){
    let built=flight.geometry(phrase,snapshots,sec,localDifficulty,base.architecture,{rhythm:entry.rhythmArchitecture===true,bpm:base.bpm});
    if(built.alignments.length){
     const count=l.objects.length;l.objects.push(...built.objects);
     let trial={...before,path:''};for(const h of a.path){trial=advance(trial,Number(h),1);if(!trial)break}
     l.objects.length=count;
     if(!trial)built=flight.geometry(phrase,snapshots,sec,localDifficulty,base.architecture);
    }
    rhythmArchitecture.push(...built.alignments.map(q=>({section:si,kind:'flight',phrase:phrase.id,...q})));
    segments.push(...built.objects);j=built.gates;
    const min=Math.min(...snapshots.map(s=>s.top)),max=Math.max(...snapshots.map(s=>s.bottom));
    flightPhrases.push({id:phrase.id,name:phrase.name,family:phrase.family,mode,geometry:phrase.geometry,section:si,start:st,end:en,gates:j,objects:segments.length,verticalRange:Math.round(max-min),saws:segments.filter(o=>o.type==='saw').length,islands:segments.filter(o=>o.side==='island').length,polygonWalls:segments.filter(o=>o.vertices).length,slopedWalls:segments.filter(o=>o.vertices&&o.vertices.some((p,i,v)=>p[0]!==v[(i+1)%v.length][0]&&p[1]!==v[(i+1)%v.length][1])).length});
   }else while(pos<en-5*T){
    const pattern=[3,5,2,4,6,3,2,5],w=Math.min(pattern[(j+si+variant)%8]*T,en-5*T-pos);
    const range=snapshots.filter(p=>p.x+32>=pos&&p.x<=pos+w);if(!range.length)break;
    const min=Math.min(...range.map(p=>p.top)),max=Math.max(...range.map(p=>p.bottom)),margin=localDifficulty<3?31:localDifficulty<6?23:localDifficulty<9?17:12;
    const top=Math.max(54,Math.floor((min-margin)/4)*4),bottom=Math.min(F,Math.ceil((max+margin)/4)*4);
    const add=(y,h,side)=>{if(h>=8)segments.push({type:"hazard",x:pos,w,h,y,side,style:base.architecture})};
    if(top-54>=42&&(j+li)%5===2){add(54,top-54-20,"top");add(top-16,16,"island")}
    else add(54,top-54,"top");
    if(F-bottom>=42&&(j+si)%5===3){add(bottom,18,"island");add(bottom+22,F-bottom-22,"bottom")}
    else add(bottom,F-bottom,"bottom");
    pos+=w+((j%4===2?2:1)*T);j++;
   }
   l.objects.push(...segments.sort((a,b)=>a.x-b.x));
   let replay={...before,path:""};for(const h of a.path){replay=advance(replay,Number(h),1);if(!replay)throw Error("flight geometry collision "+li+" "+si)}
   append(replay);flights+=j;
  }
 }
 plain(l.end);
 const route=[];for(const h of actions){const v=Number(h);if(route.at(-1)?.[0]===v)route.at(-1)[1]++;else route.push([v,1])}
 const practiceStarts={},practiceGuide=[];let elevated=0,rampContactTicks=0,flightMin=Infinity,flightMax=-Infinity;
 for(let delay=0;delay<=lag;delay++){
  const p=fresh(l);let ci=1,last=false;
  for(let i=0;i<actions.length&&!p.dead&&!p.win;i++){
   const h=i>=delay&&actions[i-delay]==="1";input(p,h);
   if(delay===0){while(ci<l.checkpoints.length&&p.x>=l.checkpoints[ci]){const {level,...state}=p;practiceStarts[l.checkpoints[ci++]]={tick:i+1,state}}
    if(["ship","wave","ufo","swing","dual","dualWave"].includes(p.mode)){flightMin=Math.min(flightMin,p.y);flightMax=Math.max(flightMax,p.y);if(i%24===0)practiceGuide.push({x:Math.round(p.x+(p.size??32)/2),y:Math.round(p.y+(p.size??32)/2),kind:"flight"})}
    else {if(p.on&&(p.gravity===-1&&['cube','robot'].includes(p.mode)?p.support>54:p.support<F))elevated++;if(p.on&&p.rampSupport)rampContactTicks++;if(h&&!last)practiceGuide.push({x:Math.round(p.x+(p.size??32)/2),y:Math.round(p.y+(p.size??32)/2),kind:"press"})}last=h;
   }
  }
  if(!p.win)throw Error(JSON.stringify({error:"full route failed",li,delay,x:p.x,y:p.y,mode:p.mode,routeLength:actions.length}));
 }
 if(!elevated&&l.sections.some(s=>['cube','robot'].includes(s.mode)))throw Error("no elevated landings "+li);
 data.push({objects:l.objects,gaps:l.gaps,route,lag,practiceStarts,practiceGuide});
 report.push({name:l.name,objects:l.objects.length,gaps:l.gaps.length,motifs,groundPhrases,flightPhrases,flightGates:flights,delayTests:lag+1,checkpoints:Object.keys(practiceStarts).length,elevatedTicks:elevated,rampContactTicks,flightRange:flights?Math.round(flightMax-flightMin):0,rhythmArchitecture});log(report.at(-1))
}
return {data,report}
}
module.exports=rebuild;
if(require.main===module){
 const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
 const root=path.join(__dirname,'..'),ctx=vm.createContext({});ctx.window=ctx;
 for(const n of ['architecture','level-layouts','campaign'])vm.runInContext(fs.readFileSync(path.join(root,'pulse-circuit',n+'.js'),'utf8'),ctx);
 const {data}=rebuild(ctx,console.log);
 fs.writeFileSync(path.join(root,'pulse-circuit','verified-layouts.js'),"/* Campaign 7: fixed vertical layouts and physics-verified input certificates. */\\n(function(root){'use strict';\\nconst verified="+JSON.stringify(data)+";\\nroot.PulseVerified={levels:verified};\\n})(typeof window==='object'?window:globalThis);\\n".replaceAll('\\\\n','\\n'));
}
