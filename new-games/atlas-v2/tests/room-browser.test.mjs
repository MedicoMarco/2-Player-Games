import {chromium} from "playwright";
import assert from "node:assert/strict";
import {RoomFirst as A} from "../room-first/engine.js";
import {DepotRoom as B} from "../room-first/depot-engine.js";
import {FollowRoom as F} from "../room-first/follow-engine.js";
import {LastRoom as L} from "../room-first/last-engine.js";
const seed="chamber-test-01",base="http://127.0.0.1:8765/new-games/atlas-v2/room-first/";
const browser=await chromium.launch({headless:true});
const errors=[];const page=await browser.newPage({viewport:{width:1366,height:900}});
page.setDefaultTimeout(8000);
page.on("pageerror",e=>errors.push(String(e)));
const loc=(a,attrs="")=>page.locator('#detail-content button[data-a="'+a+'"]'+attrs);
const click=(a,attrs="")=>loc(a,attrs).click();
const id=v=>'[data-id="'+v+'"]',idx=v=>'[data-index="'+v+'"]',piece=v=>'[data-piece="'+v+'"]';
async function close(){if(await page.locator("#detail[open]").count())await page.locator("#close").click();}
async function open(name){await close();const p=page.locator('#world [data-prop="'+name+'"]');assert.equal(await p.count(),1,"hotspot "+name);await p.focus();await page.keyboard.press("Enter");await page.locator("#detail[open]").waitFor();}
async function go(name){await close();await page.goto(base+name);await page.locator("#world svg").waitFor();await page.locator(".world-toolbar").waitFor();}
async function pick(v){await page.locator('#detail-inventory button[data-id="'+v+'"]').click();}
async function share(){await close();await page.locator("#share").click();assert.equal(await page.locator("#share").isDisabled(),true);}
try{
 await go("index.html");const d=A.generate(seed);
 for(const [seal,where] of Object.entries(d.locations)){await open(where);await click("take",id(seal));}
 await open("mural");await open("ledger");await open("cabinet");for(const [i,v] of A.sealSolutions()[0].entries()){await pick(v);await click("slot",idx(i));}await click("confirm");await share();
 await open("shelf-top");await click("take",id("brush"));await open("desk");await pick("brush");for(let i=0;i<3;i++)await click("sweep",idx(i));await open("portrait");await open("drawer");await click("drawer",id(d.catalog.symbol+"-"+d.catalog.frame));await click("collect");await close();
 console.log("Scribe chamber passed");
 await go("depot.html");const bd=B.generate(seed);await open("compass");await open("frame");await click("turn-frame");await open("maps");await click("choose-map",id(bd.targetMap));await click("confirm-map");await share();await open("ledger");await open("shelf");await click("choose-book",id(bd.targetBook));await click("turn-book");await click("open-book");await click("collect-key");await close();
 console.log("Depot passed");
 for(const role of ["A","B"]){await go("follow-"+role.toLowerCase()+".html");const f=F.generate(role,seed);await open("relief");if(role==="A"){await open("window");for(const [i,n] of [1,2,3].entries())for(let j=0;j<n;j++)await click("rotate",idx(i));await click("confirm-coop");await open("lock");await pick("01-A02:item");await click("insert");for(let j=0;j<3;j++)await click("turn");await click("open");await click("collect");}else{await open("rack");for(const [i,color] of ["gold","red","blue"].entries()){await click("cord",id(color));await click("hook",idx(i));}await click("confirm-coop");await open("lamp");await click("lamp");await open("rug");await click("rug");await open("lock");await pick("01-B02:item");await click("key",idx(f.eye));await click("collect");}await close();console.log("Follow room "+role+" passed");}
 for(const role of ["A","B"]){await go("last-"+role.toLowerCase()+".html");const l=L.generate(role,seed);if(role==="A"){for(const [i,where] of l.locations.entries()){await open(where);await click("take",piece(i));}await open("chronicle");for(let i=0;i<3;i++){await click("fragment",piece(i));await click("slot",idx(i));}await click("turn");}else{await open("portrait");await open("models");await click("model",id("tower"));await open("projector");for(let i=0;i<(1-l.lampStart+4)%4;i++)await click("direction");await click("project");}await share();console.log("Visual room "+role+" passed");}
 for(const role of ["A","B"]){await go("last-"+role.toLowerCase()+".html");const g=L.generate(role,seed).gate;await open("gate");await pick(g.item);await click("gate-insert");await click("gate-choose",id(g.target));await click("gate-confirm");await close();}
 await page.reload();await page.locator("#world svg").waitFor();assert.match(await page.locator("#status").innerText(),/Expedition abgeschlossen/);assert.match(await page.locator("#progress").innerText(),/12 \/ 12/);
 await page.setViewportSize({width:390,height:844});for(const name of ["index.html","depot.html","follow-a.html","follow-b.html","last-a.html","last-b.html"]){await go(name);await page.getByRole("button",{name:"Vergrößern",exact:true}).click();assert.equal(await page.locator(".world-toolbar span").innerText(),"125 %");await page.getByRole("button",{name:"Einpassen",exact:true}).click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,name+" mobile overflow");const hotspot=await page.locator("#world [data-prop]").first().getAttribute("data-prop");await open(hotspot);const r=await page.locator("#detail").boundingBox();assert.ok(r.width<=390&&r.height<=844,"mobile modal");await page.keyboard.press("Escape");assert.equal(await page.locator("#detail").evaluate(x=>x.open),false);}
 assert.deepEqual(errors,[]);console.log("Full 12-puzzle browser route, reload and six mobile room checks passed.");
}finally{await browser.close()}
