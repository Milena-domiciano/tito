// Histórias originais para leitura e interpretação (2.º ano, português europeu).
// Nível 1: 50–80 palavras · Nível 2: 80–130 palavras · Nível 3: 120–180 palavras.

export const TEXTOS = [
  // ───────────────────────── NÍVEL 1 ─────────────────────────
  {
    id: 't01',
    titulo: 'O caracol apressado',
    nivel: 1,
    emoji: '🐌',
    paragrafos: [
      'O Caracol Zeca queria ir à festa da Formiga Rita. A festa era no outro lado do jardim.',
      'O Zeca saiu de casa de manhã. Andou devagar, muito devagar. Parou para cheirar uma flor e para beber uma gota de orvalho.',
      'Quando chegou, já era de noite. A Formiga Rita sorriu e disse: — Ainda bem que vieste! Guardei-te uma folha de alface.'
    ],
    personagens: ['Caracol Zeca', 'Formiga Rita'],
    naoPersonagens: ['Coelho', 'Joaninha', 'Sapo'],
    sequencia: [
      'O Zeca saiu de casa de manhã.',
      'Parou para cheirar uma flor.',
      'Chegou à festa já de noite.',
      'A Rita deu-lhe uma folha de alface.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Onde era a festa da Formiga Rita?',
        opcoes: ['No outro lado do jardim', 'Na praia', 'Na escola'],
        correta: 0,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Muito bem! O texto diz: «A festa era no outro lado do jardim.»',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Quando é que o Zeca chegou à festa?',
        opcoes: ['De manhã', 'Ao meio-dia', 'De noite'],
        correta: 2,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'Isso mesmo! O texto diz: «Quando chegou, já era de noite.»',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Como se sentiu a Formiga Rita quando o Zeca chegou?',
        opcoes: ['Zangada', 'Contente', 'Com medo'],
        correta: 1,
        pista: 'Vê o que a Rita fez e disse no último parágrafo.',
        explicacao: 'A Rita ficou contente: ela «sorriu» e disse «Ainda bem que vieste!».',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'O Zeca parou para cheirar uma flor.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! O texto diz: «Parou para cheirar uma flor.»'
      },
      {
        tipo: 'vf',
        afirmacao: 'A Rita guardou um bolo de chocolate para o Zeca.',
        verdadeiro: false,
        pista: 'Relê a última frase da história.',
        explicacao: 'É falso. A Rita guardou-lhe «uma folha de alface».'
      }
    ]
  },
  {
    id: 't02',
    titulo: 'O guarda-chuva amarelo',
    nivel: 1,
    emoji: '☔',
    paragrafos: [
      'Estava a chover muito. A Leonor queria ir à pastelaria com a avó Graça.',
      'A avó abriu um guarda-chuva amarelo, enorme. Cabiam lá debaixo as duas e ainda o cão Bolinhas!',
      'Pelo caminho, saltaram em três poças de água. Na pastelaria, comeram um pastel de nata quentinho. O Bolinhas ganhou um biscoito.',
      '— Afinal, a chuva também é divertida! — disse a Leonor.'
    ],
    personagens: ['Leonor', 'avó Graça', 'cão Bolinhas'],
    naoPersonagens: ['Pai', 'Gato Tareco', 'Professora'],
    sequencia: [
      'A avó abriu o guarda-chuva amarelo.',
      'Saltaram em três poças de água.',
      'Comeram um pastel de nata.',
      'A Leonor achou a chuva divertida.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'De que cor era o guarda-chuva da avó?',
        opcoes: ['Azul', 'Vermelho', 'Amarelo'],
        correta: 2,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Boa! A avó abriu «um guarda-chuva amarelo, enorme».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Em quantas poças de água saltaram?',
        opcoes: ['Três', 'Duas', 'Cinco'],
        correta: 0,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'Certo! O texto diz: «saltaram em três poças de água».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Como se sentiu a Leonor no passeio à chuva?',
        opcoes: ['Triste e aborrecida', 'Contente e divertida', 'Cheia de medo'],
        correta: 1,
        pista: 'Lê o que a Leonor diz no fim da história.',
        explicacao: 'A Leonor gostou muito: no fim diz «a chuva também é divertida!».',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'O Bolinhas ganhou um biscoito.',
        verdadeiro: true,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É verdade! O texto diz: «O Bolinhas ganhou um biscoito.»'
      },
      {
        tipo: 'vf',
        afirmacao: 'A Leonor foi à pastelaria com o pai.',
        verdadeiro: false,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'É falso. A Leonor foi à pastelaria «com a avó Graça».'
      }
    ]
  },
  {
    id: 't03',
    titulo: 'A bicicleta azul',
    nivel: 1,
    emoji: '🚲',
    paragrafos: [
      'O Tiago fez sete anos. O avô Manuel deu-lhe uma bicicleta azul com uma campainha.',
      'No início, o Tiago caía muito. O avô segurava o selim e dizia: — Olha em frente!',
      'Um dia, o avô largou o selim sem o Tiago saber. O Tiago pedalou sozinho até ao fim da rua. Trrim, trrim! Tocou a campainha de alegria.'
    ],
    personagens: ['Tiago', 'avô Manuel'],
    naoPersonagens: ['Irmã', 'Polícia', 'Cão'],
    sequencia: [
      'O avô deu-lhe uma bicicleta azul.',
      'No início, o Tiago caía muito.',
      'O avô largou o selim.',
      'O Tiago tocou a campainha.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'De que cor era a bicicleta?',
        opcoes: ['Verde', 'Azul', 'Vermelha'],
        correta: 1,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Muito bem! O avô deu-lhe «uma bicicleta azul».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Tiago tocou a campainha no fim?',
        opcoes: [
          'Porque estava contente por andar sozinho',
          'Porque tinha caído',
          'Porque queria chamar um amigo'
        ],
        correta: 0,
        pista: 'Relê o último parágrafo.',
        explicacao: 'O Tiago conseguiu pedalar sozinho e ficou feliz: «Tocou a campainha de alegria.»',
        inferencia: true
      },
      {
        tipo: 'escolha',
        pergunta: 'Quantos anos fez o Tiago?',
        opcoes: ['Seis', 'Oito', 'Sete'],
        correta: 2,
        pista: 'Relê a primeira frase.',
        explicacao: 'Isso! O texto diz: «O Tiago fez sete anos.»',
        inferencia: false
      },
      {
        tipo: 'vf',
        afirmacao: 'No início, o avô segurava o selim.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! O texto diz: «O avô segurava o selim».'
      },
      {
        tipo: 'vf',
        afirmacao: 'O Tiago pedalou sozinho até à escola.',
        verdadeiro: false,
        pista: 'Relê o último parágrafo.',
        explicacao: 'É falso. O Tiago pedalou sozinho «até ao fim da rua».'
      }
    ]
  },
  {
    id: 't04',
    titulo: 'O lanche partilhado',
    nivel: 1,
    emoji: '🍎',
    paragrafos: [
      'No recreio, a Inês abriu a lancheira. Tinha uma maçã, pão com queijo e um sumo de laranja.',
      'O Rui estava sentado no banco, muito calado. Tinha-se esquecido do lanche em casa.',
      'A Inês partiu o pão ao meio e deu-lhe metade. — Obrigado! — disse o Rui. Depois, os dois foram jogar à apanhada.'
    ],
    personagens: ['Inês', 'Rui'],
    naoPersonagens: ['Professora', 'Gato', 'Avó'],
    sequencia: [
      'A Inês abriu a lancheira.',
      'O Rui estava calado no banco.',
      'A Inês deu metade do pão.',
      'Foram jogar à apanhada.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'O que tinha a Inês para beber?',
        opcoes: ['Leite', 'Água', 'Sumo de laranja'],
        correta: 2,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Boa! Na lancheira havia «um sumo de laranja».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Rui estava tão calado?',
        opcoes: [
          'Porque se esqueceu do lanche e estava triste',
          'Porque estava com sono',
          'Porque estava zangado com a Inês'
        ],
        correta: 0,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'O Rui estava calado porque «Tinha-se esquecido do lanche em casa».',
        inferencia: true
      },
      {
        tipo: 'escolha',
        pergunta: 'O que fizeram os dois depois do lanche?',
        opcoes: ['Foram para a sala', 'Foram jogar à apanhada', 'Foram desenhar'],
        correta: 1,
        pista: 'Relê a última frase.',
        explicacao: 'Certo! «Depois, os dois foram jogar à apanhada.»',
        inferencia: false
      },
      {
        tipo: 'vf',
        afirmacao: 'A Inês deu metade do pão ao Rui.',
        verdadeiro: true,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É verdade! «A Inês partiu o pão ao meio e deu-lhe metade.»'
      },
      {
        tipo: 'vf',
        afirmacao: 'O Rui tinha uma maçã na lancheira.',
        verdadeiro: false,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É falso. O Rui tinha-se esquecido do lanche. A maçã era da Inês.'
      }
    ]
  },

  // ───────────────────────── NÍVEL 2 ─────────────────────────
  {
    id: 't05',
    titulo: 'As bolachas da avó Rosa',
    nivel: 2,
    emoji: '🍪',
    paragrafos: [
      'Num sábado de manhã, a Matilde foi a casa da avó Rosa. — Hoje vamos fazer bolachas de canela! — disse a avó.',
      'Primeiro, lavaram as mãos. Depois, a Matilde partiu dois ovos para uma taça. Um deles caiu no chão! As duas riram-se muito e foram buscar outro ao frigorífico.',
      'Juntaram farinha, açúcar, manteiga e canela. A Matilde mexeu tudo com uma colher de pau até a massa ficar macia. Depois, fizeram bolachas em forma de estrela.',
      'As bolachas foram ao forno durante quinze minutos. A cozinha ficou a cheirar tão bem que o vizinho Sr. Alberto veio bater à porta. A avó deu-lhe três bolachas.'
    ],
    personagens: ['Matilde', 'avó Rosa', 'Sr. Alberto'],
    naoPersonagens: ['Mãe', 'Padeiro', 'Gato'],
    sequencia: [
      'Lavaram as mãos.',
      'Um ovo caiu no chão.',
      'A Matilde mexeu a massa.',
      'O vizinho veio bater à porta.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Que bolachas fizeram a Matilde e a avó?',
        opcoes: ['De chocolate', 'De canela', 'De limão'],
        correta: 1,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Muito bem! A avó disse: «Hoje vamos fazer bolachas de canela!»',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Quanto tempo ficaram as bolachas no forno?',
        opcoes: ['Quinze minutos', 'Uma hora', 'Cinco minutos'],
        correta: 0,
        pista: 'Relê o último parágrafo.',
        explicacao: 'Certo! «As bolachas foram ao forno durante quinze minutos.»',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Sr. Alberto veio bater à porta?',
        opcoes: [
          'Porque ouviu o ovo cair',
          'Porque a avó lhe telefonou',
          'Porque sentiu o cheiro bom das bolachas'
        ],
        correta: 2,
        pista: 'Relê o último parágrafo.',
        explicacao: 'A cozinha ficou «a cheirar tão bem» que o vizinho quis saber o que era e veio à porta.',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'As bolachas tinham forma de estrela.',
        verdadeiro: true,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É verdade! «Fizeram bolachas em forma de estrela.»'
      },
      {
        tipo: 'vf',
        afirmacao: 'Quando o ovo caiu, a avó ficou zangada.',
        verdadeiro: false,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É falso. Quando o ovo caiu, «As duas riram-se muito».'
      }
    ]
  },
  {
    id: 't06',
    titulo: 'O castelo com piscina',
    nivel: 2,
    emoji: '🏖️',
    paragrafos: [
      'Era verão. O Duarte, a irmã Carolina e o pai foram de comboio até à praia.',
      'O Duarte quis fazer o maior castelo de areia do mundo. A Carolina foi buscar água ao mar com um balde vermelho. O pai fez as torres com um copo de iogurte.',
      'Quando o castelo ficou pronto, uma onda grande chegou devagarinho e — chuá! — levou metade do castelo.',
      'O Duarte olhou para o castelo meio desfeito e começou a rir. — Agora é um castelo com piscina! Ao fim da tarde, comeram gelados e voltaram para casa, cansados e felizes.'
    ],
    personagens: ['Duarte', 'Carolina', 'pai'],
    naoPersonagens: ['Mãe', 'Nadador-salvador', 'Avó'],
    sequencia: [
      'Foram de comboio até à praia.',
      'A Carolina foi buscar água ao mar.',
      'Uma onda levou metade do castelo.',
      'Comeram gelados ao fim da tarde.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Como foi a família até à praia?',
        opcoes: ['De autocarro', 'De comboio', 'De carro'],
        correta: 1,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Boa! Eles «foram de comboio até à praia».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'O que usou o pai para fazer as torres?',
        opcoes: ['Um copo de iogurte', 'Um balde vermelho', 'Uma pá azul'],
        correta: 0,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Certo! «O pai fez as torres com um copo de iogurte.» O balde vermelho era da Carolina.',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Duarte disse que era «um castelo com piscina»?',
        opcoes: [
          'Porque o pai construiu uma piscina',
          'Porque queria ir nadar',
          'Porque achou graça ao castelo desfeito pela onda'
        ],
        correta: 2,
        pista: 'Relê os dois últimos parágrafos.',
        explicacao: 'A onda levou metade do castelo, mas o Duarte «começou a rir» e viu o lado divertido.',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'A Carolina tinha um balde vermelho.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! A Carolina foi buscar água «com um balde vermelho».'
      },
      {
        tipo: 'vf',
        afirmacao: 'O Duarte ficou a chorar quando a onda chegou.',
        verdadeiro: false,
        pista: 'Relê o último parágrafo.',
        explicacao: 'É falso. O Duarte olhou para o castelo e «começou a rir».'
      }
    ]
  },
  {
    id: 't07',
    titulo: 'Os rebuçados da feira',
    nivel: 2,
    emoji: '🎠',
    paragrafos: [
      'No domingo, havia feira na vila. A Beatriz foi com o avô Joaquim e levou duas moedas no bolso.',
      'Na feira havia de tudo: fruta, queijos, panelas, chapéus e até galinhas! Um senhor vendia rebuçados de mel numa banca às riscas.',
      'A Beatriz queria comprar rebuçados, mas também queria andar no carrossel. Só tinha dinheiro para uma coisa. Pensou, pensou e escolheu o carrossel.',
      'Andou num cavalinho branco e acenou ao avô a cada volta. Quando desceu, o avô tirou do bolso um saquinho de rebuçados de mel. — Comprei-os enquanto davas voltas! — disse ele, a piscar o olho.'
    ],
    personagens: ['Beatriz', 'avô Joaquim'],
    naoPersonagens: ['Palhaço', 'Mãe', 'Prima'],
    sequencia: [
      'A Beatriz foi à feira com o avô.',
      'Viu uma banca de rebuçados de mel.',
      'Escolheu andar no carrossel.',
      'O avô deu-lhe os rebuçados.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Quantas moedas levou a Beatriz no bolso?',
        opcoes: ['Três', 'Uma', 'Duas'],
        correta: 2,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Muito bem! A Beatriz «levou duas moedas no bolso».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Em que andou a Beatriz no carrossel?',
        opcoes: ['Num cavalinho branco', 'Num carro vermelho', 'Num barco'],
        correta: 0,
        pista: 'Relê o último parágrafo.',
        explicacao: 'Certo! «Andou num cavalinho branco».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Como se sentiu a Beatriz quando o avô lhe deu os rebuçados?',
        opcoes: ['Triste', 'Feliz e surpreendida', 'Zangada'],
        correta: 1,
        pista: 'Pensa no que a Beatriz queria e no que o avô fez no fim.',
        explicacao: 'A Beatriz queria os rebuçados mas escolheu o carrossel. O avô comprou-os em segredo, por isso ela ficou feliz e surpreendida.',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'Na feira havia galinhas.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! Na feira havia de tudo, «e até galinhas!».'
      },
      {
        tipo: 'vf',
        afirmacao: 'A Beatriz comprou os rebuçados com as suas moedas.',
        verdadeiro: false,
        pista: 'Relê os dois últimos parágrafos.',
        explicacao: 'É falso. A Beatriz escolheu o carrossel. Foi o avô que comprou os rebuçados.'
      }
    ]
  },
  {
    id: 't08',
    titulo: 'O Farrusco vai à escola',
    nivel: 2,
    emoji: '🐶',
    paragrafos: [
      'O Farrusco era o cão da Sofia. Todas as manhãs, via-a sair de mochila às costas e ficava a ganir à porta.',
      'Numa terça-feira, o portão ficou aberto. O Farrusco seguiu a Sofia pelo passeio e escondia-se atrás dos caixotes do lixo.',
      'Quando a professora Ana abriu a porta da sala, o Farrusco entrou a correr e sentou-se ao lado da secretária da Sofia. Os meninos riram-se muito.',
      'A professora Ana telefonou à mãe da Sofia, que veio buscá-lo. Antes de ir embora, o Farrusco ainda ouviu a história da manhã. — Este aluno porta-se muito bem! — disse a professora.'
    ],
    personagens: ['Farrusco', 'Sofia', 'professora Ana'],
    naoPersonagens: ['Gato', 'Diretor', 'Avô'],
    sequencia: [
      'O portão ficou aberto.',
      'O Farrusco seguiu a Sofia.',
      'O Farrusco entrou na sala.',
      'A mãe da Sofia veio buscá-lo.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Em que dia ficou o portão aberto?',
        opcoes: ['Numa segunda-feira', 'Numa terça-feira', 'Num sábado'],
        correta: 1,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Boa! «Numa terça-feira, o portão ficou aberto.»',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'A quem telefonou a professora Ana?',
        opcoes: ['À mãe da Sofia', 'Ao veterinário', 'Ao avô da Sofia'],
        correta: 0,
        pista: 'Relê o último parágrafo.',
        explicacao: 'Certo! «A professora Ana telefonou à mãe da Sofia».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Farrusco ficava a ganir à porta todas as manhãs?',
        opcoes: ['Porque tinha fome', 'Porque tinha frio', 'Porque queria ir com a Sofia'],
        correta: 2,
        pista: 'Relê o primeiro parágrafo e pensa no que ele fez quando o portão ficou aberto.',
        explicacao: 'O Farrusco ganía quando via a Sofia sair. Quando pôde, seguiu-a até à escola: queria ir com ela!',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'O Farrusco escondia-se atrás dos caixotes do lixo.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! O Farrusco «escondia-se atrás dos caixotes do lixo».'
      },
      {
        tipo: 'vf',
        afirmacao: 'Os meninos ficaram com medo do Farrusco.',
        verdadeiro: false,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É falso. Quando o Farrusco entrou, «Os meninos riram-se muito».'
      }
    ]
  },

  // ───────────────────────── NÍVEL 3 ─────────────────────────
  {
    id: 't09',
    titulo: 'Viagem à Lua',
    nivel: 3,
    emoji: '🚀',
    paragrafos: [
      'O Gonçalo adorava estrelas. Na parede do quarto tinha um mapa do céu e, na mesa de cabeceira, um foguetão de cartão feito com uma caixa de cereais.',
      'Uma noite, antes de adormecer, fechou os olhos e imaginou que o foguetão ficava enorme. Vestiu o fato de astronauta, chamou a sua tartaruga Lili e contou: — Três, dois, um... descolar!',
      'Passaram por nuvens fofas e por Marte, que era vermelho como um tomate. Depois, aterraram na Lua. Lá, cada salto era tão leve que o Gonçalo parecia uma pena. A Lili, que na Terra era muito lenta, saltava mais alto do que ele!',
      'O Gonçalo apanhou uma pedrinha cinzenta para mostrar à turma. Quando olhou para cima, viu a Terra, azul e redonda, e pensou: — A minha casa é tão bonita vista daqui!',
      'De manhã, a mãe abriu a janela do quarto. — Bom dia, astronauta! O pequeno-almoço está pronto. O Gonçalo esfregou os olhos e sorriu. A viagem tinha sido um sonho... mas um sonho muito bom.'
    ],
    personagens: ['Gonçalo', 'tartaruga Lili', 'mãe'],
    naoPersonagens: ['Extraterrestre', 'Pirata', 'Cão'],
    sequencia: [
      'O Gonçalo fechou os olhos à noite.',
      'Passaram por Marte.',
      'Aterraram na Lua.',
      'A mãe abriu a janela do quarto.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'De que era feito o foguetão do Gonçalo?',
        opcoes: ['De uma caixa de cereais', 'De madeira', 'De papel de jornal'],
        correta: 0,
        pista: 'Relê o primeiro parágrafo.',
        explicacao: 'Muito bem! Era «um foguetão de cartão feito com uma caixa de cereais».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Quem saltava mais alto na Lua?',
        opcoes: ['O Gonçalo', 'A tartaruga Lili', 'A mãe'],
        correta: 1,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'Certo! A Lili, que na Terra era lenta, «saltava mais alto do que ele!».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Como se sentiu o Gonçalo quando acordou?',
        opcoes: ['Assustado', 'Zangado', 'Contente'],
        correta: 2,
        pista: 'Relê o último parágrafo.',
        explicacao: 'O Gonçalo ficou contente: «esfregou os olhos e sorriu», porque tinha sido «um sonho muito bom».',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'Marte era vermelho como um tomate.',
        verdadeiro: true,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É verdade! O texto diz que Marte «era vermelho como um tomate».'
      },
      {
        tipo: 'vf',
        afirmacao: 'O Gonçalo levou o seu cão na viagem.',
        verdadeiro: false,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É falso. O Gonçalo levou a sua «tartaruga Lili».'
      }
    ]
  },
  {
    id: 't10',
    titulo: 'As abóboras do avô Zé',
    nivel: 3,
    emoji: '🎃',
    paragrafos: [
      'Nas férias da Páscoa, a Marta e o primo Henrique foram passar uns dias ao campo, a casa do avô Zé. O avô tinha uma horta cheia de couves, alfaces e cenouras.',
      '— Hoje vamos semear abóboras — disse o avô. Cada um fez um buraco na terra, deitou lá três sementes e tapou-as com cuidado. Depois, o Henrique regou tudo com um regador verde... e molhou também os sapatos da Marta!',
      'Na manhã seguinte, os dois correram para a horta. Não havia nada! Só terra castanha. — As abóboras fugiram? — perguntou o Henrique. O avô riu-se. — As sementes precisam de tempo, de água e de sol. As plantas crescem devagarinho, como vocês.',
      'No verão, a Marta e o Henrique voltaram ao campo. Na horta havia folhas enormes e três abóboras cor de laranja. A maior era tão pesada que foi preciso levá-la num carrinho de mão. Nessa noite, o avô fez sopa de abóbora para todos.'
    ],
    personagens: ['Marta', 'primo Henrique', 'avô Zé'],
    naoPersonagens: ['Agricultor', 'Burro', 'Avó'],
    sequencia: [
      'Foram passar uns dias a casa do avô.',
      'Semearam abóboras na horta.',
      'Na manhã seguinte, não havia nada.',
      'No verão, havia três abóboras.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'O que semearam a Marta e o Henrique?',
        opcoes: ['Cenouras', 'Abóboras', 'Alfaces'],
        correta: 1,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Boa! O avô disse: «Hoje vamos semear abóboras».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'De que cor era o regador?',
        opcoes: ['Verde', 'Amarelo', 'Azul'],
        correta: 0,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Certo! O Henrique regou tudo «com um regador verde».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que não havia nada na horta na manhã seguinte?',
        opcoes: [
          'Porque um coelho comeu as sementes',
          'Porque as abóboras fugiram',
          'Porque as plantas precisam de tempo para crescer'
        ],
        correta: 2,
        pista: 'Relê o que o avô explicou no terceiro parágrafo.',
        explicacao: 'O avô explicou que «As sementes precisam de tempo» e que as plantas «crescem devagarinho». Ainda era cedo para verem as abóboras.',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'O Henrique molhou os sapatos da Marta.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! O Henrique regou tudo «e molhou também os sapatos da Marta!».'
      },
      {
        tipo: 'vf',
        afirmacao: 'No verão, encontraram cinco abóboras na horta.',
        verdadeiro: false,
        pista: 'Relê o último parágrafo.',
        explicacao: 'É falso. Na horta havia «três abóboras cor de laranja».'
      }
    ]
  },
  {
    id: 't11',
    titulo: 'O mistério dos lápis',
    nivel: 3,
    emoji: '🖍️',
    paragrafos: [
      'Na turma do 2.º B, todos os dias desaparecia um lápis de cor. Primeiro foi o vermelho, depois o amarelo, a seguir o verde.',
      '— Temos um ladrão de lápis! — disse o Afonso, com uma lupa na mão. A Clara e o Afonso decidiram ser detetives. Durante o recreio, ficaram escondidos atrás do armário da sala, muito quietos.',
      'Passados uns minutos, ouviram um barulhinho: tic, tic, tic. Pela janela aberta entrou uma pega, um pássaro preto e branco. Saltou para a mesa, pegou no lápis cor de laranja com o bico e voou para fora!',
      'Os dois foram contar tudo à professora Teresa. Juntos, espreitaram o ninho da pega, numa árvore baixinha do pátio. Lá dentro estavam todos os lápis que faltavam!',
      'A professora tirou os lápis com cuidado e a turma deixou no ninho, em troca, um colar de botões coloridos. A partir desse dia, a janela ficou fechada e nenhum lápis voltou a desaparecer.'
    ],
    personagens: ['Afonso', 'Clara', 'professora Teresa', 'pega'],
    naoPersonagens: ['Gato', 'Diretor', 'Polícia'],
    sequencia: [
      'Desaparecia um lápis por dia.',
      'A Clara e o Afonso esconderam-se.',
      'A pega levou o lápis cor de laranja.',
      'Encontraram os lápis no ninho.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Onde ficaram escondidos a Clara e o Afonso?',
        opcoes: ['Debaixo da mesa', 'Atrás do armário da sala', 'No pátio'],
        correta: 1,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'Muito bem! Ficaram «escondidos atrás do armário da sala».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Quem era, afinal, o «ladrão de lápis»?',
        opcoes: ['A pega', 'O Afonso', 'A professora Teresa'],
        correta: 0,
        pista: 'Relê o terceiro e o quarto parágrafos.',
        explicacao: 'Foi a pega! Levou o lápis cor de laranja no bico e, no ninho dela, «estavam todos os lápis que faltavam».',
        inferencia: true
      },
      {
        tipo: 'escolha',
        pergunta: 'O que deixou a turma no ninho, em troca dos lápis?',
        opcoes: ['Um lápis novo', 'Um bocado de pão', 'Um colar de botões coloridos'],
        correta: 2,
        pista: 'Relê o último parágrafo.',
        explicacao: 'Certo! A turma deixou «um colar de botões coloridos».',
        inferencia: false
      },
      {
        tipo: 'vf',
        afirmacao: 'O Afonso tinha uma lupa na mão.',
        verdadeiro: true,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É verdade! O Afonso falou «com uma lupa na mão».'
      },
      {
        tipo: 'vf',
        afirmacao: 'A pega entrou pela porta da sala.',
        verdadeiro: false,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'É falso. A pega entrou «Pela janela aberta».'
      }
    ]
  },
  {
    id: 't12',
    titulo: 'O pinguim friorento',
    nivel: 3,
    emoji: '🐧',
    paragrafos: [
      'O Pingo era um pinguim que vivia no Polo Sul, no meio do gelo e da neve. Todos os pinguins gostavam do frio, menos o Pingo. — Brrr! Quem me dera um dia de sol! — dizia ele, a tremer.',
      'Um dia, a gaivota Gigi pousou ao lado dele. — Conheço uma praia quente em Portugal. Queres vir comigo? O Pingo nem pensou duas vezes. Subiu para um barco de pesca e lá foi, muito contente.',
      'Na praia, o Pingo estendeu uma toalha às bolinhas e pôs óculos de sol. Mas, ao fim de meia hora, já tinha as penas a escaldar. Experimentou um gelado de morango e achou-o delicioso, mas o calor não passava.',
      '— Afinal, o calor é bom, mas só um bocadinho! — disse ele à Gigi. No dia seguinte, voltou para casa com uma mala cheia de conchas para oferecer aos amigos. Agora, quando tem frio, olha para as conchas e lembra-se do sol de Portugal.'
    ],
    personagens: ['Pingo', 'gaivota Gigi'],
    naoPersonagens: ['Urso polar', 'Baleia', 'Foca'],
    sequencia: [
      'A gaivota Gigi pousou ao lado do Pingo.',
      'O Pingo subiu para um barco.',
      'Pôs óculos de sol na praia.',
      'Voltou para casa com conchas.'
    ],
    perguntas: [
      {
        tipo: 'escolha',
        pergunta: 'Onde vivia o Pingo?',
        opcoes: ['No Polo Sul', 'Numa praia de Portugal', 'Num jardim zoológico'],
        correta: 0,
        pista: 'Relê a primeira frase.',
        explicacao: 'Boa! O Pingo «vivia no Polo Sul, no meio do gelo e da neve».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Que gelado experimentou o Pingo?',
        opcoes: ['De chocolate', 'De morango', 'De limão'],
        correta: 1,
        pista: 'Relê o terceiro parágrafo.',
        explicacao: 'Certo! «Experimentou um gelado de morango e achou-o delicioso».',
        inferencia: false
      },
      {
        tipo: 'escolha',
        pergunta: 'Porque é que o Pingo voltou para casa no dia seguinte?',
        opcoes: [
          'Porque a Gigi foi embora',
          'Porque perdeu a toalha',
          'Porque na praia tinha calor demais'
        ],
        correta: 2,
        pista: 'Relê o terceiro e o quarto parágrafos.',
        explicacao: 'O Pingo tinha «as penas a escaldar» e percebeu que o calor só é bom «um bocadinho». Por isso voltou para o frio.',
        inferencia: true
      },
      {
        tipo: 'vf',
        afirmacao: 'O Pingo levou conchas para os amigos.',
        verdadeiro: true,
        pista: 'Relê o último parágrafo.',
        explicacao: 'É verdade! Voltou «com uma mala cheia de conchas para oferecer aos amigos».'
      },
      {
        tipo: 'vf',
        afirmacao: 'O Pingo foi para Portugal de avião.',
        verdadeiro: false,
        pista: 'Relê o segundo parágrafo.',
        explicacao: 'É falso. O Pingo «Subiu para um barco de pesca».'
      }
    ]
  }
];
