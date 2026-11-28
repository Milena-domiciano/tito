// Geradores de exercícios de Português – 2.º ano (AE Português 2018).
import { rint, pick, shuffle, sample, choiceOf, shuffleDifferent } from './util.js';
import { PALAVRAS, GENERO, SINONIMOS, ANTONIMOS, FAMILIAS, VERBOS, FRASES, PONTUACAO, VIRGULAS, ORTO, DITADO_FRASES, ESCRITA } from '../content/palavras.js';
import { TEXTOS } from '../content/textos.js';

const ex = (o) => o;
const CLASSE_NUM = ['monossílaba', 'dissílaba', 'trissílaba', 'polissílaba'];
const classeNum = (n) => CLASSE_NUM[Math.min(n, 4) - 1];
let custom = { palavras: [] }; // palavras acrescentadas pelo encarregado de educação
export function setCustomContent(c) { custom = c || { palavras: [] }; }
const allWords = () => PALAVRAS.concat(custom.palavras || []);

function wordsForLevel(level) {
  const ws = allWords().filter(p => p.s && p.s.length);
  if (level === 1) return ws.filter(p => p.s.length <= 2);
  if (level === 2) return ws.filter(p => p.s.length <= 3);
  return ws;
}

// ---------- Frases anotadas ----------
export function parseFrase(f) {
  const tokens = [];
  const re = /\[([^|\]]+)\|([A-Z]+)\]|([^\s[\]]+)/g;
  let m;
  while ((m = re.exec(f))) {
    if (m[1]) tokens.push({ t: m[1], c: m[2] });
    else {
      // separar pontuação final
      const w = m[3];
      const mm = w.match(/^(.*?)([.!?,]*)$/);
      if (mm[1]) tokens.push({ t: mm[1], c: null });
      if (mm[2]) tokens.push({ t: mm[2], c: 'P' });
    }
  }
  // pontuação colada a uma palavra anotada: "[sofá|N]." -> já tratada porque "." fica isolado
  return tokens;
}
export const fraseTexto = (tokens) => tokens.map(x => x.t).join(' ').replace(/ ([.!?,])/g, '$1');

// ---------------- Leitura e interpretação ----------------
export function leitura(rng, level, opts = {}) {
  const pool = TEXTOS.filter(t => (opts.textId ? t.id === opts.textId : t.nivel === level));
  const t = pick(rng, pool.length ? pool : TEXTOS);
  const passage = { id: t.id, titulo: t.titulo, emoji: t.emoji, paragrafos: t.paragrafos };
  const k = opts.qIndex ?? rint(rng, 0, t.perguntas.length + 1);
  if (k < t.perguntas.length) {
    const q = t.perguntas[k];
    if (q.tipo === 'escolha') {
      // baralhar opções mantendo a correta identificada
      const order = shuffle(rng, q.opcoes.map((_, i) => i));
      return ex({ type: 'choice', key: `lt:${t.id}:${k}`, passage, prompt: q.pergunta, options: order.map(i => q.opcoes[i]), answer: order.indexOf(q.correta),
        hint: q.pista, explain: q.explicacao, inferencia: !!q.inferencia });
    }
    return ex({ type: 'choice', key: `lt:${t.id}:${k}`, passage, prompt: `Verdadeiro ou falso? «${q.afirmacao}»`, options: ['Verdadeiro', 'Falso'], answer: q.verdadeiro ? 0 : 1,
      hint: q.pista, explain: q.explicacao });
  }
  if (k === t.perguntas.length) {
    const tokens = shuffle(rng, t.personagens.concat(t.naoPersonagens));
    return ex({ type: 'tap', key: `lt:${t.id}:pers`, passage, prompt: 'Toca em todas as personagens desta história.', tokens, multi: true,
      answer: tokens.map((x, i) => (t.personagens.includes(x) ? i : -1)).filter(i => i >= 0),
      hint: 'As personagens são quem participa na história. Relê o texto e procura os nomes.', explain: `As personagens são: ${t.personagens.join(', ')}.` });
  }
  return ex({ type: 'order', key: `lt:${t.id}:seq`, passage, prompt: 'Ordena os acontecimentos da história.', items: t.sequencia,
    hint: 'O que aconteceu primeiro? Relê o início do texto.', explain: 'A ordem certa é: ' + t.sequencia.map((s, i) => `${i + 1}) ${s}`).join(' ') });
}

