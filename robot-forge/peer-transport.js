import { loadFirebase } from './cloud.js';
import { storageOwner } from './storage.js';
import { createPeerHost, newRoomCode, randomKey, PEER_MODES } from './peer-host.js';

export const FREE_ENDPOINT='firebase';
const ROOT='robotForgeRoomsV1';
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}];
const MAX=524288, CHUNK=12000;
async function account(){
  const api=await loadFirebase(),uid=api.auth().currentUser?.uid;
  if(!uid||uid!==storageOwner())throw Error('Melde dich zuerst bei Play2Gether an.');
  if(typeof RTCPeerConnection!=='function')throw Error('WebRTC wird nicht unterstützt.');
  return {uid,db:api.database(),timestamp:api.database.ServerValue.TIMESTAMP};
}
export async function probePeer(){
  const {db}=await account();
  const snapshot=await db.ref('.info/connected').once('value');
  if(!snapshot.val())throw Error('Firebase ist derzeit nicht verbunden.');
  return {protocol:205,modes:PEER_MODES,peer:true};
}
async function gather(pc,description){
  await pc.setLocalDescription(description);
  if(pc.iceGatheringState!=='complete')await new Promise(resolve=>{
    const finish=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',check);resolve()};
    const check=()=>{if(pc.iceGatheringState==='complete')finish()};
    const timer=setTimeout(finish,8500);pc.addEventListener('icegatheringstatechange',check);check();
  });
  return pc.localDescription.sdp;
}
// Ordered channel, bounded reassembly; skip new snapshots while congested.
export function wireChannel(dc,receive,onClose){
  let pending='',parts=0,ended=false,windowStart=Date.now(),count=0;
  const close=()=>{if(ended)return;ended=true;try{dc.close()}catch{}onClose()};
  dc.onclose=close;dc.onerror=close;
  dc.onmessage=event=>{
    if(typeof event.data!=='string'||event.data.length>CHUNK+1)return close();
    if(Date.now()-windowStart>1000){windowStart=Date.now();count=0}
    if(++count>250)return close();
    const flag=event.data[0];if(flag!=='+'&&flag!=='!')return close();
    pending+=event.data.slice(1);parts++;
    if(pending.length>MAX||parts>Math.ceil(MAX/CHUNK)+1)return close();
    if(flag==='!'){const text=pending;pending='';parts=0;try{receive(JSON.parse(text))}catch{close()}}
  };
  return {send(packet){
    if(ended||dc.readyState!=='open')return;
    if(packet.kind==='state'&&dc.bufferedAmount>131072)return;
    const text=JSON.stringify(packet);if(text.length>MAX||dc.bufferedAmount>MAX)return close();
    try{for(let i=0;i<text.length;i+=CHUNK)dc.send((i+CHUNK>=text.length?'!':'+')+text.slice(i,i+CHUNK))}catch{close()}
  },close,get bufferedAmount(){return dc.bufferedAmount||0}};
}
export function createPeerSocket(packet){
  let stopped=false,cleanups=[],engine,localPeer,channel,initialSent=false;
  const socket={readyState:0,bufferedAmount:0,onopen:null,onmessage:null,onclose:null,
    send(raw){if(stopped)return;let p;try{p=JSON.parse(raw)}catch{return}if(!initialSent){initialSent=true;if(packet.kind==='host')engine.receive(localPeer,hostUid,p);else channel?.send(p);return}if(engine)engine.receive(localPeer,hostUid,p);else channel?.send(p)},
    close(){shutdown()}
  };
  let hostUid;
  const add=fn=>{if(stopped){try{fn()}catch{}}else cleanups.push(fn)};
  function shutdown(){if(stopped)return;stopped=true;socket.readyState=3;engine?.close();for(const fn of cleanups.splice(0)){try{Promise.resolve(fn()).catch(()=>{})}catch{}}queueMicrotask(()=>socket.onclose?.())}
  const deliver=p=>{if(!stopped)queueMicrotask(()=>{if(!stopped)socket.onmessage?.({data:JSON.stringify(p)})})};
  function open(){if(stopped)return;socket.readyState=1;socket.onopen?.()}
  function fail(err){deliver({kind:'error',message:err?.message||'Verbindung fehlgeschlagen.'});setTimeout(shutdown,0)}
  async function host({uid,db,timestamp}){
    hostUid=uid;
    let room,code;
    for(let n=0;n<6;n++){
      code=packet.rank?packet.code:newRoomCode();room=db.ref(ROOT+'/'+code);
      const tx=await room.child('meta').transaction(old=>old?undefined:{host:uid,created:timestamp},undefined,false);
      if(tx.committed)break;room=null;if(packet.rank)break;
    }
    if(!room)throw Error('Raumcode konnte nicht reserviert werden.');
    add(()=>room.remove());await room.onDisconnect().remove();
    add(()=>room.onDisconnect().cancel());
    engine=await createPeerHost({code,hostUid:uid,initial:packet});
    if(stopped){engine.close();return}
    localPeer={send:deliver,close:shutdown};
    const connections=new Map();
    const signals=room.child('signals');
    const removePeer=(id,entry)=>{if(connections.get(id)===entry)connections.delete(id);entry.wire?.close();entry.pc.close()};
    add(()=>{for(const [id,e] of connections)removePeer(id,e)});
    async function offer(snap){
      const guest=snap.key,row=snap.val()?.offer;
      if(guest===uid||!row?.nonce||typeof row.sdp!=='string'||stopped)return;
      const previous=connections.get(guest);
      if(previous?.nonce===row.nonce)return;
      if(previous)removePeer(guest,previous);
      if(connections.size>=10)return;
      const pc=new RTCPeerConnection({iceServers:ICE}),entry={pc,nonce:row.nonce,wire:null};
      connections.set(guest,entry);
      const disconnect=()=>{if(entry.wire)engine.disconnect(entry.wire);removePeer(guest,entry)};
      pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))disconnect()};
      pc.ondatachannel=event=>{
        if(stopped||connections.get(guest)!==entry||entry.wire||event.channel.label!=='forge-v205'){event.channel.close();return}
        entry.wire=wireChannel(event.channel,p=>engine.receive(entry.wire,guest,p),()=>{engine.disconnect(entry.wire);if(connections.get(guest)===entry)connections.delete(guest);pc.close()});
      };
      try{
        await pc.setRemoteDescription({type:'offer',sdp:row.sdp});
        const sdp=await gather(pc,await pc.createAnswer());
        if(stopped||connections.get(guest)!==entry)return;
        await signals.child(guest+'/answer').set({nonce:row.nonce,sdp});
      }catch{disconnect()}
      setTimeout(()=>{if(!entry.wire&&connections.get(guest)===entry)disconnect()},25000);
    }
    signals.on('child_added',offer);signals.on('child_changed',offer);
    add(()=>{signals.off('child_added',offer);signals.off('child_changed',offer)});
    open();
  }
  async function guest({uid,db}){
    const room=db.ref(ROOT+'/'+packet.code);
    let meta=await room.child('meta').once('value');
    if(packet.rank)for(let i=0;i<30&&!stopped&&!meta.exists();i++){await new Promise(r=>setTimeout(r,700));meta=await room.child('meta').once('value')}
    if(packet.rank&&meta.val()?.host!==packet.rank.host)throw Error('Rangraum nicht verfügbar.');
    if(!meta.val()?.host||meta.val().host===uid)throw Error('Raum nicht verfügbar. Ein Gastgeber kann seinen Raum nach einem Seitenneustart nicht wiederherstellen.');
    const signal=room.child('signals/'+uid),nonce=randomKey();
    const pc=new RTCPeerConnection({iceServers:ICE}),dc=pc.createDataChannel('forge-v205');
    add(()=>pc.close());
    channel=wireChannel(dc,deliver,shutdown);
    dc.onopen=open;pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState))shutdown()};
    const check=snap=>{if(!snap.exists())fail(Error('Der Gastgeber hat den Raum beendet.'))};
    room.child('meta').on('value',check);add(()=>room.child('meta').off('value',check));
    const sdp=await gather(pc,await pc.createOffer());if(stopped)return;
    const answer=signal.child('answer');
    const apply=async snap=>{const row=snap.val();if(!stopped&&row?.nonce===nonce&&!pc.remoteDescription)try{await pc.setRemoteDescription({type:'answer',sdp:row.sdp})}catch(e){fail(e)}};
    answer.on('value',apply);add(()=>answer.off('value',apply));
    await signal.child('offer').set({nonce,sdp});
    // Only delete our own offer, and only if a newer attempt has not replaced it.
    add(()=>signal.child('offer').transaction(old=>old?.nonce===nonce?null:undefined,undefined,false));
  }
  queueMicrotask(async()=>{try{const a=await account();if(stopped)return;if(packet.kind==='host')await host(a);else if(['join','resume'].includes(packet.kind))await guest(a);else throw Error('Ranked benötigt eine vertrauenswürdige Wertungsinstanz.')}catch(e){if(!stopped)fail(e)}});
  return socket;
}
