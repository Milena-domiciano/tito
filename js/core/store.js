// Armazenamento local (localStorage) com vários perfis de criança no mesmo dispositivo,
// gravação automática, cópia de segurança e migração de versões. Nenhum dado sai do dispositivo.
//
//   tito-perfis-v1        → índice: perfis, perfil ativo, PIN do adulto (comum ao dispositivo)
//   tito-p-<id>           → estado de cada criança
//   tito-aprender-v1      → formato antigo (v1, um só perfil). É migrado e mantido como cópia.
import { TOPICOS } from '../content/curriculo.js';

export const LEGACY_KEY = 'tito-aprender-v1';
export const INDEX_KEY = 'tito-perfis-v1';
export const PROFILE_PREFIX = 'tito-p-';
export const SCHEMA_VERSION = 2;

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
      sound: true, animations: true, tts: true, ttsRate: 0.85, ttsPitch: 1, voiceName: null, autoVoz: false, friends: true,
      sessionMin: 15, dailyGoalMin: 15, enabledTopics, bigText: false,
      missionDiscs: { pt: true, mat: true, em: true },
    },
    topics: {},       // estado adaptativo por tema
    days: {},         // agregados diários
    history: [],      // tentativas recentes (limitado)
    rewards: { stars: 0, medals: [], equipped: { color: null, acc: null }, mascot: null, missions: 0, storiesDone: [], gamesPlayed: {}, records: {}, explored: [], labDone: [], curiosities: [] },
    hw: [],           // trabalhos de casa e fichas de avaliação
    reviews: [],      // textos livres para correção do adulto
    tests: [],        // próximos testes da escola (plano de revisão)
    seenItems: [],    // itens do banco de Estudo do Meio já vistos (cobertura das AE)
    avaliacoes: [],   // fichas de avaliação realizadas (resultados, correções)
    fichasCustom: [], // fichas personalizadas criadas pelo adulto
    docs: [],         // documentos da escola (metadados e texto validado; os ficheiros ficam no IndexedDB)
    custom: { palavras: [], exercicios: [] },
  };
}

/** Garante que um estado (ex.: importado ou antigo) tem todos os campos atuais. */
export function migrate(s) {
  const d = defaultState();
  if (!s || typeof s !== 'object') return d;
  const out = { ...d, ...s };
  out.settings = { ...d.settings, ...(s.settings || {}) };
  out.settings.enabledTopics = { ...d.settings.enabledTopics, ...((s.settings || {}).enabledTopics || {}) };
  out.settings.missionDiscs = { ...d.settings.missionDiscs, ...((s.settings || {}).missionDiscs || {}) };
  delete out.settings.pinHash; delete out.settings.pinSalt; // o PIN passou para o índice
  out.rewards = { ...d.rewards, ...(s.rewards || {}) };
  out.rewards.equipped = { ...d.rewards.equipped, ...((s.rewards || {}).equipped || {}) };
  out.custom = { ...d.custom, ...(s.custom || {}) };
  for (const k of ['topics', 'days']) out[k] = s[k] && typeof s[k] === 'object' ? s[k] : {};
  for (const k of ['history', 'hw', 'reviews', 'tests', 'seenItems', 'avaliacoes', 'fichasCustom', 'docs']) out[k] = Array.isArray(s[k]) ? s[k] : [];
  out.version = SCHEMA_VERSION;
  return out;
}

// ---------- Acesso seguro ao localStorage ----------
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { console.error('Erro ao gravar', e); return false; } },
  del(k) { try { localStorage.removeItem(k); } catch { /* */ } },
};
const readJSON = (k) => { try { const r = ls.get(k); return r ? JSON.parse(r) : null; } catch { return null; } };

let index = null;   // { version, active, profiles:[{id,name,mascot,createdAt}], pin:{hash,salt}|null }
let state = null;   // estado do perfil ativo
let saveTimer = null;
const listeners = new Set();

const newId = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

export function load() {
  index = readJSON(INDEX_KEY);
  if (!index || !Array.isArray(index.profiles)) {
    // Primeira utilização ou migração do formato antigo (um só perfil).
    const legacy = readJSON(LEGACY_KEY);
    const id = newId();
    const st = migrate(legacy);
    const pin = legacy?.settings?.pinHash ? { hash: legacy.settings.pinHash, salt: legacy.settings.pinSalt } : null;
    index = { version: 1, active: id, profiles: [{ id, name: st.profile.name || '', mascot: st.rewards.mascot || (legacy ? 'tito' : null), createdAt: st.createdAt }], pin };
    if (legacy && !st.rewards.mascot) st.rewards.mascot = 'tito'; // quem já usava continua com o Tito
    ls.set(PROFILE_PREFIX + id, JSON.stringify(st));
    ls.set(INDEX_KEY, JSON.stringify(index));
  }
  if (!index.profiles.find(p => p.id === index.active)) index.active = index.profiles[0].id;
  state = migrate(readJSON(PROFILE_PREFIX + index.active));
  try { navigator.storage?.persist?.(); } catch { /* opcional */ }
  return state;
}
export const getState = () => state;
export const getIndex = () => index;
export const profiles = () => index.profiles;
export const activeProfile = () => index.profiles.find(p => p.id === index.active);

