function followApi(){
 const masks=[{foot:0,head:1},{foot:6,head:1},{foot:2,head:4},{foot:0,head:4}];
 const words=["NORDLICHT","MONDSTAUB","STERNMEER","GLASMOND","ABENDROT"],runes=["fork","hook","wing","sun","ring"];
 const foil=[[{x:0,y:0},{x:1,y:0}],[{x:0,y:1},{x:2,y:1}],[{x:0,y:2}]],target=[1,0,2];
 const objects={A:["projector","masks","relief","prism","targets","window","shelf","desk","lamp","chest","globe","rug","door","plant","clock"],B:["glass","mirror","selector","foils","grid","picture","window","shelf","desk","lamp","chest","globe","rug","door","plant"]};
 function generate(role,seed,rune="fork"){if(!["A","B"].includes(role)||typeof seed!=="string"||!["fork","hook","wing"].includes(rune))throw Error("Invalid room");let h=0;for(const x of seed)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;const at=runes.indexOf(rune);return {role,rune,words:runes.map((r,i)=>({rune:r,word:words[(i-at+5)%5]})),angle:h%8,prisms:[(h>>>3)%4,(h>>>5)%4],shifts:[h%3,(h>>>4)%3,(h>>>7)%3]}}
 function initial(d){return {seen:[],mask:null,angle:d.angle,projected:false,installed:false,prisms:d.prisms.slice(),aligned:false,mirrored:false,word:null,read:false,fragment:false,shifts:d.shifts.slice(),assembled:false}}
 function maskMatch(s){const m=masks[s.mask];return !!m&&(m.foot+s.angle)%8===6&&(m.head+s.angle)%8===1}
 function beam(prisms){return prisms.map((v,i)=>(v+[1,3][i])%4)}
 function stars(shifts){return foil.flatMap((row,i)=>row.map(p=>({x:p.x+shifts[i],y:p.y}))).sort((a,b)=>a.y-b.y||a.x-b.x)}
 const expected=stars(target).map(p=>p.x+","+p.y).join(";");
 function reduce(d,s,a,k={}){
 if(!a||typeof a.type!=="string")return s;
 if(a.type==="inspect"&&objects[d.role].includes(a.id)&&!s.seen.includes(a.id))return {...s,seen:[...s.seen,a.id]};
 if(d.role==="A"){
 if(a.type==="mask"&&!s.projected&&s.seen.includes("masks")&&[0,1,2,3].includes(a.index))return {...s,mask:a.index};
 if(a.type==="rotate"&&!s.projected&&s.mask!==null&&s.seen.includes("projector"))return {...s,angle:(s.angle+1)%8};
 if(a.type==="project"&&!s.projected&&s.seen.includes("projector")&&maskMatch(s)&&k.clue==="Doppelstern oben rechts")return {...s,projected:true};
 if(a.type==="insert"&&!s.installed&&s.seen.includes("prism")&&a.item==="03-A02:item"&&k.items?.includes(a.item))return {...s,installed:true};
 if(a.type==="prism"&&!s.aligned&&s.seen.includes("prism")&&[0,1].includes(a.index)){const prisms=s.prisms.slice();prisms[a.index]=(prisms[a.index]+1)%4;return {...s,prisms}}
 if(a.type==="beam"&&!s.aligned&&s.installed&&k.items?.includes("03-A02:item")&&beam(s.prisms).join()==="0,2")return {...s,aligned:true};
 }else{
 if(a.type==="mirror"&&!s.mirrored&&s.seen.includes("mirror"))return {...s,mirrored:true};
 if(a.type==="word"&&!s.read&&s.seen.includes("selector")&&words.includes(a.id))return {...s,word:a.id};
 if(a.type==="read"&&!s.read&&s.mirrored&&s.word==="NORDLICHT"&&k.clue==="Originalrune: "+d.rune)return {...s,read:true};
 if(a.type==="fragment"&&!s.fragment&&s.seen.includes("grid")&&a.item==="03-B02:item"&&k.items?.includes(a.item))return {...s,fragment:true};
 if(a.type==="shift"&&!s.assembled&&s.seen.includes("grid")&&s.seen.includes("foils")&&[0,1,2].includes(a.index)){const shifts=s.shifts.slice();shifts[a.index]=(shifts[a.index]+1)%3;return {...s,shifts}}
 if(a.type==="assemble"&&!s.assembled&&s.fragment&&k.items?.includes("03-B02:item")&&s.shifts.every((v,i)=>v===target[i]))return {...s,assembled:true};
 }return s;
 }
 function reward(d,s){return d.role==="A"?{solved:[...(s.projected?["03-A03"]:[]),...(s.aligned?["03-A04"]:[])],item:s.aligned?{id:"03-A04:item",name:"Prisma"}:null,clue:null}:{solved:[...(s.read?["03-B03"]:[]),...(s.assembled?["03-B04"]:[])],item:s.assembled?{id:"03-B04:item",name:"Sternschablone"}:null,clue:s.read?{id:"03-B03",text:"NORDLICHT"}:null}}
 function solve(d){return d.role==="A"?[{type:"inspect",id:"masks"},{type:"mask",index:1},{type:"inspect",id:"projector"},...Array.from({length:(8-d.angle)%8},()=>({type:"rotate"})),{type:"project"},{type:"inspect",id:"prism"},{type:"insert",item:"03-A02:item"},...[3,3].flatMap((v,index)=>Array.from({length:(v-d.prisms[index]+4)%4},()=>({type:"prism",index}))),{type:"beam"}]:[{type:"inspect",id:"glass"},{type:"inspect",id:"mirror"},{type:"mirror"},{type:"inspect",id:"selector"},{type:"word",id:"NORDLICHT"},{type:"read"},{type:"inspect",id:"foils"},{type:"inspect",id:"grid"},{type:"fragment",item:"03-B02:item"},...target.flatMap((v,index)=>Array.from({length:(v-d.shifts[index]+3)%3},()=>({type:"shift",index}))),{type:"assemble"}]}
 return {generate,initial,reduce,reward,solve,maskMatch,beam,stars,target,expected,objects,masks,words,runes};
}
export const Follow=followApi();
