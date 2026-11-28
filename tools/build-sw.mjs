// Gera sw.js com a lista de ficheiros a guardar para uso offline e uma versão
// calculada a partir do conteúdo (muda sempre que algum ficheiro muda → atualização automática).
// Uso: node tools/build-sw.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const INCLUDE = ['index.html', 'manifest.webmanifest', 'css', 'js', 'icons'];
const files = [];
const walk = (p) => {
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach(f => walk(join(p, f)));
  else files.push(p);
};
INCLUDE.forEach(f => walk(join(root, f)));
const rel = files.map(f => relative(root, f).split(sep).join('/')).sort();
const hash = createHash('sha256');
for (const f of rel) hash.update(f).update(readFileSync(join(root, f)));
const version = hash.digest('hex').slice(0, 10);
const assets = ['./', ...rel];

const sw = `// GERADO por tools/build-sw.mjs — não editar à mão.
// Estratégia: cache-first para todos os ficheiros da aplicação (funciona offline);
// uma nova versão é descarregada em segundo plano e ativada quando o utilizador aceita.
const VERSION = '${version}';
const CACHE = 'tito-' + VERSION;
const ASSETS = ${JSON.stringify(assets, null, 1)};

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
`;
writeFileSync(join(root, 'sw.js'), sw);
console.log(`sw.js gerado: versão ${version}, ${assets.length} ficheiros.`);
