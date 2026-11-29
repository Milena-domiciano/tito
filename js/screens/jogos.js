// Jogos educativos — cada um com um objetivo pedagógico explícito e ligado a temas do currículo.
import { h, clear, svgEl, confirmBox } from '../ui/dom.js';
import { topBar } from './home.js';
import { runSession, burst } from '../ui/player.js';
import { titoSays, titoSVG, pickFrase } from '../ui/mascot.js';
import { getState, save } from '../core/store.js';
import { recordAttempt, levelOf } from '../core/adaptive.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { sfx, speak, ttsAvailable } from '../core/audio.js';
import { makeRng, pick, shuffle, sample, rint, euros, moneyLabel } from '../gen/util.js';
import { greedyCoins } from '../gen/matematica.js';
import { PALAVRAS } from '../content/palavras.js';
import { TEXTOS } from '../content/textos.js';
import { speakBtn } from '../ui/renderers.js';
import { JOGOS_EM, playEmGame } from './em-jogos.js';
import { DISCIPLINAS } from '../content/curriculo.js';

export const JOGOS = [
  { id: 'silabas', nome: 'Caça às sílabas', emoji: '👏', obj: 'Consciência silábica: reconstruir palavras sílaba a sílaba.', disc: 'pt' },
  { id: 'detetive', nome: 'Detetive das palavras', emoji: '🔍', obj: 'Ortografia e classes de palavras: encontrar a palavra mal escrita ou a palavra-pista.', disc: 'pt' },
  { id: 'corrida', nome: 'Corrida das tabuadas', emoji: '🏎️', obj: 'Automatizar as tabuadas do 2, 3, 4, 5 e 10 — e bater o teu próprio recorde.', disc: 'mat' },
  { id: 'super', nome: 'Supermercado matemático', emoji: '🛒', obj: 'Somar preços e pagar com moedas e notas de euro.', disc: 'mat' },
  { id: 'memoria', nome: 'Memória de palavras', emoji: '🃏', obj: 'Leitura de palavras e associação palavra–imagem.', disc: 'pt' },
  { id: 'relogio', nome: 'Desafio do relógio', emoji: '⏰', obj: 'Ler e acertar relógios de ponteiros.', disc: 'mat' },
  { id: 'frases', nome: 'Construção de frases', emoji: '🧱', obj: 'Organizar palavras em frases com sentido, maiúscula e pontuação.', disc: 'pt' },
  { id: 'padroes', nome: 'Descoberta de padrões', emoji: '🔁', obj: 'Reconhecer regularidades em sequências (pensamento algébrico).', disc: 'mat' },
  { id: 'labirinto', nome: 'Labirinto matemático', emoji: '🌀', obj: 'Cálculo mental: só avanças pelas contas que dão o número mágico.', disc: 'mat' },
  { id: 'historias', nome: 'Missões das histórias', emoji: '📖', obj: 'Ler e interpretar histórias: personagens, ordem dos acontecimentos e inferências.', disc: 'pt' },
];

export function jogosScreen(root, disc) {
  const todos = [...JOGOS, ...JOGOS_EM];
  const lista = disc ? todos.filter(j => j.disc === disc) : todos;
  root.append(topBar('🎮 Jogos'), titoSays('Aprender também é brincar! Cada jogo treina uma coisa importante.'),
    h('nav', { class: 'tabs' }, h('a', { class: 'tab' + (!disc ? ' on' : ''), href: '#/jogos' }, 'Todos'),
      Object.entries(DISCIPLINAS).map(([k, d]) => h('a', { class: 'tab' + (disc === k ? ' on' : ''), href: `#/jogos/${k}` }, `${d.emoji} ${d.nome}`))),
    h('div', { class: 'games-grid' }, lista.map(j => h('a', { class: 'game-card ' + j.disc, href: `#/jogo/${j.id}` },
      h('span', { class: 'g-emoji' }, j.emoji), h('b', {}, j.nome), h('small', {}, j.obj)))));
}

function played(id) { const g = getState().rewards.gamesPlayed; g[id] = (g[id] || 0) + 1; save(); }
const backToGames = () => { if (sessionStorage.getItem('tito-mission-game')) { sessionStorage.removeItem('tito-mission-game'); location.hash = '#/resumo'; } else location.hash = '#/jogos'; };
const exitBtn = (onExit) => h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Sair', onclick: onExit || backToGames }, '✕');

