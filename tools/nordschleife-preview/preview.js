import * as THREE from 'three';
const el=id=>document.getElementById(id);
const get=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path+' '+r.status);return r.json();};
const [ref,terrain,sceneData,roadPreview]=await Promise.all([get('assets/reference.json'),get('assets/terrain/manifest.json'),get('assets/scene/manifest.json'),get('assets/road-preview.json')]);
if(roadPreview.status!=='provisional-road-preview-only'||roadPreview.originUTM.some((v,i)=>Math.abs(v-ref.originUTM[i])>.001)||roadPreview.rows.length!==ref.samples.length)throw Error('Road preview registration mismatch');
const origin=ref.originUTM,rows=ref.samples,length=ref.planarLengthM;
const candidateConfig=await get('assets/review-config.json');
const candidateSurface=candidateConfig.candidateSurface?await get('assets/road-surface-candidates.json'):null;
if(candidateSurface&&(candidateSurface.status!=='unreviewed-road-surface-candidate'||candidateSurface.rows.length!==rows.length||candidateSurface.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||candidateSurface.rows.some((r,i)=>r.length!==16||Math.abs(r[0]-rows[i][0])>.002)))throw Error('Candidate surface registration mismatch');
if(terrain.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||sceneData.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001))throw Error('Asset registration mismatch');
const world=new THREE.Scene();
world.background=new THREE.Color('#a9c5d5');world.fog=new THREE.FogExp2('#a9c5d5',.00135);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.outputColorSpace=THREE.SRGBColorSpace;
el('view').appendChild(renderer.domElement);
const camera=new THREE.PerspectiveCamera(64,1,.4,2500);
world.add(new THREE.HemisphereLight('#d8efff','#52613a',2.1));
const sun=new THREE.DirectionalLight('#fff0d4',2.1);sun.position.set(-600,1100,500);world.add(sun);
const material=(color)=>new THREE.MeshStandardMaterial({color,roughness:1,side:THREE.DoubleSide});
const matGround=material('#788959'),matWall=material('#c5b9a2'),matRoof=material('#626164');
const treeMat=material('#365d37'),trunkMat=material('#695342');
const treeGeo=new THREE.ConeGeometry(1,1,7,2),trunkGeo=new THREE.CylinderGeometry(.13,.21,1,5);
const lineMat=new THREE.LineBasicMaterial({color:'#e4b124',depthTest:true});
const roadMat=material('#787b78'),barrierMat=material('#a2aab0');
const terrainIndex=new Map(terrain.tiles.map(t=>[t.tile.join(','),t]));
const sceneIndex=new Map(sceneData.chunks.map(t=>[t.chunk.join(','),t]));
const activeGround=new Map(),activeScene=new Map(),pendingGround=new Map(),pendingScene=new Map();
let station=0,mode=0,playing=false,request=0,ready=false,errors=0;
function point(d){
 d=((d%length)+length)%length;
 let lo=0,hi=rows.length-1;
 while(lo+1<hi){const m=(lo+hi)>>1;if(rows[m][0]<=d)lo=m;else hi=m;}
 const a=rows[lo],b=rows[hi],t=(d-a[0])/(b[0]-a[0]);
 return new THREE.Vector3(a[1]+(b[1]-a[1])*t,a[3]+(b[3]-a[3])*t,a[2]+(b[2]-a[2])*t);
}
function mesh(pos,idx,mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(idx)g.setIndex(idx);g.computeVertexNormals();return new THREE.Mesh(g,mat);}
function groundMesh(t){
 const step=2,n=101,pos=[],idx=[];
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)pos.push(t.originUTM[0]-origin[0]+i*10,t.heightBaseM+t.height[(j*step)*t.size+i*step]/t.unitsPerMeter,t.originUTM[1]-origin[1]+j*10);
 for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;idx.push(a,c,b,b,c,d);}
 return mesh(pos,idx,matGround);
}
function buildingArrays(o,wall,roof){
 const ring=o.rings.map(r=>r.slice(0,-1).map(([x,z])=>new THREE.Vector2(x,z)));
 if(!ring.length||ring[0].length<3)return;
 for(const r of ring)for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];wall.push(a.x,o.baseY,a.y,b.x,o.baseY,b.y,b.x,o.roofY,b.y,a.x,o.baseY,a.y,b.x,o.roofY,b.y,a.x,o.roofY,a.y);}
 const tris=THREE.ShapeUtils.triangulateShape(ring[0],ring.slice(1)),all=ring.flat();
 for(const tri of tris)for(const i of tri)roof.push(all[i].x,o.roofY,all[i].y);
}
function ribbon(points,width,lift,out){
 for(let i=0;i+1<points.length;i++){
  const a=points[i],b=points[i+1],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);if(l<.001)continue;
  const x=dz/l*width/2,z=-dx/l*width/2;
  const A=[a[0]-x,a[1]+lift,a[2]-z],B=[a[0]+x,a[1]+lift,a[2]+z],C=[b[0]-x,b[1]+lift,b[2]-z],D=[b[0]+x,b[1]+lift,b[2]+z];
  out.push(...A,...C,...B,...B,...C,...D);
 }
}
function sceneMesh(t){
 const group=new THREE.Group(),trees=[],walls=[],roofs=[],roads=[],barriers=[];
 for(const o of t.objects){
  if(o.type==='tree')trees.push(o);
  else if(o.type==='building')buildingArrays(o,walls,roofs);
  else if(o.type==='road'&&!o.bridge&&!o.tunnel&&o.subtype!=='raceway')ribbon(o.points,o.width||4,.12,roads);
  else if(o.type==='barrier')for(let i=0;i+1<o.points.length;i++){const a=o.points[i],b=o.points[i+1];barriers.push(...a,...b,b[0],b[1]+.9,b[2],...a,b[0],b[1]+.9,b[2],a[0],a[1]+.9,a[2]);}
 }
 for(const [p,m] of [[walls,matWall],[roofs,matRoof],[roads,roadMat],[barriers,barrierMat]])if(p.length)group.add(mesh(p,null,m));
 if(trees.length){
  const crowns=new THREE.InstancedMesh(treeGeo,treeMat,trees.length),trunks=new THREE.InstancedMesh(trunkGeo,trunkMat,trees.length);
  const obj=new THREE.Object3D(),color=new THREE.Color();
  trees.forEach((t,i)=>{
   const [x,y,z]=t.p,h=t.height,w=h*(.18+.014*(t.variant%5));
   obj.position.set(x,y+h*.63,z);obj.scale.set(w,h*.74,w);obj.rotation.y=t.variant*1.07;obj.updateMatrix();crowns.setMatrixAt(i,obj.matrix);color.setHSL(.28+(t.variant%6)*.008,.31+(t.variant%3)*.07,.23+(t.variant%4)*.045);crowns.setColorAt(i,color);
   obj.position.set(x,y+h*.22,z);obj.scale.set(1,h*.44,1);obj.updateMatrix();trunks.setMatrixAt(i,obj.matrix);
  });
  group.add(crowns,trunks);
 }
 return group;
}
function dispose(obj){obj.traverse(o=>{if(o.geometry&&o.geometry!==treeGeo&&o.geometry!==trunkGeo)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();});world.remove(obj);}
async function ensure(key,index,active,pending,folder,build){
 if(active.has(key))return;
 if(pending.has(key))return pending.get(key);
 const entry=index.get(key);if(!entry)return;
 const task=(async()=>{const data=await get('assets/'+folder+'/'+entry.file);const o=build(data);active.set(key,o);world.add(o);})().finally(()=>pending.delete(key));
 pending.set(key,task);return task;
}
function nearby(x,z,size,r,index,offset=[0,0]){
 const a=Math.floor((x+offset[0])/size),b=Math.floor((z+offset[1])/size),keys=[];
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const key=(a+i)+','+(b+j);if(index.has(key))keys.push(key);}
 return keys;
}
async function loadView(){
 const generation=++request,p=point(station),g=nearby(p.x,p.z,1000,1,terrainIndex,origin),s=nearby(p.x,p.z,250,2,sceneIndex);
 el('status').textContent='Lade sichtbare Geländekacheln und Landschaft …';
 try{
  await Promise.all([...g.map(k=>ensure(k,terrainIndex,activeGround,pendingGround,'terrain',groundMesh)),...s.map(k=>ensure(k,sceneIndex,activeScene,pendingScene,'scene',sceneMesh))]);
  if(generation!==request)return;
  for(const [k,o] of activeGround)if(!g.includes(k)){dispose(o);activeGround.delete(k);}
  for(const [k,o] of activeScene)if(!s.includes(k)){dispose(o);activeScene.delete(k);}
  ready=true;el('status').textContent=activeGround.size+' Geländekacheln · '+activeScene.size+' Objektabschnitte geladen';window.previewReady=true;
 }catch(e){errors++;el('status').textContent='Datenfehler: '+e.message;console.error(e);}
}
// Preview-only road: no surface in flagged intervals. Geometry keeps
// its real-world scale; the nominal 9m width remains an assumption.
const roadPreviewMat=material('#55595a'),edgePreviewMat=material('#d0d0c8');
const warningMat=new THREE.LineBasicMaterial({color:'#ff6545'});
const roadGroups=new Map();
if(candidateSurface){
 const reviewMaterials=[roadPreviewMat,material('#68615a'),material('#9a5945')];
 for(let i=0;i<candidateSurface.rows.length-1;i++){
  const a=candidateSurface.rows[i],b=candidateSurface.rows[i+1],key=Math.floor(a[0]/250);
  if(!roadGroups.has(key))roadGroups.set(key,{candidate:[[],[],[]],edge:[],warning:[]});
  const g=roadGroups.get(key);
  const flags=a[15]|b[15],kind=flags&14?2:flags&1?1:0;
  function vertex(r,column,lift=.18){
   const f=(column-3)/3,side=f<0?f*r[5]:f*r[6];
   return [r[1]+r[3]*side,r[7+column]+lift,r[2]+r[4]*side];
  }
  for(let j=0;j<6;j++){
   const A=vertex(a,j),B=vertex(a,j+1),C=vertex(b,j),D=vertex(b,j+1);
   g.candidate[kind].push(...A,...C,...B,...B,...C,...D);
  }
  if(flags&14)g.warning.push(a[1],a[10]+2,a[2],b[1],b[10]+2,b[2]);
 }
 for(const g of roadGroups.values()){
  g.candidate.forEach((p,i)=>{if(p.length)world.add(mesh(p,null,reviewMaterials[i]));});
  if(g.warning.length){const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(g.warning,3));world.add(new THREE.LineSegments(geom,warningMat));}
 }
}else{
for(let i=0;i<roadPreview.rows.length-1;i++){
 const a=roadPreview.rows[i],b=roadPreview.rows[i+1];
 const key=Math.floor(a[0]/250);
 if(!roadGroups.has(key))roadGroups.set(key,{asphalt:[],edge:[],warning:[]});
 const g=roadGroups.get(key);
 if(a[7]||b[7]){
   g.warning.push(a[1],a[3]+2,a[2],b[1],b[3]+2,b[2]);continue;
 }
 function v(r,s,h=.18){return [r[1]+r[4]*s,r[3]+h,r[2]+r[5]*s];}
 function quad(out,l1,r1,l2,r2,h){out.push(...v(a,l1,h),...v(b,l2,h),...v(a,r1,h),...v(a,r1,h),...v(b,l2,h),...v(b,r2,h));}
 quad(g.asphalt,-a[6],a[6],-b[6],b[6],.18);
 quad(g.edge,-a[6],-a[6]+.12,-b[6],-b[6]+.12,.195);
 quad(g.edge,a[6]-.12,a[6],b[6]-.12,b[6],.195);
}
for(const g of roadGroups.values()){
 if(g.asphalt.length)world.add(mesh(g.asphalt,null,roadPreviewMat));
 if(g.edge.length)world.add(mesh(g.edge,null,edgePreviewMat));
 if(g.warning.length){const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(g.warning,3));world.add(new THREE.LineSegments(geom,warningMat));}
}
}
const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(rows.map(r=>new THREE.Vector3(r[1],r[3]+1.8,r[2]))),lineMat);world.add(line);
function move(d,load=true){
 station=((d%length)+length)%length;el('distance').value=Math.floor(station);
 const p=point(station),a=point(station-8),b=point(station+8),dir=b.clone().sub(a);dir.y=0;dir.normalize();
 if(mode===0){camera.position.copy(p).addScaledVector(dir,-35).add(new THREE.Vector3(0,21,0));camera.lookAt(p.clone().addScaledVector(dir,48));}
 else{camera.position.copy(p).add(new THREE.Vector3(85,240,85));camera.lookAt(p);}
 el('station').textContent='Nordschleife · '+(station/1000).toFixed(3)+' km · '+p.y.toFixed(1)+' m ü. NHN';
 if(load)loadView();
}
el('distance').max=Math.floor(length);el('distance').addEventListener('change',e=>move(+e.target.value));el('distance').addEventListener('input',e=>move(+e.target.value,false));
el('back').onclick=()=>move(station-100);el('forward').onclick=()=>move(station+100);el('mode').onclick=()=>{mode=1-mode;move(station,false);};
el('play').onclick=()=>{playing=!playing;el('play').textContent=playing?'Vorschau pausieren':'Vorschau abspielen';};
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}addEventListener('resize',resize);resize();
let last=performance.now(),lastLoaded=0;
renderer.setAnimationLoop(now=>{const dt=Math.min(.05,(now-last)/1000);last=now;if(playing&&ready){move(station+dt*35,false);if(Math.abs(station-lastLoaded)>75){lastLoaded=station;loadView();}}renderer.render(world,camera);});
window.preview={move,stats:()=>({ready,errors,ground:activeGround.size,scene:activeScene.size,station,triangles:renderer.info.render.triangles,candidateSurface:!!candidateSurface})};
if(candidateSurface)el('road-legend').textContent='Grau: Luftbildkandidat oder kurze Interpolation. Braun: geschätzte Breite. Rotbraun/rot: auffällige Geländehöhen oder Querneigung. Alle Oberflächen unbestätigt.';
move(0);
