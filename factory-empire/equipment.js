/* Descriptions explain the process represented by each tile. */
const factoryMachineDetails={
 src:'Ein Holzplatz mit gestapelten Stämmen. Er kauft Rohholz automatisch und gibt es einzeln ans Band ab.',
 saw:'Das Kreissägeblatt schneidet Rohholz zu Holzteilen. Lege die Holz-Zufuhr an und führe die gesägten Teile zu einer Formmaschine oder zum Versand.',
 frm:'Ein Stempel formt zugeschnittenes Holz zu gleichmäßigen Rohlingen für die Spielzeugmontage.',
 asm:'Der Greifarm hält und verbindet Rohlinge zu einem montierten Spielzeug. Die fertigen Teile können in die Lackierstation.',
 pnt:'In der Spritzkabine bekommt das montierte Spielzeug seinen Anstrich. Danach ist es bereit zum Verpacken.',
 pck:'Die Kartonstation verpackt fertig lackierte Spielzeuge für den Versand oder die Etikettierung.',
 bal:'Die beheizte Balkenpresse drückt mehrere Holzteile in eine lange Form. Die Balken werden etwa für Regale oder das ARCHE-Fundament gebraucht.',
 reg:'Ein Montagegestell hält die Seiten senkrecht, während Böden und Balken zu einem Regal verbunden werden.',
 ers:'Das Erzlager kauft automatisch Erz und gibt es an den Schmelzofen oder den Versand ab.',
 sme:'Der Schmelzofen erhitzt Erz. Ein Ausguss befördert die Schmelze in eine Barrenform.',
 mil:'Ein rotierender Fräskopf trägt Material vom Barren ab. So entsteht ein präzises Metallteil.',
 wal:'Zwei gegenläufige Rollen ziehen die Barren ein und walzen sie zu flachem Stahlblech.',
 wrk:'An der Werkbank werden ein Metallteil und ein Holzteil zu einem Werkzeug verbunden.',
 sch:'Der Schweißkopf verbindet Bleche mit Metallteilen zu einem tragenden Stahlprofil.',
 pan:'Ein Schwerlastgesenk presst Stahlprofile und Bleche zu dicken Panzerplatten.',
 gra:'Der Trichter kauft Kunststoffgranulat und dosiert es einzeln auf das Ausgabeband.',
 inj:'Granulat schmilzt im Spritzguss und wird zwischen zwei Formhälften zu einem Gehäuse.',
 pcb:'Die Bestückungslinie legt feine Leiterbahnen und Bauteile auf eine Platine.',
 sen:'Eine optische Prüfbank richtet den Messkopf im Gehäuse aus und verbindet ihn mit der Platine.',
 ele:'Ein Montagearm setzt Platinen in Gehäuse ein. Anschließend entstehen einsatzbereite Smartphones.',
 ste:'Im Schaltschrank werden Platinen und Sensormodule zu einer kompletten Steuerung verdrahtet.',
 fld:'Das Feld liefert Getreide automatisch. Für jede Ernte zieht die Anlage die Rohstoffkosten vom Konto ab.',
 kon:'Ein Kochkessel verarbeitet das Getreide. Am Abfüllkopf wird das Ergebnis in Dosen gefüllt.',
 rat:'Die Versiegelungsmaschine fasst mehrere Konserven zu einer stapelbaren Notration zusammen.',
 pmp:'Das Pumpwerk fördert Rohwasser automatisch und gibt es an die Filteranlage ab.',
 fil:'Das Rohwasser läuft durch eine Reihe von Filterzylindern. Aus der Leitung kommt versandfertiges Trinkwasser.',
 pha:'Dosierpipetten mischen in einem abgeschirmten Labor Wasser und Ausgangsstoffe für Medikamente.',
 mds:'Die Packstation sortiert Medikamente in ein Gehäuse und verschließt es als Erste-Hilfe-Set.',
 akk:'Die Anlage setzt einzelne Zellen zusammen und prüft den Ladestand des fertigen Akkus.',
 mot:'Im Prüfstand wird der Rotor in das Motorgehäuse eingesetzt und auf freien Lauf geprüft.',
 sol:'Eine Laminierstation versiegelt Zellen und Rahmen, damit ein wetterfestes Solarmodul entsteht.',
 gen:'Auf einem gemeinsamen Maschinenbett werden Motoren und Steuerung zu einem Generator gekoppelt.',
 rea:'Ein abgeschirmter Ringprüfstand verbindet Generatoren, Panzerung und Steuerung zum Reaktorkern.',
 rad:'Auf der Reifenmontage werden Felge und Reifen zusammengefügt und zentriert.',
 fah:'Eine Rahmenlehre hält das Fahrrad fest, während Laufräder und der Metallrahmen montiert werden.',
 ebk:'Auf dem Prüfstand bekommt ein fertiges Fahrrad einen Motor und einen Akku im Rahmen.',
 kar:'Ein tiefes Pressgesenk zieht Stahlblech in die Form einer Fahrzeugkarosserie.',
 aut:'Ein Fahrzeuglift hebt die Karosserie an. Darunter montiert die Linie Antrieb, Steuerung und Räder.',
 lkw:'Auf zwei Schienen entsteht zuerst der lange Lkw-Rahmen. Anschließend setzt die Linie Fahrerhaus und Ladeaufbau auf.',
 rob:'Ein Montageplatz setzt Gelenke, Antrieb und Steuerung zu einem Industrieroboter zusammen.',
 kip:'Im Reinraum richtet ein Wafer-Scanner die Chipstrukturen aus. Der KI-Chip verlässt den Reinraum auf einem Träger.',
 dro:'Eine kreuzförmige Lehre richtet vier Rotorarme um die Steuereinheit der Drohne aus.',
 woh:'Das Werk setzt Wände, Fenster und ein Solardach zum bewohnbaren Modul zusammen.',
 ver:'Hinter den Türen des Versorgungsmoduls sitzen Rohrleitungen und Lager für Wasser, Nahrung und Medizin.',
 tor:'Ein großer Stahlrahmen nimmt die beiden beweglichen Torflügel und ihre Antriebe auf.',
 kom:'Ein Leitstand fasst die Anlagensteuerung in einer Zentrale mit mehreren Bedienplätzen zusammen.',
 furniture:'Bei der Möbelmontage verbinden Winkel und Beschläge die Regalteile zu einem fertigen Möbelset.',
 mobile:'Ein Kran hebt Versorgungsmodul und Fertigungszelle auf ein Lkw-Fahrgestell. Das Solardach versorgt das mobile System.',
 fitting:'Eine Stanzpresse formt Metall um die gebohrten Leisten zu passenden Möbelbeschlägen.',
 drill:'Eine Ständerbohrmaschine setzt senkrechte Bohrungen in zugeschnittene Holzleisten.',
 label:'Eine Etikettenrolle führt das Drucketikett an den Andrückkopf. Der Kopf klebt es auf die laufende Packung.',
 servo:'Eine Präzisionslehre richtet Motor und Positionssensor für den Servoantrieb aus.',
 cellFab:'Hinter einer Schutzumzäunung werden Roboter, Antriebe und Steuerung zu einer Fertigungszelle verbunden.',
 laminate:'Auf dem Vakuumbett verbindet die Presse mehrere Schichten zu einer steifen Verbundplatte.',
 shield:'Eine gewölbte Pressform fügt Verbundplatten und Panzerung zum Strahlenschutzschild zusammen.',
 hull:'Ein Portalrahmen hält Spanten und Platten, bis sie eine geschlossene Raumschiffhülle bilden.',
 ion:'In der Prüfkammer werden Energieversorgung, Kühlsystem und Triebwerksdüse zusammengebaut.',
 navcore:'Das Labor verbindet Rechnerplatine und Sensorik und prüft die Ausrichtung am Navigationsschirm.',
 lifebox:'Ein Rohrnetz verbindet Wasserfilter und Versorgungseinheit. Das Modul hält später die Besatzung am Leben.',
 cryo:'Die Anlage montiert Isolierung, Kühlung und Sichtfenster zur Kryokammer für den Kälteschlaf der Besatzung.',
 colony:'Ein Montageportal verbindet Hülle, Lebenserhaltung, Navigation und Kryokammer zum Koloniemodul.',
 grid:'An diesem erhaltenen Kraftwerksmodell sind Generator und Abgasrohr sichtbar. Es stammt aus einer früheren Werkversion.',
 loadgrid:'Ein historischer Verteiler mit Sammelschiene und separaten Abgängen.',
 hub:'Eine historische Energiezentrale mit zwei Transformatoren und Stromschienen.'
};

