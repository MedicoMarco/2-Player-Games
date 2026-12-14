import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createPeerHost} from './peer-host.js';
import {starter} from './workshop.js';
import {NEUTRAL,ROOM_MODES} from './online-state.js';
import {wireChannel} from './peer-transport.js';

function peer(){const messages=[];return {messages,send:p=>messages.push(structuredClone(p)),close(){},last:kind=>messages.filter(p=>p.kind===kind).at(-1)}}
for(const mode of Object.keys(ROOM_MODES))test('direct host: '+mode+' lobby, start, snapshot and same-account reconnect',async()=>{
 let time=100;
 const robot={name:'Funke',parts:starter()};
 const initial={kind:'host',mode,venue:'rail',division:'middle',robot};
 const h=await createPeerHost({code:'ABCDEF',hostUid:'host',initial,autoTick:false,clock:()=>time});
 try{
  const owner=peer();h.receive(owner,'host',initial);assert.equal(owner.last('seat').seat,0);
  const clients=[];
  for(let i=1;i<ROOM_MODES[mode].capacity;i++){const p=peer();clients.push(p);h.receive(p,'p'+i,{kind:'join',code:'ABCDEF',robot});assert.equal(p.last('seat').seat,i)}
  const guest=clients[0];const seat=guest.last('seat');
  h.receive(guest,'p1',{kind:'start'});assert.equal(owner.last('start'),undefined);
  h.receive(owner,'host',{kind:'start'});const start=owner.last('start');
  assert.equal(start.mode,mode);assert.equal(guest.last('start').round,start.round);
  assert.ok(guest.last('state').robots.length>=2);
  h.disconnect(guest);
  const outsider=peer();h.receive(outsider,'other',{kind:'resume',code:'ABCDEF',key:seat.key});assert.equal(outsider.last('error').kind,'error');
  const restored=peer();h.receive(restored,'p1',{kind:'resume',code:'ABCDEF',key:seat.key});assert.equal(restored.last('seat').seat,seat.seat);
  for(let i=0;i<45;i++){time+=60;h.receive(restored,'p1',{kind:'input',input:{...NEUTRAL,forward:1}});h.tick()}
  assert.ok(restored.last('state').elapsed>0);
  assert.equal(restored.last('state').round,start.round);
 }finally{h.close()}
});
test('data channel framing reconstructs large start packets and limits congestion',()=>{
 const frames=[],received=[],dc={readyState:'open',bufferedAmount:0,send:s=>frames.push(s),close(){}};
 const wire=wireChannel(dc,p=>received.push(p),()=>{});
 const packet={kind:'start',text:'a'.repeat(100000)};wire.send(packet);
 assert.ok(frames.length>1);for(const data of frames)dc.onmessage({data});
 assert.deepEqual(received,[packet]);dc.bufferedAmount=200000;const count=frames.length;wire.send({kind:'state',text:'a'});assert.equal(frames.length,count);
});
