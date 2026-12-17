const tdefense=()=>{
const FONT='"Avenir Next","Segoe UI",system-ui,sans-serif',thumb=!!window.NOFIN;
const GW=20,GH=13,CS=40,MW=GW*CS,MH=GH*CS,TAU=Math.PI*2,GOLD='#ffd166';
const dist=(a,b,x,y)=>Math.hypot(a-x,b-y),lerp=(a,b,t)=>a+(b-a)*t;
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;

/* ---------- Türme ---------- */
const TW=[
 {id:'imp',n:'Imp-Nest',cost:60,up:[50,90,160],d:'Schnelle Feuerbälle auf ein Ziel. Billig und vielseitig.',
  lv:[{d:11,r:105,f:.55},{d:18,r:115,f:.48},{d:30,r:125,f:.40},{d:48,r:140,f:.34}]},
 {id:'bal',n:'Knochenballista',cost:120,up:[110,190,320],d:'Große Reichweite, mächtige Bolzen, ignoriert Rüstung.',
  lv:[{d:55,r:190,f:1.7},{d:92,r:205,f:1.6},{d:150,r:220,f:1.5},{d:260,r:240,f:1.35}]},
 {id:'mor',n:'Lavamörser',cost:150,up:[130,210,350],d:'Lavageschosse mit Flächenschaden gegen Gruppen.',
  lv:[{d:40,r:150,f:2.0,s:50},{d:62,r:160,f:1.95,s:58},{d:96,r:170,f:1.85,s:66},{d:152,r:185,f:1.8,s:76}]},
 {id:'chn',n:'Seelenkette',cost:90,up:[70,120,200],d:'Verlangsamt Feinde. Auf Stufe 4 lädt Höllenfeuer 50% schneller.',
  lv:[{d:3,r:95,f:.5,sl:.28},{d:5,r:105,f:.5,sl:.35},{d:8,r:115,f:.5,sl:.43},{d:14,r:125,f:.5,sl:.50}]},
 {id:'blt',n:'Dunkelblitz',cost:150,up:[130,210,350],d:'Kettenblitz springt auf mehrere Feinde über.',
  lv:[{d:24,r:120,f:1.2,c:3},{d:36,r:130,f:1.1,c:4},{d:54,r:140,f:1.0,c:5},{d:84,r:150,f:.9,c:7}]},
 {id:'ptn',n:'Pestturm',cost:130,up:[110,180,300],d:'Gift ignoriert Rüstung und wirkt weiter, auch nach dem Treffer.',
  lv:[{d:4,r:115,f:.9,p:12,pt:4},{d:5,r:125,f:.85,p:20,pt:4.5},{d:8,r:135,f:.8,p:34,pt:5},{d:10,r:150,f:.75,p:57,pt:5.5}]},
 {id:'alt',n:'Opferaltar',cost:115,up:[110,180,300],d:'Erzeugt Seelen.',
  lv:[{g:.48,r:0},{g:.85,r:0},{g:1.35,r:0},{g:2.1,r:0}]}
];
const FUSION=[
 {n:'Impschwarm',desc:'3 Feuerimps verfolgen Gegner.',cd:12,col:'#ff9860'},
 {n:'Knochenlanze',desc:'Durchschlägt Schilde und trifft bis zu 4 Gegner.',cd:8,col:'#f0dfb8'},
 {n:'Vulkankern',desc:'Glühendes Feld mit 4 Sekunden Nachschaden.',cd:10,col:'#ff7840'},
 {n:'Zeitfessel',desc:'Stoppt Gegner kurz; bremst Bosse stark.',cd:12,col:'#c9a0ff'},
 {n:'Gewitterkrone',desc:'Entlädt Blitze auf bis zu 8 Gegner.',cd:9,col:'#9bd8ff'},
 {n:'Seuchenherz',desc:'Verteilt ansteckendes Gift im Umkreis.',cd:11,col:'#a4e668'},
 {n:'Seelenfürst',desc:'3 Seelengeister sammeln zusätzliche Seelen.',cd:15,col:'#ffd166'}
];
const SHORT=['Schnell · günstig','Weit · Rüstungsbrecher','Flächenschaden','Verlangsamt alle','Kettenblitz','Gift · ignoriert Rüstung','Seelen pro Sekunde'];
const TMODE=['Erster','Letzter','Stärkster','Schwächster'];

/* ---------- Gegner ---------- */
const UN={
 knappe:{n:'Knappe',hp:40,sp:38,ar:0,g:4,u:1,gp:.9,r:8,l:1},
 spaeher:{n:'Späher',hp:26,sp:68,ar:0,g:4,u:1,gp:.55,r:6.5,l:1},
 ritter:{n:'Ritter',hp:135,sp:33,ar:5,g:11,u:3,gp:1.5,r:10,l:2},
 priester:{n:'Priester',hp:75,sp:36,ar:0,g:9,u:2,gp:1.3,r:8.5,l:1,heal:1},
 engel:{n:'Engel',hp:105,sp:50,ar:2,g:13,u:3,gp:1.2,r:9,l:2,sr:.5},
 ramme:{n:'Rammbock',hp:520,sp:23,ar:8,g:32,u:8,gp:3,r:13,l:4},
 schild:{n:'Schildwächter',hp:125,sp:30,ar:3,g:13,u:3,gp:1.4,r:11,l:2,shield:0.45},
 chor:{n:'Chorwächter',hp:100,sp:37,ar:1,g:15,u:3,gp:1.4,r:10,l:2,aura:true},
 aegis:{n:'Aegis-Golem',hp:390,sp:29,ar:12,g:28,u:6,gp:1.9,r:13,l:3,shield:.55},
 phantom:{n:'Phantom',hp:95,sp:79,ar:1,g:11,u:2,gp:.75,r:8,l:2,sr:.28},
 herald:{n:'Sternenherold',hp:240,sp:34,ar:3,g:22,u:5,gp:1.8,r:12,l:3,heal:1.5,aura:true},
 wolf:{n:'Frostwolf',hp:69,sp:54,ar:0,g:8,u:2,gp:.95,r:10,l:1,col:'#55e6ff',tip:'Ab 50 % LP wird er 50 % schneller. Früh bremsen.'},
 kaefer:{n:'Glutkäfer',hp:162,sp:34,ar:9,g:16,u:4,gp:1.55,r:11,l:2,col:'#ff874c',tip:'Bei 50 % LP bricht der Panzer. Gift umgeht ihn.'},
 falter:{n:'Mondfalter',hp:111,sp:43,ar:0,g:13,u:3,gp:1.25,r:9,l:2,shield:.28,col:'#78ffcf',tip:'Lädt den Schild nach 3 s einmal neu auf.'},
 pilz:{n:'Sporenbrüter',hp:147,sp:32,ar:2,g:13,u:5,gp:1.7,r:11,l:2,col:'#ff89ca',tip:'Hinterlässt zwei Keimlinge. Flächenschaden hilft.'},
 keim:{n:'Keimling',hp:30,sp:55,ar:0,g:3,r:7,l:1,col:'#ffd2ed',tip:'Kommt paarweise aus Brütern. Mit Blitz abfangen.'},
 rochen:{n:'Leererochen',hp:188,sp:46,ar:2,g:20,u:5,gp:1.65,r:11,l:3,col:'#c899ff',tip:'Violetter Schleier halbiert 2 s lang normale Treffer.'},
 boss:{n:'Erzengel',hp:2600,sp:26,ar:10,g:250,u:0,r:17,l:10,sr:.6}
};
// First encounters by map. Monsters share the regular wave budget.
function monsterPool(lv,loop){
 const i=LEVELS.indexOf(lv), pool={wolf:i===0?6:i===5||i===16?3:5};
 if(i>=1||loop)pool.kaefer=i===1||i===14?4:i<1?9:7;
 if(i>=5||loop)pool.falter=i===8||i===10?4:i<5?13:9;
 if(i>=12||loop)pool.pilz=i===12||i===17?4:i<12?17:11;
 if(i>=15||loop)pool.rochen=i===19?4:i<15?21:13;
 return pool
}
const WEIGHT={wolf:1.65,kaefer:1.15,falter:1.05,pilz:1.1,rochen:1.25,knappe:5,spaeher:3,ritter:2.2,priester:1.3,engel:1.6,ramme:.6,schild:1.4,chor:1.1,aegis:1.1,phantom:1.7,herald:.8};
const ORDER=['spaeher','wolf','phantom','knappe','priester','ritter','kaefer','engel','falter','schild','chor','herald','rochen','aegis','pilz','ramme'];

/* ---------- Level ---------- */
const LEVELS=[
 {n:'Aschepfad',sub:'Die gebrochene Bastion',waves:16,gap:42,hp:1,cm:1,gold:290,seed:11,boss:'Seraph-Hauptmann',trait:'Zorn · Tempo',
 paths:[[[-1,2],[5,2],[5,6],[2,6],[2,10],[10,10],[10,4],[15,4],[15,9],[20,9]]],pool:{knappe:1,spaeher:2,ritter:4,priester:7,schild:9},
 decor:[[0,0,"ruin"],[1,0,"ruin"],[2,0,"pillar"],[8,0,"rock"],[9,0,"rock"],[10,0,"crystal"],[11,1,"rock"],[7,4,"lava"],[7,5,"lava"],[8,5,"lava"],[7,6,"lava"],[1,8,"bones"],[0,9,"rock"],[5,12,"ruin"],[6,12,"pillar"],[7,12,"ruin"],[12,7,"pillar"],[13,7,"brazier"],[13,8,"pillar"],[17,1,"ruin"],[18,1,"pillar"],[18,2,"ruin"],[19,3,"rock"],[17,11,"lava"],[18,11,"lava"],[19,11,"lava"],[18,12,"lava"],[11,12,"bones"]],runes:[[4,3,"power"],[3,7,"range"],[6,9,"tempo"],[9,5,"power"],[14,5,"range"],[16,8,"tempo"]],
 th:{g1:'#292323',g2:'#382d29',path:'#766052',glow:'#f6a052',pool:'#ff742e'}},
 {n:'Lavafluss',sub:'Brücken über den Feuerstrom',waves:17,gap:42,hp:1.25,cm:1.04,gold:330,seed:23,boss:'Gnadenrichter',trait:'Schutzschild',
 paths:[[[-1,1],[6,1],[6,5],[13,5],[13,2],[17,2],[17,10],[10,10],[10,8],[4,8],[4,11],[20,11]]],pool:{knappe:1,spaeher:2,ritter:3,priester:5,engel:7,schild:9,ramme:11},
 decor:[[0,3,"lava"],[1,3,"lava"],[2,3,"lava"],[3,3,"lava"],[4,3,"lava"],[5,3,"lava"],[7,3,"lava"],[8,3,"lava"],[9,3,"lava"],[10,3,"lava"],[11,3,"lava"],[12,3,"lava"],[14,3,"lava"],[15,3,"lava"],[16,3,"lava"],[18,3,"lava"],[19,3,"lava"],[0,4,"lava"],[1,4,"lava"],[2,4,"lava"],[3,4,"lava"],[8,4,"lava"],[9,4,"lava"],[10,4,"lava"],[11,4,"lava"],[18,4,"lava"],[19,4,"lava"],[0,7,"lava"],[1,7,"lava"],[1,8,"lava"],[2,8,"lava"],[1,9,"lava"],[0,10,"rock"],[8,7,"crystal"],[9,7,"rock"],[14,7,"lava"],[14,8,"lava"],[15,8,"lava"],[15,9,"lava"],[18,5,"brazier"],[19,5,"rock"],[6,12,"rock"],[7,12,"crystal"],[18,12,"rock"]],runes:[[5,2,"range"],[7,6,"power"],[12,4,"tempo"],[16,7,"power"],[11,9,"range"],[5,9,"tempo"]],
 th:{g1:'#291916',g2:'#422820',path:'#746052',glow:'#ff8b36',pool:'#ff5b17'}},
 {n:'Knochenkathedrale',sub:'Zwei Portale · eine Krypta',waves:17,gap:43,hp:1.48,cm:1.08,gold:370,seed:37,boss:'Kathedralen-Wächter',trait:'Beschwörung',
 paths:[[[-1,1],[6,1],[6,5],[11,5],[11,3],[16,3],[16,7],[20,7]],[[-1,11],[4,11],[4,7],[8,7],[8,10],[14,10],[14,7],[20,7]]],pool:{knappe:1,spaeher:1,ritter:3,priester:4,engel:6,schild:7,chor:9,ramme:11},
 decor:[[1,3,"pillar"],[3,3,"pillar"],[1,5,"pillar"],[3,5,"pillar"],[1,7,"pillar"],[3,7,"pillar"],[1,9,"pillar"],[3,9,"pillar"],[9,1,"pillar"],[10,1,"obelisk"],[11,1,"pillar"],[13,1,"ruin"],[15,1,"ruin"],[17,1,"pillar"],[18,1,"brazier"],[18,2,"pillar"],[10,8,"bones"],[11,8,"ruin"],[12,8,"bones"],[17,10,"pillar"],[18,10,"obelisk"],[19,10,"pillar"],[17,11,"ruin"],[19,11,"ruin"],[6,12,"bones"],[7,12,"bones"]],runes:[[5,2,"tempo"],[7,6,"range"],[10,6,"power"],[13,8,"power"],[15,4,"range"],[5,8,"tempo"]],
 th:{g1:'#242331',g2:'#383343',path:'#766b79',glow:'#b799ef',pool:'#9265d9'}},
 {n:'Seelenmoor',sub:'Versunkene Ruinen',waves:18,gap:42,hp:1.7,cm:1.12,gold:400,seed:51,boss:'Lichtbringer',trait:'Heilung',
 paths:[[[-1,5],[3,5],[3,1],[12,1],[12,5],[7,5],[7,10],[16,10],[16,6],[20,6]]],pool:{knappe:1,spaeher:1,ritter:2,priester:3,engel:4,schild:6,chor:7,ramme:9},
 decor:[[0,0,"tree"],[1,0,"tree"],[0,1,"tree"],[1,2,"lava"],[0,2,"lava"],[1,3,"lava"],[2,3,"tree"],[5,3,"lava"],[6,3,"lava"],[6,4,"lava"],[9,2,"tree"],[10,3,"ruin"],[0,8,"tree"],[1,8,"lava"],[2,8,"lava"],[3,8,"lava"],[1,9,"lava"],[2,9,"lava"],[3,9,"tree"],[4,10,"tree"],[10,8,"lava"],[11,8,"lava"],[12,8,"lava"],[12,9,"lava"],[13,8,"tree"],[13,12,"tree"],[14,12,"tree"],[17,1,"tree"],[18,1,"lava"],[19,1,"lava"],[18,2,"lava"],[19,2,"lava"],[18,3,"tree"],[19,11,"ruin"],[18,12,"tree"]],runes:[[4,2,"range"],[8,4,"tempo"],[11,6,"power"],[8,9,"range"],[15,9,"tempo"],[17,7,"power"]],
 th:{g1:'#142b2a',g2:'#25403a',path:'#627469',glow:'#64d9bc',pool:'#32bda4'}},
 {n:'Thron des Fürsten',sub:'Die letzte Zitadelle',waves:18,gap:43,hp:1.9,cm:1.16,gold:430,seed:67,boss:'Der Reine',trait:'Drei Phasen',
 paths:[[[-1,2],[5,2],[5,9],[10,9],[10,5],[15,5],[15,10],[20,10]],[[9,-1],[9,2],[13,2],[13,7],[17,7],[17,10],[20,10]]],pool:{knappe:1,spaeher:1,ritter:2,priester:3,engel:4,schild:5,chor:6,ramme:8},
 decor:[[0,0,"pillar"],[2,0,"pillar"],[4,0,"pillar"],[6,0,"pillar"],[12,0,"pillar"],[14,0,"pillar"],[16,0,"pillar"],[18,0,"pillar"],[1,5,"lava"],[2,5,"lava"],[1,6,"lava"],[2,6,"lava"],[0,7,"spikes"],[1,8,"ruin"],[2,8,"obelisk"],[3,8,"ruin"],[7,4,"pillar"],[8,4,"brazier"],[7,5,"obelisk"],[8,5,"pillar"],[16,3,"pillar"],[17,3,"brazier"],[18,3,"pillar"],[16,4,"ruin"],[18,4,"ruin"],[2,12,"pillar"],[4,12,"pillar"],[6,12,"pillar"],[8,12,"pillar"],[11,12,"pillar"],[13,12,"pillar"],[16,12,"pillar"],[18,12,"pillar"]],runes:[[4,3,"power"],[6,8,"tempo"],[9,6,"range"],[12,6,"power"],[14,8,"tempo"],[16,9,"range"]],
 th:{g1:'#301c25',g2:'#422632',path:'#8a666e',glow:'#f47791',pool:'#e33b64'}},
 {n:'Frostgruft',sub:'Zwei Pfade durch das Kristalleis',waves:18,gap:41,hp:2.02,cm:1.13,gold:490,seed:79,boss:'Eisarchon',trait:'Aegis · Frostpanzer',
 paths:[[[-1,2],[4,2],[4,6],[9,6],[9,3],[15,3],[15,7],[20,7]],[[-1,10],[6,10],[6,8],[12,8],[12,11],[17,11],[17,7],[20,7]]],
 pool:{knappe:1,spaeher:1,ritter:2,schild:3,engel:4,priester:5,phantom:6,chor:8,aegis:10,ramme:12},
 decor:[[0,0,'crystal'],[1,0,'rock'],[2,0,'crystal'],[6,0,'crystal'],[7,0,'pillar'],[8,0,'crystal'],[12,0,'ruin'],[13,0,'ruin'],[17,1,'crystal'],[18,1,'rock'],[19,1,'crystal'],[1,4,'lava'],[2,4,'lava'],[1,5,'lava'],[2,5,'lava'],[6,4,'crystal'],[7,4,'crystal'],[11,5,'pillar'],[12,5,'brazier'],[13,5,'pillar'],[1,8,'ruin'],[2,8,'pillar'],[3,8,'ruin'],[8,11,'crystal'],[9,11,'lava'],[9,12,'lava'],[10,12,'crystal'],[18,12,'ruin'],[19,12,'pillar']],
 runes:[[3,3,'power'],[5,5,'tempo'],[10,7,'range'],[14,4,'power'],[13,10,'tempo'],[18,8,'range']],
 th:{g1:'#202c3b',g2:'#354754',path:'#849aa7',glow:'#9dddfc',pool:'#52a9dc'}},
 {n:'Sternenbruch',sub:'Drei Portale am Rand des Abgrunds',waves:18,gap:42,hp:2.16,cm:1.17,gold:530,seed:97,boss:'Astralrichter',trait:'Herolde · Heilung',
 paths:[[[-1,1],[5,1],[5,5],[10,5],[10,2],[15,2],[15,6],[20,6]],[[-1,11],[4,11],[4,7],[9,7],[9,10],[14,10],[14,6],[20,6]],[[8,-1],[8,3],[12,3],[12,8],[17,8],[17,6],[20,6]]],sp:'012',
 pool:{knappe:1,spaeher:1,ritter:2,engel:3,schild:4,phantom:5,priester:6,chor:7,aegis:9,herald:11,ramme:12},
 decor:[[0,3,'crystal'],[1,3,'obelisk'],[2,3,'crystal'],[0,4,'lava'],[1,4,'lava'],[2,4,'lava'],[6,7,'pillar'],[7,7,'brazier'],[7,8,'pillar'],[10,0,'crystal'],[11,0,'crystal'],[17,0,'ruin'],[18,0,'pillar'],[19,0,'ruin'],[18,2,'lava'],[19,2,'lava'],[18,3,'lava'],[19,3,'lava'],[1,9,'rock'],[2,9,'rock'],[6,11,'crystal'],[7,11,'crystal'],[11,12,'obelisk'],[12,12,'crystal'],[16,11,'ruin'],[17,11,'pillar'],[18,11,'ruin'],[19,12,'crystal']],
 runes:[[4,2,'power'],[6,4,'tempo'],[8,6,'range'],[13,5,'power'],[13,9,'tempo'],[16,7,'range']],
 th:{g1:'#221f39',g2:'#3c3354',path:'#837698',glow:'#c9afff',pool:'#9265df'}},
 {n:'Ewige Zitadelle',sub:'Das letzte Tor der Heerscharen',waves:19,gap:40,hp:2.30,cm:1.22,gold:570,seed:113,boss:'Ewiger Seraph',trait:'Schild · Verstärkung · Tempo',
 paths:[[[-1,3],[4,3],[4,8],[8,8],[8,4],[13,4],[13,9],[17,9],[17,5],[20,5]],[[10,-1],[10,2],[16,2],[16,5],[20,5]],[[-1,11],[6,11],[6,6],[11,6],[11,11],[19,11],[19,5],[20,5]]],sp:'012',
 pool:{knappe:1,spaeher:1,ritter:2,phantom:3,schild:4,engel:5,priester:6,aegis:7,chor:8,herald:10,ramme:11},
 decor:[[0,0,'pillar'],[2,0,'pillar'],[4,0,'pillar'],[6,0,'pillar'],[8,0,'pillar'],[12,0,'pillar'],[14,0,'pillar'],[16,0,'pillar'],[18,0,'pillar'],[0,6,'lava'],[1,6,'lava'],[2,6,'lava'],[1,7,'lava'],[2,7,'lava'],[6,3,'obelisk'],[7,3,'brazier'],[8,3,'obelisk'],[14,6,'pillar'],[15,6,'brazier'],[16,6,'pillar'],[14,7,'ruin'],[15,7,'ruin'],[2,12,'pillar'],[4,12,'pillar'],[8,12,'pillar'],[10,12,'pillar'],[14,12,'pillar'],[16,12,'pillar'],[18,12,'pillar']],
 runes:[[3,4,'power'],[5,9,'tempo'],[9,5,'range'],[12,7,'power'],[15,4,'tempo'],[18,8,'range']],
 th:{g1:'#302b28',g2:'#4a4236',path:'#a18b70',glow:'#ffd187',pool:'#e4a044'}},
{"n":"Jadegarten","sub":"Terrassen zwischen Lotusteichen","waves":18,"gap":41,"hp":2.35,"cm":1.24,"gold":620,"seed":137,"boss":"Jadewächter","trait":"Heilung · Phantom-Echos","biome":"jade","bossKit":{"heal":true,"adds":"phantom"},"paths":[[[-1,10],[3,10],[3,7],[8,7],[8,3],[13,3],[13,8],[17,8],[17,5],[20,5]],[[6,-1],[6,2],[2,2],[2,5],[8,5],[8,3],[13,3],[13,8],[17,8],[17,5],[20,5]]],"sp":"0011","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":3,"phantom":4,"engel":5,"schild":6,"chor":7,"aegis":9,"herald":11,"ramme":12},"runes":[[4,9,"power"],[7,6,"range"],[9,4,"tempo"],[12,4,"power"],[14,7,"range"],[16,6,"tempo"],[4,3,"power"]],"decor":[[0,0,"bamboo"],[1,0,"bamboo"],[3,0,"bamboo"],[4,0,"bamboo"],[16,1,"bamboo"],[18,1,"bamboo"],[19,1,"bamboo"],[5,4,"bamboo"],[0,12,"bamboo"],[1,12,"bamboo"],[12,11,"bamboo"],[13,11,"bamboo"],[14,1,"pagoda"],[5,3,"pagoda"],[4,12,"pagoda"],[15,11,"pagoda"],[9,0,"lotus"],[10,0,"lotus"],[11,0,"lotus"],[10,1,"lotus"],[0,4,"lotus"],[0,5,"lotus"],[0,6,"lotus"],[10,6,"lotus"],[11,6,"lotus"],[10,7,"lotus"],[11,7,"lotus"],[7,11,"lotus"],[8,11,"lotus"],[9,11,"lotus"],[8,12,"lotus"],[18,10,"lotus"],[19,10,"lotus"],[18,11,"lotus"],[19,11,"lotus"]],"th":{"g1":"#315b4a","g2":"#759d65","path":"#c6b79a","glow":"#9df0b5","pool":"#37b4a6"},"palette":["#335c4c","#7c9e6d","#e5d7b6"]},
{"n":"Dünenarchiv","sub":"Der verschlungene Sonnenkorridor","waves":19,"gap":38,"hp":2.55,"cm":1.27,"gold":635,"seed":151,"boss":"Sonnenkoloss","trait":"Panzer · Zorn","biome":"sand","bossKit":{"shield":true,"speed":true},"paths":[[[-1,2],[6,2],[6,5],[2,5],[2,10],[10,10],[10,2],[16,2],[16,9],[13,9],[13,12],[20,12]]],"sp":"0","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":8,"phantom":9,"engel":7,"schild":3,"chor":10,"aegis":5,"herald":12,"ramme":6},"runes":[[5,3,"power"],[3,6,"range"],[4,9,"tempo"],[9,5,"power"],[11,3,"range"],[15,8,"tempo"],[14,11,"power"]],"decor":[[0,0,"sandstone"],[2,0,"sandstone"],[4,0,"sandstone"],[7,0,"sandstone"],[12,0,"sandstone"],[14,0,"sandstone"],[0,6,"sandstone"],[7,6,"sandstone"],[7,7,"sandstone"],[5,12,"sandstone"],[7,12,"sandstone"],[12,5,"sandstone"],[14,5,"sandstone"],[13,6,"sandstone"],[18,8,"sandstone"],[18,10,"sandstone"],[9,0,"palm"],[18,0,"palm"],[0,4,"palm"],[5,7,"palm"],[6,8,"palm"],[11,12,"palm"],[18,4,"palm"],[19,4,"palm"],[19,10,"palm"],[4,4,"scarab"],[0,11,"scarab"],[13,5,"scarab"],[18,6,"scarab"]],"th":{"g1":"#9a7245","g2":"#d6b77c","path":"#886348","glow":"#ffe2a1","pool":"#e99a47"},"palette":["#a47b4d","#e1bd7f","#f4d6a0"]},
{"n":"Mondhafen","sub":"Drei Landungsstege im Nebel","waves":19,"gap":39,"hp":2.38,"cm":1.27,"gold":700,"seed":173,"boss":"Gezeitenarchon","trait":"Schild · Herolde","biome":"harbor","bossKit":{"shield":true,"adds":"herald"},"paths":[[[-1,6],[3,6],[3,3],[10,3],[10,6],[16,6],[20,6]],[[7,-1],[7,1],[14,1],[14,4],[16,4],[16,6],[20,6]],[[5,13],[5,9],[12,9],[12,11],[16,11],[16,6],[20,6]]],"sp":"00120212","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":6,"phantom":2,"engel":4,"schild":5,"chor":7,"aegis":10,"herald":9,"ramme":12},"runes":[[4,4,"power"],[8,2,"range"],[11,5,"tempo"],[6,8,"power"],[13,8,"range"],[15,5,"tempo"],[17,7,"power"]],"decor":[[0,0,"water"],[1,0,"water"],[2,0,"water"],[0,1,"water"],[1,1,"water"],[2,1,"water"],[0,2,"water"],[1,2,"water"],[18,1,"water"],[19,1,"water"],[18,2,"water"],[19,2,"water"],[5,5,"water"],[6,5,"water"],[7,5,"water"],[5,6,"water"],[6,6,"water"],[7,6,"water"],[0,9,"water"],[1,9,"water"],[2,9,"water"],[0,10,"water"],[1,10,"water"],[2,10,"water"],[8,11,"water"],[9,11,"water"],[10,11,"water"],[9,12,"water"],[10,12,"water"],[18,11,"water"],[19,11,"water"],[5,0,"beacon"],[17,0,"beacon"],[8,6,"beacon"],[18,9,"beacon"],[9,0,"crate"],[11,0,"crate"],[3,11,"crate"],[19,9,"crate"]],"th":{"g1":"#173345","g2":"#365a6a","path":"#b68e64","glow":"#9de8ef","pool":"#2a9aae"},"palette":["#193745","#52798a","#7899a5"]},
{"n":"Uhrwerkbastion","sub":"Die drei Kammern des Uhrwerks","waves":20,"gap":36,"hp":2.62,"cm":1.32,"gold":760,"seed":197,"boss":"Chronos-Golem","trait":"Tempo · Schild · Aegis","biome":"clock","bossKit":{"speed":true,"shield":true,"adds":"aegis"},"paths":[[[-1,1],[4,1],[4,4],[9,4],[9,2],[15,2],[15,6],[20,6]],[[-1,11],[4,11],[4,8],[9,8],[9,10],[15,10],[15,6],[20,6]],[[-1,6],[6,6],[6,5],[12,5],[12,6],[20,6]]],"sp":"012021","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":8,"phantom":3,"engel":6,"schild":4,"chor":7,"aegis":5,"herald":9,"ramme":10},"runes":[[3,3,"power"],[7,3,"range"],[7,7,"tempo"],[10,6,"power"],[10,9,"range"],[14,4,"tempo"],[16,5,"power"],[16,7,"range"]],"decor":[[0,0,"gear"],[5,0,"gear"],[11,0,"gear"],[16,0,"gear"],[19,0,"gear"],[0,3,"gear"],[1,4,"gear"],[6,2,"gear"],[12,3,"gear"],[0,8,"gear"],[1,9,"gear"],[6,10,"gear"],[12,8,"gear"],[17,2,"gear"],[19,2,"gear"],[17,10,"gear"],[19,10,"gear"],[0,12,"gear"],[7,12,"gear"],[14,12,"gear"],[2,0,"coil"],[7,0,"coil"],[13,0,"coil"],[18,0,"coil"],[1,3,"coil"],[5,2,"coil"],[11,3,"coil"],[13,3,"coil"],[1,8,"coil"],[5,10,"coil"],[11,8,"coil"],[13,8,"coil"],[18,2,"coil"],[18,10,"coil"],[3,12,"coil"],[11,12,"coil"],[18,12,"coil"]],"th":{"g1":"#3f3d37","g2":"#77604c","path":"#ad9b7a","glow":"#ffcc78","pool":"#df8f3c"},"palette":["#333c40","#6f6251","#d5a77a"]},
{"n":"Dornenwald","sub":"Waldschleife von Nord nach Süd","waves":18,"gap":39,"hp":2.55,"cm":1.28,"gold":700,"seed":223,"boss":"Dornenkönig","trait":"Heilung · Tempo","biome":"forest","bossKit":{"heal":true,"speed":true},"paths":[[[3,-1],[3,3],[15,3],[15,6],[5,6],[5,9],[12,9],[12,13]]],"sp":"0","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":4,"phantom":2,"engel":6,"schild":7,"chor":9,"aegis":10,"herald":12,"ramme":8},"runes":[[4,4,"power"],[14,4,"range"],[6,7,"tempo"],[11,8,"power"],[12,7,"range"],[4,2,"tempo"],[13,10,"power"],[6,5,"range"]],"decor":[[0,0,"pine"],[12,1,"pine"],[18,7,"pine"],[1,11,"pine"],[18,12,"mushroom"],[1,1,"pine"],[9,0,"pine"],[19,5,"pine"],[2,9,"pine"],[19,10,"mushroom"],[2,2,"pine"],[10,1,"pine"],[19,8,"pine"],[2,12,"pine"],[15,11,"mushroom"],[0,2,"pine"],[7,0,"pine"],[17,5,"pine"],[0,9,"pine"],[16,12,"mushroom"],[1,0,"pine"],[12,0,"pine"],[17,8,"pine"],[0,12,"pine"],[17,10,"mushroom"],[2,1,"pine"],[8,1,"pine"],[18,6,"pine"],[1,10,"pine"],[18,11,"mushroom"],[0,1,"pine"],[10,0,"pine"],[19,4,"pine"],[2,8,"pine"],[15,10,"mushroom"],[1,2,"pine"]],"th":{"g1":"#263b24","g2":"#607f42","path":"#987c54","glow":"#cce49a","pool":"#719849"},"palette":["#263b24","#607f42","#d3b88a"]},
{"n":"Korallenriff","sub":"Kurzer Riffpass und langer Küstenweg","waves":19,"gap":38,"hp":2.58,"cm":1.32,"gold":790,"seed":247,"boss":"Riffwächter","trait":"Schild · Heilung","biome":"reef","bossKit":{"shield":true,"heal":true},"paths":[[[20,2],[14,2],[14,6],[8,6],[8,9],[-1,9]],[[12,13],[12,11],[17,11],[17,8],[8,8],[8,9],[-1,9]]],"sp":"001011","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":6,"phantom":5,"engel":2,"schild":7,"chor":9,"aegis":10,"herald":4,"ramme":12},"runes":[[13,3,"power"],[13,5,"range"],[9,7,"tempo"],[7,8,"power"],[10,10,"range"],[16,10,"tempo"],[4,8,"power"],[4,10,"range"]],"decor":[[0,0,"water"],[18,0,"coral"],[0,6,"coral"],[12,0,"coral"],[15,12,"coral"],[2,11,"water"],[19,6,"coral"],[1,0,"water"],[19,1,"coral"],[1,4,"coral"],[10,0,"coral"],[14,10,"coral"],[3,11,"water"],[18,4,"coral"],[2,0,"water"],[17,1,"coral"],[2,5,"coral"],[11,1,"coral"],[16,12,"coral"],[4,11,"water"],[18,7,"coral"],[3,0,"water"],[19,0,"coral"],[3,6,"coral"],[11,0,"coral"],[14,12,"coral"],[5,11,"water"],[19,5,"coral"],[4,0,"water"],[17,0,"coral"],[0,5,"coral"],[12,1,"coral"],[15,10,"coral"],[6,11,"water"],[18,6,"coral"],[5,0,"water"]],"th":{"g1":"#174a54","g2":"#397f83","path":"#d6b69a","glow":"#6fe5e3","pool":"#156c91"},"palette":["#174a54","#397f83","#b6e0d0"]},
{"n":"Vulkanring","sub":"Spiralförmiger Weg um den Krater","waves":20,"gap":37,"hp":2.74,"cm":1.3,"gold":745,"seed":271,"boss":"Glutkoloss","trait":"Tempo · Schild","biome":"volcano","bossKit":{"speed":true,"shield":true},"paths":[[[-1,10],[17,10],[17,2],[3,2],[3,7],[13,7],[13,4],[20,4]]],"sp":"0","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":8,"phantom":7,"engel":6,"schild":3,"chor":9,"aegis":5,"herald":11,"ramme":4},"runes":[[4,3,"power"],[16,3,"range"],[4,6,"tempo"],[12,6,"power"],[14,8,"range"],[16,9,"tempo"],[7,8,"power"],[10,9,"range"]],"decor":[[6,3,"lava"],[1,0,"basalt"],[18,8,"basalt"],[0,11,"basalt"],[9,11,"lava"],[17,0,"basalt"],[7,3,"lava"],[2,1,"basalt"],[19,6,"basalt"],[5,11,"basalt"],[10,11,"lava"],[18,1,"basalt"],[8,3,"lava"],[0,1,"basalt"],[19,9,"basalt"],[1,12,"basalt"],[11,11,"lava"],[15,0,"basalt"],[9,3,"lava"],[2,0,"basalt"],[18,7,"basalt"],[6,12,"basalt"],[12,11,"lava"],[16,1,"basalt"],[10,3,"lava"],[0,0,"basalt"],[19,8,"basalt"],[3,11,"basalt"],[13,11,"lava"],[18,0,"basalt"],[11,3,"lava"],[1,1,"basalt"],[18,6,"basalt"],[4,12,"basalt"],[14,11,"lava"],[19,1,"basalt"]],"th":{"g1":"#33242a","g2":"#55413e","path":"#876b59","glow":"#ff9559","pool":"#ff572d"},"palette":["#33242a","#55413e","#ba8465"]},
{"n":"Messingstadt","sub":"Vier Zugänge zum Boulevard","waves":20,"gap":36,"hp":2.66,"cm":1.37,"gold":880,"seed":295,"boss":"Stadtarchon","trait":"Schild · Herolde","biome":"city","bossKit":{"shield":true,"adds":"herald"},"paths":[[[-1,2],[5,2],[5,6],[11,6],[11,9],[20,9]],[[-1,11],[8,11],[8,9],[11,9],[20,9]],[[10,-1],[10,3],[14,3],[14,6],[17,6],[17,9],[20,9]],[[15,13],[15,11],[18,11],[18,9],[20,9]]],"sp":"01230132","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":4,"phantom":6,"engel":5,"schild":7,"chor":8,"aegis":2,"herald":9,"ramme":11},"runes":[[6,3,"power"],[6,5,"range"],[10,5,"tempo"],[10,8,"power"],[12,8,"range"],[13,7,"tempo"],[16,8,"power"],[17,10,"range"]],"decor":[[4,1,"house"],[1,8,"house"],[9,0,"house"],[14,1,"house"],[18,1,"house"],[6,12,"crate"],[10,12,"house"],[1,0,"house"],[2,6,"house"],[7,0,"house"],[16,0,"house"],[18,4,"house"],[4,12,"crate"],[13,12,"house"],[2,1,"house"],[3,4,"house"],[8,1,"house"],[12,1,"house"],[19,2,"house"],[2,12,"crate"],[11,12,"house"],[4,0,"house"],[2,9,"house"],[8,0,"house"],[14,0,"house"],[18,0,"house"],[5,12,"crate"],[9,12,"house"],[0,1,"house"],[3,7,"house"],[9,1,"house"],[15,1,"house"],[18,3,"house"],[3,12,"crate"],[12,12,"house"],[2,0,"house"]],"th":{"g1":"#424143","g2":"#726b5c","path":"#a69a82","glow":"#ffd47a","pool":"#b47738"},"palette":["#424143","#726b5c","#d6c1a0"]},
{"n":"Schneepass","sub":"Zwei Flanken · späte Vereinigung","waves":20,"gap":36,"hp":2.82,"cm":1.38,"gold":860,"seed":319,"boss":"Sturmwächter","trait":"Tempo · Phantom-Echos","biome":"snow","bossKit":{"speed":true,"adds":"phantom"},"paths":[[[-1,3],[6,3],[6,8],[9,8],[9,11],[10,11],[10,13]],[[20,1],[15,1],[15,5],[12,5],[12,9],[10,9],[10,13]]],"sp":"010110","pool":{"knappe":1,"spaeher":1,"ritter":5,"priester":7,"phantom":2,"engel":3,"schild":8,"chor":10,"aegis":11,"herald":9,"ramme":6},"runes":[[5,4,"power"],[7,7,"range"],[8,9,"tempo"],[10,8,"power"],[13,6,"range"],[14,4,"tempo"],[11,10,"power"],[11,11,"range"]],"decor":[[1,1,"snowpine"],[2,10,"snowpine"],[10,2,"icepeak"],[19,9,"snowpine"],[18,12,"icepeak"],[7,11,"snowpine"],[3,0,"snowpine"],[3,8,"snowpine"],[11,0,"icepeak"],[17,6,"snowpine"],[19,10,"icepeak"],[5,11,"snowpine"],[4,1,"snowpine"],[0,7,"snowpine"],[12,1,"icepeak"],[18,4,"snowpine"],[15,11,"icepeak"],[6,12,"snowpine"],[1,0,"snowpine"],[1,5,"snowpine"],[8,2,"icepeak"],[17,9,"snowpine"],[16,12,"icepeak"],[4,12,"snowpine"],[2,1,"snowpine"],[3,11,"snowpine"],[9,0,"icepeak"],[18,7,"snowpine"],[17,10,"icepeak"],[6,11,"snowpine"],[4,0,"snowpine"],[0,10,"snowpine"],[10,1,"icepeak"],[19,5,"snowpine"],[18,11,"icepeak"],[7,12,"snowpine"]],"th":{"g1":"#617c91","g2":"#c0d8dd","path":"#91aebc","glow":"#d1f6ff","pool":"#62b8d7"},"palette":["#617c91","#c0d8dd","#e9f2ee"]},
{"n":"Pilzkatakomben","sub":"Drei Tunnel mit versetzten Engstellen","waves":21,"gap":35,"hp":2.9,"cm":1.4,"gold":875,"seed":343,"boss":"Sporenorakel","trait":"Heilung · Chor","biome":"fungal","bossKit":{"heal":true,"adds":"chor"},"paths":[[[-1,1],[7,1],[7,5],[13,5],[13,8],[20,8]],[[-1,6],[4,6],[4,3],[10,3],[10,8],[20,8]],[[-1,11],[5,11],[5,9],[15,9],[15,8],[20,8]]],"sp":"020112","pool":{"knappe":1,"spaeher":1,"ritter":4,"priester":2,"phantom":5,"engel":7,"schild":8,"chor":3,"aegis":10,"herald":6,"ramme":11},"runes":[[6,2,"power"],[8,4,"range"],[9,4,"tempo"],[11,6,"power"],[12,7,"range"],[6,8,"tempo"],[14,7,"power"],[17,7,"range"]],"decor":[[2,3,"mushroom"],[0,8,"mushroom"],[11,1,"mushroom"],[19,3,"mushroom"],[12,11,"mushroom"],[17,12,"crystal"],[0,3,"mushroom"],[1,9,"mushroom"],[8,0,"mushroom"],[15,4,"mushroom"],[8,12,"mushroom"],[18,10,"crystal"],[1,4,"mushroom"],[2,10,"mushroom"],[13,0,"mushroom"],[16,2,"mushroom"],[13,12,"mushroom"],[19,11,"crystal"],[2,2,"mushroom"],[3,8,"mushroom"],[9,1,"mushroom"],[17,0,"mushroom"],[10,11,"mushroom"],[17,11,"crystal"],[0,2,"mushroom"],[0,10,"mushroom"],[11,0,"mushroom"],[17,3,"mushroom"],[15,11,"mushroom"],[18,12,"crystal"],[1,3,"mushroom"],[1,8,"mushroom"],[12,1,"mushroom"],[18,1,"mushroom"],[11,12,"mushroom"],[19,10,"crystal"]],"th":{"g1":"#29283c","g2":"#575b74","path":"#8e8092","glow":"#ed9fdd","pool":"#76539e"},"palette":["#29283c","#575b74","#bcb095"]},
{"n":"Sonnentempel","sub":"Symmetrische Höfe und gemeinsame Treppe","waves":21,"gap":35,"hp":3,"cm":1.43,"gold":900,"seed":367,"boss":"Sonnenrichter","trait":"Schild · Heilung · Tempo","biome":"temple","bossKit":{"shield":true,"heal":true,"speed":true},"paths":[[[2,-1],[2,4],[7,4],[7,7],[10,7],[10,12],[10,13]],[[18,-1],[18,4],[13,4],[13,7],[10,7],[10,12],[10,13]]],"sp":"0110","pool":{"knappe":1,"spaeher":1,"ritter":2,"priester":3,"phantom":8,"engel":7,"schild":4,"chor":9,"aegis":5,"herald":10,"ramme":6},"runes":[[3,3,"power"],[6,5,"range"],[8,6,"tempo"],[9,8,"power"],[11,8,"range"],[12,6,"tempo"],[14,5,"power"],[17,3,"range"]],"decor":[[4,0,"statue"],[12,2,"statue"],[2,9,"sandstone"],[18,9,"sandstone"],[5,12,"palm"],[14,12,"palm"],[9,0,"water"],[5,1,"statue"],[13,0,"statue"],[3,7,"sandstone"],[19,7,"sandstone"],[6,10,"palm"],[12,12,"palm"],[10,0,"water"],[6,2,"statue"],[14,1,"statue"],[0,6,"sandstone"],[15,8,"sandstone"],[7,11,"palm"],[13,10,"palm"],[11,0,"water"],[7,0,"statue"],[15,2,"statue"],[3,10,"sandstone"],[16,6,"sandstone"],[5,11,"palm"],[14,11,"palm"],[9,1,"water"],[4,2,"statue"],[12,1,"statue"],[4,8,"sandstone"],[19,10,"sandstone"],[6,12,"palm"],[12,11,"palm"],[10,1,"water"],[5,0,"statue"]],"th":{"g1":"#806444","g2":"#c7a969","path":"#bda071","glow":"#ffe6a2","pool":"#4a9eb0"},"palette":["#806444","#c7a969","#f3dfb2"]},
{"n":"Nexus der Leere","sub":"Vier Portale · gemeinsamer Nordausgang","waves":22,"gap":34,"hp":3.12,"cm":1.48,"gold":970,"seed":391,"boss":"Nexus-Archon","trait":"Schild · Tempo · Aegis","biome":"void","bossKit":{"shield":true,"speed":true,"adds":"aegis"},"paths":[[[20,6],[15,6],[15,3],[10,3],[10,-1]],[[-1,6],[4,6],[4,3],[10,3],[10,-1]],[[5,13],[5,10],[8,10],[8,6],[10,6],[10,-1]],[[15,13],[15,10],[12,10],[12,6],[10,6],[10,-1]]],"sp":"01230321","pool":{"knappe":1,"spaeher":1,"ritter":3,"priester":6,"phantom":2,"engel":5,"schild":4,"chor":8,"aegis":7,"herald":9,"ramme":10},"runes":[[5,4,"power"],[9,4,"range"],[11,4,"tempo"],[14,4,"power"],[9,5,"range"],[11,5,"tempo"],[9,9,"power"],[11,9,"range"]],"decor":[[0,2,"rift"],[18,1,"rift"],[1,12,"rift"],[19,8,"rift"],[8,0,"crystal"],[12,0,"crystal"],[10,11,"rift"],[1,0,"rift"],[19,2,"rift"],[2,10,"rift"],[19,11,"rift"],[6,0,"crystal"],[13,1,"crystal"],[11,12,"rift"],[2,1,"rift"],[16,1,"rift"],[3,8,"rift"],[17,8,"rift"],[7,1,"crystal"],[13,0,"crystal"],[9,12,"rift"],[3,2,"rift"],[17,2,"rift"],[3,11,"rift"],[17,11,"rift"],[7,0,"crystal"],[14,1,"crystal"],[11,11,"rift"],[0,1,"rift"],[18,0,"rift"],[0,10,"rift"],[18,9,"rift"],[8,1,"crystal"],[12,1,"crystal"],[9,11,"rift"],[1,2,"rift"]],"th":{"g1":"#191e31","g2":"#354661","path":"#687d9e","glow":"#9aefff","pool":"#5266ce"},"palette":["#191e31","#354661","#8fa4bf"]}
];
const RUNES={power:{n:'Kraft',col:'#ffae62',desc:'+20% Schaden / Ertrag'},range:{n:'Weitsicht',col:'#75dcd4',desc:'+18% Angriffsreichweite'},tempo:{n:'Tempo',col:'#bca0ff',desc:'+18% Feuerrate / Ertrag'}};
const runeAt=(x,y)=>CL?.runes.find(q=>q[0]===x&&q[1]===y)?.[2];
/* ---------- Zustand ---------- */
let selectPage=-1,scene='select',lvI=0,CL=null,P=[],grid=null,mapImg=null,lavaC=[];
let gold=0,lives=0,maxLives=0,wave=0,timer=0,spawnQ=[],E=[],TS=[],PR=[],FX=[],TXT=[],tm=0,mana=0,spell=null,spellMode=false;
let sel=null,shop=0,speed=1,paused=false,res=null,msg='',msgT=0,kills=0,leaked=0,stTime=0,ptype='mouse',ui=[],shake=0,flash=0,bonusAll=0;
let sinceTap=0,pendingWaves=new Set(),completedWaves=0,guide=false,guidePage=0,guideWeapon=-1;
let selectEndless=false,endless=false,recordAtStart=0,fusing=false;
const canNext=()=>endless||wave<CL.waves;
const isBossWave=(Lv,k)=>endless?k%10===0:k===Lv.waves;
const endlessKey=i=>'td-endless-'+i+'-'+S.d;
const endlessBest=i=>S.high?.[endlessKey(i)]||0;
function storeEndlessBest(){if(!endless||thumb||completedWaves<=endlessBest(lvI))return;S.high=S.high||{};S.high[endlessKey(lvI)]=completedWaves;save()}
const endlessScale=w=>1+.004*Math.pow(Math.max(0,w-16),2);
const openGuide=(i=-1)=>{guide=true;guidePage=0;guideWeapon=i};
const prog=()=>S.high?.['td-prog']||0;
const stars=i=>S.high?.['td-s-'+i+'-'+S.d]||0;
const say=(t,s)=>{msg=t;msgT=s||2.6};

