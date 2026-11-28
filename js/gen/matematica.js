// Geradores de exercícios de Matemática – 2.º ano (AE Matemática 2021).
// Cada gerador: (rng, level 1..3) => exercício (objeto simples, sem DOM).
// Os algoritmos das operações só surgem no 3.º ano: aqui as explicações usam
// estratégias de cálculo mental (decomposição, saltos na reta, compensação).
import {
  rint, pick, shuffle, sample, choiceOf, numDistractors, porExtenso, euros, moneyLabel,
  COINS, horaPorExtenso, fmtHora, DIAS, DIAS_SEMANA_ORDEM, MESES, shuffleDifferent,
} from './util.js';

const ex = (o) => o;
const TABUADAS = { 1: [2, 10, 5], 2: [2, 4, 5, 10], 3: [2, 3, 4, 5, 10] };

// ---------------- Números ----------------
function rangeFor(level) { return level === 1 ? [11, 99] : level === 2 ? [100, 500] : [100, 999]; }

export function lerEscrever(rng, level) {
  const [a, b] = rangeFor(level);
  const n = rint(rng, a, b);
  if (rng() < 0.5) {
    const ds = numDistractors(rng, n, [1, 10, 100].filter(d => d < n), 1)
      .concat(swapDigits(n)).filter(v => v <= 1000 && v !== n);
    const c = choiceOf(rng, porExtenso(n), ds.map(porExtenso));
    return ex({ type: 'choice', key: `le:${n}`, prompt: `Como se lê o número ${n}?`, speakPrompt: false, ...c,
      hint: 'Lê primeiro as centenas, depois as dezenas e por fim as unidades.',
      explain: `${n} lê-se «${porExtenso(n)}».`, steps: decompSteps(n) });
  }
  return ex({ type: 'input', inputMode: 'numeric', key: `es:${n}`, prompt: `Escreve em algarismos: «${porExtenso(n)}»`, speak: porExtenso(n),
    answer: n, hint: 'Pensa em quantas centenas, dezenas e unidades tem o número.',
    explain: `«${porExtenso(n)}» escreve-se ${n}.`, steps: decompSteps(n) });
}
function swapDigits(n) {
  const s = String(n).split('');
  if (s.length < 2) return [];
  const r = Number(s.slice().reverse().join(''));
  return r !== n && r > 0 ? [r] : [];
}
function decompSteps(n) {
  const c = Math.floor(n / 100), d = Math.floor((n % 100) / 10), u = n % 10;
  const parts = [];
  if (c) parts.push(`${c} ${c === 1 ? 'centena' : 'centenas'} = ${c * 100}`);
  parts.push(`${d} ${d === 1 ? 'dezena' : 'dezenas'} = ${d * 10}`);
  parts.push(`${u} ${u === 1 ? 'unidade' : 'unidades'} = ${u}`);
  return [{ text: parts.join(' · '), visual: { kind: 'base10', n } }];
}

export function valorPosicional(rng, level) {
  const [a, b] = rangeFor(level);
  let n = rint(rng, a, b);
  const c = Math.floor(n / 100), d = Math.floor((n % 100) / 10), u = n % 10;
  const kind = rng();
  if (kind < 0.4) {
    return ex({ type: 'input', inputMode: 'numeric', key: `mab:${n}`, prompt: 'Que número está representado com o material de base 10?',
      visual: { kind: 'base10', n }, answer: n,
      hint: 'Cada placa vale 100, cada barra vale 10 e cada cubinho vale 1.',
      explain: `${c ? c + ' placas (' + c * 100 + ') + ' : ''}${d} barras (${d * 10}) + ${u} cubinhos (${u}) = ${n}.`, steps: decompSteps(n) });
  }
  const ordens = level === 1 ? ['unidades', 'dezenas'] : ['unidades', 'dezenas', 'centenas'];
  const ordem = pick(rng, ordens);
  const val = { unidades: u, dezenas: d, centenas: c }[ordem];
  const digits = [...new Set(String(n).split('').map(Number))];
  const ds = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== val);
  const c2 = choiceOf(rng, val, shuffle(rng, digits.filter(x => x !== val)).concat(shuffle(rng, ds)), 3);
  return ex({ type: 'choice', key: `alg:${n}:${ordem}`, prompt: `No número ${n}, qual é o algarismo das ${ordem}?`, ...c2,
    hint: 'As unidades estão à direita, depois vêm as dezenas e, à esquerda, as centenas.',
    explain: `Em ${n}: ${c ? c + ' é o algarismo das centenas, ' : ''}${d} é o das dezenas e ${u} é o das unidades.`, steps: decompSteps(n) });
}

export function decompor(rng, level) {
  const [a, b] = rangeFor(level);
  const n = rint(rng, Math.max(a, level === 1 ? 21 : 101), b);
  const c = Math.floor(n / 100), d = Math.floor((n % 100) / 10), u = n % 10;
  const t = rng();
  if (t < 0.35) {
    const txt = `${c ? c + (c === 1 ? ' centena, ' : ' centenas, ') : ''}${d} ${d === 1 ? 'dezena' : 'dezenas'} e ${u} ${u === 1 ? 'unidade' : 'unidades'}`;
    return ex({ type: 'input', inputMode: 'numeric', key: `cmp:${n}`, prompt: `Que número tem ${txt}?`, answer: n,
      hint: 'Junta: centenas valem 100, dezenas valem 10.', explain: `${c * 100} + ${d * 10} + ${u} = ${n}.`, steps: decompSteps(n) });
  }
  if (t < 0.7 || level === 1) {
    const parts = [c * 100, d * 10, u].filter(x => x);
    const hideIdx = rint(rng, 0, parts.length - 1);
    const shown = parts.map((p, i) => (i === hideIdx ? '___' : p)).join(' + ');
    return ex({ type: 'input', inputMode: 'numeric', key: `dec:${n}:${hideIdx}`, prompt: `Completa: ${n} = ${shown}`, answer: parts[hideIdx],
      hint: 'Separa o número em centenas, dezenas e unidades.', explain: `${n} = ${parts.join(' + ')}.`, steps: decompSteps(n) });
  }
  // decomposição multiplicativa (exemplo das AE: 325 = 3x100 + 2x10 + 5x1)
  return ex({ type: 'input', inputMode: 'numeric', key: `decm:${n}`, prompt: `Completa: ${n} = ${c} × 100 + ___ × 10 + ${u} × 1`, answer: d,
    hint: 'Quantas dezenas tem o número (sem contar as centenas)?', explain: `${n} = ${c} × 100 + ${d} × 10 + ${u} × 1.`, steps: decompSteps(n) });
}

export function paridade(rng, level) {
  const max = level === 1 ? 20 : level === 2 ? 100 : 1000;
  if (rng() < 0.5) {
    const nums = new Set();
    while (nums.size < 6) nums.add(rint(rng, 1, max));
    const items = [...nums].map(n => ({ text: String(n), cat: n % 2 === 0 ? 0 : 1 }));
    return ex({ type: 'sort', key: `par:${[...nums].join(',')}`, prompt: 'Arruma os números: pares ou ímpares?', categories: ['Par', 'Ímpar'], items,
      hint: 'Olha só para o algarismo das unidades: 0, 2, 4, 6 e 8 são pares.',
      explain: 'Um número é par quando o algarismo das unidades é 0, 2, 4, 6 ou 8. Os outros são ímpares.' });
  }
  const n = rint(rng, 1, max);
  const par = n % 2 === 0;
  return ex({ type: 'choice', key: `pi:${n}`, prompt: `O número ${n} é par ou ímpar?`, options: ['Par', 'Ímpar'], answer: par ? 0 : 1,
    visual: n <= 20 ? { kind: 'pairs', n } : undefined,
    hint: 'Consegues fazer pares sem sobrar nenhum? Olha para as unidades.',
    explain: `${n} termina em ${n % 10}, por isso é ${par ? 'par' : 'ímpar'}.` });
}

