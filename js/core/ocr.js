// Documentos da escola: armazenamento local (IndexedDB) e reconhecimento de texto (OCR) executado
// no próprio aparelho com Tesseract.js e pdf.js (incluídos na aplicação, em /vendor). Nada é enviado para fora.

// ---------- IndexedDB (ficheiros grandes: fotografias e PDF) ----------
const DB = 'tito-docs', STORE = 'docs';
function db() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function tx(mode, fn) {
  const d = await db();
  return new Promise((res, rej) => { const t = d.transaction(STORE, mode); const st = t.objectStore(STORE); const r = fn(st); t.oncomplete = () => res(r?.result); t.onerror = () => rej(t.error); });
}
export const guardarFicheiro = (id, blob) => tx('readwrite', s => s.put(blob, id));
export const lerFicheiro = (id) => tx('readonly', s => s.get(id));
export const apagarFicheiro = (id) => tx('readwrite', s => s.delete(id));

// ---------- Carregar bibliotecas locais quando são precisas ----------
const scripts = {};
function carregar(src) {
  return scripts[src] ||= new Promise((res, rej) => { const el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = () => rej(new Error('Não foi possível carregar ' + src + '. Abra esta área uma vez com Internet para guardar o motor de leitura.')); document.head.append(el); });
}

/** Reconhece texto numa imagem (Blob, canvas ou URL). onProgress recebe 0..1. */
export async function ocrImagem(img, onProgress = () => {}) {
  await carregar('vendor/tesseract/tesseract.min.js');
  const worker = await window.Tesseract.createWorker('por', 1, {
    workerPath: 'vendor/tesseract/worker.min.js', corePath: 'vendor/tesseract/core', langPath: 'vendor/tesseract/lang',
    workerBlobURL: false, gzip: true,
    logger: (m) => { if (m.status === 'recognizing text') onProgress(m.progress); },
  });
  try { const { data } = await worker.recognize(img); return data.text || ''; }
  finally { await worker.terminate(); }
}

/** Extrai o texto de um PDF: usa o texto digital quando existe; nas páginas digitalizadas faz OCR. */
export async function textoPDF(blob, onProgress = () => {}, maxPaginas = 8) {
  await carregar('vendor/pdfjs/pdf.min.js');
  const pdfjs = window.pdfjsLib;
  pdfjs.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.js';
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), isEvalSupported: false }).promise;
  const n = Math.min(pdf.numPages, maxPaginas);
  let out = '';
  for (let i = 1; i <= n; i++) {
    const page = await pdf.getPage(i);
    const tc = await page.getTextContent();
    let txt = tc.items.map(x => x.str).join(' ').replace(/\s+/g, ' ').trim();
    if (txt.length < 30) { // página digitalizada → OCR da imagem
      const vp = page.getViewport({ scale: 2 });
      const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
      await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      txt = await ocrImagem(c, (p) => onProgress((i - 1 + p) / n));
    }
    out += (out ? '\n\n' : '') + `— Página ${i} —\n` + txt;
    onProgress(i / n);
  }
  if (pdf.numPages > n) out += `\n\n(Só foram lidas as primeiras ${n} páginas.)`;
  return out;
}

