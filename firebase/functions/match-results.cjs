'use strict';
// A matching report from both authenticated participants is a confirmed result, not a proof of gameplay.
const MATCH_MAX_AGE=6*60*60*1000,MAX_ROUND=200;
const validKey=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{20,128}$/.test(v);
// Independently replay the complete legal transcript, including alternating starting players.
function replayConnectFour(moves,round){
 if(!Array.isArray(moves)||!Number.isInteger(round)||round<1||moves.length<7||moves.length>42)return null;
 const board=Array(42).fill(0);
 let winner=null;
 for(let ply=0;ply<moves.length;ply++){
  const col=moves[ply],player=1+(round-1+ply)%2;
  if(winner!==null||!Number.isInteger(col)||col<0||col>6)return null;
  let row=5;while(row>=0&&board[row*7+col])row--;
  if(row<0)return null;
  board[row*7+col]=player;
  for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){
   let count=1;
   for(const sign of [-1,1]){
    let x=col+sign*dx,y=row+sign*dy;
    while(x>=0&&x<7&&y>=0&&y<6&&board[y*7+x]===player){count++;x+=sign*dx;y+=sign*dy}
   }
   if(count>=4)winner=player;
  }
  if(winner===null&&ply===41)winner=0;
 }
 return winner;
}
function validateSubmission(input,uid,match,now){
 if(!input||typeof input!=='object'||!validKey(input.mid)||!Number.isInteger(input.round)||input.round<1||input.round>MAX_ROUND||!['w','l','d'].includes(input.outcome))return null;
 if(!match||match.state!=='accepted'||!match.offer||!match.answer||typeof match.host!=='string'||typeof match.guest!=='string'||match.host===match.guest||![match.host,match.guest].includes(uid)||!Number.isFinite(match.ts)||match.ts>now||now-match.ts>MATCH_MAX_AGE)return null;
 const host=uid===match.host,winner=input.outcome==='d'?0:input.outcome==='w'?(host?1:2):(host?2:1);
 const game=match.game;if(typeof game!=='string')return null;
 const proof=game==='viergewinnt'?input.moves:null;
 if(game==='viergewinnt'&&replayConnectFour(proof,input.round)!==winner)return null;
 return {mid:input.mid,round:input.round,uid,host:match.host,guest:match.guest,role:host?'host':'guest',game,winner,proof:proof?proof.join(''):null};
}
function reduceClaims(current,claim,now){
 const state=current||{host:claim.host,guest:claim.guest,game:claim.game,expiresAt:now+MATCH_MAX_AGE,rounds:{}};
 if(state.host!==claim.host||state.guest!==claim.guest||state.game!==claim.game||state.expiresAt<now)return undefined;
 const rounds=state.rounds||{},key=String(claim.round),prior=rounds[key]||{};
 if(prior[claim.role]!==undefined&&prior[claim.role]!==claim.winner)return undefined;
 const proofKey=claim.role+'Proof';
 if(prior[proofKey]!==undefined&&prior[proofKey]!==claim.proof)return undefined;
 const row={...prior,[claim.role]:claim.winner,...(claim.proof!==null?{[proofKey]:claim.proof}:{})};
 if(row.host!==undefined&&row.guest!==undefined&&row.host===row.guest&&(claim.game!=='viergewinnt'||row.hostProof===row.guestProof))row.winner=row.host;
 return {...state,rounds:{...rounds,[key]:row}};
}
function receipts(claim,row){
 if(!row||![0,1,2].includes(row.winner))return null;
 const key=claim.mid+'_'+claim.round,w=row.winner;
 return {['confirmedResults/'+claim.host+'/'+key]:w===0?'d':w===1?'w':'l',['confirmedResults/'+claim.guest+'/'+key]:w===0?'d':w===2?'w':'l'};
}
module.exports={MATCH_MAX_AGE,MAX_ROUND,replayConnectFour,validateSubmission,reduceClaims,receipts};
