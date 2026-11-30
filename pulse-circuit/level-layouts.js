/* Individually authored campaign layouts. Coordinates are in 32px tiles.
 * s spike, b ground block, f floating block, g gap, o orb, p pad, h overhead hazard.
 * Flight: tile:center:opening:width. A suffix T/B means ceiling/floor only.
 * Each chapter is deliberately paced, with an entry and exit run-up.
 */
(function(root){
'use strict';
const chapters=[
 // 01: learn one mechanic at a time; no forced triple spikes.
 [
 ['cube',0,64,'s8 s15 b23:3:1 s33:2 g41:2 b50:3:1'],
 ['cube',0,64,'b7:4:1 b11:4:2 b15:4:1 s24 g34:3 b43:4:1 s53'],
 ['cube',0,72,'s8 p18 g20:4 b30:3:1 o39:58:790 g41:5 b53:4:1 s63:2'],
 ['cube',0,68,'h8:7:145 s11 b24:4:1 f32:4:1:2 g43:3 s55:2'],
 ['cube',1,72,'s8:2 b18:3:1 b21:3:2 b24:3:1 p34 g36:4 s49 b58:4:1 s64']
 ],
 // 02: flight lessons; long open corridors alternating with ground challenges.
 [
 ['cube',0,64,'s8 b17:4:1 b21:3:2 b24:3:1 g36:3 s48:2'],
 ['ship',0,70,'8:220:214:3 20:170:205:3T 31:250:196:4B 44:185:200:3 57:226:202:4'],
 ['cube',1,64,'b8:4:1 f14:3:1:2 s23:2 o33:65:810 g35:6 b49:3:1 s56'],
 ['ship',1,76,'8:245:196:3B 18:165:197:4T 30:205:180:5 44:260:188:3B 56:170:192:4T 65:225:196:3'],
 ['cube',1,72,'s7:2 g16:3 p27 g29:5 b42:4:1 b46:3:2 b49:4:1 s61:2']
 ],
 // 03: UFO timing and low-ceiling cube.
 [
 ['cube',1,68,'s7 s13:2 b22:3:2 g33:3 h45:8:152 s48:2'],
 ['ufo',0,72,'8:215:200:3 18:170:190:3T 30:242:186:3B 42:160:190:4 54:234:188:3 62:198:196:3'],
 ['cube',1,72,'s8 o17:64:830 g19:6 b32:3:1 h43:9:145 s46 b58:4:2'],
 ['ufo',1,76,'8:252:178:3B 18:168:180:4 29:246:180:3B 39:163:186:3T 51:230:176:4 63:180:192:3'],
 ['cube',1,76,'b7:4:1 f13:4:1:2 b21:4:1 s30:2 p39 g41:5 o55:75:750 s58:2 g66:3']
 ],
 // 04: variable-height robot jumps, taller architecture.
 [
 ['cube',1,68,'s8 g16:3 b26:3:1 b29:3:2 b32:3:1 p45 g47:5'],
 ['robot',1,76,'b8:4:2 b12:4:3 b16:4:1 g27:4 f29:3:1:1 b39:4:2 s50:2 b60:4:2'],
 ['ship',1,72,'8:220:192:4 19:174:186:3 31:246:188:4B 43:164:194:3T 55:242:184:5 63:196:202:2'],
 ['robot',1,76,'b7:4:2 b16:3:1 h22:8:154 s25 g35:4 f37:3:1:1 b47:4:2 o58:94:780 s63:2'],
 ['cube',1,76,'s8:2 o17:64:850 g19:6 f32:4:1:2 b39:3:1 h48:8:150 s51:2 p61 g63:5']
 ],
 // 05: wave zig-zag, wider first tunnel, distinct second tunnel.
 [
 ['cube',1,72,'b7:3:2 s18:2 g29:3 f39:4:1:2 s49 o56:64:810 g58:6'],
 ['wave',0,72,'8:200:204:4 20:155:187:3T 29:255:188:3B 40:155:185:3T 50:246:180:3B 61:200:182:4'],
 ['ufo',1,68,'8:238:180:3 19:155:180:4T 30:248:174:3B 41:165:174:3 53:236:180:4'],
 ['cube',1,72,'b8:3:1 b11:4:2 b15:3:1 s24:2 o33:65:850 g35:7 b50:3:2 s62'],
 ['wave',1,80,'8:250:166:4B 17:155:166:4T 28:260:166:4B 39:145:166:4T 51:250:164:4 63:166:164:4 72:218:182:2'],
 ['robot',1,72,'b8:4:2 g21:4 f23:3:1:1 b33:3:2 s43:2 p52 g54:5 b64:3:2']
 ],
 // 06: sustained combinations, medium tempo acceleration.
 [
 ['cube',1,76,'s8:2 b17:3:1 f23:3:1:2 b30:3:1 s39:2 o47:64:850 g49:7 b65:3:2'],
 ['ship',1,80,'8:235:178:4 19:165:178:4T 30:246:174:4B 42:178:174:5 55:244:176:4 67:180:180:4'],
 ['wave',2,76,'8:157:165:4T 19:262:164:4B 30:162:160:4 41:255:160:4 54:155:160:4T 64:240:166:4B'],
 ['cube',2,80,'h7:10:148 s10:2 b25:3:2 s36:2 o44:68:850 g46:8 f60:4:1:2 b68:4:1'],
 ['robot',1,76,'b7:3:3 b16:3:2 g25:4 f27:3:1:1 b38:4:2 h49:8:145 s52:2 b65:3:3'],
 ['ufo',2,76,'8:248:170:4B 19:164:170:4 31:235:168:4 43:158:166:4T 55:247:168:4B 65:183:176:3'],
 ['cube',2,80,'s7:3 g16:4 p27 g29:6 b43:3:2 o55:70:850 g57:8 s72:2']
 ],
 // 07: compact jump sequences and layered flight.
 [
 ['cube',1,76,'s7:2 b15:3:2 s25:2 f34:3:1:2 b40:3:1 o50:65:850 g52:7 s67:2'],
 ['ufo',2,84,'8:235:166:4 19:161:166:4 30:257:160:5B 43:155:164:4T 55:244:160:5 68:176:166:4 76:230:174:2'],
 ['robot',2,76,'b8:4:3 g20:5 f22:3:1:2 b34:4:3 s44:3 b55:4:3 g66:4'],
 ['wave',2,84,'8:258:158:4B 20:145:156:4T 32:260:155:4 44:150:155:4 56:260:155:4B 67:145:156:4T 76:222:170:3'],
 ['ship',2,84,'8:208:174:5 20:160:174:4T 33:252:170:5B 46:183:172:4 59:240:170:5 73:169:174:4'],
 ['cube',2,84,'h7:8:155 s10:2 b24:3:2 b27:3:1 g39:4 o48:65:860 g50:8 b66:4:2 s76:3']
 ],
 // 08: faster shifts, split-level platforms, longer corridors.
 [
 ['robot',2,80,'b7:4:3 b17:3:2 s28:3 g37:5 f39:3:1:2 b51:4:3 o63:88:800 s70:2'],
 ['cube',2,84,'s8:3 b20:4:1 f27:4:1:2 b35:3:1 o45:64:850 g47:8 h63:9:150 s66:2'],
 ['ship',2,86,'8:247:168:4B 20:166:166:4T 33:237:164:6 47:158:168:4 60:249:164:5B 74:177:170:5T'],
 ['wave',2,88,'8:154:152:5T 20:263:152:4B 32:148:150:4 44:258:150:5 57:156:150:4T 70:248:150:5B 81:194:166:2'],
 ['ufo',2,80,'8:238:162:4B 20:161:158:4 32:250:158:4 44:150:160:5T 58:240:158:4B 69:181:164:4'],
 ['cube',2,88,'b7:3:2 s17:3 p27 g29:6 f42:4:1:2 b49:3:1 o59:67:850 g61:8 s79:3']
 ],
 // 09: contrasting tempo, precise wide-to-narrow routes.
 [
 ['cube',2,84,'s7:3 b17:3:2 g29:4 o40:68:850 g42:8 b57:4:2 h69:8:155 s72:2'],
 ['wave',2,88,'8:250:150:5B 20:145:148:5T 32:260:148:5 45:150:146:5 58:255:146:5B 71:145:150:5T 82:205:165:2'],
 ['ship',2,88,'8:225:168:5 21:168:168:5 35:247:164:5 48:164:168:5T 61:250:164:5B 75:185:172:5'],
 ['robot',2,84,'b7:4:3 b18:4:2 g30:5 f32:3:1:1 b45:4:2 s58:3 b68:4:3'],
 ['ufo',3,88,'8:245:164:5 20:155:164:5T 32:252:160:5B 45:160:162:5 58:248:158:5 71:162:164:5T 81:220:170:2'],
 ['cube',3,88,'s8:3 b21:3:2 o35:65:870 g37:9 b52:4:1 f59:3:1:2 b67:4:1 s79:3'],
 ['wave',2,80,'8:150:150:4T 21:256:146:5B 34:154:146:5 47:250:146:5 60:160:152:5T 71:230:160:3']
 ],
 // 10: alternating ceiling/floor traps with longer precision sections.
 [
 ['ship',2,88,'8:240:164:5 20:160:164:5T 34:246:162:5B 48:167:162:5 62:244:162:5 76:170:168:5'],
 ['cube',2,84,'h7:9:158 s10:2 b24:3:2 s35:3 o46:64:850 g48:8 f64:4:1:2 b72:4:1'],
 ['wave',3,92,'8:250:148:5B 21:145:148:5T 34:260:145:5 47:150:145:5 61:255:144:5B 74:145:148:5T 85:210:160:2'],
 ['ufo',2,88,'8:160:160:5T 21:250:158:5B 34:158:156:5 47:250:156:5 61:160:158:5T 75:240:160:5B'],
 ['robot',2,88,'b7:4:3 g20:5 f22:3:1:2 b34:4:3 s46:3 o57:90:810 b60:4:3 g73:5'],
 ['cube',3,88,'s8:3 b20:3:2 g33:4 p45 g47:7 b61:4:2 s74:3'],
 ['ship',2,92,'8:245:160:5B 22:160:162:5T 36:247:160:6 50:166:160:5 64:245:158:6B 79:180:168:5']
 ],
 // 11: expert, combinations with breathing room before every transition.
 [
 ['cube',3,88,'s7:3 b20:4:2 s34:3 o46:67:870 g48:9 b64:4:2 h76:7:155 s79:2'],
 ['wave',3,96,'8:148:144:6T 22:260:144:5B 36:148:142:5 50:257:142:6 64:150:142:5T 78:256:144:6B 89:190:158:2'],
 ['robot',2,88,'b7:4:3 b17:4:2 g30:6 f32:3:1:2 b45:4:3 s57:3 b69:4:3 g80:4'],
 ['ship',2,96,'8:245:160:6B 23:160:158:5T 38:245:156:6 53:165:156:5 68:242:156:6B 83:170:160:5T'],
 ['cube',3,92,'b7:4:2 s19:3 p30 g32:7 o47:68:870 g49:9 b65:4:2 s78:3'],
 ['ufo',3,96,'8:250:158:5B 21:152:158:5T 35:254:155:6 49:157:156:5 63:245:154:6B 77:155:156:5T 89:215:168:2'],
 ['wave',3,92,'8:255:144:5B 21:150:142:5T 34:260:140:5 47:150:142:6 61:250:142:5B 74:150:144:5T 85:215:156:2']
 ],
 // 12: finale with all five forms, a varied pace and sustained combinations.
 [
 ['cube',2,84,'s7:3 h17:9:152 s21:2 b33:3:2 o45:67:850 g47:8 b62:4:2 s76:3'],
 ['ship',2,96,'8:246:158:6 23:159:158:6T 38:246:154:6B 53:164:156:6 68:246:154:6 83:165:158:6'],
 ['wave',3,100,'8:150:142:6T 22:258:142:6B 37:148:140:6 52:258:140:6 67:150:140:6T 82:255:142:6B 94:205:156:2'],
 ['robot',2,92,'b7:4:3 b18:4:2 g30:6 f32:3:1:2 b46:4:3 h58:8:150 s61:3 b76:4:3'],
 ['ufo',3,100,'8:249:158:6B 22:154:156:6T 37:254:154:6 52:155:154:6 67:245:154:6B 82:158:156:6T 94:220:168:2'],
 ['cube',3,96,'s7:3 b20:4:2 g34:4 o46:68:870 g48:9 f64:4:1:2 b73:4:1 s86:3'],
 ['wave',2,92,'8:255:145:5B 21:146:144:5T 34:258:142:6 48:151:142:5 62:250:142:6B 76:150:144:5T 86:220:158:2'],
 ['ship',2,92,'8:165:158:5T 22:248:154:6B 37:166:154:5 52:244:154:6 67:164:154:5T 81:240:160:5B'],
 ['cube',3,100,'s7:3 b19:4:2 p32 g34:7 o50:66:880 g52:9 b69:4:2 h82:9:152 s86:3']
 ]
];
const tempoGates={11:{8:[65,2]}};
function build(index,metadata,palettes,speeds){
 const T=32,F=372,[name,tag,bpm]=metadata,[color,alt,sky,ink]=palettes[index];
 let cursor=0,seconds=0,lastMode=null,lastTier=null;
 const objects=[],gaps=[],portals=[],checkpoints=[0],sections=[];
 const add=(type,x,w,h,y=F-h,extra={})=>{if(w>0&&h>0)objects.push({type,x,w,h,y,...extra})};
 for(const [j,[mode,tier,tiles,baseLayout]] of chapters[index].entries()){
  const design=root.PulseArchitecture?.designs[index],layout=design?.accepted?.includes(j)?design.parts[j]:baseLayout;
  const start=cursor,end=start+tiles*T,speed=speeds[tier],air=['ship','wave','ufo'].includes(mode);
  // Same-form transitions preserve flight momentum, but deliberate mode changes reset.
  const reset=lastMode!==mode;
  if(reset||lastTier!==tier)portals.push({x:start,mode,speed,speedTier:tier,reset,kind:reset?'mode':'speed'});
  if(start&&(reset||!air))checkpoints.push(start);
  sections.push({start,end,mode,kind:'authored',speed,theme:index});
  for(const token of layout.split(' ')){
   if(air){
    if(token[0]==='i'){const [tile,y,w,h]=token.slice(1).split(':').map(Number);add('hazard',start+tile*T,w*T,h,y,{side:'island',shape:'island'});continue}
    const [tile,cy,width,raw]=token.split(':'),side=raw.at(-1),x=start+Number(tile)*T,w=parseInt(raw,10)*T;
    const top=Math.max(54,Number(cy)-Number(width)/2),bottom=Math.min(F,Number(cy)+Number(width)/2);
    if(side!=='B')add('hazard',x,w,top-54,54,{side:'top'});
    if(side!=='T')add('hazard',x,w,F-bottom,bottom,{side:'bottom'});
   }else{
    const type=token[0],a=token.slice(1).split(':').map(Number),x=start+a[0]*T;
    if(type==='s')for(let i=0;i<(a[1]||1);i++)add('spike',x+i*T,T,30);
    if(type==='b')add('block',x,a[1]*T,a[2]*T);
    if(type==='f')add('block',x,a[1]*T,a[2]*T,F-a[3]*T);
    if(type==='g')gaps.push({x,w:a[1]*T});
    if(type==='o')add('orb',x+5,22,22,F-a[1]-11,{strength:a[2]});
    if(type==='p')add('pad',x,T,8);
    if(type==='h')add('hazard',x,a[1]*T,a[2],54,{side:'top'});
   }
  }
  const gate=tempoGates[index]?.[j];
  if(gate){const [tile,next]=gate,x=start+tile*T;portals.push({x,mode,speed:speeds[next],speedTier:next,reset:false,kind:'speed'});sections.at(-1).end=x;sections.push({start:x,end,mode,kind:'speed',speed:speeds[next],theme:index});seconds+=(x-start)/speed+(end-x)/speeds[next];lastTier=next}else{seconds+=(end-start)/speed;lastTier=tier}
  lastMode=mode;cursor=end;
 }
 const end=cursor+6*T;seconds+=6*T/speeds[lastTier];
 return {name,tag,bpm,color,alt,sky,ink,speed:portals[0].speed,beat:portals[0].speed*60/bpm,objects:objects.sort((a,b)=>a.x-b.x),gaps:gaps.sort((a,b)=>a.x-b.x),portals,sections,checkpoints,end,seconds,rev:2,layoutVersion:root.PulseArchitecture?.designs[index]?.accepted?.length?4:3,architecture:root.PulseArchitecture?.designs[index]?.style,architectureName:root.PulseArchitecture?.designs[index]?.name}
}
root.PulseLayouts={chapters,build};
})(typeof window==='object'?window:globalThis);
