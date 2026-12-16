/* Accessible save conflict chooser; no save payload is injected into HTML. */
(function(root){
  'use strict';
  let tail=Promise.resolve();
  const names={garage:'Garage Republic',pulseDrafts:'Pulse Circuit – Entwürfe',pulseStructures:'Pulse Circuit – Strukturen',pulseIcons:'Pulse Circuit – Icons',robotforge:'Robot Forge – Entwurf'};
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
  // Separate, explicit recovery UI. Never import an entire file silently.
  const inlineManagers=new WeakMap();
  function closeInline(host){inlineManagers.get(host)?.();inlineManagers.delete(host)}
  function openManager(host=null){
    const api=root.GameSaves;
    if(!doc||!api||(!host&&doc.querySelector('dialog.save-manager-dialog')))return;
    if(host)closeInline(host);
    const initial=api.getStatus(),account=initial.account;
    const box=doc.createElement(host?'section':'dialog');box.className=host?'save-manager-inline':'save-conflict-dialog save-manager-dialog';
    box.setAttribute('aria-labelledby','save-manager-title');
    const el=(tag,text,cls)=>{const n=doc.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
    const h=el('h2','Spielstände sichern und wiederherstellen');h.id='save-manager-title';
    const status=el('p','');status.setAttribute('role','status');
    const note=el('p','Wähle ein Spiel, um ältere Sicherungen zu sehen. Beim Wiederherstellen wird dein bisheriger Stand zusätzlich gesichert. Eine heruntergeladene Datei kannst du selbst aufbewahren.');
    const controls=el('div','','save-conflict-actions');
    const select=el('select');select.setAttribute('aria-label','Spielstand auswählen');
    const list=el('div','','save-conflict-actions');
    const incoming=el('div','','save-conflict-actions');
    const file=el('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
    let busy=false,closed=false,viewEpoch=0,parsed=null;
    const same=()=>!closed&&api.getStatus().account===account;
    const fmt=ts=>new Date(ts).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'});
    const button=(label,fn)=>{const b=el('button',label,'save-conflict-choice');b.type='button';b.onclick=fn;return b};
    const report=t=>{if(!closed)status.textContent=t};
    const handle=async fn=>{if(busy||!same())return;busy=true;try{await fn()}catch(error){report(error?.message||'Aktion fehlgeschlagen.')}finally{busy=false}};
    const checkAccount=()=>{if(!same())throw Error('Konto wurde gewechselt. Öffne die Verwaltung erneut.')};
    function confirmAction(label,action){
      incoming.replaceChildren(el('p',label),button('Bestätigen und vorherigen Stand sichern',()=>handle(async()=>{checkAccount();await action();incoming.replaceChildren();await refresh();report('Lokal wiederhergestellt. Cloud-Abgleich folgt.')})),button('Abbrechen',()=>incoming.replaceChildren()));
    }
    const download=(value,name)=>{
      const url=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'})),a=el('a');
      a.href=url;a.download=name+'-'+new Date().toISOString().slice(0,10)+'.json';doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    };
    const prepareFactory=value=>incoming.replaceChildren(el('p','Factory-Empire-Wiederherstellung vorbereiten? Der aktuelle Spielstand bleibt unverändert. Öffne anschließend Factory Empire → Firma → Werkzeuge → Spielstand und wähle den vorbereiteten Stand.'),button('Wiederherstellung vorbereiten',()=>handle(async()=>{checkAccount();await api.stageFactoryRestore(value,account);incoming.replaceChildren();report('Wiederherstellung vorbereitet. Öffne Factory Empire und bestätige sie dort.')})),button('Abbrechen',()=>incoming.replaceChildren()));
    async function factoryEntry(source,r=null){
      const value=await api.factoryExport(source,r);checkAccount();
      incoming.replaceChildren(el('p','Factory Empire · '+fmt(value.ts)+' · '+new Intl.NumberFormat('de-DE').format(value.m)+' €'),button('Diesen Stand exportieren',()=>download(value,'factory-empire')),button('Wiederherstellung auswählen',()=>prepareFactory(value)));
    }
    async function refresh(){
      checkAccount();
      const epoch=++viewEpoch,id=select.value;
      const s=api.getStatus(),labels={ready:'Bereit',pending:'Abgleich ausstehend',conflict:'Konflikt',offline:'Nicht angemeldet'};
      if(!s.signedIn||s.loading){list.replaceChildren(el('p','Melde dich an und warte auf den Kontoladevorgang.'));return}
      if(id==='coop'){
        list.replaceChildren(el('p','Gemeinsame Expeditionen werden direkt in Puzzle Atlas gespeichert. Hier kannst du den Teamfortschritt ansehen und deinen eigenen Pfad exportieren. Ein Import oder Überschreiben des gemeinsamen Stands ist nicht möglich.'));
        const friends=api.coopFriends();
        if(!friends.length){list.append(el('p','Keine bestätigten, verfügbaren Freunde gefunden.'));return}
        const partner=el('select');partner.setAttribute('aria-label','Rätselpartner auswählen');
        const placeholder=el('option','Partner auswählen');placeholder.value='';partner.append(placeholder);
        for(const friend of friends){const o=el('option',friend.name);o.value=friend.uid;partner.append(o)}
        const runs=el('div','','save-conflict-actions');list.append(partner,runs);
        let request=0;
        partner.onchange=async()=>{
          const uid=partner.value,token=++request;
          incoming.replaceChildren();runs.replaceChildren();if(!uid)return;
          runs.append(el('p','Expeditionen werden geladen …'));
          try{
            const entries=await api.coopSources(uid);
            if(!same()||epoch!==viewEpoch||token!==request)return;
            runs.replaceChildren();
            if(!entries.length)runs.append(el('p','Keine gemeinsamen Expeditionen gefunden.'));
            for(const entry of entries){
              const row=el('div','','save-coop-entry');
              row.append(el('strong','Expedition · '+fmt(entry.created)),el('p','Du: '+entry.own+'/'+entry.total+' · Partner: '+entry.partner+'/'+entry.total));
              const bar=el('progress');bar.max=entry.total*2;bar.value=entry.own+entry.partner;bar.setAttribute('aria-label','Gemeinsamer Fortschritt');
              row.append(bar,button('Eigenen Fortschritt exportieren',()=>handle(async()=>{
                const data=await api.coopExport(uid,entry.id);checkAccount();
                if(epoch!==viewEpoch||token!==request||!api.coopFriends().some(f=>f.uid===uid))throw Error('Auswahl oder Zugriff wurde geändert.');
                download(data,'puzzle-atlas-eigener-fortschritt');report('Eigener Expeditionsfortschritt exportiert.');
              })));runs.append(row);
            }
          }catch(error){if(same()&&epoch===viewEpoch&&token===request)runs.replaceChildren(el('p',error.message||'Expeditionen nicht verfügbar.'))}
        };
        return;
      }
      if(id==='factory'){
        list.replaceChildren(el('p','Factory Empire verwendet eine eigene Spielstand-Verwaltung. Wähle einen Stand aus, um ihn anzusehen oder wiederherzustellen.'),button('Aktuellen Cloud-Stand öffnen',()=>handle(()=>factoryEntry('cloud'))));
        const sources=await api.factorySources();if(!same()||epoch!==viewEpoch)return;
        for(const entry of sources)list.append(button(entry.label+' · '+fmt(entry.ts),()=>handle(()=>factoryEntry(entry.id,entry.r))));
        if(!sources.length)list.append(el('p','Noch keine lokalen Factory-Spielstände gefunden.'));
        return;
      }
      const item=s.items.find(x=>x.id===id);
      list.replaceChildren(el('p','Status: '+(labels[item?.state]||'Unbekannt')));
      const backups=await api.listBackups(id);
      if(!same()||epoch!==viewEpoch)return;
      if(!api.getStatus().cloudBackupsAvailable)list.append(el('p','Cloud-Sicherungen sind derzeit nicht verfügbar. Lokale Sicherungen bleiben erhalten.'));
      if(item?.cloudBackupLarge)list.append(el('p','Dieser Stand ist für die Cloud-Sicherung zu groß. Lokale Sicherungen bleiben erhalten.'));
      if(!backups.length)list.append(el('p','Noch keine Sicherungen gefunden.'));
      for(const entry of backups)list.append(button((entry.source==='cloud'?'Cloud-Backup':entry.slot==='before'?'Vorheriger lokaler Stand':'Lokales Tagesbackup')+' · '+fmt(entry.ts),()=>confirmAction('Diesen Stand wiederherstellen? Automatisch zusammenführbare Rekorde und freigeschaltete Level bleiben erhalten.',()=>api.restoreBackup(id,entry.slot,entry.ts,entry.r))));
    }
    for(const item of initial.items){const o=el('option',item.name);o.value=item.id;select.append(o)}
    const factoryOption=el('option','Factory Empire');factoryOption.value='factory';select.append(factoryOption);
    const coopOption=el('option','Puzzle Atlas – gemeinsame Expeditionen');coopOption.value='coop';select.append(coopOption);
    select.onchange=()=>{incoming.replaceChildren();importButton.disabled=select.value==='coop';void refresh().catch(e=>report(e.message))};
    const sync=button('Jetzt synchronisieren',()=>handle(async()=>{checkAccount();await api.flush();await refresh();report('Abgleich ausgeführt. Ausstehende oder Konflikt-Stände sind weiterhin markiert.')}));
    const exportButton=button('Spielstände herunterladen',()=>handle(async()=>{
      const data=await api.exportSaves();checkAccount();
      const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='play2gether-spielstaende-'+new Date().toISOString().slice(0,10)+'.json';doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      report('Export erstellt.');
    }));
    const importButton=button('Spielstände aus Datei importieren',()=>{if(same()&&!busy)file.click()});
    file.onchange=()=>handle(async()=>{
      const chosen=file.files?.[0];file.value='';if(!chosen)return;
      if(chosen.size>32000000)throw Error('Datei ist zu groß.');
      const raw=await chosen.text();checkAccount();
      if(select.value==='coop')throw Error('Gemeinsame Expeditionen können nicht aus Dateien überschrieben werden.');
      if(select.value==='factory'){
        const value=api.validateFactoryImport(JSON.parse(raw));prepareFactory(value);return;
      }
      if(chosen.size>8000000)throw Error('Datei ist zu groß.');
      parsed=api.parseExport(raw);checkAccount();
      incoming.replaceChildren(el('p','Wähle einen Spielstand aus der Datei. Andere Spielstände bleiben unverändert.'));
      for(const item of initial.items.filter(x=>Object.hasOwn(parsed,x.id))){
        const value=parsed[item.id];
        incoming.append(button(item.name,()=>confirmAction(item.name+' importieren? Nur dieser Spielstand wird geändert.',()=>api.importSave(item.id,value,account))));
      }
      if(!Object.keys(parsed).length)incoming.append(el('p','Die Datei enthält keine Spielstände.'));
    });
    if(!host)controls.append(sync);controls.append(exportButton,importButton,file);
    if(root.P2GStorage?.status().mode==='indexeddb'){
      const archiveButton=button('Lokale Migrationssicherungen exportieren',()=>handle(async()=>{
        if(!root.confirm('Die Datei enthält möglicherweise auch ältere Spielstände anderer Konten auf diesem Gerät. Nur lokal sichern?'))return;
        const archive=await root.P2GStorage.exportArchives();
        if(!archive.records.length){report('Keine abweichenden Migrations- oder Tab-Sicherungen vorhanden.');return;}
        download(archive,'play2gether-indexeddb-sicherungen');report(archive.records.length+' lokale Sicherungen exportiert.');
      }));
      controls.append(archiveButton);
    }
    box.append(h,note,status,controls,el('h3','Älteren Spielstand wiederherstellen'),select,list,incoming);
    if(!host)box.append(button('Schließen',()=>box.close()));
    if(!initial.signedIn||initial.loading){for(const b of [sync,exportButton,importButton,select])b.disabled=true;report('Bitte zuerst anmelden und die Spielstände laden.')}
    if(host){host.replaceChildren(box);inlineManagers.set(host,()=>{closed=true;box.remove()})}else{box.addEventListener('close',()=>{closed=true;box.remove()},{once:true});doc.body.append(box);box.showModal()}
    if(initial.signedIn&&!initial.loading)void refresh().catch(e=>report(e.message));
  }
  root.GameSaveConflictUI={choose,openManager,closeInline};
})(globalThis);
