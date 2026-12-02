// Área do Encarregado de Educação (protegida por PIN).
import { h, clear, svgEl, toast, confirmBox, modal, downloadFile, esc } from '../ui/dom.js';
import { getState, save, today, exportJSON, importJSON, resetAll, dayStats, getPin, setPin, profiles, activeProfile, switchProfile, deleteProfile } from '../core/store.js';
import { TOPICOS, TOPICO, DISCIPLINAS, temasDe } from '../content/curriculo.js';
import { status, mastery, recommendations, isEnabled } from '../core/adaptive.js';
import { weekly, weeklyChart } from './conquistas.js';
import { createHW, printHW, SEG_POR_EXERCICIO } from './tpc.js';
import { voiceInfo, speak } from '../core/audio.js';
import { applySettings, APP_VERSION } from '../core/settings.js';
import { tpcTab, emTab, testesTab, perfisTab, vozesPanel } from './pais-extra.js';
import { escolaTab } from './pais-escola.js';
import { setCustom } from '../gen/index.js';

const UNLOCK_KEY = 'tito-pais-unlocked';
const UNLOCK_MS = 15 * 60 * 1000;

async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(salt + ':' + pin);
  if (crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let x = 2166136261; for (const b of data) { x ^= b; x = Math.imul(x, 16777619) >>> 0; } return 'fnv' + x.toString(16);
}
const isUnlocked = () => Number(sessionStorage.getItem(UNLOCK_KEY) || 0) > Date.now();
const touchUnlock = () => sessionStorage.setItem(UNLOCK_KEY, String(Date.now() + UNLOCK_MS));

const TABS = [['resumo', '📊 Resumo'], ['em', '🌍 Estudo do Meio'], ['materias', '📚 Matérias'], ['tpc', '✏️ TPC'], ['escola', '📋 Fichas e escola'], ['testes', '📅 Próximo teste'], ['correcoes', '📝 Correções'], ['conteudos', '➕ Conteúdos'], ['perfis', '👥 Crianças'], ['definicoes', '⚙️ Definições'], ['dados', '💾 Dados']];

export function paisScreen(root, tab = 'resumo') {
  if (!isUnlocked()) return pinGate(root, () => paisScreen(clear(root), tab));
  touchUnlock();
  root.classList.add('parents');
  root.append(h('header', { class: 'topbar parent' }, h('a', { class: 'icon-btn', href: '#/', 'aria-label': 'Sair' }, '←'), h('h1', {}, '👩‍🏫 Área dos Pais'),
    h('button', { class: 'btn small ghost', type: 'button', onclick: () => { sessionStorage.removeItem(UNLOCK_KEY); location.hash = '#/'; } }, '🔒 Bloquear')),
    h('nav', { class: 'tabs', role: 'tablist' }, TABS.map(([id, l]) => h('a', { class: 'tab' + (id === tab ? ' on' : ''), href: `#/pais/${id}`, role: 'tab', 'aria-selected': String(id === tab) }, l))));
  const body = h('div', { class: 'parent-body' });
  root.append(body);
  if (profiles().length > 1) body.append(h('p', { class: 'pill' }, `A ver os dados de: ${activeProfile().name || 'criança'} `, h('a', { href: '#/pais/perfis' }, '(trocar)')));
  ({ resumo, em: emTab, materias, tpc: tpcTab, escola: escolaTab, testes: testesTab, correcoes, conteudos, perfis: perfisTab, definicoes, dados }[tab] || resumo)(body);
}

