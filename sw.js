
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('mealmate-v1').then((cache) => cache.addAll(['/','/favicon.svg','/manifest.webmanifest']))
  );
});
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});
