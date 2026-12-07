function lastApi(){
 const target=[1,0,0,1,0,1],coupling=[[0,1],[1],[2,4],[3],[4],[5]],outer=["hunter","fish","bird","dragon","crown","tree"],inner=["sun","moon","star","comet","cloud","ring"];
 const objects={A:["shutters","diagram","gate","window","shelf","desk","lamp","chest","globe","rug","door","plant","clock","curtain"],B:["clockwork","diagram","gate","window","shelf","desk","lamp","chest","globe","rug","door","plant","clock","curtain"]};
 function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string"||!seed)throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,windows:Array.from({length:6},(_,i)=>(h>>>i)&1),rings:[h%6,(h>>>5)%6]}}
 function initial(d){return {seen:[],windows:d.windows.slice(),rings:d.rings.slice(),solved:false,inserted:false,angle:0,confirmed:false}}
 function toggle(w,i){return w.map((v,j)=>coupling[i].includes(j)?1-v:v)}
 function ringMatch(r){return r[0]===2&&r[1]===4}
 function reduce(d,s,a,k={}){
 if(!a||typeof a.type!=="string")return s;
 if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
 if(!s.solved){
 if(d.role==="A"&&a.type==="shutter"&&s.seen.includes("shutters")&&Number.isInteger(a.index)&&a.index>=0&&a.index<6)return {...s,windows:toggle(s.windows,a.index)};
 if(d.role==="A"&&a.type==="check"&&s.seen.includes("shutters")&&s.windows.join()===target.join())return {...s,solved:true};
 if(d.role==="B"&&a.type==="ring"&&s.seen.includes("clockwork")&&[0,1].includes(a.index)){const rings=s.rings.slice();rings[a.index]=(rings[a.index]+1)%6;return {...s,rings}}
 if(d.role==="B"&&a.type==="check"&&s.seen.includes("clockwork")&&ringMatch(s.rings))return {...s,solved:true};
 }
 if(s.confirmed||!s.seen.includes("gate"))return s;
 const item=d.role==="A"?"03-A04:item":"03-B04:item";
 if(a.type==="insert"&&!s.inserted&&a.item===item&&k.items?.includes(item))return {...s,inserted:true};
 if(a.type==="rotate"&&s.inserted)return {...s,angle:(s.angle+1)%4};
 if(a.type==="confirm"&&s.solved&&s.inserted&&k.items?.includes(item)&&k.prerequisitesSolved===true&&(d.role==="A"?k.clue==="Sternzeit: Lichtkanal rechts"&&s.angle===1:k.clue==="Offene Fenster: oben links · Mitte · unten rechts"&&s.angle===2&&k.westConfirmed===true))return {...s,confirmed:true};
 return s
 }
 function reward(d,s){return {solved:[...(s.solved?["03-"+d.role+"05"]:[]),...(s.confirmed?["03-"+d.role+"10"]:[])],item:null,clue:s.solved?{id:"03-"+d.role+"05",text:d.role==="A"?"Offene Fenster: oben links · Mitte · unten rechts":"Sternzeit: Lichtkanal rechts"}:null}}
 function solve(d){if(d.role==="A"){let w=d.windows.slice(),path=[{type:"inspect",id:"diagram"},{type:"inspect",id:"shutters"}];for(let i=0;i<6;i++)if(w[i]!==target[i]){path.push({type:"shutter",index:i});w=toggle(w,i)}return [...path,{type:"check"}]}return [{type:"inspect",id:"diagram"},{type:"inspect",id:"clockwork"},...[2,4].flatMap((v,index)=>Array.from({length:(v-d.rings[index]+6)%6},()=>({type:"ring",index}))),{type:"check"}]}
 function gatePath(d){return [{type:"inspect",id:"gate"},{type:"insert",item:d.role==="A"?"03-A04:item":"03-B04:item"},...Array.from({length:d.role==="A"?1:2},()=>({type:"rotate"})),{type:"confirm"}]}
 return {generate,initial,reduce,reward,solve,gatePath,objects,target,coupling,outer,inner,toggle,ringMatch};
}
export const Last=lastApi();
