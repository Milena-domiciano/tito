// Valida um ficheiro do banco de Estudo do Meio.  Uso: node tools/validar-em.mjs js/content/em/banco-x.js
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const TEMAS = ['em.corpo', 'em.saude', 'em.animais', 'em.plantas', 'em.natureza', 'em.ambiente', 'em.familia', 'em.tempo', 'em.portugal', 'em.materiais'];
const TIPOS = ['escolha', 'vf', 'situacao', 'mapa', 'imagem', 'associar', 'ordenar', 'classificar', 'completar', 'tocar', 'escrita'];
const ESTATUTOS = ['AE', 'revisao', 'enriquecimento'];
const CORPO = ['coracao', 'pulmoes', 'estomago', 'rins', 'cerebro', 'intestinos', 'figado', 'bexiga'];
const MAPA = ['continente', 'acores', 'madeira', 'espanha', 'oceano', 'norte', 'centro', 'lisboa', 'alentejo', 'algarve'];

/** Valida um item do banco; devolve lista de problemas. */
export function validarItem(it) {
  const p = [];
  const req = ['id', 'dominio', 'tema', 'subtema', 'objetivo', 'nivel', 'estatuto', 'tipo', 'enunciado', 'pista', 'explicacao'];
  for (const k of req) if (it[k] === undefined || it[k] === '') p.push('falta ' + k);
  if (!TEMAS.includes(it.tema)) p.push('tema inválido ' + it.tema);
  if (!TIPOS.includes(it.tipo)) p.push('tipo inválido ' + it.tipo);
  if (!ESTATUTOS.includes(it.estatuto)) p.push('estatuto inválido');
  if (![1, 2, 3].includes(it.nivel)) p.push('nível inválido');
  if (it.visual) {
    const v = it.visual;
    if (v.kind === 'corpo' && !CORPO.includes(v.destaque)) p.push('órgão inválido ' + v.destaque);
    if (v.kind === 'ptmap' && v.destaque && !MAPA.includes(v.destaque)) p.push('região inválida ' + v.destaque);
    if (!['emoji', 'corpo', 'ptmap', 'calendar'].includes(v.kind)) p.push('visual inválido ' + v.kind);
  }
  switch (it.tipo) {
    case 'escolha': case 'situacao': case 'mapa': case 'imagem': case 'completar':
      if (it.tipo === 'completar' && !/___/.test(it.enunciado)) p.push('completar sem ___');
      if (!Array.isArray(it.opcoes) || it.opcoes.length < 2 || it.opcoes.length > 4) p.push('opcoes 2-4');
      else {
        if (new Set(it.opcoes).size !== it.opcoes.length) p.push('opções repetidas');
        if (!(it.correta >= 0 && it.correta < it.opcoes.length)) p.push('correta inválida');
      }
      if (it.tipo === 'mapa' && (!it.visual || it.visual.kind !== 'ptmap')) p.push('mapa sem visual ptmap');
      break;
    case 'vf': if (typeof it.verdadeiro !== 'boolean') p.push('vf sem verdadeiro'); break;
    case 'associar':
      if (!Array.isArray(it.pares) || it.pares.length < 3 || it.pares.length > 5) p.push('pares 3-5');
      else {
        if (new Set(it.pares.map(x => x[0])).size !== it.pares.length) p.push('pares esquerda repetidos');
        if (new Set(it.pares.map(x => x[1])).size !== it.pares.length) p.push('pares direita repetidos');
      }
      break;
    case 'ordenar':
      if (!Array.isArray(it.itens) || it.itens.length < 3 || it.itens.length > 6) p.push('itens 3-6');
      else if (new Set(it.itens).size !== it.itens.length) p.push('itens repetidos');
      break;
    case 'classificar':
      if (!Array.isArray(it.categorias) || it.categorias.length < 2 || it.categorias.length > 4) p.push('categorias 2-4');
      if (!Array.isArray(it.itensCat) || it.itensCat.length < 4 || it.itensCat.length > 8) p.push('itensCat 4-8');
      else {
        for (const x of it.itensCat) if (!(x.c >= 0 && x.c < (it.categorias || []).length) || !x.t) p.push('itensCat inválido');
        if (new Set(it.itensCat.map(x => x.t)).size !== it.itensCat.length) p.push('itensCat repetidos');
      }
      break;
    case 'tocar':
      if (!Array.isArray(it.tokens) || it.tokens.length < 3) p.push('tokens >=3');
      if (!Array.isArray(it.corretos) || !it.corretos.length || it.corretos.some(i => !(i >= 0 && i < (it.tokens || []).length))) p.push('corretos inválidos');
      if (it.tokens && new Set(it.tokens).size !== it.tokens.length) p.push('tokens repetidos');
      break;
    case 'escrita': if (!it.criterios) p.push('escrita sem criterios'); break;
  }
  return p;
}


const f = process.argv[2];
const m = await import(pathToFileURL(resolve(f)).href);
const itens = m.ITENS;
let erros = 0;
for (const it of itens) { const p = validarItem(it); if (p.length) { erros++; console.log(it.id, '→', p.join('; ')); } }
const ids = itens.map(x => x.id); const dups = ids.filter((x, i) => ids.indexOf(x) !== i);
if (dups.length) { erros++; console.log('ids repetidos:', dups); }
const por = {}; for (const it of itens) { por[it.tema] ??= {}; por[it.tema][it.tipo] = (por[it.tema][it.tipo] || 0) + 1; }
console.log(itens.length, 'itens; por tema/tipo:', JSON.stringify(por));
const niv = [1, 2, 3].map(n => itens.filter(i => i.nivel === n).length); console.log('níveis 1/2/3:', niv.join('/'));
console.log(erros ? `❌ ${erros} problemas` : '✅ válido');
process.exit(erros ? 1 : 0);