export function comparar(rng, level) {
  const [a, b] = rangeFor(level);
  if (rng() < 0.55) {
    let x = rint(rng, a, b), y = rng() < 0.15 ? x : rint(rng, Math.max(a, x - 30), Math.min(b, x + 30));
    const sym = x > y ? '>' : x < y ? '<' : '=';
    return ex({ type: 'choice', key: `cmp:${x}:${y}`, prompt: `Que sinal falta? ${x} ___ ${y}`, options: ['<', '>', '='], answer: ['<', '>', '='].indexOf(sym), bigOptions: true,
      hint: 'O bico do sinal aponta sempre para o número mais pequeno.',
      explain: sym === '=' ? `Os números são iguais: ${x} = ${y}.` : `${Math.max(x, y)} é maior do que ${Math.min(x, y)}, por isso ${x} ${sym} ${y}.`,
      steps: [{ text: 'Compara primeiro as centenas, depois as dezenas e por fim as unidades.' }] });
  }
  const set = new Set();
  while (set.size < 4) set.add(rint(rng, a, b));
  const asc = rng() < 0.6;
  const sorted = [...set].sort((p, q) => (asc ? p - q : q - p));
  return ex({ type: 'order', key: `ord:${sorted.join(',')}`, prompt: `Ordena do ${asc ? 'menor para o maior' : 'maior para o menor'}.`, items: sorted.map(String),
    hint: 'Procura primeiro o ' + (asc ? 'mais pequeno' : 'maior') + '.', explain: `A ordem certa é: ${sorted.join(asc ? ' < ' : ' > ')}.` });
}

export function sequencias(rng, level) {
  const t = rng();
  if (t < 0.25 && level >= 2) {
    // contagens de 50 em 50, 100 em 100, 200 em 200 (AE)
    const step = pick(rng, [50, 100, 200]);
    const start = step * rint(rng, 0, 2);
    const seq = [0, 1, 2, 3, 4].map(i => start + i * step).filter(v => v <= 1000);
    const hide = seq.length - 1;
    return ex({ type: 'input', inputMode: 'numeric', key: `cnt:${start}:${step}`, prompt: `Continua a contagem: ${seq.slice(0, hide).join(', ')}, ___`, answer: seq[hide],
      hint: `Estamos a contar de ${step} em ${step}.`, explain: `${seq[hide - 1]} + ${step} = ${seq[hide]}.` });
  }
  if (t < 0.45) {
    // antecessor / sucessor
    const [a, b] = rangeFor(level);
    const n = rint(rng, a, b - 1);
    const suc = rng() < 0.5;
    return ex({ type: 'input', inputMode: 'numeric', key: `viz:${n}:${suc}`, prompt: `Qual é o ${suc ? 'sucessor' : 'antecessor'} de ${n}?`, answer: suc ? n + 1 : n - 1,
      hint: suc ? 'O sucessor é o número que vem logo a seguir (+1).' : 'O antecessor é o número que vem logo antes (−1).',
      explain: suc ? `${n} + 1 = ${n + 1}` : `${n} − 1 = ${n - 1}`, visual: { kind: 'numberline', from: n - 2, to: n + 2, mark: suc ? n + 1 : n - 1 } });
  }
  if (t < 0.6) {
    // ordinais até 20.º (AE)
    const n = rint(rng, 1, level === 1 ? 10 : 20);
    const ORD = ['', 'primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo',
      'décimo primeiro', 'décimo segundo', 'décimo terceiro', 'décimo quarto', 'décimo quinto', 'décimo sexto', 'décimo sétimo', 'décimo oitavo', 'décimo nono', 'vigésimo'];
    const ds = [n - 1, n + 1, n + 2, n - 2].filter(v => v >= 1 && v <= 20);
    const c = choiceOf(rng, `${n}.º`, ds.map(v => `${v}.º`));
    return ex({ type: 'choice', key: `ordn:${n}`, prompt: `Na fila do recreio, a Inês é a ${ORD[n].replace(/o$/, 'a').replace(/o /, 'a ')}. Como se escreve com algarismos?`, ...c,
      hint: 'Os números ordinais escrevem-se com o algarismo e um pequeno «º» (ou «ª»).', explain: `${ORD[n]} = ${n}.º` });
  }
  const step = level === 1 ? pick(rng, [2, 5, 10]) : pick(rng, [2, 3, 4, 5, 10, 20]);
  const desc = level >= 2 && rng() < 0.3;
  let start = rint(rng, desc ? step * 5 : 0, level === 1 ? 40 : 200);
  const seq = [0, 1, 2, 3, 4].map(i => (desc ? start - i * step : start + i * step));
  const hide = rint(rng, 2, 4);
  const shown = seq.map((v, i) => (i === hide ? '___' : v)).join(', ');
  return ex({ type: 'input', inputMode: 'numeric', key: `seq:${seq.join(',')}:${hide}`, prompt: `Completa a sequência: ${shown}`, answer: seq[hide],
    hint: 'Vê quanto aumenta (ou diminui) de um número para o seguinte.',
    explain: `A sequência ${desc ? 'diminui' : 'aumenta'} ${step} de cada vez.`, steps: [{ text: seq.join(' → ') }] });
}

export function arredondar(rng, level) {
  const cent = level === 3 && rng() < 0.5;
  let n;
  do { n = cent ? rint(rng, 101, 999) : rint(rng, 11, level === 1 ? 99 : 499); } while (n % (cent ? 100 : 10) === 0 || n % (cent ? 100 : 10) === (cent ? 50 : 5));
  const base = cent ? 100 : 10;
  const low = Math.floor(n / base) * base, high = low + base;
  const ans = n - low < high - n ? low : high;
  const c = choiceOf(rng, ans, [ans === low ? high : low, cent ? low - 100 : low - 10].filter(v => v > 0));
  return ex({ type: 'choice', key: `arr:${n}:${base}`, prompt: `Arredonda ${n} à ${cent ? 'centena' : 'dezena'} mais próxima.`, ...c,
    visual: { kind: 'numberline', from: low, to: high, step: cent ? 10 : 1, mark: n },
    hint: `${n} está entre ${low} e ${high}. De qual está mais perto?`, explain: `${n} está mais perto de ${ans}.` });
}

// ---------------- Operações (cálculo mental) ----------------
function addPair(rng, level) {
  if (level === 1) { const a = rint(rng, 5, 15), b = rint(rng, 2, 9); return [a, b]; }
  if (level === 2) { const a = rint(rng, 15, 69), b = rint(rng, 11, 29); return [a, Math.min(b, 99 - a)]; }
  const a = rint(rng, 100, 600), b = rint(rng, 20, 300); return [a, b];
}
function addSteps(a, b) {
  const s = a + b;
  if (b < 10) {
    const toTen = (10 - (a % 10)) % 10;
    if (toTen && toTen < b) return [{ text: `Completa a dezena: ${a} + ${toTen} = ${a + toTen}`, visual: { kind: 'numberline', from: a - 1, to: s + 1, jumps: [a, a + toTen, s] } }, { text: `Junta o que falta: ${a + toTen} + ${b - toTen} = ${s}` }];
    return [{ text: `Começa no ${a} e conta mais ${b}: ${Array.from({ length: b }, (_, i) => a + i + 1).join(', ')}.`, visual: { kind: 'numberline', from: a - 1, to: s + 1, jumps: [a, s] } }];
  }
  const ac = Math.floor(a / 100) * 100, ad = Math.floor((a % 100) / 10) * 10, au = a % 10;
  const bc = Math.floor(b / 100) * 100, bd = Math.floor((b % 100) / 10) * 10, bu = b % 10;
  const steps = [];
  if (ac || bc) steps.push({ text: `Centenas: ${ac} + ${bc} = ${ac + bc}` });
  steps.push({ text: `Dezenas: ${ad} + ${bd} = ${ad + bd}`, visual: { kind: 'base10pair', a, b } });
  steps.push({ text: `Unidades: ${au} + ${bu} = ${au + bu}` });
  steps.push({ text: `Junta tudo: ${[ac + bc, ad + bd, au + bu].filter(x => x).join(' + ')} = ${s}` });
  return steps;
}
export function adicao(rng, level) {
  const [a, b] = addPair(rng, level);
  const s = a + b;
  if (rng() < 0.25 && level >= 2) {
    // igualdade com termo em falta
    return ex({ type: 'input', inputMode: 'numeric', key: `addm:${a}+${b}`, prompt: `Completa: ${a} + ___ = ${s}`, answer: b,
      hint: `Quanto falta a ${a} para chegar a ${s}? Podes contar para a frente.`, explain: `${a} + ${b} = ${s}, por isso falta ${b}.`,
      steps: [{ text: `${s} − ${a} = ${b}`, visual: { kind: 'numberline', from: a, to: s, jumps: [a, s] } }] });
  }
  return ex({ type: 'input', inputMode: 'numeric', key: `add:${a}+${b}`, prompt: `${a} + ${b} = ?`, answer: s,
    visual: level <= 2 ? { kind: 'base10pair', a, b } : undefined,
    hint: 'Junta primeiro as dezenas e depois as unidades.', explain: `${a} + ${b} = ${s}.`, steps: addSteps(a, b) });
}

