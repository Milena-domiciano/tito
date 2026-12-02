// Área dos Pais — separadores novos: TPC e fichas de avaliação (3 disciplinas), Estudo do Meio, Testes e Perfis.
import { h, clear, toast, confirmBox, modal } from '../ui/dom.js';
import { getState, save, today, profiles, activeProfile, switchProfile, deleteProfile, createProfile } from '../core/store.js';
import { TOPICOS, TOPICO, DISCIPLINAS } from '../content/curriculo.js';
import { status, mastery, isEnabled } from '../core/adaptive.js';
import { createHW, printHW, SEG_POR_EXERCICIO } from './tpc.js';
import { BANCO, subtemasDe, TIPO_NOMES, EM_TEMAS } from '../gen/estudomeio.js';
import { planoRevisao, diasAte } from './testes.js';
import { applySettings } from '../core/settings.js';
import { MASCOTES } from '../core/rewards.js';
import { listVoices, speak, refreshVoice, ttsAvailable } from '../core/audio.js';

const field = (label, input, extra) => h('label', { class: 'field' }, h('span', {}, label), input, extra || null);
const pct = (ok, n) => (n ? Math.round((ok / n) * 100) + '%' : '—');
const fmtMin = (secs) => { const m = Math.round((secs || 0) / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
const refresh = (b, tab) => { location.hash = '#/pais/' + tab; window.dispatchEvent(new HashChangeEvent('hashchange')); };

// ================= TPC e fichas de avaliação =================
export function tpcTab(b) {
  const s = getState();
  const disc = h('select', { class: 'inp' }, h('option', { value: 'todas' }, 'Todas as disciplinas'), Object.entries(DISCIPLINAS).map(([k, d]) => h('option', { value: k }, d.nome)));
  const topicsBox = h('div', { class: 'checks' });
  const sub = h('select', { class: 'inp' }); const tipo = h('select', { class: 'inp' });
  const emOpts = h('div', { class: 'row gap wrap em-opts' }, field('Subtema (Estudo do Meio)', sub), field('Tipo de exercício (Estudo do Meio)', tipo));
  const selected = () => [...topicsBox.querySelectorAll('input:checked')].map(i => i.value);
  const drawEm = () => {
    const ems = selected().filter(t => t.startsWith('em.'));
    emOpts.style.display = ems.length === 1 ? '' : 'none';
    clear(sub).append(h('option', { value: '' }, 'Todos os subtemas'));
    clear(tipo).append(h('option', { value: '' }, 'Todos os tipos'));
    if (ems.length === 1) {
      subtemasDe(ems[0]).forEach(x => sub.append(h('option', { value: x }, x)));
      [...new Set(BANCO.filter(i => i.tema === ems[0]).map(i => i.tipo))].forEach(x => tipo.append(h('option', { value: x }, TIPO_NOMES[x] || x)));
    }
  };
  const drawTopics = () => {
    clear(topicsBox);
    TOPICOS.filter(t => (disc.value === 'todas' || t.disc === disc.value) && t.id !== 'pt.escrita').forEach(t => topicsBox.append(
      h('label', { class: 'check' + (isEnabled(t.id) ? '' : ' off') }, h('input', { type: 'checkbox', value: t.id, onchange: drawEm }), ` ${DISCIPLINAS[t.disc].emoji} ${t.nome}`, isEnabled(t.id) ? '' : ' (bloqueado)')));
    drawEm();
  };
  disc.onchange = drawTopics; drawTopics();
  const count = h('input', { type: 'number', min: 3, max: 40, value: 10, class: 'inp small' });
  const dur = h('select', { class: 'inp' }, [['', '— pelo n.º de exercícios —'], [5, '5 minutos'], [10, '10 minutos'], [15, '15 minutos'], [20, '20 minutos'], [30, '30 minutos'], [45, '45 minutos']].map(([v, l]) => h('option', { value: v }, l)));
  const est = h('span', { class: 'muted' });
  const updEst = () => { est.textContent = `≈ ${Math.ceil(Number(count.value || 0) * SEG_POR_EXERCICIO / 60)} min`; };
  count.oninput = updEst; dur.onchange = () => { if (dur.value) count.value = Math.round(dur.value * 60 / SEG_POR_EXERCICIO); updEst(); }; updEst();
  const level = h('select', { class: 'inp' }, h('option', { value: 'auto' }, 'Automático (adaptado à criança)'), h('option', { value: '1' }, 'Nível 1 — iniciação'), h('option', { value: '2' }, 'Nível 2 — intermédio'), h('option', { value: '3' }, 'Nível 3 — desafio'));
  const mode = h('select', { class: 'inp' }, h('option', { value: 'aprendizagem' }, 'Aprendizagem — pistas, explicações e novas tentativas'), h('option', { value: 'avaliacao' }, 'Avaliação — simula um teste: correção só no fim'));
  const title = h('input', { class: 'inp', type: 'text', placeholder: 'Ex.: Ficha de revisão — os animais' });
  const writing = h('input', { type: 'checkbox' });
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Criar TPC ou ficha de avaliação'),
    field('Título', title), field('Disciplina', disc), h('div', { class: 'field' }, h('span', {}, 'Matérias lecionadas (escolha uma ou mais)'), topicsBox), emOpts,
    h('div', { class: 'row gap wrap' }, field('N.º de exercícios', count, est), field('Duração aproximada', dur), field('Dificuldade', level)),
    field('Modo', mode),
    h('label', { class: 'check' }, writing, ' Acrescentar uma pergunta de resposta escrita (revista por si)'),
    h('div', { class: 'row gap wrap' },
      h('button', { class: 'btn primary', type: 'button', onclick: () => make() }, '✅ Criar ficha interativa'),
      h('button', { class: 'btn', type: 'button', onclick: () => make('ficha') }, '🖨️ Criar e imprimir a ficha'),
      h('button', { class: 'btn', type: 'button', onclick: () => make('solucoes') }, '🔑 Criar e imprimir as soluções'))));
  function make(print) {
    const topics = selected();
    if (!topics.length) { toast('Escolha pelo menos uma matéria.'); return; }
    const n = Math.max(1, Math.min(40, Number(count.value) || 10));
    const discs = [...new Set(topics.map(t => TOPICO[t].disc))];
    const isEval = mode.value === 'avaliacao';
    const hw = createHW({ title: title.value.trim() || `${isEval ? 'Ficha de avaliação' : 'Ficha'} de ${new Date().toLocaleDateString('pt-PT')}`, topics, count: n, level: level.value, includeWriting: writing.checked,
      mode: mode.value, opts: { sub: sub.value || undefined, tipo: tipo.value || undefined, escrita: tipo.value === 'escrita' }, disc: discs.length === 1 ? discs[0] : null });
    toast(hw.items.length < n ? `Ficha criada com ${hw.items.length} perguntas (não há mais perguntas diferentes com estes filtros).` : 'Ficha criada! Já aparece em «Trabalhos de Casa».', 4000);
    if (print) printHW(hw, { only: print });
    refresh(b, 'tpc');
  }
  // Histórico
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Histórico de TPC e fichas'),
    s.hw.length ? h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, h('th', {}, 'Ficha'), h('th', {}, 'Criada'), h('th', {}, 'Estado'), h('th', {}, 'Resultado'), h('th', {}, ''))),
      h('tbody', {}, s.hw.map(hw => h('tr', {}, h('td', {}, (hw.mode === 'avaliacao' ? '📝 ' : '') + hw.title), h('td', {}, new Date(hw.created).toLocaleDateString('pt-PT')),
        h('td', {}, hw.done ? `Feita ${new Date(hw.doneAt).toLocaleDateString('pt-PT')}` : 'Por fazer'),
        h('td', {}, hw.done ? `${hw.score ?? '—'}% ${hw.mode === 'avaliacao' ? 'certas' : 'à 1.ª'} · ${fmtMin(hw.secs)}` : '—'),
        h('td', { class: 'actions' },
          hw.done ? h('button', { class: 'btn small ghost', type: 'button', onclick: () => showResults(hw) }, 'Ver') : null,
          h('button', { class: 'btn small ghost', type: 'button', title: 'Imprimir ficha', onclick: () => printHW(hw) }, '🖨️'),
          h('button', { class: 'btn small ghost', type: 'button', title: 'Imprimir soluções', onclick: () => printHW(hw, { only: 'solucoes' }) }, '🔑'),
          h('button', { class: 'btn small ghost', type: 'button', 'aria-label': 'Apagar', onclick: async () => { if (await confirmBox('Apagar esta ficha?', 'Apagar')) { s.hw.splice(s.hw.indexOf(hw), 1); save(true); refresh(b, 'tpc'); } } }, '🗑️'))))))
      : h('p', { class: 'muted' }, 'Ainda não há fichas.')));
}
function showResults(hw) {
  modal(h('div', {}, h('h2', {}, hw.title), h('ol', { class: 'results' }, (hw.results || []).map(r => h('li', {}, `${r.ok === null ? '📝' : r.ok ? '✅' : '🔁'} ${r.prompt}`, r.sub ? h('small', { class: 'muted' }, ` (${r.sub})`) : null, r.ok === false ? h('small', { class: 'muted' }, ' — precisou de ajuda') : null))),
    h('p', { class: 'muted small' }, '✅ certo · 🔁 errado ou com ajuda · 📝 resposta escrita (ver Correções)')));
}

