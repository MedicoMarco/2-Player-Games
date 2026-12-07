import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {AtlasManifest as M} from "../manifest.js";
import {Observatory as E} from "../observatory/engine.js";
import {Follow as F} from "../observatory/follow-engine.js";
import {Last as L} from "../observatory/last-engine.js";
import {seed,write,entry,definition,context,follow,lastContext,lastState,progress,reset,read} from "../observatory/link.js";
const mem=new Map();globalThis.sessionStorage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
const json=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
assert.deepEqual(M.validateManifest(json("../content/spiegelobservatorium.short.manifest.json"),json("../content/design/chapter-03.json").puzzles).counts,{A:6,B:6});
for(const r of ["A","B"]){write(r,1,E.solve(E.generate(r,seed)));assert.equal(entry(r).solved.length,2)}
assert.equal(context("A").clue,null);for(const r of ["A","B"])write(r,1,[...read(r),{type:"share"}]);
for(const r of ["A","B"]){write(r,2,F.solve(definition(r)));assert.equal(follow(r).solved.length,2);write(r,3,L.solve(L.generate(r,seed)))}
assert.equal(progress(),10);assert.equal(lastContext("A").clue,null);
for(const r of ["A","B"])write(r,3,[...read(r,3),{type:"share"}]);
const gate=role=>{const d=L.generate(role,seed),k=lastContext(role);let s=lastState(role),log=read(role,3);for(const a of L.gatePath(d)){const next=L.reduce(d,s,a,k);if(next!==s){log.push(a);s=next}}write(role,3,log)};
gate("B");assert.equal(lastState("B").confirmed,false);gate("A");assert.equal(lastState("A").confirmed,true);
// East is already inserted and aligned after its first attempt; confirm without extra rotation.
write("B",3,[...read("B",3),{type:"confirm"}]);assert.equal(progress(),12);reset();assert.equal(progress(),0);console.log("Complete observatory local session and manifest passed");
