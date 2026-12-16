/* Friend score comparisons. Only the selected, allowlisted score is read. */
(function(root){
'use strict';
const names={snakes:'Snake Garden',blocks:'Block Battle',sudoku:'Sudoku',kristall:'Kristallfeld',solitaire:'Solitär',superbowling:'Super Bowling',bball:'Street Basketball',react:'Reaction Rush',tdefense:'Höllenwacht',pulsecircuit:'Pulse Circuit',fabrik:'Factory Empire'};
const simple=['snakes','blocks','sudoku','kristall','solitaire','superbowling'];
const keyRE=/^((snakes|blocks|sudoku|kristall|solitaire|superbowling)-[0-3]|fr-bball-(v2-)?[0-3]-[357]|td-(endless|s)-([0-9]|1[0-9])-[0-3]|fr-pulse-([0-9]|1[01])|fr-pulse-v8-r[1-9][0-9]{0,3}-([0-9]|1[01])|fr-react|fr-fabrik-units)$/;
const eligible=id=>Object.prototype.hasOwnProperty.call(names,id);
const field=(label,items)=>({label,items:items.map((q,i)=>typeof q==='string'?{id:String(i),label:q}:q)});
const diff=()=>field('Schwierigkeit',['Einfach','Normal','Schwer','Adaptiv']);
function options(id){
 if(simple.includes(id))return [diff()];
 if(id==='bball')return [diff(),field('Rundendauer',[3,5,7].map(n=>({id:String(n),label:(30+n*5)+' Sekunden'})))];
 if(id==='tdefense')return [field('Modus',[{id:'endless',label:'Endlosmodus'},{id:'s',label:'Kampagne · Sterne'}]),field('Karte',['Aschepfad','Lavafluss','Knochenkathedrale','Seelenmoor','Thron des Fürsten','Frostgruft','Sternenbruch','Ewige Zitadelle','Jadegarten','Dünenarchiv','Mondhafen','Uhrwerkbastion',"Dornenwald","Korallenriff","Vulkanring","Messingstadt","Schneepass","Pilzkatakomben","Sonnentempel","Nexus der Leere"]),diff()];
 if(id==='pulsecircuit'){const legacy=['First Light','Blue Horizon','Signal Break','Sunset Drive','Emerald Run','Afterimage','Violet Rush','Solar Flare','Crystal Core','Night Shift','Redline','Zero Gravity'],live=root.PulseCampaign?.LIVE_LEVELS;const items=legacy.map((n,i)=>({id:String(i),label:(i+1)+'. '+(live?.[i]?.name??n)+(live?.[i]?.layoutVersion===8?' · Neu r'+live[i].campaignRevision:'')}));for(let i=0;i<legacy.length;i++)if(live?.[i]?.layoutVersion===8)items.push({id:'legacy-'+i,label:(i+1)+'. '+legacy[i]+' · Alt'});for(const e of root.PulseAuthoredCampaign?.entries??[])if((e.reviewed||e.ownerApproved===true)&&live?.[e.slot]?.campaignRevision!==e.revision)items.push({id:'r'+e.revision+'-'+e.slot,label:(e.slot+1)+'. '+e.artifact.level.name+' · Archiv r'+e.revision});return [field('Level',items)]}
 return [];
}
function metric(id,v=[]){
 if(simple.includes(id))return {key:id+'-'+v[0],unit:'Punkte',max:id==='superbowling'?300:Number.MAX_SAFE_INTEGER};
 if(id==='bball')return {key:'fr-bball-v2-'+v.join('-'),unit:'Punkte'};
 if(id==='tdefense')return {key:'td-'+v.join('-'),unit:v[0]==='s'?'Sterne':'Wellen',max:v[0]==='s'?3:Number.MAX_SAFE_INTEGER};
 if(id==='pulsecircuit'){const id=String(v[0]),live=root.PulseCampaign?.LIVE_LEVELS?.[Number(id)],key=id.startsWith('legacy-')?'fr-pulse-'+id.slice(7):/^r[1-9][0-9]{0,3}-[0-9]{1,2}$/.test(id)?'fr-pulse-v8-'+id:live?.layoutVersion===8?'fr-pulse-v8-r'+live.campaignRevision+'-'+id:'fr-pulse-'+id;return {key,unit:'%',max:100}}
 if(id==='react')return {key:'fr-react',unit:'ms',reaction:true,max:99999};
 if(id==='fabrik')return {key:'fr-fabrik-units',unit:'Einheiten'};
 return null;
}
const valid=(key,v)=>keyRE.test(key)&&Number.isSafeInteger(v)&&v>=0;
function score(m,v){return m&&valid(m.key,v)&&v<=(m.max??Number.MAX_SAFE_INTEGER)&&(!m.reaction||v>0)?v:null}
function recordBest(s,key,v,save){if(!s||!valid(key,v))return false;s.high=s.high||{};if(valid(key,s.high[key])&&s.high[key]>=v)return false;s.high[key]=v;save?.();return true}
function rank(rows,m){let last=null,place=0;return rows.filter(r=>score(m,r.value)!==null).sort((a,b)=>b.value-a.value||a.name.localeCompare(b.name,'de')||String(a.uid).localeCompare(String(b.uid))).map((r,i)=>{if(last!==r.value)place=i+1;last=r.value;return {...r,place,display:m.reaction?100000-r.value:r.value}})}
// Compare only score keys already earned by the local account. Do not fetch
// whole friend profiles or progress trees. Legacy basketball scores are no
// longer displayed by the current leaderboard; versioned Pulse records stay separate.
function earnedBoards(high={}){
 const boards=[];
 for(const [key,value] of Object.entries(high||{})){
  if(!keyRE.test(key)||/^fr-bball-[0-3]-/.test(key))continue;
  const m={key,max:key.startsWith('superbowling-')?300:key.startsWith('td-s-')?3:key.startsWith('fr-pulse-')?100:key==='fr-react'?99999:Number.MAX_SAFE_INTEGER,reaction:key==='fr-react'};
  if(score(m,value)!==null)boards.push({m,value});
 }
 return boards.sort((a,b)=>a.m.key.localeCompare(b.m.key));
}
async function countFirstPlaces(s,active=()=>true){
 const boards=earnedBoards(s.high),ids=members(s);
 let first=0,uncertain=0,cursor=0;
 if(!ids.length||!boards.length)return {first,uncertain};
 const deadline=Date.now()+15000;
 async function read(uid,key){
  const remaining=deadline-Date.now();if(remaining<=0)throw Error('timeout');
  let timer;
  try{return await Promise.race([s.db.ref('users/'+uid+'/progress/high/'+key).once('value'),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('timeout')),remaining)})])}
  finally{clearTimeout(timer)}
 }
 async function worker(){
  while(active()&&cursor<boards.length){
   const {m,value}=boards[cursor++];
   let opponent=false,failed=false,lost=false;
   for(const uid of ids){
    if(!active())return;
    if(Date.now()>=deadline){failed=true;break}
    try{
     const v=score(m,(await read(uid,m.key)).val());
     if(!active())return;
     if(v===null)continue;opponent=true;
     if(v>value){lost=true;break}
    }catch(_){failed=true}
   }
   if(!active())return;
   if(!lost){if(failed)uncertain++;else if(opponent)first++}
  }
 }
 await Promise.all(Array.from({length:Math.min(4,boards.length)},worker));
 return active()?{first,uncertain}:null;
}
const fmt=new Intl.NumberFormat('de-DE',{maximumFractionDigits:0});
let dialog=null,config=null,game='',values=[],generation=0,rows=[],pending=0,denied=0,off=[],memberKey='',prevFocus=null;
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function detach(){generation++;for(const f of off){try{f()}catch(_){}}off=[];rows=[];pending=0;denied=0;memberKey=''}
function isOpen(){return !!dialog?.open}
function close(){if(!isOpen())return;detach();config?.clearInput?.();dialog.close();config=null;try{prevFocus?.focus()}catch(_){}prevFocus=null}
function ensure(){
 if(dialog)return;
 dialog=el('dialog','friend-ranks');dialog.setAttribute('aria-labelledby','fr-title');
 const header=el('div','fr-header'),group=el('div'),h=el('h2','','Rangliste');h.id='fr-title';group.append(el('small','fr-eyebrow','FREUNDESRANGLISTE'),h);
 const x=el('button','fr-close','✕');x.type='button';x.setAttribute('aria-label','Rangliste schließen');x.onclick=close;header.append(group,x);
 const filters=el('div','fr-filters');filters.id='fr-filters';const status=el('p','fr-status');status.id='fr-status';status.setAttribute('aria-live','polite');const list=el('div','fr-list');list.id='fr-list';
 const foot=el('div','fr-foot'),refresh=el('button','fr-refresh','Aktualisieren');refresh.type='button';refresh.onclick=()=>load(true);foot.append(refresh,el('small','','Nur bestätigte Freunde und du · persönliche, nicht serverseitig verifizierte Bestleistungen.'));
 dialog.append(header,filters,status,list,foot);document.body.append(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
}
function state(){try{return config?.state?.()||{}}catch(_){return {}}}
function members(s){return Object.keys(s.friends||{}).filter(u=>s.friends[u]===true&&u!==s.uid&&s.allowed?.(u)).sort()}
function render(){
 if(!isOpen())return;
 const s=state(),m=metric(game,values),list=dialog.querySelector('#fr-list'),status=dialog.querySelector('#fr-status');list.replaceChildren();
 if(!m||!keyRE.test(m.key)){status.textContent='Ungültige Ranglistenauswahl.';return}
 const own={uid:s.uid||'local',name:(s.name||'Du')+' (Du)',value:score(m,s.high?.[m.key]),self:true};
 const entries=[own,...rows.filter(r=>!r.denied&&!r.loading)],ranked=rank(entries,m);
 status.textContent=!s.uid?'Melde dich an, um Freunde zu vergleichen. Dein lokaler Rekord bleibt sichtbar.':!s.ready?'Konto wird noch geladen.':pending?'Lade '+pending+' Freundesrekorde …':denied?denied+' Freundesrekord(e) nicht abrufbar. Datenbank-Regeln oder Freundschaft prüfen.':!members(s).length?'Noch keine bestätigten Freunde. Füge Freunde im Online-Menü hinzu.':'Bestleistungen · '+members(s).length+' bestätigte Freunde'+(m.reaction?' · kleinere Zeit ist besser':'');
 const row=(r,placed)=>{const d=el('div','fr-row'+(r.self?' fr-self':''));d.append(el('span','fr-place',placed?String(r.place).padStart(2,'0'):'–'),el('span','fr-name',r.name),el('strong','fr-value',placed?fmt.format(r.display)+' '+m.unit:'Noch kein Rekord'));list.append(d)};
 ranked.forEach(r=>row(r,true));entries.filter(r=>r.value===null).forEach(r=>row(r,false));
}
function load(force=false){
 if(!isOpen())return;
 const s=state(),m=metric(game,values),ids=s.uid&&s.ready?members(s):[],key=[s.uid||'',!!s.ready,m?.key,ids.join(',')].join('|');
 if(!force&&key===memberKey){render();return}
 detach();memberKey=key;const g=generation;
 rows=ids.map(uid=>({uid,name:s.nameOf?.(uid)||'Freund',value:null,loading:true,denied:false}));pending=rows.length;render();
 if(!s.db||!m||!keyRE.test(m.key))return;
 for(const r of rows){
  const ref=s.db.ref('users/'+r.uid+'/progress/high/'+m.key),settle=()=>{if(r.loading){r.loading=false;pending=Math.max(0,pending-1)}};
  const changed=snap=>{if(g!==generation||!isOpen())return;settle();if(r.denied){r.denied=false;denied=Math.max(0,denied-1)}r.value=score(m,snap.val());r.name=state().nameOf?.(r.uid)||r.name;render()};
  const failed=()=>{if(g!==generation||!isOpen())return;settle();if(!r.denied)denied++;r.denied=true;r.value=null;render()};
  try{ref.on('value',changed,failed);off.push(()=>ref.off('value',changed))}catch(_){failed()}
 }
}
function sync(){if(isOpen()){const s=state();for(const r of rows)r.name=s.nameOf?.(r.uid)||r.name;load()}}
function open(id,opts){
 if(!eligible(id))return false;
 ensure();if(isOpen())close();config=opts;game=id;prevFocus=document.activeElement;config.clearInput?.();
 const fields=options(id),pref=opts.defaults||{};
 values=fields.map(f=>{const wanted=f.label==='Schwierigkeit'?String(pref.d??1):f.label==='Rundendauer'?String(pref.t??5):f.label==='Level'||f.label==='Karte'?String(pref.level??0):null;return f.items.some(q=>q.id===wanted)?wanted:f.items[0].id});
 dialog.querySelector('#fr-title').textContent=names[id];const filters=dialog.querySelector('#fr-filters');filters.replaceChildren();
 fields.forEach((f,i)=>{const label=el('label','fr-filter',f.label),select=el('select');for(const q of f.items){const o=el('option','',q.label);o.value=q.id;select.append(o)}select.value=values[i];select.onchange=()=>{values[i]=select.value;load(true)};label.append(select);filters.append(label)});
 dialog.showModal();load(true);return true;
}
root.FriendRanks={eligible,names,options,metric,score,rank,recordBest,keyRE,earnedBoards,countFirstPlaces,open,close,isOpen,sync};
})(typeof window==='object'?window:globalThis);
