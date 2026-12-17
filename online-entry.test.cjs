'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')(),rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
const source=html.slice(html.indexOf('const olSport=id=>'),html.indexOf('const olSportId='));
const api=new Function(source+'return {olDuelGame,olRoomGame,olOnlineGame,ONLINE_DUEL_GAMES,ONLINE_ROOM_GAMES}')();
const re=new RegExp(rules.matches.$mid.game['.validate'].match(/matches\(\/(.+)\/\)/)[1]);
const rooms=[...rules.rooms.$code.game['.validate'].matchAll(/newData\.val\(\) === '([^']+)'/g)].map(x=>x[1]);
const ids=[...html.matchAll(/\bid:'([a-z]+)'/g)].map(x=>x[1]);
assert.equal(api.ONLINE_DUEL_GAMES.length,30);assert.equal(api.ONLINE_ROOM_GAMES.length,6);
for(const id of api.ONLINE_DUEL_GAMES){assert.ok(re.test(id)&&ids.includes(id)&&api.olOnlineGame(id)&&!api.olRoomGame(id),id)}
assert.deepEqual([...api.ONLINE_ROOM_GAMES].sort(),rooms.sort());
for(const id of rooms){assert.ok(api.olOnlineGame(id)&&!api.olDuelGame(id),id);if(id!=='driftrace')assert.ok(ids.includes(id),id)}
for(const id of ['sudoku','fabrik','tdefense','solitaire','pulsecircuit','superbowling','kristall','trafficcontrol','precisionparking','cup','unknown'])assert.equal(api.olOnlineGame(id),false,id);
assert.ok(api.olOnlineGame('robotforge')&&api.olDuelGame('robotforge'));
const calls=[],OL={},S={t:7},GAMES=['robotforge',...api.ONLINE_DUEL_GAMES,...api.ONLINE_ROOM_GAMES.filter(id=>id!=='driftrace')].map(id=>({id}));
const create={closest:()=>({classList:{add:x=>calls.push(x)},scrollIntoView:()=>calls.push('scroll')}),focus:()=>calls.push('focus')};
const openSource=html.slice(html.indexOf('function olOpenGame(id)'),html.indexOf('function olClose()',html.indexOf('function olOpenGame(id)')));
const run=new Function('OL','S','GAMES','olOnlineGame','olRoomGame','olClose','start','olOpen','toMenu','toast','$','let cur=null,cup=null;'+openSource+'return olOpenGame')(OL,S,GAMES,api.olOnlineGame,api.olRoomGame,()=>calls.push('close'),id=>calls.push('start:'+id),()=>calls.push('open'),()=>calls.push('menu'),x=>calls.push('toast'),()=>({querySelector:()=>create}));
for(const id of api.ONLINE_DUEL_GAMES.filter(id=>id!=='garagerepublic')){calls.length=0;run(id);assert.equal(OL.quickGame,id);assert.equal(OL.t,7);assert.equal(OL.tab,'fr');assert.deepEqual(calls,['open'])}

