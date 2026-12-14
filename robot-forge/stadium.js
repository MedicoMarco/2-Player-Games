import * as T from './vendor/three.module.min.js';
import { DURATION } from './arena.js';

// A single static print for the entire court, including the league crest.
function courtPrint(root, config, color) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  const ink = canvas.getContext('2d');
  ink.translate(512, 512);
  ink.fillStyle = ink.strokeStyle = color;
  ink.textAlign = 'center';
  ink.lineWidth = 5;
  // Print lane markings into one texture, including the low quality preset.
  const wash=ink.createRadialGradient(0,0,105,0,0,605);
  wash.addColorStop(0,color+'15');wash.addColorStop(.58,'#060f2409');wash.addColorStop(1,color+'55');
  ink.fillStyle=wash;ink.fillRect(-512,-512,1024,1024);
  ink.fillStyle=ink.strokeStyle=color;
  for(let i=0;i<4;i++){
    ink.save();ink.rotate(i*Math.PI/2);
    ink.globalAlpha=.72;
    ink.lineWidth=2;
    ink.beginPath();ink.moveTo(-443,-490);ink.lineTo(443,-490);ink.lineTo(490,-443);ink.stroke();
    for(let n=-18;n<=18;n++){
      ink.globalAlpha=n%4===0?.85:.36;
      ink.fillRect(n*24-2,-484,4,n%4===0?18:8);
    }
    for(const dir of [-1,1]){
      ink.save();ink.scale(dir,1);
      ink.globalAlpha=.45;
      for(let j=0;j<6;j++){
        ink.beginPath();ink.moveTo(132+17*j,-12);ink.lineTo(144+17*j,0);ink.lineTo(132+17*j,12);ink.stroke();
      }
      ink.restore();
    }
    ink.restore();
  }
  for(let i=0;i<48;i++){
    ink.rotate(Math.PI/24);
    ink.globalAlpha=i%4===0?.96:.44;
    ink.fillRect(-2,120,4,i%4===0?14:6);
  }
  ink.globalAlpha=1;
  ink.lineWidth=5;
  const sides = { dock: 6, greenway: 8, prism: 3, skyline: 4, summit: 5 }[config.id] || 6;
  for (let i = 0; i < 2; i++) {
    ink.rotate(Math.PI);
    ink.globalAlpha = .63;
    ink.font = 'italic 900 46px Arial';
    ink.fillText(config.name.toUpperCase(), 0, -395);
    for (const dir of [-1,1]) {
      ink.save();
      ink.scale(dir, 1);
      ink.beginPath();
      ink.moveTo(187, -410);
      ink.lineTo(365, -410);
      ink.lineTo(451, -324);
      ink.lineTo(451, -22);
      ink.stroke();
      ink.globalAlpha = .24;
      for (let n = 0; n < sides; n++) ink.fillRect(400, -55 - n * 32, 38, 17);
      ink.restore();
    }
  }
  ink.globalAlpha = .75;
  ink.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = i * 2 * Math.PI / sides;
    ink.lineTo(104 * Math.sin(angle), -104 * Math.cos(angle));
  }
  ink.closePath();
  ink.stroke();
  ink.rotate(Math.PI);
  ink.font = 'italic 900 70px Arial';
  ink.fillText(config.emblem||'RF', 0, 23, 80);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const paint = new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false });
  const shape = new T.PlaneGeometry(28, 28);
  const print = new T.Mesh(shape, paint);
  print.rotation.x = -Math.PI / 2;
  print.position.y = .012;
  root.add(print);
  return [texture, paint, shape];
}

