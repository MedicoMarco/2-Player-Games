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
  root.GarageRepublicScenery={skyOverlay,ridge,landscape,grandstand,ground};
})(globalThis);
