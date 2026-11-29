// Ilustrações de Estudo do Meio em SVG gerado: corpo humano com órgãos e mapa simplificado de Portugal.

// ---------- Corpo humano (vista de frente: o lado esquerdo da criança aparece à direita) ----------
export const ORGAOS = {
  cerebro: { nome: 'Cérebro', x: 100, y: 38 },
  pulmoes: { nome: 'Pulmões', x: 80, y: 120 },
  coracao: { nome: 'Coração', x: 110, y: 140 },
  figado: { nome: 'Fígado', x: 84, y: 168 },
  estomago: { nome: 'Estômago', x: 116, y: 174 },
  rins: { nome: 'Rins', x: 100, y: 196 },
  intestinos: { nome: 'Intestinos', x: 100, y: 218 },
  bexiga: { nome: 'Bexiga', x: 100, y: 247 },
  ossos: { nome: 'Ossos', x: 62, y: 300 },
  musculos: { nome: 'Músculos', x: 144, y: 150 },
};
const ORG_SVG = {
  cerebro: '<path d="M78 38 Q78 18 100 18 Q122 18 122 38 Q122 54 100 54 Q78 54 78 38 Z" fill="#f4a6b8" stroke="#c45a78" stroke-width="2"/><path d="M86 30 q6 6 0 12 M100 22 v28 M112 30 q-6 6 0 12" stroke="#c45a78" stroke-width="1.5" fill="none"/>',
  pulmoes: '<path d="M96 108 Q72 104 70 130 Q68 152 92 150 Q97 132 96 108 Z" fill="#f7b2bd" stroke="#c0566a" stroke-width="2"/><path d="M104 108 Q128 104 130 130 Q132 152 108 150 Q103 132 104 108 Z" fill="#f7b2bd" stroke="#c0566a" stroke-width="2"/><path d="M100 96 v14 M100 110 l-6 8 M100 110 l6 8" stroke="#c0566a" stroke-width="3" fill="none"/>',
  coracao: '<path d="M110 152 C96 142 98 128 106 130 C109 131 110 134 110 134 C110 134 111 131 114 130 C122 128 124 142 110 152 Z" fill="#e0384f" stroke="#8f1d2c" stroke-width="2"/>',
  figado: '<path d="M70 162 Q92 154 104 162 Q98 176 76 176 Q68 172 70 162 Z" fill="#a0522d" stroke="#6b3214" stroke-width="2"/>',
  estomago: '<path d="M110 162 Q128 160 128 176 Q126 190 112 186 Q104 182 108 174 Q112 170 110 162 Z" fill="#f2a65a" stroke="#b5651d" stroke-width="2"/>',
  rins: '<path d="M84 186 q-10 10 0 20 q8 -4 4 -10 q4 -6 -4 -10 Z M116 186 q10 10 0 20 q-8 -4 -4 -10 q-4 -6 4 -10 Z" fill="#9b2335" stroke="#5c1420" stroke-width="2"/>',
  intestinos: '<path d="M80 206 Q100 198 120 206 Q126 220 120 232 Q100 240 80 232 Q74 220 80 206 Z" fill="#f6c6a8" stroke="#c2795a" stroke-width="2"/><path d="M86 214 q8 6 14 0 q6 -6 14 0 M86 224 q8 6 14 0 q6 -6 14 0" stroke="#c2795a" stroke-width="1.8" fill="none"/>',
  bexiga: '<ellipse cx="100" cy="247" rx="10" ry="8" fill="#ffe28a" stroke="#c9a227" stroke-width="2"/>',
};
/** Figura do corpo humano. destaque: id do órgão; mostrar: lista de órgãos a desenhar (por omissão todos). */
export function corpoSVG({ destaque = null, mostrar = null, labels = false } = {}) {
  const pele = '#f3cfb0', contorno = '#c99772';
  const silhueta = `<g fill="${pele}" stroke="${contorno}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M62 96 Q40 100 34 150 L26 236 Q24 248 34 248 Q42 246 44 236 L54 160 L60 140 Z"/>
    <path d="M138 96 Q160 100 166 150 L174 236 Q176 248 166 248 Q158 246 156 236 L146 160 L140 140 Z"/>
    <path d="M70 250 L64 372 Q64 386 78 386 Q90 386 90 374 L98 270 L102 270 L110 374 Q110 386 122 386 Q136 386 136 372 L130 250 Z"/>
    <path d="M62 96 Q100 82 138 96 L142 180 Q144 250 130 258 L70 258 Q56 250 58 180 Z"/>
    <rect x="88" y="66" width="24" height="26" rx="8"/>
    <circle cx="100" cy="40" r="32"/></g>
    <path d="M100 64 q-8 0 -10 -4 M100 64 q8 0 10 -4" stroke="${contorno}" fill="none" stroke-width="2"/>`;
  const ids = mostrar || Object.keys(ORG_SVG);
  const orgs = ids.filter(id => ORG_SVG[id]).map(id => {
    const op = destaque && destaque !== id ? 0.28 : 1;
    const glow = destaque === id ? `<circle cx="${ORGAOS[id].x}" cy="${ORGAOS[id].y}" r="30" fill="#ffd166" opacity=".45"><animate attributeName="r" values="24;32;24" dur="2s" repeatCount="indefinite"/></circle>` : '';
    return `${glow}<g opacity="${op}" data-orgao="${id}">${ORG_SVG[id]}</g>`;
  }).join('');
  const lbl = labels ? ids.filter(id => ORG_SVG[id]).map(id => `<text x="${ORGAOS[id].x < 100 ? 4 : 196}" y="${ORGAOS[id].y + 4}" font-size="11" text-anchor="${ORGAOS[id].x < 100 ? 'start' : 'end'}" fill="#333">${ORGAOS[id].nome}</text>`).join('') : '';
  return `<svg viewBox="0 0 200 392" class="vis corpo" role="img" aria-label="Corpo humano${destaque ? ' com ' + ORGAOS[destaque]?.nome + ' destacado' : ''}">${silhueta}${orgs}${lbl}</svg>`;
}

