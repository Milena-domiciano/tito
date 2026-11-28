// Gamificação saudável: estrelas por esforço e acerto, medalhas por marcos de aprendizagem,
// desbloqueios de personalização. Sem penalizações, sem «séries» que se perdem, sem pressão para usar mais.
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
];
export const AMIGOS = [
  { id: 'tina', nome: 'Tartaruga Tina', emoji: '🐢', medals: 2, frase: 'Devagar se vai ao longe!' },
  { id: 'rui', nome: 'Raposa Rui', emoji: '🦊', medals: 4, frase: 'Adoro adivinhas e problemas difíceis!' },
  { id: 'olavo', nome: 'Polvo Olavo', emoji: '🐙', medals: 6, frase: 'Com oito braços conto até oito num instante.' },
  { id: 'ivo', nome: 'Ouriço Ivo', emoji: '🦔', medals: 9, frase: 'Sou picante por fora e doce por dentro.' },
  { id: 'dina', nome: 'Golfinha Dina', emoji: '🐬', medals: 12, frase: 'Vamos mergulhar nas histórias!' },
  { id: 'leo', nome: 'Leão Léo', emoji: '🦁', medals: 16, frase: 'Coragem! Errar faz parte de aprender.' },
];

const total = (s) => Object.values(s.days).reduce((a, d) => a + d.n, 0);
const diasEstudo = (s) => Object.values(s.days).filter(d => d.n > 0).length;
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
];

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
export const unlockedColors = () => CORES.filter(c => getState().rewards.stars >= c.stars);
export const unlockedAcc = () => ACESSORIOS.filter(a => getState().rewards.stars >= a.stars);
export const unlockedFriends = () => AMIGOS.filter(a => getState().rewards.medals.length >= a.medals);
export function nextUnlock() {
  const st = getState().rewards.stars;
  const all = [...CORES.map(c => ({ ...c, tipo: 'cor' })), ...ACESSORIOS.map(a => ({ ...a, tipo: 'acessório' }))].filter(x => x.stars > st).sort((a, b) => a.stars - b.stars);
  return all[0] || null;
}
