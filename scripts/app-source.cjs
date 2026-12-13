// Read the real classic app source and CSS at their original positions for legacy source-extraction tests.
const fs=require('node:fs'),path=require('node:path');
module.exports=function appSource(){
 const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
 return read('index.html').replace(/<script src="\.\/(app\/(?:core|online|factory-preview)\.js)"(?: defer)?><\/script>/g,(_,p)=>'<script>\n'+read(p).replace(/\/\* @deferred:([a-z]+) \*\//g,(_,id)=>read('app/games/'+id+'.js').trimEnd())+'\n</script>').replace(/<link rel="stylesheet" href="\.\/(app\/site-[123]\.css)">/g,(_,p)=>'<style>\n'+read(p)+'\n</style>');
};
