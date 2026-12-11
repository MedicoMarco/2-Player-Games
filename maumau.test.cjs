'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=require('./scripts/app-source.cjs')();
const start=html.indexOf('function mmOK('),end=html.indexOf('function mmNew(',start);
assert.ok(start>=0&&end>start);
const mmOK=new Function('cdR','cdS',html.slice(start,end)+';return mmOK')(c=>c%13,c=>Math.floor(c/13));
for(let top=0;top<52;top++)for(let card=0;card<52;card++)for(let suit=0;suit<4;suit++){
 const r=card%13,st={top,suit,pend:0,dr:0};
 assert.equal(mmOK(st,[card],card,-1),r===9||Math.floor(card/13)===suit||r===top%13);
 assert.equal(mmOK({...st,pend:2},[card],card,-1),r===5);
 assert.equal(mmOK({...st,dr:1},[card],card,card),mmOK(st,[card],card,-1));
 assert.equal(mmOK({...st,dr:1},[card],card,(card+1)%52),false);
}
assert.ok(!html.includes('nicht auf Bube'));
assert.ok(html.includes('if(cdR(q.c)==9){wishFor=q.c;return}'));
assert.ok(html.includes('st.suit=r==9?(w>=0&&w<4?w:wishOf(s,c)):cdS(c)'));
console.log('Mau-Mau: all card/suit combinations, pending draws and drawn-card restrictions passed.');
