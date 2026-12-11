import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const files=["app/core-src/foundation.js","app/core-src/arcade.js","app/core-src/spot.js","app/core-src/puzzles.js","app/core-src/sports.js","app/core-src/rooms.js","app/core-src/crystal.js","app/core-src/tower-defense.js","app/core-src/solitaire.js","app/core-src/platform.js"];
const bundle=files.map(p=>readFileSync(resolve(root,p),'utf8')).join('');
const target=resolve(root,'app/core.js');
if(process.argv.includes('--check')){
 if(readFileSync(target,'utf8')!==bundle)throw Error('Generated core.js is stale. Run npm run build:core.');
}else writeFileSync(target,bundle);
console.log('Classic core bundle: '+files.length+' source modules, '+Buffer.byteLength(bundle)+' bytes.');
