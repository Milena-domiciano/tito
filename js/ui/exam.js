// Realização de uma ficha em «modo de avaliação»: todas as perguntas numa página, como na escola.
// Sem pistas nem correção durante a ficha; pode deixar perguntas por responder e voltar a elas;
// revisão antes de entregar; temporizador opcional e sem pressão; correção e explicações no fim.
import { h, clear, svgEl, confirmBox } from './dom.js';
import { renderExercise, passageEl, visualEl, speakBtn } from './renderers.js';
import { titoSays, titoSVG } from './mascot.js';
import { corrigir } from '../gen/fichas.js';
import { answerText } from '../gen/index.js';
import { recordAttempt } from '../core/adaptive.js';
import { getState, save, today } from '../core/store.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { sfx } from '../core/audio.js';
import { euros } from '../gen/util.js';
import { TOPICO } from '../content/curriculo.js';
import { mencao } from '../content/fichas/modelos.js';
import { semElogio } from './player.js';

/** Texto legível da resposta da criança. */
export function respostaTexto(e, r) {
  if (r == null || (Array.isArray(r) && !r.length) || r === '') return '— (por responder)';
  try {
    switch (e.type) {
      case 'choice': return e.options[r] ?? '—';
      case 'input': case 'dictation': case 'freewrite': return String(r);
      case 'order': return r.join(' → ');
      case 'match': return e.pairs.map((p, i) => `${p[0]} – ${r[i] ?? '?'}`).join('; ');
      case 'sort': return e.items.map((it, i) => `${it.text}: ${r[i] == null ? '?' : e.categories[r[i]]}`).join('; ');
      case 'tap': return r.map(i => e.tokens[i]).join(', ');
      case 'split': { let w = e.word, off = 0; for (const c of [...r].sort((a, b) => a - b)) { w = w.slice(0, c + off) + '-' + w.slice(c + off); off++; } return w; }
      case 'clockset': return `${r.h}:${String(r.m).padStart(2, '0')}`;
      case 'coins': return `${euros(r.reduce((a, b) => a + b, 0))} (${r.length} moedas/notas)`;
      case 'symmetry': return `${r.length} quadrados pintados`;
      default: return String(r);
    }
  } catch { return String(r); }
}

/**
 * @param root
 * @param ficha  ficha construída por buildFicha
 * @param {{nome:string, data:string, timer:boolean, onDone:Function, onExit:Function}} o
 */
