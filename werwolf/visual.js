const TINT=["#42616a","#70594c","#5c6650","#6d5365","#465c7a","#776345","#4f7165"];
// Hand-authored vector art. All appearance is based on public seat ID, never on a hidden role.
const artPalette=['#c45b42','#278b9b','#7da349','#d3a33c','#4f80c4','#b65f6f','#42a178','#9e7043','#c76e3f','#427f9c','#deab4b','#5b9767'];
let landscapeCache;
// All decorative scenery is independent of the match, including during secret phases.
function cottage(x,y,scale,roof,flip=false){const variant=Math.abs(Math.round(x))%4;const gid=`roof-${Math.round(x)}-${Math.round(y)}`;const tiles=Array.from({length:5},(_,r)=>{let y=-53+r*8,x=-18+r*4;return `<path d="M${x} ${y}l${36-r*3} ${19-r*1.1}" stroke="#352d26" stroke-width=".8" opacity=".55"/>`+Array.from({length:4},(_,j)=>`<path d="M${x+j*7.5} ${y+j*3.8}l3.5 8" stroke="#ebc89a" stroke-width=".65" opacity=".28"/>`).join('')}).join('');return `<g transform="translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})"><g class="scenery-prop"><defs><linearGradient id="${gid}" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f3d9aa" stop-opacity=".32"/><stop offset=".45" stop-color="#f3d9aa" stop-opacity="0"/><stop offset="1" stop-color="#2c261e" stop-opacity=".36"/></linearGradient></defs><path class="cast-shadow" transform="scale(${flip?-1:1} 1)" d="M-42 4 0 25 45 4 88 30 39 51 -17 29Z" fill="#243b2c" opacity=".33"/><ellipse cx="10" cy="14" rx="54" ry="15" fill="#172e28" opacity=".37"/><path d="M-42 -26 0 -7 45 -29 45 4 0 25 -42 4Z" fill="url(#ww-wall-lit)" stroke="#554638" stroke-width="1.6"/><path d="M0 -7 45 -29 45 4 0 25Z" fill="url(#ww-wall-shade)"/><path d="M-49 -27 -22 -64 23 -43 50 -30 0 -5Z" fill="${roof}" stroke="#463c32" stroke-width="2"/><path d="M-22 -64 0 -5 -49 -27Z" fill="#2a2723" opacity=".29"/><path d="M-22 -64 23 -43 50 -30" fill="none" stroke="#e7c39a" opacity=".55" stroke-width="1.7"/><path d="M-49 -27 0 -5 50 -30" fill="none" stroke="#48382a" stroke-width="3" stroke-linejoin="round"/>${tiles}<path d="M-49 -27 -22 -64 23 -43 50 -30 0 -5Z" fill="url(#${gid})"/><path d="M-40 -24 0 -6 45 -28v4L0 -1-40 -20Z" fill="#3b2e22" opacity=".32"/><path d="M-40 1 0 22 45 2V4L0 25-42 4Z" fill="#75654d"/><path d="M-36 -18 -7 -5M-36 -2 -7 11M-33 -20V7M-8 -7V19M8 -2l29 -14M8 11l29 -14M10 -6V20M37 -22V7" fill="none" stroke="#6e523b" stroke-width="3"/><path class="window" d="M-29 -14l11 5v10l-11-5ZM16 -5l12-6v10l-12 6Z" fill="#f6cc73" stroke="#655039" stroke-width="1.5"/><path d="M-24 -12v10m46-11v10" stroke="#655039"/><path d="M-12 4l9 4v13l-9-4Z" fill="#514435"/><path d="M22 -45v-14l8 -4 9 4v22" fill="#998b78" stroke="#5d5043" stroke-width="1.4"/><path d="M21 -60l10 -6 10 5-10 5Z" fill="#c3aa89"/>${variant===0?'<g transform="translate(32 1)"><path d="M-6 2v-25l8-5 8 5V2" fill="#80664a" stroke="#4b4032"/><path class="window" d="M-2 -20h7v10h-7Z" fill="#e6c891"/><path d="M-9 -24 2 -38 13 -24Z" fill="#664f3b" stroke="#47372c"/></g>':variant===1?'<g transform="translate(-37 4)"><path d="M-8 -14 15 -3 15 7-8-4Z" fill="#aa764e" stroke="#4e3e2d"/><path d="M-8 -14v22m23-11v20" stroke="#4f3929" stroke-width="2"/><path d="M-7 -14 15 -3" stroke="#e9c496" stroke-width="2"/></g>':variant===2?'<g transform="translate(32 6)"><ellipse cx="0" cy="4" rx="8" ry="4" fill="#3e392b" opacity=".4"/><rect x="-6" y="-6" width="12" height="12" rx="3" fill="#8f653e" stroke="#493c2a"/><ellipse cy="-6" rx="6" ry="3" fill="#c39b62"/><path d="M-6 -2H6M-6 3H6" stroke="#574e42" stroke-width="1.5"/></g>':''}<g class="chimney-smoke" fill="#eee3cd" opacity=".24"><ellipse cx="31" cy="-72" rx="6" ry="4"/><ellipse cx="36" cy="-82" rx="9" ry="5"/><ellipse cx="44" cy="-95" rx="13" ry="6"/></g></g></g>`}
// Ambient details use fixed positions and CSS timing; never consult the match state.
function villageGardens(){
 const beds=[[174,185,18,10],[313,142,24,10],[690,148,19,10],[827,200,21,12],[189,465,20,10],[361,526,24,11],[686,505,21,10],[816,455,19,10]];
 return beds.map(([x,y,rx,ry],i)=>`<g transform="translate(${x} ${y})"><ellipse rx="${rx+3}" ry="${ry+3}" fill="#314f38" opacity=".55"/><ellipse rx="${rx}" ry="${ry}" fill="#766044" stroke="#b6a36b" stroke-width="2"/>${Array.from({length:9},(_,j)=>{let a=j*2.399+i*.6,r=Math.sqrt((j+.5)/9);let fx=Math.cos(a)*rx*.8*r,fy=Math.sin(a)*ry*.65*r;let col=['#f5c35e','#e77955','#f0e2b2','#ce655e','#70c1bb'][(i+j*3)%5];return `<g transform="translate(${fx.toFixed(1)} ${fy.toFixed(1)})"><g class="garden-bloom" style="--sway-delay:${-(j%5)*.8}s"><path d="M0 3v-6m0 4-4-3m4 3 4-3" stroke="#438553" stroke-width="1.7" fill="none"/><circle cy="-4" r="3" fill="${col}"/><circle cy="-4" r="1" fill="#fbe9a5"/></g></g>`}).join('')}</g>`).join('');
}
function villagePennants(){return [[257,169,145,12],[585,169,145,12],[284,489,116,8],[596,490,122,10]].map(([x,y,w,s],i)=>`<g transform="translate(${x} ${y})"><path d="M0 14V-22M${w} 14V-22" stroke="#61452f" stroke-width="3"/><path d="M0 -21 Q${w/2} ${s} ${w} -21" fill="none" stroke="#e7c99b" stroke-width="1.3"/>${Array.from({length:7},(_,j)=>{let t=(j+.5)/7,fx=t*w,fy=(1-t)*(1-t)*-21+2*(1-t)*t*s+t*t*-21;return `<g transform="translate(${fx.toFixed(1)} ${fy.toFixed(1)})"><path class="village-pennant" style="--sway-delay:${-j*.32-i}s" d="M-5 0H5L1 13-5 0Z" fill="${['#df694b','#eac05c','#459f9b','#e6e1ba','#4d78a9'][ (i+j)%5 ]}" stroke="#604638" stroke-width=".45"/></g>`}).join('')}</g>`).join('')}
function villageAtmosphere(){const spots=[[151,162],[208,248],[117,370],[194,535],[322,120],[430,150],[628,125],[801,170],[873,265],[857,410],[736,532],[492,525],[336,505],[87,246],[883,513],[551,115]];return `<g class="ambient-fireflies">${spots.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="firefly-flight" style="--drift-delay:${-i*1.17}s;--drift-time:${6+i%5}s"><circle r="8" fill="#ffdf83" opacity=".12"/><circle r="2.3" fill="#fff1a0"/></g></g>`).join('')}</g><g class="ambient-butterflies">${[[186,157],[808,186],[188,490],[735,501],[391,132]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="butterfly-flight" style="--drift-delay:${-i*2.2}s;--drift-time:${8+i}s"><path d="M0 0Q-12 -12 -10 -2Q-8 7 0 2Z" fill="${i%2?'#f0ab54':'#f6df95'}" class="butterfly-wing left-wing"/><path d="M0 0Q12 -12 10 -2Q8 7 0 2Z" fill="${i%2?'#f0ab54':'#f6df95'}" class="butterfly-wing right-wing"/><path d="M0 -3V4" stroke="#493c2d" stroke-width="1.5"/></g></g>`).join('')}</g>`}

function landscape(){if(landscapeCache)return landscapeCache;let seed=731;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;let terrain='',stones='',woods=[],water='',props='',buildings='';
const plaza='M252 240Q325 185 430 185L590 189Q714 202 750 260L767 348Q729 416 618 449L422 456Q306 448 251 399L225 321Z';
for(let i=0;i<310;i++){let x=rnd()*1000,y=rnd()*640;if(x>190&&x<805&&y>155&&y<475)continue;let r=5+rnd()*23;let col=['#c5bf83','#435b3d','#78945b','#506748'][i%4];terrain+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(-r*.8).toFixed(1)} ${(-r*.4).toFixed(1)} ${(-r*.2).toFixed(1)} ${(-r*.65).toFixed(1)}t${r.toFixed(1)} ${(r*.1).toFixed(1)}q${r.toFixed(1)} ${(r*.7).toFixed(1)} ${(-r*.8).toFixed(1)} ${(r*.55).toFixed(1)}Z" fill="${col}" opacity=".22"/>`;if(i%3===0)terrain+=`<path d="M${x} ${y}l-3 -6m3 6 1-8m-1 8 5-5" stroke="#435f3f" stroke-width="1.2" opacity=".55"/>`}
for(let row=0;row<20;row++)for(let col=0;col<30;col++){let x=205+col*20+(row%2)*10+(rnd()-.5)*3,y=176+row*15+(rnd()-.5)*2;let z=rnd(),h=9+z*2,w=15+rnd()*3;stones+=`<path d="M${x} ${y+3}l3 -3 ${w-5} ${z*2} 2 3 -2 ${h-2} -${w-3} 1 -3 -3Z" fill="${['#cbb28c','#b8a383','#d8c29d','#bca88d','#ac987a'][Math.floor(rnd()*5)]}" stroke="#827560" stroke-width=".7"/><path d="M${x+3} ${y+1}l${w-5} ${z*2}" stroke="#e8d8ae" stroke-width=".8" opacity=".55"/>`}
for(let i=0;i<92;i++){let side=i%4,x,y;if(side===0){x=rnd()*1000;y=4+rnd()*65}else if(side===1){x=rnd()*1000;y=583+rnd()*68}else if(side===2){x=1+rnd()*90;y=70+rnd()*500}else{x=950+rnd()*66;y=70+rnd()*500}if(x>818&&x<948)continue;woods.push({x,y,scale:.62+rnd()*.95,kind:i%3?'fir':'oak'})}woods.sort((a,b)=>a.y-b.y);
for(let i=0;i<22;i++){let y=10+i*30,x=960+Math.sin(y/75)*16;water+=`<path d="M${x-13} ${y}q11 -4 23 -1" class="river-ripple" stroke="#e0f9e6" stroke-width="1.5" opacity=".36" fill="none"/>`}
for(let [x,y] of [[255,204],[735,210],[245,437],[730,451]])props+=`<g transform="translate(${x} ${y})"><ellipse class="lantern-glow" cx="0" cy="2" rx="53" ry="38" fill="url(#lampglow)"/><ellipse cx="6" cy="20" rx="14" ry="4" fill="#344039" opacity=".5"/><path d="M0 20V-25h10" stroke="#463c2d" stroke-width="4" fill="none"/><path d="M3 -22l7 -6 7 6v12H3Z" fill="#f2cf89" stroke="#513f2c" stroke-width="2"/><path d="M10 -22v12" stroke="#745c39"/></g>`;
for(let [x,y,scale,roof,flip] of [[145,110,1.05,'#b45b3e',false],[290,105,.9,'#32827d',true],[410,92,.75,'#d39b49',false],[610,93,.83,'#a45f3d',true],[752,113,1.1,'#c66546',false],[119,282,.95,'#557c8e',true],[787,284,.83,'#b4563b',true],[103,481,1.05,'#ac7544',false],[277,557,.85,'#71834e',true],[416,567,.75,'#c28249',false],[628,556,.9,'#397c78',false],[791,524,.96,'#c16b42',true]])buildings+=cottage(x,y,scale,roof,flip);
landscapeCache=`<svg class="landscape" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ww-wall-lit" x2=".65" y2="1"><stop stop-color="#f5dfb3"/><stop offset=".64" stop-color="#dcb98a"/><stop offset="1" stop-color="#9e896b"/></linearGradient><linearGradient id="ww-wall-shade" x2=".3" y2="1"><stop stop-color="#b1a188"/><stop offset="1" stop-color="#71634e"/></linearGradient><linearGradient id="ww-fir-light" x2=".8" y2="1"><stop stop-color="#9fbd76"/><stop offset=".48" stop-color="#437e54"/><stop offset="1" stop-color="#18513c"/></linearGradient><radialGradient id="ww-oak-light" cx=".28" cy=".24" r=".86"><stop stop-color="#b0c978"/><stop offset=".48" stop-color="#64964e"/><stop offset="1" stop-color="#2e643f"/></radialGradient><radialGradient id="ww-sunpool" cx=".36" cy=".28" r=".75"><stop stop-color="#ffe5a0" stop-opacity=".22"/><stop offset=".62" stop-color="#ffe5a0" stop-opacity="0"/><stop offset="1" stop-color="#203c36" stop-opacity=".20"/></radialGradient><radialGradient id="ww-moonpool" cx=".47" cy=".37" r=".67"><stop stop-color="#b5d5ed" stop-opacity=".30"/><stop offset=".64" stop-color="#759abf" stop-opacity=".06"/><stop offset="1" stop-color="#122438" stop-opacity=".36"/></radialGradient><pattern id="ww-grain" width="37" height="29" patternUnits="userSpaceOnUse"><path d="M3 5h1m17 14h2m12-13h1m-28 15h1m9-14h2" stroke="#f2e7cb" stroke-width=".8" opacity=".35"/><path d="M7 9h1m19 15h2m6-11h1m-20 1h1" stroke="#3b3e31" stroke-width=".7" opacity=".27"/></pattern><radialGradient id="ground" cx=".46" cy=".45" r=".69"><stop stop-color="#bad28b"/><stop offset=".53" stop-color="#84aa63"/><stop offset="1" stop-color="#28583e"/></radialGradient><linearGradient id="stoneLight" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#fff2bd" stop-opacity=".19"/><stop offset=".5" stop-color="#fff2bd" stop-opacity="0"/><stop offset="1" stop-color="#3a3324" stop-opacity=".24"/></linearGradient><linearGradient id="river" x2="1" y2=".3"><stop stop-color="#287c88"/><stop offset=".46" stop-color="#7ecfc3"/><stop offset="1" stop-color="#286278"/></linearGradient><radialGradient id="lampglow"><stop stop-color="#ffd081" stop-opacity=".85"/><stop offset="1" stop-color="#ffc76b" stop-opacity="0"/></radialGradient><clipPath id="plazaClip"><path d="${plaza}"/></clipPath><g id="fir"><path class="cast-shadow" d="M-14 8 0 16 61 38 51 24 28 14 45 14 17 3Z" fill="#21372c" opacity=".28"/><ellipse cx="12" cy="16" rx="30" ry="9" fill="#21372c" opacity=".5"/><path d="M-3 -5h6v20h-6Z" fill="#6b5740"/><path d="M0 -58 -20 -21h7L-29 -1h11L-34 13H34L18 -1h11L13 -21h7Z" fill="url(#ww-fir-light)" stroke="#314e3d" stroke-width="1.5"/><path d="M0 -58V13H34L18 -1h11L13 -21h7Z" fill="#26613e"/><path d="M0 -49 -15 -20M0 -28 -23 -1M0 -8 -28 13" stroke="#839968" opacity=".65" fill="none"/><path d="M-3 -43 -11 -28 -5 -30 -17 -14 -7 -17 -24 3 -8 -1 -26 11 0 7 11 10 5 0 18 2 7 -16 12 -14 3 -29 7 -27Z" fill="#77915b" opacity=".33"/><path d="M-22 8 -10 3M-15 -8 -6 -15M-9 -25 -3 -32" stroke="#adbb7f" opacity=".4" stroke-width="1.2"/></g><g id="oak"><path class="cast-shadow" d="M-15 3Q13 1 43 18T63 39Q27 48 1 21Z" fill="#21372c" opacity=".28"/><ellipse cx="9" cy="15" rx="34" ry="10" fill="#253d30" opacity=".45"/><path d="M-4 -18h8v35h-8Z" fill="#69513a"/><path d="M-30 -15q-13 -21 7 -30 3 -23 24 -13 21 -10 28 10 21 3 19 24 1 24 -23 26 -20 11 -40 -1 -19 0 -15 -16Z" fill="url(#ww-oak-light)" stroke="#34533e" stroke-width="2"/><path d="M-29 -21q0 -22 19 -23 15 -14 28 -3 13 3 12 16 -14 -3 -24 6 -20 -6 -35 4" fill="#81ac5e" opacity=".65"/><path d="M-23 -29q-6-13 9-17 11-2 15 8-7 11-24 9M6 -36q14-10 23 3 8 12-6 19-17-1-17-22M-23 -15q14-11 24 1 4 11-12 15-15-3-12-16" fill="#a2bd70" opacity=".32"/><path d="M-4 9q20-9 31-23" stroke="#324a35" stroke-width="2" fill="none" opacity=".44"/></g></defs><rect width="1000" height="640" fill="url(#ground)"/>${terrain}<rect width="1000" height="640" fill="url(#ww-grain)" opacity=".48"/><g fill="none" stroke-linecap="round"><path d="M-18 169Q91 127 202 156T402 116M-20 177Q91 137 202 166T403 126M665 511Q791 459 872 502T1010 495M658 522Q791 470 872 513T1010 507" stroke="#3e5b42" opacity=".34" stroke-width="5"/><path d="M-18 165Q91 123 202 152T402 112M665 506Q791 454 872 497T1010 490" stroke="#ced29b" opacity=".3" stroke-width="2"/></g><path d="M935 -30Q1000 85 950 190T978 410T935 680" fill="none" stroke="#47664d" stroke-width="88"/><path d="M935 -30Q1000 85 950 190T978 410T935 680" fill="none" stroke="#a0a17b" stroke-width="69"/><path d="M935 -30Q1000 85 950 190T978 410T935 680" fill="none" stroke="url(#river)" stroke-width="55"/>${water}<g fill="none" stroke-linecap="round"><path d="M-10 319Q136 313 253 330M520 -10Q456 93 454 200M746 333Q827 304 1010 322M512 440Q610 532 535 665M130 125Q100 206 223 260M783 114Q782 183 717 242M120 487Q154 432 260 412" stroke="#877b5c" stroke-width="40"/><path d="M-10 319Q136 313 253 330M520 -10Q456 93 454 200M746 333Q827 304 1010 322M512 440Q610 532 535 665M130 125Q100 206 223 260M783 114Q782 183 717 242M120 487Q154 432 260 412" stroke="#c0af86" stroke-width="30"/></g><path d="${plaza}" transform="translate(0 10)" fill="#384c3a" opacity=".39"/><path d="${plaza}" transform="translate(0 5)" fill="#74674e" stroke="#6b634e" stroke-width="10"/><path d="${plaza}" fill="#918568" stroke="#677153" stroke-width="11"/><path d="${plaza}" fill="#d2ba92" stroke="#d4c09a" stroke-width="4"/><g clip-path="url(#plazaClip)">${stones}<rect x="210" y="170" width="580" height="300" fill="url(#ww-grain)" opacity=".8"/><path d="${plaza}" fill="url(#stoneLight)"/><ellipse cx="500" cy="320" rx="103" ry="65" fill="none" stroke="#81735b" stroke-width="3" opacity=".6"/><ellipse cx="500" cy="320" rx="97" ry="60" fill="none" stroke="#e0cba0" stroke-width="1.5" opacity=".7"/></g><g transform="translate(948 308) rotate(-5)"><rect x="-38" y="-17" width="88" height="36" rx="3" fill="#72573b" stroke="#473a2b" stroke-width="3"/>${Array.from({length:12},(_,i)=>`<path d="M${-35+i*7.4} -15v32" stroke="#c09560" stroke-width="4"/>`).join('')}<path d="M-40 -17H52M-40 19H52" stroke="#49392a" stroke-width="5"/></g><g transform="translate(160 398) rotate(-8)"><rect x="-43" y="-24" width="86" height="49" rx="5" fill="#826b4a" stroke="#b69b6b" stroke-width="3"/>${Array.from({length:6},(_,i)=>`<path d="M${-34+i*13} -17v32" stroke="#a7a969" stroke-width="6" stroke-dasharray="3 4"/>`).join('')}</g>${woods.filter(w=>w.y<160).map(w=>`<g transform="translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) scale(${w.scale.toFixed(2)})"><use class="scenery-prop" href="#${w.kind}"/></g>`).join('')}${buildings}${villageGardens()}<g transform="translate(507 125)"><g class="scenery-prop"><ellipse cx="10" cy="12" rx="27" ry="8" fill="#334735" opacity=".45"/><path d="M-20 -3q0-12 20-12t20 12v10q-20 13-40 0Z" fill="#8c8270" stroke="#504b3a" stroke-width="1.8"/><ellipse cy="-3" rx="20" ry="10" fill="#c3b292" stroke="#645b48" stroke-width="2"/><ellipse cy="-3" rx="13" ry="5" fill="#405d58"/><path d="M-16 -5v-31M16 -5v-31" stroke="#6e5138" stroke-width="4"/><path d="M-23 -34 0 -51 23 -34 0 -27Z" fill="#93694a" stroke="#594835" stroke-width="2"/><path d="M0 -51 0 -27 23 -34Z" fill="#694f3c"/><path d="M-12 8v4m13-3v6m12-9v4" stroke="#5d5547"/></g></g>${woods.filter(w=>w.y>=160).map(w=>`<g transform="translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) scale(${w.scale.toFixed(2)})"><use class="scenery-prop" href="#${w.kind}"/></g>`).join('')}${props}${villagePennants()}<g transform="translate(670 402)"><ellipse cx="8" cy="9" rx="25" ry="6" fill="#4d4a36" opacity=".4"/><path d="M-19 -6h31v13h-31Z" fill="#8c6942" stroke="#59472e" stroke-width="2"/><path d="M-15 7v7m23-7v7M-19 -6l6-8h32l-7 8Z" stroke="#604b33" fill="#b18b58" stroke-width="2"/></g>${villageAtmosphere()}<rect class="sunpool" width="1000" height="640" fill="url(#ww-sunpool)"/><rect class="moonpool" width="1000" height="640" fill="url(#ww-moonpool)"/></svg>`;return landscapeCache;}

let landscapeNode=null;
// Local preview uses only the public seating order; never calculates a result.
function scoutPreviewIds(people,id){const a=people.filter(p=>p.alive),i=a.findIndex(p=>p.id===id);return i<0||a.length<3?[]:[a[(i+a.length-1)%a.length].id,a[(i+1)%a.length].id];}
function scoutPreviewMarkup(people,ids){return ids.length===2?`<p class="scout-preview" aria-live="polite">Geprüft werden: <strong>${ids.map(id=>esc(people.find(p=>p.id===id)?.name||'')).join(' und ')}</strong></p>`:'';}
function finaleMarkup(s,me,won){
  if(s.phase!=='end')return '';
  const people=s.people||[], byId=id=>people.find(p=>p.id===id), title=s.winner==='draw'?'Unentschieden':won?'Dein Team gewinnt':'Dein Team verliert';
  const roles={wolf:'Werwolf',seer:'Seherin',guard:'Wächter',witch:'Hexe',scout:'Späher',cupid:'Amor',hunter:'Jäger',villager:'Dorfbewohner'};
  const history=s.history||[], ballots=history.map(h=>h.votes?.find(v=>v.from===me)).filter(v=>v&&v.to!=null&&byId(v.to)?.role), correct=ballots.filter(v=>byId(v.to).role==='wolf').length;
  const claims=(s.claims||[]).filter(c=>c.from===me&&byId(c.target)?.role), trueClaims=claims.filter(c=>c.wolf===(byId(c.target).role==='wolf')).length;
  const winner={wolf:'Werwölfe',village:'Dorf',bond:'Geheimes Duo',draw:'Keine Seite'}[s.winner]||'–';
  const pair=s.finalPair||s.bond, pairIds=Array.isArray(pair)?pair:[];
  const open=[...document.querySelectorAll('.final-details')].map(d=>d.open);
  const tile=p=>`<div class="final-person ${p.role==='wolf'?'final-wolf':''} ${!p.alive?'final-out':''}"><span class="final-figure">${house(p).replaceAll('ww-coat-','final-coat-').replaceAll('ww-face-','final-face-').replaceAll('ww-wood-','final-wood-')}</span><strong>${esc(p.name)}${p.id===me&&p.name!=='Du'?' · Du':''}</strong><small>${esc(roles[p.role]||'Unbekannt')}${pairIds.includes(p.id)?' · Duo':''}</small><small>${p.alive?'Im Spiel geblieben':'Ausgeschieden'}</small></div>`;
  const rounds=history.map(h=>{const out=byId(h.removed),v=h.votes?.find(v=>v.from===me),target=byId(v?.to);return `<div class="final-round"><span>Tag ${esc(h.round)}</span><b>${out?esc(out.name)+' · '+esc(roles[out.role]||''):'Kein Ausscheiden durch Wahl'}</b><small>${v?target?'Deine Stimme: '+esc(target.name)+' ('+esc(roles[target.role]||'')+')':'Deine Enthaltung':'Keine eigene Stimme'}${h.firstBallot?' · Stichwahl':''}</small></div>`;}).join('');
  return `<section class="panel finale ${s.winner==='draw'?'final-draw':won?'final-win':'final-loss'}" aria-label="Partieauswertung"><div class="final-heading"><span class="tag">Auflösung · ${esc(winner)}</span><h2>${esc(title)}</h2><p>${esc(s.round)} ${s.round===1?'Runde':'Runden'} · ${people.filter(p=>p.alive).length} von ${people.length} im Spiel geblieben</p></div><div class="final-stats"><div><strong>${correct}/${ballots.length}</strong><span>Deine Dorfstimmen gegen Wölfe</span></div><div><strong>${trueClaims}/${claims.length}</strong><span>Deine zutreffenden Prüfbehauptungen</span></div></div><p class="final-explain">Die Zahlen zeigen Fakten, keine Spielbewertung. Auch eine absichtlich falsche Behauptung kann sinnvoll sein. Nur die abschließende Dorfabstimmung je Tag zählt.</p><details class="final-details" ${open[0]?'open':''}><summary>Alle Rollen aufdecken</summary><div class="final-roster">${people.map(tile).join('')}</div></details><details class="final-details" ${open[1]?'open':''}><summary>Entscheidende Dorfabstimmungen (${history.length})</summary><div class="final-rounds">${rounds||'<p>Keine Dorfabstimmung abgeschlossen.</p>'}</div></details></section>`;
}
function wolfCountMarkup(count){
  if(!count||!Number.isInteger(count.remaining))return '';
  return `<span class="wolf-count" aria-label="Öffentlich bekannte Anzahl verbleibender Werwölfe"><span aria-hidden="true">◈</span> ${count.remaining} ${count.remaining===1?'Werwolf':'Werwölfe'} übrig</span>`;
}
function publicEvidenceCard(state,id){
  if(id==null||!['discussion','vote'].includes(state.phase)||state.election)return '';
  const displayName=k=>state.people.find(p=>p.id===k)?.name||'–';
  const history=state.history||[],claims=state.claims||[];
  const h=[...history].reverse().find(h=>(h.votes||[]).some(v=>v.from===id));
  const ballot=h?.votes.find(v=>v.from===id);
  const incoming=h?(h.votes||[]).filter(v=>v.to===id):[];
  const related=claims.filter(c=>c.from===id||c.target===id);
  const bits=[];
  if(ballot){
    bits.push(`<div><span>Tag ${h.round} · letzte Stimme</span><strong>${ballot.to==null?'Enthaltung':esc(displayName(ballot.to))}${ballot.weight===2?' ×2':''}</strong></div>`);
    bits.push(`<div><span>Stimmen gegen die Figur</span><strong>${incoming.length?incoming.map(v=>esc(displayName(v.from))+(v.weight===2?' ×2':'')).join(', '):'Keine'}</strong></div>`);
  }
  const recent=related.slice(-2).reverse();
  for(const c of recent){
    const target=state.people.find(p=>p.id===c.target);
    // Solo contains private roles, so evaluate claims ONLY when the target has publicly left.
    const role=target&&!target.alive?target.role:null;
    const source=state.people.find(p=>p.id===c.from),sourceRole=source&&!source.alive?source.role:null;
    const status=role?((role==='wolf')===c.wolf?'bestätigt':'widerlegt'):sourceRole&&sourceRole!=='seer'?'keine echte Prüfung':sourceRole==='seer'?'aufgedeckte Seherin':'unbestätigt';
    bits.push(`<div><span>Behauptung · Tag ${c.round}</span><strong>${esc(displayName(c.from))} → ${esc(displayName(c.target))}: ${c.wolf?'Werwolf':'Dorf'} <em>${status}</em></strong></div>`);
  }
  if(!bits.length)return '';
  return `<section class="public-evidence" aria-label="Öffentliche Hinweise"><div class="evidence-heading">Öffentliche Hinweise</div>${bits.join('')}${related.length>2?'<small>Weitere Aussagen in der Dorfchronik.</small>':''}</section>`;
}

function mountLandscape(){const slot=document.querySelector('.landscape-slot');if(!slot)return;if(!landscapeNode){const template=document.createElement('template');template.innerHTML=landscape();landscapeNode=template.content.firstElementChild;}slot.replaceWith(landscapeNode);}
// Only public, current-day chat can be shown in the center of the board.
let dialogueState=null, dialogueTimer=null, dialogueResume=null, dialogueFocus=null;
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDialogueTimer();else dialogueResume?.();});
function clearDialogueTimer(){clearTimeout(dialogueTimer);dialogueTimer=null;}
function mountDialogue(match,phase,round,log,people){
  clearDialogueTimer();dialogueResume=null;
  const scene=document.querySelector('.scene'),center=scene?.querySelector('.centerpiece');
  if(!['discussion','runoff'].includes(phase)||!center){dialogueState=null;return;}
  const entries=(log||[]).filter(e=>e.kind===(phase==='runoff'?'runoff':'chat')&&e.round===round&&typeof e.text==='string');
  if(!entries.length){dialogueState=null;return;}
  const keys=entries.map(e=>JSON.stringify([e.who,e.text]));
  const readTime=e=>Math.min(18000,Math.max(3500,1800+e.text.trim().split(/\s+/).length*300));
  if(!dialogueState||dialogueState.match!==match||dialogueState.round!==round||dialogueState.phase!==phase){
    dialogueState={match,round,phase,index:0,keys,playing:!window.matchMedia('(prefers-reduced-motion: reduce)').matches,scroll:0,due:Date.now()+readTime(entries[0])};
  }else if(JSON.stringify(dialogueState.keys)!==JSON.stringify(keys)){
    const old=dialogueState.keys, previous=dialogueState.index;
    // Match overlapping history when the bounded public log drops old entries.
    let shift=0;while(shift<old.length&&!old.slice(shift).every((key,i)=>keys[i]===key))shift++;
    if(shift===old.length){dialogueState.index=0;dialogueState.scroll=0;dialogueState.due=Date.now()+readTime(entries[0]);}
    else{dialogueState.index=Math.max(0,previous-shift);if(previous<shift){dialogueState.scroll=0;dialogueState.due=Date.now()+readTime(entries[0]);}}
    dialogueState.keys=keys;
  }
  const ds=dialogueState;
  if(dialogueFocus){
    const request=dialogueFocus;dialogueFocus=null;
    if(request.match===match&&request.round===round){
      const own=entries.findLastIndex(e=>e.who===request.who);
      if(own>=0){ds.index=Math.min(entries.length-1,own+1);ds.scroll=0;ds.due=Date.now()+readTime(entries[ds.index]);}
    }
  }
  ds.index=Math.max(0,Math.min(entries.length-1,ds.index));
  center.classList.add('dialogue-center');
  center.innerHTML='<div class="dialogue-sheet" role="group" aria-label="Öffentliches Dorfgespräch"><div class="dialogue-head"><div class="dialogue-kicker">Dorfversammlung</div><button type="button" class="dialogue-live" aria-label="Zur neuesten Aussage" title="Zur neuesten Aussage"></button></div><div class="dialogue-speaker"></div><p class="dialogue-quote" tabindex="0"></p><div class="dialogue-nav"><button type="button" class="dialogue-prev" aria-label="Vorherige Aussage">‹</button><button type="button" class="dialogue-play"><span class="dialogue-play-icon" aria-hidden="true"></span><span class="dialogue-count"></span></button><button type="button" class="dialogue-next" aria-label="Nächste Aussage">›</button></div></div>';
  if(phase==='runoff')center.querySelector('.dialogue-kicker').textContent='Stichwahl · Argumente';
  const speaker=center.querySelector('.dialogue-speaker'),quote=center.querySelector('.dialogue-quote'),count=center.querySelector('.dialogue-count'),prev=center.querySelector('.dialogue-prev'),next=center.querySelector('.dialogue-next'),play=center.querySelector('.dialogue-play'),live=center.querySelector('.dialogue-live');
  function schedule(){
    clearDialogueTimer();
    if(!ds.playing||ds.index>=entries.length-1||document.hidden)return;
    dialogueTimer=setTimeout(()=>{if(dialogueState!==ds||!center.isConnected||document.hidden)return;go(ds.index+1);},Math.max(200,ds.due-Date.now()));
  }
  function update(){
    const i=ds.index,e=entries[i],remaining=entries.length-1-i;
    speaker.textContent=e.who;quote.textContent=e.text;quote.scrollTop=ds.scroll||0;count.textContent=`${i+1} / ${entries.length}`;
    prev.disabled=i===0;next.disabled=remaining===0;
    play.querySelector('.dialogue-play-icon').textContent=ds.playing?'Ⅱ':'▶';play.setAttribute('aria-label',ds.playing?'Gespräch pausieren':'Gespräch automatisch abspielen');play.setAttribute('aria-pressed',String(ds.playing));
    live.textContent=remaining?`+${remaining} ›`:'Aktuell';live.disabled=!remaining;
    scene.querySelectorAll('.villager.talking,.villager.dialogue-active').forEach(b=>{b.classList.remove('talking','dialogue-active');b.querySelector('.talk-icon')?.remove();});
    const person=people.find(p=>p.name===e.who);
    if(person){const figure=scene.querySelector(`[data-act="select:${Number(person.id)}"]`);if(figure)figure.classList.add('talking','dialogue-active');}
    schedule();
  }
  function go(i){ds.index=Math.max(0,Math.min(entries.length-1,i));ds.scroll=0;ds.due=Date.now()+readTime(entries[ds.index]);update();}
  function manual(i){ds.playing=false;go(i);}
  prev.addEventListener('click',()=>manual(ds.index-1));next.addEventListener('click',()=>manual(ds.index+1));live.addEventListener('click',()=>manual(entries.length-1));
  play.addEventListener('click',()=>{ds.playing=!ds.playing;ds.due=Date.now()+readTime(entries[ds.index]);update();});
  quote.addEventListener('scroll',()=>{if(quote.isConnected&&dialogueState===ds)ds.scroll=quote.scrollTop;});
  // Long messages and manual reading should never be interrupted by playback.
  function pauseReading(){if(ds.playing){ds.playing=false;play.querySelector('.dialogue-play-icon').textContent='▶';play.setAttribute('aria-label','Gespräch automatisch abspielen');play.setAttribute('aria-pressed','false');clearDialogueTimer();}}
  quote.addEventListener('pointerdown',pauseReading);quote.addEventListener('focus',pauseReading);
  dialogueResume=()=>{if(center.isConnected&&dialogueState===ds){ds.due=Date.now()+readTime(entries[ds.index]);schedule();}};
  update();
}

