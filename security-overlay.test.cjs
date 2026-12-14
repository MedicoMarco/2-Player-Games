'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {test}=require('node:test');
const {JSDOM}=require('jsdom');
const source=require('./scripts/app-source.cjs')();
const start=source.indexOf('function olRemoteOverlay(raw){'),end=source.indexOf('function olGuestMsg(m){',start);
assert.ok(start>=0&&end>start);
function fixture(){
 const dom=new JSDOM('<div id="ov"></div>',{runScripts:'outside-only'});
 const d=dom.window.document;
 const ctx=vm.createContext({document:d,$:s=>d.querySelector(s),GAMES:[{id:'pong'}]});
 vm.runInContext(source.slice(start,end),ctx);
 return {render:ctx.olRemoteOverlay,overlay:d.querySelector('#ov'),dom};
}
test('remote overlays retain safe text and buttons, not executable markup',()=>{
 const {render,overlay,dom}=fixture();
 assert.equal(render('<h2 class="kick" style="color:#fff">Runde beendet</h2><button data-a="again">Revanche</button><button data-a="cg" data-g="pong">Pong</button>'),true);
 assert.equal(overlay.querySelector('h2').textContent,'Runde beendet');
 assert.equal(overlay.querySelector('button').dataset.a,'again');
 assert.equal(overlay.querySelector('[data-g]').dataset.g,'pong');
 assert.equal(render('<div id="olp" onclick="alert(1)" style="background-image:url(https://example.com/x)">Text<img src=x onerror=alert(1)><script>alert(1)</script><iframe srcdoc="test"></iframe><svg onload="alert(1)"></svg><a href="javascript:alert(1)">link</a><button formaction="https://example.com" data-a="delete-confirm">X</button></div>'),true);
 assert.equal(overlay.querySelectorAll('script,img,iframe,svg,a,[onclick],[onerror],[id],[formaction],[data-a]').length,0);
 assert.equal(overlay.querySelector('button').disabled,true);
 assert.equal(overlay.querySelector('div').style.backgroundImage,'');
 assert.equal(render({html:'bad'}),false);assert.equal(render('x'.repeat(64001)),false);
 dom.window.close();
});
test('guest overlay route uses safe renderer',()=>{assert.match(source,/else\s*\{[^{}]*olRemoteOverlay\(m\.o\)/);assert.doesNotMatch(source,/showOv\(m\.o\)/)});

test('host cannot replay results or increment another account; new round needs local consent',()=>{
 const begin=source.indexOf('function olGuestResult(ss,w){'),end=source.indexOf('function olGuestMsg(m){',begin);
 assert.ok(begin>=0&&end>begin);
 const results=[],OL={me:'guest'};
 const ctx=vm.createContext({OL,olRecord:k=>results.push(k)});
 vm.runInContext(source.slice(begin,end),ctx);
 const ss={live:true,role:1,accountUid:'guest',guestResultArmed:true};
 for(const value of [null,'2',-1,3,{}])assert.equal(ctx.olGuestResult(ss,value),false);
 assert.equal(ctx.olGuestResult(ss,2),true);
 assert.equal(ctx.olGuestResult(ss,1),false);
 ctx.olGuestRoundStarted(ss);assert.equal(ctx.olGuestResult(ss,1),false);
 ctx.olGuestRematch(ss);assert.equal(ctx.olGuestResult(ss,1),false);
 ctx.olGuestRoundStarted(ss);OL.me='other';assert.equal(ctx.olGuestResult(ss,1),false);
 OL.me='guest';assert.equal(ctx.olGuestResult(ss,0),true);
 assert.deepEqual(results,['w','d']);
});
