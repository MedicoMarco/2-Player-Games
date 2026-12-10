import * as THREE from 'three';
import {createVehicle} from './vehicle.js';
import {buildSmallScenery} from './scenery.js';
import {setupAerialReview} from './aerial-review.js';
import {buildForest,forestGeometry} from './forest.js';
import {createGPEnvironment} from './gp-environment.js';
import '../../new-games/garage-republic-model.js';
import '../../new-games/garage-republic-work.js';
import '../../new-games/garage-republic-detail.js';
import '../../new-games/garage-republic-car-render.js';
import '../../new-games/garage-republic-art.js';
import '../../new-games/garage-republic-race.js';
import '../../new-games/garage-republic-scenery.js';
import '../../new-games/garage-republic-road.js';
import '../../new-games/garage-republic-nordschleife.js';
import '../../new-games/garage-republic-ground-contact.js';
const el=id=>document.getElementById(id);
const packageRevision=new URLSearchParams(location.search).get('v');
const get=async path=>{const url=new URL(path,location.href);if(packageRevision)url.searchParams.set('v',packageRevision);const r=await fetch(url);if(!r.ok)throw Error(path+' '+r.status);return r.json();};
const [ref,terrain,sceneData,roadPreview]=await Promise.all([get('assets/reference.json'),get('assets/terrain/manifest.json'),get('assets/scene/manifest.json'),get('assets/road-preview.json')]);
if(roadPreview.status!=='provisional-road-preview-only'||roadPreview.originUTM.some((v,i)=>Math.abs(v-ref.originUTM[i])>.001)||roadPreview.rows.length!==ref.samples.length)throw Error('Road preview registration mismatch');
const origin=ref.originUTM,rows=ref.samples,length=ref.planarLengthM;
const candidateConfig=await get('assets/review-config.json');
const landmarkData=candidateConfig.landmarks?await get('assets/named-sectors.json'):null;
if(landmarkData&&(landmarkData.status!=='landmark-review-not-survey'||landmarkData.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)))throw Error('Landmark registration mismatch');
const candidateSurface=candidateConfig.candidateSurface?await get('assets/road-surface-candidates.json'):null;
if(candidateSurface&&(candidateSurface.status!=='unreviewed-road-surface-candidate'||candidateSurface.rows.length!==rows.length||candidateSurface.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||candidateSurface.rows.some((r,i)=>r.length!==16||Math.abs(r[0]-rows[i][0])>.002)))throw Error('Candidate surface registration mismatch');
if(terrain.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||sceneData.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001))throw Error('Asset registration mismatch');
const R=globalThis.GarageRepublicRace,M=globalThis.GarageRepublicModel,Road=globalThis.GarageRepublicRoad,A=globalThis.GarageRepublicArt;
const defaultProfile={model:0,color:0,wear:0,setup:'grip',upgrades:[]};
const launchParams=new URLSearchParams(location.hash.slice(1));
const launchToken=launchParams.get('session'),launchSurface=launchParams.get('surface');
const careerLaunch=launchParams.get('career')==='1'&&!!launchToken&&window.parent!==window;
const duelLaunch=launchParams.get('duel')==='1'&&!!launchToken&&window.parent!==window&&!careerLaunch;
const duelSeat=duelLaunch&&launchParams.get('seat')==='1'?1:0;
let duelProfiles=null,duelStarted=false,duelRemoteMask=0,duelRemoteAt=0,duelNetAt=0;
if(duelLaunch){try{duelProfiles=JSON.parse(launchParams.get('cars')).map(p=>M.validSpec(p));}catch{}if(!Array.isArray(duelProfiles)||duelProfiles.length!==2||duelProfiles.some(p=>!p))throw Error('Invalid duel profiles');}
const duelPost=(kind,payload={})=>window.parent.postMessage({type:'gr-nordschleife-duel',session:launchToken,kind,...payload},location.origin);
let lapSequence=0,lapResultSent=false,fullLap=false,careerCompleted=false;
let vehicleProfile=defaultProfile;
try{vehicleProfile=M.validSpec(JSON.parse(new URLSearchParams(location.hash.slice(1)).get('vehicle')||'null'))||defaultProfile;}catch{}
if(duelLaunch)vehicleProfile=duelProfiles[duelSeat];
const selectedModel=M.MODELS[vehicleProfile.model];
const detailData=candidateConfig.roadDetail?await get('assets/road-detail.json'):null;
const collisionData=candidateConfig.collision?await get('assets/collision.json'):null;
const materialData=candidateConfig.shoulderMaterials?await get('assets/shoulder-materials.json'):null;
const devTrack=candidateSurface?globalThis.GarageRepublicNordschleife.createTrack(candidateSurface,detailData,collisionData,materialData):null;
const world=new THREE.Scene();
world.background=new THREE.Color('#a2c2d5');world.fog=new THREE.FogExp2('#c7d5ca',.00115);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(1.7,devicePixelRatio));renderer.outputColorSpace=THREE.SRGBColorSpace;
el('view').appendChild(renderer.domElement);
const gpCanvas=document.createElement('canvas');gpCanvas.id='gp-race-view';gpCanvas.hidden=true;
gpCanvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#182320';
el('view').appendChild(gpCanvas);
let gpContext=null,gpQualityName=null,gpRig={},gpView='chase',gpMotion=[],gpFrameCount=0,gpPreviewRace=null,gpPreviewStamp='';
let gpAdaptive=Road.gpQualityController(),gpRenderQuality='high',gpLastRender=0,gpRenderMs=0;
let inspectionDirty=true;
const invalidateInspection=()=>{inspectionDirty=true;};
const embeddedGame=window.parent!==window;
document.body.classList.toggle('gp-embedded',embeddedGame);
function resizeGP(){
 if(gpQualityName===gpRenderQuality&&gpContext)return;
 const scale=Road.gpQuality(gpRenderQuality).scale;gpQualityName=gpRenderQuality;
 gpCanvas.width=Math.round(A.VW*scale);gpCanvas.height=Math.round(A.VH*scale);
 gpContext=gpCanvas.getContext('2d',{alpha:false});gpContext.setTransform(scale,0,0,scale,0,0);
}
function setGPDriving(on){
 document.body.classList.toggle('gp-driving',on);
 const useGP=on||embeddedGame;
 gpCanvas.hidden=!useGP;renderer.domElement.hidden=useGP;
 gpCanvas.style.display=useGP?'block':'none';renderer.domElement.style.display=useGP?'none':'block';
 gpRig={};gpMotion=driving?driving.cars.map(car=>({spin:0,speed:car.v,accel:0})):[];gpView='chase';
 gpAdaptive=Road.gpQualityController(quality);gpRenderQuality=quality;gpLastRender=0;
 gpPreviewStamp='';invalidateInspection();if(useGP)resizeGP();
}
const camera=new THREE.PerspectiveCamera(58,1,.25,2500);
world.add(new THREE.HemisphereLight('#e4efff','#727a59',1.45));
const sun=new THREE.DirectionalLight('#fff2d6',1.65);sun.position.set(-600,1100,500);world.add(sun);
const material=(color)=>new THREE.MeshStandardMaterial({color,roughness:1,side:THREE.DoubleSide});
// Match the GP daylight palette with repeatable metre-scale materials.
function surfaceTexture(base,amplitude,seed){
 const size=128,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const ctx=canvas.getContext('2d'),img=ctx.createImageData(size,size);
 let state=seed;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  state=(Math.imul(state,1664525)+1013904223)>>>0;
  const grain=(state/4294967296-.5)*amplitude;
  const variation=Math.sin(x*Math.PI/16)*Math.cos(y*Math.PI/32)*amplitude*.18;
  const i=(y*size+x)*4;
  for(let k=0;k<3;k++)img.data[i+k]=Math.max(0,Math.min(255,base[k]+grain+variation));
  img.data[i+3]=255;
 }
 ctx.putImageData(img,0,0);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return tex;
}
function worldUV(o,period){
 const p=o.geometry.attributes.position,uv=new Float32Array(p.count*2);
 for(let i=0;i<p.count;i++){uv[i*2]=p.getX(i)/period;uv[i*2+1]=p.getZ(i)/period;}
 o.geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
}
const grassTexture=surfaceTexture([91,119,72],36,82),asphaltTexture=surfaceTexture([85,91,98],23,196);
const gravelTexture=surfaceTexture([224,224,224],43,119);
const matGround=new THREE.MeshStandardMaterial({color:0xffffff,map:grassTexture,roughness:1,side:THREE.DoubleSide});
const gameAsphalt=new THREE.MeshStandardMaterial({color:0xffffff,map:asphaltTexture,roughness:.96,side:THREE.DoubleSide});
const gameShoulder=new THREE.MeshStandardMaterial({color:0xffffff,map:gravelTexture,roughness:1,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
const matWall=material('#c5b9a2'),matRoof=material('#626164');
const treeMat=material('#ffffff'),trunkMat=material('#695342');
const standConcrete=material('#b7b8b2'),standSeats=material('#4f626d'),standTrim=material('#5c6366'),windowMat=material('#384d58'),garageDoorMat=material('#7c8486'),facadeTrim=material('#999d9c');
const sharedGeometry=forestGeometry;
const qualityProfiles={high:{pixel:1.7,near:340,sceneRadius:2,roadRadius:4},balanced:{pixel:1.25,near:250,sceneRadius:2,roadRadius:3},low:{pixel:1,near:170,sceneRadius:2,roadRadius:2}};
let quality='high';
const lodOrigin=new THREE.Vector3();
let lastLodStation=Infinity;
function updateTreeLod(force=false){
 if(!force&&Math.abs(station-lastLodStation)<35)return;
 lastLodStation=station;lodOrigin.copy(point(station));
 const q=qualityProfiles[quality];
 for(const group of activeScene.values()){
  const data=group.userData.treeLod;if(!data)continue;
  const near=lodOrigin.distanceToSquared(data.center)<q.near*q.near;
  data.crowns.visible=near;data.trunks.visible=near;data.far.visible=!near;
 }
}
const lineMat=new THREE.LineBasicMaterial({color:'#e4b124',depthTest:true});
const roadMat=material('#787b78'),auxiliaryRoadMat=material('#575b5c'),barrierMat=new THREE.MeshStandardMaterial({color:'#a9b0b3',roughness:.48,metalness:.48,side:THREE.DoubleSide}),fenceMat=material('#758078'),concreteMat=material('#b5b3a9'),bridgeDeckMat=material('#575b60'),bridgeStructureMat=material('#8f9494');
const cutoutManifest=candidateConfig.cutout?await get('assets/cutout/manifest.json'):null;
if(detailData&&detailData.surfaceSha256!==cutoutManifest?.surfaceSha256)throw Error('Detailed surface checksum mismatch');
if(collisionData&&collisionData.surfaceSha256!==cutoutManifest?.surfaceSha256)throw Error('Collision surface checksum mismatch');
if(materialData&&materialData.surfaceSha256!==cutoutManifest?.surfaceSha256)throw Error('Shoulder material surface checksum mismatch');
const sceneryData=candidateConfig.smallScenery?await get('assets/small-scenery.json'):null;
if(sceneryData&&(sceneryData.status!=='mapped-small-scenery-candidates'||sceneryData.surfaceSha256!==cutoutManifest?.surfaceSha256||sceneryData.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||!Array.isArray(sceneryData.objects)))throw Error('Small scenery registration mismatch');
const smallScenery=buildSmallScenery(sceneryData?.objects||[]);
world.add(smallScenery);
const curveAudit=candidateConfig.curveAudit?await get('assets/curve-audit.json'):null;
if(curveAudit&&(curveAudit.status!=='full-route-geometry-review-not-survey'||curveAudit.surfaceSha256!==cutoutManifest?.surfaceSha256||curveAudit.sampleCount!==devTrack.sampleCount||curveAudit.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||!Array.isArray(curveAudit.windows)||curveAudit.windows.reduce((sum,w)=>sum+w.sampleCount,0)!==devTrack.sampleCount))throw Error('Curve audit registration mismatch');
const centerlineComparison=candidateConfig.centerlineComparison?await get('assets/centerline-comparison.json'):null;
if(centerlineComparison&&(centerlineComparison.status!=='shared-source-planar-consistency-not-survey'||centerlineComparison.surfaceSha256!==cutoutManifest?.surfaceSha256||centerlineComparison.windows.length!==curveAudit?.windows.length||centerlineComparison.windows.some((w,i)=>w.startM!==curveAudit.windows[i].startM||w.sampleCount!==curveAudit.windows[i].sampleCount||!Number.isFinite(w.p95M))))throw Error('Centerline comparison registration mismatch');
const colorManifest=candidateConfig.groundColors?await get('assets/colors/manifest.json'):null;
const pavementManifest=candidateConfig.pavementColors?await get('assets/pavement/manifest.json'):null;
if(pavementManifest&&(pavementManifest.status!=='registered-aerial-pavement-colors-not-survey'||pavementManifest.surfaceSha256!==cutoutManifest?.surfaceSha256||pavementManifest.chunkM!==250||pavementManifest.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)))throw Error('Pavement texture registration mismatch');
const pavementIndex=new Map((pavementManifest?.chunks||[]).map(t=>[t.chunk,t]));
const shoulderManifest=candidateConfig.roadsideDetail?await get('assets/roadside/manifest.json'):null;
if(shoulderManifest&&(shoulderManifest.status!=='aerial-roadside-material-only'||shoulderManifest.surfaceSha256!==pavementManifest?.surfaceSha256||shoulderManifest.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)))throw Error('Roadside detail registration mismatch');
const shoulderIndex=new Map((shoulderManifest?.chunks||[]).map(t=>[t.chunk,t]));
const kerbManifest=candidateConfig.kerbs?await get('assets/kerbs/manifest.json'):null;
if(kerbManifest&&(kerbManifest.status!=='illustrative-painted-kerb-candidates'||kerbManifest.surfaceSha256!==cutoutManifest?.surfaceSha256||kerbManifest.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||kerbManifest.nominalLiftM!==.04))throw Error('Kerb registration mismatch');
const kerbIndex=new Map((kerbManifest?.chunks||[]).map(t=>[t.chunk,t]));
if(colorManifest&&(colorManifest.status!=='registered-aerial-ground-colors'||colorManifest.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)||colorManifest.resolutionM!==1||!colorManifest.northUp))throw Error('Ground color registration mismatch');
const colorIndex=new Map((colorManifest?.tiles||[]).map(t=>[t.tile.join(','),t]));
const textureLoader=new THREE.TextureLoader();
if(cutoutManifest&&(cutoutManifest.status!=='candidate-road-cutout-not-survey'||cutoutManifest.originUTM.some((v,i)=>Math.abs(v-origin[i])>.001)))throw Error('Cutout registration mismatch');
const cutoutIndex=new Map((cutoutManifest?.tiles||[]).map(t=>[t.tile.join(','),t]));
const terrainIndex=new Map(terrain.tiles.map(t=>[t.tile.join(','),cutoutIndex.has(t.tile.join(','))?{...cutoutIndex.get(t.tile.join(',')),folder:'cutout'}:t]));
const sceneIndex=new Map(sceneData.chunks.map(t=>[t.chunk.join(','),t]));
const activeGround=new Map(),activeScene=new Map(),pendingGround=new Map(),pendingScene=new Map();
if(devTrack){
 // Registered kerb candidates are chainages in planar metres; the GP
 // race renderer operates in 3D arc metres. Convert once, not every frame.
 const ranges=(kerbManifest?.ranges||[]).map(r=>({side:r.side,from:devTrack.distanceAtPlanar(r.fromM),to:devTrack.distanceAtPlanar(r.toM)}));
 devTrack.kerbAt=(d,side)=>{
  const t=((d%devTrack.length)+devTrack.length)%devTrack.length;
  let width=0;
  for(const r of ranges){
   if(r.side!==side)continue;
   const distance=Math.min(...[-devTrack.length,0,devTrack.length].map(shift=>Math.max(r.from-(t+shift),t+shift-r.to,0)));
   // Nominal GP-style stripe, limited to the visually identified region.
   // The actual kerb geometry is illustrative, not surveyed.
   if(distance<1.5)width=Math.max(width,.65*(1-distance/1.5));
  }
  return width;
 };
 devTrack.gpEnvironment=createGPEnvironment(devTrack,activeGround,activeScene,sceneryGround,smallScenery);
 devTrack.gpGroundHeight=(x,z)=>{const h=sceneryGround(x,z);return Number.isFinite(h)?h-devTrack.elevationOrigin:null;};
}
let station=0,mode=0,playing=false,request=0,ready=false,errors=0;
let driving=null,driveMask=0,driveCameraReady=false,loadedStation=0,loadBusy=false,previousCameraOrigin=null;
const keys=new Set();
const flagKeys={ArrowUp:R.FLAG.gas,KeyW:R.FLAG.gas,ArrowDown:R.FLAG.brake,KeyS:R.FLAG.brake,ArrowLeft:R.FLAG.left,KeyA:R.FLAG.left,ArrowRight:R.FLAG.right,KeyD:R.FLAG.right,ShiftLeft:R.FLAG.shift,ShiftRight:R.FLAG.shift,KeyR:R.FLAG.recover};
function refreshMask(){driveMask=0;for(const key of keys)driveMask|=flagKeys[key]||0;}
addEventListener('keydown',e=>{if(driving&&flagKeys[e.code]){e.preventDefault();keys.add(e.code);refreshMask();}});
addEventListener('keyup',e=>{if(flagKeys[e.code]){if(driving)e.preventDefault();keys.delete(e.code);refreshMask();}});
addEventListener('blur',()=>{keys.clear();refreshMask();});
function point(d){
 d=((d%length)+length)%length;
 if(devTrack){const p=devTrack.roadAt(devTrack.distanceAtPlanar(d),0);return new THREE.Vector3(p.x,p.y+devTrack.elevationOrigin+.18,p.z);}
 let lo=0,hi=rows.length-1;
 while(lo+1<hi){const m=(lo+hi)>>1;if(rows[m][0]<=d)lo=m;else hi=m;}
 const a=rows[lo],b=rows[hi],t=(d-a[0])/(b[0]-a[0]);
 return new THREE.Vector3(a[1]+(b[1]-a[1])*t,a[3]+(b[3]-a[3])*t,a[2]+(b[2]-a[2])*t);
}
function mesh(pos,idx,mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));if(idx)g.setIndex(idx);g.computeVertexNormals();return new THREE.Mesh(g,mat);}
function indexedGround(pos,idx){
 const o=mesh(pos,idx,matGround);
 o.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(o.geometry.attributes.position.array,o.geometry.index.array);
 return o;
}
function groundMesh(t){
 if(t.status==='candidate-road-cutout-not-survey'){
  if(!Array.isArray(t.positions)||!Array.isArray(t.indices)||t.positions.length%3||t.indices.length%3||Math.abs(t.coverageErrorM2)>.01)throw Error('Invalid terrain cutout');
  return indexedGround(t.positions,t.indices);
 }
 const step=2,n=101,pos=[],idx=[];
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)pos.push(t.originUTM[0]-origin[0]+i*10,t.heightBaseM+t.height[(j*step)*t.size+i*step]/t.unitsPerMeter,t.originUTM[1]-origin[1]+j*10);
 for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;idx.push(a,c,b,b,c,d);}
 return indexedGround(pos,idx);
}
async function applyGroundColor(obj,key){
 // Orthophotos remain available in the separate inspection dialog only.
 worldUV(obj,6);obj.material=matGround;obj.userData.gameGroundMaterial=true;
}
function buildingArrays(o,wall,roof){
 const ring=o.rings.map(r=>r.slice(0,-1).map(([x,z])=>new THREE.Vector2(x,z)));
 if(!ring.length||ring[0].length<3)return;
 for(const r of ring)for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];wall.push(a.x,o.baseY,a.y,b.x,o.baseY,b.y,b.x,o.roofY,b.y,a.x,o.baseY,a.y,b.x,o.roofY,b.y,a.x,o.roofY,a.y);}
 const tris=THREE.ShapeUtils.triangulateShape(ring[0],ring.slice(1)),all=ring.flat();
 for(const tri of tris)for(const i of tri)roof.push(all[i].x,o.roofY,all[i].y);
}
// Inferred facade details only; never change a mapped footprint or roof height.
function facadeArrays(o,windows,doors,trim){
 const named=o.name||'',type=o.building||'';
 const hotel=type==='hotel',workshop=/Werkstätten|Technische Abnahme|Box 77/.test(named)||type==='garage'||type==='industrial';
 const tower=/Tower/.test(named),publicHall=/Ring Boulevard|Welcome-Center/.test(named);
 if(!hotel&&!workshop&&!tower&&!publicHall)return;
 const h=o.roofY-o.baseY,ring=o.rings[0];if(h<2.8||ring.length<4)return;
 let signed=0;for(let i=0;i<ring.length-1;i++)signed+=ring[i][0]*ring[i+1][1]-ring[i+1][0]*ring[i][1];
 for(let i=0;i<ring.length-1;i++){
  const a=ring[i],b=ring[i+1],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<2)continue;
  const nx=Math.sign(signed)*dz/len*.026,nz=-Math.sign(signed)*dx/len*.026;
  function panel(out,x0,x1,y0,y1){
   if(x1<=x0||y1<=y0)return;
   const v=(x,y)=>[a[0]+dx*x/len+nx,y,a[1]+dz*x/len+nz];
   const A=v(x0,y0),B=v(x1,y0),C=v(x0,y1),D=v(x1,y1);
   out.push(...A,...B,...C,...B,...D,...C);
  }
  const base=o.baseY,roof=o.roofY;
  if(workshop){
   const bays=Math.floor(len/3.5);
   for(let j=0;j<bays;j++){const x=(j+.5)*len/bays;panel(doors,x-1.22,x+1.22,base+.25,Math.min(base+2.9,roof-.55));}
   if(h>4.5)panel(windows,.5,len-.5,roof-2.1,roof-.85);
  }else{
   const floors=Math.max(1,Math.floor(h/3.2)),bays=Math.max(1,Math.floor(len/(hotel?2.8:3.3)));
   for(let floor=0;floor<floors;floor++){
    const y=base+(floor+.5)*h/floors,half=Math.min(.72,h/floors*.27);
    for(let j=0;j<bays;j++){const x=(j+.5)*len/bays,w=Math.min(len/bays*.36,hotel?.83:1.28);panel(windows,x-w,x+w,y-half,y+half);}
    if(floor>0)panel(trim,.05,len-.05,base+floor*h/floors-.07,base+floor*h/floors+.07);
   }
  }
  panel(trim,.05,len-.05,roof-.18,roof-.045);
 }
}
function ribbon(points,width,lift,out){
 for(let i=0;i+1<points.length;i++){
  const a=points[i],b=points[i+1],dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz);if(l<.001)continue;
  const x=dz/l*width/2,z=-dx/l*width/2;
  const A=[a[0]-x,a[1]+lift,a[2]-z],B=[a[0]+x,a[1]+lift,a[2]+z],C=[b[0]-x,b[1]+lift,b[2]-z],D=[b[0]+x,b[1]+lift,b[2]+z];
  out.push(...A,...C,...B,...B,...C,...D);
 }
}
function barrierArrays(o,rails,fences,concrete){
 const subtype=o.subtype||'';
 const isRail=['guard_rail','crash_barrier'].includes(subtype);
 const isFence=['fence','chain_link','wire_fence','gate','lift_gate'].includes(subtype);
 const target=isRail?rails:isFence?fences:concrete;
 const points=o.points;
 if(points.length<2)return;
 // Shared cross-section orientation avoids open seams between consecutive
 // segments. Dimensions are illustrative metric profiles, not surveyed.
 const normal=i=>{
  const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
  const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)||1;
  return [dz/len,-dx/len];
 };
 const normals=points.map((_,i)=>normal(i));
 const v=(p,n,s,h)=>[p[0]+n[0]*s,p[1]+h,p[2]+n[1]*s];
 const quad=(a,b,c,d)=>target.push(...a,...c,...b,...b,...c,...d);
 const section=(a,b,na,nb,profile)=>{
  for(let k=0;k<profile.length;k++){
   const [s0,h0]=profile[k],[s1,h1]=profile[(k+1)%profile.length];
   quad(v(a,na,s0,h0),v(a,na,s1,h1),v(b,nb,s0,h0),v(b,nb,s1,h1));
  }
 };
 // Corrugated double-wave steel profile with real depth, not flat ribbons.
 const beam=[[-.055,0],[.045,0],[.085,.06],[.025,.13],[.085,.20],[.045,.26],[-.055,.26],[-.025,.20],[-.065,.13],[-.025,.06]];
 const shifted=(shape,h)=>shape.map(([s,y])=>[s,y+h]);
 const lower=shifted(beam,.34),upper=shifted(beam,.67);
 const wall=[[-.29,0],[.29,0],[.20,.34],[.13,.91],[-.13,.91],[-.20,.34]];
 const wire=h=>[[-.009,h-.009],[.009,h-.009],[.009,h+.009],[-.009,h+.009]];
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1],na=normals[i],nb=normals[i+1],dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz);
  if(len<.001)continue;
  if(isRail){section(a,b,na,nb,lower);section(a,b,na,nb,upper);}
  else if(isFence){for(const h of [.12,.77,1.55])section(a,b,na,nb,wire(h));}
  else section(a,b,na,nb,wall);
  if(!isRail&&!isFence)continue;
  const count=Math.max(1,Math.ceil(len/(isRail?2:2.5))),half=isRail?.055:.035,high=isRail?.99:1.62;
  const n=[dz/len,-dx/len],ux=dx/len,uz=dz/len;
  for(let j=0;j<count;j++){
   const t=j/count,x=a[0]+dx*t,z=a[2]+dz*t,y=a[1]+(b[1]-a[1])*t;
   // Rectangular steel supports extend into terrain to avoid floating.
   const p=[x-ux*half,y,z-uz*half],q=[x+ux*half,y,z+uz*half];
   section(p,q,n,n,[[-half,-.12],[half,-.12],[half,high],[-half,high]]);
   const top=[v(p,n,-half,high),v(p,n,half,high),v(q,n,-half,high),v(q,n,half,high)];
   quad(...top);
  }
 }
}
// Grounded scenery uses the same final triangles as vehicle collision,
// rather than the earlier five-metre DGM samples. Keep mapped x/z and
// dimensions unchanged; never resnap bridge or tunnel structures.
function sceneryGround(x,z){
 const e=Math.floor((x+origin[0])/1000),n=Math.floor((z+origin[1])/1000);
 const h=activeGround.get(e+','+n)?.userData.heightAt?.(x,z);
 if(Number.isFinite(h))return h;
 // Shared tile edges can quantize to the adjacent tile.
 if(Math.abs((x+origin[0])-Math.round((x+origin[0])/1000)*1000)<.01||
    Math.abs((z+origin[1])-Math.round((z+origin[1])/1000)*1000)<.01){
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const h=activeGround.get((e+i)+','+(n+j))?.userData.heightAt?.(x,z);
   if(Number.isFinite(h))return h;
  }
 }
 return null;
}
function sceneMesh(t){
 const group=new THREE.Group(),trees=[],walls=[],roofs=[],roads=[],auxiliary=[],rails=[],fences=[],concrete=[],stand=[[],[],[]],windows=[],doors=[],trim=[],bridgeDeck=[],bridgeStructure=[],tunnelFloor=[],tunnelConcrete=[];
 let architectureObjects=0,bridgeObjects=0,tunnelObjects=0,groundedTrees=0,groundedBarriers=0;
 for(const o of t.objects){
  if(o.type==='tree'){
   const [x,y,z]=o.p,h=sceneryGround(x,z);
   if(h!==null){trees.push({...o,p:[x,h,z]});groundedTrees++;}
   else trees.push(o);
  }
  else if(o.type==='building'){buildingArrays(o,walls,roofs);facadeArrays(o,windows,doors,trim);}
  else if(o.type==='architecture'){
   if(o.style!=='grandstand'||!o.meshes)throw Error('Invalid architecture');
   for(const [i,key] of ['concrete','seat','trim'].entries()){
    const p=o.meshes[key];if(!Array.isArray(p)||p.length%9)throw Error('Invalid architecture mesh');
    for(const v of p)stand[i].push(v);
   }
   architectureObjects++;
  }
  else if(o.type==='road'&&!o.bridge&&!o.tunnel&&o.subtype!=='raceway')ribbon(o.points,o.width||4,.12,roads);
  else if(o.type==='clippedSurfaceRoad'){
   if(!Array.isArray(o.positions)||o.positions.length%9||o.positions.some(v=>!Number.isFinite(v)))throw Error('Invalid clipped surface road');
   for(const v of o.positions)roads.push(v);
  }
  else if(o.type==='bridgeStructure'){
   if(!o.meshes)throw Error('Missing bridge geometry');
   for(const [key,out] of [['deck',bridgeDeck],['structure',bridgeStructure]]){
    const p=o.meshes[key];if(!Array.isArray(p)||p.length%9||p.some(v=>!Number.isFinite(v)))throw Error('Invalid bridge mesh');
    for(const v of p)out.push(v);
   }
   bridgeObjects++;
  }
  else if(o.type==='tunnelStructure'){
   if(!o.meshes||o.status!=='provisional-tunnel-visual-candidate')throw Error('Invalid tunnel candidate');
   for(const [key,out] of [['floor',tunnelFloor],['walls',tunnelConcrete],['ceiling',tunnelConcrete],['portalFrames',tunnelConcrete],['ramps',tunnelFloor],['retainingWalls',tunnelConcrete]]){
    const p=o.meshes[key];if(!Array.isArray(p)||p.length%9||p.some(v=>!Number.isFinite(v)))throw Error('Invalid tunnel mesh');
    for(const v of p)out.push(v);
   }
   tunnelObjects++;
  }
  else if(o.type==='auxiliaryRaceway'){if(!Array.isArray(o.positions)||o.positions.length%9)throw Error('Invalid auxiliary raceway mesh');for(const p of o.positions)auxiliary.push(p);}
  else if(o.type==='barrier'){
   const points=o.bridge||o.tunnel?o.points:o.points.map(p=>{
    const h=sceneryGround(p[0],p[2]);
    if(h===null)return p;
    groundedBarriers++;return [p[0],h,p[2]];
   });
   barrierArrays({...o,points},rails,fences,concrete);
  }
 }
 for(const [p,m] of [[walls,matWall],[roofs,matRoof],[roads,roadMat],[auxiliary,auxiliaryRoadMat],[rails,barrierMat],[fences,fenceMat],[concrete,concreteMat],[stand[0],standConcrete],[stand[1],standSeats],[stand[2],standTrim],[windows,windowMat],[doors,garageDoorMat],[trim,facadeTrim],[bridgeDeck,bridgeDeckMat],[bridgeStructure,bridgeStructureMat],[tunnelFloor,auxiliaryRoadMat],[tunnelConcrete,bridgeStructureMat]])if(p.length){const obj=mesh(p,null,m);
  obj.userData.gpGround=[roadMat,auxiliaryRoadMat].includes(m);
  obj.userData.gpSkip=[barrierMat,concreteMat].includes(m);
  group.add(obj);
 }
 group.userData.groundedTrees=groundedTrees;group.userData.groundedBarriers=groundedBarriers;
 group.userData.architectureObjects=architectureObjects;group.userData.bridgeObjects=bridgeObjects;group.userData.tunnelObjects=tunnelObjects;group.userData.facadeTriangles=(windows.length+doors.length+trim.length)/9;
 if(trees.length){
  group.userData.gpTrees=trees;
  const forest=buildForest(trees,treeMat,trunkMat);
  group.add(forest.crowns,forest.trunks,forest.far);
  group.userData.treeLod=forest;
 }
 return group;
}
function dispose(obj){obj.traverse(o=>{if(o.geometry&&!sharedGeometry.has(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.userData.ownedGroundMaterial){o.material.map.dispose();o.material.dispose();}});world.remove(obj);}
async function ensure(key,index,active,pending,folder,build){
 if(active.has(key))return;
 if(pending.has(key))return pending.get(key);
 const entry=index.get(key);if(!entry)return;
 const task=(async()=>{const data=await get('assets/'+(entry.folder||folder)+'/'+entry.file);const o=build(data);try{if(folder==='terrain')await applyGroundColor(o,key);}catch(e){dispose(o);throw e;}active.set(key,o);world.add(o);invalidateInspection();})().finally(()=>pending.delete(key));
 pending.set(key,task);return task;
}
function nearby(x,z,size,r,index,offset=[0,0]){
 const a=Math.floor((x+offset[0])/size),b=Math.floor((z+offset[1])/size),keys=[];
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const key=(a+i)+','+(b+j);if(index.has(key))keys.push(key);}
 return keys;
}
// Keep the current contact area loaded while preparing the next section.
// A missing contact tile pauses physics, but cosmetic loads do not.
const STREAM_LOOKAHEAD=220;
let streamKey='',streamRequests=0,streamWaitSeconds=0,streamFailure=false;
const contactKeys=(p)=>nearby(p.x,p.z,1000,0,terrainIndex,origin);
function canAdvance(){
 if(!ready||streamFailure)return false;
 const car=driving?.cars[duelSeat];if(!car)return false;
 const p=devTrack.roadAt(car.d,car.x),ahead=devTrack.roadAt(car.d+Math.max(12,car.v*.4),car.x);
 return [p,ahead].every(q=>contactKeys(q).some(k=>activeGround.has(k)));
}
async function loadView(force=true){
 const at=station,p=point(at),ahead=point(at+STREAM_LOOKAHEAD);
 const unique=(a,b)=>[...new Set([...a,...b])];
 const g=unique(nearby(p.x,p.z,1000,1,terrainIndex,origin),nearby(ahead.x,ahead.z,1000,1,terrainIndex,origin));
 const s=unique(nearby(p.x,p.z,250,qualityProfiles[quality].sceneRadius,sceneIndex),nearby(ahead.x,ahead.z,250,1,sceneIndex));
 const key=g.slice().sort().join(';')+'|'+s.slice().sort().join(';');
 if(!force&&key===streamKey){loadedStation=at;return;}
 const generation=++request;streamKey=key;streamRequests++;loadBusy=true;streamFailure=false;
 el('status').textContent='Lade sichtbare Geländekacheln und Landschaft …';
 try{
  // Load the current contact tile first; the distant geometry may follow.
  const current=contactKeys(p);
  await Promise.all(current.map(k=>ensure(k,terrainIndex,activeGround,pendingGround,'terrain',groundMesh)));
  if(generation!==request)return;
  await Promise.all(g.map(k=>ensure(k,terrainIndex,activeGround,pendingGround,'terrain',groundMesh)));
  if(generation!==request)return;
  await Promise.all(s.map(k=>ensure(k,sceneIndex,activeScene,pendingScene,'scene',sceneMesh)));
  if(generation!==request)return;
  // Retain the current area even if the car advanced during loading.
  const live=point(station),keepGround=new Set([...g,...nearby(live.x,live.z,1000,1,terrainIndex,origin)]),keepScene=new Set([...s,...nearby(live.x,live.z,250,qualityProfiles[quality].sceneRadius,sceneIndex)]);
  for(const [k,o] of activeGround)if(!keepGround.has(k)){dispose(o);activeGround.delete(k);}
  for(const [k,o] of activeScene)if(!keepScene.has(k)){dispose(o);activeScene.delete(k);}
  for(const obj of smallScenery.children){
   const h=sceneryGround(obj.position.x,obj.position.z);
   if(h!==null)obj.position.y=h;
  }
  smallScenery.userData.gpRevision=(smallScenery.userData.gpRevision||0)+1;
  updateTreeLod(true);invalidateInspection();ready=true;loadedStation=at;el('status').textContent=activeGround.size+' Geländekacheln · '+activeScene.size+' Objektabschnitte geladen';window.previewReady=true;
 }catch(e){if(generation===request){streamFailure=true;streamKey='';errors++;el('status').textContent='Datenfehler: '+e.message;console.error(e);}}finally{if(generation===request)loadBusy=false;}
}
// Preview-only road: no surface in flagged intervals. Geometry keeps
// its real-world scale; the nominal 9m width remains an assumption.
const roadPreviewMat=material('#55595a'),edgePreviewMat=material('#d0d0c8');
const warningMat=new THREE.LineBasicMaterial({color:'#ff6545'});
const roadGroups=new Map(),pavementMeshes=new Map();
let realisticRoad=true;
const reviewRoadObjects=[];
if(candidateSurface){
 const reviewMaterials=[roadPreviewMat,material('#68615a'),material('#9a5945')];
 for(let i=0;i<candidateSurface.rows.length-1;i++){
  const a=candidateSurface.rows[i],b=candidateSurface.rows[i+1],key=Math.floor(a[0]/250);
  if(!roadGroups.has(key))roadGroups.set(key,{candidate:[[],[],[]],pavement:[],uv:[],edge:[],warning:[]});
  const g=roadGroups.get(key);
  const flags=a[15]|b[15],kind=flags&14?2:flags&1?1:0;
  const columns=devTrack.columnsAt(i);
  function vertex(index,column){const v=devTrack.vertexAt(index,column,columns);v[1]+=.18;return v;}
  for(let j=0;j<columns-1;j++){
   const A=vertex(i,j),B=vertex(i,j+1),C=vertex(i+1,j),D=vertex(i+1,j+1);
   g.candidate[kind].push(...A,...C,...B,...B,...C,...D);
   if(pavementManifest){
    const uv=(r,column)=>{const f=2*column/(columns-1)-1,side=f<0?f*r[5]:f*r[6];return [.5+side/(2*pavementManifest.halfWidthM),1-(r[0]-key*250)/pavementManifest.textureLengthM];};
    g.pavement.push(...A,...C,...B,...B,...C,...D);
    g.uv.push(...uv(a,j),...uv(b,j),...uv(a,j+1),...uv(a,j+1),...uv(b,j),...uv(b,j+1));
   }
  }
  // White edge lines lie on the exact driving surface, not on imagery.
  for(const side of [-1,1]){
   const j=side<0?0:columns-1,k=side<0?1:columns-2;
   const A=vertex(i,j),B=vertex(i+1,j);
   const inner=(index,edge)=>{const q=vertex(index,k),dist=Math.hypot(q[0]-edge[0],q[2]-edge[2]),t=Math.min(1,.13/Math.max(.001,dist));return edge.map((v,m)=>v+(q[m]-v)*t);};
   const C=inner(i,A),D=inner(i+1,B);for(const q of [A,B,C,D])q[1]+=.012;
   g.edge.push(...A,...B,...C,...C,...B,...D);
  }
  if(flags&14)g.warning.push(a[1],a[10]+2,a[2],b[1],b[10]+2,b[2]);
 }
 for(const [key,g] of roadGroups){
  g.candidate.forEach((p,i)=>{if(p.length){const o=mesh(p,null,reviewMaterials[i]);world.add(o);reviewRoadObjects.push(o);}});
  if(g.warning.length){const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(g.warning,3));const o=new THREE.LineSegments(geom,warningMat);world.add(o);reviewRoadObjects.push(o);}
  if(g.pavement.length){
   const o=mesh(g.pavement,null,gameAsphalt);worldUV(o,4);
   o.visible=false;world.add(o);const edge=mesh(g.edge,null,edgePreviewMat);edge.visible=false;world.add(edge);pavementMeshes.set(key,{mesh:o,edge,pending:null,wanted:false});
  }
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
function syncShoulder(key,e){
 const entry=shoulderIndex.get(key);
 if(!entry)return;
 if(!e.wanted){
  if(e.shoulder){world.remove(e.shoulder);e.shoulder.geometry.dispose();e.shoulder.material.dispose();e.shoulder=null;}
  return;
 }
 if(e.shoulder){e.shoulder.visible=true;return;}
 if(e.shoulderPending)return;
 e.shoulderPending=get('assets/roadside/'+entry.file).then(d=>{
  if(!e.wanted)return;
  if(d.status!=='aerial-roadside-material-only'||d.chunk!==key||!Array.isArray(d.positions)||!Array.isArray(d.uv)||d.positions.length%9||d.uv.length*3!==d.positions.length*2)throw Error('Invalid roadside detail');
  // A small neutral material transition rather than baking trees and shadows into the ground.
  const mat=gameShoulder.clone();const o=mesh(d.positions,null,mat);worldUV(o,3);
  const colors=[];for(let i=0;i<d.uv.length;i+=2){const u=d.uv[i],v=d.uv[i+1],stationM=key*250+(1-v)*pavementManifest.textureLengthM;const offset=(u-.5)*2*pavementManifest.halfWidthM;const m=devTrack.shoulderMaterialAt?.(devTrack.distanceAtPlanar(stationM),offset);const col=new THREE.Color(m==='runoff'?'#b4a386':'#637f4e');colors.push(col.r,col.g,col.b);}o.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));mat.vertexColors=true;
  e.shoulder=o;world.add(o);invalidateInspection();
 }).catch(err=>{errors++;console.error(err);}).finally(()=>{e.shoulderPending=null;});
}
function syncKerb(key,e){
 const entry=kerbIndex.get(key);
 if(!entry)return;
 if(!e.wanted){
  if(e.kerb){world.remove(e.kerb);e.kerb.geometry.dispose();e.kerb.material.dispose();e.kerb=null;}
  return;
 }
 if(e.kerb)return;
 if(e.kerbPending)return;
 e.kerbPending=get('assets/kerbs/'+entry.file).then(d=>{
  if(!e.wanted)return;
  if(d.status!=='illustrative-painted-kerb-candidates'||d.chunk!==key||!Array.isArray(d.positions)||!Array.isArray(d.uv)||d.positions.length%9||d.uv.length*3!==d.positions.length*2||!d.positions.every(Number.isFinite))throw Error('Invalid kerb mesh');
  const mat=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.92,side:THREE.DoubleSide});
  const o=mesh(d.positions,null,mat),colors=[];
  for(let i=0;i<d.uv.length;i+=6){const stationM=key*250+(1-(d.uv[i+1]+d.uv[i+3]+d.uv[i+5])/3)*pavementManifest.textureLengthM;const col=new THREE.Color(Math.floor(stationM/1.4)%2?'#e7e2d5':'#b53e35');for(let j=0;j<3;j++)colors.push(col.r,col.g,col.b);}o.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const p=o.geometry.attributes.position.array;
  o.userData.heightAt=globalThis.GarageRepublicGroundContact.createHeightIndex(p,Uint32Array.from({length:p.length/3},(_,i)=>i),4);
  e.kerb=o;world.add(o);invalidateInspection();
 }).catch(err=>{errors++;console.error(err);}).finally(()=>{e.kerbPending=null;});
}
function updatePavement(){
 invalidateInspection();if(!pavementManifest)return;
 const count=pavementIndex.size,base=Math.floor(station/250);
 for(const [key,e] of pavementMeshes){
  const gap=Math.min(Math.abs(key-base),count-Math.abs(key-base));
  e.wanted=realisticRoad&&gap<=qualityProfiles[quality].roadRadius;e.mesh.visible=realisticRoad&&gap<=5;
  e.edge.visible=e.mesh.visible;
  syncShoulder(key,e);syncKerb(key,e);
 }
 for(const o of reviewRoadObjects)o.visible=!realisticRoad;
 line.visible=!realisticRoad&&!driving;
}
function setPavementMode(on){
 realisticRoad=!!on&&!!pavementManifest;
 el('pavement-mode').textContent=realisticRoad?'Prüffarben anzeigen':'Spielgrafik anzeigen';
 updatePavement();
}
el('pavement-mode').disabled=!pavementManifest;
el('pavement-mode').onclick=()=>setPavementMode(!realisticRoad);
function move(d,load=true){
 invalidateInspection();if(driving)stopDriving();
 station=((d%length)+length)%length;el('distance').value=Math.floor(station);
 const p=point(station),a=point(station-8),b=point(station+8),dir=b.clone().sub(a);dir.y=0;dir.normalize();
 if(mode===0){camera.position.copy(p).addScaledVector(dir,-35).add(new THREE.Vector3(0,21,0));camera.lookAt(p.clone().addScaledVector(dir,48));}
 else{camera.position.copy(p).add(new THREE.Vector3(85,240,85));camera.lookAt(p);}
 el('station').textContent='Nordschleife · '+(station/1000).toFixed(3)+' km · '+p.y.toFixed(1)+' m ü. NHN';
 if(load){loadView();updatePavement();}
}
// Use the garage model's real dimensions, wheelbase and selected paint.
const vehicleRig=createVehicle(selectedModel,vehicleProfile,vehicleProfile.model),vehicle=vehicleRig.group;
vehicle.visible=false;world.add(vehicle);
el('vehicle-info').textContent=selectedModel.name+' · '+vehicleProfile.upgrades.length+' Upgrades · '+vehicleProfile.setup;
const follow=new THREE.Vector3(),look=new THREE.Vector3(),rivalRigs=[];
function stopDriving(){
 aerialReview?.show();
 fullLap=false;el('lap-result').hidden=true;
 for(const rig of rivalRigs)rig.group.visible=false;
 driving=null;setGPDriving(false);keys.clear();refreshMask();vehicle.visible=false;line.visible=!realisticRoad;
 el('drive').textContent=careerCompleted?'Zum Rennkalender zurückkehren':careerLaunch?'Finale starten':'Testfahrt starten';el('drive').disabled=careerCompleted;el('drive-hud').hidden=true;el('play').disabled=false;el('race-opponents').disabled=careerLaunch;
}
function startDriving(){
 if(!devTrack||!ready||loadBusy||careerCompleted||(duelLaunch&&!duelStarted))return false;
 playing=false;el('play').textContent='Vorschau abspielen';el('play').disabled=true;
 const opponents=careerLaunch||el('race-opponents').checked;
 if(opponents)station=0;
 fullLap=station<.001;lapResultSent=false;lapSequence++;
 el('lap-result').hidden=true;
 driving=duelLaunch?R.createNordschleifeDuel(devTrack,duelProfiles,launchParams.get('raceMode')==='time'?'time':'sprint'):R.createDevelopmentRace(devTrack,vehicleProfile,opponents,careerLaunch);
 driving.cars[0].d=devTrack.distanceAtPlanar(station);
 if(opponents||duelLaunch){
  for(const car of driving.cars.filter(c=>c.id!==duelSeat)){
   if(!rivalRigs[duelLaunch?0:car.id-1]){const rig=createVehicle(M.MODELS[car.profile.model],car.profile,car.profile.model);rivalRigs[duelLaunch?0:car.id-1]=rig;world.add(rig.group);}
  }
  loadView();
 }driveCameraReady=false;
 setGPDriving(true);
 aerialReview?.hide();vehicle.visible=true;line.visible=false;setPavementMode(true);el('drive').textContent='Testfahrt beenden';el('drive-hud').hidden=false;el('race-opponents').disabled=true;
 return true;
}
function groundContact(d,x){
 const p=devTrack.roadAt(d,x),section=devTrack.section(d);
 if(x>=-section.left&&x<=section.right)return p;
 const e=Math.floor((p.x+origin[0])/1000),n=Math.floor((p.z+origin[1])/1000);
 // Include neighbours for numerical precision at shared tile edges.
 let y=null;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
  const h=activeGround.get((e+i)+','+(n+j))?.userData.heightAt?.(p.x,p.z);
  if(h!=null&&(y===null||h>y))y=h;
 }
 let kerbContact=false;
 if(y!==null&&kerbIndex.size){
  const count=pavementIndex.size,base=Math.floor(devTrack.planarAt(d)/250);
  for(let i=-1;i<=1;i++){
   const h=pavementMeshes.get((base+i+count)%count)?.kerb?.userData.heightAt?.(p.x,p.z);
   if(h!=null&&h>y){y=h;kerbContact=true;}
  }
 }
 return y===null?{...p,groundMissing:true}:{...p,y:y-devTrack.elevationOrigin-.18,terrainContact:true,kerbContact};
}
function poseRivals(dt){
 for(const car of driving.cars.filter(c=>c.id!==duelSeat)){
  const rig=rivalRigs[duelLaunch?0:car.id-1];if(!rig)continue;
  const p=groundContact(car.d,car.x),near=Math.hypot(p.x-vehicle.position.x,p.z-vehicle.position.z)<300;
  rig.group.visible=near;
  if(!near)continue;
  const front=groundContact(car.d+rig.axle,car.x),rear=groundContact(car.d-rig.axle,car.x);
  const left=groundContact(car.d,car.x-rig.track/2),right=groundContact(car.d,car.x+rig.track/2);
  rig.group.position.set(p.x,p.y+devTrack.elevationOrigin+.18,p.z);
  rig.group.rotation.set(-Math.atan2(front.y-rear.y,2*rig.axle),p.heading+car.yaw,Math.atan2(right.y-left.y,rig.track),'YXZ');
  for(const w of rig.wheels){w.pivot.rotation.y=w.front?car.steering:0;w.roll.rotation.x=(w.roll.rotation.x+car.v*dt/w.radius)%(2*Math.PI);}
 }
}
function poseVehicle(dt){
 const car=driving.cars[duelSeat],d=car.d,x=car.x,s=groundContact(d,x),baseY=devTrack.elevationOrigin+.18;
 const y=s.y+baseY;
 const axle=vehicleRig.axle,halfTrack=vehicleRig.track/2;
 const front=groundContact(d+axle,x),rear=groundContact(d-axle,x);
 const left=groundContact(d,x-halfTrack),right=groundContact(d,x+halfTrack);
 vehicle.position.set(s.x,y,s.z);
 vehicle.rotation.set(-Math.atan2(front.y-rear.y,2*axle),s.heading+car.yaw,Math.atan2(right.y-left.y,2*halfTrack),'YXZ');
 for(const w of vehicleRig.wheels){w.pivot.rotation.y=w.front?car.steering:0;w.roll.rotation.x=(w.roll.rotation.x+car.v*dt/w.radius)%(2*Math.PI);}
 poseRivals(dt);
 station=car.finish?devTrack.planarLength:devTrack.planarAt(d);el('distance').value=Math.floor(station);
 const yaw=s.heading+car.yaw,dir=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
 const p=vehicle.position;
 // Align camera pitch with the filtered road grade, not with a fixed
 // horizontal plane. Preserve a metre-scale height above the racing line.
 const d0=devTrack.at(d-7),d1=devTrack.at(d+13);
 const grade=Math.max(-.18,Math.min(.18,(d1.y-d0.y)/Math.max(1,Math.hypot(d1.x-d0.x,d1.z-d0.z))));
 // Use the GP camera's speed-dependent distance and height.
 const speed=Math.max(0,car.v),speedMix=Math.min(1,speed/64);
 const behind=7.1+3.1*speedMix,height=2.75+Math.min(1.09,speed*.024);
 const ahead=devTrack.at(d+Math.min(65,13+speed*.79));
 const lead=Math.atan2(Math.sin(ahead.heading-yaw),Math.cos(ahead.heading-yaw));
 const lateral=Math.max(-1.25,Math.min(1.25,car.steering*5.5+Math.sin(lead)*1.1));
 follow.copy(p).addScaledVector(dir,-behind).add(new THREE.Vector3(Math.cos(yaw)*lateral,height-behind*grade,-Math.sin(yaw)*lateral));
 const lookYaw=yaw+Math.max(-.28,Math.min(.28,lead*.4));
 look.copy(p).addScaledVector(new THREE.Vector3(Math.sin(lookYaw),0,Math.cos(lookYaw)),13).add(new THREE.Vector3(0,1.45+13*grade,0));
 // Prevent the chase camera from dipping into embankments on hill crests.
 const groundAtCamera=(x,z)=>{
  const e=Math.floor((x+origin[0])/1000),n=Math.floor((z+origin[1])/1000);
  let y=-Infinity;
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const h=activeGround.get((e+i)+','+(n+j))?.userData.heightAt?.(x,z);
   if(Number.isFinite(h))y=Math.max(y,h);
  }
  return y;
 };
 follow.y=Math.max(follow.y,groundAtCamera(follow.x,follow.z)+.75);
 const teleport=previousCameraOrigin&&previousCameraOrigin.distanceTo(p)>Math.max(28,speed*dt*3+8);
 if(!driveCameraReady||!previousCameraOrigin||teleport){camera.position.copy(follow);driveCameraReady=true;}
 else{
  // Translate by the vehicle's movement before damping its relative
  // offset. World-space lerp alone creates excessive high-speed lag.
  camera.position.add(p).sub(previousCameraOrigin);
  camera.position.lerp(follow,1-Math.exp(-dt*8));
 }
 if(!previousCameraOrigin)previousCameraOrigin=new THREE.Vector3();
 previousCameraOrigin.copy(p);
 camera.position.y=Math.max(camera.position.y,groundAtCamera(camera.position.x,camera.position.z)+.75);
 camera.lookAt(look);
 el('station').textContent='Nordschleife · '+(d/1000).toFixed(3)+' / '+(devTrack.length/1000).toFixed(3)+' km';
 el('drive-hud').textContent=(driving.countdown>0?'Start in '+Math.ceil(driving.countdown):Math.round(car.v*3.6)+' km/h · Gang '+car.gear+' · '+driving.elapsed.toFixed(1)+' s')+(driving.cars.length>1?' · Platz '+(R.order(driving).indexOf(car)+1)+' / '+driving.cars.length:'')+(driving.done?(car.finish?' · Ziel erreicht':' · Zeitlimit'):'')+(s.flags?' · unbestätigter Streckenbereich':' · Luftbildkandidat');
}
function publishLapResult(){
 if(!driving?.done||lapResultSent)return;
 lapResultSent=true;
 const verdict=R.verdict(driving,duelSeat),out=el('lap-result');
 out.hidden=false;
 if(!verdict){out.textContent='Zeitlimit erreicht · keine Bestzeit';return;}
 const minutes=Math.floor(verdict.time/60),seconds=(verdict.time%60).toFixed(2).padStart(5,'0');
 out.textContent=(driving.cars.length>1?'Platz '+verdict.place+' / '+driving.cars.length+' · ':'')+minutes+':'+seconds+(fullLap?' · vollständige Runde':' · Teilstreckenübung, keine Bestzeit');
 if(careerLaunch&&fullLap){careerCompleted=true;out.textContent+=' · Für das nächste gewertete Rennen zum Rennkalender zurückkehren.';}
 if(!duelLaunch&&fullLap&&window.parent!==window&&launchToken&&launchSurface===cutoutManifest?.surfaceSha256&&/^[a-f0-9]{64}$/.test(launchSurface||'')){
  window.parent.postMessage({type:'gr-nordschleife-result',session:launchToken,surface:launchSurface,lap:lapSequence,model:vehicleProfile.model,time:verdict.time,place:verdict.place,slots:driving.cars.length,career:careerLaunch},location.origin);
 }
}
if(duelLaunch){
 for(const id of ['sector','distance','back','forward','mode','play','drive','race-opponents','aerial-open','curve-audit'])el(id).hidden=true;
 el('vehicle-info').textContent+=' · Online-Duell · Warte auf gemeinsamen Start';
 addEventListener('message',e=>{
  const m=e.data;if(e.source!==window.parent||e.origin!==location.origin||m?.type!=='gr-nordschleife-duel'||m.session!==launchToken)return;
  if(m.kind==='start'&&!duelStarted&&ready&&!loadBusy){duelStarted=true;station=0;startDriving();}
  else if(m.kind==='input'&&!duelSeat&&Number.isInteger(m.mask)&&m.mask>=0&&m.mask<=63){duelRemoteMask=m.mask;duelRemoteAt=performance.now();}
  else if(m.kind==='frame'&&duelSeat&&driving)R.receive(driving,m.state);
 });
}
if(careerLaunch){
 el('drive').textContent='Finale starten';el('race-opponents').checked=true;el('race-opponents').disabled=true;
 for(const id of ['sector','distance','back','forward','mode','play'])el(id).hidden=true;
 el('vehicle-info').textContent+=' · Karrierefinale: ein vollständiger Rennlauf pro Start aus dem Rennkalender.';
}
el('drive').disabled=!devTrack;
el('drive').onclick=()=>{if(driving){stopDriving();move(station);}else startDriving();};
for(const b of document.querySelectorAll('[data-key]')){
 const key=b.dataset.key;
 b.addEventListener('pointerdown',e=>{if(!driving)return;b.setPointerCapture(e.pointerId);keys.add(key);refreshMask();});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,()=>{keys.delete(key);refreshMask();});
}
const sectorOptions=[];
if(landmarkData){
 const select=el('sector');
 for(const sector of landmarkData.sectors){
  const valid=sector.candidates.filter(c=>Number.isFinite(c.chainageM)&&c.chainageM>=0&&c.chainageM<length);
  if(!valid.length)continue;
  const group=document.createElement('optgroup');group.label=sector.name;
  for(let i=0;i<valid.length;i++){
   const candidate=valid[i],id=sectorOptions.length;
   sectorOptions.push({sector:sector.name,...candidate});
   const opt=document.createElement('option');opt.value=String(id);opt.textContent=valid.length===1?sector.name:candidate.name+' · '+candidate.category+' · '+candidate.offsetM.toFixed(1)+' m Abstand zur Referenz';group.append(opt);
  }
  select.append(group);
 }
 select.disabled=!sectorOptions.length;
 select.addEventListener('change',()=>{
  const entry=sectorOptions[Number(select.value)];
  if(select.value===''||!entry){el('sector-review').hidden=true;return;}
  move(entry.chainageM);
  const elReview=el('sector-review');elReview.hidden=false;
  elReview.textContent=entry.sector+' — OSM-Kandidat, nicht visuell bestätigt. Quellenobjekt '+entry.sourceId+'; '+entry.unconfirmedWidthCount+' unsichere Querprofile im Prüfbereich.';
 });
}
const aerialReview=careerLaunch||duelLaunch?null:setupAerialReview({button:el('aerial-open'),dialog:el('aerial-dialog'),canvas:el('aerial-canvas'),caption:el('aerial-caption'),previous:el('aerial-previous'),next:el('aerial-next'),close:el('aerial-close'),manifest:pavementManifest,index:pavementIndex,track:devTrack,getStation:()=>station,onMove:d=>{if(!driving)move(d);}});
if(careerLaunch||duelLaunch)el('aerial-open').hidden=true;
const auditSelect=el('curve-audit');
if(curveAudit&&!careerLaunch&&!duelLaunch){
 const ranked=curveAudit.windows.map((w,i)=>({w,i})).sort((a,b)=>b.w.priority-a.w.priority||a.i-b.i);
 for(const {i,w} of ranked){
  const opt=document.createElement('option');opt.value=String(i);
  opt.textContent='Prüfabschnitt '+(i+1)+' · '+w.priority+' Prüfflaggen'+(centerlineComparison?' · Referenz Δ95 '+centerlineComparison.windows[i].p95M.toFixed(2)+' m':'');auditSelect.append(opt);
 }
 auditSelect.disabled=false;
 auditSelect.onchange=()=>{
  if(auditSelect.value==='')return;
  const w=curveAudit.windows[Number(auditSelect.value)];if(!w)return;
  move((w.startM+w.endM)/2);
  el('sector-review').hidden=false;
  el('sector-review').textContent='Geometrieprüfung: '+w.sampleCount+' Querprofile · '+w.reviewCounts.fallbackWidth+' Ersatzbreiten · '+w.reviewCounts.sourceReview+' Quellenwarnungen · '+w.reviewCounts.widthTransition+' Breitenübergänge · '+w.reviewCounts.gradeTransition+' Höhenübergänge · '+w.reviewCounts.crossfallTransition+' Querneigungsübergänge. Nicht vermessen.'+(centerlineComparison?' Zweite Referenz: 95 % der Abstände ≤ '+centerlineComparison.windows[Number(auditSelect.value)].p95M.toFixed(2)+' m. Gemeinsame OSM-Grundlage.':'');
 };
}else auditSelect.hidden=true;
el('distance').max=Math.floor(length);el('distance').addEventListener('change',e=>move(+e.target.value));el('distance').addEventListener('input',e=>move(+e.target.value,false));
el('back').onclick=()=>move(station-100);el('forward').onclick=()=>move(station+100);el('mode').onclick=()=>{if(driving){const views=['chase','hood','cockpit'];gpView=views[(views.indexOf(gpView)+1)%views.length];gpRig={};return;}mode=1-mode;move(station,false);};
el('play').onclick=()=>{if(careerLaunch)return;playing=!playing;el('play').textContent=playing?'Vorschau pausieren':'Vorschau abspielen';};
function setQuality(value){
 if(!qualityProfiles[value])return;
 quality=value;gpAdaptive=Road.gpQualityController(value);gpRenderQuality=value;renderer.setPixelRatio(Math.min(qualityProfiles[quality].pixel,devicePixelRatio));resize();updateTreeLod(true);updatePavement();
}
el('graphics-quality').value=quality;el('graphics-quality').onchange=e=>setQuality(e.target.value);
function resize(){invalidateInspection();renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}addEventListener('resize',resize);resize();
let last=performance.now(),lastLoaded=0,duelReadySent=false;
renderer.setAnimationLoop(now=>{
 const elapsed=Math.max(0,(now-last)/1000),dt=Math.min(.2,elapsed);last=now;
 if(duelLaunch&&ready&&!loadBusy&&!duelReadySent){if(launchSurface!==cutoutManifest?.surfaceSha256)throw Error('Duel package surface mismatch');duelReadySent=true;duelPost('ready');}
 if(driving&&ready){
  if(!driving.done){if(duelLaunch){if(!duelSeat)R.step(driving,dt,[driveMask,performance.now()-duelRemoteAt<700?duelRemoteMask:0]);}else if(canAdvance())R.step(driving,dt,[driveMask]);else streamWaitSeconds+=dt;}
  if(duelLaunch){duelNetAt+=elapsed;if(duelNetAt>=.055){duelNetAt=0;if(duelSeat)duelPost('input',{mask:driveMask});else duelPost('frame',{state:R.frame(driving)});}}
  poseVehicle(dt);publishLapResult();
  if(!loadBusy&&!driving.done&&Math.abs(station-loadedStation)>75){loadView(false);updatePavement();}
 }else if(playing&&ready){
  move(station+dt*35,false);
  if(!loadBusy&&Math.abs(station-lastLoaded)>75){lastLoaded=station;loadView(false);updatePavement();}
 }
 if(ready){updateTreeLod();const p=point(station);for(const obj of smallScenery.children)obj.visible=Math.hypot(obj.position.x-p.x,obj.position.z-p.z)<650;}
 if(driving&&ready){
  resizeGP();
  const before=performance.now(),interval=gpLastRender?before-gpLastRender:0;gpLastRender=before;
  Road.road(gpContext,driving,duelSeat,gpView,{rig:gpRig,motion:gpMotion,dt,quality:gpRenderQuality,racingLine:true});
  gpRenderMs=performance.now()-before;
  // Adaptive visual quality only, never modify collision or track scale.
  // Very slow software-rendered frames must also trigger the quality gate.
  const level=gpAdaptive.sample(gpRenderMs,Math.min(249,interval));
  const order=['low','balanced','high'];
  gpRenderQuality=order[Math.min(order.indexOf(quality),order.indexOf(level))];
  gpFrameCount++;
 }else if(embeddedGame&&ready&&devTrack){
  // The actual in-game entry screen also uses GP, rather than displaying
  // the old Three.js diagnostic view before the player starts a race.
  const stamp=station+':'+quality+':'+loadedStation+':'+gpView;
  if(stamp!==gpPreviewStamp){
   resizeGP();
   if(!gpPreviewRace){gpPreviewRace=R.createDevelopmentRace(devTrack,vehicleProfile,false,false);gpPreviewRace.countdown=0;}
   gpPreviewRace.cars[0].d=devTrack.distanceAtPlanar(station);
   gpPreviewRace.cars[0].v=0;gpPreviewRace.cars[0].yaw=0;
   Road.road(gpContext,gpPreviewRace,0,gpView,{rig:{},dt:0,quality,racingLine:false});
   gpCanvas.hidden=false;gpCanvas.style.display='block';renderer.domElement.hidden=true;renderer.domElement.style.display='none';
   gpPreviewStamp=stamp;
  }
 }else if(inspectionDirty){renderer.render(world,camera);inspectionDirty=false;}
});
function reviewTunnelPortal(id,index){
 if(careerLaunch||duelLaunch||driving||loadBusy)throw Error('Tunnel inspection unavailable');
 const entry=sceneData.tunnelVisualReview?.stations?.find(t=>t.id===id);
 const p=entry?.portalViews?.[index];if(!p)throw Error('Unknown portal');
 const [x,z]=p.eyeXZ,[cx,cz]=p.centerXZ;
 const e=Math.floor((x+origin[0])/1000),n=Math.floor((z+origin[1])/1000);
 const y=activeGround.get(e+','+n)?.userData.heightAt?.(x,z);
 if(y==null||!Number.isFinite(y))throw Error('Portal approach ground missing');
 playing=false;invalidateInspection();camera.position.set(x,y+1.15,z);camera.lookAt(cx,p.floorM+p.heightM*.48,cz);
 return {groundM:y,floorM:p.floorM,eyeXZ:p.eyeXZ};
}
window.preview={move,reviewTunnelPortal,gpProjectionProbe:()=>{
 const race=R.createDevelopmentRace(devTrack,vehicleProfile,false,false);
 const {project}=Road.space(race,race.cars[0],'chase',{},1/60,false);
 const left=project(12,-2),right=project(12,2);
 return {left:left.x,right:right.x,depthLeft:left.z,depthRight:right.z};
},groundProbe:(d,x)=>{const p=groundContact(devTrack.distanceAtPlanar(d),x);return {...p,absoluteY:p.y+devTrack.elevationOrigin+.18};},stats:()=>({ready,errors,quality,curveAuditWindows:curveAudit?.windowCount||0,centerlineComparisonWindows:centerlineComparison?.windows.length||0,curveAuditSamples:curveAudit?.sampleCount||0,smallSceneryCount:smallScenery.userData.objectCount,visibleSmallScenery:smallScenery.children.filter(o=>o.visible).length,groundedTrees:[...activeScene.values()].reduce((s,g)=>s+(g.userData.groundedTrees||0),0),groundedBarrierPoints:[...activeScene.values()].reduce((s,g)=>s+(g.userData.groundedBarriers||0),0),streamRequests,streamWaitSeconds,streamBusy:loadBusy,contactReady:canAdvance(),drawCalls:renderer.info.render.calls,pixelRatio:renderer.getPixelRatio(),broadleafTrees:[...activeScene.values()].reduce((s,g)=>s+(g.userData.treeLod?.broadleafCount||0),0),coniferTrees:[...activeScene.values()].reduce((s,g)=>s+(g.userData.treeLod?.coniferCount||0),0),nearTrees:[...activeScene.values()].reduce((s,g)=>s+(g.userData.treeLod?.crowns.visible?g.userData.treeLod.count:0),0),farTrees:[...activeScene.values()].reduce((s,g)=>s+(g.userData.treeLod?.far.visible?g.userData.treeLod.count:0),0),ground:activeGround.size,scene:activeScene.size,station,triangles:renderer.info.render.triangles,candidateSurface:!!candidateSurface,vehicleModel:vehicleProfile.model,vehicleUpgradeCount:vehicleProfile.upgrades.length,vehicleBounds:vehicle.userData.bounds,vehicleWheelbase:vehicle.userData.wheelbase,vehicleWheelCount:vehicleRig.wheels.length,cutoutTiles:cutoutIndex.size,groundColorTiles:colorIndex.size,auxiliaryRacewayChunks:sceneData.auxiliaryRaceways?.counts?.chunks||0,grandstands:sceneData.architecture?.counts?.grandstands||0,bridgeStructures:sceneData.counts.bridgeStructure||0,unresolvedBridges:sceneData.gradeSeparated?.counts?.unresolvedBridges||0,unresolvedTunnels:sceneData.gradeSeparated?.counts?.unresolvedTunnels||0,tunnelStructures:sceneData.counts.tunnelStructure||0,visibleTunnels:[...activeScene.values()].reduce((s,g)=>s+(g.userData.tunnelObjects||0),0),visibleBridges:[...activeScene.values()].reduce((s,o)=>s+(o.userData.bridgeObjects||0),0),visibleGrandstands:[...activeScene.values()].reduce((s,o)=>s+(o.userData.architectureObjects||0),0),facadeTriangles:[...activeScene.values()].reduce((s,o)=>s+(o.userData.facadeTriangles||0),0),pavementChunks:pavementIndex.size,roadsideChunks:shoulderIndex.size,kerbChunks:kerbIndex.size,kerbRanges:kerbManifest?.ranges.length||0,shoulderMaterialCounts:materialData?.counts||null,visibleKerbs:[...pavementMeshes.values()].filter(e=>e.kerb).length,visibleRoadside:[...pavementMeshes.values()].filter(e=>e.shoulder?.visible).length,detailProfiles:devTrack?.detailProfileCount||0,mappedCollisionSamples:(collisionData?.counts.leftMapped||0)+(collisionData?.counts.rightMapped||0),realisticRoad,pavementTextures:[...pavementMeshes.values()].filter(e=>e.mesh.visible&&e.mesh.material.map===asphaltTexture).length,visualStyle:realisticRoad?'gp-materials':'review',raceRenderer:driving||embeddedGame?'native-gp':'inspection-3d',gpFrameCount,gpRenderQuality,gpRenderMs,steeringInput:driving?.cars[duelSeat].steering,driveLateral:driving?.cars[duelSeat].x,aerialSurfaceTextures:[...activeGround.values()].filter(o=>o.userData.ownedGroundMaterial).length+[...pavementMeshes.values()].filter(e=>e.mesh.material.map&&e.mesh.material.map!==asphaltTexture).length,landmarkCount:landmarkData?.mappedCount||0,sectorOptions:sectorOptions.length,texturedGround:[...activeGround.values()].filter(o=>o.userData.gameGroundMaterial).length,driving:!!driving,opponents:driving?driving.cars.length-1:0,visibleRivals:rivalRigs.filter(r=>r.group.visible).length,driveLength:devTrack?.length,duelLaunch,duelSeat,duelStarted,duelElapsed:duelLaunch?driving?.elapsed:null,driveDistance:driving?.cars[duelSeat].d,driveSpeed:driving?.cars[duelSeat].v,contactError:driving?Math.abs(vehicle.position.y-(groundContact(driving.cars[duelSeat].d,driving.cars[duelSeat].x).y+devTrack.elevationOrigin+.18)):null})};
if(candidateSurface)el('road-legend').textContent='Spielgrafik mit eigenständigen Materialien. Luftbilder dienen ausschließlich der Referenzprüfung. Geometrie vorläufig.';
setPavementMode(true);move(0);