export function runExam(root, ficha, o = {}) {
  clear(root);
  const start = Date.now();
  const widgets = {}; // n -> widget
  const touched = new Set();
  const cards = {};
  const prog = h('span', { class: 'pill' });
  const tempo = h('span', { class: 'pill timer' });
  let timerId = null;
  const answered = (n) => {
    const w = widgets[n];
    if (w.isEmpty) return !w.isEmpty();
    return touched.has(n);
  };
  const upd = () => {
    const tot = Object.keys(widgets).length; const a = Object.keys(widgets).filter(n => answered(n)).length;
    prog.textContent = `✏️ ${a}/${tot}`;
    for (const n of Object.keys(cards)) cards[n].classList.toggle('feito', answered(n));
  };
  if (o.timer) {
    const tick = () => {
      const m = Math.floor((Date.now() - start) / 60000), s = Math.floor(((Date.now() - start) / 1000) % 60);
      tempo.textContent = `⏱️ ${m}:${String(s).padStart(2, '0')} de ~${ficha.duracao} min`;
      tempo.classList.toggle('passou', m >= ficha.duracao);
    };
    tick(); timerId = setInterval(tick, 1000);
  }
  const sair = async () => {
    if (!(await confirmBox('Queres sair da ficha? As respostas desta tentativa não ficam guardadas.', 'Sair'))) return;
    clearInterval(timerId); o.onExit?.();
  };
  root.append(h('div', { class: 'ex-head exam-head' },
    h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Sair', onclick: sair }, '✕'),
    h('b', {}, `📝 ${ficha.disciplina}`), prog, o.timer ? tempo : '',
    h('button', { class: 'btn small primary', type: 'button', onclick: () => rever() }, 'Rever e entregar')));
  root.append(cabecalho(ficha, o),
    h('div', { class: 'card instr' }, h('b', {}, 'Instruções: '), 'Lê com atenção cada pergunta. Podes responder pela ordem que quiseres e deixar uma pergunta para o fim. Quando terminares, carrega em «Rever e entregar». ',
      o.timer ? `O tempo indicativo é de cerca de ${ficha.duracao} minutos, mas não há pressa.` : ''));
  ficha.grupos.forEach((g, gi) => {
    const sec = h('section', { class: 'exam-group' }, h('h2', {}, `Grupo ${romano(gi + 1)} — ${g.titulo}`, h('small', { class: 'muted' }, ` (${g.cot}%)`)));
    if (g.texto) sec.append(passageEl({ id: g.texto.id, titulo: g.texto.titulo, emoji: g.texto.emoji, paragrafos: g.texto.paragrafos }, { open: true }));
    for (const it of g.itens) {
      const e = it.e;
      const api = { exam: true, submit: () => {}, check: () => {}, changed: () => { touched.add(String(it.n)); upd(); } };
      const w = renderExercise(e, api);
      widgets[it.n] = w;
      const card = h('div', { class: 'exam-q', id: 'q' + it.n },
        h('div', { class: 'q-head' }, h('b', { class: 'q-num' }, `${it.n}.`), h('span', { class: 'q-txt' }, e.prompt), h('span', { class: 'q-cot' }, `${it.cot}%`), e.type !== 'dictation' ? speakBtn(e.prompt.replace(/___/g, '...'), '🔊') : null),
        e.manual ? h('p', { class: 'muted small' }, '✍️ Resposta escrita: um adulto vai corrigir.') : '',
        visualEl(e.visual), w.el);
      card.addEventListener('pointerup', () => { touched.add(String(it.n)); setTimeout(upd, 30); });
      card.addEventListener('input', () => { touched.add(String(it.n)); upd(); });
      cards[it.n] = card;
      sec.append(card);
    }
    root.append(sec);
  });
  root.append(h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: () => rever() }, '✔ Rever e entregar')));
  upd();

  function rever() {
    upd();
    const ns = Object.keys(widgets).map(Number);
    const falta = ns.filter(n => !answered(n));
    const box = h('div', { class: 'card review' }, h('h2', {}, '🔎 Rever as respostas'),
      h('p', {}, falta.length ? `Tens ${falta.length} ${falta.length === 1 ? 'pergunta' : 'perguntas'} por responder. Toca num número para ires até lá.` : 'Respondeste a todas as perguntas! Podes rever ou entregar.'),
      h('div', { class: 'q-grid' }, ns.map(n => h('button', { type: 'button', class: 'q-dot' + (answered(n) ? ' ok' : ''), onclick: () => { m.remove(); cards[n].scrollIntoView({ behavior: 'smooth', block: 'center' }); cards[n].classList.add('flash'); setTimeout(() => cards[n].classList.remove('flash'), 1200); } }, n))),
      h('div', { class: 'row center gap wrap' },
        h('button', { class: 'btn ghost', type: 'button', onclick: () => m.remove() }, '↩ Continuar a responder'),
        h('button', { class: 'btn primary big', type: 'button', onclick: async () => {
          if (falta.length && !(await confirmBox(`Ainda há ${falta.length} por responder. Queres entregar mesmo assim?`, 'Entregar'))) return;
          m.remove(); entregar();
        } }, '📤 Entregar a ficha')));
    const m = h('div', { class: 'modal-back' }, h('div', { class: 'modal' }, box));
    document.body.append(m);
  }

  function entregar() {
    clearInterval(timerId);
    const respostas = {};
    for (const [n, w] of Object.entries(widgets)) {
      const r = (w.isEmpty ? !w.isEmpty() : touched.has(n)) ? w.getResponse?.() : null;
      respostas[n] = r;
    }
    const res = corrigir(ficha, respostas);
    // aprendizagem adaptativa: cada pergunta corrigida automaticamente conta
    for (const x of res.itens) if (!['pendente', 'vazia'].includes(x.estado)) recordAttempt(x.topic, x.estado === 'certa', x.key, { sub: x.sub });
    const s = getState();
    const rec = {
      id: 'av' + Date.now(), fichaId: ficha.id, base: ficha.id.replace(/~v\d+$/, ''), disc: ficha.disc, momento: ficha.momento, momentoNome: ficha.momentoNome,
      periodo: ficha.periodo, variante: ficha.variante, modo: 'avaliacao', data: today(), t: Date.now(), secs: Math.round((Date.now() - start) / 1000),
      nome: o.nome || '', pct: res.pct, pts: res.pts, pendentes: res.pendentes, certas: res.certas, parciais: res.parciais, erradas: res.erradas, vazias: res.vazias,
      itens: res.itens.map(x => ({ ...x, resposta: respostaTexto(findItem(ficha, x.n).e, respostas[x.n]) })),
      manual: {}, spec: ficha.spec,
    };
    s.avaliacoes = [rec, ...(s.avaliacoes || [])].slice(0, 300);
    addStars(5 + res.certas);
    checkMedals(); save(true); sfx('win');
    o.onDone?.(rec, ficha, respostas);
  }
}