// ---------- PIN ----------
function pinGate(root, onOk) {
  const s = getState();
  const creating = !getPin();
  let first = null;
  const msg = h('p', { class: 'lead center' }, creating ? 'Crie um PIN de 4 algarismos para proteger esta área.' : 'Introduza o PIN do adulto.');
  const dots = h('div', { class: 'pin-dots' });
  let val = '';
  const draw = () => { dots.innerHTML = ''; for (let i = 0; i < 4; i++) dots.append(h('span', { class: i < val.length ? 'on' : '' })); };
  const press = async (k) => {
    if (k === '⌫') val = val.slice(0, -1); else if (val.length < 4) val += k;
    draw();
    if (val.length < 4) return;
    if (creating) {
      if (!first) { first = val; val = ''; msg.textContent = 'Confirme o PIN.'; draw(); return; }
      if (first !== val) { first = null; val = ''; msg.textContent = 'Os PIN não coincidem. Tente de novo.'; draw(); return; }
      const salt = Math.random().toString(36).slice(2);
      setPin({ salt, hash: await hashPin(val, salt) });
      save(true); touchUnlock(); toast('PIN criado.'); onOk();
    } else {
      if (await hashPin(val, getPin().salt) === getPin().hash) { touchUnlock(); onOk(); }
      else { val = ''; msg.textContent = 'PIN incorreto. Tente de novo.'; dots.classList.add('shake'); setTimeout(() => dots.classList.remove('shake'), 400); draw(); }
    }
  };
  draw();
  const kp = h('div', { class: 'keypad pin' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(k => k ? h('button', { type: 'button', class: 'key', onclick: () => press(k) }, k) : h('span')));
  const forgot = creating ? null : h('button', { class: 'btn small ghost', type: 'button', onclick: () => forgotPin(onOk) }, 'Esqueci-me do PIN');
  root.append(h('header', { class: 'topbar parent' }, h('a', { class: 'icon-btn', href: '#/', 'aria-label': 'Voltar' }, '←'), h('h1', {}, '👩‍🏫 Área dos Pais')),
    h('section', { class: 'card pin-card' }, msg, dots, kp, h('div', { class: 'center' }, forgot)));
}
function forgotPin(onOk) {
  const a = 12 + Math.floor(Math.random() * 20), b = 13 + Math.floor(Math.random() * 15);
  const inp = h('input', { type: 'number', inputmode: 'numeric', class: 'answer-input' });
  let m;
  m = modal(h('div', {}, h('h2', {}, 'Recuperar acesso'), h('p', {}, `Para confirmar que é um adulto, calcule ${a} × ${b}. Depois poderá definir um novo PIN (os dados mantêm-se).`), inp,
    h('div', { class: 'row end' }, h('button', { class: 'btn primary', type: 'button', onclick: () => {
      if (Number(inp.value) === a * b) { setPin(null); m.close(); location.hash = '#/pais'; window.dispatchEvent(new HashChangeEvent('hashchange')); }
      else toast('Resultado incorreto.');
    } }, 'Confirmar'))));
}

// ---------- Resumo ----------
function rangeStats(days) {
  const s = getState(); const out = { secs: 0, n: 0, ok: 0, pt: { n: 0, ok: 0 }, mat: { n: 0, ok: 0 }, em: { n: 0, ok: 0 }, dias: 0, missions: 0 };
  for (let k = 0; k < days; k++) {
    const d = new Date(); d.setDate(d.getDate() - k);
    const st = s.days[today(d)];
    if (!st) continue;
    out.secs += st.secs; out.n += st.n; out.ok += st.ok; out.missions += st.missions || 0; if (st.n) out.dias++;
    for (const disc of ['pt', 'mat', 'em']) { if (st[disc]) { out[disc].n += st[disc].n; out[disc].ok += st[disc].ok; } }
  }
  return out;
}
const pct = (ok, n) => (n ? Math.round((ok / n) * 100) + '%' : '—');
const fmtMin = (secs) => { const m = Math.round(secs / 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };

function resumo(b) {
  const hoje = rangeStats(1), sem = rangeStats(7), mes = rangeStats(30);
  const s = getState();
  b.append(
    h('section', { class: 'card' }, h('h2', {}, 'Visão geral'),
      h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, 'Hoje'), h('th', {}, '7 dias'), h('th', {}, '30 dias'))),
        h('tbody', {},
          row('Tempo de estudo', fmtMin(hoje.secs), fmtMin(sem.secs), fmtMin(mes.secs)),
          row('Exercícios', hoje.n, sem.n, mes.n),
          row('Acertos à 1.ª tentativa', pct(hoje.ok, hoje.n), pct(sem.ok, sem.n), pct(mes.ok, mes.n)),
          row('Português (acertos)', pct(hoje.pt.ok, hoje.pt.n), pct(sem.pt.ok, sem.pt.n), pct(mes.pt.ok, mes.pt.n)),
          row('Matemática (acertos)', pct(hoje.mat.ok, hoje.mat.n), pct(sem.mat.ok, sem.mat.n), pct(mes.mat.ok, mes.mat.n)),
          row('Estudo do Meio (acertos)', pct(hoje.em.ok, hoje.em.n), pct(sem.em.ok, sem.em.n), pct(mes.em.ok, mes.em.n)),
          row('Dias com estudo', hoje.dias, sem.dias, mes.dias),
          row('Missões do Dia', hoje.missions, sem.missions, mes.missions)))),
    h('section', { class: 'card' }, h('h2', {}, 'Evolução semanal'), svgEl(`<div>${weeklyChart(weekly(8))}</div>`), monthly()),
    h('section', { class: 'card' }, h('h2', {}, 'Recomendações de estudo'), h('ul', { class: 'recs' }, recommendations().map(r => h('li', {}, r)))),
    h('section', { class: 'card' }, h('h2', {}, 'Conteúdos'),
      h('div', { class: 'two-cols' },
        h('div', {}, h('h3', {}, '✅ Dominados'), listTopics('dominado')),
        h('div', {}, h('h3', {}, '⚠️ Precisam de revisão'), listTopics('rever')))),
    h('p', { class: 'muted small' }, `Nota: «acertos à 1.ª tentativa» só conta respostas certas sem pistas nem explicação. Estrelas atuais: ${s.rewards.stars}. Versão ${APP_VERSION}.`));
}
function monthly() {
  const s = getState(); const months = {};
  for (const [d, st] of Object.entries(s.days)) { const k = d.slice(0, 7); months[k] = months[k] || { n: 0, ok: 0, secs: 0 }; months[k].n += st.n; months[k].ok += st.ok; months[k].secs += st.secs; }
  const ks = Object.keys(months).sort().slice(-6);
  if (!ks.length) return null;
  return h('table', { class: 'tbl small' }, h('thead', {}, h('tr', {}, h('th', {}, 'Mês'), h('th', {}, 'Tempo'), h('th', {}, 'Exercícios'), h('th', {}, 'Acertos'))),
    h('tbody', {}, ks.map(k => row(k, fmtMin(months[k].secs), months[k].n, pct(months[k].ok, months[k].n)))));
}
function listTopics(code) {
  const ts = TOPICOS.filter(t => status(t.id).code === code);
  return ts.length ? h('ul', {}, ts.map(t => h('li', {}, `${t.emoji} ${t.nome} (${mastery(t.id)}%)`))) : h('p', { class: 'muted' }, 'Nenhum, por enquanto.');
}
const row = (...cells) => h('tr', {}, cells.map((c, i) => h(i ? 'td' : 'th', {}, c)));

