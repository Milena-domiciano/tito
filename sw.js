// GERADO por tools/build-sw.mjs — não editar à mão.
// Estratégia: cache-first para todos os ficheiros da aplicação (funciona offline);
// uma nova versão é descarregada em segundo plano e ativada quando o utilizador aceita.
const VERSION = 'ad6d2fcb54';
const CACHE = 'tito-' + VERSION;
const ASSETS = [
 "./",
 "css/style.css",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "icons/icon.svg",
 "index.html",
 "js/content/curriculo.js",
 "js/content/palavras.js",
 "js/content/textos.js",
 "js/core/adaptive.js",
 "js/core/audio.js",
 "js/core/rewards.js",
 "js/core/store.js",
 "js/gen/index.js",
 "js/gen/matematica.js",
 "js/gen/portugues.js",
 "js/gen/util.js",
 "js/main.js",
 "js/screens/aprender.js",
 "js/screens/conquistas.js",
 "js/screens/home.js",
 "js/screens/jogos.js",
 "js/screens/missao.js",
 "js/screens/pais.js",
 "js/screens/praticar.js",
 "js/screens/rever.js",
 "js/screens/tpc.js",
 "js/ui/dom.js",
 "js/ui/mascot.js",
 "js/ui/player.js",
 "js/ui/renderers.js",
 "js/ui/visuals.js",
 "manifest.webmanifest"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('tito-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
