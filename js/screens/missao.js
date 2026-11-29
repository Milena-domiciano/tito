// «Missão do Dia»: sessão diária equilibrada e adaptada ao progresso.
// Aquecimento → disciplinas escolhidas (Português, Matemática, Estudo do Meio) → revisão → mini-jogo → resumo.
// Sem penalizações por dias sem estudo; no fim sugere-se uma pausa.
import { h, clear, svgEl } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, dayStats } from '../core/store.js';
import { pickTopics, reviewTopics, levelOf } from '../core/adaptive.js';
import { runSession } from '../ui/player.js';
import { titoSays, titoSVG, pickFrase } from '../ui/mascot.js';
import { TOPICO } from '../content/curriculo.js';
import { JOGOS } from './jogos.js';
import { JOGOS_EM } from './em-jogos.js';
import { checkMedals, addStars } from '../core/rewards.js';
import { sfx } from '../core/audio.js';

/** Plano da missão: duração em minutos e disciplinas escolhidas (≈ 1,5 exercícios por minuto + jogo/revisão). */
export function planMission(minutes, discs = { pt: true, mat: true, em: true }) {
  const sel = ['pt', 'mat', 'em'].filter(d => discs[d]);
  if (!sel.length) sel.push('pt', 'mat', 'em');
  const estudo = minutes * 0.75;                     // ~¾ do tempo para as disciplinas, ~¼ para revisão e jogo
  const porDisc = Math.max(2, Math.round((estudo / sel.length) * 1.5));
  const etapas = [];
  if (sel.includes('mat')) etapas.push({ id: 'warm', nome: 'Aquecimento de cálculo mental', emoji: '🔥', slots: Array.from({ length: Math.max(1, Math.round(minutes / 7)) }, () => ({ topic: 'mat.op.calc' })) });
  const NOMES = { pt: ['Português', '📖'], mat: ['Matemática', '🔢'], em: ['Estudo do Meio', '🌍'] };
  for (const d of sel) etapas.push({ id: d, nome: NOMES[d][0], emoji: NOMES[d][1], slots: pickTopics(d, porDisc).map(topic => ({ topic })) });
  const rev = sel.flatMap(d => reviewTopics(1, d)).slice(0, 2);
  if (rev.length) etapas.push({ id: 'rev', nome: `Revisão: ${[...new Set(rev)].map(id => TOPICO[id].nome).join(' e ')}`, emoji: '🧠', slots: Array.from({ length: Math.max(2, Math.round(minutes / 6)) }, (_, i) => ({ topic: rev[i % rev.length] })) });
  return etapas;
}

