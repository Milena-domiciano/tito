// Registo central de geradores + validação de respostas (puro, testável em Node).
import { MAT_GENERATORS } from './matematica.js';
import { PT_GENERATORS, setCustomContent } from './portugues.js';
import { EM_GENERATORS } from './estudomeio.js';
import { makeRng, normText, normNum, shuffle } from './util.js';

export const GENERATORS = { ...MAT_GENERATORS, ...PT_GENERATORS, ...EM_GENERATORS };
let customExercises = [];

/** Conteúdos acrescentados pelo adulto: {palavras:[...], exercicios:[...]} */
export function setCustom(c = {}) {
  customExercises = c.exercicios || [];
  setCustomContent({ palavras: c.palavras || [] });
}

/**
 * Gera um exercício novo para o tópico, evitando chaves recentes.
 * @param {string} topic
 * @param {1|2|3} level
 * @param {{rng?:Function, avoid?:Set<string>|string[], opts?:object}} o
 */
export function generate(topic, level = 1, o = {}) {
  const rng = o.rng || makeRng(Math.floor(Math.random() * 2 ** 31));
  const avoid = o.avoid instanceof Set ? o.avoid : new Set(o.avoid || []);
  const mine = customExercises.filter(e => e.topic === topic && !avoid.has('cx:' + e.id));
  if (mine.length && rng() < 0.3) return finalize(customToExercise(mine[Math.floor(rng() * mine.length)], rng), topic, level);
  const g = GENERATORS[topic];
  if (!g) throw new Error('Tópico desconhecido: ' + topic);
  let e;
  for (let i = 0; i < 12; i++) {
    e = g(rng, level, { ...(o.opts || {}), _avoid: avoid });
    if (!avoid.has(e.key)) break;
  }
  return finalize(e, topic, level);
}
function finalize(e, topic, level) {
  e.topic = topic; e.level = level;
  e.uid = e.key + ':' + Math.random().toString(36).slice(2, 7);
  return e;
}
function customToExercise(c, rng) {
  if (c.type === 'choice') {
    const order = shuffle(rng, c.options.map((_, i) => i));
    return { type: 'choice', key: 'cx:' + c.id, prompt: c.prompt, options: order.map(i => c.options[i]), answer: order.indexOf(0), hint: c.hint || 'Lê outra vez com atenção.', explain: c.explain || `A resposta certa é «${c.options[0]}».`, custom: true };
  }
  return { type: 'input', inputMode: /^\d+$/.test(String(c.answer)) ? 'numeric' : 'text', key: 'cx:' + c.id, prompt: c.prompt, answer: c.answer, hint: c.hint || 'Lê outra vez com atenção.', explain: c.explain || `A resposta certa é «${c.answer}».`, custom: true };
}

/** Resposta correta em texto legível (para fichas impressas e soluções). */
export function answerText(e) {
  switch (e.type) {
    case 'choice': return e.options[e.answer];
    case 'input': case 'dictation': return String(e.answer);
    case 'order': return e.items.join(e.wordTiles ? ' ' : ' → ');
    case 'match': return e.pairs.map(p => `${p[0]} – ${p[1]}`).join('; ');
    case 'tap': return e.answer.map(i => e.tokens[i]).join(', ');
    case 'sort': return e.categories.map((c, ci) => `${c}: ${e.items.filter(i => i.cat === ci).map(i => i.text).join(', ')}`).join(' | ');
    case 'split': { let s = e.word, off = 0; for (const c of e.answer) { s = s.slice(0, c + off) + '-' + s.slice(c + off); off++; } return s; }
    case 'clockset': return `${e.answer.h}:${String(e.answer.m).padStart(2, '0')}`;
    case 'coins': return e.explain;
    case 'symmetry': return 'Figura simétrica (ver explicação).';
    case 'freewrite': return '(texto livre – revisão do adulto)';
    default: return '';
  }
}

/**
 * Verifica uma resposta. Devolve true/false, ou null quando não é possível avaliar
 * automaticamente (escrita livre → revisão pelo adulto).
 */
export function check(e, r) {
  switch (e.type) {
    case 'choice': return Number(r) === e.answer;
    case 'input':
      if (e.inputMode === 'numeric') return normNum(r) === Number(e.answer);
      return normText(r) === normText(e.answer) || (e.accept || []).some(a => normText(a) === normText(r));
    case 'dictation':
      if (e.sentence) {
        // exige maiúscula inicial e ponto final, tolera espaços
        const t = String(r ?? '').trim().replace(/\s+/g, ' ');
        return t === e.answer;
      }
      return normText(r) === normText(e.answer);
    case 'order': return Array.isArray(r) && r.length === e.items.length && r.every((x, i) => x === e.items[i]);
    case 'match': // r: mapa índice esquerdo -> texto direito
      return Array.isArray(r) && e.pairs.every((p, i) => r[i] === p[1]);
    case 'tap': {
      const a = new Set(e.answer); const s = new Set(r || []);
      return a.size === s.size && [...a].every(x => s.has(x));
    }
    case 'sort': return Array.isArray(r) && e.items.every((it, i) => r[i] === it.cat);
    case 'split': {
      const s = [...(r || [])].sort((a, b) => a - b);
      return s.length === e.answer.length && s.every((x, i) => x === e.answer[i]);
    }
    case 'clockset': {
      if (!r) return false;
      const h = ((r.h % 12) + 12) % 12, ah = e.answer.h % 12;
      return h === ah && r.m === e.answer.m;
    }
    case 'coins': return Array.isArray(r) && r.reduce((s, v) => s + v, 0) === e.target;
    case 'symmetry': {
      const want = new Set(e.answer.map(c => c.join(',')));
      const got = new Set((r || []).map(c => c.join(',')));
      return want.size === got.size && [...want].every(k => got.has(k));
    }
    case 'freewrite': return null;
    default: return false;
  }
}
