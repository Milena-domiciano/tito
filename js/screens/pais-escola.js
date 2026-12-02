// Área dos Pais › Fichas e escola: documentos da escola (com OCR local), fichas personalizadas,
// correção das respostas escritas das fichas e histórico de avaliações.
import { h, clear, toast, confirmBox } from '../ui/dom.js';
import { getState, save } from '../core/store.js';
import { TOPICOS, TOPICO, DISCIPLINAS } from '../content/curriculo.js';
import { mastery, isEnabled } from '../core/adaptive.js';
import { guardarFicheiro, lerFicheiro, apagarFicheiro, ocrImagem, textoPDF, sugerirTemas } from '../core/ocr.js';
import { temasAte, DISC_NOMES, mencao } from '../content/fichas/modelos.js';
import { resolverFicha, periodoAtual, historicoScreen } from './escola.js';
import { findItem } from '../ui/exam.js';
import { imprimirFicha } from './print-ficha.js';

const field = (label, input, extra) => h('label', { class: 'field' }, h('span', {}, label), input, extra || null);
const refresh = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
const TIPOS_DOC = { ficha: 'Ficha da escola', matriz: 'Matriz / matérias do teste', manual: 'Página do manual', tpc: 'Trabalho de casa', outro: 'Outro' };
const TIPOS_EX = [['choice', 'Escolha múltipla'], ['input', 'Resposta escrita curta'], ['order', 'Ordenar'], ['match', 'Associar'], ['sort', 'Classificar'], ['tap', 'Identificar/assinalar'], ['freewrite', 'Texto livre'], ['split', 'Divisão silábica'], ['clockset', 'Relógio'], ['coins', 'Dinheiro']];

export function escolaTab(b) {
  pendentes(b);
  documentos(b);
  personalizada(b);
  b.append(h('section', { class: 'card' }, h('h2', {}, '📈 Histórico de avaliações')));
  const hist = h('div', {}); b.append(hist); historicoScreen(hist, { parent: true });
}

// ---------- Respostas escritas por corrigir ----------
function pendentes(b) {
  const s = getState();
  const avs = (s.avaliacoes || []).filter(a => a.pendentes > 0 && a.modo !== 'treino');
  const sec = h('section', { class: 'card' }, h('h2', {}, '✍️ Respostas escritas das fichas por corrigir'));
  if (!avs.length) { sec.append(h('p', { class: 'muted' }, 'Não há respostas por corrigir.')); b.append(sec); return; }
  sec.append(h('p', { class: 'muted small' }, 'A classificação final da ficha só aparece depois de corrigir estas respostas. Use os critérios e o exemplo como referência.'));
  for (const a of avs) {
    const f = resolverFicha(a.fichaId);
    sec.append(h('h3', {}, `${DISC_NOMES[a.disc]} · ${a.momentoNome} · ${new Date(a.t).toLocaleDateString('pt-PT')}`));
    for (const x of a.itens.filter(y => y.estado === 'pendente')) {
      const it = f && findItem(f, x.n);
      const pts = h('input', { type: 'number', class: 'inp small', min: 0, max: x.cot, step: 0.5, value: '' });
      sec.append(h('div', { class: 'cor-item pendente' },
        h('p', {}, h('b', {}, `${x.n}. `), it?.e.prompt || ''), h('blockquote', { class: 'kid-text' }, x.resposta),
        it?.e.criterios ? h('p', { class: 'small' }, '🔎 Critérios: ' + it.e.criterios) : '', it?.e.respostaModelo ? h('p', { class: 'small muted' }, '💡 Exemplo: ' + it.e.respostaModelo) : '',
        h('div', { class: 'row gap wrap' }, field(`Pontos (0 a ${x.cot})`, pts),
          h('button', { class: 'btn small', type: 'button', onclick: () => { pts.value = x.cot; } }, 'Certa'), h('button', { class: 'btn small', type: 'button', onclick: () => { pts.value = x.cot / 2; } }, 'Parcial'), h('button', { class: 'btn small', type: 'button', onclick: () => { pts.value = 0; } }, 'Errada'),
          h('button', { class: 'btn small primary', type: 'button', onclick: () => {
            const v = Number(pts.value); if (pts.value === '' || isNaN(v) || v < 0 || v > x.cot) { toast(`Indique entre 0 e ${x.cot} pontos.`); return; }
            x.pts = v; x.estado = v >= x.cot ? 'certa' : v > 0 ? 'parcial' : 'errada';
            a.pendentes = a.itens.filter(y => y.estado === 'pendente').length;
            a.pts = Math.round(a.itens.reduce((t, y) => t + y.pts, 0) * 10) / 10;
            a.certas = a.itens.filter(y => y.estado === 'certa').length; a.parciais = a.itens.filter(y => y.estado === 'parcial').length; a.erradas = a.itens.filter(y => y.estado === 'errada').length;
            if (!a.pendentes) a.pct = a.pts;
            save(true); toast(a.pendentes ? 'Guardado.' : `Ficha corrigida: ${a.pct}% (${mencao(a.pct)}).`); refresh();
          } }, 'Guardar'))));
    }
  }
  b.append(sec);
}

