// Guarda la app en el iPhone para que funcione sin internet.
// Cada versión tiene su propia copia completa; al publicar una nueva, la app la detecta y se actualiza sola.
const CACHE = 'rutina-v3.3.0';
const FILES = [
  './', './index.html', './styles.css', './app.js', './parser.js', './assets.js', './manifest.webmanifest',
  './fonts/archivo.woff2', './fonts/plexmono-500.woff2', './fonts/plexmono-600.woff2',
  './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png',
];
self.addEventListener('install', e => {
  // cache: 'reload' evita que el iPhone guarde archivos viejos de su memoria temporal
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Siempre la versión guardada completa (instantáneo y sin internet). Nunca mezcla archivos de versiones distintas.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch (err) { return (await c.match('./index.html')) || Response.error(); }
  }));
});
