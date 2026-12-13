/* Sequential per-game dependency loader; shared files and successful partial downloads are reused. */
(function(root){
 'use strict';
 const games=new Map(),assets=new Map(),complete=new Set();
 let config;
 const manifest=()=>config||(config=JSON.parse(document.getElementById('lazy-game-assets').textContent));
 const has=id=>Object.hasOwn(manifest(),id),ready=id=>complete.has(id);
 function asset(path){
  const url=new URL(path,document.baseURI);
  if(url.origin!==location.origin)return Promise.reject(Error('Foreign game script'));
  if(assets.has(url.href))return assets.get(url.href);
  const task=new Promise((resolve,reject)=>{
   const css=url.pathname.endsWith('.css'),node=document.createElement(css?'link':'script');
   if(css){node.rel='stylesheet';node.href=url.href}else node.src=url.href;
   node.onload=resolve;node.onerror=()=>{node.remove();reject(Error('Game download failed: '+url.pathname));};document.head.append(node);
  }).catch(error=>{assets.delete(url.href);throw error});
  assets.set(url.href,task);return task;
 }
 function load(id){
  if(games.has(id))return games.get(id);
  const config=manifest();if(!Object.hasOwn(config,id))return Promise.reject(Error('Unknown game'));
  const task=config[id].reduce((chain,path)=>chain.then(()=>asset(path)),Promise.resolve()).then(()=>{complete.add(id)}).catch(error=>{games.delete(id);throw error});
  games.set(id,task);return task;
 }
 root.LazyGames={load,has,ready,ticket:0};
})(globalThis);
