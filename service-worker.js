// BEGIN GENERATED APP ASSETS (scripts/sync-app-assets.mjs)
const CACHE_NAME = "play2gether-pwa-dashboard-first-paint-v1";
const APP_ROOT = new URL("./", self.registration.scope).href;
const APP_ASSETS = new Set(["app/core.js","app/dashboard-boot.js","app/dashboard.css","app/dashboard.js","app/factory-preview.js","app/lazy-games.js","app/legal.js","app/online.js","app/save-conflicts.css","app/save-conflicts.js","app/site-1.css","app/site-2.css","app/site-3.css","card-chip-picker.js","chat-moderation.css","chat-moderation.js","direct-chat.css?v=2","direct-chat.js?v=3","factory-empire/runtime.js?v=7","factory-empire/yard.js?v=1","friend-ranks.css?v=1","friend-ranks.js?v=4","game-chat.css","game-chat.js?v=2","game-saves.js?v=6","group-chat.js?v=2","nereid/game.css?v=7","new-games/atlas-coop.css?v=2","new-games/drawing.js?v=1","new-games/drift-race.css?v=2","new-games/garage-republic-art.js?v=15","new-games/garage-republic-car-render.js?v=15","new-games/garage-republic-detail.js?v=15","new-games/garage-republic-model.js?v=17","new-games/garage-republic-race.js?v=18","new-games/garage-republic-work.js?v=15","new-games/garage-republic.css?v=15","new-games/puzzle-atlas-world.js?v=1","new-games/puzzle-atlas.css?v=1","new-games/puzzle-atlas.js?v=1","notifications.js","poker.css?v=2","updates.js"].map(name => new URL(name, APP_ROOT).href));
const LAZY_ASSETS = new Set(["app/games/bball.js","app/games/blocks.js","app/games/chess.js","app/games/clash.js","app/games/curling.js","app/games/elf.js","app/games/hockey.js","app/games/ice.js","app/games/kicker.js","app/games/kristall.js","app/games/ludo.js","app/games/ludorules.js","app/games/maumau.js","app/games/memory.js","app/games/micro.js","app/games/mini.js","app/games/pong.js","app/games/pool.js","app/games/racing.js","app/games/react.js","app/games/snakes.js","app/games/solitaire.js","app/games/spinner.js","app/games/spot.js","app/games/sudoku.js","app/games/sumo.js","app/games/target.js","app/games/tdefense.js","app/games/tennis.js","app/games/ttt.js","app/games/tug.js","app/games/volley.js","blackjack-online.js","blackjack-table.js?v=2","blackjack.js?v=2","factory-empire/audio.js","factory-empire/campaign.js?v=2","factory-empire/catalog.js?v=17","factory-empire/drawing.js?v=9","factory-empire/equipment.js?v=4","factory-empire/game.js?v=40","factory-empire/grid.js?v=4","factory-empire/layout.js?v=18","factory-empire/story-art.js?v=1","factory-empire/story.js?v=2","factory-empire/telemetry.js","factory-empire/terrain.js?v=13","factory-empire/transport.js?v=12","factory-empire/world.js?v=7","nereid/game.js?v=9","new-games/atlas-coop.js?v=2","new-games/atlas-expedition.js?v=1","new-games/drift-art.js?v=4","new-games/drift-duel.js?v=5","new-games/drift-journey.js?v=2","new-games/drift-physics.js?v=8","new-games/drift-race-model.js?v=3","new-games/drift-race-view.js?v=3","new-games/drift-race.js?v=4","new-games/drift-route.js?v=2","new-games/garage-republic-road.js?v=19","new-games/garage-republic-scenery.js?v=15","new-games/garage-republic-showroom.js?v=16","new-games/garage-republic.js?v=24","new-games/naval-art.js?v=1","new-games/parking-art.js?v=5","new-games/precision-parking.js?v=7","new-games/schiffe-versenken.js?v=4","new-games/traffic-control.js?v=2","new-games/traffic-network.js?v=1","new-games/vier-gewinnt.js?v=1","poker-table.js?v=4","poker.js?v=2","pulse-circuit/architecture.js?v=1","pulse-circuit/authored-campaign.js?v=12","pulse-circuit/campaign.js?v=8","pulse-circuit/game.js?v=15","pulse-circuit/level-layouts.js?v=2","pulse-circuit/verified-layouts.js?v=6","super-bowling/game.js?v=4"].map(name => new URL(name, APP_ROOT).href));
// END GENERATED APP ASSETS

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const files = [APP_ROOT, ...APP_ASSETS].map(url => new Request(url, { cache: "reload" }));
    await cache.addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("play2gether-pwa-") && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const navigation = request.mode === "navigate";
  const app = new URL(APP_ROOT);
  const shellNavigation = navigation && (url.pathname === app.pathname || url.pathname === app.pathname + "index.html");
  const preview = url.pathname.startsWith(app.pathname + "previews/") && /^[a-z]+\.webp$/.test(url.pathname.slice((app.pathname + "previews/").length));
  if (navigation && !shellNavigation) return;
  if (!navigation && !APP_ASSETS.has(url.href) && !LAZY_ASSETS.has(url.href) && !preview) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cacheKey = shellNavigation ? APP_ROOT : request;
    let response;
    try {
      response = await fetch(request, preview ? undefined : {cache:"no-cache"});
      if (response.ok && response.type !== "opaque" && !response.redirected) {
        try {
          await cache.put(cacheKey, response.clone());
        } catch {
          // A working network response is still usable if cache storage is full.
        }
        return response;
      }
    } catch {
      // The precached application shell and script files remain available offline.
    }
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    if (navigation) {
      const shell = await cache.match(APP_ROOT);
      if (shell) return shell;
    }
    return response || new Response("Die benötigte App-Datei ist offline nicht verfügbar.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  })());
});