function createFactoryEquipment(c,{rr,di,withState}){
 const steel='#c7d6df',dark='#243240',glass='#477b8e',light='#a9dbe5',yellow='#edb95c';
 const box=(x,y,w,h,color,r=2)=>rr(x,y,w,h,r,color);
 const poly=(color,...points)=>{
  c.beginPath();c.moveTo(...points[0]);for(const point of points.slice(1))c.lineTo(...point);
  c.closePath();c.fillStyle=color;c.fill();
 };
 const line=(color,width,...points)=>{
  c.beginPath();c.moveTo(...points[0]);for(const point of points.slice(1))c.lineTo(...point);
  c.lineWidth=width;c.strokeStyle=color;c.stroke();
 };
 const disc=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()};
 const rail=(y)=>{box(-17,y,34,5,dark);for(let x=-13;x<16;x+=6)box(x,y+1,3,3,steel,.7)};
 const product=(id,x,y,scale)=>withState(()=>{c.translate(x,y);c.scale(scale,scale);di(id)});
 const post=(x,h=22)=>{box(x,-14,4,h,steel,1);box(x+1,-13,1,h-2,'#fff6',.5)};
 const glassPanel=(x,y,w,h)=>{box(x,y,w,h,dark,1);box(x+1,y+1,w-2,h-2,glass,1);line(light,1,[x+2,y+2],[x+w-2,y+2])};
 const controlPanel=(x,y)=>{box(x,y,10,8,dark);box(x+1,y+1,8,4,glass,1);disc(x+7,y+6,1,'#a6edaa')};
 const bars=(xs,y,h,color)=>{for(const x of xs)box(x,y,2,h,color,.5)};
 const carton=(x,y,w,h)=>{box(x,y,w,h,'#b78b5c',1);box(x,y,w,1.2,'#ddb88b',.5);box(x+w*.46,y,1.8,h,'#ead1a0',.4)};
 const sawTeeth=Array.from({length:24},(_,i)=>{
  const angle=i*Math.PI/12,r=i%2?7:9;
  return [Math.cos(angle)*r,Math.sin(angle)*r];
 });
 const machines={
  saw:({angle})=>{
   rail(11);box(-16,-11,32,19,'#9ca9b2');box(-14,-9,28,15,'#52636e');
   box(-15,-3,8,6,'#a7774b');box(7,-3,8,6,'#d4b17a');box(-10,5,22,3,steel);
   withState(()=>{
    c.rotate(angle);
    poly(steel,...sawTeeth);disc(0,0,2,dark);
   });
  },
  src:()=>{rail(12);post(-15,25);post(12,25);for(const y of [-8,-2,4]){box(-13,y,25,5,'#a27045',2);disc(10,y+2.5,2.5,'#e3bd80');disc(10,y+2.5,1,'#91663d')}box(-16,-13,32,3,dark)},
  frm:({lift})=>{
   box(-16,8,32,8,dark);box(-16,-15,9,25,'#6f7888',2);
   box(-16,-15,29,7,steel);box(-7,-14,18,2,'#f2f5f6',.8);
   box(4,-8,4,9+lift,'#768393');box(-2,-4+lift,16,4,yellow,1);
   box(-6,5,22,4,'#9c7156');product(2,6,4,.62);
  },
  asm:({travel})=>{
   box(-16,5,32,10,'#544435',2);box(-16,4,32,3,'#cba475',1);
   box(-15,-12,9,13,'#626d74');disc(-10,-7,3,yellow);
   line(dark,6,[-10,-7],[0,-12],[7+travel,-6]);line(yellow,3,[-10,-7],[0,-12],[7+travel,-6]);
   disc(0,-12,2.4,steel);line(steel,1.6,[5+travel,-6],[5+travel,0],[9+travel,0],[9+travel,-6]);
   product(3,6,6,.8);
  },
  pnt:({travel,working})=>{
   box(-16,-13,29,26,'#ddddda',4);box(-14,-11,21,20,dark,2);
   box(-12,-9,17,16,'#646c70',3);box(8,-11,5,20,'#a64e49',1);
   for(const y of [-7,-3,1,5])line(steel,1,[9,y],[12,y]);
   product(4,0,3,.75);line(steel,2,[-10,-9],[-10+travel,-5]);disc(-10+travel,-4,1.6,'#e09079');
   if(working)for(const [x,y] of [[1,-2],[4,1],[5,-1]])disc(x+travel*.5-7,y,.8,'#f4a290');
   box(-16,10,31,3,'#b0524d',1);
  },
  pck:({lift})=>{
   rail(10);carton(-13,1,8,9);carton(5,-1,10,10);
   box(-14,-14,7,12,'#575c63');disc(-10,-10,4,steel);disc(-10,-10,1.4,dark);
   box(-6,-14,20,6,'#62958a');line(yellow,1.5,[-9,-6],[2,-6],[2,lift]);
   box(-3,-1+lift,8,2.5,steel,1);carton(-3,4,8,6);
  },
  ers:()=>{poly(steel,[-16,-9],[15,-9],[9,8],[-9,8]);poly(dark,[-14,-8],[13,-8],[9,1],[-10,1]);for(const [x,y] of [[-9,-4],[-1,-5],[6,-3]])poly('#9aa7b0',[x-2,y],[x,y-3],[x+4,y-1],[x+2,y+2]);box(-5,8,10,6,dark)},
  sme:({working,travel})=>{
   box(-16,9,33,6,dark);box(-15,-14,7,13,'#707a80',2);box(-16,-16,9,4,steel,1);
   box(-12,-9,22,23,'#44494e',5);box(-10,-7,18,4,'#777b79',1);
   box(-8,-1,14,9,'#241e20',2);box(-6,1,10,5,working?'#ffb251':'#ad5236',1);
   line('#b5855a',3,[5,1],[14,4],[14,8]);box(9,8,8,3,steel,1);
   if(working){line('#ffb251',1.4,[5,1],[14,4],[14,8]);disc(-11+travel*.18,-18,1.8,'#afb9be88')}
  },
  mil:({travel})=>{
   box(-16,-15,32,28,steel,3);glassPanel(-14,-11,21,20);
   box(9,-12,4,23,'#758390',1);controlPanel(5,5);
   box(-12,4,17,3,'#8babb4',1);box(-8,1,8,3,'#bdd1db',1);
   box(-6+travel,-10,5,9,steel,1);line(light,1.3,[-3.5+travel,-1],[-3.5+travel,3]);
   line('#cbdee4',1,[-15,-13],[14,-13]);
  },
  wal:({angle,travel})=>{
   box(-17,8,34,6,dark);box(-16,-12,7,21,'#7c96a6',1);
   box(9,-12,7,21,'#7c96a6',1);box(-12,-13,24,3,steel);
   for(const y of [-7,5]){
    box(-11,y-3,22,6,'#8396a1',3);box(-9,y-2,18,1.3,'#deedf2',.7);
    for(const x of [-6,0,6])line('#4c6371',1,[x,y-1],[x+Math.sin(angle+y)*1.5,y+2]);
   }
   poly('#cad5d9',[-15+travel*.3,-1],[8+travel*.3,-1],[14+travel*.3,2],[-10+travel*.3,2]);
   disc(13,-5,2,yellow);
  },
  wrk:({lift})=>{
   box(-16,4,32,5,'#ae825b',1);box(-14,9,4,6,dark,1);box(10,9,4,6,dark,1);
   box(-15,-14,12,17,'#6d7e88',1);for(const y of [-11,-7,-3,1])line('#9babb4',1,[-13,y],[-5,y]);
   line(steel,1.5,[-13,-11],[-9,-11],[-9,-5]);line(yellow,1.5,[-12,-3],[-6,-3],[-6,1]);
   box(7,1,9,4,'#92a8b0',1);box(9,-3,6,4,'#445760',1);
   line('#be8854',2,[1,-12+lift],[4,0+lift]);box(-2,-12+lift,7,3,steel,1);
  },
  sch:({travel,angle,working})=>{
   box(-16,7,33,7,dark);bars([-16,-11,11],8,4,yellow);
   box(-15,-14,9,20,'#536e78',2);glassPanel(-14,-11,7,8);
   box(-5,-13,21,3,steel);line('#1d323e',2,[-7,-10],[-4,-7],[travel+3,-9]);
   box(travel+1,-10,4,10,steel,1);product(17,5,6,.9);
   if(working)for(const phase of [0,2,4]){
    const dx=Math.cos(angle+phase)*5,dy=Math.sin(angle+phase)*4;
    line('#ffdba0',.9,[travel+3+dx*.5,1+dy*.5],[travel+3+dx,1+dy]);
   }
  },
  sol:({travel})=>{rail(12);box(-16,-13,32,9,steel);post(-15,28);post(10,28);product(30,0,3,1.18);line(light,1,[-9,-5+travel*.25],[8,-5+travel*.25]);box(-16,-10,6,3,yellow)},
  rad:()=>{box(-15,8,31,7,dark);post(-15);box(-15,-14,14,5,steel);product(33,1,1,1.2);line(yellow,2,[12,-9],[8,-5],[9,5]);disc(12,-9,2,steel)},
  bal:({lift})=>{rail(10);post(-15);post(12);box(-15,-16,31,5,steel);box(-5,-11,10,9+lift,yellow);box(-12,-3+lift,25,3,steel);product(14,0,7,.94)},
  reg:()=>{post(-14,27);post(10,27);for(const y of [-12,-2,9])box(-14,y,28,3,'#c69a6f',.8);box(-8,2,7,7,dark);box(3,-9,5,7,'#ac6741')},
  pan:({lift})=>{box(-16,-15,32,9,dark);box(-16,6,32,9,dark);poly(steel,[-14,-6],[14,-6],[9,3+lift*.4],[-9,3+lift*.4]);product(18,0,5,.7);bars([-12,-6,0,6,12],-13,4,yellow)},
  gra:({working,angle})=>{
   box(-15,7,31,7,dark);box(-15,-11,5,21,'#6a7d82');box(10,-11,5,21,'#6a7d82');
   poly(steel,[-14,-12],[12,-12],[7,2],[-7,2]);box(-4,1,8,5,'#889da6',1);
   glassPanel(-10,-10,18,9);
   for(const [x,y] of [[-7,-4],[-3,-5],[0,-4],[4,-6],[5,-2]])disc(x,y,1.2,'#9ae3de');
   box(-11,9,23,3,'#7c8d93',1);
   if(working)disc(0,5+(angle*.5)%4,1.2,'#9ae3de');
  },
  inj:({lift})=>{
   box(-16,-10,32,24,'#4d5e73',1);box(-15,9,30,5,dark,1);
   box(-15,-7,9,13,steel,1);box(9,-7,6,13,'#7b96a7',1);
   line('#a7bec9',2,[-10,-9],[13,-9]);line('#a7bec9',2,[-10,7],[13,7]);
   box(-7,-5,6+lift*.45,10,'#c4d5dd',1);box(3,-5,5,10,'#99afbd',1);
   poly(yellow,[3,-16],[13,-16],[9,-10],[6,-10]);box(6,-11,3,5,'#dbab5d',1);
   box(1,-1,3,3,'#f79856',1);
  },
  pcb:({travel})=>{
   rail(10);box(-16,-14,32,6,'#d4dfdf',1);box(-16,-11,5,19,steel,1);
   box(12,-9,4,17,'#829ba5',1);box(-10,-7,21,14,'#295a4d',2);
   product(12,-2,0,.97);
   line('#adc8c9',1.8,[-10,-6],[12,-6]);box(travel-2,-7,4,10,'#a9c5c7',1);
   disc(travel,3,1.2,'#f6bd67');
  },
  ele:({lift})=>{
   box(-16,-14,32,27,'#a2a8b2',3);glassPanel(-13,-10,19,19);
   box(8,-11,6,22,'#5a6477',1);disc(11,7,1.6,'#a0dfa6');
   product(13,-4,1,.8);
   box(-7,-7,11,2,steel,.5);box(-1,-6,3,6+lift*.55,'#b5cbd2',1);
   line('#f5c874',1.25,[-3,-2+lift*.55],[0,1+lift*.55],[3,-2+lift*.55]);
  },
  sen:({travel})=>{box(-15,1,30,12,dark);product(19,-6,5,.72);line(steel,3,[-10,1],[-10,-11],[7+travel,-11],[7+travel,-3]);disc(7+travel,-2,4,glass);disc(7+travel,-2,2,light)},
  ste:()=>{box(-13,-16,25,29,steel);box(-11,-14,16,25,dark);bars([-8,-4,0],-11,16,glass);for(const y of [-8,-2,4])disc(8,y,1.4,yellow);box(-13,10,25,4,dark)},
  fld:({travel})=>{
   box(-17,-13,34,26,'#685641',3);box(-16,-12,32,23,'#82654a',2);
   for(const y of [-8,-1,6]){
    line('#554735',1.5,[-15,y+3],[15,y+3]);
    for(const x of [-11,-4,3,10]){
     line('#809756',1.2,[x,y+3],[x+travel*.28,y-1]);
     box(x-1+travel*.28,y-4,2.2,4,'#e4c976',.7);
    }
   }
   line('#a0baa2',1.5,[-15,-10],[-15,11],[16,11]);
  },
  kon:({travel,working})=>{
   box(-15,9,30,5,dark);box(-15,-10,18,17,steel,6);
   disc(-6,-9,9,'#8399a2');disc(-6,-9,6,'#c3c188');disc(-6,-9,2,yellow);
   line('#8bb2c0',3,[0,-7],[10,-7],[10,0]);box(6,0,8,3,steel,1);
   product(22,10,7,.63);
   if(working)disc(-5+travel*.6,-14,2,'#e1eee9aa');
  },
  rat:({lift})=>{rail(8);box(-14,-10,11,14,'#879d93');box(3,-11,11,15,'#879d93');box(-12,-13,24,4,steel);box(-7,-7+lift,14,3,yellow);product(23,0,5,.65)},
  pmp:({angle})=>{
   box(-16,9,32,5,'#587182',1);box(-15,-6,11,11,'#748b9a',2);bars([-13,-10,-7],-4,7,'#a0b7c3');
   line(steel,5,[4,0],[4,-12],[13,-12],[13,-7]);line(glass,2,[4,0],[4,-12],[13,-12],[13,-7]);
   disc(4,2,9,'#537e94');disc(4,2,6,'#84b6c7');disc(4,2,3,dark);
   line(light,1.3,[4,2],[4+Math.cos(angle)*4,2+Math.sin(angle)*4]);
   box(10,4,7,4,steel,1);
  },
  mds:()=>{rail(10);box(-13,-12,25,20,'#dde4e3');glassPanel(-10,-9,19,12);product(27,0,-3,.6);box(-16,3,33,3,'#bd575b')},
  fil:({travel})=>{line(steel,3,[-16,-8],[13,-8]);line(glass,4,[-15,10],[16,10]);for(const x of [-13,-4,5]){box(x,-9,7,18,steel,3);box(x+1,-5,5,10,'#4a8f9f',2)}disc(14,10,2,travel>0?light:glass)},
  pha:({lift})=>{box(-16,-12,31,23,steel,3);glassPanel(-14,-10,26,15);bars([-8,-1,6],-6,4+lift*.5,light);for(const x of [-9,-2,5])box(x,1,4,7,'#e6a8bf',1);controlPanel(6,4)},
  akk:({angle})=>{
   box(-15,-10,30,22,'#465f55',2);box(-14,-13,28,5,steel,1);
   for(const [i,x] of [-11,-3,5].entries()){
    box(x,-6,6,14,'#273b34',1);box(x+2,-8,2,3,steel,.7);
    const charge=angle?(Math.sin(angle*.2-i)+1)*4+2:6;
    box(x+1,7-charge,4,charge,'#a2c970',.8);
   }
   line('#c8ad62',1.6,[-11,11],[12,11],[12,6]);disc(12,-10,1.6,'#a1e8bd');
  },
  mot:({angle,travel})=>{
   rail(11);box(-16,-6,11,14,'#60707e',2);bars([-14,-11,-8],-4,9,'#8d9ba4');
   box(-6,-1,10,4,steel,1);disc(7,1,8,'#9c7352');disc(7,1,6,'#d5a871');
   disc(7,1,3,'#4c4b4c');line('#f9d29a',1.5,[7,1],[7+Math.cos(angle)*5,1+Math.sin(angle)*5]);
   box(-13,-13,22,3,steel,1);box(7+travel*.45,-10,4,3,yellow,1);
  },
  gen:({travel})=>{box(-16,8,32,6,dark);box(-15,-6,16,15,steel,3);bars([-12,-8,-4],-4,9,dark);box(3,-8,12,18,yellow,3);disc(8,0,3,glass);box(0,-1,4+travel*.2,3,dark)},
  rea:({working,angle})=>{
   box(-15,8,30,6,dark);box(-16,-10,10,18,'#7b8c9a',2);
   line(steel,3,[-12,-9],[-12,-14],[7,-14],[7,-9]);controlPanel(-16,3);
   disc(5,0,12,'#637883');disc(5,0,9,'#31485e');disc(5,0,6,'#669aa7');disc(5,0,3,working?'#bbf5de':'#7db8bf');
   for(const offset of [0,Math.PI*2/3,Math.PI*4/3]){
    const phase=offset+angle*.04;
    disc(5+Math.cos(phase)*10,Math.sin(phase)*10,1.5,yellow);
   }
  },
  fah:()=>{rail(10);post(-5,15);product(34,2,-2,1.35);box(-15,-11,6,5,yellow)},
  ebk:({travel})=>{rail(11);product(35,0,-3,1.32);box(-6,5,12,5,glass);line(yellow,1,[9,-9],[14,-9],[14,7],[9+travel*.25,7]);disc(14,-9,2,steel)},
  kar:({lift})=>{post(-16);post(12);box(-16,-15,32,7,yellow);poly(steel,[-12,7],[-6,-2+lift],[6,-2+lift],[13,7]);product(36,0,7,1.42)},
  aut:()=>{rail(11);post(-17,27);post(13,27);box(-16,-15,32,4,steel);box(-13,5,26,3,yellow);product(37,0,-2,1.46)},
  lkw:()=>{rail(8);rail(15);post(-17,22);post(14,22);box(-17,-15,34,4,yellow);line(steel,1,[1,-11],[1,-7]);product(38,0,-1,1.46)},
  hull:()=>{rail(13);post(-15,28);post(12,28);poly(steel,[-13,4],[-6,-8],[6,-8],[14,0],[6,8],[-6,8]);line(glass,2,[-7,3],[-2,-5],[4,-5],[9,1])},
  rob:({travel})=>{rail(12);disc(-10,7,5,steel);line(dark,7,[-10,6],[-5,-7],[6+travel*.4,-6]);line(yellow,4,[-10,6],[-5,-7],[6+travel*.4,-6]);disc(-5,-7,2.5,steel);line(steel,2,[6+travel*.4,-6],[9+travel*.4,1],[13+travel*.4,1]);box(7,7,8,4,glass,1)},
  dro:({travel})=>{box(-14,-11,27,23,dark);for(const [x,y] of [[-10,-7],[10,-7],[-10,8],[10,8]]){line(steel,2,[0,0],[x,y]);disc(x,y,4,glass);line(light,1,[x-3,y+travel*.16],[x+3,y-travel*.16])}box(-4,-3,8,7,steel)},
  cellFab:({travel})=>{box(-16,-15,33,29,yellow);box(-13,-12,27,23,dark);line(steel,3,[-9,6],[-5,-4],[3+travel,-4]);line(steel,3,[9,7],[4,2],[0,3]);glassPanel(-3,4,9,6)},
  kip:({travel})=>{box(-15,-12,30,25,steel,4);disc(0,-1,10,dark);disc(0,-1,8,'#706abe');for(const y of [-5,0,5])line('#c2c9ff',.6,[-6,y],[6,y]);line(light,1,[travel,-10],[travel,8])},
  sorter:({travel})=>{rail(1);box(-11,-12,22,6,steel);line(glass,3,[3,-7],[3,10],[14,12]);disc(travel,3,2.2,yellow)},
  loadgrid:()=>{box(-16,-10,32,23,dark);line(yellow,2,[-12,-4],[12,-4]);for(const x of [-9,0,9]){line(steel,2,[x,-4],[x,9]);disc(x,2,2,glass)}},
  qa:({travel})=>{rail(5);post(-11,24);post(8,24);box(-11,-13,23,5,steel);line('#75eabf',1,[travel,-8],[travel,6]);controlPanel(7,-3)},
  woh:()=>{box(-15,-10,29,23,'#d9c9a7');poly('#7a8c99',[-17,-9],[0,-17],[16,-9]);glassPanel(-11,-4,8,8);glassPanel(4,-4,8,8);box(-2,4,5,9,'#72644c',.7)},
  ver:()=>{box(-16,-11,32,24,'#a4b6a9',3);line(glass,3,[-12,9],[-12,-6],[12,-6],[12,8]);for(const x of [-7,2])box(x,-3,6,12,steel,2);disc(12,9,3,dark)},
  tor:({lift})=>{post(-16,29);post(12,29);box(-16,-15,32,5,steel);box(-11,-9,22,21,dark,1);box(-10,-8,9-lift*.25,19,'#8ca0ac',1);box(1+lift*.25,-8,9-lift*.25,19,'#8ca0ac',1);line(yellow,2,[-10,9],[10,9])},
  kom:()=>{box(-16,-13,32,26,dark);glassPanel(-13,-10,8,9);glassPanel(-4,-10,8,9);glassPanel(5,-10,8,9);for(const x of [-12,-3,6])box(x,5,6,5,steel,1)},
  furniture:()=>{box(-15,5,31,8,dark);box(-14,1,15,8,'#b78962');box(-13,-10,4,16,'#c99e73');box(4,-9,10,17,'#9b704e');line(steel,2,[1,-12],[1,4])},
  mobile:()=>{rail(12);post(-16,26);post(13,26);box(-17,-15,34,4,steel);line(yellow,2,[-4,-12],[-4,-5]);product(51,0,4,1.54)},
  fitting:({lift})=>{box(-13,8,25,6,dark);box(-16,-16,9,23,steel);box(-13,-15,23,6,steel);box(5,-10,4,10+lift,yellow);product(48,5,5,.7)},
  drill:({lift})=>{box(-14,9,28,6,dark);post(-12,25);box(-12,-15,25,7,steel);line(yellow,2,[5,-8],[5,2+lift]);box(-5,6,18,3,'#be956b',.6);disc(5,7,1,dark)},
  label:({travel})=>{rail(7);disc(-9,-7,7,steel);disc(-9,-7,2,dark);line(light,2,[-5,-4],[3,-4],[5,3]);box(3+travel*.2,0,8,8,'#bd9066');box(5+travel*.2,1,4,3,'#e8e5c5',.5)},
  servo:({lift})=>{box(-15,7,30,7,dark);box(-12,-5,14,14,steel);disc(4,2,7,glass);line(yellow,2,[4,2],[13-lift*.3,2]);glassPanel(-9,-13,14,6)},
  grid:()=>{box(-16,0,31,13,steel);box(-14,-14,6,16,dark,1);box(-13,-14,4,4,yellow,1);bars([-5,0,5,10],3,7,'#566872')},
  hub:()=>{box(-15,-9,31,23,dark);for(const x of [-12,3]){box(x,-6,9,16,steel);bars([x+1,x+4,x+7],-4,12,glass);disc(x+5,-9,3,yellow)}line(yellow,2,[-8,-10],[8,-10])},
  laminate:({lift})=>{box(-16,3,32,11,dark);box(-14,-10+lift,28,12,steel,5);glassPanel(-10,-8+lift,20,7);line(yellow,2,[14,-2+lift],[17,-2+lift],[17,8])},
  shield:({lift})=>{box(-15,-15,30,9,steel);post(-15,27);post(11,27);poly(yellow,[-10,-5+lift],[0,-2+lift],[11,-5+lift],[9,2+lift],[0,5+lift],[-8,2+lift]);box(-12,9,25,5,dark)},
  ion:()=>{box(-14,9,28,5,dark);poly(steel,[-12,-7],[5,-4],[14,-9],[14,10],[5,5],[-12,6]);box(-9,-5,9,9,glass);line(light,2,[8,-4],[8,5])},
  navcore:()=>{box(-16,2,30,10,dark);glassPanel(-15,-11,16,14);line(light,1,[-12,-3],[-8,-6],[-5,-4],[-2,-9]);controlPanel(5,2)},
  lifebox:()=>{box(-15,-12,13,24,steel,4);box(4,-12,10,24,glass,3);line(steel,3,[-8,-8],[8,-8],[8,2],[-1,2]);controlPanel(5,5)},
  cryo:()=>{box(-9,-15,19,28,steel,7);glassPanel(-6,-11,13,20);disc(0,-5,2.5,'#a5cfd9');box(-2,-1,5,8,'#77acb9',2);box(-12,10,25,5,dark)},
  colony:()=>{post(-17,29);post(13,29);box(-17,-16,34,5,yellow);box(-8,-8,18,19,steel,5);line(glass,2,[-10,-4],[10,-4]);glassPanel(-5,-2,12,7);line(yellow,2,[-1,-11],[-1,-8])},
  auto:()=>{rail(9);post(-14,27);post(10,27);box(-14,-16,28,5,steel);line('#ff6a5a',1,[-10,-2],[11,-2]);product(5,0,4,.76)},
  shp:()=>{box(-16,-10,18,24,steel);bars([-14,-10,-6],-7,16,dark);product(38,8,4,.92);box(3,-10,12,3,yellow)},
  sto:({stock})=>{
   box(-16,-13,32,28,'#20303b',3);
   for(let i=0;i<stock;i++)carton(-11+i%3*8,i<3?-9:2,6.8,7);
   for(const y of [-12,-1,10])box(-15,y,30,2,steel,.7);
   for(const x of [-15,13]){box(x,-13,2,26,'#93a4ae',.8);box(x,9,2,4,yellow,.6)}
  },
  depot:()=>{post(-15,27);post(12,27);for(const y of [-10,1,12])box(-15,y,31,2,steel);for(const [x,y] of [[-12,-8],[-4,-8],[4,3]])box(x,y,7,8,'#b78962',1)},
  prj:()=>{
   box(-17,-12,34,26,'#616f75',3);box(-14,-7,28,19,'#33444e',2);
   for(const x of [-10,-2,6])line('#56666b',1,[x,-6],[x,11]);
   for(const x of [-16,11]){box(x,-12,5,24,yellow,1);for(const y of [-8,0,8])line(dark,1.4,[x,y],[x+5,y-3]);}
   box(-16,-14,32,4,steel,1);box(-5,-13,10,2,'#a9e6ab',1);
  },
  orbitRamp:()=>{box(-16,-11,32,23,dark);line(light,2,[-14,-8],[13,-8]);line(light,2,[-14,9],[13,9]);for(const x of [-12,10])disc(x,0,3,yellow);box(-6,-5,12,10,glass,1)}
 };

 // Cover-only meshes: actual individual machine parts, projected from 3D coordinates.
 // The original 2D equipment, colours, machine tiles and gameplay are unchanged.
 function coverModel(o,working,time,stock=0){
  const faces=[],camera=[-.28,1,1.28],sun=[-.55,.38,.84];
  const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>mul(a,1/(Math.hypot(...a)||1)),mean=v=>mul(v.reduce((a,b)=>add(a,b),[0,0,0]),1/v.length);
  const project=([x,y,z])=>[x+.28*y,5+.81*y-.6328125*z];
  const tint=(hex,f)=>{
   const h=hex.slice(1),n=h.length===3?h.split('').map(v=>v+v).join(''):h;
   return 'rgb('+[0,2,4].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(n.slice(i,i+2),16)*f)))).join(',')+')';
  };
  const face=(v,color,inside,edge=true)=>{
   let normal=unit(cross(sub(v[1],v[0]),sub(v[2],v[0]))),mid=mean(v);
   if(dot(normal,sub(mid,inside))<0)normal=mul(normal,-1);
   if(dot(normal,camera)<.0001)return;
   const lambert=Math.max(0,dot(normal,unit(sun)));
   const half=unit(add(unit(sun),unit(camera)));
   const spec=Math.pow(Math.max(0,dot(normal,half)),18);
   const metal=/^#(?:c7d6df|9ca9b2|788995|8396a1|bdd1db|758390|93a4ae|707a80|dce9ee|52636e|a7b6bf|b8c7d0|e4eef3)$/i.test(color);
   const lightness=.48+.55*lambert+.16*Math.max(0,normal[2])+Math.min(.09,Math.max(0,mid[2])*.003);
   const fill=tint(color,lightness+(metal?.38:.12)*spec);
   faces.push({v,fill,stroke:edge?tint(color,.66):null,depth:dot(mid,camera),rgb:fill.match(/\d+/g).map(Number)});
  };
  const prism=(x,y,z,w,d,h,col)=>{
   const v=[[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z],[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],mid=[x+w/2,y+d/2,z+h/2];
   for(const ix of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])face(ix.map(i=>v[i]),col,mid);
  };
  const tube=(a,b,r,col,n=24,r2=r,teeth=false)=>{
   const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[2])<.9?[0,0,1]:[0,1,0])),v=cross(axis,u),mid=mean([a,b]);
   const ring=(p,radius)=>Array.from({length:n},(_,i)=>{const t=i*2*Math.PI/n,k=radius*(teeth&&i%2?.82:1);return add(p,add(mul(u,k*Math.cos(t)),mul(v,k*Math.sin(t))))});
   const p=ring(a,r),q=ring(b,r2);
   face(p,col,mid,false);face(q,col,mid,false);
   for(let i=0;i<n;i++){const j=(i+1)%n;face([p[i],p[j],q[j],q[i]],col,mid,teeth)}
  };
  const steel='#c7d6df',dark='#243240',grey='#788995',yellow='#edb95c',wood='#a27045',goldwood='#d4b17a',glass='#477b8e';
  // Bevelled housings: inset caps, sloping edges and real depth, not extruded icons.
  const bevel=(x,y,z,w,d,h,col,b=.65)=>{
   b=Math.min(b,w/4,d/4,h/3);
   const ring=(Z,k)=>[[x+k,y+k,Z],[x+w-k,y+k,Z],[x+w-k,y+d-k,Z],[x+k,y+d-k,Z]];
   const rings=[ring(z,b),ring(z+b,0),ring(z+h-b,0),ring(z+h,b)];
   const mid=[x+w/2,y+d/2,z+h/2];
   face(rings[0],col,mid,false);face(rings[3],col,mid,false);
   for(let k=0;k<3;k++)for(let i=0;i<4;i++){const j=(i+1)%4;face([rings[k][i],rings[k][j],rings[k+1][j],rings[k+1][i]],col,mid,false)}
  };
  const bolt=(x,y,z)=>tube([x,y,z],[x,y,z+.55],.55,'#dce9ee',6);
  const motor=(x,y,z)=>{
   tube([x,y,z],[x+7,y,z],3.1,grey,24);tube([x-1,y,z],[x,y,z],3.25,dark);
   for(let i=0;i<5;i++)tube([x+.6+i*1.25,y,z],[x+1+i*1.25,y,z],3.35,'#a7b6bf',24);
   tube([x+7,y,z],[x+8,y,z],2.5,steel);tube([x+8,y,z],[x+9.5,y,z],.85,steel);
  };
  const panel=(x,y,z)=>{bevel(x,y,z,7,2.5,6,dark,.35);prism(x+.7,y+2.5,z+2.7,5.6,.45,2.5,'#162e37');prism(x+1.1,y+3,z+3.2,4.7,.1,1.35,'#75c6d6');
   for(let i=0;i<3;i++)tube([x+1.3+i*1.9,y+2.5,z+1.2],[x+1.3+i*1.9,y+3,z+1.2],.48,['#a6edaa','#edb95c','#e66a52'][i],10);
  };
  const carton=(x,y,z,w,d,h)=>{prism(x,y,z,w,d,h,'#b78b5c');prism(x+w*.43,y,z+h,w*.14,d,.18,'#ead1a0')};
  const foot=(x,y)=>prism(x,y,0,4,4,5,dark);
  const table=(color=grey)=>{for(const x of [-14,10])for(const y of [-11,7]){foot(x,y);bevel(x-.4,y-.4,0,4.8,4.8,1,dark,.2)}
   prism(-14,-10,2,28,2,2,dark);prism(-14,8,2,28,2,2,dark);bevel(-16,-13,5,32,26,2.6,color);
   for(const x of [-14,14])for(const y of [-11,11])bolt(x,y,7.6);
  };
  const beam=(a,b,r,col)=>tube(a,b,r,col,10);
  const rail=(x,y,z,w,d)=>{
   prism(x,y,z,w,.85,1.4,steel);prism(x,y+d-.85,z,w,.85,1.4,steel);
   for(let xx=x+1;xx<x+w;xx+=2.7)tube([xx,y+.9,z+.55],[xx,y+d-.9,z+.55],.62,'#8396a1',12);
  };
  const log=(y,z)=>{tube([-12,y,z],[13,y,z],3.3,wood,22);for(let i=0;i<7;i++){
   const a=i*Math.PI*2/7;beam([-11.8,y+3.32*Math.cos(a),z+3.32*Math.sin(a)],[12.8,y+3.32*Math.cos(a),z+3.32*Math.sin(a)],.18,'#68492f')}
   tube([13,y,z],[13.18,y,z],3.05,'#e3bd80',24);tube([13.18,y,z],[13.24,y,z],2.1,'#aa7747',24);tube([13.24,y,z],[13.28,y,z],1.82,'#e3bd80',24);tube([13.28,y,z],[13.32,y,z],.85,'#94633d',16);
  };
  const models={
   src:()=>{
    for(const x of [-14,10]){bevel(x,-13,0,4,26,3,dark);for(const y of [-12,9]){bevel(x,y,0,3,3,19,grey);bolt(x+1.5,y+1.5,19)}}
    for(const [y,z] of [[-8,5],[0,5],[8,5],[-4,11],[4,11],[0,17]])log(y,z);
    prism(-15,-12,18,30,2,2,dark);prism(-15,10,18,30,2,2,dark);
   },
   saw:()=>{
    table('#9ca9b2');bevel(-14,-10,7.6,28,20,1,'#52636e',.3);
    tube([-14,-1,11],[-1,-1,11],2.5,wood,24);tube([-1,-1,11],[-.9,-1,11],2.25,'#e3bd80',24);
    tube([0,-.65,11],[0,.65,11],9.2,'#dce9ee',48,9.2,true);
    tube([0,.65,11],[0,1.35,11],2.8,dark,20);tube([0,1.35,11],[0,1.7,11],1.15,steel);
    motor(-11,-8,11);prism(-13,6,8.6,26,2,2.4,steel);
    for(const x of [-11,10])bolt(x,7,11);
    for(const x of [4,7,10])bevel(x,2,8.7,2.2,3.4,2.8,goldwood,.18);
    panel(6,9,8);
   },
   frm:()=>{
    table(dark);bevel(-15,-10,7.6,7,20,22,'#6f7888');
    bevel(-15,-10,26,29,17,4,steel);bevel(-6,-7,30,15,10,2.3,'#a7b6bf');
    tube([5,0,20],[5,0,29],3.6,grey);tube([5,0,15],[5,0,21],1.6,steel);
    bevel(-2,-6,13,14,12,2.6,yellow);bevel(-5,-5,8,18,10,2,'#9c7156');
    for(const x of [-1,10])tube([x,3,10],[x,3,25],.7,steel,16);
    bevel(3,-2,10,5,4,2,goldwood,.4);panel(-14,9,16);
   },
   asm:()=>{
    table('#544435');bevel(-15,-12,7.6,30,24,1,'#cba475',.25);
    tube([-10,-7,8],[-10,-7,12],5.4,grey);tube([-10,-7,12],[-10,-7,16],3.5,yellow);
    const a=[-10,-7,16],b=[-3,-6,29],e=[8,2,20];
    beam(a,b,3.2,yellow);beam(b,e,2.75,yellow);
    tube([-3,-8.5,29],[-3,-3.5,29],3.7,dark,24);tube([-3,-3.5,29],[-3,-2.9,29],2.2,steel);
    beam([-11,-5,16],[-3,-4,28],.65,dark);beam([-3,-4,28],[8,4,20],.65,dark);
    tube([8,0,20],[8,4,20],2.5,steel);tube([8,2,19],[8,2,14],1.6,steel);
    bevel(5.2,.3,13.2,5.6,3.5,1.9,dark,.25);
    for(const x of [5.5,10.5]){beam([x,2,14],[x,2,10.5],.85,steel);beam([x,2,10.5],[8+(x<8?-1:1),2,10.5],.65,steel)}
    bevel(4,-1,8.6,8,5,2,goldwood,.25);bevel(6,0,10.6,4,3,2.7,wood,.45);panel(-14,9,8);
   },
   pnt:()=>{
    bevel(-16,-13,0,32,26,3,'#b0524d');bevel(-16,-13,3,32,3,22,'#ddddda');
    bevel(-16,-10,3,3,20,22,'#ddddda');bevel(11,-10,3,5,20,22,'#a64e49');
    bevel(-16,-13,25,32,8,2,'#ddddda');bevel(-13,-10,3,24,19,1,'#646c70',.2);
    for(const y of [-8,-4,0,4,8])prism(10.65,y,8,1,1.2,13,steel);
    for(const x of [-9,0,9])prism(x-2,-9,24.5,4,6,.7,'#e4eef3');
    tube([-10,-8,20],[-6,-3,16],1.6,steel);tube([-6,-3,16],[-4,-2,14],1.2,'#e09079');
    tube([-4,-2,14],[-3,-1,13],.55,dark);bevel(-4,-2,4,8,6,4,'#c55248',.5);
    bevel(-2,-1,8,4,4,3,'#e56d56',.6);for(let n=0;n<5;n++)tube([-3+n*.45,-1+n*.42,13-n*.65],[-3+n*.45,-1+n*.42,13-n*.65+.22],.23,'#edac9a',8);
    prism(-16,10,3,32,3,2,'#b0524d');panel(10,10,16);
   },
   pck:()=>{
    table(dark);rail(-14,-8,7.8,28,17);
    carton(-13,-3,9,7,7,7);carton(6,0,9,8,8,8);
    bevel(-14,-12,8,5,5,19,'#575c63');tube([-11,-12,23],[-11,-6,23],4,'#e6d1a0');
    tube([-11,-6,23],[-11,-5.5,23],2,steel);bevel(-10,-12,25,24,7,4,'#62958a');
    beam([-10,-6,22],[1,0,20],.65,yellow);tube([1,0,22],[1,0,15],1.5,steel);
    bevel(-3,-3,13,8,6,1.4,steel,.25);carton(-3,-3,9,8,6,4);
    panel(8,-4,16);
   },
   sto:()=>{
    for(const x of [-15,13])for(const y of [-11,10]){bevel(x,y,0,2,2,26,'#93a4ae',.2);for(let z=4;z<25;z+=3)prism(x+.5,y+2,z,1,.1,.55,dark)}
    for(const z of [2,13,24]){prism(-15,-11,z,30,2,1.5,steel);prism(-15,10,z,30,2,1.5,steel);prism(-14,-9,z,28,19,1,'#20303b')}
    for(const x of [-14,14])beam([x,-9,3],[x,10,23],.55,grey);
    const count=Math.max(4,Math.min(6,stock));for(let i=0;i<count;i++)carton(-12+(i%3)*8,-6,i<3?3:14,6.5,10,7);
    for(const x of [-15,13])prism(x,10,0,2,2,4,yellow);
   },
   shp:()=>{
    bevel(-16,-11,0,15,24,4,steel);bevel(-16,-11,4,4,24,16,dark);
    for(let z=6;z<19;z+=3)prism(-12, -9,z,.35,19,.8,grey);
    rail(-11,-8,4.6,25,17);carton(4,-1,6.1,9,9,8);
    for(const x of [-12,11]){bevel(x,-11,0,3,3,6,yellow,.25);bevel(x,9,0,3,3,6,yellow,.25)}
    bevel(-16,-11,20,16,3,2,steel);panel(-15,10,12);
   },
   ers:()=>{
    bevel(-13,-11,0,26,22,3,dark);for(const x of [-13,10])for(const y of [-10,7])bevel(x,y,3,3,3,11,steel);
    const outer=[[-15,-12,16],[15,-12,16],[15,12,16],[-15,12,16]],inner=[[-7,-5,5],[7,-5,5],[7,5,5],[-7,5,5]],center=[0,0,10];
    for(let i=0;i<4;i++){const j=(i+1)%4;face([outer[i],outer[j],inner[j],inner[i]],steel,center);face([outer[j],outer[i],inner[i],inner[j]],'#52636e',add(center,[0,0,15]));beam(outer[i],outer[j],.7,steel)}
    for(const [x,y,z] of [[-8,-3,13],[-1,-4,12],[7,-2,13],[-3,5,14],[5,5,12],[0,0,16]]){const v=[[x-3,y-2,z-2],[x+3,y-2,z-2],[x+3,y+3,z-2],[x-3,y+3,z-2],[x-.7,y+.3,z+3]];for(const q of [[0,1,4],[1,2,4],[2,3,4],[3,0,4]])face(q.map(i=>v[i]),'#9aa7b0',[x,y,z])}
    rail(-5,1,2,18,8);
   },
   sme:()=>{
    bevel(-16,-12,0,32,24,4,dark);
    tube([-3,0,4],[-3,0,7],9,'#44494e',32,11);
    tube([-3,0,7],[-3,0,18.8],11,'#44494e',32);for(const z of [8,16])tube([-3,0,z],[-3,0,z+1.3],11.5,'#777b79',32);
    // Annular lip: a genuine opening with a hot interior, rather than stacked solid discs.
    const ring=(z,r)=>Array.from({length:32},(_,i)=>[-3+r*Math.cos(i*Math.PI/16),r*Math.sin(i*Math.PI/16),z]);
    const outside=ring(24,11.5),base=ring(18.8,11),inside=ring(24,7),lower=ring(19,7);
    for(let i=0;i<32;i++){const j=(i+1)%32;face([outside[i],outside[j],base[j],base[i]],'#777b79',[-3,0,21],false);face([outside[i],outside[j],inside[j],inside[i]],'#a7b6bf',[-3,0,20],false);
     const q=[inside[i],inside[j],lower[j],lower[i]],mid=mean(q);face(q,'#5d3930',[mid[0]*1.3+.9,mid[1]*1.3,mid[2]],false)}
    tube([-3,0,18.85],[-3,0,19.05],6.95,working?'#ffb251':'#d56c32',32);
    tube([-12,-8,4],[-12,-8,31],3.1,'#707a80',24);tube([-12,-8,30],[-12,-8,33],4.1,steel);
    beam([5,1,16],[13,6,8],2.5,'#b5855a');beam([5,1,17],[13,6,9],.85,'#ffb251');
    bevel(9,4,3,8,8,2.2,steel,.3);bevel(10,5,5.2,6,6,1.6,'#d56c32',.35);panel(-13,9,7);
   },
   mil:()=>{
    bevel(-16,-12,0,32,24,4,steel);bevel(-16,-12,4,32,4,26,'#b8c7d0');
    bevel(-16,-8,4,3,20,25,'#758390');bevel(10,-8,4,6,20,25,'#758390');bevel(-16,-12,29,32,9,3,steel);
    bevel(-12,-5,6,20,12,3,'#8babb4');for(let y=-4;y<7;y+=2)prism(-11,y,9,18,.55,.4,dark);
    bevel(-6,-3,9,8,6,3,'#bdd1db',.35);tube([-2,0,27],[-2,0,17],3.2,steel);
    tube([-2,0,17],[-2,0,12],1.1,grey,16);for(let i=0;i<4;i++){const a=i*Math.PI/2;beam([-2+.9*Math.cos(a),.9*Math.sin(a),12],[-2+.9*Math.cos(a+.6),.9*Math.sin(a+.6),16],.25,dark)}
    bevel(-15,-9,4,1,18,21,glass,.3);panel(6,9,14);prism(-12,8,26,22,1.2,2,'#dce9ee');
   },
   wrk:()=>{
    table('#ae825b');bevel(-15,-12,8,28,2,17,'#6d7e88');
    for(let x=-13;x<13;x+=3)for(let z=10;z<24;z+=3)prism(x,-9.9,z,.55,.15,.55,dark);
    for(const x of [-12,-7,-2]){beam([x,-9.5,12],[x,-9.5,21],.7,steel);beam([x,-9.5,21],[x+2,-9.5,21],.9,x===-7?yellow:steel)}
    bevel(7,-2,8,8,6,4,'#92a8b0');bevel(9,-1,12,5,4,2,'#445760',.3);tube([7,1,10],[4,1,10],.7,steel);
    bevel(-3,-1,8,10,3,2,wood,.35);beam([-2,0,10],[3,0,10],1.2,steel);bevel(-12,4,8,4,5,2,yellow,.3);
   }
  };
  const model=models[o.t];if(!model)return false;
  model();
  // Rasterize the projected mesh with a real per-pixel depth buffer. This prevents
  // the thin saw, arm joints, pipes and shelf beams from drawing through one another.
  const owner=c.canvas?.ownerDocument;
  const surface=owner?.createElement('canvas');
  const rc=surface?.getContext('2d');
  if(rc&&typeof rc.createImageData==='function'&&typeof c.drawImage==='function'){
   const scale=5,left=-25,top=-30,W=250,H=250;
   surface.width=W;surface.height=H;
   const image=rc.createImageData(W,H),pixels=image.data,depth=new Float32Array(W*H);depth.fill(-Infinity);
   const coords=p=>{const q=project(p);return [(q[0]-left)*scale,(q[1]-top)*scale,dot(p,camera)]};
   const edge=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
   const triangle=(a,b,d,rgb)=>{
    const area=edge(a,b,d[0],d[1]);if(Math.abs(area)<.00001)return;
    const minX=Math.max(0,Math.floor(Math.min(a[0],b[0],d[0]))),maxX=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],d[0])));
    const minY=Math.max(0,Math.floor(Math.min(a[1],b[1],d[1]))),maxY=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],d[1])));
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
     const u=edge(b,d,x+.5,y+.5)/area,v=edge(d,a,x+.5,y+.5)/area,w=1-u-v;
     if(Math.min(u,v,w)<-.00001)continue;
     const z=u*a[2]+v*b[2]+w*d[2],k=y*W+x;if(z<depth[k])continue;depth[k]=z;
     const p=k*4;pixels[p]=rgb[0];pixels[p+1]=rgb[1];pixels[p+2]=rgb[2];pixels[p+3]=255;
    }
   };
   for(const f of faces){const v=f.v.map(coords);for(let i=1;i<v.length-1;i++)triangle(v[0],v[i],v[i+1],f.rgb)}
   rc.putImageData(image,0,0);
   withState(()=>{
    const shadow=c.createRadialGradient(1,7,1,1,7,19);shadow.addColorStop(0,'#080e16a0');shadow.addColorStop(1,'#080e1600');
    c.fillStyle=shadow;c.fillRect(-20,-12,40,38);
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(surface,left,top,W/scale,H/scale);
   });
  }else{
   faces.sort((a,b)=>a.depth-b.depth);
   withState(()=>{for(const f of faces){c.beginPath();f.v.forEach((p,i)=>{const q=project(p);if(i)c.lineTo(...q);else c.moveTo(...q)});c.closePath();c.fillStyle=f.fill;c.fill()}});
  }
  return true;
 }
 function equipment(o,working,time,stock=0,cover3D=false){
  if(cover3D&&coverModel(o,working,time,stock))return true;
  const paint=machines[o.t];
  if(!paint)return false;
  paint({working,stock,lift:working?(Math.sin(time*6)+1)*3:0,travel:working?Math.sin(time*4)*5:0,angle:working?time*14:0});
  return true;
 }

 function conveyor(type,trim='#9baeba'){
  box(-15,-7,30,14,dark,2);
  box(-15,-7,30,2,trim,.7);box(-15,5,30,2,trim,.7);
  for(const x of [-12,-6,0,6,12])line('#7690a1',1.2,[x,-4],[x,4]);
  if(type==='tunnel'){
   poly('#a28560',[-10,4],[-10,-4],[-6,-9],[6,-9],[10,-4],[10,4],[7,4],[7,-3],[4,-6],[-4,-6],[-7,-3],[-7,4]);
   line(steel,1.8,[-3,0],[0,3],[3,0]);
   return;
  }
  line(steel,1.8,[-6,0],[8,0]);poly(steel,[9,0],[4,-3],[4,3]);
  if(type==='fast'||type==='express')line(yellow,1.6,[-11,-2],[-8,0],[-11,2]);
  if(type==='sort'||type==='smart')line('#aae4cc',1.5,[-1,0],[3,4],[8,4]);
 }

 function forklift(loaded){
  box(-18,-9,38,21,'#1119',4);
  for(const x of [-12,3])for(const y of [-10,7])box(x,y,7,4,'#20272c',1.5);
  box(-16,-8,23,16,yellow,4);box(-15,-6,6,12,'#bb7c31',2);
  box(-8,-7,13,14,'#404c54',2);glassPanel(-7,-6,10,12);
  box(4,-10,4,20,dark,1);
  for(const y of [-5,3])box(7,y,14,2,steel,1);
  if(loaded){box(10,-7,12,14,'#b78351',1);box(14,-7,3,14,'#e6c08d',.5)}
 }
 return {equipment,forklift,conveyor};
}
