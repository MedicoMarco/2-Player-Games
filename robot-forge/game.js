(function(root){
'use strict';
const M=root.RobotForgeModel,R=root.RobotForgeRenderer;
function create({stage,owner,online,peer}){
 const uid=owner(),storage='robot-forge:v1:'+uid;let blueprint=M.starter(),warning='',history=[],future=[],scene='garage',match=null,yaw=.65,selected={x:0,y:0,z:1},type='frame',dead=false,dirty=true;
 try{blueprint=M.load(localStorage.getItem(storage))}catch(_){warning='Lokaler Speicher nicht verfügbar.'}
 const net=peer?root.RobotForgeNet.session({role:peer.role,blueprint,send:peer.send}):null;
 if(net)scene='arena';
 const panel=document.createElement('section');panel.className='rf-panel';panel.setAttribute('aria-label','Robot Forge');stage.append(panel);stage.classList.add('rf-active');document.body.classList.add('rf-playing');
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const btn=(text,fn)=>{const b=el('button','rf-button',text);b.type='button';b.onclick=fn;return b};
 const head=el('header','rf-head'),title=el('div','');title.append(el('small','','ROBOT FORGE / DEVELOPMENT BUILD'),el('h2','','Deine Werkstatt'));const nav=el('nav','rf-nav');head.append(title,nav);
 const layout=el('div','rf-layout'),view=el('div','rf-view'),canvas=el('canvas','rf-canvas'),hud=el('div','rf-hud'),side=el('aside','rf-side'),notice=el('p','rf-notice');
 canvas.setAttribute('aria-label','Dreidimensionale Roboteransicht');view.append(canvas,hud);layout.append(view,side);panel.append(head,layout,notice);
 const held=new Set(),allowed=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
 const release=()=>held.clear();
 let rematchButton=null,lastSyncStatus='';
 const syncLabel=el('span','rf-sync');head.append(syncLabel);
 function syncStatus(){const state=root.GameSaves?.getStatus?.(),entry=state?.items?.find(x=>x.id==='robotforge');const label=state?.account!==uid||!state?.signedIn?'Nur lokal · dieses Gerät':entry?.state==='conflict'?'Cloud-Konflikt · im Menü klären':state.loading||entry?.state==='pending'?'Cloud-Abgleich ausstehend':'Cloud-Speicher verbunden';if(label!==lastSyncStatus){syncLabel.textContent=label;lastSyncStatus=label}}
 function down(e){if(scene!=='arena'||peer&&!peer.connected()||!allowed.has(e.code)||e.target.closest?.('input,select,textarea'))return;held.add(e.code);e.preventDefault()}
 function up(e){held.delete(e.code)}
 root.addEventListener('keydown',down);root.addEventListener('keyup',up);root.addEventListener('blur',release);document.addEventListener('visibilitychange',release);
 function persist(){if(owner()!==uid){warning='Konto gewechselt. Bitte Spiel neu öffnen.';return}try{localStorage.setItem(storage,JSON.stringify({version:1,blueprint}));root.GameSaves?.schedule();warning='Entwurf lokal gespeichert.'}catch(_){warning='Entwurf konnte nicht gespeichert werden.'}}
 function change(next){if(!next){warning='Nicht möglich: Platz, Verbindung oder Budget prüfen.';refresh();return}history.push(M.clone(blueprint));if(history.length>60)history.shift();future=[];blueprint=next;persist();refresh()}
 function switchScene(next,training=false){release();scene=next;match=next==='arena'?M.createMatch(blueprint,training):null;refresh()}
 function refresh(){
 dirty=true;syncStatus();notice.textContent=warning;title.lastChild.textContent=scene==='arena'?(net?'Online · Freundesduell':match.training?'Testgelände':'Arena · Kontrollpunkte'):'Deine Werkstatt';
 if(net){rematchButton=btn('Revanche',()=>{net.requestRematch();rematchButton.disabled=true;rematchButton.textContent='Bereit – warte auf Freund'});rematchButton.hidden=true;nav.replaceChildren(rematchButton,btn('Duell verlassen',peer.leave))}else nav.replaceChildren(btn('Werkstatt',()=>switchScene('garage')),btn('Testgelände',()=>switchScene('arena',true)),btn('KI-Duell',()=>switchScene('arena',false)),btn('Online spielen',online));
 side.replaceChildren();const s=M.stats(blueprint);
 if(scene==='garage'){
 side.append(el('h3','','Bauteile'),el('p','rf-stat',s.cost+' / '+M.budget+' Budget · '+blueprint.length+' Module · Antrieb '+s.drive+' · Schild '+s.shield+' · Energie '+s.energy));
 const list=el('div','rf-parts');for(const t of M.catalog.filter(t=>t.id!=='core')){const b=btn(t.name+' · '+t.cost,()=>{type=t.id;refresh()});b.setAttribute('aria-pressed',String(type===t.id));list.append(b)}side.append(list);
 const pos=el('div','rf-pos');for(const axis of ['x','y','z']){const row=el('div','rf-axis');row.append(btn('−',()=>{selected[axis]=Math.max(axis==='y'?0:-4,selected[axis]-1);refresh()}),el('span','',axis.toUpperCase()+' '+selected[axis]),btn('+',()=>{selected[axis]=Math.min(4,selected[axis]+1);refresh()}));pos.append(row)}side.append(el('h3','','Rasterposition'),pos,btn('Modul einsetzen',()=>change(M.edit(blueprint,{...selected,type}))),btn('Modul entfernen',()=>change(M.edit(blueprint,selected,true))));
 const tools=el('div','rf-tools'),undo=btn('Rückgängig',()=>{future.push(M.clone(blueprint));blueprint=history.pop();persist();refresh()}),redo=btn('Wiederholen',()=>{history.push(M.clone(blueprint));blueprint=future.pop();persist();refresh()});undo.disabled=!history.length;redo.disabled=!future.length;
 tools.append(undo,redo,btn('↶ Ansicht',()=>{yaw-=Math.PI/8;dirty=true}),btn('Ansicht ↷',()=>{yaw+=Math.PI/8;dirty=true}),btn('Spiegeln X',()=>change(blueprint.map(p=>({...p,x:-p.x})))),btn('Starter zurücksetzen',()=>change(M.starter())));side.append(tools);hud.textContent='Rasteransicht · markierte Position';
 }else{side.append(el('h3','','Arena-Steuerung'),el('p','','WASD / Pfeiltasten oder die Richtungstasten halten. Sammle goldene Kontrollpunkte. Das KI-Duell endet bei 10 Punkten oder nach 3 Minuten.'),el('p','',s.drive?'Antrieb bereit':'Kein Antrieb verbaut.'));
 const pad=el('div','rf-pad');for(const [label,k] of [['↑','KeyW'],['←','KeyA'],['↓','KeyS'],['→','KeyD']]){const b=btn(label,()=>{});b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held.add(k)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>held.delete(k);pad.append(b)}side.append(pad);if(!net)side.append(btn('Neu starten',()=>switchScene('arena',match.training)),btn('Zur Werkstatt',()=>switchScene('garage')));else side.append(el('p','','Privates, ungewertetes 1v1. Beide verwenden ihren gespeicherten Entwurf.'),el('p','',peer.role?'Dein Roboter: rot · deine Punkte zuerst':'Dein Roboter: Werkstattfarben · deine Punkte zuerst'))}
 }
 const ro=typeof ResizeObserver==='function'?new ResizeObserver(()=>{dirty=true}):null;ro?.observe(canvas);refresh();
 return {receive:packet=>net?.receive(packet),release,update(dt){if(dead)return;if(owner()!==uid){release();notice.textContent='Konto gewechselt. Bitte Spiel neu öffnen.';return}syncStatus();if(scene==='arena'){if(net&&!peer.connected())release();const any=(...k)=>k.some(x=>held.has(x));const input={x:Number(any('KeyD','ArrowRight'))-Number(any('KeyA','ArrowLeft')),z:Number(any('KeyS','ArrowDown'))-Number(any('KeyW','ArrowUp'))};if(net){net.update(dt,input,peer.connected());match=net.match;if(rematchButton){rematchButton.hidden=!match?.finished;rematchButton.disabled=net.rematchReady;rematchButton.textContent=net.rematchReady?'Bereit – warte auf Freund':'Revanche'}if(!match||net.waiting){hud.textContent='Verbindung / Entwürfe werden synchronisiert …';dirty=true;return}match.opponentBlueprint=net.guestBlueprint;}else M.tick(match,input,dt);const remain=Math.max(0,Math.ceil(match.limit-match.seconds));const ownScore=peer?.role?match.bot.score:match.player.score,opponentScore=peer?.role?match.player.score:match.bot.score;hud.textContent=match.finished?'Ende · '+(match.training?'Training abgeschlossen':match.player.score===match.bot.score?'Unentschieden':(peer?.role?match.bot.score>match.player.score:match.player.score>match.bot.score)?'Gewonnen':'Gegner gewinnt')+' · '+ownScore+' : '+opponentScore:ownScore+' : '+opponentScore+' · '+Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0');dirty=true}},
 draw(){if(dirty&&!dead){R.render(canvas,net?.hostBlueprint||blueprint,match,yaw,scene==='garage'?selected:null);dirty=false}},leave(){dead=true;net?.close();release();ro?.disconnect();root.removeEventListener('keydown',down);root.removeEventListener('keyup',up);root.removeEventListener('blur',release);document.removeEventListener('visibilitychange',release);panel.remove();stage.classList.remove('rf-active');document.body.classList.remove('rf-playing')}};
}
root.RobotForge={create};
})(globalThis);
