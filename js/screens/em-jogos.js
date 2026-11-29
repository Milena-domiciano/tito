// Jogos de Estudo do Meio — cada um com uma finalidade pedagógica explícita.
import { h, clear, svgEl } from '../ui/dom.js';
import { runSession, burst } from '../ui/player.js';
import { titoSays, titoSVG } from '../ui/mascot.js';
import { getState, save } from '../core/store.js';
import { recordAttempt, levelOf } from '../core/adaptive.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { sfx, speak } from '../core/audio.js';
import { makeRng, shuffle, sample, pick } from '../gen/util.js';
import { corpoSVG, ORGAOS, ptmapSVG, REGIOES } from '../ui/em-visuals.js';
import { BANCO, subtemasDe } from '../gen/estudomeio.js';
import { AMBIENTES } from '../content/em/explorar.js';
import { EXPERIENCIAS } from '../content/em/laboratorio.js';
import { speakBtn } from '../ui/renderers.js';

export const JOGOS_EM = [
  { id: 'em-corpo', nome: 'Detetive do Corpo Humano', emoji: '🫀', obj: 'Localizar os principais órgãos (coração, pulmões, estômago, rins) e associá-los às suas funções (AE N8).', disc: 'em' },
  { id: 'em-safari', nome: 'Safari dos Animais', emoji: '🦁', obj: 'Relacionar os animais com o habitat, o revestimento, a alimentação e a locomoção (AE N17, N18).', disc: 'em' },
  { id: 'em-planta', nome: 'A Minha Planta', emoji: '🌻', obj: 'Perceber de que precisam as plantas para crescer: água, luz, ar e solo.', disc: 'em' },
  { id: 'em-reciclagem', nome: 'Missão Reciclagem', emoji: '♻️', obj: 'Separar resíduos nos ecopontos certos, segundo as regras portuguesas, e reduzir o desperdício.', disc: 'em' },
  { id: 'em-cientista', nome: 'A Pequena Cientista', emoji: '🔬', obj: 'Prever, experimentar, observar e concluir (AE SNT28).', disc: 'em' },
  { id: 'em-viagem', nome: 'Viagem por Portugal', emoji: '🗺️', obj: 'Localizar regiões no mapa de Portugal e conhecer paisagens e tradições.', disc: 'em' },
  { id: 'em-seguranca', nome: 'Guarda de Segurança', emoji: '🦺', obj: 'Identificar comportamentos seguros e perigosos em casa, na escola e na rua (AE N12).', disc: 'em' },
  { id: 'em-profissoes', nome: 'A Cidade das Profissões', emoji: '🏙️', obj: 'Associar profissões a locais de trabalho, instrumentos e serviços à comunidade (AE S3).', disc: 'em' },
  { id: 'em-gota', nome: 'A Viagem de uma Gota de Água', emoji: '💧', obj: 'Acompanhar as fases do ciclo da água: evaporação, condensação, precipitação (AE N16).', disc: 'em' },
  { id: 'em-tempo', nome: 'O Detetive do Tempo', emoji: '🕵️', obj: 'Ordenar acontecimentos numa linha de tempo, reconhecer estações e ler calendários (AE S2, N15).', disc: 'em' },
];

const back = () => { if (sessionStorage.getItem('tito-mission-game')) { sessionStorage.removeItem('tito-mission-game'); location.hash = '#/resumo'; } else location.hash = '#/jogos/em'; };
const exitBtn = () => h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Sair', onclick: back }, '✕');
function fim(root, { title, text, stars, again, gameId }) {
  addStars(stars);
  const s = getState(); s.rewards.gamesPlayed[gameId] = (s.rewards.gamesPlayed[gameId] || 0) + 1;
  const novas = checkMedals(); save(true); sfx('win');
  clear(root).append(h('section', { class: 'ex-card summary em' },
    svgEl(`<div class="center">${titoSVG({ mood: 'festa', size: 120 })}</div>`),
    h('h2', {}, title), h('p', { class: 'lead', html: text }), h('p', { class: 'big-stars' }, `+${stars} ⭐`),
    novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)),
    sessionStorage.getItem('tito-mission-game') ? h('div', { class: 'row center' }, h('button', { class: 'btn primary big', type: 'button', onclick: back }, 'Ver o resumo da missão ➜'))
      : h('div', { class: 'row center gap' }, h('button', { class: 'btn big', type: 'button', onclick: again }, '🔁 Jogar outra vez'), h('a', { class: 'btn primary big', href: '#/jogos/em' }, 'Outros jogos'))));
  if (s.settings.animations) burst(root.querySelector('.summary'), 26);
}
const head = (j, extra = '') => h('div', { class: 'ex-head game' }, exitBtn(), h('b', {}, `${j.emoji} ${j.nome}`), extra);