// ---------------- Sílabas ----------------
export function divisaoSilabica(rng, level) {
  const pool = wordsForLevel(level).filter(p => p.s.length >= 2);
  const p = pick(rng, pool);
  if (level >= 2 && rng() < 0.35) {
    const right = p.s.join('-');
    const wrong = wrongDivisions(rng, p);
    return ex({ type: 'choice', key: `div:c:${p.w}`, prompt: `Qual é a divisão silábica correta de «${p.w}»?`, visual: { kind: 'emoji', text: p.e }, speak: p.w,
      ...choiceOf(rng, right, wrong), hint: 'Diz a palavra devagar e bate uma palma por cada sílaba.', explain: `${p.w}: ${p.s.join(' - ')} (${p.s.length} sílabas).` });
  }
  const cuts = []; let acc = 0;
  for (let i = 0; i < p.s.length - 1; i++) { acc += p.s[i].length; cuts.push(acc); }
  return ex({ type: 'split', key: `div:${p.w}`, prompt: 'Toca entre as letras para separar as sílabas.', word: p.w, answer: cuts, visual: { kind: 'emoji', text: p.e }, speak: p.w,
    hint: 'Diz a palavra devagar e bate uma palma em cada sílaba: ' + p.s.map(() => '👏').join(' '), explain: `${p.w}: ${p.s.join(' - ')}.` });
}
function wrongDivisions(rng, p) {
  const w = p.w; const out = new Set();
  for (let tries = 0; tries < 30 && out.size < 3; tries++) {
    const n = Math.max(2, p.s.length + rint(rng, -1, 1));
    const cuts = new Set();
    while (cuts.size < n - 1) cuts.add(rint(rng, 1, w.length - 1));
    const sorted = [...cuts].sort((a, b) => a - b);
    let parts = [], last = 0;
    for (const c of sorted) { parts.push(w.slice(last, c)); last = c; }
    parts.push(w.slice(last));
    const s = parts.join('-');
    if (s !== p.s.join('-')) out.add(s);
  }
  return [...out];
}

export function numeroSilabas(rng, level) {
  const pool = allWords().filter(p => p.s && p.s.length);
  if (rng() < 0.4 && level >= 2) {
    const items = [];
    const used = new Set();
    for (const n of shuffle(rng, [1, 2, 3, 4]).slice(0, level === 2 ? 3 : 4)) {
      const c = pool.filter(p => Math.min(p.s.length, 4) === n && !used.has(p.w));
      if (c.length) { const p = pick(rng, c); used.add(p.w); items.push({ text: p.w, cat: n - 1 }); }
    }
    while (items.length < 5) { const p = pick(rng, pool); if (!used.has(p.w)) { used.add(p.w); items.push({ text: p.w, cat: Math.min(p.s.length, 4) - 1 }); } }
    return ex({ type: 'sort', key: `nsil:${items.map(i => i.text).join(',')}`, prompt: 'Arruma as palavras pelo número de sílabas.', categories: ['1 sílaba', '2 sílabas', '3 sílabas', '4 ou mais'], items,
      hint: 'Bate palmas: uma palma por cada sílaba.', explain: items.map(i => `${i.text} (${pool.find(p => p.w === i.text).s.join('-')})`).join(', ') + '.' });
  }
  const p = pick(rng, pool);
  const n = p.s.length;
  if (level === 1) {
    return ex({ type: 'choice', key: `nsil:${p.w}`, prompt: `Quantas sílabas tem a palavra «${p.w}»?`, visual: { kind: 'emoji', text: p.e }, speak: p.w,
      options: ['1', '2', '3', '4'], answer: Math.min(n, 4) - 1, bigOptions: true,
      hint: 'Diz a palavra devagar e bate palmas.', explain: `${p.s.join(' - ')}: ${n} ${n === 1 ? 'sílaba' : 'sílabas'}.` });
  }
  return ex({ type: 'choice', key: `nsilc:${p.w}`, prompt: `Quanto ao número de sílabas, a palavra «${p.w}» é…`, visual: { kind: 'emoji', text: p.e }, speak: p.w,
    options: CLASSE_NUM, answer: Math.min(n, 4) - 1,
    hint: 'Mono = 1, di = 2, tri = 3, poli = muitas (4 ou mais).', explain: `${p.s.join(' - ')} tem ${n} ${n === 1 ? 'sílaba' : 'sílabas'}: é ${classeNum(n)}.` });
}

