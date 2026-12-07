function followApi(){
 const symbols=["sun","tower","wave","moon"],cords=["gold","red","blue"];
 const objects={A:["window","relief","lock","shelf","plant","vase","rug","bench","lamp","portrait","table","books","door","banner"],B:["rack","relief","lamp","rug","lock","shelf","plant","vase","bench","portrait","table","books","door","banner"]};
 function generate(role,seed){if(!["A","B"].includes(role)||typeof seed!=="string"||!seed)throw Error("Bad room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;return {role,symbols:symbols.slice(),cords:cords.slice(),holes:[0,1,3].map(x=>(x+h%4)%4).sort(),target:h%4,eye:(h>>>4)%2}}
 function initial(d){return {seen:[],dials:[3,3,3],hooks:[null,null,null],coop:false,inserted:false,angle:(d.target+1)%4,lit:false,rug:false,opened:false,collected:false}}
 function aligned(d,s){return [0,1,3].map(x=>(x+s.angle)%4).sort().join()===d.holes.join()}
 function reduce(d,s,a,k={}){
  if(!a)return s;const role=d.role;
  if(a.type==="inspect"&&objects[role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
  if(a.type==="rotate"&&role==="A"&&!s.coop&&s.seen.includes("window")&&Number.isInteger(a.index)&&a.index>=0&&a.index<3){const dials=s.dials.slice();dials[a.index]=(dials[a.index]+1)%4;return {...s,dials}}
  if(a.type==="hook"&&role==="B"&&!s.coop&&s.seen.includes("rack")&&Number.isInteger(a.index)&&a.index>=0&&a.index<3&&cords.includes(a.color)){const hooks=s.hooks.map(x=>x===a.color?null:x);hooks[a.index]=a.color;return {...s,hooks}}
  if(a.type==="confirm-coop"&&!s.coop&&s.seen.includes(role==="A"?"window":"rack")){
   const clue=role==="A"?"Sonne · Turm · Welle":"Rot trägt Vogel; Blau trägt Schildkröte; Gold trägt Fuchs.";
   if(k.clue===clue&&(role==="A"?s.dials.join()==="0,1,2":s.hooks.join()==="gold,red,blue"))return {...s,coop:true}
  }
  if(s.collected)return s;
  if(role==="A"){
   if(a.type==="insert"&&s.seen.includes("lock")&&k.items?.includes("01-A02:item")&&a.item==="01-A02:item")return {...s,inserted:true};
   if(a.type==="turn"&&s.inserted&&!s.opened)return {...s,angle:(s.angle+1)%4};
   if(a.type==="open"&&s.inserted&&aligned(d,s)&&k.items?.includes("01-A02:item"))return {...s,opened:true};
  }else{
   if(a.type==="lamp"&&s.seen.includes("lamp")&&!s.opened)return {...s,lit:!s.lit};
   if(a.type==="rug"&&s.seen.includes("rug")&&!s.opened)return {...s,rug:true};
   if(a.type==="key"&&s.seen.includes("lock")&&s.lit&&s.rug&&a.index===d.eye&&a.item==="01-B02:item"&&k.items?.includes(a.item))return {...s,opened:true};
  }
  if(a.type==="collect"&&s.opened)return {...s,collected:true};return s;
 }
 function reward(d,s){const role=d.role;return {solved:[...(s.coop?["01-"+role+"03"]:[]),...(s.collected?["01-"+role+"04"]:[])],item:s.collected?role==="A"?{id:"01-A04:item",name:"Pergamentfragment",symbol:"moon"}:{id:"01-B04:item",name:"Lichtlinse",symbol:"lens"}:null,clue:role==="A"&&s.collected?{id:"01-A04",text:"Mond ohne Stern"}:null}}
 function solve(d,k){
  const A=d.role==="A",s=initial(d);
  return [{type:"inspect",id:A?"window":"rack"},{type:"inspect",id:"relief"},...(A?[0,1,2].flatMap((n,index)=>Array.from({length:(n+1)%4},()=>({type:"rotate",index}))):cords.map((color,index)=>({type:"hook",color,index}))),{type:"confirm-coop"},{type:"inspect",id:"lock"},...(A?[{type:"insert",item:"01-A02:item"},...Array.from({length:3},()=>({type:"turn"})),{type:"open"}]:[{type:"inspect",id:"lamp"},{type:"lamp"},{type:"inspect",id:"rug"},{type:"rug"},{type:"key",item:"01-B02:item",index:d.eye}]),{type:"collect"}];
 }
 return {generate,initial,reduce,reward,solve,aligned,objects};
}
export const FollowRoom = followApi();