/** Exercícios do banco filtrados (para jogos que usam o leitor de exercícios). */
function slotsDe(tema, n, filtro = () => true, rng = makeRng(Date.now())) {
  const pool = shuffle(rng, BANCO.filter(i => i.tema === tema && i.tipo !== 'escrita' && filtro(i)));
  return pool.slice(0, n).map(it => ({ topic: tema, opts: { sub: it.subtema, tipo: it.tipo } }));
}
const sessao = (root, j, slots, extra = {}) => runSession(root, { title: `${j.emoji} ${j.nome}`, theme: 'game em', slots,
  onFinish: () => { const s = getState(); s.rewards.gamesPlayed[j.id] = (s.rewards.gamesPlayed[j.id] || 0) + 1; checkMedals(); save(true); back(); },
  onExit: back, finishTitle: 'Jogo terminado! 🎉', finishLabel: 'Voltar aos jogos', ...extra });

export function playEmGame(root, j) {
  ({ 'em-corpo': corpo, 'em-safari': safari, 'em-planta': planta, 'em-reciclagem': reciclagem, 'em-cientista': cientista, 'em-viagem': viagem,
    'em-seguranca': seguranca, 'em-profissoes': profissoes, 'em-gota': gota, 'em-tempo': tempo })[j.id](root, j);
}

