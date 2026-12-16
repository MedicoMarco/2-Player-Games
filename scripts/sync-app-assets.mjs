import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p));
const gitBlobHash=local=>{const bytes=read(local);return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')};
const originalHtml=read('index.html').toString('utf8');
// Keep central multiplayer and lazy game URLs tied to the actual release.
const pinned=["app/core.js","app/online.js","app/lazy-games.js","app/games/ludorules.js","app/games/ludo.js","app/games/tdefense.js","notifications.js","app/storage.js","app/storage-boot.js","game-saves.js","pulse-circuit/game.js","factory-empire/game.js","new-games/quiz.js","app/save-conflicts.js"];
let html=originalHtml;
for(const path of pinned){
 const base='./'+path, revision=gitBlobHash(path).slice(0,12);
 html=html.replace(/"([^"\n]+)"/g,(whole,url)=>url===base||url.startsWith(base+'?rev=')?'"'+base+'?rev='+revision+'"':whole);
}
if(html!==originalHtml){
 if(process.argv.includes('--check'))throw Error('Asset revision URLs are stale. Run npm run sync:assets.');
 writeFileSync(resolve(root,'index.html'),html);
}
const eager=[];
for(const m of html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>|<link\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)){
 const p=m[1]||m[2];if(p.startsWith('./')&&!p.startsWith('./#'))eager.push(p.slice(2));
}
const config=html.match(/<script type="application\/json" id="lazy-game-assets">([\s\S]*?)<\/script>/);
const lazy=Object.values(JSON.parse(config[1])).flat().map(x=>x.replace(/^\.\//,''));
const unique=a=>[...new Set(a)].sort();
const appAssets=unique(eager),lazyAssets=unique(lazy);
const marker=/\/\/ BEGIN GENERATED APP ASSETS[^\n]*\n[\s\S]*?\/\/ END GENERATED APP ASSETS/;
const old=read('service-worker.js').toString('utf8');
if(!marker.test(old))throw Error('Service worker manifest marker missing');
const hash=createHash('sha256');
hash.update(html);hash.update(old.replace(marker,''));
for(const path of unique([...appAssets,...lazyAssets,...readdirSync(resolve(root,'previews')).map(x=>'previews/'+x)])){
 const local=path.split('?')[0];if(local.includes('..')||local.startsWith('/'))throw Error('Invalid asset '+path);
 hash.update(path);hash.update(read(local));
}
const version='play2gether-pwa-auto-'+hash.digest('hex').slice(0,20);
const assetRevisions=Object.fromEntries(['index.html',...unique([...appAssets,...lazyAssets,...readdirSync(resolve(root,'previews')).map(x=>'previews/'+x)])].map(path=>[path,gitBlobHash(path.split('?')[0])]));
const block=['// BEGIN GENERATED APP ASSETS (scripts/sync-app-assets.mjs)','const CACHE_NAME = '+JSON.stringify(version)+';','const APP_ROOT = new URL("./", self.registration.scope).href;','const APP_ASSETS = new Set('+JSON.stringify(appAssets)+'.map(name => new URL(name, APP_ROOT).href));','const LAZY_ASSETS = new Set('+JSON.stringify(lazyAssets)+'.map(name => new URL(name, APP_ROOT).href));','const ASSET_REVISIONS = '+JSON.stringify(assetRevisions)+';','// END GENERATED APP ASSETS'].join('\n');
const next=old.replace(marker,block);
if(process.argv.includes('--check')){
 const urls=s=>[...s.matchAll(/const (?:APP|LAZY)_ASSETS = new Set\((\[[^\n]*?\])\.map/g)].map(m=>JSON.parse(m[1]));
 if(JSON.stringify(urls(old))!==JSON.stringify(urls(next)))throw Error('Service worker asset list is out of sync. Run npm run sync:assets.');
 const revisions=s=>JSON.parse(s.match(/const ASSET_REVISIONS = (\{[^\n]*\});/)?.[1]||'{}');
 if(JSON.stringify(revisions(old))!==JSON.stringify(revisions(next)))throw Error('Asset revision map is out of sync. Run npm run sync:assets.');
 console.log('Asset lists and content revisions match index.html; all referenced files exist.');
}else{writeFileSync(resolve(root,'service-worker.js'),next);console.log('Generated '+version+' with '+appAssets.length+' startup assets and '+lazyAssets.length+' lazy assets.');}
