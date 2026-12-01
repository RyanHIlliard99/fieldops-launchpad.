// FieldOps Launchpad service worker: offline app shell.
// Bump VERSION whenever you deploy a change you want users to get right away.
const VERSION = 'fieldops-v3';
const SHELL = ['/', '/compare', '/manifest.webmanifest', '/icon.svg', '/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pages: network first; offline, serve that same page from cache
  // (each page cached under its own path), falling back to the launchpad.
  if (req.mode === 'navigate') {
    const key = new URL(req.url).pathname.replace(/\.html$/, '').replace(/\/index$/, '/') || '/';
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(key, copy)); }
        return res;
      }).catch(() => caches.match(key).then((hit) => hit || caches.match('/')))
    );
    return;
  }

  // Assets (hashed JS/CSS, icons): cache first, update in background.
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