// ---------- 1. Detetive do Corpo Humano ----------
const FUNCOES = { coracao: 'Bombeia o sangue para todo o corpo', pulmoes: 'Servem para respirar', estomago: 'Ajuda a digerir os alimentos', rins: 'Filtram o sangue e fazem a urina', cerebro: 'Comanda o corpo e pensa', intestinos: 'Absorvem o que os alimentos têm de bom' };
function corpo(root, j) {
  const lvl = levelOf('em.corpo');
  const alvo = lvl === 1 ? ['coracao', 'pulmoes', 'estomago', 'rins'] : ['coracao', 'pulmoes', 'estomago', 'rins', 'cerebro', 'intestinos'];
  const colocados = new Set();
  let sel = null, erros = 0;
  const wrap = h('div', { class: 'scene body-game' });
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const labels = h('div', { class: 'tiles pool' });
  const draw = () => {
    clear(wrap).append(svgEl(`<div class="scene-bg">${corpoSVG({ mostrar: [...colocados] })}</div>`));
    for (const id of alvo) {
      if (colocados.has(id)) continue;
      const o = ORGAOS[id];
      wrap.append(h('button', { type: 'button', class: 'hotspot dot target dropzone', 'data-zone': id, style: { left: (o.x / 200 * 100) + '%', top: (o.y / 392 * 100) + '%' }, 'aria-label': 'Lugar de um órgão', onclick: () => colocar(id) }, '?'));
    }
    clear(labels);
    for (const id of shuffle(makeRng(7), alvo.filter(x => !colocados.has(x)))) {
      labels.append(h('button', { type: 'button', class: 'tile' + (sel === id ? ' sel' : ''), onclick: () => { sel = id; sfx('tap'); draw(); } }, ORGAOS[id].nome));
    }
  };
  function colocar(spot) {
    if (!sel) { clear(fb).append(titoSays('Primeiro escolhe um nome em baixo, depois toca no sítio certo.', { mood: 'pensar', size: 60 })); return; }
    if (spot === sel) {
      colocados.add(sel); sfx('ok'); recordAttempt('em.corpo', true, 'jogo:corpo:' + sel);
      clear(fb).append(titoSays(`Muito bem! ${ORGAOS[sel].nome}: ${FUNCOES[sel].toLowerCase()}.`, { mood: 'festa', size: 60 })); speak(`${ORGAOS[sel].nome}. ${FUNCOES[sel]}.`, { auto: true });
      sel = null; draw();
      if (colocados.size === alvo.length) setTimeout(fase2, 900);
    } else {
      erros++; sfx('retry'); recordAttempt('em.corpo', false, 'jogo:corpo:' + sel);
      clear(fb).append(titoSays(`Esse lugar não é o do ${ORGAOS[sel].nome.toLowerCase()}. Dica: ${dica(sel)}`, { mood: 'pensar', size: 60 }));
    }
  }
  const dica = (id) => ({ coracao: 'fica no peito, um pouco à esquerda.', pulmoes: 'são dois e ocupam quase todo o peito.', estomago: 'fica na barriga, debaixo das costelas, do lado esquerdo.', rins: 'são dois, um de cada lado, na parte de trás da barriga.', cerebro: 'fica dentro da cabeça.', intestinos: 'ficam na barriga, por baixo do estômago.' })[id];
  function fase2() {
    clear(root);
    const pares = alvo.slice(0, 4).map(id => [ORGAOS[id].nome, FUNCOES[id]]);
    runSession(root, { title: `${j.emoji} ${j.nome}`, theme: 'game em', allowSimilar: false, showSummary: false,
      slots: [{ topic: 'em.corpo', exercise: { type: 'match', topic: 'em.corpo', level: lvl, key: 'jogo:corpo:funcoes', uid: 'cf', prompt: 'Liga cada órgão à sua função.', pairs: pares,
        hint: 'Pensa no que cada órgão faz: bater, respirar, digerir, limpar o sangue.', explain: pares.map(p => `${p[0]}: ${p[1]}`).join('. ') + '.' } }],
      onExit: back, onFinish: (sum) => fim(root, { title: 'Caso resolvido, detetive! 🔎', text: `Colocaste ${alvo.length} órgãos no sítio certo${erros ? ` (com ${erros} tentativas extra)` : ' sem enganos'}!`, stars: sum.results[0]?.ok ? 8 : 6, again: () => corpo(clear(root), j), gameId: j.id }) });
  }
  root.append(head(j), h('section', { class: 'ex-card em' }, h('p', { class: 'prompt' }, 'Escolhe o nome de um órgão e toca no sítio onde ele fica no corpo.'), wrap, labels, fb));
  draw();
}

// ---------- 2. Safari dos Animais ----------
function safari(root, j) {
  const rng = makeRng(Date.now());
  const tipos = ['associar', 'classificar', 'imagem', 'tocar', 'escolha', 'situacao'];
  const slots = slotsDe('em.animais', 8, i => tipos.includes(i.tipo), rng);
  sessao(root, j, slots.length ? slots : [{ topic: 'em.animais' }]);
}

