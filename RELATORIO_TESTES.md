# Relatório de testes

Data: 28/11/2026. Ambiente: Windows 11, Node.js 24 e browser Chromium integrado, com emulação de iPhone (375×812) e de iPad (768×1024).

## 1. Testes automatizados (`node --test tests/*.test.mjs`)

**Resultado: 70 testes, 70 aprovados, 0 falhados.**

| Ficheiro | O que verifica |
|---|---|
| `generators.test.mjs` | Para **cada um dos 49 geradores**, nos níveis 1, 2 e 3, 250 exercícios por nível (cerca de 36 750 exercícios), verifica os 7 pontos da lista abaixo. |
| | Aritmética: o resultado corresponde ao enunciado (somas, subtrações, produtos, termos em falta, compensação). |
| | Só aparecem as tabuadas das AE (2, 3, 4, 5, 10). |
| | Divisões sempre exatas. |
| | Números por extenso em pt-PT (dezasseis, catorze, cem/cento…), horas, euros. |
| | Banco de palavras: as sílabas reconstroem a palavra; a sílaba tónica é válida; não há duplicados. |
| | Ortografia: as lacunas formam a palavra e nenhuma opção errada forma a palavra certa. |
| | Frases anotadas: têm verbo e pontuação final; os nomes próprios têm maiúscula. |
| | Histórias: as personagens existem no texto e os distratores não; as perguntas são válidas. |
| | O mecanismo que evita perguntas recentes funciona (sem repetições). |
| `adaptive.test.mjs` | O nível sobe com domínio e desce com erros. |
| | Repetição espaçada: os acertos adiam a revisão, os erros antecipam-na e a caixa sobe no máximo uma vez por dia. |
| | «Dominado» exige prática em 2 dias diferentes. |
| | A revisão prioriza os temas com mais erros e ignora os temas bloqueados pelo adulto. |
| | Estatísticas diárias por disciplina. |
| | Cópia de segurança: exportar, apagar, importar e obter tudo igual; ficheiros inválidos são recusados. |
| | Migração de dados antigos. |
| | Medalhas (sem atribuição duplicada) e desbloqueios. |

Pontos verificados em cada exercício gerado pelo `generators.test.mjs`:
1. Estrutura completa: enunciado, pista e explicação.
2. Sem texto inválido (`undefined`, `NaN`, `null`).
3. Opções sem repetições, com índice certo válido.
4. Respostas numéricas inteiras e não negativas.
5. **A resposta certa é aceite.**
6. **Uma resposta errada é rejeitada.**
7. Variedade suficiente (evita perguntas repetidas).

Durante os testes foram detetados e **corrigidos** estes problemas:
- Perguntas de feminino/plural com uma só opção.
- Distratores sem sentido («bolae», «amigoa»).
- Itens repetidos em frases com palavras iguais.
- Distratores de plural/singular pouco plausíveis e enunciado confuso na multiplicação como adição repetida.

## 2. Testes no browser (interface)

| Teste | Resultado |
|---|---|
| Desenhar **2205 exercícios** (todos os geradores × 3 níveis × 15) com ilustrações, mostrar a solução e bloquear | ✅ 0 erros |
| Abrir os 23 ecrãs principais (início, aprender, lições, rever, conquistas, jogos ×10, TPC, missão, pais) | ✅ sem erros na consola |
| Erro numa adição → incentivo → pista → explicação passo a passo → exercício semelhante | ✅ |
| Divisão silábica tocando entre as letras («cai-xa») | ✅ |
| Classificar **arrastando** com o rato («Lisboa» → Nome próprio) e **por toques** (alternativa acessível) | ✅ ambos |
| Relógio: arrastar o ponteiro das horas e validar | ✅ (corrigido: o ponteiro das horas ficava por baixo do dos minutos) |
| **Missão do Dia completa**: 21 exercícios com respostas certas e erradas, exercícios semelhantes, mini-jogo (Corrida das tabuadas, modo sem relógio) e resumo final | ✅ missão contada, estrelas e medalhas atribuídas |
| Área dos Pais: criar PIN, abrir os 7 separadores | ✅ |
| Criar uma ficha de TPC com 7 matérias e 8 exercícios; gerar a versão para imprimir com soluções | ✅ (adaptados os enunciados impressos: «Sublinha», «Divide em sílabas»…) |
| Resolver uma ficha de TPC (escolha, sílabas, classificação) | ✅ |
| Escrita livre → aparece em «Correções» → o adulto deixa recado e estrelas → o recado aparece no ecrã inicial | ✅ |
| Acrescentar uma palavra («es-qui-lo») e um exercício próprio → aparecem nos exercícios gerados | ✅ |
| Relatório HTML e histórico CSV | ✅ |
| Personalizar o Tito (óculos) | ✅ |
| **Conservação do progresso** depois de recarregar a página | ✅ (estrelas, missões, TPC e temas mantidos) |
| **Exportar → apagar tudo → importar** a cópia de segurança | ✅ dados idênticos; ficheiro inválido recusado com mensagem |
| **Instalação offline**: o service worker guarda os 35 ficheiros | ✅ |
| **Funcionamento sem servidor/Internet**: servidor desligado, a aplicação recarrega e navega (jogos, lições, treino, missão) | ✅ |
| **Atualização**: nova versão detetada → barra «Atualizar agora» → versão nova ativa, cache antiga apagada, progresso mantido | ✅ |
| Ecrã de telemóvel (375 px) e de tablet (768 px) | ✅ (corrigidos: variáveis CSS do labirinto, separadores de sílabas mais largos para o dedo, conflitos de classes CSS) |

