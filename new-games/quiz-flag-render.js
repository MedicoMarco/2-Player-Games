/* Visual presentation only. Original questions, answer indices and saved matches stay unchanged.
 * Artwork source: https://github.com/hampusborgos/country-flags
 * National flag vector artwork is vendored locally; see upstream README for provenance.
 */
(function(root){
'use strict';
const assets=root.QuizFlagImages||(root.QuizFlagImages=Object.create(null)),urls=new Map();
const packs={"ad":"01","ae":"01","ag":"01","al":"01","am":"01","ao":"01","ar":"01","at":"01","au":"01","az":"01","bb":"01","bd":"01","be":"01","bf":"01","bg":"01","bh":"01","bi":"02","bj":"02","bn":"02","br":"02","bs":"02","bt":"02","bw":"02","by":"02","ca":"02","cd":"02","cf":"02","cg":"02","ch":"02","ci":"02","cl":"02","cm":"02","cn":"03","co":"03","cr":"03","cu":"03","cv":"03","cz":"03","de":"03","dj":"03","dk":"03","do":"03","dz":"03","ec":"03","ee":"03","eg":"03","es":"03","et":"03","fi":"04","fj":"04","fm":"04","fr":"04","ga":"04","gb":"04","gd":"04","ge":"04","gh":"04","gm":"04","gn":"04","gr":"04","gt":"04","gy":"04","hn":"04","hr":"04","ht":"05","hu":"05","id":"05","ie":"05","il":"05","in":"05","iq":"05","ir":"05","is":"05","it":"05","jm":"05","jo":"05","jp":"05","ke":"05","kg":"05","kh":"05","ki":"06","kp":"06","kr":"06","kw":"06","kz":"06","la":"06","lb":"06","li":"06","lk":"06","ls":"06","lt":"06","lu":"06","lv":"06","ma":"06","mc":"06","md":"06","me":"07","mg":"07","mh":"07","ml":"07","mm":"07","mn":"07","mt":"07","mu":"07","mv":"07","mw":"07","mx":"07","my":"07","mz":"07","na":"07","ne":"07","ng":"07","ni":"08","nl":"08","no":"08","np":"08","nz":"08","om":"08","pa":"08","pe":"08","pg":"08","ph":"08","pk":"08","pl":"08","pr":"08","pt":"08","pw":"08","py":"08","qa":"09","ro":"09","rs":"09","ru":"09","rw":"09","sa":"09","sb":"09","sc":"09","se":"09","sg":"09","si":"09","sk":"09","sm":"09","sn":"09","so":"09","sr":"09","sv":"10","td":"10","tg":"10","th":"10","tj":"10","tl":"10","tm":"10","tn":"10","to":"10","tr":"10","tt":"10","tv":"10","tz":"10","ua":"10","ug":"10","us":"10","uy":"11","uz":"11","ve":"11","vn":"11","vu":"11","ws":"11","za":"11","zm":"11","zw":"11","gb-eng":"12","gb-wls":"12","af":"13","bo":"14","bz":"15","ba":"15","km":"15","cy":"15","dm":"15","gq":"15","er":"15","sz":"15","gw":"16","lr":"16","ly":"16","mr":"16","nr":"16","mk":"16","ps":"16","kn":"16","lc":"17","vc":"17","st":"17","sl":"17","ss":"17","sd":"17","sy":"17","va":"17","ye":"17"};
const supports=code=>Object.hasOwn(assets,code)||Object.hasOwn(packs,code);
function load(code){if(Object.hasOwn(assets,code))return Promise.resolve(src(code));const pack=packs[code];if(!pack||!root.LazyGames)return Promise.reject(Error('Flagge nicht verfügbar: '+code));return root.LazyGames.load('quiz-flag-pack-'+pack).then(()=>{const url=src(code);if(!url)throw Error('Flagge fehlt: '+code);return url})}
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
 const source=src(code);if(!source&&!supports(code)){const n=document.createElement('span');n.textContent=fallback||'Flaggenbild nicht verfügbar';return n;}
 const img=document.createElement('img');img.className=cls||'qa-flag-img';img.alt=source?'Flaggenbild':'Flaggenbild wird geladen …';img.draggable=false;img.decoding='async';if(source)img.src=source;else load(code).then(url=>{img.src=url;img.alt='Flaggenbild'}).catch(()=>{img.alt='Flaggenbild nicht verfügbar'});return img;
}
function append(node,s,cls){
 for(const p of parts(String(s))){if(p.code)node.append(image(p.code,cls,p.fallback));else node.append(document.createTextNode(p.text))}
 return node;
}
root.QuizFlags=Object.freeze({codes,hasFlag,parts,decoration,src,image,append,load,supports,available:code=>Object.hasOwn(assets,code),get count(){return Object.keys(assets).length}});
})(globalThis);
