# Preparação para os Testes (versão 3)

Área nova da aplicação para a criança treinar para as fichas de avaliação da escola. As fontes consultadas e o que é confirmado ou estimado estão em [docs/FICHAS_FONTES.md](docs/FICHAS_FONTES.md).

## Fichas disponíveis: 162 fichas originais

| Disciplina | 1.º período | 2.º período | 3.º período | Total |
|---|---|---|---|---|
| Português | 19 | 15 | 20 | 54 |
| Matemática | 19 | 15 | 20 | 54 |
| Estudo do Meio | 19 | 15 | 20 | 54 |
| **Total** | **57** | **45** | **60** | **162** |

**Fichas por momento, em cada disciplina:**

| Momento | Fichas |
|---|---|
| Diagnóstico | 4 |
| Intercalar do 1.º período | 5 |
| **Final do 1.º período** | **10** (prioritária: aparece aberta e assinalada «Agora» em dezembro) |
| Intercalar do 2.º período | 5 |
| Final do 2.º período | 10 |
| Intercalar do 3.º período | 5 |
| Final do 3.º período | 10 |
| Global do 2.º ano | 5 |

Mais as **fichas personalizadas** e as **simulações** do próximo teste, sem limite. Cada ficha concreta tem sempre as mesmas perguntas, por isso pode ser impressa e repetida. A opção «Nova ficha com as mesmas competências» cria uma **variante** com perguntas diferentes.

## Conteúdos avaliados por período

A distribuição é uma estimativa: as escolas seguem ordens diferentes. As matérias «não lecionadas» são substituídas automaticamente.

| Disciplina | 1.º período | 2.º período (acrescenta) | 3.º período (acrescenta) |
|---|---|---|---|
| **Português** | Leitura e compreensão (texto próprio de cada ficha), ordem alfabética, divisão silábica, número de sílabas, sílaba tónica, singular e plural, masculino e feminino, nomes próprios e comuns, pontuação, ortografia, construção de frases, palavras e imagens, ditado, escrita | adjetivos, verbos, sinónimos, antónimos, correção de erros | famílias de palavras, classes de palavras |
| **Matemática** | ler e escrever números, unidades/dezenas/centenas, decompor, comparar e ordenar, sequências, pares e ímpares, adição, subtração, cálculo mental, problemas, figuras, sólidos, horas, calendário, padrões | multiplicação e tabuadas, dinheiro, comprimento, tabelas e gráficos | divisão, frações, arredondamentos, área, voltas |
| **Estudo do Meio** | a família e a comunidade, o tempo e a história pessoal (passado, calendário, documentos), o corpo humano (incl. dentição), saúde e segurança (higiene, alimentação, acidentes) | a água, o tempo e as estações, os animais | as plantas, o ambiente, Portugal e o espaço, materiais e tecnologia |

**Textos de leitura:** 30 textos originais, 10 por período. São narrativas, textos informativos, poemas, receitas, convites e cartas. Cada um tem 7 perguntas: escolha múltipla com inferência, verdadeiro/falso, ordenação, completar e uma resposta escrita.

## Como é cada ficha

- **Cabeçalho:** disciplina, ano, período, nome, data, duração indicativa (ajustável) e instruções.
- **Grupos:** I, II, III… com a **cotação de cada pergunta**, num total de 100%.
- **Tipos de pergunta:**
  - escolha múltipla;
  - verdadeiro/falso;
  - escrita curta;
  - completar;
  - ordenar;
  - associar;
  - classificar;
  - identificar em frases e imagens;
  - cálculo;
  - problemas;
  - relógio e dinheiro;
  - divisão silábica;
  - ditado;
  - texto livre.
- **Classificação de 0 a 100%** e menção indicativa: 0–49 Insuficiente, 50–69 Suficiente, 70–89 Bom, 90–100 Muito Bom. É a escala mais comum nas fontes, mas **não é a classificação da escola**.
- **Correção parcial:** nas perguntas com várias partes (associar, classificar, ordenar, assinalar), a pontuação é proporcional ao que está certo.
- **Respostas escritas:** são corrigidas pelo adulto (*Área dos Pais › Fichas e escola*), com critérios e um exemplo de resposta. **Enquanto houver respostas por corrigir, a classificação é só provisória.**

## Modos

