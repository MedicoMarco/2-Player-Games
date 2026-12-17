(function(){
 'use strict';
 const status=document.getElementById('status'),retry=document.getElementById('retry'),reset=document.getElementById('reset'),report=document.getElementById('report'),open=document.getElementById('open');
 const base=new URL('./',document.baseURI),workerUrl=new URL('service-worker.js',base).href;
 let release=null,busy=false;
 const timeout=()=>typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(10000):undefined;
 async function probe(path){
  const u=new URL(path,base);u.searchParams.set('p2g-retry',Date.now().toString());
  const res=await fetch(u,{cache:'no-store',signal:timeout()});if(!res.ok)throw Error('HTTP '+res.status+' · '+u.pathname);
  return res;
 }
 async function hash(bytes){
  const prefix=new TextEncoder().encode('blob '+bytes.byteLength+'\0'),data=new Uint8Array(prefix.length+bytes.byteLength);data.set(prefix);data.set(new Uint8Array(bytes),prefix.length);
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',data)),x=>x.toString(16).padStart(2,'0')).join('');
 }
 async function inspect(){
  release=null;reset.disabled=true;open.hidden=true;
  const lines=['Host: '+location.host,'Service Worker: '+(navigator.serviceWorker?.controller?'aktiv':'nicht aktiv')];
  try{
   const html=await(await probe('index.html')).text();
   const doc=new DOMParser().parseFromString(html,'text/html');
   release=doc.documentElement.dataset.p2gRelease;
   if(!/^[a-f0-9]{20}$/.test(release||''))throw Error('Veraltete oder ungültige Website-Version vom Server');
   lines.push('Server-Version: '+release);
   const core=Array.from(doc.querySelectorAll('script[src]')).find(s=>s.getAttribute('src').includes('/app/core.js'));
   const lazy=Array.from(doc.querySelectorAll('script[src]')).find(s=>s.getAttribute('src').includes('/app/lazy-games.js'));
   const config=JSON.parse(doc.getElementById('lazy-game-assets').textContent);
   for(const path of [core?.getAttribute('src'),lazy?.getAttribute('src'),...config.chess]){
    if(!path)throw Error('Dateireferenz fehlt');
    const u=new URL(path,base),rev=u.searchParams.get('rev');
    if(u.origin!==base.origin||!rev)throw Error('Ungültige Dateiversion: '+u.pathname);
    const res=await probe(path);
    if(!(await hash(await res.arrayBuffer())).startsWith(rev))throw Error('Falscher Dateiinhalt: '+u.pathname);
    lines.push('OK: '+u.pathname.split('/').pop());
   }
   status.textContent='Aktuelle Serverdateien sind erreichbar und korrekt. Du kannst jetzt gezielt den Anwendungscache zurücksetzen.';
   reset.disabled=false;open.hidden=false;
  }catch(e){status.textContent='Serverprüfung fehlgeschlagen: '+e.message;lines.push('Fehler: '+e.message)}
  report.textContent=lines.join('\n');
 }
 function navigate(){
  const target=new URL('index.html',base);target.searchParams.set('p2g-repair',release||'manual');target.searchParams.set('fresh',Date.now().toString());location.replace(target.href);
 }
 reset.onclick=async()=>{
  if(busy||!release)return;busy=true;reset.disabled=true;retry.disabled=true;
  status.textContent='Anwendungscache wird zurückgesetzt. Spielstände werden nicht verändert.';
  try{
   const reg=await navigator.serviceWorker?.getRegistration(base.href);
   if(reg?.scope===base.href&&[reg.active,reg.waiting,reg.installing].some(w=>w?.scriptURL===workerUrl))await reg.unregister();
   if('caches' in window)for(const key of await caches.keys())if(key.startsWith('play2gether-pwa-'))await caches.delete(key);
   try{sessionStorage.removeItem('p2g-release-repair')}catch(_){}
   navigate();
  }catch(e){status.textContent='Cache konnte nicht vollständig zurückgesetzt werden: '+e.message;reset.disabled=false;retry.disabled=false;busy=false}
 };
 open.onclick=navigate;retry.onclick=inspect;void inspect();
})();