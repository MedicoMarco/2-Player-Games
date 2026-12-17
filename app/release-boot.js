/* Runs before storage and the game library. Does not clear user storage or unregister push. */
(function(){
 'use strict';
 const root=document.documentElement,worker=navigator.serviceWorker,release=root.dataset.p2gRelease;
 let checking=false,last=0,button=null,latest=null,refreshing=false,repairing=false;
 const url=()=>new URL(location.href);
 function safe(){return root.dataset.pdBoot!=='ready'||!(typeof cur!=='undefined'&&cur||typeof OL!=='undefined'&&(OL.sess||OL.out||OL.deleting)||typeof LUN!=='undefined'&&LUN.ref||window.QuizArena?.isOpen()||window.WerwolfView?.isOpen()||document.body.classList.contains('playing'))}
 async function refresh(next){
  if(refreshing||repairing||!safe()||navigator.onLine===false)return false;
  const target=url(),key=next||release||'manual';
  if(target.searchParams.get('p2g-repair')===key)return false;
  try{if(sessionStorage.getItem('p2g-release-repair')===key)return false}catch(_){}
  refreshing=true;
  try{
   if(window.GameSaves?.flush)await window.GameSaves.flush();
   if(window.P2GStorage?.status().mode!=='loading'&&window.P2GStorage&&!await window.P2GStorage.flush())return false;
   if(!safe())return false;
   try{sessionStorage.setItem('p2g-release-repair',key)}catch(_){}
   target.searchParams.set('p2g-repair',key);location.replace(target.href);return true;
  }catch(_){return false}finally{refreshing=false}
 }
 function offer(next){
  latest=next||latest;
  if(button)return;
  button=document.createElement('button');button.type='button';button.className='btn';button.textContent='Neue Version verfügbar – aktualisieren';
  button.style.cssText='position:fixed;bottom:12px;left:50%;transform:translateX(-50%);z-index:10000;max-width:calc(100% - 24px);font-size:13px';
  button.onclick=async()=>{if(!safe()){if(typeof toast==='function')toast('Beende zuerst dein aktuelles Spiel.');return}if(!await refresh(latest)){const link=document.getElementById('pd-startup-retry');if(link)link.hidden=false;else button.textContent='Seite neu laden, um zu aktualisieren.'}};
  document.body.append(button);
 }
 async function check(force=false){
  if(checking||repairing||navigator.onLine===false||(!force&&(document.hidden||Date.now()-last<60000)))return;
  checking=true;last=Date.now();
  // Independent of the cached shell: old workers do not handle non-navigation HTML requests.
  try{
   const target=new URL('./index.html',document.baseURI);target.searchParams.set('p2g-release-check',Date.now().toString());
   const response=await fetch(target,{cache:'no-store',signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(8000):undefined});
   if(!response.ok)return;
   const body=await response.text(),next=body.match(/data-p2g-release="([a-f0-9]{20})"/)?.[1];
   if(next&&release&&next!==release){latest=next;if(!safe()||!await refresh(next))offer(next)}
   else if(force&&root.dataset.pdBoot==='failed')await refresh(release);
  }catch(_){}finally{checking=false}
 }
 // Manual repair is available without leaving the normal site. Never touch
 // account data, localStorage or IndexedDB, and never interrupt a game.
 async function repair(notify=()=>{}){
  if(repairing||refreshing)return false;
  if(!safe()){notify('Beende zuerst dein aktuelles Spiel.');return false}
  if(navigator.onLine===false){notify('Keine Internetverbindung. Der Cache bleibt erhalten.');return false}
  repairing=true;
  try{
   notify('Website wird geprüft …');
   const base=new URL('./',document.baseURI);
   const response=await fetch(new URL('index.html',base),{cache:'no-store',signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(10000):undefined});
   if(!response.ok)throw Error('Die Website ist gerade nicht erreichbar.');
   const next=(await response.text()).match(/data-p2g-release="([a-f0-9]{20})"/)?.[1];
   if(!next)throw Error('Die aktuelle Website-Version konnte nicht bestätigt werden.');
   if(!safe())throw Error('Beende zuerst dein aktuelles Spiel.');
   if(window.GameSaves?.flush)await window.GameSaves.flush();
   if(window.P2GStorage){
    const state=window.P2GStorage.status();
    if(state.mode==='loading'&&(state.pending||state.failed))throw Error('Spielstände werden noch gespeichert.');
    if(state.mode!=='loading'&&!await window.P2GStorage.flush())throw Error('Spielstände konnten noch nicht gespeichert werden.');
   }
   if(!safe())throw Error('Beende zuerst dein aktuelles Spiel.');
   notify('Anwendungscache wird erneuert …');
   // Restrict cleanup to this app's cache entries and scope. No storage reset.
   if(window.caches){
    for(const name of await window.caches.keys()){
     if(!name.startsWith('play2gether-pwa-'))continue;
     const cache=await window.caches.open(name),keys=await cache.keys();
     for(const request of keys){if(new URL(request.url).href.startsWith(base.href))await cache.delete(request)}
    }
   }
   if(!safe())throw Error('Beende zuerst dein aktuelles Spiel.');
   // Keep the registration and push subscription; request a fresh worker.
   updateWorker();
   try{sessionStorage.removeItem('p2g-release-repair')}catch(_){}
   const target=url();target.searchParams.set('p2g-repair',next);
   target.searchParams.set('fresh',Date.now().toString());
   location.replace(target.href);return true;
  }catch(error){notify(error?.message||'Browser-Reparatur nicht möglich.');return false}
  finally{repairing=false}
 }
 function updateWorker(){try{worker?.register('./service-worker.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{})}catch(_){}}
 function recover(){updateWorker();void check(true)}
 window.P2GRelease={recover,check,repair};
 const repairLink=document.getElementById?.('pd-startup-retry');
 repairLink?.addEventListener('click',async event=>{
  event.preventDefault();
  if(repairing)return;
  const message=document.getElementById('pd-startup-message');
  if(!window.confirm('Anwendungscache erneuern? Deine Spielstände und dein Konto bleiben erhalten.'))return;
  repairLink.setAttribute('aria-disabled','true');
  try{await repair(text=>{if(message)message.textContent=text})}
  finally{repairLink.removeAttribute('aria-disabled')}
 });
 if(worker){worker.addEventListener('controllerchange',()=>{void check(true)});updateWorker()}
 for(const event of ['pageshow','focus','online'])window.addEventListener(event,()=>{updateWorker();void check()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){updateWorker();void check()}});
 // Boot may be blocked before notifications or the storage module has executed.
 setTimeout(()=>{if(root.dataset.pdBoot==='pending'){const retry=document.getElementById('pd-startup-retry');if(retry)retry.hidden=false;recover()}},15000);
 void check();
})();