// ---------- Mapa simplificado de Portugal e da Península Ibérica ----------
const PT = '92,42 112,36 128,40 146,46 150,60 142,78 150,96 146,118 150,140 146,160 152,180 148,200 150,222 144,236 124,239 104,241 96,233 100,215 92,196 86,177 90,160 80,150 84,132 78,110 84,88 88,64';
const ES = '86,18 290,18 290,262 160,262 144,236 150,222 148,200 152,180 146,160 150,140 146,118 150,96 142,78 150,60 146,46 128,40 112,36 92,42';
export const REGIOES = {
  norte: { nome: 'Norte', x: 118, y: 62 }, centro: { nome: 'Centro', x: 120, y: 120 }, lisboa: { nome: 'Lisboa', x: 92, y: 160 },
  alentejo: { nome: 'Alentejo', x: 126, y: 190 }, algarve: { nome: 'Algarve', x: 122, y: 233 },
  acores: { nome: 'Açores', x: 36, y: 86 }, madeira: { nome: 'Madeira', x: 34, y: 222 },
  espanha: { nome: 'Espanha', x: 220, y: 140 }, oceano: { nome: 'Oceano Atlântico', x: 40, y: 178 }, continente: { nome: 'Portugal continental', x: 66, y: 118 },
};
/** Mapa. destaque: região a realçar; labels: mostrar nomes. */
export function ptmapSVG({ destaque = null, labels = false } = {}) {
  const on = (r) => destaque === r || (destaque === 'continente' && ['norte', 'centro', 'lisboa', 'alentejo', 'algarve'].includes(r));
  const fill = (r, base) => (on(r) ? '#ffb703' : base);
  const bands = [['norte', 30, 95], ['centro', 95, 148], ['alentejo', 148, 225], ['algarve', 225, 246]];
  const ptBands = bands.map(([r, y1, y2]) => `<rect x="60" y="${y1}" width="100" height="${y2 - y1}" fill="${fill(r, '#7cc576')}" clip-path="url(#ptclip)"/>`).join('')
    + `<rect x="60" y="148" width="50" height="28" fill="${fill('lisboa', '#8fd18a')}" clip-path="url(#ptclip)"/>`;
  const sep = '<g stroke="#2f6b2a" stroke-width="1" stroke-dasharray="3 2" fill="none" clip-path="url(#ptclip)"><path d="M60 95 H160 M60 148 H160 M60 225 H160 M110 148 V176 M60 176 H110"/></g>';
  const islands = (cx, cy, pts, r) => pts.map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}"/>`).join('');
  const acores = `<g fill="${fill('acores', '#7cc576')}" stroke="#2f6b2a">${islands(14, 80, [[0, 0], [10, -4], [24, 4], [30, 8], [36, 2], [42, 10], [48, 6], [54, 14], [60, 12]], 3.2)}</g>`;
  const madeira = `<g fill="${fill('madeira', '#7cc576')}" stroke="#2f6b2a"><ellipse cx="30" cy="222" rx="9" ry="5"/><circle cx="46" cy="214" r="3"/></g>`;
  const L = (r, txt, size = 11) => (labels ? `<text x="${REGIOES[r].x}" y="${REGIOES[r].y}" font-size="${size}" text-anchor="middle" font-weight="700" fill="#1d2433">${txt}</text>` : '');
  const ocean = destaque === 'oceano' ? '#7ec8f0' : '#bfe4f7';
  return `<svg viewBox="0 0 300 280" class="vis ptmap" role="img" aria-label="Mapa de Portugal${destaque ? ', com ' + (REGIOES[destaque]?.nome || '') + ' destacado' : ''}">
    <defs><clipPath id="ptclip"><polygon points="${PT}"/></clipPath></defs>
    <rect width="300" height="280" fill="${ocean}"/>
    <polygon points="${ES}" fill="${fill('espanha', '#e9dcc0')}" stroke="#a08c5b" stroke-width="1.5"/>
    ${ptBands}${sep}<polygon points="${PT}" fill="none" stroke="#2f6b2a" stroke-width="2"/>
    <rect x="6" y="64" width="70" height="40" rx="6" fill="none" stroke="#5a8fb3" stroke-dasharray="4 3"/>
    <rect x="12" y="204" width="46" height="30" rx="6" fill="none" stroke="#5a8fb3" stroke-dasharray="4 3"/>
    ${acores}${madeira}
    <g transform="translate(270 40)"><path d="M0 -14 L5 0 L0 -4 L-5 0 Z" fill="#1d2433"/><text y="12" font-size="11" text-anchor="middle" font-weight="800">N</text></g>
    ${L('norte', 'Norte')}${L('centro', 'Centro')}${L('lisboa', 'Lisboa', 9)}${L('alentejo', 'Alentejo')}${L('algarve', 'Algarve', 9)}
    ${L('acores', 'Açores', 10)}${L('madeira', 'Madeira', 10)}${L('espanha', 'ESPANHA', 14)}${labels ? '<text x="40" y="150" font-size="10" text-anchor="middle" fill="#2c5d7c" transform="rotate(-80 40 150)">OCEANO ATLÂNTICO</text>' : ''}
  </svg>`;
}
