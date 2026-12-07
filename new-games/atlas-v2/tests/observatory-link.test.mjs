import assert from "node:assert/strict";
import {Observatory as E} from "../observatory/engine.js";
import {Follow as F} from "../observatory/follow-engine.js";
import {seed,read,write,entry,definition,context,follow,reset} from "../observatory/link.js";
const mem=new Map();globalThis.sessionStorage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
for(const r of ["A","B"]){write(r,1,E.solve(E.generate(r,seed)));assert.equal(entry(r).solved.length,2)}
assert.equal(context("A").clue,null);assert.equal(context("B").clue,null);
for(const r of ["A","B"]){write(r,1,[...read(r),{type:"share"}])}
for(const r of ["A","B"]){write(r,2,F.solve(definition(r)));assert.equal(follow(r).solved.length,2)}
reset();for(const r of ["A","B"]){assert.equal(entry(r).solved.length,0);assert.equal(follow(r).solved.length,0)}console.log("Observatory eight-puzzle local chain passed");
