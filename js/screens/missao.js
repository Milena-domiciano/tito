// «Missão do Dia»: sessão diária equilibrada e adaptada ao progresso.
// Aquecimento de cálculo mental → Português → Matemática → revisão → mini-jogo → resumo.
// Sem penalizações por dias sem estudo; no fim sugere-se uma pausa.
import { h, clear, svgEl } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, dayStats } from '../core/store.js';
import { pickTopics, reviewTopics, levelOf } from '../core/adaptive.js';
import { runSession } from '../ui/player.js';
import { titoSays, titoSVG, pickFrase } from '../ui/mascot.js';
import { TOPICO } from '../content/curriculo.js';
import { JOGOS } from './jogos.js';
import { checkMedals, addStars } from '../core/rewards.js';
import { sfx } from '../core/audio.js';

/** Plano da missão para uma duração em minutos (≈ 2 exercícios por minuto + jogo). */
export function planMission(minutes) {
  const f = Math.max(0.5, minutes / 15);
  const n = (base) => Math.max(1, Math.round(base * f));
  const warm = Array.from({ length: n(3) }, () => ({ topic: 'mat.op.calc', tag: 'aquecimento' }));
  const pt = pickTopics('pt', n(6)).map(topic => ({ topic, tag: 'Português' }));
  const mat = pickTopics('mat', n(6)).map(topic => ({ topic, tag: 'Matemática' }));
  const rev = reviewTopics(2);
  const review = rev.length ? Array.from({ length: n(3) }, (_, i) => ({ topic: rev[i % rev.length], tag: 'revisão' })) : [];
  const etapas = [
    { id: 'warm', nome: 'Aquecimento de cálculo mental', emoji: '🔥', slots: warm },
    { id: 'pt', nome: 'Português', emoji: '📖', slots: pt },
    { id: 'mat', nome: 'Matemática', emoji: '🔢', slots: mat },
  ];
  if (review.length) etapas.push({ id: 'rev', nome: `Revisão: ${[...new Set(rev)].map(id => TOPICO[id].nome).join(' e ')}`, emoji: '🧠', slots: review });
  return etapas;
}

export function missaoScreen(root) {
  const s = getState();
  const d = dayStats();
  const etapas = planMission(s.settings.sessionMin);
  const total = etapas.reduce((a, e) => a + e.slots.length, 0);
  const mini = ['corrida', 'memoria', 'labirinto', 'silabas'];
  const jogo = JOGOS.find(j => j.id === mini[(s.rewards.missions || 0) % mini.length]);
  root.append(topBar('🚀 Missão do Dia'),
    d.missions ? titoSays('Já cumpriste a missão de hoje! 🎉 Podes fazer outra, mas também é ótimo ir brincar, ler um livro ou passear. 🌳') : titoSays(`Olá, explorador! A missão de hoje tem ${etapas.length + 2} etapas. Preparado?`),
    h('ol', { class: 'mission-steps' },
      etapas.map(e => h('li', {}, h('span', {}, e.emoji), h('b', {}, e.nome), h('small', {}, `${e.slots.length} exercícios`))),
      h('li', {}, h('span', {}, jogo.emoji), h('b', {}, `Mini-jogo: ${jogo.nome}`), h('small', {}, 'para terminar em beleza')),
      h('li', {}, h('span', {}, '🏆'), h('b', {}, 'Resumo do dia'), h('small', {}, 'o que aprendeste'))),
    h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: () => start() }, d.missions ? 'Fazer outra missão' : 'Começar a missão! 🚀')),
    h('p', { class: 'muted center small' }, `Duração prevista: cerca de ${s.settings.sessionMin} minutos (${total} exercícios + mini-jogo).`));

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
