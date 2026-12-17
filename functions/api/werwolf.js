// Werwolf v0.38 — authoritative server. Only viewer-specific projections leave this module.
// All persisted rooms are JSON strings: Firebase's null-removal/array normalization cannot alter game state.
function secureRandom(){return crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;}
const E=(()=>{
'use strict';
const ROLE={wolf:{name:'Werwolf',icon:'☾',desc:'Wähle nachts gemeinsam mit den Wölfen ein Ziel. Täusche das Dorf am Tag.'},seer:{name:'Seherin',icon:'✧',desc:'Prüfe nachts eine Person und erfahre, ob sie ein Werwolf ist.'},guard:{name:'Wächter',icon:'⛨',desc:'Schütze nachts eine Person. Dieselbe Person nicht zweimal hintereinander.'},witch:{name:'Hexe',icon:'♧',desc:'Ein Heiltrank und ein Ausschluss-Trank pro Spiel. Du erfährst das nächtliche Ziel.'},scout:{name:'Späher',icon:'◉',desc:'Prüfe nachts einen Bewohner. Du erfährst, wie viele seiner beiden lebenden Sitznachbarn Werwölfe sind, nicht ihre einzelnen Rollen.'},cupid:{name:'Amor',icon:'∞',desc:'Verbinde in der ersten Nacht zwei Bewohner zu einem geheimen Duo. Scheidet einer aus, scheidet auch der andere aus.'},hunter:{name:'Jäger',icon:'✦',desc:'Wenn du ausscheidest, darfst du einmal einen weiteren lebenden Bewohner aus dem Spiel nehmen.'},villager:{name:'Dorfbewohner',icon:'⌂',desc:'Finde durch Aussagen und Abstimmungen die Werwölfe.'}};
const NAMES=['Mara','Finn','Lea','Jona','Nora','Emil','Lina','Theo','Mila','Ben','Ava','Noah','Ida','Luca'];
const TINT=['#42616a','#70594c','#5c6650','#6d5365','#465c7a','#776345','#4f7165'];
const pick=a=>a[Math.floor(secureRandom()*a.length)];const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(secureRandom()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const alive=s=>s.people.filter(p=>p.alive), by=(s,id)=>s.people.find(p=>p.id===id), human=s=>s.people[0], wolves=s=>alive(s).filter(p=>p.role==='wolf'), name=(s,id)=>by(s,id)?.name||'niemand';
// Mayor is a public office, not a secret role. Older saves opt in only on a new match.
function mayorActive(s){return s.mayor!=null&&!!by(s,s.mayor)?.alive;}
function beginBallot(s){s.election=!!s.mayorEnabled&&!mayorActive(s)&&s.lastElectionRound!==s.round;s.runoff=null;s.firstBallot=null;if(s.election){s.mayor=null;add(s,'Spielleitung','Wählt einen Bürgermeister. Seine Stimme zählt bei späteren Dorfabstimmungen doppelt.','system');}}
function ballotWeight(s,id){return !s.election&&mayorActive(s)&&s.mayor===id?2:1;}
function voteCounts(votes){let counts={};for(const v of votes)if(v.to!=null)counts[v.to]=(counts[v.to]||0)+(v.weight||1);return counts;}
function topVotes(votes){let counts=voteCounts(votes),max=Math.max(0,...Object.values(counts));return Object.keys(counts).filter(k=>counts[k]===max).map(Number);}
function mayorChoice(s,p,ids){return ranked(s,p,ids).at(-1)?.id??null;}
function finishElection(s,votes){let top=topVotes(votes);s.mayor=top.length===1?top[0]:null;s.lastElectionRound=s.round;s.election=false;s.elections??=[];s.elections.push({round:s.round,mayor:s.mayor,votes});add(s,'Spielleitung',s.mayor!=null?name(s,s.mayor)+' wurde zum Bürgermeister gewählt.':'Keine eindeutige Mehrheit. Heute bleibt das Amt unbesetzt.','system');add(s,'Spielleitung','Jetzt beginnt die Dorfabstimmung.','system');}
// The bond is a secret gameplay alliance, not a public role.
function partner(s,id){return s.bond?.includes(id)?s.bond.find(x=>x!==id):null;}
function mixedBond(s){return !!(s.bond?.length===2&&s.bond.every(id=>by(s,id)?.alive)&&s.bond.filter(id=>by(s,id).role==='wolf').length===1);}
function setBond(s,a,b){if(s.bond||a===b||!by(s,a)?.alive||!by(s,b)?.alive)return false;s.bond=[a,b];return true;}
function bondInfo(s,id){let other=partner(s,id);return s.bondRevealed&&other!=null?{partner:other,mixed:s.bond.filter(x=>by(s,x).role==='wolf').length===1}:null;}
function won(s,p){if(s.winner==='draw')return false;return s.winner==='bond'?s.bond?.includes(p.id):((p.role==='wolf')===(s.winner==='wolf'))&&!(s.bond?.includes(p.id)&&s.bond.filter(id=>by(s,id).role==='wolf').length===1);}
function composition(n){let w=n>=12?3:n>=8?2:1;return [...Array(w).fill('wolf'),'seer',...(n>=8?['guard']:[]),...(n>=9?['witch']:[]),...(n>=11?['scout']:[]),...(n>=10?['cupid']:[]),...(n>=8?['hunter']:[]),...Array(n-w-1-(n>=8?1:0)-(n>=9?1:0)-(n>=11?1:0)-(n>=10?1:0)-(n>=8?1:0)).fill('villager')]}
function add(s,who,text,kind='chat'){s.log.push({who,text,kind,round:s.round});if(s.log.length>180)s.log.shift()}
function create(n=9,level='normal',chosen='random'){n=Math.max(6,Math.min(12,Number(n)||9));let roles=shuffle(composition(n));if(chosen!=='random'&&roles.includes(chosen)){let i=roles.indexOf(chosen);[roles[0],roles[i]]=[roles[i],roles[0]]}let names=shuffle(NAMES);let s={version:1,botSeed:Math.floor(secureRandom()*4294967296),roundPopulation:n,initialWolves:roles.filter(r=>r==='wolf').length,round:1,phase:'night',stage:'sleep',people:roles.map((role,id)=>({id,name:id===0?'Du':names[id-1],role,alive:true,style:pick(['analytisch','vorsichtig','direkt']),reads:{},susp:0})),level,log:[],history:[],lastVotes:[],guardLast:null,heal:true,poison:true,night:{},said:false,statements:0,claims:[],winner:null,mayorEnabled:true,mayor:null,election:false,lastElectionRound:0,elections:[]};add(s,'Spielleitung','Das Dorf schläft ein. Die erste Nacht beginnt.','system');return s}
function win(s){if(s.hunterPending!=null)return false;if(!alive(s).length){s.winner='draw';s.phase='end';add(s,'Spielleitung','Niemand bleibt im Spiel. Unentschieden.','system');return true;}let w=wolves(s).length,v=alive(s).length-w;if(mixedBond(s)){if(alive(s).length===2){s.winner='bond';s.phase='end';add(s,'Spielleitung','Das geheime Duo gewinnt.','system');return true;}return false;}if(w===0||w>=v){s.winner=w===0?'village':'wolf';s.phase='end';add(s,'Spielleitung',w===0?'Das Dorf gewinnt. Kein Werwolf ist mehr im Spiel.':'Die Werwölfe gewinnen. Das Dorf hat keine Mehrheit mehr.','system');return true}return false}
function eliminate(s,id){let p=by(s,id);if(!p?.alive)return false;p.alive=false;if(p.role==='hunter'&&!s.hunterUsed)s.hunterPending=id;add(s,'Spielleitung',p.name+' ist ausgeschieden. Rolle: '+ROLE[p.role].name+'.','system');let other=partner(s,id);if(other!=null&&by(s,other)?.alive){add(s,'Spielleitung','Durch die geheime Verbindung scheidet auch der zweite Bewohner aus.','system');eliminate(s,other);}return true}
// A final choice is resolved before any team victory is checked.
function hunterTargets(s){return s.hunterPending!=null?alive(s).map(p=>p.id):[];}
function hunterChoose(s,id){if(s.hunterPending==null||!(id===null||hunterTargets(s).includes(id)))return false;let actor=s.hunterPending;s.hunterUsed=true;s.hunterPending=null;if(id!=null){add(s,'Spielleitung',name(s,actor)+' nutzt seine letzte Wahl gegen '+name(s,id)+'.','system');eliminate(s,id);}else add(s,'Spielleitung',name(s,actor)+' verzichtet auf die letzte Wahl.','system');return true;}
function scoutResult(s,id){let a=alive(s),i=a.findIndex(p=>p.id===id);if(i<0||a.length<3)return null;let neighbors=[a[(i+a.length-1)%a.length].id,a[(i+1)%a.length].id];return {round:s.round,target:id,neighbors,count:neighbors.filter(x=>by(s,x).role==='wolf').length};}
function scoutText(s,result){return name(s,result.neighbors[0])+' und '+name(s,result.neighbors[1])+': '+result.count+' von 2 sind Werwölfe.';}
function recordScout(s,p,id){let result=scoutResult(s,id);if(!result)return null;(p.scans??=[]).push(result);return result;}
// Infer only from a scout's own reports, their own role and public eliminations.
// Identical reports are constraints, not repeated independent evidence.
function scoutNeighbors(s,id){let a=alive(s),i=a.findIndex(p=>p.id===id);return i<0||a.length<3?null:[a[(i+a.length-1)%a.length].id,a[(i+1)%a.length].id];}
function publicWolfCount(s){
  // The initial deck is public. Older saves have the same roster but no stored deck.
  const total=Number.isInteger(s.initialWolves)?s.initialWolves:s.people.filter(q=>q.role==='wolf').length;
  const revealed=s.people.filter(q=>!q.alive&&q.role==='wolf').length;
  return {total,remaining:Math.max(0,total-revealed)};
}
function scoutModel(s,p){
  const known=id=>id===p.id?0:by(s,id)&&!by(s,id).alive?Number(by(s,id).role==='wolf'):null;
  const unknown=alive(s).filter(q=>known(q.id)===null).map(q=>q.id),index=new Map(unknown.map((id,i)=>[id,i]));
  const constraints=new Map();let inconsistent=false;
  for(const scan of p.scans||[]){if(!Array.isArray(scan.neighbors)||scan.neighbors.length!==2||!scan.neighbors.every(id=>by(s,id))||![0,1,2].includes(scan.count))continue;const key=[...scan.neighbors].sort((a,b)=>a-b).join(',');if(constraints.has(key)&&constraints.get(key).count!==scan.count)inconsistent=true;constraints.set(key,scan);}
  const value=(mask,id)=>known(id)??((mask>>index.get(id))&1);
  const masks=[],checks=[...constraints.values()],remaining=publicWolfCount(s).remaining;
  for(let m=0;!inconsistent&&m<2**unknown.length;m++){
    let bits=0;for(let x=m;x;x&=x-1)bits++;
    if(bits===remaining&&checks.every(c=>value(m,c.neighbors[0])+value(m,c.neighbors[1])===c.count))masks.push(m);
  }
  // Old or inconsistent saves must not crash or manufacture certainty.
  const probability=id=>known(id)??(masks.length?masks.reduce((sum,m)=>sum+value(m,id),0)/masks.length:.5);
  return {masks,value,probability};
}
function scoutWeight(s,p,id,model=scoutModel(s,p)){
  if(!(p.scans||[]).length||!model.masks.length)return 0;
  const prob=model.probability(id);
  // A known total can resolve someone even when they were never scanned directly.
  const baseline=publicWolfCount(s).remaining/Math.max(1,alive(s).length-1);
  return prob===1?10:prob===0?-10:(prob-baseline)*3;
}
function scoutChoice(s,p,ids){
  const model=scoutModel(s,p);
  return ids.map(id=>{const pair=scoutNeighbors(s,id);let entropy=0;
    if(pair&&model.masks.length){const counts=[0,0,0];for(const m of model.masks)counts[model.value(m,pair[0])+model.value(m,pair[1])]++;
      for(const count of counts){const f=count/model.masks.length;if(f>0)entropy-=f*Math.log2(f);}}
    return {id,score:entropy+personalBias(s,p,id)*.02};
  }).sort((a,b)=>b.score-a.score||a.id-b.id)[0]?.id??null;
}
// A guard estimates who is likely to be targeted using public claims/office,
// not the already selected secret target or anyone's hidden role.
function guardChoice(s,p,ids){
  return ids.map(id=>{const reports=(s.claims||[]).filter(c=>c.from===id),trust=credibility(s,p,id);
    const score=personalBias(s,p,id)*.30+Math.min(3,reports.length)*trust*1.1+(mayorActive(s)&&s.mayor===id?1.3:0)+(id===p.id?.65:0)+(partner(s,p.id)===id?2.2:0)-opinionWeight(s,p,id)*.65;
    return {id,score};
  }).sort((a,b)=>b.score-a.score||a.id-b.id)[0]?.id??null;
}
// Opinions are public, but each resident interprets them differently. No living
// player's real role is used for village reasoning (apart from own investigations).
function opinion(s,from,id,kind){
  if(!['suspect','defend'].includes(kind)||from===id)return;
  s.opinions??=[];
  s.opinions=s.opinions.filter(o=>o.round>=s.round-3&&!(o.round===s.round&&o.from===from&&o.id===id));
  s.opinions.push({round:s.round,from,id,kind,opening:!!s.openingTalk});
}
function personalBias(s,p,id){
  // Stable across repeated previews, talks and ballots; changes between days.
  let x=Math.imul(p.id+23,73856093)^Math.imul(id+17,19349663)^Math.imul(s.round+11,83492791)^(s.botSeed||0);
  x=Math.imul(x^(x>>>16),0x45d9f3b);x=Math.imul(x^(x>>>16),0x45d9f3b);x^=x>>>16;
  return ((x>>>0)/4294967296-.5)*(s.level==='hard'?1.5:2.8);
}
function credibility(s,p,id){
  let q=by(s,id),score=1;
  if(!q)return 0;
  if(p.reads?.[id]===true)return .10;
  if(p.reads?.[id]===false)score+=.40;
  if(!q.alive)return q.role==='wolf'?.15:1.15;
  for(let c of s.claims||[]){if(c.from!==id)continue;let target=by(s,c.target);if(target&&!target.alive)score+=((target.role==='wolf')===c.wolf)?.35:-.65;}
  for(let h of s.history||[]){let removed=by(s,h.removed);if(!removed||removed.alive)continue;let v=h.votes.find(v=>v.from===id);if(v?.to===removed.id)score+=removed.role==='wolf'?.22:-.06;}
  return Math.max(.15,Math.min(1.7,score));
}
function claimTrust(s,p,c){
  const source=by(s,c.from);
  if(!source)return 0;
  // A publicly revealed non-seer could not have performed that claimed check.
  // The real seer's public claims carry more weight, but are still claims.
  if(!source.alive){
    if(source.role!=='seer')return 0;
    const disproved=(s.claims||[]).filter(r=>r.from===source.id&&by(s,r.target)&&!by(s,r.target).alive&&(by(s,r.target).role==='wolf')!==r.wolf).length;
    return Math.max(.25,1.8-disproved*.8);
  }
  if(p.role==='seer'&&p.id!==source.id)return 0;
  return credibility(s,p,source.id);
}
function opinionWeight(s,p,id){
  let latest=new Map();for(let o of s.opinions||[]){if(o.id===id&&o.from!==p.id&&o.round>=s.round-2&&(!s.openingTalk||o.round<s.round))latest.set(o.from,o);}
  let influence=0;for(let o of latest.values()){
    let age=s.round-o.round;let source=by(s,o.from);if(!source)continue;
    // Bot statements are not independent evidence. A chorus cannot drown out a real check.
    let factor=p.style==='direkt'?.8:p.style==='vorsichtig'?.45:.60;
    influence+=(o.kind==='suspect'?1:-.85)*factor*credibility(s,p,o.from)*Math.pow(.55,age)*(o.opening?.45:1);
  }
  return Math.max(-.8,Math.min(.8,influence*.55));
}
function ranked(s,p,ids,night=false){const model=p.role==='scout'?scoutModel(s,p):null;return ids.map(id=>{
  let q=by(s,id),claims=s.claims||[],score=personalBias(s,p,id)+(q.susp||0)*.20;
  if(p.role==='wolf'&&night){score=q.role==='wolf'?-100:1+secureRandom()*1.8+claims.filter(c=>c.from===id).length*2.5-opinionWeight(s,p,id)*.5;}
  else{
    score+=opinionWeight(s,p,id);
    if(p.role==='wolf'){if(q.role==='wolf')score-=5;else score+=.7;}
    if(p.role==='scout')score+=scoutWeight(s,p,id,model);
    {
      for(let h of s.history||[]){let removed=by(s,h.removed);let ballot=h.votes.find(v=>v.from===id);if(!ballot||ballot.to==null||!removed||removed.alive)continue;
        let age=Math.pow(.82,s.round-h.round-1);if(removed.role==='wolf')score+=(ballot.to===removed.id?-2.4:.75)*age;else if(ballot.to===removed.id)score+=.4*age;
      }
      let reports=claims.filter(c=>c.target===id&&c.from!==p.id);
      // Conflicting claims must not stack into certainty.
      let weighted=reports.reduce((a,c)=>a+(c.wolf?1:-.8)*claimTrust(s,p,c),0);
      score+=Math.max(-5,Math.min(5,weighted*3.1));
      for(let c of claims.filter(c=>c.from===id)){let t=by(s,c.target);if(t&&!t.alive&&(t.role==='wolf')!==c.wolf)score+=4;}
    }
    if(s.lastVotes?.some(v=>v.from===id&&v.to===p.id))score+=.35;
    // Personal knowledge outweighs all social signals. Do not condemn a checked villager.
    if(p.reads?.[id]===true)score=Math.max(16,score+16);
    if(p.reads?.[id]===false)score=Math.min(-12,score-12);
    if(p.role==='wolf'&&q.role==='wolf'&&mixedBond(s)&&partner(s,p.id)!=null)score+=4;
  }
  if(partner(s,p.id)===id)score-=1000;
  return {id,score};
}).sort((a,b)=>b.score-a.score||a.id-b.id);}
function choose(s,p,ids,night=false){return ranked(s,p,ids,night)[0]?.id??null}
function legal(s){let me=human(s);if(s.phase==='night'){if(s.stage==='wolf')return alive(s).filter(p=>p.role!=='wolf').map(p=>p.id);if(s.stage==='seer')return alive(s).filter(p=>p.id!==0&&!(p.id in me.reads)).map(p=>p.id);if(s.stage==='scout')return alive(s).filter(p=>p.id!==0).map(p=>p.id);if(s.stage==='guard')return alive(s).filter(p=>p.id!==s.guardLast).map(p=>p.id);if(s.stage==='poison')return alive(s).filter(p=>p.id!==0).map(p=>p.id)}if(s.phase==='vote'||s.phase==='discussion')return alive(s).filter(p=>p.id!==0&&(s.phase!=='vote'||!s.runoff||s.runoff.includes(p.id))).map(p=>p.id);return []}
function needsHuman(s){let me=human(s);if(!me.alive||s.phase!=='night'||s.night.done||s.night.closing)return false;if(s.stage==='wolf')return me.role==='wolf';if(s.stage==='seer')return me.role==='seer'&&legal(s).length>0;if(s.stage==='scout')return me.role==='scout'&&legal(s).length>0;if(s.stage==='guard')return me.role==='guard'&&legal(s).length>0;if(s.stage==='heal')return me.role==='witch'&&s.heal&&s.night.target!=null;if(s.stage==='poison')return me.role==='witch'&&s.poison&&legal(s).length>0;return false}
const NIGHT_LABEL={cupid:'Amor erwacht',bond:'Das geheime Duo erwacht',sleep:'Alle schlafen ein',wolf:'Die Werwölfe erwachen',seer:'Die Seherin erwacht',scout:'Der Späher erwacht',guard:'Der Wächter erwacht',heal:'Die Hexe erwacht',poison:'Die Hexe erwacht',resolve:'Das Dorf erwacht'};
const NIGHT_ROLE={wolf:'wolf',seer:'seer',scout:'scout',guard:'guard',heal:'witch',poison:'witch'};
const publicStage=k=>k==='poison'?'heal':k;
function nightOrder(s){let roles=s.people.map(p=>p.role);return ['sleep',...(s.round===1&&roles.includes('cupid')?['cupid','bond']:[]),'wolf','seer',...(roles.includes('scout')?['scout']:[]),...(roles.includes('guard')?['guard']:[]),...(roles.includes('witch')?['heal']:[]),'resolve']}
const NIGHT_CLOSE={cupid:'Amor schläft wieder ein',bond:'Das geheime Duo schläft wieder ein',wolf:'Die Werwölfe schlafen wieder ein',seer:'Die Seherin schläft wieder ein',scout:'Der Späher schläft wieder ein',guard:'Der Wächter schläft wieder ein',heal:'Die Hexe schläft wieder ein',poison:'Die Hexe schläft wieder ein'};
function announcement(s){return (s.night.closing?NIGHT_CLOSE[s.stage]:NIGHT_LABEL[s.stage])+'.'}
function awake(s){return s.phase==='night'&&!s.night.closing&&human(s).alive&&NIGHT_ROLE[s.stage]===human(s).role}
function automaticNight(s){return s.phase==='night'&&!awake(s)}
function nightDelay(s){return s.night.closing?1300:s.stage==='sleep'?1800:s.stage==='resolve'?2000:2400;}
function packBallots(s){let ids=alive(s).filter(p=>p.role!=='wolf').map(p=>p.id);return wolves(s).filter(p=>p.id!==0).map(p=>({from:p.id,to:choose(s,p,ids,true)}))}
function packDecision(s,own=null){let ballots=s.night.packVotes??packBallots(s);if(own!==null)ballots=[...ballots,{from:0,to:own}];let tally={};for(let b of ballots)if(b.to!==null)tally[b.to]=(tally[b.to]||0)+1;let top=Math.max(0,...Object.values(tally));let tied=Object.keys(tally).filter(k=>tally[k]===top).map(Number);s.night.packVotes=ballots;return tied.includes(own)?own:(tied.length?pick(tied):null)}
function enterNightStage(s,stage){s.stage=stage;s.night.done=false;s.night.closing=false;s.night.feedback='';add(s,'Spielleitung',NIGHT_LABEL[stage]+'.','system');if(stage==='wolf')s.night.packVotes=packBallots(s);if(stage==='heal'&&awake(s)&&!needsHuman(s)&&s.poison&&alive(s).some(p=>p.id!==0))s.stage='poison';}
function finishRole(s){let order=nightOrder(s),current=publicStage(s.stage);if(NIGHT_ROLE[s.stage]&&!s.night.closing){s.night.closing=true;s.night.done=true;s.night.feedback='';add(s,'Spielleitung',announcement(s),'system');return;}enterNightStage(s,order[order.indexOf(current)+1]);}
function botNightAction(s){let a=alive(s),seer=a.find(p=>p.role==='seer'),guard=a.find(p=>p.role==='guard'),witch=a.find(p=>p.role==='witch');switch(s.stage){case 'wolf':s.night.target=packDecision(s);break;case 'seer':if(seer){let id=choose(s,seer,a.filter(p=>p.id!==seer.id&&!(p.id in seer.reads)).map(p=>p.id));if(id!=null)seer.reads[id]=by(s,id).role==='wolf'}break;case 'scout':{let p=a.find(p=>p.role==='scout');if(p){let id=scoutChoice(s,p,a.filter(q=>q.id!==p.id).map(q=>q.id));if(id!=null)recordScout(s,p,id);}break;}case 'guard':if(guard){let id=guardChoice(s,guard,a.filter(p=>p.id!==s.guardLast).map(p=>p.id));if(id!=null){s.night.protect=id;s.guardLast=id}}break;case 'heal':if(witch&&witch.id!==0&&s.heal&&s.night.target!=null&&(s.night.target===witch.id||s.round>=2||secureRandom()<.75)){s.heal=false;s.night.saved=true}if(witch&&witch.id!==0&&s.poison&&s.round>=2){let target=ranked(s,witch,a.filter(p=>p.id!==witch.id).map(p=>p.id))[0];if(target&&target.score>4.5){s.poison=false;s.night.poison=target.id}}break;}}
function advanceNight(s){if(s.phase!=='night'||needsHuman(s))return false;if(s.stage==='resolve'){resolveNight(s);return true}if(!s.night.closing&&!awake(s)&&NIGHT_ROLE[s.stage]&&!s.night.done)botNightAction(s);finishRole(s);return true}
function nightAction(s,value){if(!needsHuman(s))return false;let stage=s.stage;if(stage==='heal'){if(value!=='yes'&&value!=='no')return false;if(value==='yes'){s.heal=false;s.night.saved=true}if(s.poison&&legal({...s,stage:'poison'}).length){s.stage='poison';s.night.feedback=value==='yes'?'Du hast deinen Heiltrank eingesetzt.':'Du behältst deinen Heiltrank.';return true}s.night.feedback=value==='yes'?'Du hast deinen Heiltrank eingesetzt.':'Du behältst deinen Heiltrank.'}else{if(!(stage==='poison'&&value===null)&&!legal(s).includes(value))return false;if(stage==='wolf'){s.night.target=packDecision(s,value);s.night.feedback='Das Rudel hat sich auf '+name(s,s.night.target)+' geeinigt.'}if(stage==='seer'){human(s).reads[value]=by(s,value).role==='wolf';s.night.feedback=name(s,value)+' gehört '+(human(s).reads[value]?'zu den Werwölfen.':'zum Dorf.')}if(stage==='scout'){s.night.feedback=scoutText(s,recordScout(s,human(s),value));}if(stage==='guard'){s.night.protect=value;s.guardLast=value;s.night.feedback='Du beschützt '+name(s,value)+'.'}if(stage==='poison'){if(value!==null){s.poison=false;s.night.poison=value}s.night.feedback=(s.night.feedback?s.night.feedback+' ':'')+(value===null?'Du behältst deinen Ausschluss-Trank.':'Du hast deinen Ausschluss-Trank eingesetzt.')}}s.night.done=true;return true}
function resolveNight(s){let before=alive(s).map(p=>p.id),out=[];if(s.night.target!=null&&!s.night.saved&&s.night.target!==s.night.protect)out.push(s.night.target);if(s.night.poison!=null&&!out.includes(s.night.poison))out.push(s.night.poison);s.phase='discussion';s.stage=null;s.said=false;s.statements=0;add(s,'Spielleitung','Tag '+s.round+' beginnt. '+(!out.length?'Niemand ist ausgeschieden.':'Das Dorf versammelt sich.'),'system');out.forEach(id=>eliminate(s,id));s.morning={round:s.round,removed:before.filter(id=>!by(s,id).alive)};if(win(s))return;discuss(s)}
function claim(s,p,id,wolf){s.claims??=[];if(s.claims.some(c=>c.from===p.id&&c.target===id))return false;s.claims.push({from:p.id,target:id,wolf,round:s.round});add(s,p.name,'Ich bin die Seherin. Meine Prüfung: '+name(s,id)+' gehört '+(wolf?'zu den Werwölfen.':'zum Dorf.'));return true}
function voteEvidence(s,id){
  for(let h of [...(s.history||[])].reverse()){
    let v=h.votes.find(v=>v.from===id),out=by(s,h.removed);if(!v||v.to==null||!out||out.alive)continue;
    if(out.role==='wolf'&&v.to===out.id)return {good:true,text:`${name(s,id)} hat an Tag ${h.round} gegen ${out.name} gestimmt. Das spricht zunächst für ${name(s,id)}.`};
    if(out.role==='wolf'&&v.to!==out.id)return {good:false,text:`Als ${out.name} ausschied, stimmte ${name(s,id)} für ${name(s,v.to)}. Das würde ich gern verstehen.`};
    if(v.to===out.id)return {good:false,text:`${name(s,id)} stimmte an Tag ${h.round} gegen ${out.name}, obwohl ${out.name} zum Dorf gehörte. Ein Fehler oder Absicht?`};
  }
  return null;
}
function previousBallot(s,id){
  for(const h of [...(s.history||[])].reverse()){
    const v=(h.votes||[]).find(v=>v.from===id);
    if(v)return {round:h.round,to:v.to,removed:h.removed,weight:v.weight||1};
  }
  return null;
}
function questionText(s,id){const v=previousBallot(s,id);return v?`${name(s,id)}, warum ${v.to==null?'hast du dich an Tag '+v.round+' enthalten':'hast du an Tag '+v.round+' für '+name(s,v.to)+' gestimmt'}?`:`${name(s,id)}, wen verdächtigst du und warum?`;}
// Respond with the addressed bot first. A seer with a conflicting personal
// check may then join the discussion; otherwise choose an ordinary responder.
function discussionResponders(s,bots,target,kind){
  const direct=bots.find(p=>p.id===target&&p.alive),others=bots.filter(p=>p.alive&&p.id!==target);
  const counter=kind.startsWith('claim')?others.find(p=>p.role==='seer'&&typeof p.reads?.[target]==='boolean'&&p.reads[target]!== (kind==='claimWolf')):null;
  return [...(direct?[direct]:[]),...(counter?[counter]:shuffle(others).slice(0,1))];
}
function botTalk(s,p,context=null){
  let ids=alive(s).filter(q=>q.id!==p.id&&q.id!==partner(s,p.id)).map(q=>q.id);if(!p.alive||!ids.length)return;
  let order=ranked(s,p,ids),target=order[0].id,t=by(s,target),claims=s.claims||[];
  let fresh=ids.filter(id=>p.reads?.[id]===true&&!claims.some(c=>c.from===p.id&&c.target===id));
  let freshSafe=ids.filter(id=>p.reads?.[id]===false&&!claims.some(c=>c.from===p.id&&c.target===id));
  if(!context&&p.role==='seer'&&fresh.length&&claim(s,p,fresh[0],true))return;
  if(!context&&p.role==='seer'&&freshSafe.length&&s.round>=2&&secureRandom()<.65&&claim(s,p,freshSafe[0],false))return;
  if(!context&&p.role==='wolf'&&s.round>=2&&!claims.some(c=>c.from===p.id)&&secureRandom()<(s.level==='hard'?.26:.12)){
    let others=order.filter(x=>by(s,x.id).role!=='wolf');if(others.length&&claim(s,p,others[0].id,true))return;
  }
  let emit=(text,id=null,kind=null)=>{if((s.log||[]).some(e=>e.round===s.round&&e.who===p.name&&e.text===text))return false;if(id!=null&&kind)opinion(s,p.id,id,kind);add(s,p.name,text);return true;};
  if(context){let subject=by(s,context.id),actor=name(s,context.from),own=context.id===p.id;
    if(context.kind.startsWith('claim')){
      let reported=context.kind==='claimWolf';
      // A seer can answer a contradictory claim with their actual private check,
      // but never invent knowledge or reveal another actor's private action.
      if(p.role==='seer'&&typeof p.reads?.[context.id]==='boolean'&&p.reads[context.id]!==reported){
        if(claim(s,p,context.id,p.reads[context.id]))return;
        emit(`Meine bereits veröffentlichte Prüfung von ${subject.name} widerspricht dieser Aussage.`);return;
      }
      let opposing=claims.some(c=>c.target===context.id&&c.from!==context.from&&c.wolf!==reported);
      if(opposing){emit(`Zu ${subject.name} gibt es widersprüchliche Aussagen. Wir sollten beide Behauptungen prüfen.`);return;}
      if(own){emit(reported?`${actor}, diese Behauptung über mich stimmt nicht. Mein Verdacht liegt bei ${t.name}.`:`${actor}, danke. Meine Stimme ist aber noch nicht entschieden.`,reported?target:null,reported?'suspect':null);return;}
      if(typeof p.reads?.[context.id]==='boolean'&&p.reads[context.id]!==reported){emit(`Die Behauptung über ${subject.name} überzeugt mich nicht. Ich widerspreche.`);return;}
      emit(`Ich notiere die Prüfung von ${subject.name}. Ob ${actor} glaubwürdig ist, müssen wir noch herausfinden.`);return;
    }
    if(own&&context.kind==='question'){
      const ballot=previousBallot(s,p.id);
      if(ballot){
        const old=by(s,ballot.to),same=old?.id===target;
        let reason;
        if(ballot.to==null)reason='Ich hatte keine eindeutige Wahl.';
        else if(old&&!old.alive)reason=old.role==='wolf'?'Die aufgedeckte Rolle bestätigt diese Wahl.':'Die aufgedeckte Rolle zeigt, dass meine Einschätzung falsch war.';
        else reason=same?'Mein Verdacht gegen diese Person besteht noch.':'Meine Einschätzung hat sich seitdem geändert.';
        let start=ballot.to==null?`An Tag ${ballot.round} habe ich mich enthalten.`:`An Tag ${ballot.round} stimmte ich für ${name(s,ballot.to)}.`;
        let finish=` Heute würde ich eher ${t.name} befragen.`;
        emit(start+' '+reason+finish,target,'suspect');return;
      }
      let evidence=voteEvidence(s,target);emit(evidence&&!evidence.good?evidence.text:`Mein Verdacht liegt bei ${t.name}. ${s.round===1?'Das ist eine erste Einschätzung, kein Beweis.':'Ich möchte die bisherigen Aussagen vergleichen.'}`,target,'suspect');return;
    }
    if(own&&context.kind==='suspect'){
      let evidence=voteEvidence(s,p.id);let msg=evidence?.good?`Ich habe gegen ${name(s,[...(s.history||[])].reverse().find(h=>by(s,h.removed)?.role==='wolf'&&h.votes.some(v=>v.from===p.id&&v.to===h.removed))?.removed)} gestimmt. Warum verdächtigst du mich trotzdem?`:`${actor}, was spricht konkret gegen mich? Ich sehe eher ${t.name} als verdächtig.`;
      emit(msg,target,'suspect');return;
    }
    if(own&&context.kind==='defend'){emit(`Danke, ${actor}. Ich möchte trotzdem unabhängig entscheiden.`);return;}
    if(context.kind==='question')return;
    let assessment=order.find(x=>x.id===context.id);if(!assessment)return;
    if(context.kind==='suspect'&&target===context.id){emit(`Bei ${subject.name} bin ich ebenfalls skeptisch.`,subject.id,'suspect');return;}
    if(context.kind==='defend'&&assessment.score<0){emit(`Ich sehe das ähnlich. ${subject.name} ist gerade nicht mein Hauptverdacht.`,subject.id,'defend');return;}
    if(context.kind==='suspect'&&assessment.score<-.5){emit(`Ich würde ${subject.name} noch nicht wählen. Für mich ist ${t.name} auffälliger.`,subject.id,'defend');return;}
    if(context.kind==='defend'&&target===context.id){emit(`Was spricht für ${subject.name}? Mein Verdacht ist noch nicht ausgeräumt.`,subject.id,'suspect');return;}
    emit(`Ich bin noch nicht überzeugt. Ich möchte auch ${t.name} im Blick behalten.`,target,'suspect');return;
  }
  if(p.role==='scout'&&s.round>=2&&(p.scans||[]).length&&secureRandom()<.3){let scan=p.scans.at(-1),suspects=scan.neighbors.filter(id=>ids.includes(id));if(suspects.length&&scan.count>0){emit(`Ich würde ${suspects.map(id=>name(s,id)).join(' und ')} genauer beobachten.`);return;}}
  let evidence=voteEvidence(s,target);if(evidence&&!evidence.good){emit(evidence.text,target,'suspect');return;}
  let contradicted=claims.find(c=>c.from===target&&by(s,c.target)&&!by(s,c.target).alive&&(by(s,c.target).role==='wolf')!==c.wolf);
  if(contradicted){emit(`${t.name}s behauptete Prüfung von ${name(s,contradicted.target)} wurde widerlegt. Das ist für mich ein wichtiges Indiz.`,target,'suspect');return;}
  let report=claims.filter(c=>c.target===target&&c.wolf&&c.from!==p.id).sort((a,b)=>claimTrust(s,p,b)-claimTrust(s,p,a))[0];
  if(report&&claimTrust(s,p,report)>=.7){
    let conflict=claims.some(c=>c.target===target&&!c.wolf&&c.from!==report.from&&claimTrust(s,p,c)>=.5);
    if(conflict){emit(`Die Prüfungen von ${t.name} widersprechen sich. Ich möchte erst die Aussagen vergleichen.`,target,'suspect');return;}
    emit(`${name(s,report.from)} behauptet, ${t.name} geprüft zu haben. Das ist ein Hinweis, aber kein Beweis.`,target,'suspect');return;
  }
  let other=(s.opinions||[]).filter(o=>o.round===s.round&&o.kind==='suspect'&&o.from!==p.id).at(-1);
  if(other&&other.id!==p.id&&other.id!==target&&order.some(x=>x.id===other.id)&&p.style!=='direkt'){
    emit(`${name(s,other.from)}, ich verstehe deinen Verdacht gegen ${name(s,other.id)}, aber ${t.name} ist für mich mindestens genauso auffällig.`,target,'suspect');return;
  }
  if(s.round===1){let lines={analytisch:`Ich habe noch keine Abstimmungen als Anhaltspunkt. Ich würde mit ${t.name} anfangen.`,vorsichtig:`Ich möchte mich noch nicht festlegen. ${t.name}, ich würde gern deine Einschätzung hören.`,direkt:`Mein erster Eindruck: ${t.name}. Sicher bin ich mir noch nicht.`};emit(lines[p.style]||lines.vorsichtig,target,'suspect');return;}
  if(p.style==='vorsichtig'&&order[0].score<1){emit(`Mir fehlen noch klare Hinweise. Ich würde vorerst ${t.name} befragen.`,target,'suspect');return;}
  emit(`Nach den bisherigen Aussagen tendiere ich zu ${t.name}.`,target,'suspect');
}
// Runoff arguments belong to the completed first ballot, never to the new secret ballot.
function runoffDefense(s,p){
  const ids=(s.runoff||[]).filter(id=>id!==p.id&&by(s,id)?.alive&&id!==partner(s,p.id));
  const old=voteEvidence(s,p.id), ballot=(s.firstBallot||[]).find(v=>v.from===p.id);
  const alternative=ranked(s,p,ids)[0]?.id;
  const against=(s.claims||[]).find(c=>c.target===p.id&&c.wolf&&c.from!==p.id);
  let text;
  if(old?.good){const h=[...(s.history||[])].reverse().find(h=>by(s,h.removed)?.role==='wolf'&&h.votes.some(v=>v.from===p.id&&v.to===h.removed));text=h?`Ich habe an Tag ${h.round} für ${name(s,h.removed)} gestimmt. Die aufgedeckte Rolle bestätigt diese Wahl.`:'Bitte berücksichtigt meine bisherigen Stimmen.';}
  else if(against)text=`${name(s,against.from)} hat mich als Werwolf bezeichnet. Diese Behauptung allein sollte nicht über die Wahl entscheiden.`;
  else if(ballot?.to!=null)text=`Ich habe in der ersten Wahl für ${name(s,ballot.to)} gestimmt. Prüft die Argumente, bevor ihr euch festlegt.`;
  else text='Ich möchte, dass wir die bisherigen Hinweise noch einmal abwägen.';
  if(alternative!=null){text+=` Ich würde eher ${name(s,alternative)} wählen.`;opinion(s,p.id,alternative,'suspect');}
  add(s,p.name,text,'runoff');
}
function beginRunoffTalk(s,bots){
  s.runoffStatements={};
  for(const p of bots.filter(p=>p.alive&&(s.runoff||[]).includes(p.id)))runoffDefense(s,p);
}
function runoffStatement(s,p,id,kind){
  if(s.phase!=='vote'||!s.runoff?.includes(id)||!p.alive||!by(s,id)?.alive||id===p.id||!['suspect','defend'].includes(kind))return false;
  s.runoffStatements??={};
  if(s.runoffStatements[p.id])return false;
  s.runoffStatements[p.id]=true;
  opinion(s,p.id,id,kind);
  const evidence=voteEvidence(s,id);
  const text=kind==='suspect'?(evidence&&!evidence.good?evidence.text:`Meine letzte Einschätzung: Ich halte ${name(s,id)} für die verdächtigere Wahl.`):(evidence?.good?evidence.text:`Ich möchte ${name(s,id)} noch eine Chance geben.`);
  add(s,p.name,text,'runoff');
  return true;
}
function openingTalk(s,bots){s.openingTalk=true;try{shuffle(bots).forEach(p=>botTalk(s,p));}finally{delete s.openingTalk;}}
function discuss(s){for(let p of s.people)p.susp*=.60;openingTalk(s,alive(s).filter(p=>p.id!==0))}
function speak(s,kind,id){if(s.phase!=='discussion'||(s.statements??(s.said?2:0))>=2||!human(s).alive||!legal(s).includes(id)||!['suspect','defend','question','claimWolf','claimVillage'].includes(kind))return false;let t=by(s,id);if(kind.startsWith('claim')){if(!claim(s,human(s),id,kind==='claimWolf'))return false}else if(kind==='question'){add(s,'Du',questionText(s,id))}else if(kind==='defend'){opinion(s,0,id,'defend');add(s,'Du','Ich halte '+t.name+' eher für vertrauenswürdig.')}else{opinion(s,0,id,'suspect');add(s,'Du','Ich verdächtige '+t.name+'.')}s.statements=(s.statements??(s.said?2:0))+1;s.said=s.statements>=2;let others=shuffle(alive(s).filter(p=>p.id!==0&&p.id!==id));let responders=[t,...others.slice(0,2)];responders.forEach(p=>botTalk(s,p,{from:0,id,kind}));return true}
function startVote(s){if(s.phase!=='discussion')return false;s.phase='vote';s.runoff=null;return true}
function vote(s,id){if(s.phase!=='vote')return false;let me=human(s);if(me.alive&&!(id===null&&!legal(s).length)&&!legal(s).includes(id))return false;let votes=alive(s).map(p=>({from:p.id,to:p.id===0?id:choose(s,p,alive(s).filter(q=>q.id!==p.id&&(!s.runoff||s.runoff.includes(q.id))).map(q=>q.id))}));s.lastVotes=votes;let counts={};for(let v of votes)if(v.to!==null)counts[v.to]=(counts[v.to]||0)+1;let top=Math.max(0,...Object.values(counts));let tied=Object.keys(counts).filter(k=>counts[k]===top).map(Number);if(tied.length>1&&!s.runoff){s.runoff=tied;s.firstBallot=votes;add(s,'Spielleitung','Gleichstand: Stichwahl zwischen '+tied.map(t=>name(s,t)).join(', ')+'.','system');return true}s.phase='result';s.history.push({round:s.round,votes,firstBallot:s.runoff?s.firstBallot:null,removed:tied.length===1?tied[0]:null});s.runoff=null;s.firstBallot=null;add(s,'Spielleitung',tied.length===1?'Die Abstimmung ist entschieden.':'Auch die Stichwahl endet unentschieden. Niemand scheidet aus.','system');if(tied.length===1)eliminate(s,tied[0]);else for(let t of tied)by(s,t).susp+=.4;win(s);return true}
// Four complete days and nights with no eliminations are a genuine stalemate.
// This also bounds pathological matches with repeated tied votes and missed actions.
function checkStalemate(s){
  let count=alive(s).length;
  s.stalledRounds=s.roundPopulation===count?(s.stalledRounds||0)+1:0;
  s.roundPopulation=count;
  if(s.stalledRounds<4)return false;
  s.winner='draw';s.phase='end';add(s,'Spielleitung','Vier Runden ohne Ausscheiden. Die Partie endet unentschieden.','system');return true;
}
function nextNight(s){if(s.phase!=='result')return false;if(checkStalemate(s))return true;s.round++;s.phase='night';s.stage='sleep';s.night={};add(s,'Spielleitung','Nacht '+s.round+' beginnt. Alle schließen die Augen.','system');return true}

return {discussionResponders,publicWolfCount,claimTrust,scoutModel,scoutNeighbors,scoutWeight,scoutChoice,guardChoice,beginRunoffTalk,runoffStatement,runoffDefense,previousBallot,questionText,checkStalemate,openingTalk,opinion,credibility,opinionWeight,personalBias,hunterTargets,hunterChoose,partner,mixedBond,setBond,bondInfo,won,mayorActive,beginBallot,ballotWeight,voteCounts,topVotes,mayorChoice,finishElection,ROLE,NAMES,composition,create,alive,by,choose,ranked,botTalk,add,win,eliminate,nightOrder,NIGHT_LABEL,NIGHT_CLOSE,shuffle,pick,scoutResult,scoutText,recordScout,claim};

})();
const G=(()=>{
const roles={cupid:'cupid',bond:'bond',wolf:'wolf',seer:'seer',scout:'scout',guard:'guard',heal:'witch'};
const duration={cupid:30000,bond:5500,sleep:2000,wolf:22000,seer:22000,scout:22000,guard:22000,heal:30000,resolve:2500,discussion:90000,vote:30000,result:7000,hunter:25000,closing:1500};
const fail=(msg,status=400)=>{throw Object.assign(new Error(msg),{status})};
const cleanName=x=>{if(typeof x!=='string')fail('Name fehlt.');x=x.trim().replace(/[\x00-\x1f\x7f]/g,'');if(!x||x.length>24)fail('Name: 1–24 Zeichen.');return x};
function makeRoom(code,n,uid,name,now){return {code,n,capacity:n,match:0,players:[{id:0,uid,name,seen:now}],s:null,updated:now,rev:1};}
function join(r,uid,name,now){if(r.players.some(p=>p.uid===uid))return;if(r.s)fail('Partie läuft bereits.',409);if(r.players.length>=r.n)fail('Raum voll.',409);if(r.players.some(p=>p.name.toLowerCase()===name.toLowerCase()))fail('Name ist bereits vergeben.',409);r.players.push({id:r.players.length,uid,name,seen:now});r.rev++;r.updated=now;}
function humans(r){return r.s.people.filter(p=>p.alive&&p.id<r.players.length);}
function phase(r,kind,now=Date.now()){let s=r.s;let oldDeadline=s.deadline,oldPhase=s.phase;s.phase=kind;s.deadline=now+(kind==='discussion'?(r.discussionMs||duration[kind]):duration[kind]);if(oldPhase===kind&&s.deadline===oldDeadline)s.deadline++;s.ready={};s.ballots={};r.rev++;}
function stage(r,k,now=Date.now()){let s=r.s;s.phase='night';s.stage=k;if(k==='bond')s.bondRevealed=true;s.closing=false;s.choices={};s.feedback={};s.packChat=[];s.deadline=now+(k==='sleep'&&s.round===1?12000:k==='wolf'&&r.mode==='human'?35000:duration[k]);E.add(s,'Spielleitung',E.NIGHT_LABEL[k]+'.','system');r.rev++;}
function start(r,p,now=Date.now(),options={}){if(p.id!==0||r.s)fail('Nur der Raumleiter kann starten.');let mode=options.mode??'test',seconds=options.discussionSeconds??90;if(!['human','test'].includes(mode)||![60,90,120,180,240].includes(seconds))fail('Ungültige Spieloptionen.');if(r.players.some(v=>now-v.seen>=15000))fail('Nicht alle Mitspieler sind verbunden. Bitte warten oder getrennte Plätze freigeben.',409);if(r.players.length<(mode==='human'?6:2))fail(mode==='human'?'Mindestens sechs echte Spieler.':'Mindestens zwei echte Spieler.');r.discussionMs=seconds*1000;r.mode=mode;r.capacity??=r.n;r.n=mode==='human'?r.players.length:r.capacity;let s=E.create(r.n);let used=new Set(r.players.map(p=>p.name.toLowerCase()));s.people.forEach((v,i)=>{if(i<r.players.length)v.name=r.players[i].name;else {let n=E.NAMES.find(x=>!used.has(x.toLowerCase()))||'Bot '+i;used.add(n.toLowerCase());v.name=n;}});s.log=[];r.s=s;stage(r,'sleep',now);}
function legal(s,p){if(s.phase==='hunter')return s.hunterPending===p.id?E.hunterTargets(s):[];if(!p.alive)return [];let a=E.alive(s);if(s.phase==='discussion')return a.filter(q=>q.id!==p.id).map(q=>q.id);if(s.phase==='vote')return a.filter(q=>q.id!==p.id&&(s.election||q.id!==E.partner(s,p.id))&&(!s.runoff||s.runoff.includes(q.id))).map(q=>q.id);if(s.phase!=='night'||s.closing||roles[s.stage]!==p.role)return [];switch(s.stage){case 'cupid':return a.map(q=>q.id);case 'wolf':return a.filter(q=>q.role!=='wolf'&&q.id!==E.partner(s,p.id)).map(q=>q.id);case 'seer':return a.filter(q=>q.id!==p.id&&!(q.id in p.reads)).map(q=>q.id);case 'scout':return a.filter(q=>q.id!==p.id).map(q=>q.id);case 'guard':return a.filter(q=>q.id!==s.guardLast).map(q=>q.id);case 'heal':return s.poison?a.filter(q=>q.id!==p.id).map(q=>q.id):[];default:return [];}}
function tally(votes){let counts={};for(const v of votes)if(v!==null)counts[v]=(counts[v]||0)+1;let max=Math.max(0,...Object.values(counts));return Object.keys(counts).filter(k=>counts[k]===max).map(Number);}
function nightResolve(r){let s=r.s,a=E.alive(s),k=s.stage,actor=a.find(p=>p.role===roles[k]);if(k==='cupid'&&actor){let c=s.choices[actor.id];if(c)E.setBond(s,c.target,c.target2);else{let [x,y]=E.shuffle(a);E.setBond(s,x.id,y.id);}}else if(k==='wolf'){let votes=a.filter(p=>p.role==='wolf').map(p=>s.choices[p.id]?.target??(p.id>=r.players.length?E.choose(s,p,legal(s,p),true):null));let t=tally(votes);s.night.target=t.length?E.pick(t):null;}else if(k==='seer'&&actor){let id=s.choices[actor.id]?.target??(actor.id>=r.players.length?E.choose(s,actor,legal(s,actor)):null);if(id!=null)actor.reads[id]=E.by(s,id).role==='wolf';}else if(k==='scout'&&actor){let id=s.choices[actor.id]?.target??(actor.id>=r.players.length?E.scoutChoice(s,actor,legal(s,actor)):null);if(id!=null)E.recordScout(s,actor,id);}else if(k==='guard'&&actor){let id=s.choices[actor.id]?.target??(actor.id>=r.players.length?E.guardChoice(s,actor,legal(s,actor)):null);if(id!=null){s.guardLast=id;s.night.protect=id;}}else if(k==='heal'&&actor){let c=s.choices[actor.id];if(!c&&actor.id>=r.players.length){let candidate=s.poison&&s.round>=2?E.ranked(s,actor,legal(s,actor))[0]:null;c={heal:s.round>=2||s.night.target===actor.id||secureRandom()<.75,target:candidate&&candidate.score>4.5?candidate.id:null};}if(c?.heal&&s.heal&&s.night.target!=null){s.heal=false;s.night.saved=true;}if(c?.target!=null&&s.poison){s.poison=false;s.night.poison=c.target;}}}
function eliminate(s,id){E.eliminate(s,id);}
function settle(r,after,now){let s=r.s;if(s.hunterPending!=null){s.hunterAfter=after;phase(r,'hunter',now);if(s.hunterPending>=r.players.length)s.deadline=now+5000;E.add(s,'Spielleitung',E.by(s,s.hunterPending).name+' hat eine letzte Wahl.','system');return;}if(E.win(s)){r.rev++;return;}phase(r,after,now);if(after==='discussion'){s.runoff=null;s.statementsBy={};s.people.forEach(p=>p.susp*=.6);E.openingTalk(s,E.alive(s).filter(p=>p.id>=r.players.length));}}
function finishHunter(r,now,target=undefined){let s=r.s,actor=E.by(s,s.hunterPending);if(target===undefined)target=actor.id>=r.players.length?E.choose(s,actor,E.hunterTargets(s)):null;if(!E.hunterChoose(s,target))fail('Ungültige letzte Wahl.');let after=s.hunterAfter;s.hunterAfter=null;settle(r,after,now);}
function finishNight(r,now){let s=r.s,before=E.alive(s).map(p=>p.id),out=[];if(s.night.target!=null&&!s.night.saved&&s.night.target!==s.night.protect)out.push(s.night.target);if(s.night.poison!=null&&!out.includes(s.night.poison))out.push(s.night.poison);E.add(s,'Spielleitung',out.length?'Das Dorf versammelt sich.':'Niemand ist ausgeschieden.','system');for(let id of out)eliminate(s,id);s.morning={round:s.round,removed:before.filter(id=>!E.by(s,id).alive)};settle(r,'discussion',now);}
function countVote(r,now){if(r.mode!=='human')return finishVote(r,now);let s=r.s;s.phase='counting';s.deadline=now+3200;r.rev++;E.add(s,'Spielleitung','Die Wahl ist geschlossen. Die Stimmen werden ausgezählt.','system');}
function finishVote(r,now){let s=r.s;let votes=E.alive(s).map(p=>({from:p.id,to:s.ballots[p.id]??(p.id>=r.players.length?(s.election?E.mayorChoice:E.choose)(s,p,legal(s,p)):null),weight:E.ballotWeight(s,p.id)}));if(s.election){E.finishElection(s,votes);phase(r,'vote',now);return;}s.lastVotes=votes;let t=E.topVotes(votes);if(t.length>1&&!s.runoff){s.runoff=t;s.firstBallot=votes;E.add(s,'Spielleitung','Stichwahl: '+t.map(id=>E.by(s,id).name).join(', ')+'.','system');phase(r,'vote',now);E.beginRunoffTalk(s,E.alive(s).filter(p=>p.id>=r.players.length));return;}s.history.push({round:s.round,votes,firstBallot:s.firstBallot||null,removed:t.length===1?t[0]:null});s.runoff=null;s.firstBallot=null;if(t.length===1)eliminate(s,t[0]);else E.add(s,'Spielleitung','Keine Mehrheit. Niemand scheidet aus.','system');settle(r,'result',now);}
function tick(r,now=Date.now()){let s=r.s;if(!s||s.phase==='end'||now<s.deadline)return;if(s.phase==='night'){let order=E.nightOrder(s);if(s.stage==='resolve'){finishNight(r,now);return;}if(roles[s.stage]&&!s.closing){nightResolve(r);s.closing=true;s.deadline=now+duration.closing;E.add(s,'Spielleitung',E.NIGHT_CLOSE[s.stage]+'.','system');r.rev++;return;}stage(r,order[order.indexOf(s.stage)+1],now);}else if(s.phase==='discussion'){E.beginBallot(s);phase(r,'vote',now);if(!s.election)E.add(s,'Spielleitung','Die Abstimmung beginnt.','system');}else if(s.phase==='vote')countVote(r,now);else if(s.phase==='counting'){s.phase='vote';finishVote(r,now);}else if(s.phase==='hunter')finishHunter(r,now);else if(s.phase==='result'){if(E.checkStalemate(s)){r.rev++;return;}s.round++;s.night={};stage(r,'sleep',now);}}
function action(r,p,b,now=Date.now()){
 const match=r.match||0;
 if((b.match!==undefined||match>0||['rematch','leaveLobby','removeOffline'].includes(b.action))&&b.match!==match)fail('Die Partie hat sich geändert.',409);
 if(b.action==='leaveLobby'){
  if(r.s||!r.players.includes(p))fail('Der Raum ist nicht mehr in der Lobby.',409);
  r.players.splice(r.players.indexOf(p),1);r.players.forEach((v,i)=>v.id=i);r.rev++;
  return {left:true};
 }
 if(b.action==='removeOffline'){
  if(r.s||p.id!==0)fail('Nur der Raumleiter kann freie Lobbyplätze verwalten.',403);
  if(b.lobbyRev!==r.rev)fail('Die Lobby hat sich geändert.',409);
  const target=r.players.find(v=>v.id===b.target);
  if(!target||target===p||now-target.seen<15000)fail('Nur getrennte Mitspieler können entfernt werden.',409);
  r.players.splice(r.players.indexOf(target),1);r.players.forEach((v,i)=>v.id=i);r.rev++;return;
 }
 if(b.action==='rematch'){
  if(p.id!==0||r.s?.phase!=='end')fail('Nur der Raumleiter kann nach dem Finale eine neue Runde vorbereiten.',409);
  r.capacity??=r.n;r.n=r.capacity;r.s=null;r.match=match+1;r.rev++;return;
 }
 if(b.action==='start'){if(b.lobbyRev!==r.rev)fail('Die Lobby hat sich geändert.',409);start(r,p,now,{mode:b.mode,discussionSeconds:b.discussionSeconds});return;}tick(r,now);let s=r.s,q=s?.people[p.id];if(!q||(!q.alive&&!(s.phase==='hunter'&&s.hunterPending===q.id))||s.phase==='end')fail('Du kannst gerade nicht handeln.');if(b.round!==s.round||b.phase!==s.phase||b.stage!==(s.phase==='night'?s.stage:null)||b.closing!==!!(s.phase==='night'&&s.closing)||b.turn!==s.deadline)fail('Die Phase hat sich geändert.',409);if(b.action==='hunter'){if(s.phase!=='hunter'||s.hunterPending!==q.id||!(b.target===null||legal(s,q).includes(b.target)))fail('Keine gültige letzte Wahl.');finishHunter(r,now,b.target);}else if(!q.alive)fail('Du kannst gerade nicht handeln.');else if(b.action==='night'){if(s.phase!=='night'||s.closing||roles[s.stage]!==q.role||Object.hasOwn(s.choices,q.id))fail('Keine Nachtaktion möglich.');let ids=legal(s,q);if(s.stage==='cupid'){if(!ids.includes(b.target)||!ids.includes(b.target2)||b.target===b.target2)fail('Wähle zwei verschiedene Bewohner.');s.choices[q.id]={target:b.target,target2:b.target2};}else if(s.stage==='heal'){if(typeof b.heal!=='boolean'||(b.heal&&(!s.heal||s.night.target==null))||!(b.target===null||ids.includes(b.target)))fail('Ungültige Trankwahl.');s.choices[q.id]={heal:b.heal,target:b.target};}else{if(!ids.includes(b.target))fail('Ungültiges Ziel.');s.choices[q.id]={target:b.target};if(s.stage==='seer')s.feedback[q.id]=E.by(s,b.target).role==='wolf'?'Werwolf':'Dorf';if(s.stage==='scout')s.feedback[q.id]=E.scoutText(s,E.scoutResult(s,b.target));}}else if(b.action==='wolfChat'||b.action==='wolfRevote'){if(s.phase!=='night'||s.stage!=='wolf'||s.closing||q.role!=='wolf'||!q.alive)fail('Kein Rudelzugriff.',403);if(b.action==='wolfChat'){if(typeof b.text!=='string'||!b.text.trim()||b.text.length>300)fail('Ungültige Nachricht.');if(now-(p.lastChat||0)<700)fail('Bitte kurz warten.',429);p.lastChat=now;s.packChat??=[];s.packChat.push({from:q.id,text:b.text.trim()});if(s.packChat.length>30)s.packChat.shift();}else{if(!Object.hasOwn(s.choices,q.id)||!legal(s,q).includes(b.target))fail('Ungültige Rudelstimme.');s.choices[q.id]={target:b.target};}}else if(b.action==='statement'){if(s.phase!=='discussion'||!legal(s,q).includes(b.target)||!['suspect','defend','question','claimWolf','claimVillage'].includes(b.kind))fail('Ungültige Aussage.');s.statementsBy??={};if((s.statementsBy[q.id]||0)>=3)fail('Drei gezielte Aussagen pro Tag.');if(now-(p.lastChat||0)<700)fail('Bitte kurz warten.',429);if(b.kind.startsWith('claim')&&!E.claim(s,q,b.target,b.kind==='claimWolf'))fail('Zu dieser Person hast du bereits eine Prüfung behauptet.');p.lastChat=now;s.statementsBy[q.id]=(s.statementsBy[q.id]||0)+1;let t=E.by(s,b.target);if(b.kind.startsWith('claim')){/* public statement already recorded */}else if(b.kind==='suspect'){E.opinion(s,q.id,t.id,'suspect');E.add(s,q.name,'Ich verdächtige '+t.name+'.');}else if(b.kind==='defend'){E.opinion(s,q.id,t.id,'defend');E.add(s,q.name,'Ich halte '+t.name+' für vertrauenswürdig.');}else E.add(s,q.name,E.questionText(s,t.id));let responders=E.discussionResponders(s,E.alive(s).filter(x=>x.id>=r.players.length),t.id,b.kind);responders.forEach(x=>E.botTalk(s,x,{from:q.id,id:t.id,kind:b.kind}));}else if(b.action==='runoffStatement'){if(s.phase!=='vote'||!s.runoff||Object.hasOwn(s.ballots,q.id)||!legal(s,q).includes(b.target)||!E.runoffStatement(s,q,b.target,b.kind))fail('Kein weiteres Stichwahlargument möglich.');}else if(b.action==='chat'){if(!(s.phase==='discussion'||s.phase==='vote'&&s.runoff&&!Object.hasOwn(s.ballots,q.id))||typeof b.text!=='string'||!b.text.trim()||b.text.length>300)fail('Nachricht nicht möglich.');if(now-(p.lastChat||0)<700)fail('Bitte kurz warten.',429);p.lastChat=now;E.add(s,q.name,b.text.trim());}else if(b.action==='ready'||b.action==='unready'){if(s.phase!=='discussion')fail('Nicht möglich.');s.ready[q.id]=b.action==='ready';if(humans(r).every(p=>s.ready[p.id])){E.beginBallot(s);phase(r,'vote',now);if(!s.election)E.add(s,'Spielleitung','Die Abstimmung beginnt.','system');}}else if(b.action==='vote'){if(s.phase!=='vote'||!(b.target===null||legal(s,q).includes(b.target))||Object.hasOwn(s.ballots,q.id))fail('Ungültige Stimme.');s.ballots[q.id]=b.target;if(humans(r).filter(p=>legal(s,p).length).every(p=>Object.hasOwn(s.ballots,p.id)))countVote(r,now);}else fail('Unbekannte Aktion.');r.rev++;}
function view(r,p,now=Date.now()){let s=r.s,base={code:r.code,me:p.id,n:r.n,rev:r.rev,serverTime:now,host:p.id===0,match:r.match||0,discussionSeconds:(r.discussionMs||180000)/1000};if(!s)return {...base,phase:'lobby',people:r.players.map(q=>({id:q.id,name:q.name,online:now-q.seen<15000})),host:p.id===0};let q=s.people[p.id],night=s.phase==='night',awake=night&&!s.closing&&q.alive&&(s.stage==='bond'?E.partner(s,q.id)!=null:roles[s.stage]===q.role),own=awake?s.choices[q.id]||null:null;let people=s.people.map(x=>({id:x.id,name:x.name,alive:x.alive,bot:x.id>=r.players.length,online:x.id<r.players.length?now-r.players[x.id].seen<15000:null,role:s.phase==='end'||!x.alive||x.id===q.id||q.role==='wolf'&&x.role==='wolf'?x.role:null,read:q.role==='seer'&&x.id in q.reads?q.reads[x.id]:null}));return {...base,morning:(!night&&s.morning?.round===s.round&&(s.phase==='discussion'||s.phase==='hunter'&&s.hunterAfter==='discussion'))?{round:s.round,removed:s.morning.removed.filter(id=>s.people[id]?.alive===false)}:null,wolfCount:E.publicWolfCount(s),phase:s.phase,round:s.round,stage:night?s.stage:null,closing:night&&!!s.closing,announcement:night?(s.closing?E.NIGHT_CLOSE[s.stage]:E.NIGHT_LABEL[s.stage])+'.':null,deadline:s.phase==='end'?null:s.deadline,hunter:s.phase==='hunter'?s.hunterPending:null,hunterAfter:s.phase==='hunter'?s.hunterAfter:null,people,role:q.role,alive:q.alive,awake,bond:E.bondInfo(s,q.id),cupidPair:q.role==='cupid'&&s.bond?s.bond:null,won:s.phase==='end'?E.won(s,q):null,finalPair:s.phase==='end'?s.bond||null:null,nightOrder:night?E.nightOrder(s):null,scans:q.role==='scout'?(q.scans||[]):null,statementsLeft:s.phase==='discussion'?Math.max(0,3-(s.statementsBy?.[q.id]||0)):0,targets:(night&&!awake||own&&s.stage!=='wolf'||s.phase==='vote'&&Object.hasOwn(s.ballots,q.id))?[]:legal(s,q),own,feedback:awake?s.feedback[q.id]||null:null,witch:awake&&s.stage==='heal'&&q.role==='witch'?{heal:s.heal&&s.night.target!=null,target:s.night.target??null,poison:s.poison}:null,pack:awake&&s.stage==='wolf'&&q.role==='wolf'?Object.entries(s.choices).map(([id,c])=>({from:+id,to:c.target})):null,packChat:awake&&s.stage==='wolf'&&q.role==='wolf'?(s.packChat||[]).map(m=>({from:m.from,text:m.text})):null,claims:(s.claims||[]).map(c=>({from:c.from,target:c.target,wolf:c.wolf,round:c.round})),history:(s.history||[]).map(h=>({round:h.round,removed:h.removed,votes:h.votes.map(v=>({from:v.from,to:v.to,weight:v.weight||1})),firstBallot:h.firstBallot?.map(v=>({from:v.from,to:v.to,weight:v.weight||1}))||null})),log:s.log,ready:s.phase==='discussion'&&!!s.ready[q.id],discussionProgress:s.phase==='discussion'?{ready:humans(r).filter(p=>s.ready[p.id]).length,total:humans(r).length}:null,voteProgress:s.phase==='vote'?{submitted:humans(r).filter(p=>legal(s,p).length&&Object.hasOwn(s.ballots,p.id)).length,total:humans(r).filter(p=>legal(s,p).length).length}:null,voted:s.phase==='vote'&&Object.hasOwn(s.ballots,q.id),runoffCanSpeak:!!(s.phase==='vote'&&s.runoff&&q.alive&&!Object.hasOwn(s.ballots,q.id)&&!s.runoffStatements?.[q.id]&&legal(s,q).length),lastVotes:['result','end'].includes(s.phase)||s.phase==='vote'&&s.runoff?s.lastVotes:[],runoff:s.phase==='vote'&&s.runoff?s.runoff:null,winner:s.winner,mayor:E.mayorActive(s)?s.mayor:null,election:s.phase==='vote'&&!!s.election,elections:(s.elections||[]).map(e=>({round:e.round,mayor:e.mayor,votes:e.votes.map(v=>({from:v.from,to:v.to,weight:1}))}))};}

return {makeRoom,join,action,tick,view,fail};})();

// Infrastructure is injected, so this code is independently testable and uses the existing Firebase service account.
export function createWerwolfHandler({authenticate,databaseToken,databaseClient,now=()=>Date.now()}){
 const ROOT='werwolfServerV1',TTL=24*3600000,HEARTBEAT=4500,MAX_ROOM_BYTES=196608;
 const origins=new Set(['https://medicomarco.github.io','https://2-player-games.pages.dev']);
 const uidPattern=/^[A-Za-z0-9_-]{1,128}$/,codePattern=/^[A-F0-9]{10}$/;
 const fail=G.fail;
 const buckets=new Map();let healthUntil=0;
 function limit(key,max,ms,t){let b=buckets.get(key);if(!b||t>=b.end){if(buckets.size>=4096){for(const [k,v] of buckets)if(t>=v.end)buckets.delete(k);if(buckets.size>=4096)fail('Zu viele Anfragen.',429)}b={end:t+ms,count:0};buckets.set(key,b);}if(++b.count>max)fail('Bitte kurz warten.',429);}
 function roomCode(){return Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()}
 const roomPath=code=>ROOT+'/rooms/'+code;
 const presencePath=code=>ROOT+'/presence/'+code;
 function hydrate(r,presence){if(r)for(const p of r.players){const seen=presence?.[p.uid];if(Number.isFinite(seen)&&seen>p.seen)p.seen=seen;}return r;}
 const userPath=uid=>ROOT+'/members/'+uid;
 const expiry=(r,t)=>!r||!Array.isArray(r.players)||!r.players.length||r.players.every(p=>t-p.seen>TTL);
 function decode(data,code){if(data==null)return null;if(typeof data!=='string'||data.length>MAX_ROOM_BYTES)throw Error('Invalid stored room');const r=JSON.parse(data);if(r.code!==code||!Array.isArray(r.players)||!Number.isInteger(r.rev))throw Error('Invalid stored room');return r}
 function encode(r){const s=JSON.stringify(r);if(s.length>MAX_ROOM_BYTES)fail('Raumdatenlimit erreicht.',409);return s}
 async function get(db,path){return (await db(path)).value}
 async function cas(db,path,fn){for(let i=0;i<16;i++){const snap=await db(path,'GET',undefined,{'X-Firebase-ETag':'true'});if(typeof snap.etag!=='string'||!snap.etag)throw Error('Missing database ETag');const next=await fn(snap.value);if(!next.write)return next.result;const saved=await db(path,'PUT',next.value,{'If-Match':snap.etag});if(saved.ok)return next.result;}fail('Raum ist gerade beschäftigt. Bitte erneut versuchen.',409)}
 async function profile(db,uid){const [name,locked]=await Promise.all([get(db,'users/'+uid+'/name'),get(db,'deletionLocks/'+uid)]);if(locked||typeof name!=='string'||!/^[A-Za-z0-9_-]{3,16}$/.test(name))fail('Bitte melde dich mit einem aktiven Play2Gether-Konto an.',403);return name;}
 // The host and the joining player must be confirmed friends. No open matchmaking or anonymous chat.
 async function canJoin(db,uid,r){const host=r.players[0].uid;if(host===uid)return;
  const [a,b]=await Promise.all([get(db,'friends/'+uid+'/'+host),get(db,'friends/'+host+'/'+uid)]);
  if(a!==true||b!==true)fail('Nur bestätigte Freunde des Raumleiters können beitreten.',403);
  const own=await get(db,'blocked/'+uid);const checks=await Promise.all(r.players.map(p=>get(db,'blocked/'+p.uid+'/'+uid)));
  if(r.players.some(p=>own?.[p.uid])||checks.some(v=>v!==null&&v!==false))fail('Dieser Raum ist für dich nicht verfügbar.',403);
 }
 // Index contains only room IDs, no private roles. It is an accelerator, not an authorization source.
 async function remember(db,uid,code,t){await cas(db,userPath(uid),v=>{const entries=Object.entries(v||{}).filter(([id,at])=>codePattern.test(id)&&Number.isFinite(at)&&id!==code).sort((a,b)=>b[1]-a[1]).slice(0,11);return {write:true,value:Object.fromEntries([[code,t],...entries]),result:true}})}
 async function forget(db,uid,code){await db(userPath(uid)+'/'+code,'DELETE')}
 async function listRooms(db,uid,t){const idx=await get(db,userPath(uid));const entries=Object.entries(idx||{}).filter(([code,at])=>codePattern.test(code)&&Number.isFinite(at)).sort((a,b)=>b[1]-a[1]);
  const result=[];for(const [code] of entries.slice(0,12)){const [raw,seen]=await Promise.all([get(db,roomPath(code)),get(db,presencePath(code))]);const r=hydrate(decode(raw,code),seen);const p=r?.players.find(p=>p.uid===uid);if(!p||expiry(r,t)){await forget(db,uid,code);continue;}result.push({code,phase:r.s?.phase||'lobby',round:r.s?.round||0,name:p.name,host:p.id===0});}return result;
 }
 async function allowCreate(db,uid,t){await cas(db,ROOT+'/createLimit/'+uid,v=>{const b=v&&Number.isFinite(v.end)&&v.end>t?v:{end:t+600000,count:0};if(!Number.isInteger(b.count)||b.count<0)throw Error('Invalid limit');if(b.count>=6)fail('Du hast zu viele Räume erstellt. Bitte warte etwas.',429);return {write:true,value:{end:b.end,count:b.count+1},result:true};});}
 async function mutateRoom(db,code,fn){return cas(db,roomPath(code),async raw=>{const r=decode(raw,code);return fn(r);});}
 // Only POST JSON, strict origin and token checks. The public Firebase rules deny all direct room access.
 return async function handleWerwolf(request,env){const t=now(),u=new URL(request.url),origin=request.headers.get('Origin');
  const allowed=!origin||origin===u.origin||origins.has(origin);
  const headers={'Cache-Control':'no-store, private','Content-Type':'application/json; charset=utf-8','X-Content-Type-Options':'nosniff','Vary':'Origin','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Authorization, Content-Type'};
  if(origin&&allowed)headers['Access-Control-Allow-Origin']=origin;
  const reply=(value,status=200,extra={})=>new Response(JSON.stringify(value),{status,headers:{...headers,...extra}});
  if(!allowed)return reply({error:'Origin nicht erlaubt.'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  const action=u.pathname.split('/').at(-1);
  if(u.pathname!=='/api/werwolf/'+action||!['config','create','join','rooms','state','action'].includes(action))return reply({error:'Nicht gefunden.'},404);
  try{
   if(action==='config'&&request.method==='GET'){
    if(!env.PLAY2GETHER_FIREBASE_SERVICE_ACCOUNT)return reply({error:'Online-Server ist noch nicht eingerichtet.'},503);
    // Verify the live storage connection before advertising service availability.
    limit('config:'+(request.headers.get('CF-Connecting-IP')||'unknown'),120,60000,t);if(t>=healthUntil){const db=databaseClient(await databaseToken(env));await get(db,ROOT+'/health');healthUntil=t+30000;}return reply({account:true,version:'0.38',friendsOnly:true});
   }
   if(request.method!=='POST'||!request.headers.get('Content-Type')?.startsWith('application/json'))return reply({error:'JSON erforderlich.'},415);
   const ip=request.headers.get('CF-Connecting-IP')||'unknown';limit('ip:'+ip,1200,60000,t);
   const size=Number(request.headers.get('Content-Length')||0);if(size>4096)fail('Anfrage zu groß.',413);
   const reader=request.body?.getReader();let chunks=[],len=0;if(!reader)fail('Ungültige Anfrage.');while(true){const {done,value}=await reader.read();if(done)break;len+=value.byteLength;if(len>4096){await reader.cancel();fail('Anfrage zu groß.',413);}chunks.push(value)}
   let b;try{const buf=new Uint8Array(len);let off=0;for(const chunk of chunks){buf.set(chunk,off);off+=chunk.byteLength;}b=JSON.parse(new TextDecoder().decode(buf))}catch{fail('Ungültiges JSON.')}
   if(!b||typeof b!=='object'||Array.isArray(b))fail('Ungültige Anfrage.');
   const uid=await authenticate(request);if(!uidPattern.test(uid||''))fail('Bitte anmelden.',401);limit('uid:'+uid,120,60000,t);
   const db=databaseClient(await databaseToken(env));
   if(action==='rooms'){await profile(db,uid);return reply({rooms:await listRooms(db,uid,t)});}
   if(action==='create'){
    if(!Number.isInteger(b.n)||b.n<6||b.n>12)fail('6–12 Plätze.');const name=await profile(db,uid);await allowCreate(db,uid,t);
    const rooms=await listRooms(db,uid,t);if(rooms.filter(r=>r.host&&r.phase!=='end').length>=5)fail('Du hast bereits fünf offene Räume.',429);
    for(let i=0;i<5;i++){const code=roomCode();const snap=await db(roomPath(code),'GET',undefined,{'X-Firebase-ETag':'true'});if(snap.value!==null||!snap.etag)continue;
     const r=G.makeRoom(code,b.n,uid,name,t);if((await db(roomPath(code),'PUT',encode(r),{'If-Match':snap.etag})).ok){await remember(db,uid,code,t);return reply({code});}}
    fail('Raumcode konnte nicht erstellt werden.',503);
   }
   if(typeof b.code!=='string'||!codePattern.test(b.code))fail('Ungültiger Raumcode.');const code=b.code;
   if(action==='join'){
    const name=await profile(db,uid);limit('join:'+uid,20,60000,t);
    const seen=await get(db,presencePath(code));let checkedRoster=null;const result=await mutateRoom(db,code,async r=>{hydrate(r,seen);if(expiry(r,t))fail('Raum nicht gefunden oder abgelaufen.',404);if(r.players.some(p=>p.uid===uid))return {write:false,result:{code}};const roster=r.players.map(p=>p.uid).join(',');if(checkedRoster!==roster){await canJoin(db,uid,r);checkedRoster=roster;}G.join(r,uid,name,t);return {write:true,value:encode(r),result:{code}};});await remember(db,uid,code,t);return reply(result);
   }
   const [lock,initial,seenRaw]=await Promise.all([get(db,'deletionLocks/'+uid),get(db,roomPath(code)),get(db,presencePath(code))]);
   if(lock)fail('Konto nicht verfügbar.',403);
   const seen=seenRaw||{},first=hydrate(decode(initial,code),seen);
   if(expiry(first,t)||!first.players.some(p=>p.uid===uid))fail('Raum oder Sitzung nicht gefunden.',403);
   const initialPlayer=first.players.find(p=>p.uid===uid);
   // Heartbeats are separate from the authoritative game state: simultaneous polls cannot overwrite votes or roles.
   if(t-initialPlayer.seen>=HEARTBEAT){await db(presencePath(code)+'/'+uid,'PUT',t);seen[uid]=t;initialPlayer.seen=t;}
   // Read-only polls need no second full room download or state transaction.
   if(action==='state'&&(!first.s||first.s.phase==='end'||t<first.s.deadline))return reply(G.view(first,initialPlayer,t));
   const result=await mutateRoom(db,code,r=>{
    hydrate(r,seen);if(expiry(r,t))fail('Raum oder Sitzung nicht gefunden.',403);const p=r.players.find(p=>p.uid===uid);if(!p)fail('Raum oder Sitzung nicht gefunden.',403);
    const before=r.rev;let changed=false,removed=[];
    G.tick(r,t);
    if(action==='action'){
      const oldMembers=r.players.map(p=>p.uid);const x=G.action(r,p,b,t);changed=true;r.updated=t;
      removed=oldMembers.filter(x=>!r.players.some(p=>p.uid===x));
      if(x?.left)return {write:true,value:r.players.length?encode(r):null,result:{public:{left:true},removed}};
    }
    changed=changed||before!==r.rev;
    return {write:changed,value:changed?encode(r):undefined,result:{public:G.view(r,p,t),removed}};
   });
   for(const removed of result.removed){await forget(db,removed,code);await db(presencePath(code)+'/'+removed,'DELETE');}
   return reply(result.public);
  }catch(e){if(!e.status)console.error('Werwolf backend:',e.code||e.name||'Error');const status=e.status||503;return reply({error:e.status?e.message:'Online-Server vorübergehend nicht erreichbar.'},status,status===429?{'Retry-After':'10'}:{});}
 };
}