// ---------- 3. A Minha Planta ----------
const FASES = [['🫘', 'Semente'], ['🌱', 'Germinou!'], ['🌿', 'Plântula'], ['🪴', 'Planta jovem'], ['🌼', 'Deu flor!'], ['🍅', 'Deu fruto!']];
function planta(root, j) {
  let fase = 0, saude = 3, dia = 1, temTerra = null, erros = 0;
  const area = h('div', {});
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const draw = () => {
    clear(area);
    area.append(h('div', { class: 'plant-pot' }, h('div', { class: 'em-huge' }, saude <= 1 ? '🥀' : FASES[fase][0]), h('b', {}, FASES[fase][1]),
      h('div', { class: 'health' }, 'Saúde: ', '💚'.repeat(Math.max(0, saude)) + '🤍'.repeat(Math.max(0, 3 - saude)))),
      h('p', { class: 'muted center' }, temTerra === null ? 'Antes de começar…' : `Dia ${dia}`));
    if (temTerra === null) {
      area.append(h('p', { class: 'prompt' }, 'Onde vais semear a tua semente?'),
        h('div', { class: 'choices' }, h('button', { type: 'button', class: 'choice', onclick: () => escolherSolo(true) }, '🪴 Num vaso com terra'), h('button', { type: 'button', class: 'choice', onclick: () => escolherSolo(false) }, '🥣 Numa taça vazia')));
      return;
    }
    area.append(h('p', { class: 'prompt' }, '💧 Quanta água lhe dás hoje?'),
      h('div', { class: 'choices' }, [['Nenhuma', 0], ['Um pouco', 1], ['Encher o vaso até transbordar', 2]].map(([t, v]) => h('button', { type: 'button', class: 'choice', onclick: () => regar(v) }, t))));
  };
  let agua = null;
  function escolherSolo(t) {
    temTerra = t; sfx('tap');
    if (!t) { erros++; clear(fb).append(titoSays('Hum… as plantas precisam de solo (terra) para as raízes se agarrarem e tirarem os sais minerais. Vamos usar um vaso com terra!', { mood: 'pensar', size: 60 })); temTerra = true; }
    else clear(fb).append(titoSays('Boa escolha! O solo dá apoio às raízes e alimento à planta.', { mood: 'festa', size: 60 }));
    draw();
  }
  function regar(v) {
    agua = v; sfx('tap');
    clear(area).append(h('div', { class: 'plant-pot' }, h('div', { class: 'em-huge' }, FASES[fase][0])), h('p', { class: 'prompt' }, '☀️ Onde pões o vaso hoje?'),
      h('div', { class: 'choices' }, [['Ao pé da janela, com luz', 2], ['Dentro de um armário escuro', 0]].map(([t, l]) => h('button', { type: 'button', class: 'choice', onclick: () => luz(l) }, t))));
  }
  function luz(l) {
    let msg; const bom = agua === 1 && l === 2;
    if (bom) { fase = Math.min(FASES.length - 1, fase + 1); saude = Math.min(3, saude + 1); sfx('ok'); msg = pick(makeRng(Date.now()), ['Perfeito: água q.b. e muita luz! A planta cresceu.', 'Assim mesmo! Água e luz na medida certa.']); }
    else {
      erros++; saude--; sfx('retry');
      msg = agua === 0 ? 'Sem água a planta fica murcha: a raiz precisa de água.' : agua === 2 ? 'Água a mais encharca as raízes e elas podem apodrecer. Um pouco chega!' : 'No escuro a planta não consegue fazer o seu alimento: precisa de luz!';
    }
    recordAttempt('em.plantas', bom, 'jogo:planta:' + dia);
    dia++;
    clear(fb).append(titoSays(msg, { mood: bom ? 'festa' : 'pensar', size: 60 }));
    if (saude <= 0) { saude = 2; clear(fb).append(titoSays(msg + ' A planta ficou fraquinha, mas vamos cuidar melhor dela!', { mood: 'calmo', size: 60 })); }
    if (fase === FASES.length - 1) return fim(root, { title: 'A tua planta deu fruto! 🍅', text: `Em ${dia - 1} dias percebeste que as plantas precisam de <b>solo</b>, <b>água na medida certa</b> e <b>luz</b>.`, stars: erros ? 6 : 9, again: () => planta(clear(root), j), gameId: j.id });
    draw();
  }
  root.append(head(j), h('section', { class: 'ex-card em' }, h('p', { class: 'prompt' }, 'Cuida da tua planta todos os dias até ela dar fruto!'), area, fb));
  draw();
}