// ---------- Sugestão de matérias a partir do texto ----------
const PALAVRAS_CHAVE = [
  [/ordem alfab|alfabet/i, 'pt.alfa'], [/s[íi]laba t[óo]nica|t[óo]nica/i, 'pt.sil.ton'], [/divis[ãa]o sil[áa]bica|separa.*s[íi]labas|divide.*s[íi]labas/i, 'pt.sil.div'],
  [/n[úu]mero de s[íi]labas|monoss[íi]lab|diss[íi]lab|triss[íi]lab|poliss[íi]lab/i, 'pt.sil.num'], [/plural|singular/i, 'pt.flex.num'], [/feminino|masculino/i, 'pt.flex.gen'],
  [/nome pr[óo]prio|nome comum|nomes pr[óo]prios|nomes comuns/i, 'pt.cls.nomes'], [/adjetiv/i, 'pt.cls.adj'], [/verbo/i, 'pt.cls.verbos'], [/sin[óo]nim/i, 'pt.lex.sin'], [/ant[óo]nim/i, 'pt.lex.ant'],
  [/fam[íi]lia de palavras/i, 'pt.lex.fam'], [/pontua[çc]|ponto final|interroga|exclama|v[íi]rgula/i, 'pt.pont'], [/ditado/i, 'pt.ditado'], [/l[êe] o texto|texto|interpreta|compreens/i, 'pt.leitura'],
  [/ortograf|completa as palavras|casos de leitura|\b(rr|ss|lh|nh|ch)\b/i, 'pt.orto.completar'], [/frase/i, 'pt.frase'], [/escreve um texto|produ[çc][ãa]o|composi[çc]/i, 'pt.escrita'],
  [/centenas|dezenas|unidades|valor posicional/i, 'mat.num.valor'], [/decomp[õo]|comp[õo]e/i, 'mat.num.decomp'], [/por extenso|l[êe] os n[úu]meros|escreve os n[úu]meros/i, 'mat.num.ler'],
  [/maior|menor|>|<|ordena/i, 'mat.num.comparar'], [/sequ[êe]ncia|regularidade|segue/i, 'mat.num.seq'], [/par(es)?\b|[íi]mpar/i, 'mat.num.paridade'],
  [/adi[çc][ãa]o|soma|\+/i, 'mat.op.adicao'], [/subtra[çc]|diferen[çc]a|−|-\s*\d/i, 'mat.op.subtracao'], [/multiplic|tabuada|×|vezes/i, 'mat.op.mult'], [/divis[ãa]o|reparte|partilha/i, 'mat.op.divisao'],
  [/c[áa]lculo mental/i, 'mat.op.calc'], [/problema/i, 'mat.prob'], [/figura|tri[âa]ngulo|quadrado|ret[âa]ngulo|c[íi]rculo/i, 'mat.geo.figuras'], [/s[óo]lido|cubo|esfera|cilindro|cone|pir[âa]mide/i, 'mat.geo.solidos'],
  [/euro|c[êe]ntimo|moeda|nota/i, 'mat.med.dinheiro'], [/rel[óo]gio|horas/i, 'mat.med.horas'], [/calend[áa]rio|semana|meses/i, 'mat.med.cal'], [/metro|cent[íi]metro|comprimento|r[ée]gua/i, 'mat.med.comp'],
  [/gr[áa]fico|tabela|pictograma/i, 'mat.dados'], [/fra[çc][ãa]o|metade|quarta parte/i, 'mat.frac'],
  [/corpo humano|[óo]rg[ãa]o|cora[çc][ãa]o|pulm|est[ôo]mago|rins|ossos|m[úu]sculo|dente|denti[çc]/i, 'em.corpo'], [/higiene|alimenta[çc]|sa[úu]de|seguran[çc]a|vacina|acidente|112/i, 'em.saude'],
  [/fam[íi]lia|parentesco|[áa]rvore geneal[óo]gica|av[óo]s|irm[ãa]os/i, 'em.familia'], [/passado|presente|futuro|linha do tempo|cart[ãa]o de cidad[ãa]o|registo de nascimento/i, 'em.tempo'],
  [/animal|animais|revestimento|habitat|ov[íi]paro|viv[íi]paro/i, 'em.animais'], [/planta|raiz|caule|folha|flor|semente/i, 'em.plantas'], [/esta[çc][õo]es|estado de tempo|ciclo da [áa]gua|evapora|condensa/i, 'em.natureza'],
  [/recicla|ecoponto|ambiente|polui/i, 'em.ambiente'], [/portugal|mapa|a[çc]ores|madeira|bandeira/i, 'em.portugal'], [/materia(l|is)|tecnologia|aquecimento|arrefecimento/i, 'em.materiais'],
];
export function sugerirTemas(texto) {
  const t = String(texto || '');
  return [...new Set(PALAVRAS_CHAVE.filter(([re]) => re.test(t)).map(([, id]) => id))];
}
