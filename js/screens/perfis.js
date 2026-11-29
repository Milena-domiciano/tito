// Escolha da criança (vários perfis no mesmo dispositivo) e escolha do mascote.
import { h, clear, svgEl, toast } from '../ui/dom.js';
import { profiles, activeProfile, switchProfile, createProfile, getState, save } from '../core/store.js';
import { MASCOTES } from '../core/rewards.js';
import { titoSVG } from '../ui/mascot.js';
import { applySettings } from '../core/settings.js';
import { sfx, speak } from '../core/audio.js';

/** «Quem vai aprender hoje?» */
export function perfisScreen(root) {
  const act = activeProfile();
  root.append(
    h('header', { class: 'home-head' }, h('div', { class: 'brand' }, h('span', { class: 'logo' }, '🌟'), h('span', {}, 'Aventura do Saber'))),
    h('h1', { class: 'center big-title' }, 'Quem vai aprender hoje?'),
    h('div', { class: 'profiles' },
      profiles().map(p => h('button', { type: 'button', class: 'profile-card' + (p.id === act?.id ? ' on' : ''), onclick: () => {
        sfx('tap');
        switchProfile(p.id); applySettings();
        location.hash = getState().rewards.mascot ? '#/' : '#/mascote';
      } }, svgEl(`<div>${titoSVG({ who: p.mascot || 'tito', size: 90, mood: 'feliz' })}</div>`), h('b', {}, p.name || 'Sem nome'))),
      h('button', { type: 'button', class: 'profile-card add', onclick: () => novoPerfil(root) }, h('span', { class: 'plus' }, '＋'), h('b', {}, 'Nova criança'))),
    h('p', { class: 'muted center small' }, 'Cada criança tem o seu próprio progresso, estrelas e mascote. Tudo fica guardado só neste aparelho.'));
}

function novoPerfil(root) {
  clear(root);
  const inp = h('input', { class: 'answer-input', type: 'text', maxlength: 30, autocomplete: 'off', autocorrect: 'off', 'aria-label': 'Nome', placeholder: 'O teu nome' });
  const go = () => {
    const nome = inp.value.trim();
    if (!nome) { toast('Escreve o teu nome 🙂'); inp.focus(); return; }
    createProfile(nome, null); applySettings();
    location.hash = '#/mascote';
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  root.append(
    h('header', { class: 'topbar' }, h('a', { class: 'icon-btn', href: '#/perfis', 'aria-label': 'Voltar' }, '←'), h('h1', {}, 'Nova criança')),
    h('section', { class: 'card center' }, h('p', { class: 'lead' }, 'Como te chamas?'), inp,
      h('button', { class: 'btn primary big', type: 'button', onclick: go }, 'Continuar ➜')));
  setTimeout(() => inp.focus(), 50);
}

/** Escolha do companheiro de aventura (também usada para trocar mais tarde). */
export function mascoteScreen(root) {
  const st = getState();
  const atual = st.rewards.mascot;
  let escolhido = atual || 'tito';
  const preview = h('div', { class: 'mascot-preview' });
  const desc = h('p', { class: 'lead center' });
  const draw = () => {
    clear(preview).append(svgEl(`<div>${titoSVG({ who: escolhido, size: 150, mood: 'festa', color: atual === escolhido ? undefined : MASCOTES[escolhido].cor, acc: atual === escolhido ? undefined : null })}</div>`));
    desc.innerHTML = `<b>${MASCOTES[escolhido].nome}</b> — ${MASCOTES[escolhido].desc}`;
    grid.querySelectorAll('.mascot-opt').forEach(b => b.classList.toggle('on', b.dataset.id === escolhido));
  };
  const grid = h('div', { class: 'mascot-grid' }, Object.values(MASCOTES).map(m => {
    const b = h('button', { type: 'button', class: 'mascot-opt', 'data-id': m.id, 'aria-label': m.nome, onclick: () => { escolhido = m.id; sfx('tap'); draw(); speak(`Olá! Eu sou ${m.nome}. ${m.desc}`, { auto: true }); } },
      svgEl(`<div>${titoSVG({ who: m.id, size: 70, color: m.cor, acc: null })}</div>`), h('small', {}, m.nome));
    return b;
  }));
  const confirmar = () => {
    if (st.rewards.mascot !== escolhido) {
      st.rewards.mascot = escolhido;
      st.rewards.equipped.color = MASCOTES[escolhido].cor; // cada mascote começa com a sua cor; os acessórios mantêm-se
    }
    save(true); sfx('win');
    location.hash = '#/';
  };
  root.append(
    h('header', { class: 'topbar' }, atual ? h('a', { class: 'icon-btn', href: '#/conquistas', 'aria-label': 'Voltar' }, '←') : h('span'), h('h1', {}, atual ? 'Trocar de companheiro' : 'Escolhe o teu companheiro')),
    h('section', { class: 'card' }, preview, desc, grid,
      h('p', { class: 'muted small center' }, 'Os outros personagens tornam-se teus amigos e vão aparecendo nas aventuras quando ganhares medalhas. Podes trocar de companheiro quando quiseres, sem perder nada.'),
      h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: confirmar }, 'É este! ✔'))));
  draw();
}