function well(){return `<svg viewBox="0 0 120 100" aria-hidden="true"><ellipse cx="66" cy="86" rx="44" ry="10" fill="#343f32" opacity=".42"/><path d="M22 60v18q38 25 76 0V60" fill="#898672" stroke="#494d43" stroke-width="2"/><path d="M60 66v24q20 -1 38 -12V60" fill="#666b5c"/><ellipse cx="60" cy="60" rx="38" ry="17" fill="#c4bca1" stroke="#545a50" stroke-width="2"/><ellipse cx="60" cy="59" rx="27" ry="11" fill="#365f62" stroke="#767b6b" stroke-width="2"/><path d="M36 58q24 -9 48 0" fill="none" stroke="#9ab4ad" opacity=".65"/><path d="M30 59V25M90 59V25" stroke="#5d432e" stroke-width="7"/><path d="M12 30 55 5 107 29 94 39H24Z" fill="#a16e48" stroke="#503e2b" stroke-width="2"/><path d="M55 5 107 29 94 39H55Z" fill="#68492f"/><path d="M25 25h68M37 18h42M20 31h77" stroke="#d5a77a" opacity=".5"/><path d="M24 70h15m4 10h18m12 -8h19" stroke="#55594e" stroke-width="2"/></svg>`}
// Twelve role-neutral figurines. Clothing and faces only depend on the public seat ID.
function house(p){const id=Math.abs(Number(p.id)||0)%12,c=artPalette[id],skin=['#e1af87','#c18b65','#f0c3a0','#a47152','#cd9b76','#d7a47f'][id%6],hair=['#49362b','#76513b','#b88a4d','#433d36','#684338','#c1ab84'][id%6];const headgear=[
`<path d="M30 37q4-22 20-21 17 2 20 21l-18-5-22 5Z" fill="${c}" stroke="#44372d" stroke-width="1.5"/><path d="M26 37h48" stroke="#d2b185" stroke-width="3"/>`,
`<path d="M31 39q-5-26 19-25 23 0 20 25l-8-13-20 1-7 22-5-10Z" fill="${hair}"/><path d="M33 35q-8 12-6 22l8-6m31-17q9 12 7 22l-8-6" fill="${hair}"/>`,
`<path d="M31 36q1-18 17-22 21 0 22 22l-14-10-12 6-13 4Z" fill="${hair}"/>`,
`<path d="M27 44q-3-31 23-32 26 1 24 32l-8-8-6-13H40l-6 13Z" fill="${c}" stroke="#463b32" stroke-width="1.5"/>`,
`<path d="M29 36 32 19 49 14 67 21 72 36 58 31 43 31Z" fill="${hair}"/><path d="M30 38h40" stroke="#e1c49b" stroke-width="4"/>`,
`<path d="M27 37 36 20 51 9 64 19 73 37Z" fill="${c}" stroke="#44372d" stroke-width="1.5"/><path d="M25 37h50" stroke="#70503a" stroke-width="4"/>`][id%6];
const outfit=id%3===0?`<path d="M36 58 50 68 64 58 69 84 78 99 50 96 22 99 31 84Z" fill="${c}" stroke="#3d4033" stroke-width="1.6"/><path d="M50 68v28M32 80l-8 16m44-16 8 16" stroke="#efe0bc" opacity=".45" stroke-width="1.3"/>`:id%3===1?`<path d="M35 57 50 65 65 57 76 94 24 94Z" fill="${c}" stroke="#3d4033" stroke-width="1.6"/><path d="M42 66 40 95h20l-2-29-8 6Z" fill="#d8c8a7" opacity=".8"/>`:`<path d="M34 58 50 64 66 58 70 88 64 99H36l-6-11Z" fill="${c}" stroke="#3d4033" stroke-width="1.6"/><path d="M39 61 53 89h8L46 61" fill="#b99a69" opacity=".7"/>`;
const build=[1.11,.88,1.02,.92,1.14,.91,.97,1.09,.86,1.03,.96,1.07][id],height=[.91,1.04,.96,1.02,.93,1.05,1,.94,1.04,.97,1.02,.92][id];const accessory=id%4===1?`<path d="M32 64q11 6 36 0l-3 6q-18 7-30 0Z" fill="#d5b77d" stroke="#796348" stroke-width="1"/>`:id%4===2?`<path d="M63 81l9 1 1 12-10 2Z" fill="#8d684a" stroke="#4b3b2e" stroke-width="1.3"/><path d="M64 85h8" stroke="#d5ad76"/>`:id%4===3?`<path d="M31 64l13 6 7-5-4 16-8-3Z" fill="#e2d2ac" stroke="#897650" stroke-width="1"/>`:'';
return `<svg class="figure-art" viewBox="0 0 100 118" aria-hidden="true"><defs><linearGradient id="ww-coat-${id}" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="${c}"/><stop offset=".24" stop-color="${c}"/><stop offset="1" stop-color="#293a34" stop-opacity=".87"/></linearGradient><radialGradient id="ww-face-${id}" cx=".32" cy=".25" r=".88"><stop stop-color="${skin}"/><stop offset=".60" stop-color="${skin}"/><stop offset="1" stop-color="#8b5e49"/></radialGradient><linearGradient id="ww-wood-${id}" x2=".5" y2="1"><stop stop-color="#e4c793"/><stop offset=".45" stop-color="#b69a6b"/><stop offset="1" stop-color="#89724d"/></linearGradient></defs><ellipse cx="52" cy="109" rx="40" ry="8" fill="#1f3025" opacity=".45"/><g class="figurine-base"><path d="M12 101v6q38 21 76 0v-6Z" fill="#6b523a" stroke="#44382b" stroke-width="1.7"/><ellipse cx="50" cy="101" rx="38" ry="12" fill="url(#ww-wood-${id})" stroke="#5c4a34" stroke-width="2"/><ellipse cx="50" cy="101" rx="30" ry="8" fill="#a08a60" stroke="#ddc89b" stroke-width="1"/></g><g class="resident"><g transform="translate(50 102) scale(${build} ${height}) translate(-50 -102)"><path d="M39 86l-2 15m24-15 2 15" stroke="#3b3931" stroke-width="9" stroke-linecap="round"/><path d="M31 102h10m18 0h10" stroke="#322a24" stroke-width="6" stroke-linecap="round"/><path d="M34 61 23 83m43-22 11 22" stroke="#3d4033" stroke-width="12" stroke-linecap="round"/><path d="M34 61 24 82m42-21 10 21" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="23" cy="84" r="5" fill="${skin}" stroke="#6e513d"/><circle cx="77" cy="84" r="5" fill="${skin}" stroke="#6e513d"/>${outfit.replace('fill="'+c+'"','fill="url(#ww-coat-'+id+')"')}${accessory}<path d="M35 83h30" stroke="#554032" stroke-width="5"/><rect x="47" y="80" width="7" height="6" rx="1" fill="#d6b679" stroke="#7c6545"/><path d="M43 57v-6h14v6l-7 6Z" fill="${skin}" stroke="#805e43" stroke-width="1.1"/><ellipse cx="50" cy="40" rx="21" ry="23" fill="url(#ww-face-${id})" stroke="#604735" stroke-width="1.6"/><ellipse cx="31" cy="42" rx="4" ry="6" fill="${skin}" stroke="#805f48"/><ellipse cx="69" cy="42" rx="4" ry="6" fill="${skin}" stroke="#805f48"/>${headgear}<path d="M38 40l6-1m12 0 6 1" stroke="#554232" stroke-width="1.6" stroke-linecap="round"/><g class="resident-eyes"><circle cx="42" cy="44" r="1.8" fill="#352c26"/><circle cx="58" cy="44" r="1.8" fill="#352c26"/></g><path d="M50 44l-2 6 4 1M45 55q5 3 10 0" fill="none" stroke="#9b6b4d" stroke-width="1.5" stroke-linecap="round"/>${id%4===0?`<path d="M33 48q17 13 34 0l-4 12-13 6-13-6Z" fill="${hair}"/><path d="M45 55h10" stroke="#79583e" stroke-width="1.3"/>`:''}${id===5||id===10?`<circle cx="42" cy="44" r="6" fill="none" stroke="#6a5237" stroke-width="1.5"/><circle cx="58" cy="44" r="6" fill="none" stroke="#6a5237" stroke-width="1.5"/><path d="M48 44h4" stroke="#6a5237" stroke-width="1.5"/>`:''}</g></g></svg>`}
const roleMotif={wolf:'<path d="M16 19 29 24 38 16 48 24 56 19 54 41 46 51 36 56 26 50 18 40Z" fill="#b3a28b" stroke="#e8d1a4" stroke-width="2"/><path d="M24 37l9 4-9 2m24-6-9 4 9 2M31 49h10l-5 5Z" fill="#29352e"/>',seer:'<path d="M10 36Q36 9 62 36Q36 63 10 36Z" fill="#d5bb87" stroke="#eed8ac" stroke-width="2"/><circle cx="36" cy="36" r="13" fill="#547981"/><circle cx="36" cy="36" r="6" fill="#223b40"/><circle cx="40" cy="31" r="3" fill="#fff0c8"/>',guard:'<path d="M18 15h36v23q-4 13-18 22-14-9-18-22Z" fill="#7d9290" stroke="#eed8ac" stroke-width="2"/><path d="M36 16v43M20 32h32" stroke="#e5c28a" stroke-width="4"/>',witch:'<path d="M28 13h16v6l-4 2v12q17 8 17 20 0 7-21 7t-21-7q0-12 17-20V21l-4-2Z" fill="#b5c4aa" stroke="#e5d6b0" stroke-width="2"/><path d="M20 49q15-9 32 0v6q-16 8-32 0Z" fill="#6d9069"/><path d="M29 14h14" stroke="#c19a61" stroke-width="5"/>',scout:'<path d="M13 45 24 22 33 25 40 25 48 22 59 45 51 55 42 48 30 48 21 55Z" fill="#c0a376" stroke="#ecd5a7" stroke-width="2"/><circle cx="23" cy="44" r="8" fill="#395557" stroke="#c8d2bb"/><circle cx="49" cy="44" r="8" fill="#395557" stroke="#c8d2bb"/>',cupid:'<circle cx="27" cy="35" r="14" fill="none" stroke="#e1b67c" stroke-width="6"/><circle cx="45" cy="35" r="14" fill="none" stroke="#c6d1ae" stroke-width="6"/>',hunter:'<path d="M18 49Q30 12 56 20 49 46 18 49Z" fill="#9aab79" stroke="#ddcba0" stroke-width="2"/><path d="M16 57 48 29M24 48l-4-11m15 1 12 1" stroke="#e6d0a2" stroke-width="2" fill="none"/>',villager:'<path d="M15 33 36 15 57 33v23H15Z" fill="#bbab85" stroke="#ead1a2" stroke-width="2"/><path d="M10 34 36 12 62 34" stroke="#a7704d" stroke-width="6" fill="none"/><path d="M30 41h12v15H30Z" fill="#5f4b36"/><path d="M20 37h7v8h-7Zm25 0h7v8h-7Z" fill="#e6c88c"/>'};
const roleColors={wolf:['#6d292d','#f09a83','#a84342'],seer:['#174d64','#8ce0ed','#338ca3'],guard:['#2b4770','#9abde9','#527ca8'],witch:['#265e43','#b5e88b','#478e58'],scout:['#235a56','#96e0cb','#418f83'],cupid:['#713c48','#f1b1b1','#b86572'],hunter:['#674720','#f0ce84','#a87e3c'],villager:['#46642e','#d1e8a5','#769b4d']};
function roleArt(role){const [bg,edge,mid]=roleColors[role]||roleColors.villager;return `<svg viewBox="0 0 72 72" class="role-art" aria-hidden="true"><circle cx="36" cy="36" r="34" fill="${bg}" stroke="${edge}" stroke-width="1.2"/><circle cx="36" cy="36" r="29" fill="${mid}" stroke="${edge}" stroke-width=".7"/><path d="M36 5l3 5-3 5-3-5ZM36 57l3 5-3 5-3-5ZM5 36l5-3 5 3-5 3ZM57 36l5-3 5 3-5 3Z" fill="${edge}"/><circle cx="36" cy="36" r="24.5" fill="${bg}" opacity=".42"/><g class="role-motif">${roleMotif[role]||roleMotif.villager}</g></svg>`}
function heroArt(){return `<svg class="hero-art" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="1000" height="400" fill="#1a424c"/><circle cx="790" cy="90" r="58" fill="#e3d3a2"/><circle cx="809" cy="76" r="54" fill="#1a424c"/><path d="M0 340 190 96 270 255 420 75 550 270 701 120 840 267 1000 155V400H0Z" fill="#37696c"/><path d="M0 363Q235 215 435 322T1000 249V400H0Z" fill="#577d52"/>${Array.from({length:24},(_,i)=>{let x=i*45,y=255+Math.sin(i*1.7)*31;return `<path d="M${x} ${y-95}l-27 53h10l-28 38h90l-28-38h10Z" fill="#233e35" opacity=".9"/>`}).join('')}${[[530,311,.95,'#bc6b45',false],[665,284,1.25,'#3e8b88',true],[822,322,1.4,'#c25d43',false],[948,273,1.1,'#cc9d4f',true]].map(a=>cottage(...a)).join('')}<path d="M0 0h1000v400H0Z" fill="#172b29" opacity=".17"/></svg>`}
const mobileSlots=[[12,14],[37,14],[63,14],[88,14],[88,38],[88,62],[88,85],[63,85],[37,85],[12,85],[12,62],[12,38]];
function position(i,n){let j=Math.round(i*12/n)%12;let [mx,my]=mobileSlots[j];let [x,y]=[[14,17],[38,16],[62,16],[86,17],[88,39],[88,62],[86,83],[62,84],[38,84],[14,83],[12,62],[12,39]][j];return `--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%`}
// Only call with the viewer's own, authorized night state. No actor identities are inferred.
const NIGHT_ACTION_UI={cupid:{icon:'cupid',title:'Geheimes Duo',hint:'Wähle zwei verschiedene Bewohner.',target:'Bewohner'},bond:{icon:'cupid',title:'Geheimes Duo',hint:'Merke dir deine Verbindung. Sie bleibt geheim.'},wolf:{icon:'wolf',title:'Rudelabstimmung',hint:'Wähle einen Bewohner und bestätige deine geheime Stimme.',target:'Rudelstimme'},seer:{icon:'seer',title:'Deine Prüfung',hint:'Wähle einen Bewohner, dessen Team du erfahren möchtest.',target:'Prüfung'},scout:{icon:'scout',title:'Dein Spähbericht',hint:'Wähle einen Bewohner. Du prüfst seine beiden lebenden Sitznachbarn.',target:'Spähzentrum'},guard:{icon:'guard',title:'Dein Schutz',hint:'Wähle einen Bewohner, den du in dieser Nacht schützt.',target:'Schutz'},heal:{icon:'witch',title:'Deine Tränke',hint:'Entscheide, ob du deine verfügbaren Tränke einsetzt.',target:'Ausschluss-Trank'},poison:{icon:'witch',title:'Ausschluss-Trank',hint:'Wähle einen Bewohner oder behalte den Trank.',target:'Ausschluss-Trank'}};
function nightActionVisual({awake,stage,role,done=false,selection=null,feedback='',canChoose=false,showTarget=true}){
 if(!awake)return '';
 const meta=NIGHT_ACTION_UI[stage];if(!meta)return '';
 const status=done?'Bestätigt':canChoose?'Du bist an der Reihe':'Deine geheime Information';
 return `<div class="night-personal" style="--card-color:${(roleColors[meta.icon]||roleColors.villager)[0]};--card-edge:${(roleColors[meta.icon]||roleColors.villager)[1]}" data-status="${done?'done':canChoose?'choose':'info'}"><div class="night-personal-art">${roleArt(meta.icon)}</div><div class="night-personal-copy"><small>Nur für dich · ${esc(status)}</small><b>${esc(meta.title)}</b>${done&&feedback?`<span class="night-private-feedback">${esc(feedback)}</span>`:''}${!done&&canChoose&&showTarget&&meta.target?`<span class="night-selection">${esc(meta.target)}: <strong>${esc(selection??'noch nicht gewählt')}</strong></span>`:''}</div></div>`;
}
function nightCenterArt(isAwake,stage){return isAwake&&NIGHT_ACTION_UI[stage]?roleArt(NIGHT_ACTION_UI[stage].icon):nightEmblem(false,stage);}
function nightCenterTitle(isAwake,stage){return isAwake&&NIGHT_ACTION_UI[stage]?NIGHT_ACTION_UI[stage].title:stage==='resolve'?'Morgengrauen':'Augen geschlossen';}
function nightEmblem(open,stage){let symbol=stage==='resolve'?'<circle cx="60" cy="46" r="24" fill="#e9c989"/><path d="M10 73H110" stroke="#e9c989" stroke-width="3"/>':open?'<path d="M12 48Q60 5 108 48Q60 91 12 48Z" fill="#d5bb87" stroke="#edd9a9" stroke-width="3"/><circle cx="60" cy="48" r="17" fill="#344b55"/><circle cx="60" cy="48" r="8" fill="#111c24"/>':'<path d="M13 44Q60 83 107 44M27 58l-9 13M44 65l-4 15M76 65l4 15M93 58l9 13" fill="none" stroke="#e0d5b9" stroke-width="5" stroke-linecap="round"/>';return `<svg viewBox="0 0 120 100" aria-hidden="true"><circle cx="60" cy="50" r="46" fill="#182931" stroke="#80959b" stroke-width="1.5"/>${symbol}</svg>`}
let previousLight=null,previousCue=null,quickObserver=null,quickResize=null;

