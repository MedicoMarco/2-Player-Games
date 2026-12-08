(function(root){
  'use strict';
  const A=root.GarageRepublicArt,D=root.GarageRepublicDetail;
  const {rect,poly,round,line,ellipse,gradient,radial,lettering}=A;
  const cache=new Map();
  const tau=Math.PI*2;
  const random=(i,s=0)=>D.hash(i,s,19);
  const mixes=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t);
  const rgba=(r,g,b,a)=>'rgba('+[Math.round(r),Math.round(g),Math.round(b),a].join(',')+')';
  function make(w,h){
    const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
    return [sheet,sheet.getContext('2d')];
  }

  function trees(kind,form){
    const key='tree:'+kind+':'+form;
    if(cache.has(key))return cache.get(key);
    const [sheet,c]=make(160,238);
    const isFir=kind==='fir';
    const bark=gradient(c,65,56,94,191,[[0,'#72745c'],[.46,'#555545'],[.81,'#363e34'],[1,'#263131']]);
    poly(c,[[69,232],[75,119],[76,54],[80,40],[84,112],[89,218],[86,233]],bark);
    for(let i=0;i<17;i++){
      const side=i%2?1:-1,y=45+i*9,j=.23+(i%6)*.1;
      const x=82+side*(isFir?12+i*2.7:25+i*1.95);
      line(c,80,y+16,x,y+j*13,'#3b463c',Math.max(1,2.4+i*.084));
    }
    const leaves=isFir?[[40,66,55],[59,85,66],[95,114,80]]:[[55,72,48],[76,98,57],[139,155,89]];
    for(let i=0;i<238;i++){
      const n=random(i*3+form,5),t=random(i+19*form,8);
      const y=isFir?31+t*166:32+t*143;
      const band=isFir?Math.min(68,5+t*69):60*Math.sin((.12+t*.86)*Math.PI)**.65;
      const x=81+(n-.5)*band*1.95;
      const size=(isFir?3.5:6.3)+random(i,17)*13.7;
      const shade=random(i,11)*.68+n*.1;
      const rgb=mixes(leaves[shade>.66?1:0],leaves[2],shade*.75);
      if(isFir){
        poly(c,[[x-size,y+size*.51],[x-size*.62,y-size*.17],[x,y-size*.54],[x+size*.77,y+size*.07],[x+size,y+size*.51]],rgba(...rgb,.87));
      }else ellipse(c,x,y,size,size*.67,rgba(...rgb,.92));
      if(i%4===0)line(c,x-size*.39,y-size*.25,x+size*.28,y-size*.27,'#ccd3a326',.95);
    }
    cache.set(key,sheet);return sheet;
  }

  function boulders(form,type){
    const key='stone:'+form+':'+type;
    if(cache.has(key))return cache.get(key);
    const [sheet,c]=make(195,126);
    const y=108;
    const shade=type===1?['#a79c86','#6a746b','#434d46']:['#8d8a76','#655f52','#444635'];
    ellipse(c,100,y,87,13,'#161d1ba3');
    poly(c,[[15,y-4],[20,83],[35,54],[73,35],[96,23],[150,40],[172,68],[181,104],[159,y+4],[53,y+6]],
      gradient(c,32,28,158,121,[[0,shade[0]],[.44,shade[1]],[1,shade[2]]]));
    poly(c,[[56,55],[95,23],[121,37],[128,54],[115,68],[59,73],[38,88],[22,92]],shade[0]+'81');
    poly(c,[[95,24],[116,39],[141,59],[159,78],[179,103],[159,110],[140,96],[128,67]],shade[2]+'7a');
    for(let i=0;i<140;i++){
      const x=26+random(i,form)*141,yy=38+random(i,8+form)*70;
      if(yy<Math.abs(x-95)*.41+22)continue;
      line(c,x,yy,x+4+random(i,5)*11,yy-.6,1+random(i,2),i%4?'#383e3590':'#c6c09d50');
    }
    cache.set(key,sheet);return sheet;
  }

  function skyOverlay(c,scene,horizon,yaw){
    const key='sky:'+scene;
    if(!cache.has(key)){
      const [sheet,g]=make(1280,260);
      const night=scene===4,harbor=scene===0;
      const colors=night?['#101929','#263a58','#677b93','#b2a1a1']:
        harbor?['#426780','#678997','#b7b3a5','#edbea2']:['#3271a0','#6599bb','#b0c1cb','#f1dcc7'];
      rect(g,0,0,1280,260,gradient(g,0,0,0,260,[[0,colors[0]],[.48,colors[1]],[.8,colors[2]],[1,colors[3]]]));
      for(let i=0;i<27;i++){
        const span=72+random(i,5)*195,x=random(i,27+scene)*1320-18,y=19+random(i,44)*154;
        const height=7+random(i,8)*14;
        for(let l=0;l<15;l++){
          const xc=x+(l-7)*span*.075,yc=y+Math.sin(l*.55+i)*height*.2, rr=height*(.35+random(i+l,7)*.7);
          const glow=radial(g,xc,yc,span*.47,night?'#bdbbc724':harbor?'#e7d9c639':'#f3eddf4e','#ece9df00');
          ellipse(g,xc,yc,span*(.21+random(l,3)*.17),rr,glow);
        }
      }
      const sx=scene===4?1045:1010,sy=scene===4?65:116;
      ellipse(g,sx,sy,140,109,radial(g,sx,sy,120,night?'#e8ebd65a':'#ffe6b369','#fff3c000'));
      ellipse(g,sx,sy,night?13:19,night?13:19,night?'#ece7d7':'#fff0c8');
      if(night)for(let i=0;i<86;i++){
        const x=random(i,82)*1280,y=random(i,89)*158;
        ellipse(g,x,y,.25+random(i,9)*.81,.25+random(i,9)*.81,i%3?'#d0e4eb55':'#f0ebddae');
      }
      D.grain(g,'concrete',0,0,1280,260,.14);
      cache.set(key,sheet);
    }
    const shift=Math.sin(yaw)*83;
    c.drawImage(cache.get(key),-152+shift,horizon-239,1260,272);
  }

  function ridge(c,scene,horizon,yaw){
    const key='ridge:'+scene;
    if(!cache.has(key)){
      const [sheet,g]=make(1280,143);
      const mountain=scene===1||scene===2;
      for(let row=0;row<4;row++){
        const depth=row/4,y=105+row*6,amp=(mountain?74:34)-row*1.8,points=[[0,143]];
        for(let x=0;x<=1280;x+=5){
          const a=Math.sin(x*.006+row*1.6)*.61+Math.sin(x*.017+row*.9)*.22+Math.cos(x*.033+row)*.11+Math.sin(x*.066)*.05;
          points.push([x,y-amp*Math.pow(Math.abs(a),.78)]);
        }
        points.push([1280,143]);
        const color=scene===4?mixes([111,126,150],[53,67,84],depth):mixes([148,174,181],[64,89,82],depth);
        poly(g,points,rgba(...color,1));
        if(mountain){
          for(let x=18;x<1280;x+=8){
            const yx=points[Math.min(points.length-2,Math.round(x/5)+1)][1];
            const dark='rgba(25,46,49,'+(.025+depth*.09)+')';
            const a=(random(x,row)-.5)*7;
            poly(g,[[x,yx+2],[x+7,yx+9],[x+28+a,yx+40],[x+12,yx+23]],dark);
          }
        }
      }
      if(scene===0||scene===3||scene===4)for(let i=0;i<39;i++){
        const x=i*34,h=15+random(i,32)*31,y=142-h;
        const tone=scene===4?'#3b4558':'#536873';
        rect(g,x,y,23+random(i,13)*27,h,tone);
        for(let j=0;j<5;j++)for(let q=0;q<3;q++){
          const xx=x+5+j*5.2,yy=y+5+q*7;
          if(random(i*19+j,q)>.39)rect(g,xx,yy,2.6,3.8,scene===4?'#cab08479':'#d7cdb46e');
        }
        if(scene===0&&i%7===1){
          line(g,x+21,y+12,x+21,y-38,'#4e646a',3);
          line(g,x-26,y-28,x+87,y-38,'#586b73',2.2);
          line(g,x+61,y-36,x+61,y-12,'#637471',1);
        }
      }
      cache.set(key,sheet);
    }
    const shift=Math.sin(yaw)*98;
    c.drawImage(cache.get(key),-156+shift,horizon-105,1280,143);
  }

  function landscape(c,p,scene,n,side){
    if(p.z<=2.4||p.s<1.6||p.x<-450||p.x>1410)return false;
    if(scene===0||scene>=3)return false;
    const fir=scene===2||n%4!==1;
    const grow=(scene===2?5.8:4.7)+random(n,8)*(scene===2?5.2:3.0);
    const file=trees(fir?'fir':'oak',Math.abs(n)%4);
    c.drawImage(file,p.x-grow*p.s*.337,p.y-grow*p.s,grow*p.s*.674,grow*p.s);
    if(n%3!==0){
      const size=p.s*(1.9+random(n,5)*2.1);
      const rock=boulders(Math.abs(n)%3,scene);
      c.drawImage(rock,p.x+side*size*.48-size*.5,p.y-size*.59,size,size*.646);
    }
    return true;
  }

  function grandstand(c,p,scene,n,side){
    if(p.z<6||p.s<2.8||p.x<-550||p.x>1510)return false;
    const s=p.s, w=s*(12+random(n,3)*12),h=s*5.6,x=side>0?p.x+s:p.x-w-s, y=p.y;
    poly(c,[[x-side*s*.25,y],[x+w,y],[x+w+s*.6,y-h*.78],[x+s*.6,y-h]],'#384851');
    const metal=scene===4?'#708095':'#a2afb0';
    for(let j=0;j<5;j++){
      const y1=y-h*.11-j*h*.156;
      poly(c,[[x+s*.38,y1],[x+w-s*.14,y1+h*.081],[x+w-s*.05,y1+h*.14],[x+s*.34,y1+h*.067]],j%2?'#958778':'#819495');
      for(let i=0;i<26;i++){
        if(random(i+n*11,j)<.24)continue;
        const pos=x+w*(.035+i*.034),sz=Mclamp(s*.17,.8,4.1);
        rect(c,pos,y1-1.6*sz+i*h*.081/26,sz,sz*1.6,['#283b4b','#512f2d','#c5c6b7','#875a3f'][i%4]);
      }
    }
    poly(c,[[x-s*.62,y-h],[x+s*.79,y-h*1.23],[x+w+s*1.54,y-h*1.02],[x+w+s*.28,y-h*.86]],metal);
    line(c,x-s*.62,y-h,x+w+s*.28,y-h*.86,'#34414e',Math.max(1,s*.14));
    for(let j=0;j<6;j++){
      const xx=x+w*j/5;
      line(c,xx,y,xx+s*.19,y-h*(1-.14*j/5),'#3f5058',Math.max(.7,s*.08));
    }
    if(scene===4){
      const lampY=y-h*1.52;
      line(c,x+w*.75,y-h,x+w*.75,lampY,'#687d88',Math.max(.9,s*.14));
      round(c,x+w*.68,lampY-s*.16,w*.15,s*.38,s*.13,'#d7e5df');
      ellipse(c,x+w*.75,lampY,w*.24,s*1.34,radial(c,x+w*.75,lampY,w*.22,'#fff2c56f','#fff2c500'));
    }
    return true;
  }
  const Mclamp=(n,a,b)=>Math.max(a,Math.min(n,b));

  function ground(t) {
    const scene=t.track.scene;
    return [
      ['#606463','#656461','#767267'],['#596d48','#526343','#717d54'],['#4d6042','#4b5a40','#807761'],
      ['#627c52','#5b7550','#81806c'],['#374a4b','#354548','#5e6267']
    ][scene];
  }
  // Cached scenery sprites: project in world space, not screen space.
  function prop(kind,form){
    const key='prop:'+kind+':'+form;if(cache.has(key))return cache.get(key);
    const [sheet,c]=make(300,240);
    const steel='#83969a',dark='#33464b',gold='#e6bb75';
    if(kind==='crane'){
      const x=75+form*12;rect(c,x,40,19,185,dark);rect(c,x-4,38,27,6,steel);
      for(let y=50;y<212;y+=17){line(c,x,y,x+19,y+17,steel,2);line(c,x+19,y,x,y+17,steel,2);}
      poly(c,[[x-60,48],[x+194,24],[x+194,37],[x-60,61]],'#bd8553');
      for(let i=0;i<13;i++)line(c,x-57+i*18,48-i*1.6,x-39+i*18,59-i*1.6,dark,2);
      line(c,x+137,32,x+137,122,'#29363e',2);line(c,x+137,122,x+145,130,'#e6b665',4);
      rect(c,x-50,53,35,18,'#738e95');rect(c,x-46,56,22,10,'#b3c5c6');
      rect(c,x-13,215,48,13,dark);
    }else if(kind==='containers'){
      for(let i=0;i<5;i++){const col=['#9c533e','#4c7887','#c2a15c','#657b66','#a66e46'][(i+form)%5],x=12+(i%3)*91,y= i<3?142:82;
        round(c,x,y,86,59,3,col,'#293d43');for(let j=0;j<13;j++)line(c,x+5+j*6,y+4,x+5+j*6,y+55,'#26383b55',2);
        line(c,x,y+6,x+86,y+6,'#e0d9b670',2);rect(c,x+58,y+17,20,4,'#e4e6cc');}
    }else if(kind==='chalet'){
      const wall=['#d9c5a1','#c4b598','#d0b38b'][form%3];rect(c,46,99,205,127,wall);
      poly(c,[[25,112],[143,29],[276,111],[258,121],[143,48],[41,126]],'#735647');
      for(let y=60;y<110;y+=8)line(c,143-(y-30)*1.25,y,143+(y-30)*1.45,y,'#b2957b55',2);
      for(let i=0;i<4;i++){const x=62+i*45;round(c,x,124,30,44,2,'#345260','#725747');line(c,x+15,125,x+15,167,'#e3ceaa',2);}
      rect(c,124,179,38,47,'#664c3d');rect(c,42,171,210,7,'#6d503f');for(let x=45;x<253;x+=14)line(c,x,172,x,190,'#745543',3);
      rect(c,205,55,18,37,'#857567');
    }else if(kind==='cliff'){
      const colors=['#d6a475','#b77a4e','#8d583d','#69432f'];
      const pts=[[10,227],[20,112],[43,82],[66,28],[123,18],[164,52],[204,46],[240,102],[274,143],[288,227]];
      poly(c,pts,gradient(c,20,35,275,227,[[0,colors[0]],[.44,colors[1]],[1,colors[3]]]));
      for(let i=0;i<13;i++){const y=55+i*13,x=42+Math.max(0,100-y)*.5;poly(c,[[x,y],[253,y+7],[273,y+13],[x-9,y+8]],colors[i%3]+'b0');}
      poly(c,[[123,18],[164,52],[176,154],[200,227],[145,227],[124,104]],'#714b3877');
      for(let i=0;i<40;i++){const x=40+random(i,form)*220,y=105+random(i,form+5)*116;line(c,x,y,x+8,y+random(i,8)*4,'#e1b78c70',1.5);}
    }else if(kind==='palm'){
      const x=144+form*9;poly(c,[[x-10,230],[x+9,230],[x-2,82],[x-14,79]],'#917653');
      for(let y=92;y<226;y+=10)line(c,x-9,y,x+7,y-3,'#574d40',2);
      for(let i=0;i<11;i++){const a=i/11*tau,dx=Math.cos(a)*110,dy=Math.sin(a)*58;
        poly(c,[[x-7,83],[x+dx*.53,83+dy*.70-15],[x+dx,83+dy],[x+dx*.62,83+dy*.75+11]],i%2?'#497c53':'#6b9258');
        line(c,x-7,83,x+dx,83+dy,'#a7ac6a',1.5);}
    }else if(kind==='tower'||kind==='pit'){
      const tower=kind==='tower',height=tower?180+form*9:94,x=tower?62:9,w=tower?172:280,y=227-height;
      rect(c,x,y,w,height,gradient(c,x,y,x+w,y+height,[[0,'#506c7a'],[.5,'#2d434f'],[1,'#1c303e']]));
      poly(c,[[x+w,y],[x+w+18,y-12],[x+w+18,216],[x+w,227]],'#172c38');
      poly(c,[[x,y],[x+18,y-12],[x+w+18,y-12],[x+w,y]],'#81929b');
      const cols=tower?7:12,rows=tower?12:4;
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const xx=x+7+i*(w-14)/cols,yy=y+8+j*(height-16)/rows;
        rect(c,xx,yy,(w-14)/cols-5,Math.min(9,(height-16)/rows-4),random(i*13+j,form)>.35?'#e1c793':'#487180');}
      rect(c,x+5,213,w-10,13,'#172831');if(!tower)lettering(c,'RACE CONTROL',x+w*.5,y+height*.48,13,'#eae2ca',800,'center');
    }else if(kind==='sign'){
      rect(c,141,100,12,126,'#6a7d80');round(c,28,40,244,77,6,'#253f4c','#8ca3a9');
      rect(c,36,49,228,7,'#d3a45d');lettering(c,['GARAGE GP','RACE WEEKEND','MOTORSPORT'][form%3],150,90,20,'#ede5d0',800,'center');
    }
    cache.set(key,sheet);return sheet;
  }
  function landmark(c,p,theme,n,side){
    if(p.z<3||p.s<1.6||p.x<-650||p.x>1610)return false;
    const i=Math.abs(n),form=i%3;let kind,size;
    if(theme==='port'){kind=i%4===0?'crane':i%3===1?'containers':null;size=kind==='crane'?15:6;}
    if(theme==='alpine'&&i%5===1){kind='chalet';size=6.5;}
    if(theme==='forest'&&i%7===1){kind='cliff';size=8;}
    if(theme==='coast'){kind=side===1?null:(i%4===0?'chalet':'palm');size=kind==='palm'?8:6;}
    if(theme==='desert'){kind=i%3===0?'cliff':i%4===0?'sign':null;size=kind==='cliff'?11:3.5;}
    if(theme==='city'){kind=i%3===1?'sign':'tower';size=kind==='tower'?16+form*4:4;}
    if(theme==='night'||theme==='circuit'){kind=i%7===2?'pit':i%8===0?'sign':null;size=kind==='pit'?7:4;}
    if(!kind)return theme==='desert'||theme==='coast'&&side===1;
    const h=size*p.s,w=h*1.25;
    c.drawImage(prop(kind,form),p.x-w*.5,p.y-h,w,h);return true;
  }
  function vergeDetail(c,p,theme,n,side){
    if(p.z<2.8||p.s<2||p.x<-80||p.x>1040)return;
    const v=p.s, i=Math.abs(n);
    if(['port','city','circuit','night','drag'].includes(theme)){
      if(i%3===0){const h=v*.67;round(c,p.x-v*.11,p.y-h,v*.22,h,2,'#d2d3c7');rect(c,p.x-v*.11,p.y-h*.78,v*.22,h*.23,theme==='city'?'#e6b15d':'#a74e42');}
      return;
    }
    if(theme==='desert'){const size=v*(.55+random(i,side)*.55);c.drawImage(boulders(i%3,0),p.x-size*.5,p.y-size*.64,size,size*.64);return;}
    if(theme==='coast'&&side===1)return;
    const tone=theme==='coast'?'#c5bc83':'#9eac72';
    for(let j=0;j<6;j++){const x=p.x+(random(i*7+j,side)-.5)*v*.78,h=v*(.10+random(i,j)*.40);line(c,x,p.y,x+(j-2.5)*v*.045,p.y-h,tone,Math.max(.7,v*.025));}
    if(i%3===0){const size=v*.55;c.drawImage(boulders(i%3,1),p.x-size*.5,p.y-size*.64,size,size*.64);}
  }
  function horizonTheme(c,theme,horizon,yaw){
    if(theme!=='coast'&&theme!=='desert'&&theme!=='city')return;
    if(theme==='coast'){
      rect(c,0,horizon-12,960,26,gradient(c,0,horizon-12,0,horizon+14,[[0,'#8dc1cb'],[1,'#4e8ca4']]));
      for(let i=0;i<7;i++)line(c,0,horizon+i*2,960,horizon+i*2,'#e2e8d92c',1);
      return;
    }
    const key='horizon:'+theme;
    if(!cache.has(key)){const [sheet,g]=make(1280,190);
      if(theme==='desert'){for(let i=0;i<16;i++){const x=i*89,h=50+random(i,4)*92;poly(g,[[x-40,190],[x+3,190-h*.72],[x+18,190-h],[x+62,190-h],[x+88,190-h*.71],[x+129,190]],i%2?'#ad7959':'#bb926f');}}
      else for(let i=0;i<33;i++){const h=38+random(i,15)*136,x=i*42,w=23+random(i,5)*24;rect(g,x,190-h,w,h,i%2?'#344456':'#26394e');for(let j=0;j<5;j++)for(let k=0;k<Math.floor(h/8)-1;k++)if(random(i*91+j,k)>.42)rect(g,x+3+j*w/5,194-h+k*8,2.4,4,'#f1cb856e');if(i%5===0)line(g,x+w*.52,190-h,x+w*.52,170-h,'#a2b9bc',1.5);}
      cache.set(key,sheet);}
    c.drawImage(cache.get(key),-155+Math.sin(yaw)*105,horizon-175,1280,190);
  }
  // Original layered vegetation sprites, cached by species and shape.
  // The world position, height and crown dimensions come from gpVegetation.
  function gpPlant(c,kind,form,x,y,w,h,distance){
    if(w<.5||h<1)return;
    const key='gp-plant:'+kind+':'+form+':'+(distance>250?'far':'near');
    if(!cache.has(key)){
      const far=distance>250,sw=far?64:160,sh=far?96:220;
      const [sheet,g]=make(sw,sh);g.save();g.scale(sw/160,sh/220);
      const fir=kind==='fir',shrub=kind==='shrub',base=shrub?198:215;
      const center=80+(form-3.5)*.8;
      if(!shrub){
        poly(g,[[center-5,base],[center-3,60],[center+2,37],[center+5,base]],gradient(g,center-5,80,center+6,200,[[0,'#938571'],[.46,'#675c4a'],[1,'#3c4034']]));
        for(let j=0;j<(far?5:13);j++){
          const yy=51+j*(137/(far?5:13)),s=j%2?1:-1;
          line(g,center,yy+11,center+s*(fir?11+j*2.7:23+j*1.8),yy-2,'#514c3b',2);
        }
      }
      const cols=fir?['#263f35','#3c5a40','#5b7952','#81946a']:shrub?['#314d31','#536d3b','#7c9457','#a1b171']:['#324b32','#4c703e','#749551','#a2b776'];
      const count=far?52:fir?145:185;
      // Establish opaque silhouette first, then irregular layered branches.
      if(fir){
        for(let j=0;j<8;j++){
          const y=13+j*23,rr=9+j*7.9;
          poly(g,[[center,y-9],[center-rr*.65,y+21],[center-rr,y+33],[center-rr*.5,y+29],[center,y+35],[center+rr*.63,y+29],[center+rr,y+34],[center+rr*.6,y+17]],cols[j%3===0?1:0]);
        }
      }else{
        const cy=shrub?137:100,ry=shrub?64:81;
        for(let j=0;j<12;j++){const a=j*Math.PI/6,rr=shrub?54:48;ellipse(g,center+Math.cos(a)*rr*.63,cy+Math.sin(a)*ry*.54,29+random(j,form)*12,35+random(j,form+4)*11,cols[0]);}
      }
      for(let j=0;j<count;j++){
        const a=random(j+form*101,12),b=random(j+form*37,8),y0=fir?18+b*171:shrub?78+b*122:23+b*150;
        const span=fir?Math.min(71,7+64*b):shrub?70*Math.sin((.12+b*.83)*Math.PI)**.62:65*Math.sin((.07+b*.90)*Math.PI)**.64;
        const xx=center+(a-.5)*span*1.9,rad=(fir?4.7:7.7)+random(j,form+4)*(far?12:10);
        const tone=(a<.45?1:0)+(random(j,4+form)>.44?1:0)+(random(j,9)>.86?1:0);
        const col=cols[Math.min(3,tone)];
        if(fir)poly(g,[[xx-rad,y0+rad*.48],[xx-rad*.56,y0-rad*.08],[xx,y0-rad*.55],[xx+rad*.62,y0+rad*.10],[xx+rad,y0+rad*.47]],col);
        else ellipse(g,xx,y0,rad,rad*.66,col);
        if(!far&&j%5===0)line(g,xx-rad*.24,y0-rad*.3,xx+rad*.22,y0-rad*.28,'#c6d3a33c',.8);
      }
      g.restore();cache.set(key,sheet);
    }
    // Apply distance haze inside the cached transparent sprite, never by
    // laying a translucent rectangle across the scene behind it.
    const fog=Math.round(Math.max(0,Math.min(1,(distance-55)/625))*5);
    let sprite=cache.get(key);
    if(fog>0){
      const tinted=key+':haze:'+fog;
      if(!cache.has(tinted)){
        const [sheet,g]=make(sprite.width,sprite.height);
        g.drawImage(sprite,0,0);
        g.globalCompositeOperation='source-atop';
        g.fillStyle='rgba(184,201,198,'+(1-Math.exp(-1.65*fog/5))*.58+')';
        g.fillRect(0,0,sprite.width,sprite.height);
        g.globalCompositeOperation='source-over';cache.set(tinted,sheet);
      }
      sprite=cache.get(tinted);
    }
    c.drawImage(sprite,x-w*.5,y-h*(kind==='shrub'?1:215/220),w,h);
  }
  // 360 degree, yaw-indexed woodland skyline. No generic city silhouettes.
  function gpHorizon(c,pose){
    const key='gp-eifel-panorama';
    if(!cache.has(key)){
      const width=2048,height=190,[sheet,g]=make(width,height);
      const ridge=(x,row)=>{
        const a=x/width*tau;
        return 119+row*12-(22+row*5)*(.5+.32*Math.sin(a*(3+row)+row*.9)+.14*Math.sin(a*7-row*.7)+.09*Math.cos(a*13+row));
      };
      for(let row=0;row<4;row++){
        const points=[[0,height]];
        for(let x=0;x<=width;x+=4)points.push([x,ridge(x,row)]);
        points.push([width,height]);poly(g,points,['#9db5b5','#7f9b9a','#688c81','#547760'][row]);
        if(row>=2)for(let x=0;x<width;x+=3){
          const yy=ridge(x,row),h=2+random(x,row)*8;
          poly(g,[[x-3,yy+4],[x,yy-h],[x+4,yy+5]],row===3?'#4b6c54':'#608579');
        }
      }
      cache.set(key,sheet);
    }
    const sheet=cache.get(key),full=2048,span=full*(2*Math.atan(480/pose.focal))/tau;
    let start=((pose.yaw/tau*full-span/2)%full+full)%full;
    const top=pose.horizon-127,outH=177;
    const part=Math.min(span,full-start),firstW=960*part/span;
    c.drawImage(sheet,start,0,part,190,0,top,firstW,outH);
    if(part<span)c.drawImage(sheet,0,0,span-part,190,firstW,top,960-firstW,outH);
  }
  root.GarageRepublicScenery={skyOverlay,ridge,landscape,grandstand,ground,landmark,vergeDetail,horizonTheme,gpPlant,gpHorizon};
})(globalThis);
