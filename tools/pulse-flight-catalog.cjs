/* Named flight phrases: route profile + independent architectural grammar. */
'use strict';
const beatArchitecture=require('./pulse-beat-architecture.cjs');
const phrases=Object.freeze([
  {
    "id": "ship-rise",
    "mode": "ship",
    "name": "Long ascent",
    "family": "ascent",
    "profile": [
      280,
      280,
      260,
      210,
      160,
      100,
      85,
      150,
      194
    ],
    "geometry": "terraces",
    "widths": [
      3,
      3,
      4,
      4,
      5
    ],
    "gap": 1,
    "minDifficulty": 0
  },
  {
    "id": "ship-dive",
    "mode": "ship",
    "name": "Controlled dive",
    "family": "descent",
    "profile": [
      105,
      105,
      145,
      190,
      240,
      290,
      300,
      250,
      194
    ],
    "geometry": "terraces",
    "widths": [
      5,
      4,
      4,
      3
    ],
    "gap": 1,
    "minDifficulty": 0
  },
  {
    "id": "ship-s",
    "mode": "ship",
    "name": "S-bend chambers",
    "family": "slalom",
    "profile": [
      194,
      260,
      290,
      250,
      150,
      90,
      120,
      240,
      194
    ],
    "geometry": "chambers",
    "widths": [
      5,
      2,
      6,
      2
    ],
    "gap": 2,
    "minDifficulty": 0
  },
  {
    "id": "ship-islands",
    "mode": "ship",
    "name": "Suspended islands",
    "family": "islands",
    "profile": [
      194,
      100,
      110,
      270,
      280,
      140,
      110,
      250,
      194
    ],
    "geometry": "islands",
    "widths": [
      3,
      4,
      2,
      5
    ],
    "gap": 2,
    "minDifficulty": 1
  },
  {
    "id": "ship-rotors",
    "mode": "ship",
    "name": "Machine chamber",
    "family": "rotors",
    "profile": [
      194,
      250,
      260,
      130,
      100,
      150,
      280,
      245,
      194
    ],
    "geometry": "rotors",
    "widths": [
      3,
      2,
      5,
      3
    ],
    "gap": 2,
    "minDifficulty": 1
  },
  {
    "id": "ship-arches",
    "mode": "ship",
    "name": "Alternating arches",
    "family": "arches",
    "profile": [
      194,
      95,
      190,
      290,
      190,
      95,
      190,
      290,
      194
    ],
    "geometry": "arches",
    "widths": [
      4,
      4,
      3
    ],
    "gap": 1,
    "minDifficulty": 2
  },
  {
    "id": "wave-diamond",
    "mode": "wave",
    "name": "Diamond chain",
    "family": "zigzag",
    "profile": [
      194,
      90,
      194,
      290,
      194,
      90,
      194,
      290,
      194
    ],
    "geometry": "terraces",
    "widths": [
      2,
      3,
      2,
      3
    ],
    "gap": 0,
    "minDifficulty": 0
  },
  {
    "id": "wave-long",
    "mode": "wave",
    "name": "Long diagonal shafts",
    "family": "ascent",
    "profile": [
      280,
      270,
      190,
      95,
      85,
      150,
      240,
      290,
      194
    ],
    "geometry": "terraces",
    "widths": [
      2,
      2,
      3,
      2
    ],
    "gap": 0,
    "minDifficulty": 0
  },
  {
    "id": "wave-short",
    "mode": "wave",
    "name": "Short zigzag gates",
    "family": "zigzag",
    "profile": [
      194,
      100,
      285,
      110,
      290,
      95,
      280,
      125,
      194
    ],
    "geometry": "arches",
    "widths": [
      2,
      2,
      2,
      3
    ],
    "gap": 1,
    "minDifficulty": 2
  },
  {
    "id": "wave-pockets",
    "mode": "wave",
    "name": "Open precision pockets",
    "family": "chambers",
    "profile": [
      194,
      270,
      270,
      100,
      100,
      280,
      280,
      130,
      194
    ],
    "geometry": "chambers",
    "widths": [
      2,
      5,
      2,
      6
    ],
    "gap": 2,
    "minDifficulty": 1
  },
  {
    "id": "wave-island",
    "mode": "wave",
    "name": "Prism islands",
    "family": "islands",
    "profile": [
      194,
      100,
      275,
      275,
      100,
      190,
      290,
      100,
      194
    ],
    "geometry": "islands",
    "widths": [
      3,
      2,
      3,
      4
    ],
    "gap": 1,
    "minDifficulty": 1
  },
  {
    "id": "ufo-stairs",
    "mode": "ufo",
    "name": "Ascending jump cascade",
    "family": "ascent",
    "profile": [
      290,
      280,
      230,
      190,
      140,
      90,
      90,
      160,
      194
    ],
    "geometry": "terraces",
    "widths": [
      4,
      3,
      4,
      3
    ],
    "gap": 1,
    "minDifficulty": 0
  },
  {
    "id": "ufo-fall",
    "mode": "ufo",
    "name": "Long fall and recovery",
    "family": "descent",
    "profile": [
      110,
      110,
      140,
      210,
      275,
      300,
      220,
      130,
      194
    ],
    "geometry": "chambers",
    "widths": [
      5,
      5,
      2,
      4
    ],
    "gap": 2,
    "minDifficulty": 0
  },
  {
    "id": "ufo-pairs",
    "mode": "ufo",
    "name": "Paired jump windows",
    "family": "slalom",
    "profile": [
      194,
      260,
      160,
      160,
      280,
      170,
      170,
      280,
      194
    ],
    "geometry": "arches",
    "widths": [
      3,
      3,
      4,
      2
    ],
    "gap": 1,
    "minDifficulty": 1
  },
  {
    "id": "ufo-hangar",
    "mode": "ufo",
    "name": "Hangar with rotor islands",
    "family": "rotors",
    "profile": [
      194,
      120,
      110,
      240,
      280,
      180,
      90,
      250,
      194
    ],
    "geometry": "rotors",
    "widths": [
      4,
      2,
      5,
      3
    ],
    "gap": 2,
    "minDifficulty": 1
  },
  {
    "id": "ufo-canopy",
    "mode": "ufo",
    "name": "Low canopy and rebound",
    "family": "islands",
    "profile": [
      194,
      290,
      275,
      240,
      110,
      100,
      270,
      240,
      194
    ],
    "geometry": "islands",
    "widths": [
      5,
      3,
      3,
      2
    ],
    "gap": 2,
    "minDifficulty": 1
  }
,
 {id:'swing-arc',mode:'swing',name:'Wide pendulum arcs',family:'slalom',profile:[194,270,240,100,95,220,280,150,194],geometry:'arches',widths:[4,3,5,3],gap:1,minDifficulty:0},
 {id:'swing-shafts',mode:'swing',name:'Rising shaft chambers',family:'ascent',profile:[260,250,180,90,120,240,290,220,194],geometry:'chambers',widths:[3,5,2,4],gap:2,minDifficulty:0},
 {id:'swing-rotors',mode:'swing',name:'Pendulum rotor gallery',family:'rotors',profile:[194,100,270,130,280,100,260,150,194],geometry:'rotors',widths:[3,4,2,5],gap:1,minDifficulty:1},
 {id:'swing-islands',mode:'swing',name:'Suspended prism chambers',family:'islands',profile:[194,290,210,90,270,190,100,280,194],geometry:'islands',widths:[4,2,5,3],gap:1,minDifficulty:2}
].map(p=>Object.freeze({...p,profile:Object.freeze(p.profile),widths:Object.freeze(p.widths)})));
function choose(mode,difficulty,used,random,forced){
 if(forced){const p=phrases.find(p=>p.id===forced&&p.mode===mode);if(!p)throw Error('Invalid flight phrase '+forced+' for '+mode);return p}
 const last=used.at(-1),pool=phrases.filter(p=>p.mode===mode&&p.minDifficulty<=difficulty);
 return pool.map(p=>({p,repeats:used.filter(q=>q.id===p.id).length,family:used.filter(q=>q.family===p.family).length,adjacent:last?.family===p.family?1:0,r:random()})).sort((a,b)=>a.repeats-b.repeats||a.adjacent-b.adjacent||a.family-b.family||a.r-b.r)[0].p;
}
// Fit a sloped boundary to the entire delayed-input envelope, including the
// horizontal extent of the player. A line is moved outward until every sample fits.
function diagonalWall(side,pos,w,range,margin,style,phraseId){
 const C=54,F=372,top=side==='top',bound=top?C:F;
 const near=(x)=>range.reduce((a,b)=>Math.abs(b.x+16-x)<Math.abs(a.x+16-x)?b:a);
 const edge=s=>top?s.top-margin:s.bottom+margin;
 let e0=edge(near(pos)),e1=edge(near(pos+w)),correction=0;
 const line=x=>e0+(e1-e0)*(x-pos)/w;
 for(const s of range){
  const l=Math.max(pos,s.x),r=Math.min(pos+w,s.x+32);if(r<l)continue;
  const max=Math.max(line(l),line(r)),min=Math.min(line(l),line(r));
  correction=Math.max(correction,top?max-edge(s):edge(s)-min);
 }
 e0+=top?-correction:correction;e1+=top?-correction:correction;
 const clamp=v=>Math.max(C,Math.min(F,v));
 e0=clamp(top?Math.floor(e0):Math.ceil(e0));e1=clamp(top?Math.floor(e1):Math.ceil(e1));
 const y=top?C:Math.min(e0,e1),h=top?Math.max(e0,e1)-C:F-y;
 if(h<8||w<8)return null;
 const vertices=top?[[0,0],[w,0],[w,e1-y],[0,e0-y]]:[[0,e0-y],[w,e1-y],[w,F-y],[0,F-y]];
 return {type:'hazard',x:pos,y,w,h,side,style,flightPhrase:phraseId,vertices};
}

