// Gamificação saudável: estrelas por esforço e acerto, medalhas por marcos de aprendizagem,
// desbloqueios de personalização e amigos. Sem penalizações, sem «séries» que se perdem.
import { getState } from './store.js';
import { TOPICOS } from '../content/curriculo.js';
import { status } from './adaptive.js';

export const CORES = [
  { id: 'azul', nome: 'Azul-céu', body: '#5b9bd5', belly: '#dbe9f7', stars: 0 },
  { id: 'verde', nome: 'Verde-folha', body: '#5cb85c', belly: '#dff2df', stars: 15 },
  { id: 'roxo', nome: 'Roxo-ameixa', body: '#8e6cc4', belly: '#ebe2f7', stars: 40 },
  { id: 'laranja', nome: 'Laranja-sol', body: '#f0a04b', belly: '#fcebd7', stars: 80 },
  { id: 'rosa', nome: 'Rosa-chiclete', body: '#e87ca8', belly: '#fbe1ec', stars: 130 },
  { id: 'dourado', nome: 'Dourado', body: '#d4a72c', belly: '#f8eecb', stars: 300 },
  { id: 'turquesa', nome: 'Turquesa', body: '#3fb7b0', belly: '#d8f3f1', stars: 0, oculta: true },
];
export const ACESSORIOS = [
  { id: 'laco', nome: 'Laço', emoji: '🎀', stars: 10 },
  { id: 'oculos', nome: 'Óculos', emoji: '👓', stars: 25 },
  { id: 'festa', nome: 'Chapéu de festa', emoji: '🥳', stars: 50 },
  { id: 'cachecol', nome: 'Cachecol', emoji: '🧣', stars: 75 },
  { id: 'auscultadores', nome: 'Auscultadores', emoji: '🎧', stars: 100 },
  { id: 'bone', nome: 'Boné', emoji: '🧢', stars: 160 },
  { id: 'coroa', nome: 'Coroa', emoji: '👑', stars: 220 },
  { id: 'capelo', nome: 'Capelo de sábio', emoji: '🎓', stars: 400 },
  { id: 'oculos_sol', nome: 'Óculos de sol', emoji: '🕶️', stars: 35 },
  { id: 'flor', nome: 'Flor', emoji: '🌸', stars: 60 },
  { id: 'papillon', nome: 'Laço ao pescoço', emoji: '🎗️', stars: 90 },
  { id: 'gorro', nome: 'Gorro de inverno', emoji: '🧶', stars: 130 },
  { id: 'medalha', nome: 'Medalha de ouro', emoji: '🥇', stars: 190 },
  { id: 'cozinheiro', nome: 'Chapéu de cozinheiro', emoji: '👨‍🍳', stars: 260 },
  { id: 'pirata', nome: 'Chapéu de pirata', emoji: '🏴‍☠️', stars: 330 },
  { id: 'tiara', nome: 'Tiara de estrelas', emoji: '✨', stars: 500 },
  // Desbloqueados por conquistas (não por estrelas)
  { id: 'lupa', nome: 'Lupa de explorador', emoji: '🔍', medalha: 'explorador', comoGanhar: 'Ganha-se com a medalha «Explorador do mundo»' },
  { id: 'protecao', nome: 'Óculos de cientista', emoji: '🥽', medalha: 'cientista', comoGanhar: 'Ganha-se com a medalha «Pequeno cientista»' },
].sort((a, b) => (a.stars ?? 9999) - (b.stars ?? 9999));

/** Mascotes que a criança pode escolher como companheiro principal. */
export const MASCOTES = {
  tito: { id: 'tito', art: 'o', nome: 'Tito', especie: 'o mocho', emoji: '🦉', cor: 'azul', desc: 'Curioso e sabichão. Adora perguntas difíceis.',
    frases: { ok: ['Uhu-uhu! Muito bem!', 'Até as minhas penas se arrepiaram! 🦉'], retry: ['Um mocho também pensa duas vezes. Tenta outra vez!'] } },
  rui: { id: 'rui', art: 'a', nome: 'Raposa Rui', especie: 'a raposa', emoji: '🦊', cor: 'laranja', desc: 'Brincalhão e esperto. Adora adivinhas e desafios.',
    frases: { ok: ['Que esperteza! Até eu fiquei de boca aberta! 🦊', 'Apanhaste a resposta como uma raposa matreira!'], retry: ['Hum, quase! Vamos farejar a resposta outra vez.'] } },
  tina: { id: 'tina', art: 'a', nome: 'Tartaruga Tina', especie: 'a tartaruga', emoji: '🐢', cor: 'verde', desc: 'Calma e paciente. Diz que devagar se vai ao longe.',
    frases: { ok: ['Devagarinho e certinho! 🐢', 'Com calma, chegaste lá!'], retry: ['Sem pressa. Respira fundo e tenta outra vez.'] } },
  olavo: { id: 'olavo', art: 'o', nome: 'Polvo Olavo', especie: 'o polvo', emoji: '🐙', cor: 'roxo', desc: 'Conta com os oito braços. Adora números.',
    frases: { ok: ['Bato palmas com os oito braços! 🐙', 'Oito vezes bravo!'], retry: ['Até com oito braços às vezes falho. Tenta outra vez!'] } },
  dina: { id: 'dina', art: 'a', nome: 'Golfinha Dina', especie: 'a golfinha', emoji: '🐬', cor: 'turquesa', desc: 'Alegre e aventureira. Adora histórias e o mar.',
    frases: { ok: ['Que salto de alegria! 🐬', 'Mergulhaste mesmo na resposta certa!'], retry: ['Vamos mergulhar outra vez nesta pergunta!'] } },
};

