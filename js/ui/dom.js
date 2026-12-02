// Pequeno auxiliar de DOM (sem dependências).
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') {
      for (const [sk, sv] of Object.entries(v)) { if (sk.startsWith('--')) el.style.setProperty(sk, String(sv)); else el.style[sk] = sv; }
    }
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}
export const svgEl = (markup) => { const d = document.createElement('div'); d.innerHTML = markup.trim(); return d.firstElementChild; };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function clear(el) { while (el.firstChild) el.firstChild.remove(); return el; }
export const $ = (sel, root = document) => root.querySelector(sel);

export function btn(label, onClick, cls = '') { return h('button', { class: 'btn ' + cls, type: 'button', onclick: onClick }, label); }

/** Janela modal simples e acessível. Devolve {close}. */
export function modal(content, { onClose, cls = '' } = {}) {
  const back = h('div', { class: 'modal-back', role: 'dialog', 'aria-modal': 'true' });
  const box = h('div', { class: 'modal ' + cls }, content);
  back.append(box);
  const close = () => { back.remove(); onClose?.(); };
  back.addEventListener('click', (e) => { if (e.target === back && !cls.includes('no-dismiss')) close(); });
  document.body.append(back);
  setTimeout(() => box.querySelector('button, input, select, textarea')?.focus(), 30);
  return { close, box };
}
export function toast(msg, ms = 2200) {
  const t = h('div', { class: 'toast', role: 'status' }, msg);
  document.body.append(t);
  setTimeout(() => t.classList.add('out'), ms);
  setTimeout(() => t.remove(), ms + 400);
}
export function confirmBox(msg, okLabel = 'Sim') {
  return new Promise((res) => {
    let m;
    m = modal(h('div', {}, h('p', { class: 'lead' }, msg), h('div', { class: 'row end' },
      btn('Cancelar', () => { m.close(); res(false); }, 'ghost'), btn(okLabel, () => { m.close(); res(true); }, 'primary'))));
  });
}
export function downloadFile(name, content, type = 'application/json') {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const file = new File([blob], name, { type });
  // iPhone (app instalada): a folha de partilha permite «Guardar em Ficheiros».
  if (navigator.canShare && navigator.canShare({ files: [file] }) && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
    return navigator.share({ files: [file], title: name }).catch(() => fallback());
  }
  return fallback();
  function fallback() {
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.append(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
}

// ---------- Navegação ----------
// Mudar para o endereço em que já se está não dispara «hashchange» (o ecrã não mudava ao sair de um exercício).
// irPara() força sempre a mudança de ecrã; voltar() regressa ao ecrã anterior ou, se não houver, ao indicado.
let anterior = '';
window.addEventListener('hashchange', (ev) => {
  if (ev.oldURL) { const i = ev.oldURL.indexOf('#'); anterior = i >= 0 ? ev.oldURL.slice(i) : '#/'; }
});
export function irPara(hash) {
  if (location.hash === hash || (hash === '#/' && !location.hash)) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = hash;
}
export function voltar(fallback = '#/') {
  irPara(anterior && anterior !== location.hash ? anterior : fallback);
}
