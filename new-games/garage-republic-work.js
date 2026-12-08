(function (root) {
  'use strict';

  const tools = {
    hand:'Hand', impact:'Schlagschrauber', torque:'Drehmomentschlüssel', ratchet:'Ratsche',
    jack:'Rangierheber', pry:'Montagehebel', hose:'Füllschlauch', spray:'Lackierpistole', tablet:'Diagnosegerät'
  };
  const corners = ['Vorne links','Vorne rechts','Hinten links','Hinten rechts'];
  const rotorCenter = [477,285];
  const bolts = Array.from({length:5}, (_, i) => [
    Math.round(477 + Math.sin(i * Math.PI * .4) * 51), Math.round(285 - Math.cos(i * Math.PI * .4) * 51)
  ]);
  const star = [0,2,4,1,3];

  const hold = (title, tool, at, seconds, visual) => ({title, tool, at, seconds, visual, move:'hold'});
  const drag = (title, at, to, visual) => ({title, tool:'hand', at, to, visual, move:'drag'});
  const sweep = (title, at, to, visual) => ({title, tool:'spray', at, to, visual, move:'sweep', seconds:3.8});
  const lift = () => hold('Wagenheber ansetzen und den Wagen anheben', 'jack', [474,427], 3.4, 'raised');
  const lower = () => hold('Wagen kontrolliert wieder ablassen', 'jack', [474,427], 3.0, 'lower');
  const hood = () => drag('Haubenriegel lösen und die Motorhaube anheben', [470,379], [470,128], 'open');
  const shut = () => drag('Motorhaube absenken und einrasten lassen', [470,136], [470,373], 'closed');
  const test = (title, visual = 'motor') => hold(title,'tablet',[746,305],4.6,visual);

  function wheel(job,revision) {
    return corners.flatMap((corner, index) => {
      const axle = [];
      if (job === 'brakes') axle.push(
        hold('Oberen Bremssattelbolzen lösen','ratchet',[597,242],2.1,'brake'),
        hold('Unteren Bremssattelbolzen lösen','ratchet',[598,316],2.1,'brake'),
        drag('Bremssattel an den Halter hängen',[584,280],[703,140],'caliper'),
        drag('Beide alten Bremsbeläge aus der Führung ziehen',[553,272],[781,378],'pads'),
        hold('Halteschraube der Bremsscheibe lösen','ratchet',[421,318],2.2,'rotor'),
        drag('Die alte Bremsscheibe abnehmen',[432,280],[776,372],'hub'),
        drag('Die neue Bremsscheibe auf die Nabe setzen',[771,374],rotorCenter,'rotor'),
        hold('Halteschraube der neuen Scheibe festziehen','torque',[421,318],1.7,'rotor'),
        drag('Neue Beläge in die Führung setzen',[724,349],[555,271],'pads'),
        drag('Bremssattel über die Scheibe setzen',[703,141],[586,280],'caliper'),
        hold('Oberen Bremssattelbolzen festziehen','torque',[597,242],2.2,'brake'),
        hold('Unteren Bremssattelbolzen festziehen','torque',[598,316],2.2,'brake')
      );
      if (job === 'chassis') axle.push(
        hold('Koppelstange vom Federbein lösen','ratchet',[553,244],2.1,'strut'),
        hold('Untere Federbeinbefestigung lösen','impact',[508,328],2.6,'strut'),
        hold('Domlager vom Federbein lösen','ratchet',[483,134],2.6,'strut'),
        drag('Altes Federbein aus dem Radhaus nehmen',[500,231],[742,391],'strut-out'),
        drag('Neues Federbein in das Radhaus einsetzen',[742,391],[500,231],'strut'),
        hold('Domlager festziehen','torque',[483,134],2.7,'strut'),
        hold('Federbein unten befestigen','torque',[508,328],2.7,'strut'),
        hold('Koppelstange anschließen','ratchet',[553,244],2.0,'strut')
      );
      return [
        ...(!index ? [lift()] : []),
        ...bolts.map((at,i) => hold('Radschraube ' + (i + 1) + ' lösen','impact',at,2.25,'wheel')),
        drag('Rad gerade von der Nabe abziehen',rotorCenter,[771,387],'wheel-out'),
        ...axle,
        drag(job==='tires'?'Neues Rad auf die freie Nabe stecken':'Rad zurück auf die Nabe stecken',[771,387],rotorCenter,'wheel-in'),
        ...(revision===1?bolts.map((at,i) => hold('Radschraube ' + (i + 1) + ' von Hand ansetzen','hand',at,1.15,'wheel'))
          : [drag('Schraubensatz aus der Ablage holen und handfest ansetzen',[800,412],rotorCenter,'bolt-kit')]),
        ...star.map((bolt,i) => hold('Über Kreuz festziehen · ' + (i+1) + '/5','torque',bolts[bolt],2.45,'wheel')),
        ...(index === corners.length - 1 ? [lower()] : [])
      ].map(step => ({...step, view:step.tool === 'jack' ? 'side' : 'wheel', area:corner, corner:index}));
    }).concat(job === 'brakes' ? [{...hold('Bremspedal pumpen, bis Druck anliegt','hand',[477,369],4.4,'pedal'),view:'interior',area:'Funktionsprüfung'}] : []);
  }

  const engineJobs = {
    engine:[
      hold('Erste Schelle am Ansaugschlauch lösen','ratchet',[296,243],2.8,'intake'),
      hold('Zweite Schelle am Ansaugschlauch lösen','ratchet',[419,265],2.8,'intake'),
      drag('Stecker vom Luftmengenmesser abziehen',[428,221],[504,181],'intake'),
      drag('Ansaugschlauch aus dem Motorraum ziehen',[351,249],[765,367],'intake'),
      hold('Erste Befestigung des Filterkastens lösen','ratchet',[248,197],2.5,'intake'),
      hold('Zweite Befestigung des Filterkastens lösen','ratchet',[264,328],2.5,'intake'),
      drag('Filterkasten aus seiner Aufnahme heben',[268,264],[755,382],'intake'),
      drag('Sportluftfilter in der Aufnahme ausrichten',[772,367],[265,259],'intake'),
      drag('Neuen Schlauch zwischen Filter und Ansaugbrücke setzen',[754,372],[352,252],'intake'),
      hold('Schelle am Filter anziehen','torque',[296,243],2.8,'intake'),
      hold('Schelle an der Ansaugbrücke anziehen','torque',[419,265],2.8,'intake'),
      drag('Sensorstecker wieder einrasten lassen',[504,181],[428,221],'intake'),
      test('Dichtheit und Sensordaten prüfen','intake')
    ],
    turbo:[
      drag('Öl-Rücklaufleitung aus der Halterung nehmen',[595,337],[677,379],'turbo'),
      hold('Öl-Zuleitung lösen','ratchet',[616,191],3,'turbo'),
      hold('Klemme am Druckrohr lösen','ratchet',[696,262],2.7,'turbo'),
      drag('Druckrohr zur Seite nehmen',[671,284],[793,340],'turbo'),
      ...[[552,218],[620,220],[557,317],[616,323]].map((at,i) => hold('Flanschschraube '+(i+1)+' lösen','ratchet',at,3.3,'turbo')),
      drag('Serienlader vom Flansch heben',[591,270],[785,372],'turbo'),
      drag('Neue Flanschdichtung einsetzen',[774,370],[588,270],'turbo'),
      drag('Turbolader auf den Flansch setzen',[768,370],[588,270],'turbo'),
      ...[[552,218],[616,323],[620,220],[557,317]].map((at,i) => hold('Flansch über Kreuz anziehen · '+(i+1)+'/4','torque',at,3.1,'turbo')),
      hold('Öl-Zuleitung am Lader befestigen','torque',[616,191],3.2,'turbo'),
      drag('Öl-Rücklaufleitung wieder einhängen',[677,379],[595,337],'turbo'),
      drag('Druckrohr auf den Lader schieben',[793,340],[671,284],'turbo'),
      hold('Druckrohrklemme festziehen','torque',[696,262],2.7,'turbo'),
      test('Öldruck und Ladedruck prüfen','turbo')
    ],
    cooling:[
      hold('Kühlmittel am Ablauf auffangen','hose',[360,381],5,'cooling'),
      hold('Obere Schlauchschelle öffnen','ratchet',[339,219],2.8,'cooling'),
      hold('Untere Schlauchschelle öffnen','ratchet',[597,348],2.8,'cooling'),
      drag('Oberen Schlauch vom Kühler ziehen',[339,219],[234,198],'cooling'),
      drag('Unteren Schlauch vom Kühler ziehen',[597,348],[655,397],'cooling'),
      hold('Kühler links von der Traverse lösen','ratchet',[371,219],2.6,'cooling'),
      hold('Kühler rechts von der Traverse lösen','ratchet',[584,221],2.6,'cooling'),
      drag('Alten Kühler aus den Gummilagern heben',[480,277],[768,372],'cooling'),
      drag('Aluminiumkühler in die Gummilager setzen',[768,372],[480,277],'cooling'),
      hold('Kühler links befestigen','torque',[371,219],2.6,'cooling'),
      hold('Kühler rechts befestigen','torque',[584,221],2.6,'cooling'),
      drag('Oberen Schlauch aufstecken',[234,198],[339,219],'cooling'),
      drag('Unteren Schlauch aufstecken',[655,397],[597,348],'cooling'),
      hold('Obere Schlauchschelle festziehen','ratchet',[339,219],2.8,'cooling'),
      hold('Untere Schlauchschelle festziehen','ratchet',[597,348],2.8,'cooling'),
      hold('Kühlkreislauf befüllen und entlüften','hose',[619,164],5.5,'cooling'),
      test('Temperatur und Dichtheit kontrollieren','cooling')
    ],
    service:[
      hold('Ölablass öffnen und Altöl in der Wanne auffangen','hose',[470,405],5.2,'motor'),
      hold('Ölfilter losschrauben','ratchet',[581,324],3.6,'motor'),
      drag('Ölfilter aus der Aufnahme nehmen',[581,324],[763,382],'motor'),
      drag('Neuen Ölfilter in die Aufnahme einsetzen',[772,380],[581,324],'motor'),
      hold('Ölfilter handfest montieren','hand',[581,324],2.6,'motor'),
      hold('Frisches Motoröl einfüllen','hose',[505,193],5.1,'motor'),
      test('Ölstand und Warnlampen prüfen')
    ]
  };

  function driveUnit(id) {
    const isDiff = id === 'diff';
    const name = isDiff ? 'Differenzial' : 'Getriebe';
    const work = [
      lift(), hold('Altöl vor der Demontage auffangen','hose',[494,340],5.2,id),
      hold(isDiff?'Kardanwelle am Flansch lösen':'Schaltgestänge am Getriebe lösen','ratchet',[497,179],3.0,id),
      drag(isDiff?'Kardanwelle aus dem Flansch ziehen':'Schaltgestänge zur Seite legen',[497,179],[663,184],id),
      ...[[432,241],[510,235],[441,305],[531,309]].map((at,i)=>hold('Gehäuseschraube '+(i+1)+' lösen','impact',at,3.1,id)),
      drag(name+' mit der Getriebestütze absenken',[482,273],[773,364],id),
      drag('Neues '+name+' auf den Träger heben',[773,364],[482,273],id),
      ...[[432,241],[531,309],[510,235],[441,305]].map((at,i)=>hold('Gehäuse über Kreuz festziehen · '+(i+1)+'/4','torque',at,3.1,id)),
      drag(isDiff?'Kardanwelle zurück an den Flansch setzen':'Schaltgestänge wieder einhängen',[663,184],[497,179],id),
      hold('Verbindung festziehen','torque',[497,179],3.2,id),
      hold('Gehäuse mit frischem Öl befüllen','hose',[521,282],5,id),
      lower()
    ];
    return work.map(stage => ({...stage,view:stage.tool==='jack'?'side':'drive',area:name}));
  }

  function cabinOrBody(id) {
    if (id === 'paint') return [
      drag('Linken Scheinwerfer abkleben',[144,359],[295,211],'mask'),
      drag('Rechten Scheinwerfer abkleben',[144,359],[676,209],'mask'),
      drag('Seitenscheiben abdecken',[144,359],[480,185],'mask'),
      drag('Karosserie für die erste Schicht vorbereiten',[250,332],[680,332],'sand'),
      sweep('Ersten Lackgang gleichmäßig von links nach rechts sprühen',[246,243],[705,243],'coat'),
      sweep('Mittlere Fläche überlappend von rechts nach links lackieren',[705,280],[246,280],'coat'),
      sweep('Unterkante gleichmäßig sprühen',[246,326],[705,326],'coat'),
      sweep('Zweite Lackschicht mit konstantem Abstand ziehen',[705,256],[246,256],'coat'),
      sweep('Seitenteil abschließend überlappend lackieren',[246,313],[705,313],'coat'),
      drag('Klebefolie vollständig abziehen',[651,216],[792,378],'finish')
    ].map(step=>({...step,view:'paint',area:'Lackierkabine'}));

    if (id === 'weight') return [
      ...[[364,335],[537,337],[339,226],[511,223]].map((at,i)=>hold('Sitzschiene an Befestigung '+(i+1)+' lösen','ratchet',at,2.8,'seat')),
      drag('Stecker der Sitzerkennung lösen',[513,305],[631,305],'seat'),
      drag('Schweren Seriensitz ausbauen',[441,270],[762,382],'seat-out'),
      drag('Leichten Sitz auf die Schienen setzen',[762,382],[441,270],'seat'),
      ...[[364,335],[537,337],[339,226],[511,223]].map((at,i)=>hold('Sitzschiene an Befestigung '+(i+1)+' anziehen','torque',at,2.8,'seat')),
      drag('Stecker der Sitzerkennung verbinden',[631,305],[513,305],'seat'),
      test('Sitz und Steckverbindung prüfen','seat')
    ].map(step=>({...step,view:'interior',area:'Cockpit und Sitzschienen'}));

    return [
      hold('Kofferraum zum Anzeichnen der Halter öffnen','hand',[477,194],2.6,'wing'),
      ...[[331,273],[386,273],[564,273],[617,273]].map((at,i)=>hold('Befestigungspunkt '+(i+1)+' vorbereiten','ratchet',at,2.8,'wing')),
      drag('Linke Halterung aufsetzen',[755,384],[356,274],'wing'),
      drag('Rechte Halterung aufsetzen',[755,384],[590,274],'wing'),
      drag('Flügel waagerecht auf beide Halter setzen',[756,374],[473,275],'wing'),
      ...[[331,273],[617,273],[564,273],[386,273]].map((at,i)=>hold('Flügelhalter festziehen · '+(i+1)+'/4','torque',at,2.6,'wing')),
      drag('Frontsplitter mittig zur markierten Unterkante ausrichten',[753,384],[474,351],'splitter'),
      ...[[323,349],[413,350],[527,352],[617,349]].map((at,i)=>hold('Frontsplitter befestigen · '+(i+1)+'/4','torque',at,2.6,'splitter'))
    ].map(step=>({...step,view:'body',area:step.visual==='wing'?'Heckflügel':'Frontsplitter'}));
  }

  const component = {
    wheel:'Rad', 'wheel-out':'Rad', 'wheel-in':'Rad','bolt-kit':'Radschraubensatz',
    brake:'Bremssattel',caliper:'Bremssattel',pads:'Bremsbeläge',rotor:'Bremsscheibe',hub:'Radnabe',
    strut:'Federbein','strut-out':'Federbein',intake:'Ansaugung',turbo:'Turbolader',cooling:'Kühler',
    diff:'Differenzial',gearbox:'Getriebe',seat:'Sitz','seat-out':'Sitz',wing:'Heckflügel',splitter:'Frontsplitter',
    open:'Motorhaube',closed:'Motorhaube',pedal:'Bremspedal',motor:'Ölfilter',mask:'Abdeckfolie',sand:'Schleifpad',
    coat:'Lackierpistole',finish:'Abdeckfolie',raised:'Wagenheber',lower:'Wagenheber'
  };
  const carried = stage => stage.title.includes('Ölfilter') ? 'motor' : stage.title.includes('Schlauch') ? 'hose'
    : stage.title.includes('Stecker') ? 'plug' : stage.title.includes('Dichtung') ? 'seal' : stage.visual;
  const isNew = stage => /(?:^Neu|\bneue[nrms]?\b|\bSportluftfilter\b|\bAluminiumkühler\b|\bSchraubensatz\b|\bLeichten Sitz\b)/i.test(stage.title);
  const isRemoved = stage => /(?:aus(?:bauen| dem| der| seiner)|abziehen|abnehmen|alte[nr]? |gerade von|Serienlader)/i.test(stage.title);

  const NEW_SLOT=[1020,120], OLD_SLOT=[1020,367];
  // Layout decisions use the actual game container, not the physical screen.
  const layouts={
    wide:{id:'wide',width:1200,height:540,newSlot:NEW_SLOT,oldSlot:OLD_SLOT},
    narrow:{id:'narrow',width:960,height:930,newSlot:[118,666],oldSlot:[598,666]}
  };
  function jobLayout(width,height){
    return width<560||width<900&&height>width*.94?layouts.narrow:layouts.wide;
  }
  function inventoryCards(layout,type,count){
    const anchor=type==='new'?layout.newSlot:layout.oldSlot;
    return Array.from({length:Math.min(4,Math.max(1,count))},(_,i)=>({x:anchor[0]+i%2*(layout.id==='narrow'?238:116),y:anchor[1]+Math.floor(i/2)*(layout.id==='narrow'?166:105),width:layout.id==='narrow'?220:106,height:layout.id==='narrow'?160:100}));
  }
  function adaptPlan(rows,layout){
    return rows.map(p=>p.transfer==='new'?{...p,at:layout.newSlot}:p.transfer==='old'?{...p,to:layout.oldSlot}:p);
  }
  function jobPoint(layout,rect,x,y){
    return [(x-rect.left)*layout.width/Math.max(1,rect.width),(y-rect.top)*layout.height/Math.max(1,rect.height)];
  }
  function hitSlop(layout,displayWidth,pointerType){
    return pointerType==='touch'||pointerType==='pen'?Math.max(0,Math.min(43,22*layout.width/Math.max(1,displayWidth)-31)):0;
  }
  const transfers={
    tires:[['Rad gerade von','old','wheel'],['Neues Rad auf','new','wheel']],
    brakes:[['Beide alten Bremsbeläge','old','pads'],['die alte Bremsscheibe','old','rotor'],['die neue Bremsscheibe','new','rotor'],['Neue Beläge','new','pads']],
    chassis:[['Altes Federbein','old','strut'],['Neues Federbein','new','strut']],
    engine:[['Ansaugschlauch aus','old','hose'],['Filterkasten aus','old','intake'],['Sportluftfilter in','new','intake'],['Neuen Schlauch zwischen','new','hose']],
    turbo:[['Serienlader vom','old','turbo'],['Neue Flanschdichtung','new','seal'],['Turbolader auf den Flansch','new','turbo']],
    cooling:[['Alten Kühler aus','old','cooling'],['Aluminiumkühler in','new','cooling']],
    diff:[['mit der Getriebestütze absenken','old','diff'],['auf den Träger heben','new','diff']],
    gearbox:[['mit der Getriebestütze absenken','old','gearbox'],['auf den Träger heben','new','gearbox']],
    weight:[['Seriensitz ausbauen','old','seat'],['Leichten Sitz','new','seat']],
    aero:[['Linke Halterung aufsetzen','new','mount'],['Rechte Halterung aufsetzen','new','mount'],['Flügel waagerecht','new','wing'],['Frontsplitter mittig','new','splitter']],
    service:[['Ölfilter aus der Aufnahme','old','motor'],['Neuen Ölfilter in','new','motor']]
  };
  function inventory(job,rows=plan(job.id,job.revision)){
    const stock={},old={},installed={};
    for(let i=0;i<rows.length;i++){
      const {transfer,kitPart}=rows[i];
      if(transfer==='new'){const bucket=i<job.step?installed:stock;bucket[kitPart]=(bucket[kitPart]||0)+1;}
      else if(transfer==='old'&&i<job.step)old[kitPart]=(old[kitPart]||0)+1;
    }
    return {stock,old,installed};
  }
  function plan(id,revision=2) {
    let rows;
    if (['tires','chassis','brakes'].includes(id)) rows=wheel(id,revision);
    else if (id === 'diff' || id === 'gearbox') rows=driveUnit(id);
    else if (Object.hasOwn(engineJobs,id)) rows=[hood(),...engineJobs[id],shut()].map(step=>({...step,view:'engine',area:'Motorraum'}));
    else rows=cabinOrBody(id);
    if(revision===3&&['tires','brakes','chassis'].includes(id)){
      rows=rows.filter(step=>!((step.visual==='wheel'&&/Radschraube|Über Kreuz/.test(step.title))||step.visual==='bolt-kit'));
      rows=rows.flatMap(step=>{
        const common={view:'wheel',area:step.area,corner:step.corner};
        if(step.visual==='wheel-out')return [{...hold('Zentralverschluss lösen','impact',rotorCenter,2,'center-lock'),...common},step];
        if(step.visual==='wheel-in')return [step,{...hold('Zentralverschluss sichern','torque',rotorCenter,2,'center-lock'),...common}];
        return [step];
      });
    }
    const short = {impact:.86,torque:.94,ratchet:1.04,hand:.83,jack:2.05,hose:2.65,tablet:2.5};
    return rows.map(step=>{
      const {tool,move,visual,title}=step;
      const seconds=move==='hold'?Math.min(step.seconds,short[tool]??step.seconds):step.seconds;
      const part=carried(step);
      const rule=move==='drag'&&transfers[id]?.find(([match])=>title.toLowerCase().includes(match.toLowerCase()));
      const result={...step,seconds,part,kit:id,label:component[part]??({hose:'Schlauch',plug:'Sensorstecker',seal:'Dichtung'}[part]||component[visual]),newPart:isNew(step),oldPart:isRemoved(step)};
      if(rule){const [,transfer,kitPart]=rule;
        Object.assign(result,{transfer,kitPart,newPart:transfer==='new',oldPart:transfer==='old',label:root.GarageRepublicModel.PART_LABELS[kitPart][transfer==='new'?1:0]});
        if(transfer==='new')result.at=NEW_SLOT;else result.to=OLD_SLOT;
      }return result;
    });
  }

  // A single visual assembly snapshot, derived from persisted completed steps.
  // Never infer that a part was installed simply because its job is active.
  const partUpgrade={wheel:'tires',rotor:'brakes',pads:'brakes',strut:'chassis',intake:'engine',hose:'engine',turbo:'turbo',seal:'turbo',cooling:'cooling',diff:'diff',gearbox:'gearbox',seat:'weight',wing:'aero',mount:'aero',splitter:'aero'};
  const partBenefits={
    wheel:'Präzisere Felge · mehr Haftung',rotor:'Größer · belüftet und gelocht',pads:'Sportreibmaterial · temperaturstabil',
    strut:'Einstellbarer Dämpfer · progressive Feder',intake:'Große Filterfläche · freierer Luftstrom',hose:'Verstärktes Silikon · formstabil',
    turbo:'Größeres Verdichterrad · besserer Durchsatz',seal:'Neue Dichtflächen · dicht',cooling:'Mehr Kühlfläche · Aluminium',
    diff:'Verstärktes Sperrdifferenzial',gearbox:'Verstärkte Rippen · kürzere Schaltzeit',seat:'Leichte Schale · Seitenhalt',
    wing:'Carbonprofil · mehr Abtrieb',mount:'Verstärkte Aluhalter',splitter:'Steifer Carbonboden · Anpressdruck',motor:'Frischer Filter · sauberer Ölkreislauf'
  };
  function assemblyState(profile,job,rows=plan(job.id,job.revision),dragging=false){
    const stage=rows[Math.min(job.step,rows.length-1)],done=rows.slice(0,job.step),up=new Set(profile.upgrades||[]);
    const relevant=done.filter(p=>stage.corner===undefined||p.corner===stage.corner);
    const parts=Object.fromEntries(Object.keys(partBenefits).map(id=>[id,{present:true,fresh:up.has(partUpgrade[id])}]));
    parts.mount.present=up.has('aero');
    const apply=p=>{
      if(!p.kitPart||!parts[p.kitPart]||!p.transfer)return;
      parts[p.kitPart]={present:p.transfer==='new',fresh:p.transfer==='new'};
    };
    relevant.forEach(apply);
    if(dragging&&stage.transfer==='old')apply(stage);
    const last=(remove,install)=>{
      const p=[...relevant].reverse().find(p=>p.title.includes(remove)||p.title.includes(install));
      return !!p?.title.includes(remove);
    };
    const temporary=(remove,install)=>last(remove,install)||(dragging&&stage.title.includes(remove));
    const lastWheel=[...relevant].reverse().find(p=>p.visual==='wheel-out'||p.visual==='wheel-in');
    const drawWheel=(!lastWheel||lastWheel.visual==='wheel-in')&&!(dragging&&stage.visual==='wheel-out');
    if(stage.kit!=='tires')parts.wheel.present=drawWheel;
    const boltsNow=bolts.map(at=>{
      let mounted=true;
      for(const p of relevant){
        if(p.visual==='bolt-kit'||p.visual==='wheel-in')mounted=p.visual==='bolt-kit';
        if(p.at[0]===at[0]&&p.at[1]===at[1]&&p.visual==='wheel')mounted=!p.title.includes('lösen');
      }
      return mounted;
    });
    const mountCount=up.has('aero')?2:done.filter(p=>p.transfer==='new'&&p.kitPart==='mount').length;
    parts.mount.present=mountCount>0;parts.mount.fresh=mountCount>0;
    const lock=[...relevant].reverse().find(p=>p.visual==='center-lock');
    return {parts,drawWheel,boltsNow,centerLock:!lock||!lock.title.includes('lösen'),mountCount,carryWheel:dragging&&['wheel-in','wheel-out'].includes(stage.visual),caliper:temporary('Bremssattel an den Halter','Bremssattel über die Scheibe'),
      plug:temporary('Stecker vom Luftmengenmesser ab','Sensorstecker wieder'),seatPlug:temporary('Stecker der Sitzerkennung lösen','Stecker der Sitzerkennung verbinden'),
      pressurePipe:temporary('Druckrohr zur Seite','Druckrohr auf den Lader'),oilReturn:temporary('Öl-Rücklaufleitung aus','Öl-Rücklaufleitung wieder'),
      upperHose:temporary('Oberen Schlauch vom Kühler','Oberen Schlauch aufstecken'),lowerHose:temporary('Unteren Schlauch vom Kühler','Unteren Schlauch aufstecken'),
      shaft:temporary('Kardanwelle aus dem Flansch','Kardanwelle zurück')||temporary('Schaltgestänge zur Seite','Schaltgestänge wieder'),
      hoodOpen:stage.visual!=='open'||dragging,
      refitted:parts.wheel.fresh,rotor:!parts.rotor.present,rotorFresh:parts.rotor.fresh,strut:!parts.strut.present,strutFresh:parts.strut.fresh,
      filter:!parts.intake.present,filterFresh:parts.intake.fresh,hose:!parts.hose.present,turbo:!parts.turbo.present,turboFresh:parts.turbo.fresh,
      cooler:!parts.cooling.present,coolerFresh:parts.cooling.fresh,drive:!parts[job.id==='gearbox'?'gearbox':'diff'].present,seat:!parts.seat.present
    };
  }
  function comparisonPart(stage){
    if(partBenefits[stage.kitPart])return stage.kitPart;
    if(partBenefits[stage.part])return stage.part;
    return ({tires:'wheel',brakes:'rotor',chassis:'strut',engine:'intake',turbo:'turbo',cooling:'cooling',diff:'diff',gearbox:'gearbox',weight:'seat',aero:stage.visual==='splitter'?'splitter':'wing',service:'motor'})[stage.kit]||null;
  }
  function sceneParts(stage){
    if(stage.view==='engine')return [
      ['Motorblock / Ventildeckel',[475,174]],['Batterie / Sicherung',[708,160]],['Domlager',[190,160]],['Kabel / Sensoren',[426,221]],
      ['Luftfilter',[268,264],'intake'],['Ansaugschlauch',[352,252],'hose'],['Turbolader',[591,270],'turbo'],['Kühler',[480,stage.visual==='cooling'?277:412],'cooling'],
      ['Ölfilter',[581,324],'motor'],['Ausgleichsbehälter',[619,164]],['Riementrieb',[469,365]],['Bremsflüssigkeit',[267,148]]
    ];
    if(stage.view==='wheel')return [['Reifen / Felge',[477,285],'wheel'],['Federbein',[500,231],'strut'],['Domlager',[483,134]],['Bremsscheibe',[432,280],'rotor'],['Bremssattel',[586,280]],['Bremsbeläge',[555,271],'pads'],['Querlenker',[459,411]],['Spurstange',[632,350]],['Radnabe',[477,285]],['Antriebswelle',[320,285]],['Bremsschlauch',[666,197]],['Radhausschale',[327,158]]];
    if(stage.view==='interior')return [['Lenkrad',[320,157]],['Instrumente',[326,115]],['Schalthebel',[581,244]],['Mittelkonsole',[580,288]],['Fahrersitz',[441,270],'seat'],['Beifahrersitz',[677,268]],['Sitzschienen',[364,335]],['Pedalerie',[477,369]],['Gurte',[338,272]],['Türverkleidung',[220,265]]];
    if(stage.view==='drive')return [['Getriebe',[482,stage.kit==='gearbox'?273:173],'gearbox'],['Differenzial',[482,stage.kit==='diff'?273:392],'diff'],['Kardanwelle',[497,179]],['Antriebswellen',[680,284]],['Auspuff',[663,327]],['Hitzeschilde',[608,225]],['Achsträger',[285,281]],['Tank',[301,165]],['Unterboden',[298,370]],['Lager / Gelenke',[432,241]]];
    if(stage.view==='body')return [['Heckflügel',stage.visual==='splitter'?[480,127]:[473,275],'wing'],['Halter',[356,274],'mount'],['Frontsplitter',[474,351],'splitter'],['Stoßfänger',[477,314]],['Leuchten',[301,238]],['Diffusor',[477,390]],['Karosserie',[482,177]],['Befestigungen',[617,273]]];
    return [['Karosserie',[477,185]],['Räder',[300,359]],['Schweller',[477,389]],['Wagenheber',[474,427]]];
  }

  function supply(job,stage){
    if(job.id==='tires')return {part:'wheel',old:'Serienrad',fresh:'Sportreifen auf Felge',refill:'Frisches Rad'};
    if(job.id==='brakes')return {part:'rotor',old:'Serienbremsscheibe',fresh:'Belüftete Sportscheibe',refill:'Neue Bremsbeläge'};
    if(job.id==='chassis')return {part:'strut',old:'Serienfederbein',fresh:'Gewindefederbein',refill:'Neues Federbein'};
    if(job.id==='engine')return {part:'intake',old:'Serienfilterkasten',fresh:'Sportluftfilter',refill:'Neuer Ansaugschlauch'};
    if(job.id==='service')return {part:'motor',old:'Gebrauchter Ölfilter',fresh:'Frischer Ölfilter',refill:'Frisches Öl'};
    if(job.id==='paint')return {part:'coat',old:'Bisheriger Lack',fresh:'Neue Lackfarbe',refill:'Abdeckfolie'};
    const name=component[stage.visual]||title(job);
    return {part:stage.part,old:'Ausgebautes Teil',fresh:name,refill:'Neuteil bereit'};
  }

  const title = job => job.id === 'paint' ? 'Lackierung' : job.id === 'service' ? 'Motorservice' : root.GarageRepublicModel.UPGRADES[job.id].name;
  const length = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
  const near = (a,b,r=34) => length(a,b) <= r;
  function accepts(step, point,slop=0) {return near(step.at,point,(step.move==='hold'?31:43)+slop);}
  function transfer(step, point, seconds, path,slop=0) {
    if (!near(step.to,point,(step.move==='drag'?45:34)+slop)) return false;
    if (step.move==='drag') return seconds >= .32 && path >= length(step.at,step.to)*.65;
    return seconds >= step.seconds && path >= length(step.at,step.to)*.86;
  }

  root.GarageRepublicWork = {tools,plan,supply,title,accepts,transfer,inventory,assemblyState,comparisonPart,sceneParts,partBenefits,NEW_SLOT,OLD_SLOT,jobLayout,inventoryCards,adaptPlan,jobPoint,hitSlop,bolts,star,rotorCenter};
})(globalThis);
