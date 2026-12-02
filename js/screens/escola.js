// «Preparação para os Testes»: fichas de avaliação por disciplina e período, modo treino/avaliação,
// histórico de avaliações e «O Meu Próximo Teste».
import { h, clear, svgEl, toast } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, today } from '../core/store.js';
import { MOMENTOS, MOMENTO, CATALOGO, DISC_NOMES, mencao, temasAte } from '../content/fichas/modelos.js';
import { buildFicha, corrigir } from '../gen/fichas.js';
import { runExam, relatorio, cabecalho, findItem } from '../ui/exam.js';
import { runSession } from '../ui/player.js';
import { titoSays } from '../ui/mascot.js';
import { TOPICO, DISCIPLINAS } from '../content/curriculo.js';
import { mastery } from '../core/adaptive.js';
import { imprimirFicha, imprimirRelatorio } from './print-ficha.js';
import { proximoTeste, tarefasDoDia, marcarTarefa } from './testes.js';

const DISC_INFO = {
  pt: { emoji: '📖', cor: '#efe6fb', sub: 'Leitura, escrita e gramática' },
  mat: { emoji: '🔢', cor: '#e1edfa', sub: 'Números, operações e problemas' },
  em: { emoji: '🌱', cor: '#e3f4e8', sub: 'Corpo humano, família e natureza' },
};
/** Período letivo atual (aproximado pelo calendário escolar habitual). */
export function periodoAtual(d = new Date()) {
  const m = d.getMonth() + 1;
  if (m >= 9 || m === 12) return 1;
  if (m <= 3) return m === 3 && d.getDate() > 25 ? 3 : 2;
  return 3;
}
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** Resolve um id de ficha («pt-final1-3», «pt-final1-3~v2», «c-xxxx», «t-<teste>»). */
export function resolverFicha(id) {
  const s = getState();
  const [base, v] = id.split('~v');
  const variante = Number(v || 0);
  let spec;
  if (base.startsWith('c-')) { const c = (s.fichasCustom || []).find(x => x.id === base); if (!c) return null; spec = { ...c, id: base }; }
  else if (base.startsWith('t-')) {
    const t = (s.tests || []).find(x => 't-' + x.id === base); if (!t) return null;
    spec = { id: base, disc: t.disc, periodo: periodoAtual(), topics: t.topics, n: 12, titulo: `Simulação do teste de ${DISC_NOMES[t.disc]}`, duracao: 40 };
  } else {
    const c = CATALOGO.find(x => x.id === base); if (!c) return null;
    spec = { disc: c.disc, momento: c.momento, numero: c.numero };
  }
  const f = buildFicha({ ...spec, id: variante ? `${base}~v${variante}` : base, variante }, { enabled: s.settings.enabledTopics });
  f.spec = { ...spec, variante };
  f.baseId = base;
  return f;
}

const tentativas = (base) => (getState().avaliacoes || []).filter(a => (a.base || a.fichaId) === base);
const melhor = (base) => { const ts = tentativas(base).filter(a => a.pct != null); return ts.length ? Math.max(...ts.map(a => a.pct)) : null; };

