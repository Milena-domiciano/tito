// Testes automatizados dos geradores e do banco de conteúdos.
// Executar:  node --test app/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { GENERATORS, generate, check, answerText } from '../js/gen/index.js';
import { makeRng, porExtenso, horaPorExtenso, euros, normNum } from '../js/gen/util.js';
import { PALAVRAS, ORTO, GENERO, FRASES, SINONIMOS, ANTONIMOS } from '../js/content/palavras.js';
import { TEXTOS } from '../js/content/textos.js';
import { TOPICOS } from '../js/content/curriculo.js';
import { parseFrase } from '../js/gen/portugues.js';
import { greedyCoins } from '../js/gen/matematica.js';

const N = 250;

/** Constrói a resposta correta para cada tipo de exercício. */
export function correctResponse(e) {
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
    default: return null;
  }
}
function wrongResponse(e) {
  switch (e.type) {
    case 'choice': return (e.answer + 1) % e.options.length;
    case 'input': return e.inputMode === 'numeric' ? String(Number(e.answer) + 1) : e.answer + 'x';
    case 'dictation': return e.answer + 'x';
    case 'order': return e.items.slice().reverse();
    case 'match': return e.pairs.map((p, i, a) => a[(i + 1) % a.length][1]);
    case 'tap': return [];
    case 'sort': return e.items.map(i => (i.cat + 1) % e.categories.length);
    case 'split': return [];
    case 'clockset': return { h: (e.answer.h % 12) + 1, m: e.answer.m };
    case 'coins': return [e.target + 1];
    case 'symmetry': return [];
    default: return null;
  }
}

test('todos os tópicos do currículo têm gerador e vice-versa', () => {
  for (const t of TOPICOS) assert.ok(GENERATORS[t.id], 'sem gerador: ' + t.id);
  for (const id of Object.keys(GENERATORS)) assert.ok(TOPICOS.find(t => t.id === id), 'gerador sem tópico: ' + id);
});

