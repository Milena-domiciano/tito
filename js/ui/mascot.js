// Mascotes originais desenhados em SVG: a criança escolhe o seu companheiro (com cores e acessórios
// desbloqueáveis) e os outros personagens tornam-se «amigos» que aparecem de vez em quando nas sessões.
import { CORES, MASCOTES, AMIGOS, unlockedFriends } from '../core/rewards.js';
import { getState } from '../core/store.js';
import { h, svgEl } from './dom.js';

// Acessórios desenhados para a mesma grelha (olhos em 45,50 e 75,50; topo da cabeça ≈ y 20)
const ACC = {
  laco: '<g transform="translate(60 22)"><path d="M0 0 L-14 -8 L-14 8 Z M0 0 L14 -8 L14 8 Z" fill="#e5487a"/><circle r="4" fill="#c2335f"/></g>',
  oculos: '<g fill="none" stroke="#333" stroke-width="3"><circle cx="45" cy="50" r="13"/><circle cx="75" cy="50" r="13"/><path d="M58 50 h4"/></g>',
  festa: '<g><path d="M60 -8 L44 24 L76 24 Z" fill="#7bc96f"/><path d="M52 8 l16 0 M48 16 l24 0" stroke="#fff" stroke-width="3"/><circle cx="60" cy="-9" r="5" fill="#ffd34d"/></g>',
  cachecol: '<g><path d="M30 80 Q60 92 90 80 L90 90 Q60 102 30 90 Z" fill="#e05a47"/><rect x="72" y="86" width="10" height="24" rx="3" fill="#e05a47"/><path d="M74 96h6M74 102h6" stroke="#fff" stroke-width="2"/></g>',
  auscultadores: '<g fill="none"><path d="M24 50 Q24 10 60 10 Q96 10 96 50" stroke="#444" stroke-width="5"/><rect x="16" y="42" width="12" height="22" rx="5" fill="#ff6b6b"/><rect x="92" y="42" width="12" height="22" rx="5" fill="#ff6b6b"/></g>',
  bone: '<g><path d="M34 26 Q60 -2 86 26 Z" fill="#3b7dd8"/><path d="M80 24 Q102 22 106 30 L82 30 Z" fill="#2c62ad"/><circle cx="60" cy="10" r="3" fill="#2c62ad"/></g>',
  coroa: '<g><path d="M40 24 L42 4 L52 16 L60 0 L68 16 L78 4 L80 24 Z" fill="#f5c518" stroke="#d49e00" stroke-width="2"/><circle cx="60" cy="16" r="3" fill="#e5487a"/></g>',
  capelo: '<g><path d="M30 14 L60 2 L90 14 L60 26 Z" fill="#2d2d3a"/><rect x="46" y="18" width="28" height="10" fill="#2d2d3a"/><path d="M86 15 L86 32" stroke="#f5c518" stroke-width="2"/><circle cx="86" cy="34" r="3" fill="#f5c518"/></g>',
  oculos_sol: '<g><rect x="30" y="41" width="28" height="18" rx="8" fill="#23232e"/><rect x="62" y="41" width="28" height="18" rx="8" fill="#23232e"/><path d="M58 49 h4" stroke="#23232e" stroke-width="3"/><path d="M35 46 l8 -2 M67 46 l8 -2" stroke="#fff" stroke-width="2" opacity=".55"/></g>',
  flor: '<g transform="translate(34 22)">' + [0, 72, 144, 216, 288].map(r => `<circle cx="${(8 * Math.cos(r * Math.PI / 180)).toFixed(1)}" cy="${(8 * Math.sin(r * Math.PI / 180)).toFixed(1)}" r="6" fill="#ff8fb1"/>`).join('') + '<circle r="5" fill="#ffd34d"/></g>',
  papillon: '<g transform="translate(60 82)"><path d="M0 0 L-14 -8 L-14 8 Z M0 0 L14 -8 L14 8 Z" fill="#3b7dd8"/><circle r="4" fill="#2c62ad"/><circle cx="-8" cy="0" r="1.6" fill="#fff"/><circle cx="8" cy="0" r="1.6" fill="#fff"/></g>',
  gorro: '<g><path d="M30 30 Q60 -6 90 30 Z" fill="#e05a47"/><path d="M40 16 l6 10 M52 8 l4 14 M68 8 l-4 14 M80 16 l-6 10" stroke="#fff" stroke-width="2" opacity=".5"/><rect x="28" y="24" width="64" height="10" rx="5" fill="#f5f5f5"/><circle cx="60" cy="0" r="7" fill="#f5f5f5"/></g>',
  medalha: '<g><path d="M50 74 L58 96 M70 74 L62 96" stroke="#3b7dd8" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="100" r="9" fill="#f5c518" stroke="#d49e00" stroke-width="2"/><path d="M60 95 l1.6 3.4 3.6.4 -2.7 2.4.8 3.6 -3.3-1.9 -3.3 1.9.8-3.6 -2.7-2.4 3.6-.4z" fill="#fff6c2"/></g>',
  cozinheiro: '<g><rect x="42" y="12" width="36" height="14" rx="2" fill="#fff" stroke="#c9c9d2" stroke-width="1.5"/><path d="M40 14 Q32 -4 48 -2 Q52 -14 64 -7 Q78 -12 80 4 Q88 12 80 14 Z" fill="#fff" stroke="#c9c9d2" stroke-width="1.5"/></g>',
  pirata: '<g><path d="M24 28 Q60 -16 96 28 Q60 18 24 28 Z" fill="#2d2d3a"/><circle cx="60" cy="13" r="5" fill="#fff"/><path d="M55 20 l10 -4 M55 16 l10 4" stroke="#fff" stroke-width="1.6"/><path d="M26 28 Q60 20 94 28" stroke="#f5c518" stroke-width="2" fill="none"/></g>',
  tiara: '<g><path d="M36 28 Q60 14 84 28" stroke="#c9a0ff" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="42" y="24" font-size="11" text-anchor="middle" fill="#f5c518">★</text><text x="60" y="17" font-size="15" text-anchor="middle" fill="#f5c518">★</text><text x="78" y="24" font-size="11" text-anchor="middle" fill="#f5c518">★</text></g>',
  lupa: '<g><path d="M93 102 L82 116" stroke="#6b4f2a" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="92" r="12" fill="#cde8ff" fill-opacity=".55" stroke="#6b4f2a" stroke-width="4"/><path d="M94 86 q4 -3 8 0" stroke="#fff" stroke-width="2" fill="none"/></g>',
  protecao: '<g><rect x="28" y="38" width="64" height="24" rx="12" fill="#9ad0ff" fill-opacity=".45" stroke="#2c62ad" stroke-width="3"/><path d="M60 40 V60" stroke="#2c62ad" stroke-width="2"/><path d="M28 50 H16 M92 50 H104" stroke="#2c62ad" stroke-width="4" stroke-linecap="round"/></g>',
};