// ---------- Matérias ----------
function materias(b) {
  const s = getState();
  b.append(h('p', { class: 'muted' }, 'Ative apenas as matérias já lecionadas na escola. As desativadas não aparecem à criança (nem na Missão do Dia nem nas revisões). Os conteúdos marcados como «extensão» não fazem parte das Aprendizagens Essenciais do 2.º ano.'));
  for (const disc of Object.keys(DISCIPLINAS)) {
    const card = h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', {}, `${DISCIPLINAS[disc].emoji} ${DISCIPLINAS[disc].nome}`),
      h('div', { class: 'row gap' }, h('button', { class: 'btn small', type: 'button', onclick: () => setAll(disc, true) }, 'Ativar todas'), h('button', { class: 'btn small ghost', type: 'button', onclick: () => setAll(disc, false) }, 'Desativar todas'))));
    for (const tema of temasDe(disc)) {
      card.append(h('h3', {}, tema), h('table', { class: 'tbl topics' }, h('thead', {}, h('tr', {}, h('th', {}, 'Lecionada'), h('th', {}, 'Tema'), h('th', {}, 'Estado'), h('th', {}, 'Nível'), h('th', {}, 'Exerc.'), h('th', {}, 'Acertos'))),
        h('tbody', {}, TOPICOS.filter(t => t.disc === disc && t.tema === tema).map(t => {
          const st = s.topics[t.id];
          const cb = h('input', { type: 'checkbox', checked: isEnabled(t.id) || null, 'aria-label': 'Lecionada: ' + t.nome, onchange: () => { s.settings.enabledTopics[t.id] = cb.checked; save(); toast(cb.checked ? 'Tema ativado' : 'Tema bloqueado'); } });
          return h('tr', {}, h('td', {}, cb), h('td', {}, `${t.emoji} ${t.nome}`, t.ext ? h('span', { class: 'tag ext' }, 'extensão') : null, h('div', { class: 'muted tiny' }, t.ae)),
            h('td', { style: { color: status(t.id).color } }, status(t.id).label), h('td', {}, st ? st.level : '—'), h('td', {}, st ? st.n : 0), h('td', {}, st ? pct(st.ok, st.n) : '—'));
        }))));
    }
    b.append(card);
  }
  function setAll(disc, v) { TOPICOS.filter(t => t.disc === disc && (!t.ext || !v)).forEach(t => (s.settings.enabledTopics[t.id] = v)); save(true); paisScreen(clear(b.parentElement), 'materias'); }
}