// ================= Estudo do Meio =================
export function emTab(b) {
  const s = getState();
  const hist = s.history.filter(x => x.topic?.startsWith('em.'));
  const seen = new Set(s.seenItems || []);
  const aeObjs = [...new Set(BANCO.filter(i => i.estatuto === 'AE').map(i => i.objetivo))];
  const aeSeen = new Set(BANCO.filter(i => i.estatuto === 'AE' && seen.has(i.id)).map(i => i.objetivo));
  const cov = aeObjs.length ? Math.round((aeSeen.size / aeObjs.length) * 100) : 0;
  const secsEm = Object.values(s.days).reduce((a, d) => a + (d.emSecs || 0), 0);
  const emDays = (days) => { let n = 0, ok = 0; for (let k = 0; k < days; k++) { const d = new Date(); d.setDate(d.getDate() - k); const st = s.days[today(d)]; if (st?.em) { n += st.em.n; ok += st.em.ok; } } return { n, ok }; };
  const w = emDays(7), m = emDays(30);
  const fichas = s.hw.filter(x => x.done && (x.disc === 'em' || x.topics.some(t => t.startsWith('em.'))));
  b.append(h('section', { class: 'card' }, h('h2', {}, '🌍 Estudo do Meio — visão geral'),
    h('div', { class: 'stats-row' },
      h('div', { class: 'stat' }, h('b', {}, `${cov}%`), h('small', {}, 'cobertura das AE do 2.º ano')),
      h('div', { class: 'stat' }, h('b', {}, fmtMin(secsEm)), h('small', {}, 'tempo dedicado')),
      h('div', { class: 'stat' }, h('b', {}, `${w.n} · ${pct(w.ok, w.n)}`), h('small', {}, 'exercícios e acertos (7 dias)')),
      h('div', { class: 'stat' }, h('b', {}, `${m.n} · ${pct(m.ok, m.n)}`), h('small', {}, 'exercícios e acertos (30 dias)'))),
    h('div', { class: 'progress' }, h('div', { class: 'bar', style: { width: cov + '%', background: 'var(--em)' } })),
    h('p', { class: 'muted small' }, `A cobertura conta os objetivos de aprendizagem das AE de 2018 (2.º ano) já trabalhados pela criança: ${aeSeen.size} de ${aeObjs.length}.`)));
  // Por tema e subtema
  const card = h('section', { class: 'card' }, h('h2', {}, 'Resultados por tema e subtema'));
  for (const tema of EM_TEMAS) {
    const t = TOPICO[tema];
    const hT = hist.filter(x => x.topic === tema);
    const subs = subtemasDe(tema);
    const linhas = subs.map(sb => {
      const hs = hT.filter(x => x.sub === sb);
      const n = hs.length, ok = hs.filter(x => x.ok).length;
      const itens = BANCO.filter(i => i.tema === tema && i.subtema === sb);
      const vistos = itens.filter(i => seen.has(i.id)).length;
      const estado = !n ? '⚪ Por estudar' : ok / n >= 0.8 && n >= 4 ? '🟢 Dominado' : ok / n < 0.55 ? '🟠 Dificuldade' : '🔵 A aprender';
      return h('tr', {}, h('td', {}, sb), h('td', {}, estado), h('td', {}, n), h('td', {}, pct(ok, n)), h('td', {}, `${vistos}/${itens.length}`));
    });
    card.append(h('details', { class: 'tema-det', open: hT.length ? true : null },
      h('summary', {}, `${t.emoji} ${t.nome} — ${status(tema).label}${hT.length ? ` · domínio ${mastery(tema)}%` : ''} · ${BANCO.filter(i => i.tema === tema).length} exercícios no banco`),
      h('table', { class: 'tbl small' }, h('thead', {}, h('tr', {}, h('th', {}, 'Subtema'), h('th', {}, 'Estado'), h('th', {}, 'Respostas'), h('th', {}, 'Acertos'), h('th', {}, 'Itens vistos'))), h('tbody', {}, linhas))));
  }
  b.append(card);
  // Dificuldades e recomendações
  const subsStats = [];
  for (const x of hist) { if (!x.sub) continue; const k = x.topic + '|' + x.sub; const o = subsStats.find(y => y.k === k) || (subsStats.push({ k, topic: x.topic, sub: x.sub, n: 0, ok: 0 }), subsStats[subsStats.length - 1]); o.n++; o.ok += x.ok; }
  const dif = subsStats.filter(x => x.n >= 3 && x.ok / x.n < 0.6).sort((a, c) => a.ok / a.n - c.ok / c.n);
  const nao = EM_TEMAS.flatMap(tema => subtemasDe(tema).filter(sb => !hist.some(x => x.topic === tema && x.sub === sb)).map(sb => `${TOPICO[tema].emoji} ${sb}`));
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Dificuldades e recomendações'),
    dif.length ? h('ul', {}, dif.slice(0, 8).map(x => h('li', {}, `${TOPICO[x.topic].emoji} ${x.sub}: ${pct(x.ok, x.n)} de acertos em ${x.n} respostas. Sugestão: «Rever e Praticar» ou uma ficha só deste subtema.`))) : h('p', { class: 'muted' }, 'Sem dificuldades identificadas (são precisas pelo menos 3 respostas por subtema).'),
    h('h3', {}, 'Ainda não estudados'), nao.length ? h('p', { class: 'small' }, nao.slice(0, 30).join(' · ') + (nao.length > 30 ? ' …' : '')) : h('p', { class: 'muted' }, 'Todos os subtemas já foram trabalhados. 🎉'),
    h('h3', {}, 'Fichas de Estudo do Meio feitas'), fichas.length ? h('ul', {}, fichas.slice(0, 10).map(f => h('li', {}, `${f.mode === 'avaliacao' ? '📝' : '✏️'} ${f.title}: ${f.score ?? '—'}%`))) : h('p', { class: 'muted' }, 'Nenhuma ainda.'),
    h('h3', {}, 'Outras atividades'), h('p', { class: 'small' }, `Explorar o Mundo: ${(s.rewards.explored || []).filter(x => !x.includes('#')).length} descobertas · Laboratório: ${(s.rewards.labDone || []).length} experiências · «Sabias que…?»: ${(s.rewards.curiosities || []).length} curiosidades.`)));
}

