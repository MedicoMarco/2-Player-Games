(function (root) {
  'use strict';

  const SIDE = 6;
  const CHAPTER = SIDE * SIDE;
  const GATE = CHAPTER - 1;
  const PASS = 12;
  const NAMES = [
    ['Vorhalle', 'Bögen', 'Archiv', 'Atrium', 'Treppen', 'Kammern'],
    ['Ufer', 'Schleusen', 'Pfeiler', 'Speicher', 'Kanal', 'Hafen'],
    ['Spiegelsaal', 'Galerie', 'Warte', 'Kabinett', 'Fenster', 'Sternhof'],
    ['Schacht', 'Räder', 'Stollen', 'Bühne', 'Federwerk', 'Glockenturm'],
    ['Gewächshaus', 'Ranken', 'Pavillon', 'Wipfel', 'Kaskade', 'Samenbank'],
    ['Polwarte', 'Kuppel', 'Observatorium', 'Krater', 'Instrumente', 'Zenit']
  ];
  const REGIONS = [
    {name:'Bernsteinstadt', mark:'◆', hue:'#f0bd75', ink:'#432916', theme:'sand', intro:'Ein Licht führt durch die verschütteten Hallen.'},
    {name:'Versunkenes Delta', mark:'≈', hue:'#79dad1', ink:'#113638', theme:'water', intro:'Die alten Schleusen zeichnen Wege durch das Wasser.'},
    {name:'Spiegelgebirge', mark:'◒', hue:'#b9b7ff', ink:'#29274a', theme:'glass', intro:'Im Glas erscheinen Räume, die der Atlas bisher verschwiegen hat.'},
    {name:'Uhrwerk unter Tage', mark:'✺', hue:'#ff9d82', ink:'#462720', theme:'metal', intro:'Tief im Berg antwortet jede Maschine mit einem zweiten Ton.'},
    {name:'Hängende Gärten', mark:'❋', hue:'#bbdd8d', ink:'#263a25', theme:'garden', intro:'Stege verbinden die Gewächshäuser über dem Nebel.'},
    {name:'Nachtobservatorium', mark:'✦', hue:'#9fc9ff', ink:'#1c2a43', theme:'night', intro:'Die letzten Instrumente richten den Blick auf die Rückseite des Atlas.'}
  ];
  const ABILITIES = {
    mirror: {name:'Spiegel', mark:'◒', region:2, text:'Zeigt Spiegelechos in früheren Räumen. Im Lichtgitter kippt er die silbernen Reflektoren.'},
    pulse: {name:'Resonanz', mark:'✺', region:3, text:'Öffnet Resonanzechos. Im Schalterfeld lassen sich violette Felder im Diagonalmuster schalten.'},
    bridge: {name:'Brücke', mark:'❋', region:4, text:'Macht Brückenechos sichtbar. Im Pfadnetz können gestrichelte Stege betreten werden.'},
    stars: {name:'Sternlinse', mark:'✦', region:5, text:'Legt Sternechos frei und zeigt im Schiebebild die Zielposition aller Tafeln.'}
  };
  const ECHO_SLOTS = [5, 14, 22, 30];
  const ECHO_ABILITIES = [
    ['mirror','mirror','mirror','mirror'], ['mirror','mirror','mirror','mirror'],
    ['mirror','mirror','pulse','pulse'], ['pulse','pulse','bridge','bridge'],
    ['bridge','bridge','stars','stars'], ['stars','stars','stars','stars']
  ];
  const TYPES = ['light','path','switches','slides'];
  const TYPE_NAMES = {light:'Lichtgitter', path:'Pfadnetz', switches:'Schalterfeld', slides:'Schiebebild'};
  const ABILITY_TYPES={mirror:'light',pulse:'switches',bridge:'path',stars:'slides'};
  const SECRET_NAMES = ['Schweigender Hof','Kammer ohne Eingang','Verlorenes Gewölbe','Raum hinter der Karte'];
  const roomId = (region, slot) => region + '-' + slot;
  const mainRooms = [];
  const secretRooms = [];
  for (let region=0; region<REGIONS.length; region++) {
    for (let slot=0; slot<CHAPTER; slot++) {
      const col=slot%SIDE,row=Math.floor(slot/SIDE);
      const echo=ECHO_SLOTS.indexOf(slot);
      const type=echo>=0?ABILITY_TYPES[ECHO_ABILITIES[region][echo]]:
        slot===0&&region===0?'light':TYPES[(col+2*row+region)%TYPES.length];
      mainRooms.push({id:roomId(region,slot),region,slot,row,col,type,
        label:slot===0?'Eingang · '+NAMES[region][0]:slot===GATE?'Tor · '+NAMES[region][5]:
          NAMES[region][row]+' · '+String(col+1).padStart(2,'0'),
        echo:echo<0?null:{id:region+'-echo'+echo,ability:ECHO_ABILITIES[region][echo],secret:region+'-secret'+echo}});
    }
    for(let i=0;i<4;i++)secretRooms.push({id:region+'-secret'+i,region,slot:CHAPTER+i,
      label:SECRET_NAMES[i],type:TYPES[(i*3+region)%TYPES.length],secret:true,echoId:region+'-echo'+i});
  }
  const echoes = mainRooms.filter(room=>room.echo).map(room=>({...room.echo,region:room.region,origin:room.id,
    type:room.type}));
  const ROOMS = new Map([...mainRooms,...secretRooms].map(room=>[room.id,room]));
  const ECHOES = new Map(echoes.map(echo=>[echo.id,echo]));
  const PUZZLES = new Map();
  const keyOf = (id,echo) => echo?ROOMS.get(id)?.echo?.id:id;
  const solvedIn = (state,region) => mainRooms.filter(room=>room.region===region&&state.solved[room.id]).length;

  function regionOpen(state, region) {
    for(let previous=0;previous<region;previous++){
      if(!state.solved[roomId(previous,GATE)]||solvedIn(state,previous)<PASS)return false;
    }
    return region>=0&&region<REGIONS.length;
  }
  function abilities(state) {
    return new Set(Object.keys(ABILITIES).filter(id=>regionOpen(state,ABILITIES[id].region)));
  }
  function neighbors(room) {
    if(room.secret)return [];
    const {region,row,col}=room;
    return [[-1,0],[1,0],[0,-1],[0,1]].map(([dr,dc])=>[row+dr,col+dc])
      .filter(([r,c])=>r>=0&&r<SIDE&&c>=0&&c<SIDE).map(([r,c])=>roomId(region,r*SIDE+c));
  }
  function canEnter(state,id) {
    const room=ROOMS.get(id);
    if(!room||!regionOpen(state,room.region))return false;
    if(room.secret)return !!state.solved[room.echoId];
    return room.slot===0||!!state.solved[id]||neighbors(room).some(key=>state.solved[key]);
  }
  function canEcho(state,id) {
    const room=ROOMS.get(id);
    return !!(room?.echo&&state.solved[id]&&abilities(state).has(room.echo.ability));
  }
  function info(id) {
    return ROOMS.get(id)||ECHOES.get(id);
  }

  function seeded(key) {
    let value=2166136261;
    for(const letter of key)value=Math.imul(value^letter.charCodeAt(0),16777619)>>>0;
    return cap=>{
      value=(Math.imul(value,1664525)+1013904223)>>>0;
      return Math.floor(value/4294967296*cap);
    };
  }
  const list=n=>Array.from({length:n},(_,i)=>i);
  const directions=[[-1,0],[0,1],[1,0],[0,-1]];
  const gridNeighbors=(cell,n,dirs=directions)=>dirs.map(([dr,dc])=>[Math.floor(cell/n)+dr,cell%n+dc])
    .filter(([r,c])=>r>=0&&r<n&&c>=0&&c<n).map(([r,c])=>r*n+c);
  const middle=(a,b)=>a===b?0:b===a+1?1:b>a?2:b===a-1?3:0;
  function shuffled(items,random) {
    const pool=items.slice();
    for(let i=pool.length-1;i>0;i--){
      const j=random(i+1);
      [pool[i],pool[j]]=[pool[j],pool[i]];
    }
    return pool;
  }
  function walk(n,length,random) {
    let best=[];
    for(let attempt=0;attempt<55;attempt++){
      const path=[random(n*n)];
      while(path.length<length){
        const options=gridNeighbors(path.at(-1),n).filter(cell=>!path.includes(cell));
        if(!options.length)break;
        path.push(options[random(options.length)]);
      }
      if(path.length>best.length)best=path;
      if(path.length>=length)break;
    }
    return best;
  }
  const rotate=(mask,turn)=>((mask<<turn)|(mask>>(4-turn)))&15;
  const mirror=mask=>(mask&5)|((mask&2)<<2)|((mask&8)>>2);
  function makeLight(n,level,random,needsMirror) {
    const path=walk(n,Math.min(n*n,5+Math.floor(level*.7)),random);
    const missingMirror=needsMirror?path.slice(1,-1).filter((cell,i)=>middle(cell,path[i])%2!==middle(cell,path[i+2])%2):[];
    const mirrored=missingMirror.slice(0,Math.max(1,Math.floor(level/4)));
    const masks=list(n*n).map(()=>0);
    path.forEach((cell,i)=>{
      if(i>0)masks[cell]|=1<<middle(cell,path[i-1]);
      if(i<path.length-1)masks[cell]|=1<<middle(cell,path[i+1]);
    });
    for(const cell of mirrored)masks[cell]=mirror(masks[cell]);
    const source=path[0],target=path.at(-1);
    const fixed=[source,target,...mirrored];
    const grid=masks.map((mask,i)=>mask?(fixed.includes(i)?0:random(3)+1):0);
    const solution=list(n*n).map(()=>0);
    if(grid.every((value,i)=>!value||rotate(masks[i],value)===masks[i])){
      const tile=path.find(cell=>!fixed.includes(cell));
      if(tile!==undefined)grid[tile]=1;
    }
    return {type:'light',n,masks,mirrored,source,target,initial:grid,solution};
  }
  function makePath(n,level,random,needsBridge) {
    const path=walk(n,Math.min(n*n,8+Math.floor(level*.82)),random);
    const marks=[path[0],...path.slice(2,-2).filter((_,i)=>i%Math.max(3,5-Math.floor(level/5))===0),path.at(-1)];
    const free=list(n*n).filter(i=>!path.includes(i));
    const blocked=shuffled(free,random).slice(0,Math.round(free.length*.48));
    const bridges=needsBridge?path.slice(2,-2).filter((cell,i)=>i%Math.max(3,5-Math.floor(level/6))===1):[];
    return {type:'path',n,marks,blocked,bridges,initial:[marks[0]],solution:path};
  }
  const cross=[[0,0],...directions], diag=[[0,0],[-1,-1],[-1,1],[1,-1],[1,1]];
  function makeSwitches(n,level,random,needsPulse) {
    const chosen=shuffled(list(n*n),random).slice(0,Math.min(n*n,3+Math.floor(level*.67)));
    const special=needsPulse?chosen.slice(0,Math.max(2,Math.floor(chosen.length/2))):[];
    const puzzle={type:'switches',n,special,initial:list(n*n).map(()=>0),solution:chosen};
    for(const cell of chosen)for(const neighbor of affects(puzzle,cell))puzzle.initial[neighbor]^=1;
    if(puzzle.initial.every(value=>!value)){
      const cell=chosen.pop();
      for(const neighbor of affects(puzzle,cell))puzzle.initial[neighbor]^=1;
    }
    return puzzle;
  }
  function makeSlides(n,level,random) {
    const target=list(n*n).map(i=>(i+1)%(n*n)),initial=target.slice();
    const history=[];
    let hole=initial.indexOf(0),previous=-1;
    for(let i=0;i<7+level*3;i++){
      const options=gridNeighbors(hole,n).filter(cell=>cell!==previous);
      const cell=options[random(options.length)];
      history.push(hole);
      [initial[hole],initial[cell]]=[initial[cell],initial[hole]];
      previous=hole;hole=cell;
    }
    if(initial.every((v,i)=>v===target[i])){
      const cell=gridNeighbors(hole,n)[0];history.push(hole);[initial[hole],initial[cell]]=[initial[cell],initial[hole]];
    }
    return {type:'slides',n,initial,target,solution:history.reverse()};
  }

  function puzzleFor(key) {
    if(PUZZLES.has(key))return PUZZLES.get(key);
    const room=info(key);
    if(!room)return null;
    const region=room.region;
    const source=room.origin?ROOMS.get(room.origin):room;
    const difficulty=key==='0-0'?0:2+region+Math.floor(source.slot/6)+(room.secret===true?2:0);
    const random=seeded('puzzle-atlas-v1:'+(room.ability==='stars'?key:source.id));
    const n=room.type==='slides'?(difficulty>=10?4:3):room.type==='switches'?(difficulty>=8?5:4):Math.min(7,4+Math.floor(difficulty/4));
    const ability=room.ability||(room.secret===true?ECHOES.get(room.echoId)?.ability:null);
    const puzzle=room.type==='light'?makeLight(n,difficulty,random,ability==='mirror'):
      room.type==='path'?makePath(n,difficulty,random,ability==='bridge'):
      room.type==='switches'?makeSwitches(n,difficulty,random,ability==='pulse'):makeSlides(n,difficulty,random);
    puzzle.ability=ability;
    PUZZLES.set(key,puzzle);
    return puzzle;
  }

  function transmission(puzzle,board,reflected) {
    const {source,n}=puzzle;
    const masks=puzzle.masks.map((mask,i)=>rotate(reflected&&puzzle.mirrored.includes(i)?mirror(mask):mask,board[i]));
    const lit=new Set([source]);
    for(const cell of lit)for(let d=0;d<4;d++){
      const row=Math.floor(cell/n)+directions[d][0],col=cell%n+directions[d][1];
      if(row<0||row>=n||col<0||col>=n)continue;
      const next=row*n+col;
      if((masks[cell]&(1<<d))&&(masks[next]&(1<<((d+2)%4))))lit.add(next);
    }
    return {masks,lit};
  }
  function validPath(puzzle,board) {
    const {marks,blocked,n}=puzzle;
    if(board[0]!==marks[0]||new Set(board).size!==board.length)return false;
    let at=0;
    return board.every((cell,i)=>{
      if(blocked.includes(cell)||(i&&!gridNeighbors(board[i-1],n).includes(cell)))return false;
      if(marks[at]===cell)at++;
      else if(marks.includes(cell))return false;
      return true;
    });
  }
  function affects(puzzle,cell) {
    return gridNeighbors(cell,puzzle.n,puzzle.special.includes(cell)?diag:cross);
  }
  function isSolved(puzzle,board,mode=false) {
    if(puzzle.type==='light')return transmission(puzzle,board,mode).lit.has(puzzle.target);
    if(puzzle.type==='path')return board.at(-1)===puzzle.marks.at(-1)&&validPath(puzzle,board)
      && (!puzzle.bridges.length||mode&&puzzle.bridges.some(cell=>board.includes(cell)));
    if(puzzle.type==='switches')return board.every(value=>value===0);
    return board.every((value,i)=>value===puzzle.target[i]);
  }
  function move(puzzle,board,cell,mode=false) {
    if(!Number.isInteger(cell)||cell<0||cell>=puzzle.n*puzzle.n)return null;
    const next=board.slice();
    if(puzzle.type==='light'){
      if(!puzzle.masks[cell]||cell===puzzle.source||cell===puzzle.target||puzzle.mirrored.includes(cell))return null;
      next[cell]=(next[cell]+1)%4;
    }else if(puzzle.type==='path'){
      const index=board.indexOf(cell);
      if(index>=0)return index<board.length-1?board.slice(0,index+1):null;
      if(!mode&&puzzle.bridges.includes(cell))return null;
      next.push(cell);
      if(!validPath(puzzle,next))return null;
    }else if(puzzle.type==='switches'){
      if(puzzle.special.includes(cell)&&!mode)return null;
      for(const affected of affects(puzzle,cell))next[affected]^=1;
    }else{
      const hole=board.indexOf(0);
      if(!gridNeighbors(hole,puzzle.n).includes(cell))return null;
      [next[hole],next[cell]]=[next[cell],next[hole]];
    }
    return next;
  }
  function cleanBoard(puzzle,board) {
    if(!Array.isArray(board)||board.some(i=>!Number.isInteger(i)||i<0))return null;
    const count=puzzle.n*puzzle.n;
    if(puzzle.type==='path')return board.length<=count&&board.every(i=>i<count)&&validPath(puzzle,board)?board.slice():null;
    if(board.length!==count)return null;
    if(puzzle.type==='slides')return new Set(board).size===count&&board.every(i=>i<count)?board.slice():null;
    const limit=puzzle.type==='switches'?2:4;
    if(board.some(n=>n>=limit))return null;
    if(puzzle.type==='light'&&[puzzle.source,puzzle.target,...puzzle.mirrored].some(i=>board[i]))return null;
    return board.slice();
  }
  function load(raw={}) {
    const state={version:1,active:'0-0',solved:Object.create(null),drafts:Object.create(null)};
    if(!raw||typeof raw!=='object'||raw.version!==1)return state;
    for(const id of [...ROOMS.keys(),...ECHOES.keys()])if(raw.solved?.[id]===true)state.solved[id]=true;
    for(const id of Object.keys(raw.drafts??{})){
      const puzzle=puzzleFor(id);
      if(!puzzle)continue;
      const original=raw.drafts[id];
      const board=cleanBoard(puzzle,original?.board);
      if(board)state.drafts[id]={board,mode:!!original.mode,moves:Number.isSafeInteger(original.moves)?Math.max(0,original.moves):0};
    }
    if(typeof raw.active==='string'&&canEnter(state,raw.active))state.active=raw.active;
    if(raw.activeEcho===true&&canEcho(state,state.active))state.activeEcho=true;
    return state;
  }

  root.PuzzleAtlasWorld={SIDE,CHAPTER,GATE,PASS,REGIONS,ABILITIES,TYPE_NAMES,ROOMS,ECHOES,mainRooms,secretRooms,
    solvedIn,regionOpen,abilities,neighbors,canEnter,canEcho,keyOf,puzzleFor,transmission,move,isSolved,load};
})(globalThis);
