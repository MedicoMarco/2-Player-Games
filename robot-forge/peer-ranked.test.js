import assert from 'node:assert/strict';
import {test} from 'node:test';
import {rankBoard} from './peer-ranked.js';
test('only matching independent votes change community Elo',()=>{
 const match={host:'a',guest:'b',hostName:'A',guestName:'B',created:1};
 assert.equal(rankBoard({a:{...match,votes:{a:0}}},'a','light').rating,1000);
 assert.equal(rankBoard({a:{...match,votes:{a:0,b:1}}},'a','light').rating,1000);
 const rows={a:{...match,votes:{a:0,b:0}}};
 assert.equal(rankBoard(rows,'a','light').rating,1024);
 assert.equal(rankBoard(rows,'b','light').rating,976);
 assert.equal(rankBoard(rows,'a','light').wins,1);
 assert.equal(rankBoard(rows,'a','light').position,1);
});
