(function(root){
'use strict';
const A=root.AtlasExpedition;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const button=(action,label,disabled=false,extra='')=>'<button type="button" class="ae-btn" data-a="'+action+'" '+(disabled?'disabled ':'')+extra+'>'+esc(label)+'</button>';
const seq=n=>Array.from({length:n},(_,i)=>i);
const path=(a,b)=>['atlasPairs',...[a,b].sort()].join('/');
function create({stage,sound,account,openChat,login}){
 const panel=document.createElement('main');panel.className='ae-shell';panel.tabIndex=-1;
 stage.append(panel);stage.classList.add('ae-stage');document.body.classList.add('ae-playing');
 let closed=false,partner=null,listRef=null,listHandler=null,runRef=null,runHandler=null,run=null,role=0,room=0,notice='',busy=false,view='friends',list={},epoch=0,visited=new Set(),clueOpen=false,grids=new Map();
 const me=()=>account()?.uid, own=()=>run?.players?.['p'+role]||{}, other=()=>run?.players?.['p'+(1-role)]||{};
 const done=(p,i)=>!!p?.solved?.['r'+i],found=(p,i)=>!!p?.items?.['r'+i];
 const partnerName=()=>account()?.friends?.find(x=>x.uid===partner)?.name||'Partner';
 const valid=()=>!closed&&!!me();
 function unlistenRun(){if(runRef&&runHandler)runRef.off('value',runHandler);runRef=null;runHandler=null;run=null;epoch++}
 function unlistenList(){if(listRef&&listHandler)listRef.off('value',listHandler);listRef=null;listHandler=null}
 function setNotice(s){notice=s;render()}
 function friendList(){unlistenRun();unlistenList();partner=null;view='friends';notice='';render()}
 function selectFriend(uid){
  const a=account();if(!a?.friends?.some(f=>f.uid===uid))return setNotice('Wähle einen bestätigten Freund.');
  unlistenRun();unlistenList();partner=uid;view='list';notice='';list={};listRef=a.db.ref(path(a.uid,uid));
  const ref=listRef;listHandler=s=>{if(closed||listRef!==ref)return;list=s.val()||{};render()};
  ref.on('value',listHandler,e=>{if(listRef===ref)setNotice('Expeditionen konnten nicht geladen werden: '+(e.code||'Verbindung'))});render();
 }
 async function newRun(){
  if(!valid()||!listRef||busy)return;
  const a=account();if(!a.friends.some(f=>f.uid===partner))return setNotice('Freundschaft nicht mehr verfügbar.');
  const ref=listRef.push(),stamp=Date.now();
  const seed=root.crypto?.randomUUID?.()||stamp.toString(36)+'-'+Math.random().toString(36).slice(2);
  busy=true;render();
  try{await ref.set({v:1,seed,created:stamp});if(!closed&&listRef&&ref.parent.toString()===listRef.toString()){list[ref.key]={v:1,seed,created:stamp};openRun(ref.key)}}
  catch(e){setNotice('Erstellen fehlgeschlagen: '+(e.code||e.message))}finally{busy=false;render()}
 }
 function openRun(id){
  if(!listRef||!list[id]&&!/^[A-Za-z0-9_-]{20}$/.test(id))return;
  unlistenRun();grids.clear();role=[me(),partner].sort().indexOf(me());room=0;visited=new Set();clueOpen=false;view='run';notice='';
  const ref=listRef.child(id);runRef=ref;runHandler=s=>{
   if(closed||runRef!==ref)return;
   const previous=run,previousStage=A.stage(previous),incoming=s.val();if(!incoming||incoming.v!==1){setNotice('Expedition nicht verfügbar.');return}
   run=incoming;const currentStage=A.stage(run);
   if(!previous||currentStage>previousStage&&room>=previousStage&&room<currentStage){room=currentStage===A.TOTAL?A.TOTAL-1:currentStage;visited=new Set()}
   for(const [key,value] of Object.entries(own().drafts||{}))if(!grids.has(Number(key.slice(1))))grids.set(Number(key.slice(1)),value);
   // Avoid replacing an answer the player is typing when the partner makes progress.
   render(true);
  };
  ref.on('value',runHandler,e=>{if(runRef===ref)setNotice('Verbindung zur Expedition verloren: '+(e.code||'Fehler'))});render();
 }
 function listRuns(){unlistenRun();view='list';notice='';render()}
 async function mark(kind,i){
  const ref=runRef,token=epoch;
  if(!valid()||!ref||!run||busy||!A.unlocked(run,role,i))return false;
  busy=true;render(true);
  try{
   // Disjoint, idempotent writes preserve progress from both clients and tabs.
   await ref.child('players/p'+role+'/'+kind+'/r'+i).set(true);
   if(epoch===token&&!closed){sound?.(kind==='items'?740:630,.13,'triangle');return true}
  }catch(e){if(epoch===token)setNotice('Nicht gespeichert. Bitte erneut versuchen: '+(e.code||e.message))}
  finally{if(epoch===token){busy=false;render(true)}else if(!closed){busy=false;render(true)}}
  return false;
 }
 async function submit(value){
  if(!run||!A.unlocked(run,role,room)||done(own(),room))return;
  const p=A.puzzle(run.seed,role,room),i=room;
  if(p.dependency!==undefined&&!done(other(),p.dependency))return setNotice('Der Funkhinweis wurde vom Partner noch nicht gefunden.');
  if(A.requirements(run.seed,role,i).length&&!own().used?.['r'+i])return setNotice('Setze zuerst die benötigten Fundstücke ein.');
  if(!A.check(run.seed,role,i,value))return setNotice('Die Lösung stimmt noch nicht. Prüfe deinen Lösungsweg.');
  if(await mark('solved',i)){if(p.grid){grids.delete(i);runRef?.child('players/p'+role+'/drafts/r'+i).remove().catch(()=>{})}notice='Raum gelöst. Fortschritt für euch beide gespeichert.';render()}
 }
 async function inspect(index){
  if(!run||room%4!==1||!done(own(),room)||found(own(),room))return;
  const i=room,h=A.hidden(run.seed,role,i);visited.add(index);
  if(index!==h.where){setNotice('Du findest nur Staub und Spuren alter Werkzeuge.');return}
  if(await mark('items',i)){notice=h.name+' gefunden! Dein Partner kann damit seinen nächsten Verschluss öffnen.';render()}
 }
 async function useItems(){if(!run||done(own(),room))return;const req=A.requirements(run.seed,role,room);if(!req.length||req.some(v=>!found(v.role===role?own():other(),v.room)))return setNotice('Es fehlen noch Fundstücke.');if(await mark('used',room)){notice='Mechanismus geöffnet. Das Rätsel ist jetzt zugänglich.';render()}}
 function inventory(){
  const p=own(),q=other(),entries=(player,r)=>Object.keys(player.items||{}).filter(k=>/^r\d+$/.test(k)).map(k=>Number(k.slice(1))).filter(i=>i>=0&&i<A.TOTAL&&i%4===1).sort((a,b)=>a-b).map(i=>'<li>'+esc(A.hidden(run.seed,r,i).name)+' <small>R'+(i+1)+'</small></li>').join('');
  return '<aside class="ae-inventory"><h3>Inventar</h3><h4>Deine Fundstücke</h4><ul>'+(entries(p,role)||'<li class="ae-muted">Noch leer</li>')+'</ul><h4>Partner</h4><ul>'+(entries(q,1-role)||'<li class="ae-muted">Noch leer</li>')+'</ul></aside>';
 }
 function archive(){
  const notes=seq(A.TOTAL).filter(i=>i%4===0&&done(own(),i));
  return '<details class="ae-archive" '+(clueOpen?'open':'')+'><summary>Hinweisarchiv ('+notes.length+')</summary>'+
   (notes.length?notes.map(i=>'<p>Raum '+(i+1)+' · Funkkennung <strong>'+A.clue(run.seed,role,i)+'</strong> <small>für Partnerraum '+(i+3)+'</small></p>').join(''):'<p>Noch keine Funkhinweise.</p>')+'</details>';
 }
 function map(){
  const chapter=Math.floor(room/A.ROOMS);
  return '<nav class="ae-map" aria-label="Räume">'+A.CHAPTERS.map((c,j)=>{
   const count=seq(A.ROOMS).filter(k=>done(own(),j*A.ROOMS+k)).length;
   return '<details '+(chapter===j?'open':'')+'><summary>'+esc(c)+' <small>'+count+'/'+A.ROOMS+'</small></summary><div class="ae-nodes">'+seq(A.ROOMS).map(k=>{
    const i=j*A.ROOMS+k;return button('room',String(k+1)+(done(own(),i)?' ✓':''),!A.unlocked(run,role,i),'data-i="'+i+'" '+(i===room?'aria-current="true"':''));
   }).join('')+'</div></details>';
  }).join('')+'</nav>';
 }
 function gridView(p){
  const n=p.grid.size,bits=grids.get(room)||own().drafts?.['r'+room]||'0'.repeat(n*n),cells=[];
  cells.push('<span></span>',...p.grid.cols.map(c=>'<small class="ae-gridclue">'+esc(c.replaceAll(',',' '))+'</small>'));
  for(let y=0;y<n;y++){cells.push('<small class="ae-gridclue">'+esc(p.grid.rows[y].replaceAll(',',' '))+'</small>');for(let x=0;x<n;x++){const i=y*n+x;cells.push('<button type="button" class="ae-cell '+(bits[i]==='1'?'black':'')+'" data-a="cell" data-i="'+i+'" aria-label="Zeile '+(y+1)+', Spalte '+(x+1)+'" aria-pressed="'+(bits[i]==='1')+'"></button>')}}
  return '<div class="ae-grid" style="--n:'+n+'">'+cells.join('')+'</div>';
 }
 async function toggleCell(i){
  if(!run||done(own(),room))return;const p=A.puzzle(run.seed,role,room),n=p.grid?.size;if(!n||i<0||i>=n*n)return;
  const ref=runRef,at=room,old=grids.get(at)||own().drafts?.['r'+at]||'0'.repeat(n*n),bits=old.slice(0,i)+(old[i]==='1'?'0':'1')+old.slice(i+1);grids.set(at,bits);render();
  try{await ref.child('players/p'+role+'/drafts/r'+at).set(bits)}catch(e){if(!closed&&ref===runRef)setNotice('Rätselentwurf nicht gespeichert. Bitte erneut versuchen.')}
 }
 function runView(){
  if(!run)return '<p>Gemeinsamer Spielstand wird geladen …</p>';
  const p=A.puzzle(run.seed,role,room),currentStage=A.stage(run),isDone=done(own(),room),item=A.hidden(run.seed,role,room),needsClue=p.dependency!==undefined&&!done(other(),p.dependency),req=A.requirements(run.seed,role,room),needsItem=req.length&&!own().used?.['r'+room],missing=req.some(v=>!found(v.role===role?own():other(),v.room));
  const completed=currentStage===A.TOTAL;
  const total=(player)=>Object.keys(player.solved||{}).length;
  return '<header class="ae-header"><div><small>EXPEDITION · '+esc(partnerName())+' · Seite '+(role?'B':'A')+'</small><h2>'+esc(A.CHAPTERS[Math.floor(room/A.ROOMS)])+'</h2><p>Du '+total(own())+'/'+A.TOTAL+' · Partner '+total(other())+'/'+A.TOTAL+' · Team '+(total(own())+total(other()))+'/'+(A.TOTAL*2)+'</p></div><div>'+button('chat','Partnerchat')+button('list','Spielstände')+'</div></header>'+
   (completed?'<p class="ae-success">Expedition abgeschlossen! Ihr habt sämtliche '+(A.TOTAL*2)+' Rätsel gelöst.</p>':'')+
   '<div class="ae-layout">'+map()+'<section class="ae-room"><small>RAUM '+(room+1)+' · '+esc(p.type)+'</small><h3>'+esc(p.type)+'</h3><p class="ae-question">'+esc(p.question)+'</p>'+
   (isDone?'<p class="ae-success">✓ Gelöst</p>':(needsClue||needsItem?'<p class="ae-lock">🔒 '+(needsClue?'Warte auf den Funkhinweis aus Partnerraum '+(p.dependency+1)+'.':'Setze die benötigten Gegenstücke ein.')+'</p>':'')+
    (p.grid?gridView(p)+button('grid-submit','Raster prüfen',needsClue||needsItem||busy):'<form class="ae-answer"><label for="ae-response">Lösung</label><input id="ae-response" name="answer" autocomplete="off" maxlength="160" placeholder="Zahl, Code oder Werte mit Komma" '+(needsClue||needsItem||busy?'disabled':'')+'><button type="submit" class="ae-btn" '+(needsClue||needsItem||busy?'disabled':'')+'>Prüfen</button></form>'))+
   (!isDone&&needsItem?'<section class="ae-search"><h4>Mechanischer Verschluss</h4><p>'+req.map(v=>(found(v.role===role?own():other(),v.room)?'✓ ':'○ ')+esc(A.hidden(run.seed,v.role,v.room).name)+' · '+(v.role===role?'dein Raum ':'Partnerraum ')+(v.room+1)).join('<br>')+'</p>'+button('use','Fundstücke einsetzen',missing||busy)+'</section>':'')+
   (isDone&&room%4===1?'<section class="ae-search"><h4>Raum untersuchen</h4><p>'+(found(own(),room)?'✓ '+esc(item.name)+' eingesammelt.':'Etwas ist zwischen den alten Gegenständen verborgen.')+'</p><div>'+A.objects.map((v,i)=>button('inspect',v,found(own(),room)||visited.has(i)||busy,'data-i="'+i+'"')).join('')+'</div></section>':'')+
   (isDone&&room%4===0?'<p class="ae-signal">Funkkennung: <strong>'+A.clue(run.seed,role,room)+'</strong> · Schicke sie deinem Partner im Chat.</p>':'')+
   '<div class="ae-actions">'+button('hint','Denkhilfe',isDone)+button('next','Nächster Raum',!isDone||!A.unlocked(run,role,room+1))+button('chat','Chat öffnen')+'</div>'+
   '<p class="ae-status" role="status">'+esc(notice)+'</p>'+archive()+'</section>'+inventory()+'</div>';
 }
 function render(keep=false){
  if(closed)return;
  const field=panel.querySelector('#ae-response'),value=keep?field?.value:'',focused=keep&&document.activeElement===field;
  clueOpen=!!panel.querySelector('.ae-archive[open]');
  if(view==='run')panel.innerHTML=runView();
  else if(view==='friends'){
   const a=account(),friends=(a?.friends||[]).slice().sort((x,y)=>x.name.localeCompare(y.name,'de'));
   panel.innerHTML='<div class="ae-menu"><section class="ae-hero"><div class="ae-emblem" aria-hidden="true"><svg viewBox="0 0 220 220"><circle cx="110" cy="110" r="95" fill="none" stroke="currentColor" opacity=".22"/><circle cx="110" cy="110" r="77" fill="none" stroke="currentColor" stroke-dasharray="2 7"/><path d="M110 19 131 89 201 110 131 131 110 201 89 131 19 110 89 89Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M110 42 122 98 178 110 122 122 110 178 98 122 42 110 98 98Z" fill="currentColor" opacity=".26"/><circle cx="110" cy="110" r="31" fill="none" stroke="currentColor"/><path d="M110 83 137 110 110 137 83 110Z" fill="currentColor"/></svg></div><div class="ae-hero-content"><small>PLAY2GETHER / ONLINE-KOOP</small><h1>Puzzle <em>Atlas</em></h1><p>Zwei Wege. Ein Geheimnis.</p><span>Entdeckt verlorene Archive, entschlüsselt Hinweise und öffnet gemeinsam den Weg zum Kern des Atlas.</span><div class="ae-hero-stats"><div><strong>'+A.TOTAL*2+'</strong><small>Rätsel</small></div><div><strong>'+A.CHAPTERS.length+'</strong><small>Gebiete</small></div><div><strong>2</strong><small>Spieler</small></div></div></div></section>'+
   '<div class="ae-menu-layout"><section class="ae-menu-card"><div class="ae-section-heading"><div><small>01 / TEAM</small><h2>Rätselpartner wählen</h2></div>'+button('refresh','Aktualisieren')+'</div>'+
   (!a?'<div class="ae-empty"><span aria-hidden="true">◇</span><h3>Dein Abenteuer beginnt hier</h3><p>Melde dich an, um gemeinsame Expeditionen zu starten oder fortzusetzen.</p>'+button('login','Zum Konto')+'</div>':friends.length?'<div class="ae-friend-grid">'+friends.map(f=>'<button type="button" class="ae-friend-card" data-a="friend" data-id="'+esc(f.uid)+'"><span class="ae-avatar" aria-hidden="true">'+esc(f.name.slice(0,2).toUpperCase())+'</span><span class="ae-friend-text"><strong>'+esc(f.name)+'</strong><small>Gemeinsame Expeditionen</small></span><span aria-hidden="true" class="ae-arrow">›</span></button>').join('')+'</div>':'<div class="ae-empty"><span aria-hidden="true">◇</span><h3>Noch kein Rätselpartner</h3><p>Füge einen Freund in deinem Play2Gether-Konto hinzu. Ihr benötigt zwei eigene Konten.</p>'+button('login','Freunde öffnen')+'</div>')+
   '<p class="ae-status" role="status">'+esc(notice)+'</p></section><aside class="ae-menu-card ae-guide"><small>EXPEDITIONSHANDBUCH</small><h2>So funktioniert’s</h2><div><b>01</b><span><strong>Getrennte Pfade</strong><small>Jeder löst seine eigenen Rätsel.</small></span></div><div><b>02</b><span><strong>Hinweise teilen</strong><small>Kommuniziert über den Partnerchat.</small></span></div><div><b>03</b><span><strong>Fundstücke entdecken</strong><small>Öffnet gemeinsam verschlossene Räume.</small></span></div><div><b>04</b><span><strong>Jederzeit weiterspielen</strong><small>Euer Fortschritt bleibt im gemeinsamen Konto-Spielstand.</small></span></div></aside></div></div>';
  }else{
   const saves=Object.entries(list).sort((a,b)=>(b[1].created||0)-(a[1].created||0)),total=A.TOTAL*2;
   panel.innerHTML='<div class="ae-menu"><section class="ae-team-banner"><div class="ae-team-avatars" aria-hidden="true"><span class="ae-avatar">DU</span><span class="ae-avatar">'+esc(partnerName().slice(0,2).toUpperCase())+'</span></div><div><small>02 / EXPEDITIONEN</small><h1>Du &amp; '+esc(partnerName())+'</h1><p>Ein Team. '+saves.length+' gemeinsame Spielstände.</p></div>'+button('friends','Partner wechseln')+'</section><div class="ae-menu-layout ae-saves-layout"><section class="ae-menu-card"><div class="ae-section-heading"><div><small>DEIN ARCHIV</small><h2>Gemeinsame Expeditionen</h2></div><span class="ae-count">'+saves.length+'</span></div>'+
   (saves.length?'<div class="ae-save-grid">'+saves.map(([id,v],index)=>{
    const a=Object.keys(v.players?.p0?.solved||{}).length,b=Object.keys(v.players?.p1?.solved||{}).length,solved=a+b,percent=Math.min(100,Math.round(solved/total*100)),complete=solved>=total,chapter=Math.min(A.CHAPTERS.length-1,Math.floor(A.stage(v)/A.ROOMS));
    return '<article class="ae-save-card"><div class="ae-save-top"><span class="ae-save-icon" aria-hidden="true">'+(complete?'✓':'✧')+'</span><span class="ae-save-state">'+(complete?'Abgeschlossen':solved?'In Arbeit':'Neu')+'</span></div><h3>Expedition '+(saves.length-index)+'</h3><small>'+esc(new Date(v.created).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'}))+'</small><p>'+esc(A.CHAPTERS[chapter])+'</p><div class="ae-progress-info"><span>'+solved+' / '+total+' Rätsel</span><strong>'+percent+' %</strong></div><progress max="'+total+'" value="'+solved+'" aria-label="Gemeinsamer Fortschritt"></progress><div class="ae-save-duo"><span>Pfad A '+a+'/'+A.TOTAL+'</span><span>Pfad B '+b+'/'+A.TOTAL+'</span></div>'+button('open',complete?'Expedition ansehen':solved?'Fortsetzen':'Expedition öffnen',false,'data-id="'+esc(id)+'"')+'</article>';
   }).join('')+'</div>':'<div class="ae-empty"><span aria-hidden="true">✧</span><h3>Ein unbeschriebenes Kapitel</h3><p>Erstellt eure erste Expedition. Dein Partner kann denselben Spielstand über seine Partnerliste öffnen.</p></div>')+
   '<p class="ae-status" role="status">'+esc(notice)+'</p></section><aside class="ae-menu-card ae-new-card"><span class="ae-new-mark" aria-hidden="true">✳</span><small>NEUER AUFBRUCH</small><h2>Eine neue Welt wartet.</h2><p>Jede Expedition erhält neue Rätsel, Codes und versteckte Fundstücke. Eure bisherigen Spielstände bleiben erhalten.</p>'+button('new',busy?'Wird erstellt …':'Neue Expedition starten',busy)+'<small>Automatisch gemeinsamer Cloud-Spielstand</small></aside></div></div>';
  }
  const input=panel.querySelector('#ae-response');if(input&&value!==undefined){input.value=value||'';if(focused&&!input.disabled)input.focus({preventScroll:true})}
 }
 panel.addEventListener('keydown',e=>{if(e.target instanceof HTMLInputElement)e.stopPropagation()});
 panel.addEventListener('submit',e=>{if(!e.target.matches('.ae-answer'))return;e.preventDefault();submit(e.target.elements.answer.value)});
 panel.addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;const i=Number(b.dataset.i);
  switch(b.dataset.a){
   case 'login':login?.();break;case 'refresh':render();break;case 'friend':selectFriend(b.dataset.id);break;case 'friends':friendList();break;case 'list':listRuns();break;
   case 'new':newRun();break;case 'open':openRun(b.dataset.id);break;
   case 'room':if(A.unlocked(run,role,i)){room=i;notice='';visited=new Set();render()}break;
   case 'next':if(A.unlocked(run,role,room+1)){room++;notice='';visited=new Set();render()}break;
   case 'hint':setNotice(A.puzzle(run.seed,role,room).hint);break;
   case 'use':useItems();break;case 'inspect':inspect(i);break;case 'cell':toggleCell(i);break;case 'grid-submit':{const p=A.puzzle(run.seed,role,room);submit(grids.get(room)||own().drafts?.['r'+room]||'0'.repeat(p.grid.size**2));break}
   case 'chat':if(partner&&valid())openChat?.(partner);break;
  }
 });
 render();
 return {update(){if(view!=='friends'&&!valid()){friendList();setNotice('Bitte erneut anmelden.')}},draw(){},leave(){closed=true;unlistenRun();unlistenList();panel.remove();stage.classList.remove('ae-stage');document.body.classList.remove('ae-playing')}};
}
root.AtlasCoop={create};
})(globalThis);
