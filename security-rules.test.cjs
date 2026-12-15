'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {test,before,after,beforeEach}=require('node:test');
const {initializeTestEnvironment,assertFails,assertSucceeds}=require('@firebase/rules-unit-testing');
const {ref,get,set,update,remove,serverTimestamp,query,orderByChild,startAt,limitToLast,onValue}=require('firebase/database');
let env;
const rules=fs.readFileSync('firebase/database.rules.json','utf8');
const profile=(name)=>({name,lower:name.toLowerCase(),created:1000,stats:{w:1,l:0,d:0},gameSaves:{garage:{r:'r1',d:'j{}'}}});
const level=(uid)=>({v:1,title:0,theme:0,speed:0,bpm:120,tiles:'0'.repeat(8)+'1'.repeat(34)+'0'.repeat(6),owner:uid,slot:0,updated:1000});
const db=(uid,fresh=true)=>env.authenticatedContext(uid,{email:uid+'@spieler.2pg.invalid',auth_time:Math.floor(Date.now()/1000)-(fresh?0:900)}).database();
before(async()=>{assert.equal(rules,fs.readFileSync('firebase/database.rules.copy.txt','utf8'));env=await initializeTestEnvironment({projectId:'demo-play2gether-security',database:{rules}})});
after(async()=>{await env?.cleanup()});
beforeEach(async()=>{await env.clearDatabase();await env.withSecurityRulesDisabled(async c=>set(ref(c.database()),{names:{alice:'alice',bob:'bob',mod:'mod'},users:{alice:profile('alice'),bob:profile('bob'),mod:profile('mod')},pulseLevelsV1:{bob_0:level('bob')},chatV1:{control:{moderators:{mod:true}}}}))});
test('anonymous access and root writes denied',async()=>{const a=env.unauthenticatedContext().database();await assertFails(get(ref(a,'users/bob')));await assertFails(set(ref(a,'users/bob/stats/w'),5));await assertFails(remove(ref(db('alice'))))});
test('foreign profile, cloud saves, username and atomic mixed writes denied',async()=>{const a=db('alice');for(const p of ['users/bob','users/bob/gameSaves/garage','users/bob/stats','names/bob']){await assertFails(remove(ref(a,p)));await assertFails(set(ref(a,p),null))}await assertFails(get(ref(a,'users/bob/gameSaves/garage')));await assertFails(set(ref(a,'users/bob/stats/w'),100));await assertFails(update(ref(a),{'users/alice/stats/w':2,'users/bob/stats/w':2}));await assertSucceeds(set(ref(a,'users/alice/stats/w'),2));await assertSucceeds(set(ref(a,'users/alice/gameSaves/garage'),{r:'r2',d:'j{}'}))});
test('profile identity immutable and deletion requires recent authentication',async()=>{const a=db('alice',false);await assertFails(set(ref(a,'users/alice/name'),'Other'));await assertFails(remove(ref(a,'users/alice')));await assertFails(remove(ref(a,'names/alice')));await assertSucceeds(update(ref(db('alice')),{'users/alice':null,'names/alice':null}))});
test('foreign community levels cannot be edited or deleted by players or chat moderators',async()=>{for(const uid of ['alice','mod']){await assertFails(remove(ref(db(uid),'pulseLevelsV1/bob_0')));await assertFails(set(ref(db(uid),'pulseLevelsV1/bob_0/title'),1))}await assertFails(set(ref(db('alice'),'operations/levelModerators/alice'),true));await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'operations/levelModerators/mod'),true));await assertSucceeds(remove(ref(db('mod'),'pulseLevelsV1/bob_0')))});
test('own published level can be changed and removed',async()=>{const a=db('bob');await assertSucceeds(update(ref(a,'pulseLevelsV1/bob_0'),{title:1,updated:serverTimestamp()}));await assertSucceeds(remove(ref(a,'pulseLevelsV1/bob_0')))});
test('deletion lock blocks private account read and write',async()=>{await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'deletionLocks/alice'),Date.now()+10000));const a=db('alice');await assertFails(get(ref(a,'users/alice')));await assertFails(set(ref(a,'users/alice/stats/w'),2))});

