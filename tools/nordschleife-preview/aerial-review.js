// Native-resolution texture review. Read-only; no candidate geometry changes.
export function setupAerialReview({button,dialog,canvas,caption,previous,next,close,manifest,index,track,getStation,onMove}){
 if(!manifest||!track){button.hidden=true;return null;}
 let generation=0,station=0;
 const ctx=canvas.getContext('2d');
 const wrap=d=>((d%track.planarLength)+track.planarLength)%track.planarLength;
 const images=new Map();
 function image(key){
  if(images.has(key))return images.get(key);
  const entry=index.get(key);if(!entry)return Promise.reject(Error('Missing image'));
  const p=new Promise((resolve,reject)=>{
   const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('Luftbild konnte nicht geladen werden'));im.src='assets/pavement/'+entry.file;
  });
  images.set(key,p);
  if(images.size>4)images.delete(images.keys().next().value);
  return p;
 }
 async function draw(){
  const rev=++generation,step=manifest.stepM,half=manifest.halfWidthM;
  const rows=200,cols=manifest.size[0],scale=3;
  canvas.width=cols*scale*2;canvas.height=rows*scale;
  ctx.imageSmoothingEnabled=false;
  ctx.fillStyle='#242b30';ctx.fillRect(0,0,canvas.width,canvas.height);
  const start=station-rows*step/2;
  caption.textContent='Lade Luftbildausschnitt …';
  const lines=Array.from({length:rows},(_,i)=>{
   const d=wrap(start+(i+.5)*step),key=Math.floor(d/manifest.chunkM);
   return {d,key,row:Math.floor((d-key*manifest.chunkM)/step)};
  });
  try{
   const keys=[...new Set(lines.map(l=>l.key))],loaded=new Map(await Promise.all(keys.map(async k=>[k,await image(k)])));
   if(rev!==generation||!dialog.open)return;
   for(const [i,l] of lines.entries()){
    const im=loaded.get(l.key);
    if(im.naturalWidth!==cols||l.row<0||l.row>=im.naturalHeight)throw Error('Ungültige Bildregistrierung');
    for(const x of [0,cols*scale])ctx.drawImage(im,0,l.row,cols,1,x,i*scale,cols*scale,scale);
   }
   for(const side of [-1,1]){
    ctx.beginPath();ctx.strokeStyle='#ffde45';ctx.lineWidth=2;
    for(const [i,l] of lines.entries()){
     const w=track.widthAt(track.distanceAtPlanar(l.d),side),x=cols*scale+(half+side*w)/step*scale;
     if(i===0)ctx.moveTo(x,i*scale);else ctx.lineTo(x,i*scale);
    }
    ctx.stroke();
   }
   ctx.strokeStyle='#60e5ed';ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(cols*scale*1.5,0);ctx.lineTo(cols*scale*1.5,canvas.height);ctx.stroke();
   caption.textContent='Originalfarben (links) · Kandidatenkanten gelb, Mittellinie cyan (rechts). '+Math.round(station)+' m der Spielreferenz · 40 m Ausschnitt · 20 cm Quelldaten, dreifach vergrößert. Keine Vermessung.';
  }catch(e){if(rev===generation)caption.textContent=e.message;}
 }
 button.onclick=()=>{station=wrap(getStation());dialog.showModal();draw();};
 previous.onclick=()=>{station=wrap(station-40);draw();};
 next.onclick=()=>{station=wrap(station+40);draw();};
 close.onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{generation++;onMove(station);});
 return {hide(){if(dialog.open)dialog.close();button.hidden=true;},show(){button.hidden=false;}};
}
