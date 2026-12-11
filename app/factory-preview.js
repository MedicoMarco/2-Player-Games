
(()=>{
 const menuElement=document.querySelector('#menu');
 const button=document.createElement('button');
 button.type='button';button.className='btn';
 button.textContent='Factory Empire · Testmodus';
 const open=()=>start('fabrik',false,{preview:true});
 button.onclick=open;
 const syncPreview=async launch=>{
  const hash=location.hash;
  const code=/^#factory-test=([A-Za-z0-9_-]{32})$/.exec(hash)?.[1];
  let allowed=false;
  if(code&&globalThis.crypto?.subtle){
   const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code)));
   allowed=Array.from(bytes,byte=>byte.toString(16).padStart(2,'0')).join('')==='22e0e68f19242e14e4f9d3e97fca832245612ae212a416ce7ad7f08befd8166f';
  }
  if(location.hash!==hash)return;
  factoryPreviewEnabled=allowed;
  if(allowed){
   if(!button.isConnected)menuElement.prepend(button);
   if(launch&&menuElement.style.display!=='none')open();
  }else button.remove();
 };
 const refresh=launch=>syncPreview(launch).catch(()=>{});
 addEventListener('hashchange',()=>refresh(true));
 refresh(new URLSearchParams(location.search).has('factory-preview'));
})();