calls.length=0;run('garagerepublic');assert.deepEqual(calls,['start:garagerepublic']);
for(const id of api.ONLINE_ROOM_GAMES.filter(id=>!['driftrace','puzzleatlas'].includes(id))){calls.length=0;run(id);assert.deepEqual(calls,['close','start:'+id,'online-entry-highlight','focus','scroll'])}
calls.length=0;run('driftrace');assert.deepEqual(calls,[]);
calls.length=0;run('fabrik');assert.equal(calls.length,0);OL.sess={};run('pong');assert.deepEqual(calls,['toast']);delete OL.sess;
assert.ok(html.includes('olOnlineGame(g.id)?')&&html.includes('olDuelGame(g.id)?')&&html.includes('olDuelGame(OL.quickGame)')&&html.includes('cupAll().filter(olDuelGame)'));
const joinSource=html.slice(html.indexOf('async function olJoinRoom('),html.indexOf('/* ---- Klick-Verteilung ---- */'));
function joinContext(current,game){
  return new Function('olRoomGame','cur','gdef','calls',`let cup={},ON=null,OL={};
    const toast=()=>calls.push('blocked');
    const start=(id,_skip,options)=>{calls.push([id,options?.mode]);cur={joinCode:code=>code}};
    ${joinSource}
    return olJoinRoom;
  `)(api.olRoomGame,current,game,calls);
}
(async()=>{
  calls.length=0;
  const code='A'.repeat(20);
  assert.equal(await joinContext(null,null)(code,'driftrace'),code);
  assert.deepEqual(calls,[['driftduell','race']]);
  calls.length=0;
  const currentRace={canJoin:()=>true,joinCode:code=>code};
  assert.equal(await joinContext(currentRace,{id:'driftduell'})(code,'driftrace'),code);
  assert.deepEqual(calls,[]);
  console.log('Online entry: duel and room routing, Drift Duell race invitations, and Firebase allowlists passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});


const {test}=require('node:test');
const reconnectSource=fs.readFileSync('app/online.js','utf8').split('const OL_RECONNECT_GRACE=')[1].split('function olNew(role,mid,gid,names,t){')[0];
function reconnectHarness(role=0){
 const timers=new Map(),events=[],writes=[],node={hidden:true,dataset:{},textContent:''};
 let seq=0,watch;
 const OL={me:'me'},ss={role,accountUid:'me',live:1,dead:0,generation:0,remoteApplied:0,ready:1,seen:{},pend:[],restartAttempts:0,reconnecting:false,ctl:{readyState:'open'}};
 OL.sess=ss;
 ss.ref={on:(_event,fn)=>{watch=fn},child:key=>({set:async value=>writes.push([key,JSON.parse(value)])})};
 ss.pc={connectionState:'connected',iceConnectionState:'connected',signalingState:'stable',localDescription:null,
  createOffer:async options=>{events.push(['offer',options]);return {type:'offer',sdp:'restart'}},
  setLocalDescription:async d=>{ss.pc.localDescription=d;ss.pc.signalingState=d.type==='offer'?'have-local-offer':'stable'},
  setRemoteDescription:async d=>{events.push(['remote',d]);ss.pc.signalingState=d.type==='offer'?'have-remote-offer':'stable'},
  addIceCandidate:async c=>events.push(['ice',c]),
  getStats:async()=>new Map([['transport',{type:'transport',selectedCandidatePairId:'pair'}],['pair',{type:'candidate-pair',currentRoundTripTime:.042}]])
 };
 const add=(fn,ms)=>{const id=++seq;timers.set(id,{fn,ms});return id};
 const clear=id=>timers.delete(id);
 const api=new Function('OL','document','setTimeout','clearTimeout','setInterval','clearInterval','clearInput','PT','cur','toast','olOppLeft','olLeave','olMsg',
  'const OL_RECONNECT_GRACE='+reconnectSource+'\nreturn {olSignalPacket,olSignalJSON,olCandidateGeneration,olIce,olFlush,olConnectionChanged,olConnectionRestored,olConnectionStop,olWatchSignal,olRtt};'
 )(OL,{getElementById:()=>node},add,clear,add,clear,()=>events.push(['clear']),{},null,x=>events.push(['toast',x]),x=>{ss.dead=1;events.push(['left',x])},x=>events.push(['leave',x]),String);
 const settle=async()=>{for(let i=0;i<12;i++)await Promise.resolve()};
 const advance=async ms=>{const job=[...timers.entries()].find(([,v])=>v.ms===ms);if(!job)throw Error('Missing timer '+ms);timers.delete(job[0]);await job[1].fn();await settle()};
 return {api,ss,OL,node,timers,events,writes,advance,settle,emit:value=>watch({val:()=>value})};
}
test('live WebRTC host retries ICE without replacing the match; old answer/candidates are ignored',async()=>{
 const h=reconnectHarness(),s=h.ss;
 h.api.olWatchSignal(s,'g','answer',async()=>{});
 s.pc.connectionState='disconnected';s.pc.iceConnectionState='disconnected';
 h.api.olConnectionChanged(s);assert.equal(s.reconnecting,true);assert.match(h.node.textContent,/wiederhergestellt/);
 await h.advance(2500);assert.equal(s.generation,1);assert.equal(h.writes[0][1].generation,1);assert.equal(h.events.find(e=>e[0]==='offer')[1].iceRestart,true);
 h.emit({answer:JSON.stringify({type:'answer',sdp:'old'}),ice:{g:{old:{candidate:'old'},g1_new:{candidate:'new'}}}});await h.settle();
 assert.equal(s.remoteApplied,0);assert.equal(h.events.some(e=>e[0]==='remote'),false);
 h.emit({answer:JSON.stringify({type:'answer',sdp:'new',generation:1}),ice:{g:{old:{candidate:'old'},g1_new:{candidate:'new'}}}});await h.settle();
 assert.equal(s.remoteApplied,1);assert.deepEqual(h.events.filter(e=>e[0]==='ice'),[['ice',{candidate:'new'}]]);
 s.pc.connectionState='connected';s.pc.iceConnectionState='connected';h.api.olConnectionChanged(s);await h.settle();
 assert.equal(s.reconnecting,false);assert.equal(h.OL.sess,s);assert.equal(h.node.textContent,'Verbunden · 42 ms RTT');
 h.api.olConnectionStop(s);assert.equal(h.timers.size,0);assert.equal(h.node.hidden,true);
});
test('guest answers newer offers once, ignores stale generations and cannot initiate host restart',async()=>{
 const h=reconnectHarness(1),s=h.ss;let answers=0;
 h.api.olWatchSignal(s,'h','offer',async()=>{answers++;await s.pc.setLocalDescription({type:'answer',sdp:'a'})});
 s.pc.connectionState='failed';s.pc.iceConnectionState='failed';h.api.olConnectionChanged(s);
 assert.equal(s.reconnecting,true);assert.equal([...h.timers.values()].some(t=>t.ms===2500),false);
 const packet={offer:JSON.stringify({type:'offer',sdp:'restart',generation:1}),ice:{h:{old:{candidate:'old'},g1_new:{candidate:'new'}}}};
 h.emit(packet);h.emit(packet);await h.settle();
 assert.equal(answers,1);assert.equal(s.generation,1);assert.equal(JSON.parse(h.api.olSignalJSON(s)).generation,1);
 h.emit({offer:JSON.stringify({type:'offer',sdp:'legacy'})});await h.settle();assert.equal(answers,1);
 await h.advance(45000);assert.equal(s.dead,1);assert.equal(h.events.filter(e=>e[0]==='left').length,1);
});
test('brief interruption can recover without a restart; leaving cancels timers and invalid RTT is omitted',async()=>{
 const h=reconnectHarness(),s=h.ss;s.pc.connectionState='disconnected';h.api.olConnectionChanged(s);
 s.pc.connectionState='connected';h.api.olConnectionChanged(s);await h.settle();
 assert.equal(s.reconnecting,false);assert.equal(h.writes.length,0);
 assert.equal(h.api.olRtt(new Map()),null);
 assert.equal(h.api.olSignalPacket('{"type":"answer","sdp":"old","generation":-1}','answer'),null);
 h.api.olConnectionStop(s);assert.equal(h.timers.size,0);
});

const lobbySource=fs.readFileSync('app/online.js','utf8').split('/* Central lobby entry:')[1].split('/* ---- Klick-Verteilung ---- */')[0] .replace(/^.*?\*\/\r?\n/,'');
function lobbyHarness({gid='ludo',signedIn=true,blocked=false,read=null}={}){
 const calls=[],OL={me:signedIn?'a':null,auth:{currentUser:signedIn?{uid:'a'}:null},blocksReady:true,sess:blocked?{}:null};
 OL.db={ref:path=>({once:async event=>{calls.push(['read',path,event]);if(read)await read();return {val:()=>gid}}})};
 const api=new Function('OL','GAMES','olOnlineGame','olRoomGame','olOpen','toast','olOpenGame','olClose','toMenu','start','olJoinRoom','URL','location',
  'let ON=null,cur=null,cup=null,LUN={ref:null};'+lobbySource+'\nreturn {olLobbyCode,olLobbyLink,olLobbyLinkCode,olLobbyGames,olLobbyOpen,olLobbyEnter};'
 )(OL,[{id:'pong',n:'Pong'},{id:'ludo',n:'Ludo'},{id:'puzzleatlas',n:'Puzzle Atlas'},{id:'fabrik',n:'Factory'}],id=>['pong','ludo','puzzleatlas'].includes(id),id=>['ludo','driftrace'].includes(id),()=>calls.push(['login']),()=>{},id=>calls.push(['open',id]),()=>{},()=>{},(...args)=>calls.push(['start',...args]),async(code,game)=>{calls.push(['join',code,game]);return true},URL,{href:'https://example.test/games/?x=1#old'});
 return {api,OL,calls};
}
test('central lobby validates code, resolves only game identifier and routes to existing room join',async()=>{
 const h=lobbyHarness(),code='A'.repeat(20);
 assert.equal(h.api.olLobbyCode('  '+code.toLowerCase()+' '),code);
 assert.equal(h.api.olLobbyCode('O'.repeat(20)),null);
 assert.equal(h.api.olLobbyLink(code),'https://example.test/games/#room='+code);
 assert.equal(h.api.olLobbyLinkCode('#room='+code),code);
 assert.equal(h.api.olLobbyLinkCode('#room='+code+'&other=1'),null);
 assert.equal(await h.api.olLobbyEnter(code),true);
 assert.deepEqual(h.calls,[['read','rooms/'+code+'/game','value'],['join',code,'ludo']]);
 assert.equal(h.api.olLobbyGames().some(g=>g.id==='driftrace'&&g.kind==='room'),true);
 assert.equal(h.api.olLobbyGames().some(g=>g.id==='fabrik'),false);
 h.api.olLobbyOpen('driftrace');assert.deepEqual(h.calls.at(-1),['start','driftduell',0,{mode:'race'}]);
});
test('lobby never joins on invalid code, signed-out session, occupied match or account switch',async()=>{
 const code='A'.repeat(20);
 for(const options of [{signedIn:false},{blocked:true},{gid:'unknown'}]){
  const h=lobbyHarness(options);await assert.rejects(h.api.olLobbyEnter(code));assert.equal(h.calls.some(c=>c[0]==='join'),false);
 }
 const h=lobbyHarness();await assert.rejects(h.api.olLobbyEnter('../bad'));assert.equal(h.calls.length,0);
 let release;const gate=new Promise(r=>release=r),a=lobbyHarness({read:()=>gate});
 const pending=a.api.olLobbyEnter(code);a.OL.me='b';release();
 await assert.rejects(pending,/Konto/);assert.equal(a.calls.some(c=>c[0]==='join'),false);
});


function publicLobbyHarness(){
 const calls=[],uid='alice',code='A'.repeat(20),now=1700000000000;
 const LUN={ref:{},code,role:'host',room:{host:uid,status:'lobby',game:'ludo',seats:{0:{k:'p'},1:{k:'open'},2:{k:'open'},3:{k:'off'}}}};
 const entries={bob:{code:'B'.repeat(20),game:'ludo',players:1,open:2,ts:now},blocked:{code:'C'.repeat(20),game:'ludo',players:1,open:2,ts:now},old:{code:'D'.repeat(20),game:'ludo',players:1,open:2,ts:now-120001},invalid:null};
 let row=null,seq=0;const intervals=new Map();
 const query={orderByChild:key=>{calls.push(['order',key]);return query},startAt:ts=>{calls.push(['startAt',ts]);return query},limitToLast:n=>{calls.push(['limit',n]);return query},once:async()=>({val:()=>entries})};
 const OL={me:uid,db:{ref:path=>path==='lobbyDirectory'?query:{set:async v=>{row=v;calls.push(['set',v])},transaction:async fn=>{const next=fn(row);if(next!==undefined)row=next;return {committed:next!==undefined}}}},blocksReady:true};
 const source=lobbySource.slice(lobbySource.indexOf('const OL_LOBBY_LEASE='),lobbySource.indexOf('function olLobbyShareButton(){'));
 const api=new Function('OL','LUN','olLobbyAccount','olLobbyCode','olRoomGame','olAllowed','olNow','olTS','olLobbyShareButton','toast','setInterval','clearInterval',
 source+'\nreturn {olPublicRoomInfo,olPublicToggle,olPublicStop,olPublicList,olPublicRefresh,active:()=>olPublicRoom,wait:()=>olPublicQueue};'
 )(OL,LUN,()=>!!OL.me,v=>typeof v==='string'&&/^[A-Z]{20}$/.test(v)?v:null,id=>id==='ludo',id=>id!=='blocked',()=>now,()=>now,()=>{},()=>{},fn=>{intervals.set(++seq,fn);return seq},id=>intervals.delete(id));
 return {api,LUN,OL,calls,intervals,row:()=>row,setRow:v=>row=v};
}
test('room publication defaults to private and is limited to open host lobbies',async()=>{
 const h=publicLobbyHarness();assert.equal(h.api.active(),null);assert.equal(h.row(),null);
 h.LUN.role='guest';h.api.olPublicToggle();assert.equal(h.api.active(),null);
 h.LUN.role='host';h.api.olPublicToggle();await h.api.wait();
 assert.equal(h.row().code,h.LUN.code);assert.equal(h.row().players,1);assert.equal(h.row().open,2);
 h.LUN.room.status='play';assert.equal(h.api.olPublicRoomInfo(),null);
 await h.api.olPublicStop();assert.equal(h.row(),null);assert.equal(h.intervals.size,0);
});
test('directory queries stay bounded and omit stale, malformed or locally blocked hosts',async()=>{
 const h=publicLobbyHarness(),list=await h.api.olPublicList();
 assert.equal(list.length,1);assert.equal(list[0].code,'B'.repeat(20));assert.equal('uid' in list[0],false);
 assert.deepEqual(h.calls,[['order','ts'],['startAt',1700000000000-120000],['limit',50]]);
 h.api.olPublicToggle();await h.api.wait();
 h.setRow({code:'Z'.repeat(20)});await h.api.olPublicStop();assert.equal(h.row().code,'Z'.repeat(20));
});


const resumeSource=fs.readFileSync('app/core-src/rooms.js','utf8').split("const LU_RESUME_KEY=")[1].split('async function luReserve(')[0];
function resumeHarness(game='ludo'){
 const now=1700000000000,uid='alice',code='A'.repeat(20),calls=[],stored=new Map(),storage={getItem:k=>stored.get(k)??null,setItem:(k,v)=>stored.set(k,v),removeItem:k=>stored.delete(k)};
 const room={game,host:'bob',ts:now-60000,status:'play',seats:{0:{k:'p',uid:'bob'},1:{k:'p',uid}},pings:{bob:now-1000,alice:now-1000},snap:JSON.stringify({snap:{seq:8}}),act:{alice:JSON.stringify({n:12,a:'roll'})}};
 if(game==='nereid')room.snap=JSON.stringify({snap:{seq:8,rn:123,players:[]}});
 if(game==='driftrace'){room.snap=JSON.stringify({run:'B'.repeat(20),ids:['bob','alice'],packet:{seq:0}});room.act.alice=JSON.stringify({seq:12,run:'B'.repeat(20),mask:0})}
 const ref={once:async event=>{calls.push(['read',event]);return {val:()=>room}}};
 const OL={me:uid,auth:{currentUser:{uid}},BL:{},db:{ref:path=>path?ref:{update:async v=>{calls.push(['update',v])}}}};
 const LUN={ref,code,role:'guest',seat:1,room,actN:15};
 const api=new Function('OL','LUN','sessionStorage','olNow','olTS','GUEST_GRACE','ROOM_IDLE','setTimeout','clearTimeout','const LU_RESUME_KEY='+resumeSource+'\nreturn {luResumeCandidate,luResumeGuest,luRememberGuest,luForgetResume};')(OL,LUN,storage,()=>now,()=>now,600000,900000,setTimeout,clearTimeout);
 api.luRememberGuest(room);LUN.ref=null;
 return {api,OL,LUN,room,ref,stored,calls,uid,code,now};
}
test('reload restores original guest seat without reserving or replaying a previous move',async()=>{
 for(const game of ['ludo','maumau']){
  const h=resumeHarness(game),ticket=h.api.luResumeCandidate();
  assert.equal(ticket.game,game);assert.equal(ticket.actN,15);
  const resumed=await h.api.luResumeGuest(ticket,game,()=>true);
  assert.equal(resumed.ref,h.ref);assert.equal(resumed.seat,1);assert.equal(resumed.actN,15);
  assert.deepEqual(h.calls,[['read','value'],['update',{['rooms/'+h.code+'/pings/alice']:h.now,['expiry/rooms/'+h.code]:h.now}]]);
  h.room.act.alice=JSON.stringify({n:22});
  assert.equal((await h.api.luResumeGuest(ticket,game,()=>true)).actN,22);
  h.api.luForgetResume('someone-else',h.code);assert.ok(h.api.luResumeCandidate());
  h.api.luForgetResume(h.uid,h.code);assert.equal(h.api.luResumeCandidate(),null);
 }
});
test('rejoin rejects lost seats, stale host, invalid snapshot, block, account or game changes',async()=>{
 for(const change of [
  h=>h.room.seats[1]={k:'gone',uid:h.uid},
  h=>h.room.pings.bob=h.now-900000,
  h=>h.room.pings.alice=h.now-600000,
  h=>h.room.snap='invalid',
  h=>h.OL.BL.bob=true,
  h=>h.OL.auth.currentUser={uid:'other'},
  h=>h.room.host=h.uid
 ]){
  const h=resumeHarness(),ticket=h.api.luResumeCandidate();change(h);
  await assert.rejects(h.api.luResumeGuest(ticket,'ludo',()=>true));
  assert.equal(h.calls.some(c=>c[0]==='update'),false);
 }
 const h=resumeHarness(),ticket=h.api.luResumeCandidate();
 await assert.rejects(h.api.luResumeGuest(ticket,'maumau',()=>true));
 await assert.rejects(h.api.luResumeGuest(ticket,'ludo',()=>false));
 assert.equal(h.calls.length,0);
 h.OL.me='other';assert.equal(h.api.luResumeCandidate(),null);
});

test('real-time guest resume uses Nereid snapshots and Drift Race frame sequences',async()=>{
 for(const game of ['nereid','driftrace']){
  const h=resumeHarness(game),ticket=h.api.luResumeCandidate();
  const result=await h.api.luResumeGuest(ticket,game,()=>true);
  assert.equal(result.seat,1);assert.equal(result.actN,15);
  h.room.act.alice=JSON.stringify(game==='driftrace'?{seq:28}:{n:28});
  assert.equal((await h.api.luResumeGuest(ticket,game,()=>true)).actN,28);
  h.LUN.ref=h.ref;h.LUN.actN=31;h.api.luRememberGuest(h.room);
  assert.equal(h.api.luResumeCandidate().actN,15);
  h.api.luRememberGuest(h.room,true);assert.equal(h.api.luResumeCandidate().actN,31);
 }
});
test('real-time resume rejects incomplete snapshots and a mismatched race roster',async()=>{
 for(const [game,payload] of [['nereid',{snap:{seq:8}}],['driftrace',{run:'B'.repeat(20),ids:['bob','other'],packet:{seq:0}}],['driftrace',{run:'invalid',ids:['bob','alice'],packet:{seq:0}}]]){
  const h=resumeHarness(game);h.room.snap=JSON.stringify(payload);
  await assert.rejects(h.api.luResumeGuest(h.api.luResumeCandidate(),game,()=>true));
  assert.equal(h.calls.some(c=>c[0]==='update'),false);
 }
});


const pongTransportSource=fs.readFileSync('app/online.js','utf8').split('const OL_STATE_INTERVAL=')[1].split('/* ---- Host (Spieler 1, blau, links) ---- */')[0];
function pongTransportHarness(game='pong'){
 const sent=[],track={},changes=[],ss={role:0,gid:game,t:5,live:1,round:1,ctl:{readyState:'open',bufferedAmount:0},mv:{readyState:'open',bufferedAmount:0},snd:{track,replaceTrack:async function(v){changes.push(v);this.track=v}}};
 const guest={role:1,gid:game,t:5},OL={sess:ss},values=game==='hockey'?[400,240,340,-50,90,240,710,240,0,0,.9,0,0,0]:[400,240,340,-50,240,240,0,0,.8];
 const api=new Function('OL','cur','olSessionActive','olSend','const OL_STATE_INTERVAL='+pongTransportSource+'\nreturn {olStateValid,olStateSample,olStateBufferedSample,olStateHostControl,olStateTick,olStateReceive,olStateReleasePointers,olStatePlayout,olPongPredict,olPongKeyEdge,olPongClearKeys,olPositionPredict};')(OL,{netSnapshot:()=>values.slice()},s=>OL.sess===s, (ch,p)=>sent.push({ch,p}));
 return {api,ss,guest,sent,track,changes,values};
}
test('Pong state packets are bounded and monotonic; score changes never interpolate across serves',()=>{
 const h=pongTransportHarness(),p={version:1,round:1,seq:1,v:h.values.slice()};
 assert.equal(h.api.olStateReceive(h.guest,p,100),true);
 assert.equal(h.api.olStateReceive(h.guest,p,101),false);
 const next={...p,seq:2,v:[420,240,340,-50,240,260,0,0,.7]};
 assert.equal(h.api.olStateReceive(h.guest,next,140),true);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,120)[0],410);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,120)[5],250);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,200)[0],420);
 const goal={...p,seq:3,v:[400,240,340,-50,240,240,1,0,.8]};
 assert.equal(h.api.olStateReceive(h.guest,goal,180),true);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,160)[6],0);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,180)[6],1);
 for(const v of [[NaN,...p.v.slice(1)],[...p.v.slice(0,6),999,0,.8],p.v.slice(0,8)])assert.equal(h.api.olStateReceive(h.guest,{...p,seq:4,v},200),false);
 assert.equal(h.api.olStateReceive(h.guest,{...p,seq:4,round:2},220),true);
 assert.equal(h.guest.stateFrames.length,1);
 assert.equal(h.api.olStateReceive(h.guest,{...p,seq:5},230),false);
});
test('Pong negotiates before suspending video and uses bounded unreliable updates with reliable keyframes',async()=>{
 const h=pongTransportHarness(),s=h.ss;
 h.api.olStateTick(0);assert.equal(h.sent.length,0);
 h.api.olStateHostControl(s,{pongMode:'ready'});assert.equal(h.changes.length,0);
 h.api.olStateHostControl(s,{pongMode:'v1'});h.api.olStateTick(0);
 assert.equal(h.sent[0].ch,s.ctl);
 h.api.olStateTick(10);assert.equal(h.sent.length,1);
 h.api.olStateTick(34);assert.equal(h.sent[1].ch,s.mv);
 s.mv.bufferedAmount=17000;h.api.olStateTick(70);assert.equal(h.sent.length,2);
 h.api.olStateTick(1050);assert.equal(h.sent[2].ch,s.ctl);
 h.api.olStateHostControl(s,{pongMode:'ready'});
 for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,true);assert.equal(h.changes[0],null);
 h.api.olStateHostControl(s,{pongMode:'video'});
 for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,false);assert.equal(h.changes[1],h.track);
 h.api.olStateTick(2000);assert.equal(h.sent.length,3);
});