function startLevel(i,mode=selectEndless){tm=0;lvI=i;endless=!!mode;selectEndless=endless;recordAtStart=endlessBest(i);CL=LEVELS[i];buildMap(CL);gold=Math.round(CL.gold*LV([1.3,1,.8]));maxLives=lives=Math.round(LV([28,20,13]));wave=0;timer=22;pendingWaves=new Set();completedWaves=0;guide=false;bonusAll=0;spawnQ=[];E=[];TS=[];PR=[];FX=[];TXT=[];mana=0;spell=null;spellMode=false;sel=null;fusing=false;shop=0;speed=1;paused=false;res=null;kills=0;leaked=0;stTime=0;scene='play';
 say(endless?'Endlosmodus · Boss alle 10 Wellen':'Turm wählen, dann ein freies Feld antippen',5)}
/* ---------- Karte bauen ---------- */
function buildMap(Lv){
 if(Lv._m){({P,grid,mapImg,lavaC}=Lv._m);return}
 const g=new Uint8Array(GW*GH),paths=[];
 Lv.paths.forEach(wp=>{const pts=wp.map(([x,y])=>[x*CS+CS/2,y*CS+CS/2]),cum=[0];
  for(let k=1;k<pts.length;k++)cum.push(cum[k-1]+dist(pts[k-1][0],pts[k-1][1],pts[k][0],pts[k][1]));
  paths.push({pts,cum,len:cum[cum.length-1]});
  for(let k=1;k<wp.length;k++){const[x0,y0]=wp[k-1],[x1,y1]=wp[k],dx=Math.sign(x1-x0),dy=Math.sign(y1-y0);let x=x0,y=y0;
   for(let n=0;n<40;n++){if(x>=0&&y>=0&&x<GW&&y<GH)g[y*GW+x]=1;if(x==x1&&y==y1)break;x+=dx;y+=dy}}});
 const r=rng(Lv.seed),decor=[],lava=[];
 for(const [x,y,k] of Lv.decor){if(g[y*GW+x]||Lv.runes.some(q=>q[0]===x&&q[1]===y))continue;g[y*GW+x]=2;decor.push([x,y,k,r()]);if(['lava','lotus','water'].includes(k))lava.push([x,y])}
 const oc=document.createElement('canvas'),Z=2;oc.width=MW*Z;oc.height=MH*Z;const o=oc.getContext('2d');o.scale(Z,Z);
 const th=Lv.th,r2=rng(Lv.seed*7+3);
 /* Boden: Karten besitzen eigene Materialmuster. Das Bauraster bleibt bewusst dezent. */
 const mi=LEVELS.indexOf(Lv);o.fillStyle=th.g1;o.fillRect(0,0,MW,MH);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){
  const X=x*CS,Y=y*CS;const tone=r2();o.fillStyle=th.g2;o.globalAlpha=.13+tone*.43;o.fillRect(X,Y,CS,CS);o.globalAlpha=1;
  if(mi===2||mi===4){for(let j=0;j<2;j++){const yy=Y+j*20;o.fillStyle='#08070d33';o.fillRect(X,yy,40,1);o.fillRect(X+((y+j)%2?13:27),yy,1,20);o.fillStyle='#ffffff0e';o.fillRect(X,yy+1,40,1)}}
  else{for(let j=0;j<4;j++){const xx=X+3+r2()*31,yy=Y+4+r2()*29;o.fillStyle=mi===3?'#88caa313':'#d5a18b10';o.fillRect(xx,yy,2+r2()*9,1+r2()*3);o.strokeStyle='#08070a38';o.lineWidth=.8;o.beginPath();o.moveTo(xx,yy+3);o.lineTo(xx+5,yy+6);o.lineTo(xx+11,yy+4);o.stroke()}}
  if(!g[y*GW+x]){o.strokeStyle='#dbc5af1b';o.lineWidth=.7;o.strokeRect(X+.5,Y+.5,39,39);o.fillStyle='#dbc5af33';for(const [dx,dy] of [[3,3],[35,3],[3,35],[35,35]])o.fillRect(X+dx,Y+dy,2,2)}
 }
 // Irregular, low-contrast patches of ash, stone or moss under the grid.
 for(let j=0;j<64;j++){const x=r2()*MW,y=r2()*MH,rx=13+r2()*45,ry=6+r2()*20;const gg=o.createRadialGradient(x,y,1,x,y,rx);gg.addColorStop(0,mi===3?'#7eb68b14':'#100a162e');gg.addColorStop(1,'#00000000');o.fillStyle=gg;o.beginPath();o.ellipse(x,y,rx,ry,0,0,TAU);o.fill()}
 for(let j=0;j<420;j++){o.fillStyle=mi===3?'#b1d9b01e':'#e7bd8a20';o.fillRect(r2()*MW,r2()*MH,1+r2()*2,1)}
 // Individuelle Bodenreliefs, Gravuren und verwitterte Kanten, ohne das Bauraster zu verdecken.
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(!g[y*GW+x]){
  const X=x*CS,Y=y*CS,z=r2();o.save();o.translate(X+20,Y+20);
  if(mi===2||mi===4){if((x+y)%3===0){o.strokeStyle=th.glow+'23';o.lineWidth=1;o.beginPath();o.moveTo(-11,0);o.lineTo(0,-11);o.lineTo(11,0);o.lineTo(0,11);o.closePath();o.stroke();o.strokeRect(-3,-3,6,6)}if(z>.7){o.strokeStyle='#100c1780';o.beginPath();o.moveTo(-20,8);o.lineTo(-9,5);o.lineTo(-5,-3);o.lineTo(8,-5);o.stroke()}}
  else if(mi===3){for(let k=0;k<4;k++){let xx=r2()*30-15,yy=r2()*30-15;o.strokeStyle='#7aa89c38';o.beginPath();o.moveTo(xx,yy+3);o.lineTo(xx-3,yy-3);o.moveTo(xx,yy+3);o.lineTo(xx+3,yy-4);o.stroke()}}
  else if(z>.42){o.strokeStyle=th.glow+'30';o.lineWidth=1.1;o.beginPath();o.moveTo(-18,8);o.lineTo(-6,1);o.lineTo(-2,5);o.lineTo(4,-3);o.lineTo(15,-9);o.stroke();o.strokeStyle='#10090b80';o.translate(0,1.5);o.stroke()}
  o.restore();}
 /* Weg */
 const stroke=(w,col)=>{o.strokeStyle=col;o.lineWidth=w;o.lineCap='round';o.lineJoin='round';paths.forEach(p=>{o.beginPath();p.pts.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.stroke()})};
 o.globalAlpha=.3;stroke(50,th.glow);o.globalAlpha=1;stroke(42,'#120707');stroke(37,th.path);stroke(29,'rgba(0,0,0,.14)');
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(g[y*GW+x]===1){const X=x*CS,Y=y*CS;for(let j=0;j<3;j++){o.strokeStyle='#130e1240';o.lineWidth=1;o.beginPath();o.moveTo(X+3,Y+6+j*13);o.lineTo(X+37,Y+6+j*13);o.stroke();o.fillStyle='#ffffff13';o.fillRect(X+5,Y+7+j*13,29,1);o.fillStyle='#130e123d';o.fillRect(X+10+(j%2)*14,Y+7+j*13,1,11)}}
 for(const pa of paths)for(let d=65;d<pa.len-25;d+=100){const q=posAt(pa,d);if(q[0]<16||q[0]>MW-16||q[1]<16||q[1]>MH-16)continue;o.save();o.translate(q[0],q[1]);o.rotate(q[2]);o.strokeStyle='#f4d8ad66';o.lineWidth=1.5;o.beginPath();o.moveTo(-4,-5);o.lineTo(2,0);o.lineTo(-4,5);o.stroke();o.restore()}
 for(const [x,y,k] of Lv.runes){if(g[y*GW+x])continue;const X=x*CS+20,Y=y*CS+20,col=RUNES[k].col;o.save();o.translate(X,Y);o.fillStyle='#10131aaa';o.strokeStyle=col;o.lineWidth=1.4;o.beginPath();o.roundRect(-17,-17,34,34,5);o.fill();o.stroke();o.globalAlpha=.6;o.shadowColor=col;o.shadowBlur=10;o.beginPath();o.arc(0,0,13,0,TAU);o.stroke();
 const marks={power:[[-4,-9],[6,-9],[1,-2],[7,-2],[-5,10],[-2,2],[-8,2]],tempo:[[-6,-8],[2,0],[-6,8],[0,8],[8,0],[0,-8]]};
 o.fillStyle=col;o.beginPath();
 if(k==='range'){o.ellipse(0,0,10,5.5,0,0,TAU);o.stroke();o.beginPath();o.arc(0,0,3,0,TAU)}
 else marks[k].forEach(([a,b],j)=>j?o.lineTo(a,b):o.moveTo(a,b));
 o.fill();o.restore()}
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(g[y*GW+x]==1)for(let k=0;k<4;k++){o.fillStyle='rgba(255,255,255,'+(.03+r2()*.05)+')';o.beginPath();o.roundRect(x*CS+4+r2()*26,y*CS+4+r2()*26,4+r2()*6,3+r2()*4,2);o.fill();o.fillStyle='rgba(0,0,0,.12)';o.fillRect(x*CS+4+r2()*30,y*CS+4+r2()*30,5,2)}
 /* Deko */
 for(const[x,y,k,q]of decor){const X=x*CS,Y=y*CS;o.save();o.translate(X+CS/2,Y+CS/2);
  if(k=='lava'){
   const wet=mi===3,dirs=[[-1,0],[1,0],[0,-1],[0,1]],linked=(dx,dy)=>lava.some(([a,b])=>a===x+dx&&b===y+dy);
   o.fillStyle=wet?'#0b2526':'#160f16';o.beginPath();o.roundRect(-19,-19,38,38,9);o.fill();for(const [dx,dy] of dirs)if(linked(dx,dy))o.fillRect(dx?dx*14-6:-16,dy?dy*14-6:-16,dx?12:32,dy?12:32);
   const gr=o.createRadialGradient(-5,-5,1,0,0,27);gr.addColorStop(0,wet?'#32796d':'#e9a14d');gr.addColorStop(.5,wet?'#245c56':'#b34227');gr.addColorStop(1,wet?'#183d3e':'#682b27');o.fillStyle=gr;o.beginPath();o.roundRect(-15,-15,30,30,8);o.fill();for(const [dx,dy] of dirs)if(linked(dx,dy))o.fillRect(dx?dx*15-5:-13,dy?dy*15-5:-13,dx?10:26,dy?10:26);
   o.strokeStyle=wet?'#76d1b26b':'#ffd38b9a';o.lineWidth=1.2;for(let j=0;j<3;j++){const z=-11+j*8;o.beginPath();o.moveTo(-11,z);o.lineTo(-5+q*3,z-3);o.lineTo(3,z+2);o.lineTo(12,z-1);o.stroke()}
   o.fillStyle=wet?'#9bd6b957':'#ffd99a9b';o.fillRect(-8+q*8,-2,4,1);o.fillRect(6,8,3,1)}
  else if(k==='rock'){o.fillStyle='#07070d88';o.beginPath();o.ellipse(2,12,17,6,0,0,TAU);o.fill();o.fillStyle='#17161c';o.beginPath();o.moveTo(-16,11);o.lineTo(-11,-8);o.lineTo(-2,-17);o.lineTo(10,-12);o.lineTo(16,10);o.closePath();o.fill();o.fillStyle='#63545a';o.beginPath();o.moveTo(-13,9);o.lineTo(-9,-8);o.lineTo(-2,-15);o.lineTo(4,-7);o.lineTo(0,9);o.closePath();o.fill();o.fillStyle='#978078';o.beginPath();o.moveTo(-9,-8);o.lineTo(-2,-15);o.lineTo(10,-11);o.lineTo(4,-7);o.closePath();o.fill();o.strokeStyle='#27232a';o.beginPath();o.moveTo(-7,-4);o.lineTo(-3,0);o.lineTo(-8,7);o.stroke()}
  else if(k==='bones'){o.fillStyle='#1a151b99';o.beginPath();o.ellipse(1,6,15,8,0,0,TAU);o.fill();o.strokeStyle='#aaa396';o.lineWidth=3;o.lineCap='round';o.beginPath();o.moveTo(-12,8);o.lineTo(10,-4);o.moveTo(-10,-6);o.lineTo(12,9);o.stroke();o.strokeStyle='#d7c9ae';o.lineWidth=1.4;o.beginPath();o.moveTo(-12,7);o.lineTo(10,-5);o.moveTo(-10,-7);o.lineTo(12,8);o.stroke();o.fillStyle='#d7c9ae';o.beginPath();o.roundRect(-8,-10,15,16,6);o.fill();o.fillStyle='#534a4b';o.fillRect(-5,-5,4,4);o.fillRect(1,-5,4,4);o.fillRect(-2,2,3,3)}
  else if(k==='spikes'){for(let i=-1;i<=1;i++){const xx=i*10;o.fillStyle='#18141d';o.beginPath();o.moveTo(xx-6,13);o.lineTo(xx,-17+Math.abs(i)*6);o.lineTo(xx+6,13);o.fill();o.fillStyle='#9b817f';o.beginPath();o.moveTo(xx-4,10);o.lineTo(xx,-17+Math.abs(i)*6);o.lineTo(xx+1,10);o.fill();o.fillStyle='#514047';o.fillRect(xx-6,11,12,3)}}
  else if(k==='pillar'){o.fillStyle='#07070d99';o.beginPath();o.ellipse(3,13,17,6,0,0,TAU);o.fill();o.fillStyle='#252330';o.fillRect(-14,8,28,8);o.fillStyle='#867884';o.fillRect(-12,7,24,3);o.fillStyle='#514959';o.fillRect(-9,-13,18,23);o.fillStyle='#82717e';o.fillRect(-9,-13,5,23);o.fillStyle='#383443';o.fillRect(5,-13,4,23);o.fillStyle='#a19199';o.fillRect(-12,-15,24,4);o.fillStyle='#524757';o.fillRect(-12,-11,24,2);o.strokeStyle='#272633';o.lineWidth=1.2;o.beginPath();o.moveTo(-1,-8);o.lineTo(3,-1);o.lineTo(0,6);o.stroke();o.fillStyle=th.glow;o.globalAlpha=.65;o.fillRect(-2,-7,3,3);o.globalAlpha=1}
  else if(k==='ruin'||k==='obelisk'||k==='crystal'||k==='brazier'){
   o.fillStyle='#08060c99';o.beginPath();o.ellipse(3,12,17,7,0,0,TAU);o.fill();
   const poly=(pts,col)=>{o.beginPath();pts.forEach(([a,b],i)=>i?o.lineTo(a,b):o.moveTo(a,b));o.closePath();o.fillStyle=col;o.fill();o.strokeStyle='#18131d';o.lineWidth=1;o.stroke()};
   if(k==='ruin'){poly([[-16,12],[-16,-8],[-9,-15],[-2,-8],[-2,1],[10,1],[10,-8],[16,-11],[16,12]],'#56515a');poly([[-16,-8],[-9,-15],[-2,-8],[-8,-5]],'#a09597');o.fillStyle='#302b33';for(let j=0;j<3;j++)o.fillRect(-15,1+j*4,30,1);o.fillStyle='#85747a';o.fillRect(-12,-4,4,7);o.fillRect(12,-5,3,8)}
   if(k==='obelisk'){poly([[-15,12],[-9,5],[9,5],[15,12],[0,17]],'#6c5866');poly([[-9,6],[-7,-11],[0,-18],[7,-11],[9,6],[0,11]],'#493e50');poly([[-9,6],[-7,-11],[0,-18],[0,11]],'#847084');o.strokeStyle=th.glow;o.lineWidth=1.3;o.beginPath();o.moveTo(0,-11);o.lineTo(4,-4);o.lineTo(0,3);o.lineTo(-4,-4);o.closePath();o.stroke()}
   if(k==='crystal'){for(let j=0;j<3;j++){const xx=(j-1)*9,hh=12+((j+1)%2)*7;poly([[xx-5,10],[xx-5,-hh+5],[xx,-hh],[xx+6,-hh+6],[xx+5,10]],th.glow+'b0');poly([[xx-5,10],[xx-5,-hh+5],[xx,-hh],[xx,9]],'#f0d8c67a')}}
   if(k==='brazier'){poly([[-12,13],[-8,3],[8,3],[12,13]],'#61515a');poly([[-15,-3],[-9,6],[9,6],[15,-3]],'#8f7372');poly([[-11,-3],[-6,-11],[-2,-7],[3,-18],[10,-8],[11,-3]],th.glow);poly([[-5,-3],[1,-11],[5,-3]],'#fff0ba')}
  }
  else if(k==='tree'){o.fillStyle='#080f16aa';o.beginPath();o.ellipse(2,13,17,6,0,0,TAU);o.fill();o.strokeStyle='#122a2c';o.lineWidth=6;o.lineCap='round';o.beginPath();o.moveTo(0,15);o.lineTo(0,-3);o.moveTo(0,4);o.lineTo(-13,-9);o.moveTo(0,0);o.lineTo(12,-13);o.moveTo(-8,-5);o.lineTo(-10,-16);o.stroke();o.strokeStyle='#72938b';o.lineWidth=2.2;o.beginPath();o.moveTo(-1,15);o.lineTo(-1,-3);o.moveTo(-1,4);o.lineTo(-13,-9);o.moveTo(-1,0);o.lineTo(12,-13);o.moveTo(-8,-5);o.lineTo(-10,-16);o.stroke();o.fillStyle='#7ab5a8';o.fillRect(-3,10,4,2);o.fillRect(9,-10,3,2)}
  o.restore()}
 const m={P:paths,grid:g,mapImg:oc,lavaC:lava};Lv._m=m;({P,grid,mapImg,lavaC}=m);
}
const posAt=(p,d)=>{d=Math.max(0,Math.min(p.len,d));const c0=p.cum;let i=1;while(i<c0.length-1&&c0[i]<d)i++;const a=p.pts[i-1],b=p.pts[i],t=(d-c0[i-1])/Math.max(1,c0[i]-c0[i-1]);return[lerp(a[0],b[0],t),lerp(a[1],b[1],t),Math.atan2(b[1]-a[1],b[0]-a[0])]};

