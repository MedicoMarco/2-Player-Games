/* Critter League: finite team duels, transparent unlocks, solo campaign and local play. */
(function(root){
'use strict';
const types=['Glut','Welle','Hain'];
const colors=['#f4a66f','#79c8f4','#a9dc91'];
const roster=[
 ['ember','Funkel',0,72,17,'Glutstoß','hit',28,2,'Starker direkter Treffer'],
 ['brook','Plitsch',1,84,12,'Wasserwall','shield',12,2,'Treffer + Schutzschild'],
 ['fern','Farnix',2,80,13,'Blattkur','heal',24,2,'Regeneriert eigene Energiepunkte'],
 ['bolt','Blitzi',0,64,19,'Doppelblitz','pierce',27,2,'Durchdringt den Schild'],
 ['manta','Mantino',1,70,16,'Strudel','drain',22,2,'Entzieht dem Gegner 1 Ladung'],
 ['moss','Moosbär',2,105,10,'Wurzelpanzer','shield',18,2,'Treffer + starker Schutz'],
 ['flare','Flamara',0,79,15,'Sonnenwelle','splash',22,3,'Trifft auch Reserven'],
 ['pearl','Perlino',1,75,13,'Heilwelle','teamheal',19,3,'Regeneriert das gesamte Team'],
 ['thorn','Dornello',2,69,18,'Dornenpfeil','pierce',33,3,'Starker Treffer ohne Schildabzug'],
 ['nova','Novak',0,82,16,'Überladung','chargehit',21,2,'Treffer und 1 Ladung zurück'],
 ['frost','Frostfin',1,91,13,'Eisfessel','drain',31,3,'Starker Treffer + Ladungsentzug'],
 ['bloom','Florion',2,90,14,'Lebensblüte','recoverhit',22,3,'Treffer + eigene Regeneration']
].map(([id,name,type,hp,atk,skill,effect,power,cost,desc],i)=>({id,name,type,hp,atk,skill,effect,power,cost,desc,unlock:Math.max(0,(i-3)*2)}));
const byId=Object.fromEntries(roster.map(x=>[x.id,x]));
const starter=roster.slice(0,3).map(x=>x.id);
const leagues=['Wiesen-Cup','Küsten-Cup','Kristall-Cup','Wald-Cup','Vulkan-Cup','Meisterliga'];
const rules=[{name:'Standardarena',desc:'Normale Regeln',sky:'#304e43',far:'#416759',near:'#557b62',floor:'#8c9d77'},{name:'Gezeiten',desc:'Alle 6 Züge: +1 Ladung für beide aktiven Critter',sky:'#274759',far:'#38667b',near:'#5c8e9f',floor:'#86abb0'},{name:'Kristallfeld',desc:'Schutzschilde sind um 4 Punkte stärker',sky:'#3b3959',far:'#57547f',near:'#7970a1',floor:'#a9a2c2'},{name:'Waldheilung',desc:'Reserven regenerieren nach jeder Runde 2 HP',sky:'#264b36',far:'#426e43',near:'#619358',floor:'#a0ba78'},{name:'Glutarena',desc:'Jeder direkte Treffer verursacht 2 zusätzliche HP Verlust',sky:'#5b3537',far:'#925142',near:'#b66b4b',floor:'#ba9064'},{name:'Meisterarena',desc:'Typenvorteile und Nachteile sind stärker',sky:'#353949',far:'#585a7a',near:'#85819c',floor:'#b0a7b7'}];
const rivals=['Pia','Nico','Mika','Jona','Lina','Toni','Kaya','Noah'];
const teams=[
 [0,2,1],[1,1,2],[2,0,3],[3,2,1],
 [4,1,0],[5,2,4],[4,3,5],[5,4,0],
 [6,4,2],[7,5,3],[6,7,5],[7,6,4],
 [8,6,7],[9,8,5],[8,9,7],[9,7,8],
 [10,8,6],[11,7,9],[10,11,8],[11,10,9],
 [9,10,11],[8,11,6],[10,9,7],[11,9,10]
].map((t,i)=>({name:rivals[i%rivals.length]+' · '+leagues[Math.floor(i/4)],team:[...new Set(t)].concat(roster.map((_,j)=>j).filter(j=>!t.includes(j))).slice(0,3).map(j=>roster[j].id),difficulty:i}));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const adv=(a,b)=>a===b?1:(a+2)%3===b?1.30:.78;
function unlocked(cleared){return roster.filter(x=>x.unlock<=cleared)}
function cleanTeam(list,allowed=roster.map(x=>x.id)){
 const a=Array.isArray(list)?list.filter(x=>allowed.includes(x)):[];return [...new Set([...a,...allowed])].slice(0,3);
}
function normalize(p){
 const cleared=clamp(Number.isFinite(p?.cleared)?Math.floor(p.cleared):0,0,24);
 return {cleared,team:cleanTeam(p?.team,unlocked(cleared).map(x=>x.id))};
}
function member(id){const d=byId[id];return{id,hp:d.hp,energy:2,shield:0}}
function makeMatch(a,b,{difficulty=23,mode='campaign'}={}){
 return {teams:[cleanTeam(a).map(member),cleanTeam(b).map(member)],active:[0,0],turn:0,turns:0,winner:null,mode,difficulty,log:['Beide Teams sind bereit.']};
}
const arena=m=>rules[m.mode==='campaign'?Math.min(5,Math.floor(m.difficulty/4)):0];
const factor=(m,a,b)=>arena(m)===rules[5]?(a===b?1:(a+2)%3===b?1.45:.70):adv(a,b);
const direct=(m,n)=>n+(arena(m)===rules[4]?2:0);
const copy=m=>({...m,teams:m.teams.map(t=>t.map(x=>({...x}))),active:m.active.slice(),log:m.log.slice()});
const current=(m,p)=>m.teams[p][m.active[p]];
const live=t=>t.filter(x=>x.hp>0);
function actions(m,p=m.turn){
 if(m.winner!==null||p!==m.turn)return [];
 const a=current(m,p),d=byId[a.id];if(a.hp<=0)return [];
 return ['basic','guard',...(a.energy>=d.cost?['skill']:[]),...m.teams[p].map((u,i)=>i!==m.active[p]&&u.hp>0?'swap'+i:null).filter(Boolean)];
}
function hit(target,amount,pierce=false){
 const damage=Math.max(1,Math.round(amount)-(pierce?0:target.shield));
 if(!pierce)target.shield=0;
 target.hp=Math.max(0,target.hp-damage);return damage;
}
function heal(target,amount){if(target.hp>0)target.hp=Math.min(byId[target.id].hp,target.hp+amount)}
function apply(m,action){
 if(!actions(m).includes(action))return false;
 const p=m.turn,q=1-p,a=current(m,p),b=current(m,q),d=byId[a.id],e=byId[b.id];let log='';
 // Old protection lasts through the opponent's next attack only.
 a.shield=0;
 if(action==='basic'){const n=hit(b,direct(m,d.atk*factor(m,d.type,e.type)));a.energy=Math.min(4,a.energy+1);log=d.name+' nutzt Impuls · −'+n+' HP'}
 else if(action==='guard'){a.shield=11+(arena(m)===rules[2]?4:0);a.energy=Math.min(4,a.energy+2);log=d.name+' schützt sich und lädt auf.'}
 else if(action.startsWith('swap')){m.active[p]=Number(action.slice(4));log=byId[current(m,p).id].name+' kommt ins Feld.'}
 else{
  a.energy-=d.cost;const n=d.power,fx=d.effect;
  if(fx==='heal'){heal(a,n);log=d.name+' regeneriert sich.'}
  else if(fx==='teamheal'){m.teams[p].forEach(t=>heal(t,n));log=d.name+' regeneriert das Team.'}
  else{
   const dealt=hit(b,direct(m,n*factor(m,d.type,e.type)),fx==='pierce');log=d.name+' · '+d.skill+' · −'+dealt+' HP';
   if(fx==='shield')a.shield=(d.id==='moss'?18:13)+(arena(m)===rules[2]?4:0);
   if(fx==='drain')b.energy=Math.max(0,b.energy-1);
   if(fx==='splash')m.teams[q].forEach((t,i)=>{if(i!==m.active[q]&&t.hp>0)hit(t,7,true)});
   if(fx==='chargehit')a.energy=Math.min(4,a.energy+1);
   if(fx==='recoverhit')heal(a,12);
  }
 }
 m.turns++;
 if(arena(m)===rules[1]&&m.turns%6===0)for(let i=0;i<2;i++){const u=current(m,i);if(u.hp>0)u.energy=Math.min(4,u.energy+1)}
 if(arena(m)===rules[3]&&m.turns%2===0)for(let i=0;i<2;i++)m.teams[i].forEach((u,j)=>{if(j!==m.active[i])heal(u,2)});
 // Finite match limit and endgame pressure prevent defensive stalemates.
 if(m.turns>=24&&m.turns%2===0){m.teams.forEach(t=>t.forEach(u=>{if(u.hp>0)u.hp=Math.max(0,u.hp-7)}));log+=' · Arena-Energie sinkt.'}
 for(let i=0;i<2;i++){if(current(m,i).hp<=0){const next=m.teams[i].findIndex(x=>x.hp>0);if(next>=0)m.active[i]=next}}
 const counts=m.teams.map(t=>live(t).length),totals=m.teams.map(t=>t.reduce((s,u)=>s+u.hp,0));
 if(counts[0]===0||counts[1]===0||m.turns>=50){m.winner=totals[0]===totals[1]?-1:totals[0]>totals[1]?0:1}
 m.log=[log,...m.log].slice(0,4);m.turn=q;return true;
}
function evaluate(m,p){
 if(m.winner!==null)return m.winner===-1?0:m.winner===p?10000:-10000;
 const q=1-p,side=i=>m.teams[i].reduce((sum,u)=>sum+u.hp+u.energy*2+(u.hp>0?18:0),0)+current(m,i).shield*.75;
 const a=current(m,p),b=current(m,q);return side(p)-side(q)+(factor(m,byId[a.id].type,byId[b.id].type)-1)*16;
}
function chooseAI(m,weak=false){
 const p=m.turn,opts=actions(m);if(!opts.length)return null;
 const rank=opts.map(action=>{
  const n=copy(m);apply(n,action);
  const own=evaluate(n,p);let value=own;
  if(!weak&&n.winner===null){const replies=actions(n);if(replies.length)value=Math.min(...replies.map(x=>{const z=copy(n);apply(z,x);return evaluate(z,p)}))*.7+own*.3}
  // Avoid repeated pointless switches and guards at full charge.
  if(action.startsWith('swap'))value-=weak?9:5;
  if(action==='guard')value-=current(m,p).energy>=3?20:5;
  return {action,value};
 }).sort((a,b)=>b.value-a.value);
 if(weak&&rank.length>1&&m.turns%6===1&&rank[0].value-rank[1].value<25)return rank[1].action;
 return rank[0].action;
}
function create({ctx:c,settings,save=()=>{},sound=()=>{},preview=false}){
 let progress=normalize(settings.critterLeague),team=progress.team.slice(),enemy=starter.slice(),mode='menu',match=null,kind='campaign',stage=Math.min(23,progress.cleared),selection=0,aiDelay=0,notice='',awarded=false;
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const round=(x,y,w,h,r,fill,stroke)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5;c.stroke()}};
 const txt=(s,x,y,size=14,color='#f3eee1',weight=500,align='left')=>{c.font=weight+' '+size+'px system-ui,sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)};
 const circle=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()};
 const path=(points,color)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=color;c.fill()};
 const line=(x,y,a,b,color,width=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()};
 function button(x,y,w,h,label,enabled=true,sel=false){round(x,y,w,h,10,sel?'#496d61':enabled?'#344d47':'#293936',sel?'#d9e7a5':enabled?'#658078':'#394b47');txt(label,x+w/2,y+h/2,13,enabled?'#fff5db':'#81918b',800,'center')}
 function header(title,sub){rect(0,0,800,480,'#162b2a');for(let i=0;i<40;i++){const x=(i*173)%800,y=(i*97)%480;circle(x,y,2,'#83ba9c20')}txt('CRITTER LEAGUE',22,23,23,'#f3d48f',900);txt(title,22,54,15,'#e1ead5',700);txt(sub,778,23,12,'#b1c6b6',700,'right')}
 function creature(d,x,y,s=1,face=1){
  c.save();c.translate(x,y);c.scale(s*face,s);const co=colors[d.type],variant=roster.indexOf(d)%4;
  c.beginPath();c.ellipse(0,38,43,9,0,0,Math.PI*2);c.fillStyle='#061d2059';c.fill();
  if(d.type===0){path([[-22,-15],[-35,-48],[-10,-34],[2,-57],[17,-29],[35,-43],[32,-10]],'#b76952');path([[-18,-20],[-23,-37],[-5,-29],[3,-46],[13,-24]],'#ffe0a2')}
  if(d.type===1){path([[-23,-5],[-42,-26],[-47,3],[-25,12]],'#4e91b1');path([[26,-5],[44,-27],[48,5],[26,12]],'#4e91b1');path([[-8,-24],[0,-51],[14,-27]],co)}
  if(d.type===2){path([[-8,-21],[-34,-49],[-35,-22],[-13,-11]],'#639c6c');path([[4,-27],[30,-55],[37,-29],[17,-10]],'#76ad69');line(8,-20,28,-42,'#d7e9a1',3)}
  if(variant===1){circle(-31,5,12,co);circle(31,5,12,co)}
  if(variant===2){path([[-34,10],[-54,21],[-36,33],[-14,25]],co);path([[27,14],[45,3],[53,25],[31,32]],co)}
  if(variant===3){for(let j=0;j<3;j++)circle(-24+j*24,-22,9,'#f4e7b5')}
  round(-35,-29,70,64,24,co,'#153e39');round(-27,4,54,27,15,'#fff0c8');circle(-16,-9,7,'#193d3b');circle(16,-9,7,'#193d3b');circle(-18,-11,2,'#fff');circle(14,-11,2,'#fff');line(-4,3,4,3,'#294c48',3);
  round(-27,27,18,11,5,'#426a61');round(9,27,18,11,5,'#426a61');
  if(variant===0)circle(0,18,6,'#a1aa63');if(variant===1)path([[-9,10],[0,6],[9,10],[0,24]],'#a1aa63');if(variant===2){circle(-11,16,4,'#a1aa63');circle(11,16,4,'#a1aa63')}if(variant===3)line(-12,16,12,16,'#a1aa63',4);
  c.restore();
 }
 function persist(){if(preview)return;progress=normalize({...progress,team});settings.critterLeague=progress;save()}
 function start(){if(kind==='campaign'&&stage>progress.cleared)return;const a=kind==='local'?cleanTeam(team):cleanTeam(team,unlocked(progress.cleared).map(x=>x.id));const b=kind==='campaign'?teams[stage].team:cleanTeam(enemy);match=makeMatch(a,b,{difficulty:kind==='campaign'?stage:23,mode:kind});mode='match';aiDelay=0;awarded=false;notice=''}
 function pick(id){const t=selection===1?enemy:team;const index=Math.max(0,Math.min(2,slot)),old=t.indexOf(id);if(old===index){notice='Bereits auf diesem Platz.';return}if(old>=0){[t[old],t[index]]=[t[index],t[old]]}else t[index]=id;if(selection===0&&kind!=='local')persist();notice=byId[id].name+' ist jetzt im Team.'}
 let slot=0;
 function setKind(k){kind=k;selection=0;slot=0;team=k==='local'?cleanTeam(team):cleanTeam(progress.team,unlocked(progress.cleared).map(x=>x.id));if(k!=='local')enemy=teams[Math.min(stage,23)].team.slice()}
 function finish(){
  if(awarded||match.winner===null)return;awarded=true;mode='result';notice='';
  if(kind==='campaign'&&match.winner===0&&stage===progress.cleared){
   const before=progress.cleared;progress={...progress,cleared:Math.min(24,before+1),team:cleanTeam(team)};persist();
   const fresh=unlocked(progress.cleared).filter(x=>x.unlock>before);notice=fresh.length?'Neu freigeschaltet: '+fresh.map(x=>x.name).join(', '):progress.cleared===24?'Meisterliga abgeschlossen!':progress.cleared%4===0?'Neuer Cup freigeschaltet!':'Nächster Gegner freigeschaltet.';
  }
 }
 function perform(a){if(mode!=='match'||!apply(match,a))return;sound(a==='guard'?340:a.startsWith('swap')?420:500,.055,'triangle');finish();aiDelay=.65}
 function drawMenu(){
  header('Team aufbauen und Liga gewinnen','24 MATCHES · 12 CRITTER');
  const tabs=[['campaign','Karriere'],['exhibition','Freies Spiel'],['local','2 Spieler']];
  tabs.forEach(([k,label],i)=>button(22+i*150,75,142,36,label,true,kind===k));
  txt(kind==='campaign'?'LIGA / '+progress.cleared+' VON 24':'TEAMS / FREIE AUSWAHL',22,128,12,'#c0d3bd',800);
  if(kind==='campaign'){
   for(let i=0;i<24;i++){let x=22+(i%6)*72,y=145+Math.floor(i/6)*48;button(x,y,65,41,(i<progress.cleared?'✓ ':'')+(i+1),i<=progress.cleared,i===stage)}
   txt(leagues[Math.floor(stage/4)]+' · Gegner '+rivals[stage%rivals.length],22,352,14,'#f3d48f',800);
   txt(rules[Math.floor(stage/4)].desc,22,379,11,'#b1c6b6');
  }else{
   txt('TEAM 1',22,151,12,'#e1ead5',800);txt('TEAM 2',22,245,12,'#e1ead5',800);
   [team,enemy].forEach((t,p)=>t.forEach((id,i)=>{const x=22+i*139,y=166+p*94;round(x,y,130,66,9,'#28443e','#607b6b');creature(byId[id],x+34,y+33,.48);txt(byId[id].name,x+66,y+33,12,'#f3eee1',800)}));
   txt(kind==='local'?'Abwechselnd am selben Gerät spielen.':'Trainiere gegen frei gewählte Gegner.',22,370,12,'#b1c6b6')
  }
  round(478,75,300,330,13,'#223b36','#4c685d');txt('DEIN TEAM',494,98,12,'#c0d3bd',800);
  team.forEach((id,i)=>{const y=117+i*83;round(492,y,272,73,9,'#304f46','#658078');creature(byId[id],531,y+39,.59);txt(byId[id].name,573,y+18,16,'#f4e9cf',900);txt(types[byId[id].type]+' · '+byId[id].hp+' HP',573,y+38,12,'#b8d2c1');txt(byId[id].skill,573,y+56,12,'#f3d48f')});
  button(492,369,272,28,'Team bearbeiten');button(22,414,430,45,'Match starten',true,true);button(478,414,300,45,'Critter-Sammlung · '+unlocked(progress.cleared).length+'/12');
 }
 function drawCollection(){
  header('Critter-Sammlung / Teamaufstellung','GLUT > HAIN > WELLE > GLUT');
  button(22,75,125,32,'Zurück');button(156,75,142,32,'Team 1',true,selection===0);button(307,75,142,32,'Team 2',kind!=='campaign',selection===1);
  const t=selection===1?enemy:team;
  for(let i=0;i<3;i++)button(480+i*99,75,93,32,'Platz '+(i+1),true,slot===i);
  const allowed=selection===1||kind==='local'?roster:unlocked(progress.cleared);
  roster.forEach((d,i)=>{const x=22+i%4*190,y=118+Math.floor(i/4)*112,open=allowed.includes(d),has=t.includes(d.id);round(x,y,181,105,10,open?'#294940':'#203530',has?'#f3d48f':'#46665b');creature(d,x+35,y+46,.48);txt(d.name,x+72,y+16,13,open?'#f5eace':'#859b8e',900);txt(types[d.type]+' · '+d.hp+' HP',x+72,y+34,11,'#b1c6b6');txt(open?d.skill:'Ab Sieg '+d.unlock,x+72,y+51,11,open?'#f3d48f':'#859b8e',700);txt(open?'Impuls '+d.atk+' · Kosten '+d.cost:'Gesperrt',x+72,y+69,10,'#b1c6b6');txt(has?'IM TEAM':open?'ANTIPPEN':'',x+90,y+92,10,has?'#f3d48f':'#b1c6b6',800,'center')});
  txt(notice||'Wähle einen Teamplatz und ein Critter. Jedes besitzt eine andere Spezialfähigkeit.',22,467,12,'#b1c6b6');
 }
 function unitPanel(p,x,y){const u=current(match,p),d=byId[u.id];round(x,y,295,58,9,'#203d36','#698779');txt(d.name+' · '+types[d.type],x+12,y+15,14,colors[d.type],900);txt(u.hp+'/'+d.hp+' HP',x+283,y+15,12,'#f6ead1',700,'right');round(x+12,y+29,271,9,4,'#102b28');if(u.hp>0)round(x+12,y+29,271*u.hp/d.hp,9,4,u.hp<d.hp*.3?'#e98d7e':'#8fc69a');for(let i=0;i<4;i++)circle(x+18+i*19,y+48,5,i<u.energy?'#f3d48f':'#47615a');txt(u.shield?'Schild '+u.shield:'Ladung',x+283,y+48,10,'#b7d0bf',600,'right')}
 function drawMatch(){
  header(kind==='campaign'?teams[stage].name:kind==='local'?'Lokales Duell':'Freies Match','ZUG '+match.turns+' / 50');
  unitPanel(0,22,77);unitPanel(1,483,77);
  // Arena: layered hills and stone dais.
  const ar=arena(match);rect(22,144,756,179,ar.sky);path([[22,220],[140,150],[240,214],[380,157],[520,220],[650,146],[778,210],[778,323],[22,323]],ar.far);path([[22,270],[155,206],[280,266],[420,209],[590,260],[700,205],[778,244],[778,323],[22,323]],ar.near);
  for(let i=0;i<13;i++){const x=48+i*57,y=270+(i%3)*10;path([[x-8,y+18],[x,y-13],[x+10,y+18]],'#73967a')}
  [210,590].forEach(x=>{c.beginPath();c.ellipse(x,279,112,25,0,0,Math.PI*2);c.fillStyle=ar.floor;c.fill();c.strokeStyle='#c2cc9c';c.lineWidth=2;c.stroke()});
  creature(byId[current(match,0).id],210,235,1.35,1);creature(byId[current(match,1).id],590,235,1.35,-1);
  txt(match.log[0],400,309,14,'#fff0cb',800,'center');
  const p=match.turn,a=current(match,p),d=byId[a.id],human=kind==='local'||p===0,opts=actions(match);
  txt(human?(kind==='local'?'Spieler '+(p+1)+' ist dran':'Dein Zug'):'Gegner überlegt …',22,342,14,'#f3d48f',900);
  button(22,358,146,47,'Impuls · +1',human&&opts.includes('basic'));
  button(176,358,146,47,'Schutz · +2',human&&opts.includes('guard'));
  button(330,358,220,47,d.skill+' · −'+d.cost,human&&opts.includes('skill'));
  txt(d.desc,22,420,12,'#c2d6c3');txt('Reserve wechseln (kostet einen Zug)',558,342,10,'#b1c6b6',700);
  match.teams[p].forEach((u,i)=>{const x=558+i*73;round(x,358,69,65,8,i===match.active[p]?'#607c65':'#28443b',u.hp>0?'#829c80':'#395049');creature(byId[u.id],x+34,380,.35);txt(u.hp+' HP',x+34,410,10,u.hp?'#f6ead1':'#81918b',700,'center')});
  button(22,437,142,31,'Match verlassen');
  txt(ar.name+' · '+ar.desc,174,452,11,'#b1c6b6');
  if(mode==='result'){
   rect(0,0,800,480,'#102b28d9');round(142,95,516,296,18,'#243f36','#d5dca0');
   const won=match.winner===0;txt(match.winner===-1?'UNENTSCHIEDEN':kind==='local'?'SPIELER '+(match.winner+1)+' GEWINNT':won?'MATCH GEWONNEN':'MATCH VERLOREN',400,137,25,'#f3d48f',900,'center');
   txt(notice||(won?'Dein Team hat sich durchgesetzt.':'Verändere deine Aufstellung oder Strategie.'),400,184,15,'#e1ead5',700,'center');
   txt('Verbleibende Team-HP: '+match.teams.map(t=>t.reduce((s,u)=>s+u.hp,0)).join(' : '),400,220,14,'#b1c6b6',600,'center');
   button(164,257,472,45,'Zur Liga / Hauptmenü',true,true);button(164,316,230,45,'Revanche');button(406,316,230,45,'Team ändern');
  }
 }
 function click(x,y){
  if(mode==='menu'){
   if(y>=75&&y<=111&&x>=22&&x<464){const i=Math.floor((x-22)/150);setKind(['campaign','exhibition','local'][i]);return}
   if(kind==='campaign'&&x>=22&&x<454&&y>=145&&y<337){const i=Math.floor((y-145)/48)*6+Math.floor((x-22)/72);if(i<=progress.cleared&&i<24)stage=i;return}
   if((x>=492&&x<=764&&y>=369&&y<=397)||(x>=478&&y>=414&&y<=459)){mode='collection';selection=0;slot=0;notice='';return}
   if(x>=22&&x<=452&&y>=414&&y<=459)start();return
  }
  if(mode==='collection'){
   if(y>=75&&y<=107){if(x>=22&&x<=147){mode='menu';return}if(x>=156&&x<=298)selection=0;else if(x>=307&&x<=449&&kind!=='campaign')selection=1;else if(x>=480&&x<=778)slot=clamp(Math.floor((x-480)/99),0,2);return}
   if(x>=22&&x<778&&y>=118&&y<454){const i=Math.floor((y-118)/112)*4+Math.floor((x-22)/190),d=roster[i];if(d&&(selection===1||kind==='local'||d.unlock<=progress.cleared))pick(d.id)}return
  }
  if(mode==='result'){if(x>=164&&x<=636&&y>=257&&y<=302){if(kind==='campaign')stage=Math.min(23,progress.cleared);mode='menu'}else if(y>=316&&y<=361){if(x>=164&&x<=394)start();if(x>=406&&x<=636){mode='collection';selection=0;slot=0}}return}
  if(x>=22&&x<=164&&y>=437&&y<=468){mode='menu';return}
  if(kind!=='local'&&match.turn!==0)return;
  if(y>=358&&y<=405){if(x>=22&&x<=168)perform('basic');else if(x>=176&&x<=322)perform('guard');else if(x>=330&&x<=550)perform('skill')}
  if(y>=358&&y<=423&&x>=558&&x<777)perform('swap'+Math.floor((x-558)/73))
 }
 function key(k){if(mode==='menu'&&k==='Enter')start();else if(mode==='match'&&(kind==='local'||match.turn===0)){const a={Digit1:'basic',Digit2:'guard',Digit3:'skill',Digit4:'swap0',Digit5:'swap1',Digit6:'swap2'}[k];if(a)perform(a)}}
 function update(dt){if(mode==='match'&&kind!=='local'&&match.turn===1){aiDelay-=Math.max(0,Math.min(.1,dt));if(aiDelay<=0){const a=chooseAI(match,stage<5&&kind==='campaign');if(a)perform(a)}}}
 function draw(){c.save();try{c.globalAlpha=1;c.shadowBlur=0;mode==='menu'?drawMenu():mode==='collection'?drawCollection():drawMatch()}finally{c.restore()}}
 if(preview){kind='campaign';stage=2;match=makeMatch(starter,teams[2].team);mode='match'}
 return {draw,update,click,key,debug:()=>({mode,kind,stage,team:team.slice(),progress:normalize(progress),match:match&&copy(match)})}
}
const api={roster,teams,types,rules,normalize,unlocked,makeMatch,actions,apply,chooseAI,copy,create,adv};
if(typeof module==='object'&&module.exports)module.exports=api;else root.CritterLeague=api;
})(typeof globalThis!=='undefined'?globalThis:this);
