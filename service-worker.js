if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/service-worker.js')
    .then(() => {
      console.log('Service Worker registrado com sucesso');
    })
    .catch(error => {
      console.error('Erro ao registrar o Service Worker:', error);
    });
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('og-smart-v1').then(cache => {
      return cache.addAll([
        '/',
        '/index.html',
        '/style.css',
        '/script.js'
      ]);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