// ---------------- Página inicial da área ----------------
export function testesScreen(root, disc) {
  if (disc) return listaFichas(root, disc);
  const p = periodoAtual();
  const mes = MESES[new Date().getMonth()];
  const teste = proximoTeste();
  const custom = getState().fichasCustom || [];
  root.append(topBar('📋 Preparação para os Testes'),
    h('section', { class: 'card prep-hero' },
      h('small', { class: 'muted' }, `${mes.toUpperCase()} · AVALIAÇÕES · 2.º ano · ${p}.º período`),
      h('h2', {}, 'Vamos preparar os testes!'), h('p', {}, 'Escolhe a disciplina que queres praticar.')),
    h('div', { class: 'prep-list' },
      Object.keys(DISC_NOMES).map(d => {
        const n = CATALOGO.filter(c => c.disc === d && c.periodo === p).length;
        return h('a', { class: 'prep-row', href: `#/testes/${d}` },
          h('span', { class: 'prep-ic', style: { background: DISC_INFO[d].cor } }, DISC_INFO[d].emoji),
          h('span', { class: 'prep-txt' }, h('b', {}, DISC_NOMES[d]), h('small', {}, DISC_INFO[d].sub), h('small', {}, `${n} fichas de avaliação para o ${p}.º período`)),
          h('span', { class: 'tc-go' }, '›'));
      }),
      h('a', { class: 'prep-row', href: '#/proximo-teste' }, h('span', { class: 'prep-ic plain' }, '📅'),
        h('span', { class: 'prep-txt' }, h('b', {}, 'O meu próximo teste'), h('small', {}, teste ? `${teste.nomeDisc} ${teste.dias === 0 ? 'hoje' : teste.dias === 1 ? 'amanhã' : `daqui a ${teste.dias} dias`} — plano de preparação` : 'Plano de preparação personalizado (o adulto indica a data)')), h('span', { class: 'tc-go' }, '›')),
      h('a', { class: 'prep-row', href: '#/historico' }, h('span', { class: 'prep-ic plain' }, '📈'),
        h('span', { class: 'prep-txt' }, h('b', {}, 'As minhas fichas'), h('small', {}, `${(getState().avaliacoes || []).length} fichas feitas · evolução e resultados`)), h('span', { class: 'tc-go' }, '›')),
      custom.length ? custom.map(c => h('a', { class: 'prep-row', href: `#/ficha/${c.id}` }, h('span', { class: 'prep-ic plain' }, '⭐'),
        h('span', { class: 'prep-txt' }, h('b', {}, c.titulo), h('small', {}, `Ficha criada pelo adulto · ${DISC_NOMES[c.disc]}`)), h('span', { class: 'tc-go' }, '›'))) : '',
      h('a', { class: 'prep-row', href: '#/pais/escola' }, h('span', { class: 'prep-ic plain' }, '📷'),
        h('span', { class: 'prep-txt' }, h('b', {}, 'Adicionar ficha da escola'), h('small', {}, 'Para o adulto: importar fotografia ou PDF (com PIN)')), h('span', { class: 'tc-go' }, '›'))),
    h('p', { class: 'muted small center' }, 'As classificações da aplicação servem para treinar. Não são as classificações oficiais da escola.'));
}

function listaFichas(root, disc) {
  const p = periodoAtual();
  root.append(topBar(`${DISC_INFO[disc].emoji} Fichas de ${DISC_NOMES[disc]}`, '#/testes'),
    titoSays(`Estamos no ${p}.º período. ${p === 1 ? 'As fichas de final do 1.º período são as mais importantes agora!' : 'Escolhe uma ficha para treinar.'}`));
  for (const m of MOMENTOS) {
    const fichas = CATALOGO.filter(c => c.disc === disc && c.momento === m.id);
    const destaque = m.periodo === p && m.id.startsWith('final');
    root.append(h('details', { class: 'card momento' + (destaque ? ' destaque' : ''), open: destaque || null },
      h('summary', {}, h('b', {}, m.nome), destaque ? h('span', { class: 'tag ae' }, 'Agora') : '', h('small', { class: 'muted' }, ` · ${fichas.length} fichas · ~${m.duracao} min`)),
      h('div', { class: 'fichas-grid' }, fichas.map(c => {
        const b = melhor(c.id), n = tentativas(c.id).length;
        return h('a', { class: 'ficha-chip' + (n ? ' feita' : ''), href: `#/ficha/${c.id}` }, h('b', {}, `Ficha ${c.numero}`), h('small', {}, n ? (b != null ? `melhor: ${b}%` : 'a corrigir') : 'por fazer'));
      }))));
  }
}

