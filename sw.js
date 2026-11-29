// Groepix: maakt de site installeerbaar. Alles komt altijd vers van het netwerk (geen cache), zodat de puzzel van vandaag klopt.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
