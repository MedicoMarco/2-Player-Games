export function mockDB(){
 let root={},rev=0,conflicts=0;
 function read(path){let x=root;for(const k of path.split('/')){if(!x||!Object.hasOwn(x,k))return null;x=x[k]}return structuredClone(x??null)}
 function write(path,v){let x=root,parts=path.split('/');for(const k of parts.slice(0,-1)){if(!x[k]||typeof x[k]!=='object')x[k]={};x=x[k]}let k=parts.at(-1);if(v==null)delete x[k];else x[k]=structuredClone(v);rev++}
 function etag(path){return '"'+JSON.stringify(read(path))+'"'}
 const db=async(path,method='GET',value,headers={})=>{await Promise.resolve();let e=etag(path);if(method==='GET')return {ok:true,etag:e,value:read(path)};if(headers['If-Match']!==undefined&&headers['If-Match']!==e){conflicts++;return {ok:false,etag:e,value:read(path)}};write(path,method==='DELETE'?null:value);return {ok:true,etag:etag(path),value:read(path)};};
 return {db,read,write,get conflicts(){return conflicts}};
}
export function seed(db,count=12){const uids=Array.from({length:count},(_,i)=>'p'+i);for(const uid of [...uids,'stranger','blocked'])db.write('users/'+uid+'/name',uid==='stranger'?'Stranger':uid==='blocked'?'Blocked':'Spieler'+uid.slice(1));for(const uid of [...uids,'blocked']){if(uid==='p0')continue;db.write('friends/p0/'+uid,true);db.write('friends/'+uid+'/p0',true)}db.write('blocked/p0/blocked',true);return uids;}
export const mockAuth=async request=>{const token=request.headers.get('Authorization')?.slice(7);return /^(p\d+|stranger|blocked)$/.test(token||'')?token:null};