// ---------- TPC ----------
function tpc(b) {
  const s = getState();
  const disc = h('select', { class: 'inp' }, h('option', { value: 'ambas' }, 'Português e Matemática'), h('option', { value: 'pt' }, 'Português'), h('option', { value: 'mat' }, 'Matemática'));
  const topicsBox = h('div', { class: 'checks' });
  const drawTopics = () => {
    clear(topicsBox);
    TOPICOS.filter(t => (disc.value === 'ambas' || t.disc === disc.value) && t.id !== 'pt.escrita').forEach(t => topicsBox.append(
      h('label', { class: 'check' + (isEnabled(t.id) ? '' : ' off') }, h('input', { type: 'checkbox', value: t.id }), ` ${t.emoji} ${t.nome}`, isEnabled(t.id) ? '' : ' (bloqueado)')));
  };
  disc.onchange = drawTopics; drawTopics();
  const count = h('input', { type: 'number', min: 3, max: 40, value: 10, class: 'inp small' });
  const dur = h('select', { class: 'inp' }, [['', '— calcular pelo n.º de exercícios —'], [5, '5 minutos'], [10, '10 minutos'], [15, '15 minutos'], [20, '20 minutos'], [30, '30 minutos']].map(([v, l]) => h('option', { value: v }, l)));
  const est = h('span', { class: 'muted' });
  const updEst = () => { est.textContent = `≈ ${Math.ceil(Number(count.value || 0) * SEG_POR_EXERCICIO / 60)} min`; };
  count.oninput = updEst; dur.onchange = () => { if (dur.value) count.value = Math.round(dur.value * 60 / SEG_POR_EXERCICIO); updEst(); }; updEst();
  const level = h('select', { class: 'inp' }, h('option', { value: 'auto' }, 'Automático (adaptado à criança)'), h('option', { value: '1' }, 'Nível 1 — iniciação'), h('option', { value: '2' }, 'Nível 2 — intermédio'), h('option', { value: '3' }, 'Nível 3 — desafio'));
  const title = h('input', { class: 'inp', type: 'text', placeholder: 'Ex.: Ficha de revisão — adição e sílabas' });
  const writing = h('input', { type: 'checkbox' });
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Criar ficha de TPC'),
    field('Título', title), field('Disciplina', disc), h('div', { class: 'field' }, h('span', {}, 'Matérias (escolha uma ou mais)'), topicsBox),
    h('div', { class: 'row gap wrap' }, field('N.º de exercícios', count, est), field('Duração aproximada', dur), field('Dificuldade', level)),
    h('label', { class: 'check' }, writing, ' Acrescentar uma pergunta de escrita livre (revista por si)'),
    h('div', { class: 'row gap wrap' },
      h('button', { class: 'btn primary', type: 'button', onclick: () => make(false) }, '✅ Criar ficha interativa'),
      h('button', { class: 'btn', type: 'button', onclick: () => make(true) }, '🖨️ Criar e imprimir (com soluções)'))));
  function make(print) {
    let topics = [...topicsBox.querySelectorAll('input:checked')].map(i => i.value);
    if (!topics.length) { toast('Escolha pelo menos uma matéria.'); return; }
    const n = Math.max(1, Math.min(40, Number(count.value) || 10));
    const hw = createHW({ title: title.value.trim() || `Ficha de ${new Date().toLocaleDateString('pt-PT')}`, topics, count: n, level: level.value, includeWriting: writing.checked });
    toast('Ficha criada! Já aparece em «Trabalhos de Casa».');
    if (print) printHW(hw);
    paisScreen(clear(b.parentElement), 'tpc');
  }
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Histórico de TPC'),
    s.hw.length ? h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, h('th', {}, 'Ficha'), h('th', {}, 'Criada'), h('th', {}, 'Estado'), h('th', {}, 'Resultado'), h('th', {}, ''))),
      h('tbody', {}, s.hw.map(hw => h('tr', {}, h('td', {}, hw.title), h('td', {}, new Date(hw.created).toLocaleDateString('pt-PT')),
        h('td', {}, hw.done ? `Feita ${new Date(hw.doneAt).toLocaleDateString('pt-PT')}` : 'Por fazer'),
        h('td', {}, hw.done ? `${hw.score ?? '—'}% à 1.ª · ${fmtMin(hw.secs || 0)}` : '—'),
        h('td', { class: 'actions' },
          hw.done ? h('button', { class: 'btn small ghost', type: 'button', onclick: () => showResults(hw) }, 'Ver') : null,
          h('button', { class: 'btn small ghost', type: 'button', onclick: () => printHW(hw) }, '🖨️'),
          h('button', { class: 'btn small ghost', type: 'button', 'aria-label': 'Apagar', onclick: async () => { if (await confirmBox('Apagar esta ficha?', 'Apagar')) { s.hw.splice(s.hw.indexOf(hw), 1); save(true); paisScreen(clear(b.parentElement), 'tpc'); } } }, '🗑️'))))))
      : h('p', { class: 'muted' }, 'Ainda não há fichas.')));
}
function showResults(hw) {
  modal(h('div', {}, h('h2', {}, hw.title), h('ol', { class: 'results' }, (hw.results || []).map(r => h('li', {}, `${r.ok === null ? '📝' : r.ok ? '✅' : '🔁'} ${r.prompt}`, r.ok === false ? h('small', { class: 'muted' }, ' — precisou de ajuda') : null))),
    h('p', { class: 'muted small' }, '✅ certo à primeira · 🔁 com pistas/explicação · 📝 escrita livre (ver Correções)')));
}