/* ---------- Wellen ---------- */
const waveMod=k=>k%5===0?'Elite':k%4===0?'Ansturm':k%3===0?'Formation':'Standard';
function genWave(Lv,k){
 const r=rng(endless?(Lv.seed*131+k*17)%2147483646+1:Lv.seed*131+k*17),last=isBossWave(Lv,k);
 const pool={...(endless?{...Lv.pool,phantom:Lv.pool.phantom??12,aegis:Lv.pool.aegis??15,herald:Lv.pool.herald??18,chor:Lv.pool.chor??14,engel:Lv.pool.engel??10,ramme:Lv.pool.ramme??13}:Lv.pool),...monsterPool(Lv,endless)};
 const mod=waveMod(k);let units=Math.round((8+2.1*k)*Lv.cm*(mod==='Elite'?1.04:1));if(endless)units=Math.min(145,units);const cnt={};
 const av=Object.keys(pool).filter(t=>pool[t]<=k);
 for(const ty of av)if(pool[ty]===k&&ty!=='knappe'){cnt[ty]=1;units-=UN[ty].u}
 while(units>0){let tot=0;av.forEach(t=>tot+=WEIGHT[t]*(1+(pool[t]>k-3&&pool[t]>1?.6:0)));let q=r()*tot,t=av[0];for(const a of av){q-=WEIGHT[a]*(1+(pool[a]>k-3&&pool[a]>1?.6:0));if(q<=0){t=a;break}}
  if(UN[t].u>units)t='knappe';cnt[t]=(cnt[t]||0)+1;units-=UN[t].u}
 let duration=13.2;const evs=[];let n=0;const spp=Lv.sp||Lv.paths.map((_,i)=>String(i)).join('');
 const ord=k%3===0?['ritter','schild','kaefer','aegis','chor','herald','falter','priester','knappe','pilz','ramme','engel','rochen','phantom','wolf','spaeher']:k%2?ORDER:ORDER.slice().reverse();
 // Separate the cadence roll from unit selection. Packs alternate tight strides
 // and breathing room within the original time limit (13.2 s base plus unit gaps).
 const cadence=rng((Lv.seed*7919+k*104729+(endless?37:0))%2147483646+1);
 const formation=mod==='Formation',rush=mod==='Ansturm';
 let remaining=0,elapsed=0,prev;
 for(const ty of ord){
  for(let j=0;j<(cnt[ty]||0);j++){
   const p=+spp[n++%spp.length];
   if(remaining===0||prev!==ty&&cadence()<.55){
    if(prev)elapsed+=(rush?.36:formation?1.1:.7)+cadence()*.95;
    remaining=(formation?3:2)+Math.floor(cadence()*(rush?4:3))
   }
   evs.push({t:elapsed,ty,p,mod,lane:(cadence()-.5)*8});
   const gap=UN[ty].gp*(formation?.68:1);
   elapsed+=gap*(.66+cadence()*.6);
   duration+=gap;remaining--;prev=ty
  }
 }
 if(evs.length){
  const first=.45+cadence()*.8,end=Math.min(34,duration)*elapsed/Math.max(elapsed+.9,1);
  const factor=(end-first)/Math.max(.001,evs.at(-1).t);
  for(const ev of evs)ev.t=first+ev.t*factor
 }

 if(last)evs.push({t:(evs.length?evs[evs.length-1].t:0)+3,ty:'boss',p:0});
 return evs}

const earlyBonus=seconds=>seconds>0?5+Math.round(15*Math.min(1,seconds/8)):0;
function startWave(early){
 if(!canNext()||res||paused||guide)return;
 if(early&&wave>0&&timer>8)return;
 if(early&&timer>0){const b=earlyBonus(timer);gold+=b;bonusAll+=b;say('Frühstart-Bonus +'+b+' Seelen',2)}
 wave++;pendingWaves.add(wave);
 const arrival=Object.entries(monsterPool(CL,endless)).find(([,w])=>w===wave);
 if(arrival){const u=UN[arrival[0]];say(u.n+' · '+u.tip,5)}
 const evs=genWave(CL,wave);spawnQ.push(...evs.map(e=>({...e,t:e.t+stTimeOffset(),w:wave})));
 timer=canNext()?(endless?CL.gap:Math.max(0,22+wave*CL.gap-tm)):0;snd(110,.35,'sawtooth');setTimeout(()=>snd(82,.5,'sawtooth'),160);
 TXT.push({x:MW/2,y:MH/2-30,s:isBossWave(CL,wave)?CL.boss+' · Welle '+wave:'Welle '+wave+' · '+waveMod(wave),col:isBossWave(CL,wave)?'#ff6a5a':GOLD,t:0,life:1.8,big:1})}
const stTimeOffset=()=>tm;
// Let later campaigns build pressure after the opening, without scaling endless twice.
const campaignRamp=w=>endless?1:1+Math.min(1,Math.max(0,(w-5)/12))*Math.max(0,lvI-3)*.008;
const hpOf=(ty,w)=>{const u=UN[ty],dm=LV([.8,1,1.25])*campaignRamp(w);return ty=='boss'?u.hp*CL.hp*dm*(endless?1:1+.025*lvI)*(1+.02*(endless?w:CL.waves))*(endless?endlessScale(w):1):u.hp*(1+.16*(w-1))*CL.hp*dm*(endless?endlessScale(w):1)};
function spawn(ev){const u=UN[ev.ty],hp=hpOf(ev.ty,ev.w)*(ev.mod==='Elite'&&ev.ty!=='boss'?1.22:1);const q=posAt(P[ev.p],ev.d||0),shield=u.shield?hp*u.shield:0;E.push({ty:ev.ty,u,p:ev.p,d:ev.d||0,lane:ev.lane||0,age:0,hp,mx:hp,ar:u.ar*(1+.025*ev.w),sp:u.sp*(ev.mod==='Ansturm'&&ev.ty!=='boss'?1.15:1),x:q[0],y:q[1],sl:0,slT:0,pz:null,heal:rnd(0,2),w:ev.w,ang:q[2],ph:Math.random()*6,shield,shieldMax:shield,phase:0})}

/* ---------- Türme ---------- */
const hasAura=t=>TS.some(q=>q!==t&&TW[q.i].id==='alt'&&q.branch==='master'&&dist(q.x,q.y,t.x,t.y)<=100);
const st=(t,raw=false)=>{const s={...(t.lv===4?t.fused:TW[t.i].lv[t.lv])},r=runeAt(t.gx,t.gy),id=TW[t.i].id;
 if(t.lv===3&&t.branch==='master'){if(s.d)s.d=Math.round(s.d*.82);if(s.f)s.f*=.72;if(s.r)s.r=Math.round(s.r*1.15);if(s.sl)s.sl=Math.min(.65,s.sl+.10);if(s.s)s.s+=12;if(s.c)s.c+=2;if(s.p)s.p*=.82;if(s.g)s.g*=.72}
 else if(t.lv===3&&t.branch==='power'){if(s.d)s.d=Math.round(s.d*1.18);if(s.p)s.p*=1.18;if(s.g)s.g*=1.18}
 if(raw)return s;
 if(r==='power'){if(s.d)s.d*=1.2;if(s.p)s.p*=1.2;if(s.g)s.g*=1.2}if(r==='range'&&s.r)s.r*=1.18;if(r==='tempo'){if(s.f)s.f/=1.18;else if(s.g)s.g*=1.18}
 if(id!=='alt'&&hasAura(t)){if(s.d)s.d*=1.10;if(s.p)s.p*=1.10}
 return s};
const costOf=i=>TW[i].cost;
// Either max-level branch grants one non-stacking passive recharge bonus.
const spellChargeRate=()=>TS.some(t=>TW[t.i].id==='chn'&&t.lv>=3)?1.65:1.1;
function canBuild(gx,gy){return gx>=0&&gy>=0&&gx<GW&&gy<GH&&grid[gy*GW+gx]==0&&!TS.some(t=>t.gx==gx&&t.gy==gy)}

function build(i,gx,gy,free){if(!canBuild(gx,gy))return false;if(!free){if(gold<costOf(i)){say('Nicht genug Seelen',1.6);snd(150,.1,'sawtooth');return false}gold-=costOf(i)}
 const t={i,gx,gy,x:gx*CS+CS/2,y:gy*CS+CS/2,lv:0,cd:.3,tg:0,ang:-1.57,spent:costOf(i),t0:tm,pu:0,tick:0,fl:0};TS.push(t);
 FX.push({k:'ring',x:t.x,y:t.y,r:6,R:28,t:0,life:.4,col:'#ffb36b'});snd(300,.06,'triangle');setTimeout(()=>snd(420,.08,'triangle'),60);return t}
// Fusion is a late-game space/utility upgrade, not a cheap multiplier.
const fusionCost=t=>{const tower=TW[t.i],full=tower.cost+tower.up.reduce((sum,n)=>sum+n,0);return Math.ceil(full*1.5/10)*10};
const fusionPartner=(t,q)=>!!(t&&q&&t!==q&&TS.includes(t)&&TS.includes(q)&&t.i===q.i&&t.lv===3&&q.lv===3);
const fusionStats=(t,q)=>{
 const a=st(t,true),b=st(q,true),s={},max=k=>Math.max(a[k],b[k]);
 // Keep both towers' combined firing output with a small premium, rather
 // than multiplying both damage and fire rate. Never add targeting radii.
 if(a.f){const rate=1/a.f+1/b.f;s.f=1.04/rate;s.d=Math.round((a.d/a.f+b.d/b.f)/rate*1.10)}
 s.r=Math.round(max('r')*1.12);
 if(a.sl)s.sl=Math.min(.68,max('sl')+.08);
 if(a.s)s.s=Math.round(max('s')*1.12);
 if(a.c)s.c=Math.min(11,max('c')+2);
 if(a.p){s.p=max('p')*1.18;s.pt=max('pt')+.5}
 if(a.g)s.g=(a.g+b.g)*1.05;
 return s
};
function beginFusion(t){if(!t||t.lv!==3||res||paused||guide)return;if(fusing){fusing=false;return}if(!TS.some(q=>fusionPartner(t,q))){say('Zwei gleiche Türme auf Stufe 4 erforderlich',3);return}if(gold<fusionCost(t)){say('Nicht genug Seelen',2);return}sel=t;shop=-1;spellMode=false;fusing=true;say('Markierten Partnerturm antippen',4)}
function fuse(t,q){if(res||paused||guide||!fusionPartner(t,q)||gold<fusionCost(t))return false;
 const price=fusionCost(t),s=fusionStats(t,q);gold-=price;t.spent+=q.spent+price;t.fused=s;t.lv=4;t.branch=t.branch==='master'||q.branch==='master'?'master':'power';t.tick=(t.tick||0)+(q.tick||0);t.cd=Math.min(t.cd,q.cd);t.fcd=0;t.allies=[];t.zone=null;TS=TS.filter(x=>x!==q);sel=t;fusing=false;shop=-1;
 FX.push({k:'ring',x:t.x,y:t.y,r:12,R:70,t:0,life:.8,col:FUSION[t.i].col},{k:'ring',x:q.x,y:q.y,r:5,R:35,t:0,life:.6,col:FUSION[t.i].col});say(FUSION[t.i].n+' freigeschaltet!',3);snd(780,.15,'triangle');return true}
function upgrade(t,branch='power'){if(!t||res||paused||guide)return;if(t.lv===3){beginFusion(t);return}if(t.lv>3)return;const c=TW[t.i].up[t.lv];if(gold<c){say('Nicht genug Seelen',1.6);snd(150,.1,'sawtooth');return}gold-=c;t.spent+=c;t.lv++;if(t.lv===3)t.branch=branch;
 FX.push({k:'ring',x:t.x,y:t.y,r:8,R:34,t:0,life:.5,col:GOLD});spark(...toScr(t.x,t.y),GOLD,10);snd(520,.07,'triangle');setTimeout(()=>snd(780,.1,'triangle'),70)}
function sell(t){if(res||paused||guide)return;const back=tm-t.t0<6&&t.spent===costOf(t.i)?t.spent:Math.floor(t.spent*.7);gold+=back;TS=TS.filter(q=>q!==t);sel=null;fusing=false;TXT.push({x:t.x,y:t.y-10,s:'+'+back,col:GOLD,t:0,life:1});snd(260,.1,'triangle')}

function pickTarget(t,r){let b=null,bv=0;const mode=t.tg;
 for(const e of E){if(e.dead||e.x<-5||e.y<-5||e.x>MW+5||e.y>MH+5)continue;if(dist(t.x,t.y,e.x,e.y)>r+e.u.r*.6)continue;
  const remaining=P[e.p].len-e.d;const v=mode==0?-remaining:mode==1?remaining:mode==2?e.hp+(e.shield||0):-e.hp;if(!b||v>bv){b=e;bv=v}}return b}
function hurt(e,dmg,pierce){if(e.dead)return;const a=pierce?0:e.ar;dmg=Math.max(dmg*.25,dmg-a);
 if(!pierce&&e.veil)dmg*=.5;
 if(!pierce&&!e.u.aura&&E.some(q=>q!==e&&!q.dead&&q.u.aura&&dist(q.x,q.y,e.x,e.y)<64))dmg*=.78;
 if(e.shield>0){const used=Math.min(e.shield,dmg);e.shield-=used;dmg-=used;if(e.shield<=0)FX.push({k:'ring',x:e.x,y:e.y,r:8,R:25,t:0,life:.35,col:'#8bdcff'})}
 e.hp-=dmg;e.fl=.08;if(e.hp<=0)die(e)}
function die(e){if(e.dead)return;e.dead=true;kills++;const gv=Math.round(e.u.g*(1+.03*e.w));gold+=gv;mana=Math.min(100,mana+(e.ty=='boss'?30:2.2));
 TXT.push({x:e.x,y:e.y-8,s:'+'+gv,col:GOLD,t:0,life:.9});FX.push({k:'ring',x:e.x,y:e.y,r:4,R:e.u.r*2.2,t:0,life:.3,col:'#ffe6a0'});spark(...toScr(e.x,e.y),'#ffe6a0',e.ty=='boss'?30:6);
 if(S.anim)FX.push({k:'shards',x:e.x,y:e.y-9,t:0,life:.42,col:e.u.col||enemyColors[e.ty]||GOLD,ph:e.ph});
 if(e.ty==='pilz'){
  // Queue children so one area hit cannot also hit both newborns.
  for(let i=0;i<2;i++)spawnQ.push({ty:'keim',w:e.w,p:e.p,d:Math.max(0,e.d-8-i*16),t:tm+.12+i*.18})
 }
 if(e.ty=='boss'){shake=12;snd(200,.5,'sawtooth')}}
let toScr=(x,y)=>{const L2=lay(),s=L2.cs/CS;return[L2.mx+(tdX+tdA*x+tdB*y)*s,L2.my+(tdY+tdD*y)*s]};

function fire(t,e){const s=st(t),id=TW[t.i].id;t.ang=Math.atan2(e.y-t.y,e.x-t.x);t.fl=.12;
 if(id=='imp')PR.push({k:'bolt',x:t.x,y:t.y,tg:e,sp:380,dmg:s.d,col:'#ff8a3a'});
 else if(id=='bal')PR.push({k:'arrow',x:t.x,y:t.y,tg:e,sp:820,dmg:s.d,pierce:1,ang:t.ang});
 else if(id=='ptn')PR.push({k:'glob',x:t.x,y:t.y,tg:e,sp:280,dmg:s.d,p:s.p,pt:s.pt});
 else if(id=='mor'){const d0=dist(t.x,t.y,e.x,e.y),T=Math.max(.45,d0/230),pa=P[e.p],sp=e.sp*(1-Math.min(.8,e.sl*(e.u.sr||1))),q=posAt(pa,e.d+sp*T);
  PR.push({k:'shell',x0:t.x,y0:t.y,x1:q[0],y1:q[1],t:0,T,dmg:s.d,rad:s.s,x:t.x,y:t.y})}
 else if(id=='blt'){const hit=[e];let cx=e.x,cy=e.y,from=e;const pts=[[t.x,t.y-(19+towerRise(t.lv))/tdD],[e.x,e.y]];
  for(let k=1;k<s.c;k++){let nb=null,nd=75;for(const q of E){if(q.dead||hit.includes(q))continue;const d=dist(from.x,from.y,q.x,q.y);if(d<nd){nd=d;nb=q}}if(!nb)break;hit.push(nb);pts.push([nb.x,nb.y]);from=nb}
  hit.forEach((q,i)=>hurt(q,s.d*Math.pow(.88,i),false));FX.push({k:'bolt',pts,t:0,life:.22})}
 snd(id=='bal'?200:id=='mor'?120:id=='blt'?600:380+TW.findIndex(q=>q.id==id)*20,.03,'triangle')}

