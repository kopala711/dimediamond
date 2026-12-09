// Lets phones install Dime. Diamond. from the website. Nothing is kept offline.
// Pages are always loaded fresh from the internet, so members get the newest
// version right after an update instead of a cached older one.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request, { cache: 'no-store' }).catch(() => fetch(event.request)));
  }
});
