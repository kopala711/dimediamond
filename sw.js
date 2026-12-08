// Lets phones install Dime. Diamond. from the website. It always loads the
// newest version from the internet (nothing is kept offline), so updates
// show up right away.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
