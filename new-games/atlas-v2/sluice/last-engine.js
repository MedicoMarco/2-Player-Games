function lastApi(){
 const targetA=[1,3,0],targetB=["single-left","double","single-right"],models=["single-left","double","single-right"];
 const common=["gate","diagram","window","bench","lamp","crate","plant","door","gauge","shelf","rope","barrel"];
 const objects={A:[...common,"buoys"],B:[...common,"bridge","pontons"]};
 function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string")throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,angles:[h%4,(h>>>3)%4,(h>>>6)%4],pieces:models.slice(h%3).concat(models.slice(0,h%3))}}
 function initial(d){return {seen:[],angles:d.angles.slice(),slots:[null,null,null],solved:false,installed:false,choice:null,confirmed:false}}
 function reduce(d,s,a,k={}){
 if(!a||typeof a.type!=="string")return s;
 if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
 if(!s.solved){
 if(d.role==="A"&&a.type==="turn"&&s.seen.includes("buoys")&&[0,1,2].includes(a.index)){const angles=s.angles.slice();angles[a.index]=(angles[a.index]+1)%4;return {...s,angles}}
 if(d.role==="A"&&a.type==="test"&&s.seen.includes("buoys")&&s.angles.every((v,i)=>v===targetA[i]))return {...s,solved:true};
 if(d.role==="B"&&a.type==="place"&&s.seen.includes("pontons")&&s.seen.includes("bridge")&&models.includes(a.id)&&[0,1,2].includes(a.index)){const slots=s.slots.map(v=>v===a.id?null:v);slots[a.index]=a.id;return {...s,slots}}
 if(d.role==="B"&&a.type==="remove"&&s.seen.includes("bridge")&&[0,1,2].includes(a.index)){const slots=s.slots.slice();slots[a.index]=null;return {...s,slots}}
 if(d.role==="B"&&a.type==="test"&&s.seen.includes("bridge")&&s.slots.every((v,i)=>v===targetB[i]))return {...s,solved:true};
 }
 if(s.confirmed||!s.seen.includes("gate"))return s;
 const item=d.role==="A"?"02-A04:item":"02-B04:item";
 if(a.type==="insert"&&!s.installed&&a.item===item&&k.items?.includes(item))return {...s,installed:true};
 if(a.type==="choose"&&["north","east","south","west"].includes(a.id))return {...s,choice:a.id};
 if(a.type==="confirm"&&s.solved&&s.installed&&k.items?.includes(item)&&k.prerequisitesSolved===true&&
 (d.role==="A"?k.clue==="Brückenfreigabe: Westtor"&&s.choice==="west":k.clue==="Südtor gekennzeichnet"&&s.choice==="south"&&k.westConfirmed===true))return {...s,confirmed:true};
 return s
 }
 function reward(d,s){return {solved:[...(s.solved?["02-"+d.role+"05"]:[]),...(s.confirmed?["02-"+d.role+"10"]:[])],item:null,clue:s.solved?{id:"02-"+d.role+"05",text:d.role==="A"?"Südtor gekennzeichnet":"Brückenfreigabe: Westtor"}:null}}
 function solve(d){return d.role==="A"?[{type:"inspect",id:"diagram"},{type:"inspect",id:"buoys"},...targetA.flatMap((v,index)=>Array.from({length:(v-d.angles[index]+4)%4},()=>({type:"turn",index}))),{type:"test"}]:[{type:"inspect",id:"diagram"},{type:"inspect",id:"pontons"},{type:"inspect",id:"bridge"},...targetB.map((id,index)=>({type:"place",id,index})),{type:"test"}]}
 function gatePath(d){return [{type:"inspect",id:"gate"},{type:"insert",item:d.role==="A"?"02-A04:item":"02-B04:item"},{type:"choose",id:d.role==="A"?"west":"south"},{type:"confirm"}]}
 return {generate,initial,reduce,reward,solve,gatePath,objects,models}
}
export const Last=lastApi();
