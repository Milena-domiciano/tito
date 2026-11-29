// Laboratório de experiências virtuais (método científico simples em 6 passos).
import { h, clear } from '../ui/dom.js';
import { topBar } from './home.js';
import { EXPERIENCIAS } from '../content/em/laboratorio.js';
import { getState, save } from '../core/store.js';
import { titoSays } from '../ui/mascot.js';
import { renderExercise, speakBtn } from '../ui/renderers.js';
import { sfx, speak } from '../core/audio.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { recordAttempt } from '../core/adaptive.js';
import { shuffle, makeRng } from '../gen/util.js';
import { burst } from '../ui/player.js';

const ESTATUTO = { AE: ['ae', 'Matéria do 2.º ano'], revisao: ['rev', 'Revisão do 1.º ano'], enriquecimento: ['ext', 'Enriquecimento'] };

export function labScreen(root, id) {
  if (id) return experiencia(root, EXPERIENCIAS.find(x => x.id === id));
  const done = new Set(getState().rewards.labDone || []);
  root.append(topBar('🔬 Laboratório'),
    titoSays('Bem-vindo ao laboratório! Aqui fazes perguntas, prevês o que vai acontecer e experimentas — como os cientistas.'),
    h('div', { class: 'games-grid' }, EXPERIENCIAS.map(x => h('a', { class: 'game-card em lab', href: `#/laboratorio/${x.id}` },
      h('span', { class: 'g-emoji' }, x.emoji), h('b', {}, x.titulo),
      h('span', { class: 'tag ' + ESTATUTO[x.estatuto][0] }, ESTATUTO[x.estatuto][1]),
      done.has(x.id) ? h('small', {}, '✅ Já fizeste') : ''))),
    h('p', { class: 'muted small center' }, '🟢 Matéria do 2.º ano · 🔵 Revisão do 1.º ano · 🟣 Enriquecimento (vai além do currículo)'));
}

