// Leitor de sessões de exercícios.
// Modo «aprendizagem» (por omissão): corrige, dá pistas, explica passo a passo (com explicação alternativa)
// e propõe um exercício semelhante. Modo «avaliação»: simula uma ficha da escola — sem pistas nem correções
// durante a ficha; no fim mostra cada pergunta com a resposta certa e a explicação. Nunca penaliza.
import { h, clear, svgEl, confirmBox, voltar } from './dom.js';
import { renderExercise, passageEl, visualEl, speakBtn } from './renderers.js';
import { titoSVG, titoSays, pickFrase, speakerFor } from './mascot.js';
import { generate, check, answerText } from '../gen/index.js';
import { recordAttempt, levelOf, recentKeys } from '../core/adaptive.js';
import { getState, save } from '../core/store.js';
import { addStars, checkMedals } from '../core/rewards.js';
import { sfx, haptic } from '../core/audio.js';
import { TOPICO } from '../content/curriculo.js';

/** Remove elogios do início de uma explicação (para quando a criança errou). */
export const semElogio = (t) => String(t || '').replace(/^\s*(isso mesmo|muito bem|boa|exatamente|certo|fantástico|bravo|excelente|parabéns|acertaste)[!.,]+\s*/i, '').replace(/^./, c => c.toUpperCase());

function maxTries(e) {
  const n = e.type === 'choice' ? e.options.length : e.type === 'tap' && !e.multi ? e.tokens.filter(t => !/^[.!?,]$/.test(t)).length : 99;
  return n <= 2 ? 1 : n === 3 ? 2 : 3;
}

/** Cria (se necessário) o exercício para um «slot» da sessão. */
function materialize(slot) {
  if (slot.exercise) return slot.exercise;
  const lvl = slot.level || levelOf(slot.topic);
  slot.exercise = generate(slot.topic, lvl, { avoid: recentKeys(slot.topic), opts: slot.opts });
  if (slot.similarOf) slot.exercise.isSimilar = true;
  return slot.exercise;
}

/** Explicação alternativa genérica quando o exercício não traz uma. */
function altExplain(e) {
  if (e.explain2) return e.explain2;
  if (e.steps?.length) return 'Vamos devagar, um passo de cada vez: ' + e.steps.map(s => s.text).join(' → ');
  return null;
}

/**
 * @param {HTMLElement} root
 * @param {{title:string, slots:Array<{topic:string, level?:number, exercise?:object, opts?:object}>, onFinish?:Function,
 *   onExit?:Function, allowSimilar?:boolean, autoNext?:boolean, theme?:string, finishLabel?:string, finishTitle?:string,
 *   showSummary?:boolean, mode?:'aprendizagem'|'avaliacao', moment?:string}} cfg
 */