test('new account registration atomically creates its own profile and username',async()=>{const a=db('charlie');await assertSucceeds(update(ref(a),{'names/charlie':'charlie','users/charlie':{name:'Charlie',lower:'charlie',created:serverTimestamp()}}));assert.equal((await get(ref(a,'users/charlie/name'))).val(),'Charlie');assert.equal((await get(ref(a,'names/charlie'))).val(),'charlie')});
test('registration cannot claim another username or create another profile',async()=>{const a=db('charlie');await assertFails(update(ref(a),{'names/bob':'charlie','users/charlie':{name:'Bob',lower:'bob',created:serverTimestamp()}}));await assertFails(update(ref(a),{'names/charlie':'other','users/other':{name:'Charlie',lower:'charlie',created:serverTimestamp()}}));await assertFails(set(ref(a,'names/charlie'),'charlie'));await assertFails(set(ref(a,'users/charlie'),{name:'Charlie',lower:'charlie',created:serverTimestamp()}))});

// Additional privacy and schema regression coverage for the release gate.
test('private contacts and save data are not readable by unrelated accounts',async()=>{const a=db('alice');for(const path of ['users/bob','users/bob/progress','users/bob/factory','users/bob/factoryChunks','friends/bob','blocked/bob','chatV1/inbox/bob'])await assertFails(get(ref(a,path)))});
test('client cannot change operational roles or chat configuration',async()=>{const a=db('alice');for(const path of ['operations/cleanupUid','operations/levelModerators/alice','chatV1/control/moderators/alice','chatV1/control/enabled','deletionLocks/bob'])await assertFails(set(ref(a,path),true))});
test('save schema rejects unsupported games and invalid encoding',async()=>{const a=db('alice');await assertFails(set(ref(a,'users/alice/gameSaves/unknown'),{r:'r1',d:'j{}'}));await assertFails(set(ref(a,'users/alice/gameSaves/garage'),{r:'r1',d:'invalid'}));await assertFails(set(ref(a,'users/alice/gameSaves/garage'),{r:'r1',d:'j{}',extra:true}));await assertSucceeds(set(ref(a,'users/alice/gameSaves/garage'),{r:'r2',d:'j{}'}))});
test('realistic registration uses independent UID and username',async()=>{const uid='TestUid0123456789abcdefghijk',name='New_Player';const a=env.authenticatedContext(uid,{email:'new_player@spieler.2pg.invalid',auth_time:Math.floor(Date.now()/1000)}).database();await assertSucceeds(update(ref(a),{'names/new_player':uid,['users/'+uid]:{name,lower:'new_player',created:serverTimestamp()}}));assert.equal((await get(ref(a,'users/'+uid+'/name'))).val(),name)});

test('cloud backup history is private, limited to supported games and bounded slots and payloads',async()=>{
 const a=db('alice'),b=db('bob'),anon=env.unauthenticatedContext().database();
 const ts=Date.now(),day=Math.floor(ts/86400000),slot='s'+day%3;
 const prefix='users/alice/gameSaveBackups/',path=prefix+'garage/'+slot;
 const value={day,ts,r:'r1',d:'j{"garageRepublic":{"cash":15}}'};
 await assertSucceeds(set(ref(a,path),value));
 assert.equal((await get(ref(a,path))).val().r,'r1');
 await assertFails(get(ref(b,path)));await assertFails(set(ref(b,path),value));await assertFails(remove(ref(b,path)));
 await assertFails(get(ref(anon,path)));await assertFails(set(ref(anon,path),value));
 await assertFails(set(ref(a,prefix+'unknown/'+slot),value));
 await assertFails(set(ref(a,prefix+'garage/s3'),value));
 await assertFails(set(ref(a,prefix+'garage/s'+((day+1)%3)),value));
 await assertFails(set(ref(a,path),{...value,d:'j'+'x'.repeat(262144)}));
 await assertFails(set(ref(a,path),{...value,extra:true}));
 await assertFails(set(ref(a,path),{...value,day:day-3,ts:ts-3*86400000}));
 await assertSucceeds(set(ref(a,'users/alice/gameSaves/garage'),{r:'r2',d:'j{}'}));
});

