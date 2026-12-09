/* World-space terrain reader for the Nordschleife development assets.
 * Geometry is expressed in the same east/north metre coordinates as the
 * reference centerline. Missing tiles never silently become flat ground.
 * No global network requests: the caller supplies the asset loader.
 */
(function(root){
  'use strict';
  function validateTile(tile,e,n){
    if(!tile||tile.schema!==1||tile.stepM!==5||tile.size!==201||
      tile.originUTM?.[0]!==e*1000||tile.originUTM?.[1]!==n*1000||
      tile.unitsPerMeter!==100||tile.heightBaseM!==300||
      !Array.isArray(tile.height)||tile.height.length!==201*201||
      !tile.height.every(x=>Number.isInteger(x)&&x>=-10000&&x<=50000))
      throw Error('Invalid terrain tile '+e+','+n);
    return {e,n,step:5,size:201,height:Int32Array.from(tile.height),base:300,scale:100};
  }
  function height(tile,east,north){
    const u=(east-tile.e*1000)/tile.step,v=(north-tile.n*1000)/tile.step;
    if(u<0||v<0||u>tile.size-1||v>tile.size-1)return null;
    const i=Math.min(tile.size-2,Math.floor(u)),j=Math.min(tile.size-2,Math.floor(v));
    const a=u-i,b=v-j,k=j*tile.size+i,h=tile.height;
    return tile.base+((1-a)*(1-b)*h[k]+a*(1-b)*h[k+1]+(1-a)*b*h[k+tile.size]+a*b*h[k+tile.size+1])/tile.scale;
  }
  function mesh(tile,origin,stride=1){
    if(![1,2,4,5,10].includes(stride)||!Array.isArray(origin)||origin.length!==2||!origin.every(Number.isFinite))
      throw Error('Invalid mesh parameters');
    const size=(tile.size-1)/stride+1,verts=new Float32Array(size*size*3);
    const indices=new Uint32Array((size-1)*(size-1)*6);
    let p=0,q=0;
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      verts[p++]=tile.e*1000+i*stride*tile.step-origin[0];
      verts[p++]=tile.base+tile.height[j*stride*tile.size+i*stride]/tile.scale;
      verts[p++]=tile.n*1000+j*stride*tile.step-origin[1];
      if(i<size-1&&j<size-1){
        const a=j*size+i,b=a+1,c=a+size,d=c+1;
        indices[q++]=a;indices[q++]=c;indices[q++]=b;
        indices[q++]=b;indices[q++]=c;indices[q++]=d;
      }
    }
    // Mixed LOD boundaries need a stitch/skirt policy in the renderer.
    return {vertices:verts,indices,size,stride};
  }
  function createTerrain(manifest,loader,{maxTiles=24}={}){
    if(manifest?.schema!==1||manifest.crs!=='EPSG:25832'||
      manifest.verticalDatum!=='DHHN2016 (EPSG:7837)'||
      !Array.isArray(manifest.originUTM)||manifest.originUTM.length!==2||
      !manifest.originUTM.every(Number.isFinite)||!Array.isArray(manifest.tiles)||
      !Number.isInteger(maxTiles)||maxTiles<1||typeof loader!=='function')
      throw Error('Invalid terrain manifest');
    const origin=manifest.originUTM.slice(),available=new Map(),loaded=new Map(),pending=new Map();
    for(const entry of manifest.tiles){
      const [e,n]=entry.tile??[];
      if(!Number.isInteger(e)||!Number.isInteger(n)||entry.file!==('ground-'+e+'-'+n+'.json'))throw Error('Invalid tile entry');
      const key=e+','+n;
      if(available.has(key))throw Error('Duplicate terrain tile');
      available.set(key,entry);
    }
    function get(key){
      const tile=loaded.get(key);
      if(tile){loaded.delete(key);loaded.set(key,tile);}
      return tile;
    }
    function load(e,n){
      const key=e+','+n;
      const cached=get(key);if(cached)return Promise.resolve(cached);
      if(pending.has(key))return pending.get(key);
      const entry=available.get(key);
      if(!entry)return Promise.reject(Error('Terrain outside coverage '+key));
      const task=Promise.resolve().then(()=>loader(entry.file,entry.sha256)).then(raw=>{
        const tile=validateTile(raw,e,n);
        loaded.set(key,tile);
        while(loaded.size>maxTiles)loaded.delete(loaded.keys().next().value);
        return tile;
      }).finally(()=>pending.delete(key));
      pending.set(key,task);return task;
    }
    function keyAt(x,z){
      const east=x+origin[0],north=z+origin[1];
      return [Math.floor(east/1000),Math.floor(north/1000)];
    }
    function heightAt(x,z){
      if(!Number.isFinite(x)||!Number.isFinite(z))return null;
      const [e,n]=keyAt(x,z),tile=get(e+','+n);
      return tile?height(tile,x+origin[0],z+origin[1]):null;
    }
    async function preload(x,z,radius=1){
      if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isInteger(radius)||radius<0||radius>3)throw Error('Invalid preload area');
      const [e,n]=keyAt(x,z),keys=[];
      for(let dn=-radius;dn<=radius;dn++)for(let de=-radius;de<=radius;de++){
        const a=e+de,b=n+dn;
        if(available.has(a+','+b))keys.push([a,b]);
      }
      // Closest tiles load last, remaining in the LRU when capacity is small.
      keys.sort((a,b)=>Math.hypot(b[0]-e,b[1]-n)-Math.hypot(a[0]-e,a[1]-n));
      for(const [a,b] of keys)await load(a,b);
      return keys.length;
    }
    return {origin,keyAt,load,preload,heightAt,mesh:(tile,stride)=>mesh(tile,origin,stride),loadedCount:()=>loaded.size};
  }
  const api={createTerrain,validateTile,height,mesh};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.GarageRepublicTerrain=api;
})(globalThis);