test('Air Hockey uses shared transport with separate protocol and bounded mallet and hit state',async()=>{
 const h=pongTransportHarness('hockey'),s=h.ss,p={version:1,round:1,seq:1,v:h.values.slice()};
 assert.equal(h.api.olStateHostControl(s,{pongMode:'v1'}),false);
 assert.equal(h.api.olStateHostControl(s,{stateMode:'v1'}),true);
 h.api.olStateTick(0);assert.deepEqual(h.sent[0].p.stateFrame.v,p.v);
 assert.equal(h.api.olStateReceive(h.guest,p,100),true);
 const v=p.v.slice();v[4]=120;v[5]=220;v[6]=690;v[7]=260;v[11]=1;v[12]=400;v[13]=240;
 assert.equal(h.api.olStateReceive(h.guest,{...p,seq:2,v},140),true);
 const sample=h.api.olStateBufferedSample(h.guest.stateFrames,120,'hockey');
 assert.deepEqual(sample.slice(4,8),[105,230,700,250]);assert.equal(sample[11],0);
 assert.equal(h.api.olStateBufferedSample(h.guest.stateFrames,140,'hockey')[11],1);
 for(const [index,bad] of [[4,750],[6,100],[8,6],[11,-1],[12,Infinity]]){
  const invalid=v.slice();invalid[index]=bad;
  assert.equal(h.api.olStateReceive(h.guest,{...p,seq:3,v:invalid},160),false);
 }
 assert.equal(h.api.olStateReceive(h.guest,{...p,seq:3,v:v.slice(0,9)},160),false);
 h.api.olStateHostControl(s,{stateMode:'ready'});for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,true);
 h.api.olStateHostControl(s,{stateMode:'video'});for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,false);
});
test('Air Hockey snapshot adapter round trips the actual game state without invoking game simulation',()=>{
 const source=fs.readFileSync('app/games/hockey.js','utf8');
 const game=new Function('S','W','H','now',source+'\nreturn hockey(5)')({t:3},800,480,()=>100);
 const v=[300,230,100,-120,110,220,720,250,2,1,-.01,4,300,230];
 game.netLoad(v);assert.deepEqual(game.netSnapshot(),v);
});

