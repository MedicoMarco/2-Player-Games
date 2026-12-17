import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p));
const gitBlobHash=local=>{const bytes=read(local);return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex')};
const originalHtml=read('index.html').toString('utf8');
// Every local executable/style asset is content-addressed, including lazy games.
let html=originalHtml.replace(/"([^"\n]+)"/g,(whole,url)=>{
 if(!/^\.\/[^?#]+\.(?:js|css)(?:\?[^#]*)?$/.test(url))return whole;
 const [base,query='']=url.split('?'),path=base.slice(2);
 if(path.includes('..'))throw Error('Invalid asset '+path);
 const params=new URLSearchParams(query);params.set('rev',gitBlobHash(path).slice(0,12));
 return '"'+base+'?'+params.toString()+'"';
});
const blobHashText=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
const release=blobHashText([...html.matchAll(/"([^"\n]+[?&]rev=[a-f0-9]{12})"/g)].map(m=>m[1]+'\n').join('')).slice(0,20);
html=html.replace(/(<html\b[^>]*?)(?: data-p2g-release="[a-f0-9]+")?(>)/,(whole,before,after)=>before.replace(/ data-p2g-release="[a-f0-9]+"/,'')+' data-p2g-release="'+release+'"'+after);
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
const assetRevisions=Object.fromEntries(['index.html',...unique([...appAssets,...lazyAssets,...readdirSync(resolve(root,'previews')).map(x=>'previews/'+x)])].map(path=>[path,gitBlobHash(path.split('?')[0])]));
const version='play2gether-pwa-auto-'+blobHashText(JSON.stringify(assetRevisions)+'\n'+old.replace(marker,'')).slice(0,20);
const block=['// BEGIN GENERATED APP ASSETS (scripts/sync-app-assets.mjs)','const CACHE_NAME = '+JSON.stringify(version)+';','const APP_ROOT = new URL("./", self.registration.scope).href;','const APP_ASSETS = new Set('+JSON.stringify(appAssets)+'.map(name => new URL(name, APP_ROOT).href));','const LAZY_ASSETS = new Set('+JSON.stringify(lazyAssets)+'.map(name => new URL(name, APP_ROOT).href));','const ASSET_REVISIONS = '+JSON.stringify(assetRevisions)+';','// END GENERATED APP ASSETS'].join('\n');
const next=old.replace(marker,block);
if(process.argv.includes('--check')){
 const urls=s=>[...s.matchAll(/const (?:APP|LAZY)_ASSETS = new Set\((\[[^\n]*?\])\.map/g)].map(m=>JSON.parse(m[1]));
 if(JSON.stringify(urls(old))!==JSON.stringify(urls(next)))throw Error('Service worker asset list is out of sync. Run npm run sync:assets.');
 const revisions=s=>JSON.parse(s.match(/const ASSET_REVISIONS = (\{[^\n]*\});/)?.[1]||'{}');
 if(JSON.stringify(revisions(old))!==JSON.stringify(revisions(next)))throw Error('Asset revision map is out of sync. Run npm run sync:assets.');
 if(old!==next)throw Error('Service worker release identifier is stale. Run npm run sync:assets.');
 console.log('Asset lists and content revisions match index.html; all referenced files exist.');
}else{writeFileSync(resolve(root,'service-worker.js'),next);console.log('Generated '+version+' with '+appAssets.length+' startup assets and '+lazyAssets.length+' lazy assets.');}