export function subtracao(rng, level) {
  let a, b;
  if (level === 1) { a = rint(rng, 10, 20); b = rint(rng, 2, 9); }
  else if (level === 2) { a = rint(rng, 30, 99); b = rint(rng, 11, a - 10); }
  else { a = rint(rng, 200, 999); b = rint(rng, 20, a - 50); }
  const r = a - b;
  const bd = Math.floor(b / 10) * 10, bu = b % 10;
  const steps = b < 10
    ? (a % 10 < b && a > 10
      ? [{ text: `Primeiro tira ${a % 10} para chegar a ${a - (a % 10)}` }, { text: `Depois tira o resto: ${a - (a % 10)} − ${b - (a % 10)} = ${r}` }]
      : [{ text: `${a} − ${b} = ${r}` }])
    : [{ text: `Tira as dezenas: ${a} − ${bd} = ${a - bd}`, visual: { kind: 'numberline', from: r - 2, to: a + 2, jumps: [a, a - bd, r] } },
       { text: `Tira as unidades: ${a - bd} − ${bu} = ${r}` }];
  if (rng() < 0.2 && level >= 2) {
    return ex({ type: 'choice', key: `subv:${a}-${b}`, prompt: `Esta igualdade está correta? ${a} − ${b} = ${r + (rng() < 0.5 ? 0 : 10)}`, options: ['Sim', 'Não'], answer: 0,
      hint: 'Calcula a subtração e compara.', explain: `${a} − ${b} = ${r}.`, steps, _fix: true });
  }
  return ex({ type: 'input', inputMode: 'numeric', key: `sub:${a}-${b}`, prompt: `${a} − ${b} = ?`, answer: r,
    hint: 'Podes tirar primeiro as dezenas e depois as unidades, ou contar para a frente a partir de ' + b + '.',
    explain: `${a} − ${b} = ${r}. Confirma: ${r} + ${b} = ${a}.`, steps });
}

export function multiplicacao(rng, level) {
  const t = pick(rng, TABUADAS[level]);
  const n = rint(rng, 1, 10);
  const p = t * n;
  const em = pick(rng, ['🍎', '⭐', '🧁', '🐞', '🎈', '🍪']);
  const k = rng();
  if (k < 0.35 && n <= 6 && t <= 5) {
    return ex({ type: 'input', inputMode: 'numeric', key: `grp:${n}x${t}`, prompt: `Há ${n} ${n === 1 ? 'grupo' : 'grupos'} com ${t} em cada um. Quantos são ao todo?`,
      visual: { kind: 'groups', groups: n, each: t, emoji: em }, answer: p,
      hint: `Podes somar ${t} ${n} vezes.`, explain: `${n} × ${t} = ${Array(n).fill(t).join(' + ')} = ${p}.` });
  }
  if (k < 0.55 && n <= 5 && t <= 5) {
    return ex({ type: 'choice', key: `arrj:${n}x${t}`, prompt: 'Que multiplicação corresponde a esta disposição?', visual: { kind: 'array', rows: n, cols: t, emoji: em },
      ...choiceOf(rng, `${n} × ${t}`, [`${n} + ${t}`, `${n} × ${t + 1}`, `${n + 1} × ${t}`]),
      hint: 'Conta as filas e quantos há em cada fila.', explain: `São ${n} filas com ${t} em cada uma: ${n} × ${t} = ${p}.` });
  }
  if (k < 0.7) {
    return ex({ type: 'input', inputMode: 'numeric', key: `madd:${n}x${t}`, prompt: `${Array(n).fill(t).join(' + ')} é o mesmo que ${n} × ${t}. Quanto dá?`, answer: p,
      hint: `Conta quantas vezes aparece o ${t}.`, explain: `${t} aparece ${n} vezes: ${n} × ${t} = ${p}.` });
  }
  return ex({ type: 'input', inputMode: 'numeric', key: `mul:${n}x${t}`, prompt: `${n} × ${t} = ?`, answer: p,
    hint: tabHint(t, n), explain: `${n} × ${t} = ${p}.`, steps: [{ text: `${Array(n).fill(t).join(' + ')} = ${p}`, visual: n <= 6 ? { kind: 'groups', groups: n, each: t, emoji: em } : undefined }] });
}
function tabHint(t, n) {
  if (t === 10) return 'Na tabuada do 10, acrescenta um zero: 10, 20, 30…';
  if (t === 5) return 'A tabuada do 5 termina sempre em 0 ou em 5.';
  if (t === 4) return `A tabuada do 4 é o dobro da do 2: ${n} × 2 = ${n * 2}, o dobro é ${n * 4}.`;
  if (t === 2) return `Multiplicar por 2 é fazer o dobro: ${n} + ${n}.`;
  return `Conta de ${t} em ${t}, ${n} vezes.`;
}

/** Factos da tabuada (usado também na Corrida das tabuadas). */
export function tabuada(rng, level, opts = {}) {
  const t = opts.tabuada || pick(rng, TABUADAS[level]);
  const n = rint(rng, opts.min ?? 0, 10);
  const swap = rng() < 0.3;
  const [x, y] = swap ? [t, n] : [n, t];
  return ex({ type: 'input', inputMode: 'numeric', key: `tab:${x}x${y}`, prompt: `${x} × ${y} = ?`, answer: x * y,
    hint: n === 0 ? 'Qualquer número vezes 0 dá 0.' : n === 1 ? 'Qualquer número vezes 1 dá o próprio número.' : tabHint(t, n),
    explain: `${x} × ${y} = ${x * y}.` + (swap ? ` (É o mesmo que ${y} × ${x}.)` : '') });
}

export function divisao(rng, level) {
  const t = pick(rng, TABUADAS[level]);
  const q = rint(rng, 2, level === 1 ? 5 : 10);
  const total = t * q;
  const food = pick(rng, [['morangos', '🍓'], ['rebuçados', '🍬'], ['bolachas', '🍪'], ['cromos', '🃏'], ['berlindes', '🔵']]);
  if (rng() < 0.5) {
    // partilha equitativa
    return ex({ type: 'input', inputMode: 'numeric', key: `divp:${total}:${t}`, prompt: `Há ${total} ${food[0]} para dividir igualmente por ${t} amigos. Quantos recebe cada um?`, answer: q,
      visual: total <= 30 ? { kind: 'emoji', text: food[1].repeat(total) } : undefined,
      hint: `Pensa: ${t} × ? = ${total}.`, explain: `${total} : ${t} = ${q}, porque ${t} × ${q} = ${total}.`,
      steps: [{ text: `Dá um a cada amigo, à vez, até acabarem.`, visual: total <= 30 ? { kind: 'groups', groups: t, each: q, emoji: food[1] } : undefined }, { text: `Cada amigo fica com ${q}.` }] });
  }
  // medida: quantos grupos de t cabem em total
  return ex({ type: 'input', inputMode: 'numeric', key: `divm:${total}:${t}`, prompt: `A professora tem ${total} ${food[0]} e põe ${t} em cada saquinho. Quantos saquinhos enche?`, answer: q,
    hint: `Quantas vezes cabe ${t} em ${total}? Podes contar de ${t} em ${t}.`, explain: `${total} : ${t} = ${q}, porque ${q} × ${t} = ${total}.`,
    steps: [{ text: Array.from({ length: q }, (_, i) => (i + 1) * t).join(' → ') }] });
}

