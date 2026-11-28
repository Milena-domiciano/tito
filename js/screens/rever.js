import { h } from '../ui/dom.js';
import { topBar } from './home.js';
import { TOPICO, TOPICOS, DISCIPLINAS } from '../content/curriculo.js';
import { reviewTopics, enabledTopics, status } from '../core/adaptive.js';
import { titoSays } from '../ui/mascot.js';
import { topicCard } from './aprender.js';

export function reverScreen(root) {
  const rev = reviewTopics(3);
  root.append(topBar('🧠 Rever e Praticar'));
  if (rev.length) {
    root.append(titoSays(`Preparei uma revisão com o que te custou mais: <b>${rev.map(id => TOPICO[id].nome).join(', ')}</b>.`),
      h('div', { class: 'row center' }, h('a', { class: 'btn primary big', href: `#/praticar/${rev.join('+')}` }, '🚀 Começar a revisão (10)')));
  } else {
    root.append(titoSays('Ainda não fizeste exercícios suficientes para eu saber o que rever. Experimenta a Missão do Dia ou escolhe um tema aqui em baixo!'));
  }
  for (const disc of Object.keys(DISCIPLINAS)) {
    const ts = enabledTopics(disc).filter(t => t.id !== 'pt.escrita')
      .sort((a, b) => ['rever', 'aprender', 'novo', 'dominado'].indexOf(status(a.id).code) - ['rever', 'aprender', 'novo', 'dominado'].indexOf(status(b.id).code));
    root.append(h('h2', { class: 'section-title' }, `${DISCIPLINAS[disc].emoji} ${DISCIPLINAS[disc].nome}`),
      h('div', { class: 'topic-list' }, ts.map(t => topicCard(t, `#/praticar/${t.id}`))));
  }
}
