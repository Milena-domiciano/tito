// Trabalhos de casa: fichas interativas criadas pelo adulto (ou TPC diário automático) e impressão com soluções.
import { h, clear } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, today } from '../core/store.js';
import { generate, answerText } from '../gen/index.js';
import { levelOf, recentKeys, pickTopics } from '../core/adaptive.js';
import { TOPICO } from '../content/curriculo.js';
import { runSession } from '../ui/player.js';
import { titoSays } from '../ui/mascot.js';
import { visualHTML } from '../ui/visuals.js';
import { esc } from '../ui/dom.js';

export const SEG_POR_EXERCICIO = 45; // estimativa média para calcular a duração

/** Cria uma ficha (exercícios gerados no momento, para que a versão impressa coincida). */
export function createHW({ title, topics, count, level = 'auto', daily = false, includeWriting = false, mode = 'aprendizagem', opts = {}, disc = null }) {
  const items = [];
  const used = new Set();
  for (let i = 0; i < count; i++) {
    const topic = topics[i % topics.length];
    const lvl = level === 'auto' ? levelOf(topic) : Number(level);
    const avoid = new Set([...recentKeys(topic), ...used]);
    const e = generate(topic, lvl, { avoid, opts: topic.startsWith('em.') ? opts : undefined });
    if (used.has(e.key)) continue; // não repetir perguntas na mesma ficha
    used.add(e.key);
    items.push(e);
  }
  if (includeWriting) items.push(generate('pt.escrita', 1));
  const hw = { id: 'hw' + Date.now(), created: Date.now(), title, topics, count: items.length, level, daily, mode, disc, items, done: false, results: null, score: null, date: today() };
  getState().hw.unshift(hw);
  if (getState().hw.length > 60) getState().hw.length = 60;
  save(true);
  return hw;
}

export function dailyHW() {
  const s = getState();
  const existing = s.hw.find(x => x.daily && x.date === today());
  if (existing) return existing;
  const pt = pickTopics('pt', 3), mat = pickTopics('mat', 3);
  return createHW({ title: `TPC diário (${new Date().toLocaleDateString('pt-PT')})`, topics: [...new Set([...pt, ...mat])], count: 6, daily: true });
}

export function tpcScreen(root) {
  const s = getState();
  const pend = s.hw.filter(x => !x.done);
  const feitos = s.hw.filter(x => x.done).slice(0, 8);
  root.append(topBar('✏️ Trabalhos de Casa'),
    pend.length ? titoSays(`Tens ${pend.length} ${pend.length === 1 ? 'ficha' : 'fichas'} para fazer. Vamos a isso!`) : titoSays('Não tens fichas por fazer. Queres fazer o TPC diário? São 6 exercícios de Português e Matemática.'),
    h('div', { class: 'topic-list' }, pend.map(hw => hwCard(hw))),
    h('div', { class: 'row center gap wrap' },
      h('button', { class: 'btn primary big', type: 'button', onclick: () => { const hw = dailyHW(); location.hash = `#/tpc/${hw.id}`; } }, '📅 TPC diário'),
      h('a', { class: 'btn ghost', href: '#/pais/tpc' }, '👩‍🏫 Criar ficha (adulto)')),
    feitos.length ? [h('h2', { class: 'section-title' }, 'Já feitos'), h('div', { class: 'topic-list' }, feitos.map(hw => hwCard(hw)))] : '');
}
function hwCard(hw) {
  return h('a', { class: 'topic-card', href: hw.done ? '#/tpc' : `#/tpc/${hw.id}` },
    h('span', { class: 'tc-emoji' }, hw.done ? '✅' : hw.mode === 'avaliacao' ? '📝' : hw.daily ? '📅' : '📄'),
    h('span', { class: 'tc-body' }, h('b', {}, hw.title), h('small', {}, `${hw.count} exercícios · ~${Math.ceil(hw.count * SEG_POR_EXERCICIO / 60)} min${hw.done ? ` · ${hw.score}% à primeira` : ''}`)),
    h('span', { class: 'tc-go' }, hw.done ? '' : '➜'));
}

export function tpcPlay(root, id) {
  const hw = getState().hw.find(x => x.id === id);
  if (!hw) { location.hash = '#/tpc'; return; }
  runSession(root, {
    title: (hw.mode === 'avaliacao' ? '📝 ' : '✏️ ') + hw.title,
    mode: hw.mode || 'aprendizagem',
    slots: hw.items.map(e => ({ topic: e.topic, exercise: JSON.parse(JSON.stringify(e)) })),
    onFinish: (sum) => {
      const graded = sum.results.filter(r => r.ok !== null);
      hw.done = true; hw.doneAt = Date.now();
      hw.results = sum.results.map(r => ({ topic: r.topic, prompt: r.prompt, ok: r.ok, attempts: r.attempts, sub: r.sub }));
      hw.score = graded.length ? Math.round(graded.filter(r => r.ok).length / graded.length * 100) : null;
      hw.secs = sum.secs;
      save(true);
      location.hash = '#/tpc';
    },
    onExit: () => { location.hash = '#/tpc'; },
    finishTitle: hw.mode === 'avaliacao' ? 'Ficha de avaliação terminada! 🎉' : 'TPC terminado! 🎉',
  });
}

