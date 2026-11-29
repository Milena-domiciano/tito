// Validação do banco de exercícios, curiosidades e ambientes de Estudo do Meio.
// Executar: node --test tests/em-banco.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = fileURLToPath(new URL('../js/content/em/', import.meta.url));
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

const files = readdirSync(dir).filter(f => /^banco-.*\.js$/.test(f));

test('existem ficheiros do banco de Estudo do Meio', () => assert.ok(files.length >= 1));

test('banco de exercícios: estrutura válida, ids únicos, variedade', async () => {
  const all = [];
  for (const f of files) {
    const m = await import(pathToFileURL(dir + f).href);
    assert.ok(Array.isArray(m.ITENS), f + ' sem export ITENS');
    all.push(...m.ITENS.map(x => ({ ...x, _f: f })));
  }
  const erros = [];
  for (const it of all) { const p = validarItem(it); if (p.length) erros.push(`${it._f} ${it.id}: ${p.join(', ')}`); }
  assert.deepEqual(erros.slice(0, 30), [], erros.length + ' itens inválidos');
  const ids = all.map(x => x.id);
  assert.equal(new Set(ids).size, ids.length, 'ids repetidos: ' + ids.filter((x, i) => ids.indexOf(x) !== i).slice(0, 5));
  const enun = all.map(x => x.enunciado.trim().toLowerCase());
  const dup = enun.filter((x, i) => enun.indexOf(x) !== i && !/^(verdadeiro ou falso|ordena|associa|liga)/.test(x));
  assert.ok(dup.length <= all.length * 0.03, 'muitos enunciados repetidos: ' + dup.slice(0, 5));
});

test('curiosidades: estrutura e referência', async () => {
  let m; try { m = await import(pathToFileURL(dir + 'curiosidades.js').href); } catch { return; }
  for (const c of m.CURIOSIDADES) {
    for (const k of ['id', 'emoji', 'titulo', 'texto', 'pergunta', 'opcoes', 'correta', 'mais', 'ref', 'categoria', 'estatuto']) assert.ok(c[k] !== undefined && c[k] !== '', `${c.id} falta ${k}`);
    assert.ok(c.correta >= 0 && c.correta < c.opcoes.length, c.id);
    assert.equal(new Set(c.opcoes).size, c.opcoes.length, c.id);
  }
  assert.equal(new Set(m.CURIOSIDADES.map(c => c.id)).size, m.CURIOSIDADES.length);
});