## 3. Não testado (e porquê)

- **Safari no iPhone real e «Adicionar ao ecrã principal»:** não havia dispositivo iOS nem motor WebKit disponível no ambiente de desenvolvimento.
  - Foram tomadas as precauções da secção *Limitações* do README.
  - Depois de publicar, confirme no iPhone: instalar → fazer um exercício → fechar a aplicação → reabrir em modo de avião → o progresso continua lá.
- **Voz pt-PT:** depende das vozes instaladas no dispositivo. No ambiente de teste não havia voz portuguesa. O código escolhe automaticamente a voz pt-PT e, na falta dela, mostra a alternativa para um adulto ler.
- **Impressão em papel:** foi verificado o conteúdo gerado para impressão, mas não uma impressão física.


---

# Versão 2: Estudo do Meio, perfis e mascotes (29/11/2026)

## Testes automatizados

Comando: `node --test tests/*.test.mjs`. **Resultado: 85 testes, 85 aprovados, 0 falhados.**

| Ficheiro | O que verifica |
|---|---|
| `generators.test.mjs` | Os 59 geradores (incluindo os 10 de Estudo do Meio), com 250 exercícios por nível: estrutura, resposta certa aceite e errada rejeitada |
| `em-banco.test.mjs` | Os 577 exercícios do banco: estrutura, tipos, índices, opções, ids únicos, enunciados repetidos. As 141 curiosidades: campos e fonte |
| `adaptive.test.mjs` | Todos os testes anteriores, mais os novos de perfis e amigos (lista abaixo) |

Testes novos de perfis e amigos em `adaptive.test.mjs`:
- **Migração do formato antigo:** os dados, o PIN e o Tito são mantidos.
- **Perfis:** criar e trocar de criança, sem misturar progressos.
- **Cópia de segurança:** exportar e importar todas as crianças.
- **Apagar perfis:** não é possível apagar o último.
- **Amigos e cores:** o mascote escolhido não aparece como amigo; desbloqueio por medalhas; a cor própria do mascote está sempre disponível.

## Testes no browser (Chromium, iPhone 375×812 e iPad 768×1024)

| Teste | Resultado |
|---|---|
| **Migração de dados reais da v1** (estrelas, níveis, definições, PIN) para o 1.º perfil | ✅ tudo preservado; Estudo do Meio ativo |
| Desenhar os **577 exercícios** de Estudo do Meio | ✅ 0 erros |
| Abrir **32 ecrãs** (perfis, mascote, aprender, explorar ×4, laboratório, curiosidade, jogos, missão, conquistas, 11 jogos…) | ✅ sem erros |
| **Labirinto** no nível 3 em ecrã de 375 px | ✅ largura da página = largura do ecrã (antes cortava o lado direito) |
| Criar o 2.º perfil (Pedro + Raposa Rui), trocar e voltar à Ana | ✅ progressos separados; «Quem vai aprender hoje?» ao abrir |
| Cópia de segurança com 2 crianças: exportar → apagar tudo → importar | ✅ |
| Laboratório «gelo» (termómetro) e «flutua» (hipótese por classificação, teste dos 8 objetos) | ✅ 6 passos completos, comparação com a previsão |
| Jogos: Gota de Água, A Minha Planta, Missão Reciclagem, Detetive do Corpo Humano | ✅ completos, com medalha «Amigo do ambiente» |
| **Ficha de avaliação** de Estudo do Meio | ✅ sem pistas durante a ficha; correção e explicações no fim |
| Ficha filtrada por subtema | ✅ (corrigido: havia perguntas repetidas) |
| Área dos Pais: 10 separadores; criar ficha com subtema e modo de avaliação; registar teste a 5 dias | ✅ plano de revisão diário e cartão no ecrã inicial |
| **Missão do Dia com as 3 disciplinas** (36 exercícios, mini-jogo de EM, resumo) | ✅ |
| «Explica de outra maneira» depois de um erro | ✅ |
| **Offline:** o service worker guarda 55 ficheiros; servidor desligado → as áreas novas abrem | ✅ |

**Correções feitas durante os testes:**
- erro de sintaxe num separador novo dos pais;
- pontos do corpo humano desalinhados;
- janelas que ficavam abertas ao mudar de ecrã;
- títulos partidos a meio das palavras;
- explicações que diziam «Isso mesmo!» depois de um erro;
- texto sobre a ebulição e a evaporação.

**Revisão manual do conteúdo:** 24 exercícios escolhidos ao acaso estavam todos corretos.

