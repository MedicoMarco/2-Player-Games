'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const html=require('./scripts/app-source.cjs')();
const src=html.slice(html.indexOf('const OL_RECONNECT_GRACE='),html.indexOf('\nfunction olNew('));
async function main(){
 const calls=[],errors=[],OL={sess:null,me:'a'};let listener,fail;
 const ss={accountUid:'a',generation:0,remoteApplied:-1,role:1,seen:{},pend:[],ready:0,live:0,pc:{async setRemoteDescription(d){calls.push('sdp:'+d.type)},async addIceCandidate(c){calls.push('ice:'+c.candidate)}},ref:{on(_event,cb,err){listener=cb;fail=err}}};OL.sess=ss;
 const settle=async()=>{for(let i=0;i<20;i++)await Promise.resolve()};
 const api=new Function('OL','olLeave','olOppLeft','olMsg','console','const document={getElementById:()=>null};const PT={},cur=null;const clearInput=()=>{};'+src+'return {olWatchSignal,olIce,olFlush};')(OL,m=>errors.push(m),m=>errors.push(m),e=>e.message,{warn(){}});
 api.olWatchSignal(ss,'h','offer',async()=>calls.push('answer'));
 await listener({val:()=>({ice:{h:{a:{candidate:'a'}}}})});
 await settle();assert.deepEqual(calls,[]);assert.equal(ss.pend.length,1);
 await listener({val:()=>({offer:JSON.stringify({type:'offer',sdp:'example'}),ice:{h:{a:{candidate:'a'},b:{candidate:'b'}}}})});
 await settle();assert.deepEqual(calls,['sdp:offer','ice:a','ice:b','answer']);
 ss.live=1;
 await listener({val:()=>({offer:JSON.stringify({type:'offer'}),ice:{h:{b:{candidate:'b'},c:{candidate:'c'}}}})});
 await settle();await ss.flushing;
 assert.deepEqual(calls,['sdp:offer','ice:a','ice:b','answer','ice:c']);
 fail(new Error('permission denied'));assert.equal(errors.length,1);
 OL.sess=null;await listener({val:()=>null});assert.equal(errors.length,1);
 assert.ok(html.includes('olAccepting.add(u)'));assert.ok(html.includes('m.guest!==OL.me||m.host!==u||m.game!==v.game'));
 assert.ok(!html.includes('setRemoteDescription(olBoost'));
 assert.ok(html.includes('!e.candidate||!olSessionActive(ss)'));
 console.log('Online join: queued and late ICE, native SDP, duplicate prevention and failure handling passed.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