test('renderer switch releases captured guest pointers using the legacy reliable input protocol',()=>{
 const h=pongTransportHarness('hockey');h.guest.ctl=h.ss.ctl;h.guest.statePointers=new Map([[1,[730,210]],[2,[720,190]]]);
 h.api.olStateReleasePointers(h.guest);
 assert.deepEqual(h.sent.map(x=>x.p),[{p:'u',i:1,x:730,y:210},{p:'u',i:2,x:720,y:190}]);
 assert.equal(h.sent.every(x=>x.ch===h.ss.ctl),true);
 assert.equal(h.guest.statePointers.size,0);
});
test('failed restoration of suspended video is retried without restarting state updates',async()=>{
 const h=pongTransportHarness('hockey'),s=h.ss;
 h.api.olStateHostControl(s,{stateMode:'v1'});h.api.olStateTick(0);h.api.olStateHostControl(s,{stateMode:'ready'});
 for(let i=0;i<8;i++)await Promise.resolve();
 let attempts=0;s.snd.replaceTrack=async function(v){if(++attempts===1)throw Error('temporary');this.track=v};
 h.api.olStateHostControl(s,{stateMode:'video'});for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,true);
 h.api.olStateTick(1000);for(let i=0;i<8;i++)await Promise.resolve();
 assert.equal(s.stateVideoPaused,false);assert.equal(s.snd.track,h.track);assert.equal(h.sent.length,1);
});