export function silabaTonica(rng, level) {
  const pool = wordsForLevel(level).filter(p => p.s.length >= 2);
  const p = pick(rng, pool);
  return ex({ type: 'tap', key: `ton:${p.w}`, prompt: `Toca na sílaba tónica de «${p.w}» (a que se diz com mais força).`, tokens: p.s, answer: [p.t], multi: false,
    visual: { kind: 'emoji', text: p.e }, speak: p.w,
    hint: 'Chama a palavra como se estivesses a chamar alguém ao longe: a sílaba que «esticas» é a tónica.',
    explain: `Em ${p.s.map((s, i) => (i === p.t ? s.toUpperCase() : s)).join('-')}, a sílaba tónica é «${p.s[p.t]}». As outras são átonas.` });
}

// ---------------- Alfabeto ----------------
export function ordemAlfabetica(rng, level) {
  const ws = allWords().map(p => p.w);
  if (level === 1 && rng() < 0.4) {
    const ALF = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const i = rint(rng, 0, 24);
    const ans = ALF[i + 1];
    return ex({ type: 'choice', key: `alf:${i}`, prompt: `Que letra vem a seguir ao «${ALF[i].toUpperCase()} ${ALF[i]}» no alfabeto?`, ...choiceOf(rng, `${ans.toUpperCase()} ${ans}`, [ALF[(i + 2) % 26], ALF[Math.max(0, i - 1)], ALF[(i + 3) % 26]].map(x => `${x.toUpperCase()} ${x}`)), bigOptions: true,
      hint: 'Canta o alfabeto devagar: a, b, c, d…', explain: `A seguir ao ${ALF[i]} vem o ${ans}.` });
  }
  let chosen;
  const cmp = (a, b) => a.localeCompare(b, 'pt');
  if (level === 3) {
    // algumas com a mesma letra inicial
    const letter = pick(rng, ['c', 'p', 'b', 'm', 'g']);
    const same = shuffle(rng, ws.filter(w => w[0] === letter));
    chosen = same.slice(0, 3).concat(sample(rng, ws.filter(w => w[0] !== letter), 1));
  } else {
    const byLetter = {};
    for (const w of shuffle(rng, ws)) if (!byLetter[w[0]]) byLetter[w[0]] = w;
    chosen = sample(rng, Object.values(byLetter), level === 1 ? 3 : 4);
  }
  chosen = [...new Set(chosen)].sort(cmp);
  return ex({ type: 'order', key: `alfo:${chosen.join(',')}`, prompt: 'Ordena as palavras por ordem alfabética.', items: chosen,
    hint: level === 3 ? 'Se a primeira letra for igual, olha para a segunda letra.' : 'Olha para a primeira letra de cada palavra.',
    explain: `A ordem alfabética é: ${chosen.join(', ')}.` });
}

