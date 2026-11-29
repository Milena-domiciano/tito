// Banco de Estudo do Meio (2.º ano) — temas em.natureza e em.ambiente.
// Referencial: AE de Estudo do Meio, 2.º ano (2018). Ver docs/ESPEC_ESTUDO_DO_MEIO.md.

const SNT = 'Sociedade/Natureza/Tecnologia';

// --- em.natureza ---
const N15 = { dominio: 'Natureza', tema: 'em.natureza', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N15)' };
const N16 = { dominio: 'Natureza', tema: 'em.natureza', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N16)' };
const SNT23 = { dominio: SNT, tema: 'em.natureza', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT23)' };
const SNT26N = { dominio: SNT, tema: 'em.natureza', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT26)' };
const ENR_N = { dominio: 'Natureza', tema: 'em.natureza', estatuto: 'enriquecimento', ref: 'Enriquecimento' };

// --- em.ambiente ---
const REV_A = { dominio: SNT, tema: 'em.ambiente', estatuto: 'revisao', ref: 'AE 1.º ano – revisão' };
const SNT26A = { dominio: SNT, tema: 'em.ambiente', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT26)' };
const SNT27 = { dominio: SNT, tema: 'em.ambiente', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT27)' };
const N19 = { dominio: 'Natureza', tema: 'em.ambiente', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N19)' };
const ENR_A = { dominio: SNT, tema: 'em.ambiente', estatuto: 'enriquecimento', ref: 'Enriquecimento' };