// ---------- Correções (escrita livre) ----------
function correcoes(b) {
  const s = getState();
  const pend = s.reviews.filter(r => r.status === 'pending'), done = s.reviews.filter(r => r.status !== 'pending').slice(0, 20);
  b.append(h('p', { class: 'muted' }, 'Os textos livres não são classificados automaticamente. Leia-os com a criança, valorize o esforço e deixe um recado — a criança vê-o no ecrã inicial.'));
  if (!pend.length) b.append(h('section', { class: 'card' }, h('p', {}, 'Não há textos por rever. 🎉')));
  for (const r of pend) {
    const fbk = h('textarea', { class: 'inp', rows: 2, placeholder: 'Recado para a criança (ex.: Adorei a tua história! Atenção à letra maiúscula no início das frases.)' });
    const stars = h('select', { class: 'inp small' }, [1, 2, 3].map(n => h('option', { value: n }, '⭐'.repeat(n))));
    b.append(h('section', { class: 'card' }, h('p', { class: 'muted small' }, new Date(r.t).toLocaleString('pt-PT') + (r.source ? ` · ${r.source}` : '')),
      h('p', {}, h('b', {}, r.prompt)), r.criterios ? h('p', { class: 'small' }, '🔎 O que verificar: ' + r.criterios) : '', h('blockquote', { class: 'kid-text' }, r.text), field('Recado', fbk), field('Estrelas de esforço', stars),
      h('button', { class: 'btn primary', type: 'button', onclick: () => { r.status = 'reviewed'; r.feedback = fbk.value.trim(); r.stars = Number(stars.value); r.seen = false; s.rewards.stars += r.stars; save(true); toast('Revisto!'); paisScreen(clear(b.parentElement), 'correcoes'); } }, 'Marcar como revisto')));
  }
  if (done.length) b.append(h('section', { class: 'card' }, h('h2', {}, 'Já revistos'), done.map(r => h('details', {}, h('summary', {}, `${new Date(r.t).toLocaleDateString('pt-PT')} — ${r.prompt}`), h('blockquote', { class: 'kid-text' }, r.text), r.feedback ? h('p', {}, '💬 ' + r.feedback) : null))));
}

