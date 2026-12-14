import test from 'node:test';
import assert from 'node:assert/strict';
import { restoreBook } from './storage.js';
import { matchOptions, OPPONENTS, LEAGUES, duelStats, duelChallenge, recordResult, totalStars, nextPaint, scheduledOpponent, starCount } from './career.js';
import { createSession, loadPhysics } from './arena.js';
import { friendDuel } from './friend-duel.js';
import { NEUTRAL } from './online-state.js';

test('a timed boost earns a shorter cooldown and one challenge star even on a loss',async()=>{
  await loadPhysics();
  const book=restoreBook(null),bot=OPPONENTS[0],career=book.career;
  const s=createSession(book.builds[0].parts,false,'Funke',matchOptions(bot,career));
  try{
    for(let i=0;i<115;i++)s.step({...NEUTRAL,forward:1,boost:i===45});
    assert.equal(s.player.rushHits,1);
    assert.ok(s.player.boost<2);
    const stats={feats:duelStats(s),seconds:42};
    const loss=recordResult(career,bot,'loss',1,20,30,stats);
    assert.equal(loss.bonus,1);
    assert.equal(starCount(career,bot),1);
    assert.equal(career.wins.length,0);
    const win=recordResult(career,bot,'win',0,50,5,stats);
    assert.equal(win.stars,3);
    assert.equal(win.bonus,1);
    assert.equal(win.paint,'Aurora');
    const saved=restoreBook(JSON.parse(JSON.stringify(book))).career;
    assert.equal(totalStars(saved),3);
    assert.equal(nextPaint(saved)[4],12);
    const replay=recordResult(saved,bot,'replay',0,50,5,stats);
    assert.equal(replay.bonus,0);
    assert.equal(replay.paint,undefined);
    assert.equal(saved.bestTimes[bot.id],420);
  } finally{s.dispose()}
});

test('all 180 stars are reachable and completed leagues schedule another run',()=>{
  const {career}=restoreBook(null);
  for(const bot of OPPONENTS){
    assert.equal(scheduledOpponent(career,bot.tier),bot);
    const task=duelChallenge(bot);
    recordResult(career,bot,bot.id,0,100,0,{seconds:task.speed,feats:{[task.key]:task.count}});
  }
  assert.equal(totalStars(career),180);
  for(const league of LEAGUES)assert.ok(scheduledOpponent(career,league.id));
  career.medals[OPPONENTS[3].id]=1;
  assert.equal(scheduledOpponent(career,0),OPPONENTS[3]);
});

test('friend transport starts one shared round, no account identifiers cross the channel',async()=>{
  const players=[],rounds=[],inbox=[[],[]],receive=[],names=['Alpha','Beta'];
  const connect=seat=>callback=>{
    receive[seat]=callback;
    for(const entry of inbox[seat])queueMicrotask(()=>callback(entry));
    return {uid:'local-account-'+seat,seat,names,ready(){},leave:assert.fail,send(packet){
      assert.ok(!JSON.stringify(packet).includes('local-account'));
      const other=1-seat;
      if(receive[other])receive[other](structuredClone(packet));
      else inbox[other].push(structuredClone(packet));
    }};
  };
  try {
    for(const i of [1,0])players.push(await friendDuel(connect(i),restoreBook(null).builds[0],'local-account-'+i,match=>rounds[i]=match));
    assert.deepEqual(rounds.map(r=>r.player.name),names);
    assert.equal(rounds[0].opponent.name,rounds[1].player.name);
    assert.equal(rounds[1].venue,rounds[0].venue);
    assert.equal(rounds[0].ranked,false);
    rounds[1].step({...NEUTRAL,forward:1});
  } finally{for(const p of players)p?.close()}
});
