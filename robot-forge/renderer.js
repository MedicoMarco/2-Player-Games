(function(root){
'use strict';
const faces=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
const vertices=[[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]];
const shade=(hex,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
function render(canvas,blueprint,match,yaw,selected){
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const dpr=Math.min(1.75,root.devicePixelRatio||1),w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const c=canvas.getContext('2d');const scale=Math.min(w,h)/(match?24:12),az=match?.finished?yaw:yaw,cs=Math.cos(az),sn=Math.sin(az);
 const project=([x,y,z])=>{const xx=x*cs-z*sn,zz=x*sn+z*cs;return [w/2+xx*scale,h*.57+(zz*.48-y*.88)*scale,zz*.88+y*.48]};
 const poly=(points,fill,stroke)=>{c.beginPath();points.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=dpr;c.stroke()}};
 const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#1c303a');bg.addColorStop(1,'#0b1118');c.fillStyle=bg;c.fillRect(0,0,w,h);
 const size=match?9:5;
 poly([[-size,0,-size],[size,0,-size],[size,0,size],[-size,0,size]].map(project),'#27353e','#80949b');
 for(let i=-size;i<=size;i++){for(const pair of [[[i,0,-size],[i,0,size]],[[-size,0,i],[size,0,i]]]){const a=project(pair[0]),b=project(pair[1]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle='#43545c';c.lineWidth=dpr*.65;c.stroke()}}
 const items=[];
 function box(x,y,z,sx,sy,sz,color,a=0,outline='#14222a'){
 const v=vertices.map(([i,j,k])=>{const xx=i*sx/2,zz=k*sz/2;return project([x+xx*Math.cos(a)-zz*Math.sin(a),y+j*sy/2,z+xx*Math.sin(a)+zz*Math.cos(a)])});
 faces.forEach((f,i)=>{const p=f.map(j=>v[j]);items.push({p,depth:p.reduce((s,q)=>s+q[2],0)/4,color:shade(color,[.72,.92,.62,1,.76,.85][i]),outline})})}
 function robot(parts,r,enemy=false){for(const p of parts){const t=root.RobotForgeModel.types[p.type],a=r.a||0,x=r.x+(p.x*Math.cos(a)-p.z*Math.sin(a)),z=r.z+(p.x*Math.sin(a)+p.z*Math.cos(a));const wheel=['wheel','track','leg','omni'].includes(p.type);box(x,p.y+.5,z,wheel?.88:.93,wheel?.64:.93,.93,enemy?'#b66c58':t.color,a);if(p.type==='core')box(x,p.y+1,z,.45,.12,.45,enemy?'#f0ab77':'#f1cb75',a)}}
 if(match){const t=root.RobotForgeModel.targets[match.target%root.RobotForgeModel.targets.length];box(t[0],.07,t[1],1.3,.14,1.3,'#e4b85e');robot(blueprint,match.player);if(!match.training)robot(match.opponentBlueprint||root.RobotForgeModel.starter(),match.bot,true)}
 else{robot(blueprint,{x:0,z:0,a:0});if(selected)box(selected.x,selected.y+.5,selected.z,.97,.97,.97,'#5d919a',0,'#c6f7ff')}
 items.sort((a,b)=>a.depth-b.depth);for(const f of items)poly(f.p,f.color,f.outline);
}
root.RobotForgeRenderer={render};
})(globalThis);
