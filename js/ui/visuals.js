// Ilustrações em SVG gerado (funcionam offline, nítidas em qualquer ecrã).
import { esc } from './dom.js';
import { moneyLabel, MESES } from '../gen/util.js';
import { corpoSVG, ptmapSVG } from './em-visuals.js';

const svg = (vb, body, cls = '', label = '') =>
  `<svg viewBox="${vb}" class="vis ${cls}" role="img" ${label ? `aria-label="${esc(label)}"` : 'aria-hidden="true"'} preserveAspectRatio="xMidYMid meet">${body}</svg>`;

// ---------- Base 10 (MAB) ----------
function base10Parts(n, x0 = 0) {
  const c = Math.floor(n / 100), d = Math.floor((n % 100) / 10), u = n % 10;
  let x = x0, out = '';
  for (let i = 0; i < c; i++) {
    out += `<g transform="translate(${x} 0)"><rect width="50" height="50" rx="2" fill="#f4b942" stroke="#b07f12"/>`;
    for (let k = 1; k < 10; k++) out += `<path d="M${k * 5} 0V50M0 ${k * 5}H50" stroke="#b07f12" stroke-width=".4"/>`;
    out += '</g>'; x += 56;
  }
  for (let i = 0; i < d; i++) {
    out += `<g transform="translate(${x} 0)"><rect width="6" height="50" rx="1" fill="#4aa3df" stroke="#1f6fa5"/>`;
    for (let k = 1; k < 10; k++) out += `<path d="M0 ${k * 5}H6" stroke="#1f6fa5" stroke-width=".5"/>`;
    out += '</g>'; x += 9;
  }
  if (d) x += 4;
  for (let i = 0; i < u; i++) {
    const col = Math.floor(i / 5), row = i % 5;
    out += `<rect x="${x + col * 8}" y="${row * 10 + 2}" width="6" height="6" rx="1" fill="#6cc070" stroke="#2f7d33"/>`;
  }
  if (u) x += Math.ceil(u / 5) * 8;
  return { out, w: x };
}
function base10(n) { const { out, w } = base10Parts(n); return svg(`-4 -4 ${Math.max(w, 20) + 8} 60`, out, 'b10', `${n} em material de base 10`); }
function base10pair({ a, b }) {
  const A = base10Parts(a), B = base10Parts(b, A.w + 30);
  return svg(`-4 -4 ${B.w + 8} 60`, A.out + `<text x="${A.w + 10}" y="32" font-size="22" font-weight="700" fill="currentColor">+</text>` + B.out, 'b10', `${a} mais ${b}`);
}

// ---------- Dinheiro ----------
const COIN_STYLE = {
  1: ['#c9824a', 15], 2: ['#c9824a', 17], 5: ['#c9824a', 19], 10: ['#e1b941', 18], 20: ['#e1b941', 20], 50: ['#e1b941', 22],
  100: ['bi1', 21], 200: ['bi2', 24],
};
const NOTE_COLOR = { 500: '#9aa5ad', 1000: '#e0817b', 2000: '#6a9fd8', 5000: '#f0a35e' };
function coin(v, x, y) {
  if (v >= 500) {
    return `<g transform="translate(${x} ${y - 22})"><rect width="76" height="42" rx="4" fill="${NOTE_COLOR[v] || '#9aa5ad'}" stroke="#555" stroke-width=".8"/><rect x="5" y="5" width="66" height="32" rx="3" fill="none" stroke="#fff" stroke-opacity=".6"/><text x="38" y="28" font-size="16" font-weight="800" text-anchor="middle" fill="#1d2433">${v / 100} €</text></g>`;
  }
  const [c, r] = COIN_STYLE[v];
  let body;
  // 1 €: centro prateado, anel dourado · 2 €: centro dourado, anel prateado
  if (c === 'bi1') body = `<circle r="${r}" fill="#e1b941" stroke="#a88a20"/><circle r="${r - 6}" fill="#d9d9d9" stroke="#888"/>`;
  else if (c === 'bi2') body = `<circle r="${r}" fill="#d9d9d9" stroke="#888"/><circle r="${r - 6}" fill="#e1b941" stroke="#a88a20"/>`;
  else body = `<circle r="${r}" fill="${c}" stroke="#7a5a2c"/><circle r="${r - 3}" fill="none" stroke="#fff" stroke-opacity=".35"/>`;
  return `<g transform="translate(${x + 24} ${y})">${body}<text y="5" font-size="${v >= 100 ? 13 : 11}" font-weight="800" text-anchor="middle" fill="#1d2433">${moneyLabel(v).replace(' ', '')}</text></g>`;
}
function coins({ items }) {
  let x = 0, out = '';
  for (const v of items) { out += coin(v, x, 26); x += v >= 500 ? 84 : 52; }
  return svg(`0 0 ${Math.max(x, 52)} 52`, out, 'coins', 'Moedas: ' + items.map(moneyLabel).join(', '));
}
export function coinSVG(v) { const w = v >= 500 ? 80 : 50; return svg(`0 0 ${w} 52`, coin(v, v >= 500 ? 2 : 1, 26), 'coin', moneyLabel(v)); }