// 0.35: responsive play workspace. Move existing nodes, do not duplicate actions or private data.
let workspaceKey=null,workspacePhase=null,workspaceTab='chat',workspaceChatScroll=null;
const workspaceMobile=window.matchMedia('(max-width:560px)');
function placeWorkspaceRole(){
 const header=document.querySelector('body>header'),status=document.querySelector('.phase-status');if(!header||!status||!document.body.classList.contains('in-match'))return;
 const old=header.querySelector('.my-role-trigger'),fresh=status.querySelector('.my-role-trigger');
 if(old&&fresh)old.remove();const trigger=fresh||old;if(!trigger)return;
 if(workspaceMobile.matches){if(trigger.parentElement!==header)header.insertBefore(trigger,header.lastElementChild);}
 else if(trigger.parentElement!==status)status.append(trigger);
}
workspaceMobile.addEventListener?.('change',placeWorkspaceRole);
function mountWorkspace(key,phase){
 const grid=document.querySelector('.gamegrid'),board=grid?.firstElementChild,side=grid?.querySelector('.side'),command=board?.querySelector('.command');
 if(!side||!command)return;
 if(workspaceKey!==key||workspacePhase!==phase){workspaceTab='chat';workspaceChatScroll=null;workspaceKey=key;workspacePhase=phase;}
 const role=side.querySelector('.role-panel,.online-role'),chat=side.querySelector('#log')?.closest('section');
 if(!role||!chat)return;
 const children=[...side.children];
 const reference=children.filter(n=>n.matches('.chronicle,.mayor-history')||n.querySelector('.evidence'));
 const room=children.filter(n=>n!==role&&n!==chat&&!reference.includes(n));
 grid.classList.add('play-workspace');grid.dataset.phase=phase;board.classList.add('board-column');side.classList.add('workspace-column');
 document.body.classList.add('in-match');placeWorkspaceRole();
 // In small viewports, the original action control remains immediately after the board.
 side.prepend(command);
 const context=document.createElement('section');context.className='workspace-context panel';
 const tabs=document.createElement('div');tabs.className='workspace-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Spielinformationen');
 const specs=[['chat',phase==='night'?'Spielleitung':'Gespräch',[chat],'◉'],['chronicle','Chronik',reference,'≡'],['private','Privat',[role],'◇']];
 if(room.length)specs.push(['room','Raum',room,'⌂']);
 if(!specs.some(x=>x[0]===workspaceTab))workspaceTab='chat';
 const panels=new Map(),buttons=new Map();
 context.append(tabs);
 for(const [id,title,nodes,icon] of specs){
  const button=document.createElement('button');button.type='button';button.id='workspace-tab-'+id;button.setAttribute('role','tab');button.setAttribute('aria-controls','workspace-panel-'+id);button.innerHTML=`<span aria-hidden="true">${icon}</span><b>${title}</b>`;tabs.append(button);buttons.set(id,button);
  const panel=document.createElement('div');panel.id='workspace-panel-'+id;panel.className='workspace-pane';panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);
  panel.append(...nodes);context.append(panel);panels.set(id,panel);
  if(id==='chat'){const h=chat.querySelector('h2');if(h)h.textContent=phase==='night'?'Spielleitung':'Dorfgespräch';}
  if(id==='chronicle')panel.querySelectorAll('.chronicle,.evidence,.mayor-history').forEach(x=>x.open=true);
  button.addEventListener('click',()=>activate(id,true));
  button.addEventListener('keydown',e=>{let i=specs.findIndex(x=>x[0]===id);if(e.key==='ArrowRight')i=(i+1)%specs.length;else if(e.key==='ArrowLeft')i=(i+specs.length-1)%specs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=specs.length-1;else return;e.preventDefault();activate(specs[i][0],true);buttons.get(specs[i][0]).focus();});
 }
 function activate(id,interactive=false){
  const log=chat.querySelector('#log');
  if(interactive&&workspaceTab==='chat'&&id!=='chat'&&log)workspaceChatScroll={top:log.scrollTop,bottom:log.scrollHeight-log.scrollTop-log.clientHeight<35};
  workspaceTab=id;
  for(const [k,panel] of panels){const active=k===id;panel.hidden=!active;const button=buttons.get(k);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;}
  if(interactive&&id==='chat'&&log)log.scrollTop=workspaceChatScroll&&!workspaceChatScroll.bottom?workspaceChatScroll.top:log.scrollHeight;
 }
 side.append(context);activate(workspaceTab);
 // Each panel stays in the DOM during switching, so draft text and input selection survive.
}
function resetWorkspace(){workspaceKey=null;workspacePhase=null;workspaceTab='chat';workspaceChatScroll=null;document.body.classList.remove('in-match');document.querySelector('body>header .my-role-trigger')?.remove();}

