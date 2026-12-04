const DriftArt = (() => {
  const { panel, disk, label } = NewGameDrawing;
  const { at, nearest } = DriftPhysics;
  const VEHICLES = [
    { base: '#66d0de', dark: '#285d80', edge: '#e5fbef', line: '#78f5ed', tint: '#263753' },
    { base: '#f48e9b', dark: '#913a63', edge: '#fff0d4', line: '#ff9ebc', tint: '#442a52' }
  ];
  const PALETTES = {
    harbor: { floor: '#29475a', low: '#193344', stone: '#577987', dust: '#416d79', asphalt: '#374753', shade: '#293940', lane: '#88bfc5', zone: '#72efd7' },
    canyon: { floor: '#734b47', low: '#513a42', stone: '#ac775f', dust: '#936457', asphalt: '#4d484e', shade: '#3a3642', lane: '#bd9c86', zone: '#ffd7a3' },
    night: { floor: '#273554', low: '#182340', stone: '#6a6d9d', dust: '#424d77', asphalt: '#343a59', shade: '#292b49', lane: '#817eae', zone: '#e2a8ff' }
  };

  function ribbon(ctx, track, offset = 0, start = 0, end = track.length) {
    const partial = end - start < track.length - 1;
    ctx.beginPath();
    const point = (s, first) => {
      const { x, y, heading } = at(track, s);
      const x1 = x - Math.sin(heading) * offset;
      const y1 = y + Math.cos(heading) * offset;
      if (first) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
    };
    point(start, true);
    for (let s = start + 5; s < end; s += 5) point(s, false);
    point(end, false);
    if (!partial) ctx.closePath();
  }

  function texture(ctx, track, theme) {
    const base = ctx.createLinearGradient(0, 75, 800, 404);
    base.addColorStop(0, theme.floor); base.addColorStop(1, theme.low);
    panel(ctx, 3, 73, 794, 337, base, 16, theme.stone);
    ctx.save();
    ctx.beginPath(); ctx.roundRect(4, 74, 792, 335, 15); ctx.clip();
    let seed = track.points[1][0] * 314159;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
    for (let i = 0; i < 1450; i++) {
      const x = rand() * 800, y = 75 + rand() * 335;
      ctx.fillStyle = i % 4 ? '#f3e7dd16' : '#0d192239';
      ctx.fillRect(x, y, 0.5 + rand() * 3.8, 0.5 + rand() * 1.8);
    }
    if (track.id === 'harbor') {
      panel(ctx, -15, 73, 75, 345, '#1a5367', 0);
      panel(ctx, 1, 73, 183, 15, '#1d586b', 0);
      ctx.strokeStyle = '#78c6c07a'; ctx.lineWidth = 1.2;
      for (let i = 0; i < 38; i++) {
        const x = rand() * 59, y = 81 + rand() * 325;
        ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x + 2, y + rand() * 4, x + 17, y - 2); ctx.stroke();
      }
      panel(ctx, 60, 74, 7, 334, '#7b9397', 0);
    }
    for (let i = 0; i < 135; i++) {
      const x = 26 + rand() * 748, y = 87 + rand() * 308;
      if (nearest(track, x, y).clearance < track.width + 23) continue;
      if (track.id === 'canyon') rock(ctx, x, y, 4 + rand() * 13, rand());
      else tree(ctx, x, y, 4 + rand() * 8, track.id === 'night');
    }
    if (track.id === 'harbor') harbor(ctx);
    else if (track.id === 'canyon') canyon(ctx);
    else serviceDeck(ctx);
    ctx.restore();
  }

  function tree(ctx, x, y, size, night) {
    disk(ctx, x + size * .32, y + size * .36, size, '#101f2a74');
    disk(ctx, x, y, size, night ? '#384b72' : '#3a665f');
    disk(ctx, x - size * .21, y - size * .35, size * .63, night ? '#5d6894' : '#648b72');
    disk(ctx, x + size * .33, y - size * .05, size * .39, night ? '#515b89' : '#547765');
  }

  function rock(ctx, x, y, r, warm) {
    ctx.beginPath(); ctx.moveTo(x - r, y + r * .38); ctx.lineTo(x - r * .32, y - r * .7);
    ctx.lineTo(x + r * .37, y - r * .73); ctx.lineTo(x + r, y + r * .27);
    ctx.lineTo(x + r * .61, y + r * .69); ctx.lineTo(x - r * .71, y + r * .75);
    ctx.closePath(); ctx.fillStyle = '#483c48'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - r, y + r * .38); ctx.lineTo(x - r * .32, y - r * .7);
    ctx.lineTo(x + r * .37, y - r * .73); ctx.lineTo(x + r * .62, y + r * .13); ctx.lineTo(x - r * .34, y + r * .24);
    ctx.fillStyle = warm > .5 ? '#aa7965' : '#926355'; ctx.fill();
  }

  function harbor(ctx) {
    panel(ctx, 288, 180, 218, 112, '#69939436', 8, '#b0bab859');
    panel(ctx, 302, 196, 74, 76, '#314658', 4, '#a4ada8');
    panel(ctx, 307, 199, 61, 43, '#7a8a8a', 3);
    for (let x = 316; x < 368; x += 12) panel(ctx, x, 248, 8, 15, '#a9b5b2', 1);
    for (let i = 0; i < 12; i++) {
      const x = 387 + i % 3 * 36, y = 196 + Math.floor(i / 3) * 18;
      panel(ctx, x + 2, y + 3, 30, 12, '#203b48');
      panel(ctx, x, y, 30, 12, ['#c88969','#81a9a8','#d1aa79','#786b91'][i % 4], 2);
      ctx.fillStyle = '#f6edce45';
      for (let line = 4; line < 28; line += 4) ctx.fillRect(x + line, y + 2, 1, 8);
    }
  }

  function canyon(ctx) {
    ctx.beginPath(); ctx.moveTo(238, 230); ctx.bezierCurveTo(334, 245, 390, 172, 515, 181);
    ctx.bezierCurveTo(635, 174, 522, 259, 477, 280); ctx.bezierCurveTo(372, 312, 298, 271, 238, 260);
    ctx.fillStyle = '#573f497a'; ctx.fill();
    for (const [x, y, size] of [[266,240,19],[297,250,27],[329,233,30],[371,214,21],[396,237,32],[432,222,25],[467,207,21],[454,264,16],[514,220,18]]) rock(ctx, x, y, size, .7);
    for (const [x, y] of [[183,273],[227,265],[356,279],[476,240],[529,211]]) {
      ctx.strokeStyle = '#9b9b75'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y - 14); ctx.moveTo(x,y - 5);
      ctx.lineTo(x - 5,y - 8); ctx.lineTo(x - 5,y - 12); ctx.moveTo(x,y - 7); ctx.lineTo(x + 6,y - 12); ctx.stroke();
    }
  }

  function serviceDeck(ctx) {
    panel(ctx, 282, 200, 190, 96, '#4b5792', 11, '#998ecc');
    panel(ctx, 294, 211, 166, 68, '#2a355c', 9, '#677bb2');
    for (let i = 0; i < 10; i++) {
      panel(ctx, 304 + i * 15, 219, 11, 3.2, i % 2 ? '#f6a8d1' : '#8be8ff', 1);
      panel(ctx, 304 + i * 15, 270, 11, 2.7, '#c2aaff', 1);
    }
    for (const x of [248, 500, 559]) {
      const glow = ctx.createRadialGradient(x, 249, 1, x, 249, 42);
      glow.addColorStop(0, '#d4a9ff55'); glow.addColorStop(1, '#eab9ff00');
      disk(ctx, x, 249, 42, glow); disk(ctx, x, 249, 4, '#f2ceff');
    }
  }

  function gates(ctx, track, theme) {
    const width = track.width;
    track.zones.forEach(zone => {
      ctx.strokeStyle = track.id === 'night' ? '#c88aff16' : '#c8fced0c'; ctx.lineWidth = width * 1.75;
      ribbon(ctx, track, 0, zone.start, zone.end); ctx.stroke();
      ctx.setLineDash([7, 7]); ctx.lineWidth = 2.4; ctx.strokeStyle = theme.zone;
      for (const side of [-1, 1]) {
        ribbon(ctx, track, side * (width - 4.5), zone.start, zone.end); ctx.stroke();
      }
      ctx.setLineDash([]);
      for (const [distance, entry] of [[zone.start, true], [zone.end, false]]) {
        const pos = at(track, distance);
        ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(pos.heading);
        ctx.fillStyle = entry ? '#b5ffdd9e' : '#fff3d075';
        for (let p = -width + 6; p < width - 3; p += 8) ctx.fillRect(-1, p, 2, 5);
        if (entry) {
          for (const side of [-1, 1]) {
            panel(ctx, -3, side * (width + 4) - 6, 6, 12, theme.zone, 1);
            panel(ctx, -1.7, side * (width + 4) - 4, 2.8, 7.5, '#183a47', 1);
          }
        }
        ctx.restore();
      }
    });
  }

  function course(ctx, track) {
    const theme = PALETTES[track.id];
    const width = track.width;
    ctx.save();
    texture(ctx, track, theme);
    ctx.beginPath(); ctx.roundRect(4, 74, 792, 335, 15); ctx.clip();
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.lineWidth = width * 2 + 22; ctx.strokeStyle = '#17232d76'; ribbon(ctx, track); ctx.stroke();
    ctx.lineWidth = width * 2 + 12; ctx.strokeStyle = theme.dust; ribbon(ctx, track); ctx.stroke();
    ctx.lineWidth = width * 2 + 5; ctx.strokeStyle = theme.shade; ribbon(ctx, track); ctx.stroke();
    const asphalt = ctx.createLinearGradient(50, 90, 730, 386);
    asphalt.addColorStop(0, theme.asphalt); asphalt.addColorStop(1, theme.shade);
    ctx.lineWidth = width * 2 - 1; ctx.strokeStyle = asphalt; ribbon(ctx, track); ctx.stroke();
    ctx.lineCap = 'butt';
    for (const side of [-1, 1]) {
      ctx.lineWidth = 3.2; ctx.strokeStyle = '#d7e2d38a'; ribbon(ctx, track, side * width); ctx.stroke();
      ctx.setLineDash([8, 11]); ctx.strokeStyle = track.id === 'night' ? '#ad85d0' : '#cb736b'; ctx.stroke(); ctx.setLineDash([]);
      ctx.lineWidth = 1; ctx.strokeStyle = '#e0ecd141'; ribbon(ctx, track, side * (width - 6)); ctx.stroke();
    }
    ctx.setLineDash([10, 13]); ctx.lineWidth = 1; ctx.strokeStyle = theme.lane + '86'; ribbon(ctx, track); ctx.stroke();
    ctx.setLineDash([]);
    gates(ctx, track, theme);
    const line = at(track, 0);
    ctx.translate(line.x, line.y); ctx.rotate(line.heading);
    for (let row = 0; row < 2; row++) {
      for (let column = 0; column < 10; column++) {
        ctx.fillStyle = (column + row) % 2 ? '#e5ead7' : '#1c3041';
        ctx.fillRect(-6 + row * 6, -width + column * width / 5, 6, width / 5);
      }
    }
    ctx.restore();
  }

  function car(ctx, model, number, night) {
    const color = VEHICLES[number];
    ctx.save(); ctx.translate(model.x, model.y); ctx.rotate(model.heading);
    if (night) {
      const beam = ctx.createLinearGradient(10, 0, 41, 0);
      beam.addColorStop(0, '#fff0c358'); beam.addColorStop(1, '#fff0c300');
      ctx.beginPath(); ctx.moveTo(11, -5); ctx.lineTo(41, -11); ctx.lineTo(41, 11); ctx.lineTo(11, 5);
      ctx.closePath(); ctx.fillStyle = beam; ctx.fill();
    }
    panel(ctx, -13, -5.8, 31, 16, '#0f182bad', 4);
    for (const x of [-10.2, 7.5]) for (const y of [-7, 4]) panel(ctx, x, y, 6, 3, '#141d31', 1);
    const light = ctx.createLinearGradient(0, -8, 0, 8);
    light.addColorStop(0, color.edge); light.addColorStop(.24, color.base); light.addColorStop(1, color.dark);
    panel(ctx, -14, -6.5, 28, 13, light, 4, '#192837');
    panel(ctx, -12.8, -5.6, 2.7, 11.2, color.dark, 1.5);
    panel(ctx, -6.8, -4.6, 13.4, 9.2, color.tint, 2.4);
    panel(ctx, 3.4, -3.8, 2.8, 7.6, '#a3cbe168', 1);
    panel(ctx, -6.1, -3.4, 1.8, 6.8, '#d5e0e754', 1);
    panel(ctx, -3.5, -2.6, 5.2, 5.2, color.base, 1);
    panel(ctx, 8.6, -0.75, 4.3, 1.5, color.dark, 1);
    for (const side of [-1, 1]) {
      panel(ctx, 11.3, side * 4.1 - 0.65, 2.8, 1.3, '#fff4bd', 0.5);
      panel(ctx, -13.6, side * 4.15 - .6, 1.3, 1.3, '#ff737b', 0.4);
    }
    ctx.restore();
    disk(ctx, model.x, model.y - 14.5, 6.7, '#16263ce0');
    label(ctx, number + 1, model.x, model.y - 14.3, 8.7, color.line);
  }

  return { VEHICLES, PALETTES, course, car };
})();
