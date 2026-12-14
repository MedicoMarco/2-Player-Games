import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {ref,set,get} from 'firebase/database';
import {readFileSync} from 'node:fs';
const projectId='demo-play2gether-security';
const address=process.env.FIREBASE_DATABASE_EMULATOR_HOST||'127.0.0.1:9000';
const [host,port]=address.split(':');
const env=await initializeTestEnvironment({projectId,database:{host,port:Number(port),rules:readFileSync('firebase/database.rules.json','utf8')}});
let browser;
const pages=[];
try{
 await env.clearDatabase();
 await env.withSecurityRulesDisabled(async context=>{
  for(const uid of ['alice','bob'])await set(ref(context.database(),'users/'+uid),{name:uid,lower:uid,created:1000,stats:{w:0,l:0,d:0}});
 });
 browser=await chromium.launch({headless:true,args:['--disable-features=WebRtcHideLocalIpsWithMdns']});
 async function player(uid){
  const page=await browser.newPage();pages.push(page);
  page.on('pageerror',e=>console.error(uid,e.message));
  await page.goto('http://127.0.0.1:8765/robot-forge/README.md');
  await page.addScriptTag({path:'node_modules/firebase/firebase-app-compat.js'});
  await page.addScriptTag({path:'node_modules/firebase/firebase-database-compat.js'});
  await page.evaluate(async({uid,host,port,projectId})=>{
   const sdk=window.firebase;
   sdk.initializeApp({projectId,databaseURL:'https://'+projectId+'.firebaseio.com'});
   const database=sdk.database();
   database.useEmulator(host,Number(port),{mockUserToken:{sub:uid,user_id:uid,email:uid+'@spieler.2pg.invalid',auth_time:Math.floor(Date.now()/1000)}});
   const db=Object.assign(()=>database,{ServerValue:sdk.database.ServerValue});
   window.firebase={apps:sdk.apps,initializeApp:()=>sdk.app(),auth:()=>({currentUser:{uid}}),database:db};
   window.Play2GetherFirebaseConfig={databaseURL:'https://'+projectId+'.firebaseio.com'};
   const storage=await import('/robot-forge/storage.js');
   storage.setStorageOwner(uid);
   const {createOnlineClient}=await import('/robot-forge/online.js');
   const {starter,validate}=await import('/robot-forge/workshop.js');
   const {divisionFor}=await import('/robot-forge/ranking.js');
   const parts=starter();
   window.forgeTest={updates:[],board:null,match:null};
   const t=window.forgeTest;
   t.client=createOnlineClient({update:s=>{t.updates.push(s.state);t.state=s},begin:m=>{t.match=m},board:b=>{t.board=b}});
   t.robot={name:uid,parts};t.division=divisionFor(validate(parts).total);
   await new Promise((resolve,reject)=>{const connected=database.ref('.info/connected');const timer=setTimeout(()=>{connected.off('value',fn);reject(Error('Firebase emulator connection timeout'))},15000);const fn=s=>{if(s.val()){clearTimeout(timer);connected.off('value',fn);resolve()}};connected.on('value',fn)});
  },{uid,host,port,projectId});
  return page;
 }
 const [a,b]=await Promise.all([player('alice'),player('bob')]);
 await a.evaluate(()=>{const t=forgeTest;t.client.ranked('firebase',t.division,t.robot)});
 await a.waitForFunction(()=>forgeTest.state?.queued===true);
 await b.evaluate(()=>{const t=forgeTest;t.client.ranked('firebase',t.division,t.robot)});
 for(const p of [a,b]){
  try{await p.waitForFunction(()=>forgeTest.match?.peerRank&&forgeTest.match.elapsed>0,undefined,{timeout:65000})}
  catch(e){throw Error('Direct ranked connection failed: '+JSON.stringify(await p.evaluate(()=>({updates:forgeTest.updates,state:forgeTest.state?.state,division:forgeTest.division})))+' '+e.message)}
 }
 assert.equal(await a.evaluate(()=>forgeTest.match.peerRank.id),await b.evaluate(()=>forgeTest.match.peerRank.id));
 await b.evaluate(()=>forgeTest.client.surrender());
 for(const p of [a,b])await p.waitForFunction(()=>forgeTest.match?.result!==null&&forgeTest.match?.result!==undefined,undefined,{timeout:10000});
 assert.equal(await a.evaluate(()=>forgeTest.match.result.winner),0);
 assert.equal(await b.evaluate(()=>forgeTest.match.result.winner),1);
 assert.match(await a.evaluate(()=>forgeTest.client.confirmRank(forgeTest.match)),/warte/);
 assert.match(await b.evaluate(()=>forgeTest.client.confirmRank(forgeTest.match)),/Beidseitig bestätigt/);
 const board=await a.evaluate(async()=>{const {readPeerBoard}=await import('/robot-forge/peer-ranked.js');return readPeerBoard(forgeTest.division)});
 assert.equal(board.rating,1024);assert.equal(board.wins,1);
 const id=await a.evaluate(()=>forgeTest.match.peerRank.id),division=await a.evaluate(()=>forgeTest.division);
 await env.withSecurityRulesDisabled(async c=>{const m=(await get(ref(c.database(),'robotForgeRankMatchesV1/'+division+'/'+id))).val();assert.ok(['alice','bob'].includes(m.host));assert.equal(m.guest,m.host==='alice'?'bob':'alice');const canonical=m.host==='alice'?0:1;assert.deepEqual(m.votes,{alice:canonical,bob:canonical})});
 for(const p of [a,b])await p.evaluate(()=>forgeTest.client.leave());
 console.log('Firebase emulator + two Chromium peers: matchmaking, real WebRTC, surrender and two-account ranked confirmation passed.');
}finally{
 for(const p of pages)await p.close().catch(()=>{});
 if(browser)await browser.close();
 await env.cleanup();
}