function endScreen(root, { title, text, stars, again }) {
  addStars(stars);
  const novas = checkMedals(); save(true); sfx('win');
  clear(root).append(h('section', { class: 'ex-card summary' },
    svgEl(`<div class="center">${titoSVG({ mood: 'festa', size: 120 })}</div>`),
    h('h2', {}, title), h('p', { class: 'lead', html: text }), h('p', { class: 'big-stars' }, `+${stars} ⭐`),
    novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)),
    sessionStorage.getItem('tito-mission-game')
      ? h('div', { class: 'row center gap' }, h('a', { class: 'btn primary big', href: '#/resumo', onclick: () => sessionStorage.removeItem('tito-mission-game') }, 'Ver o resumo da missão ➜'))
      : h('div', { class: 'row center gap' }, h('button', { class: 'btn big', type: 'button', onclick: again }, '🔁 Jogar outra vez'), h('a', { class: 'btn primary big', href: '#/jogos' }, 'Outros jogos'))));
  if (getState().settings.animations) burst(root.querySelector('.summary'), 26);
}

export function jogoScreen(root, id) {
  const em = JOGOS_EM.find(x => x.id === id);
  if (em) return playEmGame(root, em);
  const j = JOGOS.find(x => x.id === id);
  if (!j) return backToGames();
  played(id);
  const G = { silabas, detetive, corrida, super: supermercado, memoria, relogio, frases, padroes, labirinto, historias };
  G[id](root, j);
}

// ---------- Jogos baseados no leitor de exercícios ----------
const sessionGame = (topics, n, opts = {}) => (root, j) => runSession(root, {
  title: `${j.emoji} ${j.nome}`, theme: 'game', slots: Array.from({ length: n }, (_, i) => ({ topic: topics[i % topics.length] })),
  onFinish: backToGames, onExit: backToGames, finishTitle: 'Jogo terminado! 🎉', finishLabel: 'Voltar aos jogos', ...opts,
});
const detetive = sessionGame(['pt.orto.corrigir', 'pt.cls.verbos', 'pt.orto.certa', 'pt.cls.adj', 'pt.orto.corrigir', 'pt.cls.nomes', 'pt.orto.certa', 'pt.cls.todas'], 8);
const relogio = sessionGame(['mat.med.horas'], 8);
const frases = sessionGame(['pt.frase'], 6);
const padroes = sessionGame(['mat.alg.padroes'], 8);

function supermercado(root, j) {
  const lvl = levelOf('mat.med.dinheiro');
  const rng = makeRng(Date.now());
  const PROD = lvl === 1
    ? [['Rebuçado', '🍬', 5], ['Pastilha', '🫧', 10], ['Maçã', '🍎', 20], ['Banana', '🍌', 15], ['Bolacha', '🍪', 10], ['Lápis', '✏️', 25]]
    : lvl === 2
      ? [['Pão', '🍞', 35], ['Leite', '🥛', 80], ['Iogurte', '🥣', 45], ['Sumo', '🧃', 60], ['Queijo', '🧀', 150], ['Ovos', '🥚', 120], ['Caderno', '📒', 95]]
      : [['Livro', '📕', 750], ['Bola', '⚽', 500], ['Puzzle', '🧩', 1200], ['Mochila', '🎒', 1500], ['Peluche', '🧸', 850], ['Lápis de cor', '🖍️', 340]];
  const pool = lvl === 1 ? [1, 2, 5, 10, 20, 50] : lvl === 2 ? [5, 10, 20, 50, 100, 200] : [10, 20, 50, 100, 200, 500, 1000];
  const slots = Array.from({ length: 5 }, (_, k) => {
    const items = sample(rng, PROD, lvl === 3 ? 2 : rint(rng, 2, 3)).map(([nome, emoji, preco]) => ({ nome, emoji, preco }));
    const total = items.reduce((s, i) => s + i.preco, 0);
    return { topic: 'mat.med.dinheiro', exercise: { type: 'coins', topic: 'mat.med.dinheiro', level: lvl, key: `shop:${items.map(i => i.nome).join('+')}`, uid: 'shop' + k,
      prompt: `Paga exatamente estas compras.`, visual: { kind: 'shop', items }, target: total, available: pool,
      hint: `Primeiro soma os preços: ${items.map(i => euros(i.preco)).join(' + ')}. Depois junta moedas até chegares a esse valor.`,
      explain: `Total: ${items.map(i => euros(i.preco)).join(' + ')} = ${euros(total)}. Por exemplo: ${greedyCoins(total, pool).map(moneyLabel).join(' + ')}.` } };
  });
  runSession(root, { title: `${j.emoji} ${j.nome}`, theme: 'game', slots, allowSimilar: false, onFinish: backToGames, onExit: backToGames, finishTitle: 'Compras feitas! 🛍️', finishLabel: 'Voltar aos jogos' });
}

