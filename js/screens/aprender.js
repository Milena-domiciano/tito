import { h, svgEl } from '../ui/dom.js';
import { topBar } from './home.js';
import { DISCIPLINAS, TOPICOS, TOPICO, temasDe } from '../content/curriculo.js';
import { isEnabled, status, mastery, levelOf } from '../core/adaptive.js';
import { titoSays } from '../ui/mascot.js';
import { visualHTML } from '../ui/visuals.js';
import { speakBtn } from '../ui/renderers.js';
import { runSession } from '../ui/player.js';

export function aprenderScreen(root) {
  root.append(topBar('📚 Aprender'),
    titoSays('O que queres aprender hoje? Escolhe uma disciplina.'),
    h('div', { class: 'tiles-grid two' },
      Object.entries(DISCIPLINAS).map(([k, d]) => h('a', { class: `tile-big disc-${k}`, href: `#/aprender/${k}` }, h('span', { class: 't-emoji' }, d.emoji), h('b', {}, d.nome),
        h('small', {}, `${TOPICOS.filter(t => t.disc === k && isEnabled(t.id)).length} temas`)))));
}

export function topicCard(t, href) {
  const st = status(t.id), m = mastery(t.id);
  return h('a', { class: 'topic-card', href },
    h('span', { class: 'tc-emoji' }, t.emoji),
    h('span', { class: 'tc-body' }, h('b', {}, t.nome), h('small', { style: { color: st.color } }, `${st.label}${st.code !== 'novo' ? ` · nível ${levelOf(t.id)}` : ''}`),
      h('div', { class: 'progress tiny' }, h('div', { class: 'bar', style: { width: m + '%', background: st.color } }))),
    h('span', { class: 'tc-go' }, '➜'));
}

export function temaScreen(root, disc) {
  const d = DISCIPLINAS[disc];
  root.append(topBar(`${d.emoji} ${d.nome}`, '#/aprender'));
  for (const tema of temasDe(disc)) {
    const ts = TOPICOS.filter(t => t.disc === disc && t.tema === tema && isEnabled(t.id));
    if (!ts.length) continue;
    root.append(h('h2', { class: 'section-title' }, tema), h('div', { class: 'topic-list' }, ts.map(t => topicCard(t, `#/licao/${t.id}`))));
  }
}

export function licaoScreen(root, id) {
  const t = TOPICO[id];
  if (!t) { location.hash = '#/aprender'; return; }
  const texto = t.licao.join(' ').replace(/<[^>]+>/g, '');
  root.append(topBar(`${t.emoji} ${t.nome}`, `#/aprender/${t.disc}`),
    h('section', { class: 'lesson card' },
      titoSays('Vamos aprender juntos! Lê com calma, ou carrega em ouvir.', { speakBtn: speakBtn(texto, '🔊') }),
      t.licao.map(p => h('p', { class: 'lesson-p', html: p })),
      h('h3', {}, '👀 Exemplos'),
      h('div', { class: 'examples' }, t.exemplos.map(ex => typeof ex === 'string'
        ? h('div', { class: 'example', html: ex })
        : h('div', { class: 'example' }, svgEl(`<div>${visualHTML(ex.visual)}</div>`), h('p', { html: ex.text }))))),
    h('div', { class: 'row center gap wrap' },
      t.id === 'pt.escrita'
        ? h('button', { class: 'btn primary big', type: 'button', onclick: () => practice(root, t, 1) }, '📝 Vamos escrever!')
        : [h('button', { class: 'btn primary big', type: 'button', onclick: () => practice(root, t, 5) }, '✏️ Vamos praticar (5)'),
          h('a', { class: 'btn ghost', href: `#/praticar/${id}` }, '🔁 Treino mais longo')]),
    h('p', { class: 'muted small center' }, '📋 Aprendizagens Essenciais: ' + t.ae));
}

function practice(root, t, n) {
  const slots = Array.from({ length: n }, () => ({ topic: t.id }));
  runSession(root, { title: 'Praticar', slots, onFinish: () => { location.hash = `#/aprender/${t.disc}`; }, onExit: () => { location.hash = `#/licao/${t.id}`; } });
}
