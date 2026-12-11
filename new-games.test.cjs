const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const vmContext = vm.createContext({});
for (const name of ['drawing', 'vier-gewinnt', 'naval-art', 'schiffe-versenken', 'traffic-network', 'traffic-control', 'parking-art', 'precision-parking']) {
  vm.runInContext(readFileSync(path.join(__dirname, 'new-games', `${name}.js`), 'utf8'), vmContext);
}
const [connect, ships, traffic, parking] = vm.runInContext('[VierGewinnt,SchiffeVersenken,TrafficNetwork,PrecisionParking]', vmContext);
const noAction = () => {};

test('Vier gewinnt checks gravity, diagonals and immediate computer wins', () => {
  const board = Array(42).fill(0);
  let cell;
  for (const [col, player] of [[0, 1], [1, 2], [1, 1], [2, 2], [2, 2], [2, 1], [3, 2], [3, 2], [3, 2], [3, 1]]) {
    cell = connect.drop(board, col, player);
  }
  assert.deepEqual([...connect.winningLine(board, cell)].sort(), [17, 23, 29, 35]);
  assert.equal(connect.drop(board, 7, 1), -1);
  const other = Array(42).fill(0);
  for (let i = 0; i < 3; i++) connect.drop(other, 5, 2);
  const initial = other.slice();
  assert.equal(connect.computerMove(other, 2), 5);
  assert.deepEqual(other, initial);
});

test('Schiffe versenken requires a deliberate shot after aiming and reviewing the last hit', () => {
  const queues = [[], []];
  const wins = [[], []];
  const games = queues.map((queue, role) => ships.create({
    ctx: {}, cpu: false, difficulty: () => 1, names: ['A', 'B'], sound: noAction, score: noAction,
    peer: { role, send: packet => queue.push(JSON.parse(JSON.stringify(packet))) }, end: result => wins[role].push(result)
  }));
  const exchange = () => {
    while (queues.some(q => q.length)) queues.forEach((q, role) => q.splice(0).forEach(packet => games[1 - role].receive(packet)));
  };
  for (const game of games) {
    game.click(357, 120); // A five-cell ship cannot wrap from J to the next row.
    for (let row = 0; row < 5; row++) game.click(80, 120 + 30 * row);
    game.key('KeyF');
  }
  assert.deepEqual(queues, [[{ type: 'ready' }], [{ type: 'ready' }]]);
  exchange();
  const fleet = [5, 4, 3, 3, 2].flatMap((length, row) => Array.from({ length }, (_, col) => [row, col]));
  for (const [index, [row, col]] of fleet.entries()) {
    if(index){
      games[0].click(440 + col * 30, 120 + row * 30);
      games[0].key('KeyF'); // Acknowledges the incoming shot, without choosing a target.
      assert.deepEqual(queues[0],[]);
    }
    games[0].key('KeyF'); // Cannot fire without choosing a fresh target.
    assert.deepEqual(queues[0],[]);
    games[0].click(710, 390);
    games[0].click(440 + col * 30, 120 + row * 30);
    games[0].click(440 + col * 30, 120 + row * 30);
    assert.deepEqual(queues[0],[]);
    games[0].click(650,445);
    games[0].click(650,445);
    assert.deepEqual(queues[0], [{ type: 'shot', cell: row * 10 + col }]);
    games[1].receive(queues[0].shift());
    const [result] = queues[1];
    assert.deepEqual(Object.keys(result).sort(), ['cell', 'hit', 'sunk', 'type']);
    assert.equal(result.hit, true);
    assert.ok(result.sunk.every(cell => Math.floor(cell / 10) === row && cell <= result.cell));
    exchange();
    if (index !== fleet.length - 1) {
      games[1].key('Enter');
      games[1].click(440 + (index % 10) * 30, index < 10 ? 360 : 390);
      games[1].key('KeyF');
      exchange();
    }
  }
  assert.deepEqual(wins, [[1], [1]]);
});

