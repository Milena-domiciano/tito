// Arranque da aplicação, navegação e contagem do tempo de estudo.
import { load, getState, save, dayStats, update, profiles } from './core/store.js';
import { applySettings, APP_VERSION } from './core/settings.js';
import { h, clear } from './ui/dom.js';
import { homeScreen } from './screens/home.js';
import { aprenderScreen, licaoScreen, temaScreen } from './screens/aprender.js';
import { reverScreen } from './screens/rever.js';
import { conquistasScreen } from './screens/conquistas.js';
import { jogosScreen, jogoScreen } from './screens/jogos.js';
import { tpcScreen, tpcPlay } from './screens/tpc.js';
import { missaoScreen, missionSummary } from './screens/missao.js';
import { paisScreen } from './screens/pais.js';
import { praticarScreen } from './screens/praticar.js';
import { perfisScreen, mascoteScreen } from './screens/perfis.js';
import { explorarScreen } from './screens/explorar.js';
import { labScreen } from './screens/laboratorio.js';
import { curiosidadeScreen } from './screens/curiosidade.js';
import { testesScreen, fichaScreen, historicoScreen, proximoTesteScreen } from './screens/escola.js';

export { APP_VERSION, applySettings };

const ROUTES = [
  [/^$|^home$/, homeScreen],
  [/^perfis$/, perfisScreen],
  [/^mascote$/, mascoteScreen],
  [/^aprender$/, aprenderScreen],
  [/^aprender\/(pt|mat|em)$/, temaScreen],
  [/^licao\/(.+)$/, licaoScreen],
  [/^praticar\/(.+)$/, praticarScreen],
  [/^rever$/, reverScreen],
  [/^conquistas$/, conquistasScreen],
  [/^jogos(?:\/(pt|mat|em))?$/, jogosScreen],
  [/^jogo\/(.+)$/, jogoScreen],
  [/^tpc$/, tpcScreen],
  [/^tpc\/(.+)$/, tpcPlay],
  [/^missao$/, missaoScreen],
  [/^resumo$/, missionSummary],
  [/^explorar(?:\/(.+))?$/, explorarScreen],
  [/^laboratorio(?:\/(.+))?$/, labScreen],
  [/^curiosidade$/, curiosidadeScreen],
  [/^testes(?:\/(pt|mat|em))?$/, testesScreen],
  [/^ficha\/(.+)$/, fichaScreen],
  [/^historico$/, (root) => historicoScreen(root)],
  [/^proximo-teste$/, proximoTesteScreen],
  [/^pais(?:\/(.+))?$/, paisScreen],
];
// Ecrãs em que a criança está a estudar (contam para o tempo de estudo)
const ACTIVE = /^(licao|praticar|rever|jogo\/|tpc\/|missao|explorar\/|laboratorio\/|curiosidade|ficha\/)/;
const CHOSEN_KEY = 'tito-perfil-escolhido';

let currentRoute = '';
export const go = (r) => { location.hash = '#/' + r; };

function route() {
  const r = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  // Com várias crianças, pergunta-se quem vai estudar no início de cada utilização.
  if (r === 'perfis') { try { sessionStorage.setItem(CHOSEN_KEY, '1'); } catch { /* */ } }
  else if (!/^pais/.test(r)) {
    let chosen = false; try { chosen = !!sessionStorage.getItem(CHOSEN_KEY); } catch { /* */ }
    if (profiles().length > 1 && !chosen) return go('perfis');
    if (!getState().rewards.mascot && r !== 'mascote') return go('mascote');
  }
  currentRoute = r;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.modal-back').forEach(m => m.remove()); // fecha janelas abertas ao mudar de ecrã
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
  const disc = /em\.|explorar|laboratorio|curiosidade|jogo\/em-/.test(currentRoute) ? 'em' : null;
  if (disc) dayStats().emSecs = (dayStats().emSecs || 0) + 5;
  save();
}, 5000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(true); });
window.addEventListener('pagehide', () => save(true));

// ---------- Service worker (offline) ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !/[?&]nosw/.test(location.search)) {
  const showUpdate = (sw) => {
    if (!sw || document.querySelector('.update-bar')) return;
    const bar = h('div', { class: 'update-bar' }, 'Há uma nova versão da aplicação. O progresso mantém-se. ',
      h('button', { class: 'btn small primary', onclick: () => { save(true); sw.postMessage('skipWaiting'); } }, 'Atualizar agora'));
    document.body.append(bar);
  };
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    // Uma atualização já descarregada numa visita anterior fica «à espera»: mostrar logo o aviso.
    if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const nw = reg.installing;
      nw?.addEventListener('statechange', () => {
        if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
    // Procurar atualizações quando a aplicação volta a ficar visível (útil no iPhone, onde a app fica aberta em segundo plano).
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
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
