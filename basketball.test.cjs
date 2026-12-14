'use strict';
const html=require('./scripts/app-source.cjs')();
const source=require('node:fs').readFileSync(require('node:path').join(__dirname,'app/games/bball.js'),'utf8').replace("    dbg:()=>","    test:{P,ball,stats,rating,give,shoot,defend,actionDown,actionUp,inbound,step,setTime:v=>time=v,setClock:v=>shotClock=v,setOT:v=>ot=v},\n    dbg:()=>");
function make(diff=1,solo=false,cpu=solo?2:0){
 let ended=null,keys={};const c=new Proxy({}, {get:(o,k)=>k==="createLinearGradient"?()=>({addColorStop(){}}):()=>{},set:()=>true});
 const f=new Function("S","isSolo","DI","LV","cl","rnd","snd","spark","finSolo","fin","K","kx","ky","bg","rr","circ","textAt","drawBall","c","n1","n2","LS","highScore","let ON=null;"+source+"return bball()");
 const g=f({t:3,cpu},()=>solo,()=>diff,a=>a[diff],(x,a,b)=>Math.max(a,Math.min(b,x)),(a,b)=>(a+b)/2,()=>{},()=>{},(s,d)=>ended={s,d},w=>ended={w},keys,i=>i?Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft):Number(!!keys.KeyD)-Number(!!keys.KeyA),i=>i?Number(!!keys.ArrowDown)-Number(!!keys.ArrowUp):Number(!!keys.KeyS)-Number(!!keys.KeyW),()=>{},()=>{},()=>{},()=>{},()=>{},c,"P1",()=>"P2",[],()=>0);
 return {g,keys,ended:()=>ended,advance:(duration)=>{for(let i=0;i<Math.round(duration*120);i++)g.update(1/120)}};
}
let passed=0;
function ck(x,n){if(!x)throw Error(n);passed++}
let m=make(),g=m.g,p=g.test.P[0],o=g.test.P[1];
m.keys.KeyD=1;m.advance(.5);ck(p.x>330,"Free player movement");m.keys.ShiftLeft=1;const energy=p.energy;m.advance(.3);ck(p.energy<energy,"Sprint consumes stamina");delete m.keys.KeyD;delete m.keys.ShiftLeft;m.advance(.5);ck(p.energy>energy-10,"Stamina regenerates");
m=make();g=m.g;p=g.test.P[0];o=g.test.P[1];p.x=600;p.y=237;o.x=400;o.y=300;p.charge=g.test.rating(0).target;ck(g.test.shoot(0),"Open timed shot launches");m.advance(1.2);ck(g.dbg().score[0]===2&&g.dbg().check>0,"Made two pointer and inbound");m.advance(.7);ck(g.dbg().ball.owner===1,"Opponent possession after score");
m=make();g=m.g;p=g.test.P[0];o=g.test.P[1];p.x=430;p.y=237;o.x=250;o.y=300;p.charge=g.test.rating(0).target;g.test.shoot(0);m.advance(1.15);ck(g.dbg().score[0]===3,"Three pointer outside arc");
m=make();g=m.g;p=g.test.P[0];o=g.test.P[1];p.x=600;p.y=237;o.x=400;o.y=300;p.charge=.02;g.test.shoot(0);m.advance(.85);ck(g.dbg().score[0]===0&&g.dbg().ball.owner===-1&&!g.dbg().ball.shot,"Mistimed shot becomes loose rebound");
g.test.ball.x=p.x;g.test.ball.y=p.y;g.test.ball.z=8;g.test.ball.vx=g.test.ball.vy=g.test.ball.vz=0;g.test.ball.lock=0;m.advance(.02);ck(g.dbg().ball.owner===0&&g.dbg().stats[0].rebounds===1,"Rebound pickup");
m=make();g=m.g;p=g.test.P[0];o=g.test.P[1];p.x=300;p.y=237;o.x=329;o.y=237;p.protect=0;g.test.defend(1);ck(g.dbg().ball.owner===1&&g.dbg().stats[1].steals===1,"Steal transfers possession");
m=make();g=m.g;p=g.test.P[0];o=g.test.P[1];p.x=600;p.y=237;o.x=626;o.y=237;p.charge=g.test.rating(0).target;g.test.shoot(0);o.jump=.34;m.advance(.17);ck(g.dbg().stats[1].blocks===1,"Jump blocks low ball");
m=make();g=m.g;g.test.setClock(.01);m.advance(.02);ck(g.dbg().check>0&&g.dbg().turnovers===1,"Shot clock turnover");
m=make();g=m.g;g.test.setTime(.01);m.advance(.02);ck(g.dbg().ot&&!g.dbg().finished,"Tied game enters golden basket");m.advance(.9);let i=g.dbg().ball.owner;p=g.test.P[i];o=g.test.P[1-i];p.x=i?200:600;p.y=237;o.x=400;o.y=300;p.charge=g.test.rating(i).target;ck(g.test.shoot(i),"Overtime shot allowed");m.advance(1.2);ck(g.dbg().finished&&m.ended()?.w===i+1,"Golden basket ends match");
m=make();g=m.g;m.keys.Space=1;m.advance(.4);ck(g.dbg().players[0].charge>.3,"Keyboard hold charges");delete m.keys.Space;m.advance(.02);ck(g.dbg().ball.shot!==null,"Keyboard release shoots");
m=make();g=m.g;g.dragStart(66,431,0,10);g.dragMove(103,431,0,10);m.advance(.4);ck(g.dbg().players[0].x>310,"Touch joystick moves player");g.dragEnd(103,431,0,10);g.dragStart(248,431,0,11);m.advance(.4);g.dragCancel(0,11);ck(g.dbg().ball.owner===0&&!g.dbg().players[0].action,"Cancelled touch does not fire");
m=make(1,true,2);g=m.g;g.test.give(1);m.advance(7);ck(g.dbg().stats[1].shots>0,"CPU attacks and shoots");g.draw();ck(true,"Canvas draw executes");
m=make(0,true,2);g=m.g;g.test.setTime(.01);m.advance(.02);ck(g.dbg().finished&&m.ended()?.s===0,"Solo finishes and records score");
for(let d=0;d<3;d++){m=make(d,true,2);m.advance(50);ck(m.g.dbg().finished&&Number.isFinite(m.g.dbg().score[1]),"Full solo match difficulty "+d)}