test('shared expedition access requires mutual friendship and protects the partner path and campaign identity',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),id='-0123456789012345678';
 const path='atlasPairs/alice/bob/'+id;
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{'friends/alice/bob':true,'friends/bob/alice':true}));
 const run={v:1,seed:'123456789012',created:Date.now()};
 await assertSucceeds(set(ref(a,path),run));
 await assertSucceeds(get(ref(b,path)));
 await assertFails(get(ref(m,path)));
 await assertSucceeds(set(ref(a,path+'/players/p0/solved/r0'),true));
 await assertSucceeds(set(ref(b,path+'/players/p1/solved/r0'),true));
 await assertFails(set(ref(a,path+'/players/p1/solved/r1'),true));
 await assertFails(set(ref(a,path+'/players/p1/drafts/r2'),'0'.repeat(25)));
 await assertFails(remove(ref(a,path+'/players/p0/solved/r0')));
 await assertFails(set(ref(a,path+'/seed'),'replacement-seed'));
 await assertFails(remove(ref(b,path)));
 await assertFails(set(ref(b,path),run));
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'blocked/bob/alice'),true));
 await assertFails(get(ref(a,path)));
 await assertFails(set(ref(a,path+'/players/p0/solved/r1'),true));
});

test('public lobby directory is opt-in, bounded, authenticated, and cannot reveal room state',async()=>{
 const a=db('alice'),b=db('bob'),anon=env.unauthenticatedContext().database(),code='A'.repeat(20),privateCode='B'.repeat(20);
 const room={host:'alice',hn:'alice',ts:Date.now(),status:'lobby',game:'ludo',cfg:{d:1},seats:{0:{k:'p',uid:'alice',name:'alice'},1:{k:'open'},2:{k:'open'},3:{k:'off'}}};
 await env.withSecurityRulesDisabled(ctx=>update(ref(ctx.database()),{['rooms/'+code]:room,['rooms/'+privateCode]:room}));
 // Match the production compat .once('value') query rather than the SDK get() transport.
 const readList=q=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{unsubscribe();reject(Error('Directory query timed out'))},5000);
  const unsubscribe=onValue(q,snapshot=>{clearTimeout(timer);resolve(snapshot)},error=>{clearTimeout(timer);reject(error)},{onlyOnce:true});
 });
 const list=d=>query(ref(d,'lobbyDirectory'),orderByChild('ts'),startAt(Date.now()-120000),limitToLast(50));
 assert.equal((await assertSucceeds(readList(list(b)))).exists(),false);
 const value={code,game:'ludo',players:1,open:2,ts:serverTimestamp()};
 await assertFails(set(ref(b,'lobbyDirectory/alice'),value));
 await assertFails(set(ref(b,'lobbyDirectory/bob'),value));
 await assertFails(set(ref(a,'lobbyDirectory/alice'),{...value,players:2}));
 await assertFails(set(ref(a,'lobbyDirectory/alice'),{...value,game:'poker'}));
 await assertFails(set(ref(a,'lobbyDirectory/alice'),{...value,chat:'private'}));
 await assertSucceeds(set(ref(a,'lobbyDirectory/alice'),value));
 const listed=(await assertSucceeds(readList(list(b)))).val();
 assert.equal(listed.alice.code,code);assert.deepEqual(Object.keys(listed.alice).sort(),['code','game','open','players','ts']);
 await assertFails(get(ref(b,'rooms/'+code)));
 await assertFails(get(ref(b,'lobbyDirectory')));
 await assertFails(readList(list(anon)));
 // Older explicitly public metadata may be queried, but only in a bounded window; the client filters expired rows.
 await assertSucceeds(readList(query(ref(b,'lobbyDirectory'),orderByChild('ts'),startAt(0),limitToLast(50))));
 await assertFails(readList(query(ref(b,'lobbyDirectory'),orderByChild('ts'),startAt(Date.now()-120000))));
 await assertFails(readList(query(ref(b,'lobbyDirectory'),orderByChild('ts'),startAt(Date.now()-120000),limitToLast(51))));
 await assertFails(remove(ref(b,'lobbyDirectory/alice')));
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'rooms/'+code+'/status'),'play'));
 await assertFails(set(ref(a,'lobbyDirectory/alice'),value));
 await assertSucceeds(remove(ref(a,'lobbyDirectory/alice')));
 assert.equal((await assertSucceeds(readList(list(b)))).exists(),false);
});

