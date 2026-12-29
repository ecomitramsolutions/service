/* Lets the opening page load without network. Stores no company data. */
const C = 'sgmt-open-1', FILES = ['./', 'manifest.json', 'icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sgmt-open-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request.mode === 'navigate' ? './' : e.request, k)); } return r; })
    .catch(() => caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(r => r || Response.error())));
});
