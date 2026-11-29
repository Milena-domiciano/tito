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
  const ord = temas.slice().sort((a, b) => (mastery(a) - mastery(b)) || (reviewScore(b) - reviewScore(a)));
  // os mais fracos (metade) contam a dobrar
  const fila = [...ord, ...ord.slice(0, Math.ceil(ord.length / 2))];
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