/* Fusion abilities */
function fusionStep(t,s,dt){
 const id=TW[t.i].id,F=FUSION[t.i];t.fcd=Math.max(0,(t.fcd||0)-dt);
 if(t.zone){const z=t.zone;z.life-=dt;for(const e of E)if(!e.dead&&dist(z.x,z.y,e.x,e.y)<=z.r)hurt(e,z.dps*dt,false);if(z.life<=0)t.zone=null}
 for(const a of t.allies||[]){a.life-=dt;a.cd-=dt;if(a.life<=0)continue;
  if(a.kind==='soul'){const d=dist(a.x,a.y,t.x,t.y),m=60*dt;if(d<=m+4){gold+=a.value;a.life=0;TXT.push({x:t.x,y:t.y-18,s:'+'+a.value,col:GOLD,t:0,life:.9})}else{a.x+=(t.x-a.x)*m/d;a.y+=(t.y-a.y)*m/d}continue}
  let e=a.target;if(!e||e.dead||dist(t.x,t.y,e.x,e.y)>s.r){e=pickTarget(t,s.r);a.target=e}if(!e)continue;const d=dist(a.x,a.y,e.x,e.y);if(d>17){const m=Math.min(d-17,95*dt);a.x+=(e.x-a.x)*m/d;a.y+=(e.y-a.y)*m/d}else if(a.cd<=0){a.cd=.65;hurt(e,s.d*.24,false);FX.push({k:'ring',x:e.x,y:e.y,r:2,R:10,t:0,life:.2,col:F.col})}
 }
 t.allies=(t.allies||[]).filter(a=>a.life>0);if(t.fcd>0)return;const e=id==='alt'?null:pickTarget(t,s.r);if(id!=='alt'&&!e)return;t.fcd=F.cd;
 const ring=(x,y,R)=>FX.push({k:'ring',x,y,r:5,R,t:0,life:.65,col:F.col});
 if(id==='imp'){for(let i=0;i<3;i++)t.allies.push({kind:'imp',x:t.x+(i-1)*12,y:t.y+8,life:8,cd:0,target:e});ring(t.x,t.y,40)}
 else if(id==='bal'){const dx=e.x-t.x,dy=e.y-t.y,d=Math.max(1,Math.hypot(dx,dy));const hits=E.filter(q=>!q.dead&&((q.x-t.x)*dx+(q.y-t.y)*dy)/d>=0&&Math.abs((q.x-t.x)*dy-(q.y-t.y)*dx)/d<24&&dist(t.x,t.y,q.x,q.y)<=s.r).sort((a,b)=>dist(t.x,t.y,a.x,a.y)-dist(t.x,t.y,b.x,b.y)).slice(0,4);for(const q of hits){q.shield=Math.max(0,q.shield-s.d*.5);hurt(q,s.d*1.35,true)}FX.push({k:'bolt',pts:[[t.x,t.y],[t.x+dx/d*s.r,t.y+dy/d*s.r]],t:0,life:.25})}
 else if(id==='mor'){t.zone={x:e.x,y:e.y,r:Math.min(110,s.s*.65),life:4,dps:s.d*.18};ring(e.x,e.y,t.zone.r)}
 else if(id==='chn'){for(const q of E)if(!q.dead&&dist(t.x,t.y,q.x,q.y)<=s.r){q.freeze=Math.max(q.freeze||0,q.ty==='boss'?.65:2);ring(q.x,q.y,15)}ring(t.x,t.y,s.r)}
 else if(id==='blt'){const hits=E.filter(q=>!q.dead&&dist(t.x,t.y,q.x,q.y)<=s.r).sort((a,b)=>dist(t.x,t.y,a.x,a.y)-dist(t.x,t.y,b.x,b.y)).slice(0,8);for(const q of hits){hurt(q,s.d*.9,false);FX.push({k:'bolt',pts:[[t.x,t.y],[q.x,q.y]],t:0,life:.28})}}
 else if(id==='ptn'){for(const q of E)if(!q.dead&&dist(e.x,e.y,q.x,q.y)<=90){q.pz={dps:Math.max(q.pz?.dps||0,s.p*.8),t:Math.max(q.pz?.t||0,s.pt)};q.contagion=3}ring(e.x,e.y,90)}
 else if(id==='alt'){for(let i=0;i<3;i++){const a=i*TAU/3;t.allies.push({kind:'soul',x:t.x+Math.cos(a)*44,y:t.y+Math.sin(a)*44,life:4,cd:0,value:Math.max(1,Math.round(s.g*1.5))})}ring(t.x,t.y,48)}
}
function drawFusionAlly(a,T){c.save();c.translate(a.x,a.y);tdUpright();const y=Math.sin(T*8+a.x)*2;tdShadow(6);if(a.kind==='soul'){tdCrystal(0,y-3,4,10,'#ffd166')}else{tdFlame(0,y,5,T,'#ff8b4a');oval(0,y-5,5,4,'#a23b39','#391e26');for(const d of [-1,1]){tdPoly([[d*3,y-7],[d*8,y-11],[d*5,y-3]],'#ebbc8e');oval(d*2,y-5,1.3,1.3,'#fff2a1')}}c.restore()}
/* ---------- Update ---------- */
function monsterStep(e,dt){
 e.age+=dt;
 if(e.ty==='rochen'){e.veil=e.age%5>=3;return}
 if(e.triggered)return;
 if(e.ty==='falter'){
  if(e.shield>0)return;
  e.recharge=(e.recharge??3)-dt;
  if(e.recharge>0)return;
  e.shield=e.shieldMax
 }else if(e.hp<=e.mx*.5&&e.ty==='wolf')e.sp*=1.5;
 else if(e.hp<=e.mx*.5&&e.ty==='kaefer')e.ar=0;
 else return;
 e.triggered=true;
 FX.push({k:'ring',x:e.x,y:e.y,r:4,R:27,t:0,life:.36,col:e.u.col})
}
function step(dt){
 tm+=dt;if(!res){stTime+=dt;
 if(canNext()){timer-=dt;if(timer<=0)startWave(false)}
 mana=Math.min(100,mana+dt*spellChargeRate());
 spawnQ.sort((a,b)=>a.t-b.t);while(spawnQ.length&&spawnQ[0].t<=tm)spawn(spawnQ.shift());
 /* Gegner */
 for(const e of E){if(e.dead)continue;e.slT-=dt;if(e.slT<=0)e.sl=0;e.fl=Math.max(0,(e.fl||0)-dt);
  if(e.pz){e.pz.t-=dt;hurt(e,e.pz.dps*dt,true);if(e.pz.t<=0)e.pz=null;if(e.dead)continue}if(e.contagion>0){e.contagion-=dt;if(e.pz){for(const q of E)if(q!==e&&!q.dead&&dist(e.x,e.y,q.x,q.y)<32&&(!q.pz||q.pz.dps<e.pz.dps*.55))q.pz={dps:e.pz.dps*.55,t:3}}}
  if(e.u.col)monsterStep(e,dt);
  if(e.ty==='boss'){const f=e.hp/e.mx;const phase=f<=.32?2:f<=.65?1:0;if(phase>e.phase){e.phase=phase;
  if(CL.bossKit?.speed||lvI===0||lvI===4||lvI===7){e.sp=e.u.sp*(1+.18*phase)}
  if(CL.bossKit?.shield||lvI===1||lvI===4||lvI===5||lvI===7){e.shield=e.mx*.10;e.shieldMax=e.shield}
  if(CL.bossKit?.adds||lvI===2||lvI===4||lvI===6||lvI===7){for(let j=0;j<2;j++){spawn({ty:CL.bossKit?.adds||(lvI===6?'herald':lvI===7?'aegis':'ritter'),p:e.p,w:e.w});const q=E[E.length-1];q.d=Math.max(0,e.d-25-j*23);[q.x,q.y,q.ang]=posAt(P[q.p],q.d)}}
  if(CL.bossKit?.heal||lvI===3||lvI===6){e.hp=Math.min(e.mx,e.hp+e.mx*.08)}
  say(CL.boss+' · Phase '+(phase+1),3);FX.push({k:'ring',x:e.x,y:e.y,r:10,R:75,t:0,life:.6,col:GOLD})}}
 if(e.u.heal){e.heal-=dt;if(e.heal<=0){e.heal=2;let any=0;for(const q of E){if(!q.dead&&q.hp<q.mx&&dist(e.x,e.y,q.x,q.y)<85){q.hp=Math.min(q.mx,q.hp+Math.min(32*e.u.heal,q.mx*.055*e.u.heal));any=1}}if(any)FX.push({k:'ring',x:e.x,y:e.y,r:6,R:85,t:0,life:.5,col:'#8ef08a'})}}
  e.freeze=Math.max(0,(e.freeze||0)-dt);const sp=e.sp*(1-Math.min(.8,e.sl*(e.u.sr||1)))*(e.freeze>0?(e.ty==='boss'?.25:0):1);e.d+=sp*dt;const pa=P[e.p];
  if(e.d>=pa.len){e.dead=true;e.leak=1;lives-=e.u.l;leaked+=e.u.l;shake=Math.max(shake,6);flash=.35;snd(100,.25,'sawtooth');TXT.push({x:Math.min(MW-14,e.x),y:Math.min(MH-14,e.y),s:'-'+e.u.l,col:'#ff5a5a',t:0,life:1.1,big:1});if(lives<=0){lives=0;endLevel(false);return}continue}
  const q=posAt(pa,e.d);e.x=q[0];e.y=q[1];e.ang=q[2]}
 E=E.filter(e=>!e.dead);
 /* Türme */
 for(const t of TS){const s=st(t),id=TW[t.i].id;t.cd-=dt;t.fl=Math.max(0,t.fl-dt);t.pu+=dt;if(t.lv===4)fusionStep(t,s,dt);
  if(id=='alt'){t.tick+=dt*s.g;if(t.tick>=1){const n=Math.floor(t.tick);t.tick-=n;gold+=n;if(Math.random()<.5)TXT.push({x:t.x,y:t.y-14,s:'+'+n,col:GOLD,t:0,life:.8,sm:1})}continue}
  if(id=='chn'){if(t.cd<=0){t.cd=s.f;let n=0;for(const e of E){if(e.dead)continue;if(dist(t.x,t.y,e.x,e.y)<=s.r){e.sl=Math.max(e.sl,s.sl);e.slT=.7;hurt(e,s.d*TW[t.i].lv[Math.min(t.lv,3)].f,true);n++}}if(n)t.fl=.2;if(n&&(!t.ring||t.ring>=1))t.ring=0}if(t.ring!=null&&t.ring<1)t.ring+=dt*1.4;continue}
  if(t.cd<=0){const e=pickTarget(t,s.r);if(e){fire(t,e);t.cd=s.f}else t.cd=.05}}
 /* Geschosse */
 for(const p of PR){if(p.k=='shell'){p.t+=dt;const u=Math.min(1,p.t/p.T);p.x=lerp(p.x0,p.x1,u);p.y=lerp(p.y0,p.y1,u)-Math.sin(u*Math.PI)*46;
   if(u>=1){p.done=1;for(const e of E)if(!e.dead&&dist(p.x1,p.y1,e.x,e.y)<=p.rad)hurt(e,p.dmg,false);FX.push({k:'boom',x:p.x1,y:p.y1,R:p.rad,t:0,life:.4});spark(...toScr(p.x1,p.y1),'#ff9a3a',8);shake=Math.max(shake,1.5);snd(90,.12,'sawtooth')}continue}
  const e=p.tg;if(e&&!e.dead){p.lx=e.x;p.ly=e.y}const tx2=p.lx!=null?p.lx:p.x,ty2=p.ly!=null?p.ly:p.y,d=dist(p.x,p.y,tx2,ty2),m=p.sp*dt;
  if(d<=m+4){p.done=1;if(e&&!e.dead){hurt(e,p.dmg,!!p.pierce);if(p.p)e.pz={dps:Math.max(e.pz?e.pz.dps:0,p.p),t:p.pt};FX.push({k:'ring',x:p.x,y:p.y,r:2,R:11,t:0,life:.2,col:p.k=='glob'?'#9be04a':p.k=='arrow'?'#fff2c9':'#ffb35a'})}}
  else{p.ang=Math.atan2(ty2-p.y,tx2-p.x);p.x+=Math.cos(p.ang)*m;p.y+=Math.sin(p.ang)*m;if(p.k!='arrow'&&Math.random()<.5&&S.anim)FX.push({k:'dot',x:p.x,y:p.y,t:0,life:.25,col:p.k=='glob'?'#7be04a':'#ff8a3a'})}}
 PR=PR.filter(p=>!p.done);
 /* Höllenfeuer */
 if(spell){spell.t+=dt;spell.tk-=dt;if(spell.tk<=0){spell.tk=.12;for(let k=0;k<2;k++){const a=Math.random()*TAU,rr=Math.sqrt(Math.random())*spell.r;FX.push({k:'boom',x:spell.x+Math.cos(a)*rr,y:spell.y+Math.sin(a)*rr,R:18+Math.random()*10,t:0,life:.35})}}
  for(const e of E)if(!e.dead&&dist(spell.x,spell.y,e.x,e.y)<=spell.r)hurt(e,95*dt*(e.ty=='boss'?.6:1),true);if(spell.t>=spell.T)spell=null}
 /* Wellenabschluss erst, wenn keine Einheiten der Welle mehr leben. */
 const activeWaves=new Set();for(const q of spawnQ)activeWaves.add(q.w);for(const q of E)if(!q.dead)activeWaves.add(q.w);
 for(const w of pendingWaves)if(!activeWaves.has(w)){pendingWaves.delete(w);completedWaves++;const b=20+4*w;gold+=b;TXT.push({x:MW/2,y:MH/2+10,s:'Welle '+w+' beendet  +'+b,col:'#9be08a',t:0,life:1.5});storeEndlessBest()}
 /* Sieg */
 if(!endless&&wave>=CL.waves&&!spawnQ.length&&!E.length&&!res)endLevel(true)}
 FX.forEach(f=>f.t+=dt);FX=FX.filter(f=>f.t<f.life);TXT.forEach(f=>f.t+=dt);TXT=TXT.filter(f=>f.t<f.life);
 shake=Math.max(0,shake-dt*20);flash=Math.max(0,flash-dt);msgT-=dt}

function endLevel(win){if(res)return;if(endless){win=false;storeEndlessBest()}const pct=lives/maxLives,sc=win?(pct>=.9?3:pct>=.5?2:1):0;res={win,sc,t:0,newRecord:endless&&completedWaves>recordAtStart};
 if(win){S.high=S.high||{};S.high['td-prog']=Math.max(S.high['td-prog']||0,lvI+1);const k='td-s-'+lvI+'-'+S.d;S.high[k]=Math.max(S.high[k]||0,sc);S.high[gdef.id+'-'+S.d]=Math.max(highScore(),(S.high['td-prog']||0)*10+Object.keys(S.high).filter(q=>q.startsWith('td-s-')&&q.endsWith('-'+S.d)).reduce((a,q)=>a+S.high[q],0));
  ach('solo','Solo-Runde beendet');if(lvI==LEVELS.length-1)ach('td_all','Tower Defense: alle Level geschafft');
  [523,659,784,1047].forEach((f,i)=>setTimeout(()=>snd(f,.18,'triangle'),i*120))}
 else{[300,240,190,140].forEach((f,i)=>setTimeout(()=>snd(f,.3,'sawtooth'),i*180))}
 S.pl=(S.pl||0)+1;save()}

/* ---------- Layout ---------- */
function lay(){
 if(thumb){const cs=36;return{por:false,PW:800,PH:480,mx:40,my:6,cs,th:1}}
 const por=V.por&&!ON;
 if(por)return{por,PW:480,PH:800,mx:0,my:54,cs:24,top:{x:0,y:0,w:480,h:46},ctl:{x:0,y:378,w:480,h:48},pan:{x:0,y:432,w:480,h:368}};
 return{por,PW:800,PH:480,mx:0,my:45,cs:30,top:{x:0,y:0,w:800,h:40},ctl:{x:0,y:440,w:800,h:40},pan:{x:600,y:40,w:200,h:400}}}
const inR=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
const cellAt=(x,y)=>{const l=lay(),s=l.cs;const [wx,wy]=tdPoint(l,x,y),gx=Math.floor(wx/CS),gy=Math.floor(wy/CS);return(x>=l.mx&&y>=l.my&&gx>=0&&gy>=0&&gx<GW&&gy<GH)?[gx,gy]:null};

/* ---------- Eingabe ---------- */
function castSpell(x,y){const l=lay(),s=l.cs/CS,[wx,wy]=tdPoint(l,x,y);spell={x:wx,y:wy,t:0,T:3.4,tk:0,r:78};mana=0;spellMode=false;shake=5;snd(160,.4,'sawtooth');say('Höllenfeuer!',1.4)}
function toggleSpell(){if(paused||guide||res)return;if(mana<100){say('Höllenfeuer lädt noch… ('+Math.floor(mana)+'%)',1.6);return}spellMode=!spellMode;sel=null;fusing=false;if(spellMode)say('Ziel auf der Karte antippen',3)}
function doClick(x,y){
 for(let i=ui.length-1;i>=0;i--){const b=ui[i];if(!b.dis&&inR(b,x,y)){b.fn();snd(440,.03,'triangle');return}}
 if(scene!='play'||res||paused||guide)return;
 const cell=cellAt(x,y);if(!cell){return}
 const[gx,gy]=cell;
 if(spellMode){castSpell(x,y);return}
 const t=TS.find(q=>q.gx==gx&&q.gy==gy);
 if(fusing){if(fusionPartner(sel,t)){if(!fuse(sel,t))say('Fusion nicht möglich',2)}else if(t===sel){fusing=false}else say('Wähle einen markierten Turm desselben Typs',2);return}
 if(t){sel=sel===t?null:t;shop=-1;return}
 if(shop>=0){if(canBuild(gx,gy)){const t=build(shop,gx,gy);const rk=runeAt(gx,gy);if(t&&rk)say(RUNES[rk].n+' · '+RUNES[rk].desc,2)}else say(grid[gy*GW+gx]==1?'Auf dem Weg kann nicht gebaut werden':'Hier ist kein Platz',1.4);return}
 sel=null}
const api={
 click(x,y,p,id,pt){ptype=pt||'mouse';doClick(x,y)},
 key(k){if(scene=='select'||res)return;if(k=='KeyI'){if(guide)guide=false;else openGuide();return}if(guide){if(k=='Escape')guide=false;return}
  const dn=/^(Digit|Numpad)([1-7])$/.exec(k);if(dn){fusing=false;shop=+dn[2]-1;sel=null;say(TW[shop].n+' – '+TW[shop].d,3);return}
  if(k=='Escape'){fusing=false;sel=null;shop=-1;spellMode=false;return}
  if(k=='Space'||k=='Enter'){if(!res&&!paused&&canNext())startWave(true);return}
  if(k=='KeyP')paused=!paused;
  if(k=='KeyF')speed=speed%3+1;
  if(k=='KeyH'&&!paused)toggleSpell();
  if(sel&&!paused){if(k=='KeyU')upgrade(sel);if(k=='KeyQ'&&sel.lv===2)upgrade(sel,'master');if(k=='KeyX'||k=='Delete'||k=='Backspace')sell(sel);if(k=='KeyT'&&!['alt','chn'].includes(TW[sel.i].id))sel.tg=(sel.tg+1)%4}},
 update(dt){sinceTap+=dt;if(scene!='play'){tm+=dt;return}if(paused||guide)return;if(res){res.t+=dt}
  for(let i=0;i<(res?1:speed);i++){const n=Math.max(1,Math.ceil(dt/.033));for(let j=0;j<n;j++)step(dt/n)}LS=[0,0]},
 leave(){try{$('#game').style.removeProperty('background')}catch(e){}},
 draw:()=>draw(),
 dbg:{st:()=>({scene,gold,lives,wave,timer,E:E.length,TS:TS.length,res,kills,tm,endless,completedWaves,pending:pendingWaves.size}),start:startLevel,wavePlan:(w)=>genWave(CL,w),enemyHP:(ty,w)=>hpOf(ty,w),build:(i,x,y)=>!!build(i,x,y),up:i=>upgrade(TS[i]),fusion:(i,j)=>fuse(TS[i],TS[j]),fusionStats:(i,j)=>fusionStats(TS[i],TS[j]),towerStats:i=>st(TS[i]),towers:()=>TS,free:()=>{const o=[];for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(canBuild(x,y))o.push([x,y]);return o},step:(n,dt)=>{for(let i=0;i<n;i++)step(dt||.033)},next:()=>startWave(true),P:()=>P,cost:costOf,setSpeed:v=>speed=v,end:w=>endLevel(w),scr:i=>{const t=TS[i],l=lay(),q=l.cs/CS;return[l.mx+(tdX+tdA*t.x+tdB*t.y)*q,l.my+(tdY+tdD*t.y)*q,l.PW,l.PH]},cast:()=>{mana=100;castSpell(300,200)}}
};

/* ---------- Zeichnen: Helfer ---------- */
function tx(t,x,y,sz,col,wt,al,sh,mw){c.font=(wt||'700')+' '+sz+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';if(sh){c.lineWidth=3;c.lineJoin='round';c.strokeStyle='rgba(10,2,4,.9)';mw?c.strokeText(t,x,y,mw):c.strokeText(t,x,y)}c.fillStyle=col;mw?c.fillText(t,x,y,mw):c.fillText(t,x,y)}
function rrs(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1;c.stroke()}}
const ptrOK=()=>ptype=='mouse'&&Number.isFinite(L.x)&&Number.isFinite(L.y);
function btn(x,y,w,h,label,o,fn){o=o||{};const hov=ptrOK()&&!o.dis&&inR({x,y,w,h},L.x,L.y),col=o.col||'#7a1f1a';
 const gr=c.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,o.dis?'#2a1a1b':hov?lighten(col,.25):lighten(col,.1));gr.addColorStop(1,o.dis?'#1c1112':col);
 rrs(x,y+1,w,h,5,'#08090c90');rrs(x,y,w,h,5,gr,o.on?GOLD:o.dis?'#3d3b3a':hov?'#e6c58e':'#857767',o.on?1.8:1);c.fillStyle=o.on?'#ffd16680':'#ffffff22';c.fillRect(x+6,y+2,w-12,1);if(!o.dis&&h>=30)tdCorner(x+3,y+3,w-6,h-6,o.on?'#ffdc9c99':'#e2c6a147');
 const fs=o.fs||Math.min(15,h*.42);tx(label,x+w/2,y+h/2+(o.sub?-1:fs*.36),fs,o.dis?'#a39991':o.tc||'#fff4e2','800','center',0,w-9);
 if(o.sub)tx(o.sub,x+w/2,y+h/2+fs*.95,Math.max(10,fs*.78),o.dis?'#6a5656':o.sc||GOLD,'700');
 if(fn)ui.push({x,y,w,h,fn,dis:o.dis})}
function lighten(h,p){const n=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));return'rgb('+n.map(v=>Math.round(v+(255-v)*p)).join(',')+')'}
function icoHeart(x,y,s){c.fillStyle='#ff4d5e';c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.4,y-s*.1,x-s*.5,y-s*1.0,x,y-s*.3);c.bezierCurveTo(x+s*.5,y-s*1.0,x+s*1.4,y-s*.1,x,y+s*.9);c.fill();c.strokeStyle='#3a0a10';c.lineWidth=1.5;c.stroke()}
function icoSoul(x,y,s){c.fillStyle=GOLD;c.beginPath();c.moveTo(x,y-s);c.bezierCurveTo(x+s*1.1,y-s*.2,x+s*.8,y+s*.9,x,y+s*.9);c.bezierCurveTo(x-s*.8,y+s*.9,x-s*1.1,y-s*.2,x,y-s);c.fill();c.strokeStyle='#5a3a08';c.lineWidth=1.5;c.stroke();c.fillStyle='#fff6d0';c.beginPath();c.arc(x-s*.25,y,s*.22,0,TAU);c.fill()}