test('Traffic Control holds conflicting traffic while the intersection clears', () => {
  const level = traffic.LEVELS[0];
  const state = traffic.makeLevel(level, () => 0.5);
  state.nextCar = Infinity;
  const horizontal = state.entrances.find(edge => edge.heading === 0);
  const vertical = state.entrances.find(edge => edge.heading === 1);
  traffic.enqueue(state, 'truck', [horizontal]);
  traffic.enqueue(state, 'car', [vertical]);
  for (const edge of [horizontal, vertical]) {
    const car = edge.pending.shift();
    car.at = edge.length;
    edge.cars.push(car);
  }
  traffic.tick(state, 1 / 60);
  assert.equal(state.nodes[0].crossing.length, 1);
  traffic.toggle(state.nodes[0]);
  for (let frame = 0; frame < 45; frame++) traffic.tick(state, 1 / 60);
  assert.equal(state.nodes[0].axis, -1);
  assert.equal(vertical.cars[0].at, vertical.length);
  for (let frame = 0; frame < 33; frame++) traffic.tick(state, 1 / 60);
  assert.equal(state.nodes[0].axis, 1);
  assert.equal(vertical.cars.length, 0);
  assert.equal(state.nodes[0].crossing[0].edge, vertical);
});

test('A complete fleet can drag, rotate, and move by keyboard without leaking positions', () => {
  const sent=[];
  const game=ships.create({ctx:{},names:['A','B'],sound:noAction,score:noAction,end:noAction,
    peer:{role:1,send:packet=>sent.push(packet)}});
  const cell=(x,y)=>[80+x*30,120+y*30];
  for(let row=0;row<5;row++)game.click(...cell(0,row));
  game.click(...cell(2,0));
  game.dragStart(...cell(2,0),0,1);
  game.dragMove(...cell(5,6),0,1);
  game.dragEnd(...cell(5,6),0,1);
  game.key('KeyR');
  game.click(...cell(5,6));
  game.key('ArrowRight');
  game.key('Enter');
  game.click(...cell(0,1));
  game.key('KeyR'); // Would overlap both of the next ships.
  game.dragStart(...cell(0,1),0,2);
  game.dragEnd(...cell(4,4),0,2); // Would overlap the moved carrier.
  game.click(...cell(6,6));
  game.dragStart(...cell(6,6),0,3);
  game.dragEnd(...cell(6,9),0,3); // Would extend beyond the board.
  assert.deepEqual(sent,[]);
  game.key('KeyF'); game.receive({type:'ready'});
  for(const [index,[target,hit]] of [[46,true],[86,true],[0,false],[66,true],[13,true],[41,true],[96,false]].entries()){
    game.receive({type:'shot',cell:target});
    assert.equal(sent.at(-1).type,'result');
    assert.equal(sent.at(-1).hit,hit);
    const reply=90+index;
    game.key('Enter');
    game.click(434+(reply%10)*30,120+Math.floor(reply/10)*30);
    game.key('KeyF');
    game.receive({type:'result',cell:reply,hit:false,sunk:[]});
  }
});

test('Traffic Control campaign routes all scheduled emergency vehicles and awards stars', () => {
  for (const level of traffic.LEVELS) {
    const state = traffic.makeLevel(level);
    for (let frame = 0; frame < level.time * 50 && !state.result; frame++) {
      if (frame % 220 === 25) for (const node of state.nodes) traffic.toggle(node);
      traffic.tick(state, 1 / 50);
      for (const node of state.nodes) {
        const crossing = node.crossing;
        if (crossing.length < 2) continue;
        assert.ok(crossing.every(car => car.edge.heading % 2 === crossing[0].edge.heading % 2
          && car.edge.heading === car.destination.heading));
      }
    }
    assert.equal(state.result, 'win', level.name);
    assert.equal(state.rescued, level.emergency?.length ?? 0, level.name);
    assert.ok(traffic.stars(state) > 0);
  }
});