// ---------- Documentos da escola ----------
function documentos(b) {
  const s = getState();
  s.docs ||= [];
  const file = h('input', { type: 'file', accept: 'image/*,application/pdf', multiple: true, class: 'inp' });
  const tipo = h('select', { class: 'inp' }, Object.entries(TIPOS_DOC).map(([k, v]) => h('option', { value: k }, v)));
  const disc = h('select', { class: 'inp' }, Object.entries(DISCIPLINAS).map(([k, d]) => h('option', { value: k }, d.nome)));
  const sec = h('section', { class: 'card' }, h('h2', {}, '📷 Fichas e documentos da escola'),
    h('p', { class: 'muted small' }, 'Fotografias de fichas, páginas do manual, matrizes ou listas de matérias enviadas pela professora. Ficam guardadas só neste aparelho. O texto é lido aqui mesmo (OCR local) e só é usado depois de o validar.'),
    h('div', { class: 'row gap wrap' }, field('Fotografias ou PDF', file), field('Tipo', tipo), field('Disciplina', disc)),
    h('button', { class: 'btn primary', type: 'button', onclick: async () => {
      if (!file.files.length) { toast('Escolha uma fotografia ou um PDF.'); return; }
      for (const f of file.files) {
        if (f.size > 25 * 1024 * 1024) { toast(`${f.name} é demasiado grande (máx. 25 MB).`); continue; }
        const id = 'doc' + Date.now() + Math.random().toString(36).slice(2, 5);
        await guardarFicheiro(id, f);
        s.docs.unshift({ id, nome: f.name, mime: f.type, tamanho: f.size, tipo: tipo.value, disc: disc.value, t: Date.now(), texto: '', temas: [], validado: false });
      }
      save(true); toast('Documento guardado.'); refresh();
    } }, '➕ Adicionar'),
    h('p', { class: 'muted small' }, 'Também pode escrever a matéria à mão: crie um documento «Matriz / matérias» sem ficheiro.'),
    h('button', { class: 'btn small ghost', type: 'button', onclick: () => { s.docs.unshift({ id: 'doc' + Date.now(), nome: 'Matérias escritas à mão', mime: '', tipo: 'matriz', disc: disc.value, t: Date.now(), texto: '', temas: [], validado: false }); save(true); refresh(); } }, '✍️ Introduzir matérias manualmente'));
  for (const d of s.docs) sec.append(docCard(d));
  b.append(sec);
}
function docCard(d) {
  const s = getState();
  const thumb = h('div', { class: 'doc-thumb' }, d.mime?.startsWith('image/') ? '🖼️' : d.mime === 'application/pdf' ? '📄' : '✍️');
  if (d.mime?.startsWith('image/')) lerFicheiro(d.id).then(bl => { if (bl) { const img = h('img', { alt: d.nome, src: URL.createObjectURL(bl) }); clear(thumb).append(img); } }).catch(() => {});
  const ta = h('textarea', { class: 'inp', rows: 6, placeholder: 'Texto extraído (pode corrigir) ou matérias escritas à mão…' }); ta.value = d.texto || '';
  const prog = h('div', { class: 'progress small' }, h('div', { class: 'bar', style: { width: '0%' } }));
  const status = h('p', { class: 'small muted' }, d.validado ? '✅ Validado pelo adulto' : 'Por validar');
  const temasBox = h('div', { class: 'checks' });
  const drawTemas = (sel) => { clear(temasBox); TOPICOS.filter(t => t.disc === d.disc && t.id !== 'pt.escrita').forEach(t => temasBox.append(h('label', { class: 'check' }, h('input', { type: 'checkbox', value: t.id, checked: sel.includes(t.id) || null }), ` ${t.emoji} ${t.nome}`))); };
  drawTemas(d.temas || []);
  const ocr = h('button', { class: 'btn small', type: 'button', disabled: !d.mime || null, onclick: async () => {
    ocr.disabled = true; status.textContent = '⏳ A ler o documento neste aparelho… (a primeira vez pode demorar, porque o motor de leitura é preparado)';
    try {
      const bl = await lerFicheiro(d.id);
      const onP = (p) => { prog.firstChild.style.width = Math.round(p * 100) + '%'; };
      const txt = d.mime === 'application/pdf' ? await textoPDF(bl, onP) : await ocrImagem(bl, onP);
      ta.value = txt.trim(); status.textContent = 'Texto extraído. Reveja-o e corrija o que for preciso antes de validar.';
      drawTemas([...new Set([...(d.temas || []), ...sugerirTemas(txt).filter(id => TOPICO[id]?.disc === d.disc)])]);
    } catch (e) { status.textContent = '⚠️ Não foi possível ler automaticamente: ' + e.message + ' Pode escrever o texto/matérias à mão.'; }
    ocr.disabled = false;
  } }, '🔎 Ler texto (OCR)');
  return h('details', { class: 'doc-card' },
    h('summary', {}, thumb, h('span', {}, h('b', {}, d.nome), h('small', { class: 'muted' }, ` · ${TIPOS_DOC[d.tipo]} · ${DISCIPLINAS[d.disc]?.nome} · ${new Date(d.t).toLocaleDateString('pt-PT')}${d.validado ? ' · ✅' : ''}`))),
    h('div', { class: 'row gap wrap' }, ocr, h('button', { class: 'btn small ghost', type: 'button', onclick: () => drawTemas([...new Set([...[...temasBox.querySelectorAll('input:checked')].map(i => i.value), ...sugerirTemas(ta.value).filter(id => TOPICO[id]?.disc === d.disc)])]) }, '💡 Sugerir matérias a partir do texto')),
    prog, status, ta,
    h('p', { class: 'small' }, h('b', {}, 'Matérias deste documento (confirme):')), temasBox,
    h('div', { class: 'row gap wrap' },
      h('button', { class: 'btn small primary', type: 'button', onclick: () => {
        d.texto = ta.value; d.temas = [...temasBox.querySelectorAll('input:checked')].map(i => i.value); d.validado = true; save(true); toast('Validado.'); refresh();
      } }, '✅ Validar'),
      h('button', { class: 'btn small', type: 'button', onclick: () => {
        const temas = [...temasBox.querySelectorAll('input:checked')].map(i => i.value);
        if (!temas.length) { toast('Escolha pelo menos uma matéria.'); return; }
        d.texto = ta.value; d.temas = temas; d.validado = true;
        const c = { id: 'c-' + Date.now().toString(36), titulo: `Preparação: ${d.nome}`.slice(0, 60), disc: d.disc, periodo: periodoAtual(), topics: temas, n: 12, nivel: null, tipos: [], duracao: 40, origem: d.id };
        (s.fichasCustom ||= []).unshift(c); save(true); toast('Ficha de preparação criada (aparece na área «Preparação para os Testes»).'); refresh();
      } }, '📝 Criar ficha de preparação com estas matérias'),
      h('button', { class: 'btn small ghost', type: 'button', onclick: async () => {
        if (!(await confirmBox('Apagar este documento deste aparelho?', 'Apagar'))) return;
        try { await apagarFicheiro(d.id); } catch { /* */ }
        s.docs.splice(s.docs.indexOf(d), 1); save(true); refresh();
      } }, '🗑️')),
    h('p', { class: 'muted tiny' }, 'Para transformar perguntas concretas deste documento em exercícios, use «Conteúdos › Acrescentar exercícios».'));
}