/* ---------- Türme & Gegner zeichnen ---------- */
// Shared vector primitives: bevelled silhouettes with a restrained material palette.
function shape(points,fill,edge='#100e15',lw=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}}
function oval(x,y,rx,ry,fill,edge){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke()}}
function line(points,col,w=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function gem(x,y,r,col,light){shape([[x,y-r],[x+r*.72,y],[x,y+r],[x-r*.72,y]],col);shape([[x,y-r],[x,y+r],[x-r*.72,y]],light,null)}
// Each silhouette is drawn upright in map space and reused for the arsenal and handbook.
const TCOL=['#ff6441','#ffedc1','#ffac30','#d894ff','#53e0ff','#99ed56','#ffcf4f'];
const towerRise=lv=>lv*1.65;
// The last three forms replace the entire upper structure. The base still
// identifies the selected tile when a tower is surrounded by enemies.
function ascendedTower(i,lv,branch,t,ang,fl){
 const fusion=lv===4,mage=!fusion&&branch==='master',strong=!fusion&&!mage;
 const col=TCOL[i],ink='#151225',light='#fff9dc',edge=fusion?'#ffe585':mage?'#d7adff':'#ff9b50';
 const pulse=Math.sin(t*3),sides=[-1,1];
 const mirror=(a,points,fill,stroke=ink)=>tdPoly(points.map(([x,y])=>[a*x,y]),fill,stroke);
 const orbit=(n,r,y,color)=>{for(let j=0;j<n;j++){
  const a=t*2+TAU*j/n;gem(Math.cos(a)*r,y+Math.sin(a)*5,3.2,color,light)
 }};
 const mask=(x,y,k,color)=>{
  c.save();c.translate(x,y);c.scale(k,k);
  for(const a of sides)mirror(a,[[4,-5],[12,-13],[10,-3],[6,1]],tdGrad(-12,12,light,'#f87235'));
  tdPoly([[-10,-5],[0,-9],[10,-5],[7,4],[0,9],[-7,4]],tdGrad(-9,18,color,'#6d162c'));
  for(const a of sides){mirror(a,[[1,-1],[8,-4],[6,2],[2,3]],ink);line([[a*2,1],[a*6,-1]],'#fff280',1.8)}
  c.restore()
 };
 if(fusion){tdGlow(0,-17,24,col);oval(0,0,17,5,'#ffb42c20',edge)}
 if(i===0){
  if(strong){
   tdBlock(-1,4,26,13,16,'#a24a3b','#7b1e36');
   for(const a of sides)tdFlame(a*12,-9,7,t+a);
   tdFlame(0,-20,11,t);mask(0,-12,1.3,'#ff5a21')
  }else if(mage){
   tdColumn(0,4,7,17,edge);
   for(const a of sides)mirror(a,[[3,-8],[11,-24],[19,-27],[14,-17],[19,-16],[7,-6]],tdGrad(-27,20,'#ebb5ff','#651994'));
   mask(0,-16+pulse,1,'#ed4eff');orbit(3,14,-4,col)
  }else{
   tdBlock(-1,3,23,12,18,'#c24b31','#942039');
   tdFlame(0,-23,10,t);mask(0,-22+pulse,1.03,'#ff7431');
   for(const a of sides)mask(a*10,-8-a*pulse,.78,'#ed3524');
   gem(0,0,5,'#ff4718',light)
  }
 }else if(i===1){
  tdColumn(0,3,strong?12:8,18,edge);
  const horn=(x,y,a,k)=>{
   c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
   const p=[[-14,-8],[-11,1],[0,6],[11,1],[14,-8]];
   line(p,ink,7);line(p,col,4.7);line([[-14,-8],[0,10],[14,-8]],edge,1);
   tdPoly([[0,-17],[-5,-6],[-2,-6],[-2,10],[2,10],[2,-6],[5,-6]],tdGrad(-17,27,light,'#b38969'));
   gem(0,3,4,'#bc3b2b',edge);c.restore()
  };
  if(strong){tdBlock(-1,1,24,12,14,'#916957','#593c39');horn(0,-15,ang+1.57,1.13)}
  if(mage){for(const a of sides)horn(a*8,-16+a*pulse,a*.28,.69);orbit(3,14,-6,'#a386ff')}
  if(fusion){
   for(const a of sides)horn(a*9,-13,a*.68,.66);
   horn(0,-22-pulse,0,1.01);mask(0,-6,.62,'#f9d99d')
  }
 }else if(i===2){
  if(strong){
   tdPoly([[-16,4],[-14,-21],[13,-21],[16,4]],tdGrad(-21,25,'#b9421d','#45172b'));
   for(let j=-1;j<=1;j++){line([[j*9,-17],[j*11,-11],[j*7,1]],'#ffac29',3);tdFlame(j*9,-21,6+pulse,t+j)}
   oval(0,-21,15,7,'#371d29',edge);oval(0,-22,11,4,'#ff7b12');oval(0,-22,7,2.4,light)
  }else if(mage){
   for(const a of sides){
    tdColumn(a*9,2,7,16+4*a,'#ec7332');tdFlame(a*9,-14-4*a,8,t+a);
    oval(a*9,-14-4*a,6,3,'#ffcb31',light)
   }
   tdCrystal(0,0,6,16,'#cf88ff');orbit(3,14,-23,'#ff9b26')
  }else{
   for(const a of sides)mirror(a,[[0,3],[16,4],[12,-8],[16,-18],[5,-11]],'#a53525',edge);
   const y=-22+pulse*2;
   tdGlow(0,y,22,'#ff6a17');oval(0,y,13,13,tdGrad(y-13,26,'#ffe43b','#ed321b'),light);
   for(const a of sides)mirror(a,[[1,y-12],[3,y-3],[10,y+3],[12,y-5],[7,y-10]],'#84222c');
   line([[-9,y+3],[-1,y],[2,y+7],[8,y+9]],'#fff49c',2.2);orbit(4,17,y,'#ffb322')
  }
 }else if(i===3){
  for(const a of sides){
   const h=strong?17:29;
   mirror(a,[[7,3],[15,2],[15,-h],[10,-h+6]],tdGrad(-h,h,edge,'#47216a'));
   if(!strong)gem(a*13,-h,5,col,light);
   for(let j=0;j<4;j++)oval(a*(12-3*j),-h+5+Math.sin(j*.5)*7,2.6,3.5,ink,'#efc6ff')
  }
  if(strong){
   tdPoly([[-11,-10],[-8,-24],[0,-32],[8,-24],[11,-10],[0,-2]],tdGrad(-32,30,'#f9d2ff','#902dd5'));
   oval(0,-16,8,6,ink);for(const a of sides)gem(a*3,-16,3,col,light)
  }else if(mage){
   c.save();c.translate(0,-10);c.rotate(.19*pulse);
   tdPoly([[-8,-12],[8,-12],[1,-1],[8,11],[-8,11],[-1,-1]],'#703ca5',light);
   for(const a of sides)line([[-9,a*12],[9,a*12]],edge,3);
   gem(0,-2,5,col,light);c.restore()
  }else{
   oval(0,-16,13,18,'#36135d',col);
   for(let j=0;j<3;j++){const a=t*2+TAU*j/3,x=7*Math.cos(a),y=-16+11*Math.sin(a);
    oval(x,y,5,6,light,col);line([[x-2,y],[x+2,y]],ink,2)}
   gem(0,-16,6,col,light)
  }
 }else if(i===4){
  const n=fusion?3:mage?2:1;
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*(n===2?18:12),y=-20+(fusion?(j===1?-10:5):mage?4*Math.sin(t*3+j*3):0);
   tdCrystal(x,3,strong?12:6,3-y,'#2880df');
   oval(x,y,strong?12:6,strong?12:6,tdGrad(y-10,20,'#baffff','#1556ec'),light);
   if(j)line([[x,y],[x-8,y+8],[x-6,y+1],[x-15,y+4]],light,2)
  }
  tdPoly([[4,-34],[-9,-14],[0,-14],[-4,-3],[10,-21],[1,-21]],light,'#288bf5');
  for(const a of sides)line([[a*4,-5],[a*14,-12],[a*(12+pulse*3),-17],[a*18,-21]],col,1.7)
 }else if(i===5){
  const vial=(x,y,w,h)=>{
   rrs(x-w,y,w*2,h,w,tdGrad(y,h,'#27484a','#7fcb39'),light);
   rrs(x-w-1,y-1,w*2+2,5,1,'#774d42',edge);
   oval(x,y+h*.63,w-1,w*.6,'#beff49');
   for(let j=0;j<3;j++)oval(x+Math.cos(j*2+t)*w*.45,y+h-4-(t*9+j*6)%(h-9),1.2,1.2,light)
  };
  if(strong){vial(0,-26,13,30);oval(0,-10,8,7,ink);for(const a of sides)oval(a*3,-11,2,2.5,col)}
  else if(mage){for(const a of sides)vial(a*10,-20,5,21);vial(0,-32,6,34)}
  else{
   for(let j=0;j<8;j++){
    c.save();c.translate(0,-15);c.rotate(j*TAU/8+t*.45);
    tdPoly([[-5,-8],[0,-20],[5,-8]],j%2?'#9ae436':'#4a9546');c.restore()
   }
   oval(0,-15,11+pulse,11+pulse,'#2e5a36',col);oval(0,-15,9,5,'#edff72');oval(0,-15,2,5,ink)
  }
 }else{
  for(const a of sides){
   tdBlock(a*11,3,7,10,mage?21:13,'#c37e38','#79443a');tdFlame(a*11,mage?-18:-10,6,t+a,col)
  }
  if(strong){
   for(let j=0;j<5;j++)oval(0,-j*4,11,5,'#d78928',light);
   gem(0,-21+pulse,10,'#ffc725',light)
  }else if(mage){
   tdCrystal(0,2,8,28,'#ffcf53');orbit(4,16,-20,'#bb86ff');oval(0,-30+pulse,11,4,'#ffdb591a',light)
  }else{
   tdGlow(0,-19,23,col);oval(0,-19,13,13,'#b15b1b',light);oval(0,-19,10,10,'#ffcb37');
   for(let j=0;j<10;j++){const a=j*TAU/10+t*.5;line([[13*Math.cos(a),-19+13*Math.sin(a)],[18*Math.cos(a),-19+18*Math.sin(a)]],col,2)}
   gem(0,-19,9,'#ff961c',light)
  }
 }
 if(fl>0)tdGlow(0,-20,23,col);
 else if(strong)tdGlow(0,-16,6+2*pulse,col)
}

function drawTower(i,x,y,lv,ang,sc,t,fl,branch){
 c.save();c.translate(x,y);tdUpright();c.scale(sc,sc);
 const col=TCOL[i],h=towerRise(lv),sides=[-1,1],pulse=Math.sin(t*3);
 const trim=lv===4?'#ffe588':lv===3?(branch==='master'?'#c3a2ff':'#ff9649'):lv===2?'#e7c393':'#9896ad';
 const dark='#151328',white='#fff9dc';
 tdShadow(16);
 if(tdWorld)tdGlow(0,-10,21+lv*2,col);
 // Octagonal plinth and socket. Tier marks stay on the base, clear of the next row.
 const rim=[[-16,-3],[-10,-8],[10,-8],[16,-3],[16,5],[9,9],[-9,9],[-16,5]];
 tdPoly(rim.map(([u,v])=>[u,v+3]),'#100e20','#0b0817',1.4);
 tdPoly(rim,tdGrad(-8,17,'#75738b','#30293c'),trim,1);
 tdPoly([[-14,4],[-8,7],[8,7],[14,4],[9,10],[-9,10]],dark);
 if(lv>=1)for(const a of sides){
  tdPoly([[a*8,6],[a*15,3],[a*16,-9-h],[a*11,-5-h],[a*7,-3]],tdGrad(-12,18,trim,'#473449'));
  if(lv>=2)gem(a*13,-4-h,3,col,white);
  if(lv===1){
   tdPoly([[a*8,5],[a*15,2],[a*17,-14],[a*12,-8]],tdGrad(-14,19,col,'#373250'),dark);
   line([[a*14,-8],[a*12,1]],white,1.3)
  }
 }
 if(lv>=3){
  ascendedTower(i,lv,branch,t,ang,fl);
 }else{
 c.save();c.translate(0,-h);
 if(h)tdBlock(-1,h+3,19,10,h+3,'#6e647b','#554962');
 if(i===0){
  // A horned imp peeks out of the furnace.
  tdBlock(-1,4,22,13,13,'#ad534a','#853144');
  for(const a of sides)tdPoly([[a*5,-13],[a*12,-16],[a*14,-27],[a*8,-21],[a*3,-22]],tdGrad(-27,15,'#fff0ae','#d74723'));
  tdPoly([[-10,-17],[-5,-22],[0,-19],[6,-22],[11,-16],[8,-6],[0,-2],[-8,-7]],tdGrad(-22,19,'#ff5534','#6d1730'));
  tdPoly([[-8,-15],[0,-12],[9,-15],[6,-8],[0,-5],[-6,-8]],'#2a1024');
  for(const a of sides)line([[a*6,-12],[a*2,-10]],'#ffec68',2.4);
  tdFlame(0,-18,7+lv*.75,t);line([[-6,0],[0,2],[6,0]],col,1.6)
 }else if(i===1){
  tdColumn(0,3,9,15,'#c59e71');
  for(const a of sides)line([[a*6,1],[a*6,-10]],trim,2);
  c.save();c.translate(0,-14);c.scale(1,.72);c.rotate(ang);
  const bow=[[4,-18],[-6,-13],[-10,0],[-6,13],[4,18]];
  line(bow,dark,7);line(bow,'#bd946e',5);line(bow,col,2.5);
  line([[4,-18],[-13,0],[4,18]],white,1);
  rrs(-13,-3.5,26,7,2,tdGrad(-4,8,'#895541','#3f2025'),dark);
  line([[-10,0],[13,0]],col,2);
  tdPoly([[18,0],[9,-5],[10,5]],white);
  gem(-4,0,5,'#bc3f37','#ff9c65');c.restore()
 }else if(i===2){
  // Obsidian caldera with a pulsing molten rim.
  tdPoly([[-15,3],[-11,-14],[-7,-18],[9,-17],[15,3],[0,6]],tdGrad(-18,24,'#814137','#282034'));
  for(const a of sides){
   tdPoly([[a*3,4],[a*7,-12],[a*11,-15],[a*15,1]],'#49374a');
   line([[a*6,-15],[a*4,-9],[a*8,-5],[a*7,1]],col,2)
  }
  oval(0,-15,13,7,'#3b202f','#c4773e');oval(0,-16,10,5,'#ff5122',col);
  tdGlow(0,-16,15,col);oval(0,-16,7+pulse,3,'#ffe15a');
  for(let j=0;j<3;j++){const v=(t*1.3+j/3)%1;oval((j-1)*6+Math.sin(t+j),-16-12*v,2-v,2-v,white)}
 }else if(i===3){
  // Suspended spirit and twin lengths of chain.
  for(const a of sides){
   tdPoly([[a*5,4],[a*14,2],[a*12,-25],[a*8,-18]],tdGrad(-25,29,'#c19cfc','#493166'));
   gem(a*11,-22,5,'#8641db','#f3cfff');
   for(let j=0;j<4;j++)oval(a*(10-j*2.7),-19+Math.sin(j*.55)*9+pulse*j*.45,2.1,j%2?1.5:3,dark,'#edc9ff')
  }
  c.translate(0,pulse*1.6);tdGlow(0,-13,15,col);
  tdPoly([[-7,-14],[-4,-20],[0,-22],[6,-18],[7,-12],[3,-7],[5,-2],[-4,-6]],tdGrad(-22,20,white,'#8f34e3'));
  for(const a of sides)oval(a*2.6,-14,1.4,2.4,'#432266')
 }else if(i===4){
  tdColumn(0,3,7,14,'#5ca1db');
  for(const a of sides)tdPoly([[a*4,2],[a*14,-14],[a*13,-21],[a*8,-13]],'#316daf',col);
  c.translate(0,pulse);tdGlow(0,-20,17,col);
  oval(0,-19,10,10,tdGrad(-29,20,'#9bffff','#154ccc'),col);
  tdPoly([[1,-31],[-7,-17],[-1,-17],[-4,-7],[8,-22],[2,-22],[6,-31]],white,'#3185df');
  for(const a of sides)line([[a*4,-14],[a*(8+pulse*2),-17],[a*7,-13],[a*13,-18]],'#ccffff',1.3)
 }else if(i===5){
  tdColumn(0,4,12,8,'#567553');
  for(const a of sides)tdPoly([[a*9,2],[a*16,-11],[a*14,-17],[a*6,-11]],'#59873e','#a6f15e');
  rrs(-5,-24,10,12,2,'#32634e',col);rrs(-7,-26,14,5,1,'#b28255',dark);
  oval(0,-9,11,11,tdGrad(-20,21,'#234a4d','#7aca36'),col);
  oval(0,-8,9,4,'#b9ff5b');oval(-5,-14,2,3,'#eaffba');
  for(let j=0;j<4;j++){const v=(t*.9+j*.25)%1;oval(Math.sin(t+j*4)*5,-4-v*14,1.5-v,1.5-v,white)}
 }else{
  tdBlock(-1,4,22,12,9,'#ffd57f','#824351');
  for(const a of sides){
   tdPoly([[a*3,-4],[a*12,-6],[a*16,-19],[a*9,-13],[a*7,-19]],tdGrad(-19,16,'#ffe36f','#a45527'));
   line([[a*4,-2],[a*8,0]],col,1.5)
  }
  c.translate(0,pulse*1.8);tdGlow(0,-18,16,col);
  oval(0,-18,9,10,'#b06127',white);oval(0,-18,7,8,'#ffce44','#703b31');
  gem(0,-18,6,'#dd742a',white);line([[-6,-24],[-3,-26]],white,1.4)
 }
 // Type-specific ornaments become active at the second and third tier.
 if(lv>=1){
  for(const a of sides){
   const u=a*12;
   if(lv===1)gem(u,-3,3,col,white);
   if(i===0&&lv>=2)tdFlame(u,-13,4.7,t+a,col);
   if(i===1)gem(u,-7,lv>=2?4:2.5,'#c7443a',white);
   if(i===2)line([[a*10,-8],[a*12,-4],[a*10,1]],'#ff7626',lv>=2?2.4:1.2);
   if(i===3&&lv>=2)for(let n=0;n<3;n++)oval(u+a*(2+Math.sin(t+n)),n*4-12,2.1,2.8,dark,col);
   if(i===4)line([[u,-16],[u+a*3,-11],[u,-9],[u+a*2,-4]],'#b8ffff',1.5);
   if(i===5)oval(a*(8+lv),-14-((t*8+9*a+12)%9),lv>=2?2.5:1.5,lv>=2?2.5:1.5,'#d9ff96','#46862f');
   if(i===6&&lv>=2)tdFlame(u,-10,5,t+a,col);
   if(lv>=2)gem(a*14,0,3.8,col,white)
  }
 }
 c.restore()
 }
 for(let j=0;j<=lv;j++)gem((j-lv/2)*4.7,8,2.65,lv>=3?trim:col,white);
 if(lv<3&&fl>0)tdGlow(0,-15-h,17+fl*25,col);
 c.restore()
}

function drawWorld(l){
 const s=l.cs/CS;c.save();c.beginPath();c.rect(l.mx,l.my,MW*s,MH*s);c.clip();
 c.translate(l.mx,l.my);c.scale(s,s);
 const sky=c.createRadialGradient(MW*.52,MH*.52,20,MW*.52,MH*.52,MW*.68);sky.addColorStop(0,CL.th.g2);sky.addColorStop(1,'#0a0e18');c.fillStyle=sky;c.fillRect(0,0,MW,MH);c.transform(tdA,0,tdB,tdD,tdX,tdY);tdWorld=true;
 // Raised, symmetric map foundation. Keep every terrain edge inside the viewport.
 c.fillStyle='#05060c99';c.fillRect(-8,4,MW+16,MH+23);c.fillStyle='#24232d';c.fillRect(-4,-4,MW+8,MH+24);c.fillStyle=tdGrad(MH,20,'#504650','#201e29');c.fillRect(-4,MH,MW+8,20);for(let i=0;i<GW;i++){c.fillStyle='#100f1880';c.fillRect(i*CS,MH+4,1.5,14);c.fillStyle='#c1a69620';c.fillRect(i*CS+3,MH+4,CS-6,1)}c.drawImage(tdTerrain(CL),0,0,MW,MH);c.strokeStyle='#a1958070';c.lineWidth=1.5;c.strokeRect(-1,-1,MW+2,MH+2);c.fillStyle='#d4bba65c';c.fillRect(0,MH,MW,2);
 const T=tm;
 if(S.anim&&scene==='play'&&!thumb){
  for(const route of P){
   for(let j=0;j<3;j++){
    const [x,y,a]=posAt(route,(T*55+route.len*j/3)%route.len);
    c.save();c.translate(x,y);c.rotate(a);line([[-4,-5],[2,0],[-4,5]],'#fff6cb88',2);c.restore()
   }
  }
 }
 // A bounded layer of ambient motes, independent of simulation.
 for(let i=0;i<22;i++){const x=(i*173.7+Math.sin(T*.38+i)*13+MW)%MW,y=((i*97.3-T*(4+i%4))%MH+MH)%MH;c.globalAlpha=.14+.16*(.5+.5*Math.sin(T*1.6+i));oval(x,y,i%4===0?1.6:.8,i%4===0?1.6:.8,CL.th.glow)}c.globalAlpha=1;
 for(const[x,y]of lavaC){c.save();c.globalAlpha=.14+.10*Math.sin(T*2+x*1.7+y);c.strokeStyle=CL.th.glow;c.lineWidth=1;for(let j=0;j<2;j++){const q=(T*.4+j*.5+x*.17+y*.11)%1;c.beginPath();c.ellipse(x*CS+20,y*CS+20,3+q*12,1+q*5,0,0,TAU);c.stroke()}c.restore()}
 /* Ein- und Ausgang */
 P.forEach((pa,i)=>{const a=pa.pts[0],b=pa.pts[pa.pts.length-1];
  const ca=[Math.max(14,Math.min(MW-14,a[0])),Math.max(14,Math.min(MH-14,a[1]))],cb=[Math.max(18,Math.min(MW-18,b[0])),Math.max(18,Math.min(MH-18,b[1]))];
  const pu=.5+.5*Math.sin(T*3+i);const g1=c.createRadialGradient(ca[0],ca[1],2,ca[0],ca[1],24);g1.addColorStop(0,'rgba(255,250,210,.95)');g1.addColorStop(.5,'rgba(255,225,130,'+(.4+pu*.2)+')');g1.addColorStop(1,'rgba(255,225,130,0)');c.fillStyle=g1;c.beginPath();c.arc(ca[0],ca[1],24,0,TAU);c.fill();
  // Distinct entrance seal and Höllenherz shrine; duplicate shared gates are harmless.
  c.save();c.translate(ca[0],ca[1]);oval(0,0,17,17,'#17191f','#766a54');oval(0,0,14,14,'#4c4438','#d8b77c');for(let j=0;j<8;j++){const a=j*TAU/8;line([[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a)*17,Math.sin(a)*17]],'#f5d69b',1.1)}oval(0,0,12,12,'#2b2830','#b5a17b');c.strokeStyle='#e7d4a3';c.lineWidth=1.5;c.beginPath();c.arc(0,0,9+pu*2,0,TAU);c.stroke();for(let j=0;j<4;j++){const q=j*TAU/4+T*.15;gem(Math.cos(q)*9,Math.sin(q)*9,2.5,'#e5c994','#fff1d3')}c.restore();
  if(i)return;
  c.save();c.translate(cb[0],cb[1]);tdUpright();
  tdGlow(0,-12,43+pu*6,'#ff4326');tdShadow(18);
  tdBlock(0,8,32,18,8,'#875447','#463041');tdBlock(0,2,25,15,9,'#be7145','#351c30');
  for(const a of [-1,1]){
   tdPoly([[a*6,1],[a*18,-10],[a*17,-23],[a*10,-33],[a*13,-17],[a*5,-7]],tdGrad(-31,30,'#ffe680','#47182c'));
   tdPoly([[a*8,-2],[a*16,-11],[a*15,-24],[a*13,-13]],'#231831');
   tdFlame(a*14,5,4,T)
  }
  c.translate(0,-16-pu*2);tdGlow(0,0,18,'#ff2b21');
  tdPoly([[-11,-3],[-7,-9],[-3,-9],[0,-6],[5,-10],[10,-7],[11,-2],[0,11]],tdGrad(-10,21,'#ff8955','#bd002b'),'#ffcd76',1.3);
  tdPoly([[-10,-3],[0,-6],[0,10]],'#ff3c35',null);tdPoly([[0,-6],[11,-2],[0,10]],'#d80928',null);
  line([[-7,-4],[-5,-6],[-3,-6]],'#fff9cd',2);c.restore()});
  const[hx,hy]=ptrOK()?[L.x,L.y]:[NaN,NaN],hc=ptrOK()?cellAt(hx,hy):null;
 if(hc&&scene==='play'){c.fillStyle='#ffe1aa14';c.strokeStyle='#f3d5a65c';c.lineWidth=1.5;c.fillRect(hc[0]*CS+1,hc[1]*CS+1,CS-2,CS-2);c.strokeRect(hc[0]*CS+1,hc[1]*CS+1,CS-2,CS-2)}
 /* Reichweite */
 const ring=(x,y,r,col,a)=>{c.fillStyle=col.replace('A',a*.25);c.strokeStyle=col.replace('A',a);c.lineWidth=1.8;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke()};
 if(fusing)for(const t of TS)if(fusionPartner(sel,t)){c.strokeStyle='#7ff0c0';c.lineWidth=2.5;c.beginPath();c.roundRect(t.x-19,t.y-19,38,38,7);c.stroke()}
 if(sel&&sel.lv<3&&(sel.i!==6||sel.lv===2)){
  const next=st({...sel,lv:sel.lv+1,branch:sel.lv===2?'master':null});
  c.save();c.setLineDash([6,5]);
  ring(sel.x,sel.y,next.r||100,sel.lv===2?'rgba(207,163,255,A)':'rgba(126,242,196,A)',.45);
  c.restore()
 }
 if(sel){const q=st(sel);if(q.r)ring(sel.x,sel.y,q.r,'rgba(255,230,160,A)',.72);else if(sel.branch==='master')ring(sel.x,sel.y,100,'rgba(230,190,120,A)',.8)}
 if(scene=='play'&&!sel&&shop>=0&&hc&&canBuild(hc[0],hc[1])){const x=hc[0]*CS+CS/2,y=hc[1]*CS+CS/2,q=st({i:shop,lv:0,gx:hc[0],gy:hc[1],x,y});if(q.r)ring(x,y,q.r,'rgba(255,230,160,A)',.7);c.globalAlpha=.7;drawTower(shop,x,y,0,-1.57,1,T,0);c.globalAlpha=1}
 else if(shop>=0&&hc&&!sel&&scene=='play'){c.fillStyle='rgba(255,60,60,.25)';c.fillRect(hc[0]*CS,hc[1]*CS,CS,CS)}
 if(spellMode&&hc){const [wx,wy]=tdPoint(l,hx,hy);ring(wx,wy,78,'rgba(255,90,40,A)',.9);}
 /* Türme + Gegner */
 const objects=[...TS.map(t=>({y:t.y,t})),...TS.flatMap(t=>(t.allies||[]).map(a=>({y:a.y,a}))),...E.filter(e=>e.x>-12).map(e=>({y:e.y,e})),...CL.decor.filter(([x,y,k])=>!['lava','lotus','water'].includes(k)&&grid[y*GW+x]===2).map(([x,y,k])=>({y:y*CS+20,d:[x*CS+20,y*CS+20,k]}))].sort((a,b)=>a.y-b.y);
 for(const ob of objects){if(ob.d){tdDecor(...ob.d);continue}if(ob.e){drawEnemy(ob.e,T);continue}if(ob.a){drawFusionAlly(ob.a,T);continue}const t=ob.t;if(t.zone){c.fillStyle='#ff713328';c.strokeStyle='#ff9860';c.lineWidth=1;c.beginPath();c.arc(t.zone.x,t.zone.y,t.zone.r,0,TAU);c.fill();c.stroke()}drawTower(t.i,t.x,t.y,t.lv,t.ang,1,T+t.x,t.fl,t.branch);
  if(t.lv===4){
   const f=Math.max(0,1-(t.fcd||0)/FUSION[t.i].cd);
   rrs(t.x-14,t.y+15,28,5,2,'#0c0a18');
   if(f>0)rrs(t.x-13,t.y+16,26*f,3,1,f>=1?'#91ffd3':TCOL[t.i])
  }
  if(t===sel){c.strokeStyle=GOLD;c.lineWidth=2;c.setLineDash([5,4]);c.lineDashOffset=-T*14;c.beginPath();c.roundRect(t.x-20,t.y-20,40,40,8);c.stroke();c.setLineDash([])}
  if(TW[t.i].id=='chn'&&t.ring!=null&&t.ring<1){const q=st(t);c.strokeStyle='rgba(190,110,255,'+(.6*(1-t.ring))+')';c.lineWidth=3;c.beginPath();c.arc(t.x,t.y,q.r*t.ring,0,TAU);c.stroke()}}

 /* Geschosse */
 for(const p of PR){if(p.k=='shell'){c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(lerp(p.x0,p.x1,p.t/p.T),lerp(p.y0,p.y1,p.t/p.T),5,2.5,0,0,TAU);c.fill();c.fillStyle='#ff7a2a';c.beginPath();c.arc(p.x,p.y,5,0,TAU);c.fill();c.fillStyle='#ffe08a';c.beginPath();c.arc(p.x,p.y,2.4,0,TAU);c.fill()}
  else if(p.k=='arrow'){c.save();c.translate(p.x,p.y);c.rotate(p.ang);c.fillStyle='#f4ead0';c.fillRect(-10,-1.3,15,2.6);c.fillStyle='#d83a22';c.beginPath();c.moveTo(9,0);c.lineTo(4,-3);c.lineTo(4,3);c.fill();c.restore()}
  else{c.fillStyle=p.k=='glob'?'#8ae04a':'#ff8a3a';c.beginPath();c.arc(p.x,p.y,p.k=='glob'?4.5:4,0,TAU);c.fill();c.fillStyle=p.k=='glob'?'#e4ffc0':'#fff0b0';c.beginPath();c.arc(p.x,p.y,1.8,0,TAU);c.fill()}}
 /* Effekte */
 for(const f of FX){const u=f.t/f.life;
  if(f.k=='ring'){const radius=lerp(f.r,f.R,u);c.globalAlpha=(1-u)*.25;c.strokeStyle=f.col;c.lineWidth=6;c.beginPath();c.arc(f.x,f.y,radius,0,TAU);c.stroke();c.globalAlpha=1-u;c.lineWidth=1.6;c.stroke()}
  else if(f.k==='shards'){
   c.globalAlpha=1-u;
   for(let j=0;j<5;j++){
    const a=f.ph+j*TAU/5,d=5+u*(j%2?14:22);
    gem(f.x+Math.cos(a)*d,f.y+Math.sin(a)*d-14*u+20*u*u,3.8*(1-u),f.col,'#fff3cf')
   }
  }
  else if(f.k=='boom'){c.globalAlpha=1-u;const g3=c.createRadialGradient(f.x,f.y,1,f.x,f.y,Math.max(2,f.R*(.4+.6*u)));g3.addColorStop(0,'#fff6c0');g3.addColorStop(.4,'#ff9a3a');g3.addColorStop(1,'rgba(200,40,10,0)');c.fillStyle=g3;c.beginPath();c.arc(f.x,f.y,f.R*(.4+.6*u),0,TAU);c.fill()}
  else if(f.k=='dot'){c.globalAlpha=(1-u)*.7;c.fillStyle=f.col;c.beginPath();c.arc(f.x,f.y,2.2*(1-u)+.5,0,TAU);c.fill()}
  else if(f.k=='bolt'){c.globalAlpha=1-u;c.strokeStyle='#e6ccff';c.lineWidth=3;c.lineJoin='round';c.beginPath();f.pts.forEach((q,i)=>{if(!i)c.moveTo(q[0],q[1]);else{const a=f.pts[i-1],n=4;for(let k=1;k<=n;k++){const tt=k/n;c.lineTo(lerp(a[0],q[0],tt)+(k<n?Math.sin(k*7+i+f.t*60)*5:0),lerp(a[1],q[1],tt)+(k<n?Math.cos(k*5+i)*5:0))}}});c.stroke();c.strokeStyle='#8a4bff';c.lineWidth=1.2;c.stroke()}
  c.globalAlpha=1}
 if(spell){const u=spell.t/spell.T,a=Math.min(1,(1-u)*2.5);c.globalAlpha=a*.5;const g4=c.createRadialGradient(spell.x,spell.y,5,spell.x,spell.y,spell.r);g4.addColorStop(0,'rgba(255,200,80,.8)');g4.addColorStop(.7,'rgba(255,80,20,.45)');g4.addColorStop(1,'rgba(255,60,20,0)');c.fillStyle=g4;c.beginPath();c.arc(spell.x,spell.y,spell.r,0,TAU);c.fill();c.globalAlpha=1}
 for(const f of TXT){const u=f.t/f.life;c.globalAlpha=Math.min(1,(1-u)*2.2);const y=f.y-u*(f.big?16:26);tx(f.s,f.x,y,f.big?24:f.sm?11:14,f.col,'800','center',1)}
 c.globalAlpha=1;tdWorld=false;c.restore();
 if(flash>0){c.fillStyle='rgba(255,40,30,'+flash*.5+')';c.fillRect(l.mx,l.my,MW*s,MH*s)}}

