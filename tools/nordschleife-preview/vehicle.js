import * as THREE from 'three';
// Original low-poly race meshes, sized from the existing garage definitions.
// Each design has its own longitudinal body and canopy profile.
const designs=[
 [ .68,.90,.96,.93,.84,.83,.42,.28,.66,0 ], // hatchback
 [ .64,.94,.98,.91,.73,.60,.33,.32,.61,0 ], // coupe
 [ .78,.98,1,.95,.89,.76,.39,.29,.62,1 ], // rally hatch
 [ .59,.94,1,.99,.77,.53,.30,.39,.72,1 ], // GT
 [ .53,.99,.83,.99,.66,.42,.26,.38,.69,1 ], // prototype
 [ .73,.94,.97,.94,.85,.66,.32,.29,.65,0 ], // sedan
 [ .60,.95,.96,.92,.78,.47,.23,.33,.62,0 ], // roadster
 [ .50,.98,1,.98,.70,.42,.28,.40,.73,1 ], // mid-engine supercar
 [ .50,.96,.92,1,.74,.40,.28,.38,.74,1 ], // hypercar
 [ .76,1,.97,1,.88,.69,.38,.29,.64,1 ], // rally coupe
 [ .62,.98,.99,.98,.83,.58,.32,.34,.72,1 ], // endurance GT
 [ .49,1,.90,1,.68,.39,.28,.39,.76,1 ], // hybrid hypercar
 [ .70,.99,.71,1,.78,.33,.27,.39,.72,1 ], // LMH
 [ .16,.24,.52,.56,.27,.30,.22,.40,.68,1 ] // formula
];
export function createVehicle(model,profile,modelIndex){
 const group=new THREE.Group(),wheels=[],materials=[];
 const [W,L,H]=model.size,shape=designs[modelIndex]||designs[0];
 const formula=!!model.formula,gravel=!!model.gravel,aero=profile.upgrades.includes('aero');
 const radius=gravel?.355:formula?.345:Math.min(.345,H*.29);
 const tireWidth=formula?.31:Math.min(.28,W*.145);
 const ride=gravel?.23:formula?.075:Math.max(.09,H*.105);
 const mat=(color,metalness=0,roughness=.65)=>{const m=new THREE.MeshStandardMaterial({color,metalness,roughness});materials.push(m);return m;};
 const paint=mat(globalThis.GarageRepublicModel.COLORS[profile.color],.35,.35),glass=mat(0x263e49,.45,.22),carbon=mat(0x202428,.1,.76),tire=mat(0x181a1b,0,.98),rim=mat(0x9ca5ab,.78,.35),disc=mat(0x4e5052,.65,.55),rear=mat(0xc32925,.15,.25),head=mat(0xdce9ed,.3,.2);
 function add(parent,geo,m,x=0,y=0,z=0){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o;}
 function box(w,h,l,m,x,y,z,parent=group){return add(parent,new THREE.BoxGeometry(w,h,l),m,x,y,z);}
 // Convex bevelled rings, front at positive z. Width and height are
 // independently shaped at each station; every end cap is closed.
 function loft(stations,m){
  const pos=[],idx=[];
  for(const [z,half,low,top] of stations){
   const b=Math.min(.10,half*.22),dy=(top-low)*.24;
   for(const [x,y] of [[-half+b,low],[-half,low+dy],[-half,top-dy],[-half+b,top],[half-b,top],[half,top-dy],[half,low+dy],[half-b,low]])pos.push(x,y,z);
  }
  for(let i=0;i<stations.length-1;i++)for(let j=0;j<8;j++){
   const a=i*8+j,b=i*8+(j+1)%8,c=a+8,d=b+8;idx.push(a,b,c,b,d,c);
  }
  for(let j=1;j<7;j++)idx.push(0,j+1,j,(stations.length-1)*8,(stations.length-1)*8+j,(stations.length-1)*8+j+1);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
  // Bevel ring normals are intentionally shared for a rounded body.
  const mesh=add(group,g,m);mesh.material.side=THREE.DoubleSide;return mesh;
 }
 const axle=model.physics.wheelbase/2;
 const upper=H*(formula?.39:gravel?.58:.51);
 const half=W*.5;
 loft([[-L*.50,half*shape[4],ride,upper*.76],[-L*.42,half*shape[3],ride,upper*.93],[-axle,half*shape[3],ride,upper],[-L*.03,half*shape[2],ride,upper*.95],[axle,half*shape[1],ride,upper*.9],[L*.43,half*shape[1]*.87,ride,upper*.67],[L*.50,half*shape[0],ride,upper*.54]],paint);
 const cabinBack=-L*shape[7],cabinFront=L*(.5-shape[8])+L*.16,cw=half*shape[5];
 const cabinSpan=cabinFront-cabinBack;
 loft([[cabinBack,cw*.83,upper*.96,upper*1.04],[cabinBack+cabinSpan*.28,cw,upper*.98,H*.91],[cabinBack+cabinSpan*.68,cw*.87,upper*.98,H],[cabinFront,cw*.89,upper*.96,upper*1.04]],glass);
 if(!formula&&modelIndex!==6)box(cw*1.65,.045,Math.max(.22,(cabinFront-cabinBack)*.55),paint,0,H*.975,(cabinFront+cabinBack)/2);
 const axleX=half-tireWidth*.5;
 for(const z of [-axle,axle])for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*axleX,radius,z);group.add(pivot);
  const roll=new THREE.Group();pivot.add(roll);
  const tyre=add(roll,new THREE.CylinderGeometry(radius,radius,tireWidth,24),tire);tyre.rotation.z=Math.PI/2;
  const wheel=add(roll,new THREE.CylinderGeometry(radius*.69,radius*.69,.032,20),rim,side*(tireWidth/2+.011));wheel.rotation.z=Math.PI/2;
  const hub=add(roll,new THREE.CylinderGeometry(radius*.23,radius*.23,.045,12),disc,side*(tireWidth/2+.033));hub.rotation.z=Math.PI/2;
  for(let j=0;j<(profile.upgrades.includes('tires')?10:5);j++){
   const n=profile.upgrades.includes('tires')?10:5,ang=j*Math.PI*2/n;
   const o=box(.026,radius*.46,.033,disc,side*(tireWidth/2+.029),Math.cos(ang)*radius*.35,Math.sin(ang)*radius*.35,roll);o.rotation.x=ang;
  }
  wheels.push({pivot,roll,front:z>0,radius});
 }
 if(!formula){
  for(const side of [-1,1]){
   box(W*.22,.065,.09,head,side*W*.27,upper*.66,L*.47);
   box(W*.24,.065,.07,rear,side*W*.29,upper*.84,-L*.476);
   box(.10,.065,.19,carbon,side*W*.42,upper*.99,cabinFront-.08);
  }
  box(W*.45,.09,.07,carbon,0,ride+.07,L*.488);
 }
 if(shape[9]||aero){
  const rearZ=-L*.43,y=Math.min(H*.94,upper+.25);
  for(const side of [-1,1])box(.065,y-upper+.04,.12,carbon,side*W*.27,(y+upper)/2,rearZ);
  box(W*.88,.06,L*.083,carbon,0,y,rearZ);
 }
 if(formula||aero)box(W*(formula?.98:.89),.055,L*.083,carbon,0,ride+.035,L*.45);
 if(formula){
  box(W*.57,.09,L*.34,carbon,0,ride+.055,-L*.02);
  for(const s of [-1,1])box(W*.18,H*.28,L*.26,paint,s*W*.24,H*.20,-L*.045);
 }
 const bounds=new THREE.Box3().setFromObject(group);
 group.userData.modelIndex=modelIndex;
 group.userData.bounds=bounds.getSize(new THREE.Vector3()).toArray();
 group.userData.wheelbase=model.physics.wheelbase;
 return {group,wheels,radius,axle,track:axleX*2,materials};
}