// ---------- Caça às sílabas ----------
function silabas(root, j) {
  const lvl = levelOf('pt.sil.div');
  const rng = makeRng(Date.now());
  const words = sample(rng, PALAVRAS.filter(p => p.s.length >= 2 && p.s.length <= (lvl === 1 ? 2 : lvl === 2 ? 3 : 4)), 5);
  const allSyl = [...new Set(PALAVRAS.flatMap(p => p.s))];
  let r = 0, perfect = 0;
  const round = () => {
    if (r >= words.length) return endScreen(root, { title: 'Caçada terminada! 👏', text: `Montaste ${words.length} palavras, ${perfect} sem enganos.`, stars: 3 + perfect, again: () => silabas(clear(root), j) });
    const p = words[r];
    let pos = 0, errors = 0;
    const bubbles = shuffle(rng, [...p.s, ...sample(rng, allSyl.filter(s => !p.s.includes(s)), 4)]);
    const slotsEl = h('div', { class: 'syl-slots' }, p.s.map(() => h('span', { class: 'syl-slot' }, '?')));
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const field = h('div', { class: 'bubbles' });
    bubbles.forEach((s) => {
      const b = h('button', { type: 'button', class: 'bubble-btn', onclick: () => {
        if (s === p.s[pos]) {
          sfx('tap'); slotsEl.children[pos].textContent = s; slotsEl.children[pos].classList.add('ok'); b.disabled = true; b.classList.add('used'); pos++;
          if (pos === p.s.length) {
            sfx('ok'); recordAttempt('pt.sil.div', errors === 0, 'jogo:' + p.w);
            if (!errors) perfect++;
            clear(fb).append(titoSays(`${pickFrase('ok')} <b>${p.s.join('-')}</b>`, { mood: 'festa' }), h('button', { class: 'btn primary big', type: 'button', onclick: () => { r++; clear(root); round(); } }, 'Próxima ➜'));
            field.querySelectorAll('button').forEach(x => (x.disabled = true));
          }
        } else {
          errors++; sfx('retry'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
          clear(fb).append(titoSays(errors >= 2 ? `Diz a palavra devagar: a sílaba que vem agora começa por «${p.s[pos][0]}».` : 'Hum, essa não é. Ouve outra vez!', { mood: 'pensar' }));
          if (errors >= 3) field.querySelectorAll('button').forEach(x => { if (x.textContent === p.s[pos] && !x.disabled) x.classList.add('glow'); });
        }
      } }, s);
      field.append(b);
    });
    root.append(h('div', { class: 'ex-head game' }, exitBtn(), h('b', {}, `${j.emoji} ${j.nome}`), h('span', {}, `${r + 1}/${words.length}`)),
      h('section', { class: 'ex-card' }, h('p', { class: 'prompt' }, 'Toca nas sílabas pela ordem certa para formar a palavra.'),
        h('div', { class: 'emoji-line huge' }, p.e), h('div', { class: 'row center' }, speakBtn(p.w, '🔊 Ouvir a palavra')), slotsEl, field, fb));
    if (ttsAvailable()) setTimeout(() => speak(p.w, { auto: true }), 300);
  };
  round();
}

// ---------- Corrida das tabuadas ----------
function corrida(root, j) {
  const rec = getState().rewards.records;
  root.append(topBar(`${j.emoji} ${j.nome}`, '#/jogos'), titoSays('Escolhe a tabuada. Não há pressa: o objetivo é bateres o <b>teu</b> recorde!'),
    h('div', { class: 'choices big' }, [2, 3, 4, 5, 10, 0].map(t => h('button', { type: 'button', class: 'choice', onclick: () => start(t, true) },
      t ? `× ${t}` : 'Todas', h('small', { class: 'rec' }, rec['tab' + t] ? ` 🏆 ${rec['tab' + t]}` : '')))),
    h('p', { class: 'center' }, h('label', {}, h('input', { type: 'checkbox', id: 'semrelogio' }), ' Jogar sem relógio (15 contas, com calma)')));
  function start(t) {
    const calm = root.querySelector('#semrelogio')?.checked;
    clear(root);
    const rng = makeRng(Date.now());
    let score = 0, n = 0, left = 60, timer = null, cur = null, lastKey = '';
    const track = h('div', { class: 'track' }, h('span', { class: 'car' }, '🏎️'), h('span', { class: 'flag' }, '🏁'));
    const q = h('div', { class: 'race-q' });
    const inp = h('div', { class: 'race-in', 'aria-live': 'polite' });
    const fb = h('div', { class: 'race-fb', 'aria-live': 'polite' });
    const info = h('div', { class: 'race-info' });
    const next = () => {
      let a, b;
      do { const tt = t || pick(rng, [2, 3, 4, 5, 10]); a = rint(rng, 1, 10); b = tt; if (rng() < 0.4) [a, b] = [b, a]; } while (`${a}x${b}` === lastKey);
      lastKey = `${a}x${b}`;
      cur = { a, b, r: a * b }; q.textContent = `${a} × ${b} = ?`; inp.textContent = '';
    };
    const submit = () => {
      if (!inp.textContent) return;
      const ok = Number(inp.textContent) === cur.r; n++;
      recordAttempt('mat.op.tabuada', ok, `tab:${cur.a}x${cur.b}`);
      if (ok) { score++; sfx('ok'); fb.textContent = '✔ Boa!'; fb.className = 'race-fb ok'; }
      else { sfx('retry'); fb.textContent = `${cur.a} × ${cur.b} = ${cur.r}. Fica para a próxima!`; fb.className = 'race-fb no'; }
      const goal = calm ? 15 : 20;
      track.querySelector('.car').style.left = `${Math.min(88, (score / goal) * 88)}%`;
      if (calm && n >= 15) return end();
      next(); upd();
    };
    const upd = () => { info.textContent = calm ? `Conta ${Math.min(n + 1, 15)} de 15 · ✔ ${score}` : `⏱️ ${left}s · ✔ ${score}`; };
    const kp = h('div', { class: 'keypad' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✔'].map(k => h('button', { type: 'button', class: 'key' + (k === '✔' ? ' ok' : ''), onclick: () => {
      if (k === '⌫') inp.textContent = inp.textContent.slice(0, -1); else if (k === '✔') submit(); else if (inp.textContent.length < 3) inp.textContent += k;
    } }, k)));
    const keyH = (ev) => { if (/^\d$/.test(ev.key) && inp.textContent.length < 3) inp.textContent += ev.key; else if (ev.key === 'Backspace') inp.textContent = inp.textContent.slice(0, -1); else if (ev.key === 'Enter') submit(); };
    window.addEventListener('keydown', keyH);
    const end = () => {
      clearInterval(timer); window.removeEventListener('keydown', keyH);
      const k = 'tab' + t; const best = rec[k] || 0; const novo = !calm && score > best;
      if (novo) rec[k] = score;
      save();
      endScreen(root, { title: novo ? 'Novo recorde! 🏆' : 'Corrida terminada! 🏁', text: `Acertaste <b>${score}</b> de ${n} contas.${!calm && best && !novo ? ` O teu recorde é ${best}.` : ''}`, stars: Math.max(2, Math.round(score / 2)), again: () => corrida(clear(root), j) });
    };
    root.append(h('div', { class: 'ex-head game' }, exitBtn(() => { clearInterval(timer); window.removeEventListener('keydown', keyH); backToGames(); }), h('b', {}, `${j.emoji} ${t ? 'Tabuada do ' + t : 'Todas as tabuadas'}`), info),
      h('section', { class: 'ex-card race' }, track, q, inp, fb, kp));
    next(); upd();
    if (!calm) timer = setInterval(() => { left--; upd(); if (left <= 0) end(); }, 1000);
    const onHash = () => { clearInterval(timer); window.removeEventListener('keydown', keyH); window.removeEventListener('hashchange', onHash); };
    window.addEventListener('hashchange', onHash);
  }
}

