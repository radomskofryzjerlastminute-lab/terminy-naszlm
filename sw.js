// Pamiętnik terminów: działanie bez internetu. Po każdej zmianie plików podbij numer wersji.
const CACHE = 'terminy-v3';
// czytnik zdjęć: pobierany raz, przy pierwszym zdjęciu (zmień numer, gdy podmienisz pliki w ocr/)
const OCR = 'terminy-ocr-1';
const PLIKI = ['./', 'index.html', 'style.css', 'daty.js', 'ikony.js', 'app.js', 'asystent.js', 'dodaj.js', 'manifest.webmanifest', 'ikona.svg', 'ikona-192.png', 'minutek-stoi.webp', 'zilla-slab-latin-700-normal.woff2', 'zilla-slab-latin-ext-700-normal.woff2', 'figtree-latin-500-normal.woff2', 'figtree-latin-700-normal.woff2', 'figtree-latin-ext-500-normal.woff2', 'figtree-latin-ext-700-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(PLIKI.map(u => c.add(new Request(u, { cache:'reload' })).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('terminy-') && x !== CACHE && x !== OCR).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/tesseract|traineddata|worker\.min|pdf\.min/.test(u.pathname)) { e.respondWith(caches.open(OCR).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })))); return; }
  e.respondWith(fetch(e.request, { cache:'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch:true }).then(r => r || caches.match('./'))));
});