function experiencia(root, x) {
  if (!x) { location.hash = '#/laboratorio'; return; }
  const s = getState();
  let passo = 0, hipotese = null;
  const PASSOS = ['❓ Pergunta', '🤔 Previsão', '🧪 Experiência', '👀 Resultado', '💡 Explicação', '🎯 Desafio'];
  const steps = h('ol', { class: 'lab-steps' });
  const body = h('section', { class: 'ex-card em lab-body' });
  const drawSteps = () => { clear(steps); PASSOS.forEach((p, i) => steps.append(h('li', { class: i < passo ? 'done' : i === passo ? 'on' : '' }, p))); };
  const go = (n) => { passo = n; drawSteps(); clear(body); [p0, p1, p2, p3, p4, p5][n](); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const nextBtn = (label, n) => h('button', { class: 'btn primary big', type: 'button', onclick: () => go(n) }, label);

  function p0() {
    body.append(h('div', { class: 'lab-emoji' }, x.emoji), h('h2', { class: 'center' }, x.pergunta), h('div', { class: 'row center' }, speakBtn(x.pergunta, '🔊 Ouvir')),
      titoSays('Os cientistas começam sempre com uma pergunta. Depois fazem uma previsão (hipótese) e só então experimentam!'),
      h('div', { class: 'row center' }, nextBtn('Fazer a minha previsão ➜', 1)));
    speak(x.pergunta, { auto: true });
  }
  function p1() {
    const hp = x.hipotese;
    body.append(h('p', { class: 'prompt' }, '🤔 ' + hp.texto));
    if (hp.tipo === 'escolha') {
      body.append(h('div', { class: 'choices' }, hp.opcoes.map((o, i) => h('button', { type: 'button', class: 'choice', onclick: () => { hipotese = i; sfx('tap'); go(2); } }, o))),
        h('p', { class: 'muted small center' }, 'Não há respostas erradas numa previsão. Vamos ver o que acontece!'));
    } else {
      const objs = x.sim.objetos;
      const w = renderExercise({ type: 'sort', categories: hp.categorias, items: objs.map(o => ({ text: `${o.emoji} ${o.nome}`, cat: o.res })) }, { submit() {}, check() {} });
      body.append(w.el, h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: () => {
        if (w.isEmpty()) { sfx('retry'); return; }
        hipotese = w.getResponse(); sfx('tap'); go(2);
      } }, 'Esta é a minha previsão ➜')));
    }
  }
  function p2() {
    const sim = x.sim;
    if (sim.kind === 'testar') return simTestar(sim);
    if (sim.kind === 'slider') return simSlider(sim);
    if (sim.kind === 'sequencia') return simSequencia(sim);
    if (sim.kind === 'escolhas') return simEscolhas(sim);
  }
  function simTestar(sim) {
    const tank = h('div', { class: 'tank' }, h('div', { class: 'water' }), h('div', { class: 'tank-items' }));
    const log = h('ul', { class: 'lab-log' });
    let testados = 0;
    const objs = h('div', { class: 'coin-pick' }, sim.objetos.map(o => {
      const b = h('button', { type: 'button', class: 'lab-obj', 'aria-label': `${sim.acao}: ${o.nome}`, onclick: () => {
        b.disabled = true; testados++; sfx('tap');
        const it = h('span', { class: 'tank-item ' + (o.res === 0 ? 'float' : 'sink') }, o.emoji);
        tank.querySelector('.tank-items').append(it);
        log.append(h('li', {}, h('b', {}, `${o.emoji} ${o.nome}: ${sim.categorias[o.res]}. `), o.txt));
        speak(`${o.nome}: ${sim.categorias[o.res]}.`, { auto: true });
        if (testados === sim.objetos.length) body.append(h('div', { class: 'row center' }, nextBtn('Ver o resultado ➜', 3)));
      } }, h('span', { class: 'em-big' }, o.emoji), h('small', {}, o.nome));
      return b;
    }));
    body.append(h('p', { class: 'prompt' }, `🧪 Toca em cada objeto para o testar (${sim.acao.toLowerCase()}).`), tank, objs, log);
  }
  function simSlider(sim) {
    let v = sim.inicio;
    const val = h('div', { class: 'lab-val' });
    const stage = h('div', { class: 'lab-stage' });
    const txt = h('p', { class: 'lead center' });
    const range = h('input', { type: 'range', min: sim.min, max: sim.max, step: sim.passo, value: v, 'aria-label': sim.variavel, class: 'lab-range' });
    let fim = false;
    const draw = () => {
      val.textContent = `${sim.variavel}: ${v}${sim.unidade}`;
      const est = sim.estados.find(e => v <= e.ate) || sim.estados[sim.estados.length - 1];
      clear(stage);
      if (sim.duplo) {
        const [a, b] = est.emoji.split('|');
        stage.append(h('div', { class: 'duo' }, h('div', {}, h('div', { class: 'em-huge' }, a), h('small', {}, sim.duplo[0])), h('div', {}, h('div', { class: 'em-huge' }, b), h('small', {}, sim.duplo[1]))));
      } else stage.append(h('div', { class: 'em-huge' }, est.emoji));
      txt.textContent = est.txt;
      const chegou = sim.descer ? v <= sim.min : v >= sim.max;
      if (chegou && !fim) { fim = true; body.append(h('div', { class: 'row center' }, nextBtn('Ver o resultado ➜', 3))); speak(est.txt, { auto: true }); }
    };
    range.addEventListener('input', () => { v = Number(range.value); draw(); });
    const btn = h('button', { class: 'btn big', type: 'button', onclick: () => {
      v = Math.max(sim.min, Math.min(sim.max, v + (sim.descer ? -sim.passo : sim.passo))); range.value = v; sfx('tap'); draw();
    } }, sim.botao);
    body.append(h('p', { class: 'prompt' }, '🧪 Usa o botão (ou a barra) e observa o que acontece.'), stage, val, range, h('div', { class: 'row center' }, btn), txt);
    draw();
  }
  function simSequencia(sim) {
    let k = 0;
    const stage = h('div', { class: 'lab-stage' }); const txt = h('p', { class: 'lead center' });
    const dots = h('div', { class: 'row center gap' });
    const btn = h('button', { class: 'btn primary big', type: 'button', onclick: () => { k++; sfx('tap'); draw(); } }, sim.botao);
    const draw = () => {
      const p = sim.passos[k];
      clear(stage).append(h('div', { class: 'em-huge anim-in' }, p.emoji)); txt.textContent = p.txt; speak(p.txt, { auto: true });
      clear(dots); sim.passos.forEach((_, i) => dots.append(h('span', { class: 'dot' + (i <= k ? ' on' : '') })));
      if (k === sim.passos.length - 1) btn.replaceWith(nextBtn('Ver o resultado ➜', 3));
    };
    body.append(h('p', { class: 'prompt' }, '🧪 Acompanha a gota de água, passo a passo.'), stage, txt, dots, h('div', { class: 'row center' }, btn));
    draw();
  }
  function simEscolhas(sim) {
    let k = 0, total = 0, pior = 0;
    const meter = h('div', { class: 'lab-val' });
    const area = h('div', {});
    const draw = () => {
      meter.textContent = `💧 Água gasta: ${total} ${sim.unidade}`;
      clear(area);
      if (k >= sim.escolhas.length) {
        area.append(h('p', { class: 'lead center' }, `Com as tuas escolhas gastaste ${total} litros. Com os piores hábitos seriam ${pior} litros!`),
          h('div', { class: 'row center' }, nextBtn('Ver o resultado ➜', 3)));
        return;
      }
      const c = sim.escolhas[k];
      const rng = makeRng(k + 7);
      area.append(h('p', { class: 'prompt' }, `${k + 1}. ${c.pergunta}`),
        h('div', { class: 'choices' }, shuffle(rng, ['a', 'b']).map(key => h('button', { type: 'button', class: 'choice', onclick: () => {
          total += c[key].l; pior += Math.max(c.a.l, c.b.l); sfx(c[key].l <= Math.min(c.a.l, c.b.l) ? 'ok' : 'retry'); k++; draw();
        } }, `${c[key].txt} (${c[key].l} L)`))));
    };
    body.append(h('p', { class: 'prompt' }, `🧪 ${sim.titulo}: escolhe como fazer cada tarefa.`), meter, area);
    draw();
  }
  function p3() {
    let comp = '';
    const hp = x.hipotese;
    if (hp.tipo === 'escolha') comp = hipotese === 0 ? 'A tua previsão estava certa! 🎉' : 'A tua previsão era diferente do resultado — e é assim que os cientistas aprendem!';
    else if (Array.isArray(hipotese)) {
      const certos = x.sim.objetos.filter((o, i) => hipotese[i] === o.res).length;
      comp = `Acertaste ${certos} de ${x.sim.objetos.length} previsões. ${certos === x.sim.objetos.length ? 'Fantástico! 🎉' : 'Os cientistas também se enganam — e aprendem com isso!'}`;
    }
    body.append(h('h2', {}, '👀 Resultado'), h('p', { class: 'lead' }, x.resultado), titoSays(comp, { mood: 'festa' }), speakBtn(x.resultado, '🔊 Ouvir'),
      h('div', { class: 'row center' }, nextBtn('Porque é que acontece? ➜', 4)));
  }
  function p4() {
    body.append(h('h2', {}, '💡 Explicação'), h('p', { class: 'lead' }, x.explicacao), speakBtn(x.explicacao, '🔊 Ouvir'),
      h('div', { class: 'row center' }, nextBtn('Desafio final ➜', 5)));
    speak(x.explicacao, { auto: true });
  }
  function p5() {
    const c = x.consolidacao;
    const rng = makeRng(x.id.length * 31);
    const order = shuffle(rng, c.opcoes.map((_, i) => i));
    let tries = 0;
    const fb = h('div', { class: 'feedback' });
    const choices = h('div', { class: 'choices' }, order.map(i => h('button', { type: 'button', class: 'choice', onclick: (ev) => {
      if (i !== c.correta) { tries++; sfx('retry'); ev.target.classList.add('tried'); ev.target.disabled = true; clear(fb).append(titoSays('Quase! Lembra-te da explicação.', { mood: 'pensar' })); return; }
      sfx('win'); choices.querySelectorAll('button').forEach(b => (b.disabled = true)); ev.target.classList.add('correct');
      const first = !(s.rewards.labDone || []).includes(x.id);
      if (first) { s.rewards.labDone = [...(s.rewards.labDone || []), x.id]; addStars(5); }
      recordAttempt(x.tema, tries === 0, 'lab:' + x.id);
      const novas = checkMedals(); save(true);
      clear(fb).append(titoSays(`${c.explicacao} ${first ? '<span class="earned">+5 ⭐</span>' : ''}`, { mood: 'festa' }), novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)),
        emCasa(), h('div', { class: 'row center gap' }, h('a', { class: 'btn primary big', href: '#/laboratorio' }, 'Outra experiência')));
      burst(body, 20);
    } }, c.opcoes[i])));
    body.append(h('p', { class: 'prompt' }, '🎯 ' + c.pergunta), choices, fb);
  }
  function emCasa() {
    const e = x.emCasa;
    return h('div', { class: 'card home-exp' }, h('h3', {}, '🏠 Experimenta em casa'), h('p', {}, e.texto),
      h('p', { class: e.adulto ? 'warn' : 'muted' }, (e.adulto ? '👩‍🏫 Precisa da supervisão de um adulto. ' : '✅ ') + e.nota));
  }
  root.append(h('header', { class: 'topbar' }, h('a', { class: 'icon-btn', href: '#/laboratorio', 'aria-label': 'Voltar' }, '←'), h('h1', {}, `${x.emoji} ${x.titulo}`)),
    h('p', { class: 'center' }, h('span', { class: 'tag ' + ESTATUTO[x.estatuto][0] }, ESTATUTO[x.estatuto][1]), ' ', h('small', { class: 'muted' }, x.ref)),
    steps, body);
  go(0);
}