// ---------------- Capa da ficha ----------------
export function fichaScreen(root, id) {
  const ficha = resolverFicha(id);
  if (!ficha) { root.append(topBar('Ficha'), h('p', {}, 'Esta ficha já não existe.')); return; }
  const s = getState();
  const nome = s.profile.name || '';
  const dur = h('input', { type: 'number', class: 'inp small', min: 10, max: 120, value: ficha.duracao, 'aria-label': 'Duração em minutos' });
  const timer = h('input', { type: 'checkbox' });
  const tent = tentativas(ficha.baseId);
  root.append(topBar(`📝 ${ficha.disciplina}`, `#/testes/${ficha.disc}`),
    cabecalho(ficha, { nome }),
    ficha.substituidos.length ? h('p', { class: 'note small' }, `ℹ️ Esta ficha não inclui ${ficha.substituidos.map(t => TOPICO[t]?.nome).join(', ')}, porque essas matérias estão marcadas como ainda não lecionadas.`) : '',
    h('section', { class: 'card' }, h('h3', {}, 'O que sai nesta ficha'),
      h('ul', {}, ficha.grupos.map((g, i) => h('li', {}, `Grupo ${['I', 'II', 'III', 'IV', 'V', 'VI'][i] || i + 1} — ${g.titulo}: ${g.itens.length} perguntas (${g.cot}%)`))),
      h('p', { class: 'muted small' }, `${ficha.nPerguntas} perguntas · cotação total 100%`)),
    h('section', { class: 'card' }, h('h3', {}, 'Como queres fazer a ficha?'),
      h('div', { class: 'modo-grid' },
        h('button', { class: 'modo', type: 'button', onclick: () => treino() }, h('span', { class: 'em-big' }, '🏋️'), h('b', {}, 'Modo de treino'), h('small', {}, 'Correção logo a seguir, pistas, explicações e nova tentativa.')),
        h('button', { class: 'modo', type: 'button', onclick: () => avaliacao() }, h('span', { class: 'em-big' }, '📝'), h('b', {}, 'Modo de avaliação'), h('small', {}, 'Como na escola: sem pistas, podes rever antes de entregar. Correção no fim.'))),
      h('div', { class: 'row gap wrap' }, h('label', { class: 'check' }, timer, ' Mostrar o tempo (sem pressa!)'), h('label', { class: 'field inline' }, h('span', {}, 'Duração indicativa (min)'), dur))),
    h('section', { class: 'card' }, h('h3', {}, '🖨️ Imprimir ou guardar em PDF'),
      h('div', { class: 'row gap wrap' },
        h('button', { class: 'btn small', type: 'button', onclick: () => imprimirFicha(ficha, { solucoes: false, nome }) }, 'Ficha sem respostas'),
        h('button', { class: 'btn small', type: 'button', onclick: () => imprimirFicha(ficha, { solucoes: true, nome }) }, 'Ficha com soluções'),
        h('button', { class: 'btn small', type: 'button', onclick: () => imprimirFicha(ficha, { criterios: true }) }, 'Critérios de correção')),
      h('p', { class: 'muted small' }, 'Na janela de impressão escolha «Guardar como PDF» para exportar.')),
    tent.length ? h('section', { class: 'card' }, h('h3', {}, 'Tentativas anteriores'), h('ul', {}, tent.slice(0, 6).map(a => h('li', {}, `${new Date(a.t).toLocaleDateString('pt-PT')} · ${a.modo === 'treino' ? 'treino' : 'avaliação'} · ${a.pct != null ? a.pct + '%' : 'a aguardar correção'}${a.variante ? ` · variante ${a.variante}` : ''}`)))) : '');

  function avaliacao() {
    ficha.duracao = Number(dur.value) || ficha.duracao;
    runExam(root, ficha, {
      nome, timer: timer.checked, onExit: () => { location.hash = `#/testes/${ficha.disc}`; },
      onDone: (rec, f, respostas) => relatorio(root, f, rec, respostas, {
        novaVariante: () => { location.hash = `#/ficha/${ficha.baseId}~v${(ficha.variante || 0) + 1}`; },
        treinar: (temas) => { location.hash = `#/praticar/${temas.join('+')}`; },
        imprimir: () => imprimirRelatorio(f, rec),
      }),
    });
  }
  function treino() {
    const slots = ficha.grupos.flatMap(g => g.itens.map(it => ({ topic: it.e.topic, exercise: JSON.parse(JSON.stringify(it.e)), cot: it.cot })));
    clear(root);
    runSession(root, {
      title: `🏋️ ${ficha.disciplina} — treino`, slots, mode: 'aprendizagem',
      onExit: () => { location.hash = `#/ficha/${id}`; },
      onFinish: (sum) => {
        // cotação: conta as perguntas acertadas à primeira (as de escrita ficam para o adulto)
        const cots = {}; slots.forEach(sl => { cots[sl.exercise.key] = sl.cot; });
        let pts = 0; for (const r of sum.results) if (r.ok && cots[r.key]) pts += cots[r.key];
        const pend = sum.results.filter(r => r.ok === null).length;
        const st = getState();
        st.avaliacoes = [{ id: 'av' + Date.now(), fichaId: ficha.id, base: ficha.baseId, disc: ficha.disc, momento: ficha.momento, momentoNome: ficha.momentoNome, periodo: ficha.periodo, variante: ficha.variante,
          modo: 'treino', data: today(), t: Date.now(), secs: sum.secs, pct: pend ? null : Math.round(pts), pts: Math.round(pts), pendentes: pend,
          certas: sum.results.filter(r => r.ok).length, parciais: 0, erradas: sum.results.filter(r => r.ok === false).length, vazias: 0,
          itens: sum.results.filter(r => cots[r.key]).map(r => ({ topic: r.topic, sub: r.sub, estado: r.ok === null ? 'pendente' : r.ok ? 'certa' : 'errada', cot: cots[r.key], pts: r.ok ? cots[r.key] : 0 })), spec: ficha.spec }, ...(st.avaliacoes || [])];
        save(true);
        location.hash = '#/historico';
        toast(`Treino registado: ${pend ? 'a aguardar correção' : Math.round(pts) + '% à primeira'}.`);
      },
    });
  }
}

