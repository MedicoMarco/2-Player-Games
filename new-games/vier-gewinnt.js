const VierGewinnt = (() => {
  const COLS = 7;
  const ROWS = 6;
  const order = [3, 2, 4, 1, 5, 0, 6];
  const directions = [[1, 0], [0, 1], [1, 1], [1, -1]];
  const inside = (x, y) => x >= 0 && x < COLS && y >= 0 && y < ROWS;

  function drop(board, col, player) {
    if (!Number.isInteger(col) || col < 0 || col >= COLS) return -1;
    for (let row = ROWS - 1; row >= 0; row--) {
      const cell = row * COLS + col;
      if (board[cell]) continue;
      board[cell] = player;
      return cell;
    }
    return -1;
  }

  function winningLine(board, cell) {
    const player = board[cell];
    if (!player) return [];
    for (const [dx, dy] of directions) {
      const line = [cell];
      for (const sign of [-1, 1]) {
        let x = cell % COLS + dx * sign;
        let y = Math.floor(cell / COLS) + dy * sign;
        while (inside(x, y) && board[y * COLS + x] === player) {
          line.push(y * COLS + x);
          x += dx * sign;
          y += dy * sign;
        }
      }
      if (line.length >= 4) return line;
    }
    return [];
  }

  function computerMove(board, strength, random = Math.random) {
    const legal = order.filter(col => !board[col]);
    if (!legal.length) return -1;
    if (strength === 0 && random() < 0.4) return legal[Math.floor(random() * legal.length)];

    function search(player, depth, alpha, beta) {
      if (!depth) {
        let score = 0;
        board.forEach((value, cell) => {
          const weight = 4 - Math.abs(cell % COLS - 3);
          if (value) score += value === 2 ? weight : -weight;
        });
        return score;
      }
      let best = player === 2 ? -Infinity : Infinity;
      for (const col of order) {
        const cell = drop(board, col, player);
        if (cell < 0) continue;
        const score = winningLine(board, cell).length ? (player === 2 ? 1 : -1) * (1000 + depth)
          : search(3 - player, depth - 1, alpha, beta);
        board[cell] = 0;
        if (player === 2) {
          best = Math.max(best, score);
          alpha = Math.max(alpha, best);
        } else {
          best = Math.min(best, score);
          beta = Math.min(beta, best);
        }
        if (alpha >= beta) break;
      }
      return Number.isFinite(best) ? best : 0;
    }

    let best = -Infinity;
    let choice = legal[0];
    for (const col of legal) {
      const cell = drop(board, col, 2);
      const score = winningLine(board, cell).length ? 2000
        : search(1, [1, 3, 5][strength] ?? 3, best, Infinity);
      board[cell] = 0;
      if (score > best) {
        best = score;
        choice = col;
      }
    }
    return choice;
  }

  function create({ ctx, cpu, difficulty, peer, firstPlayer = 0, end, sound, score, names, preview }) {
    const { backdrop, disk, label, panel } = NewGameDrawing;
    const board = Array(COLS * ROWS).fill(0);
    const colors = ['#ffcc64', '#ff727a'];
    const x0 = 183;
    const y0 = 74;
    const size = 62;
    let turn = firstPlayer;
    let played = 0;
    const moves=[];
    let falling = null;
    let line = [];
    let winner = null;
    let botWait = 0;
    let selected = 3;

    function move(col, player, publish = false) {
      if (winner !== null || player !== turn) return;
      const cell = drop(board, col, player + 1);
      if (cell < 0) return;
      moves.push(col);
      if (publish) peer.send({ col, ply: played });
      played++;
      falling = { cell, time: 0 };
      line = winningLine(board, cell);
      if (line.length || played === board.length) {
        winner = line.length ? player + 1 : 0;
        score(winner === 1 ? 1 : 0, winner === 2 ? 1 : 0);
      } else {
        turn = 1 - turn;
      }
      sound(player ? 420 : 570, 0.05);
    }

    function choose(col) {
      if (falling || (peer && turn !== peer.role) || (cpu && turn === 1)) return;
      move(col, turn, !!peer);
    }

    if (preview) {
      for (const col of [3, 2, 2, 3, 4, 5, 3, 1, 4, 5, 4, 1]) move(col, turn);
      falling = null;
    }

    return {
      first(player) { turn = player; },
      who() { return winner === null ? turn : 9; },
      free: true,
      resultMoves(){return moves.slice()},
      receive(message) {
        if (peer && message?.ply === played) move(message.col, 1 - peer.role);
      },
      click(x, y) {
        if (x >= x0 && x < x0 + COLS * size && y >= y0 - 20 && y < y0 + ROWS * size) {
          choose(Math.floor((x - x0) / size));
        }
      },
      key(key) {
        if (/^Digit[1-7]$/.test(key)) choose(Number(key.at(-1)) - 1);
        if (key === 'ArrowLeft' || key === 'KeyA') selected = Math.max(0, selected - 1);
        if (key === 'ArrowRight' || key === 'KeyD') selected = Math.min(COLS - 1, selected + 1);
        if (key === 'Enter' || key === 'Space') choose(selected);
      },
      update(dt) {
        if (falling) {
          falling.time += dt;
          if (falling.time < 0.25) return;
          falling = null;
          if (winner !== null) end(winner);
        }
        if (winner !== null || !cpu || turn !== 1) return;
        botWait += dt;
        if (botWait >= 0.32) {
          botWait = 0;
          move(computerMove(board, difficulty()), turn);
        }
      },
      draw() {
        ctx.save();
        backdrop(ctx, '#14243d', '#261c36');
        const status = winner === 0 ? 'Unentschieden' : winner ? `${names[winner - 1]} gewinnt`
          : peer ? (peer.role === turn ? 'Du bist dran' : `${names[turn]} ist dran`) : `${names[turn]} ist dran`;
        label(ctx, status, 400, 27, 24, winner === 0 ? '#f5f8ff' : colors[winner ? winner - 1 : turn]);
        panel(ctx, x0 - 10, y0 - 5, COLS * size + 20, ROWS * size + 14, '#293d64', 20, '#55719b');
        for (let col = 0; col < COLS; col++) {
          label(ctx, col + 1, x0 + (col + 0.5) * size, 56, 16, selected === col ? colors[turn] : '#a9bedb');
        }
        board.forEach((value, cell) => {
          const x = x0 + (cell % COLS + 0.5) * size;
          const y = y0 + (Math.floor(cell / COLS) + 0.5) * size;
          disk(ctx, x, y, 25, '#131f36');
          if (!value || falling?.cell === cell) return;
          if (line.includes(cell)) disk(ctx, x, y, 28, '#fff5d5');
          disk(ctx, x, y, 22, colors[value - 1]);
          disk(ctx, x, y, 15, '#ffffff30');
        });
        if (falling) {
          const x = x0 + (falling.cell % COLS + 0.5) * size;
          const y = y0 + (Math.floor(falling.cell / COLS) + 0.5) * size;
          const progress = Math.min(1, falling.time / 0.25);
          disk(ctx, x, 61 + (y - 61) * progress ** 2, 22, colors[board[falling.cell] - 1]);
        }
        label(ctx, 'Vier in einer Reihe', 400, 465, 14, '#afc3df');
        ctx.restore();
      }
    };
  }

  return { create, drop, winningLine, computerMove };
})();