export const ITENS = [
  // ================= em.natureza =================
  // --- Estados físicos da água ---
  {
    ...N16, id: 'em.natureza.001', subtema: 'Estados físicos da água',
    objetivo: 'Identificar o gelo como água no estado sólido.', nivel: 1, tipo: 'escolha',
    enunciado: 'Em que estado está a água de um cubo de gelo?',
    visual: { kind: 'emoji', text: '🧊' },
    opcoes: ['Sólido', 'Líquido', 'Gasoso'], correta: 0,
    pista: 'Pega no cubo de gelo: tem forma própria e é duro.',
    explicacao: 'Muito bem! O gelo é água no estado sólido: tem forma própria e não escorre.',
    explicacao2: 'Um cubo de gelo é como uma pedrinha de água: podes pegar-lhe sem que escorra entre os dedos.'
  },
  {
    ...N16, id: 'em.natureza.002', subtema: 'Estados físicos da água',
    objetivo: 'Reconhecer imagens de água no estado sólido.', nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destas imagens mostra água no estado sólido?',
    opcoes: ['🚿', '🌊', '🧊'], correta: 2,
    pista: 'Procura a água que está dura e fria.',
    explicacao: 'Isso! O cubo de gelo é água no estado sólido. A água do chuveiro e a do mar estão no estado líquido.',
    explicacao2: 'A água do chuveiro e a das ondas escorrem; o gelo fica quieto com a sua forma.'
  },
  {
    ...N16, id: 'em.natureza.003', subtema: 'Estados físicos da água',
    objetivo: 'Identificar exemplos de água no estado líquido.', nivel: 1, tipo: 'tocar',
    enunciado: 'Toca em todos os exemplos de água no estado líquido.',
    tokens: ['chuva', 'cubo de gelo', 'água do rio', 'neve', 'água da torneira', 'granizo'], corretos: [0, 2, 4],
    pista: 'A água líquida escorre e toma a forma do sítio onde está.',
    explicacao: 'Boa! A chuva, a água do rio e a água da torneira estão no estado líquido. O gelo, a neve e o granizo são água no estado sólido.',
    explicacao2: 'Se a conseguires deitar num copo e ela ficar com a forma do copo, é água líquida.'
  },
  {
    ...N16, id: 'em.natureza.004', subtema: 'Estados físicos da água',
    objetivo: 'Classificar exemplos de água segundo o estado físico.', nivel: 2, tipo: 'classificar',
    enunciado: 'Em que estado está a água em cada exemplo?',
    categorias: ['Sólido', 'Líquido', 'Gasoso'],
    itensCat: [
      { t: 'Gelo', c: 0 }, { t: 'Neve', c: 0 }, { t: 'Granizo', c: 0 },
      { t: 'Chuva', c: 1 }, { t: 'Água do mar', c: 1 }, { t: 'Orvalho', c: 1 },
      { t: 'Vapor de água', c: 2 }
    ],
    pista: 'Pensa: é dura, escorre ou anda no ar sem se ver?',
    explicacao: 'Excelente! A água pode estar no estado sólido (gelo, neve, granizo), líquido (chuva, mar, orvalho) ou gasoso (vapor de água).',
    explicacao2: 'É sempre a mesma água, só muda a maneira como se apresenta: dura, a escorrer ou invisível no ar.'
  },
  {
    ...N16, id: 'em.natureza.005', subtema: 'Estados físicos da água',
    objetivo: 'Saber que o vapor de água é invisível.', nivel: 2, tipo: 'vf',
    enunciado: 'O vapor de água é invisível: não o conseguimos ver.',
    verdadeiro: true,
    pista: 'O ar à tua volta tem vapor de água. Consegues vê-lo?',
    explicacao: 'Verdadeiro! O vapor de água não se vê. A «nuvem» branca que sai da chaleira já são gotinhas minúsculas de água líquida.',
    explicacao2: 'Há sempre vapor de água no ar da sala, mas não o vês. Só o notas quando ele arrefece e forma gotinhas, por exemplo num vidro frio.'
  },
  {
    ...N16, id: 'em.natureza.006', subtema: 'Estados físicos da água',
    objetivo: 'Caracterizar a água no estado líquido.', nivel: 1, tipo: 'escolha',
    enunciado: 'Como é a água no estado líquido?',
    opcoes: ['É dura e tem forma própria', 'Escorre e toma a forma do recipiente', 'Não se vê e espalha-se pelo ar'], correta: 1,
    pista: 'Pensa na água que deitas num copo.',
    explicacao: 'Certo! A água líquida escorre e fica com a forma do copo, da garrafa ou do sítio onde está.',
    explicacao2: 'Se deitares água num copo, fica com a forma do copo; se a deitares numa taça, fica com a forma da taça.'
  },
  {
    ...N16, id: 'em.natureza.007', subtema: 'Estados físicos da água',
    objetivo: 'Reconhecer a neve e o gelo como água no estado sólido.', nivel: 1, tipo: 'completar',
    enunciado: 'A neve e o gelo são água no estado ___.',
    opcoes: ['líquido', 'sólido', 'gasoso'], correta: 1,
    pista: 'São frios e podes pegar-lhes.',
    explicacao: 'Muito bem! A neve e o gelo são água no estado sólido.',
    explicacao2: 'Com a neve consegues fazer um boneco porque ela é sólida. Com água líquida não conseguias!'
  },
  // --- Mudanças de estado ---
  {
    ...N16, id: 'em.natureza.008', subtema: 'Mudanças de estado',
    objetivo: 'Associar cada mudança de estado ao seu nome.', nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada mudança de estado ao que acontece.',
    pares: [
      ['Fusão', 'sólido passa a líquido'],
      ['Solidificação', 'líquido passa a sólido'],
      ['Evaporação', 'líquido passa a gasoso'],
      ['Condensação', 'gasoso passa a líquido']
    ],
    pista: 'Na fusão, o gelo derrete. Na solidificação, a água fica sólida.',
    explicacao: 'Fantástico! Fusão: sólido → líquido. Solidificação: líquido → sólido. Evaporação: líquido → gasoso. Condensação: gasoso → líquido.',
    explicacao2: 'O gelo a derreter é fusão; a água a gelar é solidificação; a poça a secar é evaporação; o espelho embaciado é condensação.'
  },
  {
    ...N16, id: 'em.natureza.009', subtema: 'Mudanças de estado',
    objetivo: 'Identificar a fusão numa situação do dia a dia.', nivel: 1, tipo: 'escolha',
    enunciado: 'Um gelado derrete ao sol. Que mudança de estado acontece?',
    visual: { kind: 'emoji', text: '🍦☀️' },
    opcoes: ['Condensação', 'Solidificação', 'Fusão'], correta: 2,
    pista: 'O gelado passa de sólido a líquido.',
    explicacao: 'Isso mesmo! Quando um sólido passa a líquido com o calor, chama-se fusão.',
    explicacao2: 'O gelado começa duro e, com o calor do Sol, fica a escorrer pelo cone: isso é a fusão.'
  },
  {
    ...N16, id: 'em.natureza.010', subtema: 'Mudanças de estado',
    objetivo: 'Identificar a solidificação e a condição que a origina.', nivel: 2, tipo: 'escolha',
    enunciado: 'Puseste água numa forma de gelo, dentro do congelador. Que mudança de estado acontece?',
    opcoes: ['Solidificação', 'Evaporação', 'Fusão', 'Condensação'], correta: 0,
    pista: 'A água líquida fica dura com o frio.',
    explicacao: 'Muito bem! Com o frio, a água líquida passa a sólida. Chama-se solidificação.',
    explicacao2: 'No congelador está muito frio. A água arrefece tanto que fica dura: transforma-se em gelo.'
  },
  {
    ...N16, id: 'em.natureza.011', subtema: 'Mudanças de estado',
    objetivo: 'Identificar a evaporação na secagem da roupa.', nivel: 1, tipo: 'escolha',
    enunciado: 'A roupa molhada, estendida ao sol, fica seca. Para onde foi a água?',
    opcoes: ['Evaporou e passou para o ar como vapor de água', 'Ficou gelada dentro da roupa', 'Foi toda para dentro da terra'], correta: 0,
    pista: 'A água passou de líquido para gasoso.',
    explicacao: 'Exatamente! A água da roupa evaporou: passou do estado líquido para o gasoso e foi para o ar.',
    explicacao2: 'O calor do Sol e o vento ajudam a água a sair da roupa e a misturar-se com o ar, sem a vermos.'
  },
  {
    ...N16, id: 'em.natureza.012', subtema: 'Mudanças de estado',
    objetivo: 'Identificar a condensação num espelho embaciado.', nivel: 2, tipo: 'escolha',
    enunciado: 'Depois de um duche quente, o espelho da casa de banho fica embaciado. Que mudança de estado aconteceu?',
    opcoes: ['Fusão', 'Condensação', 'Solidificação'], correta: 1,
    pista: 'O vapor de água encontrou o espelho frio e formou gotinhas.',
    explicacao: 'Boa! O vapor de água arrefeceu no espelho frio e passou a líquido. Isso é a condensação.',
    explicacao2: 'Passa o dedo no espelho embaciado: ficas com o dedo molhado, porque ali há gotinhas de água líquida.'
  },
  {
    ...N16, id: 'em.natureza.013', subtema: 'Mudanças de estado',
    objetivo: 'Definir evaporação.', nivel: 2, tipo: 'completar',
    enunciado: 'Quando a água ___, passa do estado líquido para o estado gasoso.',
    opcoes: ['evapora', 'congela', 'condensa'], correta: 0,
    pista: 'É o que acontece a uma poça num dia de sol.',
    explicacao: 'Certíssimo! Na evaporação, a água líquida passa a vapor de água.',
    explicacao2: 'As poças desaparecem depois da chuva porque a água evapora e vai para o ar.'
  },
  {
    ...N16, id: 'em.natureza.014', subtema: 'Mudanças de estado',
    objetivo: 'Relacionar a fusão com o aquecimento.', nivel: 2, tipo: 'vf',
    enunciado: 'Para o gelo derreter, tem de receber calor.',
    verdadeiro: true,
    pista: 'Onde derrete mais depressa um cubo de gelo: ao sol ou no congelador?',
    explicacao: 'Verdadeiro! O gelo derrete (fusão) quando aquece.',
    explicacao2: 'Se seguras um cubo de gelo na mão, ele derrete mais depressa, porque a tua mão lhe dá calor.'
  },
  {
    ...N16, id: 'em.natureza.015', subtema: 'Mudanças de estado',
    objetivo: 'Compreender que a evaporação não acontece só quando a água ferve.', nivel: 3, tipo: 'vf',
    enunciado: 'A água só evapora quando está a ferver.',
    verdadeiro: false,
    pista: 'Lembra-te das poças que secam depois da chuva.',
    explicacao: 'Falso! A água pode evaporar sem ferver. As poças secam ao sol e a roupa seca no estendal. Com mais calor, a evaporação é mais rápida.',
    explicacao2: 'A água de uma poça nunca chega a ferver e, mesmo assim, desaparece aos poucos: evaporou.'
  },
  {
    ...N16, id: 'em.natureza.016', subtema: 'Condições das mudanças de estado',
    objetivo: 'Relacionar as mudanças de estado com o aquecimento ou o arrefecimento.', nivel: 3, tipo: 'classificar',
    enunciado: 'Estas mudanças acontecem com aquecimento ou com arrefecimento?',
    categorias: ['Com aquecimento', 'Com arrefecimento'],
    itensCat: [
      { t: 'O gelo derrete', c: 0 },
      { t: 'Uma poça seca ao sol', c: 0 },
      { t: 'A neve derrete', c: 0 },
      { t: 'A água fica gelo no congelador', c: 1 },
      { t: 'Aparecem gotinhas numa garrafa fria', c: 1 },
      { t: 'A água de um lago gela no inverno', c: 1 }
    ],
    pista: 'Fusão e evaporação precisam de calor. Solidificação e condensação acontecem quando arrefece.',
    explicacao: 'Muito bem! Fusão e evaporação acontecem com aquecimento. Solidificação e condensação acontecem com arrefecimento.',
    explicacao2: 'O calor faz o gelo derreter e a água evaporar. O frio faz a água gelar e o vapor transformar-se em gotinhas.'
  },
  {
    ...N16, id: 'em.natureza.017', subtema: 'Mudanças de estado',
    objetivo: 'Associar situações do dia a dia às mudanças de estado.', nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada situação à mudança de estado que acontece.',
    pares: [
      ['Os cubos de gelo derretem no copo', 'fusão'],
      ['Uma poça desaparece ao sol', 'evaporação'],
      ['Formam-se gotas na tampa da panela', 'condensação'],
      ['A água de um lago gela', 'solidificação']
    ],
    pista: 'Pergunta-te: de que estado parte e a que estado chega?',
    explicacao: 'Excelente! Identificaste as quatro mudanças de estado em situações reais.',
    explicacao2: 'Gelo → água: fusão. Água → vapor: evaporação. Vapor → gotas: condensação. Água → gelo: solidificação.'
  },
  {
    ...N16, id: 'em.natureza.018', subtema: 'Mudanças de estado',
    objetivo: 'Explicar as gotas numa garrafa fria pela condensação do vapor de água do ar.', nivel: 3, tipo: 'escolha',
    enunciado: 'Tiraste uma garrafa fria do frigorífico e, passado pouco tempo, ficou cheia de gotinhas por fora. De onde vieram?',
    opcoes: ['Da água de dentro, que atravessou a garrafa', 'Da chuva', 'Do vapor de água do ar, que arrefeceu e condensou'], correta: 2,
    pista: 'O ar à volta da garrafa tem vapor de água invisível.',
    explicacao: 'Fantástico! O vapor de água do ar arrefece ao tocar na garrafa fria e passa a líquido: é a condensação.',
    explicacao2: 'Se a garrafa tiver sumo de laranja, as gotas de fora são de água e não de sumo. Vieram do ar!'
  },
  {
    ...N16, id: 'em.natureza.019', subtema: 'Condições das mudanças de estado',
    objetivo: 'Saber a temperatura a que a água solidifica.', nivel: 3, tipo: 'completar',
    enunciado: 'A água líquida transforma-se em gelo quando a temperatura desce até aos ___.',
    opcoes: ['0 °C', '50 °C', '100 °C'], correta: 0,
    pista: 'É uma temperatura muito fria, a do gelo.',
    explicacao: 'Muito bem! A água solidifica (gela) aos 0 °C.',
    explicacao2: 'Quando o termómetro marca 0 °C ou menos, as poças podem ficar com gelo de manhã.'
  },
  {
    ...N16, id: 'em.natureza.020', subtema: 'Mudanças de estado',
    objetivo: 'Prever a fusão de um sólido ao sol.', nivel: 2, tipo: 'imagem',
    enunciado: 'Qual destes vai derreter (fusão) se ficar ao sol num dia quente?',
    opcoes: ['🪨', '⛄', '🪵'], correta: 1,
    pista: 'Qual deles é feito de água no estado sólido?',
    explicacao: 'Isso! O boneco de neve é feito de água sólida e derrete com o calor. A pedra e a madeira não derretem ao sol.',
    explicacao2: 'Ao sol, o boneco de neve vai ficando mais pequeno e deixa uma poça de água no chão.'
  },
  {
    ...N16, id: 'em.natureza.021', subtema: 'Mudanças de estado',
    objetivo: 'Descrever a fusão usando o vocabulário adequado.', nivel: 3, tipo: 'escrita',
    enunciado: 'Deixaste um cubo de gelo num prato, ao sol. Escreve o que lhe acontece e porquê. Usa a palavra «fusão».',
    criterios: 'A criança refere que o gelo derrete/passa a água líquida, que isso acontece por causa do calor do Sol e usa corretamente a palavra «fusão» (sólido → líquido).',
    pista: 'Pensa no estado em que o gelo começa e no estado em que acaba.',
    explicacao: 'Muito bem! Com o calor do Sol, o gelo passa do estado sólido para o líquido: é a fusão.',
    explicacao2: 'No fim, no prato, fica só uma pequena poça de água.'
  },
  {
    ...N16, id: 'em.natureza.022', subtema: 'Mudanças de estado',
    objetivo: 'Identificar situações de evaporação.', nivel: 3, tipo: 'tocar',
    enunciado: 'Toca em todas as situações em que há evaporação.',
    tokens: ['A roupa seca no estendal', 'O gelado derrete', 'Uma poça desaparece ao sol', 'A água que ferve na panela diminui', 'O espelho fica embaciado'],
    corretos: [0, 2, 3],
    pista: 'Procura a água líquida que passa para o ar.',
    explicacao: 'Boa! Na roupa, na poça e na panela, a água líquida passa a vapor. O gelado derrete (fusão) e o espelho embacia (condensação).',
    explicacao2: 'Evaporar é a água «desaparecer» para o ar, sem a vermos ir.'
  },
  // --- Ciclo da água ---
  {
    ...N16, id: 'em.natureza.023', subtema: 'Ciclo da água',
    objetivo: 'Ordenar as etapas do ciclo da água.', nivel: 2, tipo: 'ordenar',
    enunciado: 'Ordena as etapas do ciclo da água.',
    itens: [
      'O Sol aquece a água do mar',
      'A água evapora e sobe como vapor',
      'O vapor arrefece, condensa e forma nuvens',
      'A água cai como chuva',
      'A água corre pelos rios e volta ao mar'
    ],
    pista: 'Começa pelo Sol a aquecer a água.',
    explicacao: 'Excelente! A água anda sempre em ciclo: evapora, condensa nas nuvens, cai e volta ao mar.',
    explicacao2: 'É como uma viagem sem fim: mar → ar → nuvem → chuva → rio → mar outra vez.'
  },
  {
    ...N16, id: 'em.natureza.024', subtema: 'Ciclo da água',
    objetivo: 'Ordenar o ciclo da água com as mudanças de estado.', nivel: 3, tipo: 'ordenar',
    enunciado: 'Ordena a viagem de uma gota de água, começando no mar.',
    itens: [
      'A gota está no mar, no estado líquido',
      'Com o calor do Sol, evapora',
      'Sobe no ar como vapor de água',
      'Lá em cima arrefece e condensa numa nuvem',
      'Cai na serra como chuva',
      'Desce por um rio até ao mar'
    ],
    pista: 'Primeiro evapora, depois condensa, depois cai.',
    explicacao: 'Fantástico! Seguiste a gota em todo o ciclo da água, com a evaporação e a condensação.',
    explicacao2: 'A gota que hoje está no mar pode, daqui a uns dias, cair como chuva no teu quintal.'
  },
  {
    ...N16, id: 'em.natureza.025', subtema: 'Ciclo da água',
    objetivo: 'Explicar a formação das nuvens pela condensação.', nivel: 2, tipo: 'escolha',
    enunciado: 'Como se formam as nuvens?',
    opcoes: ['O fumo das chaminés junta-se no céu', 'O vapor de água arrefece lá em cima e forma gotinhas', 'O vento levanta a areia da praia'], correta: 1,
    pista: 'Lembra-te do espelho embaciado.',
    explicacao: 'Muito bem! As nuvens formam-se quando o vapor de água arrefece no alto e condensa em gotinhas muito pequenas.',
    explicacao2: 'Uma nuvem é um montão de gotinhas de água tão pequenas que ficam a flutuar no ar.'
  },
  {
    ...N16, id: 'em.natureza.026', subtema: 'Ciclo da água',
    objetivo: 'Reconhecer o Sol como fonte de calor no ciclo da água.', nivel: 1, tipo: 'completar',
    enunciado: 'O ___ aquece a água dos mares, dos rios e dos lagos e faz com que ela evapore.',
    opcoes: ['vento', 'Sol', 'gelo'], correta: 1,
    pista: 'É ele que nos dá luz e calor durante o dia.',
    explicacao: 'Certo! O calor do Sol faz a água evaporar. Sem o Sol, o ciclo da água não funcionava.',
    explicacao2: 'Num dia de muito sol, as poças secam muito mais depressa do que num dia nublado.'
  },
  {
    ...N16, id: 'em.natureza.027', subtema: 'Ciclo da água',
    objetivo: 'Ordenar três etapas básicas do ciclo da água.', nivel: 1, tipo: 'ordenar',
    enunciado: 'Ordena estas três etapas do ciclo da água.',
    itens: ['A água evapora', 'Formam-se nuvens', 'Chove'],
    pista: 'Primeiro a água tem de subir para o céu.',
    explicacao: 'Boa! A água evapora, forma nuvens e depois cai como chuva.',
    explicacao2: 'Sem a água subir primeiro, não haveria nuvens para dar chuva.'
  },
  // --- Estados de tempo ---
  {
    ...N15, id: 'em.natureza.028', subtema: 'Estados de tempo',
    objetivo: 'Associar símbolos a estados de tempo.', nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada símbolo ao estado de tempo.',
    pares: [['☀️', 'sol'], ['🌧️', 'chuva'], ['💨', 'vento'], ['🌫️', 'nevoeiro'], ['⛈️', 'trovoada']],
    pista: 'Olha bem para cada desenho: gotas, relâmpago, sopro…',
    explicacao: 'Muito bem! Já conheces os símbolos que aparecem na previsão do tempo.',
    explicacao2: 'Estes símbolos aparecem no boletim meteorológico da televisão.'
  },
  {
    ...N15, id: 'em.natureza.029', subtema: 'Estados de tempo',
    objetivo: 'Identificar o termómetro como instrumento que mede a temperatura.', nivel: 1, tipo: 'escolha',
    enunciado: 'Que instrumento usamos para medir a temperatura do ar?',
    visual: { kind: 'emoji', text: '🌡️' },
    opcoes: ['Régua', 'Balança', 'Termómetro', 'Relógio'], correta: 2,
    pista: 'Tem números e diz se está calor ou frio.',
    explicacao: 'Isso! O termómetro mede a temperatura, em graus Celsius (°C).',
    explicacao2: 'A régua mede comprimentos, a balança mede o peso, o relógio mede o tempo e o termómetro mede a temperatura.'
  },
  {
    ...N15, id: 'em.natureza.030', subtema: 'Estados de tempo',
    objetivo: 'Caracterizar neve, granizo, nevoeiro e trovoada.', nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada estado de tempo à sua descrição.',
    pares: [
      ['Neve', 'flocos de gelo que caem devagar'],
      ['Granizo', 'bolinhas de gelo que caem com força'],
      ['Nevoeiro', 'nuvem junto ao chão'],
      ['Trovoada', 'relâmpagos e trovões']
    ],
    pista: 'A neve e o granizo são ambos gelo, mas caem de maneira diferente.',
    explicacao: 'Excelente! A neve cai em flocos leves, o granizo em bolinhas de gelo, o nevoeiro é uma nuvem baixa e a trovoada traz relâmpagos e trovões.',
    explicacao2: 'Com neve fazes bonecos; o granizo faz barulho a bater no telhado; com nevoeiro vês mal ao longe.'
  },
  {
    ...N15, id: 'em.natureza.031', subtema: 'Estados de tempo',
    objetivo: 'Reconhecer a representação de trovoada.', nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destas imagens mostra um dia de trovoada?',
    opcoes: ['⛅', '⛈️', '🌈'], correta: 1,
    pista: 'Procura o relâmpago.',
    explicacao: 'Muito bem! Na trovoada há relâmpagos e ouvem-se trovões.',
    explicacao2: 'Primeiro vês o clarão do relâmpago e só depois ouves o «bum» do trovão.'
  },
  {
    ...N15, id: 'em.natureza.032', subtema: 'Estados de tempo',
    objetivo: 'Reconhecer os efeitos do vento.', nivel: 1, tipo: 'completar',
    enunciado: 'Quando há ___, os ramos das árvores abanam e os chapéus podem voar.',
    opcoes: ['nevoeiro', 'vento', 'sol'], correta: 1,
    pista: 'É ar em movimento.',
    explicacao: 'Certo! O vento é o ar em movimento. Faz abanar as árvores e voar os papagaios de papel.',
    explicacao2: 'Não vês o vento, mas vês o que ele faz: as folhas a voar e a roupa a abanar no estendal.'
  },
  {
    ...N15, id: 'em.natureza.033', subtema: 'Estados de tempo',
    objetivo: 'Interpretar uma leitura do termómetro.', nivel: 2, tipo: 'escolha',
    enunciado: 'O termómetro, à sombra, marca 35 °C. Como está o dia?',
    opcoes: ['Muito frio', 'Muito quente', 'A nevar'], correta: 1,
    pista: 'Quanto maior o número, mais calor está.',
    explicacao: 'Boa! 35 °C é uma temperatura muito alta: é um dia muito quente.',
    explicacao2: 'Num dia assim, é importante beber água, usar chapéu e ficar à sombra.'
  },
  {
    ...N15, id: 'em.natureza.034', subtema: 'Estados de tempo',
    objetivo: 'Comparar temperaturas.', nivel: 3, tipo: 'escolha',
    enunciado: 'Na segunda-feira o termómetro marcou 8 °C e na terça-feira marcou 22 °C. Qual foi o dia mais frio?',
    opcoes: ['Terça-feira', 'Segunda-feira', 'Foram iguais'], correta: 1,
    pista: 'O dia mais frio tem o número mais pequeno.',
    explicacao: 'Muito bem! 8 °C é menos do que 22 °C, por isso a segunda-feira foi mais fria.',
    explicacao2: 'Imagina o termómetro: quanto mais baixo está o número, mais frio está.'
  },
  {
    ...N15, id: 'em.natureza.035', subtema: 'Estados de tempo',
    objetivo: 'Identificar os estados de tempo com precipitação.', nivel: 2, tipo: 'tocar',
    enunciado: 'Toca nos estados de tempo em que cai água do céu (líquida ou gelada).',
    tokens: ['chuva', 'sol', 'neve', 'granizo', 'vento'], corretos: [0, 2, 3],
    pista: 'A água pode cair em gotas, em flocos ou em bolinhas.',
    explicacao: 'Excelente! Na chuva cai água líquida; na neve e no granizo cai água sólida.',
    explicacao2: 'Chuva, neve e granizo vêm todos das nuvens. O sol e o vento não fazem cair água.'
  },
  {
    ...N15, id: 'em.natureza.036', subtema: 'Estados de tempo',
    objetivo: 'Adequar o vestuário ao estado de tempo.', nivel: 1, tipo: 'classificar',
    enunciado: 'Que roupa e acessórios usas num dia de calor e num dia de frio?',
    categorias: ['Dia de calor', 'Dia de frio'],
    itensCat: [
      { t: 'Calções', c: 0 }, { t: 'T-shirt', c: 0 }, { t: 'Chapéu de sol', c: 0 },
      { t: 'Cachecol', c: 1 }, { t: 'Luvas', c: 1 }, { t: 'Gorro', c: 1 }
    ],
    pista: 'No frio queres ficar quentinho; no calor queres ficar fresco.',
    explicacao: 'Muito bem! A roupa deve estar de acordo com o estado de tempo.',
    explicacao2: 'Ninguém vai à praia de cachecol, nem passeia na neve de calções!'
  },
  {
    ...N15, id: 'em.natureza.037', subtema: 'Estados de tempo',
    objetivo: 'Reconhecer as consequências do nevoeiro.', nivel: 1, tipo: 'vf',
    enunciado: 'Quando há nevoeiro, vê-se mal ao longe.',
    verdadeiro: true,
    pista: 'O nevoeiro é como uma nuvem junto ao chão.',
    explicacao: 'Verdadeiro! O nevoeiro tapa a vista. Por isso os carros acendem as luzes e andam mais devagar.',
    explicacao2: 'Com nevoeiro cerrado, às vezes nem se vê o outro lado da rua.'
  },
  {
    ...N15, id: 'em.natureza.038', subtema: 'Estados de tempo',
    objetivo: 'Reconhecer a variabilidade dos estados de tempo.', nivel: 2, tipo: 'vf',
    enunciado: 'O estado de tempo pode mudar muito de um dia para o outro, mesmo dentro da mesma estação do ano.',
    verdadeiro: true,
    pista: 'Já tiveste um dia de sol logo a seguir a um dia de chuva?',
    explicacao: 'Verdadeiro! O tempo muda: na mesma semana pode haver sol, chuva e vento.',
    explicacao2: 'É por isso que vemos a previsão do tempo todos os dias, e não só uma vez por estação.'
  },
  // --- Estações do ano ---
  {
    ...N15, id: 'em.natureza.039', subtema: 'Estações do ano',
    objetivo: 'Ordenar as estações do ano.', nivel: 1, tipo: 'ordenar',
    enunciado: 'Ordena as estações do ano, começando pela primavera.',
    itens: ['Primavera', 'Verão', 'Outono', 'Inverno'],
    pista: 'Depois da primavera vem a estação das férias grandes.',
    explicacao: 'Muito bem! Primavera, verão, outono e inverno. Depois volta a primavera!',
    explicacao2: 'As estações repetem-se todos os anos, sempre pela mesma ordem, como uma roda.'
  },
  {
    ...N15, id: 'em.natureza.040', subtema: 'Estações do ano',
    objetivo: 'Associar cada estação à data aproximada do seu início.', nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada estação à data em que começa, mais ou menos.',
    pares: [
      ['Primavera', 'por volta de 21 de março'],
      ['Verão', 'por volta de 21 de junho'],
      ['Outono', 'por volta de 23 de setembro'],
      ['Inverno', 'por volta de 21 de dezembro']
    ],
    pista: 'O inverno começa perto do Natal.',
    explicacao: 'Excelente! As datas podem mudar um dia de ano para ano, por isso dizemos «por volta de».',
    explicacao2: 'Março, junho, setembro e dezembro: cada estação começa num destes meses.'
  },
  {
    ...N15, id: 'em.natureza.041', subtema: 'Estações do ano',
    objetivo: 'Caracterizar o verão e o inverno em Portugal.', nivel: 2, tipo: 'classificar',
    enunciado: 'Estas características são típicas do verão ou do inverno, em Portugal?',
    categorias: ['Verão', 'Inverno'],
    itensCat: [
      { t: 'Dias mais compridos', c: 0 },
      { t: 'Temperaturas mais altas', c: 0 },
      { t: 'Menos dias de chuva', c: 0 },
      { t: 'Dias mais curtos', c: 1 },
      { t: 'Temperaturas mais baixas', c: 1 },
      { t: 'Neve na serra da Estrela', c: 1 }
    ],
    pista: 'No verão há mais horas de luz e mais calor.',
    explicacao: 'Muito bem! Em Portugal, o verão costuma ser quente e seco e o inverno mais frio e chuvoso.',
    explicacao2: 'No verão ainda é dia quando jantas; no inverno, às vezes já é noite quando sais da escola.'
  },
  {
    ...N15, id: 'em.natureza.042', subtema: 'Estações do ano',
    objetivo: 'Relacionar a neve com o inverno em Portugal.', nivel: 1, tipo: 'escolha',
    enunciado: 'Em que estação do ano é mais habitual cair neve na serra da Estrela?',
    visual: { kind: 'emoji', text: '🏔️❄️' },
    opcoes: ['Verão', 'Inverno', 'Primavera'], correta: 1,
    pista: 'É a estação mais fria do ano.',
    explicacao: 'Isso! A neve cai sobretudo no inverno, nos sítios mais altos, como a serra da Estrela.',
    explicacao2: 'No inverno há famílias que sobem à serra da Estrela para brincar na neve.'
  },
  {
    ...N15, id: 'em.natureza.043', subtema: 'Estações do ano',
    objetivo: 'Reconhecer que pode chover no verão (variabilidade).', nivel: 3, tipo: 'vf',
    enunciado: 'Em Portugal, no verão, nunca chove.',
    verdadeiro: false,
    pista: 'Lembra-te das trovoadas de verão.',
    explicacao: 'Falso! No verão chove menos, mas pode chover. Às vezes há trovoadas e aguaceiros.',
    explicacao2: 'As estações têm um tempo típico, mas há sempre surpresas: um dia de chuva em agosto ou um dia de sol em janeiro.'
  },
  {
    ...N15, id: 'em.natureza.044', subtema: 'Estações do ano',
    objetivo: 'Reconhecer que no inverno também há dias de sol.', nivel: 1, tipo: 'vf',
    enunciado: 'Em Portugal, no inverno, também pode haver dias de sol.',
    verdadeiro: true,
    pista: 'O inverno é mais frio, mas não chove todos os dias.',
    explicacao: 'Verdadeiro! No inverno há muitos dias de sol, mesmo que esteja frio.',
    explicacao2: 'Num dia de sol de inverno, podes ir brincar lá fora, mas leva o casaco!'
  },
  {
    ...N15, id: 'em.natureza.045', subtema: 'Estações do ano',
    objetivo: 'Associar a queda das folhas ao outono.', nivel: 1, tipo: 'escolha',
    enunciado: 'Em que estação do ano caem as folhas de muitas árvores?',
    visual: { kind: 'emoji', text: '🍂' },
    opcoes: ['Primavera', 'Verão', 'Outono'], correta: 2,
    pista: 'É a estação que vem depois do verão.',
    explicacao: 'Muito bem! No outono, as árvores de folha caduca perdem as folhas.',
    explicacao2: 'No outono, os passeios enchem-se de folhas castanhas e amarelas.'
  },
  {
    ...N15, id: 'em.natureza.046', subtema: 'Estações do ano',
    objetivo: 'Caracterizar a primavera.', nivel: 2, tipo: 'completar',
    enunciado: 'Na ___, muitas árvores enchem-se de flores e as temperaturas começam a subir.',
    opcoes: ['primavera', 'outono', 'inverno'], correta: 0,
    pista: 'É a estação que vem depois do inverno.',
    explicacao: 'Certo! Na primavera, a natureza enche-se de flores e o tempo vai aquecendo.',
    explicacao2: 'As amendoeiras e as cerejeiras em flor são um sinal de que a primavera chegou.'
  },
  {
    ...ENR_N, id: 'em.natureza.047', subtema: 'Estações do ano',
    objetivo: 'Conhecer a explicação astronómica das estações.', nivel: 3, tipo: 'escolha',
    enunciado: 'Porque é que existem estações do ano?',
    opcoes: [
      'Porque a Terra anda à volta do Sol com o eixo inclinado',
      'Porque, no verão, a Terra fica muito mais perto do Sol',
      'Porque, no inverno, a Lua tapa o Sol'
    ], correta: 0,
    pista: 'A Terra está «inclinada» enquanto viaja à volta do Sol.',
    explicacao: 'Fantástico! Como a Terra está inclinada, ao longo do ano cada parte recebe os raios do Sol mais direitos ou mais inclinados. Isso faz as estações.',
    explicacao2: 'Pensa numa lanterna: virada a direito, aquece mais um ponto; inclinada, espalha a luz e aquece menos.'
  },
  {
    ...N15, id: 'em.natureza.048', subtema: 'Estados de tempo',
    objetivo: 'Registar e descrever o estado de tempo do dia.', nivel: 2, tipo: 'escrita',
    enunciado: 'Olha pela janela. Escreve como está o tempo hoje: o céu, a chuva ou o sol, o vento e se está frio ou calor.',
    criterios: 'A criança descreve pelo menos três aspetos do estado de tempo observado (céu limpo/nublado, precipitação, vento, temperatura), usando vocabulário adequado (sol, chuva, vento, nevoeiro…), e a descrição corresponde ao tempo real do dia.',
    pista: 'Olha para o céu, para as árvores e para as pessoas na rua.',
    explicacao: 'Muito bem! Observar o céu, o vento e a temperatura é o que fazem os meteorologistas.',
    explicacao2: 'Se as árvores abanam, há vento; se as pessoas levam guarda-chuva, está a chover.'
  },
  // --- Elementos naturais e humanos da paisagem ---
  {
    ...SNT23, id: 'em.natureza.049', subtema: 'Elementos da paisagem',
    objetivo: 'Distinguir elementos naturais e humanos da paisagem.', nivel: 1, tipo: 'classificar',
    enunciado: 'Estes elementos da paisagem são naturais ou humanos (construídos pelas pessoas)?',
    categorias: ['Natural', 'Humano'],
    itensCat: [
      { t: 'Rio', c: 0 }, { t: 'Montanha', c: 0 }, { t: 'Mar', c: 0 }, { t: 'Rocha', c: 0 },
      { t: 'Ponte', c: 1 }, { t: 'Estrada', c: 1 }, { t: 'Escola', c: 1 }, { t: 'Casa', c: 1 }
    ],
    pista: 'Pergunta-te: foram as pessoas que o construíram?',
    explicacao: 'Excelente! Os elementos naturais existem sem a ajuda das pessoas; os humanos foram construídos por elas.',
    explicacao2: 'Ninguém construiu o mar ou a montanha, mas alguém construiu a ponte e a escola.'
  },
  {
    ...SNT23, id: 'em.natureza.050', subtema: 'Elementos da paisagem',
    objetivo: 'Identificar elementos humanos da paisagem.', nivel: 2, tipo: 'tocar',
    enunciado: 'Toca em todos os elementos humanos (construídos pelas pessoas).',
    tokens: ['farol', 'praia', 'barragem', 'lago', 'autoestrada', 'duna'], corretos: [0, 2, 4],
    pista: 'São três e foram feitos com máquinas e materiais de construção.',
    explicacao: 'Muito bem! O farol, a barragem e a autoestrada foram construídos pelas pessoas. A praia, o lago e a duna são naturais.',
    explicacao2: 'A duna foi feita pelo vento a juntar areia; o farol foi feito por pessoas para ajudar os barcos.'
  },
  {
    ...SNT23, id: 'em.natureza.051', subtema: 'Elementos da paisagem',
    objetivo: 'Identificar um elemento humano da paisagem.', nivel: 1, tipo: 'escolha',
    enunciado: 'Qual destes elementos da paisagem foi construído pelas pessoas?',
    opcoes: ['Rio', 'Monte', 'Ilha', 'Ponte'], correta: 3,
    pista: 'Serve para atravessar um rio.',
    explicacao: 'Isso! A ponte é um elemento humano. O rio, o monte e a ilha são elementos naturais.',
    explicacao2: 'As pessoas construíram pontes para passar de uma margem do rio para a outra sem se molharem.'
  },
  {
    ...SNT23, id: 'em.natureza.052', subtema: 'Elementos da paisagem',
    objetivo: 'Reconhecer um elemento natural em imagem.', nivel: 2, tipo: 'imagem',
    enunciado: 'Qual destas imagens mostra um elemento natural?',
    opcoes: ['🏭', '⛰️', '🌉'], correta: 1,
    pista: 'Procura o que já existia antes de haver pessoas.',
    explicacao: 'Muito bem! A montanha é natural. A fábrica e a ponte foram construídas pelas pessoas.',
    explicacao2: 'As montanhas formaram-se há milhões de anos; as fábricas e as pontes são muito mais recentes.'
  },
  {
    ...SNT23, id: 'em.natureza.053', subtema: 'Elementos da paisagem',
    objetivo: 'Classificar elementos naturais e humanos menos comuns.', nivel: 3, tipo: 'classificar',
    enunciado: 'Natural ou humano?',
    categorias: ['Natural', 'Humano'],
    itensCat: [
      { t: 'Cascata', c: 0 }, { t: 'Vulcão', c: 0 }, { t: 'Gruta', c: 0 },
      { t: 'Túnel', c: 1 }, { t: 'Moinho de vento', c: 1 }, { t: 'Aqueduto', c: 1 }
    ],
    pista: 'O túnel e a gruta são buracos, mas só um foi escavado pelas pessoas.',
    explicacao: 'Fantástico! A cascata, o vulcão e a gruta são naturais. O túnel, o moinho e o aqueduto foram construídos pelas pessoas.',
    explicacao2: 'O aqueduto foi feito para levar água às cidades; a gruta foi escavada pela água ao longo de muitos anos.'
  },
  {
    ...SNT23, id: 'em.natureza.054', subtema: 'Elementos da paisagem',
    objetivo: 'Reconhecer a ponte como elemento humano.', nivel: 1, tipo: 'vf',
    enunciado: 'Uma ponte é um elemento natural da paisagem.',
    verdadeiro: false,
    pista: 'Quem fez a ponte?',
    explicacao: 'Falso! A ponte foi construída pelas pessoas: é um elemento humano.',
    explicacao2: 'O rio por baixo da ponte é natural; a ponte por cima do rio é humana.'
  },
  // --- Bens comuns ---
  {
    ...SNT26N, id: 'em.natureza.055', subtema: 'Bens comuns: água, ar e solo',
    objetivo: 'Relacionar os recursos naturais com a sua utilidade.', nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada recurso natural ao que nos dá.',
    pares: [
      ['💧 Água', 'beber, lavar e regar'],
      ['🌬️ Ar', 'respirar'],
      ['🟫 Solo', 'terra onde crescem as plantas'],
      ['☀️ Sol', 'luz e calor']
    ],
    pista: 'Sem um deles não conseguias respirar.',
    explicacao: 'Muito bem! A água, o ar, o solo e o Sol são essenciais para a vida.',
    explicacao2: 'Uma planta precisa de todos: ar, água, solo onde pôr as raízes e luz do Sol.'
  },
  {
    ...SNT26N, id: 'em.natureza.056', subtema: 'Bens comuns: água, ar e solo',
    objetivo: 'Compreender o conceito de bem comum.', nivel: 2, tipo: 'escolha',
    enunciado: 'Porque dizemos que a água, o ar e o solo são bens comuns?',
    opcoes: [
      'Porque são de todos e todos precisamos deles',
      'Porque pertencem só a quem os compra',
      'Porque nunca se estragam'
    ], correta: 0,
    pista: 'Pensa em quem precisa de respirar e de beber água.',
    explicacao: 'Isso! São bens comuns porque todas as pessoas e seres vivos precisam deles. Por isso, todos os devemos proteger.',
    explicacao2: 'O ar que respiras é o mesmo que o teu vizinho respira. Se alguém o suja, todos ficam prejudicados.'
  },
  {
    ...SNT26N, id: 'em.natureza.057', subtema: 'Bens comuns: água, ar e solo',
    objetivo: 'Reconhecer o solo como recurso para as plantas e a agricultura.', nivel: 3, tipo: 'completar',
    enunciado: 'O ___ é a camada de terra onde as plantas crescem e onde se cultivam alimentos.',
    opcoes: ['ar', 'solo', 'vapor'], correta: 1,
    pista: 'É onde enterras uma semente.',
    explicacao: 'Muito bem! O solo é um bem comum: sem ele não teríamos legumes, fruta nem cereais.',
    explicacao2: 'As batatas, as cenouras e o trigo crescem no solo. Por isso o devemos manter limpo.'
  },
  {
    ...SNT26N, id: 'em.natureza.058', subtema: 'Bens comuns: água, ar e solo',
    objetivo: 'Reconhecer a importância do ar limpo.', nivel: 1, tipo: 'vf',
    enunciado: 'O ar limpo é importante para a saúde das pessoas, dos animais e das plantas.',
    verdadeiro: true,
    pista: 'Todos os seres vivos precisam de ar.',
    explicacao: 'Verdadeiro! O ar é um bem comum e precisamos de o manter limpo.',
    explicacao2: 'Num dia de passeio no campo, respiras um ar mais limpo do que numa rua cheia de carros.'
  },

  // ================= em.ambiente =================
  // --- Os três R ---
  {
    ...REV_A, id: 'em.ambiente.001', subtema: 'Os três R',
    objetivo: 'Associar cada R ao seu significado.', nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada R ao que quer dizer.',
    pares: [
      ['♻️ Reciclar', 'transformar materiais usados em coisas novas'],
      ['🔁 Reutilizar', 'usar outra vez'],
      ['⬇️ Reduzir', 'gastar e comprar menos']
    ],
    pista: '«Re-utilizar» é utilizar de novo.',
    explicacao: 'Muito bem! Reduzir, reutilizar e reciclar ajudam a fazer menos lixo.',
    explicacao2: 'Primeiro gastamos menos, depois usamos outra vez e, no fim, separamos para reciclar.'
  },
  {
    ...REV_A, id: 'em.ambiente.002', subtema: 'Os três R',
    objetivo: 'Classificar ações segundo os três R.', nivel: 2, tipo: 'classificar',
    enunciado: 'Cada ação é um exemplo de reduzir, reutilizar ou reciclar?',
    categorias: ['Reduzir', 'Reutilizar', 'Reciclar'],
    itensCat: [
      { t: 'Imprimir só o que é preciso', c: 0 },
      { t: 'Comprar fruta sem embalagem', c: 0 },
      { t: 'Guardar lápis num frasco vazio', c: 1 },
      { t: 'Dar a roupa que já não serve a outra criança', c: 1 },
      { t: 'Pôr a garrafa de plástico no ecoponto amarelo', c: 2 },
      { t: 'Pôr o jornal velho no ecoponto azul', c: 2 }
    ],
    pista: 'Reciclar é sempre com ajuda dos ecopontos.',
    explicacao: 'Excelente! Sabes distinguir os três R.',
    explicacao2: 'Reduzir: gastar menos. Reutilizar: dar nova vida ao objeto. Reciclar: a fábrica transforma o material.'
  },
  {
    ...REV_A, id: 'em.ambiente.003', subtema: 'Os três R',
    objetivo: 'Identificar um exemplo de reutilização.', nivel: 1, tipo: 'escolha',
    enunciado: 'A avó usa um frasco vazio de compota para guardar botões. Que R está a usar?',
    opcoes: ['Reciclar', 'Reutilizar', 'Reduzir'], correta: 1,
    pista: 'O frasco está a ser usado outra vez.',
    explicacao: 'Muito bem! A avó está a reutilizar o frasco: deu-lhe uma nova utilidade.',
    explicacao2: 'O frasco não foi para o lixo nem para a fábrica: ganhou um novo trabalho na caixa da costura.'
  },
  {
    ...REV_A, id: 'em.ambiente.004', subtema: 'Os três R',
    objetivo: 'Definir reciclagem.', nivel: 2, tipo: 'vf',
    enunciado: 'Reciclar é transformar materiais usados em objetos novos.',
    verdadeiro: true,
    pista: 'Pensa no que acontece às garrafas depois do ecoponto.',
    explicacao: 'Verdadeiro! Nas fábricas, o papel, o plástico, o metal e o vidro usados são transformados em coisas novas.',
    explicacao2: 'Um jornal velho pode voltar como caixa de cartão; uma garrafa de vidro pode voltar como frasco.'
  },
  {
    ...REV_A, id: 'em.ambiente.005', subtema: 'Os três R',
    objetivo: 'Identificar um exemplo de redução.', nivel: 2, tipo: 'escolha',
    enunciado: 'Qual destas ações é um exemplo de reduzir?',
    opcoes: [
      'Pôr as latas no ecoponto amarelo',
      'Fazer um vaso com uma lata vazia',
      'Comprar só aquilo de que precisamos'
    ], correta: 2,
    pista: 'Reduzir é gastar menos.',
    explicacao: 'Isso! Comprar só o necessário é reduzir: assim fazemos menos lixo desde o início.',
    explicacao2: 'O melhor lixo é aquele que nem chega a existir!'
  },
  {
    ...REV_A, id: 'em.ambiente.006', subtema: 'Os três R',
    objetivo: 'Propor uma forma criativa de reutilizar um objeto.', nivel: 2, tipo: 'escrita',
    enunciado: 'Inventa uma maneira de reutilizar uma caixa de cartão vazia ou um rolo de cartão. Escreve o que farias.',
    criterios: 'A criança propõe uma nova utilização concreta e possível para o objeto (ex.: casa de bonecas, porta-lápis, comedouro de pássaros), e não apenas «pôr no ecoponto» (isso é reciclar).',
    pista: 'Pode virar um brinquedo ou servir para arrumar coisas.',
    explicacao: 'Que boa ideia! Reutilizar é dar uma nova vida aos objetos.',
    explicacao2: 'Uma caixa de sapatos pode virar uma casa de bonecas ou uma caixa de tesouros.'
  },
  // --- Ecopontos ---
  {
    ...SNT27, id: 'em.ambiente.007', subtema: 'Ecopontos',
    objetivo: 'Associar cada ecoponto aos resíduos que recebe.', nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada ecoponto ao que lá se deve pôr.',
    pares: [
      ['🟡 Amarelo', 'embalagens de plástico e de metal'],
      ['🔵 Azul', 'papel e cartão'],
      ['🟢 Verde', 'garrafas e frascos de vidro'],
      ['🔴 Pilhão', 'pilhas']
    ],
    pista: 'O azul é o papelão; o verde é o vidrão.',
    explicacao: 'Muito bem! Separar bem o lixo ajuda a reciclar.',
    explicacao2: 'Amarelo para embalagens, azul para papel, verde para vidro e pilhão para pilhas.'
  },
  {
    ...SNT27, id: 'em.ambiente.008', subtema: 'Ecopontos',
    objetivo: 'Associar cada ecoponto ao seu nome.', nivel: 1, tipo: 'associar',
    enunciado: 'Cada ecoponto tem um nome. Liga a cor ao nome.',
    pares: [['🟡 Amarelo', 'embalão'], ['🔵 Azul', 'papelão'], ['🟢 Verde', 'vidrão']],
    pista: 'Os nomes lembram o que lá se põe.',
    explicacao: 'Excelente! Embalão para embalagens, papelão para papel e vidrão para vidro.',
    explicacao2: 'É fácil: papel → papelão; vidro → vidrão; embalagens → embalão.'
  },
  {
    ...SNT27, id: 'em.ambiente.009', subtema: 'Ecopontos',
    objetivo: 'Separar resíduos pelos ecopontos amarelo, azul e verde.', nivel: 1, tipo: 'classificar',
    enunciado: 'Em que ecoponto pões cada resíduo?',
    categorias: ['Amarelo', 'Azul', 'Verde'],
    itensCat: [
      { t: 'Garrafa de plástico', c: 0 }, { t: 'Lata de sumo', c: 0 },
      { t: 'Jornal', c: 1 }, { t: 'Caixa de cereais', c: 1 },
      { t: 'Garrafa de vidro', c: 2 }, { t: 'Frasco de compota de vidro', c: 2 }
    ],
    pista: 'Plástico e metal: amarelo. Papel e cartão: azul. Vidro: verde.',
    explicacao: 'Muito bem! Separaste tudo corretamente.',
    explicacao2: 'Pensa no material de que é feito cada objeto e escolhes logo o ecoponto.'
  },
  {
    ...SNT27, id: 'em.ambiente.010', subtema: 'Ecopontos',
    objetivo: 'Separar resíduos, incluindo embalagens de cartão para bebidas.', nivel: 2, tipo: 'classificar',
    enunciado: 'Em que ecoponto pões cada resíduo?',
    categorias: ['Amarelo', 'Azul', 'Verde'],
    itensCat: [
      { t: 'Pacote de leite', c: 0 }, { t: 'Copo de iogurte de plástico', c: 0 }, { t: 'Lata de atum', c: 0 },
      { t: 'Revista', c: 1 }, { t: 'Folha de papel usada', c: 1 },
      { t: 'Garrafa de azeite de vidro', c: 2 }, { t: 'Frasco de azeitonas de vidro', c: 2 }
    ],
    pista: 'Cuidado: o pacote de leite é uma embalagem de bebida.',
    explicacao: 'Fantástico! O pacote de leite vai para o amarelo, porque é uma embalagem de cartão para bebidas.',
    explicacao2: 'Os pacotes de leite e de sumo têm cartão, plástico e alumínio juntos. Por isso vão para o amarelo, com as outras embalagens.'
  },
  {
    ...SNT27, id: 'em.ambiente.011', subtema: 'Ecopontos',
    objetivo: 'Saber o que não vai para o vidrão.', nivel: 3, tipo: 'classificar',
    enunciado: 'Isto pode ir para o vidrão (ecoponto verde)?',
    categorias: ['Vai para o vidrão', 'Não vai para o vidrão'],
    itensCat: [
      { t: 'Garrafa de vidro', c: 0 }, { t: 'Frasco de doce de vidro', c: 0 },
      { t: 'Espelho', c: 1 }, { t: 'Louça partida', c: 1 },
      { t: 'Lâmpada', c: 1 }, { t: 'Vidro de janela', c: 1 }
    ],
    pista: 'No vidrão só entram embalagens de vidro: garrafas e frascos.',
    explicacao: 'Excelente! Só as embalagens de vidro vão para o vidrão. Espelhos, louça, lâmpadas e vidros de janela não.',
    explicacao2: 'Os espelhos e os vidros de janela são feitos de outra maneira e estragariam a reciclagem das garrafas.'
  },
  {
    ...SNT27, id: 'em.ambiente.012', subtema: 'Ecopontos',
    objetivo: 'Distinguir resíduos recicláveis de resíduos indiferenciados.', nivel: 3, tipo: 'classificar',
    enunciado: 'Para onde vai cada resíduo?',
    categorias: ['Amarelo', 'Azul', 'Indiferenciado'],
    itensCat: [
      { t: 'Pacote de sumo', c: 0 }, { t: 'Saco de plástico', c: 0 },
      { t: 'Caixa de cartão limpa', c: 1 }, { t: 'Jornal', c: 1 },
      { t: 'Guardanapo sujo', c: 2 }, { t: 'Fralda', c: 2 }, { t: 'Louça partida', c: 2 }
    ],
    pista: 'O papel sujo de comida já não se pode reciclar.',
    explicacao: 'Muito bem! Guardanapos sujos, fraldas e louça partida vão para o contentor do lixo indiferenciado.',
    explicacao2: 'O papel só vai para o azul se estiver limpo. Um guardanapo com molho já não serve para reciclar.'
  },
  {
    ...SNT27, id: 'em.ambiente.013', subtema: 'Ecopontos',
    objetivo: 'Separar resíduos por quatro destinos.', nivel: 2, tipo: 'classificar',
    enunciado: 'Ajuda a separar o lixo da festa de anos!',
    categorias: ['Amarelo', 'Azul', 'Verde', 'Pilhão'],
    itensCat: [
      { t: 'Lata de refrigerante', c: 0 }, { t: 'Garrafa de água de plástico', c: 0 },
      { t: 'Papel de embrulho', c: 1 }, { t: 'Caixa de cartão do bolo', c: 1 },
      { t: 'Garrafa de sumo de vidro', c: 2 },
      { t: 'Pilhas do carrinho telecomandado', c: 3 }
    ],
    pista: 'Olha para o material de cada coisa.',
    explicacao: 'Boa! A festa ficou arrumada e o lixo bem separado.',
    explicacao2: 'Depois da festa, um saco para cada ecoponto ajuda muito.'
  },
  {
    ...SNT27, id: 'em.ambiente.014', subtema: 'Ecopontos',
    objetivo: 'Saber onde colocar uma garrafa de plástico.', nivel: 1, tipo: 'escolha',
    enunciado: 'Onde pões uma garrafa de plástico vazia?',
    opcoes: ['Ecoponto amarelo', 'Ecoponto azul', 'Ecoponto verde'], correta: 0,
    pista: 'É uma embalagem de plástico.',
    explicacao: 'Muito bem! As embalagens de plástico vão para o ecoponto amarelo.',
    explicacao2: 'Antes de a pores no amarelo, podes espalmá-la para ocupar menos espaço.'
  },
  {
    ...SNT27, id: 'em.ambiente.015', subtema: 'Ecopontos',
    objetivo: 'Saber onde colocar as pilhas gastas.', nivel: 1, tipo: 'escolha',
    enunciado: 'As pilhas do comando da televisão gastaram-se. Onde as deves pôr?',
    opcoes: ['No lixo indiferenciado', 'No pilhão', 'No ecoponto amarelo', 'No ecoponto azul'], correta: 1,
    pista: 'O nome do contentor parece o nome das pilhas.',
    explicacao: 'Isso! As pilhas vão para o pilhão. Têm substâncias perigosas que não podem ir para o lixo comum.',
    explicacao2: 'Há pilhões nos ecopontos, nas escolas e em muitas lojas.'
  },
  {
    ...SNT27, id: 'em.ambiente.016', subtema: 'Ecopontos',
    objetivo: 'Saber onde colocar o óleo alimentar usado.', nivel: 2, tipo: 'escolha',
    enunciado: 'O pai acabou de fritar batatas. Onde deve pôr o óleo usado, depois de frio, numa garrafa fechada?',
    opcoes: ['No lava-loiça', 'No ecoponto verde', 'No oleão', 'Na sanita'], correta: 2,
    pista: 'Há um contentor só para óleo.',
    explicacao: 'Muito bem! O óleo alimentar usado vai para o oleão. Nunca se deita pelo lava-loiça nem pela sanita.',
    explicacao2: 'Junta o óleo frio numa garrafa de plástico bem fechada e, quando estiver cheia, leva-a ao oleão.'
  },
  {
    ...SNT27, id: 'em.ambiente.017', subtema: 'Ecopontos',
    objetivo: 'Corrigir a ideia de que o pacote de leite vai para o azul.', nivel: 2, tipo: 'vf',
    enunciado: 'O pacote de leite vazio vai para o ecoponto azul, porque tem cartão.',
    verdadeiro: false,
    pista: 'É uma embalagem de bebida.',
    explicacao: 'Falso! Os pacotes de leite e de sumo vão para o ecoponto amarelo, com as embalagens.',
    explicacao2: 'O pacote de leite não é só cartão: por dentro tem plástico e alumínio. Por isso vai para o amarelo.'
  },
  {
    ...SNT27, id: 'em.ambiente.018', subtema: 'Ecopontos',
    objetivo: 'Saber que os espelhos não vão para o vidrão.', nivel: 3, tipo: 'vf',
    enunciado: 'Um espelho partido pode ir para o ecoponto verde.',
    verdadeiro: false,
    pista: 'No vidrão só entram embalagens de vidro.',
    explicacao: 'Falso! Os espelhos não vão para o vidrão. No vidrão só entram garrafas e frascos de vidro.',
    explicacao2: 'O espelho é vidro, mas não é uma embalagem e é feito de maneira diferente. Pergunta a um adulto onde o pôr.'
  },
  {
    ...SNT27, id: 'em.ambiente.019', subtema: 'Ecopontos',
    objetivo: 'Saber que o papel sujo vai para o indiferenciado.', nivel: 3, tipo: 'escolha',
    enunciado: 'Onde pões um guardanapo de papel sujo de comida?',
    opcoes: ['Ecoponto azul', 'Ecoponto amarelo', 'Lixo indiferenciado'], correta: 2,
    pista: 'O papel só se recicla se estiver limpo.',
    explicacao: 'Muito bem! Os guardanapos sujos não se reciclam: vão para o lixo indiferenciado.',
    explicacao2: 'O azul é para papel limpo, como jornais e folhas. Papel com gordura ou molho estraga a reciclagem.'
  },
  {
    ...SNT27, id: 'em.ambiente.020', subtema: 'Ecopontos',
    objetivo: 'Identificar um resíduo do ecoponto verde.', nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes vai para o ecoponto verde (vidrão)?',
    opcoes: ['🍾', '📰', '🥫'], correta: 0,
    pista: 'Procura a garrafa de vidro.',
    explicacao: 'Isso! A garrafa de vidro vai para o vidrão. O jornal vai para o azul e a lata para o amarelo.',
    explicacao2: 'Verde para o vidro: garrafas e frascos.'
  },
  {
    ...SNT27, id: 'em.ambiente.021', subtema: 'Ecopontos',
    objetivo: 'Identificar o resíduo que vai para o pilhão.', nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes vai para o pilhão?',
    opcoes: ['📦', '🥛', '🔋'], correta: 2,
    pista: 'Dá energia aos brinquedos.',
    explicacao: 'Muito bem! As pilhas vão para o pilhão.',
    explicacao2: 'Nunca deites pilhas no lixo comum: levam-se ao pilhão.'
  },
  {
    ...SNT27, id: 'em.ambiente.022', subtema: 'Ecopontos',
    objetivo: 'Identificar o resíduo que vai para o ecoponto azul.', nivel: 2, tipo: 'imagem',
    enunciado: 'Qual destes vai para o ecoponto azul (papelão)?',
    opcoes: ['🧃', '📦', '🍾'], correta: 1,
    pista: 'Cuidado com o pacote de sumo: é uma embalagem de bebida!',
    explicacao: 'Boa! A caixa de cartão vai para o azul. O pacote de sumo vai para o amarelo e a garrafa de vidro para o verde.',
    explicacao2: 'Caixas de cartão limpas: azul. Pacotes de sumo e de leite: amarelo.'
  },
  {
    ...SNT27, id: 'em.ambiente.023', subtema: 'Ecopontos',
    objetivo: 'Identificar resíduos do ecoponto amarelo.', nivel: 2, tipo: 'tocar',
    enunciado: 'Toca em tudo o que vai para o ecoponto amarelo.',
    tokens: ['lata de refrigerante', 'jornal', 'pacote de sumo', 'garrafa de vidro', 'embalagem de iogurte', 'caixa de cartão'],
    corretos: [0, 2, 4],
    pista: 'São três embalagens: uma de metal, uma de bebida e uma de plástico.',
    explicacao: 'Excelente! A lata, o pacote de sumo e a embalagem de iogurte vão para o amarelo.',
    explicacao2: 'O jornal e a caixa vão para o azul; a garrafa de vidro vai para o verde.'
  },
  {
    ...SNT27, id: 'em.ambiente.024', subtema: 'Ecopontos',
    objetivo: 'Identificar objetos de vidro que não vão para o vidrão.', nivel: 3, tipo: 'tocar',
    enunciado: 'Toca em tudo o que NÃO vai para o vidrão.',
    tokens: ['garrafa de vidro', 'prato partido', 'espelho', 'frasco de compota', 'lâmpada'],
    corretos: [1, 2, 4],
    pista: 'No vidrão só entram garrafas e frascos.',
    explicacao: 'Muito bem! O prato partido, o espelho e a lâmpada não vão para o vidrão.',
    explicacao2: 'A louça e os espelhos parecem vidro, mas estragam a reciclagem das garrafas.'
  },
  {
    ...SNT27, id: 'em.ambiente.025', subtema: 'Ecopontos',
    objetivo: 'Saber que o papel e o cartão vão para o ecoponto azul.', nivel: 1, tipo: 'completar',
    enunciado: 'O papel e o cartão limpos vão para o ecoponto ___.',
    opcoes: ['amarelo', 'azul', 'verde'], correta: 1,
    pista: 'Chama-se papelão.',
    explicacao: 'Muito bem! O papel e o cartão limpos vão para o ecoponto azul.',
    explicacao2: 'Folhas de desenho, jornais, revistas e caixas de cartão: tudo para o azul.'
  },
  {
    ...SNT27, id: 'em.ambiente.026', subtema: 'Ecopontos',
    objetivo: 'Conhecer o contentor dos biorresíduos.', nivel: 2, tipo: 'completar',
    enunciado: 'Em muitos municípios, os restos de comida e as cascas de fruta vão para o contentor ___ dos biorresíduos.',
    opcoes: ['azul', 'castanho', 'verde'], correta: 1,
    pista: 'Tem a cor da terra.',
    explicacao: 'Isso! O contentor castanho recebe os biorresíduos, que podem ser transformados em adubo.',
    explicacao2: 'As cascas de banana e os restos de sopa podem voltar à terra como adubo para as plantas.'
  },
  {
    ...SNT27, id: 'em.ambiente.027', subtema: 'Ecopontos',
    objetivo: 'Associar resíduos especiais ao seu destino.', nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada resíduo ao sítio onde deve ir.',
    pares: [
      ['🍌 Casca de banana', 'contentor castanho (biorresíduos)'],
      ['🛢️ Óleo de fritar usado', 'oleão'],
      ['🔋 Pilha gasta', 'pilhão'],
      ['Fralda usada', 'lixo indiferenciado']
    ],
    pista: 'A fralda usada não se recicla.',
    explicacao: 'Fantástico! Cada resíduo tem o seu lugar.',
    explicacao2: 'Restos de comida: castanho. Óleo: oleão. Pilhas: pilhão. O que não se recicla: indiferenciado.'
  },
  {
    ...SNT27, id: 'em.ambiente.028', subtema: 'Ecopontos',
    objetivo: 'Ordenar o percurso de uma embalagem até à reciclagem.', nivel: 3, tipo: 'ordenar',
    enunciado: 'Ordena a viagem de uma garrafa de plástico até ser reciclada.',
    itens: [
      'Bebo a água e a garrafa fica vazia',
      'Ponho a garrafa no ecoponto amarelo',
      'Um camião recolhe as embalagens',
      'Numa fábrica, o plástico é separado e transformado',
      'Com o plástico reciclado fazem-se objetos novos'
    ],
    pista: 'Começa em tua casa e acaba na fábrica.',
    explicacao: 'Excelente! Quando separas o lixo, começas a viagem da reciclagem.',
    explicacao2: 'Sem o teu gesto de pôr a garrafa no amarelo, ela nunca chegaria à fábrica.'
  },
  {
    ...SNT27, id: 'em.ambiente.029', subtema: 'Ecopontos',
    objetivo: 'Ordenar a separação de embalagens em casa.', nivel: 1, tipo: 'ordenar',
    enunciado: 'Ordena o que fazes com uma embalagem de iogurte vazia.',
    itens: [
      'Acabo de comer o iogurte',
      'Ponho a embalagem no saco das embalagens, em casa',
      'Levo o saco ao ecoponto amarelo'
    ],
    pista: 'Primeiro o saco em casa, depois o ecoponto na rua.',
    explicacao: 'Muito bem! Separar em casa torna fácil a ida ao ecoponto.',
    explicacao2: 'Muitas famílias têm em casa um saco para cada ecoponto.'
  },
  {
    ...SNT27, id: 'em.ambiente.030', subtema: 'Ecopontos',
    objetivo: 'Agir corretamente quando não há ecoponto por perto.', nivel: 2, tipo: 'situacao',
    enunciado: 'No passeio da escola, acabaste o pacote de sumo e não há nenhum ecoponto por perto. O que deves fazer?',
    opcoes: [
      'Deixá-lo no banco do jardim',
      'Guardá-lo na mochila e pô-lo depois no ecoponto amarelo',
      'Pô-lo mais tarde no ecoponto azul'
    ], correta: 1,
    pista: 'O pacote de sumo é uma embalagem.',
    explicacao: 'Muito bem! Guardas o pacote e pões no ecoponto amarelo quando encontrares um.',
    explicacao2: 'O lixo nunca fica no chão. Se não há ecoponto, a mochila guarda-o por um bocadinho.'
  },
  // --- Poupança de água ---
  {
    ...SNT26A, id: 'em.ambiente.031', subtema: 'Poupança de água',
    objetivo: 'Poupar água na higiene diária.', nivel: 1, tipo: 'situacao',
    enunciado: 'Estás a lavar os dentes. O que fazes à torneira enquanto escovas?',
    visual: { kind: 'emoji', text: '🪥🚰' },
    opcoes: ['Deixo-a aberta', 'Fecho-a e só a abro para bochechar', 'Abro-a ainda mais'], correta: 1,
    pista: 'A água a correr sem a usares vai pelo cano abaixo.',
    explicacao: 'Muito bem! Fechar a torneira enquanto escovas os dentes poupa muitos litros de água.',
    explicacao2: 'Um copo de água chega para bochechar. O resto da água pode ficar na torneira.'
  },
  {
    ...SNT26A, id: 'em.ambiente.032', subtema: 'Poupança de água',
    objetivo: 'Comparar o consumo de água do duche e do banho de imersão.', nivel: 2, tipo: 'escolha',
    enunciado: 'O que gasta normalmente menos água?',
    opcoes: ['Um banho de banheira cheia', 'Um duche rápido'], correta: 1,
    pista: 'Imagina a quantidade de água para encher uma banheira.',
    explicacao: 'Certo! Um duche rápido costuma gastar muito menos água do que encher a banheira.',
    explicacao2: 'Encher a banheira é como encher muitos baldes de água. Num duche rápido usas bem menos.'
  },
  {
    ...SNT26A, id: 'em.ambiente.033', subtema: 'Poupança de água',
    objetivo: 'Distinguir comportamentos que poupam e que desperdiçam água.', nivel: 1, tipo: 'classificar',
    enunciado: 'Estes comportamentos poupam ou desperdiçam água?',
    categorias: ['Poupa água', 'Desperdiça água'],
    itensCat: [
      { t: 'Fechar a torneira ao ensaboar as mãos', c: 0 },
      { t: 'Regar as plantas ao fim do dia', c: 0 },
      { t: 'Aproveitar a água da chuva para regar', c: 0 },
      { t: 'Deixar uma torneira a pingar', c: 1 },
      { t: 'Lavar o carro com a mangueira sempre aberta', c: 1 },
      { t: 'Deixar a água a correr enquanto se lava a loiça', c: 1 }
    ],
    pista: 'Desperdiçar é deixar a água correr sem a usar.',
    explicacao: 'Muito bem! A água é um bem precioso e todos podemos poupá-la.',
    explicacao2: 'Cada gota conta: uma torneira a pingar o dia inteiro enche muitos copos.'
  },
  {
    ...SNT26A, id: 'em.ambiente.034', subtema: 'Poupança de água',
    objetivo: 'Reconhecer o desperdício de uma torneira a pingar.', nivel: 1, tipo: 'vf',
    enunciado: 'Uma torneira a pingar desperdiça água.',
    verdadeiro: true,
    pista: 'Pinga a pinga, enche-se um balde.',
    explicacao: 'Verdadeiro! Por isso, as torneiras a pingar devem ser arranjadas.',
    explicacao2: 'Se puseres um copo debaixo de uma torneira a pingar, em pouco tempo fica cheio.'
  },
  {
    ...SNT26A, id: 'em.ambiente.035', subtema: 'Poupança de água',
    objetivo: 'Relacionar a rega ao fim do dia com a menor evaporação.', nivel: 3, tipo: 'completar',
    enunciado: 'É melhor regar as plantas ao fim do dia porque, com menos calor, a água ___ menos.',
    opcoes: ['congela', 'evapora', 'condensa'], correta: 1,
    pista: 'Com o calor do Sol, a água passa para o ar.',
    explicacao: 'Excelente! Ao fim do dia há menos calor, por isso evapora menos água e as plantas aproveitam mais.',
    explicacao2: 'Se regares ao meio-dia num dia de calor, uma parte da água vai logo para o ar sem chegar às raízes.'
  },
  // --- Poupança de energia ---
  {
    ...SNT27, id: 'em.ambiente.036', subtema: 'Poupança de energia',
    objetivo: 'Apagar a luz numa divisão vazia.', nivel: 1, tipo: 'situacao',
    enunciado: 'Saíste do teu quarto para ir lanchar e a luz ficou acesa. O que deves fazer?',
    opcoes: ['Voltar e apagar a luz', 'Deixar a luz acesa para quando voltar', 'Acender também a luz do corredor'], correta: 0,
    pista: 'Ninguém está no quarto.',
    explicacao: 'Muito bem! Apagar a luz quando saímos poupa energia.',
    explicacao2: 'Uma luz acesa num quarto vazio está a gastar energia sem ajudar ninguém.'
  },
  {
    ...SNT27, id: 'em.ambiente.037', subtema: 'Poupança de energia',
    objetivo: 'Distinguir comportamentos que poupam e que gastam energia sem necessidade.', nivel: 2, tipo: 'classificar',
    enunciado: 'Estes comportamentos poupam energia ou gastam energia sem necessidade?',
    categorias: ['Poupa energia', 'Gasta sem necessidade'],
    itensCat: [
      { t: 'Apagar a luz ao sair', c: 0 },
      { t: 'Abrir as cortinas para entrar a luz do Sol', c: 0 },
      { t: 'Ir a pé para a escola, quando fica perto', c: 0 },
      { t: 'Televisão ligada sem ninguém a ver', c: 1 },
      { t: 'Porta do frigorífico aberta muito tempo', c: 1 },
      { t: 'Luzes acesas em salas vazias', c: 1 }
    ],
    pista: 'Gastar sem necessidade é usar energia que não está a servir para nada.',
    explicacao: 'Muito bem! Pequenos gestos poupam energia todos os dias.',
    explicacao2: 'Em casa, cada luz apagada e cada aparelho desligado ajudam o planeta.'
  },
  {
    ...SNT27, id: 'em.ambiente.038', subtema: 'Poupança de energia',
    objetivo: 'Aproveitar a luz natural.', nivel: 1, tipo: 'escolha',
    enunciado: 'Durante o dia, qual é a melhor forma de ter luz na sala sem gastar eletricidade?',
    opcoes: ['Acender todas as lâmpadas', 'Fechar os estores', 'Abrir os estores e as cortinas'], correta: 2,
    pista: 'O Sol dá luz de graça.',
    explicacao: 'Isso! A luz do Sol é natural e não gasta eletricidade.',
    explicacao2: 'De dia, a janela é a melhor lâmpada da casa.'
  },
  {
    ...SNT27, id: 'em.ambiente.039', subtema: 'Poupança de energia',
    objetivo: 'Saber que os aparelhos em modo de espera gastam energia.', nivel: 3, tipo: 'vf',
    enunciado: 'Os aparelhos em modo de espera, com a luzinha acesa, continuam a gastar energia.',
    verdadeiro: true,
    pista: 'Se a luzinha está acesa, há eletricidade a passar.',
    explicacao: 'Verdadeiro! Mesmo «a dormir», os aparelhos gastam um pouco de energia. É melhor desligá-los de todo.',
    explicacao2: 'A luzinha vermelha da televisão diz-te que ela continua a gastar um bocadinho de eletricidade.'
  },
  {
    ...SNT27, id: 'em.ambiente.040', subtema: 'Poupança de energia',
    objetivo: 'Identificar gestos que poupam energia.', nivel: 2, tipo: 'tocar',
    enunciado: 'Toca em todos os gestos que poupam energia.',
    tokens: [
      'Apagar a luz ao sair',
      'Deixar o computador ligado toda a noite',
      'Fechar bem a porta do frigorífico',
      'Ir de bicicleta em vez de carro, em trajetos curtos',
      'Acender todas as luzes da casa'
    ],
    corretos: [0, 2, 3],
    pista: 'São três.',
    explicacao: 'Excelente! Apagar luzes, fechar o frigorífico e andar de bicicleta poupam energia.',
    explicacao2: 'A bicicleta não gasta combustível e ainda faz bem à saúde!'
  },
  // --- Poluição ---
  {
    ...ENR_A, id: 'em.ambiente.041', subtema: 'Poluição',
    objetivo: 'Compreender o conceito de poluição.', nivel: 2, tipo: 'escolha',
    enunciado: 'O que é a poluição?',
    opcoes: [
      'Sujidade ou substâncias que estragam o ar, a água ou o solo e fazem mal aos seres vivos',
      'A chuva forte que cai no inverno',
      'O vento que levanta as folhas'
    ], correta: 0,
    pista: 'Faz mal às pessoas, aos animais e às plantas.',
    explicacao: 'Muito bem! A poluição suja o ar, a água e o solo e prejudica todos os seres vivos.',
    explicacao2: 'Um rio cheio de lixo ou um céu cinzento de fumo são exemplos de poluição.'
  },
  {
    ...ENR_A, id: 'em.ambiente.042', subtema: 'Poluição',
    objetivo: 'Associar causas aos tipos de poluição.', nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada causa ao tipo de poluição.',
    pares: [
      ['🚗 Fumo dos escapes dos carros', 'poluição do ar'],
      ['🏞️ Lixo deitado ao rio', 'poluição da água'],
      ['🗑️ Lixo abandonado no campo', 'poluição do solo']
    ],
    pista: 'O fumo sobe para o ar.',
    explicacao: 'Excelente! A poluição pode afetar o ar, a água e o solo.',
    explicacao2: 'O que deitamos no ar, na água ou na terra pode ficar lá muito tempo e fazer mal.'
  },
  {
    ...ENR_A, id: 'em.ambiente.043', subtema: 'Poluição',
    objetivo: 'Classificar fontes de poluição do ar, da água e do solo.', nivel: 3, tipo: 'classificar',
    enunciado: 'O que é que cada ação polui mais?',
    categorias: ['Ar', 'Água', 'Solo'],
    itensCat: [
      { t: 'Fumo das chaminés das fábricas', c: 0 },
      { t: 'Fumo dos carros', c: 0 },
      { t: 'Óleo deitado pelo lava-loiça', c: 1 },
      { t: 'Garrafas de plástico deitadas ao mar', c: 1 },
      { t: 'Pilhas deitadas na terra', c: 2 },
      { t: 'Lixo abandonado na mata', c: 2 }
    ],
    pista: 'Pensa onde vai parar cada coisa.',
    explicacao: 'Muito bem! O fumo polui o ar, o óleo e o plástico no mar poluem a água e o lixo no chão polui o solo.',
    explicacao2: 'A poluição vai parar ao sítio onde a deixamos: no céu, na água ou na terra.'
  },
  {
    ...SNT27, id: 'em.ambiente.044', subtema: 'Poluição',
    objetivo: 'Reconhecer o perigo das pilhas abandonadas para o solo e a água.', nivel: 3, tipo: 'vf',
    enunciado: 'Uma pilha deitada no chão pode contaminar o solo e a água.',
    verdadeiro: true,
    pista: 'As pilhas têm substâncias perigosas lá dentro.',
    explicacao: 'Verdadeiro! Com o tempo, as substâncias das pilhas podem passar para a terra e para a água. Por isso vão para o pilhão.',
    explicacao2: 'A chuva pode levar o que sai da pilha para os rios e para debaixo da terra.'
  },
  {
    ...SNT27, id: 'em.ambiente.045', subtema: 'Poluição',
    objetivo: 'Explicar por que não se deita óleo pelo lava-loiça.', nivel: 3, tipo: 'escolha',
    enunciado: 'Porque não se deve deitar óleo de cozinha pelo lava-loiça?',
    opcoes: [
      'Porque faz espuma',
      'Porque entope os canos e polui a água',
      'Porque o óleo evapora logo'
    ], correta: 1,
    pista: 'Pensa para onde vai a água do lava-loiça.',
    explicacao: 'Muito bem! O óleo entope os canos e polui os rios e o mar. Deve ir para o oleão.',
    explicacao2: 'Um pouco de óleo faz uma mancha enorme na água e dificulta a vida dos peixes.'
  },
  // --- Biodiversidade ---
  {
    ...N19, id: 'em.ambiente.046', subtema: 'Biodiversidade',
    objetivo: 'Respeitar os animais e os seus abrigos.', nivel: 2, tipo: 'situacao',
    enunciado: 'Num passeio pelo campo, encontras um ninho com ovos. O que deves fazer?',
    visual: { kind: 'emoji', text: '🪺' },
    opcoes: ['Levar os ovos para casa', 'Observar de longe, sem tocar', 'Mudar o ninho para outra árvore'], correta: 1,
    pista: 'Os pais dos passarinhos podem estar perto.',
    explicacao: 'Muito bem! Devemos observar sem tocar, para os pais voltarem e os ovos se desenvolverem.',
    explicacao2: 'O ninho é a casa daquela família de pássaros. Não mexemos na casa dos outros!'
  },
  {
    ...N19, id: 'em.ambiente.047', subtema: 'Biodiversidade',
    objetivo: 'Reconhecer o plástico como ameaça para os animais marinhos.', nivel: 2, tipo: 'escolha',
    enunciado: 'O que ameaça a vida das tartarugas e dos peixes no mar?',
    visual: { kind: 'emoji', text: '🐢🌊' },
    opcoes: ['As ondas', 'O lixo de plástico', 'A areia da praia', 'As algas'], correta: 1,
    pista: 'Não devia estar no mar.',
    explicacao: 'Certo! As tartarugas podem confundir os sacos de plástico com alforrecas e comê-los. Isso faz-lhes muito mal.',
    explicacao2: 'Quando apanhas o teu lixo na praia, estás a proteger os animais do mar.'
  },
  {
    ...N19, id: 'em.ambiente.048', subtema: 'Biodiversidade',
    objetivo: 'Relacionar os incêndios com a perda de biodiversidade.', nivel: 2, tipo: 'vf',
    enunciado: 'Os incêndios florestais destroem o lugar onde vivem muitos animais e plantas.',
    verdadeiro: true,
    pista: 'A floresta é a casa de muitos seres vivos.',
    explicacao: 'Verdadeiro! Os incêndios destroem árvores e plantas e obrigam os animais a fugir. Por isso nunca se brinca com o fogo.',
    explicacao2: 'Uma floresta queimada demora muitos anos a voltar a crescer.'
  },
  {
    ...N19, id: 'em.ambiente.049', subtema: 'Biodiversidade',
    objetivo: 'Distinguir atitudes que protegem e que prejudicam a natureza.', nivel: 2, tipo: 'classificar',
    enunciado: 'Estas atitudes protegem ou prejudicam a natureza?',
    categorias: ['Protege', 'Prejudica'],
    itensCat: [
      { t: 'Seguir pelos trilhos marcados', c: 0 },
      { t: 'Observar os animais sem os assustar', c: 0 },
      { t: 'Plantar árvores com a ajuda de adultos', c: 0 },
      { t: 'Deixar lixo na praia', c: 1 },
      { t: 'Arrancar plantas num parque natural', c: 1 },
      { t: 'Fazer fogueiras na floresta no verão', c: 1 }
    ],
    pista: 'Proteger é deixar a natureza como a encontrámos, ou melhor.',
    explicacao: 'Excelente! Atitudes responsáveis protegem as plantas e os animais.',
    explicacao2: 'Na natureza, somos visitantes: não deixamos lixo, não arrancamos nada e não fazemos fogo.'
  },
  {
    ...ENR_A, id: 'em.ambiente.050', subtema: 'Espaços naturais',
    objetivo: 'Conhecer o único parque nacional de Portugal.', nivel: 3, tipo: 'completar',
    enunciado: 'O Parque Nacional da ___ é o único parque nacional de Portugal.',
    opcoes: ['Serra da Estrela', 'Peneda-Gerês', 'Arrábida'], correta: 1,
    pista: 'Fica no norte de Portugal, junto a Espanha.',
    explicacao: 'Muito bem! O Parque Nacional da Peneda-Gerês protege muitas plantas e animais, como o lobo e o garrano.',
    explicacao2: 'A serra da Estrela e a Arrábida também são áreas protegidas, mas são parques naturais.'
  },
  // --- Problemas ambientais locais ---
  {
    ...SNT27, id: 'em.ambiente.051', subtema: 'Problemas ambientais locais',
    objetivo: 'Ordenar as etapas de um projeto para resolver um problema ambiental.', nivel: 3, tipo: 'ordenar',
    enunciado: 'A turma quer resolver o problema do lixo no recreio. Ordena as etapas.',
    itens: [
      'Observar o recreio e ver onde há lixo',
      'Conversar na turma e pensar em soluções',
      'Pedir à escola caixotes e ecopontos para o recreio',
      'Verificar, umas semanas depois, se o recreio está mais limpo'
    ],
    pista: 'Primeiro conhece-se o problema, depois procura-se a solução.',
    explicacao: 'Fantástico! Observar, pensar, agir e verificar: é assim que se resolve um problema.',
    explicacao2: 'Os cientistas também fazem assim: veem o problema, têm uma ideia, experimentam e confirmam.'
  },
  {
    ...SNT27, id: 'em.ambiente.052', subtema: 'Problemas ambientais locais',
    objetivo: 'Ordenar as etapas da compostagem.', nivel: 2, tipo: 'ordenar',
    enunciado: 'A escola tem um compostor na horta. Ordena as etapas.',
    itens: [
      'Pôr as cascas de fruta e os restos de legumes no compostor',
      'Esperar várias semanas, mexendo de vez em quando',
      'Os restos transformam-se em composto',
      'Usar o composto para adubar a horta'
    ],
    pista: 'No fim, a terra fica mais rica.',
    explicacao: 'Muito bem! A compostagem transforma restos de comida em adubo natural.',
    explicacao2: 'É como se a natureza reciclasse os restos de comida e os devolvesse à terra.'
  },
  {
    ...SNT27, id: 'em.ambiente.053', subtema: 'Problemas ambientais locais',
    objetivo: 'Escolher uma proposta segura e adequada para um problema ambiental local.', nivel: 3, tipo: 'situacao',
    enunciado: 'Perto da escola há um ribeiro com sacos de plástico e garrafas na água. Qual é a melhor proposta da turma?',
    opcoes: [
      'Ir sozinhos, depois das aulas, tirar o lixo da água',
      'Não fazer nada, porque o lixo não é nosso',
      'Fazer cartazes e escrever à junta de freguesia a pedir uma limpeza, com a ajuda de adultos'
    ], correta: 2,
    pista: 'A proposta deve ser útil e segura.',
    explicacao: 'Excelente! Avisar quem pode ajudar e organizar uma limpeza com adultos é responsável e seguro.',
    explicacao2: 'Junto à água há perigos, por isso as crianças nunca vão sozinhas. Os adultos e a junta de freguesia podem ajudar.'
  },
  {
    ...SNT27, id: 'em.ambiente.054', subtema: 'Problemas ambientais locais',
    objetivo: 'Agir perante o lixo deitado no chão.', nivel: 1, tipo: 'situacao',
    enunciado: 'No parque, um amigo deita o papel de um rebuçado para o chão. O que podes fazer?',
    opcoes: [
      'Pedir-lhe, com simpatia, que o apanhe e o ponha no caixote',
      'Deitar também o teu papel para o chão',
      'Zangar-te e empurrá-lo'
    ], correta: 0,
    pista: 'Podes ajudar sem brigar.',
    explicacao: 'Muito bem! Com simpatia, ajudas o teu amigo a cuidar do parque, que é de todos.',
    explicacao2: 'Se cada um apanhar o seu lixo, o parque fica limpo para todos brincarem.'
  },
  {
    ...SNT27, id: 'em.ambiente.055', subtema: 'Problemas ambientais locais',
    objetivo: 'Propor uma solução para o fumo dos carros à porta da escola.', nivel: 3, tipo: 'situacao',
    enunciado: 'De manhã, à porta da escola, há muitos carros parados com o motor ligado e o ar fica com fumo. Que proposta ajuda a resolver o problema?',
    opcoes: [
      'Vir a pé ou de bicicleta, quando a casa fica perto da escola',
      'Pedir a todas as famílias que venham de carro',
      'Fechar as janelas da sala e não fazer mais nada'
    ], correta: 0,
    pista: 'Menos carros, menos fumo.',
    explicacao: 'Muito bem! Vir a pé ou de bicicleta, quando é perto, diminui o fumo e faz bem à saúde.',
    explicacao2: 'Se metade das famílias que vivem perto viesse a pé, haveria muito menos fumo à porta da escola.'
  },
  {
    ...SNT27, id: 'em.ambiente.056', subtema: 'Problemas ambientais locais',
    objetivo: 'Associar problemas ambientais locais a propostas de solução.', nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada problema a uma boa proposta.',
    pares: [
      ['Torneira da escola a pingar', 'pedir a um adulto que a mande arranjar'],
      ['Luzes acesas em salas vazias', 'pôr avisos para apagar as luzes'],
      ['Lixo no chão do recreio', 'pôr mais caixotes e ecopontos'],
      ['Muitos carros à porta da escola', 'vir a pé, quando é perto']
    ],
    pista: 'Cada proposta resolve um problema diferente: água, energia, resíduos e ar.',
    explicacao: 'Excelente! Para cada problema há uma proposta que todos podemos pôr em prática.',
    explicacao2: 'Água, energia, lixo e ar: em todos podemos ajudar com pequenas ações.'
  },
  {
    ...SNT27, id: 'em.ambiente.057', subtema: 'Problemas ambientais locais',
    objetivo: 'Identificar um problema ambiental local e propor uma solução.', nivel: 3, tipo: 'escrita',
    enunciado: 'Pensa num problema ambiental perto da tua casa ou da tua escola (lixo, água, energia, ar…). Escreve qual é o problema e o que se pode fazer para o resolver.',
    criterios: 'A criança identifica um problema ambiental concreto do seu meio (água, energia, resíduos, ar ou solo) e propõe pelo menos uma solução realista e segura, adequada à sua idade ou com ajuda de adultos/entidades (ex.: junta de freguesia).',
    pista: 'Olha à tua volta no caminho para a escola.',
    explicacao: 'Muito bem! Reparar nos problemas e propor soluções é ser um cidadão ativo.',
    explicacao2: 'Mesmo uma ideia pequena, como pôr um ecoponto no recreio, pode fazer uma grande diferença.'
  }
];
