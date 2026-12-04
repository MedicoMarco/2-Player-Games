'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),rules=JSON.parse(fs.readFileSync('firebase/database.rules.json','utf8')).rules;
const source=html.slice(html.indexOf('const olSport=id=>'),html.indexOf('const olSportId='));
const api=new Function(source+'return {olDuelGame,olRoomGame,olOnlineGame,ONLINE_DUEL_GAMES,ONLINE_ROOM_GAMES}')();
const re=new RegExp(rules.matches.$mid.game['.validate'].match(/matches\(\/(.+)\/\)/)[1]);
const rooms=[...rules.rooms.$code.game['.validate'].matchAll(/newData\.val\(\) === '([^']+)'/g)].map(x=>x[1]);
const ids=[...html.matchAll(/\bid:'([a-z]+)'/g)].map(x=>x[1]);
assert.equal(api.ONLINE_DUEL_GAMES.length,27);assert.equal(api.ONLINE_ROOM_GAMES.length,5);
for(const id of api.ONLINE_DUEL_GAMES){assert.ok(re.test(id)&&ids.includes(id)&&api.olOnlineGame(id)&&!api.olRoomGame(id),id)}
assert.deepEqual([...api.ONLINE_ROOM_GAMES].sort(),rooms.sort());
for(const id of rooms){assert.ok(ids.includes(id)&&api.olOnlineGame(id)&&!api.olDuelGame(id),id)}
for(const id of ['sudoku','fabrik','tdefense','solitaire','pulsecircuit','superbowling','kristall','trafficcontrol','precisionparking','cup','unknown'])assert.equal(api.olOnlineGame(id),false,id);
const calls=[],OL={},S={t:7},GAMES=[...api.ONLINE_DUEL_GAMES,...api.ONLINE_ROOM_GAMES].map(id=>({id}));
const create={closest:()=>({classList:{add:x=>calls.push(x)},scrollIntoView:()=>calls.push('scroll')}),focus:()=>calls.push('focus')};
const openSource=html.slice(html.indexOf('function olOpenGame(id)'),html.indexOf('function olClose()',html.indexOf('function olOpenGame(id)')));
const run=new Function('OL','S','GAMES','olOnlineGame','olRoomGame','olClose','start','olOpen','toMenu','toast','$','let cur=null,cup=null;'+openSource+'return olOpenGame')(OL,S,GAMES,api.olOnlineGame,api.olRoomGame,()=>calls.push('close'),id=>calls.push('start:'+id),()=>calls.push('open'),()=>calls.push('menu'),x=>calls.push('toast'),()=>({querySelector:()=>create}));
for(const id of api.ONLINE_DUEL_GAMES){calls.length=0;run(id);assert.equal(OL.quickGame,id);assert.equal(OL.t,7);assert.equal(OL.tab,'fr');assert.deepEqual(calls,['open'])}
for(const id of api.ONLINE_ROOM_GAMES){calls.length=0;run(id);assert.deepEqual(calls,['close','start:'+id,'online-entry-highlight','focus','scroll'])}
calls.length=0;run('fabrik');assert.equal(calls.length,0);OL.sess={};run('pong');assert.deepEqual(calls,['toast']);delete OL.sess;
assert.ok(html.includes('olOnlineGame(g.id)?')&&html.includes('olDuelGame(g.id)?')&&html.includes('olDuelGame(OL.quickGame)')&&html.includes('cupAll().filter(olDuelGame)'));
console.log('Online entry: 27 duel games + 5 room games, Firebase allowlists, direct entry routing, blocked sessions and offline exclusions passed.');
