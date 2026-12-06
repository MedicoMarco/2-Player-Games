(function (root) {
  'use strict';

  const W=root.PuzzleAtlasWorld;
  const {REGIONS,ABILITIES,ROOMS,mainRooms,secretRooms,SIDE,TYPE_NAMES,PASS}=W;
  const directions=['n','e','s','w'];
  const echoNames={mirror:'Spiegelecho',pulse:'Resonanzecho',bridge:'Brückenecho',stars:'Sternecho'};
  const help={
    light:'Drehe die Leiter, bis das Licht vom Ursprung bis zum Kristall fließt.',
    path:'Zeichne vom Start aus einen Weg durch alle Zahlen in Reihenfolge. Jedes Feld darf nur einmal besucht werden.',
    switches:'Schalte alle leuchtenden Felder aus. Ein Schalter ändert auch seine Nachbarn.',
    slides:'Schiebe nummerierte Tafeln in die Lücke. Sortiere sie zeilenweise von links oben.'
  };
  const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
  const chip=(mark,text)=>'<span class="pa-chip"><span aria-hidden="true">'+mark+'</span>'+escape(text)+'</span>';
  const action=(id,label,style='',attrs='')=>'<button type="button" class="pa-button '+style+'" data-action="'+id+'" '+attrs+'>'+escape(label)+'</button>';

  function create({stage,settings,save,sound}) {
    const state=W.load(settings.puzzleAtlas);
    const panel=document.createElement('main');
    let region=ROOMS.get(state.active).region;
    let room=ROOMS.get(state.active), echo=!!state.activeEcho, puzzle, board, mode, stack=[], moves=0;
    let notice='',hinted=-1, hintText='';
    panel.className='pa-shell';
    panel.tabIndex=-1;
    panel.setAttribute('aria-label','Puzzle Atlas');
    stage.append(panel);stage.classList.add('pa-stage');document.body.classList.add('pa-playing');

    const key=()=>W.keyOf(room.id,echo);
    const solved=()=>!!state.solved[key()];
    function persist() {
      state.active=room.id;
      state.activeEcho=echo;
      settings.puzzleAtlas=state;
      save();
    }
    function loadRoom() {
      puzzle=W.puzzleFor(key());
      const draft=state.drafts[key()];
      board=draft?.board.slice()??(solved()&&puzzle.type==='path'?puzzle.solution.slice():puzzle.initial.slice());
      if(!draft&&solved()&&puzzle.type==='light')board=puzzle.solution.slice();
      if(!draft&&solved()&&puzzle.type==='switches')board=puzzle.initial.map(()=>0);
      if(!draft&&solved()&&puzzle.type==='slides')board=puzzle.target.slice();
      mode=draft?.mode??(solved()&&!!puzzle.ability);
      moves=draft?.moves??0;
      stack=[];notice='';hinted=-1;hintText='';
    }
    function open(id,variant=false) {
      if(!W.canEnter(state,id)||(variant&&!W.canEcho(state,id)))return;
      room=ROOMS.get(id);echo=variant;region=room.region;
      loadRoom();persist();render();focusRoom();
    }
    function focusRoom() {
      const title=panel.querySelector('#pa-room-title');
      title.focus({preventScroll:true});
      if(root.matchMedia('(max-width: 760px)').matches)title.scrollIntoView({block:'start'});
    }
    function updateBoard() {
      if(!solved()&&W.isSolved(puzzle,board,mode)&&(!puzzle.ability||mode)){
        const before=W.abilities(state);
        const unlockedBefore=REGIONS.filter((_,index)=>W.regionOpen(state,index)).length;
        state.solved[key()]=true;
        const newRegion=REGIONS.filter((_,index)=>W.regionOpen(state,index)).length;
        const gain=[...W.abilities(state)].find(id=>!before.has(id));
        notice=echo?'Geheimraum entdeckt. Sein Eingang ist jetzt auf der Karte markiert.':
          room.secret?'Geheimraum gelöst und im Atlas eingetragen.':
          gain?ABILITIES[gain].name+' erhalten. Frühere Räume mit diesem Zeichen können jetzt untersucht werden.':
          newRegion>unlockedBefore?REGIONS[newRegion-1].name+' ist jetzt erreichbar.':'Raum gelöst. Benachbarte Wege sind jetzt offen.';
        sound?.(670,.14,'triangle');
      }
      state.drafts[key()]={board,mode,moves};
      persist();
    }
    function commit(next,nextMode=mode) {
      stack.push({board,mode,moves});if(stack.length>100)stack.shift();
      board=next;mode=nextMode;moves++;
      notice='';hinted=-1;hintText='';
      updateBoard();render();
    }
    function chooseTile(cell) {
      if(solved())return;
      const next=W.move(puzzle,board,cell,mode);
      if(!next){
        if(puzzle.type==='path')notice='Wähle ein freies Nachbarfeld oder tippe auf deinen Weg, um ihn zu kürzen.';
        else if(puzzle.type==='slides')notice='Nur Tafeln direkt neben der Lücke lassen sich verschieben.';
        else if(puzzle.ability&&!mode)notice='Aktiviere '+ABILITIES[puzzle.ability].name+' über dem Gitter.';
        render();return;
      }
      commit(next);
    }
    function hint() {
      if(solved())return;
      if(puzzle.ability&&!mode){hintText='Beginne mit '+ABILITIES[puzzle.ability].name+'.';}
      else if(puzzle.type==='light'){
        const light=W.transmission(puzzle,board,mode);
        hinted=puzzle.solution.findIndex((value,i)=>!light.lit.has(puzzle.target)&&puzzle.masks[i]
          &&i!==puzzle.source&&i!==puzzle.target&&!puzzle.mirrored.includes(i)&&value!==board[i]);
        hintText=hinted>=0?'Am markierten Feld stimmt die Ausrichtung noch nicht.':'Folge dem Licht bis zur ersten Unterbrechung.';
      }else if(puzzle.type==='path'){
        const index=board.findIndex((value,i)=>value!==puzzle.solution[i]);
        hinted=index<0?puzzle.solution[board.length]:board[Math.max(0,index-1)];
        hintText=index<0?'Setze den Weg am markierten Feld fort.':'Kürze den Weg am markierten Feld und probiere eine andere Richtung.';
      }else if(puzzle.type==='switches'){
        hintText='Ein Schalter kann mehrfach gedrückt werden. Zwei gleiche Schaltungen heben sich auf. Beginne an einer Kante.';
      }else{
        hinted=moves===0?puzzle.solution[0]:-1;
        hintText=hinted>=0?'Diese Tafel ist ein möglicher erster Zug.':'Ordne zuerst die oberste Zeile, dann die linke Spalte des verbleibenden Bereichs.';
      }
      render();
    }

    function worldMap() {
      const here=REGIONS[region],main=mainRooms.filter(value=>value.region===region),openRegion=W.regionOpen(state,region);
      const unlocked=W.abilities(state);
      const discovered=secretRooms.filter(value=>value.region===region&&W.canEnter(state,value.id));
      const grid=main.map(value=>{
        const available=W.canEnter(state,value.id),done=!!state.solved[value.id];
        const active=room.id===value.id;
        const badge=value.echo&&done&&unlocked.has(value.echo.ability)?ABILITIES[value.echo.ability].mark:
          value.slot===W.GATE?'⌑':done?'✓':value.slot===0?'◆':'';
        const adjacent=W.neighbors(value);
        const links=[[1,'e'],[SIDE,'s']].map(([jump,dir])=>{
          const target=value.region+'-'+(value.slot+jump);
          if(!adjacent.includes(target))return '';
          return '<i class="pa-map-link '+dir+(available&&W.canEnter(state,target)?' open':'')+'" aria-hidden="true"></i>';
        }).join('');
        return '<div class="pa-map-cell">'+links+'<button type="button" data-action="room" data-id="'+value.id+'" '+
          (available?'':'disabled ')+'class="pa-node '+(active?'active ':'')+(done?'done':'')+'" title="'+escape(value.label)+
          '" aria-label="'+escape(value.label+(done?' · gelöst':available?' · offen':' · gesperrt'))+'" '+(active?'aria-current="true"':'')+'>'+badge+'</button></div>';
      }).join('');
      const goal=region===REGIONS.length-1?'Löse die Räume des Observatoriums und finde alle Geheimräume.':
        'Für das nächste Gebiet brauchst du '+PASS+' gelöste Räume und das Tor unten rechts.';
      return '<aside class="pa-atlas" id="pa-atlas" tabindex="-1" aria-label="Weltkarte"><div class="pa-atlas-inner"><h2>Weltkarte</h2>'+
        '<div class="pa-regions" aria-label="Gebiete">'+REGIONS.map((zone,i)=>'<button type="button" data-action="region" data-id="'+i+
        '" aria-pressed="'+(i===region)+'" class="pa-region" style="--region:'+zone.hue+'"><span aria-hidden="true">'+zone.mark+
        '</span><strong>'+zone.name+'</strong><small>'+(W.regionOpen(state,i)?W.solvedIn(state,i)+' / '+W.CHAPTER:'Gesperrt')+'</small></button>').join('')+
        '</div><div class="pa-map-section" style="--zone:'+here.hue+'"><div class="pa-map-title"><h3>'+here.name+'</h3>'+
        '<small>'+W.solvedIn(state,region)+' / '+W.CHAPTER+'</small></div><div class="pa-map" aria-label="Räume in '+here.name+'">'+grid+'</div>'+
        '<p class="pa-map-goal">'+escape(openRegion?goal:'Dieses Gebiet öffnet sich, sobald du das vorherige Tor erreicht hast.')+'</p>'+
        (discovered.length?'<div class="pa-secret-list"><h3>Entdeckte Geheimräume</h3>'+discovered.map(value=>action('room',value.label,'pa-secret '+(room.id===value.id?'active':''),'data-id="'+value.id+'"')).join('')+'</div>':'')+
        '</div><div class="pa-tools"><h3>Fähigkeiten</h3><div>'+Object.entries(ABILITIES).map(([id,item])=>'<button type="button" data-action="ability-info" data-id="'+id+'" class="pa-rune '+
          (unlocked.has(id)?'available':'')+'" title="'+escape(item.name)+'" aria-label="'+escape(item.name+(unlocked.has(id)?' · erhalten':' · gesperrt'))+'">'+item.mark+'</button>').join('')+
        '</div><p id="pa-ability-info" aria-live="polite"></p></div></div></aside>';
    }

    function puzzleGrid() {
      const lights=puzzle.type==='light'?W.transmission(puzzle,board,mode):null;
      return '<div class="pa-board pa-'+puzzle.type+'" style="--size:'+puzzle.n+'" role="group" aria-label="'+TYPE_NAMES[puzzle.type]+'">'+
        Array.from({length:puzzle.n*puzzle.n},(_,i)=>{
          const at=board.indexOf(i),row=Math.floor(i/puzzle.n),col=i%puzzle.n;
          let content='',variant='',label='';
          if(lights){
            const mask=lights.masks[i],silver=puzzle.mirrored.includes(i);
            variant=(mask?'':'blank ')+(lights.lit.has(i)?'lit ':'')+(silver?'special ':'');
            label=i===puzzle.source?'Lichtquelle':i===puzzle.target?'Kristall':silver?'Reflektor':mask?'Drehbarer Leiter':'Leeres Feld';
            content=directions.filter((_,d)=>mask&(1<<d)).map(dir=>'<i class="pa-line '+dir+'"></i>').join('')+
              (mask?'<span class="pa-center">'+(i===puzzle.source?'✷':i===puzzle.target?'◆':silver?'◒':'')+'</span>':'');
          }else if(puzzle.type==='path'){
            const mark=puzzle.marks.indexOf(i);
            const wall=puzzle.blocked.includes(i),bridge=puzzle.bridges.includes(i);
            label=wall?'Mauer':bridge?'Steg':mark>=0?'Markierung '+(mark+1):'Pfadfeld';
            variant=(wall?'wall ':'')+(at>=0?'lit ':'')+(bridge?'special ':'')+(bridge&&!mode?'inactive ':'');
            if(at>=0)for(const near of [board[at-1],board[at+1]]){
              const dir=near===i-1?'w':near===i+1?'e':near===i-puzzle.n?'n':near===i+puzzle.n?'s':null;
              if(dir)content+='<i class="pa-line '+dir+'"></i>';
            }
            if(!wall&&(at>=0||mark>=0||bridge))content+='<span class="pa-center">'+(mark>=0?mark+1:bridge?'≋':'')+'</span>';
          }else if(puzzle.type==='switches'){
            const special=puzzle.special.includes(i);
            variant=(board[i]?'lit ':'')+(special?'special ':'')+(special&&!mode?'inactive ':'');
            label=(special?'Diagonalschalter':'Kreuzschalter')+(board[i]?' · an':' · aus');
            content='<span class="pa-center">'+(special?'×':'+')+'</span>';
          }else{
            variant=board[i]?'slab':'blank';
            label=board[i]?'Tafel '+board[i]:'Lücke';
            if(board[i])content='<span>'+board[i]+'</span>'+(mode&&puzzle.ability==='stars'?
              '<small aria-hidden="true">'+(Math.floor((board[i]-1)/puzzle.n)+1)+'·'+((board[i]-1)%puzzle.n+1)+'</small>':'');
          }
          return '<button type="button" data-action="tile" data-id="'+i+'" class="pa-tile '+variant+(hinted===i?' hinted':'')+
            '" aria-label="'+escape(label+' · Zeile '+(row+1)+', Spalte '+(col+1))+'" '+(solved()?'aria-disabled="true"':'')+'>'+content+'</button>';
        }).join('')+'</div>';
    }

    function roomPanel() {
      const zone=REGIONS[room.region],done=solved(),ability=puzzle.ability&&ABILITIES[puzzle.ability];
      const next=W.neighbors(room).map(id=>ROOMS.get(id)).find(value=>W.canEnter(state,value.id)&&!state.solved[value.id]);
      const progressNext=W.regionOpen(state,room.region+1)?room.region+1:null;
      const secret=room.echo&&ROOMS.get(room.echo.secret);
      const goal=room.slot===W.GATE&&room.region<REGIONS.length-1&&W.solvedIn(state,room.region)<PASS?
        'Das Tor zählt zu den '+PASS+' Räumen, die das nächste Gebiet öffnen.':'';
      const all=Object.keys(state.solved).filter(id=>ROOMS.has(id)).length===ROOMS.size;
      return '<section class="pa-room" style="--zone:'+zone.hue+';--zone-ink:'+zone.ink+'" data-theme="'+zone.theme+
        '" aria-label="Rätselraum"><header class="pa-room-head"><div class="pa-room-title"><p>'+zone.name+(room.secret?' · Geheimraum':echo?' · Echo':'')+
        '</p><h2 id="pa-room-title" tabindex="-1">'+(echo?echoNames[room.echo.ability]:room.label)+'</h2>'+
        (room.slot===0?'<p>'+zone.intro+'</p>':'')+'</div>'+chip(zone.mark,TYPE_NAMES[puzzle.type])+
        '</header><div class="pa-room-body"><div class="pa-puzzle-copy"><p>'+help[puzzle.type]+'</p>'+
        (ability?'<p>'+escape(ability.text)+(puzzle.ability==='stars'?' Hinweis auf der Tafel: Zielzeile · Zielspalte.':'')+'</p>':'')+
        (goal?'<p>'+goal+'</p>':'')+'</div>'+
        (ability&&!done?action('mode',ability.name+(mode?' aktiv':' aktivieren'),'pa-mode','aria-pressed="'+mode+'"'):'')+
        puzzleGrid()+'<div class="pa-actions">'+(!done?(action('undo','Rückgängig','',''+(stack.length?'':'disabled'))+
        action('reset','Neu starten')+action('hint','Hinweis')):chip('✓','Gelöst'))+
        '<small>'+moves+' Züge</small></div>'+
        '<div class="pa-status" role="status">'+escape(notice||hintText||(all?'Der Atlas ist vollständig.':done?'Dieser Raum ist im Atlas eingetragen.':''))+'</div>'+
        '<div class="pa-branches">'+(echo?action('room','Zum ursprünglichen Raum','', 'data-id="'+room.id+'"'):'')+
        (echo&&done&&secret?action('room','Geheimraum betreten','primary','data-id="'+secret.id+'"'):'')+
        (!echo&&done&&room.echo&&!state.solved[room.echo.id]?W.canEcho(state,room.id)?
          action('echo',echoNames[room.echo.ability]+' untersuchen','primary'):
          '<p class="pa-echo-note">'+ABILITIES[room.echo.ability].mark+' Hier ist eine Spur. Du brauchst '+ABILITIES[room.echo.ability].name+'.</p>':'')+
        (!echo&&secret&&W.canEnter(state,secret.id)?action('room','Zum Geheimraum','primary','data-id="'+secret.id+'"'):'')+
        (room.secret?action('room','Zum Eingang des Geheimraums','','data-id="'+W.ECHOES.get(room.echoId).origin+'"'):'')+
        (done&&!echo&&progressNext!==null?action('room','Weiter zum nächsten Gebiet','primary','data-id="'+progressNext+'-0"'):
          done&&!echo&&next?action('room','Weiter · '+next.label,'','data-id="'+next.id+'"'):'')+
        '</div></div></section>';
    }

    function render() {
      const button=document.activeElement?.closest?.('[data-action]');
      const focus=panel.contains(button)?[button.dataset.action,button.dataset.id??'']:null;
      const count=Object.keys(state.solved).filter(id=>ROOMS.has(id)).length;
      const discoveries=secretRooms.filter(value=>W.canEnter(state,value.id)).length;
      panel.innerHTML='<header class="pa-mast"><div class="pa-brand"><span aria-hidden="true">✷</span><h1>Puzzle Atlas</h1></div>'+
        '<div class="pa-progress"><span><strong>'+count+' / '+ROOMS.size+'</strong> Räume gelöst</span>'+
        '<span><strong>'+discoveries+' / '+secretRooms.length+'</strong> Geheimräume entdeckt</span></div>'+
        action('map','Karte anzeigen','pa-map-jump')+'</header><div class="pa-layout">'+worldMap()+roomPanel()+'</div>';
      if(focus){
        [...panel.querySelectorAll('[data-action]')].find(item=>item.dataset.action===focus[0]&&(item.dataset.id??'')===focus[1])
          ?.focus({preventScroll:true});
      }
    }

    panel.addEventListener('keydown',event=>{
      const tile=event.target.closest('.pa-tile');
      if(!tile||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();
      const i=Number(tile.dataset.id),n=puzzle.n;
      const j=event.key==='ArrowUp'?i-n:event.key==='ArrowDown'?i+n:
        event.key==='ArrowLeft'?i%n?i-1:i:i%n<n-1?i+1:i;
      panel.querySelector('.pa-tile[data-id="'+j+'"]')?.focus({preventScroll:true});
    });
    panel.addEventListener('click',event=>{
      const button=event.target.closest('[data-action]');
      if(!button||button.disabled)return;
      const {action:id,id:target}=button.dataset;
      switch(id){
        case 'room':open(target);break;
        case 'echo':open(room.id,true);break;
        case 'region':region=Number(target);render();break;
        case 'map':{
          const map=panel.querySelector('#pa-atlas');map.focus({preventScroll:true});map.scrollIntoView({block:'start'});break;
        }
        case 'ability-info':{
          const item=ABILITIES[target],text=panel.querySelector('#pa-ability-info');
          text.textContent=W.abilities(state).has(target)?item.text:'Freischaltung in '+REGIONS[item.region].name+'.';break;
        }
        case 'tile':chooseTile(Number(target));break;
        case 'mode':if(!solved())commit(board,!mode);break;
        case 'hint':hint();break;
        case 'reset':
          if(solved())break;
          board=puzzle.initial.slice();mode=false;moves=0;stack=[];hinted=-1;hintText='';notice='Rätsel neu gestartet.';
          updateBoard();render();break;
        case 'undo':{
          if(solved()||!stack.length)break;
          const previous=stack.pop();({board,mode,moves}=previous);
          hinted=-1;hintText='';notice='';updateBoard();render();break;
        }
      }
    });
    loadRoom();render();
    return {update(){},draw(){},leave(){stage.classList.remove('pa-stage');document.body.classList.remove('pa-playing');panel.remove();}};
  }

  function cover() {
    const canvas=document.createElement('canvas');
    canvas.width=800;canvas.height=480;
    const c=canvas.getContext('2d');
    const wash=c.createLinearGradient(0,0,800,480);
    wash.addColorStop(0,'#1a2636');wash.addColorStop(.52,'#202d3f');wash.addColorStop(1,'#111a27');
    c.fillStyle=wash;c.fillRect(0,0,800,480);
    c.save();c.translate(470,251);c.rotate(-.16);
    const pattern=[[0,0],[1,0],[2,0],[4,0],[5,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],
      [1,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[6,3],[1,4],[2,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5]];
    for(let i=0;i<pattern.length;i++){
      const [x,y]=pattern[i],px=(x-2.5)*53,py=(y-2.5)*53;
      const color=REGIONS[(x+y)%REGIONS.length].hue;
      c.fillStyle=i%4===0?color:'#27384b';
      c.strokeStyle=color;c.lineWidth=1.6;
      c.beginPath();c.roundRect(px,py,42,42,7);c.fill();c.stroke();
      if(i%4===0){c.fillStyle='#19252f';c.textAlign='center';c.font='bold 22px system-ui';c.fillText('✦',px+21,py+29);}
      for(const [dx,dy] of [[1,0],[0,1]])if(pattern.some(([a,b])=>a===x+dx&&b===y+dy)){
        c.strokeStyle='#798a9d';c.beginPath();c.moveTo(px+21+21*dx,py+21+21*dy);c.lineTo(px+21+32*dx,py+21+32*dy);c.stroke();
      }
    }
    c.restore();
    c.fillStyle='#f0bd75';c.font='32px Georgia';c.fillText('✷',56,156);
    c.fillStyle='#f7eddd';c.font='700 63px Georgia';c.fillText('Puzzle',53,236);c.fillText('Atlas',53,305);
    return canvas.toDataURL('image/jpeg',.91);
  }
  root.PuzzleAtlas={create,cover};
})(globalThis);