| Modo de treino | Modo de avaliação |
|---|---|
| Correção imediata, pistas, explicação dos erros, nova tentativa e exercício parecido depois de um erro | Sem pistas nem indicação de certo/errado; todas as perguntas numa página |
| Regista a percentagem de acertos à primeira | Permite deixar perguntas para depois, rever (grelha com as respondidas e as por responder) e confirmar antes de entregar |
| | Temporizador **opcional** e sem pressão (mostra o tempo, não conta para trás) |
| | No fim: classificação; contagem de certas, parciais, erradas, por responder e por corrigir; correção pergunta a pergunta com a resposta dada, a resposta certa, a explicação e a resolução passo a passo; matérias a reforçar com «Treinar estas matérias»; «Nova ficha com as mesmas competências» |

## O Meu Próximo Teste

O adulto indica:
- a disciplina;
- a data;
- as matérias do teste;
- as dificuldades (opcional);
- os minutos de estudo por dia.

A aplicação gera um plano dia a dia:
1. Revisão da matéria (lição).
2. Exercícios adaptados.
3. Um jogo da disciplina.
4. Nos últimos dias, a **simulação do teste** em modo de avaliação.

O plano é recalculado todos os dias com os resultados da criança: começa pelo que domina menos e pelas dificuldades indicadas.

## Fichas da escola (Área dos Pais)

**Documentos:**
- Podem adicionar-se fotografias ou PDF de fichas, páginas do manual, matrizes, trabalhos de casa ou listas de matérias. Ficam guardados **só no aparelho** (IndexedDB).
- **Ler texto (OCR):** o texto é reconhecido **no próprio aparelho**, com Tesseract.js e pdf.js incluídos na aplicação. Nada é enviado para fora.
  - Nos PDF digitais usa-se o texto do próprio PDF. As páginas digitalizadas passam por OCR.
- O texto extraído aparece para **rever e corrigir**. Depois a aplicação sugere as matérias, o adulto confirma e só então o documento fica validado.
- A partir das matérias validadas, cria-se uma **ficha de preparação**.
- Também é possível introduzir as matérias **à mão**.
- A aplicação **não transforma automaticamente** as perguntas de uma fotografia em exercícios interativos, porque isso exigiria inteligência artificial externa. Para isso há *Conteúdos › Acrescentar exercícios*.

**Fichas personalizadas:** escolhe-se a disciplina, o período e as matérias (só as lecionadas), o número de perguntas, a dificuldade, os tipos de exercício, a duração e as competências a reforçar, que aparecem mais vezes.

**Correção das respostas escritas** e **histórico de avaliações.**

## Histórico de avaliações

Para cada criança, a aplicação guarda:
- fichas realizadas (data, modo, classificação, menção indicativa);
- evolução das classificações por disciplina (gráfico);
- médias por disciplina;
- resultados por matéria, com as competências adquiridas (≥ 80%), a consolidar e a rever;
- erros mais frequentes;
- comparação com a tentativa anterior da mesma ficha.

Os resultados entram também na aprendizagem adaptativa: cada pergunta corrigida conta para o nível e para a revisão espaçada do tema.

## Impressão e PDF

Cada ficha pode ser impressa ou guardada em PDF de três formas:
- **sem respostas**, no estilo das fichas escolares: cabeçalho com escola, nome, n.º, turma, data, apreciação e professor; grupos; cotação ao lado de cada pergunta; linhas para escrever; caixa de «Cálculos» e «Resposta:» nos problemas;
- **com soluções**, a vermelho;
- só os **critérios de correção**, com a cotação, a resposta e a regra para as respostas parciais.

Também se pode imprimir o **relatório individual** de cada ficha feita.

Para exportar em PDF, escolha «Guardar como PDF» na janela de impressão.

## Limitações

- **Distribuição por período:** é uma estimativa (ver fontes). Por isso convém marcar as matérias lecionadas em *Área dos Pais › Matérias*.
- **Fichas sem texto de leitura:** as fichas de Matemática e de Estudo do Meio não têm textos longos. Usam os geradores e o banco de exercícios já validados.
- **OCR:**
  - funciona bem em texto impresso nítido; fotografias tortas, escuras ou escritas à mão dão piores resultados, e o texto tem sempre de ser revisto;
  - o motor tem cerca de 10 MB e só é descarregado na primeira utilização (com Internet); depois funciona sem rede;
  - precisa de iOS 16 ou mais recente.
- **Ficheiros importados:** as fotografias e os PDF **não entram na cópia de segurança** (são grandes). O texto validado e as matérias entram.
- **Respostas escritas e ditados:** precisam de um adulto (para ler o ditado se não houver voz e para corrigir as respostas abertas).
