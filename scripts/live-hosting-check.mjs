import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const html=readFileSync('index.html','utf8'),expected=html.match(/data-p2g-release="([^"]+)"/)[1];
const hash=bytes=>createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
const config=JSON.parse(html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/)[1]);
const eager=[...html.matchAll(/<script\b[^>]*\bsrc="(\.\/[^"]+)"/g)].map(m=>m[1]);
const files=[...new Set([...eager,...Object.values(config).flat()])];
async function fetchFile(base,path,bust=true){
 const url=new URL(path,base);if(bust)url.searchParams.set('p2g-retry',Date.now().toString());
 const res=await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!res.ok)throw Error(url.pathname+' HTTP '+res.status);
 return Buffer.from(await res.arrayBuffer());
}
async function check(base){
 let last;
 const deadline=Date.now()+180000;
 for(let attempt=0;Date.now()<deadline;attempt++){
  try{
   const actual=(await fetchFile(base,'index.html')).toString('utf8').match(/data-p2g-release="([^"]+)"/)?.[1];
   for(const path of ['./','index.html']){
    const normal=(await fetchFile(base,path,false)).toString('utf8').match(/data-p2g-release="([^"]+)"/)?.[1];
    console.log(base,path,'ordinary request release:',normal);
    if(normal!==expected)throw Error('Stale ordinary navigation: '+path);
   }
   const sw=await fetchFile(base,'service-worker.js',false);
   if(hash(sw)!==hash(readFileSync('service-worker.js')))throw Error('Stale service worker on production');
   console.log(base,'release:',actual,'expected:',expected);
   if(actual!==expected)throw Error('Wrong production release');
   const failures=[];
   for(let i=0;i<files.length;i+=8)await Promise.all(files.slice(i,i+8).map(async p=>{try{
    const rev=new URL(p,base).searchParams.get('rev');if(!rev||!hash(await fetchFile(base,p,false)).startsWith(rev))throw Error('content hash mismatch');
   }catch(e){failures.push(p+' '+e.message)}}));
   if(failures.length)throw Error(failures.join('\n'));
   console.log(base,files.length,'executable/style assets verified');return;
  }catch(e){last=e;console.error(base,e.message);if(Date.now()<deadline)await new Promise(r=>setTimeout(r,10000))}
 }
 throw last;
}
const results=await Promise.allSettled(['https://2-player-games.pages.dev/','https://medicomarco.github.io/2-Player-Games/'].map(check));
if(results.some(r=>r.status==='rejected'))process.exitCode=1;