// ---------------- Género e número ----------------
export function singularPlural(rng, level) {
  const pool = allWords().filter(p => p.pl && p.pl !== p.w);
  const easy = pool.filter(p => p.pl === p.w + 's');
  const hard = pool.filter(p => p.pl !== p.w + 's');
  const p = pick(rng, level === 1 ? easy : level === 2 ? (rng() < 0.5 ? easy : hard) : hard);
  const toPlural = rng() < 0.7;
  const rule = p.pl === p.w + 's' ? 'Na maioria das palavras basta juntar um «s».'
    : /ões$/.test(p.pl) ? 'Muitas palavras acabadas em «-ão» fazem o plural em «-ões».'
    : /ães$/.test(p.pl) ? 'Algumas palavras em «-ão» fazem o plural em «-ães».'
    : /ãos$/.test(p.pl) ? 'Algumas palavras em «-ão» fazem o plural em «-ãos».'
    : /(r|z)es$/.test(p.pl) ? 'Palavras acabadas em «r» ou «z» juntam «-es».'
    : /(is|óis|éis)$/.test(p.pl) ? 'Palavras acabadas em «l» trocam o «l» por «is».'
    : 'Esta palavra tem um plural especial: vale a pena memorizá-la.';
  if (level >= 2 && toPlural && rng() < 0.5) {
    const um = p.g === 'f' ? 'uma' : 'um', dois = p.g === 'f' ? 'duas' : 'dois';
    return ex({ type: 'input', inputMode: 'text', key: `pl:i:${p.w}`, prompt: `Escreve o plural: ${um} ${p.w} → ${dois} ___`, answer: p.pl,
      visual: { kind: 'emoji', text: p.e + ' ' + p.e + p.e }, hint: rule, explain: `${p.w} → ${p.pl}. ${rule}` });
  }
  const target = toPlural ? p.pl : p.w;
  const wrongs = toPlural ? [p.w + 's', p.w + 'es', p.w.replace(/ão$/, 'ãos'), p.w.replace(/ão$/, 'ões'), p.w.replace(/ão$/, 'ães'), p.w]
    : [p.pl, p.pl.replace(/es$/, ''), p.pl.replace(/s$/, 'is')];
  return ex({ type: 'choice', key: `pl:${toPlural}:${p.w}`, prompt: toPlural ? `Qual é o plural de «${p.w}»?` : `Qual é o singular de «${p.pl}»?`, visual: { kind: 'emoji', text: p.e },
    ...choiceOf(rng, target, wrongs.filter(x => x && x !== target)), hint: rule, explain: `${p.w} → ${p.pl}. ${rule}` });
}

export function masculinoFeminino(rng, level) {
  const pool = level === 1 ? GENERO.filter(([m, f]) => f === m.slice(0, -1) + 'a') : GENERO;
  if (rng() < 0.35) {
    const pairs = sample(rng, pool, 4);
    return ex({ type: 'match', key: `gen:m:${pairs.map(p => p[0]).join(',')}`, prompt: 'Liga cada palavra masculina à feminina.', pairs,
      hint: 'Muitas palavras acabadas em «o» mudam para «a», mas há casos especiais!', explain: pairs.map(([m, f]) => `${m} → ${f}`).join('; ') + '.' });
  }
  const [m, f] = pick(rng, pool);
  const toF = rng() < 0.7;
  const target = toF ? f : m;
  const wr = toF ? [m.replace(/o$/, 'a'), /o$/.test(m) ? m.replace(/o$/, 'ina') : m + 'a', m.replace(/ão$/, 'ona'), m.replace(/r$/, 'ra'), m + 'ina'] : [f.replace(/a$/, 'o'), f.replace(/a$/, '')];
  return ex({ type: 'choice', key: `gen:${toF}:${m}`, prompt: toF ? `Qual é o feminino de «${m}»?` : `Qual é o masculino de «${f}»?`,
    ...choiceOf(rng, target, wr.filter(x => x !== target && x !== (toF ? m : f)).concat(shuffle(rng, GENERO.filter(g => g[0] !== m).map(g => g[toF ? 1 : 0])).slice(0, 2))), hint: 'Lembra-te: há palavras que mudam completamente (ex.: pai → mãe).', explain: `${m} → ${f}.` });
}

