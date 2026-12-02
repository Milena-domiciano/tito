// Modelos (estrutura) das fichas de avaliação do 2.º ano, por disciplina e momento.
// Cada ficha concreta = modelo + número (semente). As perguntas são geradas/selecionadas de forma
// determinística, por isso a ficha n.º 3 tem sempre as mesmas perguntas (e pode ser impressa).
//
// Distribuição dos conteúdos pelos períodos: ESTIMATIVA baseada em planificações anuais de
// agrupamentos e manuais (ver docs/FICHAS_FONTES.md). As escolas não seguem todas a mesma ordem:
// os temas que o adulto marcar como «não lecionados» são substituídos automaticamente.

export const MOMENTOS = [
  { id: 'diag', nome: 'Avaliação de diagnóstico', periodo: 1, curto: 'Diagnóstico', fichas: 4, duracao: 30, nivel: 1 },
  { id: 'inter1', nome: 'Avaliação intercalar do 1.º período', periodo: 1, curto: 'Intercalar 1.º P', fichas: 5, duracao: 35, nivel: 1 },
  { id: 'final1', nome: 'Avaliação final do 1.º período', periodo: 1, curto: 'Final 1.º P', fichas: 10, duracao: 45, nivel: 1, prioridade: true },
  { id: 'inter2', nome: 'Avaliação intercalar do 2.º período', periodo: 2, curto: 'Intercalar 2.º P', fichas: 5, duracao: 35, nivel: 2 },
  { id: 'final2', nome: 'Avaliação final do 2.º período', periodo: 2, curto: 'Final 2.º P', fichas: 10, duracao: 45, nivel: 2 },
  { id: 'inter3', nome: 'Avaliação intercalar do 3.º período', periodo: 3, curto: 'Intercalar 3.º P', fichas: 5, duracao: 35, nivel: 2 },
  { id: 'final3', nome: 'Avaliação final do 3.º período', periodo: 3, curto: 'Final 3.º P', fichas: 10, duracao: 50, nivel: 3 },
  { id: 'global', nome: 'Avaliação global do 2.º ano', periodo: 3, curto: 'Global', fichas: 5, duracao: 50, nivel: 2 },
];
export const MOMENTO = Object.fromEntries(MOMENTOS.map(m => [m.id, m]));

/** Temas habitualmente avaliados em cada período (cumulativo). Estimativa — ver docs/FICHAS_FONTES.md. */
export const TEMAS_PERIODO = {
  pt: {
    1: ['pt.leitura', 'pt.alfa', 'pt.sil.div', 'pt.sil.num', 'pt.sil.ton', 'pt.flex.num', 'pt.flex.gen', 'pt.cls.nomes', 'pt.pont', 'pt.orto.completar', 'pt.orto.certa', 'pt.frase', 'pt.imagem', 'pt.ditado', 'pt.escrita'],
    2: ['pt.cls.adj', 'pt.cls.verbos', 'pt.lex.sin', 'pt.lex.ant', 'pt.orto.corrigir'],
    3: ['pt.lex.fam', 'pt.cls.todas'],
  },
  mat: {
    // 1.º período confirmado na planificação Hypatiamat: números, pares/ímpares, >,<,=, decomposição, sequências,
    // adição/subtração, problemas, horários e calendários, sólidos e figuras planas.
    1: ['mat.num.ler', 'mat.num.valor', 'mat.num.decomp', 'mat.num.comparar', 'mat.num.seq', 'mat.num.paridade', 'mat.op.adicao', 'mat.op.subtracao', 'mat.op.calc', 'mat.prob', 'mat.geo.figuras', 'mat.geo.solidos', 'mat.med.cal', 'mat.med.horas', 'mat.alg.padroes'],
    2: ['mat.op.mult', 'mat.op.tabuada', 'mat.med.dinheiro', 'mat.med.comp', 'mat.dados'],
    3: ['mat.op.divisao', 'mat.frac', 'mat.num.arred', 'mat.geo.area', 'mat.geo.voltas'],
  },
  em: {
    1: ['em.familia', 'em.tempo', 'em.corpo', 'em.saude'],
    2: ['em.natureza', 'em.animais'],
    3: ['em.plantas', 'em.ambiente', 'em.portugal', 'em.materiais'],
  },
};
/** Temas acumulados até ao período p. */
export const temasAte = (disc, p) => [1, 2, 3].filter(x => x <= p).flatMap(x => TEMAS_PERIODO[disc][x]);

/** Subtemas de Estudo do Meio por período (filtro por palavras do subtema). Estimativa. */
export const EM_SUB_PERIODO = {
  'em.familia': { 1: /parent|famíl|pertença|escola|regra|conviv|respeit|conflit|direit/i, 2: /institu|serviç|profiss|cultur/i },
  'em.tempo': { 1: /passado|present|futur|calend|dias|meses|semana|linha|fontes|datas|anivers/i, 2: /tradi|antigamente|modos|hoje/i },
  'em.corpo': { 1: /.*/ },
  'em.saude': { 1: /higien|aliment|água|sono|acident|casa|escola|112|dent|bem-estar|emoç/i, 2: /vacin|medic|rodovi|praia|piscina|física/i },
};

