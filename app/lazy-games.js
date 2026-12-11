/* Ordered, deduplicated loading of games whose entry points have been migrated. */
(function(root){
  'use strict';
  const loaded=new Map();
  function load(id){
    if(loaded.has(id))return loaded.get(id);
    const config=JSON.parse(document.getElementById('lazy-game-assets').textContent);
    if(!Object.hasOwn(config,id))return Promise.reject(new Error('Unknown game'));
    const task=config[id].reduce((chain,path)=>chain.then(()=>new Promise((resolve,reject)=>{
      const url=new URL(path,document.baseURI);
      if(url.origin!==location.origin){reject(new Error('Foreign game script'));return;}
      const script=document.createElement('script');script.src=url.href;
      script.onload=resolve;script.onerror=()=>{script.remove();reject(new Error('Game download failed'));};
      document.head.append(script);
    })),Promise.resolve()).catch(error=>{loaded.delete(id);throw error});
    loaded.set(id,task);return task;
  }
  root.LazyGames={load,ticket:0};
})(globalThis);
