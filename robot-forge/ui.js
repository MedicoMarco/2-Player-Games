const paths = {
  paint:'M12 2C10 6 4 11 4 15a8 8 0 0 0 16 0c0-4-6-9-8-13zM8 15a4 4 0 0 0 4 4',
  focus:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',
  layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  bot:'M4 6h16l2 4v8l-3 3H5l-3-3v-8z M12 6V2m-2 0h4 M7 12v2m10-2v2m-8 3h6',
  home:'M2 11 12 2l10 9M5 9v12h5v-6h4v6h5V9',
  wrench:'M21 5a6 6 0 0 1-7 8L6 21a2.83 2.83 0 0 1-4-4l8-8a6 6 0 0 1 8-7l-4 4 3 3z',
  lab:'M9 2h6m-5 0v7L3 19q-1 3 3 3h12q4 0 3-3L14 9V2M7 14h10',
  images:'M6 3h15v14H6z M6 14l5-5 3 3 2-2 5 5M2 7v14h15',
  coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6l5 6-5 6-5-6z',
  settings:'M9 5l1-3h4l1 3 3 1 2-.3 2 3.6-2 2v2l2 2-2 3.5-3-.6-2 1-1 3h-4l-1-3-2-1-3 .6-2-3.5 2-2v-2l-2-2 2-3.6L7 6zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  left:'M15 4l-8 8 8 8',right:'M9 4l8 8-8 8',close:'M5 5l14 14M5 19 19 5',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  drive:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 11q10-4 20 0m-20 1q8 1 9 10m2 0q1-9 9-10M12 13v1',
  play:'M6 3l15 9-15 9z',flag:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',
  cup:'M6 3h12v6a6 6 0 0 1-12 0zM6 5H2q0 7 6 8M18 5h4q0 7-6 8M12 15v6m-5 0h10',
  team:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21v-1a7 5 0 0 1 14 0v1M17 4a4 4 0 0 1 0 8m1 3q5 1 4 6',
  menu:'M3 5h18M3 12h18M3 19h18',pause:'M8 5v14m8-14v14',
  boost:'M14 2 4 14h7l-1 8 10-12h-7z',stability:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6z',
  strafe:'M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5'
};

function drawIcon(el, name) {
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<svg viewBox="0 0 24 24" fill="${name === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${name === 'pause' ? 5 : 2.2}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
}

export function imageTile(src, title = '') {
  const img = new Image();
  img.src = src;
  img.alt = '';
  img.title = title;
  img.draggable = false;
  return img;
}

export function actionTile(button, name, key, src) {
  const icon = src ? imageTile(src) : document.createElement('i');
  if (!src) drawIcon(icon, name);
  const badge = document.createElement('kbd');
  badge.textContent = key;
  button.replaceChildren(icon, badge);
}

export function previewVenue(id, venue) {
  const hints = {
    forge: 'Offene Fläche ohne Hindernisse.',
    gates: 'Achte auf die beweglichen Tore in der Mitte.',
    foundry: 'Weiche den glühenden Feldern aus.',
    rail: 'Halte Abstand zu den fahrenden Schlitten.',
    yard: 'Nutze die Rampen für den Höhenvorteil.',
    dome: 'Halte die aktive Zone allein, um Punkte zu sammeln.',
    championship: 'Durch die Mitte geht es am schnellsten.',
  };
  document.getElementById('venue-tip').textContent = hints[id] || venue.rule;
  const map = document.getElementById('venue-map');
  map.replaceChildren();
  for (const [type, items] of Object.entries({block:venue.blocks, zone:venue.zones, rail:venue.rails})) {
    for (const p of items ?? []) {
      const area = document.createElement('span');
      area.className = type;
      area.style.left = (50 + p.x / 28 * 100) + '%';
      area.style.top = (50 - p.z / 28 * 100) + '%';
      area.style.width = (p.w ?? p.r * 2) / 28 * 100 + '%';
      area.style.height = (p.d ?? p.r * 2) / 28 * 100 + '%';
      map.append(area);
    }
  }
}

export function setupLobby(beforeOpen, panelChanged) {
  const layout = document.getElementById('layout');
  for (const el of document.querySelectorAll('[data-icon]')) drawIcon(el, el.dataset.icon);
  for (const dialog of document.querySelectorAll('dialog.sheet')) {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }
  for (const button of document.querySelectorAll('[data-open], [data-close]')) {
    button.onclick = () => {
      button.closest('dialog')?.close();
      if (button.dataset.open) {
        beforeOpen(button.dataset.open);
        document.getElementById(button.dataset.open).showModal();
      }
    };
  }
  for (const button of document.querySelectorAll('[data-panel]')) {
    button.onclick = () => {
      const previous = layout.dataset.panel;
      setPanel(previous === button.dataset.panel ? '' : button.dataset.panel);
      panelChanged?.(previous, layout.dataset.panel);
    };
  }
  for (const [id,name,key] of [['pause','pause',''],['touch-strafe','strafe','⇧']]) {
    const button = document.getElementById(id);
    button.setAttribute('aria-label', button.textContent);
    actionTile(button, name, key);
  }
  for (const button of document.querySelectorAll('.touch-actions [data-action]')) {
    actionTile(button, button.dataset.action, button.dataset.action === 'boost' ? '␣' : 'Q');
  }
}

export function setPanel(panel) {
  document.getElementById('layout').dataset.panel = panel;
  for (const button of document.querySelectorAll('#work-tools button[data-panel]')) {
    button.setAttribute('aria-pressed', String(button.dataset.panel === panel));
  }
}
