// «Explorar o Mundo»: cenas interativas. Tocar num elemento → descobrir, ouvir, curiosidade e desafio.
import { h, clear, svgEl, modal } from '../ui/dom.js';
import { topBar } from './home.js';
import { AMBIENTES } from '../content/em/explorar.js';
import { getState, save } from '../core/store.js';
import { titoSays } from '../ui/mascot.js';
import { speakBtn } from '../ui/renderers.js';
import { speak, sfx } from '../core/audio.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { recordAttempt } from '../core/adaptive.js';
import { corpoSVG, ORGAOS, ptmapSVG, REGIOES } from '../ui/em-visuals.js';
import { shuffle, makeRng } from '../gen/util.js';
import { burst } from '../ui/player.js';

const explored = () => new Set(getState().rewards.explored || []);
const solvedKey = (id) => id + '#desafio';

export function explorarScreen(root, id) {
  if (id) return cena(root, id);
  const ex = explored();
  root.append(topBar('🌍 Explorar o Mundo'),
    titoSays('Escolhe um lugar para explorar. Toca em tudo o que vires: há segredos escondidos!'),
    h('div', { class: 'games-grid' }, AMBIENTES.map(a => {
      const n = a.itens.filter(i => ex.has(i.id)).length;
      return h('a', { class: 'game-card em env-' + a.cena, href: `#/explorar/${a.id}` }, h('span', { class: 'g-emoji' }, a.emoji), h('b', {}, a.nome),
        h('small', {}, n ? `Descobriste ${n} de ${a.itens.length}` : `${a.itens.length} coisas para descobrir`),
        h('div', { class: 'progress tiny' }, h('div', { class: 'bar', style: { width: `${(n / a.itens.length) * 100}%` } })));
    })));
}

function pos(amb, it) {
  if (it.orgao && ORGAOS[it.orgao]) return { x: (ORGAOS[it.orgao].x / 200) * 100, y: (ORGAOS[it.orgao].y / 392) * 100 };
  if (it.regiao && REGIOES[it.regiao]) return { x: (REGIOES[it.regiao].x / 300) * 100, y: (REGIOES[it.regiao].y / 280) * 100 };
  return { x: it.x ?? 50, y: it.y ?? 50 };
}

function cena(root, id) {
  const amb = AMBIENTES.find(a => a.id === id);
  if (!amb) { location.hash = '#/explorar'; return; }
  const s = getState();
  const count = h('span', { class: 'pill' });
  const updCount = () => { const ex = explored(); count.textContent = `🔍 ${amb.itens.filter(i => ex.has(i.id)).length}/${amb.itens.length}`; };
  const scene = h('div', { class: `scene scene-${amb.cena}` + (amb.id === 'corpo' ? ' tall' : ''), role: 'group', 'aria-label': amb.nome });
  if (amb.id === 'corpo') scene.append(svgEl(`<div class="scene-bg">${corpoSVG({})}</div>`));
  if (amb.id === 'portugal') scene.append(svgEl(`<div class="scene-bg">${ptmapSVG({ labels: true })}</div>`));
  const draw = () => {
    scene.querySelectorAll('.hotspot').forEach(n => n.remove());
    const ex = explored();
    for (const it of amb.itens) {
      const p = pos(amb, it);
      const special = amb.id === 'corpo' || amb.id === 'portugal';
      const b = h('button', { type: 'button', class: 'hotspot' + (ex.has(it.id) ? ' seen' : '') + (special ? ' dot' : '') + (ex.has(solvedKey(it.id)) ? ' solved' : ''),
        style: { left: p.x + '%', top: p.y + '%' }, 'aria-label': ex.has(it.id) ? it.nome : 'Descobrir', onclick: () => abrir(it) },
        special ? (ex.has(it.id) ? '✔' : '?') : it.emoji, ex.has(it.id) && !special ? h('small', {}, it.nome) : null);
      scene.append(b);
    }
    updCount();
  };
  function abrir(it) {
    sfx('tap');
    const ex = s.rewards.explored || (s.rewards.explored = []);
    const novo = !ex.includes(it.id);
    if (novo) { ex.push(it.id); addStars(1); }
    save(); draw();
    speak(`${it.nome}. ${it.info}`, { auto: true });
    const rng = makeRng(it.id.length * 97 + it.nome.length);
    const d = it.desafio;
    const order = shuffle(rng, d.opcoes.map((_, i) => i));
    const fb = h('div', { class: 'feedback' });
    const solved = ex.includes(solvedKey(it.id));
    const choices = h('div', { class: 'choices' }, order.map(i => h('button', { type: 'button', class: 'choice', onclick: (ev) => {
      const ok = i === d.correta;
      if (!ok) { sfx('retry'); ev.target.classList.add('tried'); ev.target.disabled = true; clear(fb).append(titoSays('Quase! Volta a ler a informação e tenta outra vez.', { mood: 'pensar', size: 60 })); return; }
      sfx('ok');
      choices.querySelectorAll('button').forEach((b, k) => { b.disabled = true; if (order[k] === d.correta) b.classList.add('correct'); });
      if (!ex.includes(solvedKey(it.id))) { ex.push(solvedKey(it.id)); addStars(2); if (amb.tema) recordAttempt(amb.tema, !choices.querySelector('.tried'), 'explorar:' + it.id); }
      const novas = checkMedals(); save(); draw();
      clear(fb).append(titoSays(`${d.explicacao} <span class="earned">+2 ⭐</span>`, { mood: 'festa', size: 60 }), novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)));
      if (amb.itens.every(x => ex.includes(x.id))) burst(scene, 24);
    } }, d.opcoes[i])));
    const m = modal(h('div', { class: 'discover' },
      h('div', { class: 'row between' }, h('span', { class: 'disc-emoji' }, it.emoji), h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Fechar', onclick: () => m.close() }, '✕')),
      h('h2', {}, it.nome, novo ? h('span', { class: 'earned' }, ' +1 ⭐') : ''),
      h('p', { class: 'lead' }, it.info), speakBtn(`${it.nome}. ${it.info}`, '🔊 Ouvir'),
      h('p', { class: 'curio-line' }, '💡 ', h('i', {}, it.curiosidade)),
      h('div', { class: 'desafio' }, h('p', { class: 'prompt' }, '🎯 Desafio: ' + d.pergunta), solved ? h('p', { class: 'pill ok' }, '✔ Já resolveste este desafio! Podes responder outra vez.') : '', choices, fb),
      it.estatuto ? h('p', { class: 'muted tiny' }, it.estatuto === 'AE' ? '📋 Matéria do 2.º ano' : it.estatuto === 'revisao' ? '📋 Revisão do 1.º ano' : '✨ Curiosidade extra') : ''),
    { cls: 'sheet', onClose: () => window.speechSynthesis?.cancel() });
  }
  root.append(h('header', { class: 'topbar' }, h('a', { class: 'icon-btn', href: '#/explorar', 'aria-label': 'Voltar' }, '←'), h('h1', {}, `${amb.emoji} ${amb.nome}`), count),
    titoSays(amb.intro, { speakBtn: speakBtn(amb.intro, '🔊') }), scene,
    h('p', { class: 'muted small center' }, 'Toca nos pontos para descobrir. Os que já viste ficam marcados.'));
  draw();
}
