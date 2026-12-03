/* Standalone review page: no hub, Firebase, service worker registration or save API. */
(function(root){
'use strict';
const $=id=>document.getElementById(id),list=root.PulseReview.catalog(root.PulseCampaign,root.PulseAuthoredCampaign,root.PulseVerified);
const controls=['play','back','forward','speed','delay','position'].map($);
const renderer=root.PulseCircuit.create({ctx:$('scene').getContext('2d'),settings:{high:{},snd:false,anim:false},save(){throw Error('Review must not save')},keys:{},touch:{},preview:true});
let item,session,playing=false,position=0,last=null,remainder=0;
function option(parent,value,label){const o=document.createElement('option');o.value=value;o.textContent=label;parent.append(o)}
for(const [i,e] of list.entries())option($('level'),i,e.label);
function stop(){playing=false;last=null;remainder=0;$('play').textContent='Abspielen'}
function render(target){
 const q=session.seek(target);position=q.tick;$('position').value=position;
 renderer.reviewFrame(item.level,q.state);
 const s=item.level.sections.findIndex(s=>q.state.x>=s.start&&q.state.x<s.end);
 $('metrics').textContent=(position/240).toFixed(2)+' s · '+Math.max(0,Math.min(100,q.state.x/item.level.end*100)).toFixed(1)+' % · Abschnitt '+(s>=0?s+1:item.level.sections.length)+' / '+item.level.sections.length+' · '+q.state.mode+' · Eingabe: '+(q.held?'halten':'loslassen')+(item.quality?' · Timing: '+Math.round(item.quality.nearTimingPassRatio*100)+' %':'');
 $('status').textContent=q.state.win?'Referenz vollständig geschafft.':q.state.dead?'Referenz kollidiert – Prüfung fehlgeschlagen.':q.finished?'Eingabefolge beendet, Ziel nicht erreicht.':'Referenzwiedergabe';
 if(q.finished)stop();return q;
}
function reset(){stop();session=root.PulseReview.replay(root.PulseCampaign,item.level,item.certificate,Number($('delay').value));$('position').max=session.length;render(0)}
function select(){item=list[Number($('level').value)];$('delay').replaceChildren();for(let i=0;i<=Math.min(8,item.certificate.lag);i++)option($('delay'),i,i+' Ticks ('+(i*1000/240).toFixed(1)+' ms)');reset()}
function safe(fn){return function(...args){try{return fn(...args)}catch(e){stop();$('status').textContent='Prüffehler: '+e.message;controls.forEach(o=>o.disabled=true)}}}
$('level').onchange=safe(()=>{controls.forEach(o=>o.disabled=false);select()});
$('delay').onchange=safe(reset);
$('position').oninput=safe(()=>{stop();render(Number($('position').value))});
$('back').onclick=safe(()=>{stop();render(position-240)});
$('forward').onclick=safe(()=>{stop();render(position+240)});
$('play').onclick=safe(()=>{if(playing){stop();return}if(render(position).finished)render(0);playing=true;$('play').textContent='Pause'});
function frame(now){
 if(playing){if(last===null)last=now;remainder+=Math.min(100,now-last)*.24*Number($('speed').value);last=now;const n=Math.floor(remainder);remainder-=n;if(n)safe(()=>render(position+n))()}
 requestAnimationFrame(frame);
}
if(list.length)safe(select)();else{controls.forEach(o=>o.disabled=true);$('status').textContent='Keine Referenzroute vorhanden.'}
requestAnimationFrame(frame);
})(window);
