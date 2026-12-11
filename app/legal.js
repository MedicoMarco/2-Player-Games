
/* Rechtliche Seiten: liest die <template id="legal-…"> Blöcke oben im Body */
(()=>{const T={impressum:'Impressum',datenschutz:'Datenschutzerklärung',nutzungsregeln:'Nutzungsregeln'},
box=document.getElementById('legal'),ti=document.getElementById('lg-t'),bd=document.getElementById('lg-b');let last=null;
function open(k){const tp=document.getElementById('legal-'+k);if(!tp)return;last=document.activeElement;ti.textContent=T[k];bd.innerHTML=tp.innerHTML;bd.scrollTop=0;box.hidden=false;document.getElementById('lg-x').focus();try{history.replaceState(null,'','#'+k)}catch(e){}}
function close(){if(box.hidden)return;box.hidden=true;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(last&&last.focus)last.focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-legal]');if(b){open(b.dataset.legal);return}if(e.target===box||e.target.id=='lg-x')close()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!box.hidden){e.stopPropagation();close()}},true);
const fromHash=()=>{const k=location.hash.slice(1);if(T[k])open(k)};addEventListener('hashchange',fromHash);fromHash();
})();
