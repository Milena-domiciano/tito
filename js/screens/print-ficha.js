// Impressão / exportação em PDF (via «Guardar como PDF») das fichas de avaliação, no estilo das fichas escolares.
import { esc } from '../ui/dom.js';
import { printableExercise, printDoc } from './tpc.js';
import { answerText } from '../gen/index.js';
import { romano, findItem } from '../ui/exam.js';
import { mencao } from '../content/fichas/modelos.js';
import { TOPICO } from '../content/curriculo.js';

const linhas = (n) => '<div class="p-lines">' + '<p class="p-line">__________________________________________________________</p>'.repeat(n) + '</div>';

function cab(f, nome, titulo) {
  return `<header class="p-cab">
    <table class="p-cab-t"><tr><td colspan="3"><b>Escola:</b> ________________________________________</td></tr>
    <tr><td colspan="2"><b>Nome:</b> ${nome ? esc(nome) : '__________________________________'}</td><td><b>N.º:</b> ____</td></tr>
    <tr><td><b>Ano:</b> 2.º &nbsp; <b>Turma:</b> ____</td><td><b>Data:</b> ____/____/______</td><td><b>Duração:</b> ${f.duracao} min</td></tr></table>
    <h1>${esc(titulo || `Ficha de avaliação de ${f.disciplina}`)}</h1>
    <p class="p-sub">${esc(f.momentoNome)} · ${f.periodo}.º período · Cotação total: 100%</p>
    <div class="p-aprec"><b>Classificação:</b> ______ % &nbsp;&nbsp; <b>Apreciação:</b> ________________________ &nbsp;&nbsp; <b>Professor(a):</b> ____________</div>
  </header>
  <p class="p-instr"><b>Instruções:</b> Lê com atenção cada pergunta antes de responderes. Usa os espaços indicados. Se acabares antes do tempo, relê as tuas respostas.</p>`;
}

/** Ficha para imprimir: sem respostas, com soluções (a vermelho) ou só os critérios de correção. */
export function imprimirFicha(f, { solucoes = false, criterios = false, nome = '' } = {}) {
  if (criterios) return printDoc(criteriosHTML(f));
  let html = `<div class="print-sheet ficha-escolar">${cab(f, nome)}`;
  f.grupos.forEach((g, gi) => {
    html += `<section class="p-grupo"><h2>Grupo ${romano(gi + 1)} — ${esc(g.titulo)} <span class="p-cot">(${g.cot}%)</span></h2>`;
    if (g.texto) html += `<div class="p-passage"><b>${esc(g.texto.titulo)}</b>${g.texto.paragrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>`;
    for (const it of g.itens) {
      const e = { ...it.e, passage: null };
      let bloco = printableExercise(e, it.n).replace('<p class="p-q">', `<p class="p-q"><span class="p-cot r">${it.cot}%</span>`);
      if (e.topic?.startsWith('mat.') && ['input', 'choice'].includes(e.type) && /problema|quant|tem|ficou|recebe|compr|pagou|há /i.test(e.prompt)) bloco = bloco.replace(/<\/div>$/, '<div class="p-calc">Cálculos:</div><p class="p-line">Resposta: ____________________________________</p></div>');
      if (e.manual && e.type === 'freewrite' && !/p-lines/.test(bloco)) bloco = bloco.replace(/<\/div>$/, linhas(4) + '</div>');
      if (solucoes) bloco = bloco.replace(/<\/div>$/, `<p class="p-solucao">✔ ${esc(e.manual ? 'Resposta aberta — ' + (e.respostaModelo || e.criterios || '') : answerText(e))}</p></div>`);
      html += bloco;
    }
    html += '</section>';
  });
  html += `<p class="p-fim">Bom trabalho! 🙂</p></div>`;
  printDoc(html);
}

/** Critérios de correção (documento separado para o adulto). */
export function criteriosHTML(f) {
  let rows = '';
  f.grupos.forEach((g, gi) => {
    rows += `<tr class="p-gr"><td colspan="4"><b>Grupo ${romano(gi + 1)} — ${esc(g.titulo)} (${g.cot}%)</b></td></tr>`;
    for (const it of g.itens) {
      const e = it.e;
      const parcial = e.manual ? 'Atribuir a cotação total a uma resposta completa e correta; metade a uma resposta incompleta mas com sentido; 0 a uma resposta sem relação com a pergunta.'
        : ['match', 'sort', 'order'].includes(e.type) ? 'Pontuação proporcional ao número de elementos corretos.'
        : e.type === 'tap' && e.multi ? 'Proporcional aos elementos certos assinalados, descontando os errados.'
        : 'Cotação total se a resposta estiver certa; 0 se estiver errada ou em branco.';
      rows += `<tr><td>${it.n}</td><td>${it.cot}%</td><td>${esc(e.manual ? (e.criterios || '') + (e.respostaModelo ? ' Exemplo: ' + e.respostaModelo : '') : answerText(e))}</td><td>${esc(parcial)}</td></tr>`;
    }
  });
  return `<div class="print-sheet"><h1>Critérios de correção</h1><p class="p-sub">${esc(f.disciplina)} · ${esc(f.momentoNome)} · ${f.periodo}.º período · Ficha ${esc(f.id)}</p>
    <table class="p-crit"><thead><tr><th>N.º</th><th>Cotação</th><th>Resposta correta / critério</th><th>Respostas parcialmente corretas</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="p-sub">Escala indicativa usada em muitos agrupamentos: 0–49% Insuficiente · 50–69% Suficiente · 70–89% Bom · 90–100% Muito Bom.</p></div>`;
}

/** Relatório individual de uma ficha feita na aplicação. */
export function imprimirRelatorio(f, rec) {
  const linhasR = rec.itens.map(x => {
    const it = findItem(f, x.n);
    return `<tr><td>${x.n}</td><td>${esc(it?.e.prompt || '')}</td><td>${esc(x.resposta || '')}</td><td>${esc(it ? (it.e.manual ? 'resposta aberta' : answerText(it.e)) : '')}</td><td>${x.pts}/${x.cot}</td></tr>`;
  }).join('');
  const reforco = [...new Set(rec.itens.filter(x => x.estado !== 'certa').map(x => TOPICO[x.topic]?.nome).filter(Boolean))];
  printDoc(`<div class="print-sheet"><h1>Relatório de avaliação</h1>
    <p><b>Nome:</b> ${esc(rec.nome || '')} · <b>Data:</b> ${new Date(rec.t).toLocaleDateString('pt-PT')} · <b>Ficha:</b> ${esc(f.disciplina)} — ${esc(f.momentoNome)}</p>
    <p><b>Classificação:</b> ${rec.pct != null ? `${rec.pct}% (${mencao(rec.pct)}, indicativa)` : `provisória ${rec.pts}% — ${rec.pendentes} resposta(s) por corrigir`} · Certas: ${rec.certas} · Parciais: ${rec.parciais} · Erradas: ${rec.erradas} · Por responder: ${rec.vazias} · Tempo: ${Math.round(rec.secs / 60)} min</p>
    <p><b>Matérias a reforçar:</b> ${esc(reforco.join(', ') || '—')}</p>
    <table class="p-crit"><thead><tr><th>N.º</th><th>Pergunta</th><th>Resposta da criança</th><th>Resposta correta</th><th>Pontos</th></tr></thead><tbody>${linhasR}</tbody></table>
    <p class="p-sub">Classificação obtida na aplicação «Aventura do Saber», para treino. Não é uma classificação oficial da escola.</p></div>`);
}