// ---------------- Classes de palavras ----------------
const CLASSE_NOME = { N: 'nomes comuns', NP: 'nomes próprios', ADJ: 'adjetivos', V: 'verbos', ART: 'determinantes artigos' };
const CLASSE_HINT = {
  N: 'Os nomes comuns dão nome a pessoas, animais e coisas em geral (gato, mesa) e escrevem-se com letra minúscula.',
  NP: 'Os nomes próprios dão nome a uma pessoa, animal ou lugar em particular e escrevem-se com letra maiúscula.',
  ADJ: 'Os adjetivos dizem como é alguém ou alguma coisa (preto, alto, divertido).',
  V: 'Os verbos dizem o que alguém faz ou o que acontece (corre, come, dorme).',
  ART: 'Os determinantes artigos vêm antes dos nomes: o, a, os, as, um, uma.',
};
export function classesPalavras(rng, level, opts = {}) {
  const classes = opts.classe ? [opts.classe] : level === 1 ? ['NP', 'N'] : level === 2 ? ['NP', 'N', 'V', 'ADJ'] : ['N', 'NP', 'V', 'ADJ', 'ART'];
  for (let tries = 0; tries < 20; tries++) {
    const cls = pick(rng, classes);
    const f = pick(rng, FRASES);
    const tokens = parseFrase(f);
    const idx = tokens.map((t, i) => (t.c === cls ? i : -1)).filter(i => i >= 0);
    if (!idx.length) continue;
    const shown = tokens.map(t => t.t);
    return ex({ type: 'tap', key: `cls:${cls}:${f}`, prompt: `Toca em todos os ${CLASSE_NOME[cls]} da frase.`, tokens: shown, answer: idx, multi: true, inline: true,
      hint: CLASSE_HINT[cls], explain: `Os ${CLASSE_NOME[cls]} são: ${idx.map(i => '«' + shown[i] + '»').join(', ')}. ${CLASSE_HINT[cls]}` });
  }
  return classesPalavras(rng, 1);
}
export function nomesPropriosComuns(rng, level) {
  if (rng() < 0.5) return classesPalavras(rng, level, { classe: pick(rng, ['N', 'NP']) });
  const proprios = ['Rita', 'Lisboa', 'Tomás', 'Porto', 'Farrusco', 'Portugal', 'Leonor', 'Tejo', 'Algarve', 'Duarte'];
  const comuns = ['cidade', 'menino', 'cão', 'rio', 'país', 'escola', 'mesa', 'praia', 'gato', 'menina'];
  const items = shuffle(rng, sample(rng, proprios, 3).map(t => ({ text: t, cat: 0 })).concat(sample(rng, comuns, 3).map(t => ({ text: t, cat: 1 }))));
  return ex({ type: 'sort', key: `npc:${items.map(i => i.text).join(',')}`, prompt: 'Separa os nomes próprios dos nomes comuns.', categories: ['Nome próprio', 'Nome comum'], items,
    hint: 'Os nomes próprios começam com letra maiúscula.', explain: `${CLASSE_HINT.NP} ${CLASSE_HINT.N}` });
}
export function adjetivos(rng, level) { return classesPalavras(rng, level, { classe: 'ADJ' }); }
export function verbos(rng, level) {
  if (rng() < 0.55) return classesPalavras(rng, level, { classe: 'V' });
  const [f, inf] = pick(rng, VERBOS);
  const wrong = [f, f + 'r', inf.slice(0, -1) + (inf.endsWith('ar') ? 'er' : 'ar'), inf + 'am'].filter(x => x !== inf);
  return ex({ type: 'choice', key: `inf:${f}`, prompt: `«O menino ${f}.» Qual é o verbo no infinitivo (o «nome» do verbo)?`, ...choiceOf(rng, inf, wrong),
    hint: 'O infinitivo dos verbos acaba em -ar, -er ou -ir: cantar, comer, partir.', explain: `«${f}» é uma forma do verbo ${inf}.` });
}