function mountPolish(phase,stage,selection,selectedName){
 const scene=document.querySelector('.scene');if(!scene)return;
 const light=phase!=='night'?'day':stage==='sleep'?'dusk':stage==='resolve'?'dawn':'night';
 scene.dataset.light=light;if(previousLight!==null&&previousLight!==light)scene.classList.add('light-change');previousLight=light;
 const cue=phase+':'+(stage||'')+':'+scene.classList.contains('eyes-closed');if(cue!==previousCue){scene.classList.add('phase-arrival');previousCue=cue;}
 quickObserver?.disconnect();if(quickResize)window.removeEventListener('resize',quickResize);quickResize=null;
 document.body.classList.remove('has-quick-confirm');document.querySelector('.quick-confirm')?.remove();
 if(selection==null||!['discussion','vote','night','hunter'].includes(phase))return;
 const actions=document.querySelector('.command .actions');
 const target=actions?.querySelector('button.primary[data-act="confirm"],button.primary[data-act="vote"],button.primary[data-act="night"],button.primary[data-act="hunter"],button.primary[data-act="bondFirst"]');
 // Only offer the same currently enabled confirmation. No alternative or automatic decision.
 if(!target||target.disabled||typeof IntersectionObserver!=='function')return;
 const dock=document.createElement('div');dock.className='quick-confirm';dock.hidden=true;dock.setAttribute('role','group');dock.setAttribute('aria-label','Auswahl bestätigen');
 const label=document.createElement('span');const choice=phase==='discussion'?actions.querySelector('.choice.active')?.textContent:null;label.textContent=(choice||'Ausgewählt')+': '+selectedName;
 const button=document.createElement('button');button.className='primary';button.type='button';button.textContent=target.textContent;button.setAttribute('aria-label',target.textContent+' – '+label.textContent);button.addEventListener('click',()=>{if(target.isConnected&&!target.disabled)target.click()});dock.append(label,button);document.body.append(dock);
 function update(){if(!dock.isConnected)return;const rect=target.getBoundingClientRect(),mobile=window.matchMedia('(max-width:560px)').matches;const show=mobile&&rect.bottom>window.innerHeight-6&&!target.disabled&&document.activeElement?.id!=='chat';dock.hidden=!show;document.body.classList.toggle('has-quick-confirm',show);}
 quickObserver=new IntersectionObserver(update,{threshold:[0,1]});quickObserver.observe(target);quickResize=update;window.addEventListener('resize',update);update();
}
function resetPolish(){resetWorkspace();lastBallotReportKey=null;clearDialogueTimer();dialogueResume=null;previousLight=null;previousCue=null;quickObserver?.disconnect();if(quickResize)window.removeEventListener('resize',quickResize);quickResize=null;document.querySelector('.quick-confirm')?.remove();document.body.classList.remove('has-quick-confirm');}