const notificationCopy = {
  invite: ["Spieleinladung", "Tippe, um die Einladung anzunehmen."],
  direct: ["Neue Direktnachricht", "Tippe, um den Chat zu öffnen."],
  group: ["Neue Gruppennachricht", "Tippe, um den Gruppenchat zu öffnen."],
  room: ["Neue Nachricht im Spielchat", "Tippe, um zum Spielchat zu wechseln."],
  peer: ["Neue Nachricht im Spielchat", "Tippe, um zum Spielchat zu wechseln."],
};

self.addEventListener("push", event => {
  let target;
  try { target = event.data.json(); } catch { return; }
  if (!target || !Object.hasOwn(notificationCopy, target.kind) || target.kind === "peer") return;
  const [fallbackTitle, fallbackBody] = notificationCopy[target.kind];
  const {kind, account, id, sender, ts, author, channel, preview} = target;
  const isInvite = kind === "invite";
  let title = fallbackTitle;
  if (author) title = author + (isInvite ? " lädt dich ein" : channel ? " · " + channel : "");
  const actions = !isInvite && self.Notification?.maxActions > 0
    ? [{action: "reply", title: "Antworten"}]
    : [];
  event.waitUntil(self.registration.showNotification(title, {
    body: preview || fallbackBody,
    actions,
    icon: new URL("icons/icon-192.png", APP_ROOT).href,
    tag: [target.account, target.kind, target.sender || target.id].join(":"),
    data: {kind, account, id, sender, ts},
  }));
});

function deliverToOpenPage(client, target) {
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const finish = result => {
      clearTimeout(timer);
      channel.port1.close();
      resolve(result);
    };
    const timer = setTimeout(() => finish(false), 700);
    channel.port1.onmessage = () => finish(true);
    client.postMessage({ type: "open-notification", target }, [channel.port2]);
  });
}

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = event.notification.data;
  if (!target || !Object.hasOwn(notificationCopy, target.kind)) return;
  event.waitUntil((async () => {
    const app = new URL(APP_ROOT);
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      const url = new URL(client.url);
      if (url.origin !== app.origin || ![app.pathname, app.pathname + "index.html"].includes(url.pathname)) continue;
      try {
        if (await deliverToOpenPage(client, target)) {
          await client.focus();
          return;
        }
      } catch {}
    }
    app.searchParams.set("push", target.kind);
    for (const key of ["account", "id", "sender", "ts"]) {
      if (target[key] !== undefined) app.searchParams.set(key, target[key]);
    }
    await self.clients.openWindow(app.href);
  })());
});
