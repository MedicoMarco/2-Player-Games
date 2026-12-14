(function(root){
'use strict';
const M=root.RobotForgeModel;
const clean=b=>Array.isArray(b)&&!M.validate(b)?b.map(({type,x,y,z})=>({type,x,y,z})):null;
const validInput=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isInteger(n)&&Math.abs(n)<=1);
const validState=p=>Array.isArray(p)&&p.length===11&&p.every(Number.isFinite)&&[0,1,3,4].every(i=>Math.abs(p[i])<=8.5)&&[2,5].every(i=>Math.abs(p[i])<=Math.PI+0.001)&&[6,7].every(i=>Number.isInteger(p[i])&&p[i]>=0&&p[i]<=10)&&Number.isInteger(p[8])&&p[8]===p[6]+p[7]&&p[9]>=0&&p[9]<=181&&[0,1].includes(p[10])&&(p[10]===1)===(p[6]===10||p[7]===10||p[9]>=180);
const encode=m=>[m.player.x,m.player.z,m.player.a,m.bot.x,m.bot.z,m.bot.a,m.player.score,m.bot.score,m.target,m.seconds,Number(m.finished)];
function session({role,blueprint,send,clock=()=>performance.now()}){
 const own=clean(blueprint);if(!own||![0,1].includes(role))throw Error('Invalid peer setup');
 let other=null,match=null,round=1,seq=0,seen=0,lastSent=-Infinity,lastDesign=-Infinity,lastInput=-Infinity,lastState=-Infinity,remote={x:0,z:0},closed=false,localReady=false,remoteReady=false;
 const packet=(kind,data)=>send({v:2,kind,round,seq:++seq,data});
 const fresh=()=>clock()-(role?lastState:lastInput)<750;
 const reset=()=>{match=M.createMatch(role?other:own,false,role?own:other);remote={x:0,z:0};lastInput=lastState=-Infinity;localReady=remoteReady=false};
 function receive(p){
  if(closed||!p||p.v!==2||!Number.isSafeInteger(p.seq)||p.seq<=seen||!Number.isSafeInteger(p.round)||p.round<1)return false;
  if(p.kind==='design'){const b=clean(p.data);if(!b)return false;if(!other){other=b;reset()}else if(JSON.stringify(b)!==JSON.stringify(other))return false}
  else if(p.kind==='input'&&role===0&&other&&p.round===round&&validInput(p.data)){remote={x:p.data[0],z:p.data[1]};lastInput=clock()}
  else if(p.kind==='ready'&&role===0&&other&&p.round===round&&match.finished&&p.data===true){remoteReady=true}
  else if(p.kind==='state'&&role===1&&other&&validState(p.data)){
   if(p.round===round+1&&match.finished&&localReady){round=p.round;reset()}
   else if(p.round!==round)return false;
   const a=p.data;if(a[9]<match.seconds||a[6]<match.player.score||a[7]<match.bot.score||match.finished&&!a[10])return false;
   Object.assign(match.player,{x:a[0],z:a[1],a:a[2],score:a[6]});Object.assign(match.bot,{x:a[3],z:a[4],a:a[5],score:a[7]});Object.assign(match,{target:a[8],seconds:a[9],finished:!!a[10]});lastState=clock()
  }else return false;
  seen=p.seq;return true
 }
 function update(dt,input,connected=true){
  if(closed)return;
  if(!connected){remote={x:0,z:0};lastInput=lastState=-Infinity;return}
  const now=clock();
  // Resend design at a low rate so either endpoint can recover after a stalled handshake.
  if(now-lastDesign>=(!other?250:1000)){packet('design',own);lastDesign=now}
  if(!other)return;
  if(role===0&&fresh()){
   if(match.finished&&localReady&&remoteReady){round++;reset()}
   else if(!match.finished)M.tick(match,input,dt,remote);
  }
  if(now-lastSent>=50){packet(role?'input':'state',role?[input.x,input.z]:encode(match));if(role&&localReady&&match.finished)packet('ready',true);lastSent=now}
 }
 return {receive,update,requestRematch(){if(match?.finished){localReady=true;return true}return false},close(){closed=true},get match(){return match},get round(){return round},get rematchReady(){return localReady},get hostBlueprint(){return role?other:own},get guestBlueprint(){return role?own:other},get waiting(){return !other||!fresh()}};
}
root.RobotForgeNet={session,clean,validInput,validState};
})(globalThis);