function stateSportFixture(game,remote=false){
 const source=fs.readFileSync('app/games/'+game+'.js','utf8'),keys={};
 let seed=12345678,finished=0;
 const rnd=(a,b)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296};
 const factory=new Function('S','isSolo','cl','LV','DI','rnd','K','PT','kx','ky','snd','spark','fin','B','R',source+'\nreturn '+game+'(5,'+remote+')');
 const inst=factory({cpu:remote?2:0,t:5},()=>false,(x,a,b)=>Math.max(a,Math.min(b,x)),a=>a[1],()=>1,rnd,keys,{},i=>(keys[i?'ArrowRight':'KeyD']?1:0)-(keys[i?'ArrowLeft':'KeyA']?1:0),i=>(keys[i?'ArrowDown':'KeyS']?1:0)-(keys[i?'ArrowUp':'KeyW']?1:0),()=>{},()=>{},()=>{finished++},'#00f','#f00');
 return {inst,keys,finished:()=>finished};
}
test('Basketball and foosball adapters transfer real simulation snapshots without guest simulation',()=>{
 for(const game of ['bball','kicker']){
  const h=pongTransportHarness(game),host=stateSportFixture(game),guest=stateSportFixture(game,true);
  for(let i=0;i<2400;i++){
   host.keys.KeyD=i%180<90;host.keys.ArrowLeft=i%180<90;
   host.keys.KeyW=i%160<80;host.keys.ArrowDown=i%160<80;
   host.keys.Space=i%100<45;host.keys.Enter=i%100<45;
   if(game==='kicker'&&i%40===0){host.inst.key('Space');host.inst.key('Enter')}
   host.inst.update(1/60);
   if(i%2!==0)continue;
   const v=host.inst.netSnapshot().map(n=>Math.round(n*1000)/1000);
   const p={version:1,round:1,seq:i+1,v};
   assert.equal(h.api.olStateValid(p,5,game),true,game+' invalid snapshot '+JSON.stringify(v));
   assert.equal(h.api.olStateReceive(h.guest,p,i*16),true);
   guest.inst.netLoad(v);
   const roundtrip=guest.inst.netSnapshot().map(n=>Math.round(n*1000)/1000);
   assert.deepEqual(roundtrip,v,game+' roundtrip');
  }
  assert.equal(guest.finished(),0);
 }
});
test('sport interpolation keeps ball ownership and goal phases discrete and rejects malformed state',()=>{
 for(const game of ['bball','kicker']){
  const h=pongTransportHarness(game),a=stateSportFixture(game).inst.netSnapshot(),b=a.slice();
  b[0]+=20;
  const continuous=h.api.olStateSample({round:1,v:a,at:0},{round:1,v:b,at:40},20,game);
  assert.equal(continuous[0],a[0]+10);
  const index=game==='bball'?5:6;b[index]=game==='bball'?-1:2;
  const cut=h.api.olStateSample({round:1,v:a,at:0},{round:1,v:b,at:40},20,game);
  assert.deepEqual(cut,a);
  b[index]=99;assert.equal(h.api.olStateValid({version:1,round:1,seq:1,v:b},5,game),false);
 }
});
test('sport renderer switching cancels held touch actions instead of shooting',()=>{
 const h=pongTransportHarness('bball');h.guest.ctl=h.ss.ctl;h.guest.sportTouches=new Map([[3,{i:8}],[4,{i:9}]]);
 h.api.olStateReleasePointers(h.guest);
 assert.deepEqual(h.sent.map(x=>x.p),[{p:'c',i:8},{p:'c',i:9}]);
 assert.equal(h.guest.sportTouches.size,0);
});