export function stadium(perimeter, config, box) {
  const panel = document.createElement('canvas');
  panel.width = 1024;
  panel.height = 192;
  const ctx = panel.getContext('2d');
  const map = new T.CanvasTexture(panel);
  map.colorSpace = T.SRGBColorSpace;
  const display = new T.MeshBasicMaterial({ map, fog: false, toneMapped: false });
  const screen = new T.PlaneGeometry(10.24, 1.92);
  const crowdShape = new T.SphereGeometry(1, 7, 5);
  const fabric = new T.MeshStandardMaterial({ roughness: .95 });
  const lamps = new T.MeshBasicMaterial({ color: 0xe7fbff, fog: false });
  const bulb = new T.BoxGeometry(.27, .19, .09);
  const batches = [], sections = [], spots = [];
  const accent = '#' + config.accent.toString(16).padStart(6, '0');
  batches.push(...courtPrint(perimeter, config, accent));
  const matrix = new T.Object3D();
  const stands = [];
  for (let side = 0; side < 4; side++) {
    const stand = new T.Group();
    stands.push(stand);
    stand.rotation.y = side * Math.PI / 2;
    perimeter.add(stand);
    const crowd = new T.InstancedMesh(crowdShape, fabric, 900);
    const bulbs = new T.InstancedMesh(bulb, lamps, 60);
    const rows = [0];
    sections.push({ crowd, bulbs, rows });
    batches.push(crowd, bulbs);
    stand.add(crowd, bulbs);
    let count = 0;
    const person = (x,y,z,w,h,d,color,angle = 0) => {
      matrix.position.set(x,y,z);
      matrix.rotation.set(0,0,angle);
      matrix.scale.set(w,h,d);
      matrix.updateMatrix();
      crowd.setMatrixAt(count, matrix.matrix);
      crowd.setColorAt(count++, new T.Color(color));
    };
    const colors = [0x193043, 0x206bae, 0x742f37, 0xa64628, 0x416372, 0x222334, 0x806336];
    for (let row = 0; row < 3; row++) {
      for (let col = -23; col <= 23; col++) {
        if (Math.abs(col) === 10) continue;
        const x = col * .55, y = 1.68 + row * .62 + Math.random() * .15, z = -15.1 - row * 1.05;
        const shirt = colors[Math.floor(Math.random() * colors.length)];
        person(x,y,z,.237,.37,.17,shirt);
        person(x,y + .42,z,.131,.165,.14,[0x986952,0x765049,0xb88869,0x533b36][(col+row+27)%4]);
        if (Math.random() < .32) for (const dir of [-1,1]) person(x + dir*.23,y+.31,z,.053,.29,.06,shirt,-dir*.29);
      }
      rows.push(count);
    }
    crowd.count = count;
    crowd.computeBoundingSphere();
    const board = new T.Mesh(screen, display);
    board.position.set(0, 3.68, -14.82);
    stand.add(board);
    box(stand,10.6,2.2,.26,0,3.68,-15,0x101821);
    for (const dir of [-1,1]) {
      box(stand,7.9,.12,.14,dir*9.34,4.35,-16.9,dir < 0 ? 0xf23722 : 0x218bfb,'glow');
      box(stand,3.95,.85,.35,dir*8.15,4.95,-15.8,0x0b121d);
      for (let i=0;i<30;i++) {
        bulbs.setMatrixAt((dir+1)*15+i, new T.Matrix4().makeTranslation(dir*8.15 + (i%10-4.5)*.37,4.95+(Math.floor(i/10)-1)*.26,-15.59));
      }
    }
  }
  // Two real lights shared across all four stands.
  for (const dir of [-1,1]) {
    const light = new T.SpotLight(dir === 1 ? config.accent : config.light, 390, 32, .51, .65);
    light.position.set(dir*7,8,-dir*6);
    light.target.position.set(dir*2,0,dir*3);
    perimeter.add(light,light.target);
    spots.push(light);
  }
  function setQuality(profile) {
    for (const { crowd, bulbs, rows } of sections) {
      crowd.count = rows[profile.crowdRows];
      crowd.visible = crowd.count > 0;
      bulbs.visible = profile.spotlights;
    }
    for (const light of spots) light.visible = profile.spotlights;
  }
  let previous = '';
  function update(session, camera, reducedMotion) {
    for(const [i,light] of spots.entries()){
      if(!light.visible)continue;
      const t=reducedMotion?0:session.elapsed*.61+i*Math.PI;
      light.target.position.set(Math.sin(t)*5,0,Math.cos(t)*4);
      light.target.updateMatrixWorld();
    }
    for (const stand of stands) {
      const local = stand.worldToLocal(camera.position.clone());
      stand.visible = local.z > -14.25;
    }
    const seconds = Math.max(0, Math.ceil(DURATION-session.elapsed));
    const time = Math.floor(seconds/60) + ':' + String(seconds%60).padStart(2,'0');
    const teams = session.ffa ? session.robots.slice().sort((a,b) => b.points-a.points).slice(0,2)
      : session.coop ? [session.player, session.opponent] : session.robots;
    const scores = teams.map((bot,i) => Math.round(bot.points + (session.coop && !i ? session.teammate.points : 0)));
    const key = [time,...scores,...teams.map(bot => bot.index)].join('/');
    if (previous === key) return;
    previous = key;
    ctx.fillStyle = '#09111d';
    ctx.fillRect(0,0,1024,192);
    ctx.textAlign = 'center';
    teams.forEach((bot,i) => {
      const x = 197 + i*630;
      ctx.fillStyle = i ? '#1477e4' : '#dc3826';
      ctx.fillRect(x-197,0,394,192);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 53px Arial';
      const name = (session.cup ? '#' + (bot.slot + 1) + ' ' : '') + bot.name;
      ctx.fillText(session.coop && !i ? 'TEAM' : name.toUpperCase(),x,64,370);
      ctx.font = 'italic 900 117px Arial';
      ctx.fillText(String(scores[i]),x,171,365);
    });
    ctx.fillStyle = config.emblem ? accent : '#ffcb74';
    ctx.font = 'bold 33px Arial';
    ctx.fillText(session.ffa ? 'TOP 2' : config.name.toUpperCase(),512,52,216);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 87px Arial';
    ctx.fillText(time,512,147,217);
    map.needsUpdate = true;
  }
  return { update, setQuality, dispose() {
    for (const item of [...batches, crowdShape, fabric, lamps, bulb, display, screen, map]) item.dispose();
  } };
}
