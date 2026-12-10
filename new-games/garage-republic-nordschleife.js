/* Garage Republic: provisional Nordschleife development track adapter.
 * NOT a released course. Only the isolated review build opts in.
 * Distances are three-dimensional metres; no rescaling to official length.
 */
(function(root){
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const wrap=(v,l)=>((v%l)+l)%l;
  const angle=v=>wrap(v+Math.PI,2*Math.PI)-Math.PI;
  function createTrack(asset,detail=null,collision=null,materials=null){
    if(asset?.schema!==1||asset.status!=='unreviewed-road-surface-candidate'||
      asset.crs!=='EPSG:25832'||asset.verticalDatum!=='DHHN2016 (EPSG:7837)'||
      !Array.isArray(asset.originUTM)||asset.originUTM.length!==2||!asset.originUTM.every(Number.isFinite)||
      !Array.isArray(asset.rows)||asset.rows.length<5)throw Error('Registered development surface required');
    const rows=asset.rows.map((r,i)=>{
      if(!Array.isArray(r)||r.length!==16||!r.every(Number.isFinite)||r[5]<2.4||r[5]>11||r[6]<2.4||r[6]>11||
        r[7]<200||r[13]>800||r.slice(7,14).some(h=>h<200||h>800)||
        !Number.isInteger(r[14])||r[14]<0||r[14]>2||!Number.isInteger(r[15])||r[15]<0||r[15]>15||
        (i&&r[0]<=asset.rows[i-1][0]))throw Error('Invalid candidate row '+i);
      return r.slice();
    });
    const n=rows.length-1,planarLength=rows[n][0];
    const barriers=collision?collision.rows:null;
    if(collision&&(collision.schema!==1||collision.status!=='gameplay-barrier-candidates'||
      collision.originUTM?.length!==2||collision.originUTM.some((v,i)=>v!==asset.originUTM[i])||
      !Array.isArray(barriers)||barriers.length!==rows.length||
      barriers.some((r,i)=>!Array.isArray(r)||r.length!==5||!r.every(Number.isFinite)||Math.abs(r[0]-rows[i][0])>.001||
        r[1]<rows[i][5]+.149||r[2]<rows[i][6]+.149||r[1]>24.01||r[2]>24.01||
        ![0,1,2].includes(r[3])||![0,1,2].includes(r[4]))||
      barriers.at(-1).slice(1).some((v,i)=>v!==barriers[0][i+1])))throw Error('Invalid collision registration');
    const materialRows=materials?.rows;
    if(materials&&(materials.schema!==1||materials.status!=='aerial-shoulder-material-candidates'||
      materials.originUTM?.length!==2||materials.originUTM.some((v,i)=>v!==asset.originUTM[i])||
      materials.stepM!==.5||materials.binsPerSide!==6||!Array.isArray(materialRows)||materialRows.length!==rows.length||
      materialRows.some((r,i)=>!Array.isArray(r)||r.length!==13||Math.abs(r[0]-rows[i][0])>.001||r.slice(1).some(v=>![0,1,2].includes(v)))||
      materialRows.at(-1).slice(1).some((v,i)=>v!==materialRows[0][i+1])))throw Error('Invalid shoulder material registration');
    const detailed=new Map();
    if(detail){
      if(detail.schema!==1||detail.status!=='local-dgm1-road-detail-candidates'||detail.columns!==25||
         detail.originUTM?.length!==2||detail.originUTM.some((v,i)=>v!==asset.originUTM[i])||!detail.profiles)throw Error('Detail registration mismatch');
      for(const [key,h] of Object.entries(detail.profiles)){
        const i=Number(key),r=rows[i];
        if(!Number.isInteger(i)||i<0||i>=n||!Array.isArray(h)||h.length!==25||h.some(v=>!Number.isFinite(v)||v<200||v>800)||
          [0,12,24].some((j,k)=>Math.abs(h[j]-r[[7,10,13][k]])>.0011))throw Error('Invalid detail profile '+key);
        detailed.set(i,h.slice());
      }
    }
    function columnsAt(i){return detailed.has(i%n)||detailed.has((i+1)%n)?25:7;}
    function vertexAt(i,j,columns){
      const r=rows[i],f=2*j/(columns-1)-1,l=f<0?f*r[5]:f*r[6];
      const high=columns===25?detailed.get(i%n):null;
      const u=(f+1)*3,k=Math.min(5,Math.floor(u)),t=u-k;
      const y=high?high[j]:r[7+k]*(1-t)+r[8+k]*t;
      return [r[1]+r[3]*l,y,r[2]+r[4]*l];
    }
    if(rows[0][0]!==0||rows[n].slice(1).some((v,i)=>Math.abs(v-rows[0][i+1])>1e-6))throw Error('Open development surface');
    const arc=new Float64Array(n+1);
    for(let i=0;i<n;i++){
      const a=rows[i],b=rows[i+1],planar=Math.hypot(b[1]-a[1],b[2]-a[2]),span=b[0]-a[0];
      if(span<.1||span>6||planar/span<.5||planar/span>1.02)throw Error('Invalid metric sample spacing '+i);
      arc[i+1]=arc[i]+Math.hypot(planar,b[10]-a[10]);
    }
    const length=arc[n],elevationOrigin=rows[0][10];
    function locate(d,axis=arc){
      const offset=wrap(d,axis[n]);let lo=0,hi=n-1;
      while(lo<hi){const m=Math.ceil((lo+hi)/2);if(axis[m]<=offset)lo=m;else hi=m-1;}
      return [lo,(offset-axis[lo])/(axis[lo+1]-axis[lo])];
    }
    const planarAxis=Float64Array.from(rows,r=>r[0]);
    const mix=(a,b,t)=>a+(b-a)*t;
    function center(d){
      const [i,t]=locate(d),a=rows[i],b=rows[i+1];
      return {x:mix(a[1],b[1],t),z:mix(a[2],b[2],t),y:mix(a[10],b[10],t)-elevationOrigin};
    }
    function heading(d){const a=center(d-4),b=center(d+4);return Math.atan2(b.x-a.x,b.z-a.z);}
    const curvatureAt=d=>angle(heading(d+5)-heading(d-5))/10;
    function section(d){
      const [i,t]=locate(d),a=rows[i],b=rows[i+1],p=center(d),yaw=heading(d);
      return {...p,heading:yaw,k:curvatureAt(d),left:mix(a[5],b[5],t),right:mix(a[6],b[6],t),
        heights:a.slice(7,14).map((v,j)=>mix(v,b[7+j],t)-elevationOrigin),
        flags:a[15]|b[15]};
    }
    function roadAt(d,x=0){
      const s=section(d),side=clamp(x,-s.left,s.right),[i,t]=locate(d),columns=columnsAt(i),half=(columns-1)/2;
      const u=clamp(side<0?half+half*side/s.left:half+half*side/s.right,0,columns-1);
      const j=Math.min(columns-2,Math.floor(u)),v=u-j;
      // Match the exact triangles used by the review mesh, including
      // asymmetrical width transitions and interpolated road normals.
      const vertex=(index,column)=>{const p=vertexAt(index,column,columns);p[1]-=elevationOrigin;return p;};
      const A=vertex(i,j),B=vertex(i,j+1),C=vertex(i+1,j),D=vertex(i+1,j+1);
      const p=A.map((q,k)=>t+v<=1?q+t*(C[k]-q)+v*(B[k]-q):D[k]+(1-t)*(B[k]-D[k])+(1-v)*(C[k]-D[k]));
      const extra=x-side;
      return {x:p[0]+Math.cos(s.heading)*extra,z:p[2]-Math.sin(s.heading)*extra,y:p[1],heading:s.heading,k:s.k,flags:s.flags};
    }
    // Return the registered cross-section stations in physical metres.
    // Unwrap across the start/finish line; never substitute a uniform
    // drawing lattice for the measured-coordinate geometry.
    function stationsBetween(from,to){
      if(!Number.isFinite(from)||!Number.isFinite(to)||to<from||to-from>length*2)throw Error('Invalid station interval');
      const result=[from];
      for(let lap=Math.floor(from/length);lap<=Math.floor(to/length);lap++){
        const base=lap*length,lower=from-base,upper=to-base;
        let lo=0,hi=n;
        while(lo<hi){const m=(lo+hi)>>1;if(arc[m]<=lower+1e-8)lo=m+1;else hi=m;}
        for(let i=lo;i<n&&arc[i]<upper-1e-8;i++){
          const d=base+arc[i];if(d>result.at(-1)+1e-8)result.push(d);
        }
      }
      if(to>result.at(-1)+1e-8)result.push(to);
      return result;
    }
    function planarAt(d){const [i,t]=locate(d);return mix(planarAxis[i],planarAxis[i+1],t);}
    function distanceAtPlanar(d){const [i,t]=locate(d,planarAxis);return mix(arc[i],arc[i+1],t);}
    return {name:'Nordschleife · Entwicklung',series:'Geometrieprüfung',setting:'Eifel · vorläufige Referenz',surface:'Asphalt',
      length,planarLength,elevationOrigin,width:4.5,scene:3,theme:'nordschleife-dev',geoReference:true,
      nordschleifeDevelopment:true,circuit:true,target:1,limit:1800,required:1,purse:0,pace:42,
      turns:[],hills:[],runoffZones:[],cornerMarkers:[],
      originUTM:asset.originUTM.slice(),sampleCount:n,at:d=>({...center(d),heading:heading(d),k:curvatureAt(d)}),
      section,roadAt,columnsAt,vertexAt,stationsBetween,detailProfileCount:detailed.size,planarAt,distanceAtPlanar,curvatureAt,heightAt:d=>center(d).y,
      gradeAt:d=>{const a=center(d-4),b=center(d+4);return (b.y-a.y)/Math.max(.1,Math.hypot(b.x-a.x,b.z-a.z));},
      shoulderMaterialAt:materialRows?(d,x)=>{
        const [i,t]=locate(d),side=x<0?-1:1,j=side<0?5:6;
        const w=mix(rows[i][j],rows[i+1][j],t),delta=Math.abs(x)-w;
        if(delta<=0||delta>=3)return null;
        const col=1+(side>0?6:0)+Math.floor(delta/.5);
        // Return a candidate only if both neighbouring stations agree.
        const a=materialRows[i][col],b=materialRows[i+1][col];
        return a===b?(a===1?'runoff':a===2?'grass':null):null;
      }:null,
      collisionAt:barriers?(d,side)=>{
        const [i,t]=locate(d),a=barriers[i],b=barriers[i+1],j=side<0?1:2;
        return {distance:mix(a[j],b[j],t),source:a[j+2]===b[j+2]?a[j+2]:2};
      }:null,
      widthAt:(d,side)=>{const [i,t]=locate(d),a=rows[i],b=rows[i+1],l=mix(a[5],b[5],t),r=mix(a[6],b[6],t);return side<0?l:side>0?r:Math.min(l,r);}
    };
  }
  root.GarageRepublicNordschleife={createTrack};
})(globalThis);