export function fracoes(rng, level) {
  const dens = level === 1 ? [2, 4] : level === 2 ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 8, 10];
  const NOME = { 2: 'um meio (metade)', 3: 'um terço', 4: 'um quarto', 5: 'um quinto', 6: 'um sexto', 8: 'um oitavo', 10: 'um décimo' };
  const k = rng();
  if (k < 0.45) {
    const d = pick(rng, dens);
    const c = choiceOf(rng, `1/${d}`, dens.filter(x => x !== d).map(x => `1/${x}`).concat(['1/' + (d + 1)]));
    return ex({ type: 'choice', key: `frv:${d}`, prompt: 'Que parte da figura está pintada?', visual: { kind: 'fraction', parts: d, shaded: 1, shape: pick(rng, ['circle', 'bar']) }, ...c,
      hint: 'Conta em quantas partes iguais está dividida a figura.', explain: `A figura está dividida em ${d} partes iguais e uma está pintada: 1/${d}, ${NOME[d]}.` });
  }
  if (k < 0.7) {
    // metade / quarta parte de uma quantidade
    const d = level === 1 ? 2 : pick(rng, [2, 4]);
    const q = rint(rng, 2, level === 1 ? 6 : 10);
    const n = d * q;
    return ex({ type: 'input', inputMode: 'numeric', key: `frq:${d}:${n}`, prompt: `Qual é ${d === 2 ? 'a metade' : 'a quarta parte'} de ${n}?`, answer: q,
      visual: n <= 24 ? { kind: 'groups', groups: d, each: q, emoji: '🟠' } : undefined,
      hint: `Divide ${n} em ${d} partes iguais.`, explain: `${n} : ${d} = ${q}.` });
  }
  // comparar frações unitárias (AE)
  const [a, b] = sample(rng, dens, 2);
  const bigger = a < b ? a : b;
  return ex({ type: 'choice', key: `frc:${a}:${b}`, prompt: `Duas pizas iguais: uma foi cortada em ${a} partes iguais e a outra em ${b}. Que fatia é maior: 1/${a} ou 1/${b}?`, options: [`1/${a}`, `1/${b}`], answer: bigger === a ? 0 : 1,
    visual: { kind: 'fractionpair', a, b },
    hint: 'Quanto mais partes tiver a piza, mais pequena é cada fatia.', explain: `1/${bigger} é maior, porque a piza foi cortada em menos partes.` });
}

export function calculoMental(rng, level) {
  const kinds = level === 1 ? ['dobro', 'mais10', 'compl10', 'metade'] : level === 2 ? ['dobro', 'mais10', 'menos10', 'compl100', 'mais9', 'metade'] : ['mais100', 'compl100', 'mais9', 'menos9', 'dezenas', 'compens'];
  const k = pick(rng, kinds);
  let a, ans, prompt, hint, key;
  switch (k) {
    case 'dobro': a = rint(rng, 1, 10); ans = 2 * a; prompt = `Qual é o dobro de ${a}?`; hint = `O dobro é somar o número a si próprio: ${a} + ${a}.`; break;
    case 'metade': a = 2 * rint(rng, 1, 10); ans = a / 2; prompt = `Qual é a metade de ${a}?`; hint = 'A metade é dividir em duas partes iguais.'; break;
    case 'mais10': a = rint(rng, 1, level === 1 ? 80 : 300); ans = a + 10; prompt = `${a} + 10 = ?`; hint = 'Somar 10 aumenta uma dezena: as unidades ficam iguais.'; break;
    case 'menos10': a = rint(rng, 15, 300); ans = a - 10; prompt = `${a} − 10 = ?`; hint = 'Tirar 10 diminui uma dezena: as unidades ficam iguais.'; break;
    case 'mais100': a = rint(rng, 10, 800); ans = a + 100; prompt = `${a} + 100 = ?`; hint = 'Somar 100 aumenta uma centena.'; break;
    case 'compl10': a = rint(rng, 1, 9); ans = 10 - a; prompt = `${a} + ___ = 10`; hint = 'Quanto falta para 10? Podes usar os dedos.'; break;
    case 'compl100': a = 10 * rint(rng, 1, 9) + (level === 3 ? rint(rng, 0, 9) : 0); ans = 100 - a; prompt = `${a} + ___ = 100`; hint = 'Completa primeiro a dezena e depois até 100.'; break;
    case 'mais9': a = rint(rng, 11, 89); ans = a + 9; prompt = `${a} + 9 = ?`; hint = `Somar 9 é somar 10 e tirar 1: ${a} + 10 − 1.`; break;
    case 'menos9': a = rint(rng, 20, 99); ans = a - 9; prompt = `${a} − 9 = ?`; hint = `Tirar 9 é tirar 10 e somar 1: ${a} − 10 + 1.`; break;
    case 'dezenas': { const x = 10 * rint(rng, 1, 9), y = 10 * rint(rng, 1, 9); a = x; ans = x + y; prompt = `${x} + ${y} = ?`; hint = `Pensa em dezenas: ${x / 10} + ${y / 10} = ${(x + y) / 10} dezenas.`; key = `${x}+${y}`; break; }
    case 'compens': { const x = rint(rng, 5, 20), y = rint(rng, 1, x - 1), d = rint(rng, 1, 3); a = x; ans = x - y + d; prompt = `Completa: ${x} − ${y} = ___ − ${d}`; hint = 'Numa igualdade, os dois lados têm de valer o mesmo. Calcula primeiro o lado esquerdo.'; key = `${x}-${y}:${d}`; break; }
  }
  return ex({ type: 'input', inputMode: 'numeric', key: `cm:${k}:${key ?? a}`, prompt, answer: ans, hint, explain: `${prompt.replace('?', '').replace('___', String(ans))} ✔`.replace(/= \s*✔$/, `= ${ans} ✔`), timed: true });
}

