const { test } = require('node:test');
const assert = require('node:assert/strict');
require('./new-games/puzzle-atlas-world.js');
const W = globalThis.PuzzleAtlasWorld;

function findSolution(key) {
  const puzzle=W.puzzleFor(key);
  const mode=!!puzzle.ability;
  assert.equal(W.isSolved(puzzle,puzzle.initial,false),false,key+' must start unsolved');
  let board=puzzle.initial.slice();
  if(puzzle.type==='light'){
    for(let i=0;i<board.length;i++)for(let turn=board[i];turn>0&&turn<4;turn++)board=W.move(puzzle,board,i,mode);
  }else{
    const sequence=puzzle.type==='path'?puzzle.solution.slice(1):puzzle.solution;
    for(const cell of sequence){
      board=W.move(puzzle,board,cell,mode);
      assert.ok(board,key+' rejected a solution move');
    }
  }
  assert.equal(W.isSolved(puzzle,board,mode),true,key+' is solvable');
}

test('all 240 rooms and 24 echoes have valid generated solutions',()=>{
  assert.equal(W.ROOMS.size,240);
  assert.equal(W.ECHOES.size,24);
  for(const key of [...W.ROOMS.keys(),...W.ECHOES.keys()])findSolution(key);
});

test('a fresh game opens one room and all rooms, abilities and shortcuts are reachable',()=>{
  const state=W.load();
  assert.deepEqual([...W.ROOMS.keys()].filter(id=>W.canEnter(state,id)),['0-0']);
  assert.equal(W.abilities(state).size,0);
  for(let region=0;region<W.REGIONS.length;region++){
    assert.ok(W.regionOpen(state,region));
    if(region+1<W.REGIONS.length)assert.equal(W.regionOpen(state,region+1),false);
    for(const room of W.mainRooms.filter(room=>room.region===region)){
      assert.ok(W.canEnter(state,room.id),room.id);
      state.solved[room.id]=true;
    }
    if(region===2){
      assert.equal(W.abilities(state).has('mirror'),true);
      assert.equal(W.mainRooms.filter(room=>room.echo?.ability==='mirror'&&W.canEcho(state,room.id)).length,10);
    }
  }
  assert.deepEqual([...W.abilities(state)],Object.keys(W.ABILITIES));
  for(const [id,echo] of W.ECHOES){
    assert.equal(W.canEnter(state,echo.secret),false);
    assert.equal(W.canEcho(state,echo.origin),true);
    state.solved[id]=true;
    assert.equal(W.canEnter(state,echo.secret),true);
    state.solved[echo.secret]=true;
  }
  assert.equal([...W.ROOMS.keys()].filter(id=>state.solved[id]).length,240);
});

test('the mirror and bridge change the old-room boards and can be saved mid-puzzle',()=>{
  const state=W.load();
  for(const room of W.mainRooms.filter(room=>room.region<2))state.solved[room.id]=true;
  state.active='0-5';state.activeEcho=true;
  const key=W.keyOf(state.active,true),puzzle=W.puzzleFor(key);
  assert.ok(puzzle.mirrored.length);
  assert.deepEqual(W.transmission(puzzle,puzzle.solution,true).masks,W.puzzleFor(state.active).masks);
  assert.notDeepEqual(W.transmission(puzzle,puzzle.initial,false).masks,W.transmission(puzzle,puzzle.initial,true).masks);
  const cell=puzzle.initial.findIndex(value=>value);
  state.drafts[key]={board:W.move(puzzle,puzzle.initial,cell,true),mode:true,moves:2};
  const restored=W.load(JSON.parse(JSON.stringify(state)));
  assert.equal(restored.active,state.active);
  assert.equal(restored.activeEcho,true);
  assert.deepEqual(restored.drafts[key],state.drafts[key]);
  state.solved[key]=true;
  assert.deepEqual(W.load(JSON.parse(JSON.stringify(state))).drafts[key],state.drafts[key]);
  const bridge=W.puzzleFor('3-echo2');
  assert.deepEqual(bridge.blocked,W.puzzleFor('3-22').blocked);
  const i=bridge.solution.findIndex(cell=>bridge.bridges.includes(cell));
  assert.ok(i>0);
  assert.equal(W.move(bridge,bridge.solution.slice(0,i),bridge.solution[i],false),null);
  assert.ok(W.move(bridge,bridge.solution.slice(0,i),bridge.solution[i],true));
});