test('invitation-only rooms require an unexpired invitation from the actual host, not merely a code',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),code='C'.repeat(20),other='D'.repeat(20),path='rooms/'+code,ts=Date.now();
 const room={host:'alice',hn:'alice',ts,status:'lobby',game:'ludo',cfg:{d:1,force:false,all:false,np:4},seats:{0:{k:'p',uid:'alice',name:'alice'},1:{k:'open'},2:{k:'open'},3:{k:'off'}}};
 await env.withSecurityRulesDisabled(ctx=>update(ref(ctx.database()),{[path]:room,['rooms/'+other]:room,'friends/alice/bob':true,'friends/bob/alice':true}));
 const claim=(uid,seat)=>update(ref(db(uid)),{[path+'/seats/'+seat]:{k:'p',uid,name:uid},[path+'/pings/'+uid]:serverTimestamp(),['expiry/rooms/'+code]:serverTimestamp()});
 await assertFails(set(ref(b,path+'/access'),'invite'));
 await assertSucceeds(set(ref(a,path+'/access'),'invite'));
 await assertFails(get(ref(b,path+'/game')));
 await assertFails(claim('bob',1));
 await assertFails(set(ref(a,'lobbyDirectory/alice'),{code,game:'ludo',players:1,open:2,ts:serverTimestamp()}));
 const invite={mid:'room:'+code,code,name:'alice',game:'ludo',t:0,ts:serverTimestamp()};
 await assertSucceeds(update(ref(a),{'invites/bob/alice':invite,'expiry/invites/bob/alice':serverTimestamp()}));
 await assertSucceeds(get(ref(b,path+'/game')));
 await assertFails(get(ref(b,path)));
 await assertFails(get(ref(m,path+'/game')));
 await assertFails(claim('mod',1));
 await assertSucceeds(claim('bob',1));
 await assertSucceeds(remove(ref(b,'invites/bob/alice')));
 await assertSucceeds(get(ref(b,path)));
 await assertFails(claim('mod',2));
 await assertFails(remove(ref(b,path+'/access')));
 await assertSucceeds(set(ref(a,path+'/access'),'code'));
 await assertSucceeds(get(ref(m,path+'/game')));
 await assertSucceeds(set(ref(a,'lobbyDirectory/alice'),{code,game:'ludo',players:2,open:1,ts:serverTimestamp()}));
 await assertFails(set(ref(a,path+'/access'),'invite'));
 await assertSucceeds(remove(ref(a,'lobbyDirectory/alice')));
 await assertSucceeds(set(ref(a,path+'/access'),'invite'));
 await env.withSecurityRulesDisabled(ctx=>set(ref(ctx.database(),'invites/mod/alice'),{...invite,ts:ts-360000}));
 await assertFails(get(ref(m,path+'/game')));
 await assertFails(claim('mod',2));
});

test('friend profile cards are owner-written, mutually friend-readable, and schema limited',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),card={v:1,icon:'knight',color:'sage',banner:'grid',title:'strategist',favorite:'chess'},p='users/alice/profileCard';
 await assertSucceeds(set(ref(a,p),card));await assertFails(get(ref(b,p)));await assertFails(get(ref(m,p)));
 await assertFails(get(ref(env.unauthenticatedContext().database(),p)));
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'friends/alice/bob'),true));await assertFails(get(ref(b,p)));
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'friends/bob/alice'),true));await assertSucceeds(get(ref(b,p)));await assertFails(get(ref(b,'users/alice')));await assertFails(get(ref(b,'users/alice/gameSaves/garage')));
 await assertFails(set(ref(b,p),{...card,color:'brick'}));await assertFails(remove(ref(b,p)));
 for(const invalid of [{...card,icon:'https://example.test/x'}, {...card,color:'#ffffff'}, {...card,favorite:'arbitraryname'}, {...card,unknown:'private'}, {...card,stats:{matches:-1,wins:0,achievements:0}}, {...card,stats:{matches:1,wins:0,achievements:0,secret:1}}])await assertFails(set(ref(a,p),invalid));
 await assertSucceeds(set(ref(a,p),{...card,stats:{matches:10,wins:3,achievements:2}}));await assertSucceeds(set(ref(a,p),card));assert.equal((await get(ref(b,p))).val().stats,undefined);
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'blocked/alice/bob'),{name:'bob',ts:Date.now()}));await assertFails(get(ref(b,p)));
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{'blocked/alice/bob':null,'blocked/bob/alice':{name:'alice',ts:Date.now()}}));await assertFails(get(ref(b,p)));
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{'blocked/bob/alice':null,'deletionLocks/alice':Date.now()+10000}));await assertFails(get(ref(b,p)));
});

