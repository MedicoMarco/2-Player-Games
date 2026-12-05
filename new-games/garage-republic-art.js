(function (root) {
  'use strict';

  const M = root.GarageRepublicModel;
  const palettes = [
    {land: ['#303f39', '#172b29'], road: '#525957', edge: '#202827', dust: '#788471', accent: '#e8b866'},
    {land: ['#284049', '#182b35'], road: '#424d57', edge: '#17252c', dust: '#678384', accent: '#edc26c'},
    {land: ['#5b5540', '#323a30'], road: '#8a7554', edge: '#534936', dust: '#ac956a', accent: '#ede19b'},
    {land: ['#47543a', '#252e22'], road: '#505652', edge: '#242e29', dust: '#7e8856', accent: '#e9c07d'},
    {land: ['#302d46', '#161b2c'], road: '#4d4d60', edge: '#252235', dust: '#66627e', accent: '#b7acf9'}
  ];

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function poly(ctx, points, color) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function shade(ctx, x, y, endX, endY, first, last) {
    const gradient = ctx.createLinearGradient(x, y, endX, endY);
    gradient.addColorStop(0, first);
    gradient.addColorStop(1, last);
    return gradient;
  }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function label(ctx, text, x, y, size, color, weight = 700) {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
    ctx.fillText(text, x, y);
  }

  const noses = [19, 20, 20, 23, 24];
  const tails = [-17, -19, -20, -23, -25];
  const roofs = [-1, -3, 0, -5, -6];

  function car(ctx, model, color, scale = 1) {
    const shape = M.MODELS[model].shape;
    const nose = noses[shape], tail = tails[shape], roof = roofs[shape];
    const width = shape === 2 ? 11 : 9;
    ctx.scale(scale, scale);
    ellipse(ctx, -2, 3, 24, width + 4, '#080d12a0');
    for (const x of [tail + 3, nose - 10]) {
      rect(ctx, x, -width - 1, 8, 4, '#12171b');
      rect(ctx, x, width - 3, 8, 4, '#12171b');
    }
    poly(ctx, [[tail,-width + 3],[tail + 4,-width],[nose - 7,-width],[nose,-width + 4],
      [nose,width - 4],[nose - 7,width],[tail + 4,width],[tail,width - 3]],
      shade(ctx, 0, -width, 0, width + 3, color, '#394349'));
    poly(ctx, [[roof - 10,-width + 2],[roof + 6,-width + 2],[roof + 12,-width + 4],
      [roof + 12,width - 4],[roof + 5,width - 2],[roof - 10,width - 2],[roof - 13,0]],
      shade(ctx, 0, -width, 0, width, '#b9d1c9', '#213644'));
    poly(ctx, [[roof - 6,-width + 3],[roof + 3,-width + 3],[roof + 5,width - 3],[roof - 7,width - 3]], color);
    rect(ctx, nose - 5, -width + 3, 4, 2, '#fff0bd');
    rect(ctx, nose - 5, width - 5, 4, 2, '#fff0bd');
    rect(ctx, tail, -width + 3, 3, 3, '#f2695c');
    rect(ctx, tail, width - 6, 3, 3, '#f2695c');
    if (shape >= 3) {
      rect(ctx, tail - 1, -width - 1, 4, width * 2 + 2, '#192229');
      rect(ctx, tail, -width, 2, width * 2, color);
    }
  }

  function workshop(ctx, state, cars) {
    const w = M.WIDTH, h = 278;
    rect(ctx, 0, 0, w, h, shade(ctx, 0, 0, w, h, '#344448', '#102023'));
    rect(ctx, 0, 155, w, h - 155, shade(ctx, 0, 155, 0, h, '#6d6c60', '#303c3c'));
    rect(ctx, 0, 148, w, 9, '#1d2626');
    for (let x = -300; x < w + 320; x += 65) {
      poly(ctx, [[x,155],[x + 1,155],[440 + 1.65 * (x - 440) + 1,h],[440 + 1.65 * (x - 440),h]], '#adb4a122');
    }
    for (const y of [168,186,211,242,276]) rect(ctx, 0, y, w, 1, '#adb4a128');
    for (let x = 0; x < w; x += 88) {
      rect(ctx, x, 0, 1, 148, '#a5b2a01f');
      rect(ctx, x, 6, 3, 3, '#75817d');
    }
    rect(ctx, 36, 34, 178, 94, '#1a262a');
    rect(ctx, 42, 40, 166, 82, shade(ctx, 0, 40, 0, 120, '#91a5a0', '#475d5e'));
    poly(ctx, [[42,91],[113,40],[154,40],[43,117]], '#d9e8d730');
    rect(ctx, 122, 40, 5, 82, '#324548');
    rect(ctx, 42, 81, 166, 5, '#324548');
    rect(ctx, 673, 40, 164, 110, '#1a2426');
    for (let y = 44; y < 146; y += 11) rect(ctx, 678, y, 154, 7, '#3c5050');
    rect(ctx, 718, 124, 10, 26, '#c19c60');
    rect(ctx, 725, 132, 4, 14, '#17242b');
    rect(ctx, 322, 20, 236, 36, '#172629');
    rect(ctx, 326, 24, 228, 28, '#c9a657');
    label(ctx, 'GARAGE REPUBLIC', 440, 44, 18, '#242925', 900);
    rect(ctx, 349, 80, 182, 64, '#494943');
    for (let y = 85; y < 141; y += 8) for (let x = 354; x < 530; x += 8) rect(ctx, x, y, 1, 1, '#a3a293');
    for (let i = 0; i < 7; i++) {
      const x = 365 + i * 22;
      rect(ctx, x, 91 + i % 2 * 8, 4, 25 + i % 3 * 3, i % 2 ? '#c3c7b9' : '#cda05e');
      ellipse(ctx, x + 2, 92 + i % 2 * 8, 4, 5, '#9ba49f');
    }
    rect(ctx, 342, 137, 196, 8, '#b18a57');
    for (const x of [348,525]) rect(ctx, x, 145, 7, 37, '#38454a');
    rect(ctx, 452, 152, 64, 32, '#903f32');
    for (let y = 157; y < 183; y += 7) rect(ctx, 460, y, 47, 2, '#b5755c');
    if (state.tools) {
      rect(ctx, 481, 114, 39, 23, '#203032');
      rect(ctx, 485, 117, 31, 12, '#7db19d');
    }
    for (let i = 0; i < 2; i++) {
      const x = i ? 658 : 226;
      const lamp = ctx.createRadialGradient(x, 183, 15, x, 183, 166);
      lamp.addColorStop(0, '#f4da9740');
      lamp.addColorStop(1, '#f4da9700');
      ellipse(ctx, x, 183, 166, 80, lamp);
      const lift = i === 0 || state.garage > 0;
      if (lift) {
        rect(ctx, x - 76, 134, 11, 104, '#9c7139');
        rect(ctx, x + 65, 134, 11, 104, '#9c7139');
        rect(ctx, x - 73, 135, 5, 83, '#d6a858');
        rect(ctx, x + 68, 135, 5, 83, '#d6a858');
        poly(ctx, [[x-70,207],[x-18,195],[x-17,204],[x-68,217]], '#9c7139');
        poly(ctx, [[x+70,207],[x+18,195],[x+17,204],[x+68,217]], '#9c7139');
      } else {
        rect(ctx, x - 73, 233, 146, 3, '#d8b761a0');
        rect(ctx, x - 73, 159, 146, 3, '#d8b76172');
      }
      ctx.save();
      ctx.translate(x, 200);
      const vehicle = cars[i];
      car(ctx, vehicle.model, M.COLORS[vehicle.color], 3.12);
      ctx.restore();
      label(ctx, i ? 'PLATZ 2' : 'HEBEBÜHNE 1', x, 263, 13, '#dce4d9');
    }
    if (state.garage === 2) {
      rect(ctx, 741, 20, 95, 17, '#e1c47d');
      label(ctx, 'MOTORSPORTHALLE', 788, 32, 8, '#242925', 900);
    }
  }

  function trackBackground(ctx, course) {
    const p = palettes[course.theme];
    rect(ctx, 0, 0, M.WIDTH, M.HEIGHT, shade(ctx, 0, 0, M.WIDTH, M.HEIGHT, ...p.land));
    for (let i = 0; i < 600; i++) {
      const x = (73 * i + i * i * 3) % M.WIDTH;
      const y = (139 * i + i * i * 13) % M.HEIGHT;
      rect(ctx, x, y, 2 + i % 6, 1 + i % 3, i % 4 === 0 ? '#f0d7b01c' : '#060f1530');
    }
    for (let i = 0; i < 66; i++) {
      const x = 12 + (83 * i + 17) % (M.WIDTH - 24);
      const y = 10 + (41 * i + i * i) % (M.HEIGHT - 20);
      if (M.project(course, x, y).square < (course.width + 22) ** 2) continue;
      ellipse(ctx, x + 3, y + 4, 8 + i % 6, 6 + i % 4, '#0a171844');
      ellipse(ctx, x, y, 7 + i % 6, 5 + i % 4, i % 3 ? p.dust + '56' : p.dust + '9c');
    }
    const road = new Path2D();
    course.segments.forEach(({x, y}, i) => i ? road.lineTo(x, y) : road.moveTo(x, y));
    road.closePath();
    ctx.lineJoin = 'round';
    for (const [extra, color] of [[15,p.edge],[7,p.dust],[0,p.road]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = course.width * 2 + extra;
      ctx.stroke(road);
    }
    for (let arc = 40; arc < course.length; arc += 24) {
      const mark = M.pointAt(course, arc);
      ctx.save();
      ctx.translate(mark.x, mark.y);
      ctx.rotate(mark.angle);
      rect(ctx, -4, -1, 8, 2, course.theme === 2 ? '#e5c88954' : '#efe0be50');
      if (Math.abs(M.angleDiff(M.pointAt(course, arc + 28).angle - mark.angle)) > .2) {
        rect(ctx, -7, course.width - 3, 14, 3, p.accent);
        rect(ctx, -7, -course.width, 14, 3, p.accent);
      }
      ctx.restore();
    }
    const bump = M.pointAt(course, course.length * course.bump);
    ctx.save();
    ctx.translate(bump.x, bump.y);
    ctx.rotate(bump.angle);
    for (let y = -course.width + 4; y < course.width - 4; y += 9) rect(ctx, -3, y, 6, 5, p.accent + '99');
    ctx.restore();
    const start = M.pointAt(course, 0);
    ctx.save();
    ctx.translate(start.x, start.y);
    ctx.rotate(start.angle);
    for (let col = 0; col < 2; col++) for (let row = 0; row < 12; row++) {
      const size = course.width / 6;
      rect(ctx, (col - 1) * size, row * size - course.width, size, size, (row + col) % 2 ? '#e8e4d4' : '#242b2d');
    }
    ctx.restore();
    label(ctx, course.name.toUpperCase(), M.WIDTH / 2, 25, 16, '#ebebdc', 900);
  }

  function renderRace(ctx, race, backdrop) {
    ctx.clearRect(0, 0, M.WIDTH, M.HEIGHT);
    ctx.drawImage(backdrop, 0, 0, M.WIDTH, M.HEIGHT);
    for (const driver of [...race.drivers].reverse()) {
      ctx.save();
      ctx.translate(driver.x, driver.y);
      ctx.rotate(driver.angle);
      car(ctx, driver.model, M.COLORS[driver.color], .65);
      ctx.restore();
      if (!driver.bot) {
        ellipse(ctx, driver.x, driver.y - 20, 11, 10, driver.id ? '#376b83' : '#92652e');
        label(ctx, driver.id + 1, driver.x, driver.y - 16, 11, '#fff');
      }
    }
    if (race.countdown > 0) {
      rect(ctx, M.WIDTH / 2 - 44, 179, 88, 75, '#121a20e8');
      label(ctx, Math.max(1, Math.ceil(race.countdown)), M.WIDTH / 2, 239, 52, '#fff6db', 900);
    }
  }

  function cover() {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 288;
    const ctx = canvas.getContext('2d');
    const state = M.load();
    ctx.save();
    ctx.translate(-99, 0);
    ctx.scale(.77, 1.04);
    workshop(ctx, state, [state.cars[0], M.findCar(state, 'loan')]);
    ctx.restore();
    return canvas.toDataURL('image/jpeg', .88);
  }

  root.GarageRepublicArt = {workshop, trackBackground, renderRace, cover};
})(globalThis);