// ---------------- Problemas ----------------
const NOMES = ['a Rita', 'o Tomás', 'a Leonor', 'o Duarte', 'a Matilde', 'o Afonso', 'a Beatriz', 'o Rodrigo', 'a Carolina', 'o Gonçalo'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function problemas(rng, level) {
  const tipos = ['supermercado', 'brinquedos', 'dividir', 'material', 'dinheiro', 'juntar', 'comparar', 'logica'];
  const tipo = pick(rng, tipos);
  const nome = pick(rng, NOMES);
  const N = cap(nome);
  switch (tipo) {
    case 'supermercado': {
      const prods = [['um pacote de leite', 90], ['um pão', 30], ['uma maçã', 40], ['um iogurte', 50], ['um sumo', 80], ['uma banana', 20], ['um caderno', 150], ['uns lápis', 120]];
      const [p1, p2] = sample(rng, level === 1 ? prods.filter(p => p[1] <= 50) : prods, 2);
      const tot = p1[1] + p2[1];
      if (level <= 2 || rng() < 0.5) {
        return ex({ type: 'choice', key: `pb:sm:${p1[0]}:${p2[0]}`, prompt: `No supermercado, ${nome} comprou ${p1[0]} (${euros(p1[1])}) e ${p2[0]} (${euros(p2[1])}). Quanto gastou?`,
          visual: { kind: 'emoji', text: '🛒' }, ...choiceOf(rng, euros(tot), [euros(tot + 10), euros(Math.abs(p1[1] - p2[1])), euros(tot - 10)]),
          hint: 'Para saber o total, junta (soma) os dois preços.', explain: `${p1[1]} cêntimos + ${p2[1]} cêntimos = ${tot} cêntimos = ${euros(tot)}.`,
          steps: [{ text: `${p1[1]} + ${p2[1]} = ${tot} cêntimos` }, { text: '100 cêntimos = 1 euro' }] });
      }
      const pago = tot <= 200 ? 200 : 500;
      return ex({ type: 'choice', key: `pb:tr:${p1[0]}:${p2[0]}`, prompt: `${N} comprou ${p1[0]} (${euros(p1[1])}) e ${p2[0]} (${euros(p2[1])}) e pagou com ${euros(pago)}. Quanto recebeu de troco?`,
        ...choiceOf(rng, euros(pago - tot), [euros(pago - tot + 10), euros(tot), euros(Math.max(10, pago - tot - 20))]),
        hint: 'Primeiro calcula o total; depois vê quanto falta desse total até ao dinheiro que entregou.',
        explain: `Total: ${euros(tot)}. Troco: ${euros(pago)} − ${euros(tot)} = ${euros(pago - tot)}.`,
        steps: [{ text: `${p1[1]} + ${p2[1]} = ${tot} cêntimos` }, { text: `${pago} − ${tot} = ${pago - tot} cêntimos` }] });
    }
    case 'brinquedos': {
      const a = rint(rng, 5, level === 1 ? 10 : 40), b = rint(rng, 3, level === 1 ? 9 : 30);
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:br:${a}:${b}`, prompt: `${N} tem ${a} carrinhos. No aniversário recebeu mais ${b}. Quantos carrinhos tem agora?`,
        visual: { kind: 'emoji', text: '🚗🎁' }, answer: a + b, hint: '«Recebeu mais» quer dizer que fica com mais: soma.',
        explain: `${a} + ${b} = ${a + b} carrinhos.`, steps: addSteps(a, b) });
    }
    case 'dividir': {
      const t = pick(rng, TABUADAS[level]), q = rint(rng, 2, 6);
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:dv:${t}:${q}`, prompt: `A avó fez ${t * q} pastéis de nata e quer dividi-los igualmente por ${t} netos. Quantos pastéis recebe cada neto?`,
        visual: { kind: 'emoji', text: '🥧'.repeat(Math.min(t * q, 20)) }, answer: q, hint: `Que número vezes ${t} dá ${t * q}?`,
        explain: `${t * q} : ${t} = ${q}, porque ${t} × ${q} = ${t * q}.`, steps: [{ text: 'Cada neto recebe o mesmo número.', visual: t * q <= 30 ? { kind: 'groups', groups: t, each: q, emoji: '🥧' } : undefined }] });
    }
    case 'material': {
      const caixas = rint(rng, 2, level === 1 ? 4 : 8), cada = pick(rng, TABUADAS[level]);
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:mt:${caixas}:${cada}`, prompt: `Para arrumar a sala, a professora tem ${caixas} caixas com ${cada} lápis de cor cada uma. Quantos lápis tem ao todo?`,
        visual: { kind: 'groups', groups: caixas, each: Math.min(cada, 10), emoji: '✏️' }, answer: caixas * cada,
        hint: `São ${caixas} grupos de ${cada}. Podes somar ou multiplicar.`, explain: `${caixas} × ${cada} = ${caixas * cada} lápis.` });
    }
    case 'dinheiro': {
      const coins = level === 1 ? [10, 20, 50] : [10, 20, 50, 100, 200];
      const items = Array.from({ length: rint(rng, 2, level === 1 ? 3 : 5) }, () => pick(rng, coins)).sort((x, y) => y - x);
      const tot = items.reduce((s, v) => s + v, 0);
      return ex({ type: 'choice', key: `pb:dn:${items.join('+')}`, prompt: `${N} tem estas moedas no mealheiro. Quanto dinheiro tem?`, visual: { kind: 'coins', items },
        ...choiceOf(rng, euros(tot), [euros(tot + 10), euros(tot - 10 > 0 ? tot - 10 : tot + 20), euros(tot + 50)]),
        hint: 'Começa pela moeda que vale mais e vai juntando.', explain: `${items.map(moneyLabel).join(' + ')} = ${euros(tot)}.` });
    }
    case 'juntar': {
      const a = rint(rng, 10, level === 1 ? 20 : 90), b = rint(rng, 2, Math.min(a - 1, level === 1 ? 9 : 40));
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:jt:${a}:${b}`, prompt: `Na biblioteca da escola havia ${a} livros na estante. Os alunos levaram ${b} para ler em casa. Quantos livros ficaram?`,
        visual: { kind: 'emoji', text: '📚' }, answer: a - b, hint: '«Levaram» quer dizer que ficaram menos: subtrai.',
        explain: `${a} − ${b} = ${a - b} livros.` });
    }
    case 'comparar': {
      const a = rint(rng, 10, level === 1 ? 20 : 80), b = rint(rng, 3, a - 2);
      const n2 = pick(rng, NOMES.filter(n => n !== nome));
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:cp:${a}:${b}`, prompt: `${N} tem ${a} cromos e ${n2} tem ${b}. Quantos cromos tem ${nome} a mais do que ${n2}?`,
        answer: a - b, hint: 'Para saber a diferença, tira o número menor ao maior.', explain: `${a} − ${b} = ${a - b} cromos a mais.` });
    }
    default: {
      // raciocínio lógico: pernas de animais
      const g = rint(rng, 1, level === 1 ? 3 : 5), c = rint(rng, 1, level === 1 ? 2 : 4);
      return ex({ type: 'input', inputMode: 'numeric', key: `pb:lg:${g}:${c}`, prompt: `Na quinta do avô há ${g} ${g === 1 ? 'galinha' : 'galinhas'} e ${c} ${c === 1 ? 'porco' : 'porcos'}. Quantas patas há ao todo?`,
        visual: { kind: 'emoji', text: '🐔'.repeat(g) + ' ' + '🐷'.repeat(c) }, answer: g * 2 + c * 4,
        hint: 'Cada galinha tem 2 patas e cada porco tem 4.', explain: `${g} × 2 = ${g * 2}; ${c} × 4 = ${c * 4}; ${g * 2} + ${c * 4} = ${g * 2 + c * 4}.` });
    }
  }
}

// ---------------- Geometria ----------------
export const FIGURAS = [
  { id: 'triangulo', nome: 'triângulo', lados: 3 }, { id: 'quadrado', nome: 'quadrado', lados: 4 }, { id: 'retangulo', nome: 'retângulo', lados: 4 },
  { id: 'circulo', nome: 'círculo', lados: 0 }, { id: 'pentagono', nome: 'pentágono', lados: 5 }, { id: 'hexagono', nome: 'hexágono', lados: 6 },
];
export function figuras(rng, level) {
  const pool = level === 1 ? FIGURAS.slice(0, 4) : FIGURAS;
  const f = pick(rng, pool);
  if (rng() < 0.6 || f.lados === 0) {
    return ex({ type: 'choice', key: `fig:${f.id}`, prompt: 'Como se chama esta figura?', visual: { kind: 'shape', shape: f.id },
      ...choiceOf(rng, f.nome, pool.filter(x => x.id !== f.id).map(x => x.nome)),
      hint: f.lados ? 'Conta os lados da figura.' : 'É redonda e não tem lados direitos.',
      explain: f.lados ? `É um ${f.nome}: tem ${f.lados} lados e ${f.lados} vértices.` + (f.id === 'quadrado' ? ' Os 4 lados são iguais e os ângulos são retos.' : f.id === 'retangulo' ? ' Tem 4 ângulos retos e os lados opostos iguais.' : '') : 'É um círculo: é redondo e não tem lados nem vértices.' });
  }
  const what = pick(rng, ['lados', 'vértices']);
  return ex({ type: 'input', inputMode: 'numeric', key: `figl:${f.id}:${what}`, prompt: `Quantos ${what} tem um ${f.nome}?`, visual: { kind: 'shape', shape: f.id }, answer: f.lados,
    hint: what === 'lados' ? 'Os lados são as linhas que formam a figura.' : 'Os vértices são os «cantos», onde dois lados se encontram.',
    explain: `Um ${f.nome} tem ${f.lados} lados e ${f.lados} vértices.` });
}

export const SOLIDOS = [
  { id: 'cubo', nome: 'cubo', obj: 'um dado 🎲', rola: false, poliedro: true },
  { id: 'esfera', nome: 'esfera', obj: 'uma bola ⚽', rola: true, poliedro: false },
  { id: 'cilindro', nome: 'cilindro', obj: 'uma lata de conserva 🥫', rola: true, poliedro: false },
  { id: 'cone', nome: 'cone', obj: 'um cone de gelado 🍦', rola: true, poliedro: false },
  { id: 'paralelepipedo', nome: 'paralelepípedo', obj: 'uma caixa de sapatos 📦', rola: false, poliedro: true },
  { id: 'piramide', nome: 'pirâmide', obj: 'uma pirâmide do Egito 🏜️', rola: false, poliedro: true },
];
export function solidos(rng, level) {
  const pool = level === 1 ? SOLIDOS.filter(s => s.id !== 'piramide') : SOLIDOS;
  const s = pick(rng, pool);
  const k = rng();
  if (k < 0.45) {
    return ex({ type: 'choice', key: `sol:${s.id}`, prompt: 'Que sólido geométrico é este?', visual: { kind: 'solid', solid: s.id },
      ...choiceOf(rng, s.nome, pool.filter(x => x.id !== s.id).map(x => x.nome)), hint: 'Observa se tem faces planas, curvas e quantas.',
      explain: `É ${s.nome === 'esfera' || s.nome === 'pirâmide' ? 'uma' : 'um'} ${s.nome}. Por exemplo, ${s.obj} tem esta forma.` });
  }
  if (k < 0.75) {
    return ex({ type: 'choice', key: `solo:${s.id}`, prompt: `Que objeto tem a forma de ${s.nome === 'esfera' || s.nome === 'pirâmide' ? 'uma' : 'um'} ${s.nome}?`, visual: { kind: 'solid', solid: s.id },
      ...choiceOf(rng, s.obj, pool.filter(x => x.id !== s.id).map(x => x.obj)), hint: 'Imagina cada objeto na tua mão.', explain: `${cap(s.obj)} tem a forma de ${s.nome === 'esfera' || s.nome === 'pirâmide' ? 'uma' : 'um'} ${s.nome}.` });
  }
  if (level >= 2) {
    const items = shuffle(rng, pool).slice(0, 5).map(x => ({ text: x.nome, cat: x.poliedro ? 0 : 1 }));
    return ex({ type: 'sort', key: `solp:${items.map(i => i.text).join(',')}`, prompt: 'Separa os sólidos: poliedros (só faces planas) ou não poliedros (têm superfícies curvas)?',
      categories: ['Poliedros', 'Não poliedros'], items, hint: 'Os poliedros não rolam: todas as faces são planas.',
      explain: 'Cubo, paralelepípedo e pirâmide são poliedros. Esfera, cilindro e cone têm partes curvas.' });
  }
  return ex({ type: 'choice', key: `solr:${s.id}`, prompt: `${cap(s.obj)} consegue rolar?`, options: ['Sim, rola', 'Não rola'], answer: s.rola ? 0 : 1,
    visual: { kind: 'solid', solid: s.id }, hint: 'Os sólidos com partes curvas rolam.', explain: s.rola ? `Sim! ${cap(s.nome)} tem uma superfície curva, por isso rola.` : `Não, ${s.nome === 'pirâmide' ? 'a' : 'o'} ${s.nome} só tem faces planas.` });
}

/** Itinerários e voltas (AE: quarto de volta, meia volta…). */
export function voltas(rng, level) {
  const DIR = ['norte', 'este', 'sul', 'oeste'];
  const LBL = { norte: 'para cima ⬆️', este: 'para a direita ➡️', sul: 'para baixo ⬇️', oeste: 'para a esquerda ⬅️' };
  const VOL = level === 1 ? [[2, 'meia volta']] : [[1, 'um quarto de volta para a direita'], [2, 'meia volta'], [3, 'três quartos de volta para a direita'], [4, 'uma volta completa']];
  const start = rint(rng, 0, 3);
  const [q, nome] = pick(rng, VOL);
  const end = DIR[(start + q) % 4];
  return ex({ type: 'choice', key: `vol:${start}:${q}`, prompt: `O robô Bip está a olhar ${LBL[DIR[start]]}. Dá ${nome}. Para onde fica a olhar?`, visual: { kind: 'robot', dir: start },
    ...choiceOf(rng, LBL[end], DIR.filter(d => d !== end).map(d => LBL[d]), 4),
    hint: 'Um quarto de volta é rodar como o ponteiro do relógio de uma posição para a seguinte. Meia volta deixa-te de costas.',
    explain: `Depois de ${nome}, o Bip fica a olhar ${LBL[end]}.` });
}

/** Simetria (extensão: nas AE aparece no 4.º ano; vem desativada por omissão). */
export function simetria(rng, level) {
  const w = 6, h = level === 1 ? 4 : 6;
  const half = w / 2;
  const cells = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < half; x++) if (rng() < 0.45) cells.push([x, y]);
  if (cells.length < 2) cells.push([half - 1, 0], [0, h - 1]);
  const answer = cells.map(([x, y]) => [w - 1 - x, y]);
  return ex({ type: 'symmetry', key: `sim:${cells.map(c => c.join('.')).join('|')}`, prompt: 'Pinta os quadrados do lado direito para a figura ficar simétrica (como num espelho).',
    w, h, given: cells, answer, hint: 'Cada quadrado pintado tem o seu «gémeo» à mesma distância da linha do meio, do outro lado.',
    explain: 'Do outro lado do eixo (a linha do meio), cada quadrado fica à mesma distância, como num espelho.' });
}

export function area(rng, level) {
  // Área com unidades não convencionais: contar quadradinhos.
  const w = rint(rng, 2, level === 1 ? 4 : 6), h = rint(rng, 2, level === 1 ? 3 : 5);
  const cells = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cells.push([x, y]);
  let extra = level >= 2 && rng() < 0.5 ? rint(rng, 1, Math.min(3, w)) : 0;
  for (let i = 0; i < extra; i++) cells.push([i, h]);
  return ex({ type: 'input', inputMode: 'numeric', key: `area:${w}x${h}+${extra}`, prompt: 'Quantos quadradinhos cobrem esta figura? (Essa é a sua área.)', visual: { kind: 'grid', w, h: h + (extra ? 1 : 0), cells }, answer: cells.length,
    hint: `Conta por filas: cada fila completa tem ${w}.`, explain: `${h} filas de ${w} = ${w * h}${extra ? ` e mais ${extra} = ${cells.length}` : ''} quadradinhos.` });
}

// ---------------- Medida ----------------
export function comprimento(rng, level) {
  const k = rng();
  if (k < 0.4) {
    const cm = rint(rng, 2, level === 1 ? 10 : 15);
    const obj = pick(rng, ['✏️', '🖍️', '🔑', '🐛', '🥕']);
    return ex({ type: 'input', inputMode: 'numeric', key: `regua:${cm}:${obj}`, prompt: 'Quantos centímetros mede o objeto?', visual: { kind: 'ruler', cm, emoji: obj }, answer: cm,
      hint: 'Vê onde começa (no 0) e onde acaba o objeto na régua.', explain: `O objeto vai do 0 até ao ${cm}: mede ${cm} cm.` });
  }
  if (k < 0.7) {
    const itens = [['a altura de uma porta', 'm'], ['o comprimento de uma borracha', 'cm'], ['o comprimento do recreio', 'm'], ['o comprimento de um lápis', 'cm'], ['a altura de uma árvore', 'm'], ['o comprimento de uma formiga', 'cm'], ['o comprimento de um autocarro', 'm'], ['a largura de um caderno', 'cm']];
    const [o, u] = pick(rng, itens);
    return ex({ type: 'choice', key: `unid:${o}`, prompt: `Para medir ${o}, que unidade é mais adequada?`, options: ['metro (m)', 'centímetro (cm)'], answer: u === 'm' ? 0 : 1,
      hint: 'O metro usa-se para coisas grandes; o centímetro para coisas pequenas.', explain: `Para ${o} usamos o ${u === 'm' ? 'metro' : 'centímetro'}.` });
  }
  if (level >= 2) {
    const m = rint(rng, 1, 5);
    return ex({ type: 'input', inputMode: 'numeric', key: `mcm:${m}`, prompt: `${m} ${m === 1 ? 'metro tem' : 'metros têm'} quantos centímetros?`, answer: m * 100,
      hint: '1 metro = 100 centímetros.', explain: `${m} × 100 = ${m * 100} cm.` });
  }
  const a = rint(rng, 3, 12), b = a + rint(rng, 1, 5);
  return ex({ type: 'choice', key: `cmpc:${a}:${b}`, prompt: `A fita azul mede ${a} cm e a fita vermelha mede ${b} cm. Qual é a mais comprida?`, options: ['A azul', 'A vermelha'], answer: 1,
    hint: 'A mais comprida tem mais centímetros.', explain: `${b} cm é mais do que ${a} cm: a fita vermelha é a mais comprida.` });
}

/** Massa e capacidade: extensão (não constam nas AE de 2.º ano de 2021). */
export function massaCapacidade(rng, level) {
  if (rng() < 0.5) {
    const pares = [['🐘 um elefante', '🐁 um rato'], ['🍉 uma melancia', '🍓 um morango'], ['🚗 um carro', '🚲 uma bicicleta'], ['📚 uma pilha de livros', '🪶 uma pena']];
    const [p, l] = pick(rng, pares);
    const c = choiceOf(rng, p, [l]);
    return ex({ type: 'choice', key: `mas:${p}`, prompt: 'O que é mais pesado?', ...c, hint: 'Imagina que pegas em cada um.', explain: `${cap(p.slice(p.indexOf(' ') + 1))} é mais pesado.` });
  }
  const copos = rint(rng, 2, 6);
  return ex({ type: 'input', inputMode: 'numeric', key: `cap:${copos}`, prompt: `Uma garrafa enche ${copos} copos. Quantos copos enchem 2 garrafas iguais?`, visual: { kind: 'emoji', text: '🍶🍶 ➜ ' + '🥛'.repeat(copos) }, answer: copos * 2,
    hint: 'Cada garrafa enche o mesmo número de copos.', explain: `${copos} + ${copos} = ${copos * 2} copos.` });
}

export function horas(rng, level) {
  const k = rng();
  // AE 2.º ano: relógio analógico, relação hora/dia/mês/ano, horários. Meias horas = desafio (nível 3).
  const m = level === 3 && rng() < 0.5 ? 30 : 0;
  const h = rint(rng, 1, 12);
  if (k < 0.4) {
    const ds = [[h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, m === 0 ? 30 : 0], [12 - h || 12, m]];
    const c = choiceOf(rng, horaPorExtenso(h, m), ds.map(([a, b]) => horaPorExtenso(a, b)));
    return ex({ type: 'choice', key: `rel:${h}:${m}`, prompt: 'Que horas marca o relógio?', visual: { kind: 'clock', h, m }, ...c,
      hint: 'O ponteiro pequeno mostra a hora. O ponteiro grande mostra os minutos: no 12 é «hora certa».',
      explain: `O ponteiro pequeno ${m === 30 ? 'está entre o ' + h + ' e o ' + (h % 12 + 1) : 'aponta para o ' + h} e o grande aponta para o ${m === 30 ? '6' : '12'}: são ${horaPorExtenso(h, m)}.` });
  }
  if (k < 0.7) {
    return ex({ type: 'clockset', key: `set:${h}:${m}`, prompt: `Acerta o relógio para as ${horaPorExtenso(h, m)}.`, answer: { h, m },
      hint: 'Move o ponteiro pequeno para a hora e o grande para o 12' + (m === 30 ? ' — ou para o 6, nas meias horas' : '') + '.',
      explain: `Para as ${horaPorExtenso(h, m)}: ponteiro pequeno no ${h}${m === 30 ? ' (a meio caminho do ' + (h % 12 + 1) + ')' : ''} e ponteiro grande no ${m === 30 ? '6' : '12'}.` });
  }
  if (level >= 2) {
    const ini = rint(rng, 8, 16), dur = rint(rng, 1, 3);
    const ativ = pick(rng, ['A aula de natação', 'O filme', 'A visita ao museu', 'O jogo de futebol']);
    return ex({ type: 'input', inputMode: 'numeric', key: `dur:${ini}:${dur}`, prompt: `${ativ} começa às ${ini}h e acaba às ${ini + dur}h. Quantas horas dura?`, answer: dur,
      hint: 'Conta as horas, uma a uma, desde o início até ao fim.', explain: `De ${ini}h a ${ini + dur}h passam ${dur} ${dur === 1 ? 'hora' : 'horas'}.`,
      steps: [{ text: Array.from({ length: dur + 1 }, (_, i) => `${ini + i}h`).join(' → ') }] });
  }
  const facts = [['Quantas horas tem um dia?', 24, 'Um dia tem 24 horas.'], ['Quantos dias tem uma semana?', 7, 'Uma semana tem 7 dias.'], ['Quantos meses tem um ano?', 12, 'Um ano tem 12 meses.'], ['Quantos minutos tem uma hora?', 60, 'Uma hora tem 60 minutos.']];
  const [p, a, e] = pick(rng, facts);
  return ex({ type: 'input', inputMode: 'numeric', key: `tf:${a}`, prompt: p, answer: a, hint: 'Pensa no calendário e no relógio.', explain: e });
}

export function calendario(rng, level) {
  const k = rng();
  if (k < 0.3) {
    const i = rint(rng, 0, 6);
    const depois = rng() < 0.6;
    const ans = DIAS_SEMANA_ORDEM[(i + (depois ? 1 : 6)) % 7];
    return ex({ type: 'choice', key: `dia:${i}:${depois}`, prompt: `Que dia da semana vem ${depois ? 'depois' : 'antes'} de ${DIAS_SEMANA_ORDEM[i]}?`,
      ...choiceOf(rng, ans, DIAS_SEMANA_ORDEM.filter(d => d !== ans && d !== DIAS_SEMANA_ORDEM[i])), hint: 'Diz os dias da semana por ordem, começando na segunda-feira.',
      explain: `A ordem é: ${DIAS_SEMANA_ORDEM.join(', ')}.` });
  }
  if (k < 0.55) {
    const start = rint(rng, 0, 8);
    const items = MESES.slice(start, start + 4);
    return ex({ type: 'order', key: `mes:${start}`, prompt: 'Ordena estes meses do ano.', items, hint: 'O ano começa em janeiro e acaba em dezembro.', explain: `A ordem é: ${items.join(', ')}.` });
  }
  if (k < 0.7) {
    const i = rint(rng, 0, 11);
    return ex({ type: 'choice', key: `mesn:${i}`, prompt: `Qual é o mês que vem a seguir a ${MESES[i]}?`, ...choiceOf(rng, MESES[(i + 1) % 12], [MESES[(i + 2) % 12], MESES[(i + 11) % 12], MESES[(i + 6) % 12]]),
      hint: 'Diz os meses por ordem.', explain: `Depois de ${MESES[i]} vem ${MESES[(i + 1) % 12]}.` });
  }
  // Leitura de calendário real
  const year = 2026, month = rint(rng, 0, 11);
  const day = rint(rng, 1, 28);
  const dow = new Date(year, month, day).getDay();
  return ex({ type: 'choice', key: `cal:${month}:${day}`, prompt: `Observa o calendário de ${MESES[month]} de ${year}. Em que dia da semana calha o dia ${day}?`, visual: { kind: 'calendar', year, month, highlight: day },
    ...choiceOf(rng, DIAS[dow], DIAS.filter((_, j) => j !== dow)), hint: 'Encontra o número no calendário e sobe até ao topo da coluna.',
    explain: `O dia ${day} de ${MESES[month]} de ${year} é ${DIAS[dow]}.` });
}

export function dinheiro(rng, level) {
  const k = rng();
  const pool = level === 1 ? [1, 2, 5, 10, 20, 50] : level === 2 ? [5, 10, 20, 50, 100, 200] : [10, 20, 50, 100, 200, 500, 1000];
  if (k < 0.35) {
    const items = Array.from({ length: rint(rng, 2, 4) }, () => pick(rng, pool)).sort((a, b) => b - a);
    const tot = items.reduce((s, v) => s + v, 0);
    return ex({ type: 'choice', key: `din:${items.join('+')}`, prompt: 'Quanto dinheiro há aqui?', visual: { kind: 'coins', items },
      ...choiceOf(rng, euros(tot), [euros(tot + pool[0]), euros(tot + 10), euros(Math.max(1, tot - pool[1]))]),
      hint: 'Junta primeiro as notas e moedas que valem mais.', explain: `${items.map(moneyLabel).join(' + ')} = ${euros(tot)}.` });
  }
  if (k < 0.7) {
    // Formar uma quantia arrastando moedas
    const target = level === 1 ? pick(rng, [5, 8, 12, 15, 30, 25, 40]) : level === 2 ? pick(rng, [60, 75, 120, 150, 250, 180]) : pick(rng, [350, 520, 700, 1250, 860]);
    return ex({ type: 'coins', key: `form:${target}`, prompt: `Junta moedas${level === 3 ? ' e notas' : ''} para pagar exatamente ${euros(target)}.`, target, available: pool,
      hint: 'Começa pelas moedas maiores, sem passar do valor.', explain: `Uma forma possível: ${greedyCoins(target, pool).map(moneyLabel).join(' + ')} = ${euros(target)}.` });
  }
  if (k < 0.85) {
    const v = pick(rng, [[20, 5, 100], [50, 2, 100], [10, 10, 100], [100, 2, 200], [50, 4, 200]]);
    return ex({ type: 'input', inputMode: 'numeric', key: `rel:${v.join(':')}`, prompt: `Quantas moedas de ${moneyLabel(v[0])} são precisas para fazer ${euros(v[2])}?`, answer: v[1],
      visual: { kind: 'coins', items: [v[0]] }, hint: '1 euro = 100 cêntimos.', explain: `${v[1]} × ${v[0]} cêntimos = ${v[2]} cêntimos = ${euros(v[2])}.` });
  }
  const [a, b] = sample(rng, pool, 2);
  return ex({ type: 'choice', key: `dcmp:${a}:${b}`, prompt: 'Qual vale mais?', options: [moneyLabel(a), moneyLabel(b)], answer: a > b ? 0 : 1, visual: { kind: 'coins', items: [a, b] },
    hint: 'Lê o valor escrito em cada moeda ou nota. 1 euro = 100 cêntimos.', explain: `${moneyLabel(Math.max(a, b))} vale mais do que ${moneyLabel(Math.min(a, b))}.` });
}
export function greedyCoins(target, pool) {
  const out = []; let r = target;
  for (const c of pool.slice().sort((a, b) => b - a)) while (r >= c) { out.push(c); r -= c; }
  return out;
}

// ---------------- Dados ----------------
export function dados(rng, level) {
  const temas = [
    { t: 'Fruta preferida da turma', cats: [['Maçã', '🍎'], ['Banana', '🍌'], ['Laranja', '🍊'], ['Uvas', '🍇']] },
    { t: 'Animais de estimação', cats: [['Cão', '🐶'], ['Gato', '🐱'], ['Peixe', '🐟'], ['Pássaro', '🐦']] },
    { t: 'Como vamos para a escola', cats: [['A pé', '🚶'], ['Carro', '🚗'], ['Autocarro', '🚌'], ['Bicicleta', '🚲']] },
    { t: 'Desporto preferido', cats: [['Futebol', '⚽'], ['Natação', '🏊'], ['Dança', '💃'], ['Ténis', '🎾']] },
  ];
  const tema = pick(rng, temas);
  const unit = level === 1 ? 1 : pick(rng, [2, 5]); // pictograma um-para-vários (AE)
  let vals;
  do { vals = tema.cats.map(() => unit * rint(rng, 1, level === 1 ? 6 : 5)); } while (new Set(vals).size < vals.length);
  const rows = tema.cats.map(([label, emoji], i) => ({ label, emoji, value: vals[i] }));
  const kind = level === 1 ? 'pictogram' : pick(rng, ['pictogram', 'bars', 'table']);
  const visual = { kind, title: tema.t, rows, unit };
  const q = rng();
  const max = rows.reduce((a, b) => (b.value > a.value ? b : a));
  if (q < 0.35) {
    return ex({ type: 'choice', key: `dd:moda:${tema.t}:${vals}`, prompt: 'Qual foi a opção mais escolhida?', visual, ...choiceOf(rng, max.label, rows.filter(r => r !== max).map(r => r.label), 4),
      hint: kind === 'bars' ? 'Procura a barra mais alta.' : 'Procura a categoria com mais.', explain: `${max.label} tem ${max.value}: é a mais escolhida (a moda).` });
  }
  const r = pick(rng, rows);
  if (q < 0.7) {
    return ex({ type: 'input', inputMode: 'numeric', key: `dd:v:${tema.t}:${vals}:${r.label}`, prompt: `Quantos escolheram «${r.label}»?`, visual, answer: r.value,
      hint: kind === 'pictogram' && unit > 1 ? `Atenção: cada símbolo vale ${unit}!` : 'Lê o valor dessa categoria.', explain: `«${r.label}» teve ${r.value}.` + (kind === 'pictogram' && unit > 1 ? ` São ${r.value / unit} símbolos × ${unit} = ${r.value}.` : '') });
  }
  const [a, b] = sample(rng, rows, 2);
  const [big, small] = a.value >= b.value ? [a, b] : [b, a];
  return ex({ type: 'input', inputMode: 'numeric', key: `dd:d:${tema.t}:${vals}:${big.label}:${small.label}`, prompt: `Quantos escolheram «${big.label}» a mais do que «${small.label}»?`, visual, answer: big.value - small.value,
    hint: 'Encontra os dois valores e calcula a diferença.', explain: `${big.value} − ${small.value} = ${big.value - small.value}.` });
}

// ---------------- Padrões (Álgebra) ----------------
const PAD = [['🔴', '🔵'], ['⭐', '🌙', '🌙'], ['🟩', '🟨', '🟥'], ['🐱', '🐶'], ['▲', '■', '●'], ['🍎', '🍎', '🍐']];
export function padroes(rng, level) {
  if (rng() < 0.65) {
    const unit = pick(rng, level === 1 ? PAD.filter(p => p.length === 2) : PAD);
    const len = unit.length * (level === 1 ? 3 : 2) + rint(rng, 0, unit.length - 1);
    const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
    const next = unit[len % unit.length];
    const opts = [...new Set(unit.concat(['🟣', '💎']))];
    return ex({ type: 'choice', key: `pad:${unit.join('')}:${len}`, prompt: 'Qual é o elemento seguinte?', visual: { kind: 'emoji', text: seq.join(' ') + ' ❓' },
      ...choiceOf(rng, next, opts.filter(o => o !== next)), bigOptions: true,
      hint: `Procura o grupo que se repete: ${unit.join(' ')}.`, explain: `O grupo «${unit.join(' ')}» repete-se, por isso a seguir vem ${next}.` });
  }
  // múltiplos / sequência de crescimento
  const step = pick(rng, [2, 4, 5, 10]);
  const s = step * rint(rng, 1, 5);
  const seq = [0, 1, 2, 3].map(i => s + i * step);
  return ex({ type: 'input', inputMode: 'numeric', key: `padn:${s}:${step}`, prompt: `Que número vem a seguir? ${seq.join(', ')}, ___`, answer: s + 4 * step,
    hint: 'Quanto aumenta de cada vez?', explain: `Aumenta ${step} de cada vez: ${seq[3]} + ${step} = ${s + 4 * step}. São múltiplos de ${step}.` });
}

export const MAT_GENERATORS = {
  'mat.num.ler': lerEscrever, 'mat.num.valor': valorPosicional, 'mat.num.decomp': decompor, 'mat.num.paridade': paridade,
  'mat.num.comparar': comparar, 'mat.num.seq': sequencias, 'mat.num.arred': arredondar,
  'mat.op.adicao': adicao, 'mat.op.subtracao': subtracao, 'mat.op.mult': multiplicacao, 'mat.op.tabuada': tabuada,
  'mat.op.divisao': divisao, 'mat.op.calc': calculoMental, 'mat.frac': fracoes, 'mat.prob': problemas,
  'mat.geo.figuras': figuras, 'mat.geo.solidos': solidos, 'mat.geo.voltas': voltas, 'mat.geo.area': area, 'mat.geo.simetria': simetria,
  'mat.med.comp': comprimento, 'mat.med.massa': massaCapacidade, 'mat.med.horas': horas, 'mat.med.cal': calendario, 'mat.med.dinheiro': dinheiro,
  'mat.dados': dados, 'mat.alg.padroes': padroes,
};