// ---------------- Vocabulário ----------------
export function sinonimos(rng, level) {
  if (level >= 2 && rng() < 0.35) {
    const pairs = sample(rng, SINONIMOS, 4);
    return ex({ type: 'match', key: `sin:m:${pairs.map(p => p[0])}`, prompt: 'Liga cada palavra ao seu sinónimo (palavra com significado parecido).', pairs,
      hint: 'Sinónimos querem dizer quase o mesmo.', explain: pairs.map(p => p.join(' = ')).join('; ') + '.' });
  }
  const [a, b] = pick(rng, SINONIMOS);
  const others = shuffle(rng, SINONIMOS.filter(p => p[0] !== a)).slice(0, 4).map(p => p[1]);
  const ant = ANTONIMOS.find(p => p[0] === a || p[1] === a);
  const ds = ant ? [ant[0] === a ? ant[1] : ant[0], ...others] : others;
  return ex({ type: 'choice', key: `sin:${a}`, prompt: `Qual é o sinónimo de «${a}»?`, ...choiceOf(rng, b, ds), hint: 'Procura a palavra que quer dizer quase o mesmo.', explain: `«${a}» e «${b}» são sinónimos: têm significado parecido.` });
}
export function antonimos(rng, level) {
  if (level >= 2 && rng() < 0.35) {
    const pairs = sample(rng, ANTONIMOS, 4);
    return ex({ type: 'match', key: `ant:m:${pairs.map(p => p[0])}`, prompt: 'Liga cada palavra ao seu antónimo (palavra com significado contrário).', pairs,
      hint: 'Antónimos são palavras opostas, como dia e noite.', explain: pairs.map(p => p.join(' ↔ ')).join('; ') + '.' });
  }
  const pr = pick(rng, ANTONIMOS);
  const flip = rng() < 0.5;
  const [a, b] = flip ? [pr[1], pr[0]] : pr;
  const ds = shuffle(rng, ANTONIMOS.filter(p => p !== pr)).slice(0, 3).map(p => p[0]);
  const syn = SINONIMOS.find(p => p[0] === a || p[1] === a);
  return ex({ type: 'choice', key: `ant:${a}`, prompt: `Qual é o antónimo (o contrário) de «${a}»?`, ...choiceOf(rng, b, syn ? [syn[0] === a ? syn[1] : syn[0], ...ds] : ds),
    hint: 'Procura a palavra que quer dizer o contrário.', explain: `«${a}» e «${b}» são antónimos: têm significados contrários.` });
}
export function familias(rng, level) {
  const f = pick(rng, FAMILIAS);
  const target = pick(rng, f.fam);
  return ex({ type: 'choice', key: `fam:${f.base}:${target}`, prompt: `Qual destas palavras é da família de «${f.base}»?`, ...choiceOf(rng, target, f.intrusas),
    hint: 'As palavras da mesma família têm uma parte igual e estão relacionadas no significado.', explain: `«${target}» é da família de «${f.base}»: ${f.fam.join(', ')}.` });
}

// ---------------- Pontuação e frases ----------------
export function pontuacao(rng, level) {
  if (level >= 2 && rng() < 0.35) {
    const v = pick(rng, VIRGULAS);
    return ex({ type: 'choice', key: `virg:${v.antes}`, prompt: `Que sinal falta? «${v.antes} ___ ${v.depois}»`, options: [',', '.', '?'], answer: 0, bigOptions: true,
      hint: 'Numa enumeração (lista de coisas), separamos os elementos com vírgulas.', explain: `«${v.antes}, ${v.depois}» — a vírgula separa os elementos da enumeração.` });
  }
  const pool = level === 1 ? PONTUACAO.filter(p => p[1] !== '!') : PONTUACAO;
  const [f, s] = pick(rng, pool);
  const opts = level === 1 ? ['.', '?'] : ['.', '?', '!'];
  const nome = { '.': 'ponto final', '?': 'ponto de interrogação', '!': 'ponto de exclamação' };
  return ex({ type: 'choice', key: `pont:${f}`, prompt: `Que sinal deve terminar esta frase? «${f}___»`, options: opts, answer: opts.indexOf(s), bigOptions: true, speak: f,
    hint: 'É uma afirmação, uma pergunta ou uma exclamação (surpresa, alegria, aviso)?',
    explain: `«${f}${s}» — ${s === '.' ? 'é uma afirmação, termina com ponto final.' : s === '?' ? 'é uma pergunta, termina com ponto de interrogação.' : 'exprime emoção ou aviso, termina com ponto de exclamação.'} (${nome[s]})` });
}