// ---------- Memória ----------
function memoria(root, j) {
  const lvl = levelOf('pt.imagem');
  const rng = makeRng(Date.now());
  const nPairs = lvl === 1 ? 4 : lvl === 2 ? 6 : 8;
  const ws = sample(rng, PALAVRAS.filter(p => !['💡'].includes(p.e)), 40).filter((p, i, a) => a.findIndex(x => x.e === p.e) === i).slice(0, nPairs);
  const cards = shuffle(rng, ws.flatMap((p, i) => [{ pair: i, face: p.e, kind: 'img' }, { pair: i, face: p.w, kind: 'word' }]));
  let open = [], found = 0, moves = 0, lock = false;
  const grid = h('div', { class: 'memory', style: { '--cols': nPairs <= 4 ? 4 : nPairs <= 6 ? 4 : 4 } });
  const info = h('span', {}, 'Jogadas: 0');
  cards.forEach((c) => {
    const b = h('button', { type: 'button', class: 'mcard', 'aria-label': 'Carta virada' }, h('span', { class: 'back' }, '🦉'), h('span', { class: 'front ' + c.kind }, c.face));
    b.addEventListener('click', () => {
      if (lock || b.classList.contains('open') || b.classList.contains('done')) return;
      b.classList.add('open'); b.setAttribute('aria-label', c.face); sfx('tap'); open.push([b, c]);
      if (c.kind === 'word' && ttsAvailable()) speak(c.face, { auto: true });
      if (open.length === 2) {
        moves++; info.textContent = `Jogadas: ${moves}`;
        const [[b1, c1], [b2, c2]] = open;
        if (c1.pair === c2.pair && c1.kind !== c2.kind) {
          b1.classList.add('done'); b2.classList.add('done'); open = []; found++; sfx('ok');
          if (found === nPairs) {
            recordAttempt('pt.imagem', moves <= nPairs * 2, 'jogo:memoria');
            setTimeout(() => endScreen(root, { title: 'Encontraste todos os pares! 🃏', text: `Conseguiste em <b>${moves}</b> jogadas.`, stars: Math.max(3, nPairs * 2 - Math.max(0, moves - nPairs * 2)), again: () => memoria(clear(root), j) }), 600);
          }
        } else {
          lock = true;
          setTimeout(() => { b1.classList.remove('open'); b2.classList.remove('open'); b1.setAttribute('aria-label', 'Carta virada'); b2.setAttribute('aria-label', 'Carta virada'); open = []; lock = false; }, 1000);
        }
      }
    });
    grid.append(b);
  });
  root.append(h('div', { class: 'ex-head game' }, exitBtn(), h('b', {}, `${j.emoji} ${j.nome}`), info),
    h('section', { class: 'ex-card' }, h('p', { class: 'prompt' }, 'Encontra os pares: cada imagem tem a sua palavra.'), grid));
}