// ---------- Ficha personalizada ----------
function personalizada(b) {
  const s = getState();
  const disc = h('select', { class: 'inp' }, Object.entries(DISC_NOMES).map(([k, v]) => h('option', { value: k }, v)));
  const per = h('select', { class: 'inp small' }, [1, 2, 3].map(p => h('option', { value: p, selected: p === periodoAtual() || null }, `${p}.º período`)));
  const temasBox = h('div', { class: 'checks' });
  const reforco = h('div', { class: 'checks' });
  const draw = () => {
    clear(temasBox); clear(reforco);
    const ts = temasAte(disc.value, Number(per.value));
    ts.forEach(id => { const t = TOPICO[id]; if (!t) return; temasBox.append(h('label', { class: 'check' + (isEnabled(id) ? '' : ' off') }, h('input', { type: 'checkbox', value: id, checked: isEnabled(id) || null, disabled: !isEnabled(id) || null }), ` ${t.emoji} ${t.nome}${isEnabled(id) ? '' : ' (não lecionada)'}`)); });
    ts.filter(id => isEnabled(id) && getState().topics[id]?.n && mastery(id) < 60).forEach(id => reforco.append(h('label', { class: 'check' }, h('input', { type: 'checkbox', value: id, checked: true }), ` ${TOPICO[id].emoji} ${TOPICO[id].nome} (${mastery(id)}%)`)));
    if (!reforco.children.length) reforco.append(h('p', { class: 'muted small' }, 'Ainda não há dificuldades identificadas nestas matérias.'));
  };
  disc.onchange = draw; per.onchange = draw; draw();
  const n = h('input', { type: 'number', class: 'inp small', min: 4, max: 30, value: 12 });
  const nivel = h('select', { class: 'inp' }, h('option', { value: '' }, 'Do período'), h('option', { value: 1 }, 'Fácil'), h('option', { value: 2 }, 'Médio'), h('option', { value: 3 }, 'Difícil'));
  const dur = h('input', { type: 'number', class: 'inp small', min: 10, max: 90, value: 40 });
  const tipos = h('div', { class: 'checks' }, TIPOS_EX.map(([k, v]) => h('label', { class: 'check' }, h('input', { type: 'checkbox', value: k }), ' ' + v)));
  const titulo = h('input', { class: 'inp', placeholder: 'Ex.: Revisão para o teste de Estudo do Meio' });
  b.append(h('section', { class: 'card' }, h('h2', {}, '⭐ Criar ficha personalizada'),
    h('p', { class: 'muted small' }, 'Só aparecem como disponíveis as matérias marcadas como lecionadas (separador «Matérias»).'),
    field('Título', titulo), h('div', { class: 'row gap wrap' }, field('Disciplina', disc), field('Período', per), field('N.º de perguntas', n), field('Dificuldade', nivel), field('Duração (min)', dur)),
    h('div', { class: 'field' }, h('span', {}, 'Matérias'), temasBox),
    h('div', { class: 'field' }, h('span', {}, 'Competências a reforçar (aparecem mais vezes)'), reforco),
    h('details', {}, h('summary', {}, 'Tipos de exercício (opcional — por omissão, todos)'), tipos),
    h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const temas = [...temasBox.querySelectorAll('input:checked')].map(i => i.value);
      if (!temas.length) { toast('Escolha pelo menos uma matéria.'); return; }
      const ref = [...reforco.querySelectorAll('input:checked')].map(i => i.value).filter(x => temas.includes(x));
      const c = { id: 'c-' + Date.now().toString(36), titulo: titulo.value.trim() || `Ficha de ${DISC_NOMES[disc.value]} (${new Date().toLocaleDateString('pt-PT')})`, disc: disc.value, periodo: Number(per.value),
        topics: [...temas, ...ref], n: Math.max(4, Math.min(30, Number(n.value) || 12)), nivel: nivel.value ? Number(nivel.value) : null, tipos: [...tipos.querySelectorAll('input:checked')].map(i => i.value), duracao: Number(dur.value) || 40 };
      (s.fichasCustom ||= []).unshift(c); save(true); toast('Ficha criada! Está na área «Preparação para os Testes».'); refresh();
    } }, '✅ Criar ficha'),
    (s.fichasCustom || []).length ? h('div', {}, h('h3', {}, 'Fichas criadas'), (s.fichasCustom || []).map(c => h('div', { class: 'row between wrap doc-row' }, h('span', {}, `⭐ ${c.titulo} · ${DISC_NOMES[c.disc]} · ${c.n} perguntas`),
      h('span', { class: 'row gap' },
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => { const f = resolverFicha(c.id); if (f) imprimirFicha(f, { solucoes: false }); } }, '🖨️'),
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => { const f = resolverFicha(c.id); if (f) imprimirFicha(f, { solucoes: true }); } }, '🔑'),
        h('button', { class: 'btn small ghost', type: 'button', onclick: async () => { if (await confirmBox('Apagar esta ficha?', 'Apagar')) { s.fichasCustom.splice(s.fichasCustom.indexOf(c), 1); save(true); refresh(); } } }, '🗑️'))))) : ''));
}