// ================= Testes e plano de revisão =================
export function testesTab(b) {
  const s = getState();
  const disc = h('select', { class: 'inp' }, Object.entries(DISCIPLINAS).map(([k, d]) => h('option', { value: k }, d.nome)));
  const date = h('input', { class: 'inp small', type: 'date', min: today() });
  const box = h('div', { class: 'checks' });
  const draw = () => { clear(box); TOPICOS.filter(t => t.disc === disc.value && t.id !== 'pt.escrita').forEach(t => box.append(h('label', { class: 'check' }, h('input', { type: 'checkbox', value: t.id }), ` ${t.emoji} ${t.nome}`))); };
  const difBox = h('div', { class: 'checks' });
  const drawDif = () => { clear(difBox); TOPICOS.filter(t => t.disc === disc.value && t.id !== 'pt.escrita').forEach(t => difBox.append(h('label', { class: 'check' }, h('input', { type: 'checkbox', value: t.id }), ` ${t.emoji} ${t.nome}`))); };
  disc.onchange = () => { draw(); drawDif(); }; draw(); drawDif();
  const minutos = h('input', { class: 'inp small', type: 'number', min: 5, max: 60, value: 15 });
  b.append(h('section', { class: 'card' }, h('h2', {}, '📅 O Meu Próximo Teste'),
    h('p', { class: 'muted' }, 'Indique a data e a matéria do teste. A aplicação cria um plano de revisão até lá (começando pelo que a criança domina menos) e mostra no ecrã inicial a revisão de cada dia.'),
    h('div', { class: 'row gap wrap' }, field('Disciplina', disc), field('Data do teste', date), field('Tempo de estudo por dia (min)', minutos)), h('div', { class: 'field' }, h('span', {}, 'Matéria que sai no teste'), box),
    h('details', {}, h('summary', {}, 'Conteúdos em que a criança tem dificuldades (opcional)'), difBox),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const topics = [...box.querySelectorAll('input:checked')].map(i => i.value);
      if (!date.value || diasAte(date.value) < 0) { toast('Escolha uma data a partir de hoje.'); return; }
      if (!topics.length) { toast('Escolha pelo menos uma matéria.'); return; }
      const dificuldades = [...difBox.querySelectorAll('input:checked')].map(i => i.value);
      s.tests.push({ id: 't' + Date.now(), disc: disc.value, date: date.value, topics, dificuldades, minutos: Math.max(5, Math.min(60, Number(minutos.value) || 15)) }); save(true); toast('Teste registado e plano criado.'); refresh(b, 'testes');
    } }, 'Guardar e criar plano')));
  const futuros = s.tests.filter(t => diasAte(t.date) >= 0).sort((a, c) => a.date.localeCompare(c.date));
  for (const t of futuros) {
    const plano = planoRevisao(t);
    b.append(h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h3', {}, `${DISCIPLINAS[t.disc].emoji} Teste de ${DISCIPLINAS[t.disc].nome} — ${new Date(t.date).toLocaleDateString('pt-PT')} (${diasAte(t.date) === 0 ? 'hoje' : `daqui a ${diasAte(t.date)} dias`})`),
      h('button', { class: 'btn small ghost', type: 'button', onclick: async () => { if (await confirmBox('Apagar este teste e o seu plano?', 'Apagar')) { s.tests.splice(s.tests.indexOf(t), 1); save(true); refresh(b, 'testes'); } } }, '🗑️')),
      h('p', { class: 'small' }, 'Matéria: ' + t.topics.map(x => TOPICO[x]?.nome).join(', ')),
      h('ol', { class: 'plano' }, plano.map(p => h('li', {}, h('b', {}, new Date(p.date).toLocaleDateString('pt-PT', { weekday: 'short', day: 'numeric', month: 'short' })), ': ',
        p.final ? '📝 revisão geral de tudo (sugestão: criar uma ficha de avaliação no separador TPC)' : p.topics.map(x => `${TOPICO[x]?.nome} (${mastery(x)}%)`).join(', '))))));
  }
}

