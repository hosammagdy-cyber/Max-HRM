const CACHE_NAME = 'maxhrm-shell-v4.78';
const SHELL_ASSETS = ['./', './index.html', './manifest.webmanifest', './hxm-icon.svg', './config.js', './hxm-bridge.jpg', './xlsx.full.min.js', './acc-template.xlsx',
  './manpower-leaves.xlsx',
  './timesheet.xlsx',
  './accommodation.xlsx',
  './fleet.xlsx'];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_ASSETS))
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Never cache live Supabase data or version.json
  if (url.hostname.includes('supabase.co') || url.pathname.endsWith('/version.json')) {
    return;
  }

  // Always bypass HTTP cache for HTML navigations & index.html
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname === '/') {
    event.respondWith(
      fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' })).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put('./index.html', copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Cache-first for static app shell
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req))
  );
});
