/* Garage Republic: provisional Nordschleife development track adapter.
 * NOT a released course. Only the isolated review build opts in.
 * Distances are three-dimensional metres; no rescaling to official length.
 */
(function(root){
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const wrap=(v,l)=>((v%l)+l)%l;
  const angle=v=>wrap(v+Math.PI,2*Math.PI)-Math.PI;
  function createTrack(asset){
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
    if(rows[0][0]!==0||rows[n].slice(1).some((v,i)=>Math.abs(v-rows[0][i+1])>1e-6))throw Error('Open development surface');
    const arc=new Float64Array(n+1);
    for(let i=0;i<n;i++){
      const a=rows[i],b=rows[i+1],planar=Math.hypot(b[1]-a[1],b[2]-a[2]),span=b[0]-a[0];
      if(span<.1||span>6||planar/span<.65||planar/span>1.02)throw Error('Invalid metric sample spacing '+i);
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
      const s=section(d),side=clamp(x,-s.left,s.right),u=side<0?3+3*side/s.left:3+3*side/s.right;
      const i=Math.min(5,Math.floor(u)),f=u-i;
      return {x:s.x+Math.cos(s.heading)*x,z:s.z-Math.sin(s.heading)*x,y:mix(s.heights[i],s.heights[i+1],f),heading:s.heading,k:s.k,flags:s.flags};
    }
    function planarAt(d){const [i,t]=locate(d);return mix(planarAxis[i],planarAxis[i+1],t);}
    function distanceAtPlanar(d){const [i,t]=locate(d,planarAxis);return mix(arc[i],arc[i+1],t);}
    return {name:'Nordschleife · Entwicklung',series:'Geometrieprüfung',setting:'Eifel · vorläufige Referenz',surface:'Asphalt',
      length,planarLength,elevationOrigin,width:4.5,scene:3,theme:'nordschleife-dev',geoReference:true,
      nordschleifeDevelopment:true,circuit:true,target:1,limit:1800,required:1,purse:0,pace:42,
      turns:[],hills:[],runoffZones:[],cornerMarkers:[],
      originUTM:asset.originUTM.slice(),sampleCount:n,at:d=>({...center(d),heading:heading(d),k:curvatureAt(d)}),
      section,roadAt,planarAt,distanceAtPlanar,curvatureAt,heightAt:d=>center(d).y,
      gradeAt:d=>{const a=center(d-4),b=center(d+4);return (b.y-a.y)/Math.max(.1,Math.hypot(b.x-a.x,b.z-a.z));},
      widthAt:(d,side)=>{const [i,t]=locate(d),a=rows[i],b=rows[i+1],l=mix(a[5],b[5],t),r=mix(a[6],b[6],t);return side<0?l:side>0?r:Math.min(l,r);}
    };
  }
  root.GarageRepublicNordschleife={createTrack};
})(globalThis);