// ---------- Relógio ----------
export function clockSVG(h, m, { interactive = false } = {}) {
  let ticks = '';
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    ticks += `<text x="${100 + 72 * Math.cos(a)}" y="${100 + 72 * Math.sin(a) + 8}" text-anchor="middle" font-size="22" font-weight="700" fill="#2b2b38">${i}</text>`;
  }
  for (let i = 0; i < 60; i++) {
    const a = (i * 6) * Math.PI / 180, r1 = i % 5 ? 88 : 84;
    ticks += `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + 92 * Math.sin(a)}" y2="${100 - 92 * Math.cos(a)}" stroke="#2b2b38" stroke-width="${i % 5 ? 1 : 2.5}"/>`;
  }
  const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
  return svg('0 0 200 200', `<circle cx="100" cy="100" r="96" fill="#fff" stroke="#2b2b38" stroke-width="5"/>${ticks}
    <g class="hand-m" data-hand="m" transform="rotate(${ma} 100 100)"><line x1="100" y1="100" x2="100" y2="22" stroke="#3b7dd8" stroke-width="6" stroke-linecap="round"/>${interactive ? '<circle cx="100" cy="28" r="16" fill="#3b7dd8" opacity=".15"/>' : ''}</g>
    <g class="hand-h" data-hand="h" transform="rotate(${ha} 100 100)"><line x1="100" y1="100" x2="100" y2="52" stroke="#e05a47" stroke-width="9" stroke-linecap="round"/>${interactive ? '<circle cx="100" cy="56" r="16" fill="#e05a47" opacity=".15"/>' : ''}</g>
    <circle cx="100" cy="100" r="6" fill="#2b2b38"/>`, 'clock', 'Relógio de ponteiros');
}

// ---------- Geometria ----------
const SHAPES = {
  triangulo: '<polygon points="100,20 180,160 20,160"/>',
  quadrado: '<rect x="40" y="30" width="120" height="120"/>',
  retangulo: '<rect x="15" y="50" width="170" height="90"/>',
  circulo: '<circle cx="100" cy="95" r="70"/>',
  pentagono: '<polygon points="100,20 176,75 147,160 53,160 24,75"/>',
  hexagono: '<polygon points="60,25 140,25 180,95 140,165 60,165 20,95"/>',
};
function shape({ shape: s }) { return svg('0 0 200 185', `<g fill="#ffd166" stroke="#e07a1f" stroke-width="5" stroke-linejoin="round">${SHAPES[s]}</g>`, 'shape'); }

