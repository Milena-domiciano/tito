// Utilitários puros (sem DOM) partilhados pelos geradores de exercícios.
// Podem ser importados no browser e em Node (testes).

/** Gerador pseudo-aleatório determinístico (mulberry32). */
export function makeRng(seed = Date.now()) {
  let a = seed >>> 0;
  const rng = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return rng;
}

export const rint = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function sample(rng, arr, n) { return shuffle(rng, arr).slice(0, n); }

/** Garante que uma ordem embaralhada é diferente da original (quando possível). */
export function shuffleDifferent(rng, arr) {
  if (arr.length < 2) return arr.slice();
  for (let i = 0; i < 10; i++) {
    const s = shuffle(rng, arr);
    if (s.some((x, k) => x !== arr[k])) return s;
  }
  return arr.slice().reverse();
}

/**
 * Cria um exercício de escolha a partir da resposta certa e distratores.
 * Remove duplicados e baralha. Devolve {options, answer}.
 */
export function choiceOf(rng, correct, distractors, n = 3) {
  const seen = new Set([String(correct)]);
  const ds = [];
  for (const d of distractors) {
    const k = String(d);
    if (!seen.has(k)) { seen.add(k); ds.push(d); }
  }
  const opts = shuffle(rng, [correct, ...shuffle(rng, ds).slice(0, n - 1)]);
  return { options: opts.map(String), answer: opts.findIndex(o => String(o) === String(correct)) };
}

/** Distratores numéricos plausíveis (próximos da resposta, sem negativos). */
export function numDistractors(rng, correct, spread = [1, 2, 10], min = 0) {
  const out = new Set();
  const deltas = [];
  for (const s of spread) deltas.push(s, -s);
  for (const d of shuffle(rng, deltas)) {
    const v = correct + d;
    if (v >= min && v !== correct) out.add(v);
  }
  return [...out];
}

// ---------- Números por extenso (português europeu) ----------
const UNI = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez',
  'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezasseis', 'dezassete', 'dezoito', 'dezanove'];
const DEZ = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
const CEN = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];

export function porExtenso(n) {
  if (!Number.isInteger(n) || n < 0 || n > 1000) throw new Error('fora do intervalo: ' + n);
  if (n === 1000) return 'mil';
  if (n === 100) return 'cem';
  if (n < 20) return UNI[n];
  const parts = [];
  const c = Math.floor(n / 100), r = n % 100;
  if (c) parts.push(CEN[c]);
  if (r) {
    if (r < 20) parts.push(UNI[r]);
    else {
      const d = Math.floor(r / 10), u = r % 10;
      parts.push(u ? `${DEZ[d]} e ${UNI[u]}` : DEZ[d]);
    }
  }
  return parts.join(' e ');
}

// ---------- Dinheiro ----------
/** 150 -> "1,50 €"; 50 -> "50 cêntimos" quando cents && <100 */
export function euros(cents, { words = false } = {}) {
  if (words && cents < 100) return `${cents} ${cents === 1 ? 'cêntimo' : 'cêntimos'}`;
  const e = Math.floor(cents / 100), c = cents % 100;
  return `${e},${String(c).padStart(2, '0')} €`;
}
export const COINS = [1, 2, 5, 10, 20, 50, 100, 200];
export const NOTES = [500, 1000, 2000];
export function moneyLabel(v) {
  return v >= 100 ? `${v / 100} €` : `${v} c`;
}

// ---------- Horas ----------
const HORAS = ['meia-noite', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'meio-dia'];
/** Lê uma hora num relógio de ponteiros (h 1..12, m 0/15/30/45/5..). */
export function horaPorExtenso(h, m) {
  const hn = h % 12 === 0 ? 12 : h % 12;
  const nome = (x) => (x === 12 ? 'doze' : HORAS[x]);
  const horas = (x) => (x === 1 ? 'uma hora' : `${nome(x)} horas`);
  if (m === 0) return horas(hn);
  if (m === 30) return `${nome(hn)} e meia`;
  if (m === 15) return `${nome(hn)} e um quarto`;
  if (m === 45) { const nx = hn === 12 ? 1 : hn + 1; return `${nx === 1 ? 'uma' : nome(nx)} menos um quarto`; }
  return `${nome(hn)} e ${m} minutos`;
}
export const fmtHora = (h, m) => `${h}:${String(m).padStart(2, '0')}`;

export const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
export const DIAS_SEMANA_ORDEM = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'];
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** Normaliza resposta escrita: espaços, maiúsculas iniciais, ponto final opcional. */
export function normText(s) {
  return String(s ?? '').trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').toLowerCase();
}
export function normNum(s) {
  const t = String(s ?? '').trim().replace(/\s/g, '').replace('€', '').replace(',', '.');
  if (t === '' || isNaN(Number(t))) return NaN;
  return Number(t);
}
