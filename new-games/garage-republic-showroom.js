(function(root){
  'use strict';
  const M=root.GarageRepublicModel,A=root.GarageRepublicArt,R=root.GarageRepublicRace;
  const collator=new Intl.Collator('de',{sensitivity:'base',numeric:true});
  const html=value=>String(value??'').replace(/[<>"'&]/g,key=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[key]));
  const styleLabels={
    s:['Hell','Warm','Braun','Dunkel'],
    h:['Schwarz','Braun','Blond','Silber'],
    o:['Blau','Kupfer','Olive','Graphit'],
    a:M.AVATAR.head
  };

  function avatarFields(avatar){
    return Object.entries({s:'Hautton',h:'Haarfarbe',o:'Overall',a:'Frisur oder Helm'}).map(([field,label])=>
      `<label class="gr-label">${label}<select data-avatar-field="${field}">${styleLabels[field].map((name,i)=>
        `<option value="${i}" ${avatar[field]===i?'selected':''}>${name}</option>`).join('')}</select></label>`).join('');
  }

  function layout(state){
    const select=state.cars.map(car=>`<option value="${car.id}" ${car.id===state.selected?'selected':''}>${M.MODELS[car.model].name}</option>`).join('');
    return `<section class="gr-showrooms" aria-label="Online-Showgaragen">
      <div class="gr-showroom-tools">
        <label>Mein Ausstellungswagen<select data-car>${select}</select></label>
        <label>Strecke<select data-show-track>${M.COURSES.map((course,i)=>`<option value="${i}" ${i>M.unlocked(state)?'disabled':''}>${html(course.name)}</option>`).join('')}</select></label>
        <button type="button" data-action="avatar">Figur erstellen</button>
        <button type="button" data-action="show-open" aria-pressed="true">Herausforderungen erlauben</button>
      </div>
      <div class="gr-lane-head"><strong data-show-count>Showgaragen</strong><div>
        <button type="button" data-show-nav="-1" aria-label="Zur vorherigen Garage">‹</button>
        <button type="button" data-show-nav="1" aria-label="Zur nächsten Garage">›</button>
      </div></div>
      <div class="gr-show-status" data-show-status></div>
      <div class="gr-show-lane" tabindex="0" aria-label="Showgaragen seitlich durchblättern"></div>
      <div class="gr-show-names" aria-label="Namen in Garagenreihenfolge"></div>
    </section>`;
  }

  function create(panel,source){
    const lane=panel.querySelector('.gr-show-lane'), names=panel.querySelector('.gr-show-names');
    const status=panel.querySelector('[data-show-status]'),count=panel.querySelector('[data-show-count]');
    let ids=[], stamp='', highlighted='', observer=null,rows=[];
    const nameButtons=()=>[...names.querySelectorAll('button')];
    const visibleCanvas=(el,card)=>{
      if(el.dataset.drawn)return;
      const ctx=el.getContext('2d',{alpha:false});
      ctx.scale(el.width/A.VW,el.height/A.VH);
      A.showroom(ctx,card);
      el.dataset.drawn='true';
    };
    function cardHtml(row,i){
      const car=M.MODELS[row.card.m], statusText=row.mine?'Deine Garage':row.card.open?(row.friend?'Online · bereit':'Online'):'Online · beschäftigt';
      let actions='';
      if(row.mine)actions='<button type="button" data-action="avatar">Figur gestalten</button>';
      else if(row.friend&&row.card.open)actions=R.MODES.map(mode=>
        `<button type="button" data-challenge="${i}" data-mode="${mode.id}">${mode.name.replace(' · ¼ Meile','')}</button>`).join('');
      else if(!row.friend&&row.card.open)actions=`<button type="button" data-contact="${i}" ${row.requested?'disabled':''}>${row.requested?'Kontakt angefragt':'Kontakt anfragen'}</button>`;
      return `<article class="gr-show-bay ${row.mine?'gr-show-own':''}" data-show-bay="${i}">
        <div class="gr-bay-meta"><strong>${html(row.name)}</strong><small>${statusText}</small></div>
        <canvas width="640" height="360" aria-label="${html(car.name)} und Fahrerfigur"></canvas>
        <div class="gr-bay-floor"><div><strong>${html(car.name)}</strong><small>${html(car.style)}</small></div>
        <div class="gr-bay-races">${actions}</div></div>
      </article>`;
    }
    function sync(){
      const state=source();
      const others=state.others.map(row=>({...row,card:M.validCard(row.card)})).filter(row=>row.card)
        .sort((a,b)=>collator.compare(a.name,b.name)||a.id.localeCompare(b.id));
      const next=[state.mine,...others];
      const nextStamp=JSON.stringify([state.signedIn,state.ready,next]);
      if(nextStamp===stamp)return;
      stamp=nextStamp;
      const previousId=highlighted;
      const previousFocus=document.activeElement?.dataset;
      rows=next;ids=rows.map(row=>row.id);
      count.textContent=state.signedIn?rows.length+' '+(rows.length===1?'Garage online':'Garagen online'):'Showgaragen';
      status.innerHTML=!state.signedIn?'<p>Melde dich bei Play2Gether an, um andere Showgaragen zu sehen.</p><button type="button" class="gr-primary" data-action="sign-in">Anmelden</button>':
        !state.ready?'<p>Die Online-Garagen werden verbunden …</p>':!others.length?'<p>Gerade ist keine weitere Showgarage geöffnet.</p>':'';
      observer?.disconnect();
      lane.innerHTML=rows.map(cardHtml).join('');
      names.innerHTML=rows.map((row,i)=>`<button type="button" data-show-name="${i}"><span></span>${html(row.name)}</button>`).join('');
      const canvases=[...lane.querySelectorAll('canvas')];
      if(typeof IntersectionObserver==='function'){
        observer=new IntersectionObserver(entries=>{
          for(const {target,isIntersecting} of entries)if(isIntersecting){
            const index=Number(target.parentElement.dataset.showBay);
            visibleCanvas(target,rows[index].card);observer.unobserve(target);
          }
        },{root:lane,rootMargin:'0px 550px',threshold:.01});
        canvases.forEach(canvas=>observer.observe(canvas));
      }else canvases.forEach((canvas,i)=>visibleCanvas(canvas,rows[i].card));
      const index=Math.max(0,ids.indexOf(previousId));
      canvases.slice(index,index+2).forEach((canvas,i)=>visibleCanvas(canvas,rows[index+i].card));
      go(index,false);
      if(previousFocus?.showName!==undefined)nameButtons()[index]?.focus({preventScroll:true});
    }
    function highlight(index){
      highlighted=ids[index];
      nameButtons().forEach((button,j)=>button.setAttribute('aria-current',j===index?'true':'false'));
      panel.querySelectorAll('[data-show-nav]').forEach(button=>button.disabled=Number(button.dataset.showNav)<0?index<=0:index>=ids.length-1);
    }
    function go(index,smooth=true){
      const current=Math.max(0,Math.min(ids.length-1,index)), child=lane.children[current];
      if(!child)return;
      const left=child.getBoundingClientRect().left-lane.getBoundingClientRect().left+lane.scrollLeft;
      const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      lane.scrollTo({left,behavior:smooth&&!motion?'smooth':'instant'});
      highlight(current);
      const button=nameButtons()[current];
      if(button)names.scrollTo({left:Math.max(0,button.offsetLeft-names.offsetLeft-names.clientWidth*.3),behavior:'instant'});
    }
    function moved(){
      if(!lane.children.length)return;
      const pos=lane.getBoundingClientRect().left;
      let index=0,distance=Infinity;
      for(let i=0;i<lane.children.length;i++){
        const diff=Math.abs(lane.children[i].getBoundingClientRect().left-pos);
        if(diff<distance){index=i;distance=diff;}
      }
      highlight(index);
    }
    lane.addEventListener('scroll',moved,{passive:true});
    let down=null,suppress=false;
    lane.addEventListener('pointerdown',event=>{
      if(event.pointerType!=='mouse'||event.button!==0||event.target.closest('button'))return;
      down={id:event.pointerId,x:event.clientX,scroll:lane.scrollLeft,drag:false};
    });
    lane.addEventListener('pointermove',event=>{
      if(!down||event.pointerId!==down.id)return;
      const delta=event.clientX-down.x;
      if(Math.abs(delta)>6&&!down.drag){down.drag=true;lane.setPointerCapture(event.pointerId);lane.classList.add('gr-swiping');}
      if(down.drag)lane.scrollLeft=down.scroll-delta;
    });
    function end(event){
      if(!down||event.pointerId!==down.id)return;
      suppress=down.drag;down=null;lane.classList.remove('gr-swiping');
    }
    for(const type of ['pointerup','pointercancel','lostpointercapture','pointerleave'])lane.addEventListener(type,end);
    lane.addEventListener('click',event=>{if(suppress){suppress=false;event.stopPropagation();event.preventDefault();}},true);
    lane.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.stopPropagation();event.preventDefault();
      go(ids.indexOf(highlighted)+(event.key==='ArrowRight'?1:-1));
    });
    return {sync,go,offset:n=>go(ids.indexOf(highlighted)+n),row:index=>rows[index],
      leave(){observer?.disconnect();lane.removeEventListener('scroll',moved);}};
  }
  root.GarageRepublicShowroom={layout,create,avatarFields};
})(globalThis);