const SOLIDS = {
  cubo: '<polygon points="50,70 120,70 120,140 50,140" fill="#8ecae6"/><polygon points="50,70 80,45 150,45 120,70" fill="#bde0f0"/><polygon points="120,70 150,45 150,115 120,140" fill="#5fa8cf"/>',
  paralelepipedo: '<polygon points="25,80 135,80 135,145 25,145" fill="#f4a261"/><polygon points="25,80 60,55 170,55 135,80" fill="#f8c290"/><polygon points="135,80 170,55 170,120 135,145" fill="#d9823f"/>',
  esfera: '<defs><radialGradient id="gs" cx=".35" cy=".35"><stop offset="0" stop-color="#ffe8f0"/><stop offset="1" stop-color="#e76f9a"/></radialGradient></defs><circle cx="100" cy="95" r="62" fill="url(#gs)"/><ellipse cx="100" cy="95" rx="62" ry="16" fill="none" stroke="#b9476f" stroke-dasharray="5 4" opacity=".5"/>',
  cilindro: '<path d="M50 50 V140 A50 15 0 0 0 150 140 V50" fill="#90be6d"/><ellipse cx="100" cy="50" rx="50" ry="15" fill="#c5e3a9"/><ellipse cx="100" cy="140" rx="50" ry="15" fill="none" stroke="#5c8a3c" stroke-dasharray="5 4" opacity=".6"/>',
  cone: '<path d="M100 25 L45 145 A55 16 0 0 0 155 145 Z" fill="#f9c74f"/><ellipse cx="100" cy="145" rx="55" ry="16" fill="#f3a712" opacity=".7"/>',
  piramide: '<polygon points="100,25 40,135 110,160" fill="#e9c46a"/><polygon points="100,25 110,160 165,125" fill="#c9a03f"/><path d="M40 135 L95 115 L165 125" fill="none" stroke="#8a6d22" stroke-dasharray="5 4" opacity=".6"/>',
};
function solid({ solid: s }) { return svg('0 0 200 180', `<g stroke="#333" stroke-width="2" stroke-linejoin="round">${SOLIDS[s]}</g>`, 'solid'); }

function robot({ dir }) {
  const rot = [0, 90, 180, 270][dir];
  return svg('0 0 120 120', `<g transform="rotate(${rot} 60 60)"><rect x="30" y="36" width="60" height="56" rx="12" fill="#7aa5d6" stroke="#2c4f7c" stroke-width="3"/>
    <circle cx="48" cy="56" r="7" fill="#fff"/><circle cx="72" cy="56" r="7" fill="#fff"/><circle cx="48" cy="56" r="3" fill="#222"/><circle cx="72" cy="56" r="3" fill="#222"/>
    <path d="M60 8 L44 30 L76 30 Z" fill="#e05a47"/><rect x="40" y="76" width="40" height="6" rx="3" fill="#2c4f7c"/></g>`, 'robot', 'Robô');
}