// ---------- Labirinto matemático ----------
export function makeMaze(rng, level) {
  const N = 5;
  const T = level === 1 ? pick(rng, [8, 9, 10, 12]) : level === 2 ? pick(rng, [15, 18, 20, 24]) : pick(rng, [20, 24, 30, 40]);
  // caminho monótono (direita/baixo) de (0,0) a (4,4)
  const path = [[0, 0]]; let x = 0, y = 0;
  while (x < N - 1 || y < N - 1) {
    if (x === N - 1) y++; else if (y === N - 1) x++; else if (rng() < 0.5) x++; else y++;
    path.push([x, y]);
  }
  const onPath = new Set(path.map(p => p.join(',')));
  const expr = (v) => {
    const ops = level === 3 ? ['+', '−', '×'] : ['+', '−'];
    for (let k = 0; k < 30; k++) {
      const op = pick(rng, ops);
      if (op === '+') { const a = rint(rng, 1, v - 1); return { t: `${a} + ${v - a}`, v }; }
      if (op === '−') { const b = rint(rng, 1, 10); return { t: `${v + b} − ${b}`, v }; }
      const ds = [2, 3, 4, 5, 10].filter(d => v % d === 0 && v / d <= 10);
      if (ds.length) { const d = pick(rng, ds); return { t: `${v / d} × ${d}`, v }; }
    }
    return { t: `${v} + 0`, v };
  };
  const cells = [];
  for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) {
    const k = xx + ',' + yy;
    if (k === '0,0') cells.push({ x: xx, y: yy, start: true });
    else if (k === `${N - 1},${N - 1}`) cells.push({ x: xx, y: yy, end: true, ...expr(T) });
    else if (onPath.has(k)) cells.push({ x: xx, y: yy, ...expr(T), path: true });
    else { let v; do { v = T + pick(rng, [-3, -2, -1, 1, 2, 3]); } while (v <= 1); cells.push({ x: xx, y: yy, ...expr(v) }); }
  }
  return { N, T, cells, path };
}
const mzLabel = (t) => { const m = t.match(/^(\d+) (.) (\d+)$/); return m && t.length > 6 ? h('span', { class: 'op' }, m[1], h('br'), `${m[2]} ${m[3]}`) : t; };
function labirinto(root, j) {
  const lvl = levelOf('mat.op.calc');
  const rng = makeRng(Date.now());
  const m = makeMaze(rng, lvl);
  let cur = [0, 0], errors = 0;
  const visited = new Set(['0,0']);
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const grid = h('div', { class: 'maze', style: { '--n': m.N } });
  const draw = () => {
    clear(grid);
    for (const c of m.cells) {
      const k = c.x + ',' + c.y;
      const adj = Math.abs(c.x - cur[0]) + Math.abs(c.y - cur[1]) === 1;
      const here = c.x === cur[0] && c.y === cur[1];
      const b = h('button', { type: 'button', class: 'mz' + (visited.has(k) ? ' visited' : '') + (here ? ' here' : '') + (adj && !visited.has(k) ? ' adj' : '') + (c.end ? ' end' : ''),
        disabled: !adj || visited.has(k) || null, 'aria-label': c.start ? 'Início' : c.t, onclick: () => step(c) },
        here ? svgEl(`<span class="mz-av">${titoSVG({ size: 34 })}</span>`) : c.start ? '🏁' : mzLabel(c.t), c.end && !here ? h('small', {}, '🏆') : null);
      grid.append(b);
    }
  };
  const step = (c) => {
    const k = c.x + ',' + c.y;
    if (c.v === m.T) {
      sfx('ok'); recordAttempt('mat.op.calc', true, 'mz:' + c.t); cur = [c.x, c.y]; visited.add(k); clear(fb);
      if (c.end) { draw(); return setTimeout(() => endScreen(root, { title: 'Saíste do labirinto! 🌀', text: `Encontraste o caminho do número mágico <b>${m.T}</b>${errors ? ` (e aprendeste com ${errors} contas)` : ' sem enganos!'}.`, stars: errors ? 5 : 8, again: () => labirinto(clear(root), j) }), 500); }
    } else {
      errors++; sfx('retry'); recordAttempt('mat.op.calc', false, 'mz:' + c.t);
      clear(fb).append(titoSays(`${c.t} = ${c.v}, não dá ${m.T}. Experimenta outra casa ao lado!`, { mood: 'pensar' }));
    }
    draw();
  };
  root.append(h('div', { class: 'ex-head game' }, exitBtn(), h('b', {}, `${j.emoji} ${j.nome}`), h('span', { class: 'pill' }, `Número mágico: ${m.T}`)),
    h('section', { class: 'ex-card' }, h('p', { class: 'prompt' }, `Leva o teu companheiro até ao 🏆. Só podes andar para casas ao lado cuja conta dá ${m.T}.`), grid, fb));
  draw();
}

