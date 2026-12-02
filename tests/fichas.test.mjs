// Testes das fichas de avaliação: construção, cotações, correção (incl. parcial), determinismo e matérias lecionadas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFicha, corrigir, fracao, dividir } from '../js/gen/fichas.js';
import { CATALOGO, MOMENTOS, temasAte, mencao } from '../js/content/fichas/modelos.js';
import { TEXTOS_FICHAS } from '../js/content/fichas/textos-fichas.js';
import { greedyCoins } from '../js/gen/matematica.js';

const certa = (e) => {
  switch (e.type) {
    case 'choice': return e.answer;
    case 'input': case 'dictation': return String(e.answer);
    case 'order': return e.items.slice();
    case 'match': return e.pairs.map(p => p[1]);
    case 'tap': return e.answer.slice();
    case 'sort': return e.items.map(i => i.cat);
    case 'split': return e.answer.slice();
    case 'clockset': return { ...e.answer };
    case 'coins': return greedyCoins(e.target, e.available);
    case 'symmetry': return e.answer.map(c => c.slice());
    case 'freewrite': return 'Uma resposta escrita pela criança.';
  }
};
const itensDe = (f) => f.grupos.flatMap(g => g.itens);

test('textos das fichas: 30 textos, 10 por período, perguntas válidas', () => {
  assert.equal(TEXTOS_FICHAS.length, 30);
  for (const p of [1, 2, 3]) assert.equal(TEXTOS_FICHAS.filter(t => t.periodo === p).length, 10);
  assert.equal(new Set(TEXTOS_FICHAS.map(t => t.id)).size, 30);
  for (const t of TEXTOS_FICHAS) {
    const txt = t.paragrafos.join(' ');
    for (const q of t.perguntas) {
      if (q.tipo === 'escolha') { assert.ok(q.correta >= 0 && q.correta < q.opcoes.length, t.id); assert.equal(new Set(q.opcoes).size, q.opcoes.length, t.id); }
      if (q.tipo === 'vf') { assert.equal(q.afirmacoes.length, 4, t.id); }
      if (q.tipo === 'ordenar') assert.equal(q.itens.length, 4, t.id);
      if (q.tipo === 'completar') { assert.ok(q.opcoes.includes(q.resposta), t.id); assert.ok(txt.includes(q.frase.replace('___', q.resposta).replace(/[«»]/g, '').trim().slice(0, 25)), `${t.id}: frase não está no texto: ${q.frase}`); }
      if (q.tipo === 'aberta') assert.ok(q.criterios && q.respostaModelo, t.id);
    }
  }
});

test('catálogo: pelo menos 10 fichas por disciplina e período (90+)', () => {
  assert.ok(CATALOGO.length >= 90);
  for (const d of ['pt', 'mat', 'em']) for (const p of [1, 2, 3]) assert.ok(CATALOGO.filter(c => c.disc === d && c.periodo === p).length >= 10, `${d} ${p}`);
});

test('todas as fichas: cotações somam 100, respostas certas dão a cotação toda, em branco dá 0', () => {
  for (const c of CATALOGO) {
    const f = buildFicha({ disc: c.disc, momento: c.momento, numero: c.numero });
    assert.equal(f.total, 100, c.id);
    for (const g of f.grupos) assert.equal(g.itens.reduce((a, x) => a + x.cot, 0), g.cot, `${c.id} ${g.titulo}`);
    const its = itensDe(f);
    assert.ok(its.length >= 5, c.id);
    assert.equal(new Set(its.map(x => x.e.key)).size, its.length, `${c.id}: perguntas repetidas`);
    // temas dentro do período (cumulativo)
    const ok = new Set(temasAte(c.disc, c.periodo));
    for (const x of its) assert.ok(ok.has(x.e.topic), `${c.id}: ${x.e.topic} fora do período ${c.periodo}`);
    const resp = Object.fromEntries(its.map(x => [x.n, certa(x.e)]));
    const r = corrigir(f, resp);
    const manual = its.filter(x => x.e.manual).reduce((a, x) => a + x.cot, 0);
    assert.equal(Math.round(r.pts), 100 - manual, `${c.id}: respostas certas não dão a cotação toda`);
    assert.equal(r.pendentes, its.filter(x => x.e.manual).length);
    assert.equal(r.pct, r.pendentes ? null : 100, 'sem classificação definitiva enquanto há correção manual');
    const vazio = corrigir(f, {});
    assert.equal(vazio.pts, 0); assert.equal(vazio.vazias, its.length);
  }
});

test('fichas são determinísticas e as variantes têm perguntas diferentes', () => {
  const a = buildFicha({ disc: 'mat', momento: 'final1', numero: 3 });
  const b = buildFicha({ disc: 'mat', momento: 'final1', numero: 3 });
  assert.deepEqual(itensDe(a).map(x => x.e.key), itensDe(b).map(x => x.e.key));
  const v = buildFicha({ disc: 'mat', momento: 'final1', numero: 3, id: 'mat-final1-3~v1', variante: 1 });
  const same = itensDe(v).filter((x, i) => x.e.key === itensDe(a)[i]?.e.key).length;
  assert.ok(same < itensDe(a).length / 2, 'a variante devia ter perguntas diferentes');
  const outra = buildFicha({ disc: 'mat', momento: 'final1', numero: 4 });
  assert.notDeepEqual(itensDe(a).map(x => x.e.key), itensDe(outra).map(x => x.e.key));
});

test('matérias não lecionadas são substituídas', () => {
  const enabled = { 'mat.geo.figuras': false, 'mat.geo.solidos': false, 'mat.med.horas': false };
  for (let n = 1; n <= 10; n++) {
    const f = buildFicha({ disc: 'mat', momento: 'final1', numero: n }, { enabled });
    for (const x of itensDe(f)) assert.ok(!(x.e.topic in enabled), `${x.e.topic} devia ter sido substituído`);
    assert.ok(f.substituidos.includes('mat.geo.figuras'));
  }
});

test('correção parcial: associar, classificar e ordenar dão pontuação proporcional', () => {
  const m = { type: 'match', pairs: [['a', '1'], ['b', '2'], ['c', '3'], ['d', '4']] };
  assert.equal(fracao(m, ['1', '2', '4', '3']), 0.5);
  const s = { type: 'sort', categories: ['V', 'F'], items: [{ text: 'x', cat: 0 }, { text: 'y', cat: 1 }, { text: 'z', cat: 0 }, { text: 'w', cat: 1 }] };
  assert.equal(fracao(s, [0, 1, 1, 0]), 0.5);
  const o = { type: 'order', items: ['1', '2', '3', '4'] };
  assert.equal(fracao(o, ['1', '2', '4', '3']), 0.5);
  assert.equal(fracao({ type: 'freewrite', manual: true }, 'texto'), null);
  assert.deepEqual(dividir(40, 7).reduce((a, b) => a + b, 0), 40);
});

test('fichas personalizadas respeitam matérias, número e tipos', () => {
  const f = buildFicha({ id: 'c-x', disc: 'pt', periodo: 1, topics: ['pt.sil.div', 'pt.flex.num'], n: 8, tipos: ['choice'] });
  assert.equal(f.total, 100);
  assert.equal(itensDe(f).length, 8);
  for (const x of itensDe(f)) assert.ok(['pt.sil.div', 'pt.flex.num'].includes(x.e.topic));
});

test('escala indicativa de menções', () => {
  assert.equal(mencao(95), 'Muito Bom'); assert.equal(mencao(70), 'Bom'); assert.equal(mencao(50), 'Suficiente'); assert.equal(mencao(49.9), 'Insuficiente');
});