// A personal card is rendered from the viewer's own role only, never from other players.
let personalRoleKey=null,personalRolePhase=null,personalRoleDialog=null,personalRoleIntro=false,personalRoleOnClose=null;
// A completed ballot only: never use the live ballot map or private roles of active residents.
function ballotReportData(s){
  const runoff=s.phase==='vote'&&Array.isArray(s.runoff)&&s.runoff.length>1;
  const history=(s.history||[]).at(-1);
  const final=s.phase==='result'||(s.phase==='hunter'&&s.hunterAfter==='result');
  if(!runoff&&(!final||history?.round!==s.round))return null;
  const votes=runoff?s.lastVotes:history.votes;
  if(!Array.isArray(votes)||!votes.length)return null;
  const counts=new Map();let abstentions=0,weighted=0;
  for(const v of votes){if(v.to==null){abstentions++;continue;}const weight=v.weight===2?2:1;weighted+=weight;counts.set(v.to,(counts.get(v.to)||0)+weight);}
  const ranked=[...counts].map(([id,count])=>({id,count})).sort((a,b)=>b.count-a.count||a.id-b.id);
  return {runoff,ranked,abstentions,weighted,total:votes.length,removed:runoff?null:history.removed,second:!runoff&&!!history.firstBallot};
}
function ballotReportMarkup(s){
  const d=ballotReportData(s);if(!d)return '';
  const person=id=>s.people.find(p=>p.id===id);
  const removed=d.removed==null?null:person(d.removed);
  const title=d.runoff?'Gleichstand – Stichwahl':removed?removed.name+' scheidet aus':d.ranked.length?'Gleichstand – niemand scheidet aus':'Keine gültige Stimme – niemand scheidet aus';
  const labels={wolf:'Werwolf',seer:'Seherin',guard:'Wächter',witch:'Hexe',scout:'Späher',cupid:'Amor',hunter:'Jäger',villager:'Dorfbewohner'};
  const role=removed&&!removed.alive&&labels[removed.role];
  const max=d.ranked[0]?.count||1;
  const key=[s.code||'solo',s.match||0,s.round,d.runoff?'first':d.second?'runoff':'result',...d.ranked.map(r=>r.id+':'+r.count),d.abstentions].join('|');
  return `<section class="ballot-report" data-ballot-key="${esc(key)}" aria-label="Öffentliches Abstimmungsergebnis"><div class="ballot-report-head"><div><small>${d.runoff?'Erste Wahl':d.second?'Stichwahl · Ergebnis':'Dorfabstimmung · Ergebnis'} · Tag ${s.round}</small><h2>${esc(title)}</h2><p>${d.total-d.abstentions} von ${d.total} Bewohnern haben gewählt · ${d.abstentions} Enthaltung${d.abstentions===1?'':'en'}${d.weighted>d.total-d.abstentions?' · Bürgermeisterstimme zählt doppelt':''}</p></div>${role?`<div class="ballot-revealed">${roleArt(removed.role)}<span>${esc(role)}</span></div>`:''}</div>${d.ranked.length?`<div class="ballot-ranks">${d.ranked.map(r=>`<div class="ballot-rank ${r.count===max?'leading':''}" ${d.runoff&&r.count===max?'data-finalist="true"':''}><div class="ballot-rank-label"><span>${esc(person(r.id)?.name||'Bewohner')}</span><b>${r.count}</b></div><div class="ballot-meter" aria-hidden="true"><i style="--vote-width:${100*r.count/max}%"></i></div></div>`).join('')}</div>`:''}</section>`;
}
let lastBallotReportKey=null;
function mountBallotReport(){const panel=document.querySelector('.ballot-report');if(!panel)return;if(panel.dataset.ballotKey!==lastBallotReportKey){lastBallotReportKey=panel.dataset.ballotKey;panel.classList.add('ballot-new');}}