test('automatic profile statistics expose only the summary to mutual friends',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),path='users/alice/profileStats';
 const summary={rs:0,ts:1000,matches:14,wins:6,achievements:3,favorites:2,reaction:215,first:2,firstAt:1001,partial:false};
 await assertSucceeds(set(ref(a,path),summary));
 await assertFails(get(ref(b,path)));await assertFails(get(ref(m,path)));
 await assertFails(get(ref(env.unauthenticatedContext().database(),path)));
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{'friends/alice/bob':true,'friends/bob/alice':true}));
 await assertSucceeds(get(ref(b,path)));
 await assertFails(get(ref(b,'users/alice/progress')));await assertFails(get(ref(b,'users/alice')));
 await assertFails(set(ref(b,path),{...summary,matches:999}));
 for(const bad of [{...summary,reaction:-1},{...summary,firstAt:null},{...summary,privateSave:'secret'},{...summary,matches:1.2}])await assertFails(set(ref(a,path),bad));
 await assertSucceeds(set(ref(a,path),{rs:1,ts:1002,matches:0,wins:0,achievements:0,favorites:0,reaction:0}));
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'blocked/bob/alice'),{name:'alice',ts:Date.now()}));
 await assertFails(get(ref(b,path)));
});

test('Robot Forge private save and backup permissions',async()=>{const a=db('alice'),b=db('bob');const path='users/alice/gameSaves/robotforge';await assertSucceeds(set(ref(a,path),{r:'rf1',d:'j{}'}));await assertSucceeds(get(ref(a,path)));await assertFails(get(ref(b,path)));await assertFails(set(ref(b,path),{r:'rf2',d:'j{}'}));});

test('Robot Forge v205 account backup revision and gallery scope',async()=>{const a=db('alice'),b=db('bob'),p='users/alice/robotForge',backup={r:1,ts:Date.now(),payload:'{"version":1,"builds":[]}'};await assertSucceeds(set(ref(a,p),backup));await assertFails(get(ref(b,p)));await assertFails(set(ref(b,p),{...backup,r:2}));await assertFails(set(ref(a,p),backup));await assertSucceeds(set(ref(a,p),{...backup,r:2}));await assertFails(set(ref(a,p),{...backup,r:3,payload:'x'.repeat(132001)}));const plan={version:1,title:'Funke',plan:'[]',allowCopy:false,budget:40,updated:Date.now()};await assertSucceeds(set(ref(a,'robotForgeGallery/alice'),plan));await assertFails(set(ref(b,'robotForgeGallery/alice'),plan));await assertFails(get(ref(b,'robotForgeGallery')));await assertSucceeds(get(query(ref(b,'robotForgeGallery'),orderByChild('updated'),limitToLast(40))));await assertSucceeds(set(ref(a,'robotForgeGallery/alice'),null));});

test('Robot Forge peer signaling limits room creation, reads and writes to authenticated participants',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),path='robotForgeRoomsV1/ABCDEF',meta={host:'alice',created:Date.now()},offer={nonce:'a'.repeat(48),sdp:'test-sdp'};
 await assertFails(set(ref(b,path+'/meta'),meta));
 await assertSucceeds(set(ref(a,path+'/meta'),meta));
 await assertFails(set(ref(b,path+'/meta'),{host:'bob',created:Date.now()}));
 await assertFails(get(ref(b,'robotForgeRoomsV1')));
 await assertFails(get(ref(b,path)));
 await assertSucceeds(get(ref(b,path+'/meta')));
 await assertSucceeds(set(ref(b,path+'/signals/bob/offer'),offer));
 await assertFails(set(ref(m,path+'/signals/bob/offer'),offer));
 await assertFails(get(ref(m,path+'/signals/bob')));
 await assertFails(set(ref(b,path+'/signals/bob/answer'),offer));
 await assertFails(set(ref(a,path+'/signals/bob/answer'),{...offer,nonce:'b'.repeat(48)}));
 await assertSucceeds(set(ref(a,path+'/signals/bob/answer'),offer));
 await assertSucceeds(get(ref(b,path+'/signals/bob/answer')));
 await assertSucceeds(get(ref(a,path+'/signals')));
 await assertFails(set(ref(b,path+'/signals/bob/offer'),{...offer,sdp:'x'.repeat(48001)}));
 await assertFails(remove(ref(b,path)));
 await assertSucceeds(remove(ref(a,path)));
});

