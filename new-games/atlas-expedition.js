/* Puzzle Atlas Expeditions v1: deterministic, asymmetric puzzles derived from a shared seed.
   No puzzle definitions are persisted; only the seed, collected items and solved rooms. */
(function(root){
'use strict';
const CHAPTERS=['Bernsteinarchiv','Versunkene Schleuse','Spiegelobservatorium','Uhrwerkstadt','Hängende Gärten','Sternenbibliothek','Unterirdisches Labyrinth','Versunkene Katakomben','Schwebende Zitadelle','Ewiges Uhrwerk','Schwarzes Archiv','Kern des Atlas'];
const ROOMS=16,TOTAL=CHAPTERS.length*ROOMS;
const TYPES=['Zahlenlogik','Rechenwerk','Geheimschrift','Mengenlogik','Reihenfolge','Koordinaten','Binärcode','Muster','Waage','Kakuro','Nonogramm','Schalterfeld','Sudoku','Wahrheitstafel','Routenplanung','Matrix','Prüfsumme','Wortlabor'];
const items=['Messingschlüssel','Prismenlinse','Zahnrad','Sternenkarte','Magnetsiegel','Kristall','Kompass','Runenplatte','Spiegelscherbe','Archivmarke','Ventilrad','Datenkapsel'];
const objects=['Riss im Mauerwerk','Beschädigter Sockel','Kartenkasten','Wandnische','Bodenplatte','Verrostete Truhe'];
function rng(seed){let h=2166136261;for(const c of seed){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return n=>{h^=h<<13;h^=h>>>17;h^=h<<5;return (h>>>0)%n}}
const seq=n=>Array.from({length:n},(_,i)=>i);
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function runs(a){const out=[];let len=0;for(const bit of [...a,0]){if(bit)len++;else if(len){out.push(len);len=0}}return out.join(',')||'0'}
function nonogram(size,r){
 const patterns=seq(1<<size).map(v=>seq(size).map(j=>(v>>j)&1));const byRun=new Map();for(const p of patterns){const k=runs(p);if(!byRun.has(k))byRun.set(k,[]);byRun.get(k).push(p)}
 for(let trial=0;trial<30;trial++){
  const rows=seq(size).map(()=>patterns[r(patterns.length)]),rowHints=rows.map(runs),cols=seq(size).map(j=>runs(rows.map(row=>row[j])));let solutions=0;
  function visit(i,candidates){if(solutions>1)return;if(i===size){solutions++;return}for(const row of byRun.get(rowHints[i])){const next=candidates.map((list,j)=>list.filter(col=>col[i]===row[j]));if(next.every(list=>list.length))visit(i+1,next)}}
  visit(0,cols.map(c=>byRun.get(c)));if(solutions===1&&rows.flat().some(Boolean))return {bits:rows.flat(),rows:rowHints,cols};
 }
 const lengths=shuffle(seq(size).map(j=>j+1),r),rows=lengths.map(len=>seq(size).map(j=>+(j<len)));return {bits:rows.flat(),rows:rows.map(runs),cols:seq(size).map(j=>runs(rows.map(row=>row[j])))};
}
const norm=v=>String(v).toUpperCase().replace(/[^A-Z0-9ÄÖÜ-]/g,'');
const clue=(seed,role,i)=>String(1000+rng(seed+':signal:'+role+':'+i)(9000));
function hidden(seed,role,i){const r=rng(seed+':item:'+role+':'+i);return {name:items[(i/4+role*5|0)%items.length],where:r(objects.length)}}
function puzzle(seed,role,i){
 const chapter=Math.floor(i/ROOMS),slot=i%4,r=rng(seed+':p:'+role+':'+i),n=chapter+1;
 const pick=(min,max)=>min+r(max-min+1),type=(r(TYPES.length)+i+role*7)%TYPES.length;
 const a=pick(3,8+n),b=pick(2,7+n),c=pick(2,9+n),d=pick(3,7+n);
 let question='',answer='',hint='',grid=null,options=null;
 if(slot===2){
  const v=clue(seed,1-role,i-2),offset=pick(7,40+n*9),m=pick(2,4+n),variant=r(5),prefix='Funkempfänger '+(i+1)+': Dein Partner hat in Raum '+(i-1)+' eine vierstellige Kennung gefunden. ';
  if(variant===0){question=prefix+'Multipliziere sie mit '+m+', addiere '+offset+' und gib die letzten vier Ziffern ein.';answer=String((Number(v)*m+offset)%10000).padStart(4,'0')}
  else if(variant===1){const digits=[...v].map(Number);question=prefix+'Bilde die Summe aus den Quadraten aller vier Ziffern, multipliziere mit '+m+' und addiere '+offset+'.';answer=String(digits.reduce((a,b)=>a+b*b,0)*m+offset)}
  else if(variant===2){const order=shuffle(seq(4),r);question=prefix+'Lies ihre Ziffern in dieser Reihenfolge: '+order.map(j=>j+1).join(', ')+'. Addiere zu jeder Ziffer '+m+' modulo 10, ohne Übertrag.';answer=order.map(j=>(Number(v[j])+m)%10).join('')}
  else if(variant===3){question=prefix+'Interpretiere die vier Ziffern als A, B, C, D. Berechne (A × '+m+' + B) × (C + 1) + D + '+offset+'.';const [A,B,C,D]=[...v].map(Number);answer=String((A*m+B)*(C+1)+D+offset)}
  else{question=prefix+'Kehre ihre Ziffernfolge um, addiere die ursprüngliche Zahl und berechne den Rest bei Division durch '+(m+13)+'.';answer=String((Number(v)+Number([...v].reverse().join('')))%(m+13))}
  hint='Die Kennung steht im Hinweisarchiv deines Partners.';
  return {type:'Funkrätsel',question,answer,hint,dependency:i-2};
 }
 switch(type){
 case 0:{const x=pick(4,17+n*2),y=pick(3,12+n),z=pick(2,9+n);question='Drei positive ganze Zahlen X, Y, Z erfüllen:\nX + Y = '+(x+y)+'\nY + Z = '+(y+z)+'\n'+a+'X − Z = '+(a*x-z)+'\nGesucht: X · Y + Z.';answer=x*y+z;hint='Setze Y und Z mithilfe der ersten beiden Gleichungen ein.';break}
 case 1:{const x=pick(5,14+n);question='Die Maschine führt nacheinander aus: × '+a+', + '+b+', × '+c+', − '+d+'. Am Ausgang steht '+((x*a+b)*c-d)+'. Welcher Eingangswert war eingestellt?';answer=x;hint='Kehre die Operationen in umgekehrter Reihenfolge um.';break}
 case 2:{const word=shuffle(['ATLAS','PRISMA','ANKER','KOMPASS','ORBIT','KRYPTA','DELTA','FACKEL','VENTIL','KRISTALL','SIGNAL','PORTAL'],r)[0],shift=pick(1,9+n),enc=[...word].map(ch=>String.fromCharCode(65+(ch.charCodeAt(0)-65+shift)%26)).join('');question='Caesar-Chiffre: '+enc+'\nJeder Buchstabe wurde um '+shift+' Stellen im Alphabet nach rechts verschoben. Entschlüssle das Wort.';answer=word;hint='A folgt nach Z; zum Entschlüsseln nach links gehen.';break}
 case 3:{const both=pick(4,12+n),onlyA=pick(8,20+n),onlyB=pick(6,18+n),none=pick(3,10+n);question='Unter '+(both+onlyA+onlyB+none)+' Archivkarten haben '+(both+onlyA)+' ein Dreieck, '+(both+onlyB)+' einen Kreis und '+both+' beide Zeichen. Wie viele haben keines?';answer=none;hint='Ziehe die doppelt gezählten Karten einmal ab.';break}
 case 4:{const labels=shuffle(['A','B','C','D','E','F'].slice(0,4+Math.floor(n/3)),r);let constraints=shuffle(labels.slice(0,-1).map((v,j)=>v+' liegt unmittelbar vor '+labels[j+1]),r);question='Ordne die Siegel von links nach rechts.\n'+constraints.join('\n')+'\nGib die Buchstaben in Reihenfolge ein.';answer=labels.join('');hint='Suche das einzige Siegel, das keinen direkten Vorgänger hat.';break}
 case 5:{const x=pick(1,8),y=pick(1,8),turn=pick(1,4),dx=pick(2,5+n),dy=pick(2,5+n);let px=x,py=y;for(let j=0;j<turn;j++)[px,py]=[-py,px];question='Start ('+x+', '+y+'). Drehe den Punkt '+turn+'-mal um 90° gegen den Uhrzeigersinn um den Ursprung. Verschiebe danach um ('+dx+', '+dy+'). Gib X,Y ein.';answer=px+dx+','+(py+dy);hint='Eine Linksdrehung bildet (x,y) auf (−y,x) ab.';break}
 case 6:{const v=pick(32,127+n*32);question='Wandle die Binärzahl '+v.toString(2)+' in eine Dezimalzahl um. Addiere anschließend '+a+' × '+b+'.';answer=v+a*b;hint='Die Stellenwerte von rechts sind 1, 2, 4, 8 …';break}
 case 7:{let v=pick(1,9),step=pick(2,5),delta=pick(1,4);const line=[v];for(let j=0;j<5;j++){v+=step+j*delta;line.push(v)}question='Welche Zahl folgt? '+line.join(' · ')+' · ?';answer=v+step+5*delta;hint='Betrachte die Differenzen zwischen benachbarten Zahlen.';break}
 case 8:{const x=pick(3,15+n),y=pick(2,10+n);question='Waage I: '+a+' rote Gewichte + '+b+' blaue = '+(a*x+b*y)+' g.\nWaage II: '+(a+1)+' rote + '+b+' blaue = '+((a+1)*x+b*y)+' g.\nWie schwer sind '+c+' rote und '+d+' blaue Gewichte zusammen?';answer=c*x+d*y;hint='Subtrahiere die beiden Wägungen.';break}
 case 9:{const x=pick(1,9),y=pick(1,9),z=pick(1,9),w=pick(1,9);question='Zahlenkreuz (2×2):\nA B | '+(x+y)+'\nC D | '+(z+w)+'\n↓ ↓\n'+(x+z)+' '+(y+w)+'\nA = '+x+'. Jede Zeile und Spalte muss die angegebene Summe haben. Gib A,B,C,D ein.';answer=[x,y,z,w].join(',');hint='Beginne in der ersten Zeile.';break}
 case 10:{const size=5+Math.min(2,Math.floor(n/4)),non=nonogram(size,r);question='Nonogramm: Male die schwarzen Felder. Zahlen am Rand geben die Längen der getrennten schwarzen Blöcke an.';answer=non.bits.join('');grid={kind:'binary',size,rows:non.rows,cols:non.cols};hint='Vergleiche zuerst Zeilen und Spalten mit langen Blöcken oder wenigen möglichen Anordnungen.';break}
 case 11:{const size=4+Math.floor(n/2),press=shuffle(seq(size),r).slice(0,Math.min(size-1,2+Math.floor(n/2))),bits=seq(size).map(()=>0);for(const j of press){bits[j]^=1;if(j+1<size)bits[j+1]^=1}question='Schalterreihe: '+bits.join(' ')+'\nEin Schalter kippt sich und seinen rechten Nachbarn. Schalte alle Lampen aus. Gib die Nummern der einmal zu drückenden Schalter von links nach rechts ein.';answer=press.sort((x,y)=>x-y).map(j=>j+1).join(',');hint='Beginne ganz links; spätere Schalter beeinflussen frühere nicht.';break}
 case 12:{const nums=shuffle([1,2,3,4],r),pattern=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0].map(j=>nums[j]),blank=shuffle(seq(16),r).slice(0,2);while(Math.floor(blank[0]/4)===Math.floor(blank[1]/4))blank[1]=(blank[1]+4)%16;blank.sort((a,b)=>a-b);question='Mini-Sudoku: Jede Zeile, Spalte und jeder 2×2-Block enthält 1–4.\n'+seq(4).map(j=>pattern.slice(j*4,j*4+4).map((v,k)=>blank.includes(j*4+k)?'□':v).join('  ')).join('\n')+'\nGib die beiden Lücken in Lesereihenfolge ein.';answer=blank.map(j=>pattern[j]).join(',');hint='In jeder betroffenen Zeile fehlt genau eine Zahl.';break}
 case 13:{const target=pick(1,4);const claims=seq(4).map(j=>'Person '+(j+1)+': Die Kapsel liegt '+(j+1===target?'in Fach '+target:'nicht in Fach '+target));question='Genau eine Aussage ist wahr. Welches Fach 1–4 enthält die Kapsel?\n'+claims.join('\n');answer=target;hint='Teste die vier möglichen Fächer: drei Aussagen sind identisch.';break}
 case 14:{const costs=[a,b,c,d,pick(2,10+n),pick(2,10+n)];question='Du musst vom Eingang E zum Ziel Z. Einbahnwege mit Kosten:\nE→A '+costs[0]+', E→B '+costs[1]+'\nA→Z '+costs[2]+', B→Z '+costs[3]+'\nA→B '+costs[4]+', B→A '+costs[5]+'\nWas kostet der günstigste Weg?';answer=Math.min(costs[0]+costs[2],costs[1]+costs[3],costs[0]+costs[4]+costs[3],costs[1]+costs[5]+costs[2]);hint='Vergleiche die direkten und die über beide Zwischenstationen führenden Wege.';break}
 case 15:{const x=pick(2,12+n),y=pick(2,12+n);question='Matrixwerk: [ '+a+'  '+b+' ; '+c+'  '+d+' ] · [ '+x+' ; '+y+' ]. Berechne die beiden Ausgabewerte (Zeilenprodukte) und gib sie in Reihenfolge ein.';answer=(a*x+b*y)+','+(c*x+d*y);hint='Multipliziere jede Zeile elementweise mit dem Vektor und addiere.';break}
 case 16:{const values=seq(5+Math.floor(n/2)).map(()=>pick(1,9));question='Prüfsumme: '+values.join(' ')+'\nMultipliziere die Ziffer an Position 1 mit 1, an Position 2 mit 2 usw. Addiere alles. Gib den Rest bei Division durch '+(a+3)+' ein.';answer=values.reduce((sum,v,j)=>sum+v*(j+1),0)%(a+3);hint='Rest = Summe minus das größte passende Vielfache des Divisors.';break}
 case 17:{const words=shuffle(['ANKER','KISTE','LAMPE','KARTE','PRISMA','SIEGEL','ZAHNRAD','KOMPASS'],r).slice(0,4);const order=shuffle(seq(4),r);question='Wortlabor: '+words.map((w,j)=>(j+1)+': '+w).join(' | ')+'\nLies aus Wort '+(order[0]+1)+' den 1., aus Wort '+(order[1]+1)+' den 2., aus Wort '+(order[2]+1)+' den 3. und aus Wort '+(order[3]+1)+' den 4. Buchstaben. Gib das Codewort ein.';answer=order.map((j,k)=>words[j][k]).join('');hint='Die Reihenfolge der Wörter ist vorgegeben.';break}
 }
 return {type:TYPES[type],question,answer:String(answer),hint,grid,options};
}
function stage(state){const count=(p,i)=>!!p?.solved?.['r'+i];for(let start=0;start<TOTAL;start+=4){if(![0,1].every(role=>seq(4).every(j=>count(state?.players?.['p'+role],start+j))))return start}return TOTAL}
function unlocked(state,role,i){const start=stage(state);return i>=0&&i<TOTAL&&(i<start||i<start+4)}
function check(seed,role,i,value){const p=puzzle(seed,role,i);if(p.answer.includes(','))return String(value).trim().split(/[ ,;]+/).map(x=>x.replace(/^\+/,'')).join(',')===p.answer;return norm(value)===norm(p.answer)}
const api={CHAPTERS,ROOMS,TOTAL,TYPES,items,objects,clue,hidden,puzzle,stage,unlocked,check,rng};
root.AtlasExpedition=api;if(typeof module!=='undefined')module.exports=api;
})(globalThis);