function morningMarkup(s){
  const m=s.morning;
  if(!m||m.round!==s.round||!['discussion','hunter'].includes(s.phase)||s.phase==='hunter'&&s.hunterAfter&&s.hunterAfter!=='discussion')return '';
  const removed=m.removed.map(id=>s.people.find(p=>p.id===id)).filter(p=>p&&!p.alive&&p.role);
  const labels={wolf:'Werwolf',seer:'Seherin',guard:'Wächter',witch:'Hexe',scout:'Späher',cupid:'Amor',hunter:'Jäger',villager:'Dorfbewohner'};
  return `<section class="morning-report" aria-label="Öffentliche Morgennachricht"><div class="morning-heading"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 35h40M10 41h28M12 30a12 12 0 0 1 24 0M24 7v7M8 15l5 5m27-5-5 5M3 26h6m30 0h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><div><span>Morgengrauen · Tag ${s.round}</span><strong>${removed.length===0?'Niemand ist heute Nacht ausgeschieden':removed.length===1?'Ein Bewohner ist ausgeschieden':removed.length+' Bewohner sind ausgeschieden'}</strong></div></div>${removed.length?`<div class="morning-roles">${removed.map(p=>`<div class="morning-resident ${p.role==='wolf'?'morning-wolf':''}">${roleArt(p.role)}<div><b>${esc(p.name)}</b><small>${esc(labels[p.role]||'Unbekannt')}</small></div></div>`).join('')}</div>`:''}</section>`;
}
function ownRoleButton(role,title){return `<button type="button" class="my-role-trigger" aria-haspopup="dialog" aria-label="Meine Rollenkarte: ${esc(title)}">${roleArt(role)}<span><small>Meine Rolle</small><b>${esc(title)}</b></span></button>`;}
function closePersonalRole(){if(personalRoleDialog?.open)personalRoleDialog.close();personalRoleIntro=false;}
function resetPersonalRole(){closePersonalRole();personalRoleDialog?.remove();personalRoleDialog=null;personalRolePhase=null;personalRoleOnClose=null;}
function syncPersonalRole({key,phase,round,stage,role,title,description,mixed=false,onClose=null,online=false}){
 const trigger=document.querySelector('.my-role-trigger');if(!trigger)return;
 const turn=phase+':'+round+':'+(stage||'');const fresh=personalRoleKey!==key;
 if(fresh||personalRolePhase!==turn)closePersonalRole();
 personalRoleKey=key;personalRolePhase=turn;personalRoleOnClose=onClose;
 if(!personalRoleDialog){const d=document.createElement('dialog');d.className='personal-role-dialog';d.setAttribute('aria-labelledby','own-role-title');d.addEventListener('close',()=>{personalRoleIntro=false;personalRoleOnClose?.();});document.body.append(d);personalRoleDialog=d;}
 const show=(intro=false)=>{const d=personalRoleDialog;if(!d||d.open)return;const team=mixed?'bond':role==='wolf'?'wolf':'village';d.dataset.team=team;d.innerHTML=`<div class="card-face" style="--card-color:${(roleColors[role]||roleColors.villager)[0]};--card-edge:${(roleColors[role]||roleColors.villager)[1]}"><span class="role-kicker">Deine geheime Rolle</span>${roleArt(role)}<h2 id="own-role-title">${esc(title)}</h2><span class="card-team">${team==='bond'?'Geheimes Duo':team==='wolf'?'Team Werwölfe':'Team Dorf'}</span><p>${esc(description)}</p><p class="card-goal">${team==='bond'?'Gewinnt gemeinsam, wenn ihr als Letzte übrig bleibt.':team==='wolf'?'Dein Ziel: Gewinne mit dem Rudel.':'Dein Ziel: Entlarve alle Werwölfe.'}</p></div><p class="role-private-note">Nur du siehst diese Karte.${online&&intro?' Die Nacht beginnt automatisch.':''}</p><button type="button" class="primary role-close" autofocus>${intro?'Verstanden':'Zurück zum Dorf'}</button>`;d.querySelector('.role-close').addEventListener('click',()=>d.close());personalRoleIntro=intro;d.showModal();};
 trigger.addEventListener('click',()=>show(false));
 if(fresh&&phase==='night'&&round===1&&stage==='sleep')show(true);
}
