// GERADO por tools/build-sw.mjs — não editar à mão.
// Estratégia: cache-first para todos os ficheiros da aplicação (funciona offline);
// uma nova versão é descarregada em segundo plano e ativada quando o utilizador aceita.
const VERSION = '26d96c7195';
const CACHE = 'tito-' + VERSION;
const ASSETS = [
 "./",
 "css/style.css",
 "css/v2.css",
 "css/v3.css",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-512.png",
 "icons/icon.svg",
 "index.html",
 "js/content/curriculo.js",
 "js/content/em/banco-animais-plantas.js",
 "js/content/em/banco-corpo-saude.js",
 "js/content/em/banco-familia-tempo.js",
 "js/content/em/banco-natureza-ambiente.js",
 "js/content/em/banco-portugal-materiais.js",
 "js/content/em/curiosidades.js",
 "js/content/em/explorar.js",
 "js/content/em/index.js",
 "js/content/em/laboratorio.js",
 "js/content/fichas/modelos.js",
 "js/content/fichas/textos-fichas.js",
 "js/content/palavras.js",
 "js/content/textos.js",
 "js/core/adaptive.js",
 "js/core/audio.js",
 "js/core/ocr.js",
 "js/core/rewards.js",
 "js/core/settings.js",
 "js/core/store.js",
 "js/gen/estudomeio.js",
 "js/gen/fichas.js",
 "js/gen/index.js",
 "js/gen/matematica.js",
 "js/gen/portugues.js",
 "js/gen/util.js",
 "js/main.js",
 "js/screens/aprender.js",
 "js/screens/conquistas.js",
 "js/screens/curiosidade.js",
 "js/screens/em-jogos.js",
 "js/screens/escola.js",
 "js/screens/explorar.js",
 "js/screens/home.js",
 "js/screens/jogos.js",
 "js/screens/laboratorio.js",
 "js/screens/missao.js",
 "js/screens/pais-escola.js",
 "js/screens/pais-extra.js",
 "js/screens/pais.js",
 "js/screens/perfis.js",
 "js/screens/praticar.js",
 "js/screens/print-ficha.js",
 "js/screens/rever.js",
 "js/screens/testes.js",
 "js/screens/tpc.js",
 "js/ui/dom.js",
 "js/ui/em-visuals.js",
 "js/ui/exam.js",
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