/** Amigos: todas as personagens menos o mascote escolhido. Aparecem nas sessões quando desbloqueados. */
export const AMIGOS = [
  { id: 'tito', nome: 'Mocho Tito', emoji: '🦉', frase: 'Uhu! Gosto de ver alguém a aprender.', temas: ['pt.alfa', 'pt.cls'], momentos: [], frases: MASCOTES.tito.frases },
  { id: 'rui', nome: 'Raposa Rui', emoji: '🦊', frase: 'Adoro adivinhas e problemas difíceis!', temas: ['mat.prob', 'mat.alg', 'em.portugal'], momentos: [], frases: MASCOTES.rui.frases },
  { id: 'tina', nome: 'Tartaruga Tina', emoji: '🐢', frase: 'Devagar se vai ao longe!', temas: ['em.animais', 'em.ambiente'], momentos: ['revisao'], frases: MASCOTES.tina.frases },
  { id: 'olavo', nome: 'Polvo Olavo', emoji: '🐙', frase: 'Com oito braços conto até oito num instante.', temas: ['mat.op', 'mat.num'], momentos: [], frases: MASCOTES.olavo.frases },
  { id: 'dina', nome: 'Golfinha Dina', emoji: '🐬', frase: 'Vamos mergulhar nas histórias!', temas: ['pt.leitura', 'em.natureza'], momentos: [], frases: MASCOTES.dina.frases },
  { id: 'ivo', nome: 'Ouriço Ivo', emoji: '🦔', frase: 'Sou picante por fora e doce por dentro.', temas: ['pt.orto', 'pt.ditado', 'em.plantas'], momentos: [],
    frases: { ok: ['Espetacular! E não é por causa dos meus espinhos! 🦔'], retry: ['Os espinhos dão jeito, mas a atenção dá mais. Tenta outra vez!'] } },
  { id: 'leo', nome: 'Leão Léo', emoji: '🦁', frase: 'Coragem! Errar faz parte de aprender.', temas: ['em.saude', 'em.corpo'], momentos: ['explain'],
    frases: { ok: ['Rugido de campeão! 🦁'], retry: ['Coragem! Os leões também tentam outra vez.'] } },
];
const LIMIARES = [1, 3, 5, 8, 11, 15]; // medalhas necessárias para cada amigo (pela ordem)

