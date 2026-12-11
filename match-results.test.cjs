'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict');
const {validateSubmission,reduceClaims,receipts,MATCH_MAX_AGE}=require('./firebase/functions/match-results.cjs');
const now=123456789,mid='-abcdefghijklmnopqrs',match={host:'alice',guest:'bob',state:'accepted',offer:'a',answer:'b',ts:now-6000};
const claim=(uid,outcome,round=1,m=match)=>validateSubmission({mid,round,outcome},uid,m,now);
test('membership, accepted signalling, freshness, key format and round are mandatory',()=>{
 assert.equal(claim('eve','w'),null);assert.equal(claim('alice','fake'),null);assert.equal(claim('alice','w',0),null);assert.equal(claim('alice','w',201),null);assert.equal(claim('alice','w',1,{...match,answer:null}),null);assert.equal(claim('alice','w',1,{...match,ts:now-MATCH_MAX_AGE-1}),null);
 assert.equal(claim('alice','w').winner,1);assert.equal(claim('bob','l').winner,1);
});
test('both authenticated reports must agree; conflicting outcomes never create receipts',()=>{
 const a=claim('alice','w'),b=claim('bob','w');
 let state=reduceClaims(null,a,now);assert.equal(receipts(a,state.rounds[1]),null);
 state=reduceClaims(state,b,now);assert.equal(receipts(a,state.rounds[1]),null);
 assert.equal(reduceClaims(state,claim('bob','l'),now),undefined);
});
test('confirmed results are stable and retries write identical receipt paths',()=>{
 const a=claim('alice','w'),b=claim('bob','l');
 let state=reduceClaims(reduceClaims(null,a,now),b,now);
 const result=receipts(a,state.rounds[1]);assert.deepEqual(result,{['confirmedResults/alice/'+mid+'_1']:'w',['confirmedResults/bob/'+mid+'_1']:'l'});
 assert.deepEqual(receipts(a,reduceClaims(state,a,now).rounds[1]),result);
 assert.equal(reduceClaims(state,claim('alice','d'),now),undefined);
});
