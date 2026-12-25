const BOX = 'pk-page', KEY = new URL('./', self.location).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(BOX).then(c => c.add(new Request(KEY, { cache: 'reload' })))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.mode !== 'navigate' || (u.href.split(/[?#]/)[0] !== KEY && u.href.split(/[?#]/)[0] !== KEY + 'index.html')) return;
  e.respondWith((async () => { const box = await caches.open(BOX), a = new AbortController(), t = setTimeout(() => a.abort(), 4000); try { const r = await fetch(KEY, { cache: 'no-cache', signal: a.signal }); if (r.ok) { await box.put(KEY, r.clone()); return r; } return await box.match(KEY) || r; } catch (x) { return await box.match(KEY) || Response.error(); } finally { clearTimeout(t); } })());
});
