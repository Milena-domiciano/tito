// «Sabias que…?»: uma curiosidade por dia (diferente para cada criança), com pergunta, explicação extra e fonte.
import { h, clear } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, today, activeProfile } from '../core/store.js';
import { CURIOSIDADES } from '../content/em/curiosidades.js';
import { titoSays } from '../ui/mascot.js';
import { speakBtn } from '../ui/renderers.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { sfx } from '../core/audio.js';
import { shuffle, makeRng } from '../gen/util.js';
import { TOPICO } from '../content/curriculo.js';

function hash(str) { let x = 2166136261; for (const c of str) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619) >>> 0; } return x; }
const vistas = () => new Set((getState().rewards.curiosities || []).map(k => k.split('@')[0]));

/** Curiosidade do dia: escolha determinística por dia e por criança, evitando as já vistas. */
export function curiosidadeDoDia() {
  const seen = vistas();
  const hojeKey = (getState().rewards.curiosities || []).find(k => k.endsWith('@' + today()));
  if (hojeKey) return CURIOSIDADES.find(c => c.id === hojeKey.split('@')[0]) || CURIOSIDADES[0];
  const start = hash(today() + (activeProfile()?.id || '')) % CURIOSIDADES.length;
  for (let k = 0; k < CURIOSIDADES.length; k++) {
    const c = CURIOSIDADES[(start + k) % CURIOSIDADES.length];
    if (!seen.has(c.id)) return c;
  }
  return CURIOSIDADES[start];
}

export function curiosidadeScreen(root, id) {
  const c = (id && CURIOSIDADES.find(x => x.id === id)) || curiosidadeDoDia();
  const s = getState();
  const rng = makeRng(hash(c.id));
  const order = shuffle(rng, c.opcoes.map((_, i) => i));
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  let answered = false;
  const choices = h('div', { class: 'choices' }, order.map(i => h('button', { type: 'button', class: 'choice', onclick: (ev) => {
    if (answered) return;
    answered = true;
    const ok = i === c.correta;
    sfx(ok ? 'ok' : 'retry');
    choices.querySelectorAll('button').forEach((b, k) => { b.disabled = true; if (order[k] === c.correta) b.classList.add('correct'); });
    if (!ok) ev.target.classList.add('tried');
    const key = c.id + '@' + today();
    if (!(s.rewards.curiosities || []).includes(key)) { s.rewards.curiosities = [...(s.rewards.curiosities || []), key]; addStars(ok ? 2 : 1); }
    const novas = checkMedals(); save(true);
    clear(fb).append(titoSays(ok ? 'Isso mesmo! Agora sabes uma coisa que muitos adultos não sabem! 🤓' : `A resposta é «${c.opcoes[c.correta]}». Agora já sabes!`, { mood: ok ? 'festa' : 'calmo' }),
      novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)));
  } }, c.opcoes[i])));
  const mais = h('details', { class: 'mais' }, h('summary', {}, '🔍 Quero saber mais'), h('p', {}, c.mais), speakBtn(c.mais, '🔊 Ouvir'),
    h('p', { class: 'muted small' }, '📚 Fonte: ' + c.ref));
  const vistasLista = CURIOSIDADES.filter(x => vistas().has(x.id) && x.id !== c.id);
  root.append(topBar('💡 Sabias que…?'),
    h('section', { class: 'ex-card curio em' },
      h('div', { class: 'row between' }, h('span', { class: 'tag ' + (c.estatuto === 'curricular' ? 'ae' : 'ext') }, c.estatuto === 'curricular' ? 'Matéria do 2.º ano' : 'Curiosidade extra'),
        TOPICO[c.tema] ? h('small', { class: 'muted' }, `${TOPICO[c.tema].emoji} ${TOPICO[c.tema].nome}`) : ''),
      h('div', { class: 'curio-emoji' }, c.emoji),
      h('h2', { class: 'center' }, c.titulo),
      h('p', { class: 'lead center' }, c.texto),
      h('div', { class: 'row center' }, speakBtn(`${c.titulo}. ${c.texto}`, '🔊 Ouvir')),
      h('p', { class: 'prompt' }, '🤔 ' + c.pergunta), choices, fb, mais),
    vistasLista.length ? h('section', { class: 'card' }, h('h3', {}, 'As curiosidades que já descobriste'),
      h('div', { class: 'chips-list' }, vistasLista.slice(-30).reverse().map(x => h('a', { class: 'chip', href: '#/curiosidade', onclick: (ev) => { ev.preventDefault(); clear(root); curiosidadeScreen(root, x.id); window.scrollTo(0, 0); } }, `${x.emoji} ${x.titulo}`)))) : '');
}
