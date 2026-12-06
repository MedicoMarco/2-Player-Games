const ParkingArt = (() => {
  const { disk, panel, label } = NewGameDrawing;
  const COLORS = {
    market:['#77756d','#a9a183','tiles'], cinema:['#43465f','#b67c96','asphalt'],
    service:['#656568','#a7a9ac','concrete'], underground:['#424753','#778493','concrete'],
    quarry:['#8b745a','#bca17d','dirt'], airport:['#515863','#aeb7bd','apron'],
    hospital:['#536b65','#91a89b','asphalt'], harbor:['#616b77','#9bb9bb','concrete'],
    hotel:['#756c67','#ba9e8b','tiles'], promenade:['#4c405a','#ac7fa3','tiles'],
    courtyard:['#887e70','#b1a089','tiles'], circuit:['#454950','#ad8580','circuit'],
    station:['#505f62','#9aafa8','asphalt'], rail:['#53585d','#919795','concrete'],
    excavation:['#806950','#bda185','dirt'], warehouse:['#565867','#879eac','concrete'],
    dam:['#575f62','#a1b9b8','asphalt'], roadwork:['#655644','#be9b6b','dirt'],
    expo:['#343e54','#7e93ad','apron'], cliff:['#6d665c','#af9b80','dirt'],
    rescue:['#516364','#9ac6b7','concrete'], karting:['#46475a','#ab86a5','circuit'],
    oldtown:['#786958','#c8ae8e','tiles'], firehouse:['#52565b','#d39980','concrete']
  };
  const night = new Set(['cinema','promenade','expo']);
  const lightsAt = theme => night.has(theme);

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

  function specialist(ctx, body, n, w, paint) {
    if (body === 'formula') {
      ctx.fillStyle=paint;ctx.beginPath();
      ctx.moveTo(-n*.85,-w*.49);ctx.lineTo(n*.34,-w*.37);ctx.lineTo(n*.93,-w*.12);
      ctx.lineTo(n*.93,w*.12);ctx.lineTo(n*.34,w*.37);ctx.lineTo(-n*.85,w*.49);ctx.closePath();ctx.fill();
      panel(ctx,-n*.95,-w*.95,n*.23,w*1.9,'#313b4a',2,paint);
      panel(ctx,n*.74,-w*.94,n*.24,w*1.88,'#303a47',2,paint);
      panel(ctx,-n*.25,-w*.29,n*.42,w*.58,'#27353e',2,'#f9d5a5');
      disk(ctx,-n*.10,0,w*.16,'#f3e8c3');
    } else if (body === 'forklift') {
      for(const side of [-1,1]){
        panel(ctx,n*.26,side*w*.35-w*.08,n*.71,w*.16,'#a8b2ae',0,'#444a46');
      }
      panel(ctx,-n,-w*.74,n*1.32,w*1.48,paint,4,'#594837');
      panel(ctx,-n*.66,-w*.56,n*.72,w*1.12,'#293941',3,'#c9b481');
      panel(ctx,n*.19,-w*.88,n*.18,w*1.76,'#535a5c',1);
      disk(ctx,-n*.34,0,w*.22,'#76949e');
    } else {
      for(const x of [-n*.79,n*.55]){
        panel(ctx,x,-w*.94,n*.31,w*1.88,'#a4aaa9',3,'#4c5558');
        panel(ctx,x+n*.08,-w*.90,n*.10,w*1.8,'#767f83',1);
      }
      panel(ctx,-n*.7,-w*.59,n*1.48,w*1.18,paint,3,'#5d503e');
      panel(ctx,-n*.37,-w*.62,n*.63,w*1.24,'#526e7b',3,'#d7c7a2');
      panel(ctx,n*.37,-w*.39,n*.24,w*.78,'#575b58',2);
    }
  }

  function tires(ctx, spec, steering) {
    const { length, width, body } = spec;
    const base = spec.wheelbase ?? length * .58;
    const offset = spec.rearAxle ?? base / 2;
    const rearSteer = offset < 0;
    const turn = Math.tan((spec.steer ?? 0) * steering);
    const track = width / 2 - 3;
    const exposed = ['formula', 'kart', 'forklift', 'sweeper', 'crossover'].includes(body);
    const tireLength = Math.min(length * .23, exposed ? 10 : 9);
    for (const axle of [-offset, (rearSteer ? -1 : 1) * base - offset]) {
      for (const side of [-1, 1]) {
        const angle = axle === -offset ? 0
          : Math.atan2((rearSteer ? -1 : 1) * turn, 1 - side * track * turn / base);
        ctx.save();
        ctx.translate(axle, side * track);
        ctx.rotate(angle);
        panel(ctx, -tireLength / 2, -2.35, tireLength, 4.7, '#16202a', 1.4, '#576470');
        panel(ctx, -tireLength * .26, -.43, tireLength * .52, .86, '#a8b8ba', .25);
        ctx.restore();
      }
    }
  }

  function vehicle(ctx, x, y, angle, spec, movingBack = false, lights = false, steering = 0) {
    const { length, width, paint, body } = spec;
    const n = length / 2;
    const w = width / 2;
    const types = {
      hatch: [0.27, 0.39], saloon: [0.28, 0.34], van: [0.23, 0.56], pickup: [0.06, 0.36],
      suv: [0.31, 0.47], truck: [-0.12, 0.36], taxi: [0.26, 0.38], roadster: [0.31, 0.25],
      micro: [0.21, 0.47], gt: [0.33, 0.29], minibus: [0.12, 0.70], citybus:[.08,.82],
      utility: [0.08, 0.38], crossover: [0.25, 0.33], tow:[.67,.17], patrol:[.28,.39], ambulance:[.11,.69], sweeper:[.43,.34], firetruck:[.63,.24]
    };
    const [roofOffset, roofSize] = types[body] || types.saloon;
    const roundness = { micro: 9, gt: 9, minibus: 3, utility: 2, crossover: 6, roadster: 7, hatch: 7 };
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    if (body === 'excavator') {
      excavator(ctx, n, w, paint);
      ctx.restore();
      return;
    }
    if (['formula','forklift','roller'].includes(body)) {
      specialist(ctx,body,n,w,paint);
      if (body !== 'roller') tires(ctx, spec, steering);
      ctx.restore();
      return;
    }
    if (body === 'kart') {
      panel(ctx, -n*.82, -w*.49, n*1.63, w*.98, '#293742', 4);
      panel(ctx, -n*.52, -w*.34, n*.75, w*.68, '#5e6272', 4);
      panel(ctx, n*.44, -w*.34, n*.48, w*.68, paint, 2, '#d7e8b3');
      for (const side of [-1, 1]) panel(ctx, -n*.20, side*w*.52-1.6, n*.59, 3.2, paint, 1.3);
      disk(ctx, n*.17, 0, w*.19, '#c6d1ba');
      tires(ctx, spec, steering);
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
      if (body === 'minibus' || body === 'citybus') {
        for (const side of [-1, 1]) {
          for (let i=0;i<6;i++) panel(ctx, -n+length*(.09+i*.12), side*w*.72-1.6, length*.092, 3.2, '#395e76', 1);
        }
        panel(ctx, -n+length*.26, -w*.28, length*.22, w*.56, '#e3ece872', 2);
        if(body==='citybus'){
          panel(ctx,n*.38,w*.55,n*.19,w*.37,'#263946',1,'#e1ead5');
          panel(ctx,n*.68,-w*.45,n*.14,w*.90,'#d5e5a0',1);
        }
      }
      if(body==='tow'){
        panel(ctx,-n+3,-w*.72,length*.58,w*1.44,'#4c535a',2,'#bbb2a1');
        for(const y of [-w*.58,w*.32])panel(ctx,-n+5,y,length*.51,w*.26,'#9b9e97',1);
        panel(ctx,-n*.57,-w*.18,n*.72,w*.36,'#d99252',2);
        disk(ctx,-n*.65,0,w*.16,'#daad60');
      }
      if(body==='patrol'){
        panel(ctx,-n+4,-w*.67,n*.23,w*1.34,'#76878b',1);
        panel(ctx,0,-w*.49,n*.13,w*.98,'#ffc579',1);
      }
      if (body === 'utility') {
        panel(ctx, -n+3, -w*.85, length*.54, w*1.7, '#c3c4b8', 2, '#71695c');
        const span=length*.48;
        for(let i=5;i<span;i+=5)panel(ctx,-n+4+i,-w*.75,1,w*1.5,'#737b7970',0);
        panel(ctx, -n+length*.57, -w*.65, length*.20, w*1.3, '#4d6170', 2);
      }
      if (body === 'ambulance') {
        panel(ctx, -n+3, -w*.77, n*1.29, w*1.54, '#f2eee3', 2, '#748396');
        for (const side of [-1, 1]) panel(ctx, -n+3, side*w*.69-1.5, n*1.20, 3, '#e07849', 1);
        panel(ctx, -n*.43, -1.6, 10, 3.2, '#4b7f9b', .8);
        panel(ctx, -n*.43+3.4, -5, 3.2, 10, '#4b7f9b', .8);
        panel(ctx, n*.34, -w*.63, 3.4, w*1.26, '#64bcf4', 1);
      }
      if (body === 'firetruck') {
        panel(ctx, -n+4, -w*.77, n*1.21, w*1.54, '#525b63', 3, '#d39481');
        for (let x = -n*.83; x < n*.24; x += 4) panel(ctx, x, -w*.29, 1.8, w*.58, '#d0d5d4', .3);
        for (const side of [-1, 1]) panel(ctx, -n*.87, side*w*.31-1, n*1.11, 2, '#eef0e1', .4);
        panel(ctx, n*.44, -w*.65, 3.6, w*1.3, '#65bafa', 1);
      }
      if (body === 'sweeper') {
        panel(ctx, -n*.91, -w*.59, n*.69, w*1.18, '#b67a46', 3, '#ffd492');
        for (const side of [-1, 1]) {
          disk(ctx, n*.71, side*w*.47, w*.30, '#344150');
          disk(ctx, n*.71, side*w*.47, w*.14, '#d6a86e');
        }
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
    tires(ctx, spec, steering);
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
    if (kind === 'water') {
      panel(ctx,x,y,w,h,theme==='cliff'?'#345e76':'#435f75',1,'#a8b7ac');
      ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
      for(let j=7;j<h;j+=8)for(let i=8;i<w;i+=19){
        ctx.fillStyle=(j+i)%3?'#a1c6c04d':'#2d536c';
        ctx.fillRect(x+i+(j%13),y+j,8+(i%7),.9);
      }
      ctx.restore();
      panel(ctx,x+1,y+h-4,w-2,3,'#b1ac98',0);
    } else if (['rock','pile'].includes(kind)) {
      const stones=kind==='rock'?['#646777','#85808a','#aaa1a0']:['#7c6347','#9b7c55','#c0a376'];
      panel(ctx,x,y,w,h,stones[0],3);
      ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
      for(let j=4;j<h+13;j+=20)for(let i=4;i<w+16;i+=23){
        const px=x+i+(j%12),py=y+j+(i%8),r=9+(i+j)%7;
        ctx.fillStyle=stones[(i+j)%2+1];ctx.beginPath();ctx.moveTo(px-r,py+4);
        ctx.lineTo(px-r*.55,py-r*.69);ctx.lineTo(px+2,py-r);ctx.lineTo(px+r,py-2);ctx.lineTo(px+r*.62,py+r*.63);ctx.fill();
      }
      ctx.restore();
    } else if (['container','rack','hangar'].includes(kind)) {
      const paint=kind==='container'?['#8d6459','#557f80','#a48b56'][index%3]:kind==='rack'?'#5c6872':'#697c86';
      panel(ctx,x,y,w,h,paint,2,'#b8bab1');
      if(kind==='hangar'){
        for(let i=9;i<w-3;i+=10) panel(ctx,x+i,y+4,1,h-8,'#abc0bb66',0);
        for(let i=8;i<w-14;i+=40) panel(ctx,x+i,y+h-12,Math.min(27,w-i-4),9,'#354551',1,'#9baca8');
      }else if(kind==='container'){
        for(let i=6;i<w-2;i+=5)panel(ctx,x+i,y+4,1,h-8,'#30384555',0);
        panel(ctx,x+6,y+h-9,Math.min(16,w-12),5,'#c7c0a7',1);
      }else{
        for(let j=5;j<h-10;j+=15)for(let i=5;i<w-12;i+=18)panel(ctx,x+i,y+j,13,9,(i+j)%3?'#988871':'#b39d72',1,'#727374');
        panel(ctx,x+1,y+1,w-2,2,'#dca46e',0);
      }
    } else if(kind==='tire'){
      panel(ctx,x,y,w,h,'#353a40',2);
      for(let j=9;j<h;j+=14)for(let i=9;i<w;i+=15){
        disk(ctx,x+i,y+j,6.1,'#25272c');disk(ctx,x+i,y+j,2.4,'#59616a');
      }
    } else if(kind==='market'){
      panel(ctx,x,y,w,h,'#635a59',2);
      for(let j=6;j<h-10;j+=25){
        stripes(ctx,x+4,y+j,w-8,16,index%2?'#b58272':'#6d9090','#d3c4a0');
        panel(ctx,x+w*.30,y+j+16,w*.40,4,'#423b41',1);
      }
    } else if (kind === 'car') {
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
    } else if (kind === 'garden' || kind === 'island') {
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
    const [base, edge, surface] = COLORS[level.theme];
    panel(ctx, x, y, w, h, base, 8, edge);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.clip();
    for (let i = 0; i < 440; i++) {
      const sx = x + (i * 67 + 17 * number) % (w - 6) + 3;
      const sy = y + (i * 43 + 29 * number) % (h - 6) + 3;
      ctx.fillStyle = i % 3 ? '#e5ece82b' : '#14233840'; ctx.fillRect(sx, sy, 0.75 + i % 4 * 0.55, 0.65 + i % 3 * 0.4);
    }
    if(surface==='tiles'||surface==='concrete'){
      const gap=surface==='tiles'?21:82;
      ctx.strokeStyle=surface==='tiles'?'#342f3d37':'#202f424c';
      ctx.lineWidth=1;ctx.beginPath();
      for(let yy=y+gap*.5;yy<y+h;yy+=gap){ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);}
      for(let xx=x+gap*.4;xx<x+w;xx+=gap){ctx.moveTo(xx,y);ctx.lineTo(xx,y+h);}
      ctx.stroke();
    }
    if(surface==='circuit'||surface==='apron'){
      ctx.strokeStyle=surface==='circuit'?'#c9ccc298':'#e2bb67';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(x+14,y+105);ctx.lineTo(x+w-14,y+105);ctx.stroke();
      if(surface==='circuit'){
        for(let i=0;i<8;i++)for(let j=0;j<2;j++) {
          ctx.fillStyle=(i+j)%2?'#e4dfc8':'#30353a';ctx.fillRect(x+48+j*8,y+62+i*8,8,8);
        }
      }else for(let i=0;i<5;i++)label(ctx,['A1','B2','C3','D4','E5'][i],x+75+i*136,y+163,14,'#dcbb79');
    }
    if(level.theme==='rail'){
      for(const row of [y+126,y+150]){
        for(let i=13;i<w-8;i+=14)panel(ctx,x+i,row-7,4,14,'#73706d',0);
        panel(ctx,x,row-4,w,1.4,'#b4b8b2',0);panel(ctx,x,row+4,w,1.4,'#b4b8b2',0);
      }
    }
    if(level.theme==='station'||level.theme==='hospital'||level.theme==='hotel'){
      const cx=level.theme==='station'?555:level.theme==='hospital'?535:315;
      for(let i=0;i<7;i++)panel(ctx,cx+i*6,y+44,2.8,27,'#d7dbc68a',0);
    }
    ctx.strokeStyle = '#e4dbc76c'; ctx.lineWidth = 1.6; ctx.setLineDash([12, 10]);
    ctx.strokeRect(x + 8, y + 8, w - 16, h - 16); ctx.setLineDash([]);
    if (lightsAt(level.theme)) {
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

  return { floor, vehicle, bay, lightsAt };
})();
