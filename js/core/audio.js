// Sons suaves (Web Audio, gerados – sem ficheiros) e leitura em voz alta (síntese de voz do sistema).
import { getState } from './store.js';

let ctx;
function ac() {
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, start, dur, type = 'sine', vol = 0.12) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.05);
}
export function sfx(kind) {
  if (!getState()?.settings.sound) return;
  try {
    if (kind === 'ok') { tone(660, 0, 0.15); tone(880, 0.1, 0.25); }
    else if (kind === 'retry') { tone(392, 0, 0.18, 'triangle', 0.08); }
    else if (kind === 'tap') { tone(520, 0, 0.06, 'triangle', 0.05); }
    else if (kind === 'win') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.3)); }
    else if (kind === 'star') { tone(988, 0, 0.12); tone(1319, 0.08, 0.2); }
  } catch { /* sem som */ }
}

// ---------- Voz (pt-PT) ----------
let voice = null;
function pickVoice() {
  const vs = window.speechSynthesis?.getVoices?.() || [];
  voice = vs.find(v => /pt[-_]PT/i.test(v.lang)) || vs.find(v => /^pt/i.test(v.lang)) || null;
  return voice;
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}
export const ttsAvailable = () => typeof window !== 'undefined' && !!window.speechSynthesis;
export function voiceInfo() {
  pickVoice();
  if (!ttsAvailable()) return { ok: false, msg: 'Este navegador não tem síntese de voz.' };
  if (!voice) return { ok: false, msg: 'Não foi encontrada uma voz portuguesa. No iPhone: Definições › Acessibilidade › Conteúdo falado › Vozes › Português (Portugal).' };
  return { ok: /pt[-_]PT/i.test(voice.lang), msg: `Voz: ${voice.name} (${voice.lang})` + (/pt[-_]PT/i.test(voice.lang) ? '' : ' — não é português de Portugal; recomenda-se instalar uma voz pt-PT.') };
}
export function speak(text, { rate } = {}) {
  const st = getState();
  if (!ttsAvailable() || (st && !st.settings.tts)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-PT';
    if (voice || pickVoice()) u.voice = voice;
    u.rate = rate ?? st?.settings.ttsRate ?? 0.85;
    window.speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}
export function haptic() { try { navigator.vibrate?.(15); } catch { /* */ } }
