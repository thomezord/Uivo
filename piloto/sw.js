// O jogo mudou para aviladorme.com.br: este arquivo só apaga a cópia antiga guardada no aparelho.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^(uivo|vila)-/.test(x)).map(x => caches.delete(x)))).then(() => self.registration.unregister())));