test('Robot Forge community rank votes require two distinct accounts and cannot be overwritten',async()=>{
 const a=db('alice'),b=db('bob'),m=db('mod'),q='robotForgeRankQueueV1/light',id='a'.repeat(48),path='robotForgeRankMatchesV1/light/'+id;
 const ticket={id,host:'alice',hostName:'Funke',code:'ABCDEF',created:Date.now()};
 await assertFails(set(ref(b,q),ticket));
 await assertSucceeds(set(ref(a,q),ticket));
 await assertFails(set(ref(a,q),{...ticket,guest:'bob',guestName:'Bot'}));
 await assertSucceeds(set(ref(b,q),{...ticket,guest:'bob',guestName:'Bot'}));
 const record={host:'alice',guest:'bob',hostName:'Funke',guestName:'Bot',code:'ABCDEF',created:Date.now()};
 await assertFails(set(ref(b,path),record));
 await assertFails(set(ref(a,path),{...record,votes:{alice:0,bob:0}}));
 await assertSucceeds(set(ref(a,path),record));
 await assertFails(set(ref(a,path+'/votes/bob'),0));
 await assertFails(set(ref(m,path+'/votes/mod'),0));
 await assertSucceeds(set(ref(a,path+'/votes/alice'),0));
 await assertFails(set(ref(a,path+'/votes/alice'),1));
 await assertSucceeds(set(ref(b,path+'/votes/bob'),0));
 await assertFails(remove(ref(a,path)));
 await assertFails(get(ref(m,'robotForgeRankMatchesV1/light')));
 await assertSucceeds(get(query(ref(m,'robotForgeRankMatchesV1/light'),orderByChild('created'),limitToLast(100))));
 await assertSucceeds(remove(ref(b,q)));
});

test('group administrators can rename only their own groups; members cannot rename',async()=>{
 const gid='-RenameGroup00000001',path='groups/'+gid;
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{
  [path]:{info:{name:'Old',icon:'team',owner:'alice',created:1000},members:{'00':{uid:'alice',name:'alice',role:'admin',since:1000},'01':{uid:'bob',name:'bob',role:'admin',since:1000},'02':{uid:'mod',name:'mod',role:'member',since:1000}}},
  ['groupIndex/alice/'+gid]:'00',['groupIndex/bob/'+gid]:'01',['groupIndex/mod/'+gid]:'02'
 }));
 await assertSucceeds(set(ref(db('bob'),path+'/info/name'),'New group'));
 assert.equal((await get(ref(db('mod'),path+'/info/name'))).val(),'New group');
 await assertFails(set(ref(db('mod'),path+'/info/name'),'Unauthorized'));
 await assertFails(set(ref(db('bob'),path+'/info/owner'),'bob'));
 await assertFails(remove(ref(db('bob'),path+'/info/name')));
 await assertFails(set(ref(db('bob'),path+'/info/name'),'x'.repeat(51)));
 await assertFails(set(ref(db('bob'),path+'/info/name'),'   '));
 await assertSucceeds(set(ref(db('alice'),path+'/info/name'),'Owner rename'));
 await assertSucceeds(set(ref(db('bob'),path+'/info/name'),'Winterturnier – Gruppe 2'));
 await assertFails(set(ref(db('bob'),path+'/info/name'),'Name\nzweite Zeile'));
 await assertFails(set(ref(db('bob'),path+'/info/name'),'\t'));
});
test('private chat aliases belong only to the account that sets them',async()=>{
 const path='chatPreferences/alice/dm_bob/alias';
 await assertSucceeds(set(ref(db('alice'),path),'My nickname'));
 await assertSucceeds(set(ref(db('alice'),path),'René und Martin'));
 await assertFails(set(ref(db('alice'),path),'Name\nzweite Zeile'));
 await assertFails(set(ref(db('alice'),path),'\t'));
 await assertFails(get(ref(db('bob'),path)));
 await assertFails(set(ref(db('bob'),path),'Other'));
 await assertFails(set(ref(db('alice'),'chatPreferences/alice/group_-RenameGroup00000001/alias'),'Group alias'));
 await assertFails(set(ref(db('alice'),path),'x'.repeat(51)));
 await assertFails(set(ref(db('alice'),path),'   '));
 await assertSucceeds(remove(ref(db('alice'),path)));
});

