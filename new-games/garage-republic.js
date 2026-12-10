(function (root) {
  'use strict';
  const M=root.GarageRepublicModel,A=root.GarageRepublicArt,W=root.GarageRepublicWork,R=root.GarageRepublicRace,
    Road=root.GarageRepublicRoad,Show=root.GarageRepublicShowroom;
  const nf=new Intl.NumberFormat('de-DE',{maximumFractionDigits:1});
  const credits=n=>nf.format(n)+' '+M.CURRENCY;
  const time=n=>{
    if(!n)return '–';
    const ticks=Math.round(n*100),minutes=Math.floor(ticks/6000);
    return minutes+':'+String(ticks%6000/100|0).padStart(2,'0')+','+String(ticks%100).padStart(2,'0');
  };
  const names=['Private Werkstatt','Doppelbühne','Motorsporthalle'];
  const carSelect=(state,selected,exclude)=>state.cars.map(car=>`<option value="${car.id}" ${car.id===selected?'selected':''} ${car.id===exclude?'disabled':''}>${M.MODELS[car.model].name}</option>`).join('');
  const keyFor={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',Space:'shift',KeyR:'recover'};
  const cameraNames={cockpit:'Cockpit',chase:'Verfolger',hood:'Motorhaube'};
  const stageSize=2;
  const graphicNames={auto:'Auto',high:'Hoch',balanced:'Mittel',low:'Niedrig'};
  const artCanvas=label=>`<canvas width="${A.VW*stageSize}" height="${A.VH*stageSize}" aria-label="${label}"></canvas>`;
  const jobScenes={side:'Hebebühne',wheel:'Radhaus',engine:'Motorraum',interior:'Innenraum',drive:'Unterboden',paint:'Lackierkabine',body:'Karosserie'};
  const controlButtons=[['left','←','Links'],['right','→','Rechts'],['brake','↓','Bremse'],['gas','↑','Gas']];

  function create({stage,settings,save,clearInput,sound,network,leaveOnline,peer}) {
    const state=M.load(settings.garageRepublic);
    const panel=document.createElement('main');
    panel.className='gr';panel.tabIndex=-1;panel.setAttribute('aria-label','Garage Republic');
    stage.append(panel);stage.classList.add('gr-active');document.body.classList.add('gr-playing');
    const seat=peer?.role??0;
    let scene,scope='parts',group='Alle',activeTrack=M.unlocked(state), notice='';
    let workbench=false,vehicleView='front',raceRig={},raceMotion=[],paintDt=1/60;
    let canvas,ctx,race,score,camera='chase',renderHudAt=0,netAt=0,roundId=0;
    let graphics=Object.hasOwn(graphicNames,settings.garageGraphics)?settings.garageGraphics:'auto';
    let racingLine=settings.garageRacingLine!==false;
    let adaptive=Road.gpQualityController(),drawAt=0,graphicsApplied=null;
    let clock=0,remoteLast=-Infinity,remoteMask=0,remoteReady=null,localReady=false,roundTrack=null;
    let mode=R.findMode(peer?.mode).id, remoteVersion=0, showroom=null, showroomAt=0, avatarFrom='garage';
    let publicOpen=settings.garageOpen!==false, momentRecover=0, walk=null;
    let lastFrame=performance.now();
    let steps,baseSteps,jobLayout,tool='hand',pointer=null,progress=0,keyboardJob=false,accessiblePoint,inspectParts=false;
    let resizeFrame=0,jobDisplayWidth=0;
    const chooseLayout=()=>W.jobLayout(stage.clientWidth||window.innerWidth,stage.clientHeight||window.innerHeight);
    const pressed=new Set(), held=new Map();
    const cache=new Map();
    const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const stateCore=()=>M.carOf(state);
    const saveState=()=>{settings.garageRepublic=state;save();};
    const dispatch=(payload,fast=false)=>peer?.send(payload,fast);
    const localInput=()=>{
      let mask=momentRecover>0?R.FLAG.recover:0;
      for(const key of pressed)mask|=R.FLAG[keyFor[key]];
      for(const key of held.values())mask|=R.FLAG[key];
      return mask;
    };
    const focusPanel=()=>panel.focus({preventScroll:true});
    function setScene(name,html,focus=true) {
      const leavingGallery=scene==='showrooms'||scene==='avatar'&&avatarFrom==='showrooms';
      if(scene==='showrooms'){showroom?.leave();showroom=null;}
      scene=name;lastFrame=performance.now();panel.dataset.scene=name;stage.classList.toggle('gr-workshop-active',name==='job');panel.innerHTML=html;canvas=panel.querySelector('canvas');
      if(canvas){ctx=canvas.getContext('2d',{alpha:false});ctx.scale(stageSize,stageSize);}
      if(focus){stage.scrollTop=0;focusPanel();}
      if(leavingGallery&&name!=='showrooms')network?.refresh();
    }

    function mast(chapter,label,actions='') {
      return `<header class="gr-mast">
        <div class="gr-wordmark"><span class="gr-mark" aria-hidden="true"></span><div><h1>${chapter}</h1><p>${label}</p></div></div>
        <div class="gr-header-actions">${actions}<div class="gr-bank"><span>Kasse</span><strong aria-label="${nf.format(state.cash)} Spielgeld">${credits(state.cash)}</strong></div></div>
      </header>`;
    }
    const navigation=active=>`<nav class="gr-main-nav" aria-label="Garage Republic">
      ${[['garage','Garage'],['workbench','Werkstatt'],['events','Rennkalender'],['showrooms','Online']].map(([id,label])=>
        `<button type="button" data-action="${id}" ${active===id?'aria-current="page"':''}>${label}</button>`).join('')}
    </nav>`;
    const goalPlace=course=>course.target===1?'Sieg':'Top '+course.target;
    const licenseCount=(course,result)=>result.qualified+'/'+course.required;
    const navButton=(id,label)=>`<button type="button" class="gr-tab" data-tab="${id}" aria-pressed="${scope===id}">${label}</button>`;
    const cardButton=(action,item,name,caption,tail,disabled=false)=>
      `<button type="button" class="gr-item" data-${action}="${item}" ${disabled?'disabled':''}>
        <span><strong>${name}</strong><small>${caption}</small></span><b>${tail}</b></button>`;

    const kitIcon=id=>({tires:'wheel',brakes:'rotor',chassis:'strut',diff:'diff',engine:'intake',turbo:'turbo',cooling:'cooling',gearbox:'gearbox',weight:'seat',aero:'wing',service:'motor'}[id]||id);
    const partCard=(id,name,n,fresh,action='')=>`<article class="gr-part-card ${fresh?'is-new':'is-old'}"><div class="gr-part-picture"><img src="${A.partIcon(id,fresh)}" alt=""><b aria-label="${n} Stück">${n}×</b></div><strong>${name}</strong>${action}</article>`;
    function catalog(car) {
      const categories=['Alle','Räder','Bremsen','Fahrwerk','Motor','Antrieb','Innenraum','Karosserie'];
      return `<div class="gr-categories" aria-label="Bauteilgruppe">${categories.map(item=>
        `<button type="button" data-group="${item}" aria-pressed="${item===group}">${item}</button>`).join('')}</div>
        <div class="gr-items">${Object.entries(M.UPGRADES).filter(([,p])=>group==='Alle'||p.group===group).map(([id,p])=>{
          const price=M.jobPrice(state,car,id);
          const stock=state.inventory.new[id]||0,surcharge=M.stockSurcharge(car,id);
          const title=car.parts[id]?'Montiert':!price&&p.tier>M.careerRank(M.unlocked(state))?M.COURSES[p.tier].series:stock?'Aus Lager · '+stock+'× · '+(surcharge?credits(surcharge)+' Anpassung':'gratis'):credits(M.partPrice(car,id));
          const before=M.tune(M.spec(car),M.COURSES[activeTrack]),after=M.tune({...M.spec(car),upgrades:[...new Set([...M.spec(car).upgrades,id])]},M.COURSES[activeTrack]);
          const delta=[['Tempo',(after.speed-before.speed)*3.6,' km/h'],['Antritt',after.power-before.power,''],['Kurvengrip',(after.turn-before.turn)*100,' Punkte'],['Bremskraft',after.brake-before.brake,''],['Traktion',(after.traction-before.traction)*100,' Punkte'],['Kühlung',after.fluids-before.fluids,'']].filter(([,v])=>v>.001).map(([label,v,unit])=>'+'+nf.format(v)+unit+' '+label).join(' · ');
          return '<div class="gr-upgrade-entry"><div class="gr-upgrade-visual"><div class="gr-upgrade-pair"><figure><img src="'+A.partIcon(kitIcon(id),false)+'" alt=""><figcaption>Serie</figcaption></figure><figure><img src="'+A.partIcon(kitIcon(id),true)+'" alt=""><figcaption>Upgrade</figcaption></figure></div>'+cardButton('upgrade',id,p.name,p.description+(delta?' · '+delta:''),title,!price||(stock?surcharge:price)>state.cash)+'</div><button type="button" class="gr-stock-buy" data-stock-buy="'+id+'" '+(state.job||p.cost>state.cash||(p.tier||0)>M.careerRank(M.unlocked(state))||stock>=99?'disabled':'')+'>Basis-Kit ins Lager · '+credits(p.cost)+'</button></div>';
        }).join('')}
        ${group==='Alle'||group==='Motor'?cardButton('upgrade','service','Motorservice','Ölwechsel, Filter und Diagnose.',
          M.jobPrice(state,car,'service')?credits(M.jobPrice(state,car,'service')):car.wear?'Als Nächstes verfügbar':'Motor in Ordnung',
          !M.jobPrice(state,car,'service')||M.jobPrice(state,car,'service')>state.cash):''}</div>`;
    }
    function market() {
      return `<div class="gr-items">${M.MODELS.map((model,i)=>{
        const owned=state.cars.some(car=>car.model===i), locked=model.tier>M.careerRank(M.unlocked(state)), full=state.cars.length>=M.capacity(state);
        return '<div class="gr-market-entry"><canvas width="360" height="160" data-model-preview="'+i+'" aria-label="'+model.name+'"></canvas>'+cardButton('buy',i,model.name,model.style+' · '+Math.round(model.speed*3.6)+' km/h · '+model.physics.mass+' kg · '+model.physics.gears.length+' Gänge',owned?'Im Fuhrpark':locked?M.COURSES[M.CAREER_ORDER[model.tier]].series:full?'Garage voll':credits(model.cost),
          owned||locked||full||model.cost>state.cash||!!state.job)+'</div>';
      }).join('')}
      ${state.garage<2?cardButton('buy','garage',names[state.garage+1],'Mehr Stellplätze für deinen Fuhrpark.',credits(M.garagePrice(state)),
        state.cash<M.garagePrice(state)||!!state.job):''}
      ${!state.tools?cardButton('buy','tools','Werkstattdiagnose','Motorservice wird günstiger.',credits(1450),state.cash<1450||!!state.job):''}</div>`;
    }
    function warehouse(car){
      const stock=Object.entries(state.inventory.new).filter(([,n])=>n>0),old=Object.entries(state.inventory.old).filter(([,n])=>n>0);
      return '<h3 class="gr-subheading">Neuteile · Upgrade-Sätze</h3><div class="gr-part-grid">'+(stock.map(([id,n])=>partCard(kitIcon(id),M.UPGRADES[id].name,n,true,'<button type="button" data-upgrade="'+id+'" '+(!M.jobPrice(state,car,id)||M.stockSurcharge(car,id)>state.cash?'disabled':'')+'>Einbauen · '+(M.stockSurcharge(car,id)?credits(M.stockSurcharge(car,id)):'gratis')+'</button>')).join('')||'<p class="gr-notice">Noch keine Neuteile. Kaufe sie im Teilekatalog.</p>')+'</div><h3 class="gr-subheading">Altteile · ausgebaut</h3><div class="gr-part-grid">'+(old.map(([id,n])=>partCard(id,M.PART_LABELS[id][0],n,false)).join('')||'<p class="gr-notice">Ausgebaute Teile erscheinen nach Abschluss eines Auftrags hier.</p>')+'</div>';
    }
    function setup(car) {
      return `<div class="gr-items">${M.SETUPS.map(row=>cardButton('setup',row.id,row.name,row.description,row.id===car.setup?'Aktiv':'Wählen',
        row.id===car.setup||state.job?.car===car.id)).join('')}</div>
      <h3 class="gr-subheading">Lackierkabine</h3>
      <div class="gr-paints" aria-label="Lackfarben">${M.COLORS.map((value,i)=>{
        const price=M.jobPrice(state,car,'paint',i);
        return `<button type="button" data-paint="${i}" style="--paint:${value}" aria-label="${M.PAINT_NAMES[i]} · ${credits(450)}"
          title="${M.PAINT_NAMES[i]} · ${credits(450)}" aria-pressed="${i===car.color}" ${!price||price>state.cash?'disabled':''}></button>`;
      }).join('')}</div>`;
    }
    function metrics(car) {
      const course=M.COURSES[activeTrack], t=M.tune(M.spec(car),course);
      return `<dl class="gr-metrics"><div><dt>Höchsttempo</dt><dd>${Math.round(t.speed*3.6)} <small>km/h</small></dd></div>
        <div><dt>Motorzustand</dt><dd>${100-car.wear}<small> %</small></dd></div><div><dt>Gewicht</dt><dd>${Math.round(t.physics.mass)} <small>kg</small></dd></div><div><dt>Antrieb</dt><dd>${({FWD:'Front',RWD:'Heck',AWD:'Allrad'})[t.physics.drive]}</dd></div>
        <div><dt>Kilometer</dt><dd>${nf.format(car.km)} <small>km</small></dd></div>
        <div><dt>Umbauten</dt><dd>${Object.keys(car.parts).length}<small> / ${Object.keys(M.UPGRADES).length}</small></dd></div></dl>`;
    }

    function garage(keep=false) {
      const car=stateCore(), model=M.MODELS[car.model], scroll=stage.scrollTop;
      const focus=document.activeElement?.dataset;
      const rented=state.job?.car===car.id;
      const event=M.COURSES[activeTrack];
      const jobTitle=state.job?W.title(state.job):'';
      const layout=`${mast(workbench?'Werkstatt':'Garage Republic',names[state.garage]+' · '+state.cars.length+'/'+M.capacity(state)+' Stellplätze')}
        ${navigation(workbench?'workbench':'garage')}
        <div class="gr-columns ${workbench?'gr-workbench':'gr-depot'}">
          <section aria-label="Aktuelles Fahrzeug" class="gr-showcase">
            <div class="gr-hero">${artCanvas('Eigener Wagen in der Werkstatt')}
              <div class="gr-hero-text"><p>${model.style}</p><h2>${model.name}</h2></div>
              <label class="gr-hero-select"><span>Fahrzeug</span><select data-car>${carSelect(state,car.id)}</select></label>
              <div class="gr-show-angle" role="group" aria-label="Fahrzeugansicht">${[['front','Front'],['side','Seite'],['rear','Heck']].map(([id,label])=>
                `<button type="button" data-vehicle-view="${id}" aria-pressed="${vehicleView===id}">${label}</button>`).join('')}</div>
            </div>
            ${metrics(car)}
            ${state.job?`<section class="gr-next gr-open-job" aria-label="Offener Werkstattauftrag"><div><span class="gr-kicker">Offener Auftrag</span>
              <h2>${jobTitle}</h2><p>Schritt ${state.job.step+1} · ${M.MODELS[M.carOf(state,state.job.car).model].name}</p></div>
              <button type="button" class="gr-primary" data-action="resume">Arbeit fortsetzen</button></section>`:''}
          </section>
          ${workbench?`<aside class="gr-inventory" aria-label="Werkstatt und Teile">
            <div class="gr-tabs" role="group" aria-label="Werkstattbereich">${navButton('parts','Teile')}${navButton('inventory','Inventar')}${navButton('setup','Setup')}${navButton('market','Handel')}</div>
            <div class="gr-inventory-body">
              ${notice?`<p class="gr-notice" role="status">${notice}</p>`:''}
              ${rented?'<p class="gr-notice">Dieser Wagen steht für den laufenden Auftrag auf der Bühne.</p>':''}
              ${scope==='parts'?catalog(car):scope==='inventory'?warehouse(car):scope==='setup'?setup(car):market()}
            </div>
          </aside>`:`<aside class="gr-depot-rail" aria-label="Rennen und Werkstatt">
            <section class="gr-depot-event">
              <img src="${Road.preview(activeTrack)}" alt="">
              <div class="gr-depot-event-copy"><span class="gr-kicker">${event.series} · ${event.surface}</span><h2>${event.name}</h2>
                <p>${goalPlace(event)} · ${licenseCount(event,state.results[activeTrack])} Siege</p>
                <button type="button" class="gr-primary" data-action="events">Zum Rennkalender <span aria-hidden="true">→</span></button>
              </div>
            </section>
            <button type="button" class="gr-rail-link" data-action="workbench"><span><strong>Werkstatt</strong><small>Ausbau, Abstimmung und Fuhrpark</small></span><i aria-hidden="true">↗</i></button>
            <button type="button" class="gr-rail-link" data-action="showrooms"><span><strong>Online-Showgaragen</strong><small>Autos, Fahrer und Duelle</small></span><i aria-hidden="true">↗</i></button>
          </aside>`}
        </div>`;
      setScene('garage',layout,!keep);
      A.studio(ctx,state,M.spec(car),false,vehicleView);
      for(const preview of panel.querySelectorAll('[data-model-preview]')){
        const model=Number(preview.dataset.modelPreview), c=preview.getContext('2d');
        c.fillStyle='#19232e';c.fillRect(0,0,360,160);
        A.vehicle(c,{model,color:model%M.COLORS.length,upgrades:[]},[180,105],51,{view:[-6,2.4,-7]});
      }
      if(keep){
        stage.scrollTop=scroll;
        const keys=Object.keys(focus||{});
        if(keys.length)[...panel.querySelectorAll('button:not(:disabled), select')].find(el=>
          keys.every(k=>el.dataset[k]===focus[k]))?.focus({preventScroll:true});
      }
    }

    // The full-size Nordschleife remains an isolated, unranked development
    // session until its road surface and visual details are reviewed.
    // about:blank and embedded test harnesses do not have a resolvable base URL.
    let nordschleifeUrl=null;
    try{const u=new URL('./new-games/nordschleife-development/index.html',document.baseURI);if(['http:','https:'].includes(u.protocol)&&u.origin===location.origin)nordschleifeUrl=u;}catch{}
    let nordschleifeRequest=0,nordschleifeSession=null,duelPackage=null,remoteDuelPackage=null,duelSession=null;
    const duelIndex=-1;
    const duelKey=p=>p&&p.duelProtocol===1&&Number.isSafeInteger(p.sourceRun)&&/^[a-f0-9]{64}$/.test(p.surfaceSha256||'')?p.sourceRun+':'+p.surfaceSha256:null;
    async function checkDuelPackage(){
      try{if(!nordschleifeUrl)return null;const res=await fetch(new URL('release.json',nordschleifeUrl),{cache:'no-store',credentials:'same-origin'});if(!res.ok)return null;const p=await res.json();return p.status==='development-only'&&duelKey(p)?p:null;}catch{return null;}
    }
    function duelSend(s,kind,payload={}){if(s?.frame.isConnected)s.frame.contentWindow.postMessage({type:'gr-nordschleife-duel',session:s.token,kind,...payload},nordschleifeUrl.origin);}
    function duelMaybeStart(){const s=duelSession;if(seat||scene!=='nordschleife-duel'||!s||s.started||!s.localLoaded||!s.remoteLoaded)return;s.started=true;dispatch({type:'duel-go',round:roundId,key:s.key});duelSend(s,'start');s.note.textContent='Gemeinsamer Rennstart · ohne Karrierewertung';}
    function onDuelMessage(event){
      const s=duelSession,m=event.data;
      if(scene!=='nordschleife-duel'||!s||!s.frame.isConnected||event.source!==s.frame.contentWindow||event.origin!==nordschleifeUrl?.origin||m?.type!=='gr-nordschleife-duel'||m.session!==s.token)return;
      if(m.kind==='ready'){s.localLoaded=true;if(seat)dispatch({type:'duel-loaded',round:roundId,key:s.key});else duelMaybeStart();return;}
      if(!s.started)return;
      if(seat&&m.kind==='input'&&Number.isInteger(m.mask)&&m.mask>=0&&m.mask<=63)dispatch({type:'duel-input',round:roundId,key:s.key,mask:m.mask},true);
      if(!seat&&m.kind==='frame'&&m.state&&Array.isArray(m.state.cars)&&m.state.cars.length===2)dispatch({type:'duel-frame',round:roundId,key:s.key,state:m.state},!m.state.done);
    }
    root.addEventListener('message',onDuelMessage);
    function launchDuel(profiles,key){
      if(!duelPackage||duelKey(duelPackage)!==key||!nordschleifeUrl)return;
      releaseInputs();clearInput();
      setScene('nordschleife-duel',mast('Nordschleife','Online-Duell · keine Karrierewertung','<button type="button" data-action="leave-online">Online verlassen</button>')+'<section class="gr-event-office" data-duel-holder></section>');
      const holder=panel.querySelector('[data-duel-holder]'),note=document.createElement('p'),frame=document.createElement('iframe');
      note.textContent='Warte auf beide geladenen Streckenpakete …';
      const token=Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join('');
      const url=new URL(nordschleifeUrl.href);url.searchParams.set('v',String(duelPackage.sourceRun));url.hash=new URLSearchParams({duel:'1',seat:String(seat),session:token,surface:duelPackage.surfaceSha256,cars:JSON.stringify(profiles),raceMode:mode}).toString();
      duelSession={frame,token,key,localLoaded:false,remoteLoaded:false,started:false,note};
      frame.title='Nordschleife Online-Duell';frame.src=url.href;frame.style.cssText='display:block;width:100%;height:clamp(420px,72vh,900px);border:0;border-radius:10px;background:#131c20';frame.setAttribute('sandbox','allow-scripts allow-same-origin');holder.append(note,frame);
    }
    function onNordschleifeResult(event){
      const s=nordschleifeSession,m=event.data;
      if(scene!=='nordschleife'||!s||!s.frame.isConnected||event.origin!==nordschleifeUrl?.origin||event.source!==s.frame.contentWindow||m?.type!=='gr-nordschleife-result'||m.session!==s.token||m.surface!==s.surface||m.model!==s.model||!Number.isSafeInteger(m.lap)||m.lap<=s.lastLap)return;
      if(!M.recordNordschleife(state,s.surface,s.model,m))return;
      s.lastLap=m.lap;
      let amount=0;
      if(s.career&&!s.settled&&m.career===true&&m.slots===5){
        s.settled=true;
        amount=M.settleNordschleifeFinal(state,s.carId,m);
      }
      saveState();s.note.textContent='Vollständige Runde gespeichert · '+time(m.time)+(amount?' · Preisgeld '+credits(amount)+' · Finalsiege '+state.nordschleifeFinal.wins+' / '+M.NORDSCHLEIFE_FINAL.required:' · ohne Preisgeld oder Karrierewertung.');

    }
    root.addEventListener('message',onNordschleifeResult);
    async function nordschleife(career=false){
      if(peer)return;
      const car=stateCore();
      if(!car||state.job?.car===car.id){notice='Beende zuerst die Arbeiten am ausgewählten Fahrzeug.';events();return;}
      const spec=M.validSpec(M.spec(car));if(!spec)return;
      if(career&&!M.nordschleifeEligible(state,car.id))return;
      releaseInputs();clearInput();
      const request=++nordschleifeRequest;
      setScene('nordschleife',`${mast('Nordschleife',career?'Karrierefinale · vorläufige Geometrie':'Ungewertete Entwicklungs-Testfahrt','<button type="button" data-action="events">Zurück zum Rennkalender</button>')}
        <section class="gr-event-office" data-nordschleife-status role="status"><p>Prüfe verfügbares Streckenpaket …</p></section>`);
      try{
        if(!nordschleifeUrl)throw Error('Streckenpaket benötigt eine HTTP(S)-Spielseite');
        const marker=new URL('release.json',nordschleifeUrl);
        const response=await fetch(marker,{cache:'no-store',credentials:'same-origin'});
        if(!response.ok)throw Error('Paket nicht verfügbar');
        const info=await response.json();
        if(info.status!=='development-only'||!Number.isSafeInteger(info.sourceRun)||!/^[a-f0-9]{64}$/.test(info.surfaceSha256||''))throw Error('Ungültiges Paket');
        if(scene!=='nordschleife'||request!==nordschleifeRequest||!panel.isConnected)return;
        if(career&&info.careerProtocol!==1){panel.querySelector('[data-nordschleife-status]').textContent='Das Karrierefinale benötigt das neue geprüfte Streckenpaket. Die Testfahrt ist weiterhin verfügbar.';return;}
        const holder=panel.querySelector('[data-nordschleife-status]');
        holder.replaceChildren();
        const note=document.createElement('p');note.textContent='Vorläufige Fahrbahn und Landschaft. Kein Preisgeld, keine Karrierewertung.';
        const frame=document.createElement('iframe');
        const url=new URL(nordschleifeUrl.href);
        // Reload the validated package revision rather than a cached iframe.
        url.searchParams.set('v',String(info.sourceRun));
        // Only a validated vehicle specification is handed over, not save
        // data, account information or a career settlement authority.
        const token=Array.from(crypto.getRandomValues(new Uint32Array(4)),x=>x.toString(16).padStart(8,'0')).join('');
        url.hash=new URLSearchParams({vehicle:JSON.stringify(spec),session:token,surface:info.surfaceSha256,career:career?'1':'0'}).toString();
        nordschleifeSession={frame,token,surface:info.surfaceSha256,model:spec.model,lastLap:0,note,career,carId:car.id,settled:false};
        frame.title='Nordschleife Testfahrt · Version '+info.sourceRun;frame.src=url.href;
        const record=state.nordschleife?.[info.surfaceSha256]?.[spec.model];
        note.textContent=M.MODELS[spec.model].name+' · '+spec.upgrades.length+' Upgrades · '+(career?'Karrierefinale · fünf Fahrzeuge · eine vollständige Runde.':'Vorläufige Strecke ohne Karrierewertung.')+(record?' Persönliche Bestzeit: '+time(record.solo)+' · Rennbestzeit: '+time(record.race):'')+' · '+(info.renderProtocol===2?'GP-Renderer geprüft':'Bisherige Entwicklungsansicht')+' · Build '+info.sourceRun;
        frame.style.cssText='display:block;width:100%;height:clamp(420px,72vh,900px);border:0;border-radius:10px;background:#131c20';
        frame.setAttribute('sandbox','allow-scripts allow-same-origin');
        holder.append(note,frame);
      }catch(e){
        if(scene==='nordschleife'&&request===nordschleifeRequest&&panel.isConnected)panel.querySelector('[data-nordschleife-status]').textContent='Das geprüfte Entwicklungspaket ist auf dieser Website noch nicht verfügbar.';
      }
    }

    function events() {
      const last=M.unlocked(state), car=stateCore(), blocked=state.job?.car===car.id;
      const rows=M.CAREER_ORDER.map(i=>{
        const course=M.COURSES[i],result=state.results[i], unlocked=M.courseUnlocked(state,i), active=i===activeTrack;
        return `<button type="button" class="gr-event gr-event-${i}" data-course="${i}" aria-pressed="${active}">
          <img alt="" src="${Road.preview(i)}">
          <span><small>${course.series}</small><strong>${course.name}</strong><span>${course.surface} · ${nf.format(course.length/1000)} km</span></span>
          <b>${!unlocked?'Training':result.qualified>=course.required?'Qualifiziert':licenseCount(course,result)}</b></button>`;
      }).join('');
      const course=M.COURSES[activeTrack], result=state.results[activeTrack];
      setScene('events',`${mast('Rennkalender',M.COURSES[Math.min(last,M.COURSES.length-1)].series)}
        ${navigation('events')}
        <div class="gr-event-layout">
          <section class="gr-event-list" aria-label="Veranstaltungen">${rows}${!peer?`<button type="button" class="gr-event" data-action="nordschleife"><span><small>Training · ohne Wertung</small><strong>Nordschleife – Testfahrt</strong><span>Vorläufige 20,8-km-Geometrie</span></span><b>3D</b></button>
          <button type="button" class="gr-event" data-action="nordschleife-final" ${M.nordschleifeEligible(state,car.id)?'':'disabled'}><span><small>Karrierefinale · nach allen GP-Serien</small><strong>Nordschleife – Finale</strong><span>${M.nordschleifeEligible(state,car.id)?credits(M.NORDSCHLEIFE_FINAL.purse)+' für Platz 1':'Alle Serien abschließen · Fahrzeugstufe 7+ · 5 Upgrades'}</span></span><b>${Math.min(M.NORDSCHLEIFE_FINAL.required,state.nordschleifeFinal.wins)} / ${M.NORDSCHLEIFE_FINAL.required}</b></button>`:''}</section>
          <section class="gr-event-details">
            <div class="gr-event-hero"><img src="${Road.preview(activeTrack)}" alt="">
              <div><span class="gr-kicker">${course.series}</span><h2>${course.name}</h2>
              <p>${course.setting} · ${course.surface} · ${nf.format(course.length/1000)} km</p></div></div>
            <div class="gr-event-office">
              <div class="gr-qualify"><h3>Qualifikation</h3>
                <dl><div><dt>Platzierung</dt><dd>${goalPlace(course)}</dd></div>
                
                <div><dt>Benötigte Siege</dt><dd>${licenseCount(course,result)}</dd></div></dl>
                <progress value="${result.qualified}" max="${course.required}" aria-label="Qualifikationsfortschritt"></progress>
                <p>${!M.courseUnlocked(state,activeTrack)?'Training frei verfügbar. Karrierewertung und Preisgeld gibt es nach der regulären Freischaltung.':'Gewinne das Rennen. Die Fahrzeit beeinflusst die Qualifikation nicht.'}</p>
              </div>
              <dl class="gr-metrics"><div><dt>Bestzeit</dt><dd>${time(result.time)}</dd></div><div><dt>Siegprämie</dt><dd>${credits(course.purse)}</dd></div></dl>
              <div class="gr-grid-start"><label class="gr-label">Dein Wagen<select data-car>${carSelect(state,car.id)}</select></label>
              <button type="button" class="gr-primary" data-action="drive" ${blocked?'disabled':''}>${!M.courseUnlocked(state,activeTrack)?'Training gegen Bots':'Gegen Bots fahren'} <span aria-hidden="true">→</span></button></div>
              ${blocked?'<p>Schließe den Auftrag an diesem Wagen ab oder wähle ein anderes Auto.</p>':''}
            </div>
          </section>
        </div>`);
    }

    function stageState() {
      const job=state.job,step=steps[job.step],profile=M.spec(M.carOf(state,job.car));
      const assembly=W.assemblyState(profile,job,steps,!!pointer&&step.move==='drag');
      return {job,step,profile,boltsNow:assembly.boltsNow,drawWheel:assembly.drawWheel,assembly};
    }

    function showJob(focus=true) {
      if(!state.job)return garage();
      const key=state.job.id+':'+state.job.revision;
      baseSteps=cache.get(key)||W.plan(state.job.id,state.job.revision);cache.set(key,baseSteps);
      jobLayout=chooseLayout();steps=W.adaptPlan(baseSteps,jobLayout);
      if(state.job.step>=steps.length){finishJob();return;}
      const {job,step}=stageState();
      const inventory=W.inventory(job,steps);
      if(focus)tool='hand';
      pointer=null;progress=0;keyboardJob=false;
      const toolButtons=Object.entries(W.tools).filter(([id])=>steps.some(p=>p.tool===id)).map(([id,label])=>
        `<button type="button" data-tool="${id}" aria-pressed="${id===tool}" ${id===step.tool?'data-required="true"':''} title="${label}" aria-label="${label}${id===step.tool?' · benötigt':''}"><img src="${A.toolIcon(id)}" alt=""><span>${label}</span></button>`).join('');
      const instructions=step.move==='hold'?'Werkzeug wählen. Den markierten Punkt halten, bis der Ring geschlossen ist.':
        step.move==='drag'?(step.transfer==='old'?'Greife das Altteil und ziehe es in das orangefarbene Lagerfach.':step.transfer==='new'?'Entnimm das Neuteil aus dem grünen Lagerfach und setze es am Fahrzeug ein.':'Das Teil an der gelben Markierung greifen und zum grünen Ziel ziehen.'):'Am Start ansetzen und der Linie langsam mit der Lackierpistole folgen.';
      const wheels=Number.isInteger(step.corner)?`<ol class="gr-wheel-flow" aria-label="Rundgang um das Fahrzeug">
        ${['Vorne links','Vorne rechts','Hinten links','Hinten rechts'].map((name,i)=>`<li data-wheel-stop="${i}" ${step.corner===i?'aria-current="step"':''}>${i<step.corner?'✓ ':''}${name}</li>`).join('')}</ol>`:'';
      setScene('job',`<section class="gr-job-card gr-job-overlay" aria-label="Interaktive Werkstatt">
        <div class="gr-job-visual gr-job-world" data-job-layout="${jobLayout.id}">
          <div class="gr-job-hud">
            <div class="gr-job-heading"><div class="gr-job-meta"><span>${W.title(job)} · ${jobScenes[step.view]} · ${step.area}</span><b>${job.step+1}/${steps.length}</b></div>
              <h2>${step.title}</h2><p>${instructions}</p>
              <progress max="1" value="0" aria-label="Fortschritt am aktuellen Schritt"></progress></div>
            <div class="gr-required-tool"><img src="${A.toolIcon(step.tool)}" alt=""><div><small>Benötigt</small><strong>${W.tools[step.tool]}</strong></div></div>
            <div class="gr-job-actions"><button type="button" data-action="inspect-parts" aria-pressed="${inspectParts}">${inspectParts?'Beschriftung aus':'Bauteile anzeigen'}</button><button type="button" data-action="pause-job">Pause</button><button type="button" data-action="cancel-job">Stornieren</button></div>
          </div>
          <div class="gr-job-surface"><canvas width="${jobLayout.width*stageSize}" height="${jobLayout.height*stageSize}" aria-label="Bearbeitungsfläche. Mit Leertaste greifen und mit den Pfeiltasten bewegen."></canvas></div>
          <div class="gr-job-dock"><div class="gr-job-status"><p data-job-note role="status">Fortschritt wird gespeichert.</p>${wheels}</div>
            <div class="gr-toolbar" role="group" aria-label="Werkzeuge">${toolButtons}</div></div>
          <div class="gr-sr-only" aria-label="Teileinventar" role="status">${Object.entries(inventory.stock).map(([id,n])=>n+'× '+M.PART_LABELS[id][1]).join(', ')}; Altteile: ${Object.entries(inventory.old).map(([id,n])=>n+'× '+M.PART_LABELS[id][0]).join(', ')}</div>
        </div></section>`,focus);
      canvas.tabIndex=0;
      sizeJob();canvas.focus({preventScroll:true});
      drawJob();
    }

    function sizeJob(){
      if(scene!=='job'||!canvas)return;
      const world=panel.querySelector('.gr-job-world'),surface=panel.querySelector('.gr-job-surface');
      if(!world||!surface)return;
      const next=chooseLayout();
      if(!jobLayout||next.id!==jobLayout.id){
        if(pointer){try{if(canvas.hasPointerCapture(pointer.id))canvas.releasePointerCapture(pointer.id);}catch{}pointer=null;progress=0;keyboardJob=false;}
        jobLayout=next;steps=W.adaptPlan(baseSteps,jobLayout);world.dataset.jobLayout=next.id;
        canvas.width=next.width*stageSize;canvas.height=next.height*stageSize;ctx=canvas.getContext('2d',{alpha:false});ctx.scale(stageSize,stageSize);
      }
      const width=surface.clientWidth||world.clientWidth;
      const height=stage.clientHeight||window.innerHeight;
      const header=world.querySelector('.gr-job-hud').offsetHeight,dock=world.querySelector('.gr-job-dock').offsetHeight;
      const room=Math.max(150,height-header-dock-20);
      const fitted=Math.max(1,Math.floor(jobLayout.id==='wide'?Math.min(width,room*jobLayout.width/jobLayout.height):width));
      if(jobDisplayWidth&&Math.abs(jobDisplayWidth-fitted)>2&&pointer){try{if(canvas.hasPointerCapture(pointer.id))canvas.releasePointerCapture(pointer.id);}catch{}pointer=null;progress=0;keyboardJob=false;}
      jobDisplayWidth=fitted;
      canvas.style.width=fitted+'px';canvas.style.height='auto';canvas.style.aspectRatio=jobLayout.width+'/'+jobLayout.height;
      drawJob();
    }
    function queueResize(){if(scene!=='job'||resizeFrame)return;resizeFrame=root.requestAnimationFrame(()=>{resizeFrame=0;sizeJob();});}
    const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(queueResize):null;
    resizeObserver?.observe(stage);root.addEventListener('resize',queueResize);root.visualViewport?.addEventListener('resize',queueResize);
    function drawJob(){
      if(scene!=='job')return;
      const s=stageState();
      ctx.save();ctx.fillStyle='#111d26';ctx.fillRect(0,0,jobLayout.width,jobLayout.height);
      A.work(ctx,{profile:s.profile,stage:s.step,job:s.job,drawWheel:s.drawWheel,boltsNow:s.boltsNow,
        assembly:s.assembly,inventory:W.supply(s.job,s.step),bins:W.inventory(s.job,steps),layout:jobLayout,pointer:pointer?.point,progress,inspectParts});ctx.restore();
      panel.querySelector('progress').value=progress;
    }

    function finishJob() {
      const title=W.title(state.job);
      M.closeJob(state,true);saveState();notice=title+' fertig.';
      sound?.(620,.12);garage();
    }
    function completeStep() {
      const previous=getJobStep();
      state.job.step++;
      pointer=null;progress=0;keyboardJob=false;
      if(state.job.step>=steps.length){finishJob();return;}
      saveState();sound?.(440,.05);
      const next=getJobStep();
      if(previous.corner!==next.corner&&Number.isInteger(previous.corner)&&Number.isInteger(next.corner)){
        walk={from:previous.corner,to:next.corner,avatar:state.avatar,profile:M.spec(M.carOf(state,state.job.car)),elapsed:0,seconds:1.04};
        setScene('walk',`${mast('Zum nächsten Rad',next.area,'<button type="button" data-action="pause-job">Arbeit pausieren</button>')}
          <div class="gr-walk">${artCanvas('Deine Figur geht zur nächsten Seite des Wagens')}</div>`,false);
        A.transition(ctx,walk);
      }else showJob(false);
    }
    function note(value){const el=panel.querySelector('[data-job-note]');if(el)el.textContent=value;}
    function getJobStep(){return steps[state.job.step];}
    function beginJobAction(point,id,pointerType='keyboard') {
      const step=getJobStep();
      if(tool!==step.tool){note('Werkzeug wählen: '+W.tools[step.tool]+'.');return false;}
      const slop=W.hitSlop(jobLayout,canvas.getBoundingClientRect().width,pointerType);
      if(!W.accepts(step,point,slop)){note('Setze am gelb markierten Punkt an.');return false;}
      if(inspectParts){inspectParts=false;const btn=panel.querySelector('[data-action=inspect-parts]');if(btn){btn.setAttribute('aria-pressed','false');btn.textContent='Bauteile anzeigen';}}
      const now=performance.now();
      pointer={id,point,slop,elapsed:0,path:0,started:now,validSince:now,soundAt:now,sweep:0,sweepAt:now};
      lastFrame=pointer.started;
      progress=0;
      note(step.move==='hold'?'Werkzeug angesetzt.':'Teil aufgenommen.');
      return true;
    }
    function moveJob(point) {
      if(!pointer)return;
      const jump=Math.hypot(point[0]-pointer.point[0],point[1]-pointer.point[1]);
      pointer.path+=jump;
      pointer.point=point;
      const step=getJobStep();
      if(step.move==='hold'){
        if(!W.accepts(step,point,pointer.slop))pointer.validSince=null;
        else pointer.validSince??=performance.now();
      }else if(step.move==='sweep'){
        const [dx,dy]=step.to.map((n,i)=>n-step.at[i]);
        const [x,y]=point.map((n,i)=>n-step.at[i]);
        const length=Math.hypot(dx,dy), along=(dx*x+dy*y)/(length*length);
        const lane=Math.abs(dx*y-dy*x)/length;
        const band=Math.floor(along*10), now=performance.now();
        if(lane<32&&band===pointer.sweep&&now-pointer.sweepAt>=step.seconds*80){
          pointer.sweep++;pointer.sweepAt=now;
        }
      }
    }
    function releaseJob() {
      if(!pointer||scene!=='job')return;
      const step=getJobStep(), p=pointer;
      p.elapsed=Math.max(p.elapsed,(performance.now()-p.started)/1000);
      if(step.move==='hold'&&p.validSince!==null&&performance.now()-p.validSince>=step.seconds*1000){completeStep();return;}
      if(step.move!=='hold'&&W.transfer(step,p.point,p.elapsed,p.path,p.slop)&&(step.move!=='sweep'||p.sweep===10)){
        completeStep();return;
      }
      pointer=null;keyboardJob=false;progress=0;
      note(step.move==='hold'?'Halte das Werkzeug angesetzt, bis der Ring geschlossen ist.':'Führe das Werkzeug oder Teil vollständig bis zur zweiten Markierung.');
      drawJob();
    }
    function updateJob(dt) {
      if(!pointer)return;
      const step=getJobStep();
      if(keyboardJob&&step.move!=='hold'){
        const speed=step.move==='sweep'?106:365;
        const dx=Number(pressed.has('ArrowRight'))-Number(pressed.has('ArrowLeft'));
        const dy=Number(pressed.has('ArrowDown'))-Number(pressed.has('ArrowUp'));
        accessiblePoint=[M.clamp(accessiblePoint[0]+dx*speed*dt,0,jobLayout.width),M.clamp(accessiblePoint[1]+dy*speed*dt,0,jobLayout.height)];
        moveJob(accessiblePoint);
      }
      pointer.elapsed+=dt;
      if(step.move==='hold'){
        const now=performance.now();
        progress=pointer.validSince===null?0:M.clamp((now-pointer.validSince)/(1000*step.seconds),0,1);
        if(progress>0&&now>=pointer.soundAt&&['impact','ratchet','torque','jack'].includes(step.tool)){
          const impact=step.tool==='impact';
          sound?.(impact?65+Math.round(progress*19):step.tool==='jack'?83:143,impact?.045:.032,impact?'sawtooth':'triangle');
          pointer.soundAt=now+(impact?102:330);
        }
        if(progress>=1){completeStep();return;}
      }else{
        const dist=Math.hypot(step.to[0]-pointer.point[0],step.to[1]-pointer.point[1]);
        const total=Math.hypot(step.to[0]-step.at[0],step.to[1]-step.at[1]);
        progress=M.clamp(1-dist/total,0,1);
        if(step.move==='sweep')progress=pointer.sweep/10;
      }
      drawJob();
    }

    const renderQuality=()=>graphics==='auto'?adaptive.level:graphics;
    function updateGraphics(){
      if(scene!=='race'||!race.track.geoReference||race.track.drag)return;
      const level=renderQuality();
      if(level!==graphicsApplied){
        const scale=Road.gpQuality(level).scale;
        // Only backing resolution changes: CSS size, controls, aspect
        // ratio, virtual camera and physics remain exactly the same.
        canvas.width=Math.round(A.VW*scale);canvas.height=Math.round(A.VH*scale);
        ctx=canvas.getContext('2d',{alpha:false});ctx.setTransform(scale,0,0,scale,0,0);
        graphicsApplied=level;
      }
      const button=panel.querySelector('[data-action="graphics"]');
      const label='Grafik · '+graphicNames[graphics]+(graphics==='auto'?' ('+graphicNames[level]+')':'');
      if(button&&button.textContent!==label)button.textContent=label;
    }
    function loadRace(next,profiles,duel) {
      race=R.create(next,profiles,duel,mode);
      race.practice=!duel&&!M.courseUnlocked(state,next);
      adaptive=Road.gpQualityController();drawAt=0;graphicsApplied=null;
      camera=Object.hasOwn(cameraNames,settings.garageCamera)?settings.garageCamera:'chase';
      raceRig={};raceMotion=race.cars.map(car=>({spin:0,speed:car.v,accel:0}));paintDt=1/60;
      renderHudAt=0;netAt=0;remoteMask=0;remoteLast=clock;momentRecover=0;
      const course=race.track;
      setScene('race',`${mast(course.name,(duel?R.findMode(mode).name:race.practice?'Training':course.series)+' · '+course.surface,
        '<button type="button" data-action="camera">Kamera · '+cameraNames[camera]+'</button>'+(course.geoReference&&!course.drag?'<button type="button" data-action="graphics">Grafik · '+graphicNames[graphics]+'</button>':'')+(course.drag?'':'<button type="button" data-action="racing-line" aria-pressed="'+racingLine+'">Ideallinie · '+(racingLine?'An':'Aus')+'</button>')+'<button type="button" data-action="recover">Auf die Strecke</button><button type="button" data-action="exit-drive">Rennen verlassen</button>')}
        <section class="gr-race-card" aria-label="Rennansicht">
          <div class="gr-race-hud">
            <div><span>Position</span><strong data-hud-place></strong></div><div><span>Tempo</span><strong data-hud-speed></strong>${race.mode==='drag'?'':'<small class="gr-corner-assist" data-corner-assist>Kurvenhilfe aktiv</small>'}</div>
            <div><span>Zeit</span><strong data-hud-time></strong></div><div><span>Distanz</span><strong data-hud-distance></strong></div>
          </div>
          <div class="gr-race-view">${artCanvas('Straße in Fahrerperspektive')}</div>
          ${duel?'':`<div class="gr-live-objective"><span>Qualifikation</span><b>${goalPlace(course)}</b></div>`}
          ${race.mode==='drag'?'<div class="gr-drag-meter"><span data-drag-gear>1. Gang</span><meter min="0" max="1.1" low=".82" high="1.02" optimum=".93" value="0" data-drag-rpm aria-label="Drehzahl"></meter><strong data-drag-cue></strong></div>':''}
          <div class="gr-race-controls" aria-label="Fahrsteuerung">${[...controlButtons,...(race.mode==='drag'?[['shift','↑','Schalten']]:[])].map(([id,icon,label])=>
            `<button type="button" data-drive="${id}" aria-label="${label}"><strong>${icon}</strong> ${label}</button>`).join('')}
            <small>WASD oder Pfeiltasten${race.mode==='drag'?' · Leertaste schaltet':' · Vor Kurven bremsen · Linie selbst wählen'}</small>
          </div>
        </section>`);
      updateGraphics();paintRaceHud();sound?.(310,.10);
    }

    function paintRaceHud() {
      const car=race.cars[seat],course=race.track;
      panel.querySelector('[data-hud-place]').textContent=(R.order(race).indexOf(car)+1)+' / '+race.cars.length;
      panel.querySelector('[data-hud-speed]').textContent=Math.round(car.v*3.6)+' km/h';
      const aid=panel.querySelector('[data-corner-assist]');
      if(aid){const speed=R.cornerSpeed(car,course),active=speed<car.stats.speed-.5,braking=active&&car.v>speed*1.12+2;
        aid.textContent=active?(braking?'Bremshilfe · ':car.v>speed?'Bremsen · ':'Kurve · ')+Math.round(speed*3.6)+' km/h':'Kurvenhilfe aktiv';
        aid.classList.toggle('is-braking',braking);}
      panel.querySelector('[data-hud-time]').textContent=race.countdown>0?'Start in '+Math.ceil(race.countdown):time(car.finish||race.elapsed);
      panel.querySelector('[data-hud-distance]').textContent=nf.format(M.clamp(car.d,0,course.length)/1000)+' / '+nf.format(course.length/1000)+' km';
      if(race.mode==='drag'){
        panel.querySelector('[data-drag-gear]').textContent=car.gear+'. Gang';
        panel.querySelector('[data-drag-rpm]').value=car.rpm;
        panel.querySelector('[data-drag-cue]').textContent=car.gear<car.stats.physics.gears.length&&car.rpm>=.83?'Jetzt schalten':'';
      }
    }

    function finishRace() {
      score=R.verdict(race,seat);
      const car=stateCore(), index=race.index;
      const before=M.unlocked(state);
      const course=M.COURSES[index], runsBefore=state.results[index].qualified;
      const ranked=!peer&&!race.practice;
      const amount=ranked?M.settle(state,index,car.id,score):0;
      if(ranked&&score){saveState();if(M.careerAdvanced(state,before))activeTrack=M.unlocked(state);}
      const fastest=ranked&&state.results[index].time;
      const title=score?score.place===1?'Rennsieg':'Platz '+score.place:'Rennen beendet';
      const advance=score&&ranked&&M.careerAdvanced(state,before);
      const hit=ranked&&M.qualifies(course,score), runs=state.results[index].qualified;
      const champ=ranked&&index===M.CAREER_ORDER.at(-1)&&hit&&runs>=course.required;
      const qualification=peer?'':race.practice?'<div class="gr-finish-license"><strong>Trainingslauf</strong><span>Keine Karrierewertung und kein Preisgeld. Schalte diese Serie regulär frei.</span></div>':`<div class="gr-finish-license ${hit?'earned':''}">
        <strong>${runs>runsBefore?'Qualifikationslauf gewertet':hit?'Qualifikation erfüllt':'Qualifikationsziel verfehlt'}</strong>
        <span>${goalPlace(course)} · ${licenseCount(course,state.results[index])} Siege</span>
      </div>`;
      setScene('result',`${mast(title,(peer?R.findMode(mode).name:race.track.series)+' · '+race.track.name)}
        <section class="gr-finish">
          <h2>${champ?'Hypercar-Meisterschaft gewonnen':advance?'Nächste Rennserie freigeschaltet':score?'Ziellinie erreicht':'Ziellinie nicht erreicht'}</h2>
          <dl class="gr-metrics"><div><dt>Zeit</dt><dd>${time(score?.time)}</dd></div>
          ${!ranked?'':`<div><dt>Bestzeit</dt><dd>${time(fastest)}</dd></div><div><dt>Preisgeld</dt><dd>${credits(amount)}</dd></div>`}</dl>
          ${qualification}
          <div class="gr-inline">${peer?'<button class="gr-primary" type="button" data-action="lobby">Zur Startaufstellung</button><button type="button" data-action="leave-online">Online verlassen</button>':
            '<button class="gr-primary" type="button" data-action="events">Rennkalender</button><button type="button" data-action="workbench">Zur Werkstatt</button>'}</div>
        </section>`);
      pressed.clear();held.clear();
      sound?.(score?.place===1?700:420,.13);
    }

    function gallery() {
      if(peer)return;
      network?.activate();
      setScene('showrooms',`${mast('Online-Showgaragen','Wische seitlich oder wähle einen Namen')}
        ${navigation('showrooms')}
        ${Show.layout(state)}`);
      panel.querySelector('[data-show-track]').value=activeTrack;
      panel.querySelector('[data-action=show-open]').setAttribute('aria-pressed',String(publicOpen));
      showroom=Show.create(panel,()=>{
        const info=network?.players()||{signedIn:false,ready:false,others:[]};
        return {...info,mine:{id:'local',name:info.name||'Meine Garage',mine:true,card:M.cardOf(state,publicOpen)}};
      });
      showroom.sync();showroomAt=clock;
      network?.refresh();
    }

    function character(focus=true) {
      setScene('avatar',`${mast('Deine Fahrerfigur','Figur für deine Showgarage')}
        <section class="gr-avatar-editor"><div class="gr-hero">${artCanvas('Vorschau der Fahrerfigur in deiner Showgarage')}</div>
          <div class="gr-avatar-fields">${Show.avatarFields(state.avatar)}<button type="button" class="gr-primary" data-action="avatar-close">Fertig</button></div></section>`,focus);
      A.showroom(ctx,M.cardOf(state,publicOpen));
    }

    function showroomProfile() {
      const current=scene==='showrooms'||scene==='avatar'&&avatarFrom==='showrooms';
      if(!current&&!peer)return null;
      return M.cardOf(state,current&&publicOpen&&scene==='showrooms'&&state.job?.car!==state.selected);
    }

    function lobby() {
      if(!peer)return;
      duelSession=null;localReady=false;remoteMask=0;
      // A guest changing their vehicle must retain the host's announced package.
      if(!seat){remoteReady=null;remoteDuelPackage=null;}
      const car=stateCore(), blocked=state.job?.car===car.id;
      setScene('lobby',`${mast('Online-Rennen',R.findMode(mode).name+' · Startaufstellung')}
        <section class="gr-online-card">
          <h2>Dein Startplatz</h2><p>Beide fahren mit ihrem eigenen Wagen. Online-Rennen verändern die Karrierewertung und Kasse nicht.</p>
          <label class="gr-label">Dein Fahrzeug<select data-car>${carSelect(state,car.id,state.job?.car)}</select></label>
          ${seat===0?`<label class="gr-label">Strecke<select data-track>
            ${M.CAREER_ORDER.map(i=>`<option value="${i}" ${i===activeTrack?'selected':''}>${M.COURSES[i].series} · ${M.COURSES[i].name}</option>`).join('')}${['sprint','time'].includes(mode)?`<option value="-1" ${activeTrack===duelIndex?'selected':''} ${duelPackage?'':'disabled'}>Nordschleife · 20,8 km</option>`:''}</select></label>`:
            '<p data-online-course>Der Gastgeber wählt die Strecke.</p>'}
          ${blocked?'<p>Dieser Wagen ist noch auf der Werkstattbühne.</p>':''}
          <div class="gr-online-status"><strong data-status-local>Nicht startbereit</strong><span data-status-remote>Gegner wartet</span></div>
          <div class="gr-inline"><button type="button" class="gr-primary" data-action="ready" ${blocked?'disabled':''}>Startbereit</button>
            <button type="button" data-action="leave-online">Online verlassen</button></div>
        </section>`);
      dispatch({type:'ready',round:roundId,car:null,version:R.VERSION});
      if(!seat)dispatch({type:'course',index:activeTrack,mode,version:R.VERSION,key:activeTrack===duelIndex?duelKey(duelPackage):null});
      syncLobby();
      const lobbyElement=panel.querySelector('.gr-online-card');
      checkDuelPackage().then(p=>{
        if(scene!=='lobby'||!lobbyElement.isConnected)return;
        duelPackage=p;const opt=panel.querySelector('[data-track] option[value="-1"]');if(opt)opt.disabled=!p;
        if(!seat&&activeTrack===duelIndex){
          if(!p){activeTrack=M.unlocked(state);panel.querySelector('[data-track]').value=String(activeTrack);}
          dispatch({type:'course',index:activeTrack,mode,version:R.VERSION,key:activeTrack===duelIndex?duelKey(duelPackage):null});
        }
        syncLobby();
      });
    }
    function syncLobby() {
      if(scene!=='lobby')return;
      panel.querySelector('[data-status-local]').textContent=localReady?'Du bist bereit':'Nicht startbereit';
      panel.querySelector('[data-status-remote]').textContent=remoteReady?'Gegner ist bereit':remoteVersion&&remoteVersion!==R.VERSION?'Beide Spieler brauchen die aktuelle Version':'Gegner wartet';
      panel.querySelector('[data-action=ready]').textContent=localReady?'Bereitschaft zurücknehmen':'Startbereit';
      const course=panel.querySelector('[data-online-course]');
      if(course&&roundTrack!==null)course.textContent='Strecke: '+(roundTrack===duelIndex?'Nordschleife':M.COURSES[roundTrack].name);
      const isDuel=(seat?roundTrack:activeTrack)===duelIndex;
      panel.querySelector('[data-action=ready]').disabled=state.job?.car===state.selected;
      if(isDuel){const compatible=!!duelKey(duelPackage)&&(!seat||duelKey(duelPackage)===remoteDuelPackage);panel.querySelector('[data-action=ready]').disabled=!compatible||state.job?.car===state.selected;if(!compatible)panel.querySelector('[data-status-local]').textContent='Gleiche geprüfte Streckenversion erforderlich';}
    }
    function toggleReady() {
      if(state.job?.car===state.selected)return;
      const isDuel=(seat?roundTrack:activeTrack)===duelIndex;if(isDuel&&(!duelKey(duelPackage)||(seat&&duelKey(duelPackage)!==remoteDuelPackage)))return;
      localReady=!localReady;
      dispatch({type:'ready',round:roundId,car:localReady?M.spec(stateCore()):null,version:R.VERSION,key:isDuel?duelKey(duelPackage):null});
      syncLobby();maybeStart();
    }
    function maybeStart() {
      if(seat||scene!=='lobby'||!localReady||!remoteReady)return;
      const profiles=[M.spec(stateCore()),remoteReady];
      if(activeTrack===duelIndex){const key=duelKey(duelPackage);if(!key||remoteDuelPackage!==key)return;roundId++;remoteReady=null;dispatch({type:'start',round:roundId,index:duelIndex,mode,cars:profiles,version:R.VERSION,key});launchDuel(profiles,key);return;}
      roundId++;remoteReady=null;
      dispatch({type:'start',round:roundId,index:activeTrack,mode,cars:profiles,version:R.VERSION});
      loadRace(activeTrack,profiles,true);
    }
    function receive(message) {
      if(!peer||!message||typeof message!=='object')return;
      if(message.type==='ready'&&message.round===roundId&&(scene==='lobby'||scene==='result')){
        remoteVersion=message.version===R.VERSION?R.VERSION:-1;
        if(remoteVersion!==R.VERSION){remoteReady=null;syncLobby();return;}
        const ready=message.car===null?null:M.validSpec(message.car);
        if(ready||message.car===null){remoteReady=ready;if(!seat)remoteDuelPackage=typeof message.key==='string'?message.key:null;}
        syncLobby();maybeStart();return;
      }
      if(message.type==='course'&&seat&&Number.isInteger(message.index)&&(M.COURSES[message.index]||message.index===duelIndex)){
        if(message.version!==R.VERSION){remoteVersion=-1;syncLobby();return;}
        const changed=roundTrack!==message.index||(message.index===duelIndex&&remoteDuelPackage!==message.key);
        mode=R.findMode(message.mode).id;roundTrack=message.index;remoteDuelPackage=message.index===duelIndex?message.key:null;if(changed&&localReady){localReady=false;dispatch({type:'ready',round:roundId,car:null,version:R.VERSION});}syncLobby();return;
      }
      if(message.type==='start'&&seat&&scene==='lobby'&&localReady&&message.round===roundId+1&&message.version===R.VERSION
        &&Number.isInteger(message.index)&&(M.COURSES[message.index]||message.index===duelIndex)&&message.cars?.length===2){
        const host=M.validSpec(message.cars[0]), guest=M.validSpec(message.cars[1]);
        if(!host||!guest||JSON.stringify(guest)!==JSON.stringify(M.spec(stateCore())))return;
        if(message.index===duelIndex){if(roundTrack!==duelIndex||!['sprint','time'].includes(message.mode)||!duelKey(duelPackage)||message.key!==duelKey(duelPackage))return;roundId=message.round;mode=message.mode;remoteReady=null;launchDuel([host,guest],message.key);return;}
        roundId=message.round;mode=R.findMode(message.mode).id;remoteReady=null;loadRace(message.index,[host,guest],true);return;
      }
      if(scene==='nordschleife-duel'){const s=duelSession;if(!s||message.round!==roundId||message.key!==s.key)return;
        if(!seat&&message.type==='duel-loaded'){s.remoteLoaded=true;duelMaybeStart();}
        else if(seat&&message.type==='duel-go'&&s.localLoaded&&!s.started){s.started=true;duelSend(s,'start');s.note.textContent='Gemeinsamer Rennstart · ohne Karrierewertung';}
        else if(s.started&&!seat&&message.type==='duel-input'&&Number.isInteger(message.mask)&&message.mask>=0&&message.mask<=63)duelSend(s,'input',{mask:message.mask});
        else if(s.started&&seat&&message.type==='duel-frame')duelSend(s,'frame',{state:message.state});return;
      }
      if(scene!=='race'||message.round!==roundId)return;
      if(!seat&&message.type==='input'&&Number.isInteger(message.mask)&&message.mask>=0&&message.mask<=63){
        remoteMask=message.mask;remoteLast=clock;
      }else if(seat&&message.type==='frame'&&R.receive(race,message.state)){
        if(race.done)finishRace();
      }
    }

    function update(dt) {
      const now=performance.now();
      dt=Math.min(.15,Math.max(dt,(now-lastFrame)/1000));
      lastFrame=now;
      paintDt=dt;
      clock+=dt;
      if(scene==='job'){updateJob(dt);return;}
      if(scene==='walk'){
        walk.elapsed+=dt;
        if(walk.elapsed>=walk.seconds)showJob(false);else A.transition(ctx,walk);
        return;
      }
      if(scene==='showrooms'){
        if(clock-showroomAt>.48){showroomAt=clock;showroom?.sync();}
        return;
      }
      if(scene!=='race')return;
      if(!seat)R.step(race,dt,[localInput(),clock-remoteLast<.7?remoteMask:0]);
      momentRecover=Math.max(0,momentRecover-dt);
      netAt+=dt;renderHudAt+=dt;
      if(peer&&(netAt>=.055||race.done)){
        netAt=0;
        if(!seat)dispatch({type:'frame',round:roundId,state:R.frame(race)},!race.done);
        else dispatch({type:'input',round:roundId,mask:localInput()},true);
      }
      if(renderHudAt>.075){renderHudAt=0;paintRaceHud();}
      if(!seat&&race.done)finishRace();
    }

    const canvasPoint=event=>{
      const r=canvas.getBoundingClientRect();
      return scene==='job'?W.jobPoint(jobLayout,r,event.clientX,event.clientY):[(event.clientX-r.left)*A.VW/r.width,(event.clientY-r.top)*A.VH/r.height];
    };
    function releaseInputs() {
      pressed.clear();held.clear();pointer=null;progress=0;keyboardJob=false;
      lastFrame=performance.now();
      panel.querySelectorAll('.held').forEach(button=>button.classList.remove('held'));
      clearInput();
      if(scene==='job')drawJob();
    }

    panel.addEventListener('pointerdown',event=>{
      if(scene==='job'&&event.target===canvas&&!pointer){
        event.preventDefault();canvas.focus({preventScroll:true});
        if(beginJobAction(canvasPoint(event),event.pointerId,event.pointerType)){
          canvas.setPointerCapture(event.pointerId);drawJob();
        }
      }
      if(scene==='race'){
        const button=event.target.closest('[data-drive]');
        if(!button)return;
        event.preventDefault();button.setPointerCapture(event.pointerId);
        held.set(event.pointerId,button.dataset.drive);button.classList.add('held');
      }
    });
    panel.addEventListener('pointermove',event=>{
      if(scene==='job'&&pointer?.id===event.pointerId)moveJob(canvasPoint(event));
      if(scene==='race'&&held.has(event.pointerId)){
        const previous=held.get(event.pointerId);
        if(previous==='left'||previous==='right'){
          const next=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-drive]');
          if(next&&['left','right'].includes(next.dataset.drive)&&next.dataset.drive!==previous){
            panel.querySelector('[data-drive="'+previous+'"]')?.classList.remove('held');
            held.set(event.pointerId,next.dataset.drive);next.classList.add('held');
          }
        }
      }
    });
    for(const type of ['pointerup','pointercancel','lostpointercapture'])panel.addEventListener(type,event=>{
      if(scene==='job'&&pointer?.id===event.pointerId){
        if(type==='pointerup'){moveJob(canvasPoint(event));releaseJob();}
        else{pointer=null;progress=0;drawJob();}
      }
      if(held.has(event.pointerId)){
        const previous=held.get(event.pointerId);held.delete(event.pointerId);if(![...held.values()].includes(previous))panel.querySelector('[data-drive="'+previous+'"]')?.classList.remove('held');event.target.classList.remove('held');
      }
    });

    function keydown(event) {
      if(event.metaKey||event.ctrlKey||event.altKey||event.target.closest?.('input,textarea,select,[contenteditable=true]'))return;
      if(scene==='race'&&keyFor[event.code]&&(event.code!=='Space'||race.mode==='drag')){
        event.preventDefault();pressed.add(event.code);
      }
      if(scene==='job'&&event.target===canvas&&(event.code==='Space'||event.code.startsWith('Arrow'))){
        event.preventDefault();
        if(event.code==='Space'&&!event.repeat&&!pointer){
          accessiblePoint=[...getJobStep().at];
          keyboardJob=beginJobAction(accessiblePoint,'keyboard');
        }else if(event.code.startsWith('Arrow'))pressed.add(event.code);
      }
    }
    function keyup(event){
      pressed.delete(event.code);
      if(scene==='job'&&keyboardJob&&event.code==='Space'){event.preventDefault();releaseJob();}
    }
    root.addEventListener('keydown',keydown);root.addEventListener('keyup',keyup);
    root.addEventListener('blur',releaseInputs);document.addEventListener('visibilitychange',releaseInputs);

    panel.addEventListener('change',event=>{
      const data=event.target.dataset;
      if('car' in data&&M.carOf(state,event.target.value)){
        state.selected=event.target.value;saveState();notice='';
        if(scene==='lobby')lobby();
        else if(scene==='showrooms'){showroom?.sync();network?.refresh();}
        else if(scene==='events')events();else garage(true);
      }
      if('showTrack' in data){
        const index=Number(event.target.value);
        if(Number.isInteger(index)&&index>=0&&index<M.COURSES.length)activeTrack=index;
      }
      if('avatarField' in data&&Object.hasOwn(state.avatar,data.avatarField)){
        const value=Number(event.target.value);
        if(Number.isInteger(value)&&value>=0&&value<=3){
          state.avatar[data.avatarField]=value;
          saveState();A.showroom(ctx,M.cardOf(state,publicOpen));network?.refresh();
        }
      }
      if('track' in data&&peer&&!seat){
        const index=Number(event.target.value);
        if(Number.isInteger(index)&&((index>=0&&index<M.COURSES.length)||(index===duelIndex&&duelPackage&&['sprint','time'].includes(mode)))){
          activeTrack=index;remoteReady=null;remoteDuelPackage=null;localReady=false;dispatch({type:'ready',round:roundId,car:null,version:R.VERSION});
          dispatch({type:'course',index,mode,version:R.VERSION,key:index===duelIndex?duelKey(duelPackage):null});syncLobby();
        }
      }
    });

    panel.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(!button||button.disabled)return;
      const d=button.dataset;
      if('vehicleView' in d){
        vehicleView=d.vehicleView;
        panel.querySelectorAll('[data-vehicle-view]').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));
        A.studio(ctx,state,M.spec(stateCore()),false,vehicleView);return;
      }
      if('showNav' in d){showroom?.offset(Number(d.showNav));return;}
      if('showName' in d){showroom?.go(Number(d.showName));return;}
      if('challenge' in d||'contact' in d){
        const row=showroom?.row(Number(d.challenge??d.contact));
        if(!row||row.mine)return;
        if('challenge' in d)network?.challenge(row.id,activeTrack,R.findMode(d.mode).id);
        else network?.contact(row.id);
        return;
      }
      if('tool' in d){
        tool=d.tool;pointer=null;progress=0;
        for(const candidate of panel.querySelectorAll('[data-tool]'))candidate.setAttribute('aria-pressed',String(candidate===button));
        note(W.tools[tool]+' gewählt.');canvas.focus({preventScroll:true});drawJob();return;
      }
      if('tab' in d||'group' in d) {
        scope=d.tab??scope;group=d.group??group;notice='';garage(true);return;
      }
      if('course' in d){
        const index=Number(d.course);
        if(Number.isInteger(index)&&index>=0&&index<M.COURSES.length){activeTrack=index;events();}
        return;
      }
      if('stockBuy' in d){
        if(M.buyKit(state,d.stockBuy)){notice='Upgrade-Satz im Inventar.';saveState();garage(true);}return;
      }
      if('upgrade' in d||'paint' in d){
        if(M.orderJob(state,stateCore(),d.upgrade??'paint','paint' in d?Number(d.paint):undefined,Boolean(d.upgrade&&state.inventory.new[d.upgrade]))){
          saveState();showJob();
        }
        return;
      }
      if('buy' in d){
        const item=/^\d+$/.test(d.buy)?Number(d.buy):d.buy;
        if(M.purchase(state,item)){notice='Kauf abgeschlossen.';saveState();garage(true);}
        return;
      }
      if('setup' in d&&M.SETUPS.some(s=>s.id===d.setup)){
        stateCore().setup=d.setup;notice='Abstimmung gespeichert.';saveState();garage(true);return;
      }
      switch(d.action){
        case 'resume':showJob();break;
        case 'inspect-parts':inspectParts=!inspectParts;button.setAttribute('aria-pressed',String(inspectParts));button.textContent=inspectParts?'Beschriftung aus':'Bauteile anzeigen';drawJob();break;
        case 'pause-job':garage();break;
        case 'cancel-job':{
          button.textContent=scene==='job'?'Bestätigen':'Bestätigen und Teil zurückgeben';
          button.dataset.action='cancel-confirm';note('Beim Stornieren wird der ursprüngliche Zustand wiederhergestellt und der Teilepreis oder Lagersatz zurückgegeben.');break;
        }
        case 'cancel-confirm':M.closeJob(state,false);saveState();notice='Auftrag storniert.';garage();break;
        case 'garage':workbench=false;garage();break;
        case 'workbench':workbench=true;garage();break;
        case 'events':events();break;
        case 'nordschleife':nordschleife();break;
        case 'nordschleife-final':nordschleife(true);break;
        case 'showrooms':gallery();break;
        case 'show-open':
          publicOpen=!publicOpen;settings.garageOpen=publicOpen;save();
          button.setAttribute('aria-pressed',String(publicOpen));
          showroom?.sync();network?.refresh();break;
        case 'avatar':
          avatarFrom=scene==='showrooms'?'showrooms':'garage';character();break;
        case 'avatar-close':if(avatarFrom==='showrooms')gallery();else garage();break;
        case 'sign-in':network?.signIn();break;
        case 'drive':if(state.job?.car!==state.selected){clearInput();loadRace(activeTrack,[M.spec(stateCore())],false);}break;
        case 'ready':toggleReady();break;
        case 'lobby':lobby();break;
        case 'leave-online':leaveOnline?.();break;
        case 'exit-drive':releaseInputs();if(peer)leaveOnline?.();else events();break;
        case 'recover':
          momentRecover=.29;focusPanel();break;
        case 'graphics':{
          const values=Object.keys(graphicNames);
          graphics=values[(values.indexOf(graphics)+1)%values.length];
          settings.garageGraphics=graphics;save();
          adaptive.resetSamples();drawAt=0;
          button.textContent='Grafik · '+graphicNames[graphics];focusPanel();break;
        }
        case 'racing-line':{
          racingLine=!racingLine;settings.garageRacingLine=racingLine;save();
          button.textContent='Ideallinie · '+(racingLine?'An':'Aus');button.setAttribute('aria-pressed',String(racingLine));focusPanel();break;
        }
        case 'camera':{
          const options=Object.keys(cameraNames);
          camera=options[(options.indexOf(camera)+1)%options.length];settings.garageCamera=camera;save();
          button.textContent='Kamera · '+cameraNames[camera];focusPanel();break;
        }
      }
    });

    if(peer){
      if(Number.isInteger(peer.track)&&peer.track>=0&&peer.track<M.COURSES.length)activeTrack=peer.track;
      lobby();
    }else garage();
    return {
      update,receive,showroomProfile,openShowrooms:gallery,
      draw(){
        if(scene!=='race')return;
        const gp=race.track.geoReference&&!race.track.drag,auto=gp&&graphics==='auto';
        if(gp&&graphicsApplied!==renderQuality())updateGraphics();
        const start=performance.now(),interval=drawAt?start-drawAt:0;
        drawAt=start;
        Road.road(ctx,race,seat,camera,{rig:raceRig,motion:raceMotion,dt:interval>0?Math.min(.15,interval/1000):paintDt,reducedMotion:motionPreference.matches,quality:gp?renderQuality():'high',racingLine});
        if(auto){
          if(document.hidden){adaptive.resetSamples();drawAt=0;return;}
          adaptive.sample(performance.now()-start,interval);
        }
      },
      leave(){
        showroom?.leave();
        nordschleifeSession=null;duelSession=null;root.removeEventListener('message',onDuelMessage);root.removeEventListener('message',onNordschleifeResult);
        releaseInputs();root.removeEventListener('keydown',keydown);root.removeEventListener('keyup',keyup);
        root.removeEventListener('blur',releaseInputs);document.removeEventListener('visibilitychange',releaseInputs);
        resizeObserver?.disconnect();root.removeEventListener('resize',queueResize);root.visualViewport?.removeEventListener('resize',queueResize);if(resizeFrame)root.cancelAnimationFrame(resizeFrame);
        panel.remove();stage.classList.remove('gr-active','gr-workshop-active');document.body.classList.remove('gr-playing');
      }
    };
  }
  root.GarageRepublic={create};
})(globalThis);