/* ---------- Zeichnen: Oberfläche ---------- */
const tdBgCache=new Map(),cover=typeof Image==='function'?new Image():null;
if(cover)cover.src='./previews/tdefense.webp';
function drawBg(l){
 const key=l.PW+'x'+l.PH;let bg=tdBgCache.get(key);
 if(!bg){bg=document.createElement('canvas');bg.width=l.PW;bg.height=l.PH;const o=bg.getContext('2d'),g=o.createLinearGradient(0,0,l.PW,l.PH);g.addColorStop(0,'#292827');g.addColorStop(.45,'#1a1d22');g.addColorStop(1,'#0d1016');o.fillStyle=g;o.fillRect(0,0,l.PW,l.PH);
 const glow=o.createRadialGradient(l.PW*.48,0,0,l.PW*.48,0,l.PW*.75);glow.addColorStop(0,'#a46b362b');glow.addColorStop(1,'#a46b3600');o.fillStyle=glow;o.fillRect(0,0,l.PW,l.PH);
 o.strokeStyle='#e3c18a0b';o.lineWidth=1;for(let x=-l.PH;x<l.PW;x+=32){o.beginPath();o.moveTo(x,0);o.lineTo(x+l.PH,l.PH);o.stroke()}
 const r=rng(509);for(let n=0;n<1500;n++){o.fillStyle=n%2?'#ffffff08':'#00000012';o.fillRect(r()*l.PW,r()*l.PH,1+r()*2,1)}
 tdBgCache.set(key,bg)}c.drawImage(bg,0,0);
}
function tdHeading(t,x,y,size){c.save();c.font='bold '+size+'px Georgia,serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=tdGrad(y-size,size,'#fff0c8','#bc8347');c.strokeStyle='#100c0b';c.lineWidth=3;c.strokeText(t,x,y);c.fillText(t,x,y);c.restore()}
function tdPanel(x,y,w,h,accent='#ae8a5c'){rrs(x,y,w,h,0,tdGrad(y,h,'#29253b','#0d0e1e'));c.fillStyle='#07090d';c.fillRect(x,y,w,1);c.fillStyle=accent;c.fillRect(x,y+1,w,1);c.fillStyle='#cbb08b20';c.fillRect(x+3,y+4,1,h-8);c.fillRect(x+w-4,y+4,1,h-8)}
function tdCorner(x,y,w,h,col){c.save();c.strokeStyle=col;c.lineWidth=1.3;for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){const xx=x+a*w,yy=y+b*h,dx=a?-1:1,dy=b?-1:1;c.beginPath();c.moveTo(xx+dx*8,yy);c.lineTo(xx,yy);c.lineTo(xx,yy+dy*8);c.stroke()}c.restore()}
function statsOf(i,lv,s=TW[i].lv[lv]){const id=TW[i].id,o=[];const num=v=>Number(v.toFixed(1));
 if(id=='alt')o.push(['Seelen / Sek.',s.g.toFixed(2)]);
 else{o.push(['Schaden',id=='chn'?num(s.d*TW[i].lv[Math.min(lv,3)].f/s.f)+' / Sek.':id=='mor'?num(s.d)+' (Fläche)':id=='blt'?num(s.d)+' ×'+s.c:String(num(s.d))]);
  if(id!='chn')o.push(['Tempo',(1/s.f).toFixed(1)+'/s']);o.push(['Reichweite',String(num(s.r))]);
  if(id=='mor')o.push(['Radius',String(s.s)]);if(id=='chn')o.push(['Verlangsamung',Math.round(s.sl*100)+'%']);if(id=='ptn')o.push(['Gift',num(s.p)+'/s · '+s.pt+'s']);if(id=='bal')o.push(['Besonderheit','Ignoriert Rüstung'])}
 return o}
let cachedPreview;
function nextWavePreview(){
 if(!cachedPreview||cachedPreview.lv!==CL||cachedPreview.endless!==endless||cachedPreview.w!==wave+1)
  cachedPreview={lv:CL,endless,w:wave+1,events:genWave(CL,wave+1)};
 return cachedPreview.events
}
function drawShop(px,py,pw,ph,por){
 tdPanel(px,py,pw,ph);tx('ARSENAL  /  TÜRME',px+pw/2,py+16,12,'#e6ccab','800','center');
 const cols=por?2:1,rows=Math.ceil(TW.length/cols),top=py+24,rh=Math.min(por?69:44,(ph-72)/rows),rw=(pw-12)/cols;
 TW.forEach((t,i)=>{const cx=px+6+(i%cols)*rw,cy=top+Math.floor(i/cols)*rh,can=gold>=t.cost,on=shop===i;
  const hover=ptrOK()&&inR({x:cx,y:cy,w:rw-4,h:rh-4},L.x,L.y);rrs(cx,cy,rw-4,rh-4,5,tdGrad(cy,rh,on?'#793a34':hover?'#443859':'#302e49',on?'#421d2f':'#16172a'),on?GOLD:hover?'#b39a73':'#57534e',on?1.8:1);rrs(cx+5,cy+4,por?44:36,rh-12,4,'#0c0b1c');tdGlow(cx+(por?28:24),cy+rh*.46,17,TCOL[i]);if(on)tdCorner(cx+3,cy+3,rw-10,rh-10,'#f9d496aa');c.fillStyle=TCOL[i];c.fillRect(cx+2,cy+5,2,rh-14);
  ui.push({x:cx,y:cy,w:rw-4,h:rh-4,fn:()=>{shop=on?-1:i;sel=null;fusing=false;spellMode=false;if(!on)say(t.n+' – '+t.d,3.4)}});
  drawTower(i,cx+(por?28:24),cy+(rh-4)/2+8,0,-1.57,por?1.13:.82,tm+i,0);
  const lx=cx+(por?56:48);tx(t.n,lx,cy+(por?24:20),por?15:12.5,'#ffe9d2','800','left',0,rw-(por?66:60));
  icoSoul(lx+6,cy+(por?43:31),5.5);tx(String(t.cost),lx+16,cy+(por?48:35.5),por?15:13,can?GOLD:'#ff6a5a','800','left');
  if(!por)tx(['Einzelziel','Rüstung','Fläche','Bremse','Kette','Gift','Ertrag'][i],lx+52,cy+35,10,TCOL[i],'700','left',0,50);
  if(por)tx(SHORT[i],lx,cy+61,11,'#d7c6ce','600','left',0,rw-lx+cx-33)
  tx(String(i+1),cx+rw-14,cy+13,10,'#a8877c','700','right');btn(cx+rw-31,cy+rh-25,23,18,'?',{col:'#443745',fs:12},()=>openGuide(i))});
 const preview=canNext()?nextWavePreview():[], types=[...new Set(preview.map(q=>q.ty))];const yy=py+ph-44;
 tx(canNext()?(isBossWave(CL,wave+1)?'BOSS':waveMod(wave+1).toUpperCase())+' · '+preview.length+' Gegner':'LETZTE WELLE LÄUFT',px+pw/2,yy,10,'#c4aaa0','800');
 const featured=types.filter(k=>UN[k].tip||k==='boss'),list=featured.length?featured:types;
 const names=list.slice(0,por?5:3).map(k=>UN[k].n);
 if(names.length<types.length)names.push('+'+(types.length-names.length)+' Arten');
 tx(names.join(' · ')||'Haltet durch',px+pw/2,yy+13,10,featured.length?'#92edff':'#fff1d9','700','center',0,pw-16);
 btn(px+8,yy+18,pw-16,23,'Waffen & Handbuch · I',{col:'#3c333f',fs:11},()=>openGuide())} 
function drawUpgrade(t,px,py,pw,ph,por){
 const T=TW[t.i],col=TCOL[t.i],s=st(t),F=FUSION[t.i],rk=runeAt(t.gx,t.gy);
 const bx=px+12,bw=pw-24,cx=px+pw/2,right=bx+bw,choice=t.lv===2;
 tdPanel(px,py,pw,ph,col);
 rrs(bx,py+8,bw,55,7,tdGrad(py,63,'#38334d','#151525'),col+'77');
 tdGlow(bx+25,py+32,23,col);drawTower(t.i,bx+25,py+47,t.lv,-1.57,t.lv===4?.82:.96,tm,0,t.branch);
 tx(T.n,bx+51,py+30,por?18:14,'#fff6e3','800','left',0,bw-81);
 btn(right-26,py+15,21,21,'?',{col:'#43374e',fs:13},()=>openGuide(t.i));
 const path=t.lv===4?'Fusion':t.branch==='master'?'Meister':t.branch?'Kraft':'';
 tx('Stufe '+(t.lv+1)+(path?' · '+path:''),bx+51,py+50,12,col,'800','left',0,bw-56);
 const aura=T.id!=='alt'&&hasAura(t);
 const bonus=[rk&&('Rune · '+RUNES[rk].n),aura&&'Aura +10 %'].filter(Boolean).join(' · ');
 tx(bonus||SHORT[t.i],cx,py+79,11,bonus?'#aff7ca':'#dfcfe6','700','center',0,bw);
 const rows=statsOf(t.i,t.lv,s),rh=por?21:23;
 const nextStats=branch=>statsOf(t.i,t.lv+1,st({...t,lv:t.lv+1,branch}));
 const next=t.lv<3?nextStats('power'):null,master=choice?nextStats('master'):null;
 const labelW=por?142:choice?57:74,cols=choice?3:next?2:1,cell=(bw-labelW)/cols;
 const head=py+99;
 tx('Werte',bx+3,head,11,'#aba5c4','700','left');
 const colors=['#fff5df',choice?'#ffbf74':'#9af0b5','#d8baff'];
 const headers=['Jetzt',choice?'Kraft':'Danach','Meister'];
 for(let j=0;j<cols;j++)tx(headers[j],right-4-(cols-1-j)*cell,head,11,colors[j],'800','right',0,cell-3);
 rows.forEach(([label,v],i)=>{
  const y=head+rh*(i+1);
  if(i%2===0)rrs(bx,y-rh+6,bw,rh,4,'#aaaaff0f');
  const short={'Gift':'Gift/s','Besonderheit':'Rüstung','Verlangsamung':'Bremse','Seelen / Sek.':'Seelen/s','Schaden':T.id==='chn'?'Schaden/s':'Schaden'};
  tx(short[label]||label,bx+3,y,por?13:11,'#dad2ed','650','left',0,labelW-5);
  if(label==='Besonderheit'){tx('ignoriert',right-4,y,12,'#fff0c8','700','right');return}
  const values=[v,next?.[i][1],master?.[i][1]];
  for(let j=0;j<cols;j++){
   let text=values[j].replace(' (Fläche)','').replace(' / Sek.','').replace(' ×','×');
   if(label==='Gift')text=text.split('/')[0];
   tx(text.replace('.',','),right-4-(cols-1-j)*cell,y,por?14:11.5,colors[j],'800','right',0,cell-4)
  }
 });
 const bh=por?39:38;let bottom=py+ph-10;
 const place=h=>{bottom-=h+5;return bottom+5};
 const full=tm-t.t0<6&&t.spent===costOf(t.i),back=full?t.spent:Math.floor(t.spent*.7);
 btn(bx,place(29),bw,29,(full?'Abreißen':'Verkaufen')+'  +'+back,{col:'#492636',tc:'#ffc4b7',fs:12},()=>sell(t));
 if(!['alt','chn'].includes(T.id))btn(bx,place(30),bw,30,'Ziel · '+TMODE[t.tg],{col:'#302940',fs:13},()=>{t.tg=(t.tg+1)%4});
 if(t.lv<3){
  const price=T.up[t.lv],y=place(bh);
  const buy=(x,w,n,branch,key,color)=>btn(x,y,w,bh,n,{col:color,sub:price+' · '+key,fs:14,dis:gold<price},()=>upgrade(t,branch));
  if(choice){
   const w=(bw-6)/2;
   buy(bx,w,'Kraft','power','U','#924120');buy(bx+w+6,w,'Meister','master','Q','#53338b');
   if(!por||rows.length<4){
    drawTower(t.i,bx+w/2,y-35,3,-1.57,.86,tm,0,'power');
    drawTower(t.i,right-w/2,y-35,3,-1.57,.86,tm,0,'master')
   }
   const note=['Trefferstärke oder Tempo','Trefferstärke oder Tempo','Meister erhöht den Radius','Beide laden Feuer schneller','Meister trifft zwei Ziele mehr','Giftstärke oder Tempo','Meister stärkt nahe Türme um 10 %'];
   tx(note[t.i],cx,y-10,11,'#dbcfe5','700','center',0,bw)
  }else{
   buy(bx,bw,'Verbessern','power','U','#98501e');
   tx('Nächste Stufe',cx,y-49,11,'#c7bfd8','700');
   drawTower(t.i,cx,y-16,t.lv+1,-1.57,.72,tm,0)
  }
 }else{
  const price=fusionCost(t),count=TS.filter(q=>fusionPartner(t,q)).length;
  if(t.lv===3){
   btn(bx,place(bh),bw,bh,fusing?'Abbrechen':'Fusion · Stufe 5',{col:'#654b83',sub:count+' Partner · '+price+' Seelen',fs:13,dis:!fusing&&(!count||gold<price)},()=>beginFusion(t))
  }else{
   const by=place(30);
   rrs(bx,by,bw,30,5,'#100e20',F.col+'70');
   const fraction=Math.min(1,Math.max(0,1-(t.fcd||0)/F.cd));
   if(fraction>0)rrs(bx+2,by+2,(bw-4)*fraction,26,4,F.col+'42');
   tx(t.fcd>0?'Bereit in '+Math.ceil(t.fcd)+' s':'Fähigkeit bereit',cx,by+20,13,'#fff2cd','800')
  }
  tx(F.n,cx,bottom-45,13,F.col,'800','center',0,bw);
  wrapGuide(F.desc,bx+3,bottom-29,bw-6,11,'#ece2f6',13)
 }
}

function drawHud(l){
 const tp=l.top,por=l.por;
 tdPanel(0,0,tp.w,tp.h);c.fillStyle='#b29566';c.fillRect(0,tp.h-2,tp.w,1);for(const [x,w] of (por?[[51,62],[120,78],[201,99]]:[[44,78],[133,102],[244,100]])){rrs(x,5,w,tp.h-12,5,'#0b0e13aa','#a48b642e');}
 const cy=tp.h/2+1,fs=por?15:16;
 icoHeart(por?66:62,cy-1,por?7:7.5);tx(String(lives),por?80:76,cy+5,fs+1,'#fff','800','left');
 icoSoul(por?132:150,cy-1,por?6.5:7);tx(String(Math.floor(gold)),por?144:164,cy+5,fs+1,GOLD,'800','left');
 tx('Welle '+(endless?wave+'/∞':Math.min(wave,CL.waves)+'/'+CL.waves),por?250:292,cy+5,fs,'#ffe9d2','800','center');
 const nxt=canNext()?(wave==0?'Start in '+Math.ceil(timer)+'s':'Nächste: '+Math.ceil(timer)+'s · '+(E.length+spawnQ.length)):(E.length+spawnQ.length)+' Gegner übrig';
 tx(nxt,por?364:480,cy+5,por?12.5:13.5,!canNext()?'#ff9a8a':'#c98a7a','700','center');
 const clock=Math.floor(stTime/60)+':'+String(Math.floor(stTime%60)).padStart(2,'0');tx(clock,por?468:788,cy+5,por?11:14,'#e1c8a7','800','right');if(!por)tx(endless?'∞ · '+CL.n:CL.n,720,cy+5,12,'#8f6a60','700','right');
 /* Steuerleiste */
 const ct=l.ctl;tdPanel(ct.x,ct.y,ct.w,ct.h);
 const bh=por?38:32,by=ct.y+(ct.h-bh)/2+(por?0:1),can=!res&&!paused&&canNext()&&(wave===0||timer<=8),bonus=earlyBonus(timer);
 const row=por?[[8,152],[166,70],[244,70],[322,150]]:[[10,190],[210,84],[304,84],[398,230]];
 btn(row[0][0],by,row[0][1],bh,wave==0?'Welle starten':'Nächste Welle',{col:'#8a2a1a',dis:!can,sub:can&&bonus>0?'+'+bonus+' Seelen Bonus':!can&&canNext()&&!paused?'Bereit in '+Math.max(0,Math.ceil(timer-8))+'s':null,fs:por?13:14},()=>startWave(true));
 btn(row[1][0],by,row[1][1],bh,'Tempo ×'+speed,{col:'#3a2a4a',fs:14,on:speed>1},()=>{speed=speed%3+1});
 btn(row[2][0],by,row[2][1],bh,paused?'▶ Weiter':'❚❚ Pause',{col:'#2a3040',fs:13,on:paused},()=>{paused=!paused});
 const sp=row[3],rdy=mana>=100;btn(sp[0],by,sp[1],bh,'Höllenfeuer',{col:rdy?'#c0401a':'#3a1a1a',on:spellMode||rdy,fs:14,tc:rdy?'#fff':'#b89a90'},toggleSpell);
 c.fillStyle='rgba(0,0,0,.5)';c.fillRect(sp[0]+10,by+bh-8,sp[1]-20,4);c.fillStyle=rdy?'#ffd166':'#ff7a3a';c.fillRect(sp[0]+10,by+bh-8,(sp[1]-20)*Math.min(1,mana/100),4);
}
function drawToast(l){if(msgT<=0||!msg)return;const w=Math.min(MW*l.cs/CS-16,Math.max(160,msg.length*8.2+30)),x=l.mx+Math.min(l.PW,MW*l.cs/CS)/2-w/2,y=l.my+MH*l.cs/CS-40,a=Math.min(1,msgT*3);c.globalAlpha=a;rrs(x,y,w,28,14,'#000d','#ffffff33',1);tx(msg,x+w/2,y+19,13,'#fff','700','center',0,w-18);c.globalAlpha=1}

const WEAPON_INFO=[
 ['Schneller Einzelangriff','Feuerbälle treffen jeweils einen Gegner. Günstig und mit hoher Feuerrate.','Gut gegen: Knappen und Späher. Schwächer gegen Rüstung und große Gruppen.','Kraft: mehr Schaden. Meister: schneller und weiter, weniger Schaden je Treffer.'],
 ['Rüstungsbrechender Einzelangriff','Bolzen ignorieren gegnerische Rüstung. Hoher Schaden je Treffer, große Reichweite.','Gut gegen: Ritter, Rammböcke und Bosse. Schwächer gegen viele kleine Gegner.','Kraft: stärkere Bolzen. Meister: höhere Frequenz und Reichweite.'],
 ['Explosiver Flächenangriff','Lavageschosse landen zeitversetzt auf der vorausberechneten Position. Alle Gegner im Radius werden getroffen.','Gut gegen: Formationen und Engstellen. Schwächer gegen einzelne schnelle Gegner.','Kraft: stärkere Explosion. Meister: größerer Radius, mehr Tempo und Reichweite.'],
 ['Kontrolle und Flächenschaden','Verlangsamt alle Gegner in Reichweite und verursacht kleinen rüstungsunabhängigen Schaden.','Gut an Kurven und neben anderen Türmen. Engel und Bosse widerstehen der Verlangsamung teilweise.','Kraft: mehr Schaden. Meister: stärkere Verlangsamung, größere Reichweite. Beide: +50% passive Höllenfeuer-Laderate (nicht stapelbar).'],
 ['Springender Kettenangriff','Blitze springen auf nahe Gegner über. Jeder weitere Treffer verursacht 12% weniger Schaden als der vorherige.','Gut gegen: dicht stehende Gegner. Bei weit auseinanderstehenden Gegnern springen weniger Blitze.','Kraft: mehr Schaden. Meister: zwei zusätzliche Ziele, mehr Tempo und Reichweite.'],
 ['Anhaltender Giftschaden','Ein Treffer vergiftet den Gegner. Gift ignoriert Rüstung; erneute Treffer erneuern die Dauer, stapeln aber nicht den Schaden.','Gut gegen: langlebige, gepanzerte Gegner. Weniger wirksam, wenn Gegner schnell fallen.','Kraft: stärkeres Gift. Meister: schneller und weiter, schwächeres Gift je Sekunde.'],
 ['Wirtschaft und Unterstützung','Erzeugt fortlaufend Seelen, greift aber nicht an.','Gut auf freien Feldern abseits der Wege. Nicht zu früh zu viel in Wirtschaft investieren.','Kraft: höherer Ertrag. Meister: weniger Ertrag, +10% Schaden für nahe Türme; Auren stapeln nicht.']
];
function wrapGuide(str,x,y,w,size,col,lh=15){c.font='600 '+size+'px '+FONT;let line='';for(const word of str.split(' ')){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>w){tx(line,x,y,size,col,'600','left');y+=lh;line=word}else line=next}if(line){tx(line,x,y,size,col,'600','left');y+=lh}return y}
function drawGuide(l){ui=[];const w=Math.min(700,l.PW-24),h=l.por?720:452,x=(l.PW-w)/2,y=(l.PH-h)/2;
 c.fillStyle='#08060be8';c.fillRect(0,0,l.PW,l.PH);rrs(x,y,w,h,8,tdGrad(y,h,'#293041','#151b28'),'#a48a72',1.5);tx('FELDHANDBUCH',x+w/2,y+27,21,GOLD,'900');
 const tabw=(w-36)/3;
 ['Türme & Waffen','Gegner & Runen','Monster'].forEach((label,i)=>btn(x+12+i*(tabw+6),y+38,tabw,29,label,{col:['#59413d','#413a58','#234854'][i],on:guidePage===i},()=>{guidePage=i;guideWeapon=-1}));
 if(guidePage===2){
  const rh=l.por?96:54;
  Object.entries(UN).filter(([,u])=>u.tip).forEach(([ty,u],i)=>{
   const yy=y+76+i*rh,xx=x+76;
   rrs(x+12,yy,w-24,rh-5,6,tdGrad(yy,rh,'#28283d','#151926'),u.col+'55');
   drawEnemy({ty,u,x:x+42,y:yy+rh/2+6,iconOnly:true},tm);
   tx(u.n,xx,yy+19,14,u.col,'800','left');
   tx(u.hp+' Basis-LP · '+u.l+' Schaden',x+w-24,yy+19,11,'#ebd7b8','700','right');
   wrapGuide(u.tip,xx,yy+(l.por?46:37),w-105,l.por?13:12,'#ede7f3',17)
  })
 }else
 if(guidePage===0){if(guideWeapon>=0){const i=guideWeapon,T=TW[i],info=WEAPON_INFO[i],s=T.lv[0];let yy=y+92;drawTower(i,x+42,yy+30,0,-1.57,1.0,tm,0);tx(T.n,x+80,yy+9,20,'#fff0dd','900','left');tx(info[0]+' · '+T.cost+' Seelen',x+80,yy+29,13,TCOL[i],'700','left');yy+=58;
 for(const [j,str] of info.slice(1).entries()){tx(['FUNKTION','EINSATZ','SPEZIALISIERUNG'][j],x+20,yy,12,GOLD,'800','left');yy=wrapGuide(str,x+20,yy+18,w-40,13,'#e7d8ce',17)+13}
 tx('GRUNDWERTE · STUFE 1',x+20,yy,12,GOLD,'800','left');yy+=18;wrapGuide(statsOf(i,0,s).map(q=>q.join(': ')).join('   ·   '),x+20,yy,w-40,12,'#e7d8ce',16);
 if(l.por){
  for(let lv=0;lv<=4;lv++){
   const xx=x+w*(lv+.5)/5;
   drawTower(i,xx,y+h-136,lv,-1.57,1.42,tm,0,lv===3?'power':null);
   tx(lv===4?'Fusion':'Stufe '+(lv+1),xx,y+h-98,12,TCOL[i],'800')
  }
 }
 btn(x+12,y+h-78,w-24,29,'Alle Waffen anzeigen',{col:'#443745'},()=>guideWeapon=-1);
 }else{const rh=l.por?83:46;for(let i=0;i<TW.length;i++){const xx=x+12,yy=y+76+i*rh;rrs(xx,yy,w-24,rh-4,7,'#2c2630','#4e404d');drawTower(i,xx+26,yy+(rh-4)/2+9,0,-1.57,.65,tm,0);tx(TW[i].n,xx+50,yy+17,13,'#fff0dd','800','left');tx(TW[i].cost+' Seelen',x+w-28,yy+17,12,GOLD,'800','right');wrapGuide(l.por?WEAPON_INFO[i][1]:WEAPON_INFO[i][0]+' · '+TW[i].d,xx+50,yy+34,w-91,l.por?12:11,'#d5c5bf',14);ui.push({x:xx,y:yy,w:w-24,h:rh-4,fn:()=>guideWeapon=i})}}
 }else{const notes={knappe:'Standardgegner',spaeher:'Sehr schnell',ritter:'Hohe Rüstung',priester:'Heilt nahe Verbündete',engel:'Resistent gegen Verlangsamung',ramme:'Viele Leben · hoher Durchbruchschaden',schild:'Zusätzlicher Schutzschild',chor:'Nahen Verbündeten 22% Schadensschutz',aegis:'Starker Schild und schwere Rüstung',phantom:'Sehr schnell · geringe Verlangsamung',herald:'Verstärkte Heilung und Schutz-Aura',boss:'Neue Kräfte bei 65% und 32% Leben'};
 const cols=l.por?1:2,rh=l.por?40:36,cw=(w-24)/cols;const regular=Object.keys(UN).filter(k=>!UN[k].tip);regular.forEach((k,i)=>{const xx=x+12+i%cols*cw,yy=y+76+Math.floor(i/cols)*rh;rrs(xx,yy,cw-5,rh-4,6,'#2c2630');drawEnemy({ty:k,u:{...UN[k],r:Math.min(l.por?8:7.25,UN[k].r)},x:xx+26,y:yy+rh-10,hp:100,mx:100,ph:0,ang:0,iconOnly:true},tm);tx(UN[k].n,xx+49,yy+16,12,'#fff0dd','800','left');tx(notes[k],xx+49,yy+30,10,'#c8b7b3','600','left',0,cw-56)});
 let yy=y+76+Math.ceil(regular.length/cols)*rh+14;tx('RUNENFELDER',x+16,yy,12,GOLD,'800','left');yy+=18;Object.values(RUNES).forEach((r,i)=>{const xx=l.por?x+16:x+16+i*(w-32)/3;const y2=l.por?yy+i*16:yy;tx(r.n+' · '+r.desc,xx,y2,11,r.col,'700','left')});yy+=l.por?60:25;tx('Elite: +22% LP · Ansturm: +15% Tempo · Formation: dichter.',x+16,yy,11,'#d0b7e9','600','left',0,w-32);tx('Wellen starten automatisch; bis zu 8 Sekunden früher möglich.',x+16,yy+18,11,'#e1d1c5','600','left',0,w-32)}
 btn(x+12,y+h-40,w-24,30,'Zurück zum Spiel',{col:'#6b465c'},()=>guide=false)}
