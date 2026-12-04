const NavalArt = (() => {
  const { disk, panel } = NewGameDrawing;
  const PALETTES = {
    5: ['#294e68', '#6ca2a4', '#bde0cf', '#397b8e'],
    4: ['#31536a', '#8db7a5', '#f1ead0', '#728abb'],
    3: ['#254d64', '#668f9a', '#e6d3aa', '#c17660'],
    2: ['#334a65', '#ae8b70', '#f1dfb8', '#d48562']
  };

  function ocean(ctx) {
    const fill = ctx.createLinearGradient(0, 0, 750, 480);
    fill.addColorStop(0, '#214c62'); fill.addColorStop(0.38, '#173c57');
    fill.addColorStop(0.7, '#215569'); fill.addColorStop(1, '#112e49');
    ctx.fillStyle = fill; ctx.fillRect(0, 0, 800, 480);
    let seed = 127;
    const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 2 ** 32);
    for (let i = 0; i < 167; i++) {
      const x = random() * 860 - 40;
      const y = random() * 510 - 15;
      const length = 20 + random() * 130;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + length * 0.26, y - 10, x + length * 0.63, y + 7, x + length, y - 4);
      ctx.lineWidth = 0.65 + random() * 4;
      ctx.strokeStyle = i % 3 ? '#65b6b232' : '#9ad9cf20'; ctx.lineCap = 'round'; ctx.stroke();
    }
    const shade = ctx.createRadialGradient(400, 238, 140, 400, 238, 473);
    shade.addColorStop(0, '#111d3000'); shade.addColorStop(1, '#071927aa');
    ctx.fillStyle = shade; ctx.fillRect(0, 0, 800, 480);
  }

  function backdrop(ctx) {
    let texture;
    return () => {
      if (!texture && typeof document !== 'undefined') {
        texture = document.createElement('canvas');
        texture.width = 800; texture.height = 480;
        ocean(texture.getContext('2d'));
      }
      if (texture) ctx.drawImage(texture, 0, 0);
      else ocean(ctx);
    };
  }

  function hullPath(ctx, length, width, offset = 0) {
    const tail = -length / 2;
    const nose = length / 2;
    const half = width / 2;
    ctx.beginPath();
    ctx.moveTo(tail + 3, -half + offset);
    ctx.lineTo(nose - length * 0.19, -half + offset);
    ctx.quadraticCurveTo(nose - 3, -half * 0.53 + offset, nose, offset);
    ctx.quadraticCurveTo(nose - 3, half * 0.59 + offset, nose - length * 0.19, half + offset);
    ctx.lineTo(tail + 3, half + offset);
    ctx.quadraticCurveTo(tail - 3, offset, tail + 3, -half + offset);
    ctx.closePath();
  }

  function vessel(ctx, centerX, centerY, count, angle, step, damaged = false) {
    const length = count * step - 8;
    const width = count === 2 ? 18 : count === 5 ? 23 : 21;
    const [main, deck, cream, trim] = damaged ? ['#543e52', '#7b5460', '#d3a988', '#b96c5a'] : PALETTES[count];
    ctx.save(); ctx.translate(centerX, centerY); ctx.rotate(angle);
    ctx.strokeStyle = damaged ? '#c9796a63' : '#b5e5d47a'; ctx.lineWidth = 1.15;
    for (const sign of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(-length / 2 - 7, sign * (width / 2 + 5));
      ctx.quadraticCurveTo(-length / 4, sign * (width / 2 + 0.5), length / 2 - 12, sign * (width / 2 + 4)); ctx.stroke();
    }
    hullPath(ctx, length, width, 3); ctx.fillStyle = '#061727be'; ctx.fill();
    hullPath(ctx, length, width); ctx.fillStyle = main; ctx.fill();
    ctx.strokeStyle = '#132b3a'; ctx.lineWidth = 1.55; ctx.stroke();
    hullPath(ctx, length - 9, width - 7, -0.8); ctx.fillStyle = deck; ctx.fill();
    const aft = -length / 2;
    if (count === 5) {
      for (let i = 0; i < 10; i++) {
        const x = aft + 31 + Math.floor(i / 2) * 14;
        const y = i % 2 ? 0.5 : -6.8;
        panel(ctx, x + 1, y + 1, 12, 6.1, '#172e3b72', 1);
        panel(ctx, x, y, 12, 6.1, [trim, cream, '#bb765e', '#e0ab72'][i % 4], 1);
        ctx.fillStyle = '#f9f3c532'; ctx.fillRect(x + 2, y + 1, 8, 1);
      }
    } else if (count === 4) {
      panel(ctx, aft + 30, -6.8, 45, 13.6, cream, 3);
      panel(ctx, aft + 33, -5.3, 32, 10.6, trim, 2);
      for (let i = 0; i < 4; i++) disk(ctx, aft + 37 + i * 6.5, 0, 1.25, '#dff1dc');
    } else if (count === 3) {
      panel(ctx, aft + 24, -6.4, 25, 12.8, cream, 3);
      panel(ctx, aft + 28, -5.1, 15, 10.2, trim, 2);
    } else {
      panel(ctx, aft + 12, -6.2, 20, 12.4, cream, 3);
      panel(ctx, aft + 22, -4.7, 7, 9.4, trim, 2);
    }
    if (count >= 3) {
      panel(ctx, aft + 8, -6.5, 18, 13, cream, 3);
      panel(ctx, aft + 15, -4.5, 7, 9, '#36586a', 1);
    }
    disk(ctx, length / 2 - 12, 0, count === 2 ? 2 : 2.8, '#193f53');
    ctx.strokeStyle = '#e9e9cc94'; ctx.lineWidth = 0.75;
    ctx.beginPath(); ctx.moveTo(aft + 4, 0); ctx.lineTo(aft + 9, 0); ctx.moveTo(length / 2 - 6, 0); ctx.lineTo(length / 2 - 19, 0); ctx.stroke();
    ctx.restore();
  }

  function marker(ctx, x, y, hit, sunk) {
    if (hit) {
      disk(ctx, x, y, 8.5, sunk ? '#793949' : '#a54e50');
      disk(ctx, x, y, 6.2, sunk ? '#ffb2a1' : '#ffd19b');
      ctx.lineWidth = 1.7; ctx.strokeStyle = '#753747';
      ctx.beginPath(); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 3, y + 3);
      ctx.moveTo(x + 3, y - 3); ctx.lineTo(x - 3, y + 3); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.lineWidth = 1.4; ctx.strokeStyle = '#c9eee1'; ctx.stroke();
      disk(ctx, x, y, 1.4, '#a6d9db');
    }
  }

  return { backdrop, vessel, marker };
})();
