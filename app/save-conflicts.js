/* Accessible save conflict chooser; no save payload is injected into HTML. */
(function(root){
  'use strict';
  let tail=Promise.resolve();
  const names={garage:'Garage Republic',pulseDrafts:'Pulse Circuit – Entwürfe',pulseStructures:'Pulse Circuit – Strukturen',pulseIcons:'Pulse Circuit – Icons'};
  const doc=root.document;
  function choose({id,local,remote,isActive,signal}){
    const show=()=>new Promise(resolve=>{
      if(!doc||!isActive()||signal?.aborted){resolve(null);return;}
      const box=doc.createElement('dialog');
      box.className='save-conflict-dialog';box.setAttribute('aria-labelledby','save-conflict-title');
      const el=(tag,text,cls)=>{const x=doc.createElement(tag);if(text)x.textContent=text;if(cls)x.className=cls;return x};
      const h=el('h2','Spielstand-Konflikt');h.id='save-conflict-title';
      const desc=el('p',(names[id]||id)+' – auf diesem Gerät und in der Cloud liegen unterschiedliche Spielstände vor.');
      const info=el('p','Wähle bewusst eine Version. Der andere Stand wird als lokales Backup erhalten.');
      const summary=raw=>{
        try{
          const v=JSON.parse(raw);
          if(id==='garage'&&v.garageRepublic){
            const g=v.garageRepublic;
            if(Number.isFinite(g.cash))return 'Kontostand: '+new Intl.NumberFormat('de-DE').format(g.cash);
          }
          if(Array.isArray(v.value))return v.value.length+' gespeicherte Einträge';
          return raw==='{}'?'Kein gespeicherter Fortschritt':'Gespeicherter Fortschritt vorhanden';
        }catch{return 'Spielstand vorhanden'}
      };
      const buttons=el('div','','save-conflict-actions');
      let settled=false;
      const done=value=>{if(settled)return;settled=true;signal?.removeEventListener('abort',cancel);if(box.open)box.close();box.remove();resolve(value)};
      const cancel=()=>done(null);
      for(const [label,detail,value] of [['Lokalen Stand behalten',summary(local),'1'],['Cloud-Stand laden',summary(remote),'2'],['Später entscheiden','Beide Versionen bleiben unverändert.',null]]){
        const b=el('button','','save-conflict-choice');b.type='button';
        b.append(el('strong',label),el('span',detail));b.addEventListener('click',()=>done(value));buttons.append(b);
      }
      box.append(h,desc,info,buttons);doc.body.append(box);
      box.addEventListener('cancel',e=>{e.preventDefault();cancel()});
      signal?.addEventListener('abort',cancel,{once:true});
      try{box.showModal()}catch{cancel()}
    });
    const job=tail.then(show,show);tail=job.catch(()=>null);return job;
  }
  root.GameSaveConflictUI={choose};
})(globalThis);