// Bots must not instantly react, and the player must have a movement advantage.
for(let d=0;d<3;d++){
 m=make(d,true,2);g=m.g;p=g.test.P[0];o=g.test.P[1];
 p.x=300;p.y=237;o.x=330;o.y=237;p.protect=0;m.advance(.10);
 ck(g.test.ball.owner===0&&g.test.stats[1].steals===0,"CPU reaction delay "+d);
 m=make(d,true,2);g=m.g;p=g.test.P[0];o=g.test.P[1];m.keys.KeyW=1;m.advance(.8);
 ck(Math.hypot(o.vx,o.vy)<184,"CPU base speed below player "+d);
}
console.log('Street Basketball: '+passed+' regression checks passed.');

// Cover is the actual game renderer on a dedicated throwaway instance.
{
 const m=make(),g=m.g;g.renderCover();const p=g.dbg();
 ck(p.players[0].x===583&&p.players[1].x===633&&p.ball.owner===-1&&p.ball.z===81,'Cover depicts real players and airborne ball');
 ck(p.score[0]===6&&p.score[1]===4&&p.time===18,'Cover stages actual game scoreboard');
 ck(!m.ended(),'Cover does not end a match');
 ck(!/"bball":\s*"[A-Za-z0-9+/=]{100,}"/.test(html),'Stale embedded cover removed');
 ck(html.includes("g.th='./previews/'+g.id+'.webp'")&&require('node:fs').existsSync(require('node:path').join(__dirname,'previews/bball.webp')),'Game menu uses the deferred static preview asset');
}
console.log('Street Basketball cover checks passed.');

{
 const m=make(),p=m.g.test.P[0],q=m.g.test.P[1];m.keys.KeyW=1;m.keys.ArrowDown=1;m.keys.ShiftLeft=1;m.advance(.2);ck(p.sprint&&!q.sprint,'Left Shift sprints player 1 only');delete m.keys.ShiftLeft;m.keys.ShiftRight=1;m.advance(.2);ck(!p.sprint&&q.sprint,'Right Shift sprints player 2 only');delete m.keys.ShiftRight;m.keys.KeyE=1;m.keys.KeyL=1;m.advance(.2);ck(!p.sprint&&!q.sprint,'Old sprint keys disabled');m.keys.BasketGuestSprint=1;m.advance(.2);ck(q.sprint&&!p.sprint,'Online guest sprint independent');
 const solo=make(1,true,2);solo.keys.KeyD=1;solo.keys.ShiftRight=1;solo.advance(.2);ck(solo.g.test.P[0].sprint,'Either Shift works in solo');
}
console.log('Keyboard sprint remapping passed.');

 // All difficulty tiers remain distinct, slower than the human base speed,
 // and react more promptly without instant steals.
for(let d=0;d<3;d++){
 const m=make(d,true,2),g=m.g,p=g.test.P[0],o=g.test.P[1];
 p.x=100;p.y=120;o.x=600;o.y=300;
 g.test.give(1);m.advance(.65);
 ck(Math.abs(o.vx)>0&&Math.hypot(o.vx,o.vy)<184,'Fair CPU movement '+d);
 ck(o.aiThink<= [ .31,.22,.14 ][d]+1e-8,'CPU decision interval '+d);
}
console.log('Moderate CPU balance checks passed.');
