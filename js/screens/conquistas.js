import { h, svgEl, clear } from '../ui/dom.js';
import { topBar } from './home.js';
import { getState, save, today } from '../core/store.js';
import { CORES, ACESSORIOS, MEDALHAS, friendsWithThreshold, unlockedColors, nextUnlock, MASCOTES, accUnlocked } from '../core/rewards.js';
import { titoSVG, friendAvatar, mascotName } from '../ui/mascot.js';
import { TOPICOS } from '../content/curriculo.js';
import { status } from '../core/adaptive.js';
import { sfx } from '../core/audio.js';

/** Agrega dias por semana (últimas n semanas). */
export function weekly(n = 8) {
  const s = getState();
  const out = [];
  const now = new Date();
  const monday = new Date(now); monday.setHours(0, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  for (let w = n - 1; w >= 0; w--) {
    const start = new Date(monday); start.setDate(start.getDate() - 7 * w);
    let ex = 0, ok = 0, secs = 0;
    for (let k = 0; k < 7; k++) {
      const d = new Date(start); d.setDate(d.getDate() + k);
      const st = s.days[today(d)];
      if (st) { ex += st.n; ok += st.ok; secs += st.secs; }
    }
    out.push({ label: `${start.getDate()}/${start.getMonth() + 1}`, ex, ok, secs, pct: ex ? Math.round((ok / ex) * 100) : null });
  }
  return out;
}
export function weeklyChart(data) {
  const max = Math.max(5, ...data.map(d => d.ex));
  const W = 320, H = 120, bw = W / data.length - 8;
  let bars = '', line = '';
  data.forEach((d, i) => {
    const x = 20 + i * (W / data.length), hh = (d.ex / max) * H;
    bars += `<rect x="${x}" y="${10 + H - hh}" width="${bw}" height="${hh}" rx="3" fill="#8ecae6"/><text x="${x + bw / 2}" y="${H + 26}" font-size="10" text-anchor="middle">${d.label}</text>`;
    if (d.ex) bars += `<text x="${x + bw / 2}" y="${6 + H - hh}" font-size="10" text-anchor="middle">${d.ex}</text>`;
    if (d.pct != null) { line += `${line ? 'L' : 'M'}${x + bw / 2} ${10 + H - (d.pct / 100) * H} `; bars += `<circle cx="${x + bw / 2}" cy="${10 + H - (d.pct / 100) * H}" r="4" fill="#e07a1f"/>`; }
  });
  return `<svg viewBox="0 0 ${W + 30} ${H + 34}" class="vis chart" role="img" aria-label="Evolução semanal"><line x1="16" y1="${H + 10}" x2="${W + 24}" y2="${H + 10}" stroke="#999"/>${bars}${line ? `<path d="${line}" fill="none" stroke="#e07a1f" stroke-width="3"/>` : ''}</svg>
  <p class="legend"><span class="sw" style="background:#8ecae6"></span> exercícios por semana · <span class="sw" style="background:#e07a1f"></span> % de acertos à primeira</p>`;
}

export function conquistasScreen(root) {
  const s = getState();
  const r = s.rewards;
  const nu = nextUnlock();
  const preview = h('div', { class: 'tito-preview' });
  const drawPreview = () => { clear(preview).append(svgEl(`<div>${titoSVG({ size: 140, mood: 'festa' })}</div>`)); };
  drawPreview();
  const dominados = TOPICOS.filter(t => status(t.id).code === 'dominado').length;

  const disponiveis = unlockedColors();
  const colorRow = h('div', { class: 'swatches' }, CORES.filter(c => !c.oculta || disponiveis.includes(c)).map(c => {
    const locked = !disponiveis.includes(c);
    return h('button', { type: 'button', class: 'swatch' + (r.equipped.color === c.id ? ' on' : ''), disabled: locked || null, title: c.nome,
      style: { background: c.body }, 'aria-label': `${c.nome}${locked ? ` (precisa de ${c.stars} estrelas)` : ''}`,
      onclick: () => { r.equipped.color = c.id; save(); sfx('star'); conquistasScreenRefresh(root); } }, locked ? '🔒' : '');
  }));
  const accRow = h('div', { class: 'acc-row' },
    h('button', { type: 'button', class: 'acc' + (!r.equipped.acc ? ' on' : ''), onclick: () => { r.equipped.acc = null; save(); conquistasScreenRefresh(root); } }, '🚫', h('small', {}, 'Nada')),
    ACESSORIOS.map(a => {
      const locked = !accUnlocked(a);
      return h('button', { type: 'button', class: 'acc' + (r.equipped.acc === a.id ? ' on' : ''), disabled: locked || null, title: locked && a.comoGanhar ? a.comoGanhar : a.nome,
        onclick: () => { r.equipped.acc = a.id; save(); sfx('star'); conquistasScreenRefresh(root); } }, locked ? '🔒' : a.emoji, h('small', {}, locked ? (a.medalha ? `🏅 ${MEDALHAS.find(m => m.id === a.medalha)?.nome}` : `${a.stars} ⭐`) : a.nome));
    }));

  const amigos = friendsWithThreshold();
  root.append(topBar('🏆 As Minhas Conquistas'),
    h('section', { class: 'card stats-row' },
      stat('⭐', r.stars, 'estrelas'), stat('🏅', r.medals.length, 'medalhas'), stat('🎯', r.missions, 'missões'), stat('🦉', dominados, 'temas dominados')),
    h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', {}, `Personaliza ${mascotName()}`), h('a', { class: 'btn small ghost', href: '#/mascote' }, '🔄 Trocar de companheiro')),
      h('div', { class: 'custom' }, preview, h('div', {}, h('h3', {}, 'Cores'), colorRow, h('h3', {}, 'Acessórios'), accRow)),
      nu ? h('p', { class: 'muted' }, `Próximo desbloqueio: ${nu.emoji || '🎨'} ${nu.nome} — faltam ${nu.stars - r.stars} ⭐`) : h('p', {}, 'Desbloqueaste tudo! 🎉')),
    h('section', { class: 'card' }, h('h2', {}, 'Medalhas'),
      h('div', { class: 'medals' }, MEDALHAS.map(m => {
        const has = r.medals.includes(m.id);
        return h('div', { class: 'medal' + (has ? ' has' : '') }, h('span', { class: 'me' }, has ? m.emoji : '🔒'), h('b', {}, m.nome), h('small', {}, m.desc));
      }))),
    h('section', { class: 'card' }, h('h2', {}, `Os amigos de ${mascotName()}`),
      h('p', { class: 'muted' }, 'Ganha medalhas para conheceres novos amigos. Quando os conheces, vão aparecer nas tuas aventuras!'),
      h('div', { class: 'friends' }, amigos.map(a => {
        const has = r.medals.length >= a.medals;
        return h('div', { class: 'friend' + (has ? ' has' : '') }, has ? svgEl(`<div class="fav">${friendAvatar(a.id, 64)}</div>`) : h('span', { class: 'fe' }, '❔'), h('b', {}, has ? a.nome : `${a.medals} ${a.medals === 1 ? 'medalha' : 'medalhas'}`), has ? h('small', {}, `«${a.frase}»`) : null);
      }))),
    h('section', { class: 'card' }, h('h2', {}, 'A minha evolução'), svgEl(`<div>${weeklyChart(weekly(8))}</div>`)),
  );
}
function conquistasScreenRefresh(root) { clear(root); conquistasScreen(root); }
function stat(e, n, l) { return h('div', { class: 'stat' }, h('span', { class: 'se' }, e), h('b', {}, n), h('small', {}, l)); }