// Corpo de cada mascote (sem olhos). b = cor principal, l = cor clara.
const BODY = {
  tito: (b, l, festa) => `<path d="M28 40 L26 4 L52 26 Z M92 40 L94 4 L68 26 Z" fill="${b}"/>
    ${festa ? `<path d="M22 70 Q4 46 14 36 Q26 54 32 66 Z" fill="${b}"/><path d="M98 70 Q116 46 106 36 Q94 54 88 66 Z" fill="${b}"/>`
      : `<path d="M24 64 Q10 88 26 108 Q30 86 34 72 Z" fill="${b}" opacity=".85"/><path d="M96 64 Q110 88 94 108 Q90 86 86 72 Z" fill="${b}" opacity=".85"/>`}
    <ellipse cx="60" cy="72" rx="38" ry="46" fill="${b}"/><ellipse cx="60" cy="88" rx="24" ry="28" fill="${l}"/>
    <path d="M50 84 q5 4 10 0 q5 4 10 0 M46 96 q7 5 14 0 q7 5 14 0" stroke="${b}" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M46 116 l-4 8 M50 117 l0 8 M54 116 l4 8 M66 116 l-4 8 M70 117 l0 8 M74 116 l4 8" stroke="#f29c38" stroke-width="3" stroke-linecap="round"/>`,
  rui: (b, l, festa) => `<path d="M88 104 Q122 92 112 58 Q108 84 84 96 Z" fill="${b}"/><path d="M112 58 Q116 70 108 76 Q104 66 112 58 Z" fill="#fff"/>
    <ellipse cx="60" cy="94" rx="30" ry="26" fill="${b}"/><ellipse cx="60" cy="98" rx="17" ry="18" fill="#fff"/>
    <path d="M30 40 L26 2 L54 28 Z M90 40 L94 2 L66 28 Z" fill="${b}"/><path d="M33 32 L31 12 L46 26 Z M87 32 L89 12 L74 26 Z" fill="#3a2a22"/>
    <ellipse cx="60" cy="54" rx="36" ry="30" fill="${b}"/><path d="M34 62 Q60 92 86 62 Q74 70 60 70 Q46 70 34 62 Z" fill="#fff"/>
    ${festa ? '<path d="M30 92 L14 70 M90 92 L106 70" stroke="' + b + '" stroke-width="9" stroke-linecap="round"/>' : ''}
    <path d="M48 118 v6 M56 118 v6 M64 118 v6 M72 118 v6" stroke="#3a2a22" stroke-width="5" stroke-linecap="round"/>`,
  tina: (b, l, festa) => `<path d="M26 112 l-6 10 M40 116 l-2 10 M80 116 l2 10 M94 112 l6 10" stroke="#8cc47a" stroke-width="9" stroke-linecap="round"/>
    <path d="M14 108 Q14 64 60 62 Q106 64 106 108 Z" fill="${b}"/>
    <path d="M36 106 L44 80 L60 74 L76 80 L84 106 M44 80 L30 92 M76 80 L90 92 M60 74 L60 66" stroke="${l}" stroke-width="3" fill="none" opacity=".8"/>
    <rect x="12" y="104" width="96" height="8" rx="4" fill="${l}"/>
    ${festa ? '<path d="M20 86 L6 66 M100 86 L114 66" stroke="#8cc47a" stroke-width="9" stroke-linecap="round"/>' : ''}
    <ellipse cx="60" cy="50" rx="32" ry="28" fill="#a7d98f"/><path d="M48 30 q12 -6 24 0" stroke="#7fb86b" stroke-width="2" fill="none"/>`,
  olavo: (b, l, festa) => `${[18, 34, 50, 70, 86, 102].map((x, i) => `<path d="M${x + (i < 3 ? 8 : -8)} 84 Q${x} 104 ${x + (i % 2 ? 8 : -8)} 118 Q${x + (i % 2 ? 14 : -14)} 124 ${x + (i % 2 ? 12 : -12)} ${festa && (i === 0 || i === 5) ? 70 : 112}" stroke="${b}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
    <ellipse cx="60" cy="56" rx="42" ry="40" fill="${b}"/><ellipse cx="60" cy="40" rx="26" ry="14" fill="${l}" opacity=".35"/>
    <circle cx="30" cy="34" r="4" fill="${l}" opacity=".7"/><circle cx="92" cy="40" r="5" fill="${l}" opacity=".7"/><circle cx="84" cy="24" r="3" fill="${l}" opacity=".7"/>`,
  dina: (b, l, festa) => `<path d="M60 22 Q82 0 84 30 Z" fill="${b}"/>
    <path d="M90 104 Q118 112 116 126 Q104 116 86 118 Z M30 104 Q2 112 4 126 Q16 116 34 118 Z" fill="${b}"/>
    ${festa ? `<path d="M22 70 Q2 54 8 40 Q22 56 32 66 Z M98 70 Q118 54 112 40 Q98 56 88 66 Z" fill="${b}"/>` : `<path d="M24 76 Q4 88 10 102 Q22 90 30 84 Z M96 76 Q116 88 110 102 Q98 90 90 84 Z" fill="${b}"/>`}
    <ellipse cx="60" cy="70" rx="40" ry="48" fill="${b}"/><ellipse cx="60" cy="92" rx="26" ry="24" fill="${l}"/>
    <ellipse cx="60" cy="74" rx="17" ry="10" fill="${l}"/><circle cx="60" cy="24" r="3" fill="${l}" opacity=".7"/>`,
};
const MOUTH = {
  tito: (festa) => festa ? '<path d="M52 66 L60 78 L68 66 Z" fill="#f29c38"/><path d="M55 70 L65 70" stroke="#c96f12" stroke-width="2"/>' : '<path d="M53 63 L60 74 L67 63 Z" fill="#f29c38"/>',
  rui: (festa) => `<ellipse cx="60" cy="66" rx="5" ry="4" fill="#2b2b38"/><path d="M52 72 Q60 ${festa ? 82 : 78} 68 72" stroke="#2b2b38" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  tina: (festa) => `<path d="M48 64 Q60 ${festa ? 78 : 72} 72 64" stroke="#2b2b38" stroke-width="3" fill="${festa ? '#c0392b' : 'none'}" stroke-linecap="round"/>`,
  olavo: (festa) => `<path d="M50 70 Q60 ${festa ? 82 : 77} 70 70" stroke="#2b2b38" stroke-width="3" fill="${festa ? '#c0392b' : 'none'}" stroke-linecap="round"/>`,
  dina: (festa) => `<path d="M48 78 Q60 ${festa ? 88 : 84} 72 78" stroke="#2b2b38" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
};

const mascotId = () => { const m = getState()?.rewards.mascot; return MASCOTES[m] ? m : 'tito'; };

/** SVG de um mascote. who: id do mascote (por omissão o escolhido pela criança). mood: feliz | pensar | festa | calmo */
export function titoSVG({ who, color, acc, mood = 'feliz', size = 120 } = {}) {
  const st = getState();
  const id = who && BODY[who] ? who : mascotId();
  const isMine = id === mascotId();
  const m = MASCOTES[id];
  const corId = isMine ? (color || st?.rewards.equipped.color || m.cor) : m.cor;
  const cor = CORES.find(c => c.id === corId) || CORES.find(c => c.id === m.cor);
  const a = acc !== undefined ? acc : (isMine ? st?.rewards.equipped.acc : null);
  const festa = mood === 'festa';
  const eyeY = mood === 'pensar' ? 47 : 50;
  const dx = mood === 'pensar' ? 3 : 0;
  return `<svg viewBox="0 -12 120 142" width="${size}" height="${size * 142 / 120}" role="img" aria-label="${m.nome}" class="tito ${mood}">
  ${BODY[id](cor.body, cor.belly, festa)}
  <circle cx="45" cy="${eyeY}" r="${id === 'tito' ? 14 : 12}" fill="#fff"/><circle cx="75" cy="${eyeY}" r="${id === 'tito' ? 14 : 12}" fill="#fff"/>
  <circle cx="${47 + dx}" cy="${eyeY + 1}" r="7" fill="#2b2b38"/><circle cx="${77 + dx}" cy="${eyeY + 1}" r="7" fill="#2b2b38"/>
  <circle cx="${49 + dx}" cy="${eyeY - 2}" r="2.5" fill="#fff"/><circle cx="${79 + dx}" cy="${eyeY - 2}" r="2.5" fill="#fff"/>
  ${MOUTH[id](festa)}
  <circle cx="32" cy="66" r="5" fill="#ff9aa2" opacity=".55"/><circle cx="88" cy="66" r="5" fill="#ff9aa2" opacity=".55"/>
  ${a && ACC[a] ? ACC[a] : ''}
</svg>`;
}

/** Avatar de um amigo (mascotes desenhados ou emoji para os restantes). */
export function friendAvatar(id, size = 64) {
  if (BODY[id]) return titoSVG({ who: id, size, mood: 'feliz' });
  const f = AMIGOS.find(a => a.id === id);
  return `<span class="friend-emoji" style="font-size:${Math.round(size * 0.62)}px;width:${size}px;height:${size}px" role="img" aria-label="${f ? f.nome : ''}">${f ? f.emoji : '🙂'}</span>`;
}

/** Balão de fala com o mascote (ou com um amigo, se `who` for indicado). */
export function titoSays(text, { mood = 'feliz', size = 84, speakBtn = null, who = null } = {}) {
  const friend = who && who !== mascotId() ? AMIGOS.find(a => a.id === who) : null;
  const avatar = friend ? friendAvatar(friend.id, size * 0.8) : titoSVG({ mood, size });
  return h('div', { class: 'tito-says' + (friend ? ' friend' : '') },
    svgEl(`<div class="tito-wrap">${avatar}</div>`),
    h('div', { class: 'bubble' }, friend ? h('small', { class: 'speaker' }, friend.nome + ':') : null, h('span', { html: text }), speakBtn));
}

/**
 * Escolhe quem fala num exercício: na maior parte das vezes o mascote da criança; às vezes
 * (≈1 em 4) um amigo já desbloqueado que «gosta» desse tema. Desativável na Área dos Pais.
 */
export function speakerFor(topic = '', moment = 'ok') {
  const st = getState();
  if (!st?.settings.friends || Math.random() > 0.25) return null;
  const amigos = unlockedFriends().map(a => a.id);
  const prefer = AMIGOS.filter(a => amigos.includes(a.id) && (a.temas.some(t => topic.startsWith(t)) || a.momentos.includes(moment)));
  return prefer.length ? prefer[Math.floor(Math.random() * prefer.length)].id : null;
}

// Frases comuns (todas as personagens) + frases próprias de cada mascote (personalidade)
export const FRASES_TITO = {
  ok: ['Muito bem!', 'Fantástico!', 'Isso mesmo!', 'Excelente raciocínio!', 'Boa! Estás a ficar um craque!', 'Acertaste em cheio! 🎯', 'Que cabeça brilhante! 💡'],
  ok2: ['Boa! Conseguiste com persistência!', 'Isso! Pensar outra vez ajudou!', 'Muito bem, não desististe! 💪'],
  retry: ['Quase! Tenta outra vez.', 'Hum… olha com atenção e tenta de novo.', 'Não faz mal! Os erros ajudam a aprender. Tenta outra vez.', 'Estás perto! Mais uma tentativa?'],
  hint: ['Vou dar-te uma pista:', 'Uma ajudinha:', 'Repara nisto:'],
  explain: ['Vamos ver juntos como se faz:', 'Não há problema! Eu explico:', 'Errar é aprender. Olha:'],
  similar: ['Agora tenta um parecido. Tu consegues!', 'Vamos experimentar outro igualzinho, para treinar.'],
  piadas: [
    'Sabes porque é que o livro de Matemática estava triste? Porque tinha muitos problemas! 📘',
    'O que é que o zero disse ao oito? «Que cinto tão giro!» 😄',
    'Qual é o animal que anda com as patas? O pato! 🦆',
    'Porque é que o lápis foi ao médico? Porque estava sem ponta de energia! ✏️',
    'Porque é que a régua não discute? Porque gosta de ficar direitinha! 📏',
  ],
};
export function pickFrase(k, who) {
  const id = who || mascotId();
  const own = (MASCOTES[id] || AMIGOS.find(a => a.id === id) || {}).frases?.[k] || [];
  const pool = FRASES_TITO[k].concat(own, own); // as frases próprias aparecem mais vezes
  return pool[Math.floor(Math.random() * pool.length)];
}
export const mascotName = (id) => (MASCOTES[id || mascotId()] || MASCOTES.tito).nome;
/** Nome com artigo: «o Tito», «a Raposa Rui». */
export const mascotNameArt = (id) => { const m = MASCOTES[id || mascotId()] || MASCOTES.tito; return `${m.art} ${m.nome}`; };