// ---------- 4. Missão Reciclagem (regras portuguesas) ----------
const ECOPONTOS = [
  { id: 'amarelo', nome: 'Amarelo', sub: 'plástico e metal', cor: '#f5c518' },
  { id: 'azul', nome: 'Azul', sub: 'papel e cartão', cor: '#2f7fd8' },
  { id: 'verde', nome: 'Verde', sub: 'vidro', cor: '#3aa55c' },
  { id: 'pilhao', nome: 'Pilhão', sub: 'pilhas', cor: '#d9453b' },
  { id: 'lixo', nome: 'Indiferenciado', sub: 'lixo comum', cor: '#6b6b6b' },
];
const RESIDUOS = [
  ['🧴', 'Garrafa de plástico', 'amarelo', 'As embalagens de plástico vão para o amarelo.'],
  ['🥫', 'Lata de conserva', 'amarelo', 'As embalagens de metal vão para o amarelo.'],
  ['🧃', 'Pacote de sumo', 'amarelo', 'Os pacotes de bebida (cartão para bebidas) vão para o amarelo!'],
  ['🥛', 'Pacote de leite', 'amarelo', 'Os pacotes de leite vão para o amarelo.'],
  ['🛍️', 'Saco de plástico', 'amarelo', 'Os sacos de plástico vão para o amarelo.'],
  ['📰', 'Jornal', 'azul', 'O papel vai para o azul.'],
  ['📦', 'Caixa de cartão', 'azul', 'O cartão (espalmado!) vai para o azul.'],
  ['✉️', 'Envelope', 'azul', 'O papel vai para o azul.'],
  ['🍾', 'Garrafa de vidro', 'verde', 'As garrafas de vidro vão para o verde (vidrão).'],
  ['🫙', 'Frasco de compota', 'verde', 'Os frascos de vidro vão para o verde.'],
  ['🔋', 'Pilha', 'pilhao', 'As pilhas têm substâncias perigosas: vão para o pilhão.'],
  ['🪞', 'Espelho partido', 'lixo', 'Os espelhos NÃO vão para o vidrão: vão para o lixo comum (ou ecocentro).'],
  ['🍽️', 'Prato de louça partido', 'lixo', 'A louça não é vidro de embalagem: vai para o lixo comum.'],
  ['🧻', 'Guardanapo sujo', 'lixo', 'Papel sujo de comida não se recicla: vai para o lixo comum.'],
  ['🍕', 'Caixa de piza com gordura', 'lixo', 'Cartão muito sujo de gordura não se recicla no azul.'],
];
function reciclagem(root, j) {
  const rng = makeRng(Date.now());
  const itens = sample(rng, RESIDUOS, 10);
  let k = 0, certos = 0, sel = null;
  const area = h('div', {}); const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const prog = h('span', { class: 'pill' });
  const draw = () => {
    prog.textContent = `${k}/${itens.length}`;
    clear(area);
    if (k >= itens.length) return final();
    const [e, n] = itens[k];
    area.append(h('div', { class: 'waste' }, h('div', { class: 'em-huge' }, e), h('b', {}, n), speakBtn(n, '🔊')),
      h('p', { class: 'help' }, 'Em que ecoponto vai? Toca no contentor certo.'),
      h('div', { class: 'bins-eco' }, ECOPONTOS.map(b => h('button', { type: 'button', class: 'eco', style: { '--c': b.cor }, onclick: () => deitar(b.id) }, h('span', { class: 'eco-lid' }), h('b', {}, b.nome), h('small', {}, b.sub)))));
  };
  let tentativa = 0;
  function deitar(bin) {
    const [, n, certo, expl] = itens[k];
    if (bin === certo) {
      sfx('ok'); if (!tentativa) certos++; recordAttempt('em.ambiente', !tentativa, 'jogo:recicla:' + n);
      clear(fb).append(titoSays(`Isso! ${expl}`, { mood: 'festa', size: 56 })); k++; tentativa = 0; draw();
    } else {
      sfx('retry'); tentativa++;
      clear(fb).append(titoSays(tentativa > 1 ? `Vai para o ${ECOPONTOS.find(b => b.id === certo).nome}. ${expl}` : 'Hum, esse não é o contentor certo. Pensa no material!', { mood: 'pensar', size: 56 }));
    }
  }
  function final() {
    clear(area).append(h('p', { class: 'prompt' }, '🌍 Última pergunta: qual destes gestos REDUZ o lixo?'),
      h('div', { class: 'choices' }, shuffle(rng, [['Levar a garrafa de água reutilizável para a escola', true], ['Usar um copo de plástico novo de cada vez', false], ['Embrulhar cada bolacha num papel', false]]).map(([t, ok]) => h('button', { type: 'button', class: 'choice', onclick: (ev) => {
        if (!ok) { sfx('retry'); ev.target.classList.add('tried'); ev.target.disabled = true; return; }
        sfx('win');
        fim(root, { title: 'Missão Reciclagem cumprida! ♻️', text: `Separaste <b>${certos} de ${itens.length}</b> resíduos à primeira. E lembra-te: o melhor lixo é o que não se produz — <b>reduzir</b> e <b>reutilizar</b> vêm antes de reciclar!`, stars: 4 + certos, again: () => reciclagem(clear(root), j), gameId: j.id });
      } }, t))));
  }
  root.append(head(j, prog), h('section', { class: 'ex-card em' }, area, fb));
  draw();
}