**Atualização de uma instalação da v1, testada no endereço publicado:**
- O Chrome que tinha a v1 descarregou a v2, que ficou «à espera».
- A v1 só mostra a barra de atualização se a deteção acontecer durante a própria visita. Por isso, na v1 é preciso fechar a aplicação e voltar a abri-la (instruções em INSTALACAO.md).
- A v2 passou a mostrar a barra também quando a atualização já está à espera, e procura atualizações quando volta a ficar visível. Testado com uma atualização simulada: ✅

**Continua sem teste:** o Safari num iPhone real.


## Correção da voz (2.ª atualização da v2)

- **Problema:** algumas leituras em voz alta começavam sozinhas, sem carregar em «Ouvir». Acontecia em Explorar o Mundo, no laboratório, nos jogos de Estudo do Meio, no ditado, na memória, na caça às sílabas e na escolha do mascote.
- **Correção:** a voz só toca quando se carrega num botão «Ouvir». Quem preferir pode ligar a leitura automática em *Área dos Pais › Definições*; vem desligada.
- **Teste:** contei as chamadas à voz no browser.
  - Abrir um elemento do Explorar, percorrer uma experiência, jogar a Gota de Água e abrir um ditado deram 0 leituras automáticas.
  - Carregar em «Ouvir» deu 1 leitura em cada caso. ✅
- **Novidade:** painel «Testar e escolher a voz» em *Definições*. Mostra as vozes portuguesas do aparelho, cada uma com 3 tons (normal, mais aguda e tipo infantil), para ouvir e escolher.


## Vozes e acessórios (3.ª atualização da v2)

- **Vozes:** a aplicação só usa vozes de **português de Portugal**. As vozes de outros países (por exemplo, do Brasil) deixam de aparecer no painel de testes e nunca são usadas. Se não houver nenhuma voz pt-PT instalada, os botões «Ouvir» não falam.
- **Kokoro:** foram feitos testes com o Kokoro, mas não foi adotado. Fica a voz do aparelho.
- **Acessórios:** há 10 acessórios novos, num total de 18. Foram verificados visualmente nos 5 mascotes.
  - 8 desbloqueiam-se com estrelas: óculos de sol, flor, laço ao pescoço, gorro, medalha, chapéu de cozinheiro, chapéu de pirata e tiara de estrelas.
  - 2 desbloqueiam-se com medalhas: a lupa de explorador e os óculos de cientista.
- **Testes:** 85/85 aprovados.


---

# Versão 3: Preparação para os Testes (02/12/2026)

## Testes automatizados

Comando: `node --test tests/*.test.mjs`. **Resultado: 93 testes, 93 aprovados, 0 falhados.**

O ficheiro novo `fichas.test.mjs` verifica:
- **Textos de leitura:** 30 textos, 10 por período; as respostas são válidas e a frase de «completar» existe no texto.
- **Catálogo:** 162 fichas, com pelo menos 10 por disciplina e por período.
- **Cada uma das 162 fichas:**
  - as cotações somam 100 e cada grupo soma a sua cotação;
  - não há perguntas repetidas;
  - todas as matérias pertencem ao período;
  - todas as respostas certas dão a cotação toda (exceto as respostas escritas, que ficam por corrigir e impedem uma classificação definitiva);
  - tudo em branco dá 0.
- **Determinismo:** a mesma ficha sai sempre igual, e a variante e as outras fichas são diferentes.
- **Matérias não lecionadas:** são substituídas.
- **Correção parcial** proporcional.
- **Fichas personalizadas:** respeitam as matérias, o número de perguntas e o tipo.
- **Escala de menções.**

## Testes no browser (Chromium, ecrã de iPhone)

| Teste | Resultado |
|---|---|
| 13 páginas novas (área, listas por disciplina, capas de fichas dos 8 momentos, histórico, próximo teste) | ✅ sem erros |
| **Modo de avaliação** (ficha de Português com 18 perguntas): responder a algumas, deixar outras, rever, confirmar a entrega com perguntas por responder | ✅ |
| Classificação provisória enquanto havia 1 resposta escrita por corrigir; correção pelo adulto (5 pontos) → classificação final 22% | ✅ |
| **Modo de treino** (Estudo do Meio, 12 perguntas) → registado no histórico | ✅ |
| Histórico: evolução, médias por disciplina, resultados por matéria | ✅ |
| Impressão: ficha sem respostas (cabeçalho escolar), com soluções (17), critérios (21 linhas), relatório individual | ✅ |
| O Meu Próximo Teste: plano de 20 min por dia com lição, exercícios, jogo e simulação; a simulação abre como ficha | ✅ |
| **OCR local** de uma imagem com texto impresso | ✅ texto lido corretamente |
| **PDF** com texto digital | ✅ texto extraído |
| Sugestão de matérias a partir do texto | ✅ (corrigido um falso positivo: «lh» em «Sublinha») |
| Regressão: 22 ecrãs anteriores | ✅ sem erros |

**Continua sem teste:** o Safari num iPhone real, incluindo o OCR no iPhone (precisa de iOS 16 ou mais recente).
