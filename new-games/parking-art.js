const ParkingArt = (() => {
  const { disk, panel, label } = NewGameDrawing;
  const COLORS = {
    lot: ['#53666a', '#7a8a82', '#889e7f'], garage: ['#494d5c', '#777f8d', '#a8a5ae'],
    works: ['#514b4c', '#877a64', '#b59a74'], city: ['#555761', '#8d8a82', '#be9a80'],
    night: ['#343f59', '#64728b', '#a9a0b7']
  };

  function excavator(ctx, n, w, paint) {
    panel(ctx, -n + 4, -w + 3, n * 1.57, w * 2, '#151e2488', 5);
    for (const side of [-1, 1]) {
      const y = side < 0 ? -w : w * .52;
      panel(ctx, -n + 1, y, n * 1.46, w * .48, '#263238', 3, '#4e4b40');
      for (let x = -n + 5; x < n * .40; x += 3.8) {
        ctx.fillStyle = '#847c64';
        ctx.fillRect(x, y + 1, 1.4, w * .48 - 2);
      }
    }
    disk(ctx, -n * .25, 0, w * .63, '#352f2d');
    panel(ctx, -n + 4, -w * .57, n * .99, w * 1.14, paint, 4, '#674e36');
    panel(ctx, -n + 5, -w * .44, n * .41, w * .87, '#907850', 2);
    for (let x = -n + 7; x < -n * .56; x += 3.6) panel(ctx, x, -w * .33, 1, w * .65, '#e8b973', 0);
    panel(ctx, -n * .47, -w * .51, n * .51, w * .63, '#4b6873', 2, '#e4d7ba');
    ctx.strokeStyle = '#60462f'; ctx.lineWidth = Math.max(2, w * .37); ctx.lineJoin = 'round'; ctx.beginPath();
    ctx.moveTo(-n*.38, w*.28); ctx.lineTo(n*.29, w*.15); ctx.lineTo(n*.76, w*.44); ctx.stroke();
    ctx.strokeStyle = paint; ctx.lineWidth = Math.max(1.5, w * .23); ctx.stroke();
    disk(ctx, n*.30, w*.15, w*.12, '#5d4b37');
    panel(ctx, n*.68, w*.16, n*.29, w*.62, '#5d6260', 2, '#383d3a');
    for (let i=0;i<3;i++) panel(ctx,n*.90,w*(.22+i*.20),n*.09,w*.10,'#a1a198',0);
  }

  function vehicle(ctx, x, y, angle, spec, movingBack = false, lights = false) {
    const { length, width, paint, body } = spec;
    const n = length / 2;
    const w = width / 2;
    const types = {
      hatch: [0.27, 0.39], saloon: [0.28, 0.34], van: [0.23, 0.56], pickup: [0.06, 0.36],
      suv: [0.31, 0.47], truck: [-0.12, 0.36], taxi: [0.26, 0.38], roadster: [0.31, 0.25],
      micro: [0.21, 0.47], gt: [0.33, 0.29], minibus: [0.12, 0.70], utility: [0.08, 0.38], crossover: [0.25, 0.33]
    };
    const [roofOffset, roofSize] = types[body] || types.saloon;
    const roundness = { micro: 9, gt: 9, minibus: 3, utility: 2, crossover: 6, roadster: 7, hatch: 7 };
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    if (body === 'excavator') {
      excavator(ctx, n, w, paint);
      ctx.restore();
      return;
    }
    if (lights) {
      const beam = ctx.createLinearGradient(n, 0, n + 38, 0);
      beam.addColorStop(0, '#fff0b760'); beam.addColorStop(1, '#fff0b700'); ctx.fillStyle = beam;
      ctx.beginPath(); ctx.moveTo(n - 1, -w * 0.75); ctx.lineTo(n + 42, -w * 1.6);
      ctx.lineTo(n + 42, w * 1.6); ctx.lineTo(n - 1, w * 0.75); ctx.fill();
    }
    panel(ctx, -n + 2, -w + 2.8, length + 2, width + 1.2, '#0f152499', 5);
    for (const sign of [-1, 1]) {
      for (const axle of body === 'utility' ? [-0.34, -0.22, 0.35] : body === 'minibus' ? [-0.27, 0.36] : [-0.29, 0.29]) {
        const tire = body === 'crossover' ? 5 : 4;
        panel(ctx, axle * length - 4.1, sign * (w - 1.2) - tire / 2, 8.2, tire, '#18232c', 1);
      }
    }
    panel(ctx, -n, -w + 0.3, length, width - 0.6, paint, roundness[body] ?? 5, '#263442');
    panel(ctx, -n + 3, -w + 1.7, length - 7, 2, '#fff4d857', 1);
    panel(ctx, -n + 2, w - 3.2, length - 5, 2, '#283d5b55', 1);
    const roofX = -n + length * roofOffset;
    const roofW = length * roofSize;
    if (body === 'pickup' || body === 'truck') {
      const bedX = -n + 3;
      const bedW = length * (body === 'truck' ? 0.56 : 0.38);
      panel(ctx, bedX, -w * 0.73, bedW, w * 1.46, '#394751', 2, '#dfdbcd64');
      ctx.fillStyle = '#9b9f9e48';
      for (let i = 3; i < bedW - 1; i += 4) ctx.fillRect(bedX + i, -w * 0.6, 1, w * 1.2);
      panel(ctx, bedX + bedW + 2, -w * 0.73, n - bedX - bedW - 12, w * 1.46, '#263b55', 3);
      panel(ctx, n - 14, -w * 0.5, 5, w, '#648b9c', 2);
    } else {
      panel(ctx, roofX - 3, -w * 0.74, roofW + 8, w * 1.48, '#263951', body === 'roadster' ? 4 : 3);
      panel(ctx, roofX + roofW - 0.6, -w * 0.61, 4.6, w * 1.22, '#7193ac', 1.5);
      panel(ctx, roofX, -w * 0.54, roofW - 1.6, w * 1.08, body === 'roadster' ? '#3d3141' : paint, 2.3);
      if (body === 'van') panel(ctx, -n + 4, -w * 0.71, length * 0.28, w * 1.42, '#c6d1db9f', 3, '#4d617364');
      if (body === 'suv') panel(ctx, roofX + 4, -w * 0.35, roofW - 8, w * 0.7, '#456275', 2);
      if (body === 'taxi') panel(ctx, 0, -w * 0.51, 5, w * 1.02, '#fff1bb', 1.5, '#52463f');
      if (body === 'roadster') for (const side of [-1, 1]) panel(ctx, -2, side * w * 0.29 - 2.3, 5, 4.6, '#ceaa91', 1.4);
      if (body === 'minibus') {
        for (const side of [-1, 1]) {
          for (let i=0;i<4;i++) panel(ctx, -n+7+i*length*.15, side*w*.72-1.6, length*.115, 3.2, '#395e76', 1);
        }
        panel(ctx, -n+length*.26, -w*.28, length*.22, w*.56, '#e3ece872', 2);
      }
      if (body === 'utility') {
        panel(ctx, -n+3, -w*.85, length*.54, w*1.7, '#c3c4b8', 2, '#71695c');
        const span=length*.48;
        for(let i=5;i<span;i+=5)panel(ctx,-n+4+i,-w*.75,1,w*1.5,'#737b7970',0);
        panel(ctx, -n+length*.57, -w*.65, length*.20, w*1.3, '#4d6170', 2);
      }
      if (body === 'gt') {
        panel(ctx, -n+4, -w*.89, 3.6, w*1.78, '#283747', 1);
        panel(ctx, roofX+roofW+6, -w*.17, Math.max(2,n-roofX-roofW-12), w*.34, '#f4e3b1ad', 1);
      }
      if (body === 'crossover') {
        for (const side of [-1,1]) {
          panel(ctx, -n+5, side*w*.61-1, length*.39, 2, '#d2ded0', 1);
          panel(ctx, n-15, side*w*.77-1.4, 8, 2.8, '#364751', 1);
        }
        disk(ctx,-n*.57,0,w*.38,'#303a3d');
        disk(ctx,-n*.57,0,w*.15,'#788682');
      }
    }
    panel(ctx, n - 3, -w * 0.23, 2.1, w * 0.46, '#263b49', 1);
    for (const side of [-1, 1]) {
      disk(ctx, n - 3.1, side * w * 0.55, 1.8, '#fff3c9');
      disk(ctx, -n + 3, side * w * 0.63, 1.8, movingBack ? '#fff1bc' : '#f76261');
    }
    ctx.restore();
  }

  function stripes(ctx, x, y, w, h, light, dark) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.fillStyle = dark; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = light; ctx.lineWidth = 6;
    for (let lineX = x - h; lineX < x + w; lineX += 13) {
      ctx.beginPath(); ctx.moveTo(lineX, y + h); ctx.lineTo(lineX + h, y); ctx.stroke();
    }
    ctx.restore();
  }

  function building(ctx, {x,y,w,h}, index) {
    const roofs = [['#88766e','#a18f82'],['#535c62','#737d83'],['#756f60','#929280']];
    const [roof, trim] = roofs[index % roofs.length];
    panel(ctx, x+3,y+5,w,h,'#10182370',3);
    panel(ctx, x,y,w,h,'#4e4d50',2,'#acaa99');
    panel(ctx, x+4,y+3,w-8,h-12,roof,1);
    const terrace = Math.min(w,h)>50;
    if (terrace) {
      panel(ctx,x+w*.20,y+h*.16,w*.56,h*.45,trim,2,'#c7bdac');
      ctx.fillStyle = '#282a2c39';
      for (let row=y+h*.20;row<y+h*.58;row+=5) ctx.fillRect(x+w*.24,row,w*.48,1);
      const cx=x+w*.49,cy=y+h*.39;
      panel(ctx,cx-7,cy-5,19,12,'#41474a',2,'#aea69d');
      disk(ctx,cx+3,cy+1,4.5,'#7c8181'); disk(ctx,cx+3,cy+1,1.3,'#373d41');
    }
    ctx.fillStyle = '#282e37';
    ctx.fillRect(x+4,y+h-9,w-8,6);
    for (let i=10;i<w-9;i+=12) panel(ctx,x+i,y+h-8,6,3.8,i%3?'#daca9e':'#7994a2',1);
    for (let j=10;j<h-15;j+=15) panel(ctx,x+w-5,y+j,2.4,6,'#adbdba',1);
  }

  function works(ctx, {x,y,w,h,kind}, index) {
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
    panel(ctx,x,y,w,h,'#786755',3,'#dbad73');
    ctx.fillStyle='#d5bc8d4a';
    for(let i=0;i<72;i++)ctx.fillRect(x+4+(i*19+index)%Math.max(1,w-8),y+5+(i*13)%Math.max(1,h-10),1+i%3,1+i%2);
    if (kind === 'trench') {
      panel(ctx,x+5,y+5,w-10,h-10,'#48403b',2,'#bc966d');
      panel(ctx,x+10,y+9,w-19,h-18,'#2b2f30',2);
      for (let yy=y+15; yy<y+h-9; yy+=13) {
        ctx.fillStyle='#836750'; ctx.fillRect(x+9,yy,w-18,2);
      }
    } else {
      for (let yy=y+14;yy<y+h-13;yy+=28) {
        const offset=(Math.round(yy)+index)%9;
        panel(ctx,x+12+offset,yy,24,15,'#977752',2,'#d7aa74');
        for(let i=0;i<4;i++) panel(ctx,x+15+offset+i*5,yy+1,1,13,'#5d4a38',0);
        if (w>68) for(let j=0;j<3;j++) {
          disk(ctx,x+w-23+j*5,yy+6+j,4,'#aea092'); disk(ctx,x+w-23+j*5,yy+6+j,2,'#534f49');
        }
      }
      if(w>75&&h>72&&index%2===0)vehicle(ctx,x+w*.59,y+h*.67,Math.PI/2,
        {body:'excavator',length:48,width:25,paint:'#e4ae64'});
    }
    for(let yy=y+4;yy<y+h;yy+=13) {
      panel(ctx,x+1,yy,2.5,7,'#e1b06b',0);
      panel(ctx,x+w-4,yy,2.5,7,'#e1b06b',0);
    }
    stripes(ctx,x+1,y+1,w-2,3,'#f3c885','#4d473e');
    stripes(ctx,x+1,y+h-4,w-2,3,'#f3c885','#4d473e');
    ctx.restore();
  }

  function obstacle(ctx, item, theme, index) {
    const { x, y, w, h, kind } = item;
    const [floor, edge] = COLORS[theme];
    const horizontal = w >= h;
    panel(ctx, x + 3, y + 4, w, h, '#121c3055', 3);
    if (kind === 'car') {
      ctx.strokeStyle = '#ede7cb80'; ctx.lineWidth = 1.1; ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
      const paints = ['#89a5bb', '#c39888', '#a2a4c4', '#b7ba99'];
      vehicle(ctx, x + w / 2, y + h / 2, horizontal ? 0 : Math.PI / 2, {
        length: Math.max(w, h), width: Math.min(w, h), paint: paints[index % paints.length], body: ['van','saloon','suv','hatch'][index % 4]
      });
    } else if (kind === 'building') {
      building(ctx,item,index);
    } else if (kind === 'worksite' || kind === 'trench') {
      works(ctx,item,index);
    } else if (kind === 'platform') {
      panel(ctx,x,y,w,h,'#8e9490',2,'#cbd2c8');
      ctx.fillStyle='#616b6c66';
      for(let xx=x+8;xx<x+w-4;xx+=13) ctx.fillRect(xx,y+4,1,h-8);
      if(h>=20) {
        panel(ctx,x+5,y+3,w-10,h-9,'#a3ada4',2);
        panel(ctx,x+w*.22,y+h*.34,Math.min(w*.51,40),4,'#47565c',1);
      }
      stripes(ctx,x+2,y+h-5,w-4,3,'#efca86','#66615b');
    } else if (kind === 'cones' || kind === 'barrier') {
      panel(ctx, x, y, w, h, kind === 'barrier' ? '#304054' : '#66615c', 2, '#d6a874');
      if (kind === 'barrier') {
        stripes(ctx, x + 2, y + 2, w - 4, h - 4, '#d6a36a', '#344257');
      } else {
        const distance = Math.max(w, h);
        const count = Math.max(1, Math.round(distance / 18));
        for (let i = 0; i < count; i++) {
          const along = (i + 0.5) * distance / count;
          const cx = horizontal ? x + along : x + w / 2;
          const cy = horizontal ? y + h / 2 : y + along;
          panel(ctx, cx - 6, cy - 5, 12, 10, '#3e474f', 2);
          disk(ctx, cx, cy, 5.2, '#ee9f60'); disk(ctx, cx, cy, 2.65, '#fff1d2');
        }
      }
    } else if (kind === 'garden') {
      panel(ctx, x, y, w, h, '#9e9d8b', 5, '#bab9a6');
      panel(ctx, x + 4, y + 4, w - 8, h - 8, '#516b59', 4);
      for (let cy = y + 11; cy < y + h - 7; cy += 18) {
        for (let cx = x + 13; cx < x + w - 9; cx += 19) {
          disk(ctx, cx, cy, 5.5, '#334f48'); disk(ctx, cx - 1.2, cy - 1.4, 4, '#6f8e6e');
          if ((cx + cy) % 4 === 1) disk(ctx, cx, cy - 0.7, 1.45, '#e3b093');
        }
      }
    } else if (kind === 'curb') {
      panel(ctx, x, y, w, h, '#8e8f91', 2, '#c9c4a8');
      stripes(ctx, x + 2, y + 2, w - 4, h - 4, '#cfb99a', '#96949a');
    } else {
      panel(ctx, x, y, w, h, edge, 3, '#a7afad');
      panel(ctx, x + 2, y + 2, w - 4, h - 5, floor, 2);
      if (kind === 'pillar') {
        stripes(ctx, x + 3, y + 3, w - 6, Math.min(7, h - 6), '#ffce80', '#404954');
        stripes(ctx, x + 3, y + h - 10, w - 6, 7, '#ffce80', '#404954');
      } else {
        ctx.fillStyle = '#a4a9b25f'; ctx.fillRect(x + 5, y + 5, w - 10, 2);
        ctx.fillStyle = '#2835477a'; ctx.fillRect(x + 5, y + h - 6, w - 10, 3);
      }
    }
  }

  function floor(ctx, bounds, level, number) {
    const { x, y, w, h } = bounds;
    const [base, edge] = COLORS[level.theme];
    panel(ctx, x, y, w, h, base, 8, edge);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip();
    for (let i = 0; i < 440; i++) {
      const sx = x + (i * 67 + 17 * number) % (w - 6) + 3;
      const sy = y + (i * 43 + 29 * number) % (h - 6) + 3;
      ctx.fillStyle = i % 3 ? '#e5ece82b' : '#14233840'; ctx.fillRect(sx, sy, 0.75 + i % 4 * 0.55, 0.65 + i % 3 * 0.4);
    }
    ctx.strokeStyle = '#e4dbc76c'; ctx.lineWidth = 1.6; ctx.setLineDash([12, 10]);
    ctx.strokeRect(x + 8, y + 8, w - 16, h - 16); ctx.setLineDash([]);
    if (level.theme === 'night') {
      for (const lx of [105, 400, 696]) {
        const glow = ctx.createRadialGradient(lx, y + 20, 2, lx, y + 20, 137);
        glow.addColorStop(0, '#efd29b52'); glow.addColorStop(1, '#d8b17a00');
        ctx.fillStyle = glow; ctx.fillRect(lx - 140, y, 280, 166);
        disk(ctx, lx, y + 5, 5, '#ffe8af');
      }
    }
    level.obstacles.forEach((item, index) => obstacle(ctx, item, level.theme, index));
    ctx.restore();
  }

  function bay(ctx, goal, inside, reverse) {
    const [x, y, angle, length, width] = goal;
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    panel(ctx, -length / 2, -width / 2, length, width, inside ? '#67ce8d77' : '#3a9c7d52', 3, '#b7f4bf');
    ctx.strokeStyle = '#dcffce'; ctx.lineWidth = 1.2; ctx.setLineDash([3.5, 3.5]);
    ctx.strokeRect(-length / 2 + 3, -width / 2 + 3, length - 6, width - 6); ctx.setLineDash([]);
    const arrow = length * 0.26;
    ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(arrow - 5, -4.5); ctx.lineTo(arrow, 0); ctx.lineTo(arrow - 5, 4.5); ctx.stroke();
    ctx.restore();
    label(ctx, reverse ? 'R' : 'P', x, y, 16, '#e4ffe0');
  }

  return { floor, vehicle, bay };
})();