// ================= Perfis =================
export function perfisTab(b) {
  const act = activeProfile();
  b.append(h('section', { class: 'card' }, h('h2', {}, '👥 Crianças neste aparelho'),
    h('p', { class: 'muted' }, 'Cada criança tem o seu próprio progresso, estrelas, mascote, TPC e definições de matérias. O PIN é o mesmo para todos. A cópia de segurança inclui todas as crianças.'),
    h('table', { class: 'tbl' }, h('tbody', {}, profiles().map(p => h('tr', {},
      h('td', {}, `${MASCOTES[p.mascot]?.emoji || '🙂'} ${p.name || 'Sem nome'}`, p.id === act.id ? h('span', { class: 'tag ae' }, 'ativa') : ''),
      h('td', { class: 'actions' },
        p.id !== act.id ? h('button', { class: 'btn small', type: 'button', onclick: () => { switchProfile(p.id); applySettings(); toast(`Agora está a ver: ${p.name}`); refresh(b, 'resumo'); } }, 'Ver esta criança') : '',
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => {
          const novo = prompt('Novo nome:', p.name || ''); if (novo === null) return;
          if (p.id === act.id) { getState().profile.name = novo.trim().slice(0, 30); save(true); } else { p.name = novo.trim().slice(0, 30); const sAct = act.id; switchProfile(p.id); getState().profile.name = p.name; save(true); switchProfile(sAct); }
          refresh(b, 'perfis');
        } }, '✏️ Nome'),
        profiles().length > 1 ? h('button', { class: 'btn small ghost', type: 'button', onclick: async () => {
          if (!(await confirmBox(`Apagar o perfil de ${p.name || 'esta criança'}? Todo o progresso desta criança será apagado e não pode ser recuperado (exporte primeiro uma cópia de segurança).`, 'Continuar'))) return;
          if (!(await confirmBox('Confirma que quer apagar definitivamente?', 'Apagar perfil'))) return;
          deleteProfile(p.id); applySettings(); refresh(b, 'perfis');
        } }, '🗑️') : ''))))),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const nome = prompt('Nome da criança:'); if (!nome || !nome.trim()) return;
      createProfile(nome.trim(), null); applySettings(); sessionStorage.setItem('tito-perfil-escolhido', '1');
      toast('Perfil criado. A criança vai escolher o seu companheiro.'); location.hash = '#/mascote';
    } }, '➕ Acrescentar criança')));
}


