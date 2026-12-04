const SchiffeVersenken = (() => {
  const SIDE = 10;
  const FLEET = [5, 4, 3, 3, 2];
  const TOTAL = FLEET.reduce((sum, length) => sum + length, 0);
  const validCell = cell => Number.isInteger(cell) && cell >= 0 && cell < SIDE * SIDE;
  const emptyFleet = () => ({ ships: [], shots: new Set() });
  const coord = cell => `${'ABCDEFGHIJ'[cell % SIDE]}${Math.floor(cell / SIDE) + 1}`;

  function cellsAt(cell, length, vertical) {
    if (!validCell(cell) || !length) return [];
    const offset = vertical ? Math.floor(cell / SIDE) : cell % SIDE;
    if (offset + length > SIDE) return [];
    return Array.from({ length }, (_, i) => cell + i * (vertical ? SIDE : 1));
  }

  function place(fleet, anchor, vertical) {
    const cells = cellsAt(anchor, FLEET[fleet.ships.length], vertical);
    if (!cells.length || fleet.ships.some(ship => ship.some(cell => cells.includes(cell)))) return false;
    fleet.ships.push(cells);
    return true;
  }

  function randomFleet(random = Math.random) {
    const fleet = emptyFleet();
    for (const length of FLEET) {
      const candidates = [];
      for (let cell = 0; cell < SIDE * SIDE; cell++) {
        for (const vertical of [false, true]) {
          const cells = cellsAt(cell, length, vertical);
          if (cells.length && !fleet.ships.some(ship => ship.some(part => cells.includes(part)))) {
            candidates.push(cells);
          }
        }
      }
      fleet.ships.push(candidates[Math.floor(random() * candidates.length)]);
    }
    return fleet;
  }

  function fire(fleet, cell) {
    if (!validCell(cell) || fleet.shots.has(cell) || fleet.ships.length !== FLEET.length) return null;
    fleet.shots.add(cell);
    const ship = fleet.ships.find(parts => parts.includes(cell));
    return { cell, hit: !!ship, sunk: ship?.every(part => fleet.shots.has(part)) ? ship.slice() : [] };
  }

  function record(report, result) {
    if (!validCell(result?.cell) || typeof result.hit !== 'boolean' || report.shots.has(result.cell)
      || !Array.isArray(result.sunk) || result.sunk.length > 5) return false;
    if (result.sunk.length) {
      const count = result.sunk.length;
      const previouslySunk = report.sunk.filter(ship => ship.length === count).length;
      if (!result.hit || !result.sunk.every(validCell) || !result.sunk.includes(result.cell)
        || previouslySunk >= FLEET.filter(length => length === count).length) return false;
      const sorted = result.sunk.slice().sort((a, b) => a - b);
      const straight = [false, true].some(vertical => {
        const cells = cellsAt(sorted[0], count, vertical);
        return cells.length === count && cells.every((cell, index) => cell === sorted[index]);
      });
      if (!straight || sorted.some(cell => report.sunk.some(ship => ship.includes(cell))
        || (cell !== result.cell && report.shots.get(cell) !== true))) return false;
      report.sunk.push(sorted);
    }
    report.shots.set(result.cell, result.hit);
    if (result.hit) report.hits++;
    return true;
  }

  function botShot(report, difficulty, random = Math.random) {
    const unused = Array.from({ length: SIDE * SIDE }, (_, cell) => cell).filter(cell => !report.shots.has(cell));
    const pick = cells => cells[Math.floor(random() * cells.length)];
    if (difficulty === 0 && random() < 0.45) return pick(unused);
    const openHits = [...report.shots].filter(([cell, hit]) => hit && !report.sunk.some(ship => ship.includes(cell)));
    const hunt = unused.filter(cell => openHits.some(([hit]) => {
      const dx = Math.abs(cell % SIDE - hit % SIDE);
      const dy = Math.abs(Math.floor(cell / SIDE) - Math.floor(hit / SIDE));
      return dx + dy === 1;
    }));
    return pick(hunt.length ? hunt : unused);
  }

  function create({ ctx, cpu, difficulty, peer, firstPlayer = 0, end, sound, score, names, preview }) {
    const { backdrop, disk, label, panel, button } = NewGameDrawing;
    const left = 73;
    const right = 427;
    const top = 106;
    const step = 30;
    const fleets = [emptyFleet(), emptyFleet()];
    const reports = [0, 1].map(() => ({ shots: new Map(), sunk: [], hits: 0 }));
    const ready = [false, false];
    let first = firstPlayer;
    let turn = first;
    let placing = 0;
    let vertical = false;
    let phase = 'setup';
    let covered = false;
    let pending = null;
    let winner = null;
    let wait = 0;
    let cursor = 0;
    let message = '';
    const viewer = () => peer ? peer.role : cpu ? 0 : phase === 'setup' ? placing : turn;

    if (cpu) {
      fleets[1] = randomFleet();
      ready[1] = true;
    }

    function beginIfReady() {
      if (!ready.every(Boolean)) return;
      phase = 'battle';
      turn = first;
      if (!peer && !cpu) covered = true;
    }

    function lockFleet() {
      const player = viewer();
      if (ready[player] || fleets[player].ships.length !== FLEET.length) return;
      ready[player] = true;
      if (peer) peer.send({ type: 'ready' });
      else if (!cpu && player === 0) {
        placing = 1;
        covered = true;
        vertical = false;
      }
      message = '';
      beginIfReady();
    }

    function resolve(player, result) {
      if (!record(reports[player], result)) return false;
      const name = peer && peer.role === player ? 'Du' : names[player];
      message = `${name} · ${coord(result.cell)} · ${result.sunk.length ? 'Versenkt' : result.hit ? 'Treffer' : 'Wasser'}`;
      sound(result.hit ? 610 : 310, 0.1);
      if (reports[player].hits >= TOTAL) {
        winner = player;
        phase = 'finished';
        score(reports[0].sunk.length, reports[1].sunk.length);
        end(winner + 1);
      } else {
        turn = 1 - turn;
        wait = 0;
        if (!peer && !cpu) covered = true;
      }
      return true;
    }

    function target(cell) {
      if (!validCell(cell) || phase !== 'battle' || turn !== viewer() || pending !== null
        || reports[turn].shots.has(cell)) return;
      if (peer) {
        pending = cell;
        peer.send({ type: 'shot', cell });
      } else {
        resolve(turn, fire(fleets[1 - turn], cell));
      }
    }

    function receive(data) {
      if (!peer || !data || phase === 'finished') return;
      const other = 1 - peer.role;
      if (data.type === 'ready' && phase === 'setup') {
        ready[other] = true;
        beginIfReady();
      }
      if (phase !== 'battle') return;
      if (data.type === 'shot' && turn === other) {
        const result = fire(fleets[peer.role], data.cell);
        if (!result) return;
        peer.send({ type: 'result', ...result });
        resolve(other, result);
      }
      if (data.type === 'result' && turn === peer.role && pending !== null && data.cell === pending) {
        if (resolve(peer.role, data)) pending = null;
      }
    }

    function control(action) {
      const player = viewer();
      if (covered) {
        if (action === 'confirm') covered = false;
        return;
      }
      if (phase !== 'setup' || ready[player]) return;
      if (action === 'rotate') vertical = !vertical;
      if (action === 'random') fleets[player] = randomFleet();
      if (action === 'undo') fleets[player].ships.pop();
      if (action === 'confirm') lockFleet();
      message = '';
    }

    function select(cell) {
      cursor = cell;
      const player = viewer();
      if (phase === 'setup' && !ready[player] && fleets[player].ships.length < FLEET.length) {
        message = place(fleets[player], cell, vertical) ? '' : 'Hier passt das Schiff nicht hin.';
      } else if (phase === 'battle') {
        target(cell);
      }
    }

    if (preview) {
      fleets[0] = randomFleet();
      fleets[1] = randomFleet();
      phase = 'battle';
      for (const cell of [...fleets[1].ships[2], 0, 12, 57, 78]) record(reports[0], fire(fleets[1], cell));
      for (const cell of [2, 16, 24, 53, 78]) fire(fleets[0], cell);
    }

    function drawGrid(x, fleet, outgoing, highlight) {
      const sunk = fleet ? fleet.ships.filter(ship => ship.every(cell => fleet.shots.has(cell))) : outgoing.sunk;
      for (let column = 0; column < SIDE; column++) label(ctx, 'ABCDEFGHIJ'[column], x + (column + 0.5) * step, top - 12, 15, '#99c4d2');
      for (let row = 0; row < SIDE; row++) label(ctx, row + 1, x - 14, top + (row + 0.5) * step, 14, '#99c4d2');
      for (let cell = 0; cell < SIDE * SIDE; cell++) {
        const ox = x + (cell % SIDE) * step;
        const oy = top + Math.floor(cell / SIDE) * step;
        const ship = fleet?.ships.some(parts => parts.includes(cell));
        const shot = fleet ? fleet.shots.has(cell) : outgoing.shots.has(cell);
        const hit = fleet ? ship : outgoing.shots.get(cell);
        const gone = sunk.some(parts => parts.includes(cell));
        const color = gone ? '#9a424b' : ship ? '#43849a' : (cell + Math.floor(cell / SIDE)) % 2 ? '#173a4e' : '#1a4257';
        panel(ctx, ox + 1, oy + 1, step - 2, step - 2, color, 3, highlight && cursor === cell ? '#d5faff' : undefined);
        if (shot) {
          disk(ctx, ox + step / 2, oy + step / 2, hit ? 9 : 4, hit ? '#ffb28e' : '#a6d9e8');
          if (hit) label(ctx, '×', ox + step / 2, oy + step / 2, 15, '#622d34');
        }
      }
    }

    return {
      first(player) { first = player; },
      who() { return phase === 'battle' && !covered && pending === null ? turn : 9; },
      free: true,
      receive,
      click(x, y) {
        if (covered) {
          if (x >= 275 && x <= 525 && y >= 250 && y <= 308) control('confirm');
          return;
        }
        if (phase === 'setup' && x >= 456 && x <= 699) {
          const actions = ['rotate', 'random', 'undo', 'confirm'];
          actions.forEach((action, index) => {
            const buttonY = 151 + 54 * index;
            if (y >= buttonY && y <= buttonY + 43) control(action);
          });
        }
        const boardX = phase === 'setup' ? left : right;
        if (x >= boardX && x < boardX + SIDE * step && y >= top && y < top + SIDE * step) {
          select(Math.floor((y - top) / step) * SIDE + Math.floor((x - boardX) / step));
        }
      },
      key(key) {
        if (key === 'KeyR') control('rotate');
        if (key === 'KeyZ') control('random');
        if (key === 'Backspace') control('undo');
        if (key === 'KeyF' || (covered && (key === 'Space' || key === 'Enter'))) return control('confirm');
        const dx = (key === 'ArrowRight' || key === 'KeyD') ? 1 : (key === 'ArrowLeft' || key === 'KeyA') ? -1 : 0;
        const dy = (key === 'ArrowDown' || key === 'KeyS') ? 1 : (key === 'ArrowUp' || key === 'KeyW') ? -1 : 0;
        if (dx || dy) cursor = Math.max(0, Math.min(9, cursor % SIDE + dx)) + SIDE * Math.max(0, Math.min(9, Math.floor(cursor / SIDE) + dy));
        if (!covered && (key === 'Space' || key === 'Enter')) select(cursor);
      },
      update(dt) {
        if (!cpu || phase !== 'battle' || turn !== 1) return;
        wait += dt;
        if (wait >= 0.65) resolve(1, fire(fleets[0], botShot(reports[1], difficulty())));
      },
      draw() {
        ctx.save();
        backdrop(ctx, '#102c42', '#101f35');
        const player = viewer();
        if (covered) {
          label(ctx, `An ${names[player]} weitergeben`, 400, 171, 33);
          label(ctx, message || 'Die Flotte ist ausgeblendet.', 400, 219, 21, '#a7cddf');
          button(ctx, 'Bereit', 275, 250, 250, 58);
          ctx.restore();
          return;
        }
        const status = winner !== null ? `${names[winner]} gewinnt` : phase === 'setup'
          ? (ready[player] ? 'Warte auf die andere Flotte' : peer || cpu ? 'Platziere deine Flotte' : `${names[player]} · Flotte platzieren`)
          : pending !== null ? 'Schuss unterwegs …' : peer || cpu ? (turn === player ? 'Du bist dran' : `${names[turn]} ist dran`) : `${names[turn]} ist dran`;
        label(ctx, status, 400, 30, 25);
        label(ctx, 'Eigene Flotte', 223, 66, 20, '#a3e4f2');
        drawGrid(left, fleets[player], null, phase === 'setup' && !ready[player]);
        if (phase === 'setup') {
          const count = fleets[player].ships.length;
          label(ctx, `${count} / 5 Schiffe platziert`, 578, 106, 20);
          label(ctx, count < 5 ? `Nächstes Schiff · ${FLEET[count]} Felder` : 'Flotte vollständig', 578, 133, 16, '#a7cddf');
          button(ctx, vertical ? 'Senkrecht ↕' : 'Waagerecht ↔', 456, 151, 243, 43, !ready[player]);
          button(ctx, 'Zufällig aufstellen', 456, 205, 243, 43, !ready[player]);
          button(ctx, 'Letztes Schiff entfernen', 456, 259, 243, 43, !!count && !ready[player]);
          button(ctx, 'Flotte bereit', 456, 313, 243, 43, count === 5 && !ready[player]);
        } else {
          label(ctx, 'Gegnerisches Gewässer', 577, 66, 20, '#a3e4f2');
          drawGrid(right, null, reports[player], phase === 'battle' && player === turn && pending === null);
          label(ctx, `${reports[player].sunk.length} von 5 Schiffen versenkt`, 577, 425, 17);
        }
        label(ctx, message || (phase === 'setup' ? 'Schiffe: 5 · 4 · 3 · 3 · 2 Felder' : '× Treffer   • Wasser'), 400, 460, 16, '#b8deed');
        ctx.restore();
      }
    };
  }

  return { create, place, randomFleet, fire, record };
})();
