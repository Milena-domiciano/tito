// Arranque da aplicação, navegação e contagem do tempo de estudo.
import { load, getState, save, dayStats, update } from './core/store.js';
import { setCustom } from './gen/index.js';
import { h, clear, toast } from './ui/dom.js';
import { homeScreen } from './screens/home.js';
import { aprenderScreen, licaoScreen, temaScreen } from './screens/aprender.js';
import { reverScreen } from './screens/rever.js';
import { conquistasScreen } from './screens/conquistas.js';
import { jogosScreen, jogoScreen } from './screens/jogos.js';
import { tpcScreen, tpcPlay } from './screens/tpc.js';
import { missaoScreen, missionSummary } from './screens/missao.js';
import { paisScreen } from './screens/pais.js';
import { praticarScreen } from './screens/praticar.js';

export const APP_VERSION = '1.0.0';

const ROUTES = [
  [/^$|^home$/, homeScreen],
  [/^aprender$/, aprenderScreen],
  [/^aprender\/(pt|mat)$/, temaScreen],
  [/^licao\/(.+)$/, licaoScreen],
  [/^praticar\/(.+)$/, praticarScreen],
  [/^rever$/, reverScreen],
  [/^conquistas$/, conquistasScreen],
  [/^jogos$/, jogosScreen],
  [/^jogo\/(.+)$/, jogoScreen],
  [/^tpc$/, tpcScreen],
  [/^tpc\/(.+)$/, tpcPlay],
  [/^missao$/, missaoScreen],
  [/^resumo$/, missionSummary],
  [/^pais(?:\/(.+))?$/, paisScreen],
];
// Ecrãs em que a criança está a estudar (contam para o tempo de estudo)
const ACTIVE = /^(licao|praticar|rever|jogo|tpc\/|missao)/;

let currentRoute = '';
export const go = (r) => { location.hash = '#/' + r; };

function route() {
  const r = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  currentRoute = r;
  window.speechSynthesis?.cancel();
  const root = document.getElementById('app');
  clear(root);
  root.className = 'screen';
  for (const [re, fn] of ROUTES) {
    const m = r.match(re);
    if (m) {
      try { fn(root, ...m.slice(1)); } catch (e) { console.error(e); root.append(h('div', { class: 'card' }, h('p', {}, 'Ups! Algo correu mal neste ecrã.'), h('a', { class: 'btn', href: '#/' }, 'Voltar ao início'))); }
      root.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      return;
    }
  }
  go('');
}

// ---------- Tempo de estudo (apenas tempo ativo) ----------
let lastInteraction = Date.now();
['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { lastInteraction = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== 'visible' || !ACTIVE.test(currentRoute)) return;
  if (Date.now() - lastInteraction > 90_000) return; // inativo
  dayStats().secs += 5;
  save();
}, 5000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(true); });
window.addEventListener('pagehide', () => save(true));

function applySettings() {
  const s = getState().settings;
  document.documentElement.classList.toggle('no-anim', !s.animations);
  document.documentElement.classList.toggle('big-text', !!s.bigText);
  setCustom(getState().custom);
}
export { applySettings };

// ---------- Service worker (offline) ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !/[?&]nosw/.test(location.search)) {
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) {
          const bar = h('div', { class: 'update-bar' }, 'Há uma nova versão da aplicação. ',
            h('button', { class: 'btn small primary', onclick: () => { nw.postMessage('skipWaiting'); } }, 'Atualizar agora'));
          document.body.append(bar);
        }
      });
    });
  }).catch(e => console.warn('SW', e));
  let reloaded = false;
  const hadController = !!navigator.serviceWorker.controller; // na 1.ª instalação não é preciso recarregar
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
}

load();
applySettings();
window.addEventListener('hashchange', route);
route();
window.__tito = { getState, update, APP_VERSION };
