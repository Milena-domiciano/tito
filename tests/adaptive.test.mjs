// Testes do motor adaptativo, armazenamento, recompensas e plano da Missão do Dia.
import test from 'node:test';
import assert from 'node:assert/strict';

// localStorage mínimo para Node
const mem = new Map();
globalThis.localStorage = { getItem: k => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k) };

const store = await import('../js/core/store.js');
const ad = await import('../js/core/adaptive.js');
const rw = await import('../js/core/rewards.js');

test('estado por omissão: extensões desativadas, restantes ativas', () => {
  store._setState(null);
  const s = store.getState();
  assert.equal(s.settings.enabledTopics['mat.geo.simetria'], false);
  assert.equal(s.settings.enabledTopics['mat.med.massa'], false);
  assert.equal(s.settings.enabledTopics['mat.op.adicao'], true);
});

test('o nível sobe com domínio consistente e desce com dificuldades', () => {
  store._setState(null);
  for (let i = 0; i < 6; i++) ad.recordAttempt('mat.op.adicao', true, 'k' + i);
  assert.ok(ad.levelOf('mat.op.adicao') >= 2, 'devia subir de nível');
  const lv = ad.levelOf('mat.op.adicao');
  ad.recordAttempt('mat.op.adicao', false, 'x1');
  ad.recordAttempt('mat.op.adicao', false, 'x2');
  assert.equal(ad.levelOf('mat.op.adicao'), lv - 1, 'devia descer um nível');
});

test('repetição espaçada: acertos adiam a revisão, erros antecipam-na', () => {
  store._setState(null);
  ad.recordAttempt('pt.alfa', true, 'a');
  const t = ad.topicState('pt.alfa');
  assert.ok(t.due > Date.now(), 'revisão no futuro');
  assert.equal(t.box, 1);
  ad.recordAttempt('pt.alfa', true, 'b'); // mesmo dia: não sobe 2 caixas
  assert.equal(ad.topicState('pt.alfa').box, 1);
  ad.recordAttempt('pt.alfa', false, 'c');
  assert.equal(ad.topicState('pt.alfa').box, 0);
  assert.ok(ad.topicState('pt.alfa').due <= Date.now() + 1000);
});

test('domínio exige prática em 2 dias diferentes', () => {
  store._setState(null);
  for (let i = 0; i < 20; i++) ad.recordAttempt('mat.dados', true, 'd' + i);
  assert.notEqual(ad.status('mat.dados').code, 'dominado');
  ad.topicState('mat.dados').lastDay = '2000-01-01';
  ad.recordAttempt('mat.dados', true, 'z');
  assert.equal(ad.status('mat.dados').code, 'dominado');
});

test('revisão prioriza os temas com mais erros e ignora temas bloqueados', () => {
  store._setState(null);
  for (let i = 0; i < 5; i++) { ad.recordAttempt('mat.frac', false, 'f' + i); ad.recordAttempt('pt.pont', true, 'p' + i); }
  assert.equal(ad.reviewTopics(1)[0], 'mat.frac');
  store.getState().settings.enabledTopics['mat.frac'] = false;
  assert.ok(!ad.reviewTopics(3).includes('mat.frac'));
  assert.ok(!ad.pickTopics('mat', 30).includes('mat.frac'));
});

test('chaves recentes ficam guardadas para evitar repetições', () => {
  store._setState(null);
  ad.recordAttempt('mat.op.mult', true, 'mul:2x3');
  assert.ok(ad.recentKeys('mat.op.mult').has('mul:2x3'));
});

test('estatísticas diárias por disciplina', () => {
  store._setState(null);
  ad.recordAttempt('pt.alfa', true, 'a'); ad.recordAttempt('mat.op.calc', false, 'b');
  const d = store.dayStats();
  assert.deepEqual([d.n, d.ok, d.pt.n, d.pt.ok, d.mat.n, d.mat.ok], [2, 1, 1, 1, 1, 0]);
});

test('cópia de segurança: exportar → importar repõe tudo; ficheiros inválidos são recusados', () => {
  store._setState(null);
  ad.recordAttempt('pt.alfa', true, 'a');
  store.getState().rewards.stars = 42;
  const json = store.exportJSON();
  store.resetAll();
  assert.equal(store.getState().rewards.stars, 0);
  store.importJSON(json);
  assert.equal(store.getState().rewards.stars, 42);
  assert.equal(store.getState().topics['pt.alfa'].n, 1);
  assert.throws(() => store.importJSON('{"x":1}'));
  assert.throws(() => store.importJSON('isto não é json'));
});

test('migração: dados antigos/incompletos ganham os campos novos', () => {
  const s = store.migrate({ topics: { 'pt.alfa': { n: 3 } }, settings: { sound: false } });
  assert.equal(s.settings.sound, false);
  assert.equal(s.settings.tts, true);
  assert.ok(Array.isArray(s.hw) && Array.isArray(s.reviews));
  assert.equal(s.topics['pt.alfa'].n, 3);
});

test('medalhas e desbloqueios', () => {
  store._setState(null);
  ad.recordAttempt('pt.alfa', true, 'a');
  const novas = rw.checkMedals().map(m => m.id);
  assert.ok(novas.includes('primeiro'));
  assert.equal(rw.checkMedals().length, 0, 'não atribui duas vezes');
  rw.addStars(30);
  assert.ok(rw.unlockedColors().some(c => c.id === 'verde'));
  assert.ok(rw.unlockedAcc().some(a => a.id === 'oculos'));
});