for (const topic of Object.keys(GENERATORS)) {
  test(`gerador ${topic}: estrutura, resposta certa aceite e errada rejeitada`, () => {
    const rng = makeRng(12345);
    const keys = new Set();
    for (let level = 1; level <= 3; level++) {
      for (let i = 0; i < N; i++) {
        const e = generate(topic, level, { rng });
        keys.add(e.key);
        assert.ok(e.type && e.prompt && e.key, `${topic} incompleto`);
        assert.ok(e.hint && e.explain, `${topic} sem pista/explicação: ${e.key}`);
        const s = JSON.stringify(e);
        assert.ok(!/undefined|NaN|null,"answer"|\[object/.test(s.replace(/"visual":undefined/g, '')), `${topic} texto inválido: ${s.slice(0, 300)}`);
        if (e.type === 'choice') {
          assert.ok(e.options.length >= 2, `${topic} poucas opções: ${s}`);
          assert.equal(new Set(e.options).size, e.options.length, `${topic} opções repetidas: ${e.options}`);
          assert.ok(e.answer >= 0 && e.answer < e.options.length, `${topic} índice inválido`);
        }
        if (e.type === 'input' && e.inputMode === 'numeric') {
          assert.ok(Number.isInteger(Number(e.answer)) && Number(e.answer) >= 0, `${topic} resposta numérica inválida: ${e.answer}`);
        }
        if (e.type === 'order' && !e.wordTiles) assert.equal(new Set(e.items).size, e.items.length, `${topic} itens repetidos: ${e.items}`);
        if (e.type === 'freewrite') { assert.equal(check(e, 'texto'), null); continue; }
        const ok = correctResponse(e);
        assert.equal(check(e, ok), true, `${topic} resposta certa rejeitada: ${s.slice(0, 400)}`);
        assert.equal(check(e, wrongResponse(e)), false, `${topic} resposta errada aceite: ${s.slice(0, 400)}`);
        assert.ok(answerText(e).length > 0);
      }
    }
    // variedade: evita repetição excessiva
    assert.ok(keys.size >= (topic === 'pt.escrita' ? 5 : 8), `${topic} pouca variedade: ${keys.size}`);
  });
}

test('evita perguntas recentes (avoid)', () => {
  const rng = makeRng(7);
  const avoid = new Set();
  let repeats = 0;
  for (let i = 0; i < 40; i++) {
    const e = generate('mat.op.adicao', 2, { rng, avoid });
    if (avoid.has(e.key)) repeats++;
    avoid.add(e.key);
  }
  assert.equal(repeats, 0);
});

test('aritmética: o resultado corresponde ao enunciado', () => {
  const rng = makeRng(99);
  for (const topic of ['mat.op.adicao', 'mat.op.subtracao', 'mat.op.mult', 'mat.op.tabuada', 'mat.op.calc']) {
    for (let lv = 1; lv <= 3; lv++) for (let i = 0; i < 300; i++) {
      const e = generate(topic, lv, { rng });
      let m;
      if ((m = e.prompt.match(/^(\d+) ([+−×]) (\d+) = \?$/))) {
        const [a, op, b] = [Number(m[1]), m[2], Number(m[3])];
        const r = op === '+' ? a + b : op === '−' ? a - b : a * b;
        assert.equal(e.answer, r, e.prompt);
        assert.ok(r >= 0);
      }
      if ((m = e.prompt.match(/^Completa: (\d+) \+ ___ = (\d+)$/))) assert.equal(Number(m[1]) + e.answer, Number(m[2]), e.prompt);
      if ((m = e.prompt.match(/^Completa: (\d+) − (\d+) = ___ − (\d+)$/))) assert.equal(Number(m[1]) - Number(m[2]), e.answer - Number(m[3]), e.prompt);
      if ((m = e.prompt.match(/^(\d+) \+ ___ = (\d+)$/))) assert.equal(Number(m[1]) + e.answer, Number(m[2]), e.prompt);
    }
  }
});

test('tabuadas respeitam as AE (só 2, 3, 4, 5 e 10)', () => {
  const rng = makeRng(5);
  for (let lv = 1; lv <= 3; lv++) for (let i = 0; i < 500; i++) {
    const e = generate('mat.op.tabuada', lv, { rng });
    const [, a, b] = e.prompt.match(/(\d+) × (\d+)/).map(Number);
    assert.ok([2, 3, 4, 5, 10].includes(a) || [2, 3, 4, 5, 10].includes(b), e.prompt);
  }
});

test('divisões são sempre exatas', () => {
  const rng = makeRng(8);
  for (let lv = 1; lv <= 3; lv++) for (let i = 0; i < 300; i++) {
    const e = generate('mat.op.divisao', lv, { rng });
    const nums = e.prompt.match(/\d+/g).map(Number);
    assert.equal(nums[0] % nums[1], 0, e.prompt);
    assert.equal(nums[0] / nums[1], e.answer, e.prompt);
  }
});

test('números por extenso (pt-PT)', () => {
  const casos = { 0: 'zero', 16: 'dezasseis', 17: 'dezassete', 19: 'dezanove', 14: 'catorze', 21: 'vinte e um', 100: 'cem', 101: 'cento e um',
    110: 'cento e dez', 345: 'trezentos e quarenta e cinco', 500: 'quinhentos', 999: 'novecentos e noventa e nove', 1000: 'mil', 206: 'duzentos e seis' };
  for (const [n, s] of Object.entries(casos)) assert.equal(porExtenso(Number(n)), s);
});

test('horas, dinheiro e números', () => {
  assert.equal(horaPorExtenso(3, 0), 'três horas');
  assert.equal(horaPorExtenso(1, 0), 'uma hora');
  assert.equal(horaPorExtenso(12, 0), 'doze horas');
  assert.equal(horaPorExtenso(4, 30), 'quatro e meia');
  assert.equal(euros(150), '1,50 €');
  assert.equal(euros(5), '0,05 €');
  assert.equal(normNum(' 1,5 € '), 1.5);
});

test('banco de palavras: sílabas reconstroem a palavra e tónica válida', () => {
  for (const p of PALAVRAS) {
    assert.equal(p.s.join(''), p.w, p.w);
    assert.ok(p.t >= 0 && p.t < p.s.length, p.w);
    assert.ok(p.e, p.w);
  }
  assert.equal(new Set(PALAVRAS.map(p => p.w)).size, PALAVRAS.length, 'palavras repetidas');
});

test('ortografia: lacunas formam a palavra e as erradas são diferentes', () => {
  for (const o of ORTO) {
    assert.equal(o.gap.join(''), o.w, o.w);
    assert.ok(o.opts.includes(o.gap[1]), o.w);
    for (const b of o.bad) assert.notEqual(b, o.w);
    // nenhuma opção alternativa pode formar a própria palavra
    for (const op of o.opts.filter(x => x !== o.gap[1])) assert.notEqual(o.gap[0] + op + o.gap[2], o.w);
  }
});

test('frases anotadas e listas lexicais', () => {
  for (const f of FRASES) {
    const t = parseFrase(f);
    assert.ok(t.some(x => x.c === 'V'), 'frase sem verbo: ' + f);
    assert.ok(t[t.length - 1].c === 'P', 'frase sem pontuação final: ' + f);
    for (const x of t.filter(x => x.c === 'NP')) assert.match(x.t, /^[A-ZÁÉÍÓÚÂÊÔ]/, 'nome próprio sem maiúscula: ' + x.t);
  }
  for (const [a, b] of [...SINONIMOS, ...ANTONIMOS, ...GENERO]) assert.notEqual(a, b);
});

test('textos de leitura: estrutura e coerência', () => {
  assert.ok(TEXTOS.length >= 12);
  for (const t of TEXTOS) {
    const txt = t.paragrafos.join(' ');
    for (const p of t.personagens) assert.ok(txt.includes(p.split(' ').pop()), `${t.id}: personagem ausente ${p}`);
    for (const p of t.naoPersonagens) assert.ok(!new RegExp(`\\b${p}\\b`, 'i').test(txt), `${t.id}: distrator presente ${p}`);
    assert.equal(t.sequencia.length, 4);
    for (const q of t.perguntas) {
      if (q.tipo === 'escolha') { assert.equal(q.opcoes.length, 3); assert.ok(q.correta >= 0 && q.correta < 3); assert.equal(new Set(q.opcoes).size, 3); }
      else assert.equal(typeof q.verdadeiro, 'boolean');
      assert.ok(q.pista && q.explicacao);
    }
  }
});