// ---------------- Estrutura dos grupos ----------------
// Cada item: { t: tema, n: quantidade, opts?: {...}, nivel?: ±ajuste } ; cot = cotação total do grupo (%).
export const ESTRUTURA = {
  pt: {
    diag: [
      { titulo: 'Leitura', cot: 40, leitura: true, perguntas: 5 },
      { titulo: 'Escrita de palavras', cot: 30, itens: [{ t: 'pt.imagem', n: 2 }, { t: 'pt.orto.completar', n: 2 }, { t: 'pt.alfa', n: 1 }] },
      { titulo: 'Frases', cot: 30, itens: [{ t: 'pt.frase', n: 2 }, { t: 'pt.sil.num', n: 2 }] },
    ],
    inter: [
      { titulo: 'Leitura e compreensão', cot: 45, leitura: true, perguntas: 6 },
      { titulo: 'Gramática', cot: 35, itens: 'gramatica', n: 5 },
      { titulo: 'Ortografia', cot: 20, itens: [{ t: 'pt.orto.completar', n: 1 }, { t: 'pt.orto.certa', n: 1 }, { t: 'pt.pont', n: 1 }] },
    ],
    final: [
      { titulo: 'Leitura e compreensão', cot: 40, leitura: true, perguntas: 7 },
      { titulo: 'Gramática', cot: 30, itens: 'gramatica', n: 6 },
      { titulo: 'Ortografia e pontuação', cot: 15, itens: [{ t: 'pt.orto.completar', n: 1 }, { t: 'pt.orto.certa', n: 1 }, { t: 'pt.ditado', n: 1 }, { t: 'pt.pont', n: 1 }] },
      { titulo: 'Escrita', cot: 15, itens: [{ t: 'pt.escrita', n: 1 }] },
    ],
  },
  mat: {
    diag: [
      { titulo: 'Números', cot: 40, itens: [{ t: 'mat.num.ler', n: 2 }, { t: 'mat.num.comparar', n: 1 }, { t: 'mat.num.seq', n: 2 }] },
      { titulo: 'Cálculo', cot: 35, itens: [{ t: 'mat.op.adicao', n: 2 }, { t: 'mat.op.subtracao', n: 2 }] },
      { titulo: 'Problemas e figuras', cot: 25, itens: [{ t: 'mat.prob', n: 1 }, { t: 'mat.geo.figuras', n: 1 }] },
    ],
    inter: [
      { titulo: 'Números', cot: 40, itens: 'numeros', n: 5 },
      { titulo: 'Cálculo', cot: 35, itens: 'calculo', n: 4 },
      { titulo: 'Problemas', cot: 25, itens: [{ t: 'mat.prob', n: 2 }] },
    ],
    final: [
      { titulo: 'Números', cot: 30, itens: 'numeros', n: 6 },
      { titulo: 'Cálculo', cot: 25, itens: 'calculo', n: 5 },
      { titulo: 'Problemas', cot: 25, itens: [{ t: 'mat.prob', n: 3 }] },
      { titulo: 'Geometria, medida e dados', cot: 20, itens: 'outros', n: 3 },
    ],
  },
  em: {
    diag: [{ titulo: 'O que já sei', cot: 100, itens: 'em', n: 8 }],
    inter: [{ titulo: 'Grupo único', cot: 100, itens: 'em', n: 9 }],
    final: [{ titulo: 'Temas do período', cot: 100, itens: 'em-grupos', n: 12 }],
  },
};
export const estruturaDe = (disc, momento) => ESTRUTURA[disc][momento === 'diag' ? 'diag' : momento.startsWith('inter') ? 'inter' : 'final'];

/** Pools temáticos por categoria (usados quando `itens` é uma palavra). */
export const POOLS = {
  gramatica: ['pt.alfa', 'pt.sil.div', 'pt.sil.num', 'pt.sil.ton', 'pt.flex.num', 'pt.flex.gen', 'pt.cls.nomes', 'pt.cls.adj', 'pt.cls.verbos', 'pt.lex.sin', 'pt.lex.ant', 'pt.lex.fam', 'pt.cls.todas'],
  numeros: ['mat.num.ler', 'mat.num.valor', 'mat.num.decomp', 'mat.num.comparar', 'mat.num.seq', 'mat.num.paridade', 'mat.num.arred', 'mat.frac', 'mat.alg.padroes'],
  calculo: ['mat.op.adicao', 'mat.op.subtracao', 'mat.op.calc', 'mat.op.mult', 'mat.op.tabuada', 'mat.op.divisao'],
  outros: ['mat.geo.figuras', 'mat.geo.solidos', 'mat.med.dinheiro', 'mat.med.comp', 'mat.med.horas', 'mat.med.cal', 'mat.dados', 'mat.geo.area', 'mat.geo.voltas'],
};

export const DISC_NOMES = { pt: 'Português', mat: 'Matemática', em: 'Estudo do Meio' };

/** Catálogo de todas as fichas disponíveis: id «disc-momento-n». */
export const CATALOGO = Object.keys(DISC_NOMES).flatMap(disc => MOMENTOS.flatMap(m => Array.from({ length: m.fichas }, (_, i) => ({
  id: `${disc}-${m.id}-${i + 1}`, disc, momento: m.id, numero: i + 1, periodo: m.periodo,
}))));

/** Escala indicativa usada em muitos agrupamentos do 1.º ciclo (não é a classificação da escola). */
export function mencao(pct) {
  if (pct >= 90) return 'Muito Bom';
  if (pct >= 70) return 'Bom';
  if (pct >= 50) return 'Suficiente';
  return 'Insuficiente';
}
