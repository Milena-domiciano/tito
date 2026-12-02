import { h, svgEl } from '../ui/dom.js';
import { titoSVG, mascotNameArt } from '../ui/mascot.js';
import { getState, dayStats, save, profiles, today } from '../core/store.js';
import { speakBtn } from '../ui/renderers.js';
import { nextUnlock } from '../core/rewards.js';
import { curiosidadeDoDia } from './curiosidade.js';
import { proximoTeste } from './testes.js';

export function topBar(title, back = '#/') {
  return h('header', { class: 'topbar' },
    h('a', { class: 'icon-btn', href: back, 'aria-label': 'Voltar' }, '←'),
    h('h1', {}, title),
    h('span', { class: 'stars-pill' }, `⭐ ${getState().rewards.stars}`));
}

export function homeScreen(root) {
  const s = getState();
  const d = dayStats();
  const mins = Math.floor(d.secs / 60);
  const goal = s.settings.dailyGoalMin;
  const missaoFeita = d.missions > 0;
  const pend = s.hw.filter(x => !x.done).length;
  const hora = new Date().getHours();
  const ola = hora < 12 ? 'Bom dia' : hora < 20 ? 'Boa tarde' : 'Boa noite';
  const nome = s.profile.name ? `, ${s.profile.name}` : '';
  const nu = nextUnlock();
  const cur = curiosidadeDoDia();
  const curFeita = (s.rewards.curiosities || []).includes(cur.id + '@' + today());
  const teste = proximoTeste();
  const recado = s.reviews.find(r => r.status === 'reviewed' && !r.seen && r.feedback);
  const multi = profiles().length > 1;

  root.append(
    h('header', { class: 'home-head' },
      h('div', { class: 'brand' }, h('span', { class: 'logo' }, '🌟'), h('span', {}, 'Aventura do Saber')),
      h('div', { class: 'row gap' },
        multi ? h('a', { class: 'btn small ghost', href: '#/perfis', 'aria-label': 'Trocar de criança' }, '👥') : '',
        h('a', { class: 'stars-pill', href: '#/conquistas', 'aria-label': 'Ver conquistas' }, `⭐ ${s.rewards.stars}`))),
    h('section', { class: 'hero' },
      svgEl(`<div class="hero-tito">${titoSVG({ size: 110, mood: 'feliz' })}</div>`),
      h('div', { class: 'bubble big' }, h('b', {}, `${ola}${nome}! `), h('span', {}, `Sou ${mascotNameArt()} e hoje vamos descobrir coisas novas juntos.`),
        speakBtn(`${ola}${nome}! Sou ${mascotNameArt()} e hoje vamos descobrir coisas novas juntos.`, '🔊'))),
    recado ? h('div', { class: 'card note-card' }, h('b', {}, '💌 Recado do adulto sobre o teu texto'), h('p', {}, `«${recado.feedback}»`), h('p', {}, '⭐'.repeat(recado.stars || 1)),
      h('button', { class: 'btn small', type: 'button', onclick: (ev) => { recado.seen = true; save(); ev.target.closest('.note-card').remove(); } }, 'Obrigado! 👍')) : '',
    teste ? h('a', { class: 'card test-card', href: '#/proximo-teste' },
      h('b', {}, `📝 Teste de ${teste.nomeDisc} ${teste.dias === 0 ? 'hoje' : teste.dias === 1 ? 'amanhã' : `daqui a ${teste.dias} dias`}`),
      h('small', {}, `Revisão de hoje: ${teste.hojeNomes.join(', ')} ➜`)) : '',
    h('a', { class: 'mission-card' + (missaoFeita ? ' done' : ''), href: '#/missao' },
      h('span', { class: 'm-emoji' }, missaoFeita ? '✅' : '🚀'),
      h('span', { class: 'm-text' }, h('b', {}, 'Missão do Dia'),
        h('small', {}, missaoFeita ? 'Missão cumprida hoje! Podes fazer outra, se quiseres — ou ir brincar. 🌳' : `Cerca de ${s.settings.sessionMin} minutos de aventura`)),
      h('span', { class: 'm-go' }, '➜')),
    h('a', { class: 'curio-card' + (curFeita ? ' done' : ''), href: '#/curiosidade' },
      h('span', { class: 'c-emoji' }, cur.emoji),
      h('span', { class: 'm-text' }, h('b', {}, '💡 Sabias que…?'), h('small', {}, curFeita ? `Já viste a de hoje: ${cur.titulo}` : 'Há uma curiosidade nova à tua espera!')),
      h('span', { class: 'm-go' }, '➜')),
    h('div', { class: 'today' }, h('span', {}, `Hoje: ${mins} min`), h('div', { class: 'progress small' }, h('div', { class: 'bar', style: { width: `${Math.min(100, (mins / goal) * 100)}%` } })), h('span', {}, `objetivo ${goal} min`)),
    h('nav', { class: 'tiles-grid', 'aria-label': 'Áreas' },
      tile('#/aprender', '📚', 'Aprender', 'Português, Matemática e Estudo do Meio', 'c1'),
      tile('#/explorar', '🌍', 'Explorar o Mundo', 'Descobre a natureza e o corpo', 'c7'),
      tile('#/jogos', '🎮', 'Jogos', 'Aprender a brincar', 'c3'),
      tile('#/laboratorio', '🔬', 'Laboratório', 'Experiências de cientista', 'c8'),
      tile('#/testes', '📋', 'Preparação para os Testes', 'Fichas de avaliação', 'c9'),
      tile('#/tpc', '✏️', 'Trabalhos de Casa', pend ? `${pend} por fazer` : 'TPC do dia', 'c2', pend),
      tile('#/rever', '🧠', 'Rever e Praticar', 'Treinar o que custa mais', 'c4'),
      tile('#/conquistas', '🏆', 'As Minhas Conquistas', nu ? `Próximo: ${nu.nome} (${nu.stars} ⭐)` : 'Tudo desbloqueado!', 'c5'),
      tile('#/pais', '👩‍🏫', 'Área dos Pais', 'Protegida por PIN 🔒', 'c6')),
  );
}
function tile(href, emoji, title, sub, cls, badge) {
  return h('a', { class: 'tile-big ' + cls, href }, badge ? h('span', { class: 'badge' }, badge) : null, h('span', { class: 't-emoji' }, emoji), h('b', {}, title), h('small', {}, sub));
}
