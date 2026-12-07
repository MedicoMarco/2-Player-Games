import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {AtlasManifest as M} from "../manifest.js";
import {Sluice as E} from "../sluice/engine.js";
import {Follow as F} from "../sluice/follow-engine.js";
import {Last as L} from "../sluice/last-engine.js";
import {seed,write,entry,context,follow,lastContext,lastState,progress,reset,read} from "../sluice/link.js";
const mem=new Map();globalThis.sessionStorage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
const json=p=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
assert.deepEqual(M.validateManifest(json("../content/versunkene-schleuse.short.manifest.json"),json("../content/design/chapter-02.json").puzzles).counts,{A:6,B:6});
for(const role of ["A","B"]){write(role,1,E.solve(E.generate(role,seed)));assert.equal(entry(role).solved.length,2)}
assert.equal(context("A").clue,null);for(const role of ["A","B"])write(role,1,[...read(role),{type:"share"}]);
for(const role of ["A","B"]){write(role,2,F.solve(F.generate(role,seed)));assert.equal(follow(role).solved.length,2);write(role,3,L.solve(L.generate(role,seed)));}
assert.equal(progress(),10);assert.equal(lastContext("A").clue,null);
for(const role of ["A","B"])write(role,3,[...read(role,3),{type:"share"}]);
const gate=role=>{const d=L.generate(role,seed),k=lastContext(role);let s=lastState(role),log=read(role,3);for(const a of L.gatePath(d)){const next=L.reduce(d,s,a,k);if(next!==s){log.push(a);s=next}}write(role,3,log)};
gate("B");assert.equal(lastState("B").confirmed,false);gate("A");gate("B");assert.equal(progress(),12);reset();assert.equal(progress(),0);console.log("Complete sluice session and manifest passed");