export function runSession(root, cfg) {
  const slots = cfg.slots.map(s => ({ ...s }));
  const results = [];
  const assessed = []; // modo avaliação: {e, r, ok}
  const evalMode = cfg.mode === 'avaliacao';
  let i = 0, starsEarned = 0;
  const levelChanges = [];
  const allowSimilar = !evalMode && cfg.allowSimilar !== false;
  const startT = Date.now();
  const failedAfterExplain = new Set(); // chaves de exercícios explicados (para explicação alternativa no parecido)

  const exit = async () => {
    if (results.length && !(await confirmBox('Queres mesmo sair? O que já fizeste fica guardado.', 'Sair'))) return;
    window.speechSynthesis?.cancel();
    save(true);
    cfg.onExit ? cfg.onExit(results) : voltar('#/');
  };

  function show() {
    if (i >= slots.length) return finish();
    const slot = slots[i];
    let e;
    try { e = materialize(slot); } catch (err) { console.error(err); i++; return show(); }
    let attempts = 0, usedHint = false, resolved = false;
    clear(root);
    const total = slots.length;
    const header = h('div', { class: 'ex-head ' + (cfg.theme || '') },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Sair', onclick: exit }, '✕'),
      h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': i },
        h('div', { class: 'bar', style: { width: `${(i / total) * 100}%` } })),
      evalMode ? h('span', { class: 'stars-pill' }, `${i + 1}/${total}`) : h('span', { class: 'stars-pill', 'aria-label': 'Estrelas nesta sessão' }, `⭐ ${starsEarned}`));
    const topic = TOPICO[e.topic];
    const tag = h('div', { class: 'ex-tag' }, cfg.title ? h('b', {}, cfg.title) : null, topic ? ` · ${topic.emoji} ${topic.nome}` : '', e.sub ? ` · ${e.sub}` : '', e.isSimilar ? ' · 🔁 parecido' : '');
    const promptEl = h('div', { class: 'prompt' }, h('span', { class: 'ptext' }, e.prompt), e.type !== 'dictation' ? speakBtn(e.prompt.replace(/___/g, '...'), '🔊') : null);
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const api = { submit: (r) => onAnswer(r), check: () => doCheck() };
    const w = renderExercise(e, api);
    const hintBtn = h('button', { class: 'btn ghost', type: 'button', onclick: () => showHint() }, '💡 Pista');
    const checkBtn = w.needsCheck ? h('button', { class: 'btn primary big', type: 'button', onclick: () => doCheck() }, w.checkLabel || (evalMode ? 'Responder ✔' : 'Verificar ✔')) : null;
    const actions = h('div', { class: 'ex-actions' }, e.type !== 'freewrite' && !evalMode ? hintBtn : null, checkBtn);
    const card = h('section', { class: 'ex-card' + (e.topic?.startsWith('em.') ? ' em' : '') },
      tag, e.passage ? passageEl(e.passage, { open: true }) : null, promptEl, visualEl(e.visual), w.el, actions, fb);
    root.append(header, card);
    const who = (m) => speakerFor(e.topic || '', m);

    function showHint() {
      usedHint = true;
      clear(fb).append(titoSays(`${pickFrase('hint')} ${e.hint}`, { mood: 'pensar', who: who('hint') }));
    }
    function doCheck() {
      if (resolved) return;
      if (w.isEmpty?.()) { clear(fb).append(titoSays(w.emptyMsg || 'Responde primeiro 🙂', { mood: 'pensar' })); return; }
      onAnswer(w.getResponse());
    }
    function onAnswer(r) {
      if (resolved) return;
      const res = check(e, r);
      if (res === null) return onFreeWrite(r);
      if (evalMode) return onEvaluated(r, res);
      if (res) return onCorrect();
      attempts++;
      sfx('retry'); haptic();
      w.markWrong?.(r);
      if (attempts < maxTries(e)) {
        const sp = who('retry');
        const msg = attempts === 1 && maxTries(e) > 2 ? pickFrase('retry', sp || undefined) : `${pickFrase('retry', sp || undefined)}<br><small>💡 ${e.hint}</small>`;
        if (attempts >= 2 || maxTries(e) === 2) usedHint = true;
        clear(fb).append(titoSays(msg, { mood: 'pensar', who: sp }));
        if (['input', 'dictation'].includes(e.type)) w.reset?.();
        return;
      }
      onExplain();
    }
    function finishExercise(firstTry, extra = {}) {
      resolved = true;
      w.lock?.();
      hintBtn.disabled = true; if (checkBtn) checkBtn.disabled = true;
      const change = recordAttempt(e.topic, firstTry, e.key, { level: e.level, sub: e.sub });
      if (change) levelChanges.push({ topic: e.topic, change });
      if (e.emItem) { const st = getState(); if (!st.seenItems.includes(e.emItem)) st.seenItems.push(e.emItem); }
      results.push({ topic: e.topic, key: e.key, prompt: e.prompt, ok: firstTry, attempts, sub: e.sub, ...extra });
      cfg.onExerciseDone?.(e, firstTry);
      save();
    }
    function onEvaluated(r, ok) {
      finishExercise(ok);
      assessed.push({ e, ok });
      sfx('tap');
      next();
    }
    function onCorrect() {
      const firstTry = attempts === 0 && !usedHint;
      sfx('ok'); haptic();
      const n = firstTry ? 2 : 1;
      addStars(n); starsEarned += n;
      if (e.isSimilar && firstTry) getState().rewards.recovered = (getState().rewards.recovered || 0) + 1;
      finishExercise(firstTry);
      w.showCorrect?.();
      const sp = who('ok');
      const msg = `${pickFrase(attempts ? 'ok2' : 'ok', sp || undefined)} <span class="earned">+${n} ⭐</span>`;
      clear(fb).append(titoSays(msg, { mood: 'festa', who: sp }), nextBtn());
      if (getState().settings.animations) burst(card);
      if (cfg.autoNext) setTimeout(next, 900);
    }
    function onExplain() {
      finishExercise(false);
      w.showCorrect?.();
      const alt = altExplain(e);
      // Se este já era o «parecido» de um exercício explicado, começa pela explicação alternativa.
      const useAltFirst = e.isSimilar && alt && failedAfterExplain.has(slot.similarOf);
      const steps = (e.steps || []).map(s => h('li', {}, h('span', { html: s.text }), visualEl(s.visual)));
      const main = h('p', { class: 'explain-main', html: semElogio(useAltFirst ? alt : e.explain) });
      const box = h('div', { class: 'explain' },
        titoSays(useAltFirst ? 'Vou explicar de outra maneira:' : pickFrase('explain'), { mood: 'calmo', who: who('explain') }),
        main,
        steps.length && !useAltFirst ? h('ol', { class: 'steps' }, steps) : null,
        alt && !useAltFirst ? h('button', { class: 'btn small ghost', type: 'button', onclick: (ev) => { ev.target.replaceWith(h('p', { class: 'explain-alt', html: '🔄 ' + semElogio(alt) })); } }, '🔄 Explica de outra maneira') : null,
        useAltFirst ? h('p', { class: 'muted small', html: e.explain }) : null,
        speakBtn([useAltFirst ? alt : e.explain, ...(e.steps || []).map(s => s.text)].join('. ').replace(/<[^>]+>/g, ''), '🔊 Ouvir a explicação'));
      clear(fb).append(box);
      failedAfterExplain.add(e.key);
      const canSimilar = allowSimilar && !e.isSimilar && !e.custom && e.type !== 'freewrite';
      if (canSimilar) {
        slots.splice(i + 1, 0, { topic: e.topic, level: e.level, opts: e.passage ? { textId: e.passage.id } : e.sub ? { sub: e.sub } : undefined, similarOf: e.key });
        fb.append(h('p', { class: 'similar-note' }, '🔁 ' + pickFrase('similar')), nextBtn('Percebi! Vamos ➜'));
      } else fb.append(nextBtn('Percebi! ➜'));
      fb.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }
    function onFreeWrite(text) {
      resolved = true; w.lock?.();
      const s = getState();
      s.reviews.unshift({ id: 'r' + Date.now(), t: Date.now(), topic: e.topic, prompt: e.prompt, text, status: 'pending', source: cfg.title || '', criterios: e.criterios || null });
      addStars(3); starsEarned += 3;
      results.push({ topic: e.topic, key: e.key, prompt: e.prompt, ok: null, attempts: 0 });
      if (evalMode) assessed.push({ e, ok: null });
      save(); sfx('win');
      if (evalMode) return next();
      clear(fb).append(titoSays(`Que bom! Escreveste a tua resposta. Um adulto vai lê-la contigo. <span class="earned">+3 ⭐</span>`, { mood: 'festa' }), nextBtn());
    }
    function next() { if (root.isConnected && slots[i] === slot) { i++; show(); window.scrollTo({ top: 0 }); } }
    function nextBtn(label = 'Continuar ➜') { const b = h('button', { class: 'btn primary big next', type: 'button', onclick: next }, label); setTimeout(() => b.focus(), 50); return b; }
    // Gancho para testes automáticos (não envia nada para fora; só expõe o exercício atual).
    window.__titoTest = { e, submit: (r) => onAnswer(r), next: () => next() };
    root.onkeydown = (ev) => { if (ev.key === 'Enter' && resolved && ev.target.tagName !== 'TEXTAREA') { ev.preventDefault(); next(); } };
  }

  function finish() {
    if (evalMode) {
      // Na avaliação também se ganham estrelas — pelo esforço e pelos acertos, sem penalizações.
      const n = assessed.filter(a => a.ok).length + Math.ceil(assessed.length / 2);
      addStars(n); starsEarned += n;
    }
    const novas = checkMedals();
    save(true);
    const summary = { results, stars: starsEarned, secs: Math.round((Date.now() - startT) / 1000), levelChanges, medals: novas, assessed };
    if (cfg.showSummary === false) return cfg.onFinish?.(summary);
    clear(root);
    const ok = results.filter(r => r.ok).length, n = results.filter(r => r.ok !== null).length;
    sfx('win');
    const correcao = evalMode ? h('section', { class: 'card correcao' }, h('h3', {}, '📋 Correção da ficha'),
      h('ol', {}, assessed.map(a => h('li', { class: a.ok === null ? 'open' : a.ok ? 'ok' : 'nok' },
        h('p', {}, h('b', {}, a.ok === null ? '📝 ' : a.ok ? '✅ ' : '🔎 '), a.e.prompt),
        a.ok === null ? h('p', { class: 'muted small' }, 'Resposta escrita: um adulto vai lê-la contigo.')
          : [!a.ok ? h('p', { class: 'sol' }, 'Resposta certa: ', h('b', {}, answerText(a.e))) : null, h('p', { class: 'muted small', html: a.ok ? a.e.explain : semElogio(a.e.explain) })])))) : null;
    root.append(h('section', { class: 'ex-card summary' },
      svgEl(`<div class="center">${titoSVG({ mood: 'festa', size: 130 })}</div>`),
      h('h2', {}, cfg.finishTitle || (evalMode ? 'Ficha terminada! 🎉' : 'Sessão terminada! 🎉')),
      h('p', { class: 'lead' }, n ? (evalMode ? `Acertaste ${ok} de ${n}. ${ok === n ? 'Perfeito!' : 'Vê a correção para aprenderes com as outras.'}` : `Acertaste ${ok} de ${n} à primeira. ${ok === n ? 'Perfeito!' : 'E aprendeste com os outros!'}`) : 'Muito bem!'),
      h('p', { class: 'big-stars' }, `+${starsEarned} ⭐`),
      levelChanges.filter(c => c.change > 0).map(c => h('p', { class: 'pill ok' }, `⬆️ Subiste de nível em «${TOPICO[c.topic].nome}»!`)),
      novas.map(m => h('p', { class: 'pill medal' }, `${m.emoji} Nova medalha: ${m.nome}!`)),
      cfg.extraSummary || null,
      h('div', { class: 'row center gap' }, h('button', { class: 'btn primary big', type: 'button', onclick: () => cfg.onFinish ? cfg.onFinish(summary) : voltar('#/') }, cfg.finishLabel || 'Continuar ➜'))),
    correcao || '');
    if (getState().settings.animations) burst(root.querySelector('.summary'), 30);
  }

  show();
}

/** Pequena celebração (confettis), respeitando «reduzir movimento». */
export function burst(el, n = 14) {
  if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = h('div', { class: 'confetti', 'aria-hidden': 'true' });
  const colors = ['#ffd166', '#06d6a0', '#118ab2', '#ef476f', '#8e6cc4'];
  for (let k = 0; k < n; k++) {
    const p = h('i', { style: { left: `${10 + Math.random() * 80}%`, background: colors[k % 5], animationDelay: `${Math.random() * 0.2}s`, '--dx': `${(Math.random() - 0.5) * 160}px` } });
    layer.append(p);
  }
  el.style.position = el.style.position || 'relative';
  el.append(layer);
  setTimeout(() => layer.remove(), 1600);
}
