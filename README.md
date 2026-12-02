# Aventura do Saber 🌟

*(antes «Aprender com o Tito»)*

Aplicação educativa para crianças do **2.º ano do ensino básico**, com **Português, Matemática e Estudo do Meio**, alinhada com as Aprendizagens Essenciais da DGE. Funciona com **vários perfis** de criança no mesmo aparelho. É uma *Progressive Web App*:
- instala-se no iPhone, no iPad ou no computador;
- funciona sem Internet;
- guarda tudo apenas no dispositivo;
- não usa contas, publicidade, subscrições nem inteligência artificial externa.

| Documento | Conteúdo |
|---|---|
| [INSTALACAO.md](INSTALACAO.md) | Publicar gratuitamente, instalar no iPhone, usar no computador, atualizar, cópias de segurança |
| [PREPARACAO_TESTES.md](PREPARACAO_TESTES.md) | **Versão 3:** Preparação para os Testes — 162 fichas de avaliação, modos de treino e avaliação, próximo teste, fichas da escola com OCR local |
| [ESTUDO_DO_MEIO.md](ESTUDO_DO_MEIO.md) | **Versão 2:** Estudo do Meio, perfis e mascotes. Funcionalidades, matriz AE, exercícios por tema, limitações |
| [CURRICULO.md](CURRICULO.md) | Referências às Aprendizagens Essenciais de Português e Matemática e justificação dos conteúdos extra |
| [docs/ESPEC_ESTUDO_DO_MEIO.md](docs/ESPEC_ESTUDO_DO_MEIO.md) | Guia para escrever novos exercícios de Estudo do Meio (formato e regras) |
| [RELATORIO_TESTES.md](RELATORIO_TESTES.md) | Testes realizados e resultados |
| Este ficheiro | Documentação técnica, arquitetura, dados, como acrescentar conteúdos, limitações |

---

## 1. Funcionalidades

| Área | O que faz |
|---|---|
| 🚀 **Missão do Dia** | Sessão de 15 minutos (configurável) com cinco etapas: aquecimento de cálculo mental, Português, Matemática, revisão de um tema difícil e mini-jogo, seguidas de um resumo do dia. É escolhida pelo motor adaptativo. No fim sugere uma pausa. Não há «séries» nem penalizações. |
| 📚 **Aprender** | 59 temas (22 de Português, 27 de Matemática, 10 de Estudo do Meio) organizados por disciplina e domínio. Cada um tem uma explicação simples com o Tito, exemplos ilustrados (SVG), leitura em voz alta e 5 exercícios de consolidação. |
| ✏️ **Trabalhos de Casa** | Fichas interativas criadas pelo adulto: disciplina, matérias, número de exercícios ou duração, dificuldade, escrita livre opcional. Há também um **TPC diário** automático (Português e Matemática) e **impressão com soluções**. |
| 🌍 **Explorar o Mundo, Laboratório, «Sabias que…?»** | Ver [ESTUDO_DO_MEIO.md](ESTUDO_DO_MEIO.md). |
| 🎮 **Jogos** | 20 jogos com objetivo pedagógico: 10 de Estudo do Meio (ver [ESTUDO_DO_MEIO.md](ESTUDO_DO_MEIO.md)) e ainda Caça às sílabas, Detetive das palavras, Corrida das tabuadas (com modo «sem relógio»), Supermercado matemático, Memória de palavras e imagens, Desafio do relógio, Construção de frases, Descoberta de padrões, Labirinto matemático, Missões das histórias. |
| 🧠 **Rever e Praticar** | Revisão automática dos temas com mais erros ou com revisão espaçada em atraso. Lista de todos os temas com o estado de cada um. |
| 🏆 **As Minhas Conquistas** | Estrelas, 27 medalhas, missões, temas dominados e gráfico de evolução. Escolha do mascote (Tito, Raposa Rui, Tartaruga Tina, Polvo Olavo, Golfinha Dina), 6 cores e 18 acessórios (16 por estrelas, 2 por medalhas). Os amigos desbloqueados aparecem nas sessões. |
| 👩‍🏫 **Área dos Pais** (PIN) | Os sete separadores estão descritos na tabela a seguir. |

Separadores da Área dos Pais:

| Separador | O que permite |
|---|---|
| Resumo | Tempo, exercícios e % de acertos (hoje, 7 dias, 30 dias e por mês), por disciplina; evolução semanal; recomendações; temas dominados e temas a rever |
| Matérias | Ativar ou bloquear cada tema conforme o que já foi lecionado; estado, nível e acertos por tema |
| TPC e fichas | Criar, imprimir com soluções e consultar o histórico e os resultados |
| Correções | Ler os textos livres da criança, deixar um recado e estrelas de esforço (a criança vê o recado no ecrã inicial) |
| Conteúdos | Acrescentar palavras próprias (com divisão silábica e sílaba tónica) e exercícios próprios |
| Definições | Nome, duração da sessão, objetivo diário, sons, animações, voz, letra maior, PIN |
| Dados | Exportar e importar a cópia de segurança, relatório HTML, histórico CSV, apagar tudo |

### Correção e explicação dos erros

O Tito nunca diz «errado». O percurso de um erro é este:
1. **Incentivo** para tentar outra vez.
2. **Pista** (o botão 💡 está sempre disponível).
3. **Explicação** simples, com **resolução passo a passo** e ilustração (blocos de base 10, reta numérica, grupos, etc.), e a resposta certa à vista.
4. **Exercício semelhante**, gerado no momento, para confirmar que percebeu.

O número de tentativas depende do tipo de pergunta. Nas perguntas de duas opções há explicação logo ao primeiro erro, para não se acertar por exclusão. A escrita livre não é classificada automaticamente: vai para *Correções*.

### Tipos de interação

1. Escolha múltipla (texto, números, símbolos ou imagens).
2. Resposta escrita, com teclado numérico grande e sem autocorreção.
3. Ordenar.
4. Associar pares.
5. Selecionar palavras numa frase.
6. Classificar em caixas.
7. Separar sílabas tocando entre as letras.
8. Mover os ponteiros de um relógio.
9. Juntar moedas e notas.
10. Pintar uma figura simétrica.
11. Ditado com voz.
12. Texto livre com banco de palavras.

**Tudo o que se arrasta tem alternativa por toques** (tocar para escolher, tocar para colocar), e o relógio tem botões + e −.

---

## 1-A. Perfis (versão 2)

**Armazenamento:**
- `tito-perfis-v1` guarda o índice: perfis, perfil ativo e PIN.
- `tito-p-<id>` guarda o estado de cada criança.

**Migração da versão 1:**
- O formato antigo (`tito-aprender-v1`) é convertido automaticamente no primeiro perfil.
- O PIN passa para o índice.
- Os dados antigos ficam guardados como cópia.

**Cópia de segurança:** usa o formato 2 e inclui todas as crianças. As cópias da versão 1 continuam a poder ser importadas e substituem apenas o perfil ativo.

## 2. Arquitetura

- **Tecnologia:** HTML, CSS e JavaScript (módulos ES) **sem frameworks, sem dependências e sem passo de compilação**.
  - Foi escolhida pela simplicidade, pela segurança (zero código de terceiros) e pela compatibilidade com o Safari do iOS 15+.
  - A manutenção também fica mais fácil: os ficheiros são editados diretamente.
- **Offline:** um *service worker* (`sw.js`, gerado por `tools/build-sw.mjs`) guarda todos os ficheiros na primeira visita (cache-first).
  - A versão é um *hash* do conteúdo: qualquer alteração gera uma atualização, que o utilizador aceita na barra «Atualizar agora».
- **Privacidade/segurança:**
  - Uma *Content-Security-Policy* impede ligações a outros domínios.
  - Não há cookies, analytics, fontes externas nem pedidos de rede para além dos ficheiros da própria aplicação.
  - O PIN é guardado como *hash* SHA-256 com *salt*.
- **Ilustrações:** SVG gerado em código (relógios, moedas, base 10, sólidos, gráficos, frações, régua, calendário) e emoji do sistema.
- **Voz:** síntese de voz do próprio dispositivo (`speechSynthesis`, com preferência por pt-PT). No iPhone, as vozes instaladas funcionam offline.

### Estrutura de pastas