export const MEDALHAS = [
  { id: 'primeiro', nome: 'Primeiro passo', emoji: '👣', desc: 'Fazer o primeiro exercício.', test: s => total(s) >= 1 },
  { id: 'ex25', nome: 'Aquecido', emoji: '🔥', desc: 'Fazer 25 exercícios.', test: s => total(s) >= 25 },
  { id: 'ex100', nome: 'Cem exercícios', emoji: '💯', desc: 'Fazer 100 exercícios.', test: s => total(s) >= 100 },
  { id: 'ex300', nome: 'Maratonista', emoji: '🏃', desc: 'Fazer 300 exercícios.', test: s => total(s) >= 300 },
  { id: 'ex1000', nome: 'Mil!', emoji: '🚀', desc: 'Fazer 1000 exercícios.', test: s => total(s) >= 1000 },
  { id: 'missao1', nome: 'Missão cumprida', emoji: '🎯', desc: 'Completar a primeira Missão do Dia.', test: s => s.rewards.missions >= 1 },
  { id: 'missao10', nome: 'Explorador', emoji: '🧭', desc: 'Completar 10 Missões do Dia.', test: s => s.rewards.missions >= 10 },
  { id: 'missao30', nome: 'Aventureiro', emoji: '🗺️', desc: 'Completar 30 Missões do Dia.', test: s => s.rewards.missions >= 30 },
  { id: 'dias5', nome: 'Cinco dias', emoji: '📅', desc: 'Estudar em 5 dias diferentes (não precisam de ser seguidos).', test: s => diasEstudo(s) >= 5 },
  { id: 'dias20', nome: 'Vinte dias', emoji: '🗓️', desc: 'Estudar em 20 dias diferentes.', test: s => diasEstudo(s) >= 20 },
  { id: 'leitor', nome: 'Leitor', emoji: '📖', desc: 'Completar a missão de 3 histórias.', test: s => s.rewards.storiesDone.length >= 3 },
  { id: 'leitor12', nome: 'Devorador de livros', emoji: '📚', desc: 'Completar todas as histórias.', test: s => s.rewards.storiesDone.length >= 12 },
  { id: 'tpc', nome: 'TPC feito', emoji: '✏️', desc: 'Terminar um trabalho de casa.', test: s => s.hw.some(h => h.done) },
  { id: 'escritor', nome: 'Escritor', emoji: '📝', desc: 'Escrever o primeiro texto.', test: s => s.reviews.length >= 1 },
  { id: 'tabuada', nome: 'Mestre das tabuadas', emoji: '🏁', desc: 'Dominar as tabuadas.', test: () => status('mat.op.tabuada').code === 'dominado' },
  { id: 'silabas', nome: 'Caçador de sílabas', emoji: '👏', desc: 'Dominar a divisão silábica.', test: () => status('pt.sil.div').code === 'dominado' },
  { id: 'dinheiro', nome: 'Contas certas', emoji: '💶', desc: 'Dominar as moedas e notas.', test: () => status('mat.med.dinheiro').code === 'dominado' },
  { id: 'relogio', nome: 'Guardião do tempo', emoji: '⏰', desc: 'Dominar as horas.', test: () => status('mat.med.horas').code === 'dominado' },
  { id: 'jogos5', nome: 'Jogador curioso', emoji: '🎮', desc: 'Experimentar 5 jogos diferentes.', test: s => Object.keys(s.rewards.gamesPlayed).length >= 5 },
  { id: 'dominio5', nome: 'Sabichão', emoji: '🦉', desc: 'Dominar 5 temas.', test: () => TOPICOS.filter(t => status(t.id).code === 'dominado').length >= 5 },
  { id: 'dominio15', nome: 'Grande sábio', emoji: '🧠', desc: 'Dominar 15 temas.', test: () => TOPICOS.filter(t => status(t.id).code === 'dominado').length >= 15 },
  { id: 'persistente', nome: 'Persistente', emoji: '💪', desc: 'Acertar 20 exercícios depois de uma explicação.', test: s => (s.rewards.recovered || 0) >= 20 },
  { id: 'explorador', nome: 'Explorador do mundo', emoji: '🌍', desc: 'Descobrir 20 coisas em «Explorar o Mundo».', test: s => (s.rewards.explored || []).length >= 20 },
  { id: 'cientista', nome: 'Pequeno cientista', emoji: '🔬', desc: 'Fazer 3 experiências no laboratório.', test: s => (s.rewards.labDone || []).length >= 3 },
  { id: 'cientista8', nome: 'Grande cientista', emoji: '🧪', desc: 'Fazer todas as experiências do laboratório.', test: s => (s.rewards.labDone || []).length >= 8 },
  { id: 'curioso', nome: 'Muito curioso', emoji: '💡', desc: 'Responder a 10 «Sabias que…?».', test: s => (s.rewards.curiosities || []).length >= 10 },
  { id: 'ecologista', nome: 'Amigo do ambiente', emoji: '♻️', desc: 'Completar a Missão Reciclagem.', test: s => !!s.rewards.gamesPlayed['em-reciclagem'] },
];
function total(s) { return Object.values(s.days).reduce((a, d) => a + d.n, 0); }
function diasEstudo(s) { return Object.values(s.days).filter(d => d.n > 0).length; }

/** Verifica e atribui medalhas novas. Devolve a lista das novas. */
export function checkMedals() {
  const s = getState();
  const novas = [];
  for (const m of MEDALHAS) {
    if (!s.rewards.medals.includes(m.id)) {
      try { if (m.test(s)) { s.rewards.medals.push(m.id); novas.push(m); } } catch { /* */ }
    }
  }
  return novas;
}
export function addStars(n) { getState().rewards.stars += n; }
const myMascot = () => getState()?.rewards.mascot || 'tito';
export const unlockedColors = () => CORES.filter(c => (!c.oculta && getState().rewards.stars >= c.stars) || c.id === MASCOTES[myMascot()]?.cor);
/** Um acessório está desbloqueado pelas estrelas ou pela medalha indicada. */
export const accUnlocked = (a) => (a.medalha ? getState().rewards.medals.includes(a.medalha) : getState().rewards.stars >= a.stars);
export const unlockedAcc = () => ACESSORIOS.filter(accUnlocked);
/** Amigos (todas as personagens menos o mascote escolhido), com a medalha necessária para cada um. */
export function friendsWithThreshold() {
  return AMIGOS.filter(a => a.id !== myMascot()).map((a, i) => ({ ...a, medals: LIMIARES[i] ?? 20 }));
}
export const unlockedFriends = () => friendsWithThreshold().filter(a => getState().rewards.medals.length >= a.medals);
export function nextUnlock() {
  const st = getState().rewards.stars;
  const all = [...CORES.filter(c => !c.oculta).map(c => ({ ...c, tipo: 'cor' })), ...ACESSORIOS.filter(a => !a.medalha).map(a => ({ ...a, tipo: 'acessório' }))].filter(x => x.stars > st).sort((a, b) => a.stars - b.stars);
  return all[0] || null;
}