function stateBallFixture(game,remote=false){
 const source=fs.readFileSync('app/games/'+game+'.js','utf8'),keys={};
 let seed=12345678,finished=0,time=0;
 const rnd=(a,b)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296};
 const factory=new Function('S','W','H','ON','cl','LV','rnd','K','KM','PT','kx','ky','snd','spark','fin','now','B','R',source+'\nreturn '+game+'(5,'+remote+')');
 const inst=factory({cpu:remote?2:0,t:5},800,480,{role:0},(x,a,b)=>Math.max(a,Math.min(b,x)),a=>a[1],rnd,keys,[['KeyA','KeyD','KeyW','KeyS'],['ArrowLeft','ArrowRight','ArrowUp','ArrowDown']],{},i=>(keys[i?'ArrowRight':'KeyD']?1:0)-(keys[i?'ArrowLeft':'KeyA']?1:0),i=>(keys[i?'ArrowDown':'KeyS']?1:0)-(keys[i?'ArrowUp':'KeyW']?1:0),()=>{},()=>{},()=>{finished++},()=>time,'#00f','#f00');
 return {inst,keys,finished:()=>finished,step:dt=>{time+=dt*1000;inst.update(dt)}};
}
test('Penalty shootout and volleyball actual simulation snapshots are valid and round-trip without guest physics',()=>{
 for(const game of ['elf','volley']){
  const h=pongTransportHarness(game),host=stateBallFixture(game),guest=stateBallFixture(game,true);
  const seen=new Set();
  for(let i=0;i<4200&&!host.finished();i++){
   const k=host.keys;
   k.KeyD=i%180<90;k.ArrowLeft=i%180<90;k.KeyW=i%160<80;k.ArrowUp=i%160<80;
   if(game==='elf'){
    const p=host.inst.who(),key=p?'Enter':'Space';
    if(i%90===0&&p<2){k[key]=true;host.inst.key(key,p)}
    if(i%90===46){k.Space=k.Enter=false}
   }
   host.step(1/60);
   if(i%2!==0)continue;
   const v=host.inst.netSnapshot().map(n=>Math.round(n*1000)/1000);
   const p={version:1,round:1,seq:i+1,v};
   assert.equal(h.api.olStateValid(p,5,game),true,game+' invalid snapshot '+JSON.stringify(v));
   assert.equal(h.api.olStateReceive(h.guest,p,i*16),true);
   guest.inst.netLoad(v);
   assert.deepEqual(guest.inst.netSnapshot().map(n=>Math.round(n*1000)/1000),v,game+' roundtrip');
   seen.add(game==='elf'?v[5]:v[9]+v[10]);
  }
  assert.equal(guest.finished(),0);
  assert.ok(seen.size>1,game+' changed state');
 }
});
test('Penalty and volleyball interpolation holds discrete turn and score changes; penalty gestures cancel safely',()=>{
 for(const game of ['elf','volley']){
  const h=pongTransportHarness(game),a=stateBallFixture(game).inst.netSnapshot(),b=a.slice();
  b[0]+=20;
  assert.equal(h.api.olStateSample({round:1,v:a,at:0},{round:1,v:b,at:40},20,game)[0],a[0]+10);
  const index=game==='elf'?4:9;b[index]++;
  assert.deepEqual(h.api.olStateSample({round:1,v:a,at:0},{round:1,v:b,at:40},20,game),a);
  b[index]=-1;assert.equal(h.api.olStateValid({version:1,round:1,seq:1,v:b},5,game),false);
 }
 const h=pongTransportHarness('elf');h.guest.ctl=h.ss.ctl;h.guest.statePointers=new Map([[7,[400,200]]]);
 h.api.olStateReleasePointers(h.guest);assert.deepEqual(h.sent.map(x=>x.p),[{p:'c',i:7,x:400,y:200}]);
});