// ---------- Conteúdos personalizados ----------
function conteudos(b) {
  const s = getState();
  // Palavras
  const w = h('input', { class: 'inp', placeholder: 'palavra (ex.: tartaruga)' });
  const syl = h('input', { class: 'inp', placeholder: 'sílabas com hífen (ex.: tar-ta-ru-ga)' });
  const ton = h('input', { class: 'inp small', type: 'number', min: 1, value: 1 });
  const emo = h('input', { class: 'inp small', placeholder: '🐢', maxlength: 4 });
  const pl = h('input', { class: 'inp', placeholder: 'plural (opcional)' });
  const g = h('select', { class: 'inp small' }, h('option', { value: 'm' }, 'masculino'), h('option', { value: 'f' }, 'feminino'));
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Acrescentar palavras'),
    h('p', { class: 'muted' }, 'As palavras novas passam a aparecer nos exercícios de sílabas, sílaba tónica, ditado, imagens, alfabeto e plural.'),
    h('div', { class: 'row gap wrap' }, field('Palavra', w), field('Divisão silábica', syl), field('Sílaba tónica (n.º)', ton), field('Imagem (emoji)', emo), field('Plural', pl), field('Género', g)),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const word = w.value.trim().toLowerCase(), parts = syl.value.trim().toLowerCase().split('-').filter(Boolean);
      if (!word || parts.join('') !== word) { toast('A divisão silábica tem de reconstruir a palavra (ex.: ga-to → gato).'); return; }
      const t = Number(ton.value) - 1;
      if (t < 0 || t >= parts.length) { toast('Indique o número da sílaba tónica (1 = primeira).'); return; }
      if (s.custom.palavras.some(p => p.w === word)) { toast('Essa palavra já existe.'); return; }
      s.custom.palavras.push({ w: word, s: parts, t, e: emo.value.trim() || '📝', pl: pl.value.trim() || null, g: g.value, custom: true });
      save(true); setCustom(s.custom); toast('Palavra acrescentada.'); paisScreen(clear(b.parentElement), 'conteudos');
    } }, 'Acrescentar palavra'),
    s.custom.palavras.length ? h('ul', { class: 'chips-list' }, s.custom.palavras.map(p => h('li', {}, `${p.e} ${p.s.join('-')}`, h('button', { class: 'btn tiny ghost', type: 'button', 'aria-label': 'Remover', onclick: () => { s.custom.palavras.splice(s.custom.palavras.indexOf(p), 1); save(true); setCustom(s.custom); paisScreen(clear(b.parentElement), 'conteudos'); } }, '✕')))) : null));
  // Exercícios
  const topic = h('select', { class: 'inp' }, TOPICOS.map(t => h('option', { value: t.id }, `${DISCIPLINAS[t.disc].emoji} ${t.nome}`)));
  const type = h('select', { class: 'inp small' }, h('option', { value: 'choice' }, 'Escolha múltipla'), h('option', { value: 'input' }, 'Resposta escrita'));
  const q = h('input', { class: 'inp', placeholder: 'Pergunta' });
  const a = h('input', { class: 'inp', placeholder: 'Resposta certa' });
  const wrong = h('input', { class: 'inp', placeholder: 'Opções erradas, separadas por ; (só escolha múltipla)' });
  const expl = h('input', { class: 'inp', placeholder: 'Explicação (opcional)' });
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Acrescentar exercícios'),
    h('p', { class: 'muted' }, 'Os seus exercícios aparecem misturados com os gerados automaticamente no tema escolhido (cerca de 1 em cada 3 vezes).'),
    field('Tema', topic), field('Tipo', type), field('Pergunta', q), field('Resposta certa', a), field('Opções erradas', wrong), field('Explicação', expl),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const opts = wrong.value.split(';').map(x => x.trim()).filter(Boolean);
      if (!q.value.trim() || !a.value.trim()) { toast('Escreva a pergunta e a resposta.'); return; }
      if (type.value === 'choice' && !opts.length) { toast('Indique pelo menos uma opção errada.'); return; }
      s.custom.exercicios.push({ id: Date.now().toString(36), topic: topic.value, type: type.value, prompt: q.value.trim(), answer: a.value.trim(), options: [a.value.trim(), ...opts], explain: expl.value.trim() || undefined });
      save(true); setCustom(s.custom); toast('Exercício acrescentado.'); paisScreen(clear(b.parentElement), 'conteudos');
    } }, 'Acrescentar exercício'),
    s.custom.exercicios.length ? h('ul', {}, s.custom.exercicios.map(x => h('li', {}, `${TOPICO[x.topic]?.nome}: ${x.prompt} → ${x.answer} `, h('button', { class: 'btn tiny ghost', type: 'button', onclick: () => { s.custom.exercicios.splice(s.custom.exercicios.indexOf(x), 1); save(true); setCustom(s.custom); paisScreen(clear(b.parentElement), 'conteudos'); } }, '✕')))) : null));
}

