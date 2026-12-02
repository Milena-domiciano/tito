// Construção, cotação e correção de fichas de avaliação (puro: sem DOM, testável em Node).
import { makeRng, shuffle, normText } from './util.js';
import { generate, check } from './index.js';
import { BANCO } from './estudomeio.js';
import { TEXTOS_FICHAS } from '../content/fichas/textos-fichas.js';
import { MOMENTO, TEMAS_PERIODO, temasAte, estruturaDe, POOLS, EM_SUB_PERIODO, DISC_NOMES } from '../content/fichas/modelos.js';

export function hashStr(s) { let x = 2166136261; for (const c of String(s)) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619) >>> 0; } return x; }

/** Divide uma cotação total por k perguntas (inteiros que somam exatamente o total). */
export function dividir(total, k) {
  const base = Math.floor(total / k), resto = total - base * k;
  return Array.from({ length: k }, (_, i) => base + (i < resto ? 1 : 0));
}

// ---------- Perguntas de leitura (textos próprios das fichas) ----------
function leituraItens(rng, texto, nPerg, periodo) {
  const P = texto.perguntas;
  const by = (t) => P.filter(q => q.tipo === t);
  const esc = by('escolha'), vf = by('vf')[0], ord = by('ordenar')[0], comp = by('completar')[0], ab = by('aberta')[0];
  const ordem = [esc[0], vf, esc[1], ord, comp, esc[2], ab].filter(Boolean).slice(0, nPerg);
  const passage = { id: texto.id, titulo: texto.titulo, emoji: texto.emoji, paragrafos: texto.paragrafos };
  return ordem.map((q, k) => {
    const key = `ficha:${texto.id}:${k}`;
    const base = { topic: 'pt.leitura', level: periodo, key, passage, hint: 'Relê o texto com atenção.', explain: q.explicacao || '' };
    switch (q.tipo) {
      case 'escolha': {
        const o = shuffle(rng, q.opcoes.map((_, i) => i));
        return { ...base, type: 'choice', prompt: q.pergunta, options: o.map(i => q.opcoes[i]), answer: o.indexOf(q.correta), sub: q.inferencia ? 'Inferência' : 'Informação do texto' };
      }
      case 'vf':
        return { ...base, type: 'sort', prompt: 'Classifica cada afirmação como verdadeira (V) ou falsa (F), de acordo com o texto.', categories: ['Verdadeiro', 'Falso'],
          items: shuffle(rng, q.afirmacoes).map(a => ({ text: a.texto, cat: a.verdadeiro ? 0 : 1 })), sub: 'Verdadeiro ou falso' };
      case 'ordenar':
        return { ...base, type: 'order', prompt: 'Ordena as frases de acordo com o texto (1 a 4).', items: q.itens.slice(), sub: 'Sequência' };
      case 'completar':
        if (periodo === 1) {
          const o = shuffle(rng, q.opcoes.slice());
          return { ...base, type: 'choice', prompt: `Completa a frase do texto: «${q.frase}»`, options: o, answer: o.indexOf(q.resposta), sub: 'Completar' };
        }
        return { ...base, type: 'input', inputMode: 'text', prompt: `Completa a frase do texto com a palavra que falta: «${q.frase}»`, answer: q.resposta, sub: 'Completar' };
      case 'aberta':
        return { ...base, type: 'freewrite', prompt: q.pergunta, wordBank: [], minWords: 4, criterios: q.criterios, respostaModelo: q.respostaModelo, manual: true, sub: 'Resposta escrita' };
      default: return null;
    }
  }).filter(Boolean);
}

/** Temas do período permitidos (respeita «matérias lecionadas» se fornecido). */
function temasPermitidos(disc, periodo, enabled, apenasPeriodo = false) {
  const base = apenasPeriodo ? TEMAS_PERIODO[disc][periodo] : temasAte(disc, periodo);
  if (!enabled) return { temas: base, substituidos: [] };
  const ok = base.filter(t => enabled[t] !== false);
  return { temas: ok.length ? ok : base, substituidos: base.filter(t => enabled[t] === false) };
}

/** Escolhe opções de subtema de Estudo do Meio adequadas ao período. */
function emOpts(rng, tema, periodo) {
  const regras = EM_SUB_PERIODO[tema];
  if (!regras) return undefined;
  const subs = [...new Set(BANCO.filter(i => i.tema === tema).map(i => i.subtema))];
  const ok = subs.filter(s => [1, 2, 3].some(p => p <= periodo && regras[p] && regras[p].test(s)));
  return ok.length ? { sub: ok[Math.floor(rng() * ok.length)] } : undefined;
}