// ---------- Missões das histórias ----------
function historias(root, j) {
  const done = new Set(getState().rewards.storiesDone);
  root.append(topBar(`${j.emoji} ${j.nome}`, '#/jogos'), titoSays('Escolhe uma história. Lê-a com atenção e cumpre todas as missões!'),
    [1, 2, 3].map(n => [h('h2', { class: 'section-title' }, `Nível ${n}`),
      h('div', { class: 'topic-list' }, TEXTOS.filter(t => t.nivel === n).map(t => h('button', { type: 'button', class: 'topic-card', onclick: () => play(t) },
        h('span', { class: 'tc-emoji' }, t.emoji), h('span', { class: 'tc-body' }, h('b', {}, t.titulo), h('small', {}, done.has(t.id) ? '✅ Missão cumprida' : `${t.perguntas.length + 2} missões`)), h('span', { class: 'tc-go' }, '➜'))))]));
  function play(t) {
    clear(root);
    const n = t.perguntas.length;
    const slots = Array.from({ length: n + 2 }, (_, k) => ({ topic: 'pt.leitura', opts: { textId: t.id, qIndex: k } }));
    runSession(root, { title: `${t.emoji} ${t.titulo}`, theme: 'game', slots,
      onFinish: () => { const s = getState(); if (!s.rewards.storiesDone.includes(t.id)) s.rewards.storiesDone.push(t.id); checkMedals(); save(true); clear(root); historias(root, j); },
      onExit: () => { clear(root); historias(root, j); }, finishTitle: 'Missão cumprida! 📖', finishLabel: 'Escolher outra história' });
  }
}