```
app/
├── index.html, manifest.webmanifest, sw.js   ← entrada, PWA, offline
├── css/style.css                              ← estilos (tokens, componentes, impressão)
├── icons/                                     ← ícones (gerados por tools/make-icons.mjs)
├── js/
│   ├── main.js                 ← arranque, navegação (hash), tempo de estudo, atualizações
│   ├── core/
│   │   ├── store.js            ← estado, gravação automática, cópias de segurança, migração
│   │   ├── adaptive.js         ← motor adaptativo e repetição espaçada
│   │   ├── rewards.js          ← estrelas, medalhas, desbloqueios
│   │   └── audio.js            ← sons (Web Audio) e voz
│   ├── content/
│   │   ├── curriculo.js        ← temas: disciplina › domínio › tema, ref. AE, lições, exemplos
│   │   ├── palavras.js         ← banco lexical revisto (sílabas, tónica, plural, ortografia…)
│   │   └── textos.js           ← 12 histórias originais com perguntas
│   ├── gen/
│   │   ├── util.js             ← RNG determinístico, números por extenso, euros, horas
│   │   ├── matematica.js       ← 27 geradores de Matemática
│   │   ├── portugues.js        ← 22 geradores de Português
│   │   └── index.js            ← registo, conteúdos personalizados, validação de respostas
│   ├── ui/
│   │   ├── dom.js, visuals.js, renderers.js, mascot.js
│   │   └── player.js           ← sessão: corrigir, pistas, explicar, exercício semelhante
│   └── screens/                ← home, aprender, praticar, rever, missao, tpc, jogos, conquistas, pais
├── tests/                      ← testes automáticos (node --test)
└── tools/                      ← serve.mjs (servidor local), build-sw.mjs, make-icons.mjs
```

### Banco de exercícios

Cada exercício gerado é um objeto simples, sem DOM:

```js
{ topic, level, key, type, prompt, visual?, passage?, /* campos do tipo */, hint, explain, steps? }
```

Os exercícios estão organizados assim:

| Critério | Onde está |
|---|---|
| Disciplina, tema e subtema | `curriculo.js` |
| Competência curricular (AE) | campo `ae` de cada tema |
| Nível de dificuldade (1–3) | parâmetro `level` |
| Tipo de exercício | `type` |
| Objetivo pedagógico | lição, `hint` e `explain` |

- **Geradores:** as perguntas de Matemática e a maior parte das de Português são geradas com parâmetros aleatórios. A resposta é calculada pelo próprio gerador e validada por `check()`.
- **Conteúdos curados:** os textos, as palavras e as frases anotadas foram revistos manualmente. Evitam-se palavras com divisão silábica discutível e grafias erradas que sejam palavras reais.
- **Sem repetição excessiva:** são guardadas as últimas 40 perguntas de cada tema, que o gerador evita.

### Motor adaptativo (`core/adaptive.js`)

- **Domínio:** média móvel exponencial das respostas certas **à primeira**, sem pista nem explicação.
- **Nível:** sobe depois de 4 acertos seguidos com domínio de 72% ou mais. Desce depois de 2 erros seguidos.
- **Repetição espaçada:** usa o sistema de caixas de Leitner (0–5), com intervalos de 0, 1, 2, 4, 8 e 16 dias.
  - A caixa sobe no máximo **uma vez por dia**, para a revisão ser realmente espaçada.
  - Um erro faz descer uma caixa.
- **Estado de cada tema:**
  - «Dominado»: domínio de 85% ou mais, 12 ou mais exercícios **e prática em pelo menos 2 dias diferentes**.
  - «Precisa de revisão»: domínio abaixo de 55%.
- **Escolha dos temas** (Missão do Dia e TPC diário):
  - cerca de 50% revisão (temas em atraso ou com mais erros);
  - cerca de 20% temas novos, introduzidos pela ordem do currículo;
  - o resto, consolidação.
  - Só entram temas que o adulto marcou como lecionados.
- **Plano de estudo:** recomendações escritas para o adulto e revisão automática para a criança.

### Dados guardados (`localStorage`, chave `tito-aprender-v1`)