// ---------- 5. A Pequena Cientista ----------
function cientista() {
  const feitos = new Set(getState().rewards.labDone || []);
  const novas = EXPERIENCIAS.filter(x => !feitos.has(x.id));
  const x = (novas.length ? novas : EXPERIENCIAS)[Math.floor(Math.random() * (novas.length || EXPERIENCIAS.length))];
  const s = getState(); s.rewards.gamesPlayed['em-cientista'] = (s.rewards.gamesPlayed['em-cientista'] || 0) + 1; save();
  location.hash = '#/laboratorio/' + x.id;
}

// ---------- 6. Viagem por Portugal ----------
function viagem(root, j) {
  const amb = AMBIENTES.find(a => a.id === 'portugal');
  const regs = shuffle(makeRng(Date.now()), ['norte', 'centro', 'lisboa', 'alentejo', 'algarve', 'acores', 'madeira']);
  let k = 0, certos = 0, tent = 0;
  const map = h('div', { class: 'scene map-game' });
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const pergunta = h('p', { class: 'prompt' });
  const draw = (destaque = null) => {
    clear(map).append(svgEl(`<div class="scene-bg">${ptmapSVG({ destaque })}</div>`));
    for (const r of ['norte', 'centro', 'lisboa', 'alentejo', 'algarve', 'acores', 'madeira']) {
      const p = REGIOES[r];
      map.append(h('button', { type: 'button', class: 'hotspot dot', style: { left: (p.x / 300 * 100) + '%', top: (p.y / 280 * 100) + '%' }, 'aria-label': 'Região', onclick: () => escolher(r) }, '📍'));
    }
    pergunta.textContent = k < regs.length ? `Encontra no mapa: ${REGIOES[regs[k]].nome}!` : '';
  };
  function escolher(r) {
    const alvo = regs[k];
    if (r === alvo) {
      sfx('ok'); if (!tent) certos++; recordAttempt('em.portugal', !tent, 'jogo:viagem:' + alvo); tent = 0;
      const it = amb?.itens.find(i => i.regiao === alvo);
      draw(alvo);
      clear(fb).append(titoSays(`Chegaste ${alvo === 'acores' ? 'aos Açores' : alvo === 'algarve' || alvo === 'alentejo' || alvo === 'norte' || alvo === 'centro' ? 'ao ' + REGIOES[alvo].nome : 'a ' + REGIOES[alvo].nome}! ${it ? it.info : ''}`, { mood: 'festa', size: 56 }),
        h('button', { class: 'btn primary big', type: 'button', onclick: () => { k++; clear(fb); if (k >= regs.length) return fim(root, { title: 'Volta a Portugal completa! 🗺️', text: `Encontraste <b>${certos} de ${regs.length}</b> regiões à primeira.`, stars: 3 + certos, again: () => viagem(clear(root), j), gameId: j.id }); draw(); } }, 'Próxima viagem ➜'));
      if (it) speak(it.info, { auto: true });
    } else {
      sfx('retry'); tent++;
      const dicas = { norte: 'fica lá em cima, no norte de Portugal continental.', centro: 'fica no meio de Portugal continental.', lisboa: 'fica no litoral, junto ao rio Tejo.', alentejo: 'é a região grande no sul, por cima do Algarve.', algarve: 'é a região mais a sul do continente.', acores: 'são as ilhas mais longe, a oeste, no meio do oceano.', madeira: 'são as ilhas a sudoeste, mais perto de África.' };
      clear(fb).append(titoSays(`Esse sítio não é ${REGIOES[alvo].nome}. Pista: ${dicas[alvo]}`, { mood: 'pensar', size: 56 }));
    }
  }
  root.append(head(j), h('section', { class: 'ex-card em' }, pergunta, map, fb));
  draw();
}

