import * as THREE from 'three';
// Small mapped objects: registered locations, illustrative appearances.
export function buildSmallScenery(objects){
 const group=new THREE.Group(),materials=new Map(),types=new Set(['bench','information','lamp','bin','shelter','water','bikeRack']);
 const mat=color=>{if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.8}));return materials.get(color);};
 const metal=0x5e6668,wood=0x8c6b46,concrete=0xa9a59b;
 for(const o of objects){
  if(!types.has(o.type)||!Array.isArray(o.p)||o.p.length!==3||!o.p.every(Number.isFinite)||!Number.isFinite(o.yawDeg))throw Error('Invalid scenery object');
  const g=new THREE.Group();g.position.set(...o.p);g.rotation.y=o.yawDeg*Math.PI/180;
  const box=(w,h,d,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);g.add(m);};
  const cylinder=(r,h,x,y,z,c)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,8),mat(c));m.position.set(x,y,z);g.add(m);};
  switch(o.type){
   case 'bench':
    for(const x of [-.65,.65]){box(.12,.45,.43,x,.225,0,metal);box(.07,.82,.08,x,.41,-.22,metal);}
    for(let i=0;i<4;i++)box(1.7,.045,.095,0,.46,-.15+i*.10,wood);
    for(let i=0;i<3;i++)box(1.7,.10,.045,0,.60+i*.115,-.24,wood);
    break;
   case 'information':
    for(const x of [-.45,.45])box(.065,1.8,.065,x,.9,0,metal);
    box(1.16,.81,.065,0,1.45,0,metal);box(1.08,.73,.02,0,1.45,.043,0xe2e1d6);
    // Generic panel, not invented readable real-world signage.
    box(.9,.10,.015,0,1.72,.058,0x597581);
    for(let i=0;i<4;i++)box(.74,.035,.01,0,1.53-i*.10,.058,0xa0a4a0);
    break;
   case 'lamp':
    cylinder(.07,5.1,0,2.55,0,metal);box(.70,.10,.12,.32,5.04,0,metal);
    box(.29,.09,.18,.65,4.99,0,0xe3e6dc);break;
   case 'bin':
    cylinder(.24,.80,0,.4,0,0x495452);cylinder(.27,.055,0,.825,0,metal);box(.22,.045,.13,0,.86,0,0x252928);break;
   case 'shelter':
    for(const x of [-1.25,1.25])for(const z of [-.8,.8])box(.11,2.3,.11,x,1.15,z,metal);
    box(2.85,.13,1.95,0,2.36,0,0x737b77);box(2.55,1.5,.07,0,1.22,-.8,wood);
    box(2.3,.09,.40,0,.49,-.55,wood);break;
   case 'water':cylinder(.11,1.1,0,.55,0,metal);box(.28,.11,.28,0,1.1,0,concrete);break;
   case 'bikeRack':for(const x of [-.5,0,.5]){box(.055,.65,.055,x,.325,-.25,metal);box(.055,.65,.055,x,.325,.25,metal);box(.055,.055,.55,x,.65,0,metal);}break;
  }
  g.userData.sourceId=o.id;group.add(g);
 }
 group.userData.objectCount=objects.length;return group;
}