export function construirFrase(rng, level) {
  const pool = FRASES.map(parseFrase).filter(t => {
    const n = t.filter(x => x.c !== 'P').length;
    return level === 1 ? n <= 5 : level === 2 ? n <= 7 : true;
  });
  const tokens = pick(rng, pool);
  const words = tokens.filter(x => x.c !== 'P').map(x => x.t);
  const end = tokens.filter(x => x.c === 'P').map(x => x.t).join('') || '.';
  const items = words.map((w, i) => (i === words.length - 1 ? w + end : w));
  return ex({ type: 'order', key: `frase:${words.join(' ')}`, prompt: 'Ordena as palavras para formar uma frase.', items, wordTiles: true,
    hint: `A frase começa com letra maiúscula («${words[0]}») e acaba com ${end === '.' ? 'ponto final' : 'pontuação'}.`, explain: `A frase é: «${items.join(' ')}»` });
}

// ---------------- Ortografia ----------------
export function completarPalavra(rng, level) {
  if (level === 1 && rng() < 0.6) {
    // sílaba em falta, com imagem
    const p = pick(rng, wordsForLevel(2).filter(x => x.s.length >= 2));
    const i = rint(rng, 0, p.s.length - 1);
    const shown = p.s.map((s, k) => (k === i ? '__' : s)).join('');
    const others = shuffle(rng, allWords().flatMap(x => x.s)).filter(s => s !== p.s[i] && s.length <= 4);
    return ex({ type: 'choice', key: `csil:${p.w}:${i}`, prompt: `Que sílaba falta? ${shown}`, visual: { kind: 'emoji', text: p.e }, speak: p.w, ...choiceOf(rng, p.s[i], others), bigOptions: true,
      hint: 'Olha para a imagem e diz a palavra devagar.', explain: `A palavra é «${p.w}»: ${p.s.join('-')}.` });
  }
  const o = pick(rng, ORTO);
  const [pre, mid, pos] = o.gap;
  const opts = o.opts.map(x => (x === '' ? '(nada)' : x));
  const pw = PALAVRAS.find(p => p.w === o.w);
  return ex({ type: 'choice', key: `cmpl:${o.w}`, prompt: `Completa a palavra: ${pre}___${pos}`, visual: pw ? { kind: 'emoji', text: pw.e } : undefined, speak: o.w,
    options: opts, answer: o.opts.indexOf(mid), bigOptions: true, hint: o.rule, explain: `Escreve-se «${o.w}». ${o.rule}` });
}
export function palavraCerta(rng, level) {
  const o = pick(rng, ORTO);
  const pw = PALAVRAS.find(p => p.w === o.w);
  return ex({ type: 'choice', key: `certa:${o.w}`, prompt: 'Qual destas palavras está bem escrita?', visual: pw ? { kind: 'emoji', text: pw.e } : undefined,
    ...choiceOf(rng, o.w, o.bad), hint: o.rule, explain: `A forma correta é «${o.w}». ${o.rule}` });
}
export function corrigirErros(rng, level) {
  const o = pick(rng, ORTO.filter(x => x.w.length > 2));
  const bad = pick(rng, o.bad);
  if (level === 1 || rng() < 0.5) {
    const frases = [`Escrevi a palavra ${bad} no caderno.`, `A professora ditou a palavra ${bad} hoje.`, `No quadro estava escrito ${bad} ontem.`];
    const f = pick(rng, frases).replace(/^./, c => c.toUpperCase());
    const tokens = f.replace('.', '').split(' ');
    tokens[tokens.length - 1] += '.';
    const idx = tokens.findIndex(t => t.replace('.', '') === bad);
    return ex({ type: 'tap', key: `corr:t:${bad}`, prompt: 'O Tito enganou-se numa palavra. Toca na palavra mal escrita.', tokens, answer: [idx], multi: false, inline: true,
      hint: o.rule, explain: `«${bad}» escreve-se «${o.w}». ${o.rule}` });
  }
  return ex({ type: 'input', inputMode: 'text', key: `corr:i:${bad}`, prompt: `Esta palavra está mal escrita: «${bad}». Escreve-a corretamente.`, answer: o.w, hint: o.rule, explain: `Escreve-se «${o.w}». ${o.rule}` });
}
export function ditado(rng, level) {
  if (level === 3) {
    const f = pick(rng, DITADO_FRASES);
    return ex({ type: 'dictation', key: `dit:f:${f}`, prompt: 'Ouve a frase e escreve-a.', speak: f, answer: f, sentence: true,
      hint: 'Ouve outra vez com calma. Não te esqueças da letra maiúscula e do ponto final.', explain: `A frase é: «${f}»` });
  }
  const pool = level === 1 ? wordsForLevel(1) : allWords().filter(p => ORTO.some(o => o.w === p.w) || p.s.length >= 2);
  const p = pick(rng, pool);
  const o = ORTO.find(x => x.w === p.w);
  return ex({ type: 'dictation', key: `dit:${p.w}`, prompt: 'Ouve a palavra e escreve-a.', speak: p.w, answer: p.w, visual: level === 1 ? { kind: 'emoji', text: p.e } : undefined,
    hint: 'Ouve de novo e divide a palavra em sílabas: ' + p.s.map(() => '👏').join(' '), explain: `Escreve-se «${p.w}» (${p.s.join('-')}).` + (o ? ' ' + o.rule : '') });
}
export function palavraImagem(rng, level) {
  const pool = wordsForLevel(level);
  if (rng() < 0.5) {
    const ps = sample(rng, pool, 4);
    return ex({ type: 'match', key: `img:m:${ps.map(p => p.w)}`, prompt: 'Liga cada imagem à palavra certa.', pairs: ps.map(p => [p.e, p.w]), emojiLeft: true,
      hint: 'Lê cada palavra devagar.', explain: ps.map(p => `${p.e} = ${p.w}`).join('; ') + '.' });
  }
  const p = pick(rng, pool);
  const others = sample(rng, pool.filter(x => x.w !== p.w && x.e !== p.e), 3);
  if (rng() < 0.5) {
    return ex({ type: 'choice', key: `img:e:${p.w}`, prompt: `Qual é a imagem de «${p.w}»?`, ...choiceOf(rng, p.e, others.map(o => o.e), 4), bigOptions: true, emojiOptions: true,
      hint: 'Lê a palavra sílaba a sílaba.', explain: `${p.e} é «${p.w}».` });
  }
  return ex({ type: 'choice', key: `img:w:${p.w}`, prompt: 'Que palavra corresponde à imagem?', visual: { kind: 'emoji', text: p.e }, ...choiceOf(rng, p.w, others.map(o => o.w), 4),
    hint: 'Diz o nome do que vês e procura a palavra que começa com o mesmo som.', explain: `${p.e} é «${p.w}».` });
}
export function escritaLivre(rng, level) {
  const t = pick(rng, ESCRITA);
  const minWords = level === 1 ? 10 : level === 2 ? 25 : 40;
  return ex({ type: 'freewrite', key: `esc:${t.p}`, prompt: t.p, visual: { kind: 'emoji', text: t.e }, wordBank: t.banco, minWords,
    hint: 'Começa com letra maiúscula, escreve frases curtas e acaba cada frase com ponto final.',
    explain: 'O teu texto foi guardado. Um adulto vai lê-lo contigo!' });
}

export const PT_GENERATORS = {
  'pt.leitura': leitura, 'pt.sil.div': divisaoSilabica, 'pt.sil.num': numeroSilabas, 'pt.sil.ton': silabaTonica, 'pt.alfa': ordemAlfabetica,
  'pt.flex.num': singularPlural, 'pt.flex.gen': masculinoFeminino, 'pt.cls.nomes': nomesPropriosComuns, 'pt.cls.adj': adjetivos, 'pt.cls.verbos': verbos,
  'pt.cls.todas': classesPalavras, 'pt.lex.sin': sinonimos, 'pt.lex.ant': antonimos, 'pt.lex.fam': familias, 'pt.pont': pontuacao, 'pt.frase': construirFrase,
  'pt.orto.completar': completarPalavra, 'pt.orto.certa': palavraCerta, 'pt.orto.corrigir': corrigirErros, 'pt.ditado': ditado, 'pt.imagem': palavraImagem, 'pt.escrita': escritaLivre,
};