test('Precision Parking requires the vehicle to fit, face the arrow and stop', () => {
  const state = parking.makeLevel(parking.LEVELS[0]);
  [state.x, state.y, state.heading] = state.level.goal;
  assert.equal(parking.aligned(state), true);
  state.heading = Math.PI;
  assert.equal(parking.aligned(state), false);
  state.heading = 0;
  // Brake into the tighter bay, rather than overshooting its center from full speed.
  state.x -= 9;
  state.velocity = 75;
  parking.tick(state, 1 / 60, 1, 0, false);
  assert.equal(state.parked, 0);
  for (let i = 0; i < 90; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(parking.aligned(state), true);
  assert.equal(state.result, 'win');
});

test('Reverse-only parking bays require backing in and new cars have distinct handling', () => {
  const models = parking.LEVELS.map(level => parking.makeLevel(level).vehicle);
  assert.equal(new Set(models.map(vehicle => vehicle.body)).size, parking.LEVELS.length);
  assert.equal(new Set(parking.LEVELS.map(level=>level.theme)).size, parking.LEVELS.length);
  const state = parking.makeLevel(parking.LEVELS[8]);
  [state.x, state.y, state.heading] = state.level.goal;
  for (let i = 0; i < 40; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(state.result, null);
  parking.tick(state, 1 / 60, -1, 0, false);
  for (let i = 0; i < 12; i++) parking.tick(state, 1 / 60, -0.5, 0, false);
  for (let i = 0; i < 60; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(state.result, 'win');
});

test('Expert parking starts and bays fit their vehicles, with tighter rules than the opening levels', () => {
  assert.equal(parking.LEVELS.length,24);
  for(const level of parking.LEVELS.slice(10)){
    const state=parking.makeLevel(level);
    assert.equal(parking.collision(state,...level.start),false,level.name);
    assert.equal(parking.collision(state,...level.goal),false,level.name);
    assert.equal(parking.aligned({...state,x:level.goal[0],y:level.goal[1],heading:level.goal[2]}),true,level.name);
    assert.ok(level.angle<.19&&level.hits<4);
    const [sx,sy]=level.start,[gx,gy]=level.goal,heading=Math.atan2(gy-sy,gx-sx);
    assert.ok(Array.from({length:60},(_,i)=>(i+15)/100).some(t=>
      parking.collision(state,sx+(gx-sx)*t,sy+(gy-sy)*t,heading)),`${level.name} must block the direct approach well before the bay`);
  }
});

test('Bus overhang, truck braking and tracked rotation affect gameplay', () => {
  const field={start:[390,250,0],goal:[670,330,0,130,65],time:60,obstacles:[]};
  const [bus,truck,digger,compact]=['minibus','utility','excavator','compact'].map(vehicle=>
    parking.makeLevel({...field,vehicle}));
  const center=parking.advancePose({...bus.vehicle,rearAxle:0},bus.x,bus.y,bus.heading,28,1);
  const swung=parking.advancePose(bus.vehicle,bus.x,bus.y,bus.heading,28,1);
  assert.ok(swung.y>center.y+8);
  for(const state of [bus,truck])state.velocity=50;
  for(let i=0;i<16;i++)for(const state of [bus,truck])parking.tick(state,1/120,0,0,true);
  assert.ok(truck.velocity>bus.velocity);
  for(let i=0;i<40;i++)for(const state of [digger,compact])parking.tick(state,1/120,0,1,false);
  assert.equal(compact.heading,0);
  assert.ok(digger.heading>.5);
  assert.equal(digger.x,390);
  assert.equal(digger.y,250);
  const obstructed=parking.makeLevel({...field,vehicle:'excavator',obstacles:[{x:405,y:271,w:15,h:20}]});
  for(let i=0;i<100;i++)parking.tick(obstructed,1/120,0,1,false);
  assert.equal(obstructed.touching, true, 'A pivot into an obstacle must stop at contact');
  assert.equal(parking.collision(obstructed, obstructed.x, obstructed.y, obstructed.heading), false);
});


test('Road vehicles roll about their fixed axle and steer the opposite way when reversing', () => {
  for (const id of ['compact', 'citybus', 'forklift']) {
    const { vehicle } = parking.makeLevel({...parking.LEVELS[0], vehicle: id});
    const offset = vehicle.rearAxle ?? vehicle.wheelbase / 2;
    const turn = 20 * Math.tan(vehicle.steer) / vehicle.wheelbase;
    const pose = parking.advancePose(vehicle, 100, 200, 0, 20, 1);
    const fixedAxle = pose.y - offset * Math.sin(pose.heading);
    assert.ok(Math.abs(fixedAxle - (200 + 20 * (1 - Math.cos(turn)) / turn)) < 1e-8, id);
    const back = parking.advancePose(vehicle, pose.x, pose.y, pose.heading, -20, 1);
    assert.ok(Math.hypot(back.x - 100, back.y - 200, back.heading) < 1e-8, id);
  }
  const car = parking.makeLevel(parking.LEVELS[0]);
  parking.tick(car, 0.1, 0, 1, false);
  assert.ok(car.steering > 0 && car.steering < 1);
  assert.deepEqual([car.x, car.y, car.heading], Array.from(car.level.start));
});

test('Slow brush and shallow scrape cause less damage and holding against a wall counts once', () => {
  const field = {...parking.LEVELS[0], hits:1, start: [278,250,0], obstacles:[{x:300,y:81,w:2,h:312}]};
  const contactAtSpeed = (speed, heading = 0) => {
    const state = parking.makeLevel(field);
    state.heading = heading;
    state.x = 299.8 - Math.abs(Math.cos(heading)) * 21 - Math.abs(Math.sin(heading)) * 10.5;
    state.velocity = speed;
    for (let i = 0; i < 10 && !state.touching; i++) parking.tick(state, 1/120, 1, 0, false);
    assert.equal(state.touching, true);
    assert.equal(parking.collision(state, state.x, state.y, state.heading), false);
    return state;
  };
  const light = contactAtSpeed(8);
  const scrape = contactAtSpeed(110, 1.45);
  const hard = contactAtSpeed(110);
  assert.ok(light.damage < 5 && scrape.damage < 12);
  assert.ok(hard.damage > 40 && hard.damage < 100);
  const damage = hard.damage;
  for (let i = 0; i < 180; i++) parking.tick(hard, 1/60, 1, 0, false);
  assert.equal(hard.damage, damage);
  assert.equal(hard.result, null);
  for (let i = 0; i < 45; i++) parking.tick(hard, 1/60, -1, 0, false);
  assert.equal(hard.touching, false);
  for (let i = 0; i < 135 && !hard.result; i++) parking.tick(hard, 1/60, 1, 0, false);
  assert.ok(hard.damage > damage);
});

test('Connect Four peers keep independent immutable move histories',()=>{
 const q=[[],[]],ends=[[],[]];
 const games=q.map((queue,role)=>connect.create({ctx:{},names:['A','B'],sound:noAction,score:noAction,end:w=>ends[role].push(w),peer:{role,send:p=>queue.push(p)}}));
 const moves=[0,1,0,1,0,1,0];
 for(const [i,col] of moves.entries()){
  const role=i%2;games[role].key('Digit'+(col+1));
  assert.equal(q[role].length,1);games[1-role].receive(q[role].shift());
  for(const game of games)game.update(.3);
 }
 assert.deepEqual(ends,[[1],[1]]);
 for(const game of games){assert.deepEqual([...game.resultMoves()],moves);game.resultMoves().push(6);assert.deepEqual([...game.resultMoves()],moves)}
});
