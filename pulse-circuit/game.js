/* Pulse Circuit - original rhythm platformer, no external assets. */
(function(root){
'use strict';
const W=800,H=480,FLOOR=372,TILE=32,SIZE=32,STEP=1/240,GRAVITY=2460,JUMP=582,PAD_JUMP=850,MAX_FALL=1050;
const SPEEDS=[TILE*8.372,TILE*10.386,TILE*12.914,TILE*15.6];
const SPEED_TIERS=[1,1,1,0,1,1,1,2,2,2,3,3];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const specs=[
 {name:'First Light',tag:'EINFACH',bpm:120,speed:276,color:'#4de8e0',alt:'#597cff',sections:10,patterns:['s','ss','g','s','b','ss','g','s','b','ss']},
 {name:'Signal Break',tag:'NORMAL',bpm:132,speed:306,color:'#ff9c61',alt:'#ff537e',sections:13,patterns:['ss','g','b','t','p','ss','gb','t','b','p','g','t','ss']},
 {name:'Afterimage',tag:'SCHWER',bpm:144,speed:348,color:'#d292ff',alt:'#6a79ff',sections:16,patterns:['t','gb','p','t','b','gg','ss','p','gb','t','gg','b','p','t','gb','t']},
/* EXTRA_LEVELS */
{"name":"Blue Horizon","tag":"EINFACH","bpm":118,"speed":272,"color":"#a6e7ff","alt":"#2459ac","sections":12,"patterns":["s","b","one","ss","g","stairs","one","b","s","g","ss","stairs"]},
{"name":"Sunset Drive","tag":"NORMAL","bpm":126,"speed":294,"color":"#ffdf88","alt":"#ad4b49","sections":13,"patterns":["s","ss","stairs","g","p","one","b","stagger","p","g","stairs","ss","stagger"]},
{"name":"Emerald Run","tag":"NORMAL","bpm":136,"speed":316,"color":"#a5ffbc","alt":"#187a69","sections":14,"patterns":["stagger","g","ss","stairs","p","gb","b","stagger","gap2","p","stairs","ss","gb","stagger"]},
{"name":"Violet Rush","tag":"SCHWER","bpm":146,"speed":342,"color":"#e7bcff","alt":"#6f43ba","sections":15,"patterns":["t","stairs","gb","p","stagger","gap2","t","steps","p","gg","stagger","steps","gb","t","p"]},
{"name":"Solar Flare","tag":"SCHWER","bpm":152,"speed":362,"color":"#ffd096","alt":"#b74931","sections":16,"patterns":["steps","t","p","gap2","stagger","gb","t","stairs","p","gg","steps","t","gap2","p","stagger","t"]},
{"name":"Crystal Core","tag":"SEHR SCHWER","bpm":156,"speed":380,"color":"#b9fbff","alt":"#187e9f","sections":17,"patterns":["t","steps","rush","gap2","p","stagger","gg","rush","steps","p","t","gap2","rush","gb","steps","t","rush"]},
{"name":"Night Shift","tag":"SEHR SCHWER","bpm":153,"speed":372,"color":"#b9b5ff","alt":"#3f3a90","sections":18,"patterns":["rush","gap2","steps","t","p","rush","gg","steps","stagger","rush","p","gap2","t","steps","rush","p","gg","rush"]},
{"name":"Redline","tag":"EXTREM","bpm":160,"speed":391,"color":"#ffb3b8","alt":"#9f284a","sections":19,"patterns":["rush","steps","gap2","rush","p","stagger","rush","gg","steps","rush","t","gap2","p","rush","steps","gg","rush","p","rush"]},
{"name":"Zero Gravity","tag":"EXTREM","bpm":155,"speed":379,"color":"#ffe4a6","alt":"#6d438d","sections":20,"patterns":["steps","rush","gap2","p","rush","t","steps","gg","rush","p","stagger","rush","gap2","steps","rush","p","gg","rush","steps","rush"]}
];
// Independent cube physics calibrated in tile units, not original game code.
// Each course is on a 32 px grid; musical sections are rounded to that grid.
function makeLevel(index){
 const l={...specs[index],speed:SPEEDS[SPEED_TIERS[index]]},beat=l.speed*60/l.bpm;
 const unit=TILE,snap=n=>Math.round(n/unit)*unit,section=Math.ceil(beat*8/unit)*unit;
 const intro=Math.max(unit*14,snap(beat*4)),objects=[],gaps=[],checkpoints=[0];
 const add=(type,x,w,h=0,y=FLOOR-h)=>objects.push({type,x,w,h,y});
 const spike=(x,n=1,h=30)=>{for(let j=0;j<n;j++)add('spike',snap(x)+j*unit,unit,h)};
 const block=(x,n,h)=>add('block',snap(x),n*unit,h*unit);
 const gap=(x,n)=>gaps.push({x:snap(x),w:n*unit});
 const triple=l.speed>=SPEEDS[1]?3:2;
 const gapWidth=l.speed>=SPEEDS[2]?4:3;
 for(let i=0;i<l.sections;i++){
  const base=intro+i*section,at=t=>base+snap(section*t),pattern=l.patterns[i];
  checkpoints.push(base-unit*2);
  // Layout is expressed in grid tiles. Leave at least two tiles of solid
  // ground before each checkpoint; the validator checks all transitions.
  if(pattern==='s'){spike(at(.25));spike(at(.65))}
  if(pattern==='ss'){spike(at(.22),2);spike(at(.65),2)}
  if(pattern==='t'){spike(at(.22),triple);spike(at(.64),2)}
  if(pattern==='g'){gap(at(.25),gapWidth);spike(at(.67))}
  if(pattern==='gg'){gap(at(.22),gapWidth);gap(at(.62),gapWidth)}
  if(pattern==='b'){block(at(.21),2,1);block(at(.60),3,2)}
  if(pattern==='gb'){gap(at(.21),gapWidth);block(at(.64),2,2)}
  if(pattern==='p'){add('pad',at(.22),unit,8);gap(at(.22)+unit*2,l.speed>=SPEEDS[2]?7:5);spike(at(.72),2)}
  if(pattern==='one'){spike(at(.20));block(at(.46),2,1);spike(at(.75))}
  if(pattern==='stairs'){const x=at(.20);block(x,2,1);block(x+2*unit,2,2);block(x+4*unit,2,1);spike(at(.70))}
  if(pattern==='stagger'){spike(at(.18));spike(at(.43),2);block(at(.72),2,1)}
  if(pattern==='gap2'){gap(at(.22),gapWidth+1);spike(at(.65),2)}
  if(pattern==='steps'){const x=at(.20);block(x,2,1);block(x+2*unit,3,2);block(x+5*unit,2,1);spike(at(.70),triple)}
  if(pattern==='rush'){spike(at(.18),triple);spike(at(.43),2);spike(at(.72),triple)}
 }
 const end=intro+l.sections*section+unit*5;
 return {...l,beat,section,objects:objects.sort((a,b)=>a.x-b.x),gaps:gaps.sort((a,b)=>a.x-b.x),checkpoints,end};
}
const LEVELS=root.PulseCampaign?.LEVELS||specs.map((_,i)=>makeLevel(i));
function campaignScorePrefix(l){return l.layoutVersion===8?'pulsecircuit-v8-r'+l.campaignRevision+'-':(l.layoutVersion===7||l.layoutVersion===6||l.layoutVersion===4)?'pulsecircuit-v4-':l.layoutVersion===3?'pulsecircuit-v3-':l.rev===2?'pulsecircuit-v2-':'pulsecircuit-'}
function campaignStats(l,i,high={}){const key=campaignScorePrefix(l),best=clamp(Number(high[key+i])||0,0,100),attempts=Number(high[key+'attempts-'+i])||0;return {best,attempts,cleared:best===100}}
function campaignRecord(l,i,high,pct){
 if(l.previewLayout)return null;
 const old=campaignStats(l,i,high),key=campaignScorePrefix(l);
 return {...high,[key+i]:Math.max(old.best,pct),[key+'attempts-'+i]:old.attempts+1};
}

function fresh(level,x=0){if(level.rev===2&&root.PulseCampaign)return root.PulseCampaign.fresh(level,x);return {x,y:FLOOR-SIZE,vy:0,on:true,rot:0,dead:false,win:false,pad:-1,buffer:0,level,support:FLOOR,air:0}}
function step(p,held,dt=STEP){
 if(p.level.rev===2&&root.PulseCampaign)return root.PulseCampaign.step(p,held,dt);
 if(p.dead||p.win)return p;
 const l=p.level,prevY=p.y,prevX=p.x,oldBottom=prevY+SIZE;
 const wasOn=p.on;
 if(p.buffer>0)p.buffer=Math.max(0,p.buffer-dt);
 if((held||p.buffer>0)&&p.on){p.vy=-JUMP;p.on=false;p.buffer=0;p.air=0}
 p.x+=l.speed*dt;
 // Analytic displacement per fixed tick, making jumps independent of rendering FPS.
 p.y+=p.vy*dt+.5*GRAVITY*dt*dt;p.vy=Math.min(MAX_FALL,p.vy+GRAVITY*dt);
 const left=p.x+3,right=p.x+SIZE-3,fullBottom=p.y+SIZE;
 const center=p.x+SIZE/2;
 let surface=Infinity;
 const floorExists=!l.gaps.some(g=>center>=g.x&&center<g.x+g.w);
 if(floorExists&&p.vy>=0&&oldBottom<=FLOOR+.05&&fullBottom>=FLOOR-.0001)surface=FLOOR;
 for(const o of l.objects){
  if(o.x+o.w<left)continue;if(o.x>right)break;
  if(o.type==='block'&&right>o.x&&left<o.x+o.w&&p.vy>=0&&oldBottom<=o.y+.05&&fullBottom>=o.y-.0001)surface=Math.min(surface,o.y);
 }
 p.on=Number.isFinite(surface);
 if(p.on){p.y=surface-SIZE;p.vy=0;p.support=surface}
 else p.support=null;
 for(let i=0;i<l.objects.length;i++){
  const o=l.objects[i];if(o.x+o.w<left)continue;if(o.x>right)break;
  if(right<=o.x||left>=o.x+o.w)continue;
  if(o.type==='pad'){
   if(p.on&&surface===FLOOR&&p.pad!==i){p.vy=-PAD_JUMP;p.on=false;p.pad=i;p.air=0;p.buffer=0}
  }else if(o.type==='block'){
   // Top is a landing surface. Side and underside collisions are fatal.
   if(p.y+SIZE>o.y+.5&&p.y+2<o.y+o.h-.5)p.dead=true;
  }else if(o.type==='spike'){
   // Triangle against inset cube hitbox; no collision with transparent corners.
   const lo=Math.max(left+2,o.x+2),hi=Math.min(right-2,o.x+o.w-2);
   if(lo<hi){const closest=clamp(o.x+o.w/2,lo,hi),tip=o.y+Math.abs(closest-o.x-o.w/2)*o.h/(o.w/2);
    if(p.y+SIZE-5>tip+3&&p.y+5<o.y+o.h-2)p.dead=true}
  }
 }
 if(p.on){p.rot=Math.round(p.rot/(Math.PI/2))*Math.PI/2;p.air=0}
 else{p.air+=dt;p.rot+=Math.PI/(2*(2*JUMP/GRAVITY))*dt}
 if(p.y>H+SIZE||p.y<-260)p.dead=true;
 if(!p.dead&&p.x>=l.end)p.win=true;
 return p;
}

// Compact, versioned community format. Only geometry and predefined names are shared.
const CUSTOM_PATH='pulseLevelsV1',DRAFT_SLOTS=5,MIN_LENGTH=48,MAX_LENGTH=480;
const TITLE_A=['Neon','Crystal','Solar','Lunar','Arctic','Ember','Quantum','Silent','Electric','Velvet','Cosmic','Azure'];
const TITLE_B=['Circuit','Rush','Horizon','Echo','Pulse','Orbit','Drive','Cascade','Gate','Motion','Trail','Wave'];
const THEMES=[['#a6e7ff','#2459ac'],['#a5ffbc','#187a69'],['#e7bcff','#6f43ba'],['#ffdf88','#ad4b49'],['#ffb3b8','#9f284a'],['#b9fbff','#187e9f']];
const SPEED_NAMES=['0.8×','1×','1.25×','1.5×'];
// V2: column-major grid, row 0 directly above the floor, row 9 at the ceiling.
const ROWS=10,COLS=24,GRID_X=16,GRID_Y=125,CELL=25;
const TOOL_PAGES=[
 [['0','Radierer'],['2','Block'],['3','Ziegel'],['6','Metall'],['P','Kristall'],['U','Glas'],['V','Säule'],['N','Plattform'],['O','Halbblock'],['-','Lift-Plattform']],
 [['1','Spitze'],['M','Mini-Spike'],['L','Spitze ↓'],['W','Spitze ←'],['X','Spitze →'],['H','Stachelblock'],['Q','Säge'],['y','Lift-Säge'],['z','Gleitblock'],['4','Bodenlücke']],
 [['5','Pad'],['S','Mini-Pad'],['T','Power-Pad'],['7','Orb'],['K','Mini-Orb'],['J','Power-Orb']],
 [['q','Gravity-Orb'],['r','Reverse-Orb'],['s','Gravity-Pad'],['t','Decken-Pad'],['u','Dash-Orb'],['v','Gravity-Dash'],['w','Teleport-Orb']],
 [['C','Cube'],['8','Ship'],['9','Wave'],['A','UFO'],['B','Robot'],['h','Ball'],['i','Spider'],['j','Swing'],['k','Dual Ship'],['l','Ship + Wave']],
 [['D','0.8×'],['E','1×'],['F','1.25×'],['G','1.5×'],['m','Gravitation ↑'],['n','Gravitation ↓'],['o','Mini'],['p','Normal'],['x','Teleport-Ziel'],['|','Dual-Partner']],
 [['R','Raute'],['Y','Licht'],['Z','Kreuz'],['I','Hintergrund'],['+','Start Bewegung'],['!','Rotation'],['?','Skalierung'],[':','Farbwechsel'],['~','Ausblenden']],
 [['@','Rampe ↗'],['#','Rampe ↘'],['%','Flach ↗'],['&','Flach ↘'],['*','Decke ↘'],['=','Decke ↗'],[',','Keil ↗'],[';','Keil ↘']]
];
const MODES={'8':'ship','9':'wave',A:'ufo',B:'robot',C:'cube',h:'ball',i:'spider',j:'swing',k:'dual',l:'dualWave'},isMode=c=>Object.hasOwn(MODES,c),isSpeed=c=>'DEFG'.includes(c)&&!!c,isGravity=c=>c==='m'||c==='n',isSize=c=>c==='o'||c==='p',isTeleport=c=>c==='x',isDualPartner=c=>c==='|',dualPartners=['cube','ship','wave','ufo','robot','ball','spider','swing'],isPortal=c=>isMode(c)||isSpeed(c)||isGravity(c)||isSize(c)||isTeleport(c)||isDualPartner(c);
const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
const title=d=>TITLE_A[Math.floor(d.title/TITLE_B.length)]+' '+TITLE_B[d.title%TITLE_B.length];
const columns=d=>d.tiles.length/(d.v===2?ROWS:1);
// Optional compact per-cell settings, backwards compatible with v2 drafts.
const PARAM_LIMIT=160,PARAM_COLORS=['#efaa75','#70c6e8','#94d5a5','#c6a2e9','#f4e3a1','#ffffff','#536b91','#ee8585'];
const paramKind=code=>!code?null:'-yz'.includes(code)?'motion':code==='+'?'start':'!?:~'.includes(code)?'visual':'RYZI'.includes(code)?'deco':'H Q1MLWX,;'.replace(' ','').includes(code)?'physical':null;
function paramDefaults(code,row){
 const k=paramKind(code);if(!k)return null;
 if(k==='motion')return [0,code==='z'?2:0,code==='z'?0:row>=5?2:-2,code==='z'?18:16,0,0,0];
 if(k==='visual')return [0,0,0,code==='!'?12:8,0,0,({'!':180,'?':160,':':0,'~':15})[code]];
 return [0,0,0,0,0,0,0];
}
function validParams(code,row,a){
 const k=paramKind(code);if(!k||!Array.isArray(a)||a.length!==7||!a.every(Number.isInteger))return false;
 const [group,dx,dy,period,delay,flags,value]=a;
 if(!int(group,0,k==='motion'?9:8))return false;
 if(k==='motion'){
  if(!int(dx,-8,8)||!int(dy,-8,8)||!int(period,5,600)||!int(delay,0,600)||!int(flags,0,3)||!int(value,0,code==='-'?0:9))return false;
  if(code==='-'){const y=FLOOR-(row+1)*TILE+10;if(dx!==0||y+dy*TILE<54||y+dy*TILE+12>FLOOR||y<54)return false}
  return true;
 }
 if(dx||dy||delay)return false;
 if(k!=='visual')return period===0&&flags===0&&value===0;
 return int(period,0,600)&&int(flags,0,1)&&(code==='!'?int(value,-3600,3600):code==='?'?int(value,25,300):code===':'?int(value,0,PARAM_COLORS.length-1):int(value,0,100));
}
function parseParams(d){
 const result=new Map();if(d.params===undefined)return result;
 if(d.v!==2||typeof d.params!=='string'||d.params.length>8000||!d.params.length)return null;
 const records=d.params.split(';');if(records.length>PARAM_LIMIT)return null;
 for(const record of records){
  if(!/^\d{1,4}(,-?\d{1,4}){7}$/.test(record))return null;
  const [i,...a]=record.split(',').map(Number);
  if(!int(i,80,d.tiles.length-61)||result.has(i)||!validParams(d.tiles[i],i%ROWS,a))return null;
  result.set(i,a);
 }
 return result;
}
function withParams(d,map){
 const {params:ignored,...next}=d;
 if(map.size)next.params=[...map].sort((a,b)=>a[0]-b[0]).map(([i,a])=>[i,...a].join(',')).join(';');
 return next;
}
function setCellParams(d,col,row,a){
 const i=col*ROWS+row,map=parseParams(d);if(!map||!int(col,8,columns(d)-7)||!int(row,0,ROWS-1)||!paramKind(d.tiles[i]))return d;
 if(a===null)map.delete(i);else {if(!validParams(d.tiles[i],row,a)||!map.has(i)&&map.size>=PARAM_LIMIT)return d;map.set(i,a.slice())}
 return withParams(d,map);
}
function preserveParams(d,tiles){
 const map=parseParams(d)??new Map();for(const i of map.keys())if(tiles[i]!==d.tiles[i])map.delete(i);
 return withParams({...d,tiles},map);
}
function configuredObject(o,code,a){
 if(!a)return o;
 const [group,dx,dy,period,delay,flags,value]=a,k=paramKind(code);
 const motionGroup=group===0?'editor':'motion-'+group,visualGroup=group===0?'editor-deco':'visual-'+group;
 if(k==='motion')return {...o,configuredMotion:true,...(value?{physicalGroup:value===1?'editor-deco':'visual-'+(value-1)}:{}),motion:{dx:dx*TILE,dy:dy*TILE,period:period/10,startTime:delay/10,once:flags>=2,ease:flags%2?'linear':'smooth',...(group!==9?{group:motionGroup}:{})}};
 if(k==='start')return {...o,triggerGroup:motionGroup};
 if(k==='visual')return {...o,triggerGroup:visualGroup,visualTrigger:{...o.visualTrigger,value:code===':'?PARAM_COLORS[value]:code==='?'||code==='~'?value/100:value,duration:period/10,ease:flags?'linear':'smooth'}};
 return k==='physical'?{...o,physicalGroup:visualGroup}:{...o,visualGroup};
}
const validDraft=d=>!!d&&int(d.title,0,143)&&int(d.theme,0,5)&&int(d.speed,0,3)&&int(d.bpm,90,180)&&typeof d.tiles==='string'&&(d.v===1?int(d.tiles.length,MIN_LENGTH,MAX_LENGTH)&&/^0{8}[0-9A-M]+0{6}$/.test(d.tiles):d.v===2&&int(columns(d),MIN_LENGTH,MAX_LENGTH)&&/^0{80}[0-9A-Za-z+!?:~@#%&*=,;|-]+0{60}$/.test(d.tiles))&&parseParams(d)!==null;
const cleanDraft=d=>({v:d.v,title:d.title,theme:d.theme,speed:d.speed,bpm:d.bpm,tiles:d.tiles,...(d.params!==undefined?{params:d.params}:{})});
const blankDraft=slot=>({v:2,title:slot*13,theme:slot%6,speed:1,bpm:120,tiles:'0'.repeat(96*ROWS)});
const signature=d=>JSON.stringify(cleanDraft(d));
const codeAt=(d,col,row)=>d.tiles[col*ROWS+row]||'0';
function migrateDraft(d){
 if(d.v===2)return cleanDraft(d);
 const tiles=Array(d.tiles.length*ROWS).fill('0');
 for(let i=0;i<d.tiles.length;i++){
  const c=d.tiles[i],put=(r,v)=>{tiles[i*ROWS+r]=v};
  if(c==='0')continue;
  if(c==='3'||c==='6'){for(let r=0;r<(c==='3'?2:3);r++)put(r,'2')}
  else if(c==='H'||c==='L')put(9,c==='H'?'a':'b');
  else if(c==='I'||c==='M')put(0,c==='I'?'c':'d');
  else if('7JK'.includes(c))put(c==='J'?3:c==='K'?1:2,c==='J'?'f':c==='K'?'g':'e');
  else put(0,c);
 }
 return {...cleanDraft(d),v:2,tiles:tiles.join('')};
}
function paintCell(d,col,row,code){
 if(!int(col,8,columns(d)-7)||!int(row,0,ROWS-1)||!TOOL_PAGES.some(page=>page.some(t=>t[0]===code)))return d;
 if(code==='4'&&row!==0||isDualPartner(code)&&row>=dualPartners.length)return d;
 const tiles=d.tiles.split('');
 // One mode and one tempo portal per column. Both can coexist.
 if(isPortal(code))for(let r=0;r<ROWS;r++){const k=col*ROWS+r;if(isMode(code)&&isMode(tiles[k])||isSpeed(code)&&isSpeed(tiles[k])||isGravity(code)&&isGravity(tiles[k])||isSize(code)&&isSize(tiles[k])||isTeleport(code)&&isTeleport(tiles[k])||isDualPartner(code)&&isDualPartner(tiles[k]))tiles[k]='0'}
 tiles[col*ROWS+row]=code;
 return preserveParams(d,tiles.join(''));
}
// Transactional grid-region editing: no clipped selections or silent overwrites.
function regionBounds(d,a,b=a){
 if(!a||!b||d.v!==2)return null;
 const x=Math.min(a.col,b.col),y=Math.min(a.row,b.row),w=Math.abs(a.col-b.col)+1,h=Math.abs(a.row-b.row)+1;
 return int(x,8,columns(d)-7)&&int(x+w-1,8,columns(d)-7)&&int(y,0,ROWS-1)&&int(y+h-1,0,ROWS-1)?{x,y,w,h}:null;
}
function readRegion(d,r){
 if(!r||!int(r.w,1,columns(d))||!int(r.h,1,ROWS)||!regionBounds(d,{col:r.x,row:r.y},{col:r.x+r.w-1,row:r.y+r.h-1}))return null;
 const cells=[],params=parseParams(d)??new Map();for(let x=0;x<r.w;x++)for(let y=0;y<r.h;y++){const code=codeAt(d,r.x+x,r.y+y),a=params.get((r.x+x)*ROWS+r.y+y);if(code!=='0')cells.push({x,y,code,sourceRow:r.y+y,...(a?{params:a.slice()}:{})})}
 return {w:r.w,h:r.h,cells};
}
function transformRegion(clip,operation){
 const mirror={'@':'#','#':'@','%':'&','&':'%','*':'=','=':'*',',':';',';':',',W:'X',X:'W'};
 const rotate={'@':'#','#':'=','=':'*','*':'@','1':'X',X:'L',L:'W',W:'1'};
 const symmetric='0236PUVHQRYZI';
 if(!clip||!['mirror','rotate'].includes(operation))return null;
 const cells=[];
 for(const a of clip.cells){
  const code=a.code;
  if(operation==='mirror'&&('abcdefg'.includes(code)||code==='z'&&!a.params))return null;
  if(operation==='rotate'&&!Object.hasOwn(rotate,code)&&!symmetric.includes(code))return null;
  cells.push({...a,x:operation==='mirror'?clip.w-1-a.x:a.y,y:operation==='mirror'?a.y:clip.w-1-a.x,code:(operation==='mirror'?mirror:rotate)[code]??code,...(a.params?{params:a.params.map((v,i)=>operation==='mirror'&&paramKind(code)==='motion'&&i===1?-v:v)}:{})});
 }
 return {w:operation==='mirror'?clip.w:clip.h,h:operation==='mirror'?clip.h:clip.w,cells};
}
function portalCategory(code){return isMode(code)?'mode':isSpeed(code)?'speed':isGravity(code)?'gravity':isSize(code)?'size':isTeleport(code)?'teleport':isDualPartner(code)?'partner':null}
function writeRegion(d,clip,col,row,source=null){
 if(!clip||!int(clip.w,1,columns(d))||!int(clip.h,1,ROWS)||!regionBounds(d,{col,row},{col:col+clip.w-1,row:row+clip.h-1}))return {ok:false,reason:'Außerhalb des Baubereichs'};
 const tiles=d.tiles.split(''),params=parseParams(d)??new Map();
 if(source){if(!readRegion(d,source))return {ok:false,reason:'Ungültige Auswahl'};for(let x=source.x;x<source.x+source.w;x++)for(let y=source.y;y<source.y+source.h;y++){tiles[x*ROWS+y]='0';params.delete(x*ROWS+y)}}
 for(const a of clip.cells){
  if(!int(a.x,0,clip.w-1)||!int(a.y,0,clip.h-1)||typeof a.code!=='string'||a.code.length!==1)return {ok:false,reason:'Ungültiges Bauteil'};
  const x=col+a.x,y=row+a.y,k=x*ROWS+y,code=a.code;
  if(tiles[k]!=='0')return {ok:false,reason:'Ziel ist belegt'};
  if(code==='4'&&y!==0||isDualPartner(code)&&y!==a.sourceRow||code==='t'&&(y===9)!==(a.sourceRow===9)||'y-'.includes(code)&&!a.params&&(y>=5)!==(a.sourceRow>=5))return {ok:false,reason:'Bauteil benötigt seine ursprüngliche Höhenzone'};
  const cat=portalCategory(code);
  if(cat){for(let j=0;j<ROWS;j++)if(portalCategory(tiles[x*ROWS+j])===cat)return {ok:false,reason:'Portal-Konflikt in Zielspalte'}}
  if(a.params){if(!validParams(code,y,a.params))return {ok:false,reason:'Parameter passen nicht zur Zielhöhe'};params.set(k,a.params.slice())}
  tiles[k]=code;
 }
 const next=withParams({...d,tiles:tiles.join('')},params);
 return validDraft(next)?{ok:true,draft:next,region:{x:col,y:row,w:clip.w,h:clip.h}}:{ok:false,reason:'Ungültiger Entwurf'};
}
function eraseRegion(d,r){
 if(!readRegion(d,r))return d;
 const tiles=d.tiles.split('');for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++)tiles[x*ROWS+y]='0';
 return preserveParams(d,tiles.join(''));
}
// Shared grid prefabs. Rows are authored from bottom to top.
function prefab(name,rows,originRow=0){
 const w=Math.max(...rows.map(r=>r.length)),h=rows.length,cells=[];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const code=rows[y][x];if(code&&code!=='0')cells.push({x,y,code,sourceRow:originRow+y})}
 return {name,clip:{w,h,cells}};
}
const BUILTIN_STRUCTURES=[
 prefab('Rampenbrücke',['@2222#','000000','00R000']),
 prefab('Terrassen',['22222222','00222200','00022000']),
 prefab('Säulenbogen',['V0000V','V0000V','V0000V','NNNNNN']),
 prefab('Luftinseln',['000000000','NN0000NN0','000NN0000','0R00000R0']),
 prefab('Kristalltor',['P0000P','P0000P','000000','000000','P0000P','PNNNNP']),
 prefab('Orb-Bogen',['000000000','220000022','000700000','0000R0000']),
 prefab('Deckenkeile',['000000','000000','000000','*2222='],5),
 prefab('Liftpassage',['00000000','00-00000','000000N0','000R0000'])
];
const STRUCTURE_LIMIT=24;
function cleanStructureClip(clip){
 if(!clip||!int(clip.w,1,MAX_LENGTH-14)||!int(clip.h,1,ROWS)||!Array.isArray(clip.cells)||!clip.cells.length||clip.cells.length>clip.w*clip.h)return null;
 const cells=[],seen=new Set(),allowed=/^[1-9A-Za-z+!?:~@#%&*=,;|-]$/;
 for(const a of clip.cells){
  if(!a||!int(a.x,0,clip.w-1)||!int(a.y,0,clip.h-1)||!int(a.sourceRow,0,ROWS-1)||typeof a.code!=='string'||!allowed.test(a.code)||seen.has(a.x*ROWS+a.y))return null;
  if(a.code==='4'&&a.sourceRow!==0||isDualPartner(a.code)&&a.sourceRow>=dualPartners.length)return null;
  if(a.params!==undefined&&!validParams(a.code,a.sourceRow,a.params))return null;
  seen.add(a.x*ROWS+a.y);cells.push({x:a.x,y:a.y,code:a.code,sourceRow:a.sourceRow,...(a.params?{params:a.params.slice()}:{})});
 }
 return {w:clip.w,h:clip.h,cells};
}
function cleanStructures(list){
 if(!Array.isArray(list))return [];
 const out=[],ids=new Set();
 for(const a of list.slice(0,STRUCTURE_LIMIT)){
  if(!a||!int(a.id,1,Number.MAX_SAFE_INTEGER)||ids.has(a.id))continue;
  const clip=cleanStructureClip(a.clip);if(!clip)continue;
  ids.add(a.id);out.push({id:a.id,name:'Baugruppe '+a.id,clip});
 }
 return out;
}
function addStructure(list,clip){
 const old=cleanStructures(list),clean=cleanStructureClip(clip);
 if(!clean||old.length>=STRUCTURE_LIMIT)return null;
 let id=1;while(old.some(a=>a.id===id))id++;
 return [...old,{id,name:'Baugruppe '+id,clip:clean}];
}
function structureKey(uid){return 'pulse-structures-v1:'+(uid||'guest')}
function readStructures(uid,storage=root.localStorage){try{return cleanStructures(JSON.parse(storage.getItem(structureKey(uid))||'[]'))}catch(_){return []}}
function writeStructures(uid,list,storage=root.localStorage){try{storage.setItem(structureKey(uid),JSON.stringify(cleanStructures(list)));return true}catch(_){return false}}
function spikePoints(o){const {x,y,w,h}=o;return o.direction==='down'?[[x,y],[x+w,y],[x+w/2,y+h]]:o.direction==='left'?[[x+w,y],[x+w,y+h],[x,y+h/2]]:o.direction==='right'?[[x,y],[x,y+h],[x+w,y+h/2]]:[[x,y+h],[x+w,y+h],[x+w/2,y]]}
function gridObject(code,x,row){
 const y=FLOOR-(row+1)*TILE,base={x,w:TILE,h:TILE,y};
 const shape={'@':[32,32,0,false,false],'#':[32,0,32,false,false],'%':[16,16,0,false,false],'&':[16,0,16,false,false],'*':[32,0,32,true,false],'=':[32,32,0,true,false],',':[32,32,0,false,true],';':[32,0,32,false,true]}[code];
 if(shape){const [h,riseLeft,riseRight,ceilingRamp,hazard]=shape;return {...base,type:hazard?'hazard':'ramp',h,y:ceilingRamp?Math.max(54,y):y+TILE-h,style:'industrial',gridRamp:!hazard,ceilingRamp,riseLeft,riseRight,vertices:ceilingRamp?[[0,0],[TILE,0],[TILE,riseRight],[0,riseLeft]]:[[0,riseLeft],[TILE,riseRight],[TILE,h],[0,h]]}}
 const styles={'2':'classic','3':'masonry','6':'industrial',P:'crystal',U:'glass',V:'station',N:'platform',O:'classic'};
 if(styles[code])return {...base,type:'block',style:styles[code],...(code==='N'?{h:9,y:y+23}:code==='O'?{h:16,y:y+16}:{})};
 if('1MLWX'.includes(code)&&code!=='0'){
  const dir={1:'up',M:'up',L:'down',W:'left',X:'right'}[code];
  return {...base,type:'spike',direction:dir,...(code==='M'?{h:16,y:y+16,w:24,x:x+4}:{h:30,y:y+(dir==='up'?2:0)})};
 }
 if(code==='H')return {...base,type:'hazard',style:'industrial'};
 if(code==='Q')return {...base,type:'saw'};
 if(code==='-')return {...base,type:'block',style:'platform',h:12,y:y+10,motion:{dx:0,dy:row>=5?64:-64,period:1.6,ease:'smooth'}};
 if(code==='+')return {...base,type:'deco',style:'Y',motionTrigger:true};
 const visualPreset={'!':{property:'rotation',value:180,duration:1.2},'?':{property:'scale',value:1.6,duration:.8},':':{property:'color',value:'#efaa75',duration:.8},'~':{property:'opacity',value:.15,duration:.8}}[code];
 if(visualPreset)return {...base,type:'deco',style:'I',visualTrigger:visualPreset};
 if(code==='y')return {...base,type:'saw',motion:{dx:0,dy:row>=5?64:-64,period:1.6,ease:'smooth'}};
 if(code==='z')return {...base,type:'hazard',style:'industrial',motion:{dx:64,dy:0,period:1.8,ease:'smooth'}};
 if('uvw'.includes(code)&&code)return {...base,type:'orb',x:x+5,y:y+5,w:22,h:22,effect:{u:'dash',v:'gravityDash',w:'teleport'}[code],strength:0};
 if(code==='q'||code==='r')return {...base,type:'orb',x:x+5,y:y+5,w:22,h:22,effect:code==='q'?'gravity':'reverse',strength:code==='q'?180:520};
 if(code==='s')return {...base,type:'pad',h:8,y:y+24,effect:'gravity',strength:250,grid:true};
 if(code==='t')return {...base,type:'pad',h:8,y:row===ROWS-1?54:y,mount:'ceiling',strength:850,grid:true};
 if('5ST'.includes(code))return {...base,type:'pad',h:8,y:y+24,strength:{5:850,S:650,T:1050}[code],grid:true};
 if('7JK'.includes(code))return {...base,type:'orb',x:x+5,y:y+5,w:22,h:22,strength:{7:750,J:900,K:600}[code]};
 if('RYZI'.includes(code))return {...base,type:'deco',style:code};
 // Exact legacy ceiling/bottom heights and orb offsets are retained on migration.
 if('abcd'.includes(code)){const top=code==='a'||code==='b',h=code==='a'||code==='c'?88:144;return {...base,type:'hazard',h,y:top?54:FLOOR-h,side:top?'top':'bottom'}}
 if('efg'.includes(code)){const height=code==='f'?118:code==='g'?52:82;return {...base,type:'orb',x:x+5,y:FLOOR-height-11,w:22,h:22,strength:code==='f'?810:750}}
 return null;
}
function gridLevel(d){
 const speed=SPEEDS[d.speed],theme=THEMES[d.theme],objects=[],movingHazards=[],movingPlatforms=[],physicalHazards=[],motionTriggers=[],visualTriggers=[],gaps=[],checkpoints=[0],portals=[],sections=[];
 const params=parseParams(d)??new Map();
 let m='cube',tier=d.speed,sectionStart=0,seconds=0,gravity=1,size=32,pair=null;
 const finish=x=>{if(x>sectionStart){sections.push({start:sectionStart,end:x,mode:m,speed:SPEEDS[tier],theme:d.theme,...(pair?{dualModes:pair.slice()}:{}),...(gravity===-1?{gravity}:{}),...(size===20?{size}:{})});seconds+=(x-sectionStart)/SPEEDS[tier];sectionStart=x}};
 portals.push({x:0,mode:m,speed,speedTier:tier,reset:true});
 for(let col=0;col<columns(d);col++){
  const x=col*TILE;let modeCode=null,speedCode=null,gravityCode=null,sizeCode=null,teleportRow=null,partnerRow=null,portalRow=0;
  for(let row=0;row<ROWS;row++){
   const code=codeAt(d,col,row);if(code==='0')continue;
   if(code==='4'){if(row===0){const prev=gaps.at(-1);if(prev&&prev.x+prev.w===x)prev.w+=TILE;else gaps.push({x,w:TILE})}continue}
   if(isMode(code)){modeCode=code;portalRow=row;continue}
   if(isSpeed(code)){speedCode=code;if(!modeCode)portalRow=row;continue}
   if(isGravity(code)){gravityCode=code;if(!modeCode&&!speedCode)portalRow=row;continue}
   if(isSize(code)){sizeCode=code;if(!modeCode&&!speedCode&&!gravityCode)portalRow=row;continue}
   if(isTeleport(code)){teleportRow=row;continue}
   if(isDualPartner(code)){if(row<dualPartners.length)partnerRow=row;continue}
   const raw=gridObject(code,x,row),o=raw&&configuredObject(raw,code,params.get(col*ROWS+row));if(o){if(o.motionTrigger)motionTriggers.push({x,group:o.triggerGroup??'editor'});else if(o.visualTrigger)visualTriggers.push({x,group:o.triggerGroup??'editor-deco',...o.visualTrigger});else (o.physicalGroup!==undefined?physicalHazards:o.motion?(o.type==='block'?movingPlatforms:movingHazards):objects).push(o)}
  }
  if(modeCode||speedCode||gravityCode||sizeCode||teleportRow!==null||partnerRow!==null){finish(x);const prevPrimary=pair?.[0]??(['dual','dualWave'].includes(m)?'ship':m);if(modeCode){m=MODES[modeCode];pair=null;gravity=1;size=32}if(partnerRow!==null){const a=modeCode?(['dual','dualWave'].includes(m)?'ship':m):prevPrimary;pair=[a,dualPartners[partnerRow]];m='dualCustom';gravity=1;size=32}if(speedCode)tier='DEFG'.indexOf(speedCode);if(gravityCode&&['cube','robot'].includes(pair?.[0]??m))gravity=gravityCode==='m'?-1:1;if(sizeCode&&root.PulseCampaign.individualModes.includes(pair?.[0]??m))size=sizeCode==='o'?20:32;
   portals.push({x,mode:m,speed:SPEEDS[tier],speedTier:tier,reset:!!modeCode||partnerRow!==null,...(pair?{dualModes:pair.slice()}:{}),kind:teleportRow!==null?'teleport':partnerRow!==null||modeCode?'mode':gravityCode?'gravity':sizeCode?'size':'speed',...(teleportRow!==null?{teleportY:FLOOR-(teleportRow+.5)*TILE}:{}),...(sizeCode&&root.PulseCampaign.individualModes.includes(pair?.[0]??m)?{size}:{}),...(gravityCode&&['cube','robot'].includes(pair?.[0]??m)?{gravity}:{}),y:FLOOR-(portalRow+.5)*TILE});if(modeCode||partnerRow!==null)checkpoints.push(x)}
 }
 const end=columns(d)*TILE;finish(end);
 if(motionTriggers.length){for(const trigger of motionTriggers)trigger.time=sections.reduce((sum,s)=>sum+Math.max(0,Math.min(trigger.x,s.end)-s.start)/s.speed,0);for(const o of [...movingPlatforms,...movingHazards,...physicalHazards.filter(o=>o.motion)])if(!o.configuredMotion&&motionTriggers.some(q=>q.group==='editor'))o.motion={...o.motion,group:'editor'}}
 if(!motionTriggers.some(q=>q.group==='editor'))for(const o of [...movingPlatforms,...movingHazards,...physicalHazards.filter(o=>o.motion)])if(o.configuredMotion&&o.motion.group==='editor')delete o.motion.group;
 if(visualTriggers.length){for(const trigger of visualTriggers)trigger.time=sections.reduce((sum,s)=>sum+Math.max(0,Math.min(trigger.x,s.end)-s.start)/s.speed,0);for(const o of objects)if(o.type==='deco'&&o.visualGroup===undefined)o.visualGroup='editor-deco'}
 objects.sort((a,b)=>a.x-b.x||a.y-b.y);
 return {name:title(d),tag:'COMMUNITY',bpm:d.bpm,speed,color:theme[0],alt:theme[1],themeIndex:d.theme,beat:speed*60/d.bpm,objects,movingHazards,movingPlatforms,physicalHazards,motionTriggers,visualTriggers,gaps,checkpoints,end,custom:true,rev:2,portals,sections,seconds};
}
function customLevel(d){
 if(!validDraft(d))throw Error('Ungültiges Level');
 if(d.v===2)return gridLevel(d);
 const speed=SPEEDS[d.speed],theme=THEMES[d.theme],objects=[],gaps=[],checkpoints=[0];
 const advanced=/[7-9A-M]/.test(d.tiles)&&!!root.PulseCampaign,portals=[],sections=[];
 let m='cube',tier=d.speed,sectionStart=0,seconds=0;
 const finish=x=>{if(x>sectionStart){sections.push({start:sectionStart,end:x,mode:m,speed:SPEEDS[tier],theme:d.theme});seconds+=(x-sectionStart)/SPEEDS[tier];sectionStart=x}};
 if(advanced)portals.push({x:0,mode:m,speed,speedTier:tier,reset:true});
 for(let i=0;i<d.tiles.length;i++){
  const char=d.tiles[i],n=Number(char),x=i*TILE;
  if(n===4){const last=gaps[gaps.length-1];if(last&&last.x+last.w===x)last.w+=TILE;else gaps.push({x,w:TILE})}
  else if(n>=1&&n<=6){const type=n===1?'spike':n===5?'pad':'block',h=n===1?30:n===5?8:n===2?32:n===3?64:96;objects.push({type,x,w:TILE,h,y:FLOOR-h})}
  else if(advanced){
   if('89ABC'.includes(char)||'DEFG'.includes(char)){
    finish(x);const modes={'8':'ship','9':'wave',A:'ufo',B:'robot',C:'cube'},newMode=modes[char]||m,newTier='DEFG'.includes(char)?'DEFG'.indexOf(char):tier,reset=!!modes[char];m=newMode;tier=newTier;
    portals.push({x,mode:m,speed:SPEEDS[tier],speedTier:tier,reset});if(reset)checkpoints.push(x)
   }else if('7JK'.includes(char)){const height=char==='J'?118:char==='K'?52:82;objects.push({type:'orb',x:x+5,w:22,h:22,y:FLOOR-height-11,strength:char==='J'?810:750})}
   else if('HILM'.includes(char)){const top=char==='H'||char==='L',h=char==='H'||char==='I'?88:144;objects.push({type:'hazard',x,w:TILE,h,y:top?54:FLOOR-h,side:top?'top':'bottom'})}
  }
  if(!advanced&&i>8&&i%24===0&&d.tiles.slice(i-2,i+4)==='000000')checkpoints.push(x)
 }
 const end=d.tiles.length*TILE;if(advanced)finish(end);
 return {name:title(d),tag:'COMMUNITY',bpm:d.bpm,speed,color:theme[0],alt:theme[1],themeIndex:d.theme,beat:speed*60/d.bpm,objects,gaps,checkpoints,end,custom:true,...(advanced?{rev:2,portals,sections,seconds}:{})};
}
function account(){try{if(typeof OL!=='undefined'&&OL.db&&OL.me&&OL.auth?.currentUser?.uid===OL.me&&!OL.deleting)return {db:OL.db,uid:OL.me,blocked:OL.BL||{}}}catch(_){}return null}
function draftKey(uid){return 'pulse-drafts-v1:'+(uid||'guest')}
function readDrafts(uid){try{const list=JSON.parse(root.localStorage.getItem(draftKey(uid))||'[]');return Array.from({length:DRAFT_SLOTS},(_,i)=>{const v=list[i];return v&&validDraft(v.d)?{d:cleanDraft(v.d),verified:v.verified===signature(v.d)?v.verified:null}:{d:blankDraft(i),verified:null}})}catch(_){return Array.from({length:DRAFT_SLOTS},(_,i)=>({d:blankDraft(i),verified:null}))}}
function writeDrafts(uid,list){try{root.localStorage.setItem(draftKey(uid),JSON.stringify(list));return true}catch(_){return false}}
function validOnline(id,d){return validDraft(d)&&typeof d.owner==='string'&&int(d.slot,0,DRAFT_SLOTS-1)&&id===d.owner+'_'+d.slot&&typeof d.updated==='number'}
async function removePublished(db,uid){
 const refs=Array.from({length:DRAFT_SLOTS},(_,i)=>db.ref(CUSTOM_PATH+'/'+uid+'_'+i));
 // Old installations without community rules cannot contain levels on this path.
 const values=await Promise.all(refs.map(async ref=>{try{return await ref.once('value')}catch(e){if(/PERMISSION/i.test(String(e.code||e.message)))return null;throw e}}));
 await Promise.all(refs.map((ref,i)=>values[i]?.exists()?ref.remove():Promise.resolve()));
 try{root.localStorage.removeItem(draftKey(uid));root.localStorage.removeItem(structureKey(uid))}catch(_){}
}

function create(opts){
 const {ctx:c,settings:settings,save:save,keys:keys,touch:touch,preview=false}=opts;
 let selected=Math.max(0,LEVELS.findIndex(l=>l.previewLayout)),gridPage=Math.floor(selected/12),mode='home',practice=false,checkpoint=0,attempt=0,p=fresh(LEVELS[0]),acc=0,hold=false,delay=0,lastBeat=-1,elapsed=0,flash=0,particles=[],trail=[],audio=null,muted=false,checkpointIndex=0;
 // Reuse the hub's account-scoped highscore map; it already supports local and Firebase merging.
 let recorded=false;
 let editorGesture=null,editorCache=null,selection=null,selectionStart=null,clipboard=null,buildAction='select',structures=[],structureIndex=0,libraryOpen=false,confirmStructureDelete=false,propertyCell=null;
 const BUILD_TOOLS=[['select','Markieren'],['copy','Kopieren'],['paste','Einfügen'],['move','Verschieben'],['mirror','Spiegeln ↔'],['rotate','Drehen 90°'],['delete','Löschen'],['props','Parameter'],['library','Bibliothek'],['save','Vorlage +']];
 let activeCustom=null,customOrigin=null,customDraftSig=null,editorUid=null,slots=[],slot=0,draft=null,tool='1',toolPage=0,offset=0,undo=[],redo=[],lastCell=-1,editorStatus='',busy=false,epoch=0,closed=false,community=[],communityPage=0,communityTab='latest',communityStatus='',confirmUnpublish=false;
 const currentLevel=()=>activeCustom||LEVELS[selected];
 const iconColors=['#e3a347','#72a9c3','#7aaa88','#d58e85','#ad96c8','#e4dfca','#cc7460','#7e8caa'],iconNames=['Classic','Scout','Comet','Pixel','Bolt','Circuit','Prism','Mono'];
 let iconKind=0,iconColor=0;const iconKey=()=> 'pulse-icons-v1:'+(account()?.uid||'guest');
 function loadIcons(){try{const v=JSON.parse(root.localStorage.getItem(iconKey())||'{}');iconKind=int(v.kind,0,7)?v.kind:0;iconColor=int(v.color,0,7)?v.color:0}catch(_){}}
 function storeIcons(){try{root.localStorage.setItem(iconKey(),JSON.stringify({kind:iconKind,color:iconColor}))}catch(_){}}
 if(!preview)loadIcons();
 const stats=()=>Object.fromEntries(LEVELS.map((l,i)=>[i,campaignStats(l,i,settings.high)]));
 const record=()=>{if(preview||practice||recorded||activeCustom||p.level.previewLayout)return;recorded=true;const pct=p.win?100:clamp(Math.floor(p.x/p.level.end*100),0,99);settings.high=campaignRecord(p.level,selected,settings.high,pct);if(p.level.layoutVersion===8)root.FriendRanks?.recordBest(settings,'fr-pulse-v8-r'+p.level.campaignRevision+'-'+selected,pct);else if(p.level.layoutVersion===7||p.level.layoutVersion===6)root.FriendRanks?.recordBest(settings,'fr-pulse-'+selected,pct);save()};
 const start=(x=0)=>{attempt++;recorded=false;p=fresh(currentLevel(),x);acc=0;mode='run';delay=0;lastBeat=p.level.rev===2?Math.floor(p.musicTime*p.level.bpm/60)-1:Math.floor(x/p.level.beat)-1;trail=[];particles=[];flash=.35;hold=false;checkpointIndex=p.level.checkpoints.findIndex(q=>q>x);};
 function tone(freq,dur,vol,type='sine',slide=0){
  if(preview||muted||!settings.snd)return;
  try{const AC=root.AudioContext||root.webkitAudioContext;if(!AC)return;if(!audio)audio=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});if(audio.state!=='running')return;
   const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(audio.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+dur+.01)
  }catch(_){}
 }
 function beatSound(beat){
  const roots=[130.81,146.83,110,164.81,138.59,123.47,155.56,146.83,116.54,110,103.83,130.81],scale=[1,1,1.1892,.8909,1,1.4983,1.1892,.8909],n=roots[activeCustom?((activeCustom.bpm-90)%roots.length):selected]*scale[beat%8];
  tone(115,.15,.075,'sine',43);tone(n,.24,.035,'triangle');if(beat%2)tone(520,.06,.016,'square',210);
  tone(n*4,.12,.022,'triangle');if(beat%4===2)tone(n*6,.09,.016,'sine');
 }
 function burst(x,y,col,n){if(!settings.anim)return;n=Math.min(n,Math.max(0,72-particles.length));for(let j=0;j<n;j++){const a=j/n*Math.PI*2;particles.push({x,y,vx:Math.cos(a)*(80+j%4*22),vy:Math.sin(a)*(80+j%4*22),life:.52,col})}}
 function update(dt){
  elapsed+=dt;flash=Math.max(0,flash-dt);particles=particles.filter(a=>(a.life-=dt)>0);for(const a of particles){a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=dt*150}
  if(preview)return;
  if(mode==='dead'){delay-=dt;if(delay<=0)start(practice?checkpoint:0);return}
  if(mode!=='run')return;
  const pressed=keys();const down=hold||!!(pressed?.Space||pressed?.ArrowUp||pressed?.KeyW)||!!touch?.();
  acc+=Math.min(dt,.05);while(acc>=STEP&&!p.dead&&!p.win){const was=p.on,oldOrb=p.orb,oldPortal=p.portalIndex;step(p,down,STEP);acc-=STEP;if(p.orb!==undefined&&p.orb!==oldOrb){tone(700,.12,.045,'triangle',1040);burst(p.x+SIZE/2,p.y+SIZE/2,'#e9bd68',12)}if(p.portalIndex!==oldPortal){tone(440,.10,.025,'sine',880);trail=[]}if(was&&!p.on){tone(440,.09,.025,'triangle',660);burst(p.x+SIZE/2,p.y+SIZE,p.level.color,5)}}
  const beat=p.level.rev===2?Math.floor(p.musicTime*p.level.bpm/60):Math.floor(p.x/p.level.beat);if(beat!==lastBeat){lastBeat=beat;beatSound(beat)}
  if(practice&&p.level.rev===2){while(checkpointIndex>=0&&p.x>=p.level.checkpoints[checkpointIndex]){checkpoint=p.level.checkpoints[checkpointIndex++];if(checkpointIndex>=p.level.checkpoints.length)checkpointIndex=-1}}
  else if(practice&&checkpointIndex>=0&&p.x>=p.level.checkpoints[checkpointIndex]){const x=p.level.checkpoints[checkpointIndex];if(p.on&&p.support===FLOOR&&p.x<x+TILE){checkpoint=x;checkpointIndex++;if(checkpointIndex>=p.level.checkpoints.length)checkpointIndex=-1}else if(p.x>=x+TILE){checkpointIndex++;if(checkpointIndex>=p.level.checkpoints.length)checkpointIndex=-1}}
  if(settings.anim){trail.push({x:p.x,y:p.y,rot:p.rot,mode:p.mode||'cube',size:p.size??SIZE});if(trail.length>12)trail.shift()}
  if(p.dead){record();mode='dead';delay=.45;flash=.3;burst(p.x+SIZE/2,p.y+SIZE/2,p.level.color,28);tone(180,.23,.05,'triangle',50)}
  if(p.win){record();if(customOrigin==='editor'&&customDraftSig===signature(draft)){slots[slot].verified=customDraftSig;editorStatus=writeDrafts(editorUid,slots)?'Test geschafft! Veröffentlichung freigeschaltet.':'Test geschafft; lokales Speichern fehlgeschlagen.'}mode='win';flash=.45;burst(p.x+SIZE/2,p.y+SIZE/2,p.level.color,30);tone(523,.22,.06,'triangle',784)}
 }
 const rr=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}};
 const text=(s,x,y,size=14,col='#e9f4ff',weight=600,align='left')=>{c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};

 function chapterAt(l,at){return l.sections?.find(s=>at>=s.start&&at<s.end)||l.sections?.at(-1)}
 function scheme(l,at=0){const chapter=chapterAt(l,at);if(chapter?.visual)return chapter.visual.palette;if(l.visual?.version===1)return l.visual.palette;if(l.rev===2&&root.PulseCampaign){const seg=l.sections.find(q=>at>=q.start&&at<q.end)||l.sections.at(-1),p=root.PulseCampaign.palettes[seg.theme];return {color:p[0],alt:p[1],sky:p[2],ink:p[3]}}if(l.custom&&root.PulseCampaign){const q=root.PulseCampaign.palettes[l.themeIndex||0];return {color:q[0],alt:q[1],sky:q[2],ink:q[3]}}return {color:'#e1bb79',alt:'#638b91',sky:'#dce7e8',ink:'#405b67'}}
 function background(l,cam){
  const visual=chapterAt(l,cam+155)?.visual??l.visual;if(visual?.version===1){generatedBackdrop(c,visual,cam,W,H,FLOOR);return}
  const a=scheme(l,cam+155),idx=Math.max(0,LEVELS.indexOf(l)),style=idx%6;
  const sky=c.createLinearGradient(0,0,0,FLOOR);sky.addColorStop(0,a.sky);sky.addColorStop(1,'#f8f6e9');c.fillStyle=sky;c.fillRect(0,0,W,H);
  c.save();const shift=((cam*.15)%230+230)%230;c.fillStyle=a.alt;c.globalAlpha=.15;
  for(let i=-1;i<6;i++){
   const x=i*230-shift,h=85+((i+idx+12)%4)*25,y=FLOOR-h;
   if(style===0){c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x+48,y+25);c.lineTo(x+105,y-55);c.lineTo(x+230,FLOOR);c.closePath();c.fill()}
   else if(style===1){c.fillRect(x+30,y-20,76,h+20);c.fillRect(x+115,y+28,53,h-28);c.fillRect(x+42,y-34,52,14)}
   else if(style===2){c.beginPath();c.moveTo(x,FLOOR);c.quadraticCurveTo(x+110,y-155,x+230,FLOOR);c.closePath();c.fill()}
   else if(style===3){c.save();c.translate(x+100,y+20);c.rotate(Math.PI/4);c.fillRect(-55,-55,110,110);c.restore();c.fillRect(x+84,y+54,32,h)}
   else if(style===4){c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x,y+30);c.lineTo(x+45,y+30);c.lineTo(x+45,y-22);c.lineTo(x+110,y-22);c.lineTo(x+110,y+53);c.lineTo(x+190,y+53);c.lineTo(x+190,FLOOR);c.closePath();c.fill()}
   else{c.fillRect(x+15,y-30,16,h+30);c.fillRect(x+185,y-30,16,h+30);c.beginPath();c.arc(x+108,y-29,83,Math.PI,0);c.lineWidth=16;c.strokeStyle=a.alt;c.stroke()}
  }
  c.globalAlpha=.10;c.fillStyle=a.ink;const p=((cam*.055)%96+96)%96;
  for(let x=-p;x<W;x+=96)for(let y=72;y<FLOOR;y+=96){c.beginPath();c.arc(x+8,y,2,0,Math.PI*2);c.fill()}
  c.restore()
 }
 function floor(l,cam){const a=scheme(l,cam+155);let left=-400;const spans=[];for(const g of l.gaps){spans.push([left,g.x]);left=g.x+g.w}spans.push([left,l.end+600]);for(const [v,b] of spans){const x=Math.max(-10,v-cam),end=Math.min(W+10,b-cam);if(end<=x)continue;c.fillStyle=a.ink;c.fillRect(x,FLOOR,end-x,H-FLOOR);c.save();c.beginPath();c.rect(x,FLOOR,end-x,H-FLOOR);c.clip();c.strokeStyle='#ffffff18';c.lineWidth=1;c.beginPath();for(let k=Math.floor((x+cam)/32)*32-cam;k<end+32;k+=32){c.moveTo(k,FLOOR);c.lineTo(k,H)}for(let y=FLOOR+32;y<H;y+=32){c.moveTo(x,y);c.lineTo(end,y)}c.stroke();c.restore();c.fillStyle=a.alt;c.fillRect(x,FLOOR,end-x,8);c.fillStyle='#f8f6ef';c.fillRect(x,FLOOR,end-x,2)}}
 function obstacle(o,l,cam){const x=o.x-cam,y=o.y;if(x+o.w<-20||x>W+20)return;const a=scheme(l,o.x);c.lineJoin='round';
  if((o.type==='hazard'||o.type==='ramp')&&o.vertices){polygonObstacle(c,o,x,y,a);return}
  if(o.type==='deco'){c.save();c.globalAlpha*=.55;c.fillStyle=o.triggerColor??a.alt;c.strokeStyle=a.ink;c.lineWidth=1.5;if(o.style==='Y'){c.beginPath();c.arc(x+16,y+16,7,0,Math.PI*2);c.fill();c.stroke()}else if(o.style==='Z'){c.fillRect(x+13,y+4,6,24);c.fillRect(x+4,y+13,24,6)}else if(o.style==='I'){c.strokeRect(x+3,y+3,26,26);c.strokeRect(x+7,y+7,18,18)}else{c.beginPath();c.moveTo(x+16,y+3);c.lineTo(x+29,y+16);c.lineTo(x+16,y+29);c.lineTo(x+3,y+16);c.closePath();c.fill();c.stroke()}c.restore();return}
  if(o.type==='saw'){const radius=Math.min(o.w,o.h)/2,cx=x+o.w/2,cy=y+o.h/2;c.beginPath();for(let j=0;j<24;j++){const a0=j*Math.PI/12,r=radius*(j%2?.75:1),xx=cx+Math.cos(a0)*r,yy=cy+Math.sin(a0)*r;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.closePath();c.fillStyle=a.ink;c.fill();c.strokeStyle='#fff9';c.stroke();c.beginPath();c.arc(cx,cy,radius*.375,0,Math.PI*2);c.fillStyle=a.color;c.fill();return}
  if(o.type==='pad'&&(o.effect==='gravity'||o.mount==='ceiling')){rr(x,y,o.w,o.h,2,o.effect==='gravity'?'#86b4e1':'#9bd8be','#fff6c2');c.strokeStyle='#31495a';c.lineWidth=1.5;for(let i=8;i<o.w;i+=16){c.beginPath();c.moveTo(x+i-3,y+4);c.lineTo(x+i,y+(o.mount==='ceiling'?7:1));c.lineTo(x+i+3,y+4);c.stroke()}return}
  if(o.type==='pad'&&o.grid){rr(x,y,o.w,o.h,2,o.strength>=1000?'#f39b87':o.strength<=650?'#e7afd3':'#e3b65f','#fff6c2');return}
  if(o.type==='spike'&&o.direction){const pts=spikePoints(o).map(([xx,yy])=>[xx-cam,yy]);c.beginPath();pts.forEach(([xx,yy],j)=>j?c.lineTo(xx,yy):c.moveTo(xx,yy));c.closePath();c.fillStyle=a.ink;c.fill();c.strokeStyle='#f9f8ef';c.lineWidth=1.5;c.stroke();return}
  if(o.type==='orb'){c.beginPath();c.arc(x+o.w/2,y+o.h/2,14,0,Math.PI*2);c.fillStyle=o.effect==='teleport'?'#f5f6fb':o.effect==='gravityDash'?'#c5a5ec':o.effect==='dash'?'#65d6ca':o.effect==='gravity'?'#86b4e1':o.effect==='reverse'?'#91d6ad':o.strength>=820?'#f4b39a':o.strength<=660?'#e7afd3':'#f4e0a0';c.fill();c.strokeStyle='#806b3d';c.lineWidth=2;c.stroke();c.beginPath();c.arc(x+o.w/2,y+o.h/2,6,0,Math.PI*2);c.strokeStyle='#fffaf0';c.stroke();if(o.effect==='teleport'){c.beginPath();c.moveTo(x+o.w/2,y+o.h/2-7);c.lineTo(x+o.w/2,y+o.h/2+7);c.moveTo(x+o.w/2-4,y+o.h/2-3);c.lineTo(x+o.w/2,y+o.h/2-7);c.lineTo(x+o.w/2+4,y+o.h/2-3);c.moveTo(x+o.w/2-4,y+o.h/2+3);c.lineTo(x+o.w/2,y+o.h/2+7);c.lineTo(x+o.w/2+4,y+o.h/2+3);c.strokeStyle='#405666';c.stroke()}else if(o.effect==='dash'||o.effect==='gravityDash'){c.beginPath();c.moveTo(x+o.w/2-5,y+o.h/2-4);c.lineTo(x+o.w/2+3,y+o.h/2);c.lineTo(x+o.w/2-5,y+o.h/2+4);if(o.effect==='gravityDash'){c.moveTo(x+o.w/2,y+o.h/2-7);c.lineTo(x+o.w/2,y+o.h/2+7)}c.stroke()}else if(o.effect==='gravity'||o.effect==='reverse'){c.beginPath();c.moveTo(x+o.w/2-4,y+o.h/2);c.lineTo(x+o.w/2,y+o.h/2+(o.effect==='gravity'?-5:5));c.lineTo(x+o.w/2+4,y+o.h/2);c.stroke()}return}
  if(o.type==='spike'){const bot=y+o.h;c.beginPath();c.moveTo(x,bot);c.lineTo(x+o.w/2,y);c.lineTo(x+o.w,bot);c.closePath();c.fillStyle=a.ink;c.fill();c.strokeStyle='#f9f8ef';c.lineWidth=1.7;c.stroke();c.beginPath();c.moveTo(x+o.w/2,y+9);c.lineTo(x+o.w-6,bot-4);c.lineTo(x+6,bot-4);c.closePath();c.fillStyle=a.color;c.fill()}
  else if(o.type==='block'||o.type==='hazard'){
   if(l.visual?.version===1&&generatedBlock(c,o,x,y,a))return;
   const style=o.style||l.architecture||'classic',w=o.w,h=o.h,edge=o.side==='top'?y+h-4:y;
   c.fillStyle=a.ink;c.fillRect(x,y,w,h);c.strokeStyle='#f8f7ed';c.lineWidth=1.6;c.strokeRect(x+.8,y+.8,w-1.6,h-1.6);
   if(h>12&&w>12){
    c.save();c.beginPath();c.rect(x+4,y+4,w-8,h-8);c.clip();c.fillStyle=a.alt;c.fillRect(x+4,y+4,w-8,h-8);
    if(style==='masonry'||style==='arches'){
     c.strokeStyle=a.ink+'88';c.lineWidth=1.5;
     for(let yy=y+24,n=0;yy<y+h;yy+=24,n++){c.beginPath();c.moveTo(x,yy);c.lineTo(x+w,yy);c.stroke();for(let xx=x+((n%2)*22);xx<x+w;xx+=44){c.beginPath();c.moveTo(xx,yy-24);c.lineTo(xx,yy);c.stroke()}}
     if(style==='arches'&&w>=90&&h>=48){c.fillStyle=a.ink+'65';for(let xx=x+18;xx<x+w-20;xx+=54){c.beginPath();c.moveTo(xx,y+h-5);c.lineTo(xx,y+24);c.quadraticCurveTo(xx+17,y+4,xx+34,y+24);c.lineTo(xx+34,y+h-5);c.closePath();c.fill()}}
    }else if(style==='industrial'||style==='station'){
     c.strokeStyle=a.ink+'aa';c.lineWidth=3;
     for(let xx=x+12;xx<x+w;xx+=48){c.beginPath();c.moveTo(xx,y+5);c.lineTo(xx+34,y+h-5);c.moveTo(xx+34,y+5);c.lineTo(xx,y+h-5);c.stroke()}
     c.fillStyle=a.ink;c.fillRect(x+4,y+4,w-8,6);c.fillRect(x+4,y+h-10,w-8,6);
     for(let xx=x+12;xx<x+w-6;xx+=28){c.fillStyle=a.color;c.fillRect(xx,y+6,4,3);c.fillRect(xx,y+h-9,4,3)}
     if(style==='station'&&h>=30){c.fillStyle='#e6e9e5';for(let xx=x+15;xx<x+w-8;xx+=32)c.fillRect(xx,y+h*.45,12,5)}
    }else if(style==='crystal'){
     for(let xx=x-20;xx<x+w+20;xx+=37){c.beginPath();c.moveTo(xx,y+h);c.lineTo(xx+18,y+4);c.lineTo(xx+37,y+h);c.closePath();c.fillStyle=(Math.round(xx/37)%2)?a.color+'88':a.ink+'88';c.fill()}
     c.strokeStyle='#ffffff65';c.lineWidth=1;c.beginPath();c.moveTo(x+4,y+h-5);c.lineTo(x+w-4,y+5);c.stroke()
    }else if(style==='glass'){c.fillStyle='#b9e3ed88';c.fillRect(x+4,y+4,w-8,h-8);c.strokeStyle='#ffffffaa';c.beginPath();c.moveTo(x+7,y+h-8);c.lineTo(x+w-8,y+7);c.stroke()
    }else if(style==='garden'){
     c.fillStyle=a.ink+'66';c.fillRect(x+4,y+h*.65,w-8,h*.35);
     c.strokeStyle='#c8df9b';c.lineWidth=2;for(let xx=x+12;xx<x+w;xx+=18){c.beginPath();c.moveTo(xx,y+4);c.quadraticCurveTo(xx+6,y+14,xx-2,y+25);c.stroke()}
    }else if(style==='city'){
     c.fillStyle=a.ink+'77';for(let xx=x+13;xx<x+w;xx+=19)for(let yy=y+12;yy<y+h;yy+=18)c.fillRect(xx,yy,7,9)
    }else{
     c.strokeStyle='#ffffff55';c.lineWidth=1;for(let xx=x+32;xx<x+w;xx+=32){c.beginPath();c.moveTo(xx,y+5);c.lineTo(xx,y+h-5);c.stroke()}for(let yy=y+32;yy<y+h;yy+=32){c.beginPath();c.moveTo(x+5,yy);c.lineTo(x+w-5,yy);c.stroke()}
    }
    c.restore()
   }
   if(o.side==='island'){c.fillStyle=a.color;c.fillRect(x+3,y+3,w-6,4);c.fillRect(x+3,y+h-7,w-6,4)}
   else if(o.type==='hazard'&&h>4){c.fillStyle=a.color;c.fillRect(x,edge,w,4)}
   else if(o.type==='block'&&h>7){c.fillStyle=a.color;c.fillRect(x+2,y+2,w-4,3)}
  }
  else{rr(x,FLOOR-7,o.w,7,3,'#e3b65f','#fff6c2');c.strokeStyle='#826437';c.lineWidth=2;for(let j=0;j<2;j++){const q=x+7+j*12;c.beginPath();c.moveTo(q-4,FLOOR-12);c.lineTo(q,FLOOR-17);c.lineTo(q+4,FLOOR-12);c.stroke()}}
 }
 function cube(x,y,rot,l,alpha=1,kind='cube',variant=iconKind,col=iconColors[iconColor],bodySize=SIZE){c.save();c.globalAlpha=alpha;c.translate(x+bodySize/2,y+bodySize/2);c.rotate(rot);c.scale(bodySize/SIZE,bodySize/SIZE);const ink='#293e4b';
  if(kind==='ship'||kind==='wave'){c.beginPath();c.moveTo(-16,-10);c.lineTo(16,0);c.lineTo(-16,10);c.lineTo(kind==='wave'?-5:-10,0);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();if(kind==='ship'){rr(-11,-7,12,10,3,'#edf2ed',ink);c.fillStyle='#f1cf80';c.fillRect(-20,-3,6,6)}}
  else if(kind==='ufo'){rr(-16,0,32,12,6,col,ink);rr(-10,-13,20,17,8,'#e7f1ed',ink);rr(-15,5,30,5,2,col,ink)}
  else if(kind==='swing'){c.beginPath();c.moveTo(-14,-10);c.lineTo(13,-6);c.lineTo(15,0);c.lineTo(13,6);c.lineTo(-14,10);c.lineTo(-8,0);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();rr(-5,-5,12,10,5,'#fff8da',ink);c.beginPath();c.moveTo(-14,-5);c.lineTo(-19,0);c.lineTo(-14,5);c.stroke()}
  else if(kind==='spider'){c.strokeStyle=ink;c.lineWidth=3;c.beginPath();for(const sign of [-1,1])for(let i=0;i<3;i++){const y=-8+i*8;c.moveTo(sign*8,y);c.lineTo(sign*13,y-4);c.lineTo(sign*15,y+2)}c.stroke();rr(-10,-12,20,24,5,col,ink);c.fillStyle=ink;c.fillRect(-6,-5,4,4);c.fillRect(2,-5,4,4)}
  else if(kind==='ball'){c.beginPath();c.arc(0,0,14,0,Math.PI*2);c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.moveTo(0,-10);c.lineTo(0,10);c.stroke();c.beginPath();c.arc(0,0,4,0,Math.PI*2);c.fillStyle=ink;c.fill()}
  else if(kind==='robot'){rr(-13,-15,26,24,4,col,ink);rr(-9,-10,18,10,2,ink);c.fillStyle='#fff8da';c.fillRect(-7,-8,4,5);c.fillRect(3,-8,4,5);rr(-12,9,9,6,1,ink);rr(3,9,9,6,1,ink)}
  else{rr(-15,-15,30,30,variant===3?0:variant===6?8:3,col,ink);rr(-11,-11,22,22,variant===6?6:1,variant===7?'#e9e9e4':ink);c.fillStyle=variant===7?ink:col;
  if(variant===1){c.fillRect(-8,-7,5,5);c.fillRect(3,-7,5,5);c.fillRect(-8,4,16,3)}else if(variant===2){c.beginPath();c.moveTo(-8,6);c.lineTo(0,-9);c.lineTo(8,6);c.closePath();c.fill()}else if(variant===3){for(let j=0;j<3;j++)for(let k=0;k<3;k++)if((j+k)%2===0)c.fillRect(-9+j*6,-9+k*6,5,5)}else if(variant===4){c.beginPath();c.moveTo(1,-10);c.lineTo(-8,2);c.lineTo(-1,2);c.lineTo(-3,10);c.lineTo(8,-3);c.lineTo(1,-3);c.closePath();c.fill()}else if(variant===5){c.fillRect(-8,-7,16,3);c.fillRect(-8,0,5,7);c.fillRect(3,0,5,7)}else if(variant===6){c.beginPath();c.moveTo(0,-9);c.lineTo(9,0);c.lineTo(0,9);c.lineTo(-9,0);c.closePath();c.fill()}else{c.fillRect(-8,-7,6,8);c.fillRect(2,-7,6,8);c.fillRect(-8,6,16,2)}}c.restore()}
 function drawLevelObject(o,l,cam,time){
  if(o.type!=='deco'||o.visualGroup===undefined){obstacle(o,l,cam);return}
  const cx=o.x-cam+o.w/2,cy=o.y+o.h/2;
  if(cx<-100||cx>W+100)return;
  const v=root.PulseCampaign.visualState(o,time,l,scheme(l,o.x).alt);
  if(v.opacity<=0)return;
  c.save();c.globalAlpha*=v.opacity;c.translate(cx,cy);c.rotate(v.rotation*Math.PI/180);c.scale(v.scale,v.scale);c.translate(-cx,-cy);obstacle({...o,triggerColor:v.color},l,cam);c.restore();
 }
 const visibility=new WeakMap();
 function visibleRange(l,cam){let prefix=visibility.get(l);if(!prefix){let right=-Infinity;prefix=l.objects.map(o=>right=Math.max(right,o.x+o.w));visibility.set(l,prefix)}let lo=0,hi=prefix.length;while(lo<hi){const m=(lo+hi)>>>1;if(prefix[m]<cam-100)lo=m+1;else hi=m}return lo}
 function scene(l,cam,hero,cover=false){background(l,cam);floor(l,cam);for(let i=visibleRange(l,cam);i<l.objects.length;i++){const o=l.objects[i];if(o.x>cam+W+100)break;if(o.x+o.w<cam-100)continue;if(o.type==='orb'&&i===hero.orb&&!cover){c.save();c.globalAlpha=.38;obstacle(o,l,cam);c.restore()}else drawLevelObject(o,l,cam,hero.musicTime??0)}
  for(const o of [...(l.movingPlatforms??[]),...(l.movingHazards??[])])obstacle(root.PulseCampaign.motionPosition(o,hero.musicTime??0,l),l,cam);
  for(const o of l.physicalHazards??[]){const p=root.PulseCampaign.physicalPose(o,hero.musicTime??0,l);if(p.type==='saw'){const x=p.cx-cam;c.save();c.translate(x,p.cy);c.rotate(p.angle);c.translate(-x,-p.cy);obstacle(p,l,cam);c.restore()}else obstacle(p,l,cam)}
  if(l.rev===2){const sec=l.sections.find(q=>hero.x>=q.start&&hero.x<q.end);if(sec&&(sec.gravity===-1||hero.gravity===-1||hero.dual||['ship','wave','ufo','ball','spider','swing','dual','dualWave'].includes(sec.mode))){c.fillStyle=scheme(l,hero.x).ink;c.fillRect(0,48,W,6)}for(const q of l.portals){if(q.x===0)continue;const x=q.x-cam;if(x<-35||x>W+35)continue;const col=q.kind==='teleport'?'#b09ae8':q.kind==='size'?'#a1ce91':q.kind==='gravity'?'#86b4c6':root.PulseCampaign.modeColors[q.mode],cy=q.teleportY??q.y??(['ship','wave','ufo','ball','spider','swing','dual','dualWave'].includes(q.mode)?210:FLOOR-62);c.beginPath();c.ellipse(x,cy,12,58,0,0,Math.PI*2);c.strokeStyle='#fffdf4';c.lineWidth=8;c.stroke();c.strokeStyle=col;c.lineWidth=4;c.stroke();rr(x-47,cy-88,94,24,6,'#405363');text((q.kind==='teleport'?'TELEPORT':q.size!==undefined?(q.size===20?'MINI':'NORMAL'):q.kind==='gravity'?(q.gravity===-1?'GRAV ↑':'GRAV ↓'):q.kind==='speed'?'TEMPO':q.mode==='dualCustom'?q.dualModes.map(m=>root.PulseCampaign.modeLabels[m]).join('/') :root.PulseCampaign.modeLabels[q.mode])+' '+['0.8×','1×','1.25×','1.5×'][q.speedTier],x,cy-76,11,'#fff',750,'center')}}
  const fx=l.end-cam;if(fx>-30&&fx<W+30){c.strokeStyle='#b8a164';c.lineWidth=6;c.beginPath();c.ellipse(fx+12,FLOOR-60,16,64,0,0,Math.PI*2);c.stroke()}
  if(practice&&!cover&&l.practiceGuide){c.save();for(const q of l.practiceGuide){const x=q.x-cam;if(x<-20||x>W+20)continue;if(q.kind==='flight'){c.fillStyle='#ffffff90';c.beginPath();c.arc(x,q.y,2.4,0,Math.PI*2);c.fill()}else{c.strokeStyle='#fff9df';c.fillStyle='#a57532';c.lineWidth=1.5;c.beginPath();c.moveTo(x,q.y+19);c.lineTo(x-6,q.y+28);c.lineTo(x+6,q.y+28);c.closePath();c.fill();c.stroke()}}c.restore()}
  if(practice&&!cover&&checkpoint>0){const x=checkpoint-cam;if(x>0&&x<W){c.strokeStyle='#438365';c.beginPath();c.moveTo(x,FLOOR);c.lineTo(x,FLOOR-55);c.stroke();c.fillStyle='#438365';c.fillRect(x,FLOOR-55,20,12)}}
  if(!cover&&trail.length>1&&settings.anim){c.beginPath();trail.forEach((t,i)=>{const x=t.x-cam+(t.size??SIZE)/2,y=t.y+(t.size??SIZE)/2;i?c.lineTo(x,y):c.moveTo(x,y)});c.strokeStyle=iconColors[iconColor];c.globalAlpha=.55;c.lineWidth=hero.mode==='wave'?4:2;c.stroke();c.globalAlpha=1}
  if(!cover&&hero.dash>0){const size=hero.size??SIZE;c.save();c.strokeStyle='#65d6ca';c.globalAlpha=.65;c.lineWidth=3;c.beginPath();c.moveTo(hero.x-cam-26,hero.y+size/2);c.lineTo(hero.x-cam-4,hero.y+size/2);c.stroke();c.restore()}if(mode!=='dead'||cover){cube(hero.x-cam,hero.y,hero.rot,l,1,hero.primaryMode??(hero.dual?'ship':hero.mode||'cube'),iconKind,iconColors[iconColor],hero.size??SIZE);if(hero.dual)cube(hero.dual.x-cam,hero.dual.y,hero.dual.rot,l,1,hero.dual.mode,iconKind,l.alt,hero.dual.size??SIZE)}if(!cover)for(const a of particles){c.globalAlpha=clamp(a.life/.52,0,1);c.fillStyle=a.col;c.fillRect(a.x-cam,a.y,4,4);c.globalAlpha=1}
 }
 function button(x,y,w,h,label,active=false,color='#e6bb79',size=15){rr(x,y,w,h,9,active?color:'#405666',active?'#ba9d6c':'#708493');text(label,x+w/2,y+h/2,size,active?'#293c49':'#f6f6f0',800,'center')}
 function meter(x,y,w,progress,col){rr(x,y,w,9,4,'#ffffff22');if(progress>0)rr(x,y,Math.max(3,w*clamp(progress,0,1)),9,4,col)}

 function status(msg){editorStatus=msg;confirmUnpublish=false}
 function persist(){slots[slot].d=cleanDraft(draft);if(!writeDrafts(editorUid,slots))status('Speicher nicht verfügbar – Entwurf nur in dieser Sitzung.')}
 function openEditor(){
  activeCustom=null;customOrigin=null;const uid=account()?.uid||null;
  if(!slots.length||editorUid!==uid){editorUid=uid;slots=readDrafts(uid);structures=readStructures(uid);structureIndex=0;slot=0}
  draft=migrateDraft(slots[slot].d);if(slots[slot].d.v!==2){slots[slot].verified=null;persist()}offset=0;undo=[];redo=[];selection=null;selectionStart=null;clipboard=null;buildAction='select';propertyCell=null;libraryOpen=false;confirmStructureDelete=false;lastCell=-1;busy=false;epoch++;mode='editor';status('Bauteil wählen und in ein beliebiges Rasterfeld setzen.');
 }
 function change(next){if(!validDraft(next)||signature(next)===signature(draft))return;undo.push(cleanDraft(draft));if(undo.length>80)undo.shift();redo=[];draft=cleanDraft(next);slots[slot].verified=null;persist();confirmUnpublish=false;editorStatus='Entwurf geändert · vor Veröffentlichung testen.'}
 function historyEdit(from,to){if(!from.length)return;to.push(cleanDraft(draft));draft=from.pop();selection=null;selectionStart=null;buildAction='select';slots[slot].verified=null;offset=clamp(offset,0,Math.max(0,columns(draft)-COLS));persist();status('Entwurf geändert · erneut testen.')}
 function switchSlot(){persist();slot=(slot+1)%DRAFT_SLOTS;draft=migrateDraft(slots[slot].d);if(slots[slot].d.v!==2){slots[slot].verified=null;persist()}undo=[];redo=[];selection=null;selectionStart=null;buildAction='select';offset=0;status('Entwurf '+(slot+1)+' geladen.')}
 function buildCell(x,y){if(x<GRID_X||x>=GRID_X+COLS*CELL||y<GRID_Y||y>=GRID_Y+ROWS*CELL)return null;const col=offset+Math.floor((x-GRID_X)/CELL),row=ROWS-1-Math.floor((y-GRID_Y)/CELL);return int(col,8,columns(draft)-7)?{col,row}:null}
 function propertyFields(code){
  const k=paramKind(code),group=['Gruppe',0,0,k==='motion'?9:8,1];
  if(k==='motion')return [group,...(code==='-'?[]:[['X (Felder)',1,-8,8,1]]),['Y (Felder)',2,-8,8,1],['Periode (s)',3,5,600,1],['Wartezeit (s)',4,0,600,1],['Bewegung',5,0,3,1],...(code==='-'?[]:[['Form-Gruppe',6,0,9,1]])];
  if(k==='visual')return [group,['Dauer (s)',3,0,600,1],['Übergang',5,0,1,1],code==='!'?['Winkel',6,-3600,3600,15]:code==='?'?['Größe %',6,25,300,5]:code===':'?['Farbe',6,0,7,1]:['Sichtbar %',6,0,100,5]];
  return [group];
 }
 function propertyValues(){
  if(!propertyCell)return null;
  const {col,row}=propertyCell,code=codeAt(draft,col,row),a=parseParams(draft)?.get(col*ROWS+row)??paramDefaults(code,row);
  return a?{col,row,code,a,fields:propertyFields(code)}:null;
 }
 function drawProperties(){
  const p=propertyValues();if(!p){propertyCell=null;return}
  text('Objektparameter',705,138,12,'#405b67',800,'center');
  p.fields.forEach(([label,i],j)=>{
   const stride=p.fields.length>6?27:31,y=151+j*stride,v=p.a[i];let val=String(v);
   if(i===0)val=v===9?'Immer':v===0?'Standard':String(v);
   if(i===3||i===4)val=(v/10).toFixed(1);
   if(i===5)val=paramKind(p.code)==='motion'?['Loop weich','Loop linear','Einmal weich','Einmal linear'][v]:v?'Linear':'Weich';
   if(i===6&&p.code===':')val=PARAM_COLORS[v];if(i===6&&paramKind(p.code)==='motion')val=v===0?'Aus':v===1?'Standard':String(v-1);
   text(label,705,y+5,9,'#405b67',750,'center');button(631,y+10,26,16,'−',false,'#dfbd80',11);button(751,y+10,26,16,'+',false,'#dfbd80',11);text(val,705,y+18,10,'#405b67',800,'center');
  });
  button(631,347,71,25,'Zurück',false,'#dfbd80',10);button(706,347,71,25,paramKind(p.code)==='physical'&&!parseParams(draft)?.has(p.col*ROWS+p.row)?'Aktivieren':'Reset',false,'#dfbd80',10);
 }
 function propertyClick(x,y){
  const p=propertyValues();if(!p)return;
  if(y>=347&&y<373){if(x<706)propertyCell=null;else change(setCellParams(draft,p.col,p.row,paramKind(p.code)==='physical'&&!parseParams(draft)?.has(p.col*ROWS+p.row)?p.a:null));return}
  const stride=p.fields.length>6?27:31,j=Math.floor((y-151)/stride),f=p.fields[j];if(!f||y<151+j*stride+10||y>=151+j*stride+26||x>=657&&x<751)return;
  const [,i,min,max,step]=f,a=p.a.slice();a[i]=clamp(a[i]+(x<657?-step:step),min,max);
  const next=setCellParams(draft,p.col,p.row,a);if(next===draft){status('Parameter ungültig oder Limit erreicht.');return}change(next);
 }
 function structureEntries(){return [...BUILTIN_STRUCTURES.map(a=>({...a,builtin:true})),...structures]}
 function librarySelect(delta){const entries=structureEntries();structureIndex=(structureIndex+delta+entries.length)%entries.length;confirmStructureDelete=false}
 function saveSelection(){
  const next=addStructure(structures,readRegion(draft,selection));
  if(!next){status('Leere Auswahl oder Bibliothek voll (24 eigene).');return}
  structures=next;structureIndex=BUILTIN_STRUCTURES.length+next.length-1;libraryOpen=true;confirmStructureDelete=false;
  status(writeStructures(editorUid,structures)?'Baugruppe gespeichert.':'Baugruppe nur in dieser Sitzung gespeichert.');
 }
 function libraryAction(action){
  const entry=structureEntries()[structureIndex];
  if(action==='prev'||action==='next'){librarySelect(action==='prev'?-1:1);return}
  if(action==='back'){libraryOpen=false;confirmStructureDelete=false;return}
  if(action==='save'){saveSelection();return}
  if(!entry)return;
  if(action==='insert'){clipboard=cleanStructureClip(entry.clip);if(!clipboard)return;libraryOpen=false;buildAction='paste';confirmStructureDelete=false;status('Vorlage: untere linke Zielecke antippen.');return}
  if(action==='delete'){
   if(entry.builtin){status('Standardvorlagen bleiben erhalten.');return}
   if(!confirmStructureDelete){confirmStructureDelete=true;status('Erneut Löschen antippen zum Bestätigen.');return}
   structures=structures.filter(a=>a.id!==entry.id);structureIndex=Math.min(structureIndex,structureEntries().length-1);confirmStructureDelete=false;
   status(writeStructures(editorUid,structures)?'Vorlage gelöscht.':'Nur in dieser Sitzung gelöscht.');
  }
 }
 function drawLibrary(){
  const entry=structureEntries()[structureIndex];if(!entry)return;
  text(entry.name,705,143,12,'#405b67',800,'center');
  text((structureIndex+1)+' / '+structureEntries().length+' · '+(entry.builtin?'Standard':'Eigen'),705,159,10,'#405b67',700,'center');
  const clip=entry.clip,unit=Math.min(132/clip.w,100/clip.h),ox=705-clip.w*unit/2,oy=275-clip.h*unit;
  c.fillStyle='#b9c9cf';c.fillRect(ox,oy,clip.w*unit,clip.h*unit);
  for(const a of clip.cells){c.fillStyle=isPortal(a.code)?'#9875ae':'1MLWXHQyz,;'.includes(a.code)?'#bd695d':'RYZI'.includes(a.code)?'#d8b77d':'#527c93';c.fillRect(ox+a.x*unit,oy+(clip.h-a.y-1)*unit,Math.max(1,unit-1),Math.max(1,unit-1))}
  text(clip.w+' × '+clip.h+' · '+clip.cells.length+' Objekte',705,287,10,'#405b67',700,'center');
  button(631,295,71,22,'‹',false,'#dfbd80',11);button(706,295,71,22,'›',false,'#dfbd80',11);
  button(631,320,71,24,'Einfügen',false,'#dfbd80',10);button(706,320,71,24,confirmStructureDelete?'Sicher?':'Löschen',confirmStructureDelete,'#dfbd80',10);
  button(631,347,71,25,'Zurück',false,'#dfbd80',10);button(706,347,71,25,'Speichern',false,'#dfbd80',10);
 }
 function libraryClick(x,y){
  if(x<631||x>=781)return;
  if(y>=295&&y<317)libraryAction(x<706?'prev':'next');
  else if(y>=320&&y<344)libraryAction(x<706?'insert':'delete');
  else if(y>=347&&y<373)libraryAction(x<706?'back':'save');
 }
 function chooseBuild(action){
  if(action==='props'){if(!selection||selection.w!==1||selection.h!==1||!paramKind(codeAt(draft,selection.x,selection.y))){status('Ein Hindernis, bewegliches Objekt, Trigger oder Deko markieren.');return}propertyCell={col:selection.x,row:selection.y};libraryOpen=false;return}
  if(action==='library'){libraryOpen=true;confirmStructureDelete=false;return}
  if(action==='save'){saveSelection();return}
  if(action==='select'||action==='clear'){selection=null;selectionStart=null;buildAction='select';status('Bereich durch Ziehen markieren.');return}
  if(action==='paste'){if(!clipboard){status('Zuerst einen Bereich kopieren.');return}buildAction='paste';status('Ziel: untere linke Ecke antippen.');return}
  if(!selection){status('Zuerst einen Bereich markieren.');return}
  const clip=readRegion(draft,selection);if(!clip)return;
  if(action==='copy'){clipboard=clip;status(clip.cells.length+' Objekte kopiert.');return}
  if(action==='move'){buildAction='move';status('Ziel: untere linke Ecke antippen.');return}
  if(action==='delete'){change(eraseRegion(draft,selection));selection=null;buildAction='select';return}
  const transformed=transformRegion(clip,action);if(!transformed){status('Diese Auswahl enthält nicht drehbare oder spiegelbare Bauteile.');return}
  applyRegion(transformed,selection.x,selection.y,selection);
 }
 function applyRegion(clip,col,row,source){
  const result=writeRegion(draft,clip,col,row,source);
  if(!result.ok){status(result.reason+' · keine Änderung.');return}
  change(result.draft);selection=result.region;buildAction='select';
 }
 function buildClick(x,y){
  const pos=buildCell(x,y);if(!pos)return;
  if(buildAction==='paste'){applyRegion(clipboard,pos.col,pos.row,null);return}
  if(buildAction==='move'){applyRegion(readRegion(draft,selection),pos.col,pos.row,selection);return}
  selectionStart=pos;selection=regionBounds(draft,pos);editorGesture='select';
 }
 function buildDrag(x,y){const pos=buildCell(x,y);if(pos&&selectionStart)selection=regionBounds(draft,selectionStart,pos)}
 function editCell(x,y){
  if(busy||x<GRID_X||x>=GRID_X+COLS*CELL||y<GRID_Y||y>=GRID_Y+ROWS*CELL)return;
  const col=offset+Math.floor((x-GRID_X)/CELL),row=ROWS-1-Math.floor((y-GRID_Y)/CELL),i=col*ROWS+row;
  if(col<8||col>=columns(draft)-6||i===lastCell)return;lastCell=i;
  if(tool==='4'&&row!==0){status('Bodenlücken nur in der untersten Reihe.');return}
  change(paintCell(draft,col,row,tool));
 }
 function scrollEditor(d){offset=clamp(offset+d,0,Math.max(0,columns(draft)-COLS));lastCell=-1}
 function mapJump(x){offset=clamp(Math.round((x-162)/476*columns(draft)-COLS/2),0,Math.max(0,columns(draft)-COLS));lastCell=-1}
 function resizeDraft(d){const n=columns(draft)+d;if(n<MIN_LENGTH||n>MAX_LENGTH)return;if(d<0&&/[^0]/.test(draft.tiles.slice((n-6)*ROWS))){status('Am Ende liegen Objekte. Entferne sie zuerst.');return}change({...draft,tiles:d>0?draft.tiles+'0'.repeat(d*ROWS):draft.tiles.slice(0,n*ROWS)});offset=clamp(offset,0,Math.max(0,n-COLS))}
 function testDraft(){
  if(!/[1-9A-Za-g]/.test(draft.tiles)){status('Platziere zuerst mindestens ein Hindernis.');return}
  activeCustom=customLevel(draft);customOrigin='editor';customDraftSig=signature(draft);practice=false;persist();launch()
 }
 async function publish(){
  if(busy)return;const a=account();if(!a||a.uid!==editorUid){status('Zum Veröffentlichen anmelden und Editor neu öffnen.');return}
  if(slots[slot].verified!==signature(draft)){status('Spiele diese Version zuerst im Test bis 100 %.');return}
  busy=true;const token=++epoch;const d=cleanDraft(draft),i=slot;editorStatus='Veröffentliche …';
  try{await a.db.ref(CUSTOM_PATH+'/'+a.uid+'_'+i).set({...d,owner:a.uid,slot:i,updated:{'.sv':'timestamp'}});if(!closed&&token===epoch)status('Online veröffentlicht! Unter Community spielbar.')}
  catch(e){if(!closed&&token===epoch)status(/PERMISSION/i.test(String(e.code||e.message))?'Online-Zugriff verweigert – Firebase-Regeln prüfen.':'Veröffentlichung fehlgeschlagen. Internet prüfen.')}
  finally{if(!closed&&token===epoch)busy=false}
 }
 async function unpublish(){
  if(busy)return;const a=account();if(!a||a.uid!==editorUid){status('Zum Entfernen anmelden.');return}
  if(!confirmUnpublish){confirmUnpublish=true;editorStatus='Erneut „Offline“ drücken, um Level zu entfernen.';return}
  busy=true;const token=++epoch;editorStatus='Entferne Veröffentlichung …';
  try{await a.db.ref(CUSTOM_PATH+'/'+a.uid+'_'+slot).remove();if(!closed&&token===epoch)status('Veröffentlichung entfernt. Entwurf bleibt erhalten.')}
  catch(e){if(!closed&&token===epoch)status('Entfernen fehlgeschlagen. Internet und Regeln prüfen.')}
  finally{if(!closed&&token===epoch)busy=false}
 }
 async function openCommunity(tab='latest'){
  activeCustom=null;customOrigin=null;mode='community';communityTab=tab;communityPage=0;community=[];communityStatus='Lade Level …';const token=++epoch;
  const a=account();if(!a){communityStatus='Melde dich im Games-Hub an, um Online-Level zu spielen.';return}
  try{
   let rows=[];
   if(tab==='mine'){const refs=Array.from({length:DRAFT_SLOTS},(_,i)=>a.db.ref(CUSTOM_PATH+'/'+a.uid+'_'+i));const snaps=await Promise.all(refs.map(ref=>ref.once('value')));for(const snap of snaps)if(snap.exists())rows.push({id:snap.key,data:snap.val()})}
   else {const snap=await a.db.ref(CUSTOM_PATH).orderByChild('updated').limitToLast(40).once('value');snap.forEach(child=>{rows.push({id:child.key,data:child.val()})})}
   if(closed||token!==epoch||mode!=='community'||account()?.uid!==a.uid)return;
   community=rows.filter(r=>validOnline(r.id,r.data)&&!a.blocked[r.data.owner]).sort((x,y)=>y.data.updated-x.data.updated);
   communityStatus=community.length?'':'Noch keine veröffentlichten Level.';
  }catch(e){if(!closed&&token===epoch&&mode==='community')communityStatus=/PERMISSION/i.test(String(e.code||e.message))?'Online-Zugriff verweigert – Firebase-Regeln prüfen.':'Level konnten nicht geladen werden.'}
 }
 function playOnline(entry){if(!entry||!validOnline(entry.id,entry.data)||!account())return;activeCustom=customLevel(entry.data);customOrigin='community';practice=false;launch()}
 function returnFromCustom(){
  const from=customOrigin;activeCustom=null;customOrigin=null;hold=false;
  if(from==='editor'){mode='editor';return}
  if(from==='community'){mode='community';return}
  mode='select'
 }
 function editorDraw(){
  if(!editorCache||editorCache.d!==draft)editorCache={d:draft,l:customLevel(draft)};
  const l=editorCache.l,pal=scheme(l,offset*TILE),n=columns(draft);
  c.fillStyle='#e9eef0';c.fillRect(0,0,W,H);
  text('LEVEL-EDITOR',20,24,24,'#314b59',900);text(title(draft),415,25,18,'#425b68',800,'center');button(662,8,120,34,'‹ MENÜ');
  button(16,48,120,34,'Entwurf '+(slot+1)+'/5');button(142,48,102,34,'Name ↻');button(250,48,104,34,'Farbe ↻');
  button(360,48,90,34,SPEED_NAMES[draft.speed]);button(456,48,118,34,draft.bpm+' BPM');button(580,48,96,34,'Undo');button(682,48,102,34,'Redo');
  const tabs=['BLÖCKE','GEFAHREN','SPRÜNGE','SPEZIAL','MODI','PORTALE','DEKO','FORMEN','BAUEN'];
  tabs.forEach((name,i)=>button(16+i*85,89,81,29,name,toolPage===i,'#e6c38b',11));
  c.save();c.beginPath();c.rect(GRID_X,GRID_Y,COLS*CELL,ROWS*CELL);c.clip();c.fillStyle=pal.sky;c.fillRect(GRID_X,GRID_Y,COLS*CELL,ROWS*CELL);
  for(let j=0;j<COLS;j++)for(let row=0;row<ROWS;row++){
   const col=offset+j,x=GRID_X+j*CELL,y=GRID_Y+(ROWS-1-row)*CELL,code=codeAt(draft,col,row);
   if((col+row)%2===0){c.fillStyle='#ffffff25';c.fillRect(x,y,CELL,CELL)}
   if(col<8||col>=n-6){c.fillStyle='#536d7a32';c.fillRect(x,y,CELL,CELL)}
   if(code==='4'){c.fillStyle='#bd7772';c.fillRect(x+1,y+1,CELL-2,CELL-2);text('×',x+CELL/2,y+CELL/2,17,'#fff',900,'center')}
   else if(isPortal(code)){const color=isMode(code)?root.PulseCampaign.modeColors[MODES[code]]:'#e0bd79';rr(x+3,y+2,CELL-6,CELL-4,5,color,'#405666');text(isMode(code)?root.PulseCampaign.modeLabels[MODES[code]].slice(0,2):isSize(code)?(code==='o'?'MIN':'NOR'):isDualPartner(code)?(dualPartners[row]?.slice(0,2).toUpperCase()??'–'):isTeleport(code)?'TP':isGravity(code)?(code==='m'?'↑':'↓'):SPEED_NAMES['DEFG'.indexOf(code)],x+CELL/2,y+CELL/2,9,'#293c49',900,'center')}
   else if(code!=='0'){
    const o=gridObject(code,col*TILE,row);if(o){
     // Legacy multi-cell shapes can span neighboring rows; the editor shows
     // their anchor tile so selecting/erasing remains unambiguous.
     const sample='abcdefg'.includes(code)?{...o,x:col*TILE,y:FLOOR-(row+1)*TILE,w:TILE,h:TILE}:o;
     c.save();c.translate(x,y);c.scale(CELL/TILE,CELL/TILE);c.translate(0,-(FLOOR-(row+1)*TILE));obstacle(sample,l,col*TILE);c.restore();if(o.visualTrigger)text(({rotation:'↻',scale:'↗',color:'C',opacity:'α'})[o.visualTrigger.property],x+CELL/2,y+CELL/2,14,'#fff',900,'center');if(o.motionTrigger)text('▶',x+CELL/2,y+CELL/2,14,'#fff',900,'center');if(o.motion)text(o.motion.dx?'↔':'↕',x+CELL/2,y+CELL/2,15,'#fff',900,'center');
    }
   }
   c.strokeStyle='#334b6250';c.lineWidth=1;c.strokeRect(x+.5,y+.5,CELL,CELL);
   if(row===9&&col%4===0&&code==='0')text(String(col+1),x+3,y+6,9,'#405663',800);
  }
  if(toolPage===TOOL_PAGES.length&&selection){const {x,y,w,h}=selection;c.fillStyle='#3875a83b';c.strokeStyle='#205b8d';c.lineWidth=2;const sx=GRID_X+(x-offset)*CELL,sy=GRID_Y+(ROWS-y-h)*CELL;c.fillRect(sx,sy,w*CELL,h*CELL);c.strokeRect(sx+1,sy+1,w*CELL-2,h*CELL-2)}
  c.restore();c.fillStyle=pal.ink;c.fillRect(GRID_X,GRID_Y+ROWS*CELL,COLS*CELL,4);
  rr(626,125,158,253,8,'#d7e2e4','#a8b9c0');
  if(toolPage===TOOL_PAGES.length&&propertyCell){drawProperties()}else if(toolPage===TOOL_PAGES.length&&libraryOpen){drawLibrary()}else if(toolPage===TOOL_PAGES.length){BUILD_TOOLS.forEach(([action,name],i)=>{const x=631+(i%2)*75,y=130+Math.floor(i/2)*45;button(x,y,71,41,name,buildAction===action,'#dfbd80',9)});text(selection?selection.w+' × '+selection.h+' Felder':'Keine Auswahl',705,366,10,'#405b67',800,'center')}else{
  const page=TOOL_PAGES[toolPage];
  page.forEach(([code,name],i)=>{
   const x=631+(i%2)*75,y=130+Math.floor(i/2)*45;
   button(x,y,71,41,'',tool===code,'#dfbd80');
   const ink=tool===code?'#293c49':'#fff';
   if(isPortal(code))text(isMode(code)?root.PulseCampaign.modeLabels[MODES[code]].slice(0,2):isSize(code)?(code==='o'?'MIN':'NOR'):isDualPartner(code)?'2P':isTeleport(code)?'TP':isGravity(code)?(code==='m'?'↑':'↓'):SPEED_NAMES['DEFG'.indexOf(code)],x+35.5,y+12,12,ink,900,'center');
   else if(code==='0'||code==='4')text(code==='0'?'×':'▱',x+35.5,y+12,18,ink,900,'center');
   else{const o=gridObject(code,0,0);if(o){c.save();c.translate(x+26,y+1);c.scale(.58,.58);c.translate(0,-(FLOOR-TILE));obstacle(o,l,0);c.restore()}}
   text(name,x+35.5,y+32,9,ink,750,'center');
  });
  const selectedName=TOOL_PAGES.flat().find(t=>t[0]===tool)?.[1]||'Radierer';text(selectedName,705,366,11,'#405b67',800,'center');if(isDualPartner(tool)){for(let row=0;row<8;row++){const y=GRID_Y+(ROWS-1-row)*CELL;text(dualPartners[row],GRID_X+4,y+12,9,'#405b67',900)}}
  }
  button(16,383,62,27,'‹‹');button(84,383,62,27,'‹');button(654,383,62,27,'›');button(722,383,62,27,'››');
  rr(162,384,476,15,4,'#d2dfe1');const scale=476/n;
  for(let col=0;col<n;col++){const chars=draft.tiles.slice(col*ROWS,(col+1)*ROWS);if(!/[^0]/.test(chars))continue;c.fillStyle=/[89A-G]/.test(chars)?'#7c77a8':chars.includes('4')?'#bc716b':'#526c78';c.fillRect(162+col*scale,387,Math.max(1,scale),9)}
  c.strokeStyle='#2e4b59';c.lineWidth=2;c.strokeRect(162+offset*scale,383,COLS*scale,17);
  text('Spalten '+(offset+1)+'–'+Math.min(offset+COLS,n)+' / '+n+' · 10 Höhenreihen · '+Math.round(l.seconds)+' s',400,407,10,'#405b67',750,'center');
  button(16,416,90,32,'− Länge');button(112,416,90,32,'+ Länge');button(210,416,128,32,'TESTEN ▶',true,'#e0be80');
  const verified=slots[slot].verified===signature(draft);
  button(346,416,190,32,busy?'BITTE WARTEN':verified?'ONLINE STELLEN':'TEST ERFORDERLICH',verified&&!busy,'#e0be80',12);
  button(544,416,110,32,'OFFLINE');button(662,416,122,32,'COMMUNITY');
  text((verified?'✓ Verifiziert · ':'')+editorStatus,400,459,11,'#405b67',700,'center');
  text('Ziehen zum Bauen · Portale gelten ab ihrer Spalte · Minikarte zum Navigieren',400,474,10,'#526b77',600,'center');
 }
 function communityDraw(){
  c.fillStyle='#405666';c.fillRect(0,0,W,H);text('COMMUNITY-LEVEL',24,29,26,'#fff',900);button(642,10,142,38,'ZURÜCK');
  button(24,66,160,37,'NEUESTE',communityTab==='latest');button(192,66,160,37,'MEINE LEVEL',communityTab==='mine');button(360,66,160,37,'AKTUALISIEREN');button(528,66,256,37,'LEVEL-EDITOR');
  if(communityStatus)text(communityStatus,400,245,15,'#edf5ff',700,'center');
  const rows=community.slice(communityPage*5,communityPage*5+5);
  rows.forEach((entry,i)=>{const d=entry.data,l=customLevel(d),y=117+i*57;
   rr(24,y,760,51,7,'#142036e8','#ffffff40');c.fillStyle=l.color;c.fillRect(32,y+8,5,35);text(l.name,48,y+16,17,'#f8fbff',800);
   text(SPEED_NAMES[d.speed]+'  ·  '+d.bpm+' BPM  ·  '+Math.round(l.seconds||l.end/l.speed)+' s',48,y+36,11,'#c9d7ea',600);
   if(d.owner===account()?.uid)text('DEIN LEVEL',625,y+26,11,l.color,700,'right');button(647,y+7,125,37,'SPIELEN ▶',true,l.color,12)
  });
  button(24,414,90,40,'‹');button(690,414,94,40,'›');text((community.length?communityPage+1:0)+' / '+Math.ceil(community.length/5)+' Seiten · '+community.length+' Level',400,433,13,'#e5edfc',700,'center');
  text('Keine Chats oder persönlichen Angaben nötig.',400,466,10,'#c1d0e6',600,'center')
 }
 function editorClick(x,y){
  editorGesture=null;if(busy)return;
  if(propertyCell){if(x>=626&&y>=125&&y<378)propertyClick(x,y);else if(y>=89&&y<119)propertyCell=null;else return;if(y>=125)return}
  if(y<44&&x>=662){persist();mode='home';return}
  if(y>=48&&y<=82){
   if(x<136)switchSlot();else if(x<244)change({...draft,title:(draft.title+1)%144});else if(x<354)change({...draft,theme:(draft.theme+1)%6});else if(x<450)change({...draft,speed:(draft.speed+1)%4});else if(x<574)change({...draft,bpm:draft.bpm>=180?90:draft.bpm+10});else if(x<676)historyEdit(undo,redo);else historyEdit(redo,undo);return
  }
  if(y>=89&&y<119){const i=Math.floor((x-16)/85);if(i>=0&&i<=TOOL_PAGES.length){toolPage=i;libraryOpen=false;confirmStructureDelete=false;if(i<TOOL_PAGES.length)tool=TOOL_PAGES[i][0][0];else{buildAction='select';status('Bereich durch Ziehen markieren.')}}return}
  if(toolPage===TOOL_PAGES.length&&libraryOpen&&x>=626&&y>=125&&y<378){libraryClick(x,y);return}
  if(y>=130&&y<355&&x>=631&&x<781){const i=Math.floor((y-130)/45)*2+Math.floor((x-631)/75);if(toolPage===TOOL_PAGES.length){if(BUILD_TOOLS[i])chooseBuild(BUILD_TOOLS[i][0])}else if(TOOL_PAGES[toolPage][i])tool=TOOL_PAGES[toolPage][i][0];return}
  if(y>=GRID_Y&&y<GRID_Y+ROWS*CELL&&x>=GRID_X&&x<GRID_X+COLS*CELL){if(toolPage===TOOL_PAGES.length){if(libraryOpen){libraryOpen=false;buildAction='select'}buildClick(x,y)}else{editorGesture='paint';editCell(x,y)}return}
  if(y>=383&&y<=410){if(x<78)scrollEditor(-24);else if(x<146)scrollEditor(-6);else if(x>=722)scrollEditor(24);else if(x>=654)scrollEditor(6);else if(x>=162&&x<=638){editorGesture='map';mapJump(x)}return}
  if(y>=416&&y<=448){if(x<106)resizeDraft(-24);else if(x<202)resizeDraft(24);else if(x<338)testDraft();else if(x<536)publish();else if(x<654)unpublish();else{persist();openCommunity()}}
 }
 function communityClick(x,y){
  if(y<50&&x>=642){epoch++;mode='grid';return}
  if(y>=66&&y<=103){if(x<184)openCommunity('latest');else if(x<352)openCommunity('mine');else if(x<520)openCommunity(communityTab);else openEditor();return}
  if(y>=117&&y<402&&x>=24&&x<=784){playOnline(community[communityPage*5+Math.floor((y-117)/57)]);return}
  if(y>=414&&y<=454){if(x<114)communityPage=Math.max(0,communityPage-1);else if(x>=690)communityPage=Math.min(Math.max(0,Math.ceil(community.length/5)-1),communityPage+1)}
 }


 function menuBg(){c.fillStyle='#e8edf0';c.fillRect(0,0,W,H);c.fillStyle='#dbe5e8';for(let i=0;i<9;i++){c.beginPath();c.moveTo(i*110-60,480);c.lineTo(i*110+110,0);c.lineTo(i*110+170,0);c.lineTo(i*110,480);c.closePath();c.fill()}}
 function tile(x,col,heading,sub,icon){
  rr(x,177,226,203,16,'#f8f8f2','#c0cdd1');rr(x+14,191,198,112,12,col);
  c.save();c.translate(x+113,247);c.strokeStyle='#fffdf4';c.fillStyle='#fffdf4';c.lineWidth=5;c.lineJoin='round';c.lineCap='round';
  if(icon==='levels'){c.beginPath();c.moveTo(-21,-27);c.lineTo(33,0);c.lineTo(-21,27);c.closePath();c.fill()}
  if(icon==='editor'){for(let j=0;j<3;j++)for(let k=0;k<3;k++)rr(-31+k*22,-31+j*22,17,17,2,(j+k)%2===0?'#fffdf4':'#ffffff75')}
  if(icon==='icons'){rr(-31,-31,62,62,8,'#fffdf4');rr(-22,-22,44,44,4,col);c.fillStyle='#fffdf4';c.fillRect(-15,-13,10,13);c.fillRect(5,-13,10,13);c.fillRect(-13,9,26,4)}
  c.restore();text(heading,x+113,331,23,'#304856',900,'center');text(sub,x+113,357,12,'#536b77',650,'center')
 }
 function draw(){
  c.save();const l=currentLevel();
  if(mode==='editor'){editorDraw();c.restore();return}if(mode==='community'){communityDraw();c.restore();return}
  if(preview){const x=(l.objects.find(o=>o.type==='spike')||l.objects[0]||{x:320}).x-70;scene(l,x-220,{x,y:FLOOR-108,rot:-.65},true);rr(156,21,488,86,14,'#405666');text('PULSE CIRCUIT',400,57,42,'#f8f7ef',900,'center');text('RHYTHM PLATFORMER',400,91,12,'#e4d2a7',800,'center');c.restore();return}
  if(mode==='home'){
   menuBg();text('PULSE CIRCUIT',400,74,47,'#314b59',900,'center');text('SPRINGEN · FLIEGEN · ENTDECKEN',400,118,14,'#647d88',750,'center');
   tile(37,'#6a96ac','LEVEL','12 Level + Community','levels');tile(287,'#b79570','LEVEL-EDITOR','Eigene Strecken erstellen','editor');tile(537,'#8e9bba','ICONS','Dein eigener Stil','icons');
   const st=stats();text(Object.values(st).filter(x=>x.cleared).length+' / 12 Level abgeschlossen',400,435,14,'#526b77',700,'center');c.restore();return
  }
  if(mode==='icons'){
   menuBg();text('ICON-GALERIE',400,42,29,'#314b59',900,'center');button(25,20,108,38,'‹ MENÜ');
   for(let i=0;i<8;i++){const x=38+(i%4)*185,y=85+Math.floor(i/4)*102;rr(x,y,174,93,12,'#fbfbf5',i===iconKind?'#bc9861':'#c4d0d2');c.save();c.translate(x+48,y+42);c.scale(1.7,1.7);cube(-16,-16,0,l,1,'cube',i,iconColors[iconColor]);c.restore();text(iconNames[i],x+91,y+40,13,'#435a66',800);text(i===iconKind?'Aktiv':'Auswählen',x+91,y+62,10,'#70828a',600)}
   text('FARBE',40,308,13,'#415966',800);
   for(let i=0;i<8;i++){const x=40+i*90;rr(x,326,76,55,9,iconColors[i],i===iconColor?'#273e4a':'#ffffff');if(i===iconColor)text('✓',x+38,353,25,'#283c49',900,'center')}
   ['cube','ship','wave','ufo','robot','ball','spider','swing','dual','dualWave'].forEach((m,i)=>{const x=58+i*76,isDual=m==='dual'||m==='dualWave';cube(x-16,402,0,l,1,isDual?'ship':m);if(isDual)cube(x-16,382,0,l,.85,m==='dualWave'?'wave':'ship',iconKind,l.alt);text(m==='dualWave'?'Ship/Wave':root.PulseCampaign?.modeLabels[m]||m,x,452,10,'#526b77',700,'center')});
   c.restore();return
  }
  if(mode==='select'||mode==='grid'){
   menuBg();text(mode==='grid'?'LEVEL AUSWÄHLEN':'LEVEL '+(selected+1)+' / '+LEVELS.length,400,38,mode==='grid'?29:19,'#314b59',900,'center');button(25,20,112,38,'‹ ZURÜCK');button(629,20,146,38,'COMMUNITY');
   const all=stats();
   if(mode==='grid'){
    for(let i=gridPage*12;i<Math.min(LEVELS.length,(gridPage+1)*12);i++){const lv=LEVELS[i],st=all[i],j=i-gridPage*12,x=34+(j%3)*246,y=78+Math.floor(j/3)*91;
     rr(x,y,240,83,10,'#fafbf5','#c0cdd1');rr(x+8,y+8,42,67,8,lv.alt);text(String(i+1).padStart(2,'0'),x+29,y+41,16,'#fff',800,'center');
     text(lv.name,x+60,y+20,15,'#304855',850);text(lv.tag,x+60,y+40,10,'#647d86',700);text(st.best+' %',x+225,y+40,11,'#526b77',800,'right');rr(x+60,y+55,165,6,3,'#dce4e4');if(st.best)rr(x+60,y+55,165*st.best/100,6,3,lv.alt)}
    if(LEVELS.length>12){button(34,443,100,30,'‹ SEITE');button(666,443,100,30,'SEITE ›');text('Seite '+(gridPage+1)+' / '+Math.ceil(LEVELS.length/12)+' · Bonus-Testlayouts',400,458,12,'#617984',700,'center')}else text('Wähle eine Strecke · Schwierigkeit steigt von 1 bis 12',400,454,12,'#617984',700,'center');
   }else{
    const st=all[selected];rr(136,88,528,259,16,'#fafbf5','#c0cdd1');rr(148,100,504,96,12,l.alt);
    text(l.name,400,146,34,'#ffffff',900,'center');text(l.tag+(l.architectureName?' · '+l.architectureName:''),400,219,13,'#526b77',800,'center');
    text(l.bpm+' BPM  ·  '+Math.round(l.seconds||l.end/l.speed)+' Sek.',400,244,13,'#526b77',600,'center');
    const modes=[...new Set((l.sections||[]).map(q=>q.mode))];text(modes.map(q=>root.PulseCampaign?.modeLabels[q]||q).join('  /  ')||'Cube',400,266,11,'#647d88',700,'center');
    text('BESTLEISTUNG',164,291,11,'#526b77',800);text(st.best+' %',636,291,15,'#405966',900,'right');rr(164,305,472,10,5,'#dce4e4');if(st.best)rr(164,305,472*st.best/100,10,5,l.alt);
    text(l.previewLayout?'TESTLAYOUT · keine Rekorde':l.layoutVersion===8?st.attempts+' Versuche · Alt: '+campaignStats(root.PulseCampaign.LEGACY_LEVELS[selected],selected,settings.high).best+' %':st.attempts+' Versuche',400,331,11,'#526b77',700,'center');
    button(34,181,70,70,'‹',false,'#fff',44);button(696,181,70,70,'›',false,'#fff',44);button(136,364,256,55,'SPIELEN  ▶',true,l.color);button(408,364,256,55,'ÜBUNGSMODUS');
    text('Leertaste oder Tippen · P = Pause · R = Neustart',400,451,12,'#526b77',700,'center')
   }
  }else{
   const cam=p.x-155;scene(l,cam,p);const progress=clamp(p.x/l.end,0,1);
   rr(10,6,780,40,7,'#405666');text(chapterAt(l,p.x)?.chapter|| (l.previewLayout?l.name+' · TEST':l.name),20,16,13,'#f8f7ef',800);text((practice?'Übung · ':'')+'Versuch '+attempt,20,33,10,'#d8e1e3',700);
   meter(252,19,270,progress,'#e5ce99');if(l.sections?.some(s=>s.chapter)){c.fillStyle='#405666';for(const s of l.sections.slice(1))c.fillRect(252+270*s.start/l.end,19,2,9)}text(Math.floor(progress*100)+' %',533,23,12,'#fff',800);
   text(root.PulseCampaign?.modeLabels[p.mode]||'Cube',594,23,11,'#fff',800,'center');button(650,9,59,34,muted?'TON ×':'TON',false,'#fff',11);button(716,9,68,34,mode==='pause'?'WEITER':'Ⅱ',false,'#fff',12);
   if(mode==='run'&&l.rev===2){const q=l.portals[Math.max(0,p.portalIndex-1)];if(q&&p.x-q.x<100){const hint={cube:'Tippen / halten: springen',ship:'Halten: steigen · loslassen: sinken',wave:'Halten: diagonal hoch · loslassen: runter',ufo:'Jeder Tipp: neuer Hüpfer',robot:'Kurz tippen: kleiner Sprung · halten: höher',ball:'Tippen am Boden / an der Decke: Schwerkraft wechseln',spider:'Tippen: sofort zur gegenüberliegenden Oberfläche',swing:'Jeder Tipp: Flugschwerkraft umkehren',dual:'Halten: beide steigen · loslassen: beide sinken',dualWave:'Ship + Wave: gemeinsam steuern, unterschiedlich reagieren',dualCustom:'Dual: '+root.PulseCampaign.modeLabels[p.primaryMode]+' + '+root.PulseCampaign.modeLabels[p.dual?.mode]}[p.mode];rr(150,56,500,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}
   if(mode==='run'&&l.campaignSlot===1&&p.x<l.sections[0].end){const pad=l.objects.find(o=>o.type==='pad');if(pad&&p.x>=pad.x-220&&p.x<=pad.x+60){rr(150,56,500,28,6,'#405666');text('Sprungpad: einfach darüberlaufen – es springt automatisch',400,70,12,'#fff',700,'center')}}
   if(mode==='run'&&l.campaignSlot===2){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end);if(sec===0||sec===1){const orb=l.objects.find(o=>o.type==='orb'&&o.x>=l.sections[sec].start&&o.x<l.sections[sec].end);if(orb&&p.x>=orb.x-240&&p.x<=orb.x+70){rr(125,56,550,28,6,'#405666');text(sec===0?'Orb: tippen, sobald die Kugel in Reichweite ist':'In die Luft springen, loslassen und am Orb erneut tippen',400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===4){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local>=330&&local<=640)hint='Robot: länger halten, um die hohe Terrasse zu erreichen';if(sec===2&&local>=105&&local<=355)hint='Unter der Decke: nur kurz tippen';if(sec===4&&local<170)hint='Mini-Robot: kleinere Figur, kürzere Sprünge';if(sec===4&&local>=240&&local<480&&l.campaignRevision>=2)hint='Mini-Durchgang: nach dem Sprung unten bleiben';if(sec===5&&local<110)hint='Normalgröße: gewohntes Robot-Sprungverhalten';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===5){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local<240)hint='UFO: wiederholt tippen, nicht dauerhaft halten';if(sec===2&&local>=405&&local<=700)hint='Reverse-Orb: beim Abstieg tippen, um unter die Decke zu gelangen';if(sec===3&&local>=290&&local<=585)hint='Bewegliches Hindernis: Höhe beachten und darüber springen';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===6){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local<240)hint='Wave: halten = hoch, loslassen = runter';if(sec===2&&local<220)hint='Tempo erhöht: früher auf Hindernisse reagieren';if(sec===3&&local<200)hint='Tempo reduziert: Sprünge neu einschätzen';if(sec===4&&local<180)hint='Wave: gleichmäßige Richtungswechsel im Korridor';if(sec===5&&local<190)hint='Schnelles Cube-Finale: Abstände beachten';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===7){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local<390)hint='Ball: am Boden tippen, um zur Decke zu wechseln';if(sec===1&&local>=690&&local<950)hint='An der Decke erneut tippen: zurück zum Boden';if(sec===3&&local<220)hint='Schwerkraftportal: du läufst jetzt an der Decke';if(sec===3&&local>=510&&local<730)hint='Tippen: von der Decke abspringen';if(sec===4&&local<200)hint='Normale Schwerkraft: zurück zum Boden';if(sec===5&&local>=100&&local<300)hint='Gravity-Pad: ohne Tippen betreten';if(sec===5&&local>=800&&local<1010)hint='Decken-Pad: automatisch zurück nach unten';if(sec===6&&local>=120&&local<350)hint='Gravity-Orb: beim Erreichen der Kugel tippen';if(sec===6&&local>=850&&local<1090)hint='Decken-Orb: erneut tippen, um die Schwerkraft zu wechseln';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===8){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local<300)hint='Spider: tippen = sofort zur gegenüberliegenden Oberfläche';if(sec===3&&local<180)hint='Teleport-Portal: du wirst auf die hohe Brücke versetzt';if(sec===4&&local>=120&&local<355)hint='Teleport-Orb: tippen, um sofort zur Decke zu wechseln';if(sec===4&&local>=700&&local<900)hint='Zweiter Teleport-Orb: zurück zum Boden';if(sec===5&&local>=260&&local<675)hint='Dash-Orb: erst springen, dann am Orb tippen und halten';if(sec===6&&local>=260&&local<690)hint='Gravity-Dash: halten, danach zur Decke steigen';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='run'&&l.campaignSlot===9){const sec=l.sections.findIndex(s=>p.x>=s.start&&p.x<s.end),s=l.sections[sec];if(s){const local=p.x-s.start;let hint='';if(sec===1&&local<270)hint='Swing: jeder Tipp kehrt die Schwerkraft um';if(sec===3&&local<250)hint='Dual: beide Ships gemeinsam steuern';if(sec===5&&local<240)hint='Dual Ship + Wave: beide Figuren gleichzeitig beachten';if(hint){rr(125,56,550,28,6,'#405666');text(hint,400,70,12,'#fff',700,'center')}}}
   if(mode==='dead'){rr(311,77,178,40,8,'#405666');text('Versuch '+(attempt+1),400,97,15,'#fff',800,'center')}
   if(mode==='pause'||mode==='win'){c.fillStyle='#263e4e88';c.fillRect(0,0,W,H);rr(197,103,406,292,16,'#f5f6ef','#9caaab');
    text(mode==='win'?(practice?'Übung beendet!':'Level geschafft!'):'Pause',400,145,29,'#304855',900,'center');text(Math.floor(progress*100)+' %  ·  '+attempt+' Versuche',400,181,15,'#526b77',700,'center');
    button(225,211,350,44,mode==='win'?'NOCH EINMAL':'FORTSETZEN',true,l.color);button(225,266,350,44,mode==='win'&&!activeCustom&&selected<LEVELS.length-1?'NÄCHSTES LEVEL':'NEUSTART');button(225,321,350,44,customOrigin==='editor'?'ZUM EDITOR':customOrigin==='community'?'ZUR COMMUNITY':'LEVELAUSWAHL')}
  }c.restore()
 }
 function select(i){selected=(i+LEVELS.length)%LEVELS.length;gridPage=Math.floor(selected/12);checkpoint=0;attempt=0}
 function launch(){checkpoint=0;attempt=0;start();tone(330,.14,.04,'triangle',660)}
 function action(x,y){
  if(preview)return;
  if(mode==='editor'){editorClick(x,y);return}if(mode==='community'){communityClick(x,y);return}
  if(mode==='home'){if(y>=177&&y<=380){if(x>=37&&x<=263)mode='grid';else if(x>=287&&x<=513)openEditor();else if(x>=537&&x<=763){loadIcons();mode='icons'}}return}
  if(mode==='icons'){if(y<60&&x<140){mode='home';return}if(y>=85&&y<280&&x>=38&&x<778){const i=Math.floor((y-85)/102)*4+Math.floor((x-38)/185);if(i<8){iconKind=i;storeIcons()}}if(y>=326&&y<=381&&x>=40&&x<760){iconColor=Math.floor((x-40)/90);storeIcons()}return}
  if(mode==='grid'){if(y<60){if(x<140)mode='home';else if(x>629)openCommunity();return}if(LEVELS.length>12&&y>=443&&y<=473){if(x<134)gridPage=Math.max(0,gridPage-1);else if(x>=666)gridPage=Math.min(Math.ceil(LEVELS.length/12)-1,gridPage+1);return}if(x>=34&&x<772&&y>=78&&y<442){const i=gridPage*12+Math.floor((y-78)/91)*3+Math.floor((x-34)/246);if(i<LEVELS.length){select(i);mode='select'}}return}
  if(mode==='select'){if(y<60){if(x<140)mode='grid';else if(x>629)openCommunity();return}if(y>=181&&y<=251){if(x>=34&&x<=104)select(selected-1);else if(x>=696&&x<=766)select(selected+1)}
   if(y>=364&&y<=419){if(x>=136&&x<=392){practice=false;launch()}else if(x>=408&&x<=664){practice=true;launch()}}return}
  if(y<60&&x>=650){if(x<712)muted=!muted;else if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(mode==='pause'||mode==='win'){if(x>=225&&x<=575){if(y>=211&&y<=255){if(mode==='win')launch();else mode='run'}else if(y>=266&&y<=310){if(mode==='win'&&!activeCustom&&selected<LEVELS.length-1){select(selected+1);launch()}else{if(mode==='pause')record();start(practice?checkpoint:0)}}else if(y>=321&&y<=365){if(mode==='pause')record();returnFromCustom()}}return}
  if(mode==='run'){hold=true;p.buffer=Math.max(p.buffer,STEP*5)}
 }
 function key(k){
  if(preview)return;
  if(mode==='editor'){if(busy)return;if(propertyCell){if(k==='Escape')propertyCell=null;return}if(libraryOpen){if(k==='Escape'){libraryOpen=false;return}if(k==='ArrowLeft'||k==='ArrowRight'){librarySelect(k==='ArrowLeft'?-1:1);return}if(k==='Enter'){libraryAction('insert');return}}if(toolPage===TOOL_PAGES.length&&['KeyC','KeyV','KeyR','KeyM','Delete','KeyX'].includes(k)){chooseBuild(({KeyC:'copy',KeyV:'paste',KeyR:'rotate',KeyM:'mirror',Delete:'delete',KeyX:'move'})[k]);return}if(k==='Escape'){if(!busy){persist();mode='home'}}else if(k==='ArrowLeft')scrollEditor(-6);else if(k==='ArrowRight')scrollEditor(6);else if(k==='KeyZ')historyEdit(undo,redo);else if(k==='KeyY')historyEdit(redo,undo);else if(k==='KeyX'||k==='Delete'){tool='0';toolPage=0}return}
  if(mode==='community'){if(k==='Escape'){epoch++;mode='grid'}return}
  if(k==='KeyM'){muted=!muted;return}
  if(mode==='home'){if(k==='Enter'||k==='Space'||k==='KeyL')mode='grid';else if(k==='KeyE')openEditor();else if(k==='KeyI'){loadIcons();mode='icons'}return}
  if(mode==='icons'){if(k==='Escape')mode='home';return}
  if(mode==='grid'){if(k==='Escape')mode='home';else if(k==='Enter')mode='select';else if(k==='ArrowLeft')select(selected-1);else if(k==='ArrowRight')select(selected+1);else if(k==='ArrowUp')select(selected-3);else if(k==='ArrowDown')select(selected+3);return}
  if(mode==='select'){if(k==='Escape'){mode='grid';return}if(k==='ArrowLeft')select(selected-1);if(k==='ArrowRight')select(selected+1);if(k==='KeyP'){practice=true;launch()}if(k==='Enter'||k==='Space'){practice=false;launch()}if(k==='KeyL')mode='grid';if(k==='KeyE')openEditor();if(k==='KeyC')openCommunity();return}
  if(k==='KeyP'||k==='Escape'){if(mode==='dead'&&k==='Escape'){returnFromCustom();return}if(mode==='run'||mode==='pause'){mode=mode==='pause'?'run':'pause';hold=false}return}
  if(k==='KeyR'){if(mode!=='select'&&mode!=='grid'){if(mode==='run'||mode==='pause')record();start(practice?checkpoint:0)}return}
  if(mode==='win'&&k==='Enter'){returnFromCustom();return}
  if(mode==='run'&&['Space','ArrowUp','KeyW'].includes(k)&&!p.held)p.buffer=Math.max(p.buffer,STEP*5);
 }
 return {update,draw,click:action,key,...(preview?{reviewFrame(level,hero){if(hero.level!==level)throw Error('Review state belongs to another level');c.save();try{scene(level,hero.x-155,hero)}finally{c.restore()}}}:{}),dragMove(x,y){if(mode==='editor'&&!busy){if(editorGesture==='paint')editCell(x,y);else if(editorGesture==='select')buildDrag(x,y);else if(editorGesture==='map')mapJump(x)}},dragEnd(){hold=false;lastCell=-1;editorGesture=null;selectionStart=null},dragCancel(){hold=false;lastCell=-1;editorGesture=null;selectionStart=null},leave(){if(mode==='run'||mode==='pause')record();if(mode==='editor'&&draft)persist();closed=true;epoch++;hold=false;if(audio){audio.close().catch(()=>{});audio=null}},dbg:()=>({mode,p,selected,practice,attempt,checkpoint,draft,slot,verified:slots[slot]?.verified,community,editorStatus,communityStatus,busy,offset,tool,toolPage,selection,buildAction,libraryOpen,structureIndex,structureCount:structures.length,propertyCell})};
}
/* Render-only generated material and parallax grammars. */
/* Bounded raster cache for immutable scenery. Simulation never depends on it. */
function makeSceneryCache(root,maxPixels=4000000,maxEntries=96){
 const map=new Map();let pixels=0,hits=0,misses=0;
 function get(key,w,h,paint){
  w=Math.ceil(w);h=Math.ceil(h);const area=w*h;
  if(w<1||h<1||w>2048||h>1024||area>maxPixels)return null;
  if(map.has(key)){const q=map.get(key);map.delete(key);map.set(key,q);hits++;return q.canvas}
  let canvas,ctx;
  try{if(root.document?.createElement){canvas=root.document.createElement('canvas');canvas.width=w;canvas.height=h}
   else if(typeof root.OffscreenCanvas==='function')canvas=new root.OffscreenCanvas(w,h);
   else return null;
   ctx=canvas.getContext('2d');if(!ctx)return null;paint(ctx);
  }catch(_){return null}
  misses++;while(map.size&&(pixels+area>maxPixels||map.size>=maxEntries)){const k=map.keys().next().value,q=map.get(k);pixels-=q.area;map.delete(k)}
  map.set(key,{canvas,area});pixels+=area;return canvas;
 }
 return {get,stats:()=>({entries:map.size,pixels,hits,misses}),clear(){map.clear();pixels=0}};
}

