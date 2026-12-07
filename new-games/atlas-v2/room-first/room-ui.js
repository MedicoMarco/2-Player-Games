export function setupRoomUI(session){
 const world=document.getElementById("world"),dialog=document.getElementById("detail");
 const viewport=document.createElement("section");viewport.className="world-viewport";world.before(viewport);
 const toolbar=document.createElement("div");toolbar.className="world-toolbar";toolbar.setAttribute("aria-label","Raumansicht");
 const minus=document.createElement("button"),plus=document.createElement("button"),fit=document.createElement("button"),label=document.createElement("span");
 minus.textContent="−";minus.setAttribute("aria-label","Verkleinern");plus.textContent="+";plus.setAttribute("aria-label","Vergrößern");fit.textContent="Einpassen";label.setAttribute("aria-live","polite");toolbar.append(minus,label,plus,fit);
 const scroll=document.createElement("div");scroll.className="world-scroll";viewport.append(toolbar,scroll);scroll.append(world);
 let zoom=100;function apply(value){const x=(scroll.scrollLeft+scroll.clientWidth/2)/Math.max(1,world.offsetWidth),y=(scroll.scrollTop+scroll.clientHeight/2)/Math.max(1,world.offsetHeight);zoom=value;world.style.width=zoom+"%";label.textContent=zoom+" %";minus.disabled=zoom===100;plus.disabled=zoom===200;fit.disabled=zoom===100;scroll.scrollLeft=x*world.offsetWidth-scroll.clientWidth/2;scroll.scrollTop=y*world.offsetHeight-scroll.clientHeight/2}
 minus.onclick=()=>apply(Math.max(100,zoom-25));plus.onclick=()=>apply(Math.min(200,zoom+25));fit.onclick=()=>apply(100);apply(100);
 dialog.setAttribute("aria-labelledby","detail-title");new MutationObserver(()=>{const title=dialog.querySelector("h2");if(title)title.id="detail-title"}).observe(document.getElementById("detail-content"),{childList:true});
 dialog.addEventListener("click",e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 window.addEventListener("pageshow",e=>{if(e.persisted)window.location.reload()});
 const progress=document.getElementById("progress"),update=()=>{const text=session.progress().total+" / 12 gelöst";if(progress.textContent!==text)progress.textContent=text};
 new MutationObserver(update).observe(progress,{childList:true,characterData:true,subtree:true});update();
}