// ---------- 7. Guarda de Segurança ----------
function seguranca(root, j) {
  const rng = makeRng(Date.now());
  const slots = [...slotsDe('em.saude', 6, i => ['situacao', 'classificar'].includes(i.tipo), rng), ...slotsDe('em.materiais', 2, i => /digital|ecrã|internet|seguran/i.test(i.subtema + i.objetivo), rng)];
  sessao(root, j, shuffle(rng, slots).length ? shuffle(rng, slots) : [{ topic: 'em.saude' }]);
}

// ---------- 8. A Cidade das Profissões ----------
const PROF = [
  ['👩‍⚕️ Médica', 'Centro de saúde', '🩺 Estetoscópio', 'Trata da nossa saúde'],
  ['🧑‍🚒 Bombeiro', 'Quartel dos bombeiros', '🧯 Mangueira e extintor', 'Apaga incêndios e socorre pessoas'],
  ['👨‍🏫 Professor', 'Escola', '📚 Livros e quadro', 'Ensina as crianças'],
  ['👩‍🌾 Agricultora', 'Campo', '🚜 Trator', 'Cultiva os alimentos'],
  ['👮 Polícia', 'Esquadra', '🚓 Carro-patrulha', 'Garante a segurança'],
  ['👨‍🍳 Cozinheiro', 'Restaurante', '🍳 Panelas', 'Prepara as refeições'],
  ['🧑‍🔧 Mecânica', 'Oficina', '🔧 Chave inglesa', 'Repara carros'],
  ['📮 Carteiro', 'Correios', '✉️ Cartas', 'Entrega o correio'],
  ['👩‍💼 Bibliotecária', 'Biblioteca', '📖 Livros', 'Ajuda a encontrar livros'],
  ['🧑‍⚕️ Enfermeiro', 'Hospital', '💉 Seringa', 'Cuida dos doentes e dá vacinas'],
];
function profissoes(root, j) {
  const rng = makeRng(Date.now());
  const mk = (idx, col, prompt, key) => { const ps = sample(rng, PROF, 4); return { topic: 'em.familia', exercise: { type: 'match', topic: 'em.familia', level: 1, key: 'jogo:prof:' + key + ps.map(p => p[0]).join(), uid: key + idx, prompt, pairs: ps.map(p => [p[0], p[col]]),
    hint: 'Pensa onde cada pessoa trabalha e o que usa.', explain: ps.map(p => `${p[0]}: ${p[col]}`).join('; ') + '.' } }; };
  const slots = [mk(0, 1, 'Liga cada profissão ao seu local de trabalho.', 'local'), mk(1, 2, 'Liga cada profissão ao seu instrumento de trabalho.', 'instr'), mk(2, 3, 'Liga cada profissão ao serviço que presta à comunidade.', 'serv'), mk(3, 1, 'Mais uma volta pela cidade: onde trabalham?', 'local2')];
  sessao(root, j, slots, { allowSimilar: false });
}