// ---------------- Histórico de avaliações ----------------
export function historicoScreen(root, { parent = false } = {}) {
  const avs = getState().avaliacoes || [];
  if (!parent) root.append(topBar('📈 As minhas fichas', '#/testes'));
  root.append(h('p', { class: 'note small' }, 'ℹ️ Estas classificações são da aplicação, para treinar. Não são as classificações oficiais atribuídas pela escola.'));
  if (!avs.length) { root.append(titoSays('Ainda não fizeste nenhuma ficha. Vamos começar?'), h('a', { class: 'btn primary', href: '#/testes' }, 'Escolher uma ficha')); return; }
  // Evolução por disciplina
  const porDisc = {};
  for (const a of avs.slice().reverse()) if (a.pct != null) (porDisc[a.disc] ||= []).push(a);
  root.append(h('section', { class: 'card' }, h('h3', {}, 'Evolução das classificações'), svgEl(`<div>${grafico(porDisc)}</div>`),
    h('div', { class: 'stats-row' }, Object.keys(DISC_NOMES).map(d => {
      const l = porDisc[d] || []; const m = l.length ? Math.round(l.reduce((x, a) => x + a.pct, 0) / l.length) : null;
      return h('div', { class: 'stat' }, h('span', { class: 'se' }, DISC_INFO[d].emoji), h('b', {}, m == null ? '—' : m + '%'), h('small', {}, `${DISC_NOMES[d]} (${l.length})`));
    }))));
  // Por matéria
  const porTema = {};
  for (const a of avs) for (const x of a.itens || []) { if (!x.topic || x.estado === 'pendente') continue; const o = (porTema[x.topic] ||= { cot: 0, pts: 0, n: 0 }); o.cot += x.cot; o.pts += x.pts; o.n++; }
  const temas = Object.entries(porTema).map(([t, o]) => ({ t, pct: Math.round((o.pts / o.cot) * 100), n: o.n })).filter(x => TOPICO[x.t]).sort((a, b) => a.pct - b.pct);
  root.append(h('section', { class: 'card' }, h('h3', {}, 'Resultados por matéria'),
    h('table', { class: 'tbl small' }, h('thead', {}, h('tr', {}, h('th', {}, 'Matéria'), h('th', {}, 'Perguntas'), h('th', {}, 'Acerto'), h('th', {}, ''))),
      h('tbody', {}, temas.map(x => h('tr', {}, h('td', {}, `${TOPICO[x.t].emoji} ${TOPICO[x.t].nome}`), h('td', {}, x.n), h('td', {}, x.pct + '%'),
        h('td', {}, x.pct >= 80 ? '✅ adquirida' : x.pct < 60 ? h('a', { href: `#/praticar/${x.t}` }, '🔁 rever') : '🔵 a consolidar'))))),
    h('p', { class: 'small' }, h('b', {}, 'Erros mais frequentes: '), temas.filter(x => x.pct < 70).slice(0, 4).map(x => TOPICO[x.t].nome).join(', ') || '—')));
  // Lista e comparação de tentativas
  const grupos = {};
  for (const a of avs) (grupos[a.base || a.fichaId] ||= []).push(a);
  root.append(h('section', { class: 'card' }, h('h3', {}, 'Fichas realizadas'),
    h('table', { class: 'tbl small' }, h('thead', {}, h('tr', {}, h('th', {}, 'Data'), h('th', {}, 'Ficha'), h('th', {}, 'Modo'), h('th', {}, 'Classificação'), h('th', {}, 'Comparação'))),
      h('tbody', {}, avs.slice(0, 60).map(a => {
        const outras = grupos[a.base || a.fichaId].filter(x => x.t < a.t && x.pct != null);
        const ant = outras[0];
        const delta = ant && a.pct != null ? a.pct - ant.pct : null;
        return h('tr', {}, h('td', {}, new Date(a.t).toLocaleDateString('pt-PT')), h('td', {}, `${DISC_INFO[a.disc]?.emoji || ''} ${a.momentoNome || ''}${a.fichaId?.match(/-(\d+)/) ? ' · ' + a.fichaId.split('-').pop() : ''}`),
          h('td', {}, a.modo === 'treino' ? 'treino' : 'avaliação'), h('td', {}, a.pct != null ? `${a.pct}% (${mencao(a.pct)})` : '✍️ por corrigir'),
          h('td', {}, delta == null ? '—' : delta > 0 ? `⬆️ +${delta}` : delta < 0 ? `⬇️ ${delta}` : '='));
      })))));
}
function grafico(porDisc) {
  const W = 320, H = 120, cores = { pt: '#8e6cc4', mat: '#3b82c4', em: '#2e9e5b' };
  let out = `<line x1="20" y1="${H + 10}" x2="${W + 20}" y2="${H + 10}" stroke="#999"/>`;
  for (const v of [50, 70, 90]) out += `<line x1="20" y1="${10 + H - v / 100 * H}" x2="${W + 20}" y2="${10 + H - v / 100 * H}" stroke="#eee"/><text x="16" y="${14 + H - v / 100 * H}" font-size="9" text-anchor="end">${v}</text>`;
  for (const [d, l] of Object.entries(porDisc)) {
    const pts = l.slice(-12).map((a, i, arr) => [20 + (arr.length === 1 ? W / 2 : i * W / (arr.length - 1)), 10 + H - a.pct / 100 * H]);
    out += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${cores[d]}" stroke-width="3"/>` + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${cores[d]}"/>`).join('');
  }
  return `<svg viewBox="0 0 ${W + 30} ${H + 20}" class="vis chart" role="img" aria-label="Evolução das classificações">${out}</svg>
  <p class="legend">${Object.keys(porDisc).map(d => `<span class="sw" style="background:${cores[d]}"></span> ${DISC_NOMES[d]}`).join(' · ')}</p>`;
}

// ---------------- O Meu Próximo Teste ----------------
export function proximoTesteScreen(root) {
  const t = proximoTeste();
  root.append(topBar('📅 O meu próximo teste', '#/testes'));
  if (!t) { root.append(titoSays('Ainda não há nenhum teste marcado. Pede a um adulto para indicar a data e a matéria na Área dos Pais › Testes.'), h('a', { class: 'btn', href: '#/pais/testes' }, '👩‍🏫 Área dos Pais')); return; }
  const tarefas = tarefasDoDia(t);
  root.append(h('section', { class: 'card prep-hero' },
    h('small', { class: 'muted' }, `${DISCIPLINAS[t.disc].nome.toUpperCase()} · ${new Date(t.date).toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' })}`),
    h('h2', {}, t.dias === 0 ? 'O teste é hoje! Respira fundo. 💪' : t.dias === 1 ? 'O teste é amanhã!' : `Faltam ${t.dias} dias para o teste`),
    h('p', {}, 'Matéria: ' + t.topics.map(x => TOPICO[x]?.nome).join(', '))),
    h('h3', {}, `Hoje (${t.minutos || 15} minutos)`),
    h('div', { class: 'prep-list' }, tarefas.map((k, i) => h('a', { class: 'prep-row' + (k.feito ? ' done' : ''), href: k.href, onclick: () => marcarTarefa(t, i) },
      h('span', { class: 'prep-ic plain' }, k.feito ? '✅' : k.emoji), h('span', { class: 'prep-txt' }, h('b', {}, k.titulo), h('small', {}, k.sub)), h('span', { class: 'tc-go' }, '›')))),
    h('h3', {}, 'O plano até ao teste'),
    h('ol', { class: 'plano' }, t.plano.map(p => h('li', {}, h('b', {}, new Date(p.date).toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric' })), ': ',
      p.final ? '📝 simulação do teste e revisão geral' : p.topics.map(x => `${TOPICO[x]?.nome} (${mastery(x)}%)`).join(', ')))),
    h('p', { class: 'muted small' }, 'O plano ajusta-se todos os dias aos teus resultados: começa pelo que ainda custa mais.'));
}
