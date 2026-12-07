/* الحسابات المتعددة - مجلس الوكلاء — Service Worker */
const CACHE_NAME = 'agents-council-v28'; // v2.21: إصلاح اتجاه النص ثنائي الاتجاه (v2.20: إشعارات FCM الفورية — عامل خدمة FCM مستقل يُسجَّل من التطبيق، لا من هنا)
const CORE = ['./', './index.html', './app.js', './tailwind.css', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  // Bridge API and cross-origin requests: always network.
  if (url.origin !== self.location.origin) return;
  if (e.request.method !== 'GET') return;
  // Network-first shell: updates land immediately; precache is the offline fallback.
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
  );
});