export function findItem(ficha, n) { for (const g of ficha.grupos) for (const it of g.itens) if (it.n === n) return it; return null; }
const romano = (n) => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'][n - 1] || n;
export { romano };

export function cabecalho(ficha, o = {}) {
  return h('section', { class: 'card ficha-cab' },
    h('div', { class: 'row between wrap' }, h('b', {}, `Ficha de avaliação de ${ficha.disciplina}`), h('span', { class: 'tag ae' }, ficha.momentoNome)),
    h('div', { class: 'cab-grid' },
      h('span', {}, h('small', {}, 'Nome'), h('b', {}, o.nome || '—')),
      h('span', {}, h('small', {}, 'Data'), h('b', {}, new Date().toLocaleDateString('pt-PT'))),
      h('span', {}, h('small', {}, 'Ano'), h('b', {}, '2.º ano')),
      h('span', {}, h('small', {}, 'Período'), h('b', {}, `${ficha.periodo}.º período`)),
      h('span', {}, h('small', {}, 'Duração indicativa'), h('b', {}, `${ficha.duracao} min`)),
      h('span', {}, h('small', {}, 'Cotação total'), h('b', {}, '100%'))));
}

/** Relatório de correção (no ecrã). */
export function relatorio(root, ficha, rec, respostas, { novaVariante, treinar, imprimir }) {
  clear(root);
  const pend = rec.pendentes > 0;
  const estadoTxt = { certa: '✅ Certa', parcial: '🟡 Parcialmente certa', errada: '🔎 Errada', vazia: '⚪ Por responder', pendente: '✍️ Aguarda correção do adulto' };
  root.append(h('section', { class: 'ex-card summary' },
    svgEl(`<div class="center">${titoSVG({ mood: 'festa', size: 110 })}</div>`),
    h('h2', {}, 'Ficha entregue! 🎉'),
    pend ? h('p', { class: 'lead' }, `Classificação provisória: ${rec.pts}% — ${rec.pendentes} ${rec.pendentes === 1 ? 'resposta escrita aguarda' : 'respostas escritas aguardam'} a correção de um adulto. A classificação final só aparece depois disso.`)
      : h('p', { class: 'big-stars' }, `${rec.pct}%`),
    !pend ? h('p', { class: 'muted' }, `Menção indicativa: ${mencao(rec.pct)} (escala usada em muitas escolas; não é a classificação oficial da escola).`) : '',
    h('div', { class: 'stats-row five' },
      stat('✅', rec.certas, 'certas'), stat('🟡', rec.parciais, 'parciais'), stat('🔎', rec.erradas, 'erradas'), stat('⚪', rec.vazias, 'por responder'), stat('✍️', rec.pendentes, 'por corrigir')),
    h('p', { class: 'muted small' }, `Tempo: ${Math.round(rec.secs / 60)} min`)));
  // Matérias a reforçar
  const reforco = [...new Set(rec.itens.filter(x => ['errada', 'parcial', 'vazia'].includes(x.estado)).map(x => x.topic))].filter(t => TOPICO[t]);
  root.append(h('section', { class: 'card' }, h('h3', {}, '💪 Matérias a reforçar'),
    reforco.length ? [h('p', {}, reforco.map(t => `${TOPICO[t].emoji} ${TOPICO[t].nome}`).join(' · ')),
      h('div', { class: 'row gap wrap' }, h('button', { class: 'btn primary', type: 'button', onclick: () => treinar(reforco) }, '🔁 Treinar estas matérias'),
        h('button', { class: 'btn', type: 'button', onclick: novaVariante }, '🆕 Nova ficha com as mesmas competências'))]
      : [h('p', {}, 'Nada a reforçar. Fantástico!'), h('button', { class: 'btn', type: 'button', onclick: novaVariante }, '🆕 Fazer outra ficha parecida')],
    h('p', { class: 'muted small' }, 'A «nova ficha» avalia as mesmas competências com perguntas diferentes, para confirmar que aprendeste (e não só que memorizaste as respostas).')));
  // Correção pergunta a pergunta
  const lista = h('section', { class: 'card correcao' }, h('h3', {}, '📋 Correção pergunta a pergunta'));
  ficha.grupos.forEach((g, gi) => {
    lista.append(h('h4', {}, `Grupo ${romano(gi + 1)} — ${g.titulo}`));
    for (const it of g.itens) {
      const x = rec.itens.find(y => y.n === it.n);
      const e = it.e;
      lista.append(h('div', { class: 'cor-item ' + x.estado },
        h('p', {}, h('b', {}, `${it.n}. `), e.prompt, h('span', { class: 'q-cot' }, ` ${x.pts}/${it.cot}%`)),
        h('p', { class: 'small' }, estadoTxt[x.estado]),
        h('p', { class: 'small' }, 'A tua resposta: ', h('i', {}, x.resposta)),
        x.estado !== 'certa' && !e.manual ? h('p', { class: 'sol' }, 'Resposta certa: ', h('b', {}, answerText(e))) : '',
        e.manual ? h('p', { class: 'small muted' }, '🔎 Critérios: ' + (e.criterios || '')) : '',
        e.respostaModelo ? h('p', { class: 'small muted' }, '💡 Exemplo de resposta: ' + e.respostaModelo) : '',
        x.estado !== 'certa' && e.explain ? h('p', { class: 'small', html: '💡 ' + semElogio(e.explain) }) : '',
        x.estado !== 'certa' && e.steps?.length ? h('ol', { class: 'steps small' }, e.steps.map(s => h('li', {}, h('span', { html: s.text }), visualEl(s.visual)))) : ''));
    }
  });
  root.append(lista,
    h('div', { class: 'row center gap wrap' },
      h('button', { class: 'btn', type: 'button', onclick: () => imprimir('relatorio') }, '🖨️ Relatório desta ficha'),
      h('a', { class: 'btn primary big', href: '#/testes' }, 'Voltar à preparação')));
}
function stat(e, n, l) { return h('div', { class: 'stat' }, h('span', { class: 'se' }, e), h('b', {}, n), h('small', {}, l)); }