// ---------- Definições ----------
function definicoes(b) {
  const s = getState(), st = s.settings;
  const name = h('input', { class: 'inp', value: s.profile.name, placeholder: 'Nome da criança (opcional, só neste dispositivo)' });
  const sess = num(st.sessionMin, 5, 60), goal = num(st.dailyGoalMin, 5, 60);
  const chk = (k, l) => h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: st[k] || null, onchange: (e) => { st[k] = e.target.checked; save(); applySettings(); } }), ' ' + l);
  const vi = voiceInfo();
  b.append(h('section', { class: 'card' }, h('h2', {}, 'Criança e sessões'),
    field('Nome', name), field('Duração da Missão do Dia (minutos)', sess), field('Objetivo diário de estudo (minutos)', goal),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      s.profile.name = name.value.trim().slice(0, 30); st.sessionMin = clamp(sess.value, 5, 60); st.dailyGoalMin = clamp(goal.value, 5, 60); save(true); toast('Guardado.');
    } }, 'Guardar')),
    h('section', { class: 'card' }, h('h2', {}, 'Som, voz e animações'),
      chk('sound', 'Sons'), chk('friends', 'Os amigos do mascote aparecem de vez em quando nas sessões'), chk('animations', 'Animações e confettis'), chk('tts', 'Botões «Ouvir» (enunciados, ditados, histórias)'), chk('autoVoz', 'Leitura automática (a voz começa sem carregar em «Ouvir») — desligada por omissão'), chk('bigText', 'Letra maior'),
      h('p', { class: vi.ok ? 'muted' : 'warn' }, vi.msg),
      vozesPanel()),
    h('section', { class: 'card' }, h('h2', {}, 'PIN'), h('button', { class: 'btn', type: 'button', onclick: () => { setPin(null); sessionStorage.removeItem(UNLOCK_KEY); location.hash = '#/pais'; window.dispatchEvent(new HashChangeEvent('hashchange')); } }, 'Alterar PIN')));
}
const num = (v, min, max) => h('input', { class: 'inp small', type: 'number', min, max, value: v });
const clamp = (v, a, b) => Math.max(a, Math.min(b, Number(v) || a));
function field(label, input, extra) { return h('label', { class: 'field' }, h('span', {}, label), input, extra || null); }

