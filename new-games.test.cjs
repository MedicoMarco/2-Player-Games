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

test('Schiffe versenken sends only readiness and announced shots, and rejects duplicates', () => {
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
    games[0].click(440 + col * 30, 120 + row * 30);
    games[0].click(440 + col * 30, 120 + row * 30);
    assert.deepEqual(queues[0], [{ type: 'shot', cell: row * 10 + col }]);
    games[1].receive(queues[0].shift());
    const [result] = queues[1];
    assert.deepEqual(Object.keys(result).sort(), ['cell', 'hit', 'sunk', 'type']);
    assert.equal(result.hit, true);
    assert.ok(result.sunk.every(cell => Math.floor(cell / 10) === row && cell <= result.cell));
    exchange();
    if (index !== fleet.length - 1) {
      games[1].click(440 + (index % 10) * 30, index < 10 ? 360 : 390);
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
  state.velocity = 75;
  parking.tick(state, 1 / 60, 1, 0, false);
  assert.equal(state.parked, 0);
  for (let i = 0; i < 60; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(state.result, 'win');
});

test('Reverse-only parking bays require backing in and new cars have distinct handling', () => {
  const models = parking.LEVELS.map(level => parking.makeLevel(level).vehicle);
  assert.equal(new Set(models.map(vehicle => vehicle.body)).size, 8);
  const state = parking.makeLevel(parking.LEVELS[8]);
  [state.x, state.y, state.heading] = state.level.goal;
  for (let i = 0; i < 40; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(state.result, null);
  parking.tick(state, 1 / 60, -1, 0, false);
  for (let i = 0; i < 12; i++) parking.tick(state, 1 / 60, -0.5, 0, false);
  for (let i = 0; i < 60; i++) parking.tick(state, 1 / 60, 0, 0, true);
  assert.equal(state.result, 'win');
});