function drawResult(l){
 ui=[];
 const w=Math.min(l.PW-30,380),h=270,x=(l.PW-w)/2,y=(l.PH-h)/2,u=Math.min(1,res.t*2.5);c.globalAlpha=u;c.fillStyle='rgba(8,2,4,.72)';c.fillRect(0,0,l.PW,l.PH);
 rrs(x,y,w,h,8,tdGrad(y,h,'#2d3342','#151a27'),res.win?GOLD:'#ff4a3a',2);
 tx(endless?(res.newRecord?'Neuer Endlosrekord!':'Endlosrunde beendet'):res.win?'Sieg!':'Das Höllenherz ist gefallen',x+w/2,y+44,res.win?32:24,res.win?GOLD:'#ff6a5a','800','center',1);
 if(res.win)for(let k=0;k<3;k++){const px=x+w/2+(k-1)*44,py=y+86;c.fillStyle=k<res.sc?GOLD:'#54415a';c.strokeStyle='#5a3a08';c.lineWidth=2;c.beginPath();for(let q=0;q<10;q++){const a=-1.57+q*Math.PI/5,r=q%2?8:18;c.lineTo(px+Math.cos(a)*r,py+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
 else if(endless){tx(completedWaves+' Wellen geschafft · Welle '+wave+' erreicht',x+w/2,y+84,15,'#e1c8a7','800','center');tx('Bestleistung: '+endlessBest(lvI)+' Wellen',x+w/2,y+103,12,GOLD,'700','center')}
 else tx('Welle '+wave+' von '+CL.waves+' erreicht',x+w/2,y+84,15,'#c98a7a','700','center');
 const mm=Math.floor(stTime/60),ss=Math.floor(stTime%60);
 tx(CL.n+' · '+mm+':'+String(ss).padStart(2,'0')+' Min. · '+kills+' Besiegte · '+lives+'/'+maxLives+' Leben',x+w/2,y+124,12.5,'#ffe9d2','700','center');
 const bw=w-40,bh=38;let by=y+146;
 if(res.win&&lvI<LEVELS.length-1){btn(x+20,by,bw,bh,'Nächstes Level',{col:'#a8541a'},()=>startLevel(lvI+1));by+=bh+8}
 else if(res.win){tx('Alle Level geschafft – du bist der Höllenfürst!',x+w/2,by+20,14,GOLD,'800','center');by+=bh+8}
 btn(x+20,by,(bw-8)/2,bh-4,'Nochmal',{col:'#3a2a4a'},()=>startLevel(lvI,endless));btn(x+20+(bw-8)/2+8,by,(bw-8)/2,bh-4,'Levelwahl',{col:'#2a3040'},()=>{selectPage=Math.floor(lvI/5);scene='select'});
 c.globalAlpha=1}

function drawSelect(l){
 drawBg(l);const por=l.por,W2=l.PW;
 if(cover?.naturalWidth){
  const w=Math.max(W2,l.PH*5/3);
  c.drawImage(cover,(W2-w)/2,0,w,w*.6);
  const veil=c.createLinearGradient(0,0,0,l.PH);
  veil.addColorStop(0,'#09051b90');veil.addColorStop(.24,'#100923c4');veil.addColorStop(.7,'#120b22a0');veil.addColorStop(1,'#0c0819ee');
  c.fillStyle=veil;c.fillRect(0,0,W2,l.PH)
 }
 tdHeading('HÖLLENWACHT',W2/2,por?69:58,por?37:41);tx('Verteidige das Höllenherz gegen die Heerscharen des Lichts',W2/2,por?90:82,por?12.5:14,'#fff0d2','600','center',1);line([[W2*.12,96],[W2*.88,96]],'#a88a594a',1);gem(W2/2,96,3,GOLD,'#fff0c9');
 btn(por?W2/2-110:W2-188,por?6:14,por?220:176,34,selectEndless?'∞ Endlos · zur Kampagne':'∞ Zum Endlosmodus',{col:selectEndless?'#795125':'#443745',on:selectEndless,fs:13},()=>{selectEndless=!selectEndless});
 const pr=prog();if(selectPage<0)selectPage=Math.min(Math.ceil(LEVELS.length/5)-1,Math.floor(pr/5));const offset=selectPage*5,shown=LEVELS.slice(offset,offset+5),n=shown.length;
 // Limit large 2x canvas caches to the visible page and current map.
 for(const Lv of LEVELS)if(Lv!==CL&&!shown.includes(Lv)){delete Lv._m;delete Lv._25;}
 shown.forEach((Lv,j)=>{const i=offset+j,lock=!selectEndless&&i>pr;let x,y,w,h;
  if(por){w=W2-36;h=108;x=18;y=108+j*(h+8)}else{w=148;h=281;x=(W2-(n*w+(n-1)*10))/2+j*(w+10);y=105}
  const hover=!lock&&ptrOK()&&inR({x,y,w,h},L.x,L.y);rrs(x,y+3,w,h,8,'#080a0eaa');rrs(x,y,w,h,7,tdGrad(y,h,lock?'#222034':hover?'#594067':Lv.th.g1,'#0b0c1a'),lock?'#55504a':hover?'#ffe5b1':Lv.th.glow,hover?2:1.2);tdCorner(x+4,y+4,w-8,h-8,lock?'#a99a7935':Lv.th.glow+'95');
  const pw=por?132:w-16,ph=por?86:95,px=x+8,py=y+8;rrs(px,py,pw,ph,8,Lv.th.g1);
  if(!Lv._m)buildMap(Lv);c.save();c.beginPath();c.roundRect(px,py,pw,ph,8);c.clip();c.fillStyle='#111521';c.fillRect(px,py,pw,ph);const fit=Math.min(pw/(MW*tdA),ph/(MH*tdD));c.translate(px+(pw-MW*fit)/2,py+(ph-MH*fit)/2);c.scale(fit,fit);c.transform(tdA,0,tdB,tdD,tdX,tdY);c.drawImage(tdTerrain(Lv),0,0,MW,MH);const prevCL=CL;CL=Lv;tdWorld=true;for(const [gx,gy,k] of Lv.decor.filter(([gx,gy,k])=>!['lava','lotus','water'].includes(k)&&Lv._m.grid[gy*GW+gx]===2).sort((a,b)=>a[1]-b[1]))tdDecor(gx*40+20,gy*40+20,k);tdWorld=false;CL=prevCL;c.restore();
  rrs(px,py,pw,ph,8,null,lock?'#766d5d55':Lv.th.glow+'80',1);const tx0=por?px+pw+14:x+w/2,al=por?'left':'center',ty=por?y+30:y+ph+30;
  tx((i+1)+'. '+Lv.n,tx0,ty,por?18:14,lock?'#d7c6de':'#fff0dc','800',al,0,por?W2-tx0-24:w-16);
  if(!lock){
   if(por)tx(Lv.sub,tx0,ty+20,12.5,'#e2cad8','600',al,0,W2-tx0-32);
   else{
    const words=Lv.sub.split(' ');let split=1;
    for(let k=2;k<words.length;k++)if(Math.abs(words.slice(0,k).join(' ').length-Lv.sub.length/2)<Math.abs(words.slice(0,split).join(' ').length-Lv.sub.length/2))split=k;
    const lines=Lv.sub.length<21?[Lv.sub]:[words.slice(0,split).join(' '),words.slice(split).join(' ')];
    lines.forEach((v,k)=>tx(v,tx0,ty+(lines.length===1?23:16+k*13),11,'#deccde','600',al,0,w-16));
    line([[x+16,ty+57],[x+w-16,ty+57]],Lv.th.glow+'55')
   }
  tx(selectEndless?'∞ Wellen · Boss alle 10':Lv.waves+' Wellen · 10–15 Min.',tx0,ty+(por?40:47),por?12:11,'#e5d4ba','700',al,0,por?W2-tx0-28:w-12);if(!por){tx(selectEndless?'BOSS ALLE 10 WELLEN':'BOSS',tx0,ty+71,10,'#dbc3da','800');tx(Lv.boss,tx0,ty+87,12,'#e8d8bc','800','center',0,w-12);tx(Lv.trait,tx0,ty+103,10,Lv.th.glow,'700','center',0,w-12)}}
  const s0=stars(i);if(selectEndless){tx('Rekord: '+endlessBest(i)+' Wellen',por?tx0:x+w/2,por?y+h-12:y+h-21,por?12:11,GOLD,'800',por?'left':'center',0,por?W2-tx0-20:w-12)}else for(let k=0;k<3;k++){const sx=por?tx0+10+k*22:x+w/2-22+k*22,sy=por?y+h-18:y+h-24;c.fillStyle=k<s0?GOLD:'#3a2a2a';c.beginPath();for(let q=0;q<10;q++){const a=-1.57+q*Math.PI/5,r=q%2?4:9;c.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r)}c.closePath();c.fill()}
  if(lock){c.fillStyle='rgba(8,2,16,.33)';c.beginPath();c.roundRect(x,y,w,h,14);c.fill();const ly=por?y+h-30:y+h-62;tx('Gesperrt',por?x+w-70:x+w/2,ly,15,'#ffe7ca','800','center');tx('Level '+i+' abschließen',por?x+w-70:x+w/2,ly+17,11,'#d7bec1','600','center',0,por?120:w-12)}
  else ui.push({x,y,w,h,fn:()=>startLevel(i,selectEndless)})});
 const navY=por?700:400,pages=Math.ceil(LEVELS.length/5);btn(W2/2-170,navY,115,34,'‹ Zurück',{col:'#443745',dis:selectPage===0},()=>selectPage=Math.max(0,selectPage-1));tx((selectPage+1)+'/'+pages,W2/2,navY+12,14,GOLD,'800');tx(LEVELS.length+' Karten',W2/2,navY+27,10,'#c98a7a','700');btn(W2/2+55,navY,115,34,'Weiter ›',{col:'#443745',dis:selectPage===pages-1},()=>selectPage=Math.min(pages-1,selectPage+1));
 tx('Schwierigkeit: '+['Einfach','Normal','Schwer','Adaptiv'][S.d]+' · im Menü änderbar',W2/2,l.PH-(por?22:20),12,'#e1cfc7','700','center',1)}

function draw(){
 const l=lay();ui=[];
 if(thumb){drawBg(l);if(mapImg)drawWorld(l);return}
 if(scene=='select'){drawSelect(l);return}
 drawBg(l);drawWorld(l);drawHud(l);
 const pn=l.pan;
 if(sel&&TS.includes(sel))drawUpgrade(sel,pn.x,pn.y,pn.w,pn.h,l.por);else{if(sel)sel=null;drawShop(pn.x,pn.y,pn.w,pn.h,l.por)}
 drawToast(l);
 if(spellMode)tx('Ziel für das Höllenfeuer wählen',l.mx+MW*l.cs/CS/2,l.my+22,15,'#ffb07a','800','center',1);
 if(paused&&!res){c.fillStyle='rgba(8,2,4,.6)';c.fillRect(l.mx,l.my,MW*l.cs/CS,MH*l.cs/CS);tx('PAUSE',l.mx+MW*l.cs/CS/2,l.my+MH*l.cs/CS/2,40,'#fff','900','center',1)}
 if(guide&&!res)drawGuide(l);if(res)drawResult(l)}

/* Höllenwacht — oblique orthographic 2.5D renderer */
let tdWorld=false;
const tdA=.92,tdB=0,tdD=.82,tdX=32,tdY=64;
function tdPoint(l,x,y){const s=l.cs/CS;return [( (x-l.mx)/s-tdX-tdB*((y-l.my)/s-tdY)/tdD)/tdA,((y-l.my)/s-tdY)/tdD]}
function tdUpright(){if(tdWorld)c.transform(1/tdA,0,-tdB/(tdA*tdD),1/tdD,0,0)}
function tdGrad(y,h,a,b){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function tdPoly(p,f,e='#14141c',w=.65){shape(p,f,e,w)}
function tdGlow(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'ac');g.addColorStop(.35,col+'45');g.addColorStop(1,col+'00');oval(x,y,r,r,g)}
function tdShadow(r=18){oval(6,5,r+4,r*.48,'#03040a33');oval(3,3,r+1,r*.37,'#03040a55');oval(0,1,r*.78,r*.27,'#03040a99')}
function tdBlock(x,y,w,d,h,top='#777781',front='#42414e',right='#292a35'){const a=x-w/2,b=x+w/2,q=d*.28;tdPoly([[a,y],[b,y],[b+q,y-q],[b+q,y-q-h],[b,y-h],[a,y-h]],right);tdPoly([[a,y],[b,y],[b,y-h],[a,y-h]],tdGrad(y-h,h,front,'#22232d'));tdPoly([[a,y-h],[b,y-h],[b+q,y-h-q],[a+q,y-h-q]],top);line([[a+1,y-h+1],[b-1,y-h+1]],'#ffffff30',.8)}
function tdCrystal(x,y,r,h,col){tdGlow(x,y-h*.5,r*2,col);tdPoly([[x-r,y-h*.35],[x-r*.6,y-h*.8],[x,y-h],[x+r*.7,y-h*.75],[x+r,y-h*.35],[x,y]],col);tdPoly([[x-r,y-h*.35],[x-r*.6,y-h*.8],[x,y-h],[x,y]],'#effaff85',null);tdPoly([[x,y-h],[x+r*.7,y-h*.75],[x+r,y-h*.35],[x,y]],'#16243c65',null);line([[x-r*.6,y-h*.8],[x,y-h],[x+r*.7,y-h*.75]],'#ffffffb0',.8)}
function tdColumn(x,y,r,h,col){oval(x,y,r,r*.36,'#1b1b25','#090a0f');rrs(x-r,y-h,r*2,h,1,tdGrad(y-h,h,'#716c79','#2a2934'),'#15141b');const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,'#b5b0b955');g.addColorStop(.45,'#ffffff13');g.addColorStop(1,'#00000077');rrs(x-r,y-h,r*2,h,1,g);oval(x,y-h,r,r*.38,col,'#16151d')}
function tdFlame(x,y,s,t,col='#ff9b46'){tdGlow(x,y-s*.5,s*1.8,col);const a=Math.sin(t*8+x)*s*.15;tdPoly([[x-s*.52,y],[x-s*.45,y-s*.65],[x+a,y-s*1.5],[x+s*.15,y-s*.65],[x+s*.52,y-s*.45],[x+s*.42,y]],col,null);tdPoly([[x-s*.24,y],[x+a*.5,y-s*.8],[x+s*.24,y]],'#fff0b6',null)}
function tdTerrain(Lv){if(Lv._25)return Lv._25;const oc=document.createElement('canvas');oc.width=MW*2;oc.height=MH*2;const o=oc.getContext('2d');o.scale(2,2);const r=rng(Lv.seed*919),th=Lv.th,mi=LEVELS.indexOf(Lv);const pal=Lv.palette||[['#30292c','#50403b','#8e7560'],['#2e252b','#473038','#a17b5a'],['#292a38','#454353','#8e8796'],['#183332','#304a45','#80978a'],['#302536','#4f3544','#a17b80'],['#263746','#405664','#a6bfcd'],['#27243e','#433959','#9d89b9'],['#37302a','#55483d','#b39b7c']][mi];
 o.fillStyle=pal[0];o.fillRect(0,0,MW,MH);const detail=rng(Lv.seed*141+17);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const X=x*CS,Y=y*CS,k=Lv._m.grid[y*GW+x];o.fillStyle=pal[1];o.globalAlpha=.36+.10*Math.sin(x*.53+y*.37)+r()*.14;o.fillRect(X,Y,40,40);o.globalAlpha=1;
 if(!Lv.biome&&(mi===2||mi===4||r()>.84)&&(k===0||k===2)){o.strokeStyle='#10111b77';o.lineWidth=1;for(let z=0;z<2;z++){const yy=Y+z*20;o.strokeRect(X+.5,yy+.5,39,19);o.beginPath();o.moveTo(X+(z%2?12:27),yy);o.lineTo(X+(z%2?12:27),yy+20);o.stroke();o.strokeStyle='#ffffff12';o.beginPath();o.moveTo(X+2,yy+2);o.lineTo(X+38,yy+2);o.stroke();o.strokeStyle='#10111b77'}}
 if(Lv.biome&&k!==1){
 if(['forest','fungal','reef','snow','volcano','void','city','temple'].includes(Lv.biome)){
 const b=Lv.biome;
 if(b==='forest'||b==='fungal'){for(let j=0;j<6;j++){const xx=X+4+r()*32,yy=Y+5+r()*30;o.strokeStyle=b==='forest'?'#9eb46b69':'#b58ec04d';o.lineWidth=1.1;o.beginPath();o.moveTo(xx,yy);o.quadraticCurveTo(xx-5,yy-3,xx-3,yy-8);o.moveTo(xx,yy);o.lineTo(xx+4,yy-6);o.stroke();if(b==='fungal'){o.fillStyle='#edb3dc54';o.beginPath();o.arc(xx,yy,1.5+r()*2,0,TAU);o.fill()}}}
 else if(b==='reef'||b==='snow'){for(let j=0;j<4;j++){const xx=X+5+r()*30,yy=Y+5+r()*30;o.strokeStyle=b==='reef'?'#9ce6dd50':'#f6ffff99';o.lineWidth=1.3;o.beginPath();o.moveTo(xx-5,yy);o.quadraticCurveTo(xx,yy-5,xx+5,yy);o.stroke();if(b==='snow'){o.fillStyle='#e7f6f7aa';o.fillRect(xx-1,yy-1,2,2)}}}
 else if(b==='volcano'||b==='void'){o.strokeStyle=b==='volcano'?'#f278465e':'#8fc5f957';o.lineWidth=1.3;o.beginPath();o.moveTo(X,Y+9);o.lineTo(X+13,Y+17);o.lineTo(X+23,Y+12);o.lineTo(X+30,Y+30);o.lineTo(X+40,Y+34);o.stroke();if(b==='void')for(let j=0;j<4;j++){o.fillStyle='#d3eeff80';o.fillRect(X+3+r()*34,Y+3+r()*34,1.6,1.6)}}
 else{o.strokeStyle=b==='city'?'#242c3455':'#6d4d3955';o.lineWidth=1;o.strokeRect(X+1,Y+1,38,38);for(let j=1;j<3;j++){o.beginPath();o.moveTo(X,Y+j*13);o.lineTo(X+40,Y+j*13);o.moveTo(X+10+j*6,Y+(j-1)*13);o.lineTo(X+10+j*6,Y+j*13);o.stroke()}if(b==='temple'&&(x+y)%3===0){o.strokeStyle='#fff0bb66';o.beginPath();o.arc(X+20,Y+20,10,0,TAU);o.stroke()}}
 }
 if(Lv.biome==='jade'){for(let j=0;j<5;j++){const xx=X+4+r()*32,yy=Y+6+r()*30;o.strokeStyle='#c2df9d55';o.lineWidth=.9;o.beginPath();o.moveTo(xx,yy);o.quadraticCurveTo(xx-5,yy-5,xx-2,yy-10);o.moveTo(xx,yy);o.quadraticCurveTo(xx+5,yy-5,xx+5,yy-9);o.stroke()}}
 if(Lv.biome==='sand'){for(let j=0;j<3;j++){const yy=Y+8+j*12;o.strokeStyle=j%2?'#ffebbd66':'#7b58374d';o.lineWidth=1.2;o.beginPath();o.moveTo(X,yy+Math.sin(x)*3);o.bezierCurveTo(X+12,yy-5,X+26,yy+6,X+40,yy+Math.sin(x+1)*3);o.stroke()}}
 if(Lv.biome==='harbor'||Lv.biome==='clock'){o.strokeStyle=Lv.biome==='clock'?'#1f292ddd':'#9dc4ce44';o.lineWidth=1;o.strokeRect(X+2,Y+2,36,36);o.strokeRect(X+5,Y+5,30,30);for(const dx of [7,33])for(const dy of [7,33]){o.fillStyle=Lv.biome==='clock'?'#d5b17b':'#ced8d166';o.beginPath();o.arc(X+dx,Y+dy,1.5,0,TAU);o.fill()}if(Lv.biome==='clock'&&(x+y)%3===0){o.strokeStyle='#be956955';o.beginPath();o.arc(X+20,Y+20,10,0,TAU);o.stroke()}}
 }
 for(let j=0;j<10;j++){const xx=X+r()*40,yy=Y+r()*40;o.fillStyle=j%2?'#ffffff0b':'#00000024';o.fillRect(xx,yy,1+r()*5,1+r()*2)}
 if(k===0){o.strokeStyle='#d9c9b21e';o.lineWidth=.75;o.strokeRect(X+.5,Y+.5,39,39);for(let j=0;j<3;j++){const a=X+5+r()*30,b=Y+5+r()*30;o.fillStyle='#11101944';o.beginPath();o.ellipse(a,b,2+r()*2,1+r(),0,0,TAU);o.fill();o.fillStyle='#d8c7b02b';o.fillRect(a-1,b-1,2,1)}}}
 // Continuous material variation, baked once per map.
 for(let j=0;j<175;j++){const x=detail()*MW,y=detail()*MH,rr=12+detail()*58,g=o.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,j%3?pal[1]+'55':'#07091044');g.addColorStop(1,'#00000000');o.fillStyle=g;o.fillRect(x-rr,y-rr,rr*2,rr*2)}
 for(let j=0;j<2800;j++){const x=detail()*MW,y=detail()*MH;if(Lv._m.grid[Math.floor(y/CS)*GW+Math.floor(x/CS)]!==0)continue;const w=1+detail()*4;o.fillStyle=j%3?'#0000002a':'#fff3d42a';o.fillRect(x,y,w,.7+detail()*1.5)}
 const stroke=(w,col)=>{o.strokeStyle=col;o.lineWidth=w;o.lineJoin='round';o.lineCap='round';for(const pa of Lv._m.P){o.beginPath();pa.pts.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.stroke()}};
 stroke(53,'#080a1144');stroke(46,'#100f1c');stroke(41,th.glow);stroke(39,'#302638');
 stroke(36,pal[2]);stroke(32,th.path);
 // Reset the wide road brush before engraving individual stones.
 o.lineWidth=.85;
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(Lv._m.grid[y*GW+x]===1){const X=x*40,Y=y*40;if(Lv.biome==='harbor'){for(let j=0;j<5;j++){o.fillStyle=j%2?'#76523755':'#f8d2a03a';o.fillRect(X+3,Y+3+j*7,34,5);o.strokeStyle='#422b265f';o.strokeRect(X+3,Y+3+j*7,34,5)}continue}
 if(Lv.biome==='clock'){o.strokeStyle='#4b4c4599';o.lineWidth=2;o.strokeRect(X+4,Y+4,32,32);o.strokeStyle='#eed3a055';o.strokeRect(X+7,Y+7,26,26);o.fillStyle='#fff0c166';o.fillRect(X+18,Y+18,4,4);continue}
 for(let j=0;j<3;j++){
  const split=10+detail()*11,yy=Y+4+j*11;
  for(const [xx,w] of [[X+4,split],[X+5+split,31-split]]){
   o.fillStyle=detail()>.5?'#24183230':'#ffedde20';o.beginPath();o.roundRect(xx,yy,w,10,2);o.fill();
   o.strokeStyle='#211e2866';o.stroke();o.fillStyle='#fff4c93d';o.fillRect(xx+2,yy+1,w-4,1)
  }
 }}
 for(const [x,y,k]of Lv.decor)if(['lava','lotus','water'].includes(k)&&Lv._m.grid[y*GW+x]===2){const X=x*40,Y=y*40,g=o.createRadialGradient(X+17,Y+15,2,X+20,Y+20,30);g.addColorStop(0,th.pool);g.addColorStop(.55,th.pool+'aa');g.addColorStop(1,'#10131d');o.fillStyle='#10131d';o.fillRect(X,Y,40,40);o.fillStyle=g;o.fillRect(X+2,Y+2,36,36);o.strokeStyle=th.glow+'b0';o.lineWidth=.8;for(let j=0;j<4;j++){const yy=Y+5+j*9;o.beginPath();o.moveTo(X+2,yy);o.lineTo(X+10,yy-2);o.lineTo(X+19,yy+2);o.lineTo(X+35,yy-1);o.stroke()}
 if(k==='lotus'){for(let j=0;j<3;j++){const xx=X+9+j*10,yy=Y+12+((j*13+x*5+y)%17);o.fillStyle='#4d8053';o.beginPath();o.arc(xx,yy,5,0,TAU);o.fill();o.fillStyle='#a5d19c';o.beginPath();o.arc(xx-1,yy-1,3,0,TAU);o.fill();if(j===1){o.fillStyle='#f6d2e7';for(let n=0;n<5;n++){const a=n*TAU/5;o.beginPath();o.ellipse(xx+Math.cos(a)*3,yy+Math.sin(a)*3,3,1.7,a,0,TAU);o.fill()}o.fillStyle='#ffdb83';o.fillRect(xx-1,yy-1,2,2)}}}
 }
 for(const [x,y,k]of Lv.runes){const X=x*40+20,Y=y*40+20,col=RUNES[k].col;o.fillStyle='#171925';o.strokeStyle=col;o.lineWidth=1.5;o.beginPath();o.roundRect(X-17,Y-17,34,34,5);o.fill();o.stroke();o.save();o.translate(X,Y);o.rotate(Math.PI/4);o.strokeRect(-9,-9,18,18);o.strokeRect(-5,-5,10,10);o.restore()}
 // Theme-specific weathering, engraved stones, moss and volcanic cracks.
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){if(Lv._m.grid[y*GW+x]!==0||Lv.runes.some(q=>q[0]===x&&q[1]===y))continue;const X=x*40,Y=y*40;
 if(mi===3){for(let j=0;j<7;j++){const a=X+3+r()*32,b=Y+4+r()*31;o.strokeStyle=j%2?'#8dc5a34a':'#162f2caa';o.lineWidth=.9;o.beginPath();o.moveTo(a,b);o.lineTo(a-2,b-4-r()*4);o.moveTo(a,b);o.lineTo(a+3,b-5);o.stroke()}}
 else if(mi===2||mi===4){if((x+y)%4===0){o.strokeStyle=th.glow+'36';o.beginPath();o.arc(X+20,Y+20,11,0,TAU);o.stroke();o.beginPath();o.moveTo(X+20,Y+7);o.lineTo(X+33,Y+20);o.lineTo(X+20,Y+33);o.lineTo(X+7,Y+20);o.closePath();o.stroke()}}
 else if(!Lv.biome&&r()>.68){o.strokeStyle='#15121e75';o.lineWidth=1.8;o.beginPath();o.moveTo(X+2,Y+9);o.lineTo(X+13,Y+15);o.lineTo(X+17,Y+11);o.lineTo(X+26,Y+27);o.lineTo(X+37,Y+32);o.stroke();o.strokeStyle=th.glow+'3c';o.lineWidth=.75;o.stroke()}}
 // Directional soft lighting is baked into the terrain, not simulated each frame.
 for(const [x,y,k]of Lv.decor){if(!['lava','brazier','crystal','lotus','water','beacon','coil'].includes(k))continue;const X=x*40+20,Y=y*40+20,R=k==='lava'?84:72,g=o.createRadialGradient(X,Y,2,X,Y,R);g.addColorStop(0,th.glow+'68');g.addColorStop(1,th.glow+'00');o.fillStyle=g;o.fillRect(X-R,Y-R,R*2,R*2)}
 for(let i=0;i<1000;i++){o.fillStyle=i%3?'#00000015':'#fff3d014';o.fillRect(r()*MW,r()*MH,1+r()*2,1+r()*2)}
 const light=o.createLinearGradient(0,0,MW,MH);light.addColorStop(0,'#ffe9b219');light.addColorStop(.45,'#ffffff00');light.addColorStop(1,'#06091135');o.fillStyle=light;o.fillRect(0,0,MW,MH);
 const vignette=o.createRadialGradient(MW*.5,MH*.5,MH*.25,MW*.5,MH*.5,MW*.64);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#06080d50');o.fillStyle=vignette;o.fillRect(0,0,MW,MH);return Lv._25=oc}
