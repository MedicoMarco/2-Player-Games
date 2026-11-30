/* Authored orb phrases for the official campaign only.
 * [section, gap tile, gap width, [[orb tile, height above ground, impulse], ...]]
 * Pink = short boost, gold = medium boost, coral = high boost.
 */
(function(root){
'use strict';
const phrases=[
 [2,41,5,[[39,64,850]]],
 [0,36,5,[[34,64,850]]],
 [2,19,6,[[17,58,790]]],
 [4,19,10,[[17,62,660],[21,104,790]]],
 [3,35,10,[[33,62,660],[37,104,790]]],
 [3,50,11,[[48,58,620],[53,103,730]]],
 [0,52,10,[[50,62,660],[54,104,790]]],
 [1,47,11,[[45,58,620],[50,103,730]]],
 [0,50,11,[[48,58,620],[53,103,730]]],
 [1,48,11,[[46,58,620],[51,103,730]]],
 [0,48,12,[[46,60,730],[52,125,740]]],
 [0,47,14,[[45,62,660],[50,110,620],[55,151,740]]]
];
const variant=v=>v<=660?'pink':v>=820?'red':'gold';
function apply(level,index){
 if(level.layoutVersion!==4||level.custom)return level;
 const [j,gapTile,gapWidth,rings]=phrases[index],sec=level.sections[j],x=sec.start+gapTile*32,first=sec.start+rings[0][0]*32;
 if(!level.gaps.some(g=>g.x===x))throw Error('Orb phrase gap missing: '+level.name);
 const objects=level.objects.filter(o=>!(o.type==='orb'&&Math.abs(o.x-first)<10)).map(o=>o.type==='orb'?{...o,variant:variant(o.strength)}:o);
 rings.forEach(([tile,height,strength],i)=>objects.push({type:'orb',x:sec.start+tile*32+5,w:22,h:22,y:372-height-11,strength,variant:variant(strength),phrase:index,phraseOrder:i+1,phraseTotal:rings.length}));
 return {...level,objects:objects.sort((a,b)=>a.x-b.x),gaps:level.gaps.map(g=>g.x===x?{...g,w:gapWidth*32}:g),layoutVersion:5};
}
root.PulseOrbPhrases={apply,phrases};
})(typeof window==='object'?window:globalThis);
