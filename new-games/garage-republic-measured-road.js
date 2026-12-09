/* Periodic, metric 3D road ribbon for measured circuit data.
 * Independent of the GP-specific scenery and race engine.
 * A terrain-only reference must never be treated as a measured road asset.
 */
(function(root){
  'use strict';
  const wrap=(v,length)=>((v%length)+length)%length;
  function hermite(a,b,ma,mb,h,u){
    const c=3*(b-a)-h*(2*ma+mb),e=2*(a-b)+h*(ma+mb);
    return {v:a+u*(h*ma+u*(c+u*e)),d:ma+u*(2*c+3*u*e)/h,dd:(2*c+6*u*e)/(h*h)};
  }
  function createRoad(asset){
    // row: [planarChainageM, eastM, northM, centerElevationM,
    // leftHalfWidthM, rightHalfWidthM, leftEdgeElevationM,
    // leftMidElevationM, rightMidElevationM, rightEdgeElevationM].
    if(asset?.schema!==1||asset.status!=='road-survey-reference'||
      asset.crs!=='EPSG:25832'||asset.verticalDatum!=='DHHN2016 (EPSG:7837)'||
      !Array.isArray(asset.originUTM)||asset.originUTM.length!==2||!asset.originUTM.every(Number.isFinite)||
      typeof asset.source!=='string'||!asset.source.trim()||typeof asset.license!=='string'||!asset.license.trim()||
      !Array.isArray(asset.rows)||asset.rows.length<5)throw Error('Measured road asset required');
    const rows=asset.rows.map((r,i)=>{
      if(!Array.isArray(r)||r.length!==10||!r.every(Number.isFinite)||r[4]<=0||r[5]<=0||
        r[4]+r[5]<4||r[4]+r[5]>24||[r[3],...r.slice(6)].some(y=>y<200||y>800)||
        (i&&r[0]<=asset.rows[i-1][0]))throw Error('Invalid road row '+i);
      return r.slice();
    });
    const length=rows.at(-1)[0],n=rows.length-1;
    if(rows[0][0]!==0||length<=0||rows[0].slice(1).some((v,i)=>Math.abs(v-rows[n][i+1])>1e-6))
      throw Error('Road is not closed');
    const span=[],slopes=[];
    for(let i=0;i<n;i++){
      const a=rows[i],b=rows[i+1],h=b[0]-a[0],chord=Math.hypot(b[1]-a[1],b[2]-a[2]);
      if(h>6||h<.05||chord/h<.7||chord/h>1.02)throw Error('Invalid metric sample spacing '+i);
      span.push(h);
      slopes.push(a.slice(1).map((v,j)=>(b[j+1]-v)/h));
    }
    const tangent=rows.slice(0,n).map((_,i)=>{
      const p=(i+n-1)%n,ha=span[p],hb=span[i];
      return slopes[i].map((b,j)=>{
        const a=slopes[p][j];
        if(j<2)return (hb*a+ha*b)/(ha+hb);
        // Shape-preserving derivatives for height and width: no artificial
        // over/undershoot between measured elevation/width samples.
        if(a*b<=0)return 0;
        const w1=2*hb+ha,w2=hb+2*ha;
        return (w1+w2)/(w1/a+w2/b);
      });
    });
    tangent.push(tangent[0]);
    function locate(d){
      d=wrap(d,length);let lo=0,hi=n-1;
      while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(rows[mid][0]<=d)lo=mid;else hi=mid-1;}
      return [lo,(d-rows[lo][0])/span[lo]];
    }
    function section(d){
      if(!Number.isFinite(d))throw Error('Invalid station');
      const [i,u]=locate(d),a=rows[i],b=rows[i+1],h=span[i];
      const q=tangent[i].map((m,j)=>hermite(a[j+1],b[j+1],m,tangent[i+1][j],h,u));
      const [x,z,y,l,r,le,lm,rm,re]=q,speed=Math.hypot(x.d,z.d);
      if(speed<.1)throw Error('Degenerate road tangent');
      const nx=z.d/speed,nz=-x.d/speed;
      return {x:x.v,z:z.v,y:y.v,heading:Math.atan2(x.d,z.d),nx,nz,left:l.v,right:r.v,
        grade:y.d/speed,curvature:(z.d*x.dd-x.d*z.dd)/(speed**3),
        heights:[le.v,lm.v,y.v,rm.v,re.v],offsets:[-l.v,-l.v*.5,0,r.v*.5,r.v]};
    }
    function at(d,lateral=0){
      if(!Number.isFinite(lateral))throw Error('Invalid lateral position');
      const s=section(d);
      if(lateral<-s.left-1e-7||lateral>s.right+1e-7)return null;
      lateral=Math.max(-s.left,Math.min(s.right,lateral));
      let i=0;while(i<3&&s.offsets[i+1]<lateral)i++;
      const h=s.offsets[i+1]-s.offsets[i],t=(lateral-s.offsets[i])/h;
      const y=s.heights[i]+t*(s.heights[i+1]-s.heights[i]);
      const crossfall=(s.heights[i+1]-s.heights[i])/h;
      return {x:s.x+lateral*s.nx,z:s.z+lateral*s.nz,y,heading:s.heading,
        grade:s.grade,k:s.curvature,crossfall,bank:Math.atan(crossfall)};
    }
    function mesh(from,to,{step=2,columns=4}={}){
      if(![from,to,step].every(Number.isFinite)||to<=from||to-from>length||step<.25||step>6||
        !Number.isInteger(columns)||columns<4||columns>32||columns%4)throw Error('Invalid road mesh interval');
      const count=Math.ceil((to-from)/step),width=columns+1;
      const vertices=new Float32Array((count+1)*width*3),indices=new Uint32Array(count*columns*6);
      let p=0,k=0;
      for(let j=0;j<=count;j++){
        const d=from+(to-from)*j/count,s=section(d);
        for(let i=0;i<=columns;i++){
          const f=i/columns*2-1,lateral=f<0?f*s.left:f*s.right;
          const q=at(d,lateral);vertices[p++]=q.x;vertices[p++]=q.y;vertices[p++]=q.z;
          if(j<count&&i<columns){
            const a=j*width+i,b=a+1,c=a+width,e=c+1;
            indices[k++]=a;indices[k++]=c;indices[k++]=b;
            indices[k++]=b;indices[k++]=c;indices[k++]=e;
          }
        }
      }
      return {vertices,indices,stationCount:count+1,columns:width};
    }
    return {length,originUTM:asset.originUTM.slice(),section,at,mesh};
  }
  const api={createRoad};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.GarageRepublicMeasuredRoad=api;
})(globalThis);
