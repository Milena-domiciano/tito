import { irPara, voltar } from '../ui/dom.js';
import { TOPICO } from '../content/curriculo.js';
import { runSession } from '../ui/player.js';

/** Treino de um tópico (10 exercícios adaptativos). Também aceita vários tópicos separados por «+». */
export function praticarScreen(root, ids) {
  const list = ids.split('+').filter(id => TOPICO[id]);
  if (!list.length) { location.hash = '#/rever'; return; }
  const slots = Array.from({ length: list.length === 1 && list[0] === 'pt.escrita' ? 1 : 10 }, (_, i) => ({ topic: list[i % list.length] }));
  runSession(root, {
    title: list.length === 1 ? 'Treino' : 'Revisão',
    slots,
    onFinish: () => irPara('#/rever'),
    onExit: () => voltar(list.length === 1 ? `#/licao/${list[0]}` : '#/rever'),
  });
}
