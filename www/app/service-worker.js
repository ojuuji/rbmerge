// Remove the former web app's service worker and its precached app shell.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map(cacheName => caches.delete(cacheName)));

    const windowClients = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    await Promise.all(windowClients.map(client => client.navigate(client.url)));
  })());
});
