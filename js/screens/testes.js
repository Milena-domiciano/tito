// Próximos testes da escola e plano de revisão personalizado até à data da avaliação.
import { getState, today } from '../core/store.js';
import { TOPICO, DISCIPLINAS } from '../content/curriculo.js';
import { mastery, reviewScore } from '../core/adaptive.js';

const DAY = 86400000;
const parse = (d) => { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd); };
export const diasAte = (date) => Math.round((parse(date) - parse(today())) / DAY);

/**
 * Plano: distribui os temas do teste pelos dias que faltam, começando pelos de menor domínio;
 * os temas mais fracos aparecem mais vezes; no último dia antes do teste revê-se tudo (ficha de avaliação).
 * Devolve [{date, topics:[...], final?:true}].
 */
export function planoRevisao(teste) {
  const dias = diasAte(teste.date);
  if (dias < 0) return [];
  const temas = teste.topics.filter(t => TOPICO[t]);
  // dificuldades indicadas pelo adulto vêm primeiro; depois os de menor domínio (recalculado todos os dias)
  const dif = (teste.dificuldades || []).filter(t => temas.includes(t));
  const ord = temas.slice().sort((a, b) => (dif.includes(b) - dif.includes(a)) || (mastery(a) - mastery(b)) || (reviewScore(b) - reviewScore(a)));
  // os mais fracos (metade) e as dificuldades contam a dobrar
  const fila = [...ord, ...new Set([...dif, ...ord.slice(0, Math.ceil(ord.length / 2))])];
  const plano = [];
  const porDia = Math.max(1, Math.min(3, Math.ceil(fila.length / Math.max(1, dias - 1))));
  let k = 0;
  for (let i = 0; i < dias; i++) {
    const d = new Date(parse(today()).getTime() + i * DAY);
    const date = today(d);
    if (i === dias - 1 && dias > 1) { plano.push({ date, topics: temas.slice(), final: true }); continue; }
    const t = new Set();
    for (let j = 0; j < porDia; j++) t.add(fila[k++ % fila.length]);
    plano.push({ date, topics: [...t] });
  }
  if (dias === 0) plano.push({ date: today(), topics: temas.slice(), final: true });
  return plano;
}

/** Teste mais próximo (hoje ou no futuro), com a revisão de hoje. */
export function proximoTeste() {
  const s = getState();
  const futuros = (s.tests || []).filter(t => diasAte(t.date) >= 0).sort((a, b) => a.date.localeCompare(b.date));
  const t = futuros[0];
  if (!t) return null;
  const plano = planoRevisao(t);
  const hoje = (plano.find(p => p.date === today()) || plano[0] || { topics: t.topics }).topics;
  return { ...t, dias: diasAte(t.date), plano, hoje, hojeNomes: hoje.map(id => TOPICO[id]?.nome).filter(Boolean), nomeDisc: DISCIPLINAS[t.disc]?.nome || '' };
}

// ---------- Tarefas do dia (O Meu Próximo Teste) ----------
const JOGO_DISC = { pt: ['silabas', 'detetive', 'frases', 'memoria'], mat: ['corrida', 'labirinto', 'super', 'relogio', 'padroes'], em: ['em-corpo', 'em-safari', 'em-tempo', 'em-reciclagem', 'em-gota'] };
/**
 * Tarefas de hoje, distribuídas pelo tempo disponível (minutos por dia):
 * revisão da matéria (lição) → exercícios → jogo → simulação do teste (nos últimos dias).
 */
export function tarefasDoDia(t) {
  const min = t.minutos || 15;
  const hojeP = t.plano.find(p => p.date === today()) || t.plano[0] || { topics: t.topics };
  const temas = hojeP.topics.filter(x => TOPICO[x]);
  const tarefas = [];
  const fraco = temas.filter(x => mastery(x) < 60);
  for (const x of (fraco.length ? fraco : temas).slice(0, min >= 20 ? 2 : 1)) tarefas.push({ tipo: 'licao', emoji: '📚', titulo: `Rever: ${TOPICO[x].nome}`, sub: 'Lição com exemplos (2–3 min)', href: `#/licao/${x}` });
  const nEx = Math.max(5, Math.round(min * 0.5));
  tarefas.push({ tipo: 'exercicios', emoji: '✏️', titulo: `Exercícios: ${temas.map(x => TOPICO[x].nome).join(', ')}`, sub: `${nEx >= 10 ? 10 : nEx} exercícios adaptados`, href: `#/praticar/${temas.join('+')}` });
  if (min >= 15 && !hojeP.final) {
    const jogos = JOGO_DISC[t.disc] || [];
    const j = jogos[(new Date().getDate()) % jogos.length];
    if (j) tarefas.push({ tipo: 'jogo', emoji: '🎮', titulo: 'Jogo para treinar a brincar', sub: 'Um jogo educativo da disciplina', href: `#/jogo/${j}` });
  }
  if (hojeP.final || t.dias <= 2) tarefas.push({ tipo: 'simulacao', emoji: '📝', titulo: 'Simulação do teste', sub: 'Ficha com a matéria do teste, em modo de avaliação', href: `#/ficha/t-${t.id}` });
  const feitos = (t.feito || {})[today()] || [];
  return tarefas.map((k, i) => ({ ...k, feito: feitos.includes(k.tipo + i) }));
}
export function marcarTarefa(t, i) {
  const s = getState();
  const real = (s.tests || []).find(x => x.id === t.id);
  if (!real) return;
  real.feito ||= {};
  const k = tarefasDoDia(t)[i];
  if (!k) return;
  const lst = (real.feito[today()] ||= []);
  if (!lst.includes(k.tipo + i)) lst.push(k.tipo + i);
  import('../core/store.js').then(m => m.save(true));
}