export function missaoScreen(root) {
  const s = getState();
  const d = dayStats();
  const discs = { ...s.settings.missionDiscs };
  let etapas = planMission(s.settings.sessionMin, discs);
  const total = () => etapas.reduce((a, e) => a + e.slots.length, 0);
  const mini = discs.em ? ['corrida', 'em-reciclagem', 'memoria', 'em-gota', 'labirinto', 'silabas'] : ['corrida', 'memoria', 'labirinto', 'silabas'];
  const todos = [...JOGOS, ...JOGOS_EM];
  const jogo = todos.find(j => j.id === mini[(s.rewards.missions || 0) % mini.length]);
  const lista = h('ol', { class: 'mission-steps' });
  const info = h('p', { class: 'muted center small' });
  const drawPlan = () => {
    etapas = planMission(s.settings.sessionMin, discs);
    clear(lista).append(
      ...etapas.map(e => h('li', {}, h('span', {}, e.emoji), h('b', {}, e.nome), h('small', {}, `${e.slots.length} exercícios`))),
      h('li', {}, h('span', {}, jogo.emoji), h('b', {}, `Mini-jogo: ${jogo.nome}`), h('small', {}, 'para terminar em beleza')),
      h('li', {}, h('span', {}, '🏆'), h('b', {}, 'Resumo do dia'), h('small', {}, 'o que aprendeste')));
    info.textContent = `Duração prevista: cerca de ${s.settings.sessionMin} minutos (${total()} exercícios + mini-jogo).`;
  };
  const chips = h('div', { class: 'disc-chips', role: 'group', 'aria-label': 'Disciplinas de hoje' }, [['pt', '📖 Português'], ['mat', '🔢 Matemática'], ['em', '🌍 Estudo do Meio']].map(([k, l]) => {
    const b = h('button', { type: 'button', class: 'chip toggle' + (discs[k] ? ' on' : ''), 'aria-pressed': String(!!discs[k]), onclick: () => {
      if (discs[k] && Object.values(discs).filter(Boolean).length === 1) return; // pelo menos uma
      discs[k] = !discs[k]; b.classList.toggle('on', discs[k]); b.setAttribute('aria-pressed', String(discs[k])); drawPlan();
    } }, l);
    return b;
  }));
  root.append(topBar('🚀 Missão do Dia'),
    d.missions ? titoSays('Já cumpriste a missão de hoje! 🎉 Podes fazer outra, mas também é ótimo ir brincar, ler um livro ou passear. 🌳') : titoSays('Olá, explorador! Preparado para a missão de hoje?'),
    h('p', { class: 'center' }, 'Hoje vamos estudar:'), chips, lista,
    h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: () => start() }, d.missions ? 'Fazer outra missão' : 'Começar a missão! 🚀')),
    info);
  drawPlan();

  function start() {
    const slots = etapas.flatMap(e => e.slots.map(x => ({ ...x })));
    clear(root);
    runSession(root, {
      title: '🚀 Missão do Dia', slots, showSummary: false,
      onExit: () => { location.hash = '#/'; },
      onFinish: (sum) => {
        clear(root);
        root.append(titoSays(`Parte de estudo concluída! Agora o mini-jogo: <b>${jogo.emoji} ${jogo.nome}</b>.`, { mood: 'festa' }),
          h('div', { class: 'row center gap' },
            h('a', { class: 'btn primary big', href: `#/jogo/${jogo.id}`, onclick: () => finishMission(sum, true) }, 'Jogar! ➜'),
            h('button', { class: 'btn ghost', type: 'button', onclick: () => { finishMission(sum, false); showSummary(); } }, 'Saltar o jogo')));
      },
    });
  }
  function finishMission(sum, playing) {
    const st = getState();
    dayStats().missions++;
    st.rewards.missions++;
    addStars(5);
    const novas = checkMedals();
    st.lastMission = { t: Date.now(), ...summarize(sum), stars: sum.stars + 5, medals: novas.map(m => m.id) };
    if (playing) sessionStorage.setItem('tito-mission-game', '1');
    save(true);
  }
  function showSummary() { clear(root); missionSummary(root); }
}

export function missionSummary(root) {
  {
    const x = getState().lastMission;
    if (!x) { location.hash = '#/'; return; }
    sfx('win');
    root.append(h('section', { class: 'ex-card summary' }, svgEl(`<div class="center">${titoSVG({ mood: 'festa', size: 130 })}</div>`),
      h('h2', {}, 'Missão cumprida! 🎉'),
      h('p', { class: 'lead' }, `Fizeste ${x.n} exercícios e acertaste ${x.ok} à primeira.`),
      x.temas.length ? h('p', {}, `Hoje treinaste: ${x.temas.join(', ')}.`) : null,
      x.melhorias.length ? h('p', { class: 'pill ok' }, `⬆️ Subiste de nível em: ${x.melhorias.join(', ')}`) : null,
      x.medals?.length ? h('p', { class: 'pill medal' }, '🏅 Ganhaste novas medalhas! Vai ver às Conquistas.') : null,
      h('p', { class: 'big-stars' }, `+${x.stars} ⭐`),
      titoSays('Bom trabalho! Agora descansa os olhos: vai brincar, beber água ou ler um livro. Até amanhã! 👋'),
      h('a', { class: 'btn primary big', href: '#/' }, 'Voltar ao início')));
  }
}
function summarize(sum) {
  const graded = sum.results.filter(r => r.ok !== null);
  return {
    n: graded.length, ok: graded.filter(r => r.ok).length,
    temas: [...new Set(sum.results.map(r => TOPICO[r.topic]?.nome).filter(Boolean))].slice(0, 6),
    melhorias: sum.levelChanges.filter(c => c.change > 0).map(c => TOPICO[c.topic].nome),
  };
}
