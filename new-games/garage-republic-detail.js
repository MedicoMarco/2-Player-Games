(function(root){
  'use strict';
  const M=root.GarageRepublicModel;
  const cache=new Map();
  const tau=Math.PI*2;
  const hash=(x,y,n=0)=>{const a=Math.imul(x+18799,73856093)^Math.imul(y+17851,19349663)^Math.imul(47+n,83492791);return ((a^(a>>>13))>>>8)%65536/65535;};

  function texture(kind) {
    if(cache.has(kind))return cache.get(kind);
    const canvas=document.createElement('canvas');
    const size=kind==='wood'?160:256;
    canvas.width=size;canvas.height=size;
    const c=canvas.getContext('2d'),image=c.createImageData(size,size);
    const rough=kind==='asphalt'?1.45:kind==='concrete'?1.1:.82;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const n=(y*size+x)*4;
      const blob=(hash(x>>4,y>>4,3)-.5)*12+(hash(x>>2,y>>2,9)-.5)*17;
      const scratch=kind==='steel'?Math.sin(y*.73+(x>>4)*.11)*8:
        kind==='wood'?Math.cos(y*.60+(x>>4)*.24)*17:0;
      const value=blob+(hash(x,y,17)-.5)*65*rough+scratch;
      image.data[n]=value>0?226:10;image.data[n+1]=value>0?225:14;image.data[n+2]=value>0?205:17;
      image.data[n+3]=Math.min(83,Math.abs(value))*1.28;
    }
    c.putImageData(image,0,0);
    cache.set(kind,canvas);return canvas;
  }

  function grain(c,kind,x,y,w,h,opacity=.53) {
    c.save();c.globalAlpha*=opacity;c.fillStyle=c.createPattern(texture(kind),'repeat');c.fillRect(x,y,w,h);c.restore();
  }

  function gradient(c,x1,y1,x2,y2,stops){
    const g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach(([p,color])=>g.addColorStop(p,color));return g;
  }
  function round(c,x,y,w,h,r,fill,edge){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
    if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke();}
  }
  function oval(c,x,y,rx,ry,fill){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fillStyle=fill;c.fill();
  }
  function line(c,x,y,nx,ny,w,color){
    c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  function path(c,points,fill){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();
  }

  function fastener(c,x,y,r,fresh=true,turn=0){
    c.save();c.translate(x,y);c.rotate(turn);
    const color=fresh?'#cad7cf':'#867e70';
    oval(c,1.3,1.8,r*1.35,r*1.35,'#0c1618');
    oval(c,0,0,r*1.18,r*1.18,gradient(c,-r,-r,r,r,[[0,color],[.4,'#596062'],[.7,'#242f34'],[1,'#a2aca5']]));
    path(c,Array.from({length:6},(_,i)=>[Math.cos(tau*i/6)*r,Math.sin(tau*i/6)*r]),
      gradient(c,-r,-r,r,r,[[0,fresh?'#e4f2e7':'#aa9b85'],[.44,color],[.74,'#687578'],[1,'#b3c1b6']]));
    c.beginPath();c.moveTo(-r*.31,0);c.lineTo(r*.31,0);c.moveTo(0,-r*.31);c.lineTo(0,r*.31);
    c.strokeStyle='#263032';c.lineWidth=Math.max(.8,r*.12);c.stroke();
    c.restore();
  }

  function avatar(c,configuration,x,y,scale,walk=0) {
    const f=M.avatarOf(configuration);
    const skin=M.AVATAR.skin[f.s], hair=M.AVATAR.hair[f.h], suit=M.AVATAR.suit[f.o];
    c.save();c.translate(x,y);c.scale(scale,scale);
    oval(c,0,3,28,8,'#0d151978');
    const swing=Math.sin(walk)*7;
    for(const side of [-1,1]){
      const ax=side*12,sx=ax+side*swing;
      path(c,[[ax-8,-67],[ax+8,-67],[sx+8,-11],[sx+1,-4],[sx-8,-11]],gradient(c,ax-12,-68,ax+12,-10,[[0,'#2c3b43'],[.46,suit],[1,'#1b2b30']]));
      round(c,sx-9,-14,18,12,4,'#22282b','#78827b');
      line(c,sx-7,-3,sx+8,-3,1.7,'#8e9890');
    }
    path(c,[[-25,-132],[-37,-124],[-36,-106],[-29,-81],[-21,-75],[-17,-64],[18,-64],[23,-78],[31,-82],[38,-109],[36,-124],[25,-132]],
      gradient(c,-35,-130,37,-72,[[0,'#9baba1'],[.11,suit],[.59,suit],[1,'#24363b']]));
    line(c,0,-135,0,-70,2,'#bbc7b38f');
    line(c,-21,-112,-6,-112,2,'#d7c58c');
    line(c,8,-112,21,-112,1.7,'#c8d6cc');
    for(const side of [-1,1]){
      oval(c,side*(30+swing*.43),-77,5.6,8,skin);
      line(c,side*27,-124,side*32,-93,2.1,'#c2d0ba67');
      line(c,side*17,-66,side*19,-24,1.2,'#d2d3b24e');
    }
    round(c,-9,-147,18,18,5,skin,'#343031');
    const face=gradient(c,-18,-176,17,-135,[[0,skin],[.45,skin],[1,'#705747']]);
    oval(c,0,-153,17,20,face);
    if(f.a===3){
      oval(c,0,-156,20,23,gradient(c,-16,-175,19,-138,[[0,'#e1eade'],[.45,'#9ca8a3'],[1,'#3f4b51']]));
      round(c,-18,-165,37,15,4,gradient(c,-14,-166,16,-151,[[0,'#7faaa9'],[.33,'#253c45'],[1,'#152126']]),'#c6dad2');
      line(c,-17,-141,16,-142,2,'#ad8b65');
    }else{
      if(f.a===1){
        for(let i=0;i<10;i++)oval(c,-14+i*3.1,-168-Math.sin(i*.32)*7,5.0,6.6,hair);
      }else if(f.a===2){
        path(c,[[-18,-162],[-14,-174],[-5,-178],[12,-176],[18,-168],[18,-161],[6,-169],[-4,-171],[-14,-163]],hair);
      }else{
        path(c,[[-18,-158],[-17,-171],[-9,-177],[8,-177],[17,-170],[18,-160],[10,-165],[-12,-164]],hair);
      }
      for(const side of [-1,1])line(c,side*6-2,-155,side*6+2,-155,1.7,'#212e2e');
      line(c,-4,-143,4,-144,1.2,'#754e47');
    }
    c.restore();
  }

  root.GarageRepublicDetail={hash,grain,fastener,avatar};
})(globalThis);
