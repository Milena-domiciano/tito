// Estudo do Meio: os exercícios vêm de um banco curado (js/content/em/banco-*.js), validado por testes.
// Cada item é convertido para um dos tipos de interação da aplicação.
import { shuffle } from './util.js';
import { BANCO } from '../content/em/index.js';

export const EM_TEMAS = ['em.corpo', 'em.saude', 'em.animais', 'em.plantas', 'em.natureza', 'em.ambiente', 'em.familia', 'em.tempo', 'em.portugal', 'em.materiais'];
export const TIPO_NOMES = {
  escolha: 'Escolha múltipla', vf: 'Verdadeiro ou falso', situacao: 'Situações do dia a dia', imagem: 'Imagens', mapa: 'Mapas',
  associar: 'Associar', ordenar: 'Ordenar', classificar: 'Classificar', completar: 'Completar', tocar: 'Identificar', escrita: 'Resposta escrita',
};

const byId = new Map(BANCO.map(it => [it.id, it]));
export const itemById = (id) => byId.get(id);
export const subtemasDe = (tema) => [...new Set(BANCO.filter(i => i.tema === tema).map(i => i.subtema))];
export const tiposDe = (tema) => [...new Set(BANCO.filter(i => i.tema === tema).map(i => i.tipo))];

/** Converte um item do banco num exercício da aplicação. */
export function toExercise(it, rng) {
  const base = {
    key: it.id, hint: it.pista, explain: it.explicacao, explain2: it.explicacao2, visual: it.visual,
    sub: it.subtema, objetivo: it.objetivo, estatuto: it.estatuto, ref: it.ref, emItem: it.id,
  };
  switch (it.tipo) {
    case 'escolha': case 'situacao': case 'mapa': case 'imagem': case 'completar': {
      const order = shuffle(rng, it.opcoes.map((_, i) => i));
      return { ...base, type: 'choice', prompt: it.enunciado, options: order.map(i => it.opcoes[i]), answer: order.indexOf(it.correta),
        emojiOptions: it.tipo === 'imagem', bigOptions: it.tipo === 'imagem' };
    }
    case 'vf':
      return { ...base, type: 'choice', prompt: `Verdadeiro ou falso? «${it.enunciado.replace(/^Verdadeiro ou falso[?:]\s*/i, '')}»`, options: ['Verdadeiro', 'Falso'], answer: it.verdadeiro ? 0 : 1 };
    case 'associar':
      return { ...base, type: 'match', prompt: it.enunciado, pairs: it.pares.map(p => [p[0], p[1]]) };
    case 'ordenar':
      return { ...base, type: 'order', prompt: it.enunciado, items: it.itens.slice() };
    case 'classificar':
      return { ...base, type: 'sort', prompt: it.enunciado, categories: it.categorias, items: it.itensCat.map(x => ({ text: x.t, cat: x.c })) };
    case 'tocar':
      return { ...base, type: 'tap', prompt: it.enunciado, tokens: it.tokens.slice(), answer: it.corretos.slice(), multi: true };
    case 'escrita':
      return { ...base, type: 'freewrite', prompt: it.enunciado, wordBank: it.palavras || [], minWords: 5, criterios: it.criterios };
    default:
      throw new Error('Tipo de item desconhecido: ' + it.tipo);
  }
}

/** Gerador para um tema: escolhe um item do nível pedido (ou próximo), com filtros opcionais. */
function makeGen(tema) {
  return (rng, level = 1, opts = {}) => {
    let pool = BANCO.filter(i => i.tema === tema && (!opts.sub || i.subtema === opts.sub) && (!opts.tipo || i.tipo === opts.tipo) && (opts.escrita || i.tipo !== 'escrita' || opts.tipo === 'escrita'));
    if (!pool.length) pool = BANCO.filter(i => i.tema === tema && i.tipo !== 'escrita');
    // evitar itens recentes ou já usados nesta ficha (se houver alternativas)
    if (opts._avoid?.size) { const fresh = pool.filter(i => !opts._avoid.has(i.id)); if (fresh.length) pool = fresh; }
    // preferir o nível pedido; aceitar o vizinho para haver variedade
    const same = pool.filter(i => i.nivel === level);
    const near = pool.filter(i => Math.abs(i.nivel - level) === 1);
    const src = same.length && (rng() < 0.8 || !near.length) ? same : near.length ? near : pool;
    const it = src[Math.floor(rng() * src.length)];
    return toExercise(it, rng);
  };
}
export const EM_GENERATORS = Object.fromEntries(EM_TEMAS.map(t => [t, makeGen(t)]));
export { BANCO };
