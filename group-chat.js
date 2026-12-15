(() => {
  const icons={team:'👥',star:'⭐',bolt:'⚡',moon:'🌙'};
  let identity=null,groups=new Map(),invitations={},inviteTimer=null;
  const chat=()=>window.directChat;
  const root=()=>OL.db.ref();
  const locationOf=id=>'groups/'+id;
  const ref=id=>root().child(locationOf(id));
  const index=(uid,id)=>'groupIndex/'+uid+'/'+id;
  const invite=(uid,id)=>'groupInvitations/'+uid+'/'+id;
  const tick=()=>firebase.database.ServerValue.TIMESTAMP;
  function listen(ref,fn,errors){
    const cb=s=>fn(s.val()||{});ref.on('value',cb,errors);return ()=>ref.off('value',cb);
  }
  function stop(){
    clearTimeout(inviteTimer);inviteTimer=null;
    identity?.offs.forEach(fn=>fn());
    groups.forEach(g=>{g.offGroup?.();g.summary?.stop();});groups.clear();invitations={};identity=null;
  }
  const photoValid=value=>typeof value==='string'&&value.length<=48000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value);
  function paintAvatar(element,info={}){
    element.replaceChildren();
    if(photoValid(info.photo)){
      const img=document.createElement('img');img.alt='';img.src=info.photo;
      img.onerror=()=>{element.textContent=icons[info.icon]||icons.team;};
      element.append(img);
    }else element.textContent=icons[info.icon]||icons.team;
  }
  async function compressPhoto(file){
    if(!file||!/^image\/(jpeg|png|webp|gif|avif|heic|heif)$/.test(file.type)||file.size>12*1024*1024)throw Error('Wähle ein Bild mit höchstens 12 MB.');
    const url=URL.createObjectURL(file);
    try{
      const image=new Image();image.src=url;await image.decode();
      if(!image.naturalWidth||!image.naturalHeight)throw Error('Bild konnte nicht geladen werden.');
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      const side=Math.min(image.naturalWidth,image.naturalHeight);
      for(const size of [256,192,128]){
        canvas.width=canvas.height=size;
        ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
        ctx.drawImage(image,(image.naturalWidth-side)/2,(image.naturalHeight-side)/2,side,side,0,0,size,size);
        const data=canvas.toDataURL('image/jpeg',.78);
        if(photoValid(data))return data;
      }
      throw Error('Bild konnte nicht ausreichend komprimiert werden.');
    }finally{URL.revokeObjectURL(url)}
  }
  function view(g){
    if(!g.data)return null;
    const me=g.data.members?.[g.slot];
    if(!me || me.uid!==OL.me || g.data.info?.closed)return null;
    return {group:g.id,name:g.data.info.name+' · '+Object.keys(g.data.members).length+' Mitglieder',groupName:g.data.info.name,photo:g.data.info.photo||null,icon:g.data.info.icon,description:g.data.info.description||'',memberCount:Object.keys(g.data.members).length,key:chat().groupKey(g.id),since:me.since,uid:OL.me,ref:root().child('groupMessages/'+g.id),me};
  }
  function attach(){
    if(!OL.me || identity?.uid===OL.me)return;
    stop();
    const account=identity={uid:OL.me,offs:[],ready:false};
    account.offs.push(listen(root().child('groupIndex/'+account.uid),entries=>{
      if(identity!==account)return;
      account.ready=true;
      for(const [id,g] of groups)if(entries[id]!==g.slot){g.offGroup?.();g.summary?.stop();groups.delete(id);revoked(id);}
      for(const [id,slot] of Object.entries(entries)){
        if(groups.has(id))continue;
        const g={id,slot};groups.set(id,g);
        g.offGroup=listen(ref(id),data=>{
          if(groups.get(id)!==g)return;
          g.data=data;
          const target=view(g);
          if(!target){g.summary?.stop();g.summary=null;revoked(id);render();return;}
          const current=chat().current();
          if(current?.group===id && current.since!==target.since)revoked(id);
          if(g.summary && g.since!==target.since){g.summary.stop();g.summary=null;}
          if(chat().current()?.group===id){Object.assign(chat().current(),{name:target.name,groupName:target.groupName,photo:target.photo,icon:target.icon,description:target.description,memberCount:target.memberCount,me:target.me});chat().sync();}
          if(!g.summary){
            g.since=target.since;
            g.summary=chat().watchSummary(target.ref.orderByChild('created'),target.key,
              m=>chat().notify(target.key,g.data?.info?.name+' · '+m.name,m,text=>chat().save(target,text)),
              ()=>chat().hideAlert(target.key),target.since);
          }
          render();
        },()=>{g.data=null;g.summary?.stop();g.summary=null;revoked(id);render();chat().badge();});
      }
      render();chat().badge();
    }));
    const updateInvites=data=>{
      if(identity!==account||OL.me!==account.uid)return;
      invitations=data;
      scheduleInvitationExpiry();
      chat().badge();render();
    };
    account.offs.push(listen(root().child('groupInvitations/'+account.uid),updateInvites,()=>updateInvites({})));
  }
  function revoked(id){
    if(chat().current()?.group===id){chat().show(null,'groups');chat().status('Der Zugriff auf die Gruppe ist beendet.');}
    chat().hideAlert('group_'+id);
  }
  const unreadGroup=g=>g.summary?.unread() || {count:0,more:false};
  const unread=()=>[...groups.values()].filter(g=>view(g)&&chat().hasUnread(unreadGroup(g))).length;
  // Count only invitations which can still be accepted by this account.
  const activeInvitations=()=>identity?.uid&&identity.uid===OL.me&&!OL.deleting
    ?Object.entries(invitations).filter(([id,v])=>v&&typeof v.from==='string'&&Number.isFinite(v.until)&&v.until>olNow()&&OL.F[v.from]&&olAllowed(v.from)&&!view(groups.get(id)||{}))
    :[];
  const invitationCount=()=>activeInvitations().length;
  function scheduleInvitationExpiry(){
    clearTimeout(inviteTimer);inviteTimer=null;
    const now=olNow(),expires=Object.values(invitations).filter(v=>v&&Number.isFinite(v.until)&&v.until>now).map(v=>v.until);
    if(!identity||!expires.length)return;
    const account=identity;
    inviteTimer=setTimeout(()=>{
      if(identity!==account||OL.me!==account.uid)return;
      chat().badge();render();scheduleInvitationExpiry();
    },Math.min(2147483647,Math.max(1,Math.min(...expires)-now+1)));
  }
  const refreshCounts=()=>groups.forEach(g=>g.summary?.refresh());
  function button(label,fn){
    const b=document.createElement('button');b.type='button';b.className='btn g';b.textContent=label;b.onclick=fn;return b;
  }
  function item(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
  function run(action,after,button){
    if(button)button.disabled=true;
    chat().status('');
    return Promise.resolve().then(async()=>{
      if(!chat().isOnline())throw Error('Keine Verbindung. Bitte erneut versuchen.');
      await action();
    }).then(after).catch(e=>{chat().status(e.code?'Die Änderung wurde abgelehnt. Prüfe deine Berechtigung und versuche es erneut.':e.message);}).finally(()=>{if(button)button.disabled=false;});
  }
  function render(){
    if(!chat().isGroupIndex()){chat().dialog.classList.remove('dm-group-settings');managing=null;manageDraft=null;return;}
    if(managing&&!chat().current()){const g=groups.get(managing);if(g&&view(g)){chat().dialog.classList.add('dm-group-settings');renderManage(g);return;}managing=null;manageDraft=null;}else if(chat().current()){managing=null;manageDraft=null;}
    chat().dialog.classList.remove('dm-group-settings');
    const section=chat().groupList;
    const existing=section.querySelector('[data-group-create]');
    if(!existing){
      section.replaceChildren();
      const form=document.createElement('form');form.dataset.groupCreate='';
      const input=document.createElement('input'); input.required=true; input.maxLength=50;input.placeholder='Gruppenname';input.setAttribute('aria-label','Gruppenname');
      const select=document.createElement('select');select.setAttribute('aria-label','Gruppensymbol');for(const [id,label] of Object.entries(icons))select.add(new Option(label,id));
      const submit=button('Gruppe erstellen',null);submit.type='submit';form.append(input,select,submit);
      form.onsubmit=e=>{e.preventDefault();const name=input.value.trim();if(name)run(()=>create(name,select.value),()=>{input.value='';},submit);};
      const search=document.createElement('input');search.type='search';search.placeholder='Gruppen suchen';search.setAttribute('aria-label','Gruppen suchen');search.dataset.groupSearch='';search.oninput=render;
      const rows=document.createElement('div');rows.dataset.groupRows='';section.append(form,search,rows);
    }
    const rows=section.querySelector('[data-group-rows]');rows.replaceChildren();
    const pending=activeInvitations();
    if(pending.length){
      const label=item('h3',pending.length===1?'1 offene Gruppeneinladung':pending.length+' offene Gruppeneinladungen');
      label.className='dm-invite-heading';rows.append(label);
    }
    for(const [id,v] of pending){
      const card=item('section','');card.className='dm-invite';
      card.append(item('strong',v.name),item('small','Einladung von '+v.by));
      const accept=button('Annehmen',()=>run(()=>join(id,v),null,accept));
      const decline=button('Ablehnen',()=>run(()=>root().child(invite(OL.me,id)).remove(),null,decline));
      card.append(accept,decline);rows.append(card);
    }
    const term=section.querySelector('[data-group-search]').value.toLocaleLowerCase().trim();
    const entries=[...groups.values()].filter(g=>view(g)&&g.data.info.name.toLocaleLowerCase().includes(term));
    entries.sort((a,b)=>Number(!!chat().pref(chat().groupKey(b.id)).pinned)-Number(!!chat().pref(chat().groupKey(a.id)).pinned)||(b.summary?.latest?.created||b.data.info.created)-(a.summary?.latest?.created||a.data.info.created));
    for(const g of entries){
      const target=view(g),m=g.summary?.latest,latest=m&&!OL.BL[m.author]?m:null;
      const b=chat().row(g.data.info.name,latest?latest.name+' · '+latest.text:Object.keys(g.data.members).length+' Mitglieder',latest,target.key,unreadGroup(g),()=>chat().show(target,'groups'));
      paintAvatar(b.querySelector('.dm-avatar'),g.data.info); rows.append(b);
    }
    if(!rows.children.length){const empty=item('p',!identity?.ready?'Gruppen werden geladen …':term?'Keine passenden Gruppen.':'Keine Gruppen.');empty.className='dm-empty';rows.append(empty);}
  }
  function create(name,icon){
    const uid=OL.me,id=root().child('groups').push().key,p=locationOf(id);
    return root().update({[p+'/info']:{name,icon,owner:uid,created:tick()},[p+'/members/00']:{uid,name:OL.name,role:'admin',since:tick()},[index(uid,id)]:'00'});
  }
  async function join(id,invitation){
    const uid=OL.me,name=OL.name;
    if(!OL.F[invitation.from] || !olAllowed(invitation.from))throw Error('Für den Beitritt muss die Freundschaft mit dem Einladenden noch bestehen.');
    const hint=invitation.slot;
    const slots=Array.from({length:30},(_,i)=>String(i).padStart(2,'0'));
    if(hint && slots.includes(hint)){slots.splice(slots.indexOf(hint),1);slots.unshift(hint);}
    for(const slot of slots){
      if(OL.me!==uid)throw Error('Bitte melde dich erneut an.');
      try{await root().update({[locationOf(id)+'/members/'+slot]:{uid,name,role:'member',since:tick()},[index(uid,id)]:slot,[invite(uid,id)]:null});return;}
      catch(e){if(!/permission.denied/i.test(e.code+' '+e.message))throw e;}
    }
    throw Error('Beitritt nicht möglich. Die Gruppe ist voll oder die Einladung ist abgelaufen.');
  }
  async function rename(id,target=view(groups.get(id)||{})){
    const uid=OL.me;if(!target||target.me?.role!=='admin'||target.uid!==uid)return;
    const value=prompt('Neuer Gruppenname (für alle Mitglieder):',target.groupName||groups.get(id)?.data?.info?.name||'');
    if(value===null)return;
    const name=value.trim();if(!name||name.length>50||/[\r\n\t]/.test(name)){chat().status('Verwende einen einzeiligen Gruppennamen mit 1–50 Zeichen.');return;}
    if(OL.me!==uid||!view(groups.get(id)||{})||view(groups.get(id)||{}).me.role!=='admin')return;
    return run(()=>ref(id).child('info/name').set(name),()=>chat().status('Gruppenname gespeichert.'));
  }
  let managing=null,manageDraft=null;
  function manage(id){managing=id;manageDraft=null;chat().show(null,'groups');render();}
  function renderManage(g){
    const target=view(g),section=chat().groupList,info=g.data.info;
    const owner=info.owner===OL.me,admin=target.me.role==='admin';
    const signature=JSON.stringify([g.id,info,Object.entries(g.data.members),target.me.role,Object.keys(OL.F).filter(olAllowed)]);
    // Do not recreate fields while the user is typing or selecting an image.
    if(manageDraft?.id===g.id&&manageDraft.admin===admin&&section.querySelector('.dm-settings-page')){
      if(manageDraft.dirty||manageDraft.busy||manageDraft.signature===signature)return;
    }
    const draft=manageDraft={id:g.id,admin,signature,dirty:false,busy:false,photo:info.photo||null,icon:info.icon};
    const page=item('div','');page.className='dm-settings-page';
    const back=button('‹ Zum Gruppenchat',()=>{managing=null;manageDraft=null;chat().dialog.classList.remove('dm-group-settings');chat().show(view(groups.get(g.id)||g),'groups');});
    back.className='btn g dm-settings-back';
    const heading=item('h3','Gruppeneinstellungen');heading.className='dm-settings-heading';
    const header=item('header','');header.className='dm-settings-top';header.append(back,heading);
    const profile=item('section','');profile.className='dm-settings-card dm-group-profile';
    const avatar=item('div','');avatar.className='dm-group-large-avatar';paintAvatar(avatar,info);
    const overview=item('div','');overview.className='dm-group-overview';
    overview.append(item('h3',info.name),item('small',target.memberCount+' / 30 Mitglieder · '+(owner?'Inhaber':admin?'Admin':'Mitglied')));
    profile.append(avatar,overview);
    const details=item('section','');details.className='dm-settings-card dm-group-details';details.append(item('h4','Gruppenprofil'));
    if(admin){
      const form=document.createElement('form');form.className='dm-group-edit';
      const name=document.createElement('input');name.maxLength=50;name.required=true;name.value=info.name;
      const desc=document.createElement('textarea');desc.rows=4;desc.maxLength=500;desc.value=info.description||'';desc.placeholder='Beschreibung';
      const counter=item('small',desc.value.length+' / 500');
      const field=(label,control)=>{const node=item('label','');node.append(item('span',label),control);return node;};
      const photo=document.createElement('input');photo.type='file';photo.accept='image/*';photo.hidden=true;
      const feedback=item('small','');feedback.setAttribute('role','status');
      const upload=button('Bild auswählen',()=>photo.click());
      const clear=button('Bild entfernen',()=>{draft.photo=null;draft.dirty=true;paintAvatar(avatar,{icon:draft.icon});clear.hidden=true;});
      clear.hidden=!draft.photo;
      const select=document.createElement('select');for(const [id,label] of Object.entries(icons))select.add(new Option(label,id));select.value=info.icon;
      const pictureTools=item('div','');pictureTools.className='dm-settings-picture-tools';pictureTools.append(upload,clear,photo);
      select.onchange=()=>{draft.icon=select.value;draft.dirty=true;paintAvatar(avatar,draft);};
      name.oninput=()=>{draft.dirty=true;};
      desc.oninput=()=>{draft.dirty=true;counter.textContent=desc.value.length+' / 500';};
      const submit=button('Änderungen speichern',null);submit.type='submit';submit.className='btn dm-settings-save';
      photo.onchange=async()=>{
        const file=photo.files?.[0];photo.value='';if(!file)return;
        draft.busy=true;upload.disabled=submit.disabled=true;feedback.textContent='Bild wird vorbereitet …';
        try{const data=await compressPhoto(file);if(manageDraft!==draft)return;draft.photo=data;draft.dirty=true;paintAvatar(avatar,draft);clear.hidden=false;feedback.textContent='Bild bereit – Änderungen speichern.';}
        catch(e){feedback.textContent=e.message||'Bild konnte nicht gelesen werden.';}
        finally{draft.busy=false;upload.disabled=submit.disabled=false;}
      };
      form.append(field('Gruppenname',name),field('Beschreibung',desc),counter,field('Standardsymbol',select),pictureTools,submit,feedback);
      form.onsubmit=async e=>{
        e.preventDefault();if(draft.busy||manageDraft!==draft)return;
        const title=name.value.trim(),description=desc.value.trim();
        if(!title||title.length>50||/[\r\n\t]/.test(title)||description.length>500){feedback.textContent='Bitte überprüfe Name und Beschreibung.';return;}
        const current=view(groups.get(g.id)||{});if(!current||current.me.role!=='admin'||current.uid!==OL.me)return;
        draft.busy=true;submit.disabled=true;feedback.textContent='Wird gespeichert …';
        try{
          if(!chat().isOnline()&&OL.firebaseConnected!==true)throw Error('Keine Verbindung zu Firebase.');
          const desired={name:title,description:description||null,photo:draft.photo||null,icon:draft.icon};
          const live=groups.get(g.id)?.data?.info||{};
          // Update only fields actually changed, atomically. Keep owner and metadata intact.
          const updates=Object.fromEntries(Object.entries(desired).filter(([key,value])=>(live[key]??null)!==value));
          if(Object.keys(updates).length)await ref(g.id).child('info').update(updates);
          if(manageDraft===draft){draft.dirty=false;feedback.textContent='Gespeichert.';draft.signature=JSON.stringify([g.id,g.data.info,Object.entries(g.data.members),target.me.role,Object.keys(OL.F).filter(olAllowed)]);overview.querySelector('h3').textContent=title;}
        }catch(e){
          const detail=String(e?.code||e?.message||'');
          feedback.textContent=/permission.denied/i.test(detail)?'Firebase hat die Änderung abgelehnt. Prüfe, ob die neuesten Datenbankregeln veröffentlicht sind.':/network|disconnect|verbindung/i.test(detail)?'Keine Verbindung zu Firebase. Versuche es erneut.':'Speichern fehlgeschlagen: '+detail;
        }
        finally{draft.busy=false;submit.disabled=false;}
      };
      details.append(form);
    }else{
      const description=item('p',info.description||'Noch keine Gruppenbeschreibung.');description.className='dm-group-description';
      details.append(description,item('small','Nur Gruppenadmins können das Gruppenprofil ändern.'));
    }
    const members=item('section','');members.className='dm-settings-card';members.append(item('h4','Mitglieder · '+target.memberCount));
    const roster=document.createElement('ul');roster.className='dm-members dm-settings-members';
    const sorted=Object.entries(g.data.members).sort((a,b)=>Number(b[1].uid===info.owner)-Number(a[1].uid===info.owner)||Number(b[1].role==='admin')-Number(a[1].role==='admin')||a[1].name.localeCompare(b[1].name,'de'));
    for(const [slot,m] of sorted){
      const row=item('li',''),identity=item('div','');identity.className='dm-member-identity';
      const initials=item('span',m.name.slice(0,2).toUpperCase());initials.className='dm-avatar';
      const labels=item('div',''),name=item('strong',m.name+(m.uid===OL.me?' (du)':''));
      name.append(olChatDot(m.uid));labels.append(name,item('small',m.uid===info.owner?'Inhaber':m.role==='admin'?'Admin':'Mitglied'));
      identity.append(initials,labels);row.append(identity);
      if(admin&&m.uid!==OL.me&&m.uid!==info.owner){
        const actions=document.createElement('details');actions.className='dm-member-actions';const summary=item('summary','Optionen');actions.append(summary);
        const memberRef=ref(g.id).child('members/'+slot);
        if(m.role==='member')actions.append(button('Zum Admin machen',()=>run(()=>memberRef.child('role').set('admin'))));
        if(owner&&m.role==='admin'){
          actions.append(button('Adminrechte entziehen',()=>run(()=>memberRef.child('role').set('member'))));
          actions.append(button('Inhaberschaft übertragen',()=>{if(confirm('Inhaberschaft an '+m.name+' übertragen?'))run(()=>ref(g.id).child('info/owner').set(m.uid));}));
        }
        if(owner||m.role==='member')actions.append(button('Entfernen',()=>{if(confirm(m.name+' entfernen?'))run(()=>remove(g.id,slot,m.uid));}));
        row.append(actions);
      }
      roster.append(row);
    }
    members.append(roster);
    if(admin){
      const select=document.createElement('select');select.setAttribute('aria-label','Freund einladen');
      const joined=new Set(Object.values(g.data.members).map(m=>m.uid));
      for(const p of Object.keys(OL.F).filter(p=>olAllowed(p)&&!joined.has(p)))select.add(new Option(olNameOf(p),p));
      const firstFree=Array.from({length:30},(_,i)=>String(i).padStart(2,'0')).find(slot=>!g.data.members[slot]);
      if(select.options.length&&firstFree){
        const inviteRow=item('div','');inviteRow.className='dm-settings-invite';
        const b=button('Einladen',()=>run(()=>root().child(invite(select.value,g.id)).set({from:OL.me,by:OL.name,name:g.data.info.name,slot:firstFree,until:olNow()+6*86400000}),()=>chat().status('Einladung gesendet.'),b));
        inviteRow.append(select,b);members.append(inviteRow);
      }
    }
    const danger=item('section','');danger.className='dm-settings-card dm-settings-danger';danger.append(item('h4','Gruppe verwalten'));
    danger.append(button(owner?'Gruppe schließen':'Gruppe verlassen',()=>{
      if(!confirm(owner?'Gruppe für alle schließen? Du kannst vorher die Inhaberschaft übertragen.':'Gruppe verlassen?'))return;
      managing=null;manageDraft=null;run(()=>owner?ref(g.id).child('info/closed').set(true):remove(g.id,g.slot,OL.me),render);
    }));
    const columns=item('div','');columns.className='dm-settings-columns';const left=item('div',''),right=item('div','');left.append(profile,details);right.append(members,danger);columns.append(left,right);page.append(header,columns);section.replaceChildren(page);
  }
  function remove(id,slot,uid){return root().update({[locationOf(id)+'/members/'+slot]:null,[index(uid,id)]:null});}
  async function open(id,reply=false){
    const uid=OL.me;
    const slot=(await root().child(index(uid,id)).once('value')).val();
    if(uid!==OL.me)return;
    if(slot==null){chat().show(null,'groups');return;}
    const data=(await ref(id).once('value')).val();
    if(uid===OL.me)chat().show(view({id,slot,data}),'groups',reply);
  }
  // Export only summaries of groups the current account can actually access.
  function lobbyGroups(){
    if(identity?.uid!==OL.me)return [];
    return [...groups.values()].filter(g=>view(g)).map(g=>({
      id:g.id,name:g.data.info.name,count:Object.keys(g.data.members).length,photo:g.data.info.photo||null,icon:g.data.info.icon,members:Object.values(g.data.members).filter(m=>m.uid!==OL.me).map(m=>({uid:m.uid,name:m.name}))
    })).sort((a,b)=>a.name.localeCompare(b.name,'de'));
  }
  async function lobbyMembers(id){
    const uid=OL.me;
    if(!lobbyGroups().some(g=>g.id===id))throw Error('Diese Chatgruppe ist nicht verfügbar.');
    const data=(await ref(id).once('value')).val(),g=groups.get(id);
    if(OL.me!==uid||!g||!view({...g,data}))throw Error('Gruppenzugriff nicht mehr verfügbar.');
    return [...new Set(Object.values(data.members||{}).map(m=>m.uid).filter(u=>typeof u==='string'&&u!==uid))];
  }
  window.groupChat={attach,open,lobbyGroups,lobbyMembers,stop:()=>{managing=null;manageDraft=null;chat().dialog.classList.remove('dm-group-settings');stop();},render,manage,rename,paintAvatar,unread,invitationCount,refreshCounts};
})();
