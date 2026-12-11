'use strict';
// A matching report from both authenticated participants is a confirmed result, not a proof of gameplay.
const MATCH_MAX_AGE=6*60*60*1000,MAX_ROUND=200;
const validKey=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{20,128}$/.test(v);
function validateSubmission(input,uid,match,now){
 if(!input||typeof input!=='object'||!validKey(input.mid)||!Number.isInteger(input.round)||input.round<1||input.round>MAX_ROUND||!['w','l','d'].includes(input.outcome))return null;
 if(!match||match.state!=='accepted'||!match.offer||!match.answer||typeof match.host!=='string'||typeof match.guest!=='string'||match.host===match.guest||![match.host,match.guest].includes(uid)||!Number.isFinite(match.ts)||match.ts>now||now-match.ts>MATCH_MAX_AGE)return null;
 const host=uid===match.host;
 return {mid:input.mid,round:input.round,uid,host:match.host,guest:match.guest,role:host?'host':'guest',winner:input.outcome==='d'?0:input.outcome==='w'?(host?1:2):(host?2:1)};
}
function reduceClaims(current,claim,now){
 const state=current||{host:claim.host,guest:claim.guest,expiresAt:now+MATCH_MAX_AGE,rounds:{}};
 if(state.host!==claim.host||state.guest!==claim.guest||state.expiresAt<now)return undefined;
 const rounds=state.rounds||{},key=String(claim.round),prior=rounds[key]||{};
 if(prior[claim.role]!==undefined&&prior[claim.role]!==claim.winner)return undefined;
 const row={...prior,[claim.role]:claim.winner};
 if(row.host!==undefined&&row.guest!==undefined&&row.host===row.guest)row.winner=row.host;
 return {...state,rounds:{...rounds,[key]:row}};
}
function receipts(claim,row){
 if(!row||![0,1,2].includes(row.winner))return null;
 const key=claim.mid+'_'+claim.round,w=row.winner;
 return {['confirmedResults/'+claim.host+'/'+key]:w===0?'d':w===1?'w':'l',['confirmedResults/'+claim.guest+'/'+key]:w===0?'d':w===2?'w':'l'};
}
module.exports={MATCH_MAX_AGE,MAX_ROUND,validateSubmission,reduceClaims,receipts};
