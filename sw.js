// Lets the app open with no signal. The version in the name changes with every build, so a new version replaces all files together.
const CACHE = 'shotput-2026.12.25.15.12.23.Shot Put Flight Sheet - Scoring App.v1.01.html', FILES = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-180.png', './icon-512.png', './lib/pdf.mjs', './lib/pdf.worker.mjs', './lib/xlsx.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('shotput-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('coach.html')) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