// ---------- Dados ----------
function dados(b) {
  const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'inp' });
  b.append(
    h('section', { class: 'card' }, h('h2', {}, 'Cópia de segurança'),
      h('p', {}, 'Todo o progresso fica guardado apenas neste dispositivo. Faça uma cópia de segurança regularmente (por exemplo, uma vez por semana) e guarde-a em «Ficheiros», iCloud Drive ou no computador.'),
      h('button', { class: 'btn primary', type: 'button', onclick: () => { downloadFile(`tito-copia-${today()}.json`, exportJSON()); getState().lastBackup = Date.now(); save(); } }, '⬇️ Exportar cópia de segurança'),
      h('p', { class: 'muted small' }, getState().lastBackup ? `Última cópia: ${new Date(getState().lastBackup).toLocaleString('pt-PT')}` : 'Ainda não foi feita nenhuma cópia.'),
      h('h3', {}, 'Recuperar uma cópia'), file,
      h('button', { class: 'btn', type: 'button', onclick: async () => {
        const f = file.files[0]; if (!f) { toast('Escolha o ficheiro .json primeiro.'); return; }
        if (!(await confirmBox('Recuperar esta cópia substitui todo o progresso atual deste dispositivo. Continuar?', 'Recuperar'))) return;
        try { importJSON(await f.text()); applySettings(); toast('Cópia recuperada com sucesso!'); paisScreen(clear(b.parentElement), 'resumo'); }
        catch (e) { toast('Erro: ' + e.message, 4000); }
      } }, '⬆️ Recuperar cópia')),
    h('section', { class: 'card' }, h('h2', {}, 'Relatórios'),
      h('button', { class: 'btn', type: 'button', onclick: () => downloadFile(`tito-relatorio-${today()}.html`, reportHTML(), 'text/html') }, '📄 Exportar relatório de evolução (HTML)'), ' ',
      h('button', { class: 'btn', type: 'button', onclick: () => downloadFile(`tito-historico-${today()}.csv`, historyCSV(), 'text/csv') }, '📈 Exportar histórico (CSV)')),
    h('section', { class: 'card danger' }, h('h2', {}, 'Apagar tudo'),
      h('p', {}, 'Apaga o progresso de TODAS as crianças, as definições e o PIN deste dispositivo. Não pode ser desfeito — exporte primeiro uma cópia. (Para apagar só uma criança, use o separador «Crianças».)'),
      h('button', { class: 'btn danger', type: 'button', onclick: async () => {
        if (!(await confirmBox('Tem a certeza? Todo o progresso será apagado.', 'Continuar'))) return;
        if (!(await confirmBox('Última confirmação: apagar definitivamente?', 'Apagar tudo'))) return;
        resetAll(); sessionStorage.removeItem(UNLOCK_KEY); applySettings(); location.hash = '#/';
      } }, '🗑️ Apagar todos os dados')));
}
export function historyCSV() {
  const lines = ['data;hora;disciplina;tema;nivel;certo_a_primeira'];
  for (const x of getState().history.slice().reverse()) {
    const d = new Date(x.t); const t = TOPICO[x.topic];
    lines.push([today(d), d.toLocaleTimeString('pt-PT'), t ? DISCIPLINAS[t.disc].nome : '', t ? t.nome : x.topic, x.lvl, x.ok ? 'sim' : 'não'].join(';'));
  }
  return '﻿' + lines.join('\n');
}
export function reportHTML() {
  const s = getState(), sem = rangeStats(7), mes = rangeStats(30);
  const rows = TOPICOS.map(t => { const st = s.topics[t.id]; return `<tr><td>${DISCIPLINAS[t.disc].nome}</td><td>${esc(t.tema)}</td><td>${esc(t.nome)}</td><td>${status(t.id).label}</td><td>${st ? st.level : '—'}</td><td>${st ? st.n : 0}</td><td>${st ? pct(st.ok, st.n) : '—'}</td></tr>`; }).join('');
  return `<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><title>Relatório de evolução</title><style>body{font-family:system-ui,sans-serif;max-width:900px;margin:2em auto;color:#222}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:4px 6px;text-align:left;font-size:13px}h1{color:#2c62ad}</style></head><body>
  <h1>Relatório de evolução${s.profile.name ? ' — ' + esc(s.profile.name) : ''}</h1><p>Gerado em ${new Date().toLocaleString('pt-PT')}</p>
  <h2>Resumo</h2><ul><li>Últimos 7 dias: ${fmtMin(sem.secs)}, ${sem.n} exercícios, ${pct(sem.ok, sem.n)} certos à 1.ª tentativa (Português ${pct(sem.pt.ok, sem.pt.n)}, Matemática ${pct(sem.mat.ok, sem.mat.n)}).</li>
  <li>Últimos 30 dias: ${fmtMin(mes.secs)}, ${mes.n} exercícios, ${pct(mes.ok, mes.n)} certos à 1.ª tentativa; estudo em ${mes.dias} dias; ${mes.missions} Missões do Dia.</li>
  <li>Estrelas: ${s.rewards.stars} · Medalhas: ${s.rewards.medals.length} · TPC feitos: ${s.hw.filter(x => x.done).length}</li></ul>
  <h2>Recomendações</h2><ul>${recommendations().map(r => `<li>${esc(r)}</li>`).join('')}</ul>
  <h2>Por tema</h2><table><tr><th>Disciplina</th><th>Domínio</th><th>Tema</th><th>Estado</th><th>Nível</th><th>Exercícios</th><th>Acertos 1.ª</th></tr>${rows}</table>
  <h2>Trabalhos de casa</h2><ul>${s.hw.map(x => `<li>${esc(x.title)} — ${x.done ? `feito (${x.score ?? '—'}%)` : 'por fazer'}</li>`).join('') || '<li>Nenhum</li>'}</ul></body></html>`;
}
