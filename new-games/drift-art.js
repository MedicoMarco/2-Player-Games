const DriftArt = (() => {
  const { panel, disk, label } = NewGameDrawing;
  const { SPAN, hash } = DriftRoute;
  const TOP = -600;
  const HEIGHT = 1200;
  const VEHICLES = [
    { base: '#66d0de', dark: '#285d80', edge: '#e5fbef', line: '#78f5ed', tint: '#263753' },
    { base: '#f48e9b', dark: '#913a63', edge: '#fff0d4', line: '#ff9ebc', tint: '#442a52' }
  ];

  function ribbon(ctx, track, start, end, offset = 0) {
    function point(s, first) {
      const { x, y, heading } = track.at(s);
      const x1 = x - Math.sin(heading) * offset;
      const y1 = y + Math.cos(heading) * offset;
      if (first) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
    }
    ctx.beginPath(); point(start, true);
    for (let s = start + 5; s < end; s += 5) point(s, false);
    point(end, false);
  }

  function tree(ctx, x, y, size, snow = false) {
    disk(ctx, x + size * .29, y + size * .42, size * .85, '#0f253b52');
    ctx.beginPath(); ctx.moveTo(x, y - size); ctx.lineTo(x - size * .78, y + size * .51);
    ctx.lineTo(x - size * .25, y + size * .72); ctx.lineTo(x + size * .77, y + size * .47);
    ctx.closePath(); ctx.fillStyle = snow ? '#415f72' : '#244d45'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - size); ctx.lineTo(x - size * .62, y + size * .23);
    ctx.lineTo(x - size * .12, y + size * .44); ctx.lineTo(x + size * .48, y + size * .14);
    ctx.closePath(); ctx.fillStyle = snow ? '#d3e2e8' : '#729466'; ctx.fill();
  }

  function rock(ctx, x, y, size, snow = false) {
    ctx.beginPath(); ctx.moveTo(x - size, y + size * .39); ctx.lineTo(x - size * .31, y - size * .72);
    ctx.lineTo(x + size * .37, y - size * .75); ctx.lineTo(x + size, y + size * .33);
    ctx.lineTo(x + size * .50, y + size * .73); ctx.lineTo(x - size * .63, y + size * .76);
    ctx.closePath(); ctx.fillStyle = snow ? '#536c90' : '#604654'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - size, y + size * .39); ctx.lineTo(x - size * .31, y - size * .72);
    ctx.lineTo(x + size * .37, y - size * .75); ctx.lineTo(x + size * .63, y + size * .12); ctx.lineTo(x, y + size * .25);
    ctx.closePath(); ctx.fillStyle = snow ? '#cadce6' : '#bc866d'; ctx.fill();
  }

  function building(ctx, x, y, w, h, alt) {
    panel(ctx, x - w / 2 + 5, y - h / 2 + 7, w, h, '#132138af', 4);
    panel(ctx, x - w / 2, y - h / 2, w, h, alt ? '#77628e' : '#526b96', 4, '#af9fc478');
    panel(ctx, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 9, '#202d51a8', 3);
    for (let dx = -w / 2 + 7; dx <= w / 2 - 9; dx += 9) {
      panel(ctx, x + dx, y - h / 2 + 6, 5, 2.8, alt ? '#f0a3bc' : '#a9e3ed', 1);
      panel(ctx, x + dx, y + h / 2 - 7, 5, 2.8, '#d1b3e8', 1);
    }
  }

  function water(ctx, track, start, random) {
    ctx.beginPath(); ctx.moveTo(start - 12, 615); ctx.lineTo(start - 12, track.at(start - 12).y + 139);
    for (let x = start - 12; x < start + SPAN + 16; x += 8) ctx.lineTo(x, track.at(x).y + 139 + Math.sin(x / 54) * 11);
    ctx.lineTo(start + SPAN + 16, 615); ctx.closePath(); ctx.fillStyle = '#33788d'; ctx.fill();
    ctx.strokeStyle = '#91d7ce85'; ctx.lineWidth = 2.8; ctx.stroke();
    for (let i = 0; i < 38; i++) {
      const x = start + random() * SPAN;
      const y = track.at(x).y + 165 + random() * 295;
      ctx.strokeStyle = i % 3 ? '#8dd8d452' : '#d0ede98b';
      ctx.lineWidth = 0.75 + random() * 1.15;
      ctx.beginPath(); ctx.moveTo(x - 15, y); ctx.quadraticCurveTo(x + 2, y + random() * 8, x + 24, y - 2); ctx.stroke();
    }
  }

  function ground(ctx, track, index) {
    const start = index * SPAN;
    const terrain = track.biome(index), previous = track.biome(index - 1);
    const fade = ctx.createLinearGradient(0, -460, 0, 480);
    fade.addColorStop(0, terrain.shade); fade.addColorStop(.52, terrain.ground); fade.addColorStop(1, terrain.shade);
    ctx.fillStyle = fade; ctx.fillRect(start, TOP, SPAN, HEIGHT);
    if (previous !== terrain) {
      const blend = ctx.createLinearGradient(start, 0, start + 74, 0);
      blend.addColorStop(0, previous.ground); blend.addColorStop(1, terrain.ground + '00');
      ctx.fillStyle = blend; ctx.fillRect(start, TOP, 74, HEIGHT);
    }
    let salt = index * 4801;
    const random = () => hash(track.seed, salt++);
    if (terrain.id === 'coast') water(ctx, track, start, random);
    for (let i = 0; i < 270; i++) {
      const x = start + random() * SPAN, y = TOP + random() * HEIGHT;
      ctx.fillStyle = i % 3 ? '#f9efdd2a' : '#182d3f36';
      ctx.fillRect(x, y, 0.8 + random() * 4.5, 0.75 + random() * 1.8);
    }
    for (let i = 0; i < 55; i++) {
      const x = start + 6 + random() * (SPAN - 12), y = -440 + random() * 910;
      const distance = track.nearest(x, y).clearance;
      if (distance < track.width + 26) continue;
      const size = 5 + random() * 14;
      if (terrain.id === 'coast' && y > track.at(x).y + 126) continue;
      if (terrain.id === 'night') {
        if (i % 3) building(ctx, x, y, size * 2.5, size * 1.5, i % 2);
        else disk(ctx, x, y, 3.6, '#f7d8aa');
      } else if (terrain.id === 'canyon' || terrain.id === 'snow' && i % 4 === 0) rock(ctx, x, y, size, terrain.id === 'snow');
      else tree(ctx, x, y, size, terrain.id === 'snow');
    }
  }

  function gate(ctx, track, start, width, entry, color) {
    const pos = track.at(start);
    ctx.save(); ctx.translate(pos.x, pos.y); ctx.rotate(pos.heading);
    ctx.fillStyle = entry ? color + 'c0' : '#f8ead27c';
    for (let y = -width + 6; y < width - 3; y += 8) ctx.fillRect(-1.5, y, 3, 5);
    if (entry) for (const side of [-1, 1]) panel(ctx, -4, side * (width + 6) - 7, 8, 14, color, 2, '#244151');
    ctx.restore();
  }

  function road(ctx, track, tile) {
    const start = tile * SPAN, theme = track.biome(tile), width = track.width;
    const edgeStart = start - 78, edgeEnd = start + SPAN + 78;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = width * 2 + 15; ctx.strokeStyle = '#101b2c68'; ribbon(ctx, track, edgeStart, edgeEnd); ctx.stroke();
    ctx.lineWidth = width * 2 + 8; ctx.strokeStyle = theme.edge; ribbon(ctx, track, edgeStart, edgeEnd); ctx.stroke();
    ctx.lineWidth = width * 2 - 1; ctx.strokeStyle = theme.asphalt; ribbon(ctx, track, edgeStart, edgeEnd); ctx.stroke();
    ctx.lineCap = 'butt';
    for (const side of [-1, 1]) {
      ctx.lineWidth = 1.25; ctx.strokeStyle = '#d9e3d98c'; ribbon(ctx, track, edgeStart, edgeEnd, side * (width - 3.8)); ctx.stroke();
      ctx.setLineDash([9, 10]); ctx.lineWidth = 3.1; ctx.strokeStyle = theme.id === 'night' ? '#ce8fc7' : '#c07570';
      ribbon(ctx, track, edgeStart, edgeEnd, side * (width + 2)); ctx.stroke(); ctx.setLineDash([]);
    }
    if (tile >= 0) {
      for (let index = Math.max(0, tile - 1); index <= tile; index++) {
        const zone = track.zone(index);
        ctx.lineWidth = width * 1.64; ctx.strokeStyle = theme.accent + '19'; ribbon(ctx, track, zone.start, zone.end); ctx.stroke();
        for (const side of [-1, 1]) {
          ctx.setLineDash([7, 7]); ctx.lineWidth = 2.4; ctx.strokeStyle = theme.accent;
          ribbon(ctx, track, zone.start, zone.end, side * (width - 8)); ctx.stroke(); ctx.setLineDash([]);
        }
        gate(ctx, track, zone.start, width, true, theme.accent);
        gate(ctx, track, zone.end, width, false, theme.accent);
      }
    }
    ctx.setLineDash([8, 13]); ctx.lineWidth = 1.4; ctx.strokeStyle = '#eee3cc83'; ribbon(ctx, track, edgeStart, edgeEnd); ctx.stroke(); ctx.setLineDash([]);
    if (tile === 0 || tile === -1) {
      const p = track.at(0);
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.heading);
      for (let i = 0; i < 12; i++) for (let row = 0; row < 2; row++) {
        ctx.fillStyle = (i + row) % 2 ? '#f1efdf' : '#21374b';
        ctx.fillRect(-6 + row * 6, -width + i * width / 6, 6, width / 6);
      }
      ctx.restore();
    }
  }

  function tiles(track) {
    const pool = new Map();
    function paint(ctx, index) {
      ctx.save(); ctx.beginPath(); ctx.rect(index * SPAN, TOP, SPAN, HEIGHT); ctx.clip();
      ground(ctx, track, index); road(ctx, track, index);
      ctx.restore();
    }
    return (ctx, left, right) => {
      for (let index = Math.floor(left / SPAN); index <= Math.floor(right / SPAN); index++) {
        if (typeof document === 'undefined') { paint(ctx, index); continue; }
        if (!pool.has(index)) {
          if (pool.size >= 16) pool.delete(pool.keys().next().value);
          const bitmap = document.createElement('canvas'); bitmap.width = SPAN; bitmap.height = HEIGHT;
          const view = bitmap.getContext('2d'); view.translate(-index * SPAN, -TOP); paint(view, index);
          pool.set(index, bitmap);
        }
        ctx.drawImage(pool.get(index), index * SPAN, TOP);
      }
    };
  }

  function car(ctx, model, number, night, paint) {
    const color = VEHICLES[number];
    const base = DriftJourney.PAINTS[paint]?.color || color.base;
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
    light.addColorStop(0, color.edge); light.addColorStop(.24, base); light.addColorStop(1, color.dark);
    panel(ctx, -14, -6.5, 28, 13, light, 4, '#192837');
    panel(ctx, -12.8, -5.6, 2.7, 11.2, color.dark, 1.5);
    panel(ctx, -6.8, -4.6, 13.4, 9.2, color.tint, 2.4);
    panel(ctx, 3.4, -3.8, 2.8, 7.6, '#a3cbe168', 1);
    panel(ctx, -6.1, -3.4, 1.8, 6.8, '#d5e0e754', 1);
    panel(ctx, -3.5, -2.6, 5.2, 5.2, base, 1);
    panel(ctx, 8.6, -0.75, 4.3, 1.5, color.dark, 1);
    for (const side of [-1, 1]) {
      panel(ctx, 11.3, side * 4.1 - 0.65, 2.8, 1.3, '#fff4bd', 0.5);
      panel(ctx, -13.6, side * 4.15 - .6, 1.3, 1.3, '#ff737b', 0.4);
    }
    ctx.restore();
    disk(ctx, model.x, model.y - 14.5, 6.7, '#16263ce0');
    label(ctx, number + 1, model.x, model.y - 14.3, 8.7, color.line);
  }

  return { VEHICLES, tiles, car };
})();
