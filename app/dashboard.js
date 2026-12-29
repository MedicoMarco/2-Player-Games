/* Play2Gether dashboard — presentation only; use existing launch, save and online APIs. */
(function(root){
'use strict';
const menuEl=document.getElementById('menu'),grid=document.getElementById('grid'),search=document.getElementById('q');
if(!menuEl||!grid||!search)return;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=String(txt);return n};
const button=(txt,fn,cls='pd-button')=>{const b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b};
// Local, consistent 24px outline icons; no external assets or icon font.
const iconPaths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 multi:'<path d="M7 6h10c3 0 4 3 4.5 8s-2 7-5 3l-2-2h-5l-2 2c-3 4-5.5 2-5-3S4 6 7 6Z"/><path d="M7.5 9v5M5 11.5h5m5 0h.01m3 2h.01"/>',
 ranks:'<path d="M8 3h8v8a4 4 0 0 1-8 0V3ZM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 15v5m-4 1h8"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3-.8 2.4-2 .9-2.3-1.1-1.8 3.2 1.8 1.8v2.6l-1.8 1.8 1.8 3.2 2.3-1.1 2 .9L10 20h4l.8-2.4 2-.9 2.3 1.1 1.8-3.2-1.8-1.8v-2.6l1.8-1.8-1.8-3.2-2.3 1.1-2-.9L14 3Z"/>',
 updates:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5m4-1v5l3 2"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 chat:'<path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11.5Z"/><path d="M9 11.5h.01m3 0h.01m3 0h.01"/>',
 online:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
 trend:'<path d="m3 17 6-6 4 4 8-9m-6 0h6v6"/>',
 play:'<path d="m8 5 12 7-12 7Z"/>'
};
const icon=(name)=>{const n=el('span','pd-nav-icon');n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(iconPaths[name]||'')+'</svg>';return n};
const game=id=>GAMES.find(g=>g.id===id);
const categoryAccents={Strategie:'#d66d57',Idle:'#68aeb0',Sport:'#db924e',Geschick:'#76ad80',Puzzle:'#d3af54',Arcade:'#d47b90',Reaktion:'#b5b95e',Karten:'#759fcb'};
const gameAccent=g=>categoryAccents[g?.cat]||'#76ad80';
const fmt=new Intl.NumberFormat('de-DE',{maximumFractionDigits:0});
const count=v=>Number.isFinite(v)&&v>=0?Math.floor(v):0;
const modes=g=>{
 const coop=g.id==='puzzleatlas';
 const versus=!g.soloOnly&&!coop&&g.id!=='fabrik';
 const local=!coop;
 return {solo:!!(g.solo||g.soloOnly||['fabrik','garagerepublic','nereid'].includes(g.id)),coop,versus,online:g.id==='quiz'||g.id==='werwolf'||olOnlineGame(g.id),local};
};
const modeLabels={solo:'Solo',coop:'Koop',versus:'Versus',online:'Online',local:'Lokal'};
let route='home',genre='all',mode='all',favoriteOnly=false,cupEdit=false,detailGame=null,previousFocus=null,lastSocial='',launchPrefs=null,launchPending=false;
const legacy=el('div','pd-legacy');legacy.hidden=true;
const oldChildren=[...menuEl.children];
const footer=document.getElementById('legal-foot'),cupButton=document.getElementById('cup'),cupInfo=document.getElementById('cinfo'),conflicts=document.getElementById('save-conflicts');
const header=el('header','pd-header'),brand=el('div','pd-brand'),logo=menuEl.querySelector('.logo');
if(logo)brand.append(logo);brand.append(el('strong','','PLAY2GETHER'));
const searchWrap=el('div','pd-search');searchWrap.append(icon('search'),search);
search.type='search';search.placeholder='Spiele suchen …';search.setAttribute('aria-label','Spiele suchen');
const actions=el('div','pd-header-actions'),chat=document.getElementById('dm-launch'),online=document.getElementById('olb');
chat.replaceChildren(icon('chat'),el('span','pd-chat-label','Chats'));const onlineLabel=online.querySelector('.olt'),onlineBadge=online.querySelector('#olbd');online.replaceChildren(icon('online'),onlineLabel,onlineBadge);actions.append(chat,online);
header.append(brand,searchWrap,actions);
const layout=el('div','pd-layout'),nav=el('nav','pd-nav'),main=el('main','pd-main');nav.setAttribute('aria-label','Hauptnavigation');main.id='pd-main';
const title=el('h1','pd-title'),head=el('div','pd-page-head');head.append(title);
const sections=Object.create(null),navButtons=Object.create(null);
const navItems=[['home','Startseite'],['all','Alle Spiele'],['multi','Multiplayer'],['ranks','Ranglisten'],['profile','Profil'],['settings','Einstellungen'],['updates','Updates']];
for(const [id,label] of navItems){
 const b=button('',()=>navigate(id),'pd-nav-item');b.dataset.pdRoute=id;b.append(icon(id),el('span','',label));nav.append(b);navButtons[id]=b;
 const s=el('section','pd-page');s.dataset.pdPage=id;s.hidden=true;sections[id]=s;
}
const sidebar=el('div','pd-sidebar');sidebar.append(nav);
const home=sections.home,all=sections.all;
const focusPanel=el('section','pd-focus-panel'),focusHeading=el('h2','pd-focus-heading','Im Fokus'),focusGrid=el('div','pd-focus-grid'),homeHero=el('div','pd-hero'),trendHero=el('div','pd-hero pd-hero-trend'),recentSection=el('section','pd-section'),recentHead=el('div','pd-section-head'),recentGrid=el('div','pd-home-grid pd-recent-grid');
let recentExpanded=false;const recentToggle=button('Gesamter Spielverlauf',()=>{recentExpanded=!recentExpanded;renderRecent()},'pd-link');recentToggle.hidden=true;recentToggle.setAttribute('aria-expanded','false');recentGrid.id='pd-recent-grid';recentToggle.setAttribute('aria-controls',recentGrid.id);recentHead.append(el('h2','','Weiterspielen'),recentToggle);recentSection.append(recentHead,recentGrid);
const friendsSection=el('section','pd-section'),friendHead=el('div','pd-section-head'),friendGameGrid=el('div','pd-home-grid');
friendHead.append(el('h2','','Mit Freunden spielen'),button('Multiplayer',()=>navigate('multi'),'pd-link'));friendsSection.append(friendHead,friendGameGrid);
focusGrid.append(homeHero,trendHero);focusPanel.append(focusHeading,focusGrid);const onlineHome=el('div','pd-home-presence');home.append(focusPanel,recentSection,friendsSection,onlineHome);
const forgeSpot=el('aside','pd-forge-spot');
forgeSpot.hidden=true;focusPanel.append(forgeSpot);
const toolbar=el('div','pd-toolbar'),filters=el('div','pd-filters'),modeBar=el('div','pd-modes');
const [genreLabel,genres]=selectField('Genre',[['all','Alle Genres'],...Object.keys(KC).sort((a,b)=>a.localeCompare(b,'de')).map(v=>[v,v])],'all');
genreLabel.classList.add('pd-genre-picker');genres.onchange=()=>{genre=genres.value;renderCatalog()};
const favFilter=button('☆ Favoriten',()=>{favoriteOnly=!favoriteOnly;renderCatalog()},'pd-filter');
const cupToggle=button('Cup-Auswahl',()=>{cupEdit=!cupEdit;renderCatalog()},'pd-filter');
const modeButtons={};for(const [id,label] of [['all','Alle Modi'],...Object.entries(modeLabels)]){const b=button(label,()=>{mode=id;renderCatalog()},'pd-filter');b.dataset.pdMode=id;modeButtons[id]=b;modeBar.append(b)}
const resultCount=el('p','pd-result-count');resultCount.setAttribute('aria-live','polite');
const cupControls=el('div','pd-cup-controls');cupControls.append(cupButton,cupInfo);cupControls.hidden=true;
filters.append(genreLabel,favFilter,cupToggle);toolbar.append(modeBar,filters,cupControls,resultCount);
all.append(toolbar,grid);grid.onclick=null;
const empty=el('div','pd-empty');empty.hidden=true;all.append(empty);
const openFriends=()=>{OL.tab=Object.keys(OL.RQ||{}).some(olAllowed)?'rq':'fr';OL.view='main';olOpen()};
const multiGrid=el('div','pd-grid'),lobbyPanel=el('section','pd-lobby-panel'),lobbyActions=el('div','pd-lobby-actions');
lobbyPanel.setAttribute('aria-label','Online-Lobbys');
let lobbySelected=olLobbyGames()[0]?.id||'';
const lobbyPreview=el('div','pd-lobby-choice-preview');
const lobbyGameButton=button('Online-Spiel auswählen',()=>openLobbyPicker(),'pd-button pd-lobby-choose');
const lobbyOpen=button('Lobby einrichten',()=>{if(olLobbyBlocked()){lobbyStatus.textContent='Beende zuerst die laufende Partie oder Einladung.';return}if(lobbySelected)olLobbyOpen(lobbySelected)},'pd-primary');
const describeLobby=()=>{
 const g=olLobbyGames().find(g=>g.id===lobbySelected);
 const game=GAMES.find(x=>x.id===(g?.id==='driftrace'?'driftduell':g?.id));
 lobbyPreview.replaceChildren();
 if(game)lobbyPreview.append(cover(game,'pd-lobby-mini-cover'));
 const copy=el('div','pd-lobby-choice-copy');copy.append(el('strong','',g?.name||'Spiel auswählen'),el('small','pd-muted',g?.kind==='room'?'Gruppen-Lobby':g?.kind==='coop'?'Koop':'1 gegen 1'));lobbyPreview.append(copy);
 lobbyOpen.disabled=!g;lobbyOpen.textContent=g?.kind==='room'?'Lobby einrichten':g?.kind==='coop'?'Koop-Expedition öffnen':g?.id==='garagerepublic'?'Online-Garagen öffnen':'Freund einladen';
};
function openLobbyPicker(){
 if(document.querySelector('.pd-lobby-picker[open]'))return;
 const dialog=el('dialog','pd-detail pd-lobby-picker');dialog.setAttribute('aria-label','Online-Spiel auswählen');
 const shell=el('div','pd-detail-shell'),head=el('div','pd-section-head');head.append(el('h2','','Online-Spiel auswählen'),button('Schließen',()=>dialog.close(),'pd-button'));
 const query=el('input','pd-select pd-lobby-search');query.type='search';query.placeholder='Spiel suchen …';query.setAttribute('aria-label','Online-Spiel suchen');
 const choices=el('div','pd-lobby-choice-grid');
 const paint=()=>{choices.replaceChildren();const term=query.value.trim().toLocaleLowerCase('de');for(const g of olLobbyGames().filter(g=>g.name.toLocaleLowerCase('de').includes(term))){
  const game=GAMES.find(x=>x.id===(g.id==='driftrace'?'driftduell':g.id));
  const b=button('',()=>{lobbySelected=g.id;describeLobby();dialog.close()},'pd-lobby-choice');b.setAttribute('aria-pressed',String(lobbySelected===g.id));b.setAttribute('aria-label',g.name);
  if(game)b.append(cover(game,'pd-lobby-choice-cover'));b.append(el('strong','',g.name),el('small','pd-muted',g.kind==='room'?'Gruppe':g.kind==='coop'?'Koop':'1 gegen 1'));choices.append(b)
 }if(!choices.children.length)choices.append(el('p','pd-muted','Keine passenden Spiele.'))};
 query.oninput=paint;shell.append(head,query,choices);dialog.append(shell);dialog.addEventListener('close',()=>dialog.remove(),{once:true});document.body.append(dialog);paint();dialog.showModal();
}
describeLobby();
const createBlock=el('div','pd-lobby-block');createBlock.append(el('h3','','Online-Partie starten'),lobbyPreview,lobbyGameButton,lobbyOpen);
const joinBlock=el('form','pd-lobby-block'),joinLabel=el('label','pd-field','Raumcode'),joinInput=el('input','pd-select');
joinInput.type='text';joinInput.maxLength=20;joinInput.autocomplete='off';joinInput.spellcheck=false;joinInput.setAttribute('autocapitalize','characters');joinInput.placeholder='20-stelliger Raumcode';joinLabel.append(joinInput);
const joinButton=el('button','pd-primary','Beitreten');joinButton.type='submit';
const lobbyStatus=el('p','pd-muted');lobbyStatus.setAttribute('role','status');
joinBlock.append(el('h3','','Lobby beitreten'),joinLabel,joinButton);
joinBlock.addEventListener('submit',async e=>{
 e.preventDefault();if(joinButton.disabled)return;
 joinButton.disabled=true;joinInput.disabled=true;lobbyStatus.textContent='Lobby wird gesucht …';
 const code=joinInput.value;
 try{await olLobbyEnter(code);joinInput.value='';lobbyStatus.textContent='Lobby beigetreten.';
  if(olLobbyLinkCode(location.hash)===olLobbyCode(code)){const url=new URL(location.href);url.hash='';history.replaceState(null,'',url.href)}
 }catch(error){lobbyStatus.textContent=error?.message||'Beitritt fehlgeschlagen.';if(cur)toast(lobbyStatus.textContent)}
 finally{joinButton.disabled=false;joinInput.disabled=false}
});
lobbyActions.append(createBlock,joinBlock);
const resumePanel=el('div','pd-lobby-block'),resumeText=el('p','pd-muted'),resumeStatus=el('p','pd-muted');
resumePanel.hidden=true;resumeStatus.setAttribute('role','status');
let resumeBusy=false;
const resumeButton=button('Partie fortsetzen',async()=>{
 if(resumeBusy)return;
 resumeBusy=true;resumeButton.disabled=true;resumeStatus.textContent='Verbindung zur bisherigen Partie wird aufgebaut …';
 try{await olLobbyResume();resumeStatus.textContent='Partie fortgesetzt.'}
 catch(error){resumeStatus.textContent=error?.message||'Wiederbeitritt fehlgeschlagen.';if(cur)toast(resumeStatus.textContent)}
 finally{resumeBusy=false;refreshResumePanel()}
},'pd-primary');
const forgetResumeButton=button('Wiederbeitritt ausblenden',()=>{
 const ticket=luResumeCandidate();if(ticket&&!resumeBusy)luForgetResume(ticket.uid,ticket.code);
 refreshResumePanel()
},'pd-button');
resumePanel.append(el('h3','','Vorherige Online-Partie'),resumeText,resumeStatus,resumeButton,forgetResumeButton);
function refreshResumePanel(){
 const ticket=olLobbyAccount()&&!cur&&!olLobbyBlocked()?luResumeCandidate():null;
 resumePanel.hidden=!ticket;
 resumeButton.disabled=resumeBusy;forgetResumeButton.disabled=resumeBusy;
 if(ticket)resumeText.textContent=olGameName(ticket.game)+' · Ursprünglicher Platz '+(ticket.seat+1)+'. Der Host muss die Partie noch offen halten.';
}
const publicPanel=el('section','pd-public-lobbies'),publicHead=el('div','pd-section-head'),publicRows=el('div','pd-public-rows'),publicMessage=el('p','pd-muted','Melde dich an, um öffentliche Lobbys zu sehen.');
publicPanel.setAttribute('aria-label','Öffentliche Lobbys');publicMessage.setAttribute('role','status');
const publicRefresh=button('Aktualisieren',()=>refreshPublicLobbies(true),'pd-button');
publicHead.append(el('h3','','Öffentliche Lobbys'),publicRefresh);
publicPanel.append(publicHead,publicMessage,publicRows);
let publicEpoch=0,publicAccount=null,publicLoaded=0,publicBusy=false,publicEntries=[];
function paintPublicLobbies(){
 publicRows.replaceChildren();
 for(const entry of publicEntries.filter(v=>v.ts>=olNow()-120000)){
  const row=el('article','pd-public-row'),info=el('div','pd-public-info');
  info.append(el('strong','',olGameName(entry.game)),el('small','pd-muted',entry.players+' Spieler · '+entry.open+' freie Plätze'));
  const join=button('Beitreten',()=>{if(route!=='multi'||publicAccount!==OL.me)return;joinInput.value=entry.code;joinBlock.requestSubmit()},'pd-primary');
  row.append(info,join);publicRows.append(row)
 }
 if(publicLoaded&&!publicRows.children.length)publicMessage.textContent='Aktuell keine offenen öffentlichen Lobbys.';
}
async function refreshPublicLobbies(force=false){
 const account=olLobbyAccount()?OL.me:null;
 if(account!==publicAccount){publicAccount=account;publicEpoch++;publicBusy=false;publicLoaded=0;publicEntries=[];publicRows.replaceChildren()}
 publicRefresh.disabled=!account||publicBusy;
 if(!account){publicMessage.textContent='Melde dich an, um öffentliche Lobbys zu sehen.';return}
 if(route!=='multi'||cur||publicBusy)return;
 if(!force&&publicLoaded&&Date.now()-publicLoaded<30000){const fresh=publicEntries.filter(v=>v.ts>=olNow()-120000);if(fresh.length!==publicEntries.length){publicEntries=fresh;paintPublicLobbies()}return}
 const epoch=++publicEpoch;publicBusy=true;publicRefresh.disabled=true;publicMessage.textContent='Öffentliche Lobbys werden geladen …';
 try{
  const result=await olPublicList();if(epoch!==publicEpoch||publicAccount!==OL.me||route!=='multi')return;
  publicEntries=result;publicLoaded=Date.now();publicMessage.textContent=result.length?'':'Keine offenen Lobbys.';paintPublicLobbies();
 }catch(error){if(epoch===publicEpoch){publicEntries=[];publicRows.replaceChildren();publicMessage.textContent='Öffentliches Verzeichnis momentan nicht verfügbar. Raumcodes funktionieren weiterhin.';publicLoaded=Date.now()}}
 finally{if(epoch===publicEpoch){publicBusy=false;publicRefresh.disabled=!olLobbyAccount()}}
}
const historyPanel=el('section','pd-public-lobbies'),historyHead=el('div','pd-section-head'),historyRows=el('div','pd-public-rows'),historyStatus=el('p','pd-muted','Melde dich an, um deinen lokalen Spielverlauf zu sehen.');
historyPanel.setAttribute('aria-label','Spielverlauf');historyStatus.setAttribute('role','status');
const historyClear=button('Verlauf löschen',async()=>{
 if(!OL.me||historyClear.disabled)return;
 if(historyClear.dataset.confirm!=='yes'){historyClear.dataset.confirm='yes';historyClear.textContent='Löschen bestätigen';return}
 const uid=OL.me;historyClear.disabled=true;
 try{await olHistoryClear(uid);historyAccount=null;await refreshHistory(true)}catch(e){historyStatus.textContent='Verlauf konnte nicht gelöscht werden.'}
 finally{historyClear.dataset.confirm='';historyClear.textContent='Verlauf löschen';historyClear.disabled=!OL.me}
});
historyHead.append(el('h3','','Spielverlauf'),historyClear);
historyPanel.append(historyHead,historyStatus,historyRows);
let historyAccount=null,historyVersion=-1,historyEpoch=0,historyBusy=false;
async function refreshHistory(force=false){
 const uid=OL.me||null;
 if(historyAccount!==uid){historyAccount=uid;historyEpoch++;historyBusy=false;historyVersion=-1;historyRows.replaceChildren();historyClear.dataset.confirm='';historyClear.textContent='Verlauf löschen';if(replayDialog.open)replayDialog.close()}
 historyClear.disabled=!uid||historyBusy;
 if(!uid){historyStatus.textContent='Melde dich an, um deinen lokalen Spielverlauf zu sehen.';return}
 if(route!=='multi'||cur||historyBusy||(!force&&historyVersion===olHistoryVersion))return;
 const epoch=++historyEpoch,version=olHistoryVersion;historyBusy=true;historyClear.disabled=true;historyStatus.textContent='Spielverlauf wird geladen …';
 try{
  const rows=await olHistoryList(uid);
  if(epoch!==historyEpoch||uid!==OL.me)return;
  historyRows.replaceChildren();
  for(const item of rows){
   const row=el('article','pd-public-row'),info=el('div','pd-public-info');
   const label=item.result==='w'?'Sieg':item.result==='l'?'Niederlage':'Unentschieden';
   info.append(el('strong','',olGameName(item.gid)+' · '+label),el('small','pd-muted',item.opponent+' · '+new Date(item.at).toLocaleString('de-DE')));
   row.append(info);
   if(item.replay)row.append(button(item.truncated?'Ausschnitt ansehen':'Wiederholung',()=>openReplay(uid,item.id),'pd-button'));
   historyRows.append(row)
  }
  historyStatus.textContent=rows.length?'':'Noch keine abgeschlossenen Partien.';
  historyVersion=version;
 }catch(e){if(epoch===historyEpoch){historyStatus.textContent='Lokaler Spielverlauf nicht verfügbar.';historyVersion=version}}
 finally{if(epoch===historyEpoch){historyBusy=false;historyClear.disabled=!OL.me}}
}
const replayDialog=el('dialog','pd-detail pd-replay'),replayShell=el('div','pd-detail-shell'),replayTitle=el('h2','','Wiederholung'),replayNote=el('p','pd-muted'),replayCanvas=el('canvas','pd-replay-canvas'),replayControls=el('div','pd-lobby-actions'),replaySlider=el('input','pd-select'),replayClock=el('span','pd-muted');
replayTitle.id='pd-replay-title';replayDialog.setAttribute('aria-labelledby',replayTitle.id);replayCanvas.width=800;replayCanvas.height=480;replayCanvas.setAttribute('aria-label','Spielwiederholung');
replaySlider.type='range';replaySlider.min=0;replaySlider.step=1;replaySlider.value=0;replaySlider.setAttribute('aria-label','Wiedergabeposition');
let replayRun=null,replayEpoch=0;
const replayPlay=button('Pause',()=>{if(!replayRun)return;if(replayRun.at>=replayRun.duration)replayRun.at=0;replayRun.play=!replayRun.play;replayRun.last=null;replayPlay.textContent=replayRun.play?'Pause':'Abspielen'});
const replayClose=button('Schließen',()=>replayDialog.close(),'pd-button');
replayControls.append(replayPlay,replayClose);replayShell.append(replayTitle,replayNote,replayCanvas,replaySlider,replayClock,replayControls);replayDialog.append(replayShell);document.body.append(replayDialog);
replayDialog.addEventListener('close',()=>{replayEpoch++;if(replayRun?.raf)cancelAnimationFrame(replayRun.raf);replayRun=null});
replaySlider.addEventListener('input',()=>{if(replayRun){replayRun.at=Number(replaySlider.value);replayRun.last=null;replayRun.view=null}});
async function openReplay(uid,id){
 if(uid!==OL.me||cur||olLobbyBlocked())return;
 const epoch=++replayEpoch;
 try{
  const replay=await olHistoryReplay(uid,id);
  if(!replay)throw Error('Wiederholung ist nicht mehr verfügbar.');
  if(root.LazyGames.has(replay.gid)&&!root.LazyGames.ready(replay.gid))await root.LazyGames.load(replay.gid);
  if(epoch!==replayEpoch||uid!==OL.me||cur||olLobbyBlocked()||route!=='multi')return;
  const factory=olStateFactory(replay.gid);if(!factory)throw Error('Darstellung konnte nicht geladen werden.');
  const run={uid,replay,factory,view:null,duration:replay.frames.at(-1).at,at:0,play:true,last:null,raf:null};
  if(replayRun?.raf)cancelAnimationFrame(replayRun.raf);replayRun=run;
  replayTitle.textContent=olGameName(replay.gid)+' · Wiederholung';
  replayNote.textContent=replay.names.join(' – ')+(replay.truncated?' · Erste 5 Minuten':'');
  replaySlider.max=String(run.duration);replaySlider.value='0';replayPlay.textContent='Pause';
  if(!replayDialog.open)replayDialog.showModal();
  const g=replayCanvas.getContext('2d');
  const draw=time=>{
   if(replayRun!==run||!replayDialog.open)return;
   if(uid!==OL.me||cur||olLobbyBlocked()){replayDialog.close();return}
   if(run.play&&run.last!==null)run.at=Math.min(run.duration,run.at+Math.max(0,Math.min(100,time-run.last)));
   run.last=time;
   const oldC=c,oldLS=LS,oldON=ON;
   try{
    if(!run.view)run.view=factory(replay.t,true);
    c=g;ON={role:1,names:replay.names};g.setTransform(1,0,0,1,0,0);
    run.view.netLoad(olReplaySample(replay.frames,run.at,replay.gid));run.view.draw();
   }catch(e){replayDialog.close();toast('Wiederholung konnte nicht dargestellt werden.');return}
   finally{c=oldC;LS=oldLS;ON=oldON}
   replaySlider.value=String(Math.round(run.at));replayClock.textContent=(run.at/1000).toFixed(1)+' / '+(run.duration/1000).toFixed(1)+' s';
   if(run.at>=run.duration){run.play=false;replayPlay.textContent='Erneut abspielen'}
   run.raf=requestAnimationFrame(draw)
  };
  run.raf=requestAnimationFrame(draw)
 }catch(e){if(epoch===replayEpoch&&uid===OL.me)toast(e.message||'Wiederholung nicht verfügbar.')}
}
lobbyPanel.append(el('h2','','Online-Lobbys'),lobbyActions,lobbyStatus,resumePanel,publicPanel,historyPanel);
sections.multi.append(lobbyPanel,el('h2','','Multiplayer-Spiele'),multiGrid);
function receiveLobbyLink(){
 const code=olLobbyLinkCode(location.hash);if(!code||cur||olLobbyBlocked())return;
 joinInput.value=code;navigate('multi');lobbyStatus.textContent='Einladungslink erkannt. Melde dich an und bestätige den Beitritt.';
}
root.addEventListener('hashchange',receiveLobbyLink);
const rankGrid=el('div','pd-grid');sections.ranks.append(rankGrid);
const profile=el('div','pd-profile');sections.profile.append(profile);
const settingsPanel=el('div','pd-inline-settings'),settingsList=el('div','pd-settings-list'),settingsDetails=el('details','pd-settings-accordion'),settingsSummary=el('summary','pd-settings-summary');
settingsSummary.append(el('strong','','Spielspezifische Startwerte'));
settingsDetails.append(settingsSummary,settingsList);
let cloudBusy=false;
const cloudPanel=el('section','pd-settings-group pd-cloud-panel'),cloudStatus=el('p','pd-cloud-status'),cloudExplain=el('p','pd-muted'),cloudAction=button('Jetzt synchronisieren',async()=>{if(cloudBusy)return;cloudBusy=true;refreshCloud();try{await root.GameSaves?.flush()}catch(_){toast('Abgleich nicht möglich. Dein lokaler Stand bleibt erhalten.')}finally{cloudBusy=false;refreshCloud()}},'pd-primary'),cloudLogin=button('Anmelden',()=>olOpen(),'pd-button');
cloudStatus.setAttribute('role','status');
const cloudDetails=el('details','pd-settings-accordion'),cloudHost=el('div','pd-cloud-manager'),cloudSummary=el('summary','pd-settings-summary');
cloudSummary.append(el('strong','','Spielstände verwalten'));
cloudDetails.append(cloudSummary,cloudHost);cloudPanel.append(el('h2','','Cloud-Spielstände'),cloudStatus,cloudExplain,cloudAction,cloudLogin,cloudDetails);
cloudDetails.addEventListener('toggle',()=>{if(cloudDetails.open)refreshCloud(true);else root.GameSaveConflictUI?.closeInline?.(cloudHost)});
const browserDetails=el('details','pd-settings-accordion'),browserSummary=el('summary','pd-settings-summary');
browserSummary.append(el('strong','','Browser & Speicher'));
const repairStatus=el('p','pd-muted');repairStatus.setAttribute('role','status');
const repairButton=button('Anwendungscache erneuern',async()=>{
 if(repairButton.disabled)return;
 if(!root.P2GRelease?.repair){repairStatus.textContent='Bitte lade die Seite neu.';return}
 repairButton.disabled=true;
 try{await root.P2GRelease.repair(message=>{repairStatus.textContent=message})}
 finally{repairButton.disabled=false}
},'pd-button');
browserDetails.append(browserSummary,el('p','pd-muted','Bei Ladeproblemen: Nur die zwischengespeicherten App-Dateien erneuern. Spielstände, Konto und Einstellungen bleiben erhalten.'),repairButton,repairStatus);
sections.settings.append(cloudPanel,settingsPanel,settingsDetails,browserDetails);
const updateList=el('div','pd-update-list');sections.updates.append(updateList);
main.append(head,conflicts,...Object.values(sections),footer);layout.append(sidebar,main);
for(const node of oldChildren){if(node===footer||node===grid||node===conflicts)continue;legacy.append(node)}
menuEl.replaceChildren(header,layout,legacy);menuEl.classList.add('pd-menu');document.body.classList.add('pd-enabled');
const detail=el('dialog','pd-detail'),detailShell=el('div','pd-detail-shell'),detailClose=button('×',()=>detail.close(),'pd-close');
detailClose.setAttribute('aria-label','Details schließen');detailShell.append(detailClose);detail.append(detailShell);document.body.append(detail);
detail.addEventListener('close',()=>{detailGame=null;try{previousFocus?.isConnected&&previousFocus.focus()}catch(_){}previousFocus=null});
const prefKey=()=> 'play2gether.dashboard.options.'+(OL.me||'guest');
function readPrefs(){try{const v=JSON.parse(localStorage.getItem(prefKey())||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(_){return {}}}
function writePref(id,value){try{const prefs=readPrefs();if(value)prefs[id]=value;else delete prefs[id];localStorage.setItem(prefKey(),JSON.stringify(prefs))}catch(_){toast('Einstellung konnte nicht lokal gespeichert werden.')}}
// Personal focus is local/account-scoped. The community trend is a shared server snapshot.
const playtime=root.RecentPlaytime;
const activityOwner=()=>OL.me||'guest';
let timeOwner='',ownRemote={},timeDb=null;
const trendKey='play2gether.communityTrend.v1';
const trendEndpoint='https://2-player-games.pages.dev/api/push?trend=1';
function validTrend(value){return value&&Number.isSafeInteger(value.updatedAt)&&value.updatedAt>0&&value.updatedAt<=Date.now()+60000&&(value.game===null||!!game(value.game))&&typeof value.measured==='boolean'}
let globalTrend=null,trendRequest=false,nextTrendFetch=0;
try{const cached=JSON.parse(localStorage.getItem(trendKey)||'null');if(validTrend(cached))globalTrend=cached}catch(_){}
async function refreshGlobalTrend(){
 if(trendRequest||Date.now()<nextTrendFetch)return;
 trendRequest=true;nextTrendFetch=Date.now()+30000;
 try{
  const response=await fetch(trendEndpoint,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout?AbortSignal.timeout(10000):undefined});
  if(!response.ok)throw Error('Trend unavailable');
  const snapshot=await response.json();if(!validTrend(snapshot))throw Error('Invalid trend');
  if(!globalTrend||snapshot.updatedAt>=globalTrend.updatedAt){globalTrend=snapshot;try{localStorage.setItem(trendKey,JSON.stringify(snapshot))}catch(_){}}
 }catch(_){nextTrendFetch=Date.now()+10000}finally{trendRequest=false;refreshTimeCards()}
}
const timeWatches=new Map(),timeRetry=new Map();
playtime?.start(()=>({uid:OL.me,db:OL.db}),()=>root.WerwolfView?.isOpen()?root.WerwolfView.activeGame():root.QuizArena?.isOpen()?root.QuizArena.activeGame():document.body.classList.contains('playing')&&!window.NOFIN&&!over&&!idle&&!window.FriendRanks?.isOpen()&&!OL.sess?.reconnecting?(OL.sess?.cur||OL.sess?.gid||gdef?.id):null);
function recordLaunch(){/* launch count is intentionally no longer recorded */}
const timeLabel=n=>n>=3600?Math.floor(n/3600)+' h '+Math.floor(n%3600/60)+' min':n>=60?Math.floor(n/60)+' min':n+' s';
function topTime(totals){const top=Object.entries(totals).filter(([id,n])=>game(id)&&n>0).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];return {game:top?game(top[0]):null,seconds:top?.[1]||0}}
function focusGame(){return topTime(playtime?.totals(playtime.merge(playtime.ownRows(activityOwner()),timeOwner===activityOwner()?ownRemote:{}))||{})}
function liveFocus(){
 const g=game(globalTrend?.game);
 if(g)return {game:g,source:globalTrend.measured&&Date.now()-globalTrend.updatedAt<=120000?'global':'cached'};
 // Same deterministic recommendation for every device until real data exists.
 return {game:game('robotforge')||GAMES[0],source:'recommendation'};
}
function stopTimeWatch(uid){
 const watch=timeWatches.get(uid);
 if(watch){watch.ref.off('value',watch.receive);timeWatches.delete(uid)}
}
function refreshTimeCards(){
 if(route!=='home'||document.hidden||document.body.classList.contains('playing'))return;
 renderPersonalFocus();renderTrend();
}
function refreshPlaytime(){
 const uid=activityOwner(),db=OL.db;
 if(timeOwner!==uid||timeDb!==db){
  for(const id of timeWatches.keys())stopTimeWatch(id);
  timeOwner=uid;timeDb=db;ownRemote={};timeRetry.clear();
 }
 const visible=route==='home'&&!document.hidden&&!document.body.classList.contains('playing');
 if(visible)void refreshGlobalTrend();
 const wanted=new Set(visible&&uid!=='guest'&&db?[uid]:[]);
 for(const id of timeWatches.keys())if(!wanted.has(id))stopTimeWatch(id);
 if(visible)for(const id of wanted){
  if(timeWatches.has(id)||(timeRetry.get(id)||0)>Date.now())continue;
  const ref=db.ref('users/'+id+'/recentPlaytime');
  const current=()=>activityOwner()===uid&&OL.db===db&&timeWatches.get(id)?.receive===receive;
  const receive=snapshot=>{
   if(!current())return;
   const data=snapshot.val()||{};
   if(id===uid){
    ownRemote=data;
    const cutoff=Math.floor(Date.now()/86400000)-6;
    const expired=Object.keys(data).filter(day=>/^\d{5}$/.test(day)&&+day<cutoff);
    if(expired.length)void ref.update(Object.fromEntries(expired.map(day=>[day,null]))).catch(()=>{});
   }
   refreshTimeCards();
  };
  const failed=()=>{
   if(!current())return;
   stopTimeWatch(id);timeRetry.set(id,Date.now()+10000);
   refreshTimeCards();
  };
  timeWatches.set(id,{ref,receive});
  ref.on('value',receive,failed);
 }
 refreshTimeCards();
}
function globalPrefs(){return launchPrefs?.owner===(OL.me||null)?launchPrefs.defaults:{}}
function restoreLaunchPrefs(){if(!launchPrefs)return;const previous=launchPrefs;launchPrefs=null;if(previous.owner===(OL.me||null))Object.assign(S,previous.defaults)}
function personal(g){
 const h=S.high||{},w=S.st?.[g.id],m=modes(g);
 if(g.id==='werwolf')return {label:'6–12 Bewohner · 8 Rollen'};
 if(g.id==='quiz'){const best=Math.max(0,...Object.entries(h).filter(([k,v])=>k.startsWith('quiz-')&&Number.isFinite(v)).map(([,v])=>v));return {label:best?'Bestleistung: '+fmt.format(best)+' richtige Antworten':'24 Themen · 3 Herzen'}}
 if(g.id==='tdefense'){const total=Number(g.sub?.match(/(\d+)\s+Level\b/)?.[1]);const progress=count(h['td-prog']);if(!(total>0))return {label:progress+' Karten abgeschlossen'};const cleared=Math.min(total,progress);return {label:cleared+' / '+total+' Karten abgeschlossen',pct:cleared/total*100}}
 if(g.id==='trafficcontrol'||g.id==='precisionparking'){
  const value=g.id==='trafficcontrol'?S.trafficCleared:S.parkingCleared;
  if(Number.isFinite(value))return {label:count(value)+' Kurse abgeschlossen'};
 }
 if(g.id==='pulsecircuit'){
  const vals=Object.entries(h).filter(([k,v])=>/^fr-pulse-(?:v8-r\d+-)?\d+$/.test(k)&&Number.isFinite(v)).map(([,v])=>Math.max(0,Math.min(100,v)));
  if(vals.length){const best=Math.max(...vals);return {label:'Beste Levelwertung: '+fmt.format(best)+' %',pct:best}}
 }
 if(g.id==='garagerepublic'&&S.garageRepublic&&Array.isArray(S.garageRepublic.cars))return {label:count(S.garageRepublic.races)+' Rennen · '+S.garageRepublic.cars.length+' Fahrzeuge'};
 if(g.id==='fabrik'&&Number.isFinite(h['fr-fabrik-units']))return {label:fmt.format(h['fr-fabrik-units'])+' verkaufte Einheiten'};
 if(m.solo){const keys=Object.keys(h).filter(k=>k.startsWith(g.id+'-')&&Number.isFinite(h[k]));if(keys.length)return {label:'Bestleistung: '+fmt.format(Math.max(...keys.map(k=>h[k])))+' Punkte'}}
 if(Array.isArray(w)&&count(w[0])+count(w[1]))return {label:'Siege '+count(w[0])+' : '+count(w[1])};
 return {label:''};
}
function progress(g){
 const v=personal(g),p=el('div','pd-progress');if(!v.label){p.hidden=true;return p}p.append(el('span','',v.label));
 if(Number.isFinite(v.pct)){const bar=el('progress','pd-progress-bar');bar.max=100;bar.value=v.pct;bar.setAttribute('aria-label',v.label);p.append(bar)}return p;
}
function cover(g,cls='pd-cover'){
 const box=el('div',cls);box.style.setProperty('--game-accent',gameAccent(g));
 const fallback=el('span','pd-cover-symbol');
 if(typeof g.ic==='string'&&g.ic.startsWith('<svg'))fallback.innerHTML=g.ic;else fallback.textContent=g.ic||'◇';
 box.append(fallback);
 // Original static artwork does not require the deferred game engine.
 const src=g.th||(g.id!=='quiz'&&/^[a-z]+$/.test(g.id)?'./previews/'+g.id+'.webp':null);
 if(src){
  const im=el('img');im.alt='';im.loading='lazy';im.decoding='async';im.style.visibility='hidden';
  im.onload=()=>{im.style.visibility='';fallback.remove();if(!g.th)g.th=src};
  im.onerror=()=>{im.remove()};
  box.append(im);im.src=src;
 }
 return box;
}
function favorite(g){const selected=S.fav.includes(g.id),b=button(selected?'★':'☆',()=>{S.fav=selected?S.fav.filter(x=>x!==g.id):[...S.fav,g.id];save();if(!selected)ach('fav','Erster Favorit');render()},'pd-fav');b.setAttribute('aria-pressed',String(selected));b.setAttribute('aria-label',(selected?'Favorit entfernen: ':'Favorit hinzufügen: ')+g.n);return b}
function card(g,{compact=false,ranking=false}={}){
 const row=el('article','card pd-card');row.dataset.id=g.id;row.style.setProperty('--game-accent',gameAccent(g));
 const b=button('',()=>ranking?friendRankOpen(g.id):openDetail(g.id),'pd-card-main');b.setAttribute('aria-label',g.n+(ranking?' – Rangliste':' – Details'));
 const pic=cover(g,'pd-cover pic');pic.append(el('span','pd-category',g.cat));b.append(pic,el('h3','',g.n));
 const caps=modes(g),tags=Object.keys(modeLabels).filter(k=>caps[k]&&k!=='local').map(k=>modeLabels[k]);b.append(el('small','pd-card-modes',tags.join(' · ')||g.sub||'Lokal'));
 if(compact)b.append(progress(g));row.append(b);
 if(!ranking)row.append(favorite(g));
 if(cupEdit&&route==='all'&&cupAll().includes(g.id)){const label=el('label','pd-cup-check');const check=el('input');check.type='checkbox';check.checked=sel.has(g.id);check.onchange=()=>{check.checked?sel.add(g.id):sel.delete(g.id);cupInfo.textContent=typeof cupInfo==='object'?('Cup: '+sel.size+' Spiele ausgewählt'):''};label.append(check,el('span','','Cup'));row.append(label)}
 return row;
}
function renderCatalog(){
 const q=search.value.trim().toLocaleLowerCase('de');
 const filtered=GAMES.filter(g=>(mode==='all'||modes(g)[mode])&&(genre==='all'||g.cat===genre)&&(!favoriteOnly||S.fav.includes(g.id))&&(!q||(g.n+' '+g.d+' '+(g.search||'')).toLocaleLowerCase('de').includes(q))).sort((a,b)=>Number(S.fav.includes(b.id))-Number(S.fav.includes(a.id)));
 const active=document.activeElement,focusId=grid.contains(active)?active.closest('[data-id]')?.dataset.id:null,focusKind=active?.classList.contains('pd-fav')?'pd-fav':'pd-card-main';
 grid.replaceChildren(...filtered.map(g=>card(g)));
 if(focusId){const replacement=[...grid.children].find(n=>n.dataset.id===focusId)?.querySelector('.'+focusKind);replacement?.focus({preventScroll:true})}
 empty.hidden=filtered.length>0;empty.textContent='Keine Spiele gefunden.';
 resultCount.textContent=filtered.length+' von '+GAMES.length+' Spielen';
 for(const [id,b] of Object.entries(modeButtons))b.setAttribute('aria-pressed',String(mode===id));favFilter.setAttribute('aria-pressed',String(favoriteOnly));cupToggle.setAttribute('aria-pressed',String(cupEdit));cupControls.hidden=!cupEdit;
}
// Keep measured trends and personal picks intact. Never show the feature twice.
function showForgeSpot(){
 const forge=game('robotforge');
 forgeSpot.hidden=!forge||[trendHero,homeHero].some(hero=>hero.dataset.focusGame==='robotforge')||!!readPrefs().hideForgeTeam;
 if(forgeSpot.hidden||forgeSpot.childElementCount)return;
 const copy=el('div','pd-forge-copy');
 copy.append(el('strong','','Neu in Robot Forge'),el('span','','Nach deinem ersten Duell gehört Komet mit seiner Hebegabel zum Team.'));
 const hide=button('×',()=>{forgeSpot.hidden=true;writePref('hideForgeTeam',true)},'pd-link');
 hide.setAttribute('aria-label','Hinweis zu Robot Forge ausblenden');
 forgeSpot.append(cover(forge,'pd-forge-cover'),copy,button('Zur Arena',()=>openDetail(forge.id),'pd-primary'),hide);
}
function paintFocus(target,g,label){
 target.dataset.focusGame=g?.id||'';
 showForgeSpot();
 target.style.setProperty('--focus-accent',g?gameAccent(g):target===trendHero?'#db924e':'#76ad80');
 const copy=el('div','pd-hero-copy');copy.append(el('span','pd-eyebrow',label),el('h2','',g?g.n:'Spiele entdecken'));
 if(g?.id==='robotforge')copy.append(el('p','pd-forge-intro','Hol dir Komet nach dem ersten Duell. Sammle Sterne für dein Werksteam.'));
 if(g){const play=button('Jetzt spielen',()=>openDetail(g.id),'pd-primary');play.prepend(icon('play'));copy.append(play);target.replaceChildren(copy,cover(g,'pd-hero-art'))}
 else {const art=el('div','pd-hero-art pd-trend-empty');art.append(icon('trend'));target.replaceChildren(copy,art)}
}
function renderTrend(force=false){
 const trend=liveFocus(),label=trend.source==='global'?'TREND':trend.source==='cached'?'LETZTER TREND':'EMPFOHLEN';
 const signature=JSON.stringify([label,trend.game?.id]);
 if(!force&&trendHero.dataset.signature===signature)return;trendHero.dataset.signature=signature;
 paintFocus(trendHero,trend.game,label);
}
function renderRecent(){
 const history=[...new Set(S.rec)].map(game).filter(Boolean).slice(0,12);
 const visible=recentExpanded?history:history.slice(0,4);
 recentToggle.hidden=history.length<=4;
 recentToggle.textContent=recentExpanded?'Weniger anzeigen':'Gesamter Spielverlauf ('+history.length+')';
 recentToggle.setAttribute('aria-expanded',String(recentExpanded));
 recentGrid.replaceChildren(...visible.map(g=>card(g,{compact:true})));
 if(!history.length)recentGrid.append(el('p','pd-empty','Noch keine Spiele gespielt.'));
}
function renderPersonalFocus(force=false){
 const focused=focusGame(),last=S.rec.map(game).find(Boolean),g=focused.game||last;
 const signature=JSON.stringify([activityOwner(),g?.id]);
 if(!force&&homeHero.dataset.signature===signature)return;homeHero.dataset.signature=signature;
 paintFocus(homeHero,g,'DEIN FOKUS');
 if(!g)homeHero.querySelector('h2').textContent='Dein nächstes Spiel';
 if(!g)homeHero.querySelector('.pd-hero-copy').append(button('Spiele entdecken',()=>navigate('all'),'pd-primary'));
}
function renderHome(){
 renderPersonalFocus(true);
 renderTrend(true);
 renderRecent();
 friendGameGrid.replaceChildren(...['tennis','puzzleatlas','hockey'].map(game).filter(Boolean).map(g=>card(g)));
}
function renderSocial(force=false){
 if(document.body.classList.contains('playing'))return;
 const ids=OL.me&&OL.blocksReady?Object.keys(OL.F).filter(olAllowed).sort((a,b)=>Number(!!OL.P[b])-Number(!!OL.P[a])||olNameOf(a).localeCompare(olNameOf(b),'de')):[];
 const signature=JSON.stringify([OL.me,OL.name,OL.blocksReady,ids.map(u=>[u,olNameOf(u),OL.P[u]?.g,!!OL.P[u]])]);
 if(!force&&signature===lastSocial)return;lastSocial=signature;
 const onlineIds=ids.filter(u=>!!OL.P[u]);
 const summary=el('div','pd-home-presence-summary');summary.append(el('span','pd-presence-dot'+(onlineIds.length?' is-online':'')),el('span','',OL.me?onlineIds.length+' Freunde online':'Melde dich an, um Freunde online zu sehen.'),button('Freunde',openFriends,'pd-link'));onlineHome.replaceChildren(summary);
 if(onlineIds.length){const people=el('div','pd-home-friends');for(const u of onlineIds.slice(0,3)){const current=OL.P[u]?.g,person=el('div','pd-home-friend');person.append(button(olNameOf(u),()=>openFriendProfile(u),'pd-link'),el('small','',current?'Spielt '+(game(current)?.n||olGameName(current)):'Frei zum Spielen'));people.append(person)}onlineHome.append(people)}
}
// Keep achievement browsing in the profile; render only the current six cards.
const achievementPageSize=6;
let achievementFilter='all',achievementPage=0,achievementOwner=null;
function profileAchievements(){
 const owner=OL.me||'guest';
 if(owner!==achievementOwner){achievementOwner=owner;achievementFilter='all';achievementPage=0}
 const ids=Object.keys(ACI),done=spDone();
 const section=el('section','pd-achievements');section.setAttribute('aria-labelledby','pd-achievements-title');
 const heading=el('h2','','Erfolge');heading.id='pd-achievements-title';
 const intro=el('div','pd-achievement-intro'),total=el('strong','',done+' / '+ids.length+' freigeschaltet');
 const percent=el('progress','pd-achievement-progress');percent.max=Math.max(1,ids.length);percent.value=done;percent.setAttribute('aria-label','Gesamter Erfolgsfortschritt');
 const colors=el('small','',PAL.filter((q,i)=>colOK(i)).length+' / '+PAL.length+' Spielerfarben freigeschaltet');
 intro.append(total,percent,colors);
 const toolbar=el('div','pd-achievement-toolbar'),filters=el('div','pd-modes'),filterButtons={};
 for(const [key,label] of [['all','Alle ('+ids.length+')'],['open','Offen ('+(ids.length-done)+')'],['earned','Freigeschaltet ('+done+')']]){
  const btn=button(label,()=>{achievementFilter=key;achievementPage=0;paint()},'pd-filter');btn.dataset.achievementFilter=key;filters.append(btn);filterButtons[key]=btn;
 }
 toolbar.append(filters);
 const list=el('div','pd-achievement-grid');list.id='pd-achievement-grid';
 const pager=el('div','pd-achievement-pager'),position=el('span','pd-muted');position.setAttribute('aria-live','polite');
 const prev=button('← Zurück',()=>{achievementPage--;paint()},'pd-button'),next=button('Weiter →',()=>{achievementPage++;paint()},'pd-button');
 prev.setAttribute('aria-controls',list.id);next.setAttribute('aria-controls',list.id);pager.append(prev,position,next);
 function paint(){
  const matching=ids.filter(id=>achievementFilter==='all'||(achievementFilter==='earned'?!!S.ach[id]:!S.ach[id]));
  const pages=Math.max(1,Math.ceil(matching.length/achievementPageSize));
  achievementPage=Math.max(0,Math.min(pages-1,achievementPage));
  for(const [key,btn] of Object.entries(filterButtons))btn.setAttribute('aria-pressed',String(key===achievementFilter));
  const start=achievementPage*achievementPageSize;
  list.replaceChildren(...matching.slice(start,start+achievementPageSize).map(id=>{
   const a=ACI[id],earned=!!S.ach[id],name=(AC.find(x=>x[0]===id)||[id,id])[1],p=a[2]?.(),note=a[3]?.();
   const card=el('article','pd-achievement-card'+(earned?' is-earned':''));card.dataset.achievement=id;card.dataset.earned=String(earned);
   const iconBox=el('span','pd-achievement-icon');iconBox.setAttribute('aria-hidden','true');
   // Achievement artwork comes from the same built-in catalog as game cards.
   if(typeof a[0]==='string'&&a[0].startsWith('<svg'))iconBox.innerHTML=a[0];else iconBox.textContent=a[0]||'★';
   const copy=el('div','pd-achievement-copy'),status=el('span','pd-achievement-status',earned?'Freigeschaltet':'Offen');
   copy.append(el('h3','',name),el('p','',a[1]),status);
   if(Array.isArray(p)&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>0&&!earned){
    const value=Math.max(0,Math.min(p[1],p[0])),bar=el('progress','pd-achievement-progress');bar.max=p[1];bar.value=value;bar.setAttribute('aria-label',name+' – Fortschritt');copy.append(bar,el('small','',fmt.format(value)+' / '+fmt.format(p[1])));
   }
   if(note)copy.append(el('small','',note));
   const rewards=PAL.filter(q=>q.u===id);
   if(rewards.length){const reward=el('div','pd-achievement-reward');const sw=el('span','pd-achievement-swatch');sw.style.backgroundColor=rewards[0].c;sw.setAttribute('aria-hidden','true');reward.append(sw,el('small','','Farbe: '+rewards.map(q=>q.n).join(', ')));copy.append(reward)}
   card.append(iconBox,copy);return card;
  }));
  if(!matching.length)list.append(el('p','pd-empty',achievementFilter==='earned'?'Noch keine Erfolge freigeschaltet.':'Keine offenen Erfolge.'));
  position.textContent=matching.length?(start+1)+'–'+Math.min(start+achievementPageSize,matching.length)+' von '+matching.length:'0 Erfolge';
  prev.disabled=achievementPage===0;next.disabled=achievementPage>=pages-1;pager.hidden=pages<=1;
 }
 section.append(heading,intro,toolbar,list,pager);paint();return section;
}
function profileRecords(){
 const entries=Object.entries(S.high||{}).map(([k,v])=>{const j=k.lastIndexOf('-'),g=game(k.slice(0,j));return g&&Number.isFinite(v)?[g.n,['Einfach','Normal','Schwer','Adaptiv'][+k.slice(j+1)]||'',v]:null}).filter(Boolean);
 if(!entries.length)return null;
 const details=el('details','pd-settings-accordion'),summary=el('summary','pd-settings-summary'),rows=el('div','pd-profile-records');
 summary.append(el('strong','','Solo-Highscores'),el('small','',entries.length+' gespeicherte Bestleistungen'));details.append(summary,rows);
 for(const [name,difficulty,value] of entries){const row=el('div','pd-profile-record');row.append(el('span','',name+(difficulty?' · '+difficulty:'')),el('strong','',fmt.format(value)));rows.append(row)}
 return details;
}
// Friend-only cards: never read or expose a friend's private progress.
const profileIcons={"initial":"Buchstabe","knight":"♞","rook":"♜","dice":"⚄","crown":"♛","star":"★","sun":"☀","moon":"☾","leaf":"❧","bolt":"ϟ","diamond":"◆","heart":"♥","target":"◎"},profileColors={"sage":["Salbei","#76ad80"],"ocean":["Ozean","#759fcb"],"sand":["Sand","#d3af54"],"brick":["Terrakotta","#d66d57"],"teal":["Petrol","#68aeb0"],"rose":["Altrosa","#d47b90"],"slate":["Schiefer","#9ca8a3"],"cream":["Creme","#e6d9bb"]},profileBanners={"linen":"Leinen","grid":"Spielfeld","stripes":"Streifen","plain":"Einfarbig"},profileTitles={"none":"Kein Titel","strategist":"Strategie-Fan","puzzle":"Rätsel-Fan","racer":"Rennsport-Fan","team":"Teamspieler","arcade":"Arcade-Fan","classic":"Brettspiel-Fan","explorer":"Entdecker"};
// XP is derived from existing achievements, not session length or repeatable matches.
const prestigeBanners=Object.freeze({"cobalt":{"name":"Cobalt Horizon","need":1},"ember":{"name":"Emberfall","need":2},"jade":{"name":"Jade Dynasty","need":3},"arctic":{"name":"Arctic Crown","need":4},"solar":{"name":"Solar Flare","need":5},"carbon":{"name":"Carbon Velocity","need":6},"abyss":{"name":"Abyssal Tide","need":8},"copper":{"name":"Copper Foundry","need":10},"aurora":{"name":"Aurora Atlas","need":12},"desert":{"name":"Dune Sovereign","need":14},"storm":{"name":"Stormbreaker","need":16},"ruby":{"name":"Ruby Monarch","need":18},"orbit":{"name":"Orbital Eclipse","need":20},"obsidian":{"name":"Obsidian Edge","need":23},"phoenix":{"name":"Phoenix Ascendant","need":26},"emerald":{"name":"Emerald Citadel","need":29},"royal":{"name":"Royal Dominion","need":32},"celestial":{"name":"Celestial Forge","need":35},"singularity":{"name":"Singularity","need":38},"infinity":{"name":"Imperial Infinity","need":40}});
const xpForAchievements=n=>100*Math.max(0,Math.min(Object.keys(ACI).length,Number.isSafeInteger(n)?n:0));
const xpLevel=n=>1+Math.floor(xpForAchievements(n)/200);
const bannerAvailable=(id,n)=>Object.hasOwn(profileBanners,id)&&(!Object.hasOwn(prestigeBanners,id)||xpForAchievements(n)>=prestigeBanners[id].need*100);
for(const [id,b] of Object.entries(prestigeBanners))profileBanners[id]=b.name;
function profileXpPanel(n){
 const xp=xpForAchievements(n),level=xpLevel(n),max=Object.keys(ACI).length*100;
 const section=el('section','pd-xp-panel'),head=el('div','pd-xp-head');
 head.append(el('strong','','Level '+level),el('span','',fmt.format(xp)+' XP'));
 const bar=el('progress','pd-xp-progress');bar.max=200;bar.value=xp===max?200:xp%200;bar.setAttribute('aria-label','Level-Fortschritt');
 section.append(head,bar,el('small','pd-muted',xp===max?'Alle verfügbaren Erfolge erreicht.':fmt.format(xp%200)+' / 200 XP · 100 XP pro freigeschaltetem Erfolg'));
 return section;
}
function prestigeGallery(selected,n,onPick,busy){
 const details=el('details','pd-xp-gallery'),summary=el('summary','pd-settings-summary'),grid=el('div','pd-xp-grid');
 details.open=true;summary.append(el('strong','','Banner-Kollektion'),el('small','',Object.keys(prestigeBanners).filter(id=>bannerAvailable(id,n)).length+' / '+Object.keys(prestigeBanners).length+' freigeschaltet'));
 for(const [id,b] of Object.entries(prestigeBanners)){
  const available=bannerAvailable(id,n),tile=button('',()=>onPick(id),'pd-xp-tile'),art=el('span','pd-profile-banner');
  art.dataset.banner=id;art.setAttribute('aria-hidden','true');tile.dataset.prestige=id;tile.setAttribute('aria-pressed',String(selected===id));tile.disabled=busy||!available;
  tile.append(art,el('strong','',b.name),el('small','',available?'Freigeschaltet':b.need+' Erfolge · '+fmt.format(b.need*100)+' XP'));grid.append(tile);
 }
 details.append(summary,grid);return details;
}
const profileDefault=()=>({v:1,icon:'initial',color:'sage',banner:'linen',title:'none',favorite:'none'});
const profileNumber=v=>Math.min(2147483647,count(v));
function cleanProfileCard(raw){
 const value=profileDefault();if(!raw||raw.v!==1)return value;
 for(const [key,allowed] of [['icon',profileIcons],['color',profileColors],['banner',profileBanners],['title',profileTitles]])if(typeof raw[key]==='string'&&Object.hasOwn(allowed,raw[key]))value[key]=raw[key];
 if(raw.favorite==='none'||game(raw.favorite))value.favorite=raw.favorite;
 if(raw.stats&&['matches','wins','achievements'].every(k=>Number.isSafeInteger(raw.stats[k])&&raw.stats[k]>=0&&raw.stats[k]<=2147483647))value.stats={matches:raw.stats.matches,wins:raw.stats.wins,achievements:raw.stats.achievements};
 return value;
}
const ownProfileStats=()=>({matches:profileNumber(S.pl),wins:profileNumber(Object.values(S.st||{}).reduce((sum,v)=>sum+(Array.isArray(v)?count(v[0]):0),0)),achievements:profileNumber(spDone())});
let friendProfileUid=null,profileWatch=null,profileEdit=null;
const profileAccount=()=>OL.me&&OL.auth?.currentUser?.uid===OL.me&&!OL.deleting?OL.me:null;
const canViewFriend=uid=>!!(profileAccount()&&uid&&uid!==OL.me&&OL.F[uid]===true&&olAllowed(uid));
function stopProfileWatch(){const w=profileWatch;profileWatch=null;profileEdit=null;if(w?.ref&&w.callback)w.ref.off('value',w.callback);if(w?.statsRef&&w.statsCallback)w.statsRef.off('value',w.statsCallback)}
function watchProfile(uid){
 const owner=profileAccount();
 if(!owner||!uid||(uid!==owner&&!canViewFriend(uid))){stopProfileWatch();return null}
 if(profileWatch?.owner===owner&&profileWatch.uid===uid)return profileWatch;
 stopProfileWatch();
 const w=profileWatch={owner,uid,status:'loading',card:profileDefault(),stats:null,statsStatus:'loading'};
 const current=()=>profileWatch===w&&profileAccount()===owner&&(uid===owner||canViewFriend(uid))&&route==='profile';
 const redraw=()=>queueMicrotask(()=>{if(current())renderProfileIdentity()});
 try{
  w.ref=OL.db.ref('users/'+uid+'/profileCard');
  w.callback=snap=>{if(!current())return;w.status='ready';w.card=cleanProfileCard(snap.val());if(!profileEdit)redraw()};
  w.ref.on('value',w.callback,()=>{if(!current())return;w.status='error';w.card=profileDefault();profileEdit=null;redraw()});
 }catch(_){w.status='error'}
 {
  try{
   w.statsRef=OL.db.ref('users/'+uid+'/profileStats');
   w.statsCallback=snap=>{if(!current())return;w.stats=cleanPublicStats(snap.val());w.statsStatus='ready';if(!profileEdit||!profileEdit.busy)redraw()};
   w.statsRef.on('value',w.statsCallback,()=>{if(!current())return;w.stats=null;w.statsStatus='error';redraw()});
  }catch(_){w.statsStatus='error'}
 }
 return w;
}
function profileAvatar(name,card,large=true){
 const avatar=el('span','pd-avatar pd-custom-avatar'+(large?' pd-avatar-large':''),card.icon==='initial'?(name||'?').slice(0,1).toUpperCase():profileIcons[card.icon]);
 avatar.style.setProperty('--profile-color',profileColors[card.color][1]);avatar.setAttribute('aria-hidden','true');return avatar;
}
function profileIdentity(name,card,subtitle,achievementCount=0){
 const identity=el('section','pd-profile-identity');identity.style.setProperty('--profile-color',profileColors[card.color][1]);
 const banner=el('div','pd-profile-banner');banner.dataset.banner=bannerAvailable(card.banner,achievementCount)?card.banner:'linen';banner.setAttribute('aria-hidden','true');
 const content=el('div','pd-profile-identity-content'),text=el('div','pd-profile-identity-text');
 text.append(el('h2','',name));if(card.title!=='none')text.append(el('span','pd-profile-title',profileTitles[card.title]));if(subtitle)text.append(el('p','pd-muted',subtitle));text.append(el('span','pd-xp-level','Level '+xpLevel(achievementCount)));
 content.append(profileAvatar(name,card),text);identity.append(banner,content);
 const favorite=game(card.favorite);
 if(favorite){const f=el('div','pd-profile-favorite'),image=el('img');image.src=favorite.th||'./previews/'+favorite.id+'.webp';image.alt='';image.loading='lazy';f.append(image,el('span','','Lieblingsspiel'),el('strong','',favorite.n));identity.append(f)}
 return identity;
}
function profileEditor(w){
 if(!profileEdit)profileEdit={draft:cleanProfileCard(w.card),busy:false,message:''};
 const e=profileEdit,box=el('section','pd-profile-editor'),preview=el('div','pd-profile-preview'),form=el('div','pd-profile-fields'),status=el('p','pd-muted',e.message),n=w.stats?.achievements||0;
 // Never discard an already equipped banner while public stats are loading.
 const canEquip=id=>id===w.card.banner||bannerAvailable(id,n);
 box.append(el('h3','','Profil gestalten'));
 const update=()=>preview.replaceChildren(profileIdentity(OL.name||'Dein Konto',e.draft,'Vorschau',n));
 let bannerSelect;let gallery;const pick=id=>{if(e.busy||!canEquip(id))return;e.draft.banner=id;if(bannerSelect)bannerSelect.value=id;update();gallery?.querySelectorAll('[data-prestige]').forEach(tile=>tile.setAttribute('aria-pressed',String(tile.dataset.prestige===id)))};
 const fields=[['Profilbild','icon',Object.entries(profileIcons)],['Farbe','color',Object.entries(profileColors).map(([k,v])=>[k,v[0]])],['Hintergrund','banner',Object.entries(profileBanners).filter(([id])=>canEquip(id))],['Titel','title',Object.entries(profileTitles)],['Lieblingsspiel','favorite',[['none','Keins'],...GAMES.map(g=>[g.id,g.n]).sort((a,b)=>a[1].localeCompare(b[1],'de'))]]];
 for(const [label,key,values] of fields){const [row,select]=selectField(label,values,e.draft[key]);select.disabled=e.busy;if(key==='banner')bannerSelect=select;select.onchange=()=>{if(key==='banner')pick(select.value);else{e.draft[key]=select.value;update()}};form.append(row)}
 const actions=el('div','pd-action-row');
 const saveButton=button(e.busy?'Wird gespeichert …':'Profil speichern',async()=>{
  if(e.busy||profileWatch!==w||profileAccount()!==w.owner)return;
  if(OL.firebaseConnected===false){e.message='Keine Firebase-Verbindung. Deine Auswahl bleibt erhalten.';renderProfileIdentity();return}
  // Capture the draft before rendering the busy state. Replace the sanitized card
  // rather than merging it with obsolete fields that may fail validation.
  const card=cleanProfileCard(e.draft);
  if(!canEquip(card.banner)){e.message='Dieses Banner ist noch nicht mit der Cloud synchronisiert.';renderProfileIdentity();return}
  delete card.stats;if(!w.stats&&w.card.stats)card.stats=w.card.stats;
  e.busy=true;e.message='';renderProfileIdentity();
  try{
   await w.ref.set(card);
   if(profileWatch!==w||profileAccount()!==w.owner||profileEdit!==e)return;
   w.card=card;w.status='ready';profileEdit=null;renderProfileIdentity();toast('Profil gespeichert.');
  }catch(error){if(profileWatch!==w||profileEdit!==e)return;e.busy=false;const code=String(error?.code||'').toUpperCase();e.message=code.includes('PERMISSION_DENIED')||code.includes('PERMISSION-DENIED')?'Firebase hat das Profil abgelehnt. Die aktuellen Datenbankregeln müssen veröffentlicht sein. Deine Auswahl bleibt erhalten.':'Profil konnte nicht gespeichert werden. Deine Auswahl bleibt erhalten; bitte erneut versuchen.';renderProfileIdentity()}
 },'pd-primary');saveButton.disabled=e.busy;
 const cancel=button('Abbrechen',()=>{profileEdit=null;renderProfileIdentity()});cancel.disabled=e.busy;
 actions.append(saveButton,cancel);status.setAttribute('role','status');
 gallery=prestigeGallery(e.draft.banner,n,pick,e.busy);box.append(preview,form,gallery,status,actions);update();return box;
}
function renderProfileIdentity(){
 if(route!=='profile')return;const slot=profile.querySelector('.pd-profile-top');if(!slot)return;
 const owner=profileAccount(),friend=friendProfileUid;
 if(friend&&!canViewFriend(friend)){stopProfileWatch();slot.replaceChildren(button('← Mein Profil',()=>navigate('profile'),'pd-link'),el('p','pd-empty','Dieses Profil ist nicht mehr verfügbar.'));return}
 const w=watchProfile(friend||owner),card=w?.status==='ready'?w.card:profileDefault(),name=friend?olNameOf(friend):OL.me?OL.name||'Dein Konto':'Gastprofil';
 const subtitle=friend?(OL.P[friend]?.g?'Spielt '+olGameName(OL.P[friend].g):OL.P[friend]?'Online':'Offline'):OL.me?'Nur für Freunde sichtbar':'Lokales Profil';
 if(friend){
  const back=button('← Mein Profil',()=>navigate('profile'),'pd-link');
  if(w?.status==='error'){slot.replaceChildren(back,el('p','pd-empty','Dieses Profil ist nicht verfügbar.'));return}
  if(w?.status!=='ready'){slot.replaceChildren(back,el('p','pd-muted','Profil wird geladen …'));return}
  const actions=el('div','pd-action-row');actions.append(button('Chat öffnen',()=>{if(canViewFriend(friend))root.directChat?.open(friend)},'pd-primary'));
  slot.replaceChildren(back,profileIdentity(name,card,subtitle,w.stats?.achievements||0),actions);
  slot.append(friendStatsPanel(w));
  return;
 }
 if(profileEdit&&w?.status==='ready'){slot.replaceChildren(profileEditor(w));return}
 const a=profileIdentity(name,card,subtitle,owner?(w?.stats?.achievements||0):spDone()),actions=el('div','pd-action-row');
 if(owner){const edit=button('Profil bearbeiten',()=>{if(w?.status==='ready'){profileEdit={draft:cleanProfileCard(w.card),busy:false,message:''};renderProfileIdentity()}},'pd-primary');edit.disabled=w?.status!=='ready';actions.append(edit)}
 actions.append(button(OL.me?'Konto verwalten':'Anmelden oder registrieren',()=>olOpen(),owner?'pd-button':'pd-primary'));slot.replaceChildren(a,actions);
 if(w?.status==='loading')slot.append(el('p','pd-muted','Profil wird geladen …'));
 if(w?.status==='error')slot.append(el('p','pd-muted','Profilgestaltung ist momentan nicht verfügbar.'));
}
function profileFriends(){
 const section=el('section','pd-profile-friends'),ids=profileAccount()&&OL.blocksReady?Object.keys(OL.F).filter(canViewFriend).sort((a,b)=>olNameOf(a).localeCompare(olNameOf(b),'de')):[];
 section.append(el('h2','','Freunde ('+ids.length+')'));
 if(!ids.length){section.append(el('p','pd-muted',OL.me?'Keine Freunde.':'Melde dich an, um Freunde hinzuzufügen.'));return section}
 const list=el('div','pd-profile-friend-list');
 for(const uid of ids){const name=olNameOf(uid),b=button('',()=>openFriendProfile(uid),'pd-profile-friend-link');b.append(profileAvatar(name,profileDefault(),false),el('strong','',name),el('small','',OL.P[uid]?'Online':'Offline'),el('span','','›'));list.append(b)}
 section.append(list);return section;
}
// Profile statistics are a narrow projection of acknowledged cloud progress.
// The summary is not a trusted competitive score and never contains private saves.
const publicStatKeys=['matches','wins','achievements','favorites','reaction'];
const validProfileInt=(v,max=2147483647)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
function profileSummaryFromProgress(p){
 if(!p||!validProfileInt(p.rs,Number.MAX_SAFE_INTEGER)||!validProfileInt(p.ts,Number.MAX_SAFE_INTEGER)||p.ts===0)return null;
 return {rs:p.rs,ts:p.ts,matches:profileNumber(p.pl),
  wins:profileNumber(Object.values(p.st||{}).reduce((sum,v)=>sum+profileNumber(v?.[0]),0)),
  achievements:profileNumber(Object.keys(ACI).filter(k=>p.ach?.[k]).length),
  favorites:profileNumber(new Set(Object.values(p.fav||{}).filter(id=>typeof id==='string'&&game(id))).size),
  reaction:profileNumber(p.rc)};
}
function cleanPublicStats(raw){
 if(!raw||!publicStatKeys.every(k=>validProfileInt(raw[k]))||!validProfileInt(raw.rs,Number.MAX_SAFE_INTEGER)||!validProfileInt(raw.ts,Number.MAX_SAFE_INTEGER)||!raw.ts)return null;
 const result={rs:raw.rs,ts:raw.ts};for(const k of publicStatKeys)result[k]=raw[k];
 if(validProfileInt(raw.first)&&validProfileInt(raw.firstAt,Number.MAX_SAFE_INTEGER)&&raw.firstAt>0&&typeof raw.partial==='boolean')Object.assign(result,{first:raw.first,firstAt:raw.firstAt,partial:raw.partial});
 return result;
}
function mergePublicStats(previous,summary,rank){
 const old=cleanPublicStats(previous);
 // Another device may already have published a newer confirmed progress generation.
 if(old&&(old.rs>summary.rs||old.rs===summary.rs&&old.ts>summary.ts))return;
 const next={...summary};
 if(old?.rs===summary.rs&&old.firstAt)Object.assign(next,{first:old.first,firstAt:old.firstAt,partial:old.partial});
 if(rank&&(!next.firstAt||rank.firstAt>=next.firstAt))Object.assign(next,rank);
 if(old&&Object.keys(next).every(k=>next[k]===old[k])&&Object.keys(old).length===Object.keys(next).length)return;
 return next;
}
function friendStatsPanel(w){
 const live=w.stats,legacy=w.card.stats,v=live||legacy||{};
 const stats=el('div','pd-stats'),section=el('section','pd-friend-stats');
 const rank=live?.firstAt?live.partial?(live.first?fmt.format(live.first)+'+':'–'):fmt.format(live.first):'–';
 for(const [label,value,key] of [
  ['Gespielte Matches',v.matches,'matches'],['Siege Spieler 1',v.wins,'wins'],['Favoriten',v.favorites,'favorites'],['Erfolge',v.achievements,'achievements'],
  ['Beste Reaktion',v.reaction>0?fmt.format(v.reaction)+' ms':'–','reaction'],['1. Plätze in Ranglisten',rank,'first']
 ]){
  const b=el('div','pd-stat');b.dataset.friendStat=key;b.append(el('strong','',typeof value==='number'?fmt.format(value):value??'–'),el('span','',label));
  if(key==='first'&&live?.firstAt)b.append(el('small','pd-muted',(live.partial?'Teilweise abrufbar · ':'')+'Stand '+new Date(live.firstAt).toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'})));
  stats.append(b);
 }
 section.append(el('h3','','Spielstatistik'),stats);
 if(!live)section.append(el('p','pd-muted',w.statsStatus==='loading'?'Spielstatistik wird geladen …':legacy?'Älterer Statistikstand · automatische Aktualisierung steht noch aus.':'Noch keine synchronisierte Statistik verfügbar.'));
 return section;
}
function confirmedProfileState(){
 const uid=profileAccount();
 if(!uid||!OL.pready||!OL.db||!progState||progState.uid!==uid)return null;
 const summary=profileSummaryFromProgress(progState.ack);
 return summary?{uid,db:OL.db,summary,progress:progState.ack}:null;
}
let profileRankScan=null,profileStatsSync=null,rankMenuOwner='',rankMenuSince=0;
function profileRankState(){
 const confirmed=confirmedProfileState(),r=root.FriendRanks;
 if(!confirmed||!OL.blocksReady||!r?.earnedBoards)return null;
 const {uid,db,progress,summary}=confirmed;
 const friends=Object.fromEntries(Object.keys(OL.F).filter(canViewFriend).sort().map(uid=>[uid,true]));
 const high=Object.fromEntries(r.earnedBoards(progress.high).map(({m,value})=>[m.key,value]));
 return {uid,db,friends,allowed:olAllowed,high,key:JSON.stringify([uid,summary.rs,Object.keys(friends),high])};
}
function syncProfileStats(){
 const state=confirmedProfileState();
 if(!state||OL.firebaseConnected===false){if(!state)profileStatsSync=null;return}
 const {uid,db,summary}=state,rankState=profileRankState(),scan=profileRankScan;
 const rank=scan&&scan.key===rankState?.key&&scan.db===db&&!scan.pending&&scan.result
  ?{first:profileNumber(scan.result.first),firstAt:scan.finished,partial:scan.result.uncertain>0}:null;
 let sync=profileStatsSync;
 if(!sync||sync.uid!==uid||sync.db!==db)sync=profileStatsSync={uid,db,pending:false,sent:'',retryAt:0};
 const signature=JSON.stringify([summary,rank]);
 if(sync.pending||sync.sent===signature||Date.now()<sync.retryAt)return;
 sync.pending=true;
 const active=()=>profileStatsSync===sync&&profileAccount()===uid&&OL.db===db&&OL.pready&&progState?.uid===uid;
 Promise.resolve().then(()=>{
  if(!active())return;
  return db.ref('users/'+uid+'/profileStats').transaction(previous=>active()?mergePublicStats(previous,summary,rank):undefined,undefined,false);
 }).then(()=>{if(active()){sync.sent=signature;sync.retryAt=0}},()=>{if(active())sync.retryAt=Date.now()+60000}).finally(()=>{sync.pending=false});
}
function refreshProfileRanks(){
 const own=route==='profile'&&!friendProfileUid;
 const box=own?profile.querySelector('[data-profile-first]'):null;
 const value=box?.querySelector('strong'),note=box?.querySelector('small'),state=profileRankState();
 if(!state||OL.firebaseConnected===false){
  profileRankScan=null;if(value){value.textContent='–';note.textContent=!profileAccount()?'Anmelden, um Freunde zu vergleichen':OL.firebaseConnected===false?'Keine Verbindung':'Ranglisten werden vorbereitet'}return;
 }
 if(rankMenuOwner!==state.uid){rankMenuOwner=state.uid;rankMenuSince=Date.now()}
 // Basic stats are synced independently. Delay background score reads to avoid
 // blocking the initial menu; opening one's profile requests them immediately.
 if(!own&&Date.now()-rankMenuSince<15000)return;
 if(document.hidden||document.body.classList.contains('playing'))return;
 let scan=profileRankScan;
 const current=()=>profileRankScan===scan&&profileAccount()===state.uid&&OL.db===state.db&&OL.blocksReady&&OL.pready&&OL.firebaseConnected!==false&&!document.hidden&&!document.body.classList.contains('playing')&&profileRankState()?.key===state.key;
 if(!scan||scan.key!==state.key||scan.db!==state.db||(!scan.pending&&Date.now()-scan.finished>120000)){
  scan=profileRankScan={key:state.key,db:state.db,pending:true,finished:0,result:null};
  root.FriendRanks.countFirstPlaces(state,current).then(result=>{
   if(profileRankScan!==scan)return;
   if(!result||!current()){profileRankScan=null;return}
   scan.pending=false;scan.finished=Math.max(1,Math.floor(olNow()));scan.result=result;
   syncProfileStats();refreshProfileRanks();
  }).catch(()=>{if(profileRankScan===scan){scan.pending=false;scan.finished=Date.now();scan.result=null;refreshProfileRanks()}});
 }
 if(!value)return;
 if(scan.pending){value.textContent='…';note.textContent='Ranglisten werden verglichen';return}
 if(!scan.result){value.textContent='–';note.textContent='Ranglisten nicht abrufbar';return}
 const {first,uncertain}=scan.result;
 value.textContent=uncertain?(first?fmt.format(first)+'+':'–'):fmt.format(first);
 note.textContent=uncertain?'Teilweise nicht abrufbar':!Object.keys(state.friends).length?'Keine Freunde':'';
}
function renderProfile(){
 profile.dataset.account=OL.me||'';profile.replaceChildren(el('div','pd-profile-top'));renderProfileIdentity();if(friendProfileUid)return;
 const stats=el('div','pd-stats'),values=ownProfileStats();
 for(const [label,value,key] of [['Gespielte Matches',values.matches,'matches'],['Siege Spieler 1',values.wins,'wins'],['Favoriten',S.fav.length,'favorites'],['Erfolge',values.achievements,'achievements']]){const box=el('div','pd-stat');box.dataset.ownStat=key;box.append(el('strong','',fmt.format(value)),el('span','',label));stats.append(box)}
 const reaction=el('div','pd-stat');reaction.dataset.profileReaction='';reaction.append(el('strong','',Number.isFinite(S.rc)&&S.rc>0?fmt.format(S.rc)+' ms':'–'),el('span','','Beste Reaktion'));
 const first=el('div','pd-stat');first.dataset.profileFirst='';first.append(el('strong','','–'),el('span','','1. Plätze in Ranglisten'),el('small','pd-muted',''));
 stats.append(reaction,first);profile.append(profileXpPanel(values.achievements),stats,profileFriends(),profileAchievements());refreshProfileRanks();
 const records=profileRecords();if(records)profile.append(records);
}
function openFriendProfile(uid){
 if(document.body.classList.contains('playing')){toast('Öffne das Profil nach dem Spiel.');return false}
 if(!canViewFriend(uid)){toast('Das Profil ist nur für bestätigte Freunde sichtbar.');return false}
 navigate('profile',{friend:uid});return true;
}
let lastProfileFriends='';
function refreshProfileAccess(){
 if(route!=='profile')return;
 if(profile.dataset.account!==(OL.me||'')||profileWatch&&profileWatch.owner!==profileAccount()){friendProfileUid=null;stopProfileWatch();renderProfile();return}
 if(friendProfileUid&&!canViewFriend(friendProfileUid)){stopProfileWatch();renderProfileIdentity();return}
 if(!friendProfileUid){
  if(profileAccount()&&!profileWatch)renderProfileIdentity();
  const stats=ownProfileStats();for(const [key,value] of Object.entries({...stats,favorites:S.fav.length})){const node=profile.querySelector('[data-own-stat="'+key+'"] strong');if(node)node.textContent=fmt.format(value)}
  const xpPanel=profile.querySelector('.pd-xp-panel');if(xpPanel&&xpPanel.querySelector('.pd-xp-head span')?.textContent!==fmt.format(xpForAchievements(stats.achievements))+' XP')xpPanel.replaceWith(profileXpPanel(stats.achievements));
  const reaction=profile.querySelector('[data-profile-reaction] strong');if(reaction)reaction.textContent=Number.isFinite(S.rc)&&S.rc>0?fmt.format(S.rc)+' ms':'–';
  refreshProfileRanks();
  const signature=JSON.stringify([OL.blocksReady,Object.keys(OL.F||{}).filter(canViewFriend).map(u=>[u,olNameOf(u),!!OL.P[u]])]);
  if(signature!==lastProfileFriends){lastProfileFriends=signature;profile.querySelector('.pd-profile-friends')?.replaceWith(profileFriends())}
 }
}
let globalSettingsSignature='',gameSettingsSignature='',cloudManagerKey='';
function refreshCloud(force=false){
 const s=root.GameSaves?.getStatus(),signed=!!s?.signedIn,loading=!!s?.loading||signed&&!s?.ready,conflicts=s?.items?.filter(i=>i.state==='conflict').length||0,pending=s?.items?.some(i=>i.state==='pending'),offline=navigator.onLine===false;
 const status=cloudBusy?'Spielstände werden abgeglichen':!signed?'Nicht angemeldet':loading?'Spielstände werden geladen':conflicts?'Auswahl erforderlich':offline?'Offline – auf diesem Gerät gespeichert':pending?'Abgleich läuft oder steht noch aus':'Automatischer Abgleich aktiv';
 const explanation=!signed?'Nur lokal gespeichert.':conflicts?'Bitte Spielstand auswählen.':'';
 if(cloudStatus.textContent!==status)cloudStatus.textContent=status;
 if(cloudExplain.textContent!==explanation)cloudExplain.textContent=explanation;cloudExplain.hidden=!explanation;
 cloudStatus.dataset.state=conflicts?'warn':signed&&!loading&&!pending&&!offline?'ok':'neutral';
 cloudAction.hidden=!signed;cloudAction.disabled=cloudBusy||!signed||loading||offline;cloudLogin.hidden=signed;
 const key=JSON.stringify([s?.account,signed,loading]);
 if(cloudDetails.open&&(key!==cloudManagerKey||!cloudHost.firstChild)){root.GameSaveConflictUI?.closeInline?.(cloudHost);cloudManagerKey=key;root.GameSaveConflictUI?.openManager(cloudHost)}
}
function drawGlobalSettings(force=false,focusIndex){
 const sig=JSON.stringify([OL.me,S.cpu,S.d,S.t,S.theme,S.anim,S.menuAnim,S.snd,S.vm,S.rot,S.ori,S.side,S.sk,S.oc,S.ach,SP.rst,!!(document.fullscreenElement||document.webkitFullscreenElement)]);
 if(!force&&sig===globalSettingsSignature)return;
 globalSettingsSignature=sig;
 const source=el('div');source.innerHTML=spSet();
 const groups=[];let current=null;
 for(const node of [...source.children]){
  if(node.classList.contains('spg')){current=el('section','pd-settings-group');const title=({Spiel:'Allgemeine Spieloptionen','Anzeige & Ton':'Darstellung und Ton','Ping Pong & Air Hockey':'Spielfeld und Steuerung',Farben:'Spielerfarben',Daten:'Fortschritt zurücksetzen'})[node.textContent]||node.textContent;current.append(el('h2','',title));if(title==='Fortschritt zurücksetzen')current.classList.add('pd-settings-danger');groups.push(current)}
  else current?.append(node);
 }
 const oldGroups=[...settingsPanel.children];
 const sameStructure=oldGroups.length===groups.length&&oldGroups.every((group,i)=>group.children.length===groups[i].children.length&&group.firstElementChild.textContent===groups[i].firstElementChild.textContent);
 const tone=track=>{
  const selected=Number(track.dataset.to),buttons=[...track.querySelectorAll('button')],label=track.getAttribute('aria-label');
  const palette=label==='Schwierigkeit'?['#76ad80','#d3af54','#d66d57','#68aeb0']:label==='Darstellung'?['#68aeb0','#d3af54','#759fcb']:['#a8a99d','#76ad80','#759fcb'];
  const binary=buttons.length===2&&buttons.some(b=>b.textContent.trim()==='Aus');
  const color=binary?(buttons[selected]?.textContent.trim()==='Aus'?'#a8a99d':'#76ad80'):palette[selected]||'#68aeb0';
  track.style.setProperty('--i',String(selected));track.style.setProperty('--c',color);
  track.classList.toggle('pd-switch-track',binary);
  for(const [i,b] of buttons.entries())b.tabIndex=i===selected?0:-1;
 };
 if(!sameStructure){settingsPanel.replaceChildren(...groups);settingsPanel.querySelectorAll('.spsl').forEach(tone)}
 else for(const [i,group] of oldGroups.entries()){
  const fresh=[...groups[i].children],existing=[...group.children];
  for(const [j,node] of existing.entries()){
   const next=fresh[j],track=node.querySelector('.spsl'),newTrack=next.querySelector('.spsl');
   if(track&&newTrack&&track.children.length===newTrack.children.length&&track.getAttribute('aria-label')===newTrack.getAttribute('aria-label')){
    const label=node.querySelector('.spl'),newLabel=next.querySelector('.spl');if(label&&newLabel&&label.innerHTML!==newLabel.innerHTML)label.replaceChildren(...newLabel.childNodes);
    track.dataset.to=newTrack.dataset.to;track.dataset.cto=newTrack.dataset.cto;
    for(const [k,btn] of [...track.children].entries()){const freshBtn=newTrack.children[k];btn.className=freshBtn.className;btn.setAttribute('aria-checked',freshBtn.getAttribute('aria-checked'));if(btn.textContent!==freshBtn.textContent)btn.textContent=freshBtn.textContent}
    tone(track);
   }else if(node.outerHTML!==next.outerHTML)node.replaceWith(next);
  }
 }
 if(focusIndex!==undefined)settingsPanel.querySelectorAll('button')[focusIndex]?.focus();
}
settingsPanel.onclick=e=>spHandle(e,settingsPanel,ix=>{drawGlobalSettings(true,ix);renderSettings()},()=>route==='settings'&&!document.body.classList.contains('playing'));
// All choices support clicking, arrow keys and optional drag-to-select.
// Touch scrolling is left intact until a deliberate horizontal gesture.
let trackDrag=null,ignoreTrackClickUntil=0;
const trackIndex=(track,x)=>{const rect=track.getBoundingClientRect();return Math.max(0,Math.min(track.children.length-1,Math.floor((x-rect.left)/Math.max(1,rect.width)*track.children.length)))};
settingsPanel.addEventListener('keydown',e=>{
 const track=e.target.closest('.spsl');if(!track||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 e.preventDefault();e.stopPropagation();
 const current=Number(track.dataset.to),last=track.children.length-1,index=e.key==='Home'?0:e.key==='End'?last:(current+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+last+1)%(last+1);
 track.children[index]?.click();
},true);
settingsPanel.addEventListener('pointerdown',e=>{
 const track=e.target.closest('.spsl');if(!track||e.button!==0||!e.isPrimary)return;
 trackDrag={track,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
});
settingsPanel.addEventListener('pointermove',e=>{
 const drag=trackDrag;if(!drag||drag.id!==e.pointerId)return;
 const dx=Math.abs(e.clientX-drag.x),dy=Math.abs(e.clientY-drag.y);
 if(!drag.moved){if(dy>8&&dy>dx){trackDrag=null;return}if(dx<7)return;drag.moved=true;try{drag.track.setPointerCapture(e.pointerId)}catch(_){}drag.track.classList.add('is-dragging')}
 drag.track.style.setProperty('--i',String(trackIndex(drag.track,e.clientX)));
});
function finishTrackDrag(e,commit){
 const drag=trackDrag;if(!drag||drag.id!==e.pointerId)return;trackDrag=null;
 if(!drag.moved)return;
 drag.track.classList.remove('is-dragging');drag.track.style.setProperty('--i',drag.track.dataset.to);
 if(commit){ignoreTrackClickUntil=performance.now()+400;drag.track.children[trackIndex(drag.track,e.clientX)]?.click()}
}
settingsPanel.addEventListener('pointerup',e=>finishTrackDrag(e,true));
settingsPanel.addEventListener('pointercancel',e=>finishTrackDrag(e,false));
settingsPanel.addEventListener('lostpointercapture',e=>finishTrackDrag(e,false));
settingsPanel.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest('.spsl')&&performance.now()<ignoreTrackClickUntil){e.stopImmediatePropagation();e.preventDefault();ignoreTrackClickUntil=0}},true);
function renderSettings(){
 drawGlobalSettings();refreshCloud();
 const saved=readPrefs(),sig=JSON.stringify([OL.me,S.cpu,S.d,S.t,saved]);
 if(sig===gameSettingsSignature)return;
 const opened=new Set([...settingsList.querySelectorAll('details[open]')].map(e=>e.dataset.id));
 settingsList.replaceChildren();
 for(const g of GAMES){
  const row=el('details','pd-setting-row pd-game-setting'),summary=el('summary','pd-settings-summary'),name=el('strong','',g.n),values=el('small','pd-game-setting-values'),{options,prefs,driftSelect}=buildStartOptions(g,saved[g.id]||{});
  if(!options.children.length)continue;
  row.dataset.id=g.id;row.open=opened.has(g.id);row.style.setProperty('--game-accent',gameAccent(g));
  const describe=()=>{const fields=[...options.querySelectorAll('label:not([hidden]) select')];values.textContent=fields.length?fields.map(s=>s.selectedOptions[0]?.textContent).filter(Boolean).join(' · '):'Startoptionen im Spiel festgelegt'};
  describe();summary.append(name,values);row.append(summary);
  if(options.children.length){
   options.addEventListener('change',()=>{const choice=prefs();writePref(g.id,g.id==='driftduell'?{...choice,variant:driftSelect.value}:choice);describe();gameSettingsSignature=JSON.stringify([OL.me,S.cpu,S.d,S.t,readPrefs()])});
   row.append(options);
   row.append(button('Allgemeine Werte verwenden',()=>{writePref(g.id,null);gameSettingsSignature='';renderSettings();settingsList.querySelector('[data-id="'+g.id+'"] summary')?.focus()},'pd-link'));
  }
  settingsList.append(row);
 }
 gameSettingsSignature=sig;
}
function renderUpdates(){
 updateList.replaceChildren();const entries=root.Play2GetherUpdates?.entries||[];
 for(const item of [...entries].reverse()){const row=el('article','pd-update');row.append(el('h3','',item.title),el('p','',item.body));updateList.append(row)}
}
function render(){
 if(!cur&&!launchPending)restoreLaunchPrefs();
 if(route==='all')renderCatalog();
 if(route==='home')renderHome();renderSocial(true);
 if(route==='multi')multiGrid.replaceChildren(...GAMES.filter(g=>modes(g).online||modes(g).versus).map(g=>card(g)));
 if(route==='ranks')rankGrid.replaceChildren(...GAMES.filter(g=>root.FriendRanks?.eligible(g.id)).map(g=>card(g,{ranking:true,compact:true})));
 if(route==='profile')renderProfile();if(route==='settings')renderSettings();if(route==='updates')renderUpdates();
}
const titles={home:'Startseite',all:'Alle Spiele',multi:'Multiplayer',ranks:'Ranglisten',profile:'Dein Profil',settings:'Einstellungen',updates:'Update-Historie'};
function navigate(id,{keepSearch=false,focus=false,friend=null}={}){
 if(!Object.hasOwn(sections,id))return;
 const changed=route!==id;const nextFriend=id==='profile'?friend:null;if(id!=='profile'||nextFriend!==friendProfileUid||route!=='profile')stopProfileWatch();friendProfileUid=nextFriend;route=id;if(id!=='all'&&!keepSearch)search.value='';
 for(const [k,s] of Object.entries(sections)){s.hidden=k!==route;const b=navButtons[k];if(k===route)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}
 title.textContent=friendProfileUid?'Freundesprofil':titles[id];render();
 if(changed&&S.menuAnim!==0&&!root.matchMedia?.('(prefers-reduced-motion: reduce)').matches&&head.animate){head.getAnimations?.().forEach(a=>a.cancel());head.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:170,easing:'ease-out'})}
 refreshPlaytime();
 if(id==='multi'){refreshResumePanel();void refreshPublicLobbies();void refreshHistory()}
 if(id!=='settings'){SP.rst=0;clearTimeout(SP.t);if(cloudDetails.open)cloudDetails.open=false;root.GameSaveConflictUI?.closeInline?.(cloudHost)}
 if(focus){title.tabIndex=-1;title.focus({preventScroll:true})}
 window.scrollTo({top:0,behavior:'instant'});
}
search.oninput=()=>{if(route!=='all'){mode='all';genre='all';genres.value='all';favoriteOnly=false;navigate('all',{keepSearch:true})}else renderCatalog()};
search.addEventListener('keydown',e=>{if(e.key==='Escape'){search.value='';renderCatalog()}});
function selectField(label,values,current){
 const wrap=el('div','pd-field pd-choice-field'),heading=el('span','pd-choice-label',label),s=el('select','pd-select');s.setAttribute('aria-label',label);s.hidden=true;s.tabIndex=-1;
 for(const [value,name] of values){const o=el('option','',name);o.value=String(value);s.append(o)}if([...s.options].some(o=>o.value===String(current)))s.value=String(current);
 const choices=el('div','pd-choice-grid');choices.setAttribute('role','group');choices.setAttribute('aria-label',label+' auswählen');
 const expanded=values.length<=8,disclosure=el('details','pd-choice-disclosure'),summary=el('summary','pd-choice-summary'),query=el('input','pd-select pd-choice-search');query.type='search';query.placeholder='Suchen …';query.setAttribute('aria-label',label+' suchen');
 const tiles=values.map(([value,name])=>{const b=button(name,()=>{if(s.disabled)return;s.value=String(value);s.dispatchEvent(new Event('change',{bubbles:true}));if(!expanded)disclosure.open=false},'pd-choice-tile');return {b,value:String(value),name:String(name)}});
 function sync(){summary.textContent=(tiles.find(t=>t.value===s.value)?.name||'Auswählen')+'  ·  Ändern';for(const t of tiles){t.b.setAttribute('aria-pressed',String(t.value===s.value));t.b.disabled=s.disabled}}
 const valueProp=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value'),disabledProp=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'disabled');
 for(const [key,prop] of [['value',valueProp],['disabled',disabledProp]])if(prop?.get&&prop?.set)Object.defineProperty(s,key,{configurable:true,get(){return prop.get.call(s)},set(v){prop.set.call(s,v);sync()}});
 s.addEventListener('change',sync);choices.append(...tiles.map(t=>t.b));sync();wrap.append(heading,s);
 if(expanded)wrap.append(choices);else{query.oninput=()=>{const term=query.value.trim().toLocaleLowerCase('de');for(const t of tiles)t.b.hidden=!t.name.toLocaleLowerCase('de').includes(term)};disclosure.append(summary,query,choices);wrap.append(disclosure)}
 return [wrap,s]
}
function startGoal(id,value){if(id==='mini'&&root.LazyGames?.has(id)&&!root.LazyGames.ready(id))return value+' Bahnen';return goalOf(id,value)}
function buildStartOptions(g,saved=readPrefs()[g.id]||{}){
 const id=g.id,caps=modes(g),options=el('div','pd-detail-options'),internalSetup=id==='werwolf'||(ROOMG.includes(id)&&id!=='fabrik'),fixedDifficulty=!!g.campaign||internalSetup||['fabrik','pulsecircuit'].includes(id),choices=(g.soloOnly||id==='fabrik'||id==='garagerepublic')?[[2,'Solo']]:[[0,'2 Spieler'],[1,'Computer'],...(caps.solo?[[2,'Solo']]:[])];
 const [mRow,mSelect]=selectField('Spielmodus',choices,saved.cpu??S.cpu);
 const [dRow,dSelect]=selectField('Schwierigkeit',[[0,'Einfach'],[1,'Normal'],[2,'Schwer'],[3,'Adaptiv']],saved.d??S.d);
 const [tRow,tSelect]=selectField('Spielziel',[[3,'Ziel 3'],[5,'Ziel 5'],[7,'Ziel 7']].map(([v,n])=>[v,startGoal(id,v)||n]),saved.t??S.t);
 const [driftRow,driftSelect]=selectField('Variante',[['endless','Endlos'],['race','Race']],saved.variant||'endless');
 const updateOptions=()=>{const race=id==='driftduell'&&driftSelect.value==='race';mRow.hidden=race;dRow.hidden=race;tRow.hidden=race||(['snakes','sudoku'].includes(id)&&Number(mSelect.value)===2)};
 if(!caps.coop&&!internalSetup){if(id==='driftduell')options.append(driftRow);if(choices.length>1)options.append(mRow);if(!fixedDifficulty)options.append(dRow);if(!fixedDifficulty&&startGoal(id,3))options.append(tRow);mSelect.onchange=updateOptions;driftSelect.onchange=updateOptions;updateOptions()}
 const prefs=()=>({cpu:internalSetup?S.cpu:Number(mSelect.value),d:fixedDifficulty||dRow.hidden?S.d:Number(dSelect.value),t:fixedDifficulty||!startGoal(id,3)||tRow.hidden?S.t:Number(tSelect.value)});
 return {options,prefs,driftSelect,updateOptions};
}
function openDetail(id){
 const g=game(id);if(!g)return;
 previousFocus=document.activeElement;detailGame=id;detail.style.setProperty('--game-accent',gameAccent(g));detailShell.replaceChildren(detailClose);
 const top=el('div','pd-detail-top'),pic=cover(g),copy=el('div','pd-detail-copy'),caps=modes(g);
 const h=el('h2','',g.n);h.id='pd-detail-title';detail.setAttribute('aria-labelledby',h.id);
 copy.append(el('span','pd-eyebrow',g.cat),h,el('p','',g.d),progress(g));top.append(pic,copy);detailShell.append(top);
 const tags=el('div','pd-detail-tags');for(const [k,label] of Object.entries(modeLabels))if(caps[k])tags.append(el('span','pd-tag',label));detailShell.append(tags);
 const info=el('div','pd-detail-info'),rules=RULES[id]||g.soloRules;if(rules&&rules!==g.d)info.append(el('h3','','Spielregeln'),el('p','',rules));if(g.h)info.append(el('h3','','Steuerung'),el('p','',g.h));if(info.children.length)detailShell.append(info);
 const {options,prefs,driftSelect}=buildStartOptions(g);if(options.children.length)detailShell.append(el('h3','','Startoptionen'),options);
 const launch=async()=>{if(launchPending||OL.sess||OL.out){toast('Beende zuerst die laufende Aktion.');return}
  if(root.GameSaves?.loading||root.GameSaves?.ownerReady===false){toast('Spielstand wird noch geladen.');return}
  detail.close();cup=null;if(id==='werwolf'){start(id,1);return}if(caps.coop){olOpenGame(id);return}
  const choice=prefs(),owner=OL.me||null;restoreLaunchPrefs();launchPrefs={owner,defaults:{cpu:S.cpu,d:S.d,t:S.t}};launchPending=true;Object.assign(S,choice);writePref(id,id==='driftduell'?{...choice,variant:driftSelect.value}:choice);
  try{const opened=await start(id,1,{mode:id==='driftduell'?driftSelect.value:undefined});if(opened!==true||!cur||gdef?.id!==id)restoreLaunchPrefs()}
  catch(error){restoreLaunchPrefs();toast('Spiel konnte nicht gestartet werden.');console.error(error)}
  finally{launchPending=false;if(!cur)restoreLaunchPrefs()}
 };
 const row=el('div','pd-action-row');row.append(button(caps.coop?'Koop starten':S.rec.includes(id)?'Weiterspielen':'Spielen',launch,'pd-primary'));
 if(caps.online&&!caps.coop)row.append(button('Online spielen',()=>{detail.close();if(id==='quiz'||id==='werwolf')void start(id,1,{mode:'online'});else olOpenGame(id)}));
 if(root.FriendRanks?.eligible(id))row.append(button('Rangliste',()=>{detail.close();friendRankOpen(id)}));
 detailShell.append(row);if(!detail.open)detail.showModal();detailClose.focus();
}
// Keyboard and standard gamepad navigation. Gamepad gameplay is limited to tested keyboard-style local controls.
const supported=new Set(['pong','hockey','tennis','snakes','blocks','sumo','micro','racing','ice','volley','bball','kicker','tug','react']);
const focusables=scope=>[...scope.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex="0"],summary')].filter(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden'&&!n.closest('[hidden]'));
function activeScope(){return [...document.querySelectorAll('dialog[open]')].at(-1)||($('#sp').classList.contains('on')?$('#sp'):$('#olp').classList.contains('on')?$('#olp'):document.body.classList.contains('playing')?$('#ov'):menuEl)}
function moveFocus(direction,scope=activeScope()){
 const nodes=focusables(scope),a=document.activeElement;if(!nodes.length)return;
 if(!nodes.includes(a)){nodes[0].focus();return}
 if(a.matches('input,select,textarea')){const i=nodes.indexOf(a),next=nodes[(i+(direction==='left'||direction==='up'?-1:1)+nodes.length)%nodes.length];next.focus();return}
 const r=a.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 const candidates=nodes.filter(n=>n!==a).map(n=>{const q=n.getBoundingClientRect(),dx=q.left+q.width/2-x,dy=q.top+q.height/2-y,forward=direction==='left'?-dx:direction==='right'?dx:direction==='up'?-dy:dy,side=direction==='left'||direction==='right'?Math.abs(dy):Math.abs(dx);return {n,forward,cost:Math.abs(forward)+side*2.7}}).filter(v=>v.forward>3).sort((a,b)=>a.cost-b.cost);
 candidates[0]?.n.focus();
}
document.addEventListener('keydown',e=>{
 if(document.body.classList.contains('playing')||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,select,textarea,[contenteditable]'))return;
 const dir=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'})[e.key];if(dir&&(menuEl.contains(e.target)||detail.contains(e.target))){e.preventDefault();moveFocus(dir)}
 if(e.key==='/'&&!detail.open&&activeScope()===menuEl){e.preventDefault();search.focus()}
});
let held=new Set(),physical=new Set(),lastButtons=new Set(),lastDir='',lastAt=0,pollTimer=0;
function releasePad(){for(const k of held)if(!physical.has(k))rKey(k,0);held.clear()}
document.addEventListener('keydown',e=>{if(e.isTrusted)physical.add(e.code)},true);document.addEventListener('keyup',e=>{if(e.isTrusted)physical.delete(e.code)},true);
function pollPad(){
 if(document.hidden||!document.hasFocus()){releasePad();lastButtons.clear();lastDir='';return}
 const pad=Array.from(navigator.getGamepads?.()||[]).find(p=>p&&p.connected&&p.mapping==='standard');
 if(!pad){releasePad();lastButtons.clear();lastDir='';return}
 const down=i=>!!pad.buttons[i]?.pressed,buttons=new Set([0,1,2,3,9].filter(down)),pressed=i=>buttons.has(i)&&!lastButtons.has(i),axis=pad.axes||[];
 const left=down(14)||axis[0]<-.55,right=down(15)||axis[0]>.55,up=down(12)||axis[1]<-.55,downDir=down(13)||axis[1]>.55;
 const direction=up?'up':downDir?'down':left?'left':right?'right':'',playing=document.body.classList.contains('playing'),scope=activeScope();
 const inputGame=playing&&!ON&&cur&&!idle&&!over&&supported.has(gdef?.id)&&scope===$('#ov')&&getComputedStyle(scope).display==='none';
 if(inputGame){
  const want=new Set();if(left)want.add('KeyA');if(right)want.add('KeyD');if(up)want.add('KeyW');if(downDir)want.add('KeyS');if(down(0))want.add('Space');if(gdef.id==='bball'&&down(2))want.add('ShiftLeft');
  for(const k of held)if(!want.has(k)&&!physical.has(k))rKey(k,0);
  for(const k of want)if(!held.has(k)&&!physical.has(k))rKey(k,1);
  held=want;
 }else{
  releasePad();
  if(direction&&(direction!==lastDir||performance.now()-lastAt>220)){moveFocus(direction,scope);lastAt=performance.now()}
  if(pressed(0)){const active=document.activeElement;if(focusables(scope).includes(active)){if(active.tagName==='BUTTON'||active.matches('input[type=checkbox]'))active.click();else if(active.tagName==='SELECT'&&active.options.length){active.selectedIndex=(active.selectedIndex+1)%active.options.length;active.dispatchEvent(new Event('change',{bubbles:true}))}}else focusables(scope)[0]?.focus()}
  if(pressed(1)&&detail.open)detail.close();else if(pressed(1)&&!playing&&scope===menuEl)navigate('home');
 }
 lastDir=direction;lastButtons=buttons;
}
function startPad(){if(!pollTimer)pollTimer=setInterval(pollPad,70)}
root.addEventListener('gamepadconnected',startPad);root.addEventListener('gamepaddisconnected',()=>{releasePad();if(!Array.from(navigator.getGamepads?.()||[]).some(Boolean)){clearInterval(pollTimer);pollTimer=0}});
root.addEventListener('blur',()=>{physical.clear();releasePad()});document.addEventListener('visibilitychange',()=>{if(document.hidden)releasePad()});
if(Array.from(navigator.getGamepads?.()||[]).some(Boolean))startPad();
root.PlatformDashboard={render,renderSocial,navigate,openDetail,openFriendProfile,refreshProfileAccess,syncProfileStats,modes,personal,globalPrefs,recordLaunch,supportedGamepads:[...supported]};
root.addEventListener('p2g-playtime-changed',refreshTimeCards);
document.addEventListener('visibilitychange',()=>{refreshPlaytime();if(!document.hidden){void playtime?.flush();refreshTimeCards()}});
root.addEventListener('pageshow',()=>{refreshPlaytime();void playtime?.flush()});
navigate('home');receiveLobbyLink();refreshPlaytime();
// Publish only after the new layout and initial route have been built.
menuEl.removeAttribute('inert');menuEl.removeAttribute('aria-busy');
document.documentElement.dataset.pdBoot='ready';
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>menuEl.style.setProperty('--pd-header-height',Math.ceil(header.getBoundingClientRect().height)+'px'));observer.observe(header)}
// Refresh small confirmed summaries and bounded friend-score comparisons while visible.
setInterval(()=>{if(!document.hidden&&!document.body.classList.contains('playing')){syncProfileStats();if(route!=='profile'||friendProfileUid)refreshProfileRanks();renderSocial();if(route==='home'){renderPersonalFocus();renderTrend();}refreshPlaytime();if(route==='home'&&homeHero.dataset.activityOwner!==(OL.me||'guest')){homeHero.dataset.activityOwner=OL.me||'guest';renderHome()}if(route==='multi'){refreshResumePanel();void refreshPublicLobbies();void refreshHistory()}if(route==='profile')refreshProfileAccess();if(route==='settings')renderSettings()}},2000);
// Stop live listeners during games, even if the dashboard is not being rendered.
new MutationObserver(()=>refreshPlaytime()).observe(document.body,{attributes:true,attributeFilter:['class']});
})(globalThis);
