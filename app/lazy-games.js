/* Sequential per-game dependency loader; shared files and successful partial downloads are reused. */
(function(root){
 'use strict';
 const games=new Map(),assets=new Map(),complete=new Set();
 let config;
 const manifest=()=>config||(config=JSON.parse(document.getElementById('lazy-game-assets').textContent));
 const owns=(object,key)=>Object.prototype.hasOwnProperty.call(object,key);
 const has=id=>owns(manifest(),id),ready=id=>complete.has(id);
 function asset(path){
  const url=new URL(path,document.baseURI);
  if(url.origin!==location.origin)return Promise.reject(Error('Foreign game script'));
  if(assets.has(url.href))return assets.get(url.href);
  const download=target=>new Promise((resolve,reject)=>{
   const css=target.pathname.endsWith('.css'),node=document.createElement(css?'link':'script');
   if(css){node.rel='stylesheet';node.href=target.href}else node.src=target.href;
   node.onload=()=>resolve();
   node.onerror=()=>{node.remove();const error=Error('Game download failed: '+url.pathname);error.code='P2G-ASSET';error.asset=url.pathname.split('/').pop();reject(error);};
   document.head.append(node);
  });
  // Only retry a failed resource request, never a game initialization.
  // Bypass a stale cache entry while retaining the original dependency order.
  const task=download(url).catch(()=>{
   const fresh=new URL(url.href);fresh.searchParams.set('p2g-retry',Date.now().toString());
   return download(fresh);
  }).catch(error=>{assets.delete(url.href);throw error});
  assets.set(url.href,task);return task;
 }
 // Quiz's immutable catalog has explicit version barriers; independent packs
 // may download and execute in parallel without changing question IDs or order.
 function loadQuiz(paths){
  const filename=p=>p.split('?')[0].split('/').pop();
  const index=name=>paths.findIndex(p=>filename(p)===name);
  const a=index('quiz-bank-builder.js'),b=index('quiz-questions.js'),c=index('quiz-questions-v2.js'),d=index('quiz-model.js'),e=index('quiz.js');
  const serial=list=>list.reduce((chain,path)=>chain.then(()=>asset(path)),Promise.resolve());
  if(!(a>=0&&a<b&&b<c&&c<d&&d<e))return serial(paths);
  const parallel=list=>Promise.all(list.map(asset));
  const catalog=asset(paths[a]).then(()=>parallel(paths.slice(a+1,b))).then(()=>asset(paths[b])).then(()=>parallel(paths.slice(b+1,c))).then(()=>serial(paths.slice(c,d+1)));
  const independent=parallel([...paths.slice(0,a),...paths.slice(d+1,e)]);
  return Promise.all([catalog,independent]).then(()=>serial(paths.slice(e)));
 }
 function load(id){
  if(games.has(id))return games.get(id);
  const config=manifest();if(!owns(config,id))return Promise.reject(Error('Unknown game'));
  const task=(id==='quiz'?loadQuiz(config[id]):config[id].reduce((chain,path)=>chain.then(()=>asset(path)),Promise.resolve())).then(()=>{complete.add(id)}).catch(error=>{games.delete(id);root.P2GRelease?.recover();throw error});
  games.set(id,task);return task;
 }
 function describeError(error){return error?.code==='P2G-ASSET'&&/^[\w.-]+$/.test(error.asset||'')?'Datei: '+error.asset:'Startfehler'}
 root.LazyGames={load,has,ready,describeError,ticket:0};
})(globalThis);
