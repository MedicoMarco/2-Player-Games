/* Pulse Circuit campaign 2 - five-mode fixed-step gameplay. */
(function(root){
'use strict';
const T=32,F=372,S=32,STEP=1/240,G=2460,J=582;
const speeds=[267.904,332.352,413.248,499.2],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const palettes=[['#f6d49b','#587d9b','#dceaf0','#29465a'],['#e2b773','#44857c','#d5ede2','#305953'],['#f5c0a0','#a96d64','#f2ded0','#714b50'],['#f7d899','#787ca9','#e6e5f1','#4c526f'],['#e9c58d','#648b67','#e1ecd5','#3d6249'],['#f4c5ad','#6e879b','#dce7ed','#455b70'],['#e8c1b9','#987395','#efdee9','#694f6d'],['#f1cc86','#af7754','#f4e4ce','#74533f'],['#c2e2d9','#507c90','#d9ebeb','#375567'],['#e4c0d2','#7770a0','#e9e2ef','#50496c'],['#ffd1ac','#a35f65','#f2dadd','#70434d'],['#efcf95','#776f9e','#e5dfef','#51486b']];
const plans=[
 ['First Light','EINFACH',118,'c:intro c:terrace c:bridge c:arches c:stairs c:final'],
 ['Blue Horizon','EINFACH',122,'c:stairs s:wide s:weave c:terrace c:orb s:wide c:final'],
 ['Signal Break','NORMAL',126,'c:sync u:wide u:drift c:orb c:arches u:weave c:final'],
 ['Sunset Drive','NORMAL',130,'c:bridge r:steps r:high c:orb s:drift r:islands c:final'],
 ['Emerald Run','NORMAL+',134,'c:sync w:weave w:zig c:orb u:drift w:wide r:steps c:final'],
 ['Afterimage','SCHWER',138,'c:chain s:drift w:zig c:arches r:high u:drift c:islands c:final'],
 ['Violet Rush','SCHWER',142,'c:sync c:arches u:slalom r:high w:weave s:slalom c:orb c:final'],
 ['Solar Flare','SCHWER+',146,'r:high c:orb s:slalom c:islands w:slalom u:weave r:steps c:final'],
 ['Crystal Core','SEHR SCHWER',150,'c:chain w:slalom s:weave r:high c:bridge u:slalom w:zig c:islands c:final'],
 ['Night Shift','SEHR SCHWER',154,'s:slalom c:sync w:slalom u:slalom r:arches c:islands s:drift w:zig c:orb c:final'],
 ['Redline','EXTREM',158,'c:chain w:slalom r:high s:weave c:islands u:slalom w:slalom c:sync s:slalom c:final'],
 ['Zero Gravity','EXTREM',162,'c:orb s:slalom w:slalom u:slalom r:high c:chain w:zig s:slalom r:steps u:weave c:final']
];
const names={c:'cube',s:'ship',w:'wave',u:'ufo',r:'robot'},modeLabels={cube:'Cube',ship:'Ship',wave:'Wave',ufo:'UFO',robot:'Robot',ball:'Ball',spider:'Spider',swing:'Swing',dual:'Dual Ship',dualWave:'Dual Ship + Wave',dualCustom:'Dual Mix'},modeColors={cube:'#d8c99a',ship:'#7fa8c4',wave:'#a99cc8',ufo:'#d8a77e',robot:'#8ab299',ball:'#d6a0ad',spider:'#b9a2c9',swing:'#9abbd0',dual:'#e2b87d',dualWave:'#b5b1d5',dualCustom:'#bb9fce'};
function build(plan,index){
 const [name,tag,bpm,sequence]=plan,[color,alt,sky,ink]=palettes[index];let cursor=0,seconds=0;
 const objects=[],gaps=[],portals=[],checkpoints=[0],sections=[],difficulty=index/11;
 sequence.split(' ').forEach((phrase,j)=>{
  const [letter,kind]=phrase.split(':'),mode=names[letter],air=['ship','wave','ufo'].includes(mode);
  const tier=index===0?0:index<4?(j===3?0:1):index<8?(j%3===2?2:1):(j%3===1&&mode!=='ship'?3:2);
  const speed=speeds[tier],tiles=air?(kind==='wide'?48:54)+(index>=8?6:0):kind==='chain'||kind==='final'?56:52;
  const start=cursor,len=tiles*T,end=start+len;
  portals.push({x:start,mode,speed,speedTier:tier,reset:true,kind});
  if(j)checkpoints.push(start);sections.push({start,end,mode,kind,speed,theme:(index+j)%palettes.length});
  const add=(type,x,w,h,y=F-h,extra={})=>objects.push({type,x,w,h,y,...extra});
  const at=n=>start+n*T,spike=(n,count=1)=>{for(let k=0;k<count;k++)add('spike',at(n+k),T,30)};
  const block=(n,w,h)=>add('block',at(n),w*T,h*T),gap=(n,w)=>gaps.push({x:at(n),w:w*T}),orb=(n,above,strength=760)=>add('orb',at(n)+5,22,22,F-above-11,{strength}),pad=n=>add('pad',at(n),T,8);
  const triple=tier>=2?3:2;
  const floating=(n,w,h,above)=>add('block',at(n),w*T,h*T,F-above*T);
  const roof=(n,w,h)=>add('hazard',at(n),w*T,h,54,{side:'top'});
  if(air){
   const width=kind==='wide'?200:kind==='drift'?176:kind==='weave'?Math.round(211-difficulty*15):Math.round((mode==='ship'?182:164)-difficulty*20);
   const centers=kind==='wide'?[225,186,240,212]:kind==='drift'?[220,170,245,188,228]:kind==='weave'?[230,186,255,199,240]:mode==='ship'?[222,179,240,181,238,210]:[224,157,252,166,250,205];
   const space=(tiles-15)/(centers.length-1),variant=(index+j)%3;
   centers.forEach((cy,k)=>{const x=at(Math.round(7+k*space)),w=(kind==='slalom'?3:2)*T,top=Math.max(65,cy-width/2),bottom=Math.min(347,cy+width/2);if(variant===1&&k%2===0){add('hazard',x,w,top-54,54,{side:'top'});if(k>0)add('hazard',x+T,w,F-Math.min(F,bottom+20),Math.min(F,bottom+20),{side:'bottom'})}else if(variant===2&&k%2===1){add('hazard',x,w,F-bottom,bottom,{side:'bottom'});add('hazard',x+T,w,Math.max(0,top-70),54,{side:'top'})}else{add('hazard',x,w,top-54,54,{side:'top'});add('hazard',x,w,F-bottom,bottom,{side:'bottom'})}});
  }else if(kind==='terrace'){block(7,4,1);floating(13,3,1,2);block(19,3,1);spike(25,2);block(33,4,mode==='robot'?3:2);gap(43,3)}
  else if(kind==='arches'){roof(6,7,145);spike(9);block(19,4,1);floating(25,3,1,3);gap(34,3);roof(42,7,145);spike(45,2)}
  else if(kind==='islands'){block(7,4,1);gap(16,5);floating(17,3,1,1);block(28,4,1);orb(36,64,850);gap(38,tier>=2?6:4);spike(46,2)}
  else if(kind==='intro'){spike(8);spike(16);block(24,3,1);spike(35,2);gap(43,2)}
  else if(kind==='steps'){block(7,3,1);block(10,3,2);block(13,3,1);spike(21,2);block(29,4,mode==='robot'?3:2);gap(40,3)}
  else if(kind==='bridge'){spike(7);gap(15,3);block(23,3,1);block(26,3,2);block(29,3,1);pad(37);gap(39,tier>=2?6:4)}
  else if(kind==='orb'){spike(7);orb(15,64,850);gap(([6,7,9,10][tier]?16:17),([6,7,9,10][tier]|| (tier>=2?6:4)));block(29,3,1);orb(35,78,690);spike(38,triple)}
  else if(kind==='stairs'){block(6,3,1);block(9,3,2);block(12,3,1);spike(20,2);gap(28,3);block(36,4,1);spike(45)}
  else if(kind==='sync'){spike(7,2);spike(15);block(23,3,2);gap(32,3);spike(42,triple)}
  else if(kind==='high'){block(6,3,2);block(9,4,3);block(13,3,1);gap(22,4);orb(30,88,760);block(34,4,3);spike(45,2)}
  else if(kind==='chain'){spike(7,triple);block(16,3,1);spike(22,2);orb(30,62,740);gap(32,5);block(42,3,2);spike(50,triple)}
  else {spike(7,2);gap(16,3);pad(25);gap(27,tier>=2?5:4);block(40,3,1);spike(49,triple)}
  seconds+=len/speed;cursor=end
 });
 const end=cursor+T*6;seconds+=T*6/portals.at(-1).speed;
 return {name,tag,bpm,color,alt,sky,ink,speed:portals[0].speed,beat:portals[0].speed*60/bpm,objects:objects.sort((a,b)=>a.x-b.x),gaps:gaps.sort((a,b)=>a.x-b.x),portals,sections,checkpoints,end,seconds,rev:2}
}
const individualModes=['cube','ship','wave','ufo','robot','ball','spider','swing'];
const groundModes=['cube','robot','ball','spider'];
function bodyMode(p){return p.primaryMode??(p.dual?'ship':p.mode)}
function startCustomDual(p,portal){
 const modes=portal.dualModes;
 if(!Array.isArray(modes)||modes.length!==2||!modes.every(m=>individualModes.includes(m)))throw Error('Invalid dual pair');
 const [a,b]=modes,ag=groundModes.includes(a),bg=groundModes.includes(b);
 const init=(mode,y,gravity,on)=>({y,vy:0,rot:0,on,support:on?(gravity===-1?54:F):null,gravity,air:0,boost:0,buffer:0,rampSupport:false});
 const first=init(a,ag?F-S:106,1,ag),second=init(b,bg?(ag?54:F-S):ag?106:250,bg&&ag?-1:1,bg);
 Object.assign(p,first);p.primaryMode=a;
 const {level,primaryMode,dual,...snapshot}=p;
 p.dual={...snapshot,...second,mode:b,objectStart:0,pad:-1,orb:-1};
}
function setSize(p,portal){
 if(!['cube','robot','ship','wave'].includes(bodyMode(p)))return;
 if(portal.size!==20&&portal.size!==32)return;
 const old=p.size??S,next=portal.size;if(old===next)return;
 if(p.on&&p.support!==null)p.y=p.gravity===-1?p.support:p.support-next;
 else if(p.y<=54+.05&&['ship','wave'].includes(bodyMode(p)))p.y=54;
 else p.y+=(old-next)/2;
 p.size=next;
}
function setGravity(p,portal){if(['cube','robot'].includes(bodyMode(p))&&(portal.gravity===1||portal.gravity===-1)&&(p.gravity||1)!==portal.gravity){p.gravity=portal.gravity;delete p.dash;p.on=false;p.support=null;p.rampSupport=false;p.boost=0;p.buffer=0}}
function enter(p,portal){const changed=p.mode!==portal.mode;p.mode=portal.mode;p.speed=portal.speed;if(!changed&&!portal.reset){setSize(p,portal);setGravity(p,portal);return;}delete p.primaryMode;delete p.gridRampSupport;delete p.size;delete p.dash;p.rot=0;const fly=['ship','wave','ufo','swing','dual','dualWave'].includes(p.mode);p.y=fly?194:F-S;p.vy=0;p.on=!fly;p.support=fly?null:F;p.air=0;p.boost=0;p.buffer=0;p.rampSupport=false;if(p.mode==='ball'||p.mode==='spider'||p.mode==='swing')p.gravity=1;else delete p.gravity;delete p.dual;if(p.mode==='dualCustom'){startCustomDual(p,portal)}else if(p.mode==='dual'||p.mode==='dualWave'){p.y=106;const {level,...state}=p;p.dual={...state,mode:p.mode==='dualWave'?'wave':'ship',y:250,objectStart:0}}setSize(p,portal);setGravity(p,portal)}
// A vertical portal preserves horizontal progress and gravity, but resets
// vertical momentum. Its destination is a body center, independent of size.
function teleportTo(p,target){
 if(!Number.isFinite(target)||target<54||target>F){p.dead=true;return}
 const size=p.size??S,y=clamp(target-size/2,54,F-size),delta=y-p.y;
 const relocate=(body,top)=>{const s=body.size??S;return {...body,y:top,vy:0,on:false,support:null,rampSupport:false,boost:0,buffer:0,air:0,dash:undefined,dead:body.dead||top<54||top+s>F}};
 const second=p.dual;
 Object.assign(p,relocate(p,y));
 if(second){p.dual=relocate(second,second.y+delta);p.dead=p.dead||p.dual.dead}
}
function fresh(level,x=0){
 // Practice starts use the actual state of the verified full run.
 const checkpoint=x>0&&level.practiceStarts?.[x];if(checkpoint)return {...checkpoint.state,level,dead:false,win:false};
 const p={x,y:F-S,vy:0,on:true,rot:0,dead:false,win:false,pad:-1,orb:-1,buffer:0,level,support:F,air:0,boost:0,held:false,mode:'cube',speed:level.speed,portalIndex:0,musicTime:0};while(p.portalIndex<(level.portals||[]).length&&level.portals[p.portalIndex].x<=x){const portal=level.portals[p.portalIndex++];enter(p,portal);if(portal.x===x&&portal.teleportY!==undefined)teleportTo(p,portal.teleportY)}p.musicTime=(level.sections||[]).reduce((t,q)=>t+Math.max(0,Math.min(x,q.end)-q.start)/q.speed,0);return p}
// SAT triangle/rectangle collision for freely oriented editor spikes.
function gridSpikeHit(o,left,right,top,bottom){
 const {x,y,w,h}=o,pts=o.direction==='down'?[[x,y],[x+w,y],[x+w/2,y+h]]:o.direction==='left'?[[x+w,y],[x+w,y+h],[x,y+h/2]]:o.direction==='right'?[[x,y],[x,y+h],[x+w,y+h/2]]:[[x,y+h],[x+w,y+h],[x+w/2,y]];
 const rect=[[left,top],[right,top],[right,bottom],[left,bottom]],axes=[[1,0],[0,1]];
 for(let i=0;i<3;i++){const a=pts[i],b=pts[(i+1)%3];axes.push([a[1]-b[1],b[0]-a[0]])}
 return axes.every(([ax,ay])=>{const a=pts.map(([xx,yy])=>xx*ax+yy*ay),b=rect.map(([xx,yy])=>xx*ax+yy*ay);return Math.max(...a)>Math.min(...b)&&Math.max(...b)>Math.min(...a)})
}
// Swept separating-axis test for a convex polygon and a translating player AABB.
// Vertices are local to the object's bounding rectangle. Strict contact alone is safe.
function polygonHit(o,left,right,top,bottom,dx=0,dy=0){
 const pts=o.vertices.map(([x,y])=>[o.x+x,o.y+y]),axes=[[1,0],[0,1]];
 for(let i=0;i<pts.length;i++){
  const a=pts[i],b=pts[(i+1)%pts.length],ax=a[1]-b[1],ay=b[0]-a[0],len=Math.hypot(ax,ay);
  if(len>1e-8)axes.push([ax/len,ay/len]);
 }
 let enter=0,exit=1;
 for(const [ax,ay] of axes){
  let lo=Infinity,hi=-Infinity;
  for(const [x,y] of pts){const q=x*ax+y*ay;lo=Math.min(lo,q);hi=Math.max(hi,q)}
  const rlo=(ax>=0?left:right)*ax+(ay>=0?top:bottom)*ay,rhi=(ax>=0?right:left)*ax+(ay>=0?bottom:top)*ay;
  const v=dx*ax+dy*ay,startLo=rlo-v,startHi=rhi-v;
  if(Math.abs(v)<1e-10){if(startHi<=lo+1e-7||startLo>=hi-1e-7)return false;continue}
  const a=(lo+1e-7-startHi)/v,b=(hi-1e-7-startLo)/v;
  enter=Math.max(enter,Math.min(a,b));exit=Math.min(exit,Math.max(a,b));
  if(enter>=exit)return false;
 }
 return enter<exit;
}

// Physics use a stable, mode-specific body, not the transparent corners of the rotating sprite.
// Highest point under the actual collision footprint, independent of sprite tilt.
function rampSurface(o,left,right){
 const a=Math.max(left,o.x),b=Math.min(right,o.x+o.w);
 if(b<=a)return null;
 const at=x=>o.y+o.riseLeft+(o.riseRight-o.riseLeft)*(x-o.x)/o.w;
 return o.ceilingRamp?o.y:Math.min(at(a),at(b));
}
function rampCeiling(o,left,right){
 const a=Math.max(left,o.x),b=Math.min(right,o.x+o.w);if(b<=a)return null;
 if(!o.ceilingRamp)return o.y+o.h;
 const at=x=>o.y+o.riseLeft+(o.riseRight-o.riseLeft)*(x-o.x)/o.w;
 return Math.max(at(a),at(b));
}
function rampAngle(o){return Math.atan2(o.riseRight-o.riseLeft,o.w)}

const flightBody={ship:[5,8],wave:[7,9],ufo:[4,5],swing:[5,7]};
function step(p,held,dt=STEP){
 if(p.dead||p.win)return p;
 const l=p.level,edge=held&&!p.held||p.buffer>0;p.buffer=Math.max(0,p.buffer-dt);p.held=!!held;const oldX=p.x;p.x+=p.speed*dt;p.musicTime+=dt;
 let teleported=false;
 while(p.portalIndex<(l.portals||[]).length&&l.portals[p.portalIndex].x<=p.x){const portal=l.portals[p.portalIndex++];enter(p,portal);if(portal.teleportY!==undefined){teleportTo(p,portal.teleportY);teleported=true}}
 if(p.dead)return p;
 const second=p.dual??null;
 stepBody(p,held,dt,edge,oldX,teleported);
 if(second){
  const q={...second,level:l,x:p.x,speed:p.speed,musicTime:p.musicTime,portalIndex:p.portalIndex};
  const secondEdge=held&&!q.held||q.buffer>0;q.held=!!held;q.buffer=Math.max(0,q.buffer-dt);
  stepBody(q,held,dt,secondEdge,oldX,teleported);
  const {level:ignored,...snapshot}=q;p.dual=snapshot;
  p.dead=p.dead||q.dead;p.win=!p.dead&&p.win&&q.win;
 }
 return p;
}
// Find the first reachable solid surface in the direction of a vertical teleport.
function oppositeSurface(l,first,left,right,center,top,bottom,up,pairs=[]){
 let target=up?54:(l.gaps.some(g=>center>=g.x&&center<g.x+g.w)?Infinity:F);
 for(let i=first;i<l.objects.length;i++){
  const o=l.objects[i];if(o.x>=right)break;
  if(o.x+o.w<=left||!['block','ramp'].includes(o.type))continue;
  const face=up?(o.type==='ramp'?rampCeiling(o,left,right):o.y+o.h):o.type==='ramp'?rampSurface(o,left,right):o.y;
  if(face===null)continue;
  if(up&&face<=top+.05)target=Math.max(target,face);
  else if(!up&&face>=bottom-.05)target=Math.min(target,face);
 }
 for(const {next:o} of pairs){const face=up?o.y+o.h:o.y;if(up&&face<=top+.05)target=Math.max(target,face);else if(!up&&face>=bottom-.05)target=Math.min(target,face)}
 return target;
}
// Motion is a pure function of the level clock. Never mutate the authored object.
// Visual-only trigger tracks, reconstructed from the level clock.
function visualState(o,time,level,baseColor='#ffffff'){
 const defaults={rotation:0,scale:1,opacity:1,color:baseColor};
 const group=o.physicalGroup??o.visualGroup,physical=o.physicalGroup!==undefined;
 if(group===undefined||(!physical&&o.type!=='deco'))return defaults;
 const hex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
 const rgb=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16));
 defaults.color=hex(baseColor)?baseColor:'#ffffff';
 const track=(level.visualTriggers??[]).filter(q=>q.group===group&&Number.isFinite(q.time)&&q.time<=time).sort((a,b)=>a.time-b.time);
 const mix=(a,b,u)=>u<=0?a:u>=1?b:typeof a==='number'?a+(b-a)*u:'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*u).toString(16).padStart(2,'0')).join('');
 const channels={};
 const value=(key,at)=>{const a=channels[key];if(!a)return defaults[key];let u=a.duration?clamp((at-a.time)/a.duration,0,1):1;if(a.ease!=='linear')u=u*u*(3-2*u);return mix(a.from,a.to,u)};
 for(const q of track){
  const key=q.property;
  if(!Object.hasOwn(defaults,key)||physical&&!['rotation','scale'].includes(key))continue;
  const v=q.value,duration=q.duration??0;
  if(!Number.isFinite(duration)||duration<0||duration>60)continue;
  if(key==='color'?!hex(v):!Number.isFinite(v)||key==='scale'&&(v<.25||v>3)||key==='opacity'&&(v<0||v>1)||key==='rotation'&&Math.abs(v)>36000)continue;
  channels[key]={from:value(key,q.time),to:v,time:q.time,duration,ease:q.ease};
 }
 return Object.fromEntries(Object.keys(defaults).map(key=>[key,value(key,time)]));
}
function motionPosition(o,time,level=null){
 const m=o.motion;if(!m)return o;
 const trigger=m.group===undefined?null:(level?.motionTriggers??[]).filter(q=>q.group===m.group&&Number.isFinite(q.time)).reduce((a,q)=>Math.min(a,q.time),Infinity);
 if(trigger===Infinity)return o;
 const start=(trigger??0)+(m.startTime??0),elapsed=Math.max(0,time-start),period=m.period??2;
 if(!Number.isFinite(period)||period<.5||period>60||!Number.isFinite(m.dx??0)||!Number.isFinite(m.dy??0)||Math.abs(m.dx??0)>256||Math.abs(m.dy??0)>256||!Number.isFinite(m.startTime??0)||!Number.isFinite(m.phase??0))throw Error('Invalid motion');
 const phase=time<start?0:elapsed/period+(m.phase??0);
 const unit=m.once?clamp(phase,0,1):1-Math.abs(2*((phase%1+1)%1)-1);
 const u=m.ease==='linear'?unit:.5-.5*Math.cos(Math.PI*unit);
 return {...o,x:o.x+(m.dx??0)*u,y:o.y+(m.dy??0)*u};
}
// Relative sweep of a circle against the player's rectangle (rounded corners).
function sweptCircle(ax,ay,bx,by,left,right,top,bottom,r){
 const dx=bx-ax,dy=by-ay;
 function strip(l,h,t,b){
  let lo=0,hi=1;
  for(const [a,v,min,max] of [[ax,dx,l,h],[ay,dy,t,b]]){
   if(Math.abs(v)<1e-10){if(a<=min||a>=max)return false;continue}
   const x=(min-a)/v,y=(max-a)/v;lo=Math.max(lo,Math.min(x,y));hi=Math.min(hi,Math.max(x,y));if(lo>=hi)return false;
  }
  return lo<hi;
 }
 if(strip(left-r,right+r,top,bottom)||strip(left,right,top-r,bottom+r))return true;
 const len=dx*dx+dy*dy;
 for(const x of [left,right])for(const y of [top,bottom]){
  const u=len?clamp(((x-ax)*dx+(y-ay)*dy)/len,0,1):0;
  if((ax+u*dx-x)**2+(ay+u*dy-y)**2<r*r)return true;
 }
 return false;
}
function movingHit(o,old,next,left,right,top,bottom,dx,dy,teleported){
 // For teleports only the destination matters, not the intervening space.
 const rx=teleported?0:dx-(next.x-old.x),ry=teleported?0:dy-(next.y-old.y);
 if(o.type==='saw'){
  const x=next.x+next.w/2,y=next.y+next.h/2;
  return sweptCircle(x+rx,y+ry,x,y,left,right,top,bottom,Math.max(1,next.w/2-2));
 }
 if(o.type==='hazard'){
  const poly={...next,vertices:next.vertices??[[0,0],[next.w,0],[next.w,next.h],[0,next.h]]};
  return polygonHit(poly,left,right,top,bottom,rx,ry);
 }
 if(o.type==='spike'){
  const w=next.w,h=next.h,vertices=o.direction==='down'?[[0,0],[w,0],[w/2,h]]:o.direction==='left'?[[w,0],[w,h],[0,h/2]]:o.direction==='right'?[[0,0],[0,h],[w,h/2]]:[[0,h],[w,h],[w/2,0]];
  return polygonHit({...next,vertices},left,right,top,bottom,rx,ry);
 }
 return false;
}
// Physical transforms share the trigger clock with rendering. Only convex
// hazards are transformed; solid floors and platforms retain their contacts.
function physicalVertices(o){
 if(o.vertices)return o.vertices;
 const w=o.w,h=o.h;
 if(o.type==='spike')return o.direction==='down'?[[0,0],[w,0],[w/2,h]]:o.direction==='left'?[[w,0],[w,h],[0,h/2]]:o.direction==='right'?[[0,0],[0,h],[w,h/2]]:[[0,h],[w,h],[w/2,0]];
 return [[0,0],[w,0],[w,h],[0,h]];
}
function physicalPose(o,time,level){
 const p=motionPosition(o,time,level),v=visualState(o,time,level);
 const cx=p.x+p.w/2,cy=p.y+p.h/2,angle=v.rotation*Math.PI/180,cs=Math.cos(angle),sn=Math.sin(angle);
 if(o.type==='saw')return {...p,x:cx-p.w*v.scale/2,y:cy-p.h*v.scale/2,w:p.w*v.scale,h:p.h*v.scale,angle,collisionRadius:Math.max(1,o.w/2-2)*v.scale,cx,cy,scale:v.scale};
 const pts=physicalVertices(o).map(([x,y])=>{x=(x-o.w/2)*v.scale;y=(y-o.h/2)*v.scale;return [cx+x*cs-y*sn,cy+x*sn+y*cs]});
 const x=Math.min(...pts.map(p=>p[0])),y=Math.min(...pts.map(p=>p[1])),w=Math.max(...pts.map(p=>p[0]))-x,h=Math.max(...pts.map(p=>p[1]))-y;
 return {...p,type:'hazard',x,y,w,h,vertices:pts.map(p=>[p[0]-x,p[1]-y]),cx,cy,angle,scale:v.scale};
}
function physicalHit(o,time,dt,level,left,right,top,bottom,dx,dy,teleported){
 const hit=(p,l,r,t,b,pad=0)=>p.type==='saw'?sweptCircle(p.cx,p.cy,p.cx,p.cy,l-pad,r+pad,t-pad,b+pad,p.collisionRadius):polygonHit(p,l-pad,r+pad,t-pad,b+pad);
 const end=physicalPose(o,time,level);
 if(hit(end,left,right,top,bottom))return true;
 if(teleported||dt<=0)return false;
 const start=time-dt,radius=Math.hypot(o.w,o.h)/2;
 // Split at trigger boundaries, testing both sides of instantaneous changes.
 const cuts=[start,...new Set((level.visualTriggers??[]).filter(q=>q.group===o.physicalGroup&&['rotation','scale'].includes(q.property)&&q.time>start&&q.time<time).map(q=>q.time)),time].sort((a,b)=>a-b);
 const check=(p,t,pad=0)=>{const u=(time-t)/dt;return hit(p,left-dx*u,right-dx*u,top-dy*u,bottom-dy*u,pad)};
 const speed=o.motion?Math.hypot(o.motion.dx??0,o.motion.dy??0)*Math.PI/(o.motion.period??2):0;
 for(let i=1;i<cuts.length;i++){
  const a=cuts[i-1],b=cuts[i],duration=b-a;
  const first=physicalPose(o,a,level),last=physicalPose(o,Math.max(a,b-1e-10),level);
  if(check(first,a)||check(last,b))return true;
  // Within a trigger interval, each transform channel is monotonic. The
  // maximum angular/scale variation and translation speed bound the swept
  // shape; adapt subdivision to keep conservative padding below ~1 px.
  const bound=speed*duration+radius*(Math.abs(last.scale-first.scale)+Math.max(first.scale,last.scale)*Math.abs(last.angle-first.angle))+Math.hypot(dx,dy)*duration/dt;
  const steps=Math.max(1,Math.min(4096,Math.ceil(bound*3)));
  for(let j=0;j<steps;j++){
   const ta=a+duration*j/steps,tb=a+duration*(j+1)/steps,mid=(ta+tb)/2;
   const pa=physicalPose(o,ta,level),pb=physicalPose(o,Math.max(ta,tb-1e-10),level),pm=physicalPose(o,mid,level);
   const pad=(speed+Math.hypot(dx,dy)/dt)*(tb-ta)/2+radius*(Math.abs(pb.scale-pa.scale)+Math.max(pa.scale,pb.scale)*Math.abs(pb.angle-pa.angle));
   if(check(pm,mid,pad))return true;
  }
 }
 return false;
}
// Moving solid platforms intentionally travel vertically: horizontal progress
// remains controlled by the active speed portal, never by a platform.
function platformPairs(level,time,dt,left,right){
 const out=[];
 for(const o of level.movingPlatforms??[]){
  if(o.motion?.dx)throw Error('Moving platforms require vertical motion');
  if(o.x>=right||o.x+o.w<=left)continue;
  const old=motionPosition(o,time-dt,level),next=motionPosition(o,time,level);
  if(next.y<54||next.y+next.h>F)throw Error('Moving platform outside playfield');
  out.push({old,next});
 }
 return out;
}
function platformFace(pairs,oldFace,newFace,up,following){
 let best=up?-Infinity:Infinity;
 for(const {old,next} of pairs){
  const a=old.y+(up?old.h:0),b=next.y+(up?next.h:0);
  const crossed=up?oldFace>=a-.05&&newFace<=b+.001:oldFace<=a+.05&&newFace>=b-.001;
  const carried=following&&Math.abs(oldFace-a)<.06;
  if(crossed||carried)best=up?Math.max(best,b):Math.min(best,b);
 }
 return best;
}
function stepBody(p,held,dt,edge,oldX,portalTeleport=false){
 const S=p.size??32,scale=S/32,jumpScale=S===20?.9:1;
 const l=p.level,mode=bodyMode(p),spider=mode==='spider',ball=mode==='ball'||spider,swing=mode==='swing',groundMode=mode==='cube'||mode==='robot',fly=ball||swing||['ship','wave','ufo'].includes(mode),oldTop=p.y,oldBottom=p.y+S,inset=(flightBody[mode]||[4,5]).map(v=>v*scale),left=p.x+inset[0],right=p.x+S-inset[0],center=p.x+S/2;let orbUsed=false,teleported=portalTeleport,inverted=groundMode&&p.gravity===-1;
 const pairs=platformPairs(l,p.musicTime,dt,left,right),wasOn=p.on;
 // Skip objects beyond the player's collision and activation radius.
 let first=p.objectStart||0;while(first<l.objects.length&&l.objects[first].x+l.objects[first].w<p.x-72)first++;p.objectStart=first;
 if(p.dash>0&&!held)delete p.dash;
 if(!teleported&&!p.dash&&edge&&mode!=='wave'&&mode!=='ship')for(let i=first;i<l.objects.length;i++){const o=l.objects[i];if(o.x>p.x+70)break;if(o.type!=='orb'||i<=p.orb||(['gravity','dash','gravityDash','teleport'].includes(o.effect)&&!groundMode))continue;if(Math.hypot(center-o.x-o.w/2,p.y+S/2-o.y-o.h/2)<(S===20?43:49)){if(o.effect==='dash'||o.effect==='gravityDash'){if(o.effect==='gravityDash'){p.gravity=-(p.gravity||1);inverted=p.gravity===-1}p.dash=.65;p.vy=0;p.support=null;p.rampSupport=false}else if(o.effect==='teleport'){const up=!inverted,target=oppositeSurface(l,first,left,right,center,oldTop,oldBottom,up,pairs);if(!Number.isFinite(target)){p.dead=true;return p}p.gravity=up?-1:1;inverted=up;p.y=up?target:target-S;p.vy=0;p.support=target;p.rampSupport=false;p.rot=up?Math.PI:0;p.air=0;teleported=true}else if(o.effect==='gravity'){p.gravity=-(p.gravity||1);inverted=p.gravity===-1;p.vy=p.gravity*(o.strength??180)}else p.vy=(o.effect==='reverse'?1:-1)*o.strength*((ball||swing||inverted)?(p.gravity||1):1);p.orb=i;p.on=teleported;p.buffer=0;p.boost=0;orbUsed=true;break}}
 if(teleported){/* Target contact is resolved above; collision checks still run below. */}
 else if(p.dash>0){p.dash=Math.max(0,p.dash-dt);if(p.dash<1e-8)delete p.dash;p.vy=0;p.on=false;p.support=null;p.rampSupport=false;p.rot=0;p.buffer=0}
 else if(mode==='ship'){p.vy=clamp(p.vy+(held?-850:850)*dt,-290,290);p.y+=p.vy*dt;p.rot=clamp(p.vy/420,-.68,.68);p.on=false}
 else if(mode==='wave'){p.vy=(held?-1:1)*p.speed*(S===20?1.12:.85);p.y+=p.vy*dt;p.rot=held?-.65:.65;p.on=false}
 else if(mode==='ufo'){if(edge&&!orbUsed){p.vy=-315;p.buffer=0}p.y+=p.vy*dt+440*dt*dt;p.vy=Math.min(360,p.vy+880*dt);p.rot=clamp(p.vy/500,-.4,.4);p.on=false}
 else if(swing){
  p.gravity=p.gravity||1;
  if(edge&&!orbUsed){p.gravity=-p.gravity;p.buffer=0}
  const gravity=1150*p.gravity;p.y+=p.vy*dt+.5*gravity*dt*dt;p.vy=clamp(p.vy+gravity*dt,-310,310);p.rot=clamp(p.vy/440,-.7,.7);p.on=false;
 }
 else if(ball){
  p.gravity=p.gravity||1;
  if(edge&&p.on&&!orbUsed){p.gravity=-p.gravity;p.vy=0;p.on=false;p.buffer=0;
   if(spider){
    const up=p.gravity<0,target=oppositeSurface(l,first,left,right,center,oldTop,oldBottom,up,pairs);
    if(!Number.isFinite(target)){p.dead=true;return p}
    p.y=up?target:target-S;p.vy=0;p.on=true;p.support=target;p.rot=up?Math.PI:0;teleported=true;
   }
  }
  if(!teleported){const gravity=G*p.gravity;p.y+=p.vy*dt+.5*gravity*dt*dt;p.vy=clamp(p.vy+gravity*dt,-1050,1050);if(!spider)p.rot+=p.gravity*p.speed*dt/16;p.on=false;}
 }
 else if(inverted){
  if((held||edge)&&p.on&&!orbUsed){p.vy=(mode==='robot'?510:J)*jumpScale;p.on=false;p.buffer=0;p.air=0;p.boost=mode==='robot'?.16:0}
  let gravity=-G;if(mode==='robot'&&p.boost>0){if(held){gravity=1180;p.boost=Math.max(0,p.boost-dt)}else p.boost=0}
  p.y+=p.vy*dt+.5*gravity*dt*dt;p.vy=Math.max(-1050,p.vy+gravity*dt);
  let surface=-Infinity,ramp=null;const following=p.on&&!orbUsed,reach=(p.x-oldX)*1.01+.06;
  if(p.vy<=0&&((oldTop>=54-.05&&p.y<=54+.001)||(following&&p.gridRampSupport&&Math.abs(oldTop-54)<=reach)))surface=54;
  for(let i=first;i<l.objects.length;i++){
   const o=l.objects[i];if(o.x+o.w<=left)continue;if(o.x>=right)break;if(!['block','ramp'].includes(o.type)||p.vy>0)continue;
   const y=o.type==='ramp'?rampCeiling(o,left,right):o.y+o.h;
   if(y!==null&&y>surface&&((oldTop>=y-.05&&p.y<=y+.001)||(following&&(o.ceilingRamp||p.gridRampSupport)&&Math.abs(oldTop-y)<=reach))){surface=y;ramp=o.ceilingRamp?o:null}
  }
  const movingCeiling=platformFace(pairs,oldTop,p.y,true,wasOn&&!held&&!edge&&!orbUsed&&p.vy<=0);if(movingCeiling>surface){surface=movingCeiling;ramp=null}
  p.on=Number.isFinite(surface);p.support=p.on?surface:null;p.rampSupport=!!ramp;if(ramp)p.gridRampSupport=true;else delete p.gridRampSupport;
  if(p.on){p.y=surface;p.vy=0;p.boost=0;p.rot=ramp?rampAngle(ramp)+Math.PI:Math.round(p.rot/(Math.PI/2))*Math.PI/2;p.air=0}else{p.air+=dt;p.rot-=Math.PI/(2*(2*J/G))*dt}
 }
 else{
  if((held||edge)&&p.on&&!orbUsed){p.vy=(mode==='robot'?-510:-J)*jumpScale;p.on=false;p.buffer=0;p.air=0;p.boost=mode==='robot'?.16:0}
  const following=p.on&&!orbUsed;
  let gravity=G;if(mode==='robot'&&p.boost>0){if(held){gravity=-1180;p.boost=Math.max(0,p.boost-dt)}else p.boost=0}
  p.y+=p.vy*dt+.5*gravity*dt*dt;p.vy=Math.min(1050,p.vy+gravity*dt);
  let surface=Infinity,ramp=null;const reach=(p.x-oldX)*(p.gridRampSupport?1.01:.76)+.06;const floorExists=!l.gaps.some(g=>center>=g.x&&center<g.x+g.w);
  if(floorExists&&p.vy>=0&&((oldBottom<=F+.05&&p.y+S>=F-.001)||(following&&p.rampSupport&&Math.abs(oldBottom-F)<=reach)))surface=F;
  for(let i=first;i<l.objects.length;i++){const o=l.objects[i];if(o.x+o.w<left)continue;if(o.x>right)break;if(o.type==='block'&&right>o.x&&left<o.x+o.w&&p.vy>=0&&((oldBottom<=o.y+.05&&p.y+S>=o.y-.001)||(following&&p.rampSupport&&Math.abs(oldBottom-o.y)<=reach))&&o.y<surface){surface=o.y;ramp=null}
   if(o.type==='ramp'&&p.vy>=0){
    const y=rampSurface(o,left,right),prev=rampSurface(o,left-(p.x-oldX),right-(p.x-oldX));
    if(y!==null&&y<surface&&((following&&Math.abs(oldBottom-y)<=(o.gridRamp?(p.x-oldX)*1.01+.06:reach))||(oldBottom<=(prev??y)+.05&&p.y+S>=y-.001))){surface=y;ramp=o}
   }}
  const movingFloor=platformFace(pairs,oldBottom,p.y+S,false,following&&p.vy>=0);
  if(movingFloor<surface){surface=movingFloor;ramp=null}
  p.rampSupport=!!ramp;if(ramp?.gridRamp)p.gridRampSupport=true;else delete p.gridRampSupport;p.on=Number.isFinite(surface);p.support=p.on?surface:null;if(p.on){p.y=surface-S;p.vy=0;p.boost=0;p.rot=ramp?rampAngle(ramp):Math.round(p.rot/(Math.PI/2))*Math.PI/2;p.air=0}else{p.air+=dt;p.rot+=Math.PI/(2*(2*J/G))*dt}
 }
 if(fly&&!teleported){
  // Floor and ceiling are surfaces, not hazards. Stop velocity into a
  // surface but preserve the ability to lift off on the very next tick.
  let floor=Infinity,ceiling=-Infinity;
  const floorExists=!l.gaps.some(g=>center>=g.x&&center<g.x+g.w);
  if(floorExists&&p.vy>=0&&oldBottom<=F+.05&&p.y+S>=F-.001)floor=F;
  if(p.vy<=0&&oldTop>=54-.05&&p.y<=54+.001)ceiling=54;
  for(let i=first;i<l.objects.length;i++){
   const o=l.objects[i];if(o.x+o.w<=left)continue;if(o.x>=right)break;
   if(o.type==='ramp'){const y=rampSurface(o,left,right),prev=rampSurface(o,left-(p.x-oldX),right-(p.x-oldX)),cy=rampCeiling(o,left,right),reach=(p.x-oldX)*1.01+.06;if(y!==null&&p.vy>=0&&((oldBottom<=(prev??y)+.05&&p.y+S>=y-.001)||(o.gridRamp&&wasOn&&!orbUsed&&!(ball&&edge)&&Math.abs(oldBottom-y)<=reach)))floor=Math.min(floor,y);if(cy!==null&&p.vy<=0&&((oldTop>=cy-.05&&p.y<=cy+.001)||(o.ceilingRamp&&wasOn&&!orbUsed&&!(ball&&edge)&&Math.abs(oldTop-cy)<=reach)))ceiling=Math.max(ceiling,cy);continue}
   if(o.type!=='block')continue;
   if(p.vy>=0&&oldBottom<=o.y+.05&&p.y+S>=o.y-.001)floor=Math.min(floor,o.y);
   if(p.vy<=0&&oldTop>=o.y+o.h-.05&&p.y<=o.y+o.h+.001)ceiling=Math.max(ceiling,o.y+o.h);
  }
  floor=Math.min(floor,platformFace(pairs,oldBottom,p.y+S,false,wasOn&&p.vy>=0&&!(ball&&edge)&&!orbUsed));
  ceiling=Math.max(ceiling,platformFace(pairs,oldTop,p.y,true,wasOn&&p.vy<=0&&!(ball&&edge)&&!orbUsed));
  if(ball){
   p.on=p.gravity>0?Number.isFinite(floor):Number.isFinite(ceiling);p.support=p.on?(p.gravity>0?floor:ceiling):null;
   if(Number.isFinite(floor)){p.y=floor-S;p.vy=0}else if(Number.isFinite(ceiling)){p.y=ceiling;p.vy=0}
  }else{
   p.on=Number.isFinite(floor);p.support=p.on?floor:null;
   if(p.on){p.y=floor-S;p.vy=0;if(mode!=='wave')p.rot=0}
   else if(Number.isFinite(ceiling)){p.y=ceiling;p.vy=0;if(mode!=='wave')p.rot=0}
  }
 }
 for(let i=first;i<l.objects.length;i++){
  const o=l.objects[i];if(o.x+o.w<left-(p.x-oldX))continue;if(o.x>right)break;
  if(o.type==='ramp'){if(polygonHit(o,left,right,p.y+(fly?inset[1]:2),p.y+S-(fly?inset[1]:.5)))p.dead=true;continue}
  if(o.type==='hazard'&&o.vertices){if(polygonHit(o,left,right,p.y+inset[1],p.y+S-inset[1],teleported?0:p.x-oldX,teleported?0:p.y-oldTop))p.dead=true;continue}
  if(right<=o.x||left>=o.x+o.w||o.type==='orb')continue;
  if(o.type==='pad'){const ceiling=o.mount==='ceiling',eligible=ceiling?groundMode&&inverted:!inverted&&(!fly||ball&&p.gravity>0),contact=ceiling?Math.abs(p.support-o.y)<.1:o.grid?Math.abs(p.support-(o.y+o.h))<.1:p.support===F;if(eligible&&p.on&&contact&&p.pad!==i&&(o.effect!=='gravity'||groundMode)){if(o.effect==='gravity'){p.gravity=-(p.gravity||1);p.vy=p.gravity*(o.strength??180);p.support=null;p.rampSupport=false;p.boost=0}else p.vy=(ceiling?1:-1)*(o.strength||850);p.on=false;p.pad=i;p.air=0;p.buffer=0}}
  else if(o.type==='block'||o.type==='hazard'){if(p.y+S-(fly?inset[1]:0)>o.y+.5&&p.y+(fly?inset[1]:2)<o.y+o.h-.5)p.dead=true}
  else if(o.type==='saw'){const xx=clamp(o.x+o.w/2,left+1,right-1),yy=clamp(o.y+o.h/2,p.y+inset[1],p.y+S-inset[1]);if(Math.hypot(xx-o.x-o.w/2,yy-o.y-o.h/2)<o.w/2-2)p.dead=true}
  else if(o.type==='spike'&&o.direction){if(gridSpikeHit(o,left+1,right-1,p.y+inset[1],p.y+S-inset[1]))p.dead=true}
  else if(o.type==='spike'){const lo=Math.max(left+1,o.x+2),hi=Math.min(right-1,o.x+o.w-2);if(lo<hi){const q=clamp(o.x+o.w/2,lo,hi),tip=o.y+Math.abs(q-o.x-o.w/2)*o.h/(o.w/2);if(p.y+S-inset[1]>tip+3&&p.y+inset[1]<o.y+o.h-2)p.dead=true}}
 }
 // Solid moving platform sides and crushing contacts remain lethal.
 for(const {next:o} of pairs)if(p.y+S-(fly?inset[1]:0)>o.y+.5&&p.y+(fly?inset[1]:2)<o.y+o.h-.5){p.dead=true;break}
 if(pairs.length&&(p.y<54-.05||p.y+S>F+.05))p.dead=true;
 // Physical transforms are checked independently from static geometry.
 for(const o of l.physicalHazards??[]){
  const radius=3*Math.hypot(o.w,o.h)/2,cx=o.x+o.w/2,dx=o.motion?.dx??0;
  if(cx+Math.max(0,dx)+radius<left-(p.x-oldX)||cx+Math.min(0,dx)-radius>right)continue;
  if(physicalHit(o,p.musicTime,dt,l,left,right,p.y+inset[1],p.y+S-inset[1],p.x-oldX,p.y-oldTop,teleported)){p.dead=true;break}
 }
 // Moving hazards are independent from the sorted static collision index.
 for(const o of l.movingHazards??[]){
  const dx=o.motion?.dx??0;if(o.x+Math.max(0,dx)+o.w<oldX-32||o.x+Math.min(0,dx)>right+32)continue;
  const next=motionPosition(o,p.musicTime,l),old=motionPosition(o,p.musicTime-dt,l);
  if(movingHit(o,old,next,left,right,p.y+inset[1],p.y+S-inset[1],p.x-oldX,p.y-oldTop,teleported)){p.dead=true;break}
 }
 if(inverted){if(p.y<54-.05||p.y>480+S)p.dead=true}else if(fly){if(p.y<54-.05||p.y+S>F+.05)p.dead=true}else if(p.y>480+S||p.y<-260)p.dead=true;
 if(!p.dead&&p.x>=l.end)p.win=true;return p
}
const LEGACY_LEVELS=(root.PulseLayouts?plans.map((p,i)=>root.PulseLayouts.build(i,p,palettes,speeds)):plans.map(build)).map((l,i)=>{const v=root.PulseVerified?.levels[i];if(!v)return l;return {...l,objects:v.objects,gaps:v.gaps,practiceStarts:v.practiceStarts,practiceGuide:v.practiceGuide,layoutVersion:7}});
// Registry revisions keep their own records. An optional preview is never a live record.
const registry=root.PulseAuthoredCampaign?.format===1?root.PulseAuthoredCampaign:{active:{},entries:[]};
const revisions=Array.isArray(registry.entries)?registry.entries:[];
const revisionLevel=(e,preview=false)=>({...e.artifact.level,layoutVersion:8,campaignRevision:e.revision,campaignSlot:e.slot,...(preview?{previewLayout:true}:{})});
const LIVE_LEVELS=LEGACY_LEVELS.map((l,i)=>{const e=revisions.find(q=>q.slot===i&&q.revision===registry.active?.[i]&&(q.reviewed||q.ownerApproved===true)&&q.artifact?.level);return e?revisionLevel(e):l});
let view='';try{view=String(root.location?.search??'')}catch(_){}
const match=/(?:^|[?&])pulse-layout=(\d{1,2})-r([1-9]\d{0,3})(?:&|$)/.exec(view);
const candidate=match&&revisions.find(e=>e.slot===Number(match[1])&&e.revision===Number(match[2])&&e.artifact?.level);
const LEVELS=/(?:^|[?&])pulse-legacy=1(?:&|$)/.test(view)?LEGACY_LEVELS:candidate?LIVE_LEVELS.map((l,i)=>i===candidate.slot?revisionLevel(candidate,true):l):LIVE_LEVELS;
root.PulseCampaign={LEVELS,LEGACY_LEVELS,LIVE_LEVELS,build,plans,step,fresh,palettes,modeLabels,modeColors,polygonHit,rampSurface,rampCeiling,motionPosition,movingHit,visualState,physicalPose,physicalHit,bodyMode,individualModes};
})(typeof window==='object'?window:globalThis);