test('group profile fields can only be changed by group admins and are bounded',async()=>{
 const gid='-RenameGroup00000001',path='groups/'+gid;
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{
  [path]:{info:{name:'Group',icon:'team',owner:'alice',created:1000},members:{'00':{uid:'alice',name:'alice',role:'admin',since:1000},'01':{uid:'bob',name:'bob',role:'admin',since:1000},'02':{uid:'mod',name:'mod',role:'member',since:1000}}},
  ['groupIndex/alice/'+gid]:'00',['groupIndex/bob/'+gid]:'01',['groupIndex/mod/'+gid]:'02'
 }));
 const photo='data:image/jpeg;base64,/9j/AA==';
 await assertSucceeds(update(ref(db('bob'),path+'/info'),{name:'Renamed',description:'Welcome',icon:'star',photo}));
 assert.equal((await get(ref(db('mod'),path+'/info/description'))).val(),'Welcome');
 for(const field of ['description','photo','icon'])await assertFails(set(ref(db('mod'),path+'/info/'+field),'Unauthorized'));
 await assertFails(set(ref(db('bob'),path+'/info/description'),'x'.repeat(501)));
 await assertFails(set(ref(db('bob'),path+'/info/photo'),'https://example.com/image.jpg'));
 await assertFails(set(ref(db('bob'),path+'/info/photo'),'data:image/svg+xml;base64,AAAA'));
 await assertFails(set(ref(db('bob'),path+'/info/photo'),'data:image/jpeg;base64,'+'A'.repeat(48000)));
 await assertSucceeds(update(ref(db('alice'),path+'/info'),{description:null,photo:null}));
});

test('group room invitations permit current group members without friendship, but never outsiders or blocked accounts',async()=>{
 const gid='-RenameGroup00000001',code='E'.repeat(20),path='rooms/'+code,ts=Date.now();
 const room={host:'alice',hn:'alice',ts,status:'lobby',access:'invite',game:'ludo',cfg:{d:1,force:false,all:false,np:4},seats:{0:{k:'p',uid:'alice',name:'alice'},1:{k:'open'},2:{k:'open'},3:{k:'off'}}};
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{
  [path]:room,['groups/'+gid]:{info:{name:'Group',icon:'team',owner:'alice',created:1000},members:{'00':{uid:'alice',name:'alice',role:'admin',since:1000},'01':{uid:'bob',name:'bob',role:'member',since:1000}}},
  ['groupIndex/alice/'+gid]:'00',['groupIndex/bob/'+gid]:'01'
 }));
 const send=(to,group=gid)=>update(ref(db('alice')),{['invites/'+to+'/alice']:{mid:'room:'+code,code,group,name:'alice',game:'ludo',t:0,ts:serverTimestamp()},['expiry/invites/'+to+'/alice']:serverTimestamp()});
 await assertFails(send('mod'));await assertFails(send('bob','X'.repeat(20)));
 await assertSucceeds(send('bob'));
 await assertSucceeds(get(ref(db('bob'),path+'/game')));
 await assertFails(get(ref(db('mod'),path+'/game')));
 await env.withSecurityRulesDisabled(c=>set(ref(c.database(),'blocked/bob/alice'),{name:'alice',ts:Date.now()}));
 await assertFails(send('bob'));
 await env.withSecurityRulesDisabled(c=>update(ref(c.database()),{'blocked/bob/alice':null,['groupIndex/bob/'+gid]:null,['groups/'+gid+'/members/01']:null}));
 await assertFails(send('bob'));
});
