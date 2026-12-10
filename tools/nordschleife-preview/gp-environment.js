// Convert the registered, streamed Nordschleife assets to the native
// Garage Republic GP renderer's world-space face and vegetation format.
// No independent camera, textures, control conventions or invented GP map.
export function createGPEnvironment(track,activeGround,activeScene,groundHeight,smallScenery=null){
 const cache=new WeakMap(),origin=track.elevationOrigin,cellSize=64;
 let previous=[],environment=null,previousSceneryRevision=-1;
 const coord=(x,z)=>Math.floor(x/cellSize)+':'+Math.floor(z/cellSize);
 const rel=(x,y,z)=>[x,y-origin,z];
 function chunks(mesh,terrain,matrix=null){
  if(!matrix&&cache.has(mesh))return cache.get(mesh);
  const a=mesh.geometry.attributes.position.array,indices=mesh.geometry.index?.array;
  const n=indices?indices.length:a.length/3,groups=new Map();
  const colors=mesh.material?.color;
  const base=terrain?[91,119,72]:colors?[Math.round(colors.r*255),Math.round(colors.g*255),Math.round(colors.b*255)]:[120,125,120];
  // Three material colors are linear; convert back to sRGB for Canvas.
  const srgb=v=>Math.round(255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055));
  if(!terrain&&colors){base[0]=srgb(colors.r);base[1]=srgb(colors.g);base[2]=srgb(colors.b);}
  const vertices=[];
  const point=i=>{
   if(vertices[i])return vertices[i];
   const x=a[i*3],y=a[i*3+1],z=a[i*3+2];
   // Small registered props are nested under translated/rotated groups.
   // Their local vertex coordinates must be transformed to map metres.
   return vertices[i]=matrix?rel(matrix[0]*x+matrix[4]*y+matrix[8]*z+matrix[12],matrix[1]*x+matrix[5]*y+matrix[9]*z+matrix[13],matrix[2]*x+matrix[6]*y+matrix[10]*z+matrix[14]):rel(x,y,z);
  };
  for(let i=0;i<n;i+=3){
   const p=[point(indices?indices[i]:i),point(indices?indices[i+1]:i+1),point(indices?indices[i+2]:i+2)];
   const x=(p[0][0]+p[1][0]+p[2][0])/3,z=(p[0][2]+p[1][2]+p[2][2])/3;
   const key=coord(x,z);
   let g=groups.get(key);
   if(!g){g={center:[x,p[0][1],z],radius:0,faces:[]};groups.set(key,g);}
   for(const v of p)g.radius=Math.max(g.radius,Math.hypot(v[0]-g.center[0],v[2]-g.center[2]),Math.abs(v[1]-g.center[1]));
   const dx=p[1][0]-p[0][0],dy=p[1][1]-p[0][1],dz=p[1][2]-p[0][2];
   const ex=p[2][0]-p[0][0],ey=p[2][1]-p[0][1],ez=p[2][2]-p[0][2];
   const nx=dy*ez-dz*ey,ny=dz*ex-dx*ez,nz=dx*ey-dy*ex,mag=Math.hypot(nx,ny,nz)||1;
   const shade=terrain?Math.round((Math.abs(ny)/mag-1)*15+5*Math.sin(x*.022+z*.037)+4*Math.cos(x*.043-z*.019)):0;
   const color='#'+base.map(v=>Math.max(0,Math.min(255,v+shade)).toString(16).padStart(2,'0')).join('');
   g.faces.push({points:p,color,lod:0});
  }
  const result=[...groups.values()];if(!matrix)cache.set(mesh,result);return result;
 }
 // The near GP ribbon covers only 414 m along the race direction.
 // Render the rest of the real circuit where it is visible across valleys,
 // hairpins and parallel sections, without drawing a second near ribbon.
 const distantRoad=[],roadPoints=new Map();
 const roadPoint=(d,x)=>{const key=d+':'+x;if(roadPoints.has(key))return roadPoints.get(key);const p=track.roadAt(d,x),v=[p.x,p.y+.015,p.z];roadPoints.set(key,v);return v;};
 for(let d=0;d<track.length;d+=12){
  const next=Math.min(track.length,d+12),mid=track.at((d+next)/2);
  const stations=track.stationsBetween(d,next),faces=[],markings=[];
  let radius=0;
  for(let i=0;i<stations.length-1;i++){
   const s=stations[i],t=stations[i+1];
   const l=track.widthAt(s,-1),r=track.widthAt(s,1),nl=track.widthAt(t,-1),nr=track.widthAt(t,1);
   const band=(out,a,b,c,e,color)=>out.push({points:[roadPoint(s,a),roadPoint(s,b),roadPoint(t,e),roadPoint(t,c)],color,lod:0});
   band(faces,-l,0,-nl,0,'#555b5d');band(faces,0,r,0,nr,'#555b5d');
   band(markings,-l+.12,-l+.22,-nl+.12,-nl+.22,'#f2eee0');
   band(markings,r-.22,r-.12,nr-.22,nr-.12,'#f2eee0');
  }
  for(const face of faces)for(const p of face.points)radius=Math.max(radius,Math.hypot(p[0]-mid.x,p[1]-mid.y,p[2]-mid.z));
  distantRoad.push({d,next,center:[mid.x,mid.y,mid.z],radius:radius+.1,faces:faces.concat(markings)});
 }
 roadPoints.clear();
 return function environmentForFrame(){
  const current=[...activeGround.values(),...activeScene.values()];
  const revision=smallScenery?.userData.gpRevision||0;
  if(environment&&revision===previousSceneryRevision&&current.length===previous.length&&current.every((v,i)=>v===previous[i]))return environment;
  previous=current;previousSceneryRevision=revision;
  const terrain=[],ground=[],elevated=[],trees=[],cells=new Map();
  for(const mesh of activeGround.values())terrain.push(...chunks(mesh,true));
  for(const group of activeScene.values()){
   for(const mesh of group.children){
    if(!mesh.isMesh||mesh.isInstancedMesh||!mesh.geometry||mesh.userData.gpSkip)continue;
    (mesh.userData.gpGround?ground:elevated).push(...chunks(mesh,false));
   }
   for(const t of group.userData.gpTrees||[]){
    const [x,y,z]=t.p,h=t.height,kind=t.leafType==='needleleaved'||(t.leafType!=='broadleaved'&&t.variant%6<2)?'fir':'oak';
    const tree={x,y:y-origin,z,h,r:h*(kind==='fir'?.19:.31),kind,variant:t.variant};
    trees.push(tree);const key=coord(x,z);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(tree);
   }
  }
  // Import the existing modelled benches, lamps, signs and shelters at
  // their mapped positions. They share the GP depth pass with buildings.
  let sceneryCount=0;
  if(smallScenery){
   smallScenery.updateMatrixWorld(true);
   for(const obj of smallScenery.children){
    if(!Number.isFinite(groundHeight(obj.position.x,obj.position.z)))continue;
    obj.traverse(mesh=>{
     if(mesh.isMesh&&mesh.geometry){elevated.push(...chunks(mesh,false,mesh.matrixWorld.elements));sceneryCount++;}
    });
   }
  }
  environment={terrain,terrainFar:[],ground,elevated,distantRoad,buildingShadows:[],sceneryCount,
    groundHeight:(x,z)=>{const h=groundHeight(x,z);return Number.isFinite(h)?h-origin:0;},
    vegetation:{trees,shrubs:[],cells,cellSize}};
  return environment;
 };
}
