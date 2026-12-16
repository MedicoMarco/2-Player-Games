/* 20 independent logic problem families × 50 deterministic instances. */
(function(B){
'use strict';
const add=(d,q,a,w,tag)=>B.add('logic',d,q,String(a),w.map(String),tag);
function num(d,q,a,w,tag){let v=[...new Set(w.filter(x=>x!==a))];for(let j=1;v.length<3;j++)if(!v.includes(a+j))v.push(a+j);add(d,q,a,v.slice(0,3),tag)}
const names=['Ada','Ben','Clara','David','Emma','Finn','Greta','Hannes','Ida','Jonas','Klara','Leo','Mira','Noah','Oskar','Paula','Rosa','Simon','Tara','Vincent','Wanda','Yara','Zoe','Anton','Lina','Milan','Nora','Ruben','Sofia','Theo','Jana','Luca','Marie','Nils','Olivia','Pia','Quinn','Robin','Sam','Timo','Uma','Vera','Will','Xenia','Yann','Zara','Amir','Dora','Elias','Fiona','Hugo','Ina','Juri','Kian','Lara','Maja','Nele','Ria','Sara','Toni'];
const week=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const mod=(a,b)=>((a%b)+b)%b;
const weekday=(d,text,start,offset,tag)=>{const a=week[mod(start+offset,7)];add(d,text,a,[week[mod(start+offset-1,7)],week[mod(start+offset+1,7)],week[mod(start+offset+3,7)]],tag)};
for(let i=0;i<50;i++){
 const a=names[i],b=names[i+1],c=names[i+2],d=names[i+3],e=names[i+4];
 add('e',a+' ist älter als '+b+', '+c+' ist älter als '+a+' und '+d+' ist jünger als '+b+'. Wer ist am ältesten?',c,[a,b,d],'age-order');
 add('e',a+' sitzt links von '+b+', '+c+' rechts von '+b+' und '+d+' rechts von '+c+'. Wer sitzt an zweiter Stelle von links?',b,[a,c,d],'seat-order');
 const p=i+3,step=2+i%8;
 num('e','Welche Zahl folgt in dieser Folge: '+[p,p+step,p+2*step,p+3*step,p+4*step].join(', ')+'?',p+5*step,[p+4*step+1,p+6*step,p+5*step+1],'constant-step');
 const start=i%7,days=i+9;
 weekday('e','Heute ist '+week[start]+'. Welcher Wochentag ist in '+days+' Tagen?',start,days,'calendar');
 const width=i+6,pos=2+i%5;
 num('e','In einer Reihe stehen '+width+' Kisten. Eine Kiste ist die '+pos+'. von links. An welcher Position steht sie von rechts?',width-pos+1,[width-pos,width-pos+2,pos],'reverse-position');
 const rank=i+5,after=i%9+3;
 num('m','Bei einer Rangliste ohne Gleichstände gibt es '+(rank+after)+' Teilnehmer. '+a+' liegt auf Platz '+rank+'. Wie viele Teilnehmer stehen hinter '+a+'?',after,[after+1,after-1,rank],'rank');
 const left=i+3,right=i+8,common=i%3+1;
 num('m','In einer Gruppe lesen '+left+' Personen Zeitung A und '+right+' Zeitung B. '+common+' lesen beide. Wie viele lesen mindestens eine der beiden Zeitungen?',left+right-common,[left+right,left+right+common,right-common],'sets');
 const q=i+2,delta=2+i%7;
 num('m','Welche Zahl fehlt in der Folge '+[q,q+delta,q+delta+1,q+2*delta+1,q+2*delta+2].join(', ')+', …? Die Abstände wechseln zwischen +'+delta+' und +1.',q+3*delta+2,[q+3*delta+1,q+2*delta+3,q+3*delta+3],'alternation');
 const start2=i%7,offset=2*i+11;
 weekday('m','Ein Termin findet '+offset+' Tage vor einem '+week[start2]+' statt. Welcher Tag ist der Termin?',start2,-offset,'calendar-back');
 const row=3+i%5,col=i+4;
 num('m','Ein Raster hat '+row+' Zeilen mit jeweils '+col+' Plätzen. Die letzte Spalte bleibt frei. Wie viele Plätze können belegt werden?',row*(col-1),[row*col-1,row*col-col,(row-1)*(col-1)],'grid');
 const s=1+i%5,end=i+6;
 num('m','Eine Lampe blinkt alle '+s+' Sekunden, erstmals bei Sekunde 0. Wie oft hat sie bis einschließlich Sekunde '+end+' geblinkt?',Math.floor(end/s)+1,[Math.floor(end/s),Math.floor(end/s)+2,end*s],'event-count');
 const total=i+8,known=2+i%4;
 num('m','In einer Schachtel sind '+total+' Karten. '+known+' Karten sind rot, alle übrigen entweder blau oder grün. Mindestens eine ist grün. Wie viele blaue Karten sind höchstens möglich?',total-known-1,[total-known,total-known+1,total-1],'maximum');
 add('m',a+' kommt vor '+b+'. '+c+' kommt nach '+b+'. '+d+' kommt vor '+a+'. '+e+' kommt nach '+c+'. Wer kommt genau in der Mitte?',b,[a,c,d],'five-order');
 add('m','Wenn '+a+' den Bus nimmt, kommt '+b+' mit. Wenn '+b+' mitkommt, nimmt '+c+' auch den Bus. '+a+' nimmt den Bus. Was folgt zwingend?',c+' nimmt den Bus',[c+' nimmt den Bus nicht',b+' nimmt den Bus nicht',a+' fährt allein'],'implication');
 const boxes=i+5,colors=3+i%4;
 num('m','Es gibt '+boxes+' Schubladen. In jeder liegen '+colors+' verschiedenfarbige Karten. Wie viele Karten muss man mindestens ziehen, um sicher zwei aus derselben Schublade zu haben?',boxes+1,[boxes,colors+1,boxes*colors],'pigeonhole');
 const k=i+3,inc=3+i%6;
 num('h','Setze die Folge fort: '+[k,k+inc,k+2*inc+1,k+3*inc+3,k+4*inc+6].join(', ')+'; jeder Abstand steigt um eins.',k+5*inc+10,[k+5*inc+6,k+5*inc+9,k+5*inc+11],'growing-step');
 const a1=2+i%5,a2=3+i%7,nn=i+5;
 const seq=[nn,nn+a1,nn+a1*a2,nn+a1*a2+a1,nn+a1*a2*a2];
 // Two interleaved streams share the multiplication rule for their offsets.
 num('h','Welche Zahl folgt: '+seq.join(', ')+'? Jedes Glied an gerader Position ist das unmittelbar vorangehende Glied + '+a1+'.',seq[4]+a1,[seq[4]+a2,seq[4]*a2,seq[4]+a1+1],'interleaved');
 const t1=2+i%5,t2=3+i%7;
 const gcd=(x,y)=>y?gcd(y,x%y):x,lcm=t1*t2/gcd(t1,t2);
 const period=i+2;
 num('h','Zwei Signale starten gleichzeitig nach '+period+' Minuten. Danach wiederholen sie sich alle '+t1+' bzw. '+t2+' Minuten. In welcher Minute ertönen beide erstmals nach dem Start erneut gleichzeitig?',period+lcm,[period+t1+t2,period+lcm*2,period+lcm-1],'lcm');
 const n=i+7,r=2+i%4;
 num('h','In einem Team mit '+n+' Personen kennt jede Person genau '+(n-1)+' andere. '+r+' Personen verlassen das Team. Wie viele gegenseitige Bekanntschaftspaare bleiben?',(n-r)*(n-r-1)/2,[(n-r)*(n-r-1),n*(n-1)/2-r,(n-r+1)*(n-r)/2],'pairs');
 const cap=i+5,extra=2+i%4;
 num('x','Ein Code besteht aus drei verschiedenen Symbolen aus '+cap+' möglichen Symbolen. Die Reihenfolge zählt. '+extra+' bestimmte erste Symbole sind ausgeschlossen. Wie viele Codes sind möglich?',(cap-extra)*(cap-1)*(cap-2),[cap*(cap-1)*(cap-2),(cap-extra)**3,(cap-extra)*(cap-extra-1)*(cap-extra-2)],'restricted-arrangements');
}
})(globalThis.QuizBankBuilder);
