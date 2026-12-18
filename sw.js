/* Service worker mínimo: permite instalar la app. No guarda datos del cliente; todo se pide en línea. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sin caché: la red responde siempre */ });