// ---------- 9. A Viagem de uma Gota de Água ----------
const CICLO = [
  { de: 'mar', para: 'ceu', fase: 'Evaporação', emoji: '☀️💨', txt: 'O Sol aqueceu o mar e eu evaporei: fiquei vapor de água e subi no ar!' },
  { de: 'ceu', para: 'nuvem', fase: 'Condensação', emoji: '☁️', txt: 'Lá em cima está frio: condensei numa gotinha e juntei-me a outras numa nuvem.' },
  { de: 'nuvem', para: 'montanha', fase: 'Precipitação', emoji: '🌧️', txt: 'A nuvem ficou pesada e eu caí como chuva sobre a montanha!' },
  { de: 'montanha', para: 'rio', fase: 'Escorrência', emoji: '🏞️', txt: 'Escorri pela montanha e entrei num rio.' },
  { de: 'rio', para: 'mar', fase: 'Volta ao mar', emoji: '🌊', txt: 'O rio levou-me até ao mar. E a viagem recomeça!' },
];
const LUGAR = { mar: { x: 20, y: 82, e: '🌊' }, ceu: { x: 30, y: 30, e: '💨' }, nuvem: { x: 58, y: 16, e: '☁️' }, montanha: { x: 82, y: 50, e: '⛰️' }, rio: { x: 60, y: 76, e: '🏞️' } };
function gota(root, j) {
  let k = 0, certos = 0, tent = 0;
  const scene = h('div', { class: 'scene scene-ceu cycle' });
  const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
  const opts = h('div', { class: 'choices' });
  const drop = h('span', { class: 'drop' }, '💧');
  const draw = () => {
    clear(scene);
    scene.append(h('span', { class: 'sun' }, '☀️'));
    for (const [id, l] of Object.entries(LUGAR)) scene.append(h('span', { class: 'place', style: { left: l.x + '%', top: l.y + '%' } }, l.e));
    const at = LUGAR[k < CICLO.length ? CICLO[k].de : 'mar'];
    drop.style.left = at.x + '%'; drop.style.top = (at.y - 10) + '%';
    scene.append(drop);
    clear(opts);
    if (k >= CICLO.length) return;
    for (const f of shuffle(makeRng(k + 3), CICLO.map(c => c.fase))) opts.append(h('button', { type: 'button', class: 'choice', onclick: (ev) => responder(f, ev.target) }, f));
  };
  function responder(f, btn) {
    const c = CICLO[k];
    if (f !== c.fase) { tent++; sfx('retry'); btn.classList.add('tried'); btn.disabled = true; clear(fb).append(titoSays(`Ainda não. Estou ${({ mar: 'no mar e o Sol está a aquecer-me', ceu: 'no ar, em vapor, e está muito frio', nuvem: 'numa nuvem muito pesada', montanha: 'na montanha, depois da chuva', rio: 'num rio que corre' })[c.de]}… o que acontece a seguir?`, { mood: 'pensar', size: 56 })); return; }
    sfx('ok'); if (!tent) certos++; recordAttempt('em.natureza', !tent, 'jogo:gota:' + c.fase); tent = 0;
    const to = LUGAR[c.para];
    drop.style.left = to.x + '%'; drop.style.top = (to.y - 10) + '%';
    clear(fb).append(titoSays(`${c.emoji} <b>${c.fase}!</b> ${c.txt}`, { mood: 'festa', size: 56 })); speak(`${c.fase}. ${c.txt}`, { auto: true });
    k++;
    setTimeout(() => { if (k >= CICLO.length) fim(root, { title: 'A gota voltou ao mar! 💧', text: `Acompanhaste o ciclo da água e acertaste <b>${certos} de ${CICLO.length}</b> fases à primeira: evaporação → condensação → precipitação → a água volta ao mar.`, stars: 3 + certos, again: () => gota(clear(root), j), gameId: j.id }); else draw(); }, 1400);
  }
  root.append(head(j), h('section', { class: 'ex-card em' }, h('p', { class: 'prompt' }, 'Sou a Gota Gui 💧. O que me acontece a seguir? Escolhe a fase certa do ciclo da água.'), scene, opts, fb));
  draw();
}

// ---------- 10. O Detetive do Tempo ----------
function tempo(root, j) {
  const rng = makeRng(Date.now());
  const estacoes = subtemasDe('em.natureza').filter(s => /esta[çc]/i.test(s));
  const slots = [
    ...slotsDe('em.tempo', 4, i => i.tipo === 'ordenar', rng),
    ...slotsDe('em.tempo', 2, i => i.tipo !== 'ordenar' && (i.visual?.kind === 'calendar' || /calend|semana|mês|meses/i.test(i.subtema + i.enunciado)), rng),
    ...slotsDe('em.natureza', 2, i => estacoes.includes(i.subtema), rng),
  ];
  sessao(root, j, slots.length ? shuffle(rng, slots) : [{ topic: 'em.tempo' }]);
}