test('Tug of war state snapshots round-trip and preserve round results',()=>{
 const h=pongTransportHarness('tug'),src=fs.readFileSync('app/games/tug.js','utf8');
 const make=new Function('S','rnd','now','W','snd','spark','B','R','fin',src+'\nreturn tug(5)');
 const host=make({cpu:0,t:5},(a,b)=>(a+b)/2,()=>100,800,()=>{},()=>{},'#00f','#f00',()=>{});
 const guest=make({cpu:2,t:1},(a,b)=>(a+b)/2,()=>100,800,()=>{},()=>{},'#00f','#f00',()=>{});
 for(let i=0;i<80;i++){
  host.key('KeyA');host.update(.016);
  const v=host.netSnapshot().map(n=>Math.round(n*1000)/1000);
  assert.equal(h.api.olStateReceive(h.guest,{version:1,round:1,seq:i+1,v},i*33),true);
  guest.netLoad(v);assert.deepEqual(guest.netSnapshot(),v);
 }
 const a=[-.96,0,0,0,0,0,0,0,0],b=[-1.04,0,1.2,1,0,1,0,0,0];
 assert.deepEqual(h.api.olStateSample({round:1,v:a,at:0},{round:1,v:b,at:40},20,'tug'),a);
});
test('adaptive buffer grows with arrival jitter, shrinks on steady traffic and never rewinds',()=>{
 const h=pongTransportHarness(),s=h.guest,v=h.values;
 let t=100;
 for(let seq=1;seq<=100;seq++){t+=seq%2?12:55;assert.equal(h.api.olStateReceive(s,{version:1,round:1,seq,v},t),true)}
 const jitterDelay=s.stateDelay;assert.ok(jitterDelay>50&&jitterDelay<=150);
 let last=h.api.olStatePlayout(s,t);
 for(let seq=101;seq<=350;seq++){t+=1000/30;h.api.olStateReceive(s,{version:1,round:1,seq,v},t);const next=h.api.olStatePlayout(s,t);assert.ok(next>=last);last=next}
 assert.ok(s.stateDelay<jitterDelay&&s.stateDelay>=35);
 h.api.olStateReceive(s,{version:1,round:2,seq:351,v},t+800);assert.equal(s.stateDelay,50);assert.equal(s.stateFrames.length,1);
});

test('Pong prediction changes only the guest paddle, responds immediately, and stays near host authority',()=>{
 const h=pongTransportHarness(),s=h.guest,v=[400,240,340,-50,240,240,0,0,0];
 h.api.olStateReceive(s,{version:1,round:1,seq:1,v},100);
 s.keys={ArrowDown:1};s.rtt=100;
 const first=h.api.olPongPredict(s,v,100,true);
 assert.ok(first[5]>240);
 assert.deepEqual(first.filter((_,i)=>i!==5),v.filter((_,i)=>i!==5));
 assert.equal(v[5],240);
 for(let t=116;t<=244;t+=16){
  const prediction=h.api.olPongPredict(s,v,t,true);
  assert.ok(prediction[5]>=240&&prediction[5]<=305);
 }
 s.keys={};let result;
 for(let t=260;t<=340;t+=16)result=h.api.olPongPredict(s,v,t,true);
 assert.ok(result[5]<252);
 assert.deepEqual(h.api.olPongPredict(s,v,360,true),v);
 assert.equal(s.pongPrediction,null);
});
test('Pong prediction handles pointer targets, boundaries, countdowns and round resets',()=>{
 const h=pongTransportHarness(),s=h.guest,v=[400,240,340,0,240,420,0,0,0];
 h.api.olStateReceive(s,{version:1,round:1,seq:1,v},100);
 s.statePointers=new Map([[1,[760,480]]]);
 assert.ok(h.api.olPongPredict(s,v,100,true)[5]>420);
 assert.ok(h.api.olPongPredict(s,v,150,true)[5]<=435);
 assert.deepEqual(h.api.olPongPredict(s,v,166,false),v);
 const serve=[...v];serve[8]=.8;
 h.api.olStateReceive(s,{version:1,round:2,seq:2,v:serve},180);
 assert.deepEqual(h.api.olPongPredict(s,serve,180,true),serve);
 assert.equal(s.pongPrediction,null);
 const other=pongTransportHarness('hockey');assert.equal(other.api.olPongPredict(other.guest,other.values,100,true),other.values);
});
test('Pong keyboard aliases preserve held movement until the last physical key is released',()=>{
 const h=pongTransportHarness(),s=h.guest;s.ctl=h.ss.ctl;const edges=[];
 const emit=(k,d)=>edges.push([k,d]);
 for(const [code,down] of [['KeyW',true],['ArrowUp',true],['KeyW',false],['ArrowUp',false]])assert.equal(h.api.olPongKeyEdge(s,code,down,emit),true);
 assert.deepEqual(edges,[['ArrowUp',1],['ArrowUp',0]]);
 h.api.olPongKeyEdge(s,'KeyS',true,emit);h.api.olPongClearKeys(s);
 assert.deepEqual(s.keys,{});assert.deepEqual(s.pongKeys,{});assert.deepEqual(h.sent.at(-1).p,{k:'ArrowDown',d:0});
});

test('Air Hockey predicts only the guest mallet within authoritative distance and court boundaries',()=>{
 const h=pongTransportHarness('hockey'),s=h.guest,v=h.values.slice();
 h.api.olStateReceive(s,{version:1,round:1,seq:1,v},100);
 s.keys={ArrowRight:1,ArrowUp:1};s.rtt=90;
 const first=h.api.olPositionPredict(s,v,100,true);
 assert.ok(first[6]>v[6]&&first[7]<v[7]);
 for(let t=116;t<=244;t+=16){
  const next=h.api.olPositionPredict(s,v,t,true);
  assert.ok(Math.hypot(next[6]-v[6],next[7]-v[7])<=65.000001);
  assert.ok(next[6]<=770&&next[7]>=30);
  assert.deepEqual(next.filter((_,i)=>i!==6&&i!==7),v.filter((_,i)=>i!==6&&i!==7));
 }
 s.keys={};s.statePointers=new Map([[1,[350,480]]]);
 const touch=h.api.olPositionPredict(s,v,260,true);
 assert.ok(touch[6]<770&&touch[7]>30);
 assert.deepEqual(h.api.olPositionPredict(s,v,360,true),v);
});
test('Volleyball prediction changes horizontal guest movement only; jumping remains authoritative',()=>{
 const h=pongTransportHarness('volley'),s=h.guest,v=[600,170,0,0,0,200,410,600,300,0,0,-.01,1];
 h.api.olStateReceive(s,{version:1,round:1,seq:1,v},100);
 s.keys={ArrowLeft:1,ArrowUp:1};
 const first=h.api.olPositionPredict(s,v,100,true);
 assert.ok(first[7]<600);assert.equal(first[8],300);
 assert.deepEqual(first.filter((_,i)=>i!==7),v.filter((_,i)=>i!==7));
 s.statePointers=new Map([[2,[730,350]],[3,[470,200]]]);
 const touch=h.api.olPositionPredict(s,v,150,true);
 assert.ok(touch[7]>first[7]&&touch[7]<=635);
 assert.equal(touch[8],300);
 assert.deepEqual(h.api.olPositionPredict(s,v,166,false),v);
 s.keys={ArrowUp:1};s.statePointers.clear();
 assert.equal(h.api.olPositionPredict(s,v,180,true)[7],600);
});
test('Prediction games handle simultaneous keyboard aliases without dropping direction',()=>{
 for(const game of ['hockey','volley']){
  const h=pongTransportHarness(game),s=h.guest,edges=[];
  for(const [code,down] of [['KeyA',true],['ArrowLeft',true],['KeyA',false],['ArrowLeft',false]])assert.equal(h.api.olPongKeyEdge(s,code,down,(k,d)=>edges.push([k,d])),true);
  assert.deepEqual(edges,[['ArrowLeft',1],['ArrowLeft',0]]);
 }
});


