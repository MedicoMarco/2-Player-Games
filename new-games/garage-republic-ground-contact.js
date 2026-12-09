/* Triangle-exact height queries for streamed Nordschleife ground meshes.
   The same positions and indices are used by the renderer. */
(function(root){
 'use strict';
 function createHeightIndex(positions,indices,cellSize=10){
  if(positions.length%3||indices.length%3||!(cellSize>0))throw Error('Invalid terrain geometry');
  const bins=new Map(),key=(x,z)=>Math.floor(x/cellSize)+','+Math.floor(z/cellSize);
  for(let k=0;k<indices.length;k+=3){
   const a=indices[k]*3,b=indices[k+1]*3,c=indices[k+2]*3;
   const minX=Math.min(positions[a],positions[b],positions[c]),maxX=Math.max(positions[a],positions[b],positions[c]);
   const minZ=Math.min(positions[a+2],positions[b+2],positions[c+2]),maxZ=Math.max(positions[a+2],positions[b+2],positions[c+2]);
   for(let x=Math.floor(minX/cellSize);x<=Math.floor(maxX/cellSize);x++)for(let z=Math.floor(minZ/cellSize);z<=Math.floor(maxZ/cellSize);z++){
    const id=x+','+z;if(!bins.has(id))bins.set(id,[]);bins.get(id).push(k);
   }
  }
  return (x,z)=>{
   const list=bins.get(key(x,z));if(!list)return null;
   let best=null;
   for(const k of list){
    const a=indices[k]*3,b=indices[k+1]*3,c=indices[k+2]*3;
    const dx=positions[b]-positions[a],dz=positions[b+2]-positions[a+2],ex=positions[c]-positions[a],ez=positions[c+2]-positions[a+2];
    const px=x-positions[a],pz=z-positions[a+2],det=dx*ez-dz*ex;
    if(Math.abs(det)<1e-10)continue;
    const u=(px*ez-pz*ex)/det,v=(dx*pz-dz*px)/det;
    if(u<-.00001||v<-.00001||u+v>1.00001)continue;
    const y=positions[a+1]+u*(positions[b+1]-positions[a+1])+v*(positions[c+1]-positions[a+1]);
    if(best===null||y>best)best=y;
   }
   return best;
  };
 }
 root.GarageRepublicGroundContact={createHeightIndex};
})(globalThis);
