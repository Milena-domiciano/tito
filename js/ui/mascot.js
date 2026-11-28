// Tito, o mocho curioso — mascote original desenhada em SVG, com cores e acessórios desbloqueáveis.
import { CORES } from '../core/rewards.js';
import { getState } from '../core/store.js';
import { h, svgEl } from './dom.js';

const ACC = {
  laco: '<g transform="translate(60 22)"><path d="M0 0 L-14 -8 L-14 8 Z M0 0 L14 -8 L14 8 Z" fill="#e5487a"/><circle r="4" fill="#c2335f"/></g>',
  oculos: '<g fill="none" stroke="#333" stroke-width="3"><circle cx="45" cy="50" r="13"/><circle cx="75" cy="50" r="13"/><path d="M58 50 h4"/></g>',
  festa: '<g><path d="M60 -8 L44 24 L76 24 Z" fill="#7bc96f"/><path d="M52 8 l16 0 M48 16 l24 0" stroke="#fff" stroke-width="3"/><circle cx="60" cy="-9" r="5" fill="#ffd34d"/></g>',
  cachecol: '<g><path d="M30 80 Q60 92 90 80 L90 90 Q60 102 30 90 Z" fill="#e05a47"/><rect x="72" y="86" width="10" height="24" rx="3" fill="#e05a47"/><path d="M74 96h6M74 102h6" stroke="#fff" stroke-width="2"/></g>',
  auscultadores: '<g fill="none"><path d="M24 50 Q24 10 60 10 Q96 10 96 50" stroke="#444" stroke-width="5"/><rect x="16" y="42" width="12" height="22" rx="5" fill="#ff6b6b"/><rect x="92" y="42" width="12" height="22" rx="5" fill="#ff6b6b"/></g>',
  bone: '<g><path d="M34 26 Q60 -2 86 26 Z" fill="#3b7dd8"/><path d="M80 24 Q102 22 106 30 L82 30 Z" fill="#2c62ad"/><circle cx="60" cy="10" r="3" fill="#2c62ad"/></g>',
  coroa: '<g><path d="M40 24 L42 4 L52 16 L60 0 L68 16 L78 4 L80 24 Z" fill="#f5c518" stroke="#d49e00" stroke-width="2"/><circle cx="60" cy="16" r="3" fill="#e5487a"/></g>',
  capelo: '<g><path d="M30 14 L60 2 L90 14 L60 26 Z" fill="#2d2d3a"/><rect x="46" y="18" width="28" height="10" fill="#2d2d3a"/><path d="M86 15 L86 32" stroke="#f5c518" stroke-width="2"/><circle cx="86" cy="34" r="3" fill="#f5c518"/></g>',
};

/** Devolve o SVG do Tito. mood: feliz | pensar | festa | calmo */
export function titoSVG({ color, acc, mood = 'feliz', size = 120 } = {}) {
  const st = getState();
  const cor = CORES.find(c => c.id === (color || st?.rewards.equipped.color)) || CORES[0];
  const a = acc !== undefined ? acc : st?.rewards.equipped.acc;
  const eyeY = mood === 'pensar' ? 47 : 50;
  const pupilDX = mood === 'pensar' ? 3 : 0;
  const mouth = mood === 'festa'
    ? '<path d="M52 66 L60 78 L68 66 Z" fill="#f29c38"/><path d="M55 70 L65 70" stroke="#c96f12" stroke-width="2"/>'
    : '<path d="M53 63 L60 74 L67 63 Z" fill="#f29c38"/>';
  const wings = mood === 'festa'
    ? `<path d="M22 70 Q4 46 14 36 Q26 54 32 66 Z" fill="${cor.body}"/><path d="M98 70 Q116 46 106 36 Q94 54 88 66 Z" fill="${cor.body}"/>`
    : `<path d="M24 64 Q10 88 26 108 Q30 86 34 72 Z" fill="${cor.body}" opacity=".85"/><path d="M96 64 Q110 88 94 108 Q90 86 86 72 Z" fill="${cor.body}" opacity=".85"/>`;
  return `<svg viewBox="0 -12 120 142" width="${size}" height="${size * 142 / 120}" role="img" aria-label="Tito, o mocho" class="tito ${mood}">
  <path d="M28 40 L26 4 L52 26 Z M92 40 L94 4 L68 26 Z" fill="${cor.body}"/>
  ${wings}
  <ellipse cx="60" cy="72" rx="38" ry="46" fill="${cor.body}"/>
  <ellipse cx="60" cy="88" rx="24" ry="28" fill="${cor.belly}"/>
  <path d="M50 84 q5 4 10 0 q5 4 10 0 M46 96 q7 5 14 0 q7 5 14 0" stroke="${cor.body}" stroke-width="2" fill="none" opacity=".5"/>
  <circle cx="45" cy="${eyeY}" r="14" fill="#fff"/><circle cx="75" cy="${eyeY}" r="14" fill="#fff"/>
  <circle cx="${47 + pupilDX}" cy="${eyeY + 1}" r="7" fill="#2b2b38"/><circle cx="${77 + pupilDX}" cy="${eyeY + 1}" r="7" fill="#2b2b38"/>
  <circle cx="${49 + pupilDX}" cy="${eyeY - 2}" r="2.5" fill="#fff"/><circle cx="${79 + pupilDX}" cy="${eyeY - 2}" r="2.5" fill="#fff"/>
  ${mouth}
  <circle cx="34" cy="66" r="5" fill="#ff9aa2" opacity=".55"/><circle cx="86" cy="66" r="5" fill="#ff9aa2" opacity=".55"/>
  <path d="M46 116 l-4 8 M50 117 l0 8 M54 116 l4 8 M66 116 l-4 8 M70 117 l0 8 M74 116 l4 8" stroke="#f29c38" stroke-width="3" stroke-linecap="round"/>
  ${a && ACC[a] ? ACC[a] : ''}
</svg>`;
}

/** Balão de fala com o Tito. */
export function titoSays(text, { mood = 'feliz', size = 84, speakBtn = null } = {}) {
  return h('div', { class: 'tito-says' },
    svgEl(`<div class="tito-wrap">${titoSVG({ mood, size })}</div>`),
    h('div', { class: 'bubble' }, h('span', { html: text }), speakBtn));
}

// Frases do Tito: incentivo, erros, celebração e pequenas histórias/piadas adequadas à idade.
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
    'Sabias que os mochos conseguem rodar a cabeça quase toda à volta? Eu uso isso para ver se fizeste o TPC! 🦉',
    'Qual é o animal que anda com as patas? O pato! 🦆',
    'Sabias que as abelhas visitam centenas de flores num só dia? Que trabalhadoras! 🐝',
    'Porque é que o lápis foi ao médico? Porque estava sem ponta de energia! ✏️',
    'Sabias que o polvo tem três corações? Imagina o amor que dá! 🐙',
    'Sabias que a língua da girafa é azul-escura? Assim não apanha escaldões! 🦒',
    'Sabias que um caracol pode dormir três anos seguidos? Eu prefiro dormir de dia! 🐌',
    'Porque é que a régua não discute? Porque gosta de ficar direitinha! 📏',
  ],
};
export const pickFrase = (k) => { const a = FRASES_TITO[k]; return a[Math.floor(Math.random() * a.length)]; };
