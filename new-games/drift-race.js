const DriftRace = (() => {
  const { COURSES, SCHOOL, available, progress, tourAvailable, tour, formatTime, order, assessment, driftPenalty, create: race, decode, maskOk } = DriftRaceModel;
  const { create: raceView, touch } = DriftRaceView;
  const RANDOM = () => Math.floor(Math.random() * 4294967296);
  const codePattern = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/;
  const seedOk = n => Number.isInteger(n) && n >= 0 && n <= 4294967295;
  const members = room => Object.values(room?.seats || {}).filter(seat => seat?.k === 'p');
  const SOLO_DRIVERS = ['Du','Lina','Jona','Mika','Noah'];

  function create(env) {
    const { ctx, settings, show, hide, keys, pointerActive, save, notify, escape } = env;
    const profile = progress(settings.driftRace);
    const pointers = new Map(), remote = new Map();
    let active = true, busy = false, pane = 'menu', course = 0, challenge = -1, tourRound = null;
    let engine = null, view = null, frame = null, names = [], roster = [], bots = [];
    let room = null, ref = null, code = '', host = false, raceId = '', me = 0, latest = -1, sent = 0, writing = false;
    let uid = '', lastMask = -1, inputAt = -Infinity, inputSeq = 0, resultShown = false, viewDistance = 1;
    const seen = new Map();
    const title = () => tourRound?.name || (challenge >= 0 ? SCHOOL[challenge].name : COURSES[course].name);
    const btn = (act, text, disabled = false, cls = '') => `<button class="btn ${cls}" data-lu="race-${act}"${disabled ? ' disabled' : ''}>${text}</button>`;
    const shell = (heading, body) => `<section class=drace><header><span>DRIFT DUELL</span><h2>${heading}</h2></header>${body}</section>`;
    const error = value => notify(env.error(value));

    function menu() {
      pane = 'menu';
      show(shell('Race', `${env.modeNav?.() || ''}<p>Fahre bis zur Ziellinie. Kontrollierte Drifts geben Schwung für die nächste Gerade.</p>
        <div class=drace-actions>${btn('school','Fahrserie')}${btn('practice','Freies Rennen')}</div>
        <div class=drace-actions>${btn('tour',tourAvailable(profile) ? `Rivalentour · Rennen ${profile.tour + 1}` : 'Rivalentour · nach der Fahrserie',!tourAvailable(profile),'g')}</div>
        <section class="luon drace-online"><h3>Online mit bis zu 10 Fahrern</h3>
        <div class=drace-actions>${btn('create','Raum erstellen',busy)}<input id=drace-code placeholder="Raumcode" aria-label="Raumcode" maxlength=20 autocomplete=off autocapitalize=characters>${btn('join','Beitreten',busy)}</div></section>`));
    }

    function school() {
      pane = 'school';
      const cards = SCHOOL.map((level, i) => {
        const best = profile.school[i] ? ` · Bestzeit ${formatTime(profile.school[i] / 1000)}` : '';
        return `<div><h3>${escape(level.name)}</h3><p>${escape(level.goal + best)}</p>${btn(`school:${i}`, available(profile, i) ? 'Fahren' : 'Gesperrt',!available(profile,i))}</div>`;
      }).join('');
      show(shell('Fahrserie', `<p>Beende jede Prüfung mit ihrer Fahraufgabe, um die nächste Strecke zu öffnen.</p><div class=drace-grid>${cards}</div>${btn('menu','Zurück',false,'g')}`));
    }

    function courseMenu() {
      pane = 'practice';
      show(shell('Freies Rennen', `<p>Fahre gegen vier Computerfahrer und verbessere deine Bestzeit je Distanz.</p><div class=drace-grid>${COURSES.map((item, i) =>
        `<div><h3>${item.name}</h3><p>${DriftRaceModel.finishDistance(item.zones)-35} m${profile.free[i] ? ` · ${formatTime(profile.free[i]/1000)}` : ''}</p>${btn(`free:${i}`,'Start')}</div>`).join('')}</div>${btn('menu','Zurück',false,'g')}`));
    }

    function lobby() {
      if (!room || pane !== 'lobby') return;
      const drivers = members(room);
      const count = drivers.length;
      const list = drivers.map(driver => `<li class="rl-friend"><span class="rl-avatar">${escape(driver.name.slice(0,2).toUpperCase())}</span><div class="rl-person"><strong>${escape(driver.name)}</strong><small>${driver.uid===room.host?'Host':'Verbunden'}</small></div></li>`).join('');
      const options = COURSES.map((c, i) => btn(`course:${i}`, c.name, !host || i === course, i === course ? 'drace-selected' : 'g')).join('');
      const invite = host ? env.friends().filter(friend=>!drivers.some(driver=>driver.uid===friend.uid)).map(friend => `<div class="rl-friend"><span class="rl-avatar">${escape(friend.name.slice(0,2).toUpperCase())}</span><div class="rl-person"><strong>${escape(friend.name)}</strong><small>${escape(friend.recent?'Zuletzt gespielt · '+(friend.status||'Online'):friend.status||'')}</small></div>${btn(`invite:${friend.uid}`,env.session.inv[friend.uid]?'Eingeladen':'Einladen',!!env.session.inv[friend.uid],'g')}</div>`).join('') : '';
      show(`<main class="p2g-room-lobby drace rl-race"><header class="rl-header"><div class="rl-heading"><small>ONLINE-LOBBY</small><h2>Drift Duell</h2><span>${count} / 10 Fahrer</span></div><div class="rl-code"><label for="luroomcode">Raumcode</label><div><input id=luroomcode value="${escape(code)}" readonly aria-label="Einladungscode">${btn('copy','Kopieren',false,'g')}</div></div></header><div class="rl-grid${host?'':' rl-single'}"><section class="rl-panel"><div class="rl-section-head"><h3>Fahrer</h3><span>${count} / 10</span></div><ul class="rl-friends">${list}</ul><h4>Strecke</h4><div class="drace-actions">${options}</div></section>${host?`<aside class="rl-panel rl-invite-panel"><h3>Einladen</h3><button type="button" class="btn rl-group-btn" data-room-group-invite>Chatgruppe einladen <span>›</span></button><h4>Freunde</h4><div class="rl-friends">${invite||'<p class="rl-empty">Keine weiteren Freunde.</p>'}</div></aside>`:''}</div><footer class="rl-footer">${btn('leave','Verlassen',false,'g')}${host?btn('start','Rennen starten',busy||count<2,'rl-start'):'<span>Warte auf den Host</span>'}</footer></main>`);
    }

    function readyEngine(seed, zones, selectedNames, player, targets, ownChallenge) {
      names = selectedNames;
      me = player;
      bots = targets;
      engine = (!ref || host) ? race(seed, zones, names.length, ownChallenge) : null;
      const track = engine?.track || { ...DriftRoute.make(seed), raceEnd: DriftRaceModel.finishDistance(zones) };
      viewDistance = track.raceEnd;
      view = raceView(ctx, track, names, me, title(), ownChallenge);
      frame = null; latest = -1; resultShown = false;
      lastMask = -1; inputAt = -Infinity; inputSeq = 0; sent = 0;
      remote.clear(); seen.clear(); pointers.clear();
      pane = 'race';
      hide();
    }

    function local(type, i) {
      tourRound = type === 'tour' ? tour(profile.tour) : null;
      challenge = type === 'school' ? i : -1;
      course = type === 'free' ? i : 0;
      const lesson = SCHOOL[challenge];
      const event = lesson || tourRound;
      const selectedNames = lesson ? ['Du'] : SOLO_DRIVERS;
      readyEngine(event?.seed ?? RANDOM(), event?.zones ?? COURSES[course].zones, selectedNames, 0,
        selectedNames.map((_, n) => n > 0), event);
    }

    function results() {
      if (resultShown || !frame?.end) return;
      resultShown = true;
      pane = 'result';
      const player = frame.cars[me];
      const lesson = SCHOOL[challenge];
      const grading = lesson && assessment(lesson, player);
      const ranks = order(frame.cars);
      const advanced = tourRound && player.finish && ranks.indexOf(me) < tourRound.target;
      if (advanced) {
        profile.tour = Math.min(2147483647, profile.tour + 1);
        settings.driftRace = profile;
        save();
      }
      if (!ref && !tourRound && player.finish && (!grading || grading.pass)) {
        const records = lesson ? profile.school : profile.free;
        const i = lesson ? challenge : course;
        const time = Math.max(1, Math.round(player.finish * 1000));
        if (!records[i] || time < records[i]) { records[i] = time; settings.driftRace = profile; save(); }
      }
      const placed = ranks.map((id, rank) => {
        const driver = frame.cars[id];
        const penalty=driver.finish&&frame.driftRules?driftPenalty(driver):0;
        return `<li><b>${driver.finish ? `${rank + 1}.` : '–'}</b><span>${escape(names[id])}${id === me ? ' · Du' : ''}${penalty?` · +${penalty} s`:''}</span><strong>${driver.finish ? formatTime(driver.finish) : `${Math.min(99, Math.max(0, Math.floor((driver.frontier - 35) / (viewDistance - 35) * 100)))} %`}</strong></li>`;
      }).join('');
      const detail = tourRound ? `<p>${advanced ? 'Nächste Strecke freigeschaltet.' : escape(tourRound.goal)}</p>`
        : grading ? grading.pass ? '<p>Prüfung geschafft.</p>' : `<p>Offen · ${escape(grading.missing.join(' · '))}</p>` : '';
      const actions = ref ? (host ? btn('back-lobby','Zur Rennlobby') : '<p>Der Host kann ein weiteres Rennen starten.</p>') + btn('leave','Verlassen',false,'g')
        : tourRound ? btn('tour',advanced ? 'Nächste Strecke' : 'Strecke erneut fahren') + btn('menu','Menü',false,'g')
        : (grading?.pass && available(profile, challenge + 1) ? btn(`school:${challenge+1}`,'Nächste Prüfung') : '') +
        (grading?.pass && challenge === SCHOOL.length - 1 ? btn('tour','Zur Rivalentour') : '') +
        btn(lesson ? `school:${challenge}` : `free:${course}`, 'Erneut fahren') + btn(lesson ? 'school' : 'practice', 'Streckenauswahl',false,'g');
      show(shell('Rennergebnis', `${detail}<ol class=drace-results>${placed}</ol><div class=drace-actions>${actions}</div>`));
    }

    function apply(packet, dt, remoteView) {
      const decoded = decode(packet, names.length, latest);
      if (decoded) { frame = decoded; latest = decoded.seq; }
      if (frame) { view.update(frame, dt, remoteView); results(); }
    }

    function readMask() {
      const pressed = keys();
      let mask = (pressed.KeyA || pressed.ArrowLeft ? 1 : 0) | (pressed.KeyD || pressed.ArrowRight ? 2 : 0)
        | (pressed.KeyS || pressed.ArrowDown ? 4 : 0);
      for (const [id, control] of pointers) {
        if (!pointerActive(id)) pointers.delete(id);
        else mask |= control;
      }
      return mask;
    }

    function write(packet, force = false) {
      if (!ref || !host || writing && !force) return;
      const current = ref;
      writing = true;
      current.child('snap').set(JSON.stringify({ run: raceId, seed: engine.track.seed, ids: roster, packet })).catch(e => {
        if (active && ref === current && pane === 'race') leaveOnline(env.error(e));
      }).finally(() => { if (ref === current) writing = false; });
    }

    function update(dt) {
      if (pane !== 'race') return;
      const now = env.now();
      const input = readMask();
      if (engine) {
        const controls = [input, ...roster.slice(1).map(id => {
          const item = remote.get(id);
          return item && now - item.at < 1450 ? item.mask : 0;
        })];
        engine.run(dt, controls, bots);
        const packet = engine.frame();
        if (host && (packet.end || now - sent >= 108)) { sent = now; write(packet,packet.end); }
        apply(packet, dt, false);
      } else {
        if (uid && (lastMask !== input || input && now - inputAt >= 600)) {
          lastMask = input; inputAt = now;
          inputSeq=Math.max(inputSeq,env.session.actN||0)+1;env.session.actN=inputSeq;
          ref.child(`act/${uid}`).set(JSON.stringify({ run: raceId, seq: inputSeq, mask: input })).catch(() => { lastMask = -1; });
        }
        if (frame) { view.update(frame, dt, true); results(); }
      }
    }

    function draw() {
      if (view) view.draw(readMask());
      else { NewGameDrawing.backdrop(ctx, '#14243c', '#10192e'); }
    }

    function leaveOnline(message) {
      if (ref) { env.session.left = 1; env.cleanup(); }
      ref = null; room = null; host = false; engine = null; view = null; code = ''; raceId = ''; writing = false;
      if (message) notify(message);
      if (active) menu();
    }

    function listen() {
      const current = ref;
      current.on('value', snap => {
        if (!active || ref !== current) return;
        const value = snap.val();
        if (!value) { leaveOnline('Die Rennlobby wurde geschlossen.'); return; }
        room = value; if(env.observeRoom)env.observeRoom(value);else{env.session.room=value;env.remember?.(value)}
        if(typeof olLobbyShareButton==='function')olLobbyShareButton();
        const own = members(value).some(driver => driver.uid === uid);
        if (!own || members(value).some(driver => driver.uid !== uid && env.blocked(driver.uid))) { leaveOnline('Der Raum ist nicht mehr verfügbar.'); return; }
        if (value.status === 'lobby') {
          pane = 'lobby'; course = COURSES[value.cfg?.d] ? value.cfg.d : 0;
          if (host) {
            const fix = {};
            for (const [slot, seat] of Object.entries(value.seats || {})) if (seat.k === 'gone' || seat.k === 'off') fix[`seats/${slot}`] = { k:'open' };
            if (Object.keys(fix).length) current.update(fix).catch(error);
          }
          lobby(); return;
        }
        if (value.status !== 'play') return;
        if (host) {
          if (!engine) return;
          const live = new Set(members(value).map(driver => driver.uid));
          for (const [i, id] of roster.entries()) {
            if (!live.has(id)) { engine.abandon(i); continue; }
            if (i === 0 || !value.act?.[id]) continue;
            let item;
            try { item = JSON.parse(value.act[id]); } catch (_) { continue; }
            if (item?.run !== raceId || !Number.isSafeInteger(item.seq) || item.seq <= (seen.get(id) || 0) || !maskOk(item.mask)) continue;
            seen.set(id, item.seq); remote.set(id, { mask: item.mask, at: env.now() });
          }
          return;
        }
        let payload;
        try { payload = JSON.parse(value.snap); } catch (_) { return; }
        if (!payload || !codePattern.test(payload.run) || !seedOk(payload.seed) || !Array.isArray(payload.ids)
          || payload.ids.length < 2 || payload.ids.length > 10 || new Set(payload.ids).size !== payload.ids.length
          || payload.ids[0] !== value.host || !payload.ids.includes(uid)) return;
        const seated = Object.values(value.seats || {});
        if (!payload.ids.every(id => typeof id === 'string' && seated.some(seat => seat.uid === id))) return;
        if (raceId !== payload.run) {
          raceId = payload.run; roster = payload.ids; challenge = -1;
          course = COURSES[value.cfg?.d] ? value.cfg.d : 0;
          readyEngine(payload.seed, COURSES[course].zones, roster.map(id => seated.find(seat => seat.uid === id).name), roster.indexOf(uid), [], null);
          inputSeq=Math.max(inputSeq,env.session.actN||0);
          viewDistance = DriftRaceModel.finishDistance(COURSES[course].zones);
        }
        const next = decode(payload.packet, names.length, latest);
        if (next) { frame = next; latest = next.seq; }
      }, e => { if (active && ref === current) leaveOnline(env.error(e)); });
    }

    async function enter(value,resume=null) {
      if (busy || ref) return false;
      const joining = value !== undefined;
      const selected = joining ? String(value).trim().toUpperCase() : env.code();
      if (!codePattern.test(selected)) { notify('Bitte den vollständigen Raumcode eingeben.'); return false; }
      busy = true;
      try {
        if (!await env.login() || !active) return false;
        const user = env.user();
        let claim;
        if (joining) claim = resume ? await env.resume(resume,'driftrace',()=>active) : await env.reserve(selected, 'driftrace', 10);
        else {
          const seats = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [i, i ? { k:'open' } : { k:'p', uid:user.uid, name:user.name }]));
          await env.createRoom(selected, { host:user.uid, hn:user.name, ts:env.time(), status:'lobby', game:'driftrace', cfg:{d:course}, seats });
          claim = {ref:env.db().ref(`rooms/${selected}`), seat:0};
        }
        if (!claim) return false;
        if (!active || env.user().uid !== user.uid) {
          if (env.user().uid === user.uid) {
            if (joining&&!resume) await claim.ref.child(`seats/${claim.seat}`).set({k:'gone',uid:user.uid,name:user.name}).catch(() => {});
            else if(!joining) await env.db().ref().update({[`rooms/${selected}`]:null,[`expiry/rooms/${selected}`]:null}).catch(() => {});
          }
          return false;
        }
        ref = claim.ref; code = selected; uid = user.uid; host = !joining; challenge = -1; tourRound = null;
        Object.assign(env.session, { ref, code, role: host ? 'host' : 'guest', seat:claim.seat, left:0, g:api, room:null, endedAt:0, actN:claim.actN||0 });
        pane = 'lobby';
        listen(); return true;
      } catch (e) { if (active) error(e); return false; }
      finally { busy = false; }
    }

    async function startOnline() {
      if (!host || busy || pane !== 'lobby' || members(room).length < 2) return;
      busy = true;
      const current = ref;
      const drivers = members(room), zones = COURSES[course].zones;
      const seed = RANDOM(), run = env.code();
      const nextEngine = race(seed, zones, drivers.length);
      const ids = drivers.map(driver => driver.uid);
      const changes = {status:'play',snap:JSON.stringify({run,seed,ids,packet:nextEngine.frame()})};
      for (const [slot, seat] of Object.entries(room.seats)) if (seat.k === 'open' || seat.k === 'gone') changes[`seats/${slot}`] = { k:'off' };
      try {
        await current.update(changes);
        if (!active || ref !== current) return;
        raceId = run; roster = ids; challenge = -1;
        readyEngine(seed,zones,drivers.map(driver => driver.name),0,[],null);
        engine = nextEngine;
      } catch (e) { if (active && ref === current) error(e); }
      finally { busy = false; }
    }

    function pick(button) {
      const token = button.dataset.lu;
      if (!token.startsWith('race-')) return;
      const [action, argument] = token.slice(5).split(':');
      const index = Number(argument);
      if (action === 'menu') menu();
      if (action === 'school') Number.isInteger(index) && available(profile,index) ? local('school',index) : school();
      if (action === 'practice') courseMenu();
      if (action === 'free' && COURSES[index]) local('free',index);
      if (action === 'tour' && !ref && tourAvailable(profile)) local('tour');
      if (action === 'create') enter();
      if (action === 'join') enter(document.getElementById('drace-code')?.value || '');
      if (action === 'copy') env.copy();
      if (action === 'leave') leaveOnline();
      if (action === 'start') startOnline();
      if (action === 'course' && host && pane === 'lobby' && COURSES[index]) ref.child('cfg/d').set(index).catch(error);
      if (action === 'back-lobby' && host && pane === 'result') ref.update({status:'lobby',snap:null}).catch(error);
      if (action === 'invite' && host && pane === 'lobby' && env.friends().some(person => person.uid === argument)) {
        env.invite(argument,{mid:`room:${code}`,code,name:env.user().name,game:'driftrace',t:0,ts:env.time()}).then(() => {
          env.session.inv[argument] = 1; lobby();
        }).catch(error);
      }
    }

    const api = {
      showSetup:menu, canJoin:() => active && !busy && !ref && pane === 'menu', joinCode:enter, luClick:pick, update, draw,
      click(x,y,_p,id) { const bit = touch(x,y); if (pane === 'race' && bit) pointers.set(id,bit); },
      dragMove(x,y,_p,id) { if (pointers.has(id)) pointers.set(id,touch(x,y)); },
      dragEnd(_x,_y,_p,id) { pointers.delete(id); }, dragCancel(_p,id) { pointers.delete(id); },
      leave() { active = false; leaveOnline(); }
    };
    return api;
  }

  return { create };
})();
