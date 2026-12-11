/* Results are explicitly confirmed by the player, never by remote overlay markup. */
(function(root){
 'use strict';
 let current=null;
 function choose({outcome,active,submit}){
  current?.remove();
  if(!active())return;
  const box=document.createElement('dialog');box.className='save-conflict-dialog';box.setAttribute('aria-label','Online-Ergebnis bestätigen');current=box;
  const heading=document.createElement('h2');heading.textContent='Online-Ergebnis bestätigen';
  const text=document.createElement('p');text.textContent='Dein Ergebnis: '+({w:'Sieg',l:'Niederlage',d:'Unentschieden'}[outcome])+'. Es wird nur gezählt, wenn beide Spieler dasselbe Ergebnis bestätigen.';
  const status=document.createElement('p');status.setAttribute('role','status');
  const yes=document.createElement('button'),no=document.createElement('button');yes.className=no.className='btn';yes.textContent='Bestätigen';no.textContent='Nicht bestätigen';yes.type=no.type='button';
  const close=()=>{if(box.open)box.close();box.remove();if(current===box)current=null};
  no.onclick=close;box.addEventListener('cancel',e=>{e.preventDefault();close()});
  yes.onclick=async()=>{if(!active()){close();return}yes.disabled=true;status.textContent='Ergebnis wird geprüft …';try{const result=await submit();status.textContent=result==='confirmed'?'Ergebnis bestätigt.':result==='pending'?'Deine Bestätigung ist gespeichert. Warte auf die Bestätigung des Gegners.':'Die Angaben stimmen nicht überein. Kein Ergebnis wird gezählt.';no.textContent='Schließen';}catch{status.textContent='Ergebnis konnte nicht bestätigt werden. Du kannst es erneut versuchen, solange das Match aktiv ist.';yes.disabled=false}};
  box.append(heading,text,status,yes,no);document.body.append(box);try{box.showModal()}catch{close()}
 }
 root.ConfirmedMatchUI={choose};
})(globalThis);