// ---------- Impressão ----------
export function printableExercise(e, n) {
  let body = '';
  switch (e.type) {
    case 'choice': body = `<ol type="A" class="p-opts">${e.options.map(o => `<li>☐ ${esc(o)}</li>`).join('')}</ol>`; break;
    case 'input': case 'dictation': body = e.type === 'dictation' ? '<p class="p-line">(o adulto dita) ________________________________</p>' : '<p class="p-line">Resposta: ____________________</p>'; break;
    case 'order': body = `<p>Numera pela ordem certa:</p><ul class="p-opts">${[...e.items].sort(() => Math.random() - 0.5).map(o => `<li>☐ ${esc(o)}</li>`).join('')}</ul>`; break;
    case 'match': { const r = [...e.pairs.map(p => p[1])].sort(); body = `<table class="p-match">${e.pairs.map((p, i) => `<tr><td>${esc(p[0])} •</td><td style="width:30%"></td><td>• ${esc(r[i])}</td></tr>`).join('')}</table>`; break; }
    case 'tap': body = `<p class="p-sent">${e.tokens.map(esc).join(' ')}</p><p class="p-line">Sublinha a(s) resposta(s).</p>`; break;
    case 'sort': body = `<p>${e.items.map(i => esc(i.text)).join(' · ')}</p><table class="p-match"><tr>${e.categories.map(c => `<th>${esc(c)}</th>`).join('')}</tr><tr>${e.categories.map(() => '<td style="height:3em"></td>').join('')}</tr></table>`; break;
    case 'split': body = `<p class="p-sent big">${esc(e.word)}</p><p class="p-line">Divide em sílabas: ____________________</p>`; break;
    case 'clockset': body = `<div class="p-vis">${visualHTML({ kind: 'clock', h: 12, m: 0 })}</div><p>Desenha os ponteiros.</p>`; break;
    case 'coins': body = '<p class="p-line">Desenha ou escreve as moedas que usarias: ____________________</p>'; break;
    case 'symmetry': body = '<p>Completa a figura no papel quadriculado.</p>'; break;
    case 'freewrite': body = '<div class="p-lines">' + '<p class="p-line">______________________________________________</p>'.repeat(6) + '</div>'; break;
  }
  const passage = e.passage ? `<div class="p-passage"><b>${esc(e.passage.titulo)}</b>${e.passage.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : '';
  const pr = e.type === 'split' ? 'Divide a palavra em sílabas.' : e.type === 'tap' ? e.prompt.replace(/^Toca em/, 'Sublinha').replace(/Toca na/, 'Sublinha a') : e.type === 'clockset' ? e.prompt.replace('Acerta o relógio', 'Desenha os ponteiros') : e.type === 'coins' ? e.prompt.replace('Junta moedas', 'Escreve que moedas usarias') : e.prompt;
  return `<div class="p-ex"><p class="p-q"><b>${n}.</b> ${esc(pr)}</p>${passage}${e.visual && e.type !== 'clockset' ? `<div class="p-vis">${visualHTML(e.visual)}</div>` : ''}${body}</div>`;
}
/** Imprime a ficha (sem soluções) ou só as soluções — documentos separados. */
export function printHW(hw, { solutions = false, only = 'ficha' } = {}) {
  if (only === 'solucoes') return printDoc(`<div class="print-sheet"><header class="p-head"><h1>Soluções — ${esc(hw.title)}</h1><p>Documento para o adulto.</p></header>
    <ol class="p-sol-list">${hw.items.map((e) => `<li><p><b>${esc(e.prompt)}</b></p><p>✔ ${esc(answerText(e))}</p>${e.explain ? `<p class="p-expl">${esc(String(e.explain).replace(/<[^>]+>/g, ''))}</p>` : ''}</li>`).join('')}</ol></div>`);
  const seen = new Set();
  const items = hw.items.map((e) => { if (e.passage && seen.has(e.passage.id)) return { ...e, passage: null }; if (e.passage) seen.add(e.passage.id); return e; });
  const sol = hw.items.map((e, i) => `<li><b>${i + 1}.</b> ${esc(answerText(e))}</li>`).join('');
  printDoc(`<div class="print-sheet">
    <header class="p-head"><h1>${esc(hw.title)}</h1><p>Nome: ______________________ Data: ____/____/______</p>${hw.mode === 'avaliacao' ? '<p><b>Ficha de avaliação</b></p>' : ''}</header>
    ${items.map((e, i) => printableExercise(e, i + 1)).join('')}
    ${solutions ? `<section class="p-sol"><h2>Soluções (para o adulto)</h2><ol class="p-sol-list">${sol}</ol></section>` : ''}
  </div>`);
}
export function printDoc(html) {
  const div = document.createElement('div');
  div.id = 'print-area'; div.innerHTML = html;
  document.body.append(div);
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); div.remove(); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => { window.print(); setTimeout(() => { if (document.body.classList.contains('printing')) done(); }, 1500); }, 150);
}
