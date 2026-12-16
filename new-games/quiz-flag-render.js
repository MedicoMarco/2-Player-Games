/* Visual presentation only. Original questions, answer indices and saved matches stay unchanged.
 * Artwork source: https://github.com/hampusborgos/country-flags
 * National flag vector artwork is vendored locally; see upstream README for provenance.
 */
(function(root){
'use strict';
const assets=root.QuizFlagImages||Object.create(null),urls=new Map();
const flagPattern=()=>/\p{Regional_Indicator}{2}/gu;
const countryCode=emoji=>[...emoji].map(c=>String.fromCharCode(c.codePointAt(0)-0x1f1e6+97)).join('');
const hasFlag=s=>flagPattern().test(String(s));
const codes=s=>Array.from(String(s).matchAll(flagPattern()),m=>countryCode(m[0]));
function parts(s){
 const out=[];let last=0;
 for(const m of String(s).matchAll(flagPattern())){
  if(m.index>last)out.push({text:s.slice(last,m.index)});
  out.push({code:countryCode(m[0]),fallback:m[0]});last=m.index+m[0].length;
 }
 if(last<s.length)out.push({text:s.slice(last)});
 return out;
}
const names={'Nepal':'np','Deutschland':'de','Dänemark':'dk','Japan':'jp','Kanada':'ca','Schweiz':'ch','Brasilien':'br','Libanon':'lb','Schweden':'se','Estland':'ee','Italien':'it','Finnland':'fi','Ukraine':'ua','Bhutan':'bt','Australien':'au','Marokko':'ma'};
const prompts=[[/Flagge der Schweiz/,'ch'],[/Nationalflagge von Wales/,'gb-wls'],[/Nationalflagge Brasiliens/,'br'],[/Nationalflagge der Niederlande/,'nl'],[/Georgskreuz auf weißem Grund/,'gb-eng']];
function decoration(q){
 if(!q||q.theme!=='flags'||hasFlag(q.text)||q.options.some(hasFlag))return {prompt:null,answers:[]};
 const prompt=prompts.find(([re])=>re.test(q.text))?.[1]||null;
 if(prompt)return {prompt,answers:[]};
 const answers=q.options.map(s=>names[s.split(' – ')[0]]||null);
 return {prompt:null,answers:answers.every(Boolean)?answers:[]};
}
function src(code){
 if(!Object.hasOwn(assets,code))return null;
 if(!urls.has(code))urls.set(code,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(assets[code]));
 return urls.get(code);
}
function image(code,cls,fallback=''){
 const source=src(code);if(!source){const n=document.createElement('span');n.textContent=fallback||'Flaggenbild nicht verfügbar';return n;}
 const img=document.createElement('img');img.className=cls||'qa-flag-img';img.src=source;img.alt='Flaggenbild';img.draggable=false;img.decoding='async';return img;
}
function append(node,s,cls){
 for(const p of parts(String(s))){if(p.code)node.append(image(p.code,cls,p.fallback));else node.append(document.createTextNode(p.text))}
 return node;
}
root.QuizFlags=Object.freeze({codes,hasFlag,parts,decoration,src,image,append,available:code=>Object.hasOwn(assets,code),count:Object.keys(assets).length});
})(globalThis);
