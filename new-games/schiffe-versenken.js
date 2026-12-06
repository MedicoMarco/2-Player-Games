const SchiffeVersenken = (() => {
  const SIDE = 10;
  const FLEET = [5, 4, 3, 3, 2];
  const TOTAL = FLEET.reduce((sum, length) => sum + length, 0);
  const validCell = cell => Number.isInteger(cell) && cell >= 0 && cell < SIDE * SIDE;
  const emptyFleet = () => ({ ships: [], shots: new Set() });
  const coord = cell => `${'ABCDEFGHIJ'[cell % SIDE]}${Math.floor(cell / SIDE) + 1}`;
  const outcome = result => result.sunk.length ? 'Versenkt' : result.hit ? 'Treffer' : 'Wasser';
  const isVertical = ship => ship[1] - ship[0] === SIDE;
  const fits = (fleet, cells, except = -1) => cells.length > 0 &&
    !fleet.ships.some((ship, index) => index !== except && ship.some(cell => cells.includes(cell)));

  function cellsAt(cell, length, vertical) {
    if (!validCell(cell) || !length) return [];
    const offset = vertical ? Math.floor(cell / SIDE) : cell % SIDE;
    if (offset + length > SIDE) return [];
    return Array.from({ length }, (_, i) => cell + i * (vertical ? SIDE : 1));
  }

  function place(fleet, anchor, vertical) {
    const cells = cellsAt(anchor, FLEET[fleet.ships.length], vertical);
    if (!fits(fleet, cells)) return false;
    fleet.ships.push(cells);
    return true;
  }

  function reposition(fleet, index, pivot, offset, vertical, rotating = false, commit = true) {
    const ship = fleet.ships[index];
    if (!ship || !validCell(pivot) || !Number.isInteger(offset) || offset < 0 || offset >= ship.length) return null;
    const column = pivot % SIDE, row = Math.floor(pivot / SIDE);
    const anchor = (vertical ? row : column) - offset;
    const start = rotating ? Math.max(0, Math.min(SIDE - ship.length, anchor)) : anchor;
    if (start < 0 || start + ship.length > SIDE) return null;
    const cells = cellsAt(vertical ? start * SIDE + column : row * SIDE + start, ship.length, vertical);
    const valid = fits(fleet, cells, index);
    if (valid && commit) fleet.ships[index] = cells;
    return { cells, valid };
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
    const { label, panel, button } = NewGameDrawing;
    const paintOcean = NavalArt.backdrop(ctx);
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
    let cursor = 0;
    let message = '';
    let selected = -1, grab = 0, drag = null;
    let aim = null;
    let review = false;
    const lastShots = [null, null];
    const viewer = () => peer ? peer.role : cpu ? 0 : phase === 'setup' ? placing : turn;
    const canAim = () => phase === 'battle' && !covered && !review && turn === viewer() && pending === null;
    const fireButton = { x: 535, y: 420, w: 240, h: 46 };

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
      selected = -1; drag = null;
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
      lastShots[player] = result;
      message = `${name} · ${coord(result.cell)} · ${outcome(result)}`;
      aim = null;
      sound(result.hit ? 610 : 310, 0.1);
      if (reports[player].hits >= TOTAL) {
        winner = player;
        phase = 'finished';
        score(reports[0].sunk.length, reports[1].sunk.length);
        end(winner + 1);
      } else {
        turn = 1 - turn;
        if (!peer && !cpu) covered = true;
        else if (turn === viewer()) review = true;
      }
      return true;
    }

    function confirmShot() {
      if (!canAim() || aim === null) return;
      const cell = aim;
      aim = null;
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
      message = '';
      const fleet = fleets[player];
      if (action === 'clear') { selected = -1; drag = null; }
      if (action === 'rotate') {
        const ship = fleet.ships[selected];
        if (!ship) vertical = !vertical;
        else {
          const rotated = reposition(fleet, selected, ship[grab], grab, !isVertical(ship), true);
          if (rotated?.valid) cursor = rotated.cells[grab];
          else message = 'Hier ist kein Platz zum Drehen.';
        }
      }
      if (action === 'random') { fleets[player] = randomFleet(); selected = -1; drag = null; }
      if (action === 'undo') {
        if (selected === fleet.ships.length - 1) selected = -1;
        fleet.ships.pop(); drag = null;
      }
      if (action === 'confirm') lockFleet();
    }

    function moveSelected(cell) {
      const fleet = fleets[viewer()];
      const ship = fleet.ships[selected];
      if (!ship) return;
      const move = reposition(fleet, selected, cell, grab, isVertical(ship));
      message = move?.valid ? '' : 'Hier passt das Schiff nicht hin.';
    }

    function select(cell) {
      cursor = cell;
      const player = viewer();
      if (phase === 'setup' && !ready[player]) {
        const fleet = fleets[player];
        const picked = fleet.ships.findIndex(ship => ship.includes(cell));
        if (picked >= 0) {
          selected = picked; grab = fleet.ships[picked].indexOf(cell); message = '';
        } else if (selected >= 0) moveSelected(cell);
        else if (fleet.ships.length < FLEET.length) {
          message = place(fleet, cell, vertical) ? '' : 'Hier passt das Schiff nicht hin.';
        }
      } else if (phase === 'battle') {
        if (canAim() && !reports[player].shots.has(cell)) aim = cell;
      }
    }

    function boardCell(x, y, boardX = left) {
      if (x < boardX || x >= boardX + SIDE * step || y < top || y >= top + SIDE * step) return -1;
      return Math.floor((y - top) / step) * SIDE + Math.floor((x - boardX) / step);
    }

    if (preview) {
      fleets[0] = randomFleet();
      fleets[1] = randomFleet();
      phase = 'battle';
      for (const cell of [...fleets[1].ships[2], 0, 12, 57, 78]) record(reports[0], fire(fleets[1], cell));
      for (const cell of [2, 16, 24, 53, 78]) fire(fleets[0], cell);
    }

    function drawGrid(x, fleet, outgoing, highlight, reviewedCell = null) {
      const sunk = fleet ? fleet.ships.filter(ship => ship.every(cell => fleet.shots.has(cell))) : outgoing.sunk;
      const displayed = fleet ? fleet.ships : sunk;
      const active = fleet && highlight ? displayed[selected] : null;
      const candidate = active && !active.includes(cursor) ?
        reposition(fleet, selected, cursor, grab, isVertical(active), false, false) : null;
      const placement = active ? candidate?.cells ?? [] : fleet && highlight ? cellsAt(cursor, FLEET[fleet.ships.length], vertical) : [];
      const overlap = active ? !candidate?.valid : fleet && !fits(fleet, placement);
      const frame = fleet ? '#82c6c5' : '#a6a6d4';
      const side = SIDE * step;
      const tx = cell => x + (cell % SIDE + 0.5) * step;
      const ty = cell => top + (Math.floor(cell / SIDE) + 0.5) * step;
      panel(ctx, x - 27, top - 24, side + 34, side + 31, fleet ? '#102e454e' : '#1a264c7f', 9, frame);
      for (let column = 0; column < SIDE; column++) label(ctx, 'ABCDEFGHIJ'[column], tx(column), top - 11, 14, '#d4efeb');
      for (let row = 0; row < SIDE; row++) label(ctx, row + 1, x - 14, ty(row * SIDE), 13, '#d4efeb');
      for (let cell = 0; cell < SIDE * SIDE; cell++) {
        const row = Math.floor(cell / SIDE);
        const ox = tx(cell) - step / 2;
        const oy = ty(cell) - step / 2;
        ctx.fillStyle = !fleet && cell === aim ? '#ffc06b58'
          : placement.includes(cell) ? (overlap ? '#d77f7170' : '#8be5bc55')
          : (cell + row) % 2 ? '#0d273836' : '#9bd8d315';
        ctx.fillRect(ox, oy, step, step);
      }
      for (const ship of displayed) {
        const first = ship[0], last = ship.at(-1);
        const angle = last - first >= SIDE ? Math.PI / 2 : 0;
        NavalArt.vessel(ctx, (tx(first) + tx(last)) / 2, (ty(first) + ty(last)) / 2, ship.length, angle, step, sunk.includes(ship));
      }
      // Draw the chart lines over each silhouette as well as over open water.
      ctx.strokeStyle = fleet ? '#d3f6e5a0' : '#e0e1ff9f';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      for (let i = 0; i <= SIDE; i++) {
        const offset = step * i;
        ctx.moveTo(x + offset, top); ctx.lineTo(x + offset, top + side);
        ctx.moveTo(x, top + offset); ctx.lineTo(x + side, top + offset);
      }
      ctx.stroke();
      for (let cell = 0; cell < SIDE * SIDE; cell++) {
        const shot = fleet ? fleet.shots.has(cell) : outgoing.shots.has(cell);
        if (!shot) continue;
        const hit = fleet ? displayed.some(parts => parts.includes(cell)) : outgoing.shots.get(cell);
        const gone = sunk.some(parts => parts.includes(cell));
        NavalArt.marker(ctx, tx(cell), ty(cell), hit, gone);
      }
      if (highlight) {
        if (active) {
          const first = active[0], last = active.at(-1);
          ctx.strokeStyle = '#ffce79'; ctx.lineWidth = 3;
          ctx.strokeRect(tx(first) - step / 2 + 1.4, ty(first) - step / 2 + 1.4, tx(last) - tx(first) + step - 2.8, ty(last) - ty(first) + step - 2.8);
        }
        ctx.strokeStyle = '#fff0ba'; ctx.lineWidth = 2;
        ctx.strokeRect(tx(cursor) - step / 2 + 1.4, ty(cursor) - step / 2 + 1.4, step - 2.8, step - 2.8);
      }
      if (!fleet && aim !== null) {
        ctx.strokeStyle = '#ffcb82'; ctx.lineWidth = 2.5;
        ctx.strokeRect(tx(aim) - 13, ty(aim) - 13, 26, 26);
      }
      if (reviewedCell !== null) {
        ctx.strokeStyle = '#ffcb82'; ctx.lineWidth = 2.5;
        ctx.strokeRect(tx(reviewedCell) - 13, ty(reviewedCell) - 13, 26, 26);
      }
    }

    return {
      first(player) { first = player; },
      who() { return phase === 'battle' && !covered && pending === null ? turn : 9; },
      free: true,
      receive,
      click(x, y) {
        if (drag) return;
        if (covered) {
          if (x >= 275 && x <= 525 && y >= 250 && y <= 308) control('confirm');
          return;
        }
        if (phase === 'battle' && x >= fireButton.x && x <= fireButton.x + fireButton.w &&
          y >= fireButton.y && y <= fireButton.y + fireButton.h) {
          if (review) review = false;
          else confirmShot();
          return;
        }
        if (phase === 'setup' && x >= 456 && x <= 699) {
          const actions = ['rotate', 'random', 'undo', 'confirm', 'clear'];
          actions.forEach((action, index) => {
            const buttonY = 151 + 54 * index;
            if (y >= buttonY && y <= buttonY + (action === 'clear' ? 35 : 43)) control(action);
          });
        }
        const cell = boardCell(x, y, phase === 'setup' ? left : right);
        if (cell >= 0) select(cell);
      },
      dragStart(x, y, _player, id) {
        if (covered || phase !== 'setup' || ready[viewer()] || drag) return;
        const ship = fleets[viewer()].ships[selected], cell = boardCell(x, y);
        if (ship?.includes(cell)) drag = { id, origin: cell };
      },
      dragMove(x, y, _player, id) {
        if (drag?.id !== id) return;
        const cell = boardCell(x, y);
        cursor = cell >= 0 ? cell : drag.origin;
      },
      dragEnd(x, y, _player, id) {
        if (drag?.id !== id) return;
        const { origin } = drag;
        drag = null;
        const cell = boardCell(x, y);
        if (!covered && phase === 'setup' && !ready[viewer()] && cell !== origin) moveSelected(cell);
      },
      dragCancel(_player, id) { if (drag?.id === id) drag = null; },
      key(key) {
        if (key === 'KeyR') control('rotate');
        if (key === 'KeyZ') control('random');
        if (key === 'Backspace') control('undo');
        if (key === 'Escape' || key === 'KeyX') {
          if (phase === 'battle') aim = null;
          else control('clear');
        }
        if (phase === 'battle' && !covered) {
          if (review && (key === 'Space' || key === 'Enter' || key === 'KeyF')) { review = false; return; }
          if (key === 'KeyF') return confirmShot();
        }
        if (key === 'KeyF' || (covered && (key === 'Space' || key === 'Enter'))) return control('confirm');
        const dx = (key === 'ArrowRight' || key === 'KeyD') ? 1 : (key === 'ArrowLeft' || key === 'KeyA') ? -1 : 0;
        const dy = (key === 'ArrowDown' || key === 'KeyS') ? 1 : (key === 'ArrowUp' || key === 'KeyW') ? -1 : 0;
        if (dx || dy) cursor = Math.max(0, Math.min(9, cursor % SIDE + dx)) + SIDE * Math.max(0, Math.min(9, Math.floor(cursor / SIDE) + dy));
        if (!covered && (key === 'Space' || key === 'Enter')) select(cursor);
      },
      update() {
        if (!cpu || phase !== 'battle' || turn !== 1) return;
        resolve(1, fire(fleets[0], botShot(reports[1], difficulty())));
      },
      draw() {
        ctx.save();
        paintOcean();
        const player = viewer();
        if (covered) {
          panel(ctx, 178, 135, 444, 191, '#11283ce8', 17, '#81aebc');
          label(ctx, `An ${names[player]} weitergeben`, 400, 171, 33);
          label(ctx, message || 'Die Flotte ist ausgeblendet.', 400, 219, 21, '#a7cddf');
          button(ctx, phase === 'battle' && message ? 'Bericht gelesen · bereit' : 'Bereit', 275, 250, 250, 58);
          ctx.restore();
          return;
        }
        const status = winner !== null ? `${names[winner]} gewinnt` : phase === 'setup'
          ? (ready[player] ? 'Warte auf die andere Flotte' : peer || cpu ? 'Platziere deine Flotte' : `${names[player]} · Flotte platzieren`)
          : review ? message : pending !== null ? 'Schuss unterwegs …'
          : canAim() ? (aim === null ? (!peer && !cpu ? `${names[player]} · Zielfeld wählen` : 'Wähle ein Zielfeld')
            : `Ziel ${coord(aim)} ausgewählt`) : `${names[turn]} ist dran`;
        panel(ctx, 63, 11, 674, 40, '#102438d9', 10, '#7ea7ab');
        label(ctx, status, 400, 31, 24);
        label(ctx, 'Eigene Flotte', 223, 65, 19, '#c2f0e2');
        drawGrid(left, fleets[player], null, phase === 'setup' && !ready[player],
          review ? lastShots[1 - player]?.cell ?? null : null);
        if (phase === 'setup') {
          const count = fleets[player].ships.length;
          panel(ctx, 426, 83, 303, 330, '#102438b9', 12, '#7ea7ab');
          label(ctx, `${count} / 5 Schiffe platziert`, 578, 106, 20);
          const active = fleets[player].ships[selected];
          label(ctx, active ? `Schiff ausgewählt · ${active.length} Felder` : count < 5 ? `${['Frachter','Forschungsschiff','Lotsenboot','Lotsenboot','Schlepper'][count]} · ${FLEET[count]} Felder` : 'Flotte vollständig', 578, 133, 16, '#c0d8dd');
          button(ctx, active ? 'Schiff drehen · R' : vertical ? 'Senkrecht ↕' : 'Waagerecht ↔', 456, 151, 243, 43, !ready[player]);
          button(ctx, 'Zufällig aufstellen', 456, 205, 243, 43, !ready[player]);
          button(ctx, 'Letztes Schiff entfernen', 456, 259, 243, 43, !!count && !ready[player]);
          button(ctx, 'Flotte bereit', 456, 313, 243, 43, count === 5 && !ready[player]);
          if (active) button(ctx, 'Auswahl aufheben · X', 456, 367, 243, 35, !ready[player]);
          else if (count < FLEET.length) NavalArt.vessel(ctx, 578, 385, FLEET[count], 0, 29);
        } else {
          label(ctx, 'Gegnerisches Gewässer', 577, 65, 19, '#d8d8ff');
          drawGrid(right, null, reports[player], canAim());
          const last = lastShots[player];
          label(ctx, `${reports[player].sunk.length} von 5 Schiffen versenkt`, 222, 433, 17);
          if (last) label(ctx, `Letzter Schuss: ${coord(last.cell)} · ${outcome(last)}`, 222, 456, 15, '#c8e8ed');
          const action = review ? 'Ergebnis gesehen · weiter' : pending !== null ? 'Schuss unterwegs …'
            : aim !== null ? `Auf ${coord(aim)} feuern · F` : canAim() ? 'Erst Zielfeld wählen' : 'Gegner ist am Zug';
          button(ctx, action, fireButton.x, fireButton.y, fireButton.w, fireButton.h, review || canAim() && aim !== null);
        }
        if (phase === 'setup') {
          panel(ctx, 63, 444, 674, 27, '#102438c9', 8);
          label(ctx, message || 'Schiff antippen und ziehen oder ein Zielfeld wählen · R dreht', 400, 458, 16, '#c8e8ed');
        }
        ctx.restore();
      }
    };
  }

  return { create, place, randomFleet, fire, record };
})();