function syncIndexFromState() {
  const p = activeProfile();
  if (p && state) { p.name = state.profile.name || p.name; p.mascot = state.rewards.mascot || p.mascot; }
}
export function save(now = false) {
  clearTimeout(saveTimer);
  const doSave = () => {
    syncIndexFromState();
    ls.set(PROFILE_PREFIX + index.active, JSON.stringify(state));
    ls.set(INDEX_KEY, JSON.stringify(index));
    listeners.forEach(fn => fn(state));
  };
  if (now) doSave(); else saveTimer = setTimeout(doSave, 250);
}
export function update(fn) { fn(state); save(); }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

// ---------- Perfis ----------
export function switchProfile(id) {
  if (!index.profiles.find(p => p.id === id)) return state;
  save(true);
  index.active = id;
  state = migrate(readJSON(PROFILE_PREFIX + id));
  ls.set(INDEX_KEY, JSON.stringify(index));
  return state;
}
export function createProfile(name, mascot) {
  save(true);
  const id = newId();
  const st = defaultState();
  st.profile.name = String(name || '').trim().slice(0, 30);
  st.rewards.mascot = mascot || null;
  // as matérias lecionadas do perfil atual são um bom ponto de partida (mesmo ano escolar)
  if (state) st.settings.enabledTopics = { ...state.settings.enabledTopics };
  index.profiles.push({ id, name: st.profile.name, mascot: st.rewards.mascot, createdAt: st.createdAt });
  ls.set(PROFILE_PREFIX + id, JSON.stringify(st));
  index.active = id;
  state = st;
  ls.set(INDEX_KEY, JSON.stringify(index));
  return state;
}
export function deleteProfile(id) {
  if (index.profiles.length <= 1) throw new Error('Tem de existir pelo menos um perfil.');
  index.profiles = index.profiles.filter(p => p.id !== id);
  ls.del(PROFILE_PREFIX + id);
  if (index.active === id) { index.active = index.profiles[0].id; state = migrate(readJSON(PROFILE_PREFIX + index.active)); }
  ls.set(INDEX_KEY, JSON.stringify(index));
}

// ---------- PIN do adulto (comum a todos os perfis) ----------
export const getPin = () => index.pin;
export function setPin(pin) { index.pin = pin; ls.set(INDEX_KEY, JSON.stringify(index)); }

export function dayStats(date = today()) {
  if (!state.days[date]) state.days[date] = { secs: 0, n: 0, ok: 0, pt: { n: 0, ok: 0 }, mat: { n: 0, ok: 0 }, em: { n: 0, ok: 0 }, missions: 0 };
  if (!state.days[date].em) state.days[date].em = { n: 0, ok: 0 };
  return state.days[date];
}

// ---------- Cópia de segurança (todos os perfis) ----------
export function exportJSON() {
  save(true);
  const perfis = {};
  for (const p of index.profiles) perfis[p.id] = p.id === index.active ? state : readJSON(PROFILE_PREFIX + p.id);
  return JSON.stringify({ app: 'tito-aprender', formato: 2, exportedAt: new Date().toISOString(), index, perfis }, null, 1);
}
/**
 * Importa uma cópia. Formato 2 (todos os perfis) substitui todos os perfis do dispositivo.
 * Formato 1 (versão antiga, um perfil) substitui apenas o perfil ativo.
 */
export function importJSON(text) {
  const obj = JSON.parse(text);
  if (obj && obj.app === 'tito-aprender' && obj.formato === 2 && obj.index && obj.perfis) {
    if (!Array.isArray(obj.index.profiles) || !obj.index.profiles.length) throw new Error('Cópia sem perfis.');
    for (const k of Object.keys(localStorage)) if (k.startsWith(PROFILE_PREFIX)) ls.del(k);
    for (const p of obj.index.profiles) ls.set(PROFILE_PREFIX + p.id, JSON.stringify(migrate(obj.perfis[p.id])));
    index = { ...obj.index };
    ls.set(INDEX_KEY, JSON.stringify(index));
    state = migrate(readJSON(PROFILE_PREFIX + index.active) || null);
    return state;
  }
  const data = obj && obj.app === 'tito-aprender' ? obj.data : obj;
  if (!data || typeof data !== 'object' || !('topics' in data) || !('settings' in data)) throw new Error('Este ficheiro não parece ser uma cópia de segurança desta aplicação.');
  state = migrate(data);
  if (!state.rewards.mascot) state.rewards.mascot = activeProfile()?.mascot || 'tito';
  save(true);
  return state;
}
/** Apaga os dados de todos os perfis e o PIN. */
export function resetAll() {
  for (const p of index?.profiles || []) ls.del(PROFILE_PREFIX + p.id);
  ls.del(INDEX_KEY); ls.del(LEGACY_KEY);
  index = null; state = null;
  load();
}

/** Usado nos testes (Node) para injetar estado sem localStorage real. */
export function _setState(s) {
  if (!index) index = { version: 1, active: 'pt', profiles: [{ id: 'pt', name: '', mascot: 'tito' }], pin: null };
  state = migrate(s);
}