const sceneryCache=makeSceneryCache(root),backdropCache=makeSceneryCache(root,1500000,40);
function generatedBlock(c,o,x,y,a){
 const v=o.visual;if(!v||o.w<=0||o.h<=0)return false;
 const scale=1.5,pad=2,key=['block',o.type,o.side,o.w,o.h,v.pattern,v.variant,a.ink,a.alt,a.highlight].join('|');
 const img=typeof c.drawImage==='function'?sceneryCache.get(key,(o.w+pad*2)*scale,(o.h+pad*2)*scale,g=>{g.scale(scale,scale);paintGeneratedBlock(g,o,pad,pad,a)}):null;
 if(img){c.drawImage(img,x-pad,y-pad,img.width/scale,img.height/scale);return true}
 return paintGeneratedBlock(c,o,x,y,a);
}
function paintGeneratedBlock(c,o,x,y,a){
 const {w,h}=o,v=o.visual;if(!v||w<=0||h<=0)return false;
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=a.ink;c.fillRect(x,y,w,h);
 if(w>=12&&h>=12){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,a.alt);g.addColorStop(1,a.ink);c.fillStyle=g;c.fillRect(x+3,y+3,w-6,h-6);
  c.save();c.beginPath();c.rect(x+4,y+4,w-8,h-8);c.clip();
  const pitch=24+v.variant*6,r=pitch-5;c.strokeStyle=a.ink+'a0';c.fillStyle=a.highlight+'44';c.lineWidth=1.5;
  for(let dx=6;dx<w;dx+=pitch)for(let dy=6;dy<h;dy+=pitch){
   const xx=x+dx,yy=y+dy;c.beginPath();
   switch(v.pattern){
    case 'rivets':c.strokeRect(xx,yy,r,r);c.fillRect(xx+3,yy+3,3,3);c.fillRect(xx+r-6,yy+r-6,3,3);break;
    case 'facets':c.moveTo(xx,yy+r);c.lineTo(xx+r*.42,yy);c.lineTo(xx+r,yy+r);c.closePath();c.fill();c.stroke();break;
    case 'masonry':c.strokeRect(xx+(Math.floor(dy/pitch)%2)*pitch*.5,yy,r+4,r*.65);break;
    case 'windows':c.fillRect(xx+3,yy+3,r*.48,r*.72);c.strokeRect(xx+1,yy+1,r*.48+4,r*.72+4);break;
    case 'panels':c.strokeRect(xx,yy,r,r);c.fillRect(xx+4,yy+r-5,r-8,3);break;
    case 'scales':c.arc(xx+r/2,yy+r/3,r*.5,0,Math.PI);c.stroke();break;
    case 'fractures':c.moveTo(xx,yy);c.lineTo(xx+r*.6,yy+r*.35);c.lineTo(xx+r*.25,yy+r*.75);c.lineTo(xx+r,yy+r);c.stroke();break;
    case 'ice':c.moveTo(xx,yy+r);c.lineTo(xx+r*.7,yy);c.lineTo(xx+r,yy+r*.7);c.closePath();c.fill();c.stroke();break;
    case 'gears':c.arc(xx+r/2,yy+r/2,r*.36,0,Math.PI*2);c.stroke();c.beginPath();c.arc(xx+r/2,yy+r/2,r*.13,0,Math.PI*2);c.fill();break;
    case 'chevrons':c.moveTo(xx,yy);c.lineTo(xx+r*.5,yy+r*.5);c.lineTo(xx+r,yy);c.moveTo(xx,yy+r*.5);c.lineTo(xx+r*.5,yy+r);c.lineTo(xx+r,yy+r*.5);c.stroke();break;
    case 'vines':c.moveTo(xx,yy);c.quadraticCurveTo(xx+r,yy+r*.5,xx+r*.3,yy+r);c.stroke();c.beginPath();c.ellipse(xx+r*.65,yy+r*.4,5,3,-.6,0,Math.PI*2);c.fill();break;
    case 'circuits':c.moveTo(xx,yy);c.lineTo(xx+r*.6,yy);c.lineTo(xx+r*.6,yy+r*.8);c.lineTo(xx+r,yy+r*.8);c.stroke();c.fillRect(xx+r-3,yy+r*.8-2,4,4);break;
   }
  }c.restore();
 }
 c.strokeStyle=o.type==='hazard'?'#ffbfac':a.highlight;c.lineWidth=2;c.strokeRect(x+1,y+1,Math.max(0,w-2),Math.max(0,h-2));
 if(o.type==='hazard'){c.fillStyle='#bc4d43';if(o.side==='top'||o.side==='island')c.fillRect(x,y+h-4,w,4);if(o.side!=='top')c.fillRect(x,y,w,4);c.fillRect(x,y,3,h);c.fillRect(x+w-3,y,3,h)}
 else{c.fillStyle=a.highlight;c.fillRect(x+2,y+2,Math.max(0,w-4),Math.max(0,Math.min(3,h-2)))}
 c.restore();return true;
}
function generatedBackdrop(c,visual,cam,W,H,FLOOR){
 const a=visual.palette,type=visual.backdrop;
 const sky=typeof c.drawImage==='function'?backdropCache.get(['sky',a.sky,H,FLOOR].join('|'),1,H,g=>{const grad=g.createLinearGradient(0,0,0,FLOOR);grad.addColorStop(0,a.sky);grad.addColorStop(1,'#faf8ef');g.fillStyle=grad;g.fillRect(0,0,1,H)}):null;
 if(sky)c.drawImage(sky,0,0,W,H);else{const g=c.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,a.sky);g.addColorStop(1,'#faf8ef');c.fillStyle=g;c.fillRect(0,0,W,H)}c.save();
 for(let layer=0;layer<2;layer++){
  const span=layer?176:260,scroll=cam*(layer?.19:.075),first=Math.floor(scroll/span)-1;
  c.globalAlpha=layer?.13:.075;c.fillStyle=layer?a.alt:a.ink;c.strokeStyle=c.fillStyle;c.lineWidth=layer?5:9;
  for(let k=first;k<=first+Math.ceil(W/span)+2;k++){
   const x=k*span-scroll,h=76+((Math.imul(k,31)+visual.seed)>>>0)%88,y=FLOOR-h;
   const sprite=typeof c.drawImage==='function'?backdropCache.get(['backdrop',type,layer,h,span,FLOOR,a.alt,a.ink].join('|'),span+20,FLOOR,g=>{g.fillStyle=layer?a.alt:a.ink;g.strokeStyle=g.fillStyle;g.lineWidth=layer?5:9;paintBackdropShape(g,type,10,span,h,y,FLOOR)}):null;
   if(sprite)c.drawImage(sprite,x-10,0);else paintBackdropShape(c,type,x,span,h,y,FLOOR);
  }
 }c.restore();
}
function paintBackdropShape(c,type,x,span,h,y,FLOOR){c.beginPath();
   switch(type){
    case 'chimneys':c.fillRect(x+12,y,span*.36,h);c.fillRect(x+span*.54,y-35,span*.12,h+35);c.fillRect(x+span*.48,y-40,span*.24,8);break;
    case 'crystals':c.moveTo(x,FLOOR);c.lineTo(x+span*.22,y+15);c.lineTo(x+span*.48,y-50);c.lineTo(x+span*.73,y+30);c.lineTo(x+span,FLOOR);c.closePath();c.fill();break;
    case 'glaciers':c.moveTo(x,FLOOR);c.lineTo(x+span*.17,y+20);c.lineTo(x+span*.40,y-35);c.lineTo(x+span*.74,y-10);c.lineTo(x+span,FLOOR);c.closePath();c.fill();break;
    case 'ruins':c.fillRect(x+12,y,span*.12,h);c.fillRect(x+span*.72,y,span*.12,h);c.arc(x+span*.48,y,span*.30,Math.PI,0);c.stroke();break;
    case 'skyline':for(let j=0;j<3;j++)c.fillRect(x+j*span/3,y+j*17,span/4,h-j*17);break;
    case 'rings':c.ellipse(x+span*.5,y+20,span*.42,50,.24,0,Math.PI*2);c.stroke();c.fillRect(x+span*.48,y+20,8,h-20);break;
    case 'reefs':for(let j=0;j<3;j++){c.beginPath();c.moveTo(x+j*span/3,FLOOR);c.quadraticCurveTo(x+j*span/3+25,y-15,x+j*span/3+40,FLOOR);c.fill()}break;
    case 'volcano':c.moveTo(x,FLOOR);c.lineTo(x+span*.35,y);c.lineTo(x+span*.58,y);c.lineTo(x+span,FLOOR);c.closePath();c.fill();break;
    case 'machinery':c.arc(x+span*.48,y+35,Math.min(span*.32,68),0,Math.PI*2);c.stroke();c.fillRect(x+span*.43,y+30,span*.10,h-30);break;
    case 'polygons':c.moveTo(x+span*.5,y-25);c.lineTo(x+span*.88,y+35);c.lineTo(x+span*.5,y+100);c.lineTo(x+span*.12,y+35);c.closePath();c.fill();break;
    case 'islands':c.moveTo(x+span*.1,y);c.lineTo(x+span*.86,y);c.lineTo(x+span*.55,y+70);c.lineTo(x+span*.32,y+46);c.closePath();c.fill();c.fillRect(x+span*.42,y-38,10,38);break;
    case 'data':c.strokeRect(x+span*.15,y,span*.7,h*.75);c.fillRect(x+span*.3,y+14,span*.4,5);c.fillRect(x+span*.3,y+28,span*.25,5);break;
   }
}

