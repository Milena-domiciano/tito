// Armazenamento local (localStorage), com gravação automática, cópia de segurança e migração de versões.
// Nenhum dado sai do dispositivo.
import { TOPICOS } from '../content/curriculo.js';

export const STORAGE_KEY = 'tito-aprender-v1';
export const SCHEMA_VERSION = 1;

export function today(d = new Date()) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

export function defaultState() {
  const enabledTopics = {};
  for (const t of TOPICOS) enabledTopics[t.id] = !t.ext;
  return {
    version: SCHEMA_VERSION,
    createdAt: Date.now(),
    profile: { name: '' },
    settings: {
      sound: true, animations: true, tts: true, ttsRate: 0.85,
      sessionMin: 15, dailyGoalMin: 15, enabledTopics, pinHash: null, pinSalt: null, bigText: false,
    },
    topics: {},       // estado adaptativo por tópico
    days: {},         // agregados diários
    history: [],      // tentativas recentes (limitado)
    rewards: { stars: 0, medals: [], seenMedals: [], equipped: { color: 'azul', acc: null }, missions: 0, storiesDone: [], gamesPlayed: {}, records: {} },
    hw: [],           // trabalhos de casa
    reviews: [],      // textos livres para correção do adulto
    custom: { palavras: [], exercicios: [] },
  };
}

/** Garante que um estado (ex.: importado) tem todos os campos atuais. */
export function migrate(s) {
  const d = defaultState();
  if (!s || typeof s !== 'object') return d;
  const out = { ...d, ...s };
  out.settings = { ...d.settings, ...(s.settings || {}) };
  out.settings.enabledTopics = { ...d.settings.enabledTopics, ...((s.settings || {}).enabledTopics || {}) };
  out.rewards = { ...d.rewards, ...(s.rewards || {}) };
  out.rewards.equipped = { ...d.rewards.equipped, ...((s.rewards || {}).equipped || {}) };
  out.custom = { ...d.custom, ...(s.custom || {}) };
  for (const k of ['topics', 'days']) out[k] = s[k] && typeof s[k] === 'object' ? s[k] : {};
  for (const k of ['history', 'hw', 'reviews']) out[k] = Array.isArray(s[k]) ? s[k] : [];
  out.version = SCHEMA_VERSION;
  return out;
}

let state = null;
let saveTimer = null;
const listeners = new Set();

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state = migrate(raw ? JSON.parse(raw) : null);
  } catch (e) {
    console.warn('Não foi possível ler os dados guardados', e);
    state = defaultState();
  }
  // Pede ao navegador para não apagar os dados automaticamente.
  try { navigator.storage?.persist?.(); } catch { /* opcional */ }
  return state;
}
export const getState = () => state;

export function save(now = false) {
  clearTimeout(saveTimer);
  const doSave = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { console.error('Erro ao gravar', e); }
    listeners.forEach(fn => fn(state));
  };
  if (now) doSave(); else saveTimer = setTimeout(doSave, 250);
}
export function update(fn) { fn(state); save(); }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function dayStats(date = today()) {
  if (!state.days[date]) state.days[date] = { secs: 0, n: 0, ok: 0, pt: { n: 0, ok: 0 }, mat: { n: 0, ok: 0 }, missions: 0 };
  return state.days[date];
}

// ---------- Cópia de segurança ----------
export function exportJSON() {
  return JSON.stringify({ app: 'tito-aprender', exportedAt: new Date().toISOString(), data: state }, null, 1);
}
export function importJSON(text) {
  const obj = JSON.parse(text);
  const data = obj && obj.app === 'tito-aprender' ? obj.data : obj;
  if (!data || typeof data !== 'object' || !('topics' in data) || !('settings' in data)) throw new Error('Este ficheiro não parece ser uma cópia de segurança desta aplicação.');
  state = migrate(data);
  save(true);
  return state;
}
export function resetAll() { state = defaultState(); save(true); }

/** Usado nos testes (Node) para injetar estado sem localStorage. */
export function _setState(s) { state = migrate(s); }
