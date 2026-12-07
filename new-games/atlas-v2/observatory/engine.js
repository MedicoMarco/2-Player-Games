function api(){
 const objects={A:["mirror","runes","wall","lenses","lamp","table","shelf","window","curtain","globe","plant","chest","rug","door","clock"],B:["starwindow","charts","legend","frames","sidelamp","telescope","shelf","window","curtain","globe","plant","chest","rug","door","clock"]};
 const runes=["fork","hook","wing"],lens=["circle","crescent","triangle"];
 // Polar positions are clockwise, 0 top. Different angular distances make only one card fit.
 const cards=[{foot:4,head:1,extra:[0,6]},{foot:0,head:2,extra:[3,5]},{foot:6,head:1,extra:[2,4]},{foot:2,head:3,extra:[5,7]}];
 // Only card 2 (zero-based) has angular separation 3; card 0 has separation 5.
 const starTarget={foot:6,head:1};
 function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string"||!seed||seed.length>128)throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,rune:runes[h%3],frame:(h>>>4)%3,rotation:(h>>>7)%8}}
 function initial(d){return {seen:[],mirrored:false,rune:null,runeSolved:false,light:false,lens:null,lensFound:false,chart:null,angle:d.rotation,starsSolved:false,sideLight:false,frame:null,clips:[false,false],frameFound:false}}
 function starMatch(card,angle){const c=cards[card];return !!c&&(c.foot+angle)%8===starTarget.foot&&(c.head+angle)%8===starTarget.head}
 function reduce(d,s,a){if(!a||typeof a.type!=="string")return s;
  if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
  if(d.role==="A"){
   if(a.type==="mirror"&&s.seen.includes("mirror")&&!s.mirrored)return {...s,mirrored:true};
   if(a.type==="rune"&&s.seen.includes("runes")&&!s.runeSolved&&runes.includes(a.id))return {...s,rune:a.id};
   if(a.type==="confirm-rune"&&s.mirrored&&s.rune===d.rune&&!s.runeSolved)return {...s,runeSolved:true};
   if(a.type==="light"&&s.seen.includes("lamp")&&!s.lensFound)return {...s,light:!s.light};
   if(a.type==="lens"&&s.seen.includes("lenses")&&!s.lensFound&&lens.includes(a.id))return {...s,lens:a.id};
   if(a.type==="release-lens"&&s.seen.includes("lenses")&&s.light&&s.lens==="crescent"&&!s.lensFound)return {...s,lensFound:true};
  }else{
   if(a.type==="chart"&&s.seen.includes("charts")&&!s.starsSolved&&Number.isInteger(a.index)&&a.index>=0&&a.index<cards.length)return {...s,chart:a.index};
   if(a.type==="rotate"&&s.seen.includes("starwindow")&&s.chart!==null&&!s.starsSolved)return {...s,angle:(s.angle+1)%8};
   if(a.type==="confirm-stars"&&s.seen.includes("starwindow")&&!s.starsSolved&&starMatch(s.chart,s.angle))return {...s,starsSolved:true};
   if(a.type==="side-light"&&s.seen.includes("sidelamp")&&!s.frameFound)return {...s,sideLight:!s.sideLight};
   if(a.type==="frame"&&s.seen.includes("frames")&&!s.frameFound&&[0,1,2].includes(a.index))return {...s,frame:a.index,clips:s.frame===a.index?s.clips:[false,false]};
   if(a.type==="clip"&&s.sideLight&&s.frame===d.frame&&!s.frameFound&&[0,1].includes(a.index)){const clips=s.clips.slice();clips[a.index]=true;return {...s,clips}}
   if(a.type==="lift"&&s.sideLight&&s.frame===d.frame&&s.clips.every(Boolean)&&!s.frameFound)return {...s,frameFound:true};
  }return s
 }
 function reward(d,s){return d.role==="A"?{solved:[...(s.runeSolved?["03-A01"]:[]),...(s.lensFound?["03-A02"]:[])],clue:s.runeSolved?{id:"03-A01",text:"Originalrune: "+d.rune}:null,item:s.lensFound?{id:"03-A02:item",name:"Halbmondlinse"}:null}:{solved:[...(s.starsSolved?["03-B01"]:[]),...(s.frameFound?["03-B02"]:[])],clue:s.starsSolved?{id:"03-B01",text:"Doppelstern oben rechts"}:null,item:s.frameFound?{id:"03-B02:item",name:"Sternfolienfragment"}:null}}
 function solutions(){const out=[];for(let i=0;i<cards.length;i++)for(let angle=0;angle<8;angle++)if(starMatch(i,angle))out.push({i,angle});return out}
 function solve(d){const t=solutions()[0];return d.role==="A"?[{type:"inspect",id:"wall"},{type:"inspect",id:"mirror"},{type:"mirror"},{type:"inspect",id:"runes"},{type:"rune",id:d.rune},{type:"confirm-rune"},{type:"inspect",id:"lamp"},{type:"light"},{type:"inspect",id:"lenses"},{type:"lens",id:"crescent"},{type:"release-lens"}]:[{type:"inspect",id:"legend"},{type:"inspect",id:"charts"},{type:"chart",index:t.i},{type:"inspect",id:"starwindow"},...Array.from({length:(t.angle-d.rotation+8)%8},()=>({type:"rotate"})),{type:"confirm-stars"},{type:"inspect",id:"sidelamp"},{type:"side-light"},{type:"inspect",id:"frames"},{type:"frame",index:d.frame},{type:"clip",index:0},{type:"clip",index:1},{type:"lift"}]}
 return {generate,initial,reduce,reward,solve,solutions,objects,runes,lens,cards,starTarget}
}
export const Observatory=api();