function polygonObstacle(c,o,x,y,a){
 c.save();const trace=()=>{c.beginPath();o.vertices.forEach(([px,py],i)=>i?c.lineTo(x+px,y+py):c.moveTo(x+px,y+py));c.closePath()};
 trace();c.clip();const g=c.createLinearGradient(x,y,x,y+o.h);g.addColorStop(0,a.alt);g.addColorStop(1,a.ink);c.fillStyle=g;c.fillRect(x,y,o.w,o.h);
 c.strokeStyle=a.ink+'70';c.lineWidth=1.5;
 for(let k=-o.h;k<o.w;k+=24){c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k+o.h,y+o.h);c.stroke()}
 trace();c.strokeStyle=o.type==='ramp'?a.ink:'#bc4d43';c.lineWidth=7;c.stroke();trace();c.strokeStyle=o.type==='ramp'?(a.highlight||a.color):'#ffcfbd';c.lineWidth=2;c.stroke();c.restore();
}

root.PulseCircuit={campaignStats,campaignRecord,campaignScorePrefix,VISUAL:{generatedBlock,generatedBackdrop,polygonObstacle,makeSceneryCache,cacheStats:sceneryCache.stats},create,LEVELS,fresh,step,STEP,customLevel,validDraft,validOnline,removePublished,GRID:{ROWS,COLS,columns,codeAt,paintCell,migrateDraft,blankDraft,gridObject,TOOL_PAGES,regionBounds,readRegion,transformRegion,writeRegion,eraseRegion,prefab,BUILTIN_STRUCTURES,cleanStructureClip,cleanStructures,addStructure,readStructures,writeStructures,paramDefaults,parseParams,setCellParams,validParams},PHYSICS:{TILE,SIZE,GRAVITY,JUMP,PAD_JUMP,SPEEDS}};
})(typeof window==='object'?window:globalThis);
