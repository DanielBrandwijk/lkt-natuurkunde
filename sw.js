// Zorgt dat de app installeerbaar is en ook zonder internet opent. Bij elke uitgave de versie ophogen.
const CACHE = 'lkt-v6';
const BESTANDEN = [
  './', './index.html', './styles.css', './config.js', './manifest.webmanifest',
  './js/app.js', './js/bron.js', './js/figuur.js', './js/formule.js', './js/formules.js', './js/fsrs.js', './js/hulp.js', './js/opslag.js', './js/proef.js', './js/stand.js', './js/stof.js', './js/sync.js',
  './js/lessen/mechanica.js', './js/lessen/elektriciteit.js', './js/lessen/golven.js', './js/lessen/modern.js', './js/lessen/warmte.js', './js/lessen/optica.js',
  './js/vragen/instap.js', './js/vragen/m1-bewegingen.js', './js/vragen/m2-krachten.js', './js/vragen/m3-behoud.js', './js/vragen/m4-vloeistoffen.js', './js/vragen/e1-lading.js', './js/vragen/e2-stroom.js', './js/vragen/e3-magnetisme.js', './js/vragen/e4-golven.js', './js/vragen/t1-trillingen.js', './js/vragen/t2-geluid.js', './js/vragen/k1-atoom.js', './js/vragen/k2-kern.js', './js/vragen/h1-temperatuur.js', './js/vragen/h2-warmte.js', './js/vragen/h3-gassen.js', './js/vragen/o1-lenzen.js', './js/vragen/o2-golfoptica.js', './js/vragen/o3-oog.js', './js/vragen/w-mechanica.js', './js/vragen/wiskunde.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BESTANDEN.map((b) => new Request(b, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
// Alleen eigen oude versies opruimen: andere apps op hetzelfde adres hebben hun eigen opslag.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('lkt-v') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Eerst het netwerk, zodat updates direct doorkomen; na 3 seconden of offline de bewaarde versie.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(req, { cache: 'no-cache' }).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; });
    net.catch(() => {});
    try { const res = await Promise.race([net, new Promise((r) => setTimeout(r, 3000))]); if (res) return res; } catch { /* offline */ }
    return (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? await cache.match('./index.html') : null) || net;
  })());
});
