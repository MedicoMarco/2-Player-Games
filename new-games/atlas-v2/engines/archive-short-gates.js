function gateApi(){
 const specs={A:{item:"01-A04:item",source:"01-B05",clue:"Turm zeigt nach Osten",options:["north","east","south","west"],target:"east"},B:{item:"01-B04:item",source:"01-A05",clue:"Krone über Welle",options:["crown-wave","wave-crown","star-wave","crown-tree"],target:"crown-wave"}};
 function generate(id){if(!["01-A10","01-B10"].includes(id))throw Error("Unknown short finale");return {id,role:id[3],...specs[id[3]],options:specs[id[3]].options.slice()}}
 function initial(){return {inserted:false,choice:null,confirmed:false}}
 function owns(d,k){return Array.isArray(k?.items)&&k.items.includes(d.item)}
 function ready(d,k){return owns(d,k)&&k?.clues?.[d.source]===d.clue&&k?.prerequisitesSolved===true&&(d.role==="A"||k?.westConfirmed===true)}
 function reduce(d,s,a,k){if(!a||s.confirmed)return s;if(a.type==="reset")return initial();if(a.type==="insert"&&a.item===d.item&&owns(d,k))return {...s,inserted:true};if(a.type==="choose"&&d.options.includes(a.choice))return {...s,choice:a.choice};if(a.type==="confirm"&&s.inserted&&s.choice===d.target&&ready(d,k))return {...s,confirmed:true};return s}
 function validate(d,s,k){return s.confirmed===true&&s.inserted===true&&s.choice===d.target&&ready(d,k)}
 function solve(d,k){const valid=d.options.map(choice=>[{type:"insert",item:d.item},{type:"choose",choice},{type:"confirm"}]).filter(path=>validate(d,path.reduce((s,a)=>reduce(d,s,a,k),initial()),k));return {count:valid.length,path:valid[0]||[]}}
 function deserialize(d,s){if(!s||typeof s.inserted!=="boolean"||typeof s.confirmed!=="boolean"||(s.choice!==null&&!d.options.includes(s.choice))||(s.confirmed&&(!s.inserted||s.choice!==d.target)))throw Error("Invalid gate draft");return {inserted:s.inserted,choice:s.choice,confirmed:s.confirmed}}
 return {generate,initial,reduce,validate,solve,deserialize};
}
export const ArchiveShortGates = gateApi();
