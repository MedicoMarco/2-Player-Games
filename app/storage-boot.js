/* Classic scripts still share their original global scope and execute in order. */
(async function(){
 const root=document.documentElement;
 const fail=error=>{
  console.error('Play2Gether startup:',error);
  root.dataset.pdBoot='failed';
  const message=document.getElementById('pd-startup-message'),retry=document.getElementById('pd-startup-retry');
  if(message)message.textContent='Lokaler Speicher oder App-Dateien konnten nicht geladen werden. Spielstände bleiben unverändert.';
  if(retry)retry.hidden=false;
  window.P2GRelease?.recover();
 };
 try{
  if(!globalThis.P2GStorage)throw Error('Storage module unavailable');
  await P2GStorage.ready;
  for(const entry of document.querySelectorAll('script[type="application/x-p2g-script"][src]')){
   await new Promise((resolve,reject)=>{
    const original=new URL(entry.getAttribute('src'),document.baseURI);
    function load(url,retry){
     const script=document.createElement('script');script.src=url.href;script.async=false;
     script.onload=resolve;script.onerror=()=>{script.remove();if(retry){const fresh=new URL(original);fresh.searchParams.set('p2g-retry',Date.now().toString());load(fresh,false)}else reject(Error('Failed to load '+original.pathname))};
     document.head.append(script);
    }
    load(original,true);
   });
  }
  for(const callback of window.P2GAfterBoot||[])try{callback()}catch(error){console.warn('Post-start route failed',error)}
  window.P2GAfterBoot=[];
  if(P2GStorage.status().conflicts&&typeof toast==='function')toast('Abweichende alte Spielstände wurden gesichert. Migrationssicherungen findest du in der Spielstandverwaltung.');
 }catch(error){fail(error)}
})();