test('Prediction does not advance a displayed pre-goal sample into the new score state',()=>{
 for(const game of ['pong','hockey','volley']){
  const h=pongTransportHarness(game),s=h.guest,v=game==='volley'?[600,170,0,0,0,200,410,600,410,0,0,0,1]:h.values.slice();
  if(game==='pong')v[8]=0;
  const next=v.slice();next[game==='pong'?6:game==='hockey'?8:9]=1;
  h.api.olStateReceive(s,{version:1,round:1,seq:1,v},100);
  h.api.olStateReceive(s,{version:1,round:1,seq:2,v:next},140);
  s.keys={ArrowDown:1,ArrowRight:1};
  assert.deepEqual((game==='pong'?h.api.olPongPredict:h.api.olPositionPredict)(s,v,150,true),v);
 }
});

test('Firebase room status differentiates offline, pending, failed and acknowledged writes',()=>{
 const source=fs.readFileSync('app/online.js','utf8'),part=source.slice(source.indexOf('function olRoomConnectionInfo('),source.indexOf('function olRoomConnectionPaint('));
 const info=new Function(part+'\nreturn olRoomConnectionInfo')(),now=200000;
 assert.equal(info(null,true,null,now),null);
 assert.equal(info({},false,{ack:now},now).state,'reconnecting');
 assert.equal(info({},null,null,now).state,'connecting');
 assert.equal(info({},true,null,now).state,'connecting');
 assert.equal(info({},true,{ack:now,error:true},now).state,'reconnecting');
 assert.equal(info({},true,{pending:now-11000},now).state,'reconnecting');
 assert.equal(info({},true,{ack:now-1000,ms:82},now).label,'Firebase synchronisiert · 82 ms DB-Antwort');
 assert.equal(info({},true,{ack:now-181000},now).state,'connecting');
});
function replayHarness(){
 const source=fs.readFileSync('app/online.js','utf8');
 const transport=source.slice(source.indexOf('const OL_STATE_INTERVAL='),source.indexOf('/* ---- Host (Spieler 1'));
 const history=source.slice(source.indexOf('const OL_HISTORY_LIMIT='),source.indexOf('function olFin(w){'));
 const OL={me:'alice'};
 const api=new Function('OL',transport+'\n'+history+'\nreturn {olReplayCapture,olReplayValid,olReplaySample};')(OL);
 return {api,OL,ss:{gid:'pong',t:5,accountUid:'alice'},v:[400,240,340,0,240,240,0,0,0]};
}
test('Replay capture is account-scoped, bounded, validated and sampled without mutating state',()=>{
 const h=replayHarness(),{ss,v,api}=h;
 assert.equal(api.olReplayCapture(ss,1,v,100),true);
 assert.equal(api.olReplayCapture(ss,1,v,150),false);
 const next=v.slice();next[0]=420;
 assert.equal(api.olReplayCapture(ss,1,next,200),true);
 const log=ss.replayLog,replay={gid:'pong',t:5,names:['Alice','Bob'],frames:log.frames};
 assert.equal(api.olReplayValid(replay),true);
 assert.equal(api.olReplaySample(log.frames,50,'pong')[0],410);
 assert.equal(log.frames[0].v[0],400);
 h.OL.me='bob';assert.equal(api.olReplayCapture(ss,1,next,300),false);h.OL.me='alice';
 assert.equal(api.olReplayCapture(ss,1,next,300101),false);assert.equal(log.truncated,true);
 assert.equal(api.olReplayValid({...replay,frames:[log.frames[0],{...log.frames[1],at:0}]}),false);
 assert.equal(api.olReplayValid({...replay,frames:[log.frames[0],{...log.frames[1],v:[NaN]}]}),false);
 assert.equal(api.olReplayCapture(ss,2,v,400000),true);assert.equal(ss.replayLog.frames.length,1);assert.equal(ss.replayLog.round,2);
});
test('Replay interpolation never bridges an extended network interruption',()=>{
 const h=replayHarness(),a={at:0,round:1,v:h.v},b={at:1000,round:1,v:h.v.map((n,i)=>i===0?500:n)};
 assert.equal(h.api.olReplaySample([a,b],700,'pong')[0],400);
 assert.equal(h.api.olReplaySample([a,b],1000,'pong')[0],500);
});

test('recent online peers precede free and busy peers; offline and accounts stay isolated',()=>{
 const source=fs.readFileSync('app/online.js','utf8');
 const block=source.slice(source.indexOf('const olStatus=u=>'),source.indexOf('const olDot=u=>'));
 const cache=new Map(),storage={getItem:k=>cache.get(k)||null,setItem:(k,v)=>cache.set(k,v)};
 const now=Date.now(),OL={me:'a',auth:{currentUser:{uid:'a'}},P:{old:{},newer:{g:'pong'},free:{},busy:{g:'pong'}},directory:{},BL:{blocked:1}};
 const api=new Function('OL','localStorage','olAllowed','olNameOf',block+'\nreturn {olRememberPeers,olPeerOrder,olRecentPeers,olPeerCards};')(OL,storage,u=>!OL.BL[u],u=>u);
 api.olRememberPeers(['old','offline','blocked'],'a',now-2000);
 api.olRememberPeers(['newer','a'],'a',now-1000);
 assert.deepEqual(api.olPeerOrder(['busy','free','old','newer','offline']),['newer','old','free','busy','offline']);
 assert.equal(api.olRecentPeers().blocked,undefined);assert.equal(api.olRecentPeers().a,undefined);
 const html=api.olPeerCards(['free','newer','offline'],u=>'['+u+']');assert.ok(html.indexOf('Zuletzt gespielt')<html.indexOf('[newer]'));assert.ok(html.indexOf('[newer]')<html.indexOf('[free]'));assert.ok(html.indexOf('Offline')<html.indexOf('[offline]'));
 delete OL.P.newer;assert.deepEqual(api.olPeerOrder(['newer','old','free']),['old','free','newer']);
 OL.me='b';OL.auth.currentUser.uid='b';assert.deepEqual(api.olRecentPeers(),{});api.olRememberPeers(['old'],'a',now);assert.deepEqual(api.olRecentPeers(),{});
});
