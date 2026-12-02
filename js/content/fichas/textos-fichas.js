// Textos originais para fichas de avaliação de Português — 2.º ano (Portugal)
// Português europeu, AO 1990. 10 textos por período, 7 perguntas cada.

export const TEXTOS_FICHAS = [
  // ───────────────────────── 1.º PERÍODO ─────────────────────────
  {
    id: 'f01', periodo: 1, tipo: 'narrativo', titulo: 'O novelo do Bigodes', emoji: '🧶',
    paragrafos: [
      'O Bigodes é um gato cinzento e muito curioso. Vive numa casa amarela com a avó Rosa.',
      'Um dia, a avó estava a fazer uma camisola azul. Deixou o novelo de lã em cima do sofá e foi à cozinha buscar um chá.',
      'O Bigodes saltou para o sofá e começou a brincar com o novelo. Rolou, puxou e deu cambalhotas.',
      'Quando a avó voltou, o gato estava todo enrolado em lã azul. Parecia um presente!',
      'A avó riu-se muito e disse: — Afinal, a primeira camisola é para ti, Bigodes!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'De que cor é o Bigodes?', opcoes: ['Preto.', 'Cinzento.', 'Branco.'], correta: 1, explicacao: 'O texto diz: «O Bigodes é um gato cinzento».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde foi a avó buscar o chá?', opcoes: ['À cozinha.', 'Ao jardim.', 'À loja.'], correta: 0, explicacao: 'A avó «foi à cozinha buscar um chá».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque disse a avó que a primeira camisola era para o Bigodes?', opcoes: ['Porque o gato lhe pediu uma camisola.', 'Porque estava muito frio em casa.', 'Porque o gato estava todo enrolado na lã, como se estivesse vestido.'], correta: 2, explicacao: 'O gato ficou enrolado em lã azul, parecia que já tinha vestida a camisola. A avó fez uma brincadeira.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A avó Rosa estava a fazer uma camisola azul.', verdadeiro: true },
        { texto: 'O novelo estava em cima da mesa.', verdadeiro: false },
        { texto: 'O Bigodes deu cambalhotas com o novelo.', verdadeiro: true },
        { texto: 'A avó ficou zangada com o gato.', verdadeiro: false }
      ], explicacao: 'O novelo estava em cima do sofá e a avó riu-se muito, não ficou zangada.' },
      { tipo: 'ordenar', itens: ['A avó estava a fazer uma camisola.', 'A avó foi à cozinha buscar um chá.', 'O Bigodes brincou com o novelo.', 'A avó encontrou o gato enrolado em lã.'], explicacao: 'Primeiro a avó tricotava, depois saiu, o gato brincou e, quando ela voltou, encontrou-o enrolado.' },
      { tipo: 'completar', frase: 'O Bigodes é um gato cinzento e muito ___.', resposta: 'curioso', opcoes: ['preguiçoso', 'curioso', 'zangado'], explicacao: 'Logo na primeira frase: «um gato cinzento e muito curioso».' },
      { tipo: 'aberta', pergunta: 'Porque achas que a avó se riu em vez de ficar zangada?', criterios: 'Resposta completa: refere que o gato ficou com um ar engraçado (enrolado na lã, parecia um presente) e/ou que a avó gosta muito do gato e achou graça à brincadeira. Parcialmente correta: diz só «porque era engraçado» sem explicar o que era engraçado.', respostaModelo: 'A avó riu-se porque o Bigodes ficou muito engraçado, todo enrolado em lã azul, parecia um presente.' }
    ]
  },
  {
    id: 'f02', periodo: 1, tipo: 'informativo', titulo: 'O ouriço-cacheiro', emoji: '🦔',
    paragrafos: [
      'O ouriço-cacheiro é um animal pequeno. Tem o corpo coberto de picos.',
      'Quando tem medo, enrola-se e fica parecido com uma bola de picos. Assim, os outros animais não lhe tocam.',
      'Durante o dia, o ouriço dorme escondido debaixo das folhas. À noite, sai para procurar comida. Gosta de comer caracóis, minhocas e insetos.',
      'No inverno, quando está muito frio, o ouriço hiberna. Isto quer dizer que dorme durante muitas semanas.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'O que cobre o corpo do ouriço-cacheiro?', opcoes: ['Penas.', 'Picos.', 'Escamas.'], correta: 1, explicacao: 'O texto diz: «Tem o corpo coberto de picos».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quando sai o ouriço para procurar comida?', opcoes: ['À noite.', 'De manhã cedo.', 'À hora do almoço.'], correta: 0, explicacao: '«À noite, sai para procurar comida.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que os outros animais não tocam no ouriço quando ele está enrolado?', opcoes: ['Porque ele é muito grande.', 'Porque ele está escondido nas folhas.', 'Porque se iam picar nos picos.'], correta: 2, explicacao: 'Enrolado, o ouriço parece uma bola de picos. Quem lhe tocasse ia picar-se.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O ouriço é um animal muito grande.', verdadeiro: false },
        { texto: 'O ouriço dorme durante o dia.', verdadeiro: true },
        { texto: 'No inverno, o ouriço vai nadar.', verdadeiro: false },
        { texto: 'O ouriço come caracóis e minhocas.', verdadeiro: true }
      ], explicacao: 'O ouriço é pequeno e, no inverno, hiberna (dorme muitas semanas).' },
      { tipo: 'ordenar', itens: ['O ouriço tem o corpo coberto de picos.', 'Quando tem medo, enrola-se.', 'À noite, procura comida.', 'No inverno, hiberna.'], explicacao: 'É a ordem pela qual o texto apresenta as informações.' },
      { tipo: 'completar', frase: 'Gosta de comer caracóis, minhocas e ___.', resposta: 'insetos', opcoes: ['folhas', 'insetos', 'bolachas'], explicacao: 'O texto diz que o ouriço gosta de comer «caracóis, minhocas e insetos».' },
      { tipo: 'aberta', pergunta: 'Se encontrares um ouriço no jardim durante o dia, o que achas que ele está a fazer? Explica.', criterios: 'Resposta completa: diz que está a dormir (escondido debaixo das folhas) e justifica com o texto (de dia o ouriço dorme). Também se aceita «a hibernar», se referir o inverno. Parcialmente correta: diz só «a dormir» sem explicar porquê.', respostaModelo: 'Está a dormir escondido debaixo das folhas, porque o ouriço dorme durante o dia e só sai à noite.' }
    ]
  },
  {
    id: 'f03', periodo: 1, tipo: 'poema', titulo: 'Lengalenga da sopa', emoji: '🥕',
    paragrafos: [
      'Uma cenoura cor de laranja\nsaltou para dentro da panela.\nDisse a batata: — Que confusão!\nAgora eu vou atrás dela!',
      'Veio a couve, veio o nabo,\nveio o feijão a correr,\ne a abóbora, gorducha,\nquase não conseguia caber.',
      'A panela fez blu-blu,\no vapor fez fu-fu-fu.\nA sopa está pronta, que alegria!\nQuem a vai comer? És tu!\nCom pão e colher na mão,\nsopa quentinha para o serão!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Quem saltou primeiro para dentro da panela?', opcoes: ['A batata.', 'A couve.', 'A cenoura.'], correta: 2, explicacao: 'O poema começa com a cenoura a saltar para a panela; a batata foi atrás dela.', inferencia: false },
      { tipo: 'escolha', pergunta: 'Que som fez a panela?', opcoes: ['Blu-blu.', 'Fu-fu-fu.', 'Tic-tac.'], correta: 0, explicacao: '«A panela fez blu-blu»; quem fez fu-fu-fu foi o vapor.', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que a abóbora quase não cabia na panela?', opcoes: ['Porque chegou atrasada.', 'Porque era gorducha e ocupava muito espaço.', 'Porque não gostava de sopa.'], correta: 1, explicacao: 'A abóbora era «gorducha», ou seja, grande. Por isso ocupava muito espaço na panela cheia.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A cenoura é cor de laranja.', verdadeiro: true },
        { texto: 'A batata ficou fora da panela.', verdadeiro: false },
        { texto: 'O feijão veio a correr.', verdadeiro: true },
        { texto: 'No fim, a sopa ficou queimada.', verdadeiro: false }
      ], explicacao: 'A batata foi atrás da cenoura para a panela e, no fim, a sopa ficou pronta.' },
      { tipo: 'ordenar', itens: ['A cenoura saltou para a panela.', 'A batata foi atrás dela.', 'Vieram a couve, o nabo, o feijão e a abóbora.', 'A sopa ficou pronta.'], explicacao: 'É a ordem das estrofes do poema.' },
      { tipo: 'completar', frase: 'veio o feijão a ___,', resposta: 'correr', opcoes: ['correr', 'cantar', 'dormir'], explicacao: 'No poema lê-se: «veio o feijão a correr».' },
      { tipo: 'aberta', pergunta: 'Escreve o nome de três legumes que entraram na sopa.', criterios: 'Resposta completa: três legumes do poema entre cenoura, batata, couve, nabo, feijão e abóbora, escritos corretamente. Parcialmente correta: um ou dois legumes certos, ou um legume que não aparece no poema.', respostaModelo: 'Entraram na sopa a cenoura, a couve e a abóbora.' }
    ]
  },
  {
    id: 'f04', periodo: 1, tipo: 'narrativo', titulo: 'O chapéu da Rita', emoji: '🚌',
    paragrafos: [
      'Todas as manhãs, a Rita apanha o autocarro para ir para a escola. Leva sempre o seu chapéu vermelho.',
      'Numa segunda-feira, estava muito vento. Quando a Rita saiu do autocarro, o vento levou-lhe o chapéu!',
      'O chapéu voou por cima da rua e foi parar à cabeça de um cão que estava a passear com o dono.',
      'O dono do cão devolveu o chapéu à Rita. — O meu Farrusco tem bom gosto! — disse ele, a sorrir.',
      'A Rita agradeceu e deu uma festinha ao Farrusco.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Como vai a Rita para a escola?', opcoes: ['De bicicleta.', 'De autocarro.', 'A pé.'], correta: 1, explicacao: '«A Rita apanha o autocarro para ir para a escola.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Em que dia aconteceu a história?', opcoes: ['Num domingo.', 'Numa sexta-feira.', 'Numa segunda-feira.'], correta: 2, explicacao: 'O texto diz: «Numa segunda-feira, estava muito vento.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque disse o dono que o Farrusco tinha «bom gosto»?', opcoes: ['Porque o chapéu era bonito e o cão parecia tê-lo escolhido para si.', 'Porque o cão gosta de comer chapéus.', 'Porque o cão corria muito depressa.'], correta: 0, explicacao: 'O chapéu caiu na cabeça do cão. O dono brincou, como se o cão tivesse escolhido um chapéu bonito.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O chapéu da Rita é vermelho.', verdadeiro: true },
        { texto: 'Nesse dia estava a chover muito.', verdadeiro: false },
        { texto: 'O chapéu foi parar à cabeça de um cão.', verdadeiro: true },
        { texto: 'A Rita ficou sem o chapéu.', verdadeiro: false }
      ], explicacao: 'Nesse dia estava muito vento (não chuva) e o dono do cão devolveu o chapéu à Rita.' },
      { tipo: 'ordenar', itens: ['A Rita saiu do autocarro.', 'O vento levou-lhe o chapéu.', 'O chapéu caiu na cabeça de um cão.', 'O dono do cão devolveu o chapéu.'], explicacao: 'É a ordem em que as coisas aconteceram na história.' },
      { tipo: 'completar', frase: 'A Rita agradeceu e deu uma festinha ao ___.', resposta: 'Farrusco', opcoes: ['Farrusco', 'dono', 'autocarro'], explicacao: 'A última frase diz que a Rita «deu uma festinha ao Farrusco».' },
      { tipo: 'aberta', pergunta: 'Porque achas que a Rita deu uma festinha ao Farrusco?', criterios: 'Resposta completa: liga a festinha ao chapéu (o cão «apanhou» o chapéu e o dono devolveu-o) e/ou a Rita ficou contente/agradecida. Parcialmente correta: diz só «porque gosta de cães» sem ligação à história.', respostaModelo: 'Porque ficou contente por recuperar o chapéu, que tinha ficado na cabeça do Farrusco.' }
    ]
  },
  {
    id: 'f05', periodo: 1, tipo: 'convite', titulo: 'Convite para a festa do Tomás', emoji: '🎈',
    paragrafos: [
      'Olá! Vou fazer oito anos e quero festejar contigo!',
      'A festa é no sábado, dia 14 de março, às três horas da tarde, no jardim da minha casa, na Rua das Flores, número 5.',
      'Vamos ter bolo de chocolate, sumo de laranja e um jogo de caça ao tesouro.',
      'Traz um chapéu engraçado, porque vamos fazer um concurso de chapéus!',
      'Responde até quarta-feira, por favor. Um abraço do teu amigo Tomás.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Quantos anos vai fazer o Tomás?', opcoes: ['Sete.', 'Oito.', 'Nove.'], correta: 1, explicacao: 'O Tomás escreve: «Vou fazer oito anos».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde vai ser a festa?', opcoes: ['Na escola.', 'No parque.', 'No jardim da casa do Tomás.'], correta: 2, explicacao: 'A festa é «no jardim da minha casa», diz o Tomás.', inferencia: false },
      { tipo: 'escolha', pergunta: 'Para que serve este texto?', opcoes: ['Para convidar um amigo para uma festa.', 'Para ensinar a fazer um bolo.', 'Para contar uma história de piratas.'], correta: 0, explicacao: 'O texto diz quando, onde e o que vai haver na festa: é um convite.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A festa é no sábado.', verdadeiro: true },
        { texto: 'Vai haver bolo de morango.', verdadeiro: false },
        { texto: 'É preciso responder até sexta-feira.', verdadeiro: false },
        { texto: 'A festa começa às três horas da tarde.', verdadeiro: true }
      ], explicacao: 'O bolo é de chocolate e é preciso responder até quarta-feira.' },
      { tipo: 'ordenar', itens: ['O Tomás diz que vai fazer oito anos.', 'Diz o dia, a hora e o local da festa.', 'Conta o que vai haver na festa.', 'Pede uma resposta até quarta-feira.'], explicacao: 'É a ordem pela qual as informações aparecem no convite.' },
      { tipo: 'completar', frase: 'Vamos ter bolo de chocolate, sumo de laranja e um jogo de caça ao ___.', resposta: 'tesouro', opcoes: ['tesouro', 'coelho', 'livro'], explicacao: 'Na festa vai haver «um jogo de caça ao tesouro».' },
      { tipo: 'aberta', pergunta: 'O que deves levar para a festa e porquê?', criterios: 'Resposta completa: um chapéu engraçado + porque vai haver um concurso de chapéus. Parcialmente correta: refere só o chapéu, sem a razão (ou só a razão).', respostaModelo: 'Devo levar um chapéu engraçado, porque vai haver um concurso de chapéus.' }
    ]
  },
  {
    id: 'f06', periodo: 1, tipo: 'narrativo', titulo: 'A galinha que contava ovos', emoji: '🐔',
    paragrafos: [
      'A galinha Josefina vivia numa quinta e adorava contar os seus ovos.',
      'Todas as manhãs dizia: — Um, dois, três! Os meus ovos estão aqui!',
      'Um dia, contou e só encontrou dois ovos. — Onde está o terceiro? — perguntou, aflita.',
      'Procurou no palheiro, procurou no jardim e procurou no galinheiro. Nada!',
      'De repente, ouviu um piu-piu. Debaixo da sua asa estava um pintainho pequenino e amarelo.',
      'A Josefina sorriu: — Afinal, o terceiro ovo já era um pintainho!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde vivia a galinha Josefina?', opcoes: ['Numa quinta.', 'Numa cidade.', 'Num barco.'], correta: 0, explicacao: '«A galinha Josefina vivia numa quinta».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde estava o pintainho?', opcoes: ['No palheiro.', 'Debaixo da asa da Josefina.', 'No jardim.'], correta: 1, explicacao: '«Debaixo da sua asa estava um pintainho pequenino e amarelo.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que aconteceu ao terceiro ovo?', opcoes: ['Rolou para o rio.', 'A Josefina perdeu-o no jardim.', 'Do ovo nasceu um pintainho.'], correta: 2, explicacao: 'A Josefina percebeu que «o terceiro ovo já era um pintainho»: o pintainho tinha nascido.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A galinha chamava-se Josefina.', verdadeiro: true },
        { texto: 'Ela contava os ovos à noite.', verdadeiro: false },
        { texto: 'A Josefina procurou no palheiro.', verdadeiro: true },
        { texto: 'O pintainho era preto.', verdadeiro: false }
      ], explicacao: 'Ela contava os ovos todas as manhãs e o pintainho era amarelo.' },
      { tipo: 'ordenar', itens: ['A Josefina contava os ovos de manhã.', 'Um dia, só encontrou dois ovos.', 'Procurou o terceiro ovo pela quinta.', 'Descobriu um pintainho debaixo da asa.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Procurou no palheiro, procurou no jardim e procurou no ___.', resposta: 'galinheiro', opcoes: ['galinheiro', 'rio', 'telhado'], explicacao: 'A Josefina procurou no palheiro, no jardim e no galinheiro.' },
      { tipo: 'aberta', pergunta: 'Como achas que a Josefina se sentiu quando encontrou o pintainho? Porquê?', criterios: 'Resposta completa: um sentimento positivo (feliz, contente, aliviada) + justificação (o ovo não se tinha perdido; tinha nascido um filhote). Parcialmente correta: só o sentimento, sem explicar.', respostaModelo: 'Sentiu-se feliz e aliviada, porque o ovo não se tinha perdido: tinha nascido um pintainho.' }
    ]
  },
  {
    id: 'f07', periodo: 1, tipo: 'receita', titulo: 'Salada de fruta', emoji: '🍓',
    paragrafos: [
      'Ingredientes: uma banana, uma maçã, duas laranjas, seis morangos e uma colher de mel.',
      'Material: uma taça, uma faca de pontas redondas e uma colher.',
      '1. Lava bem a maçã e os morangos.',
      '2. Pede ajuda a um adulto para descascar a banana e uma laranja.',
      '3. Corta a fruta em pedaços pequenos e põe tudo na taça.',
      '4. Espreme a outra laranja, junta o sumo e uma colher de mel. Mexe devagar.',
      '5. Guarda a taça no frigorífico durante meia hora. Depois, é só comer!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Quantos morangos leva a salada?', opcoes: ['Dez.', 'Quatro.', 'Seis.'], correta: 2, explicacao: 'Nos ingredientes estão «seis morangos».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde se guarda a salada antes de a comer?', opcoes: ['No frigorífico.', 'No armário.', 'No forno.'], correta: 0, explicacao: '«Guarda a taça no frigorífico durante meia hora.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que a faca deve ter pontas redondas?', opcoes: ['Para ser mais bonita.', 'Para as crianças não se magoarem.', 'Para cortar mais depressa.'], correta: 1, explicacao: 'Uma faca de pontas redondas é mais segura para quem está a aprender a cozinhar.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A salada leva ananás.', verdadeiro: false },
        { texto: 'É preciso uma colher de mel.', verdadeiro: true },
        { texto: 'A fruta deve ser cortada em pedaços pequenos.', verdadeiro: true },
        { texto: 'A salada vai ao forno.', verdadeiro: false }
      ], explicacao: 'O ananás não está nos ingredientes e a salada vai ao frigorífico, não ao forno.' },
      { tipo: 'ordenar', itens: ['Lavar a maçã e os morangos.', 'Descascar a banana e uma laranja.', 'Cortar a fruta em pedaços.', 'Guardar a taça no frigorífico.'], explicacao: 'É a ordem dos passos da receita.' },
      { tipo: 'completar', frase: 'Corta a fruta em pedaços pequenos e põe tudo na ___.', resposta: 'taça', opcoes: ['taça', 'mochila', 'panela'], explicacao: 'No passo 3, a fruta cortada vai para a taça.' },
      { tipo: 'aberta', pergunta: 'Porque achas que a salada deve ficar no frigorífico antes de a comermos?', criterios: 'Resposta completa: para a salada ficar fresca/fria (e mais saborosa). Parcialmente correta: resposta vaga como «porque sim» acompanhada de uma ideia próxima (ex.: «para ficar boa»).', respostaModelo: 'Para a salada de fruta ficar fresquinha e saber melhor.' }
    ]
  },
  {
    id: 'f08', periodo: 1, tipo: 'narrativo', titulo: 'O dente do Duarte', emoji: '🦷',
    paragrafos: [
      'O Duarte tinha um dente a abanar. Abanava quando ele comia sopa, abanava quando ele ria e abanava quando ele falava.',
      'Ao lanche, o Duarte deu uma dentada numa maçã. Crec! O dente ficou espetado na maçã!',
      '— Olha, mãe! Agora tenho uma janela na boca! — disse ele, muito contente.',
      'À noite, pôs o dente debaixo da almofada. De manhã, encontrou lá uma moeda brilhante e um bilhete: «Obrigada pelo dente. Lava bem os outros!»'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde ficou espetado o dente do Duarte?', opcoes: ['No pão.', 'Na sopa.', 'Na maçã.'], correta: 2, explicacao: '«O dente ficou espetado na maçã!»', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que encontrou o Duarte debaixo da almofada?', opcoes: ['Uma moeda e um bilhete.', 'Um rebuçado.', 'Um dente novo.'], correta: 0, explicacao: 'De manhã encontrou «uma moeda brilhante e um bilhete».', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que queria o Duarte dizer com «uma janela na boca»?', opcoes: ['Que tinha a boca cheia de maçã.', 'Que havia um espaço vazio onde estava o dente.', 'Que queria abrir a janela do quarto.'], correta: 1, explicacao: 'Quando um dente cai, fica um espaço vazio — parece uma janela aberta.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O dente abanava quando o Duarte ria.', verdadeiro: true },
        { texto: 'O dente caiu ao jantar.', verdadeiro: false },
        { texto: 'O Duarte ficou triste por perder o dente.', verdadeiro: false },
        { texto: 'O bilhete dizia para lavar bem os outros dentes.', verdadeiro: true }
      ], explicacao: 'O dente caiu ao lanche e o Duarte ficou «muito contente».' },
      { tipo: 'ordenar', itens: ['O dente do Duarte abanava.', 'O Duarte deu uma dentada numa maçã.', 'Pôs o dente debaixo da almofada.', 'De manhã, encontrou uma moeda e um bilhete.'], explicacao: 'É a ordem em que as coisas aconteceram.' },
      { tipo: 'completar', frase: 'À noite, pôs o dente debaixo da ___.', resposta: 'almofada', opcoes: ['cama', 'almofada', 'mesa'], explicacao: 'O Duarte pôs o dente «debaixo da almofada».' },
      { tipo: 'aberta', pergunta: 'Que conselho dava o bilhete ao Duarte? Porque achas que é um bom conselho?', criterios: 'Resposta completa: identifica o conselho (lavar bem os outros dentes) + explica a importância (dentes limpos e saudáveis, sem cáries). Parcialmente correta: só uma das duas partes.', respostaModelo: 'O bilhete dizia para lavar bem os outros dentes. É um bom conselho porque assim os dentes ficam limpos e saudáveis.' }
    ]
  },
  {
    id: 'f09', periodo: 1, tipo: 'poema', titulo: 'O caracol apressado', emoji: '🐌',
    paragrafos: [
      'O caracol Simão\nqueria chegar à feira.\nSaiu de casa em janeiro\ncom a casa às costas, inteira.',
      'Passou pela couve,\npassou pelo feijão\ne parou para dormir\numa sesta comprida\ndebaixo de um melão.',
      'Chegou à feira em agosto,\nmas a feira tinha acabado.\n— Não faz mal! — disse o Simão. —\nPara o ano, espero aqui sentado!',
      'E ainda hoje lá está,\nsentadinho ao pé do portão,\na dizer a quem passa:\n— Para o ano, ninguém me passa à frente, não!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Como se chamava o caracol?', opcoes: ['Simão.', 'João.', 'Tomé.'], correta: 0, explicacao: 'O poema começa: «O caracol Simão».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Em que mês saiu o caracol de casa?', opcoes: ['Em março.', 'Em janeiro.', 'Em agosto.'], correta: 1, explicacao: '«Saiu de casa em janeiro».', inferencia: false },
      { tipo: 'escolha', pergunta: 'O caracol era mesmo apressado?', opcoes: ['Sim, porque chegou primeiro.', 'Sim, porque correu muito.', 'Não, porque demorou muitos meses a chegar.'], correta: 2, explicacao: 'Saiu em janeiro e só chegou em agosto, quando a feira já tinha acabado. Era muito lento!', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O caracol leva a casa às costas.', verdadeiro: true },
        { texto: 'Chegou à feira em dezembro.', verdadeiro: false },
        { texto: 'Dormiu debaixo de um melão.', verdadeiro: true },
        { texto: 'No fim, o Simão ficou muito zangado.', verdadeiro: false }
      ], explicacao: 'Chegou em agosto e disse «Não faz mal!», ou seja, não ficou zangado.' },
      { tipo: 'ordenar', itens: ['O Simão saiu de casa.', 'Passou pela couve e pelo feijão.', 'Dormiu uma sesta debaixo de um melão.', 'Chegou à feira quando já tinha acabado.'], explicacao: 'É a ordem das ideias nas estrofes do poema.' },
      { tipo: 'completar', frase: 'queria chegar à ___.', resposta: 'feira', opcoes: ['praia', 'feira', 'escola'], explicacao: 'O Simão «queria chegar à feira».' },
      { tipo: 'aberta', pergunta: 'Porque achas que o título do poema é engraçado?', criterios: 'Resposta completa: explica o contraste — o título diz que o caracol é apressado, mas ele foi muito lento (de janeiro a agosto / chegou depois de a feira acabar). Parcialmente correta: diz só que o caracol é lento, sem ligar ao título.', respostaModelo: 'Porque diz que o caracol é apressado, mas ele foi tão lento que demorou de janeiro a agosto e chegou depois de a feira acabar.' }
    ]
  },
  {
    id: 'f10', periodo: 1, tipo: 'narrativo', titulo: 'O piquenique à chuva', emoji: '☂️',
    paragrafos: [
      'No domingo, a família do Gonçalo foi fazer um piquenique ao parque.',
      'Levaram sanduíches de queijo, ovos cozidos, fruta e uma garrafa de limonada.',
      'Quando estavam a estender a toalha, começou a chover. Toda a gente correu para debaixo de uma árvore.',
      '— E agora? — perguntou o Gonçalo, triste.',
      'A avó Lurdes abriu o seu enorme guarda-chuva às riscas. — Agora, fazemos um piquenique debaixo do guarda-chuva!',
      'E assim foi. Comeram todos muito juntinhos e riram-se com o barulho da chuva.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde foi a família fazer o piquenique?', opcoes: ['Ao parque.', 'À praia.', 'Ao quintal.'], correta: 0, explicacao: 'A família foi fazer um piquenique «ao parque».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como era o guarda-chuva da avó Lurdes?', opcoes: ['Pequeno e azul.', 'Enorme e às riscas.', 'Velho e roto.'], correta: 1, explicacao: 'A avó abriu o seu «enorme guarda-chuva às riscas».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como ficou o Gonçalo no fim da história?', opcoes: ['Zangado com a avó.', 'Triste, porque choveu.', 'Contente, porque o piquenique continuou.'], correta: 2, explicacao: 'No início estava triste, mas no fim todos se riram e comeram juntos: ficou contente.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'Levaram uma garrafa de limonada.', verdadeiro: true },
        { texto: 'O piquenique foi no sábado.', verdadeiro: false },
        { texto: 'A família foi logo para casa quando começou a chover.', verdadeiro: false },
        { texto: 'A avó tinha um guarda-chuva às riscas.', verdadeiro: true }
      ], explicacao: 'O piquenique foi no domingo e a família ficou a comer debaixo do guarda-chuva.' },
      { tipo: 'ordenar', itens: ['A família foi ao parque.', 'Começou a chover.', 'A avó abriu o guarda-chuva.', 'Comeram todos debaixo do guarda-chuva.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Levaram sanduíches de queijo, ovos cozidos, fruta e uma garrafa de ___.', resposta: 'limonada', opcoes: ['leite', 'limonada', 'água'], explicacao: 'Levaram «uma garrafa de limonada».' },
      { tipo: 'aberta', pergunta: 'O que achas da ideia da avó Lurdes? Explica.', criterios: 'Resposta completa: dá uma opinião e justifica com a história (ex.: boa ideia porque não estragou o piquenique / a família ficou junta e contente). Parcialmente correta: só a opinião («boa ideia») sem justificação.', respostaModelo: 'Acho que foi uma ótima ideia, porque assim o piquenique não acabou e a família divertiu-se com a chuva.' }
    ]
  },

  // ───────────────────────── 2.º PERÍODO ─────────────────────────
  {
    id: 'f11', periodo: 2, tipo: 'narrativo', titulo: 'O pinguim Paco vai à praia', emoji: '🐧',
    paragrafos: [
      'O Paco era um pinguim que vivia no Polo Sul, onde tudo é gelo e neve. Um dia, viu numa revista uma praia com areia amarela e palmeiras.',
      '— Quero ir à praia! — decidiu ele. Fez a mala e apanhou um barco.',
      'Quando chegou à praia, o sol estava muito forte. O Paco estendeu a toalha e comprou um gelado de morango.',
      'Mas, passados cinco minutos, o Paco já estava cheio de calor. O gelado derretia-se, a areia queimava-lhe as patas e ele só pensava no frio de casa.',
      '— Esta praia é bonita, mas é demasiado quente para mim! — disse ele.',
      'Voltou para casa e contou tudo aos amigos. Agora, quando tem saudades da praia, faz castelos de neve e come gelados à vontade!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde vivia o Paco?', opcoes: ['No Polo Sul.', 'Numa praia.', 'Num jardim zoológico.'], correta: 0, explicacao: '«O Paco era um pinguim que vivia no Polo Sul».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como viajou o Paco até à praia?', opcoes: ['De avião.', 'De autocarro.', 'De barco.'], correta: 2, explicacao: '«Fez a mala e apanhou um barco.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque voltou o Paco para casa?', opcoes: ['Porque não gostou do gelado.', 'Porque o calor da praia era demasiado para um pinguim.', 'Porque os amigos o chamaram.'], correta: 1, explicacao: 'O Paco vive no gelo; na praia, o calor era tanto que ele só pensava no frio de casa.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O Paco viu a praia numa revista.', verdadeiro: true },
        { texto: 'O gelado era de chocolate.', verdadeiro: false },
        { texto: 'A areia queimava as patas do Paco.', verdadeiro: true },
        { texto: 'O Paco ficou a viver na praia.', verdadeiro: false }
      ], explicacao: 'O gelado era de morango e o Paco voltou para o Polo Sul.' },
      { tipo: 'ordenar', itens: ['O Paco viu uma praia numa revista.', 'Apanhou um barco.', 'Na praia, ficou cheio de calor.', 'Voltou para casa e contou tudo aos amigos.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'O Paco estendeu a toalha e comprou um gelado de ___.', resposta: 'morango', opcoes: ['morango', 'limão', 'baunilha'], explicacao: 'O Paco comprou «um gelado de morango».' },
      { tipo: 'aberta', pergunta: 'O que faz agora o Paco quando tem saudades da praia? Porque achas que é uma boa solução para ele?', criterios: 'Resposta completa: refere que faz castelos de neve e come gelados + explica que assim brinca «à praia» sem sair do frio de que precisa. Parcialmente correta: só uma das partes.', respostaModelo: 'Faz castelos de neve e come gelados. É uma boa solução porque brinca como na praia, mas sem passar calor.' }
    ]
  },
  {
    id: 'f12', periodo: 2, tipo: 'informativo', titulo: 'As abelhas', emoji: '🐝',
    paragrafos: [
      'As abelhas são insetos pequenos e muito trabalhadores. Têm seis patas, duas antenas e quatro asas.',
      'Vivem em grupos muito grandes, numa casa chamada colmeia. Em cada colmeia há uma rainha, que põe os ovos, e milhares de abelhas obreiras.',
      'As obreiras voam de flor em flor para recolher o néctar, um líquido doce. Com o néctar, fazem o mel, que guardam em pequenas casinhas de cera com seis lados.',
      'Quando passam de flor em flor, as abelhas levam o pólen agarrado ao corpo. Assim, ajudam as plantas a dar frutos.',
      'Sem abelhas, haveria muito menos fruta no mundo. Por isso, devemos proteger estas pequenas amigas!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Quantas patas têm as abelhas?', opcoes: ['Quatro.', 'Seis.', 'Oito.'], correta: 1, explicacao: '«Têm seis patas, duas antenas e quatro asas.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como se chama a casa das abelhas?', opcoes: ['Ninho.', 'Toca.', 'Colmeia.'], correta: 2, explicacao: 'As abelhas vivem «numa casa chamada colmeia».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque haveria menos fruta no mundo sem abelhas?', opcoes: ['Porque as abelhas levam o pólen de flor em flor e ajudam as plantas a dar frutos.', 'Porque as abelhas comem a fruta toda.', 'Porque as abelhas plantam árvores.'], correta: 0, explicacao: 'Ao levarem o pólen, as abelhas ajudam as plantas a dar frutos. Sem elas, haveria menos fruta.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A rainha põe os ovos.', verdadeiro: true },
        { texto: 'As abelhas têm duas asas.', verdadeiro: false },
        { texto: 'As casinhas de cera têm quatro lados.', verdadeiro: false },
        { texto: 'O néctar é um líquido doce.', verdadeiro: true }
      ], explicacao: 'As abelhas têm quatro asas e as casinhas de cera têm seis lados.' },
      { tipo: 'ordenar', itens: ['As abelhas têm seis patas, duas antenas e quatro asas.', 'Vivem numa colmeia com uma rainha.', 'Fazem mel com o néctar das flores.', 'Ajudam as plantas a dar frutos.'], explicacao: 'É a ordem pela qual o texto apresenta as informações.' },
      { tipo: 'completar', frase: 'Têm seis patas, duas antenas e quatro ___.', resposta: 'asas', opcoes: ['asas', 'olhos', 'rodas'], explicacao: 'As abelhas têm «quatro asas».' },
      { tipo: 'aberta', pergunta: 'Porque devemos proteger as abelhas?', criterios: 'Resposta completa: porque ajudam as plantas a dar frutos (levando o pólen) e, sem elas, haveria menos fruta; pode referir também o mel. Parcialmente correta: só «porque fazem mel» ou «porque são trabalhadoras».', respostaModelo: 'Devemos proteger as abelhas porque levam o pólen de flor em flor e ajudam as plantas a dar frutos. Sem elas, haveria muito menos fruta.' }
    ]
  },
  {
    id: 'f13', periodo: 2, tipo: 'carta', titulo: 'Carta da Inês à avó', emoji: '✉️',
    paragrafos: [
      'Lisboa, 12 de fevereiro',
      'Querida avó Fernanda,',
      'Tenho muitas saudades tuas! Como estão as tuas galinhas e o teu cão Pirata?',
      'Tenho uma novidade: já sei ler sozinha! Ontem li um livro inteiro sobre um elefante que queria aprender a dançar. Ri-me tanto que caí do sofá!',
      'Na escola, estamos a preparar uma peça de teatro. Eu vou ser a lua e a minha amiga Beatriz vai ser o sol. A minha mãe está a fazer-me um fato prateado.',
      'Quando chegarem as férias da Páscoa, vou visitar-te à aldeia. Podes fazer aquele bolo de laranja? É o melhor do mundo!',
      'Muitos beijinhos da tua neta,',
      'Inês'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'A quem escreve a Inês?', opcoes: ['À mãe.', 'À avó.', 'À professora.'], correta: 1, explicacao: 'A carta começa com «Querida avó Fernanda».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Que papel vai ter a Inês na peça de teatro?', opcoes: ['A lua.', 'O sol.', 'Uma estrela.'], correta: 0, explicacao: '«Eu vou ser a lua e a minha amiga Beatriz vai ser o sol.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde vive a avó Fernanda?', opcoes: ['Em Lisboa.', 'Ao lado da escola.', 'Numa aldeia.'], correta: 2, explicacao: 'A Inês escreve de Lisboa e diz «vou visitar-te à aldeia»: a avó vive numa aldeia.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A avó tem um cão chamado Pirata.', verdadeiro: true },
        { texto: 'A Beatriz vai ser a lua.', verdadeiro: false },
        { texto: 'O livro era sobre um elefante que queria dançar.', verdadeiro: true },
        { texto: 'A Inês vai visitar a avó nas férias do Natal.', verdadeiro: false }
      ], explicacao: 'A Beatriz vai ser o sol e a visita é nas férias da Páscoa.' },
      { tipo: 'ordenar', itens: ['A Inês pergunta pelas galinhas e pelo cão.', 'Conta que já sabe ler sozinha.', 'Fala da peça de teatro da escola.', 'Pede à avó um bolo de laranja.'], explicacao: 'É a ordem pela qual a Inês escreve as coisas na carta.' },
      { tipo: 'completar', frase: 'A minha mãe está a fazer-me um fato ___.', resposta: 'prateado', opcoes: ['dourado', 'prateado', 'azul'], explicacao: 'A mãe está a fazer-lhe «um fato prateado».' },
      { tipo: 'aberta', pergunta: 'Porque achas que a Inês caiu do sofá?', criterios: 'Resposta completa: porque se riu muito com o livro do elefante que queria aprender a dançar (achou a história muito engraçada). Parcialmente correta: «porque se riu» sem referir o livro, ou só «por causa do livro».', respostaModelo: 'Caiu do sofá porque se riu muito com a história do elefante que queria aprender a dançar.' }
    ]
  },
  {
    id: 'f14', periodo: 2, tipo: 'narrativo', titulo: 'O robô que não sabia rir', emoji: '🤖',
    paragrafos: [
      'O Zico era um robô muito esperto. Sabia fazer contas, arrumar o quarto e regar as plantas. Mas havia uma coisa que o Zico não sabia fazer: rir.',
      'A Matilde, a menina que vivia com ele, decidiu ensiná-lo.',
      'Primeiro, contou-lhe uma anedota. O Zico ficou sério. Depois, fez uma careta muito engraçada. O Zico continuou sério.',
      'Por fim, a Matilde teve uma ideia. Pegou numa pena e fez-lhe cócegas debaixo do braço.',
      '— Bip... bip... bi-bi-bi-bip! — fez o Zico, a tremer todo. As luzes dele piscavam de todas as cores.',
      '— Estás a rir! — gritou a Matilde, aos saltos.',
      'Desde esse dia, sempre que a Matilde chega da escola, o Zico pede: — Cócegas, por favor!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'O que é que o Zico NÃO sabia fazer?', opcoes: ['Fazer contas.', 'Rir.', 'Regar as plantas.'], correta: 1, explicacao: '«Havia uma coisa que o Zico não sabia fazer: rir.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que fez a Matilde primeiro para o fazer rir?', opcoes: ['Contou-lhe uma anedota.', 'Fez uma careta.', 'Fez-lhe cócegas.'], correta: 0, explicacao: '«Primeiro, contou-lhe uma anedota.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como percebeu a Matilde que o Zico estava a rir?', opcoes: ['Porque ele lhe disse que estava a rir.', 'Porque ele fez uma careta.', 'Porque ele fez «bi-bi-bi-bip», tremeu e as luzes piscaram.'], correta: 2, explicacao: 'O Zico não disse que estava a rir; foram os sons, o tremer e as luzes que mostraram que ele se estava a rir.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O Zico riu-se com a anedota.', verdadeiro: false },
        { texto: 'O Zico sabia arrumar o quarto.', verdadeiro: true },
        { texto: 'A Matilde fez cócegas ao Zico com uma pena.', verdadeiro: true },
        { texto: 'As luzes do Zico apagaram-se.', verdadeiro: false }
      ], explicacao: 'Com a anedota o Zico ficou sério e as luzes dele piscaram de todas as cores.' },
      { tipo: 'ordenar', itens: ['A Matilde contou uma anedota.', 'A Matilde fez uma careta.', 'A Matilde fez cócegas ao Zico com uma pena.', 'O Zico começou a rir.'], explicacao: 'É a ordem das tentativas da Matilde e do que aconteceu no fim.' },
      { tipo: 'completar', frase: 'Pegou numa pena e fez-lhe cócegas debaixo do ___.', resposta: 'braço', opcoes: ['braço', 'pé', 'nariz'], explicacao: 'A Matilde fez cócegas ao Zico «debaixo do braço».' },
      { tipo: 'aberta', pergunta: 'Porque achas que o Zico pede cócegas todos os dias?', criterios: 'Resposta completa: porque gostou de rir / achou divertido e quer voltar a rir com a Matilde. Parcialmente correta: resposta vaga («porque gosta») sem referir o riso ou a diversão.', respostaModelo: 'Porque descobriu que rir é muito divertido e quer rir outra vez com a Matilde.' }
    ]
  },
  {
    id: 'f15', periodo: 2, tipo: 'poema', titulo: 'O vento brincalhão', emoji: '🌬️',
    paragrafos: [
      'O vento acordou cedo,\ncom vontade de brincar.\nSoprou no estendal da Dona Rosa\ne pôs as meias a voar.',
      'Levou o chapéu do senhor Pinto\naté ao cimo de um pinheiro,\ndespenteou o cão Bolinhas\ne fez cócegas ao carteiro.',
      'Rodou nas folhas do outono,\ndançou com a areia do chão,\nempurrou um papagaio de papel\naté às nuvens de algodão.',
      'Bateu às portas e às janelas,\ntoc-toc, sem se mostrar,\ne quem vinha abrir a porta\nnão via ninguém a espreitar.',
      'Ao fim do dia, cansado,\ndeitou-se atrás do monte.\nE a cidade, toda despenteada,\nriu-se até ao horizonte.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'O que pôs o vento a voar no estendal da Dona Rosa?', opcoes: ['As meias.', 'As camisolas.', 'Os lençóis.'], correta: 0, explicacao: 'O vento «pôs as meias a voar».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Para onde levou o vento o chapéu do senhor Pinto?', opcoes: ['Para o rio.', 'Para o telhado da escola.', 'Para o cimo de um pinheiro.'], correta: 2, explicacao: 'O chapéu foi «até ao cimo de um pinheiro».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que a cidade ficou «toda despenteada»?', opcoes: ['Porque as pessoas foram ao cabeleireiro.', 'Porque o vento soprou o dia todo e desarrumou tudo.', 'Porque as pessoas acordaram tarde.'], correta: 1, explicacao: 'O vento brincou o dia inteiro: levou chapéus, meias e folhas. Por isso, tudo ficou desarrumado, «despenteado».', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O vento acordou cedo.', verdadeiro: true },
        { texto: 'O vento fez cócegas ao padeiro.', verdadeiro: false },
        { texto: 'O vento despenteou o cão Bolinhas.', verdadeiro: true },
        { texto: 'O vento empurrou um balão até às nuvens.', verdadeiro: false }
      ], explicacao: 'O vento fez cócegas ao carteiro e empurrou um papagaio de papel.' },
      { tipo: 'ordenar', itens: ['O vento pôs as meias a voar.', 'Levou o chapéu do senhor Pinto.', 'Empurrou um papagaio de papel até às nuvens.', 'Deitou-se atrás do monte.'], explicacao: 'É a ordem das ideias nas estrofes do poema.' },
      { tipo: 'completar', frase: 'despenteou o cão ___', resposta: 'Bolinhas', opcoes: ['Pirata', 'Bolinhas', 'Farrusco'], explicacao: 'O cão do poema chama-se Bolinhas.' },
      { tipo: 'aberta', pergunta: 'Escreve duas brincadeiras que o vento fez no poema.', criterios: 'Resposta completa: duas ações do poema (pôr as meias a voar, levar o chapéu, despentear o cão, fazer cócegas ao carteiro, rodar nas folhas, dançar com a areia, empurrar o papagaio de papel, bater às portas e janelas). Parcialmente correta: só uma ação certa.', respostaModelo: 'O vento pôs as meias da Dona Rosa a voar e levou o chapéu do senhor Pinto até ao cimo de um pinheiro.' }
    ]
  },
  {
    id: 'f16', periodo: 2, tipo: 'receita', titulo: 'Bolachas de aveia', emoji: '🍪',
    paragrafos: [
      'Esta receita dá para cerca de vinte bolachas. Pede sempre ajuda a um adulto para usar o forno!',
      'Ingredientes: 2 chávenas de flocos de aveia, 1 chávena de farinha, 2 bananas maduras, 2 colheres de mel, 1 ovo e uma mão-cheia de passas.',
      '1. Pede a um adulto para ligar o forno a 180 graus.',
      '2. Numa taça, esmaga as bananas com um garfo até ficarem em papa.',
      '3. Junta o ovo e o mel e mexe bem.',
      '4. Acrescenta a aveia, a farinha e as passas. Mistura tudo com uma colher de pau.',
      '5. Faz bolinhas com a massa, põe-nas num tabuleiro e espalma-as com a mão.',
      '6. Leva ao forno durante 15 minutos, até ficarem douradas.',
      'Deixa arrefecer antes de comer. Estão prontas para o lanche!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Quantas bananas leva a receita?', opcoes: ['Uma.', 'Duas.', 'Três.'], correta: 1, explicacao: 'Nos ingredientes estão «2 bananas maduras».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Com que se esmagam as bananas?', opcoes: ['Com uma colher de pau.', 'Com as mãos.', 'Com um garfo.'], correta: 2, explicacao: '«Esmaga as bananas com um garfo».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque se deve deixar as bolachas arrefecer antes de as comer?', opcoes: ['Porque saem do forno muito quentes e podemos queimar-nos.', 'Porque ficam mais pequenas.', 'Porque é preciso juntar mais mel.'], correta: 0, explicacao: 'As bolachas vêm do forno, que está muito quente. Comê-las logo podia queimar-nos.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'As bolachas levam passas.', verdadeiro: true },
        { texto: 'As bolachas ficam no forno uma hora.', verdadeiro: false },
        { texto: 'O forno deve estar a 180 graus.', verdadeiro: true },
        { texto: 'A massa leva leite.', verdadeiro: false }
      ], explicacao: 'As bolachas ficam 15 minutos no forno e o leite não está nos ingredientes.' },
      { tipo: 'ordenar', itens: ['Ligar o forno.', 'Esmagar as bananas.', 'Juntar o ovo e o mel.', 'Levar as bolachas ao forno.'], explicacao: 'É a ordem dos passos da receita.' },
      { tipo: 'completar', frase: 'Leva ao forno durante 15 minutos, até ficarem ___.', resposta: 'douradas', opcoes: ['douradas', 'azuis', 'moles'], explicacao: 'As bolachas estão prontas quando ficam «douradas».' },
      { tipo: 'aberta', pergunta: 'Porque achas que a receita diz para pedir ajuda a um adulto?', criterios: 'Resposta completa: porque é preciso usar o forno, que fica muito quente e pode queimar (é perigoso para uma criança sozinha). Parcialmente correta: «porque é perigoso» sem referir o forno/calor.', respostaModelo: 'Porque é preciso usar o forno, que fica muito quente, e uma criança sozinha podia queimar-se.' }
    ]
  },
  {
    id: 'f17', periodo: 2, tipo: 'informativo', titulo: 'Notícia: a escola tem uma horta nova', emoji: '🥬',
    paragrafos: [
      'A Escola Básica do Pinhal tem, desde a semana passada, uma horta nova! Fica atrás do pavilhão, ao lado do campo de futebol.',
      'Foram os alunos do 2.º ano que ajudaram a prepará-la. Com a ajuda do senhor Joaquim, o jardineiro, tiraram as pedras, mexeram a terra e fizeram quatro canteiros.',
      'Em cada canteiro, plantaram uma coisa diferente: alfaces, morangos, cenouras e ervas aromáticas, como a salsa e a hortelã.',
      'Todas as turmas têm um dia para regar. A turma do 2.º B rega às segundas-feiras.',
      'A diretora, a professora Graça, disse que, quando os legumes crescerem, vão ser usados no refeitório. — Vamos comer a sopa mais fresca de Portugal! — disse ela, a rir.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde fica a horta nova?', opcoes: ['Dentro do refeitório.', 'Atrás do pavilhão.', 'À frente do portão.'], correta: 1, explicacao: 'A horta «fica atrás do pavilhão, ao lado do campo de futebol».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quantos canteiros fizeram os alunos?', opcoes: ['Dois.', 'Três.', 'Quatro.'], correta: 2, explicacao: 'Os alunos «fizeram quatro canteiros».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque disse a diretora que a sopa ia ser «a mais fresca de Portugal»?', opcoes: ['Porque vai ser feita com legumes acabados de colher na horta da escola.', 'Porque vai ser servida fria.', 'Porque vai ter gelo.'], correta: 0, explicacao: 'Os legumes da horta vão para o refeitório logo depois de colhidos: a sopa vai ser muito fresca.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O jardineiro chama-se senhor Joaquim.', verdadeiro: true },
        { texto: 'O 2.º B rega às sextas-feiras.', verdadeiro: false },
        { texto: 'A horta fica ao lado da biblioteca.', verdadeiro: false },
        { texto: 'Plantaram alfaces e morangos.', verdadeiro: true }
      ], explicacao: 'O 2.º B rega às segundas-feiras e a horta fica ao lado do campo de futebol.' },
      { tipo: 'ordenar', itens: ['Os alunos tiraram as pedras.', 'Mexeram a terra.', 'Fizeram quatro canteiros.', 'Plantaram alfaces, morangos, cenouras e ervas aromáticas.'], explicacao: 'É a ordem do trabalho feito para preparar a horta.' },
      { tipo: 'completar', frase: 'A turma do 2.º B rega às ___.', resposta: 'segundas-feiras', opcoes: ['segundas-feiras', 'terças-feiras', 'sextas-feiras'], explicacao: 'O texto diz: «A turma do 2.º B rega às segundas-feiras.»' },
      { tipo: 'aberta', pergunta: 'Porque achas que cada turma tem um dia diferente para regar?', criterios: 'Resposta completa: para a horta ser regada todos os dias (sem falhar nem regar a mais) e/ou para todas as turmas ajudarem e se organizarem. Parcialmente correta: resposta com uma ideia certa mas confusa ou incompleta (ex.: «para as plantas crescerem» sem referir a organização).', respostaModelo: 'Para a horta ser regada um bocadinho todos os dias e para todas as turmas ajudarem, sem regarem as plantas de mais.' }
    ]
  },
  {
    id: 'f18', periodo: 2, tipo: 'narrativo', titulo: 'O dragão que tinha medo do escuro', emoji: '🐉',
    paragrafos: [
      'No alto de uma montanha vivia o Fumaça, um dragão verde com bolinhas cor-de-rosa. Era grande e forte, mas tinha um segredo: tinha medo do escuro.',
      'Todas as noites, deixava uma vela acesa ao lado da cama. Mas, numa noite de vento, a vela apagou-se.',
      '— Ai, ai! Que escuro! — choramingou o Fumaça, a tapar os olhos com as asas.',
      'Nesse momento, ouviu uma vozinha: — Porque estás a chorar? Era um pirilampo chamado Faísca.',
      'O Fumaça explicou o seu problema. O Faísca pensou e disse: — Mas tu és um dragão! Sabes deitar fogo pela boca!',
      'O Fumaça soprou com cuidado e fez uma chama pequenina, quentinha e dourada. A caverna ficou toda iluminada.',
      'Desde essa noite, o Fumaça já não precisa de velas. E o Faísca vem visitá-lo muitas vezes.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Como era o Fumaça?', opcoes: ['Vermelho com riscas amarelas.', 'Verde com bolinhas cor-de-rosa.', 'Azul e prateado.'], correta: 1, explicacao: 'O Fumaça era «um dragão verde com bolinhas cor-de-rosa».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quem ajudou o Fumaça?', opcoes: ['Um pirilampo.', 'Uma coruja.', 'Um morcego.'], correta: 0, explicacao: 'Quem falou com ele foi «um pirilampo chamado Faísca».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que o Fumaça deixou de precisar de velas?', opcoes: ['Porque comprou uma lanterna.', 'Porque deixou de dormir.', 'Porque aprendeu a fazer luz com a sua própria chama.'], correta: 2, explicacao: 'O Fumaça percebeu que a sua chama pequenina ilumina a caverna. Já não precisa de velas.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O Faísca era um mocho.', verdadeiro: false },
        { texto: 'O Fumaça vivia no alto de uma montanha.', verdadeiro: true },
        { texto: 'A vela apagou-se numa noite de vento.', verdadeiro: true },
        { texto: 'O Fumaça fez uma chama enorme que queimou a caverna.', verdadeiro: false }
      ], explicacao: 'O Faísca era um pirilampo e a chama do Fumaça era pequenina e quentinha.' },
      { tipo: 'ordenar', itens: ['A vela do Fumaça apagou-se.', 'O Fumaça choramingou com medo.', 'O Faísca lembrou-o de que sabia deitar fogo.', 'O Fumaça fez uma chama e a caverna ficou iluminada.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Era um pirilampo chamado ___.', resposta: 'Faísca', opcoes: ['Fumaça', 'Faísca', 'Pirata'], explicacao: 'O pirilampo chamava-se Faísca; o Fumaça era o dragão.' },
      { tipo: 'aberta', pergunta: 'O que aprendeu o Fumaça nesta história?', criterios: 'Resposta completa: que ele próprio tinha a solução para o medo (a sua chama) e/ou que um amigo o ajudou a descobri-lo. Parcialmente correta: «a não ter medo» sem explicar como.', respostaModelo: 'Aprendeu que não precisava de ter medo do escuro, porque ele próprio consegue fazer luz com a sua chama. E que um amigo pode ajudar.' }
    ]
  },
  {
    id: 'f19', periodo: 2, tipo: 'convite', titulo: 'Convite: Feira do Livro da escola', emoji: '📚',
    paragrafos: [
      'Caros pais, avós e amigos,',
      'Os alunos da Escola Básica da Ribeira têm o prazer de vos convidar para a Feira do Livro, que vai decorrer na biblioteca da escola.',
      'Quando? De 20 a 24 de abril, entre as 9 e as 17 horas.',
      'Na feira, vão encontrar livros de histórias, de poesia, de animais e de experiências. Há livros para todas as idades!',
      'Na quarta-feira, dia 22, às 15 horas, a escritora Luísa Monteiro vem ler uma história e responder às perguntas dos alunos.',
      'No último dia, há uma surpresa: os alunos do 2.º ano vão apresentar um teatro de fantoches sobre um lobo que só comia sopa de letras.',
      'Venham ler connosco!',
      'Os alunos e os professores'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde vai ser a Feira do Livro?', opcoes: ['No ginásio.', 'Na biblioteca da escola.', 'No recreio.'], correta: 1, explicacao: 'A feira «vai decorrer na biblioteca da escola».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Em que dia vem a escritora à escola?', opcoes: ['Na quarta-feira, dia 22.', 'Na segunda-feira, dia 20.', 'Na sexta-feira, dia 24.'], correta: 0, explicacao: '«Na quarta-feira, dia 22, às 15 horas, a escritora Luísa Monteiro vem ler uma história».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Em que dia é o teatro de fantoches?', opcoes: ['A 20 de abril.', 'A 22 de abril.', 'A 24 de abril.'], correta: 2, explicacao: 'O teatro é «no último dia». A feira vai de 20 a 24 de abril, por isso o último dia é 24.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A feira fecha às 17 horas.', verdadeiro: true },
        { texto: 'A feira é no mês de maio.', verdadeiro: false },
        { texto: 'Há livros de poesia.', verdadeiro: true },
        { texto: 'Os fantoches vão ser apresentados pelos alunos do 4.º ano.', verdadeiro: false }
      ], explicacao: 'A feira é em abril e o teatro de fantoches é dos alunos do 2.º ano.' },
      { tipo: 'ordenar', itens: ['A feira vai ser na biblioteca.', 'Há livros para todas as idades.', 'A escritora vem ler uma história.', 'Os alunos do 2.º ano apresentam um teatro de fantoches.'], explicacao: 'É a ordem pela qual as informações aparecem no convite.' },
      { tipo: 'completar', frase: 'Há livros para todas as ___!', resposta: 'idades', opcoes: ['cores', 'idades', 'escolas'], explicacao: 'O convite diz: «Há livros para todas as idades!»' },
      { tipo: 'aberta', pergunta: 'Porque achas que o lobo do teatro de fantoches é engraçado?', criterios: 'Resposta completa: explica a surpresa — nas histórias, os lobos costumam ser maus/comer outros animais, e este só come sopa de letras. Parcialmente correta: diz só «porque come sopa de letras» sem comparar com os lobos habituais.', respostaModelo: 'Porque nas histórias os lobos costumam querer comer os outros animais, e este lobo só come sopa de letras!' }
    ]
  },
  {
    id: 'f20', periodo: 2, tipo: 'narrativo', titulo: 'O Pedro e a bicicleta', emoji: '🚲',
    paragrafos: [
      'O Pedro recebeu uma bicicleta azul no dia de anos. Durante muito tempo, andou com rodinhas atrás, para não cair.',
      'Num sábado de manhã, o pai disse: — Hoje vamos tirar as rodinhas! O Pedro engoliu em seco. Estava um bocadinho nervoso.',
      'Foram para o largo ao pé de casa. O pai segurava o selim e corria ao lado do Pedro. — Pedala, pedala, não olhes para os pés! — dizia ele.',
      'Na primeira volta, o Pedro caiu e esfolou o joelho. Na segunda volta, quase bateu num banco. Mas, à terceira volta, a bicicleta começou a andar direitinha.',
      '— Pai, não me largues! — gritou o Pedro. — Já te larguei há bocado! — respondeu o pai, lá atrás, a rir e a bater palmas.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'De que cor é a bicicleta do Pedro?', opcoes: ['Vermelha.', 'Verde.', 'Azul.'], correta: 2, explicacao: 'O Pedro recebeu «uma bicicleta azul».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde foram treinar?', opcoes: ['Ao largo ao pé de casa.', 'Ao parque da cidade.', 'Ao recreio da escola.'], correta: 0, explicacao: '«Foram para o largo ao pé de casa.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'No fim, o Pedro estava a andar sozinho?', opcoes: ['Não, o pai estava a segurar o selim.', 'Sim, o pai já o tinha largado e ele nem tinha reparado.', 'Não, a bicicleta ainda tinha rodinhas.'], correta: 1, explicacao: 'O pai diz «Já te larguei há bocado!» e está «lá atrás»: o Pedro andava sozinho sem saber.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O Pedro esfolou o joelho.', verdadeiro: true },
        { texto: 'Tiraram as rodinhas num domingo.', verdadeiro: false },
        { texto: 'O pai segurava o selim.', verdadeiro: true },
        { texto: 'À primeira volta, o Pedro andou sem cair.', verdadeiro: false }
      ], explicacao: 'Foi num sábado e, na primeira volta, o Pedro caiu.' },
      { tipo: 'ordenar', itens: ['O Pedro recebeu uma bicicleta no dia de anos.', 'O pai decidiu tirar as rodinhas.', 'O Pedro caiu e esfolou o joelho.', 'O Pedro andou sozinho e o pai bateu palmas.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Na primeira volta, o Pedro caiu e esfolou o ___.', resposta: 'joelho', opcoes: ['nariz', 'joelho', 'cotovelo'], explicacao: 'O Pedro «esfolou o joelho».' },
      { tipo: 'aberta', pergunta: 'Porque achas que o pai bateu palmas no fim?', criterios: 'Resposta completa: porque o Pedro conseguiu andar de bicicleta sozinho, sem rodinhas (o pai ficou orgulhoso/contente). Parcialmente correta: «porque estava contente» sem dizer porquê.', respostaModelo: 'Porque o Pedro já conseguia andar de bicicleta sozinho e o pai ficou muito orgulhoso dele.' }
    ]
  },

  // ───────────────────────── 3.º PERÍODO ─────────────────────────
  {
    id: 'f21', periodo: 3, tipo: 'narrativo', titulo: 'A tartaruga Teresa vai ver o mar', emoji: '🐢',
    paragrafos: [
      'A tartaruga Teresa vivia num lago, no meio do jardim da cidade. Todos os dias ouvia as gaivotas a falar do mar: — É enorme, é azul e tem ondas que fazem cócegas!',
      'A Teresa ficou cheia de vontade de conhecer o mar. Por isso, numa manhã de verão, despediu-se dos patos e começou a caminhar.',
      'Andou devagar, muito devagarinho, pelo passeio. Passou pela padaria, pela farmácia e pela paragem do autocarro. As pessoas paravam para a ver passar.',
      'Ao fim de três dias, a Teresa sentiu um cheiro diferente, a sal. Subiu uma duna de areia e, lá em baixo, viu o mar a brilhar.',
      'Correu, quer dizer, caminhou o mais depressa que conseguiu, até a água lhe molhar as patas. Uma onda pequenina veio fazer-lhe cócegas na barriga.',
      '— As gaivotas tinham razão! — disse a Teresa, a rir. Depois, deitou-se na areia a apanhar sol e escreveu um postal aos patos: «O mar é ainda maior do que o nosso lago. Venham também!»'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde vivia a Teresa?', opcoes: ['No mar.', 'Num lago do jardim da cidade.', 'Numa quinta.'], correta: 1, explicacao: '«A tartaruga Teresa vivia num lago, no meio do jardim da cidade.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quanto tempo demorou a Teresa a chegar ao mar?', opcoes: ['Três dias.', 'Uma semana.', 'Uma hora.'], correta: 0, explicacao: '«Ao fim de três dias», a Teresa chegou perto do mar.', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como percebeu a Teresa que já estava perto do mar?', opcoes: ['Porque viu um sinal na estrada.', 'Porque as pessoas lhe disseram.', 'Porque sentiu um cheiro a sal.'], correta: 2, explicacao: 'O mar tem água salgada. Quando a Teresa sentiu o cheiro a sal, estava quase a chegar.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'As gaivotas falavam do mar.', verdadeiro: true },
        { texto: 'A Teresa foi de autocarro até à praia.', verdadeiro: false },
        { texto: 'A Teresa escreveu um postal às gaivotas.', verdadeiro: false },
        { texto: 'A Teresa passou pela farmácia.', verdadeiro: true }
      ], explicacao: 'A Teresa foi a caminhar (só passou pela paragem do autocarro) e escreveu o postal aos patos.' },
      { tipo: 'ordenar', itens: ['A Teresa despediu-se dos patos.', 'Caminhou pelo passeio da cidade.', 'Subiu uma duna e viu o mar.', 'Escreveu um postal aos patos.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Uma onda pequenina veio fazer-lhe cócegas na ___.', resposta: 'barriga', opcoes: ['cabeça', 'barriga', 'carapaça'], explicacao: 'A onda fez cócegas à Teresa «na barriga».' },
      { tipo: 'aberta', pergunta: 'O texto diz «Correu, quer dizer, caminhou o mais depressa que conseguiu». Porque achas que o autor corrigiu a palavra «correu»?', criterios: 'Resposta completa: porque as tartarugas são muito lentas e não conseguem correr (a Teresa andava devagarinho). Parcialmente correta: «porque ela não corria» sem referir que as tartarugas são lentas.', respostaModelo: 'Porque as tartarugas são muito lentas e não conseguem correr. A Teresa só conseguia caminhar um bocadinho mais depressa.' }
    ]
  },
  {
    id: 'f22', periodo: 3, tipo: 'informativo', titulo: 'O golfinho', emoji: '🐬',
    paragrafos: [
      'O golfinho vive no mar, mas não é um peixe. É um mamífero, tal como nós. Isto quer dizer que respira ar e que as mães dão leite às crias.',
      'Para respirar, o golfinho tem de vir à superfície da água. Tem um buraco no cimo da cabeça, chamado espiráculo, por onde entra e sai o ar.',
      'Os golfinhos são muito inteligentes e brincalhões. Vivem em grupos e comunicam uns com os outros através de assobios e estalidos. Cada golfinho tem um assobio especial, que funciona como o seu nome.',
      'Alimentam-se sobretudo de peixes pequenos e de lulas. Conseguem nadar muito depressa e dar saltos enormes fora de água.',
      'Em Portugal, há golfinhos a viver no estuário do rio Sado, perto de Setúbal. Muitas pessoas fazem passeios de barco para os observar, mas é importante não fazer barulho nem deitar lixo à água.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Por onde respira o golfinho?', opcoes: ['Pela boca.', 'Pelas guelras.', 'Pelo espiráculo.'], correta: 2, explicacao: 'O ar entra e sai por um buraco no cimo da cabeça, «chamado espiráculo».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Como comunicam os golfinhos uns com os outros?', opcoes: ['Com assobios e estalidos.', 'Com gestos das barbatanas.', 'Não comunicam.'], correta: 0, explicacao: 'Os golfinhos comunicam «através de assobios e estalidos».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que o golfinho não é um peixe?', opcoes: ['Porque nada muito depressa.', 'Porque respira ar e as mães dão leite às crias.', 'Porque vive em grupo.'], correta: 1, explicacao: 'Respirar ar e as mães darem leite às crias são características dos mamíferos, não dos peixes.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O golfinho é um mamífero.', verdadeiro: true },
        { texto: 'Os golfinhos comem algas.', verdadeiro: false },
        { texto: 'Há golfinhos a viver no estuário do rio Sado.', verdadeiro: true },
        { texto: 'Todos os golfinhos têm o mesmo assobio.', verdadeiro: false }
      ], explicacao: 'Os golfinhos comem peixes pequenos e lulas, e cada um tem um assobio especial.' },
      { tipo: 'ordenar', itens: ['O golfinho é um mamífero.', 'Respira pelo espiráculo.', 'Comunica com assobios e estalidos.', 'Em Portugal, vive no estuário do Sado.'], explicacao: 'É a ordem pela qual o texto apresenta as informações.' },
      { tipo: 'completar', frase: 'Os golfinhos são muito inteligentes e ___.', resposta: 'brincalhões', opcoes: ['brincalhões', 'preguiçosos', 'tímidos'], explicacao: 'O texto diz que os golfinhos são «muito inteligentes e brincalhões».' },
      { tipo: 'aberta', pergunta: 'Se fores ver golfinhos de barco, que cuidados deves ter? Porquê?', criterios: 'Resposta completa: não fazer barulho e não deitar lixo à água + uma razão (para não os assustar/incomodar, para não sujar o rio/mar onde vivem). Parcialmente correta: refere só um cuidado, ou os cuidados sem razão.', respostaModelo: 'Não devo fazer barulho nem deitar lixo à água, para não assustar os golfinhos e não sujar o sítio onde eles vivem.' }
    ]
  },
  {
    id: 'f23', periodo: 3, tipo: 'carta', titulo: 'Carta do Martim ao Rui', emoji: '🏝️',
    paragrafos: [
      'Ponta Delgada, 3 de outubro',
      'Olá, Rui!',
      'Já estou a viver nos Açores há duas semanas. Viemos de avião e eu fiquei à janela. Lá de cima, as nuvens pareciam algodão-doce!',
      'A minha casa nova é pequena, mas tem um quintal com uma laranjeira. Da janela do meu quarto vejo o mar e, às vezes, vejo vacas a pastar nos campos verdes. Aqui há mais vacas do que pessoas na minha rua!',
      'Na escola nova, a minha professora chama-se Clara e é muito simpática. Já fiz um amigo, o Tiago, que gosta de futebol como nós. No intervalo, jogamos à bola, mas ninguém defende os penáltis tão bem como tu.',
      'Tenho saudades de andar contigo de bicicleta no bairro. A minha mãe diz que, no verão, podes vir passar uma semana cá a casa. Vamos tomar banho no mar e ver baleias!',
      'Escreve-me depressa!',
      'Um abraço grande do teu amigo,',
      'Martim'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Como viajou o Martim para os Açores?', opcoes: ['De barco.', 'De avião.', 'De comboio.'], correta: 1, explicacao: '«Viemos de avião e eu fiquei à janela.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Que árvore há no quintal da casa nova?', opcoes: ['Uma macieira.', 'Um pinheiro.', 'Uma laranjeira.'], correta: 2, explicacao: 'A casa tem «um quintal com uma laranjeira».', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que quer dizer o Martim com «ninguém defende os penáltis tão bem como tu»?', opcoes: ['Que o Rui é um ótimo guarda-redes e que tem saudades de jogar com ele.', 'Que o Tiago não sabe jogar à bola.', 'Que o Rui não gosta de futebol.'], correta: 0, explicacao: 'Quem defende penáltis é o guarda-redes. O Martim elogia o Rui e mostra que sente a falta dele.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O Martim já vive nos Açores há dois meses.', verdadeiro: false },
        { texto: 'Da janela do quarto, o Martim vê o mar.', verdadeiro: true },
        { texto: 'A professora nova chama-se Clara.', verdadeiro: true },
        { texto: 'O Tiago não gosta de futebol.', verdadeiro: false }
      ], explicacao: 'O Martim vive nos Açores há duas semanas e o Tiago gosta de futebol.' },
      { tipo: 'ordenar', itens: ['O Martim conta como viajou de avião.', 'Descreve a casa nova com uma laranjeira.', 'Fala da escola e do novo amigo Tiago.', 'Convida o Rui para ir lá no verão.'], explicacao: 'É a ordem pela qual o Martim escreve as coisas na carta.' },
      { tipo: 'completar', frase: 'Tenho saudades de andar contigo de ___ no bairro.', resposta: 'bicicleta', opcoes: ['bicicleta', 'patins', 'autocarro'], explicacao: 'O Martim tem saudades de andar com o Rui «de bicicleta no bairro».' },
      { tipo: 'aberta', pergunta: 'Achas que o Martim está a gostar de viver nos Açores? Justifica com o texto.', criterios: 'Resposta completa: opinião (sim / sim, mas tem saudades) + pelo menos uma prova do texto (professora simpática, já fez um amigo, vê o mar e as vacas, quer mostrar a ilha ao Rui). Valoriza-se referir também as saudades. Parcialmente correta: só a opinião, sem justificação do texto.', respostaModelo: 'Acho que sim, porque diz que a professora é simpática, já fez um amigo e vê o mar da janela. Mas também tem saudades do Rui.' }
    ]
  },
  {
    id: 'f24', periodo: 3, tipo: 'narrativo', titulo: 'Um colega novo na sala', emoji: '🐰',
    paragrafos: [
      'Na segunda-feira, a professora Ana entrou na sala com uma caixa de cartão cheia de buracos. — Temos um novo colega — anunciou ela.',
      'Dentro da caixa estava um coelho branco, com uma orelha caída e o nariz sempre a mexer. Os alunos fizeram uma votação para lhe dar um nome e ganhou «Pipoca».',
      'A professora explicou que o Pipoca ia ficar na sala durante uma semana e que todos tinham de ajudar a tratar dele. Fizeram uma tabela: uns davam-lhe água, outros mudavam a palha e outros traziam cenouras.',
      'Na quarta-feira, aconteceu uma coisa inesperada. O Afonso esqueceu-se de fechar a porta da gaiola e o Pipoca desapareceu! Procuraram debaixo das mesas e atrás dos armários.',
      'Foi a Carolina quem o encontrou, dentro da mochila do Afonso, a roer tranquilamente a sanduíche de alface do lanche.',
      '— Afinal, o Pipoca também queria ir ao recreio! — disse a professora. A turma inteira desatou a rir. E, a partir desse dia, o Afonso nunca mais se esqueceu de fechar a gaiola.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Que nome deram os alunos ao coelho?', opcoes: ['Algodão.', 'Pipoca.', 'Bolinha.'], correta: 1, explicacao: 'Na votação «ganhou "Pipoca"».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quem encontrou o coelho?', opcoes: ['A professora Ana.', 'O Afonso.', 'A Carolina.'], correta: 2, explicacao: '«Foi a Carolina quem o encontrou».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é que o Afonso nunca mais se esqueceu de fechar a gaiola?', opcoes: ['Porque percebeu que, com a gaiola aberta, o coelho podia fugir outra vez.', 'Porque a professora lhe tirou o recreio.', 'Porque o coelho o mordeu.'], correta: 0, explicacao: 'O Pipoca fugiu porque a gaiola ficou aberta. O Afonso aprendeu com o que aconteceu.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O coelho tinha uma orelha caída.', verdadeiro: true },
        { texto: 'O coelho fugiu na sexta-feira.', verdadeiro: false },
        { texto: 'O Pipoca ia ficar na sala durante uma semana.', verdadeiro: true },
        { texto: 'Quando o encontraram, o Pipoca estava a comer uma cenoura.', verdadeiro: false }
      ], explicacao: 'O coelho fugiu na quarta-feira e estava a roer a sanduíche de alface do Afonso.' },
      { tipo: 'ordenar', itens: ['A professora trouxe uma caixa com buracos.', 'Os alunos escolheram o nome Pipoca.', 'O Pipoca fugiu da gaiola.', 'A Carolina encontrou o Pipoca na mochila.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Dentro da caixa estava um coelho branco, com uma orelha caída e o nariz sempre a ___.', resposta: 'mexer', opcoes: ['mexer', 'dormir', 'brilhar'], explicacao: 'O coelho tinha «o nariz sempre a mexer».' },
      { tipo: 'aberta', pergunta: 'Porque achas que a caixa de cartão tinha buracos?', criterios: 'Resposta completa: para o coelho poder respirar (entrar ar) dentro da caixa. Parcialmente correta: «para o coelho ver» ou outra razão sem referir o ar/respirar, acompanhada da ideia de cuidar do animal.', respostaModelo: 'A caixa tinha buracos para entrar ar e o coelho conseguir respirar lá dentro.' }
    ]
  },
  {
    id: 'f25', periodo: 3, tipo: 'poema', titulo: 'A orquestra da cozinha', emoji: '🥄',
    paragrafos: [
      'Quando a casa adormece\ne a lua espreita à janela,\na cozinha acorda sozinha\ne começa a festa dela.',
      'A panela é o tambor\ne faz bum-bum sem parar.\nAs colheres tocam nos copos:\ntlim-tlim, a tilintar.',
      'A chaleira assobia,\nfiu-fiu, fino e bem alto,\ne o garfo e a faca\ndançam o tango no prato.',
      'O frigorífico, grandalhão,\ncanta baixinho: zum-zum.\nE o relógio, sempre atento,\nmarca o ritmo: tum-tum.',
      'A torneira, a pingar,\nfaz pinga-pinga-pim,\ne o micro-ondas, lá ao fundo,\napita no fim: plim!',
      'O ralador faz chique-chique,\na batedeira faz vruum,\ne a tampa do tacho\nresponde: pum, pum, pum!',
      'Mas quando o sol aparece\ne chega o pequeno-almoço,\nestá tudo quieto e calado...\nSó a torradeira faz alvoroço!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Que instrumento é a panela na orquestra?', opcoes: ['O tambor.', 'A guitarra.', 'O piano.'], correta: 0, explicacao: '«A panela é o tambor».', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que fazem o garfo e a faca?', opcoes: ['Cantam baixinho.', 'Dançam o tango no prato.', 'Assobiam bem alto.'], correta: 1, explicacao: '«o garfo e a faca / dançam o tango no prato».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quando acontece a festa da cozinha?', opcoes: ['À hora do almoço.', 'Quando a família está na cozinha.', 'Durante a noite, enquanto todos dormem.'], correta: 2, explicacao: 'A festa começa «quando a casa adormece / e a lua espreita à janela»: é de noite, enquanto todos dormem.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A chaleira assobia.', verdadeiro: true },
        { texto: 'De manhã, a cozinha está cheia de barulho.', verdadeiro: false },
        { texto: 'O frigorífico canta baixinho.', verdadeiro: true },
        { texto: 'O relógio dança o tango.', verdadeiro: false }
      ], explicacao: 'De manhã está tudo quieto e calado (só a torradeira faz barulho) e o relógio marca o ritmo.' },
      { tipo: 'ordenar', itens: ['A cozinha acorda quando a casa adormece.', 'A panela toca tambor e as colheres tocam nos copos.', 'O frigorífico canta e o relógio marca o ritmo.', 'De manhã, só a torradeira faz alvoroço.'], explicacao: 'É a ordem das estrofes do poema.' },
      { tipo: 'completar', frase: 'canta ___: zum-zum.', resposta: 'baixinho', opcoes: ['baixinho', 'alto', 'depressa'], explicacao: 'O frigorífico «canta baixinho: zum-zum».' },
      { tipo: 'aberta', pergunta: 'Porque achas que o poema se chama «A orquestra da cozinha»?', criterios: 'Resposta completa: porque os objetos da cozinha fazem sons como instrumentos musicais e tocam juntos, como uma orquestra (pode dar exemplos: panela-tambor, relógio a marcar o ritmo). Parcialmente correta: refere só que os objetos fazem barulho, sem ligar à música/orquestra.', respostaModelo: 'Porque os objetos da cozinha fazem sons como instrumentos de música: a panela é o tambor, as colheres tilintam e o relógio marca o ritmo, como numa orquestra.' }
    ]
  },
  {
    id: 'f26', periodo: 3, tipo: 'informativo', titulo: 'Notícia: corrida solidária', emoji: '🏃',
    paragrafos: [
      'No sábado passado, a Escola Básica das Oliveiras organizou uma corrida solidária no parque da cidade. Participaram mais de duzentas pessoas: alunos, pais, avós, professores e até o presidente da junta de freguesia.',
      'Cada participante pagou dois euros para correr. Todo o dinheiro vai ser oferecido ao canil municipal, para comprar ração e mantas para os cães que estão à espera de uma família.',
      'A corrida tinha duas distâncias: um quilómetro para os mais pequenos e três quilómetros para os mais crescidos. No fim, todos receberam uma medalha de cartão, feita pelos alunos do 2.º ano.',
      'O momento mais divertido foi quando a professora Helena correu vestida de cão dálmata. As crianças riram-se tanto que algumas até se esqueceram de correr!',
      'No total, a escola juntou quatrocentos e cinquenta euros. O diretor agradeceu a todos e prometeu que, para o ano, haverá outra corrida.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde foi a corrida?', opcoes: ['No parque da cidade.', 'No recreio da escola.', 'Na praia.'], correta: 0, explicacao: 'A escola organizou a corrida «no parque da cidade».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quanto pagou cada participante?', opcoes: ['Nada.', 'Cinco euros.', 'Dois euros.'], correta: 2, explicacao: '«Cada participante pagou dois euros para correr.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque se diz que esta corrida foi «solidária»?', opcoes: ['Porque foi a corrida mais rápida do ano.', 'Porque o dinheiro foi para ajudar os cães do canil.', 'Porque toda a gente ganhou uma taça.'], correta: 1, explicacao: 'Uma ação solidária serve para ajudar outros. O dinheiro da corrida foi para os cães do canil.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'Participaram mais de duzentas pessoas.', verdadeiro: true },
        { texto: 'A professora Helena correu vestida de gato.', verdadeiro: false },
        { texto: 'A escola juntou cem euros.', verdadeiro: false },
        { texto: 'As medalhas foram feitas pelos alunos do 2.º ano.', verdadeiro: true }
      ], explicacao: 'A professora correu vestida de cão dálmata e a escola juntou quatrocentos e cinquenta euros.' },
      { tipo: 'ordenar', itens: ['A escola organizou a corrida no parque.', 'Cada participante pagou dois euros.', 'Todos receberam uma medalha de cartão.', 'O diretor agradeceu a todos.'], explicacao: 'É a ordem pela qual a notícia apresenta as informações.' },
      { tipo: 'completar', frase: 'No fim, todos receberam uma medalha de ___, feita pelos alunos do 2.º ano.', resposta: 'cartão', opcoes: ['ouro', 'cartão', 'chocolate'], explicacao: 'As medalhas eram «de cartão».' },
      { tipo: 'aberta', pergunta: 'Porque achas que algumas crianças se esqueceram de correr?', criterios: 'Resposta completa: porque se riram muito ao ver a professora Helena vestida de cão dálmata (ficaram distraídas a rir). Parcialmente correta: «porque se riram» sem referir a professora, ou refere a professora sem o riso.', respostaModelo: 'Porque se riram tanto ao ver a professora Helena vestida de cão dálmata que ficaram paradas a olhar para ela.' }
    ]
  },
  {
    id: 'f27', periodo: 3, tipo: 'receita', titulo: 'Panquecas de domingo', emoji: '🥞',
    paragrafos: [
      'Ao domingo, lá em casa, o pequeno-almoço é especial: fazemos panquecas! Esta receita dá para oito panquecas, mais ou menos.',
      'Ingredientes: 1 chávena de farinha, 1 chávena de leite, 1 ovo, 1 colher de açúcar, 1 colher de fermento e uma pitada de sal. Para pôr por cima: mel, fruta ou compota.',
      'Utensílios: duas taças, uma vara de arames, uma concha e uma frigideira.',
      '1. Numa taça grande, mistura a farinha, o açúcar, o fermento e o sal.',
      '2. Noutra taça, bate o ovo com o leite.',
      '3. Junta as duas misturas e mexe com a vara de arames até não haver grumos.',
      '4. Pede a um adulto para aquecer a frigideira com um bocadinho de manteiga.',
      '5. Deita uma concha de massa na frigideira. Quando aparecerem bolinhas na superfície, o adulto vira a panqueca.',
      '6. Põe as panquecas num prato e decora com o que mais gostares.',
      'Dica: se fizeres uma cara sorridente com morangos e banana, as panquecas sabem ainda melhor!'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Para quantas panquecas dá a receita, mais ou menos?', opcoes: ['Quatro.', 'Oito.', 'Doze.'], correta: 1, explicacao: '«Esta receita dá para oito panquecas, mais ou menos.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'O que se usa para deitar a massa na frigideira?', opcoes: ['Um garfo.', 'Uma faca.', 'Uma concha.'], correta: 2, explicacao: '«Deita uma concha de massa na frigideira.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é um adulto que aquece a frigideira e vira as panquecas?', opcoes: ['Porque a frigideira fica muito quente e uma criança podia queimar-se.', 'Porque as crianças não gostam de panquecas.', 'Porque é preciso muita força.'], correta: 0, explicacao: 'A frigideira ao lume fica muito quente. É mais seguro ser um adulto a mexer-lhe.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A massa leva duas chávenas de leite.', verdadeiro: false },
        { texto: 'As panquecas levam um ovo.', verdadeiro: true },
        { texto: 'Pode pôr-se compota por cima das panquecas.', verdadeiro: true },
        { texto: 'A frigideira é aquecida com azeite.', verdadeiro: false }
      ], explicacao: 'A massa leva uma chávena de leite e a frigideira é aquecida com manteiga.' },
      { tipo: 'ordenar', itens: ['Misturar a farinha, o açúcar, o fermento e o sal.', 'Bater o ovo com o leite.', 'Juntar as duas misturas.', 'Deitar a massa na frigideira.'], explicacao: 'É a ordem dos passos da receita.' },
      { tipo: 'completar', frase: 'Junta as duas misturas e mexe com a vara de arames até não haver ___.', resposta: 'grumos', opcoes: ['grumos', 'açúcar', 'leite'], explicacao: 'Mexe-se «até não haver grumos» (bolinhas de farinha na massa).' },
      { tipo: 'aberta', pergunta: 'Em que dia e em que refeição se comem estas panquecas? Porque achas que o texto diz que é um pequeno-almoço «especial»?', criterios: 'Resposta completa: ao domingo, ao pequeno-almoço + razão (não é todos os dias; a família faz as panquecas junta; são decoradas e diferentes do costume). Parcialmente correta: responde só ao dia e à refeição, ou só à razão.', respostaModelo: 'Comem-se ao domingo, ao pequeno-almoço. É especial porque não se fazem todos os dias e a família prepara-as e decora-as junta.' }
    ]
  },
  {
    id: 'f28', periodo: 3, tipo: 'narrativo', titulo: 'O espantalho Zé Palha', emoji: '🌽',
    paragrafos: [
      'No meio de um campo de milho, vivia o Zé Palha, um espantalho com um chapéu de palha, uma camisa aos quadrados e um sorriso desenhado a carvão.',
      'O trabalho do Zé Palha era assustar os pássaros, para não comerem o milho. Mas havia um problema: o Zé Palha não gostava nada de assustar ninguém. Quando um pardal lhe pousava no ombro, ele dizia: — Bom dia, amigo!',
      'Os pássaros adoravam o Zé Palha. Contavam-lhe histórias, cantavam-lhe canções e faziam ninhos no seu chapéu. Mas o lavrador, o senhor Arménio, andava preocupado: — Se os pássaros comem o milho todo, o que vou eu vender na feira?',
      'O Zé Palha teve uma ideia. Pediu aos pássaros que comessem as lagartas e os bichinhos que estragavam as plantas, em vez de comerem o milho.',
      'Nesse ano, o milho cresceu mais alto e mais bonito do que nunca. O senhor Arménio ficou tão contente que deu ao Zé Palha um chapéu novo, com espaço para três ninhos.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde vivia o Zé Palha?', opcoes: ['Num jardim.', 'Num campo de milho.', 'Numa horta de couves.'], correta: 1, explicacao: '«No meio de um campo de milho, vivia o Zé Palha».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quem era o senhor Arménio?', opcoes: ['O lavrador.', 'O carteiro.', 'Um vizinho pássaro.'], correta: 0, explicacao: 'O texto diz: «o lavrador, o senhor Arménio».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque cresceu o milho mais bonito nesse ano?', opcoes: ['Porque choveu muito.', 'Porque o senhor Arménio comprou sementes novas.', 'Porque os pássaros comeram os bichinhos que estragavam as plantas.'], correta: 2, explicacao: 'Os pássaros deixaram de comer o milho e comeram as lagartas e os bichinhos. Assim, as plantas cresceram melhor.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'O sorriso do Zé Palha era desenhado a carvão.', verdadeiro: true },
        { texto: 'O espantalho usava uma camisa às riscas.', verdadeiro: false },
        { texto: 'O Zé Palha não gostava de assustar ninguém.', verdadeiro: true },
        { texto: 'O senhor Arménio deu-lhe uns sapatos novos.', verdadeiro: false }
      ], explicacao: 'A camisa era aos quadrados e o presente foi um chapéu novo.' },
      { tipo: 'ordenar', itens: ['Os pássaros tornaram-se amigos do Zé Palha.', 'O senhor Arménio ficou preocupado com o milho.', 'O Zé Palha pediu aos pássaros que comessem as lagartas.', 'O senhor Arménio deu-lhe um chapéu novo.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Nesse ano, o milho cresceu mais alto e mais bonito do que ___.', resposta: 'nunca', opcoes: ['nunca', 'sempre', 'ontem'], explicacao: 'O milho cresceu «mais alto e mais bonito do que nunca».' },
      { tipo: 'aberta', pergunta: 'Achas que o Zé Palha foi um bom espantalho? Explica a tua opinião com o texto.', criterios: 'Resposta completa: opinião + justificação com o texto (ex.: sim, porque não assustou os pássaros mas resolveu o problema de outra maneira e o milho cresceu ainda melhor; ou: não assustava como devia, mas encontrou uma solução melhor). Parcialmente correta: opinião sem justificação ou com justificação que não vem do texto.', respostaModelo: 'Sim, porque, mesmo sem assustar os pássaros, teve uma ideia que protegeu o milho, e o milho cresceu mais bonito do que nunca.' }
    ]
  },
  {
    id: 'f29', periodo: 3, tipo: 'narrativo', titulo: 'O mapa do tesouro', emoji: '🗺️',
    paragrafos: [
      'Nas férias, a Leonor e o primo Gaspar foram passar uns dias a casa do avô Manel, numa aldeia perto da serra.',
      'Na primeira tarde, encontraram no sótão uma caixa velha de lata. Lá dentro estava um papel amarelado com um desenho: uma árvore, um poço, uma seta e uma cruz vermelha.',
      '— É um mapa do tesouro! — gritou o Gaspar.',
      'Seguiram as pistas pelo quintal. Encontraram a figueira, depois o poço e contaram dez passos na direção da seta.',
      'Pegaram numa pá pequena e começaram a cavar. Cavaram, cavaram, até que a pá bateu em qualquer coisa dura: era outra caixa de lata!',
      'Abriram-na com cuidado. Lá dentro havia berlindes coloridos, um pião e uma fotografia de um menino com um sorriso sem dentes.',
      '— Quem é este? — perguntou a Leonor. O avô Manel pôs os óculos e riu-se: — Sou eu, quando tinha a vossa idade! Escondi aí os meus tesouros há sessenta anos.',
      'Nessa noite, os três jogaram ao pião até a avó os chamar para jantar.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Onde encontraram a primeira caixa com o mapa?', opcoes: ['Na cave.', 'No sótão.', 'Na garagem.'], correta: 1, explicacao: '«Encontraram no sótão uma caixa velha de lata.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quantos passos contaram depois do poço?', opcoes: ['Dez.', 'Cinco.', 'Vinte.'], correta: 0, explicacao: 'Contaram «dez passos na direção da seta».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Quem tinha escondido o tesouro?', opcoes: ['Um pirata antigo.', 'O primo Gaspar.', 'O avô Manel, quando era menino.'], correta: 2, explicacao: 'O menino da fotografia era o avô: «Escondi aí os meus tesouros há sessenta anos.»', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'A cruz desenhada no mapa era azul.', verdadeiro: false },
        { texto: 'A aldeia do avô fica perto da serra.', verdadeiro: true },
        { texto: 'Na caixa enterrada havia berlindes.', verdadeiro: true },
        { texto: 'Nessa noite, ninguém brincou com o pião.', verdadeiro: false }
      ], explicacao: 'A cruz era vermelha e, à noite, os três jogaram ao pião.' },
      { tipo: 'ordenar', itens: ['Encontraram um mapa no sótão.', 'Seguiram as pistas pelo quintal.', 'Desenterraram uma caixa de lata.', 'O avô contou que os tesouros eram dele.'], explicacao: 'É a ordem dos acontecimentos da história.' },
      { tipo: 'completar', frase: 'Encontraram a figueira, depois o poço e contaram dez passos na direção da ___.', resposta: 'seta', opcoes: ['seta', 'casa', 'serra'], explicacao: 'Contaram os passos «na direção da seta» desenhada no mapa.' },
      { tipo: 'aberta', pergunta: 'Porque achas que o avô Manel se riu quando viu a fotografia?', criterios: 'Resposta completa: porque se reconheceu em pequeno e achou graça/ficou contente por os netos terem encontrado os tesouros que ele escondeu há muitos anos. Parcialmente correta: «porque era ele» sem mais explicação, ou só «porque achou graça».', respostaModelo: 'Porque viu que o menino da fotografia era ele em pequeno e achou graça os netos terem encontrado os tesouros que ele escondeu há sessenta anos.' }
    ]
  },
  {
    id: 'f30', periodo: 3, tipo: 'informativo', titulo: 'O São Martinho e as castanhas', emoji: '🌰',
    paragrafos: [
      'No dia 11 de novembro, em Portugal, festeja-se o São Martinho. Nesta altura do ano, as castanhas já estão maduras e caem dos castanheiros.',
      'As castanhas crescem dentro de um ouriço, uma casca cheia de picos que as protege. Quando estão prontas, o ouriço abre-se e as castanhas caem ao chão. Por isso, para as apanhar, é melhor usar luvas!',
      'Há muitas maneiras de comer castanhas: assadas, cozidas ou em sopa. Antes de as assar, é preciso fazer-lhes um golpe na casca, para não rebentarem com o calor.',
      'Nas escolas e nas aldeias, faz-se um magusto. É uma festa à volta de uma fogueira, onde se assam castanhas, se canta e se brinca. Quem descasca as castanhas fica muitas vezes com as mãos e a cara pretas de carvão, e toda a gente se ri!',
      'Nesta altura, aparecem muitas vezes alguns dias de sol e calor no meio do outono. As pessoas chamam-lhes o verão de São Martinho.'
    ],
    perguntas: [
      { tipo: 'escolha', pergunta: 'Em que dia se festeja o São Martinho?', opcoes: ['A 1 de novembro.', 'A 11 de novembro.', 'A 25 de dezembro.'], correta: 1, explicacao: '«No dia 11 de novembro, em Portugal, festeja-se o São Martinho.»', inferencia: false },
      { tipo: 'escolha', pergunta: 'Onde crescem as castanhas?', opcoes: ['Dentro de um ouriço.', 'Debaixo da terra.', 'Em cachos, como as uvas.'], correta: 0, explicacao: '«As castanhas crescem dentro de um ouriço».', inferencia: false },
      { tipo: 'escolha', pergunta: 'Porque é melhor usar luvas para apanhar castanhas?', opcoes: ['Porque as castanhas estão muito frias.', 'Porque as castanhas estão sujas de terra.', 'Porque os ouriços têm picos e podem picar as mãos.'], correta: 2, explicacao: 'As castanhas caem junto dos ouriços, que estão cheios de picos. As luvas protegem as mãos.', inferencia: true },
      { tipo: 'vf', afirmacoes: [
        { texto: 'Antes de assar as castanhas, faz-se um golpe na casca.', verdadeiro: true },
        { texto: 'O São Martinho festeja-se na primavera.', verdadeiro: false },
        { texto: 'O magusto é uma festa à volta de uma fogueira.', verdadeiro: true },
        { texto: 'As castanhas só se comem assadas.', verdadeiro: false }
      ], explicacao: 'O São Martinho é em novembro (outono) e as castanhas também se comem cozidas ou em sopa.' },
      { tipo: 'ordenar', itens: ['O São Martinho festeja-se a 11 de novembro.', 'As castanhas crescem dentro de um ouriço.', 'Faz-se um magusto à volta de uma fogueira.', 'Os dias de sol no outono chamam-se verão de São Martinho.'], explicacao: 'É a ordem pela qual o texto apresenta as informações.' },
      { tipo: 'completar', frase: 'É uma festa à volta de uma ___, onde se assam castanhas, se canta e se brinca.', resposta: 'fogueira', opcoes: ['fogueira', 'mesa', 'árvore'], explicacao: 'O magusto é «uma festa à volta de uma fogueira».' },
      { tipo: 'aberta', pergunta: 'Porque se faz um golpe na casca das castanhas antes de as assar?', criterios: 'Resposta completa: para as castanhas não rebentarem com o calor. Parcialmente correta: «para assarem melhor» ou «para ser mais fácil descascar», sem referir que podiam rebentar.', respostaModelo: 'Faz-se um golpe na casca para as castanhas não rebentarem com o calor quando estão a assar.' }
    ]
  }
];

export default TEXTOS_FICHAS;
