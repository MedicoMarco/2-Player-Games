(function(root){
'use strict';
const M=root.RobotForgeModel;
const clean=b=>Array.isArray(b)&&!M.validate(b)?b.map(({type,x,y,z})=>({type,x,y,z})):null;
const validInput=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&Math.abs(n)<=1);
const validState=p=>Array.isArray(p)&&p.length===11&&p.every(Number.isFinite)&&[0,1,3,4].every(i=>Math.abs(p[i])<=8.5)&&[2,5].every(i=>Math.abs(p[i])<=Math.PI+0.001)&&[6,7].every(i=>Number.isInteger(p[i])&&p[i]>=0&&p[i]<=10)&&Number.isInteger(p[8])&&p[8]>=0&&p[8]<=20&&p[9]>=0&&p[9]<=181&&[0,1].includes(p[10]);
const encode=m=>[m.player.x,m.player.z,m.player.a,m.bot.x,m.bot.z,m.bot.a,m.player.score,m.bot.score,m.target,m.seconds,Number(m.finished)];
function session({role,blueprint,send,clock=()=>performance.now()}){
 const own=clean(blueprint);if(!own||![0,1].includes(role))throw Error('Invalid peer setup');
 let other=null,match=null,seq=0,seen=0,lastSent=-Infinity,lastInput=-Infinity,lastSeen=-Infinity,remote={x:0,z:0},closed=false;
 const packet=(kind,data)=>send({v:1,kind,seq:++seq,data});
 function receive(p){
  if(closed||!p||p.v!==1||!Number.isSafeInteger(p.seq)||p.seq<=seen)return false;
  if(p.kind==='design'){const b=clean(p.data);if(!b)return false;if(!other){other=b;match=M.createMatch(role?other:own,false,role?own:other)}else if(JSON.stringify(b)!==JSON.stringify(other))return false}
  else if(p.kind==='input'&&role===0&&other&&validInput(p.data)){remote={x:p.data[0],z:p.data[1]};lastInput=clock()}
  else if(p.kind==='state'&&role===1&&other&&validState(p.data)){const a=p.data;Object.assign(match.player,{x:a[0],z:a[1],a:a[2],score:a[6]});Object.assign(match.bot,{x:a[3],z:a[4],a:a[5],score:a[7]});Object.assign(match,{target:a[8],seconds:a[9],finished:!!a[10]})}
  else return false;
  seen=p.seq;lastSeen=clock();return true
 }
 function update(dt,input,connected=true){
  if(closed||!connected){remote={x:0,z:0};return}
  const now=clock();
  if(!other||now-lastSeen>1000){if(now-lastSent>=250){packet('design',own);lastSent=now}return}
  // A reliable ordered channel carries periodic input and snapshots; no video streaming.
  if(role===0&&match&&!match.finished)M.tick(match,input,dt,now-lastInput<500?remote:{x:0,z:0});
  if(now-lastSent>=50){packet('design',own);packet(role?'input':'state',role?[input.x,input.z]:encode(match));lastSent=now}
 }
 return {receive,update,close(){closed=true},get match(){return match},get hostBlueprint(){return role?other:own},get guestBlueprint(){return role?own:other},get waiting(){return !other||clock()-lastSeen>1000}};
}
root.RobotForgeNet={session,clean,validInput,validState};
})(globalThis);