function geometry(phrase,snapshots,section,difficulty,style,{rhythm=false,bpm}={}){
 const out=[],alignments=[],T=32,F=372,C=54,margin=difficulty<3?30:difficulty<6?23:difficulty<9?17:12;
 let pos=section.start+5*T,j=0;
 const stop=section.end-5*T;
 function add(type,x,y,w,h,side){if(w>=8&&h>=8)out.push({type,x,y,w,h,side,style,flightPhrase:phrase.id})}
 while(pos<stop){
  const originalWidth=Math.min(phrase.widths[j%phrase.widths.length]*T,stop-pos);
  const adjusted=beatArchitecture.gateWidth(pos,originalWidth,stop,section,snapshots[0],bpm,rhythm);
  const w=adjusted.width;
  const range=snapshots.filter(p=>p.x+32>=pos&&p.x<=pos+w);
  if(!range.length)break;
  const top=Math.max(C,Math.floor((Math.min(...range.map(p=>p.top))-margin)/4)*4);
  const bottom=Math.min(F,Math.ceil((Math.max(...range.map(p=>p.bottom))+margin)/4)*4);
  const a=top-C,b=F-bottom;
  const wall=(side)=>{
   if(phrase.mode==='wave'){
    const o=diagonalWall(side,pos,w,range,margin,style,phrase.id);
    if(o)out.push(o);return;
   }
   if(side==='top')add('hazard',pos,C,w,a,side);else add('hazard',pos,bottom,w,b,side);
  };
  function island(side){
   const h=side==='top'?a:b;
   if(h<48){wall(side);return}
   const size=Math.min(40,h-20),y=side==='top'?top-size:bottom;
   add('hazard',pos,y,w,size,'island');
   if(j%2===0){if(side==='top')add('hazard',pos,C,Math.min(w,16),y-C,'top');else add('hazard',pos,y+size,Math.min(w,16),F-y-size,'bottom')}
  }
  function rotor(side){
   const h=side==='top'?a:b,size=Math.min(48,Math.floor((h-12)/4)*4,w-8);
   if(size<24){wall(side);return}
   const y=side==='top'?top-size:bottom;
   add('saw',pos+(w-size)/2,y,size,size,'island');
   if(side==='top')add('hazard',pos,C,w,Math.max(0,y-C-12),'top');
   else add('hazard',pos,y+size+12,w,Math.max(0,F-y-size-12),'bottom');
  }
  if(phrase.geometry==='islands'){island(j%2?'top':'bottom');wall(j%2?'bottom':'top')}
  else if(phrase.geometry==='rotors'){rotor(j%2?'top':'bottom');wall(j%2?'bottom':'top')}
  else if(phrase.geometry==='arches'){
   // Alternating narrow piers and wider lintels, with no overlapping solids.
   if(phrase.mode!=='wave'&&j%2===0&&a>=36){add('hazard',pos,C,w,a-16,'top');add('hazard',pos,C+a-16,Math.min(w,20),16,'top')}else wall('top');
   wall('bottom')
  }
  else if(phrase.geometry==='chambers'){if(j%3===1){island(a>b?'top':'bottom');wall(a>b?'bottom':'top')}else{wall('top');wall('bottom')}}
  else{wall('top');wall('bottom')}
  if(adjusted.alignment)alignments.push({gate:j,...adjusted.alignment});
  pos+=w+phrase.gap*T;j++;
 }
 return {objects:out.sort((a,b)=>a.x-b.x),gates:j,alignments};
}
module.exports={phrases,choose,geometry};
