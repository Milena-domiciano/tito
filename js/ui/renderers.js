// Componentes interativos para cada tipo de exercício.
// Todas as interações de arrastar têm alternativa por toques (tocar para escolher, tocar para colocar).
import { h, svgEl, esc } from './dom.js';
import { visualHTML, clockSVG, coinSVG } from './visuals.js';
import { speak, sfx, ttsAvailable } from '../core/audio.js';
import { moneyLabel, euros, shuffle, shuffleDifferent, makeRng } from '../gen/util.js';

const rng = () => makeRng(Math.floor(Math.random() * 1e9));

// ---------- Arrastar e largar (pointer events, funciona com rato e dedo) ----------
function enableDrag(el, onDrop) {
  let ghost = null, sx = 0, sy = 0, moved = false;
  el.addEventListener('pointerdown', (ev) => {
    if (el.disabled) return;
    sx = ev.clientX; sy = ev.clientY; moved = false;
    const move = (e) => {
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return;
      if (!moved) {
        moved = true;
        ghost = el.cloneNode(true); ghost.classList.add('drag-ghost');
        document.body.append(ghost);
      }
      ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
      document.querySelectorAll('.dropzone.over').forEach(z => z.classList.remove('over'));
      ghost.style.display = 'none';
      const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.dropzone');
      ghost.style.display = '';
      z?.classList.add('over');
    };
    const up = (e) => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      if (!moved) return;
      ghost?.remove(); ghost = null;
      document.querySelectorAll('.dropzone.over').forEach(z => z.classList.remove('over'));
      const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.dropzone');
      el._suppressClick = true; setTimeout(() => { el._suppressClick = false; }, 50);
      if (z) onDrop(z);
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
}
const onTap = (el, fn) => el.addEventListener('click', (e) => { if (el._suppressClick) return; fn(e); });

function speakBtn(text, label = '🔊 Ouvir') {
  if (!ttsAvailable()) return null;
  return h('button', { class: 'btn small sound', type: 'button', 'aria-label': 'Ouvir', onclick: () => speak(text) }, label);
}

// ---------- Teclado numérico grande ----------
function keypad(input, onEnter) {
  const kp = h('div', { class: 'keypad', 'aria-label': 'Teclado numérico' });
  for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✔']) {
    kp.append(h('button', { type: 'button', class: 'key' + (k === '✔' ? ' ok' : ''), onclick: () => {
      sfx('tap');
      if (k === '⌫') input.value = input.value.slice(0, -1);
      else if (k === '✔') onEnter();
      else if (input.value.length < 5) input.value += k;
      input.dispatchEvent(new Event('input'));
    } }, k));
  }
  return kp;
}

export function renderExercise(e, api) {
  const R = RENDER[e.type];
  if (!R) return { el: h('p', {}, 'Tipo de exercício desconhecido.'), needsCheck: false, getResponse: () => null };
  return R(e, api);
}

const RENDER = {
  choice(e, api) {
    const grid = h('div', { class: 'choices' + (e.bigOptions ? ' big' : '') + (e.options.length === 4 ? ' four' : '') });
    let picked = null;
    const btns = e.options.map((o, i) => {
      const b = h('button', { type: 'button', class: 'choice' + (e.emojiOptions ? ' emoji' : ''), 'aria-pressed': api.exam ? 'false' : null, onclick: () => {
        if (b.disabled) return;
        if (api.exam) { picked = picked === i ? null : i; btns.forEach((x, k) => { x.classList.toggle('picked', k === picked); x.setAttribute('aria-pressed', String(k === picked)); }); sfx('tap'); api.changed?.(); return; }
        api.submit(i);
      } }, o);
      grid.append(b); return b;
    });
    return {
      el: grid, needsCheck: false, getResponse: () => picked, isEmpty: () => picked == null,
      setResponse(v) { picked = v; btns.forEach((x, k) => x.classList.toggle('picked', k === v)); },
      markWrong(i) { btns[i].classList.add('tried'); btns[i].disabled = true; },
      showCorrect() { btns[e.answer].classList.add('correct'); btns.forEach(b => (b.disabled = true)); },
      lock() { btns.forEach(b => (b.disabled = true)); },
    };
  },

  input(e, api) {
    const numeric = e.inputMode === 'numeric' && !api.exam;
    const inp = h('input', { class: 'answer-input', type: 'text', inputmode: e.inputMode === 'numeric' ? (api.exam ? 'decimal' : 'none') : 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false',
      'aria-label': 'Resposta', readonly: numeric ? true : null, enterkeyhint: 'done' });
    if (api.exam) inp.addEventListener('input', () => api.changed?.());
    inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') api.check(); });
    const wrap = h('div', { class: 'input-wrap' }, inp);
    if (numeric) {
      // Permitir também teclado físico (computador)
      inp.addEventListener('keydown', (ev) => {
        if (/^\d$/.test(ev.key) && inp.value.length < 5) { inp.value += ev.key; ev.preventDefault(); }
        else if (ev.key === 'Backspace') { inp.value = inp.value.slice(0, -1); ev.preventDefault(); }
      });
      wrap.append(keypad(inp, () => api.check()));
    }
    if (!api.exam) setTimeout(() => { if (!numeric) inp.focus(); else inp.focus({ preventScroll: true }); }, 50);
    return { el: wrap, needsCheck: !numeric, getResponse: () => inp.value, reset() { inp.value = ''; }, isEmpty: () => !inp.value.trim(),
      showCorrect() { inp.value = String(e.answer); inp.classList.add('correct'); }, lock() { inp.disabled = true; wrap.querySelector('.keypad')?.remove(); } };
  },

  dictation(e, api) {
    const inp = h('input', { class: 'answer-input', type: 'text', autocomplete: 'off', autocorrect: 'off', autocapitalize: e.sentence ? 'sentences' : 'off', spellcheck: 'false', 'aria-label': 'Escreve aqui', enterkeyhint: 'done' });
    inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') api.check(); });
    const has = ttsAvailable();
    const box = h('div', { class: 'dictation' },
      has ? h('div', { class: 'row center gap' },
        h('button', { class: 'btn big sound', type: 'button', onclick: () => speak(e.speak) }, '🔊 Ouvir'),
        h('button', { class: 'btn sound', type: 'button', onclick: () => speak(e.speak, { rate: 0.6 }) }, '🐢 Devagar'))
        : h('div', { class: 'note' }, 'Este dispositivo não tem voz disponível. Pede a um adulto para ler: ',
          h('button', { class: 'btn small', type: 'button', onclick: (ev) => { ev.target.textContent = e.speak; } }, 'mostrar ao adulto')),
      inp);
    if (has) setTimeout(() => speak(e.speak, { auto: true }), 350);
    if (!api.exam) setTimeout(() => inp.focus(), 60);
    return { el: box, needsCheck: true, getResponse: () => inp.value, reset() { inp.value = ''; }, isEmpty: () => !inp.value.trim(),
      showCorrect() { inp.value = e.answer; inp.classList.add('correct'); }, lock() { inp.disabled = true; } };
  },

  order(e) {
    const items = shuffleDifferent(rng(), e.items.map((t, i) => ({ t, i })));
    const pool = h('div', { class: 'tiles pool dropzone', 'data-zone': 'pool' });
    const ans = h('div', { class: 'tiles answer dropzone' + (e.wordTiles ? ' sentence' : ''), 'data-zone': 'ans', 'aria-label': 'A tua ordem' });
    const placed = [];
    const render = () => {
      ans.innerHTML = ''; pool.innerHTML = '';
      if (!placed.length) ans.append(h('span', { class: 'placeholder' }, 'Toca (ou arrasta) pela ordem certa'));
      placed.forEach((it, k) => ans.append(tile(it, true, k)));
      items.filter(it => !placed.includes(it)).forEach(it => pool.append(tile(it, false)));
    };
    const tile = (it, inAns, k) => {
      const b = h('button', { type: 'button', class: 'tile' }, inAns && !e.wordTiles ? h('small', {}, (k + 1) + '. ') : null, it.t);
      onTap(b, () => { sfx('tap'); if (inAns) placed.splice(placed.indexOf(it), 1); else placed.push(it); render(); });
      enableDrag(b, (z) => {
        if (z.dataset.zone === 'ans' && !inAns) placed.push(it);
        else if (z.dataset.zone === 'pool' && inAns) placed.splice(placed.indexOf(it), 1);
        render();
      });
      return b;
    };
    render();
    return { el: h('div', { class: 'order' }, ans, pool), needsCheck: true, getResponse: () => placed.map(p => p.t), isEmpty: () => placed.length < e.items.length,
      emptyMsg: 'Coloca todos os elementos primeiro.', reset() { placed.length = 0; render(); },
      showCorrect() { placed.length = 0; e.items.forEach((t) => placed.push(items.find(x => x.t === t && !placed.includes(x)))); render(); ans.classList.add('correct'); },
      lock() { ans.querySelectorAll('button').forEach(b => (b.disabled = true)); pool.querySelectorAll('button').forEach(b => (b.disabled = true)); } };
  },

  match(e) {
    const right = shuffleDifferent(rng(), e.pairs.map(p => p[1]));
    const assign = new Array(e.pairs.length).fill(null);
    let sel = null;
    const COLORS = ['#ffd166', '#8ecae6', '#b8e0a0', '#f4a6c0', '#cdb4f6'];
    const L = h('div', { class: 'mcol' }), Rr = h('div', { class: 'mcol' });
    const lbtns = e.pairs.map((p, i) => {
      const b = h('button', { type: 'button', class: 'mitem dropzone' + (e.emojiLeft ? ' emoji' : ''), 'data-zone': 'l' + i }, p[0]);
      onTap(b, () => { sfx('tap'); sel = i; paint(); });
      L.append(b); return b;
    });
    const rbtns = right.map((t) => {
      const b = h('button', { type: 'button', class: 'mitem' }, t);
      onTap(b, () => {
        if (sel == null) { b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 400); return; }
        sfx('tap'); const prev = assign.indexOf(t); if (prev >= 0) assign[prev] = null;
        assign[sel] = t; sel = assign.findIndex(x => x == null); if (sel < 0) sel = null; paint();
      });
      enableDrag(b, (z) => {
        const i = Number((z.dataset.zone || '').slice(1));
        if (!z.dataset.zone?.startsWith('l')) return;
        const prev = assign.indexOf(t); if (prev >= 0) assign[prev] = null;
        assign[i] = t; paint();
      });
      Rr.append(b); return b;
    });
    const paint = () => {
      lbtns.forEach((b, i) => { b.style.background = assign[i] ? COLORS[i % 5] : ''; b.classList.toggle('sel', sel === i); });
      rbtns.forEach((b, k) => { const i = assign.indexOf(right[k]); b.style.background = i >= 0 ? COLORS[i % 5] : ''; });
    };
    sel = 0; paint();
    return { el: h('div', {}, h('p', { class: 'help' }, 'Toca num elemento da esquerda e depois no par da direita (ou arrasta).'), h('div', { class: 'match' }, L, Rr)),
      needsCheck: true, getResponse: () => assign.slice(), isEmpty: () => assign.some(x => x == null), emptyMsg: 'Liga todos os pares primeiro.',
      reset() { assign.fill(null); sel = 0; paint(); },
      showCorrect() { e.pairs.forEach((p, i) => (assign[i] = p[1])); sel = null; paint(); },
      lock() { [...lbtns, ...rbtns].forEach(b => (b.disabled = true)); } };
  },

  tap(e, api) {
    const chosen = new Set();
    const box = h('div', { class: 'taps' + (e.inline ? ' inline' : '') });
    const btns = e.tokens.map((t, i) => {
      const isPunct = /^[.!?,]$/.test(t);
      const b = h('button', { type: 'button', class: 'tapitem' + (isPunct ? ' punct' : ''), disabled: isPunct || null, onclick: () => {
        sfx('tap');
        if (!e.multi && api.exam) { chosen.clear(); chosen.add(i); btns.forEach((x, k) => x.classList.toggle('on', k === i)); api.changed?.(); return; }
        if (!e.multi) { api.submit([i]); return; }
        chosen.has(i) ? chosen.delete(i) : chosen.add(i);
        b.classList.toggle('on', chosen.has(i));
      } }, t);
      box.append(b); return b;
    });
    return { el: box, needsCheck: !!e.multi, getResponse: () => [...chosen], isEmpty: () => e.multi && chosen.size === 0, emptyMsg: 'Toca pelo menos numa palavra.',
      reset() { chosen.clear(); btns.forEach(b => b.classList.remove('on')); },
      markWrong(r) { if (!e.multi && r) { btns[r[0]].classList.add('tried'); } },
      showCorrect() { btns.forEach((b, i) => { b.classList.toggle('on', false); if (e.answer.includes(i)) b.classList.add('correct'); }); },
      lock() { btns.forEach(b => (b.disabled = true)); } };
  },

  sort(e) {
    const place = new Array(e.items.length).fill(null);
    let sel = null;
    const pool = h('div', { class: 'tiles pool dropzone', 'data-zone': 'pool' });
    const bins = e.categories.map((c, ci) => h('div', { class: 'bin dropzone', 'data-zone': 'b' + ci }, h('div', { class: 'bin-title' }, c), h('div', { class: 'bin-items' })));
    bins.forEach((b, ci) => onTap(b, () => { if (sel != null) { place[sel] = ci; sel = null; sfx('tap'); render(); } }));
    const render = () => {
      pool.innerHTML = '';
      bins.forEach(b => (b.querySelector('.bin-items').innerHTML = ''));
      e.items.forEach((it, i) => {
        const b = h('button', { type: 'button', class: 'tile' + (sel === i ? ' sel' : '') }, it.text);
        onTap(b, (ev) => { ev.stopPropagation(); sfx('tap'); if (place[i] != null) { place[i] = null; sel = i; } else sel = sel === i ? null : i; render(); });
        enableDrag(b, (z) => { const zn = z.dataset.zone; place[i] = zn === 'pool' ? null : Number(zn.slice(1)); sel = null; render(); });
        (place[i] == null ? pool : bins[place[i]].querySelector('.bin-items')).append(b);
      });
      if (!pool.children.length) pool.append(h('span', { class: 'placeholder' }, 'Tudo arrumado! Carrega em «Verificar».'));
    };
    render();
    return { el: h('div', { class: 'sort' }, h('p', { class: 'help' }, 'Toca num elemento e depois na caixa certa (ou arrasta).'), pool, h('div', { class: 'bins', style: { '--n': e.categories.length } }, bins)),
      needsCheck: true, getResponse: () => place.slice(), isEmpty: () => place.some(x => x == null), emptyMsg: 'Arruma todos os elementos primeiro.',
      reset() { place.fill(null); sel = null; render(); },
      showCorrect() { e.items.forEach((it, i) => (place[i] = it.cat)); sel = null; render(); },
      lock() { bins.forEach(b => b.querySelectorAll('button').forEach(x => (x.disabled = true))); } };
  },

  split(e) {
    const cuts = new Set();
    const row = h('div', { class: 'split', 'aria-label': 'Palavra para dividir' });
    const render = () => {
      row.innerHTML = '';
      [...e.word].forEach((ch, i) => {
        row.append(h('span', { class: 'letter' }, ch));
        if (i < e.word.length - 1) {
          const pos = i + 1;
          row.append(h('button', { type: 'button', class: 'sgap' + (cuts.has(pos) ? ' on' : ''), 'aria-label': `Separar depois de ${ch}`, onclick: () => { sfx('tap'); cuts.has(pos) ? cuts.delete(pos) : cuts.add(pos); render(); } }, cuts.has(pos) ? '-' : ''));
        }
      });
    };
    render();
    const preview = () => { let s = ''; [...e.word].forEach((c, i) => { s += c; if (cuts.has(i + 1)) s += '-'; }); return s; };
    return { el: h('div', {}, row, h('div', { class: 'row center' }, speakBtn(e.speak))), needsCheck: true, getResponse: () => [...cuts], isEmpty: () => cuts.size === 0, emptyMsg: 'Toca entre as letras para separar.',
      reset() { cuts.clear(); render(); }, showCorrect() { cuts.clear(); e.answer.forEach(c => cuts.add(c)); render(); row.classList.add('correct'); },
      lock() { row.querySelectorAll('button').forEach(b => (b.disabled = true)); }, preview };
  },

  clockset(e) {
    let hh = 12, mm = 0;
    const wrap = h('div', { class: 'clockset' });
    const face = h('div', { class: 'clockface' });
    const lbl = h('div', { class: 'clock-ctl' });
    const draw = () => {
      face.innerHTML = clockSVG(hh, mm, { interactive: true });
      const s = face.querySelector('svg');
      let dragging = null;
      const angle = (ev) => { const r = s.getBoundingClientRect(); const x = ev.clientX - r.left - r.width / 2, y = ev.clientY - r.top - r.height / 2; return (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360; };
      s.addEventListener('pointerdown', (ev) => {
        const t = ev.target.closest('[data-hand]');
        if (!t) return; dragging = t.dataset.hand; s.setPointerCapture(ev.pointerId); ev.preventDefault();
      });
      s.addEventListener('pointermove', (ev) => {
        if (!dragging) return;
        const a = angle(ev);
        if (dragging === 'm') { mm = (Math.round(a / 30) * 5) % 60; }
        else { hh = Math.round(a / 30) % 12 || 12; }
        s.querySelector('.hand-h').setAttribute('transform', `rotate(${((hh % 12) + mm / 60) * 30} 100 100)`);
        s.querySelector('.hand-m').setAttribute('transform', `rotate(${mm * 6} 100 100)`);
      });
      s.addEventListener('pointerup', () => { if (dragging) { dragging = null; sfx('tap'); draw(); } });
    };
    const ctl = (label, fn) => h('button', { type: 'button', class: 'btn small', onclick: () => { fn(); sfx('tap'); draw(); } }, label);
    lbl.append(
      h('div', { class: 'ctl-group' }, h('span', {}, '🔴 Ponteiro pequeno (horas)'), h('div', { class: 'row gap' }, ctl('−', () => { hh = hh === 1 ? 12 : hh - 1; }), ctl('+', () => { hh = hh === 12 ? 1 : hh + 1; }))),
      h('div', { class: 'ctl-group' }, h('span', {}, '🔵 Ponteiro grande (minutos)'), h('div', { class: 'row gap' }, ctl('−', () => { mm = (mm + 55) % 60; }), ctl('+', () => { mm = (mm + 5) % 60; }))));
    wrap.append(face, h('p', { class: 'help' }, 'Arrasta os ponteiros ou usa os botões + e −.'), lbl);
    draw();
    return { el: wrap, needsCheck: true, getResponse: () => ({ h: hh, m: mm }), reset() { hh = 12; mm = 0; draw(); },
      showCorrect() { hh = e.answer.h; mm = e.answer.m; draw(); face.classList.add('correct'); }, lock() { lbl.querySelectorAll('button').forEach(b => (b.disabled = true)); } };
  },

  coins(e) {
    const purse = [];
    const showTotal = e.level === 1;
    const tray = h('div', { class: 'purse dropzone', 'data-zone': 'purse' });
    const total = h('div', { class: 'purse-total' });
    const avail = h('div', { class: 'coin-pick' });
    const render = () => {
      tray.innerHTML = '';
      if (!purse.length) tray.append(h('span', { class: 'placeholder' }, 'Toca nas moedas (ou arrasta-as) para aqui'));
      purse.forEach((v, k) => { const b = h('button', { type: 'button', class: 'coinbtn', 'aria-label': 'Tirar ' + moneyLabel(v) }); b.append(svgEl(coinSVG(v))); onTap(b, () => { purse.splice(k, 1); sfx('tap'); render(); }); tray.append(b); });
      const s = purse.reduce((a, b) => a + b, 0);
      total.textContent = showTotal || total.dataset.reveal ? `Total: ${euros(s)}` : `Moedas no tabuleiro: ${purse.length}`;
    };
    for (const v of e.available.slice().sort((a, b) => a - b)) {
      const b = h('button', { type: 'button', class: 'coinbtn', 'aria-label': 'Juntar ' + moneyLabel(v) }); b.append(svgEl(coinSVG(v)));
      onTap(b, () => { purse.push(v); sfx('tap'); render(); });
      enableDrag(b, (z) => { if (z.dataset.zone === 'purse') { purse.push(v); render(); } });
      avail.append(b);
    }
    render();
    const reveal = h('button', { type: 'button', class: 'btn small ghost', onclick: () => { total.dataset.reveal = '1'; render(); } }, '🧮 Contar o que já tenho');
    return { el: h('div', { class: 'coins-ex' }, tray, h('div', { class: 'row between' }, total, showTotal ? null : reveal), avail),
      needsCheck: true, getResponse: () => purse.slice(), isEmpty: () => !purse.length, emptyMsg: 'Junta algumas moedas primeiro.', reset() { purse.length = 0; render(); },
      showCorrect() { /* explicação mostra uma solução */ }, lock() { avail.querySelectorAll('button').forEach(b => (b.disabled = true)); tray.querySelectorAll('button').forEach(b => (b.disabled = true)); } };
  },

  symmetry(e) {
    const on = new Set();
    const given = new Set(e.given.map(c => c.join(',')));
    const grid = h('div', { class: 'symgrid', style: { '--w': e.w } });
    const render = () => {
      grid.innerHTML = '';
      for (let y = 0; y < e.h; y++) for (let x = 0; x < e.w; x++) {
        const k = x + ',' + y, left = x < e.w / 2;
        const c = h('button', { type: 'button', class: 'cell' + (left ? ' fixed' : '') + (given.has(k) || on.has(k) ? ' on' : '') + (x === e.w / 2 ? ' axis' : ''), disabled: left || null,
          'aria-label': `linha ${y + 1}, coluna ${x + 1}`, onclick: () => { sfx('tap'); on.has(k) ? on.delete(k) : on.add(k); render(); } });
        grid.append(c);
      }
    };
    render();
    return { el: grid, needsCheck: true, getResponse: () => [...on].map(k => k.split(',').map(Number)), isEmpty: () => !on.size, emptyMsg: 'Pinta alguns quadrados primeiro.',
      reset() { on.clear(); render(); }, showCorrect() { on.clear(); e.answer.forEach(c => on.add(c.join(','))); render(); }, lock() { grid.querySelectorAll('button').forEach(b => (b.disabled = true)); } };
  },

  freewrite(e, api) {
    const ta = h('textarea', { class: 'freewrite', rows: 7, autocorrect: 'off', spellcheck: 'false', 'aria-label': 'O teu texto' });
    const count = h('span', { class: 'muted' });
    const upd = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; count.textContent = `${n} ${n === 1 ? 'palavra' : 'palavras'} (sugestão: pelo menos ${e.minWords})`; };
    ta.addEventListener('input', upd); upd();
    const bank = h('div', { class: 'wordbank' }, h('span', { class: 'muted' }, 'Palavras que podes usar: '),
      e.wordBank.map(w => h('button', { type: 'button', class: 'chip', onclick: () => { ta.value += (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + w; ta.focus(); upd(); } }, w)));
    return { el: h('div', {}, bank, ta, count), needsCheck: true, checkLabel: 'Terminei ✔', getResponse: () => ta.value, isEmpty: () => ta.value.trim().split(/\s+/).filter(Boolean).length < 3,
      emptyMsg: 'Escreve pelo menos uma frase.', lock() { ta.disabled = true; } };
  },
};

export function passageEl(p, { open = true } = {}) {
  const det = h('details', { class: 'passage', open: open || null },
    h('summary', {}, `${p.emoji} ${p.titulo}`),
    p.paragrafos.map(t => h('p', {}, t)),
    speakBtn([p.titulo, ...p.paragrafos].join(' '), '🔊 Ouvir a história'));
  return det;
}
export function visualEl(v) { return v ? svgEl(`<div>${visualHTML(v)}</div>`) : null; }
export { speakBtn };
