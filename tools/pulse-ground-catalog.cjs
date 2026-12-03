/* Named, reusable ground-geometry catalog. Runtime certification still required for every placement. */
'use strict';
const legacy=[["Terraced ascent","vertical"],["Suspended bridge","bridge"],["Overhang approach","ceiling"],["Pad staircase","pad"],["Spiked ledges","hazard"],["Orb chasm","orb"],["Tower crossing","vertical"],["Double canopy","ceiling"],["Spiked summit","hazard"],["Stepped pit","bridge"],["Wide terraces","vertical"],["Canopy jump","ceiling"],["Low bridge","bridge"],["Tall canopy","ceiling"],["Two-span bridge","bridge"],["Launch tower","pad"],["High beam","ceiling"],["Suspended ceiling","ceiling"],["Rotor gate","hazard"],["Raised bridge","bridge"],["Overhead gallery","ceiling"],["Single terrace","vertical"]];
const additions=[
  {
    "id": 22,
    "name": "Aqueduct",
    "family": "bridge",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 23,
    "name": "Low gallery",
    "family": "ceiling",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 24,
    "name": "Guarded tower",
    "family": "hazard",
    "minDifficulty": 2,
    "modes": [
      "cube"
    ]
  },
  {
    "id": 25,
    "name": "Split canyon",
    "family": "bridge",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 26,
    "name": "Launch balcony",
    "family": "pad",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 27,
    "name": "Crossbeam descent",
    "family": "ceiling",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 29,
    "name": "Saw trench",
    "family": "hazard",
    "minDifficulty": 1,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 30,
    "name": "Buttresses",
    "family": "vertical",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 31,
    "name": "Overhead rotor",
    "family": "ceiling",
    "minDifficulty": 0,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 32,
    "name": "Orb arch",
    "family": "orb",
    "minDifficulty": 2,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 34,
    "name": "Broken viaduct",
    "family": "bridge",
    "minDifficulty": 1,
    "modes": [
      "cube",
      "robot"
    ]
  },
  {
    "id": 36,
    "name": "Reactor steps",
    "family": "hazard",
    "minDifficulty": 1,
    "modes": [
      "cube",
      "robot"
    ]
  }
];
additions.push(...[{"id":38,"name":"Ramp summit","family":"ramp","minDifficulty":0,"modes":["cube","robot"]},{"id":39,"name":"Sloped bridge","family":"ramp","minDifficulty":0,"modes":["cube","robot"]},{"id":40,"name":"Double rise","family":"ramp","minDifficulty":1,"modes":["cube","robot"]},{"id":41,"name":"Rotor incline","family":"ramp","minDifficulty":1,"modes":["cube","robot"]},{"id":42,"name":"Inclined launch","family":"ramp","minDifficulty":1,"modes":["cube","robot"]},{"id":43,"name":"Reverse valley","family":"ramp","minDifficulty":0,"modes":["cube","robot"]}]);
additions.push({id:44,name:'Gravity transfer chamber',family:'gravity',minDifficulty:0,modes:['cube','robot'],special:true});
additions.push({id:45,name:'Dash bridge',family:'dash',minDifficulty:0,modes:['cube','robot'],special:true});
const motifs=Object.freeze([...legacy.map(([name,family],id)=>({id,name,family,minDifficulty:0,modes:['cube','robot']})),...additions].map(m=>Object.freeze({...m,modes:Object.freeze(m.modes)})));
const byId=id=>motifs.find(m=>m.id===id);
function candidates({mode,difficulty,used,random,specialInteractions=false}){
 const last=byId(used.at(-1)),familyCounts=new Map();
 for(const id of used){const family=byId(id)?.family;if(family)familyCounts.set(family,(familyCounts.get(family)||0)+1)}
 return motifs.filter(m=>m.modes.includes(mode)&&m.minDifficulty<=difficulty&&(!m.special||specialInteractions)).map(m=>({
  id:m.id,specialPriority:specialInteractions&&m.special?0:1,repeat:used.filter(id=>id===m.id).length,
  familyRepeat:familyCounts.get(m.family)||0,
  adjacent:last?.family===m.family?1:0,shuffle:random()
 })).sort((a,b)=>a.repeat-b.repeat||a.specialPriority-b.specialPriority||a.adjacent-b.adjacent||a.familyRepeat-b.familyRepeat||a.shuffle-b.shuffle).map(m=>m.id);
}
module.exports={motifs,byId,candidates};