/**
 * Constrói uma ficha.
 * @param {{disc:string, momento?:string, numero?:number, periodo?:number, topics?:string[], n?:number, nivel?:number, tipos?:string[], titulo?:string, id?:string}} spec
 * @param {{enabled?:object}} ctx
 */
export function buildFicha(spec, ctx = {}) {
  const disc = spec.disc;
  const m = spec.momento ? MOMENTO[spec.momento] : null;
  const periodo = spec.periodo || m?.periodo || 1;
  const id = spec.id || `${disc}-${spec.momento}-${spec.numero}`;
  const rng = makeRng(hashStr(id) + (spec.variante || 0) * 7919);
  const nivel = spec.nivel || (spec.momento === 'diag' ? 1 : m?.nivel || 1);
  const used = new Set();
  const grupos = [];
  const { temas: permitidos, substituidos } = temasPermitidos(disc, periodo, ctx.enabled, false);
  const lvlFor = () => Math.max(1, Math.min(3, nivel + (rng() < 0.25 ? 1 : 0) - (rng() < 0.15 ? 1 : 0)));
  const gen = (t, opts) => {
    let e = null;
    for (let tries = 0; tries < 15; tries++) {
      const cand = generate(t, lvlFor(), { rng, avoid: used, opts: t.startsWith('em.') ? (opts || emOpts(rng, t, periodo)) : opts });
      if (spec.tipos?.length && !spec.tipos.includes(cand.type) && tries < 12) continue;
      if (used.has(cand.key) && tries < 14) continue;
      e = cand; break;
    }
    used.add(e.key);
    if (t === 'pt.escrita' || e.type === 'freewrite') { e.manual = true; e.criterios ??= 'Texto com sentido, frases completas, letra maiúscula no início e ponto final; vocabulário adequado; poucos erros ortográficos.'; }
    return e;
  };

  if (spec.topics?.length) {
    // Ficha personalizada: um grupo por tema escolhido
    const temas = spec.topics.filter(t => !ctx.enabled || ctx.enabled[t] !== false);
    const n = Math.max(temas.length, spec.n || 10);
    const porTema = dividir(n, temas.length);
    const cots = dividir(100, temas.length);
    temas.forEach((t, i) => grupos.push({ titulo: tituloTema(t), cot: cots[i], itens: Array.from({ length: porTema[i] }, () => gen(t)) }));
  } else {
    for (const g of estruturaDe(disc, spec.momento)) {
      let itens = [];
      let texto = null;
      if (g.leitura) {
        const pool = TEXTOS_FICHAS.filter(t => t.periodo === Math.min(3, periodo));
        texto = pool[hashStr(id + 'texto') % pool.length];
        itens = leituraItens(rng, texto, g.perguntas, periodo);
        itens.forEach(e => used.add(e.key));
      } else if (Array.isArray(g.itens)) {
        for (const it of g.itens) {
          const t = permitidos.includes(it.t) ? it.t : null;
          for (let k = 0; k < it.n; k++) itens.push(gen(t || pick(rng, permitidos)));
        }
      } else if (g.itens === 'em' || g.itens === 'em-grupos') {
        const temasP = spec.momento === 'global' ? permitidos : permitidos.filter(t => TEMAS_PERIODO.em[periodo].includes(t)).concat(spec.momento?.startsWith('final') ? [] : []);
        const lista = temasP.length ? temasP : permitidos;
        if (g.itens === 'em-grupos') {
          const cots = dividir(g.cot, lista.length), ns = dividir(g.n, lista.length);
          lista.forEach((t, i) => grupos.push({ titulo: tituloTema(t), cot: cots[i], itens: Array.from({ length: ns[i] }, () => gen(t)) }));
          continue;
        }
        for (let k = 0; k < g.n; k++) itens.push(gen(lista[k % lista.length]));
      } else {
        const pool = POOLS[g.itens].filter(t => permitidos.includes(t));
        const ordem = shuffle(rng, pool.length ? pool : permitidos);
        for (let k = 0; k < g.n; k++) itens.push(gen(ordem[k % ordem.length]));
      }
      grupos.push({ titulo: g.titulo, cot: g.cot, texto, itens });
    }
  }
  // Numeração e cotações
  let num = 0;
  for (const g of grupos) {
    const cs = dividir(g.cot, g.itens.length);
    g.itens = g.itens.map((e, i) => ({ n: ++num, cot: cs[i], e }));
  }
  const total = grupos.reduce((a, g) => a + g.itens.reduce((b, x) => b + x.cot, 0), 0);
  return {
    id, disc, disciplina: DISC_NOMES[disc], momento: spec.momento || 'personalizada', momentoNome: m?.nome || spec.titulo || 'Ficha personalizada',
    periodo, numero: spec.numero || null, variante: spec.variante || 0, duracao: spec.duracao || m?.duracao || Math.max(15, Math.round(num * 2.5)),
    grupos, total, nPerguntas: num, substituidos,
  };
}
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
const NOMES_TEMA = { 'em.corpo': 'O corpo humano', 'em.saude': 'Saúde e segurança', 'em.familia': 'A família e a comunidade', 'em.tempo': 'O tempo e a história', 'em.natureza': 'A água, o tempo e as estações', 'em.animais': 'Os animais', 'em.plantas': 'As plantas', 'em.ambiente': 'O ambiente', 'em.portugal': 'Portugal e o espaço', 'em.materiais': 'Materiais e tecnologia' };
function tituloTema(t) { return NOMES_TEMA[t] || t; }

