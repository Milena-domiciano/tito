// Motor de aprendizagem adaptativa (local, sem IA externa).
// - Nível por tópico (1–3): sobe com domínio consistente, desce com dificuldades.
// - Domínio = média móvel exponencial das respostas à 1.ª tentativa.
// - Repetição espaçada tipo Leitner: caixas 0–5 com intervalos 0,1,2,4,8,16 dias
//   (sobe no máximo uma caixa por dia, para a revisão ser realmente espaçada).
// - Evita repetir perguntas recentes (últimas 40 chaves por tópico).
import { TOPICOS, TOPICO } from '../content/curriculo.js';
import { getState, dayStats, today } from './store.js';

export const INTERVALOS = [0, 1, 2, 4, 8, 16];
const DAY = 86400000;
const RECENT = 40;

export function topicState(id) {
  const s = getState();
  if (!s.topics[id]) s.topics[id] = { level: 1, box: 0, due: 0, n: 0, ok: 0, streak: 0, wrong: 0, ewma: 0.5, recent: [], last: 0, lastBoxUp: '' };
  return s.topics[id];
}

/** Regista uma resposta. firstTry = acertou à primeira, sem ver a explicação. */
export function recordAttempt(topic, firstTry, key, { level, sub } = {}) {
  const s = getState();
  const t = topicState(topic);
  const now = Date.now();
  t.n++; if (firstTry) t.ok++;
  t.ewma = 0.75 * t.ewma + 0.25 * (firstTry ? 1 : 0);
  t.last = now;
  if (t.lastDay !== today()) { t.lastDay = today(); t.daysCount = (t.daysCount || 0) + 1; }
  t.recent = [key, ...t.recent.filter(k => k !== key)].slice(0, RECENT);
  let change = 0;
  if (firstTry) {
    t.streak++; t.wrong = 0;
    if (t.streak >= 4 && t.ewma >= 0.72 && t.level < 3) { t.level++; t.streak = 0; change = 1; }
    if (t.lastBoxUp !== today() && t.ewma >= 0.6) { t.box = Math.min(5, t.box + 1); t.lastBoxUp = today(); }
  } else {
    t.wrong++; t.streak = 0;
    if (t.wrong >= 2 && t.level > 1) { t.level--; t.wrong = 0; change = -1; }
    t.box = Math.max(0, t.box - 1);
  }
  t.due = now + INTERVALOS[t.box] * DAY;
  // agregados diários
  const d = dayStats();
  const disc = TOPICO[topic]?.disc || 'mat';
  d[disc] ??= { n: 0, ok: 0 };
  d.n++; d[disc].n++;
  if (firstTry) { d.ok++; d[disc].ok++; }
  s.history.unshift({ t: now, topic, ok: firstTry ? 1 : 0, lvl: level ?? t.level, ...(sub ? { sub } : {}) });
  if (s.history.length > 4000) s.history.length = 4000;
  return change;
}

export const isEnabled = (id) => getState().settings.enabledTopics[id] !== false;
export const enabledTopics = (disc) => TOPICOS.filter(t => isEnabled(t.id) && (!disc || t.disc === disc));
export const recentKeys = (id) => new Set(topicState(id).recent);
export const levelOf = (id) => topicState(id).level;

/** Estado de aprendizagem legível. */
export function status(id) {
  const t = getState().topics[id];
  if (!t || t.n < 3) return { code: 'novo', label: 'Por explorar', color: 'var(--muted)' };
  if (t.ewma >= 0.85 && t.n >= 12 && (t.daysCount || 0) >= 2) return { code: 'dominado', label: 'Dominado', color: 'var(--ok)' };
  if (t.ewma < 0.55) return { code: 'rever', label: 'Precisa de revisão', color: 'var(--warn)' };
  return { code: 'aprender', label: 'A aprender', color: 'var(--info)' };
}
export const mastery = (id) => { const t = getState().topics[id]; return t && t.n ? Math.round(t.ewma * 100) : 0; };

/** Prioridade de revisão: em atraso + mais erros + menos domínio. */
export function reviewScore(id) {
  const t = getState().topics[id];
  if (!t || !t.n) return -1;
  const overdue = Date.now() >= t.due ? 1 : 0;
  const recentErr = getState().history.filter(h => h.topic === id).slice(0, 10).filter(h => !h.ok).length / 10;
  return overdue * 1.5 + (1 - t.ewma) * 2 + recentErr;
}
export function reviewTopics(k = 3, disc) {
  return enabledTopics(disc)
    .filter(t => t.id !== 'pt.escrita')
    .map(t => ({ t, s: reviewScore(t.id) }))
    .filter(x => x.s >= 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map(x => x.t.id);
}
/** Tópicos ativos que a criança ainda não explorou, pela ordem do currículo. */
export function newTopics(disc) {
  return enabledTopics(disc).filter(t => !getState().topics[t.id] && t.id !== 'pt.escrita').map(t => t.id);
}

/**
 * Escolhe n tópicos para uma sessão equilibrada: ~50% revisão espaçada/dificuldades,
 * ~30% consolidação, ~20% novidade (introduz gradualmente conteúdos novos).
 */
export function pickTopics(disc, n, rng = Math.random) {
  const pool = enabledTopics(disc).filter(t => t.id !== 'pt.escrita').map(t => t.id);
  if (!pool.length) return [];
  const rev = reviewTopics(3, disc);
  const novos = newTopics(disc);
  const out = [];
  for (let i = 0; i < n; i++) {
    const r = rng();
    let id;
    if (r < 0.5 && rev.length) id = rev[i % rev.length];
    else if (r < 0.7 && novos.length) id = novos[0];
    else id = pool[Math.floor(rng() * pool.length)];
    out.push(id);
  }
  return out;
}

/** Recomendações de estudo para o adulto e para a área «Rever e Praticar». */
export function recommendations() {
  const s = getState();
  const recs = [];
  const rev = TOPICOS.filter(t => isEnabled(t.id) && status(t.id).code === 'rever');
  if (rev.length) recs.push(`Rever: ${rev.slice(0, 4).map(t => t.nome).join(', ')} — muitos erros recentes. Use «Rever e Praticar» ou crie uma ficha de TPC sobre estes temas.`);
  const due = TOPICOS.filter(t => isEnabled(t.id) && s.topics[t.id] && Date.now() >= s.topics[t.id].due && status(t.id).code !== 'rever');
  if (due.length) recs.push(`Revisão espaçada em dia: ${due.slice(0, 4).map(t => t.nome).join(', ')}.`);
  const novos = newTopics();
  if (novos.length) recs.push(`Ainda por explorar: ${novos.slice(0, 4).map(id => TOPICO[id].nome).join(', ')}${novos.length > 4 ? '…' : ''}.`);
  const dom = TOPICOS.filter(t => status(t.id).code === 'dominado');
  if (dom.length) recs.push(`Já dominados: ${dom.slice(0, 5).map(t => t.nome).join(', ')}. Ótimo trabalho!`);
  const pend = s.reviews.filter(r => r.status === 'pending').length;
  if (pend) recs.push(`Há ${pend} texto(s) escrito(s) à espera da sua leitura (separador «Correções»).`);
  if (!recs.length) recs.push('Ainda há poucos dados. Comece pela «Missão do Dia» para a aplicação conhecer as necessidades da criança.');
  return recs;
}