// ---------- Quantidades ----------
function groups({ groups: g, each, emoji }) {
  const cols = Math.min(g, 5);
  return `<div class="groups" style="--cols:${cols}">${Array.from({ length: g }, () => `<div class="grp">${emoji.repeat(each)}</div>`).join('')}</div>`;
}
function array({ rows, cols, emoji }) {
  return `<div class="arr" style="--cols:${cols}">${Array.from({ length: rows * cols }, () => `<span>${emoji}</span>`).join('')}</div>`;
}
function pairs({ n }) {
  const ps = [];
  for (let i = 0; i < n; i += 2) ps.push(`<span class="pair">${i + 1 < n ? '🧦🧦' : '🧦'}</span>`);
  return `<div class="emoji-line">${ps.join(' ')}</div>`;
}
function fraction({ parts, shaded, shape: s }) {
  let body = '';
  if (s === 'circle') {
    for (let i = 0; i < parts; i++) {
      const a0 = (i / parts) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / parts) * 2 * Math.PI - Math.PI / 2;
      const p = parts === 1 ? '<circle cx="80" cy="80" r="70"/>' : `<path d="M80 80 L${80 + 70 * Math.cos(a0)} ${80 + 70 * Math.sin(a0)} A70 70 0 ${parts === 1 ? 1 : 0} 1 ${80 + 70 * Math.cos(a1)} ${80 + 70 * Math.sin(a1)} Z"/>`;
      body += p.replace(/^<(\w+)/, `<$1 fill="${i < shaded ? '#ff8c42' : '#fff'}"`);
    }
    return svg('0 0 160 160', `<g stroke="#333" stroke-width="2.5">${body}</g>`, 'frac');
  }
  const w = 240 / parts;
  for (let i = 0; i < parts; i++) body += `<rect x="${i * w}" y="0" width="${w}" height="60" fill="${i < shaded ? '#ff8c42' : '#fff'}"/>`;
  return svg('-3 -3 246 66', `<g stroke="#333" stroke-width="2.5">${body}</g>`, 'frac bar');
}
function fractionpair({ a, b }) {
  return `<div class="row center gap">${fraction({ parts: a, shaded: 1, shape: 'circle' })}${fraction({ parts: b, shaded: 1, shape: 'circle' })}</div>`;
}
function grid({ w, h, cells }) {
  const set = new Set(cells.map(c => c.join(',')));
  let out = '';
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out += `<rect x="${x * 30}" y="${y * 30}" width="30" height="30" fill="${set.has(x + ',' + y) ? '#7bc96f' : 'none'}" stroke="${set.has(x + ',' + y) ? '#2f7d33' : '#ddd'}" stroke-width="2"/>`;
  return svg(`-2 -2 ${w * 30 + 4} ${h * 30 + 4}`, out, 'grid');
}
function ruler({ cm, emoji }) {
  const U = 26, L = 16;
  let out = `<rect x="0" y="40" width="${L * U + 20}" height="44" rx="4" fill="#fde68a" stroke="#b4891d"/>`;
  for (let i = 0; i <= L; i++) {
    out += `<line x1="${10 + i * U}" y1="40" x2="${10 + i * U}" y2="58" stroke="#333" stroke-width="2"/><text x="${10 + i * U}" y="76" font-size="13" text-anchor="middle">${i}</text>`;
    if (i < L) out += `<line x1="${10 + i * U + U / 2}" y1="40" x2="${10 + i * U + U / 2}" y2="50" stroke="#333"/>`;
  }
  out += `<rect x="10" y="14" width="${cm * U}" height="18" rx="9" fill="#7aa5d6" stroke="#2c4f7c" stroke-width="2"/><text x="${10 + cm * U / 2}" y="29" font-size="16" text-anchor="middle">${emoji}</text>`;
  return svg(`-2 0 ${L * U + 24} 88`, out, 'ruler');
}
function numberline({ from, to, mark, jumps, step = 1 }) {
  const n = Math.round((to - from) / step);
  const W = 320, s = W / Math.max(n, 1);
  let out = `<line x1="10" y1="50" x2="${W + 10}" y2="50" stroke="#333" stroke-width="2"/>`;
  const labelEvery = n > 12 ? Math.ceil(n / 10) : 1;
  for (let i = 0; i <= n; i++) {
    const v = from + i * step, x = 10 + i * s;
    out += `<line x1="${x}" y1="44" x2="${x}" y2="56" stroke="#333"/>`;
    if (i % labelEvery === 0 || v === mark || i === n) out += `<text x="${x}" y="74" font-size="12" text-anchor="middle" font-weight="${v === mark ? 800 : 400}">${v}</text>`;
    if (v === mark) out += `<circle cx="${x}" cy="50" r="7" fill="#e05a47"/>`;
  }
  if (jumps) for (let j = 0; j < jumps.length - 1; j++) {
    const x1 = 10 + (jumps[j] - from) / step * s, x2 = 10 + (jumps[j + 1] - from) / step * s;
    const mid = (x1 + x2) / 2, d = jumps[j + 1] - jumps[j];
    out += `<path d="M${x1} 46 Q${mid} 6 ${x2} 46" fill="none" stroke="#3b7dd8" stroke-width="2.5" marker-end="url(#ar)"/><text x="${mid}" y="16" font-size="12" text-anchor="middle" fill="#3b7dd8" font-weight="700">${d > 0 ? '+' : '−'}${Math.abs(d)}</text>`;
  }
  return svg(`0 0 ${W + 20} 82`, `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#3b7dd8"/></marker></defs>` + out, 'nl');
}
function calendar({ year, month, highlight }) {
  const first = (new Date(year, month, 1).getDay() + 6) % 7; // segunda = 0
  const days = new Date(year, month + 1, 0).getDate();
  const head = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'].map(d => `<th>${d}</th>`).join('');
  let cells = '', d = 1;
  for (let r = 0; r < 6 && d <= days; r++) {
    cells += '<tr>';
    for (let c = 0; c < 7; c++) {
      if ((r === 0 && c < first) || d > days) cells += '<td></td>';
      else { cells += `<td class="${d === highlight ? 'hl' : ''}${c >= 5 ? ' we' : ''}">${d}</td>`; d++; }
    }
    cells += '</tr>';
  }
  return `<table class="cal"><caption>${MESES[month]} ${year}</caption><thead><tr>${head}</tr></thead><tbody>${cells}</tbody></table>`;
}
function pictogram({ title, rows, unit }) {
  const body = rows.map(r => `<tr><th>${esc(r.label)}</th><td class="pic">${r.emoji.repeat(Math.round(r.value / unit))}</td></tr>`).join('');
  return `<table class="data"><caption>${esc(title)}</caption>${body}</table><p class="legend">Legenda: ${rows[0].emoji} = ${unit} ${unit === 1 ? 'criança' : 'crianças'}</p>`;
}
function table({ title, rows }) {
  return `<table class="data freq"><caption>${esc(title)}</caption><thead><tr><th>Opção</th><th>Frequência absoluta</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.emoji} ${esc(r.label)}</td><td>${r.value}</td></tr>`).join('')}</tbody></table>`;
}
function bars({ title, rows }) {
  const max = Math.max(...rows.map(r => r.value));
  const top = Math.ceil(max / 5) * 5 || 5;
  const H = 150, bw = 44, gap = 22;
  let out = '';
  const stepV = top <= 10 ? 1 : top <= 25 ? 5 : 5;
  for (let v = 0; v <= top; v += stepV) {
    const y = 10 + H - (v / top) * H;
    out += `<line x1="34" y1="${y}" x2="${40 + rows.length * (bw + gap)}" y2="${y}" stroke="#ddd"/><text x="28" y="${y + 4}" font-size="11" text-anchor="end">${v}</text>`;
  }
  rows.forEach((r, i) => {
    const x = 46 + i * (bw + gap), hgt = (r.value / top) * H;
    out += `<rect x="${x}" y="${10 + H - hgt}" width="${bw}" height="${hgt}" rx="3" fill="${['#5b9bd5', '#f0a04b', '#5cb85c', '#e87ca8'][i % 4]}"/><text x="${x + bw / 2}" y="${H + 30}" font-size="11" text-anchor="middle">${esc(r.label)}</text><text x="${x + bw / 2}" y="${H + 46}" font-size="15" text-anchor="middle">${r.emoji}</text>`;
  });
  return `<p class="chart-title">${esc(title)}</p>` + svg(`0 0 ${50 + rows.length * (bw + gap)} ${H + 54}`, out, 'bars');
}
function shop({ items }) {
  return `<div class="shop">${items.map(i => `<div class="shop-item"><span class="em">${i.emoji}</span><span>${esc(i.nome)}</span><b>${(i.preco / 100).toFixed(2).replace('.', ',')} €</b></div>`).join('')}</div>`;
}

const R = { corpo: v => corpoSVG(v), ptmap: v => ptmapSVG(v), base10: v => base10(v.n), base10pair, coins, clock: v => clockSVG(v.h, v.m), shape, solid, robot, groups, array, pairs, fraction, fractionpair, grid, ruler, numberline, calendar, pictogram, table, bars, shop,
  emoji: v => `<div class="emoji-line">${esc(v.text)}</div>` };

/** Devolve HTML para um descritor visual. */
export function visualHTML(v) {
  if (!v) return '';
  const f = R[v.kind];
  return f ? `<div class="visual v-${v.kind}">${f(v)}</div>` : '';
}