// ---------- Correção ----------
const vazio = (e, r) => {
  if (r == null) return true;
  if (typeof r === 'string') return !r.trim();
  if (Array.isArray(r)) return !r.length || (['sort', 'match'].includes(e.type) && r.every(x => x == null));
  return false;
};

/** Fração de acerto (0..1) de uma resposta; null = precisa de correção manual. Permite respostas parcialmente corretas. */
export function fracao(e, r) {
  if (e.manual || e.type === 'freewrite') return null;
  if (vazio(e, r)) return 0;
  switch (e.type) {
    case 'match': return e.pairs.filter((p, i) => r[i] === p[1]).length / e.pairs.length;
    case 'sort': return e.items.filter((it, i) => r[i] === it.cat).length / e.items.length;
    case 'order': return e.items.filter((x, i) => r[i] === x).length / e.items.length;
    case 'tap': {
      if (!e.multi) return check(e, r) ? 1 : 0;
      const a = new Set(e.answer); const hits = r.filter(x => a.has(x)).length; const fp = r.filter(x => !a.has(x)).length;
      return Math.max(0, (hits - fp) / e.answer.length);
    }
    case 'split': {
      const a = new Set(e.answer); const hits = r.filter(x => a.has(x)).length; const fp = r.filter(x => !a.has(x)).length;
      return check(e, r) ? 1 : Math.max(0, (hits - fp) / Math.max(1, e.answer.length)) * 0.5;
    }
    default: return check(e, r) ? 1 : 0;
  }
}

/**
 * Corrige uma ficha.
 * @param ficha  ficha construída
 * @param respostas  { [n]: resposta }
 * @param manual  { [n]: pontos atribuídos pelo adulto }
 */
export function corrigir(ficha, respostas = {}, manual = {}) {
  const itens = [];
  let pts = 0, pendentes = 0;
  for (const g of ficha.grupos) for (const it of g.itens) {
    const r = respostas[it.n];
    const f = fracao(it.e, r);
    let estado, p;
    if (f === null) {
      if (vazio(it.e, r)) { estado = 'vazia'; p = 0; }
      else if (manual[it.n] != null) { p = Math.max(0, Math.min(it.cot, Number(manual[it.n]))); estado = p >= it.cot ? 'certa' : p > 0 ? 'parcial' : 'errada'; }
      else { estado = 'pendente'; p = 0; pendentes++; }
    } else if (vazio(it.e, r)) { estado = 'vazia'; p = 0; }
    else { p = Math.round(it.cot * f * 10) / 10; estado = f >= 1 ? 'certa' : f > 0 ? 'parcial' : 'errada'; }
    pts += p;
    itens.push({ n: it.n, cot: it.cot, pts: p, estado, topic: it.e.topic, sub: it.e.sub || null, key: it.e.key });
  }
  const cont = (s) => itens.filter(x => x.estado === s).length;
  const pct = pendentes ? null : Math.round(pts * 10) / 10;
  // matérias a reforçar: temas com pontos perdidos
  const perdas = {};
  for (const x of itens) if (x.estado !== 'certa' && x.estado !== 'pendente') perdas[x.topic] = (perdas[x.topic] || 0) + (x.cot - x.pts);
  const reforco = Object.entries(perdas).sort((a, b) => b[1] - a[1]).map(([t]) => t);
  return { itens, pts: Math.round(pts * 10) / 10, pct, pendentes, certas: cont('certa'), parciais: cont('parcial'), erradas: cont('errada'), vazias: cont('vazia'), reforco };
}

/** Normaliza texto para comparação simples (usado na sugestão de temas a partir de documentos). */
export { normText };
