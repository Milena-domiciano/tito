// Aplica as definições do perfil ativo (independente de main.js para evitar dependências circulares).
import { getState } from './store.js';
import { setCustom } from '../gen/index.js';

export const APP_VERSION = '2.0.0';

export function applySettings() {
  const s = getState().settings;
  document.documentElement.classList.toggle('no-anim', !s.animations);
  document.documentElement.classList.toggle('big-text', !!s.bigText);
  setCustom(getState().custom);
}
