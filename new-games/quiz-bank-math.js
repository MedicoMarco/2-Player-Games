/* Numerically generated, exact-answer tasks: 25 mathematical skills × 40 distinct instances.
   Each family uses deterministic values and formula-specific error choices, not random trivia. */
(function(B){
'use strict';
const add=(d,q,a,wrong,tag)=>B.add('math',d,q,String(a),wrong.map(String),tag);
const frac=(a,b)=>{const gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);const g=gcd(a,b);return (a/g)+'/'+(b/g)};
const nfmt=n=>String(Math.round(n*10000)/10000).replace('.',',');
function num(d,q,a,w,tag){const values=[...new Set(w.filter(x=>x!==a))];for(let j=1;values.length<3;j++)if(!values.includes(a+j))values.push(a+j);add(d,q,nfmt(a),values.slice(0,3).map(nfmt),tag)}
for(let i=0;i<40;i++){
 const a=13+3*i,b=7+(i*7)%29,c=4+i%9;
 num('e','Wie viel ist '+a+' + '+b+'?',a+b,[a+b+1,a+b-10,a+b+10],'addition');
 num('e','Berechne '+(a+100)+' − '+b+'.',a+100-b,[a+100+b,a+100-b+10,a+100-b-1],'subtraction');
 num('e','Wie viel ist '+(i+6)+' · '+c+'?',(i+6)*c,[(i+6)*(c-1),(i+6)*(c+1),(i+6)+c],'multiplication');
 num('e','Berechne '+((i+12)*c)+' ÷ '+c+'.',i+12,[i+11,i+13,(i+12)*c],'division');
 num('e','Ein Quadrat hat eine Seitenlänge von '+(i+4)+' cm. Wie groß ist sein Umfang in cm?',4*(i+4),[2*(i+4),(i+4)**2,4*(i+4)+4],'perimeter');
 num('e','Wie viele Minuten entsprechen '+(i+2)+' Stunden?',60*(i+2),[100*(i+2),30*(i+2),60*(i+2)+60],'time');
 const p=[5,10,15,20,25,30,35,40][i%8],base=20*(i+10);
 num('m','Wie viel sind '+p+' % von '+base+'?',base*p/100,[base*(100-p)/100,base*p/10,p+base],'percent');
 const price=100+20*i,discount=10+5*(i%7);
 num('m','Ein Preis von '+price+' € sinkt um '+discount+' %. Wie hoch ist der neue Preis in Euro?',price*(100-discount)/100,[price*discount/100,price+price*discount/100,price-discount],'discount');
 const x=i+2,k=2+i%8,r=3+i%11;
 num('m','Löse die Gleichung '+k+'x + '+r+' = '+(k*x+r)+'. Wie groß ist x?',x,[x+r,x-1,k*x],'linear');
 const u=i+3,v=5+i%13;
 num('m','Ein Rechteck ist '+u+' cm lang und '+v+' cm breit. Wie groß ist seine Fläche in cm²?',u*v,[2*(u+v),u+v,u*v+v],'area');
 const legsA=3*(i+1),legsB=4*(i+1);
 num('m','Ein rechtwinkliges Dreieck hat Katheten von '+legsA+' cm und '+legsB+' cm. Wie lang ist die Hypotenuse in cm?',5*(i+1),[legsA+legsB,legsB,6*(i+1)],'pythagoras');
 const m=i+2,n=3+i%7;
 num('m','Was ist '+m+'² − '+n+'²?',m*m-n*n,[(m-n)**2,m*m+n*n,2*(m-n)],'squares');
 const vals=[i+11,i+17,i+23,i+29,i+35];
 num('m','Wie groß ist das arithmetische Mittel von '+vals.join(', ')+'?',i+23,[i+17,i+29,i+25],'mean');
 const km=30+6*i,t=2+i%3;
 num('m','Ein Fahrzeug fährt gleichmäßig '+km+' km in '+t+' Stunden. Wie groß ist die mittlere Geschwindigkeit in km/h?',km/t,[km*t,km-t,km/t+5],'speed');
 const den=2*(i+5)+1,nn=i+1;
 add('m','Kürze '+(nn*3)+'/'+(den*3)+' vollständig.',frac(nn,den),[frac(nn+1,den),frac(nn,den+1),frac(nn*3,den)],'fractions');
 const l=2+i%5,w=3+i%7,h=4+i;
 num('m','Ein Quader misst '+l+' cm × '+w+' cm × '+h+' cm. Wie groß ist sein Volumen in cm³?',l*w*h,[l*w+l*h+w*h,2*(l+w+h),l*w*h+h],'volume');
 const z=i+5,dx=2+i%5,dy=3+i%7;
 num('m','Eine Gerade geht durch (0, '+z+') und ('+dx+', '+(z+dy*dx)+'). Welche Steigung hat sie?',dy,[dy*dx,dx,z],'slope');
 const scale=100*(i+1),dist=2+i%9;
 num('m','Auf einer Karte im Maßstab 1:'+scale+' misst eine Strecke '+dist+' cm. Wie lang ist sie in Metern?',scale*dist/100,[scale*dist,scale*dist/1000,scale/100],'scale');
 const balls=5+i,red=1+i%4;
 add('m','In einer Urne liegen '+red+' rote und '+balls+' blaue Kugeln. Wie groß ist die Wahrscheinlichkeit, zufällig eine rote zu ziehen?',frac(red,balls+red),[frac(balls,balls+red),frac(red,balls+red+1),frac(red+1,balls+red)],'probability');
 const first=2+i,step=2+i%6,term=5+i%10;
 num('h','Eine arithmetische Folge beginnt bei '+first+' und steigt pro Schritt um '+step+'. Wie lautet ihr '+term+'. Glied?',first+(term-1)*step,[first+term*step,first+(term-2)*step,term*step],'sequence');
 const rt=i+2;
 num('h','Was ist die positive Lösung von x² = '+rt*rt+'?',rt,[rt+1,rt-1,rt*2],'quadratic');
 const cx=i+2,cy=i+5,s=cx+cy,diff=cx-cy;
 num('h','Es gilt x + y = '+s+' und x − y = '+diff+'. Bestimme y.',cy,[cx,s,cy+1],'linear-system');
 const root=i+3,coef=2+i%6;
 num('h','Für f(x) = '+coef+'x² gilt: Wie groß ist f′('+root+')?',2*coef*root,[coef*root,coef*root*root,2*coef],'derivative');
 const events=i+5,sel=2+i%2;
 const choose=(n,k)=>{let r=1;for(let j=1;j<=k;j++)r=r*(n-j+1)/j;return Math.round(r)};
 num('h','Aus '+events+' unterschiedlichen Objekten werden '+sel+' ohne Reihenfolge und ohne Wiederholung gewählt. Wie viele Auswahlen gibt es?',choose(events,sel),[choose(events,sel)*sel,events**sel,choose(events+1,sel)],'combinatorics');
 const kx=i+2,constant=3+i%7;
 num('x','Bestimme das bestimmte Integral von '+constant+'x über das Intervall [0; '+(2*kx)+'].',2*constant*kx*kx,[constant*kx*kx,4*constant*kx*kx,2*constant*kx],'integral');
}
})(globalThis.QuizBankBuilder);
