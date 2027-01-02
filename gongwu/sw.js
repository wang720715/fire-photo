// 工務系統：讓網頁能裝到主畫面，並在訊號不好時仍能開啟畫面。資料同步仍需要網路。
const V = 'gongwu-8f7d6fc35e', CORE = ['./', 'index.html', 'gongwu.js', 'config.js', 'fonts/pixel-latin.woff2', 'fonts/pixel-tc.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('gongwu-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const keep = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))) } return r };
  const hit = () => caches.match(e.request, { ignoreSearch: true, cacheName: V });
  e.respondWith(/\/(fonts|pdf|icons)\//.test(u.pathname) ? hit().then(r => r || fetch(e.request).then(keep)) : fetch(e.request, { cache: 'no-cache' }).then(keep).catch(() => hit().then(r => r || Response.error())))
});