```
{ version, profile{name}, settings{sound, animations, tts, sessionMin, dailyGoalMin, enabledTopics, pinHash, pinSalt, bigText},
  topics{ [id]: {level, box, due, n, ok, streak, wrong, ewma, recent[], last, lastDay, daysCount} },
  days{ 'AAAA-MM-DD': {secs, n, ok, pt{n,ok}, mat{n,ok}, missions} },
  history[ {t, topic, ok, lvl} ]  (máx. 4000),
  rewards{stars, medals[], equipped{color, acc}, missions, storiesDone[], gamesPlayed{}, records{}, recovered},
  hw[ {id, title, topics, items[], done, results, score, secs, …} ],
  reviews[ {id, t, prompt, text, status, feedback, stars} ],
  custom{ palavras[], exercicios[] }, lastMission, lastBackup }
```

- Os dados ocupam tipicamente menos de 200 KB por ano de uso.
- A aplicação pede ao navegador armazenamento persistente (`navigator.storage.persist`).
- `migrate()` acrescenta os campos novos quando a estrutura evolui, por isso as cópias antigas continuam a poder ser importadas.

---

## 3. Acrescentar conteúdos e funcionalidades

- **Sem programar:** *Área dos Pais › Conteúdos* permite acrescentar palavras e exercícios. Também ficam incluídos na cópia de segurança.
- **Nova palavra no banco base:** acrescente uma linha a `PALAVRAS` em `js/content/palavras.js`, por exemplo `{ w, e, s: [sílabas], t: índice da tónica, pl, g }`. Os testes verificam se as sílabas reconstroem a palavra.
- **Nova história:** acrescente um objeto a `TEXTOS` em `js/content/textos.js`, com o mesmo formato das outras. Os testes validam a estrutura.
- **Novo tema:**
  1. Crie a função geradora em `gen/matematica.js` ou `gen/portugues.js`: `(rng, level) => exercício`.
  2. Registe-a em `MAT_GENERATORS` ou `PT_GENERATORS`.
  3. Acrescente o tema a `TOPICOS` em `content/curriculo.js`, com a lição e a referência às AE.
  4. Os testes falham se faltar alguma das partes.
- **Novo tipo de interação:**
  1. Crie o componente em `ui/renderers.js`.
  2. Acrescente a validação em `gen/index.js › check()`.
  3. Acrescente a versão para imprimir em `screens/tpc.js`.
- **Outra disciplina** (por exemplo, Estudo do Meio): acrescente-a a `DISCIPLINAS` e crie os temas e os geradores. A interface adapta-se sozinha.

Depois de qualquer alteração, corra nesta pasta:

```powershell
node --test tests/*.test.mjs
```

```powershell
node tools/build-sw.mjs
```

---

## 4. Limitações conhecidas

- **Testes em iPhone real:** não houve acesso a um iPhone nem ao motor WebKit durante o desenvolvimento. A aplicação foi testada em Chromium, com emulação de telemóvel (375×812) e de tablet (768×1024).
  - O código evita APIs que o Safari não suporta e usa as meta-etiquetas Apple, as áreas seguras e o `apple-touch-icon`.
  - Recomenda-se, mesmo assim, uma verificação rápida no iPhone depois de publicar: instalar, fazer um exercício, fechar e reabrir.
  - Requisito: iOS/iPadOS 15 ou superior.
- **Armazenamento no iOS:** o Safari pode apagar dados de sites *não instalados* que não sejam usados durante semanas. Instalada no ecrã principal, a aplicação fica protegida, mas a **cópia de segurança semanal continua a ser recomendada**.
- **Progresso por dispositivo:** não há sincronização automática entre o iPhone e o computador, de propósito, para não haver servidores com dados da criança. Para transferir o progresso usa-se a cópia de segurança.
- **Voz:** a qualidade e a disponibilidade da voz pt-PT dependem do dispositivo. Sem voz, os ditados pedem a ajuda de um adulto.
- **Escrita livre:** não é avaliada automaticamente, de propósito. A correção é feita pelo adulto.
- **Desenhar:** a «construção/completação de figuras» é feita por pintura de quadrículas (simetria) e pelo relógio. Não há desenho à mão livre.
- **Pictogramas:** usam emoji inteiros, por isso os valores são sempre múltiplos da unidade da legenda. Não há meios-símbolos.
- **Imagens:** a maior parte das imagens são emoji do sistema, que variam ligeiramente entre o iPhone, o Windows e o Android.
- **Impressão:** no iPhone abre-se a folha de impressão do sistema (AirPrint ou «Guardar como PDF»). Para fichas impressas regularmente, o computador é mais prático.