function tdDecor(x,y,k){c.save();c.translate(x,y);tdUpright();const col=CL.th.glow;tdShadow(15);
 if(k==='pine'||k==='snowpine'){tdColumn(0,7,4,26,'#78614a');for(let j=0;j<3;j++){const yy=-6-j*11,w=16-j*3;tdPoly([[-w,yy],[0,yy-21],[w,yy],[0,yy+5]],k==='snowpine'?'#51766e':'#325b38','#243e35');tdPoly([[0,yy-21],[w,yy],[0,yy+5]],k==='snowpine'?'#dcebef':'#67924e',null)}}
 else if(k==='coral'){for(const [dx,h] of [[-11,19],[-5,30],[3,24],[11,16]]){const cc=dx<0?'#ec9e8d':'#f1c47d';line([[dx,7],[dx,-h]],cc,5);for(const d of [-1,1])line([[dx,-h*.5],[dx+d*7,-h*.8],[dx+d*7,-h*.8-6]],cc,3.5)}}
 else if(k==='basalt'||k==='icepeak'){for(const [dx,h,w] of [[-10,23,6],[0,37,8],[11,18,5]]){const cc=k==='icepeak'?'#b3e8f4':'#4b3b40';tdPoly([[dx-w,6],[dx-w,-h+6],[dx,-h],[dx+w,-h+7],[dx+w,6]],cc,'#29333f');tdPoly([[dx,-h],[dx+w,-h+7],[dx+w,6],[dx,8]],k==='icepeak'?'#6da4c9':'#2c2833',null);line([[dx-w,-h+6],[dx,-h]],col,1.4)}}
 else if(k==='house'){tdBlock(0,8,31,17,5,'#b09a7d');tdBlock(0,4,24,14,25,'#b8a78d','#777067');tdPoly([[-15,-21],[0,-36],[15,-21],[0,-15]],'#8d6250','#4c4142');for(const dx of [-7,6])rrs(dx-2,-14,5,9,1,'#ffda88','#59483d');rrs(-4,-2,8,12,1,'#554c45')}
 else if(k==='mushroom'){for(const [dx,h,w] of [[-10,15,7],[1,29,12],[11,18,8]]){tdColumn(dx,6,3,h,'#c7b1a1');oval(dx,-h+5,w,5,'#583f70');oval(dx,-h+1,w,7,dx===1?'#c16f9d':'#986eb8','#493650');for(let j=0;j<3;j++)oval(dx-3+j*3,-h-1+j%2*3,1.8,1.6,'#ffe0bf')}}
 else if(k==='statue'){tdBlock(0,8,30,15,6,'#ddc399');tdBlock(0,1,20,11,10,'#c5a36d');tdPoly([[-7,-9],[-11,-23],[0,-34],[11,-23],[7,-9]],'#e4cd9d','#8a7355');oval(0,-35,6,7,'#f1ddaf','#8a7355');gem(0,-20,4,'#67acaa','#e6fbdd')}
 else if(k==='rift'){tdBlock(0,8,30,15,5,'#485575','#283348');tdCrystal(-10,5,5,20,col);tdCrystal(10,5,5,20,col);tdGlow(0,-17,22,col);oval(0,-17,8,19,'#20294f',col);oval(0,-17,4,15,'#8dc6eb');line([[-10,-4],[0,-14],[10,-4]],'#b9dcff99',1.2)}
 else if(k==='bamboo'){for(const [dx,h] of [[-11,28],[-4,40],[5,34],[12,25]]){line([[dx,7],[dx+2,-h]],'#224a37',5);line([[dx-1,6],[dx+1,-h]],'#84bd75',2.4);for(let j=1;j<4;j++)line([[dx-2,7-h*j/4],[dx+4,7-h*j/4]],'#d2db9a',1);for(const side of [-1,1])tdPoly([[dx,-h+6],[dx+side*13,-h-1],[dx+side*9,-h+8],[dx,-h+9]],'#79a95d',null)}}
 else if(k==='pagoda'){tdBlock(0,9,29,14,5,'#c7c7a6','#9a9b7b');tdBlock(0,4,18,11,23,'#d7c6a0','#9e8971');for(const [yy,w] of [[-9,28],[-21,22],[-32,15]]){tdPoly([[-w/2,yy],[0,yy-9],[w/2,yy],[w/2-4,yy+3],[-w/2+4,yy+3]],'#417c69','#233e38');line([[-w/2,yy],[w/2,yy]],'#9bc09b',1.2)}gem(0,-42,2.4,'#ffe2a4','#fff4d2')}
 else if(k==='sandstone'){tdBlock(0,9,28,15,7,'#e1bf85','#b59366');tdBlock(0,2,19,12,24,'#e7cb99','#bba071');tdPoly([[-10,-22],[0,-36],[10,-22]],'#f6d9a8','#a78859');line([[-6,-12],[0,-18],[6,-12],[0,-6],[-6,-12]],'#8b6038',1.3)}
 else if(k==='palm'){line([[-2,7],[0,-10],[3,-29]],'#79573d',6);line([[-2,5],[1,-10],[3,-29]],'#c5a77a',2);for(let i=0;i<6;i++){const a=i*TAU/6,dx=Math.cos(a)*18,dy=Math.sin(a)*8;tdPoly([[3,-29],[3+dx*.5,-35+dy],[3+dx,-26+dy],[3+dx*.4,-26]],i%2?'#7b9852':'#4c764c','#385f45',.6)}}
 else if(k==='scarab'){tdBlock(0,7,30,13,6,'#e6c28a','#ac7f50');oval(0,-1,8,7,'#438e88','#324b48');line([[-12,-2],[-7,-1],[0,-5],[7,-1],[12,-2]],'#d5ac57',2);gem(0,-8,3,'#f1cb66','#fff0ba')}
 else if(k==='beacon'){tdBlock(0,7,25,14,8,'#92a2a4','#647477');tdColumn(0,1,7,29,'#c2bbab');tdBlock(0,-28,20,10,5,'#a5bac1');tdGlow(0,-35,16,col);rrs(-6,-42,12,12,2,'#d6f6ed','#466a76');tdPoly([[-10,-42],[0,-51],[10,-42]],'#46616f','#253d49')}
 else if(k==='crate'){tdBlock(-5,7,17,11,16,'#c4a279','#876443');tdBlock(8,4,12,9,11,'#aa8d66','#78573d');line([[-13,-7],[3,6]],'#d7b48a',1.3);line([[-13,6],[3,-7]],'#d7b48a',1.3)}
 else if(k==='gear'){tdBlock(0,8,28,13,7,'#8e7965','#4a4541');const yy=-9;for(let i=0;i<10;i++){const a=i*TAU/10;c.save();c.translate(0,yy);c.rotate(a);rrs(-3,-16,6,6,1,'#c49865','#4b3b32');c.restore()}oval(0,yy,12,12,'#ba8f61','#594636');oval(0,yy,6,6,'#514b47','#d2ad79');gem(0,yy,2.5,col,'#fff0c0')}
 else if(k==='coil'){tdBlock(0,8,26,14,7,'#7f7970','#484d4e');tdColumn(0,1,7,28,'#b3a08a');for(let j=0;j<5;j++)oval(0,-5-j*5,10,3,'#c28d56','#694b39');tdCrystal(0,-26,5,14,col)}
 else if(k==='pillar'||k==='obelisk'){tdBlock(0,7,26,12,5,'#8f838b');tdBlock(0,2,17,9,k==='obelisk'?24:32,'#88838e');if(k==='obelisk')tdCrystal(1,-20,8,15,col);else{tdBlock(0,-29,24,12,5,'#a69ba3');line([[-5,-25],[-5,-5]],'#ffffff35',1.5);gem(0,-18,4,col,'#fff1cb')}}else if(k==='ruin'){tdBlock(-4,7,26,12,12,'#777581');tdBlock(-11,-5,12,10,13,'#92909a');tdBlock(8,-5,9,8,7,'#716d79');line([[-16,1],[5,1]],'#a9a1a448',1)}else if(k==='tree'){tdColumn(0,6,4,25,'#72645b');for(const [a,b]of [[-15,-25],[10,-32],[-7,-39],[5,-18]]){line([[0,-10],[a*.5,b+7],[a,b]],'#776d65',3);line([[a*.5,b+7],[a,b]],'#b0a09555',1)}for(let i=0;i<3;i++)oval(-12+i*10,-30-i%2*8,9,6,'#3b66605c')}else if(k==='crystal'){tdCrystal(-9,5,6,22,col);tdCrystal(0,5,9,33,col);tdCrystal(10,7,5,18,col)}else if(k==='brazier'){tdColumn(0,7,5,15,'#8c7770');oval(0,-9,12,5,'#87736e','#28202b');oval(0,-10,9,3,'#281b23');tdFlame(0,-11,9,tm+x,col)}else if(k==='bones'){for(const a of[-1,1])line([[-12*a,3],[10*a,-6]],'#aaa49d',3);oval(0,-4,7,5,'#c7c1ad','#4e4851')}else if(k==='spikes'){for(let i=-1;i<=1;i++)tdCrystal(i*10,7,4,16+6*(i===0),'#a393a2')}else{tdPoly([[-15,5],[-11,-9],[-3,-17],[10,-12],[15,4],[3,9]],'#49444e');tdPoly([[-11,-9],[-3,-17],[10,-12],[2,-5]],'#96909b');tdPoly([[2,-5],[10,-12],[15,4],[3,9]],'#262733')}c.restore()}
function tdMonster(e,t,walk,col){
 const k=e.ty,beat=Math.sin(t*(k==='falter'?11:6)+(e.ph||0)),ice='#e4ffff';
 tdGlow(0,-8,e.veil||e.triggered?21:15,col);
 if(k==='wolf'){
  if(e.triggered)for(let j=0;j<3;j++)line([[-6,-j*4],[-25-j*3,-j*4-2]],col+'bb',1.3);
  for(const a of [-1,1]){
   line([[a*6,-6],[a*8-walk*3,0],[a*7+walk*4,5],[a*7+walk*4+3,5]],'#7acbff',2.8);
   line([[a*6,-6],[a*6+walk*4,3]],'#255691',2)
  }
  c.translate(0,-Math.abs(walk)*2);
  tdPoly([[-6,-6],[-15,-8],[-22,-15+walk*3],[-13,-14],[-7,-11]],'#47baff');
  tdPoly([[-11,-6],[-7,-12],[2,-12],[-4,-19],[6,-16],[7,-22],[12,-13],[18,-10],[13,-6],[7,-6],[4,-1],[-6,-4]],tdGrad(-18,17,ice,'#1479cd'));
  tdPoly([[-10,-13],[6,-11],[-3,-4],[0,-9]],col,'#d7ffff');
  for(let j=0;j<3;j++)tdPoly([[j*4-7,-11],[j*4-13,-15-j*2+walk],[j*4-2,-13]],j===1?ice:col,'#4ab6f1');
  line([[9,-12],[12,-11]],'#152356',2);line([[13,-8],[17,-9]],ice,1.3)
 }else if(k==='kaefer'){
  for(const a of [-1,1]){
   for(let j=0;j<3;j++)line([[a*5,-8+j*4],[a*12,-10+j*5],[a*(14+Math.sin(j*3+walk)*2),-7+j*6+walk*a]],'#fbaa65',1.7);
   line([[a*4,-12],[a*8,-18],[a*6,-21]],'#ffd588',2)
  }
  oval(0,-7,11,11,'#481c32','#f48d4a');
  for(const a of [-1,1])tdPoly([[0,-16],[a*9,-13],[a*11,-5],[a*5,2],[a*2,-4]],tdGrad(-16,18,e.triggered?'#833848':'#ffb255','#932537'));
  if(e.triggered)line([[-7,-12],[0,-9],[-4,-6],[7,-3]],'#ffc453',2);
  gem(0,-8,4,col,'#fff3a1');
  oval(0,-15,6,4,'#532436','#ffac53');
  for(const a of [-1,1])oval(a*3,-15,1.3,1.4,'#fffa8a')
 }else if(k==='falter'||k==='rochen'){
  const ray=k==='rochen';
  if(e.veil)oval(0,-8,20,13,'#caaaff35','#e9caff');
  for(const a of [-1,1]){
   const h=beat*(ray?4:7);
   tdPoly(ray?[[0,-17],[a*10,-14],[a*20,-8+h],[a*6,-4],[0,6]]:[[0,-7],[a*9,-19+h],[a*19,-22+h],[a*16,-9],[a*8,-6],[a*13,1],[a*7,4]],tdGrad(-19,22,col,ray?'#381574':'#14667e'),ice);
   line([[0,-8],[a*10,-10+h*.4],[a*16,(ray?-8:-18)+h]],ice,1);
   gem(a*10,-10+h*.4,3,'#22203b',ice);
   if(!ray)oval(a*8,-2,2,2,'#ffda79','#183664');
   else line([[a*9,-11],[a*16,-9+h]],'#ff94f8',1.8);
   line([[0,-12],[a*5,-19]],col,1.2)
  }
  if(ray)line([[0,0],[beat*4,6],[-beat*3,12]],col,1.6);
  else if(e.recharge>0){c.beginPath();c.arc(0,-9,12,-1.57,-1.57+TAU*(1-e.recharge/3));c.lineWidth=1.6;c.strokeStyle='#8cffff';c.stroke()}
  gem(0,-8,7,'#342649',ice)
 }else{
  for(const a of [-1,1])oval(a*4,3+a*walk,3,2,'#ac609e');
  oval(0,-4,7,8,'#ffe0c5','#49203c');
  for(const a of [-1,1])oval(a*3,-3,1.2,2,'#411942');
  c.translate(0,-Math.abs(walk)*1.8);c.rotate(walk*.1);
  if(k==='keim')c.scale(.85,.76);
  tdPoly([[-13,-7],[-10,-15],[-4,-20],[4,-20],[11,-14],[13,-7],[4,-5],[-5,-5]],tdGrad(-20,15,col,'#93166b'));
  for(const a of [-1,1])oval(a*7,-11,2,2,'#ffecb3');
  gem(0,-15,3,'#fbd378','#fff4cc');
  if(k==='pilz')for(const a of [-1,1]){
   const y=-18+beat*a*3;line([[a*7,-12],[a*13,y]],'#fbe5be',2);
   oval(a*13,y,4,3,col,'#6c2d62');oval(a*12,y-1,1.1,1.1,ice)
  }
 }
}

const enemyColors={knappe:'#ff9562',spaeher:'#5ed6ed',ritter:'#f45366',priester:'#80f2a4',engel:'#fff0af',ramme:'#ffa969',schild:'#5ecaff',chor:'#e2a2ff',aegis:'#71edff',phantom:'#c7a6ff',herald:'#ffd267'};
function tdConstruct(e,t,walk,col){
 const sides=[-1,1],ink='#151627';
 if(e.ty==='ramme'){
  c.translate(0,walk*.5);
  tdBlock(-1,1,25,15,12,'#d49156','#7c3c2b');
  tdPoly([[-14,-10],[-7,-20],[7,-20],[14,-10]],tdGrad(-20,10,'#ffc177','#6b3428'),ink);
  for(const a of sides){
   line([[a*9,-12],[a*8,0]],'#ffdd99',2);
   c.save();c.translate(a*8,3);c.rotate((e.d||t*30)/5);
   oval(0,0,5,5,'#402538','#f2b976');
   for(let j=0;j<3;j++){line([[0,-4],[0,4]],'#cd9667',1.3);c.rotate(TAU/6)}
   oval(0,0,2,2,ink);c.restore()
  }
  tdPoly([[6,-13],[15,-14],[19,-8],[13,-4],[7,-6]],'#fbe5bb');
  oval(10,-11,5,5,'#62412e','#ffcc7c');oval(10,-11,2,2,col);
  line([[14,-10],[16,-9]],ink,1.3)
 }else{
  for(const a of sides)tdBlock(a*6,5+a*walk*2,8,7,9,'#b7dafa','#3d5d8a');
  c.translate(0,-Math.abs(walk)*1.6);
  tdPoly([[-11,-16],[-5,-22],[5,-22],[11,-16],[7,-2],[0,2],[-7,-2]],tdGrad(-20,23,'#78a9cc','#24315c'));
  for(const a of sides){
   tdBlock(12*a,-2-a*walk*3,8,10,14,'#afefff','#4074a5');
   line([[a*8,-16],[a*13,-12-a*walk*3]],col,2)
  }
  tdCrystal(0,-4,6,12,col);
  tdPoly([[-7,-23],[0,-28],[7,-23],[5,-16],[-5,-16]],'#264468',col);
  line([[-4,-21],[4,-21]],'#e4ffff',2)
 }
}
function tdHost(e,t,walk,col){
 const k=e.ty,boss=k==='boss',seer=k==='priester'||k==='chor'||k==='herald';
 const angel=k==='engel'||k==='herald'||boss,scout=k==='spaeher',guard=k==='schild';
 const sides=[-1,1],ink='#18192d',white='#fff9e8',gold='#ffd374',beat=Math.sin(t*5+e.ph);
 if(k==='phantom'){
  tdGlow(0,-9,17,col);
  for(const a of sides)tdPoly([[0,-8],[a*9,-12],[a*14,4+beat*3],[a*6,1],[a*4,7]],tdGrad(-12,20,'#9578ed','#52359550'));
  tdPoly([[-10,-11],[-4,-21],[6,-26],[4,-21],[10,-12],[6,1],[0,7],[-7,-2]],tdGrad(-25,30,'#f5edff','#6638b9'));
  tdPoly([[-7,-12],[1,-19],[7,-12],[0,-4]],ink);line([[-4,-12],[4,-12]],'#e8ceff',2);
  return
 }
 if(angel){
  // Primary feathers hinge at the shoulders. Extra pairs unfold with each phase.
  const phase=e.phase||0;
  for(let n=phase;n>=0;n--)for(const a of sides){
   c.save();c.translate(a*4,-9+n*2);c.scale(a,1);c.rotate(.24*beat+n*.49);
   const length=(boss?19:15)-n*2;
   for(let j=3;j>=0;j--){
    const x=length-j*1.6,y=-16+j*5;
    tdPoly([[0,1],[4,y+3],[x,y],[x-3,y+6],[5,4]],tdGrad(y,20,j%2?white:col,boss?'#bf7542':'#8497cb'),'#42344c')
   }
   c.restore()
  }
 }
 if(!angel){
  for(const a of sides){
   const dx=a*walk*(scout?4:2.6),lift=Math.max(0,Math.cos((e.d||0)*.26+e.ph)*a)*2;
   line([[a*3,-4],[a*4+dx,4-lift]],ink,4.2);oval(a*4+dx+1,4-lift,3.2,1.7,'#525572',ink)
  }
  c.translate(0,-Math.abs(walk)*1.6)
 }
 if(seer||angel||k==='ritter'){
  tdPoly([[-6,-14],[-12+walk,-1],[-9,5],[-3,1],[0,6],[9,3],[6,-12]],tdGrad(-13,19,col,'#413056'));
  line([[-7,1],[0,4],[7,1]],gold,1.3)
 }
 tdPoly([[-7,-13],[-8,-4],[0,2],[8,-4],[7,-13]],tdGrad(-13,16,white,'#56628b'),ink);
 for(const a of sides)oval(a*7,-9+a*walk,3.4,4,col,ink);
 if(scout)tdPoly([[-1,-10],[-17,-15+beat*3],[-13,-10],[-19,-6+beat*2],[-3,-5]],'#58f1dc');
 if(k==='ritter')tdPoly([[-3,-20],[-11,-23+walk],[-15,-19],[-11,-27],[0,-29],[4,-20]],col);
 if(seer||scout){
  tdPoly([[-10,-12],[-7,-21],[0,-26],[8,-21],[10,-11],[0,-7]],tdGrad(-25,19,col,'#433362'));
  tdPoly([[-6,-14],[0,-20],[6,-14],[4,-10],[-4,-10]],ink)
 }else{
  oval(0,-15,7.8,8,tdGrad(-23,16,white,'#828fb3'),ink);
  tdPoly([[-7,-16],[7,-16],[5,-9],[0,-7],[-6,-10]],ink);
  line([[-7,-16],[0,-15],[7,-16]],boss?gold:col,1.6)
 }
 for(const a of sides)line([[a*4,-14],[a*2,-13]],scout?white:col,1.7);
 if(k==='knappe')line([[-6,-9],[0,-6],[7,-9]],col,3);
 if(k==='ritter'||guard){
  c.save();c.translate(guard?2:8,-6+walk);c.scale(guard?1.18:.82,guard?1.2:.9);
  tdPoly([[-7,-5],[0,-9],[7,-5],[6,4],[0,9],[-6,4]],tdGrad(-9,18,col,'#364071'),white,1.3);
  gem(0,0,5,white,gold);c.restore()
 }
 if(seer){
  line([[10,4],[10,-19]],'#966342',3);line([[9,3],[9,-19]],gold,1);
  oval(10,-20,4,4,ink,col);
  if(k==='priester'){line([[10,-23],[10,-17]],col,2);line([[7,-20],[13,-20]],col,2)}
  else gem(10,-20,4,col,white);
  if(k==='chor')for(const a of sides)oval(0,-6+a*2,13+a*beat,4,'#00000000',col)
 }
 if(angel)oval(0,-26+beat,9,2.4,'#ffec8a30',gold);
 if(boss||k==='herald'){
  tdPoly([[-8,-20],[-10,-28],[-4,-24],[0,-31],[4,-24],[10,-28],[8,-20]],tdGrad(-31,11,white,gold));
  gem(0,-22,4,col,white);gem(0,-5,5,col,white)
 }
 if(boss){
  const biome=CL?.biome;
  if(biome==='clock')for(const a of sides)oval(a*9,-10,5,5,'#ad845c',col);
  else if(biome==='sand')tdPoly([[-6,-25],[0,-35],[6,-25]],gold);
  else if(biome==='harbor'||biome==='jade')for(const a of sides)tdCrystal(a*10,-10,3,13,col);
  for(let j=0;j<3+(e.phase||0);j++){
   const a=t*1.7+TAU*j/(3+(e.phase||0));gem(Math.cos(a)*16,-5+Math.sin(a)*5,2.6,col,white)
  }
 }
}
function drawEnemy(e,t){
 const ty=e.ty,boss=ty==='boss',r=e.u.r,sc=r/10;
 const fly=['falter','rochen','engel','phantom','herald','boss'].includes(ty);
 const col=e.u.col||enemyColors[ty]||CL?.th.glow||GOLD;
 const phase=e.ph||0,stride=ty==='aegis'?.17:ty==='wolf'?.31:.26;
 const walk=Math.sin((e.iconOnly?t*33:e.d||0)*stride+phase);
 const hover=fly?-5+Math.sin(t*4+phase)*1.8:0;
 // A small lateral offset eases back to centre at corners. Combat uses the exact path.
 let x=e.x,y=e.y;
 if(e.lane){
  const path=P[e.p],ahead=posAt(path,e.d+10),back=posAt(path,e.d-10);
  x-=(ahead[1]-back[1])*e.lane/20;y+=(ahead[0]-back[0])*e.lane/20
 }
 c.save();c.translate(x,y);tdUpright();c.scale(sc,sc);
 tdShadow(10);
 if(e.sl>0||e.shield>0||e.u.aura||e.u.heal)oval(0,1,13,5,'#ffffff08',e.shield>0?'#85d9ff':e.sl>0?'#bba0ff':col);
 c.save();c.translate(0,hover);c.scale(Math.cos(e.ang||0)<-.1?-1:1,1);
 if(e.u.col)tdMonster(e,t,walk,col);
 else if(ty==='aegis'||ty==='ramme')tdConstruct(e,t,walk,col);
 else tdHost(e,t,walk,col);
 c.restore();
 if(e.shield>0)oval(0,hover-9,15,17,'#79daff18','#98efff99');
 if(e.freeze>0)for(const a of [-1,1])tdCrystal(a*7,4,4,14,'#9deaef');
 if(e.pz)for(let j=0;j<3;j++)oval(Math.sin(j*4+t)*9,-((t*13+j*6)%19),1.6,1.6,'#bcff53');
 if(e.fl>0&&!e.pz&&S.anim)tdGlow(0,-9+hover,13,'#fff4bf');
 c.restore();
 if(!e.iconOnly&&(e.hp<e.mx||boss||e.shield>0)){
  c.save();c.translate(x,y);tdUpright();
  const w=boss?44:21,top=-(boss?38:29)*sc+hover*sc-3;
  rrs(-w/2-1,top-1,w+2,5,2,'#10131d');
  rrs(-w/2,top,w*Math.max(0,e.hp/e.mx),3,1,e.hp/e.mx<.25?'#ff785f':e.hp/e.mx<.55?'#ffcf76':'#96ebaf');
  if(e.shield>0)rrs(-w/2,top-3,w*e.shield/e.shieldMax,2,1,'#80e5ff');
  if(boss)tx('PHASE '+((e.phase||0)+1)+'/3',0,top-6,8,col,'800','center',1);
  c.restore()
 }
}

/* ---------- Start ---------- */
if(thumb){const Lv=LEVELS[0];CL=Lv;buildMap(Lv);startLevel(0);scene='play';
 [[4,3,0],[6,3,1],[3,7,3],[6,9,2],[9,5,4],[14,5,5],[16,8,0],[17,3,6]].forEach(([x,y,i])=>{const t=build(i,x,y,true);if(t){t.lv=Math.min(3,1+(x%3))}});
 for(let k=0;k<11;k++)E.push({ty:['knappe','ritter','spaeher','priester','engel'][k%5],u:UN[['knappe','ritter','spaeher','priester','engel'][k%5]],p:0,d:60+k*55,hp:30,mx:60,ar:0,sp:0,x:0,y:0,sl:0,slT:0,pz:null,heal:9,w:1,ang:0,ph:k});
 for(const e of E){const q=posAt(P[0],e.d);e.x=q[0];e.y=q[1]}timer=999;
 api.update=dt=>{tm+=dt};}
else{try{$('#game').style.background='radial-gradient(ellipse at 50% 40%,#2a0a0c 0%,#0b0304 80%)'}catch(e){}}
return api;
};
