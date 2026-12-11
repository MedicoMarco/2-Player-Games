/* ===== Reaction Rush ===== */
const react=()=>{const s=[0,0];let n=0,ph=0,tm=0,el=0,ff=0,goT=0,aiD=0,aiF=0,pz=0,msg='',lw=-1;
const nr=()=>{ph=0;el=0;tm=rnd(1.8,4);ff=tm*rnd(.3,.6);aiF=DI()==0&&Math.random()<.07?rnd(.4,tm*.8):0;msg='';lw=-1};nr();
const end=(wn,m)=>{s[wn]++;ph=2;pz=1.4;n++;msg=m;lw=wn;snd(wn?400:600,.15);spark(wn?W*.75:W*.25,H/2,wn?R:B,24)};
const press=i=>{if(ph==2)return;const nm=i?n2():n1;if(ph==0)return end(1-i,nm+' war zu früh!');
const ms=Math.round(now()-goT);if(!window.NOFIN&&!ON&&S.cpu===1&&i===0&&ms>0&&ms<100000)window.FriendRanks?.recordBest(S,'fr-react',100000-ms,save);if(!S.cpu||!i){if(!S.rc||ms<S.rc){S.rc=ms;save()}if(ms<250)ach('fast','Reaktion unter 250 ms');if(ms<200)ach('fast200','Reaktion unter 200 ms')}end(i,nm+': '+ms+' ms')};
return{key(k){if(k=='Space')press(0);if(k=='Enter')press(S.cpu?0:1)},click(x,y,h){press(S.cpu?0:h)},
update(dt){if(ph==2){pz-=dt;if(pz<=0){if(n>=10&&s[0]!=s[1])fin(s[0]>s[1]?1:2);else nr()}return}
if(ph==0){el+=dt;if(el>=tm){ph=1;goT=now();aiD=LV([.55,.36,.24])+rnd(0,.12);snd(900,.1)}else if(S.cpu&&aiF&&el>aiF)press(1)}
else if(S.cpu&&(now()-goT)/1000>aiD)press(1)},
draw(){c.fillStyle='#0b1020';c.fillRect(0,0,W,H);[0,1].forEach(i=>{c.fillStyle=(i?R:B)+(lw==i&&ph==2?'77':'22');c.fillRect(i*W/2,0,W/2,H)});
c.strokeStyle='#fff3';c.lineWidth=2;c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();const x=W/2,y=H/2+10;
if(ph==1){circ(x,y,95,'#22c55e');c.fillStyle='#fff';c.font='bold 120px system-ui';c.fillText('★',x,y+40)}
else if(ph==0){const f=el>ff&&el<ff+.5;circ(x,y,95,'#1e293b');c.fillStyle=f?'#f59e0b':'#64748b';c.font='bold 100px system-ui';c.fillText(f?'▲':'…',x,y+32)}
else{c.fillStyle='#fff';c.font='bold 26px system-ui';c.fillText(msg,x,y+8)}
c.font='bold 18px system-ui';c.fillStyle='#fff9';c.fillText('Leertaste / links tippen',W/4,H-24);c.fillText('Enter / rechts tippen',W*.75,H-24);
hud(s[0],s[1],'Runde '+Math.min(ph==2?n:n+1,10)+'/10'+(n>=10?' · Verlängerung':''))}}};
