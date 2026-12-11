'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const html=require('./scripts/app-source.cjs')();
const src=html.slice(html.indexOf('function olIce(ss,v,from)'),html.indexOf('\nfunction olNew('));
async function main(){
 const calls=[],errors=[],OL={sess:null};let listener,fail;
 const ss={seen:{},pend:[],ready:0,live:0,pc:{async setRemoteDescription(d){calls.push('sdp:'+d.type)},async addIceCandidate(c){calls.push('ice:'+c.candidate)}},ref:{on(_event,cb,err){listener=cb;fail=err}}};OL.sess=ss;
 const api=new Function('OL','olLeave','olOppLeft','olMsg','console',src+'return {olWatchSignal,olIce,olFlush};')(OL,m=>errors.push(m),m=>errors.push(m),e=>e.message,{warn(){}});
 api.olWatchSignal(ss,'h','offer',async()=>calls.push('answer'));
 await listener({val:()=>({ice:{h:{a:{candidate:'a'}}}})});
 assert.deepEqual(calls,[]);assert.equal(ss.pend.length,1);
 await listener({val:()=>({offer:JSON.stringify({type:'offer',sdp:'example'}),ice:{h:{a:{candidate:'a'},b:{candidate:'b'}}}})});
 assert.deepEqual(calls,['sdp:offer','ice:a','ice:b','answer']);
 ss.live=1;
 await listener({val:()=>({offer:JSON.stringify({type:'offer'}),ice:{h:{b:{candidate:'b'},c:{candidate:'c'}}}})});
 await ss.flushing;
 assert.deepEqual(calls,['sdp:offer','ice:a','ice:b','answer','ice:c']);
 fail(new Error('permission denied'));assert.equal(errors.length,1);
 OL.sess=null;await listener({val:()=>null});assert.equal(errors.length,1);
 assert.ok(html.includes('olAccepting.add(u)'));assert.ok(html.includes('m.guest!==OL.me||m.host!==u||m.game!==v.game'));
 assert.ok(!html.includes('setRemoteDescription(olBoost'));
 assert.ok(html.includes('e.candidate&&OL.sess===ss&&!ss.dead'));
 console.log('Online join: queued and late ICE, native SDP, duplicate prevention and failure handling passed.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
