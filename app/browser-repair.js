(function(){
 'use strict';
 const status=document.getElementById('status'),retry=document.getElementById('retry');
 async function repair(){
  retry.hidden=true;
  try{
   const probe=new URL('./index.html',document.baseURI);probe.searchParams.set('p2g-release-check',Date.now().toString());
   const response=await fetch(probe,{cache:'no-store',signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(10000):undefined});
   if(!response.ok)throw Error('HTTP '+response.status);
   const html=await response.text(),release=html.match(/data-p2g-release="([a-f0-9]{20})"/)?.[1];
   if(!release)throw Error('Version noch nicht verfügbar');
   try{const reg=await navigator.serviceWorker?.register('./service-worker.js',{updateViaCache:'none'});if(reg)void reg.update().catch(()=>{})}catch(_){}
   try{sessionStorage.removeItem('p2g-release-repair')}catch(_){}
   const target=new URL('./',document.baseURI);target.searchParams.set('p2g-repair',release);location.replace(target.href);
  }catch(error){status.textContent='Die aktuelle Website konnte nicht erreicht werden. '+error.message+'. Deine Spielstände bleiben unverändert.';retry.hidden=false}
 }
 retry.onclick=repair;void repair();
})();