// ================= Testes de vozes =================
const FRASE_TESTE = 'Olá! Vamos descobrir como funciona o coração? O coração bombeia o sangue para todo o corpo.';
export const TONS = [
  { id: 'normal', nome: 'Normal', pitch: 1, rate: 0.85 },
  { id: 'suave', nome: 'Mais aguda e suave', pitch: 1.2, rate: 0.85 },
  { id: 'infantil', nome: 'Tipo infantil', pitch: 1.45, rate: 0.9 },
];
/** Lista as vozes portuguesas do aparelho, com 3 tons para ouvir e aprovar. */
export function vozesPanel() {
  const st = getState().settings;
  const box = h('div', { class: 'vozes' });
  const draw = () => {
    clear(box);
    if (!ttsAvailable()) { box.append(h('p', { class: 'warn' }, 'Este navegador não tem síntese de voz.')); return; }
    const vs = listVoices();
    box.append(h('h3', {}, '🎙️ Testar e escolher a voz'),
      h('p', { class: 'muted small' }, 'Ouça cada voz e cada tom e escolha a que prefere. Estas vozes são as do próprio aparelho: funcionam sem Internet e nada é enviado para fora.'));
    if (!vs.length) {
      box.append(h('p', { class: 'warn' }, 'Não há vozes de português de Portugal instaladas. (As vozes de outros países não são usadas.) No iPhone: Definições › Acessibilidade › Conteúdo falado › Vozes › Português › Português (Portugal): descarregue a «Joana (melhorada)» ou a «Catarina».'));
      return;
    }
    for (const v of vs) {
      box.append(h('div', { class: 'voz-card' + (st.voiceName === v.name ? ' on' : '') },
        h('b', {}, `${v.name} `), h('small', { class: 'tag ae' }, 'Português de Portugal'),
        h('div', { class: 'row gap wrap' }, TONS.map(t => h('button', { class: 'btn small', type: 'button', onclick: () => speak(FRASE_TESTE, { voiceName: v.name, pitch: t.pitch, rate: t.rate }) }, `▶ ${t.nome}`))),
        h('div', { class: 'row gap wrap' }, TONS.map(t => h('button', { class: 'btn small ' + (st.voiceName === v.name && st.ttsPitch === t.pitch ? 'primary' : 'ghost'), type: 'button', onclick: () => {
          st.voiceName = v.name; st.ttsPitch = t.pitch; st.ttsRate = t.rate; save(true); refreshVoice(); toast(`Voz escolhida: ${v.name} (${t.nome})`); draw();
        } }, `✔ Usar «${t.nome}»`)))));
    }
    box.append(h('button', { class: 'btn small ghost', type: 'button', onclick: () => { st.voiceName = null; st.ttsPitch = 1; st.ttsRate = 0.85; save(true); refreshVoice(); toast('Voz automática de Portugal.'); draw(); } }, 'Repor a voz automática'));
  };
  draw();
  // No iPhone e no Chrome a lista de vozes chega um pouco depois
  if (ttsAvailable() && !listVoices().length) window.speechSynthesis.addEventListener?.('voiceschanged', draw, { once: true });
  return box;
}
