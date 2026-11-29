// Conteúdos da área «Explorar o Mundo» (Estudo do Meio, 2.º ano).
// Cada ambiente é uma cena com pontos para tocar; cada ponto tem informação,
// uma curiosidade e um pequeno desafio.

export const AMBIENTES = [
  // ───────────────────────── O CORPO HUMANO ─────────────────────────
  {
    id: 'corpo',
    nome: 'O corpo humano',
    emoji: '🫀',
    cena: 'corpo',
    tema: 'em.corpo',
    intro: 'Bem-vindo ao teu corpo! Toca nos pontos para descobrires como funciona por dentro.',
    itens: [
      {
        id: 'corpo.coracao', emoji: '❤️', nome: 'Coração', orgao: 'coracao',
        info: 'O coração é um músculo que fica no peito. Bombeia o sangue para todo o corpo. O sangue leva oxigénio e alimento a todas as partes do corpo.',
        curiosidade: 'O teu coração bate cerca de 100 mil vezes por dia, sem nunca parar.',
        desafio: {
          pergunta: 'Qual é o trabalho do coração?',
          opcoes: ['Bombear o sangue para todo o corpo', 'Digerir os alimentos', 'Filtrar o sangue e fazer a urina'],
          correta: 0,
          explicacao: 'Muito bem! O coração é uma bomba que empurra o sangue para todo o corpo.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N8)'
      },
      {
        id: 'corpo.pulmoes', emoji: '🫁', nome: 'Pulmões', orgao: 'pulmoes',
        info: 'Temos dois pulmões, dentro do peito. Servem para respirar. Quando inspiras, entra oxigénio; quando expiras, sai dióxido de carbono.',
        curiosidade: 'O pulmão esquerdo é um pouco mais pequeno, para deixar espaço ao coração.',
        desafio: {
          pergunta: 'O que entra nos pulmões quando inspiras?',
          opcoes: ['Sangue', 'Oxigénio', 'Comida'],
          correta: 1,
          explicacao: 'Isso mesmo! Ao inspirar, o ar com oxigénio entra nos pulmões.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N8)'
      },
      {
        id: 'corpo.estomago', emoji: '🍽️', nome: 'Estômago', orgao: 'estomago',
        info: 'O estômago parece um saco e fica na barriga. Recebe os alimentos que engolimos. Mistura-os e desfá-los: é a digestão.',
        curiosidade: 'O estômago tem um ácido muito forte que ajuda a desfazer os alimentos.',
        desafio: {
          pergunta: 'Que órgão ajuda a fazer a digestão dos alimentos?',
          opcoes: ['Os pulmões', 'O coração', 'O estômago'],
          correta: 2,
          explicacao: 'Boa! O estômago mistura e desfaz os alimentos para os digerir.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N8)'
      },
      {
        id: 'corpo.rins', emoji: '🫘', nome: 'Rins', orgao: 'rins',
        info: 'Temos dois rins, nas costas, um de cada lado. Filtram o sangue e tiram o que não presta. Com isso produzem a urina.',
        curiosidade: 'Os rins têm a forma de um feijão, e é possível viver só com um.',
        desafio: {
          pergunta: 'O que fazem os rins?',
          opcoes: ['Filtram o sangue e produzem a urina', 'Bombeiam o sangue', 'Fazem-nos respirar'],
          correta: 0,
          explicacao: 'Exatamente! Os rins limpam o sangue e fazem a urina.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N8)'
      },
      {
        id: 'corpo.ossos', emoji: '🦴', nome: 'Ossos', orgao: 'ossos',
        info: 'Os ossos formam o esqueleto. Seguram o corpo e protegem os órgãos: o crânio protege o cérebro e as costelas protegem o coração e os pulmões.',
        curiosidade: 'Os bebés nascem com mais ossos do que os adultos; com o tempo, alguns juntam-se.',
        desafio: {
          pergunta: 'Que ossos protegem o coração e os pulmões?',
          opcoes: ['Os ossos dos pés', 'As costelas', 'Os ossos dos dedos'],
          correta: 1,
          explicacao: 'Muito bem! As costelas formam uma espécie de gaiola que protege o coração e os pulmões.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N9)'
      },
      {
        id: 'corpo.musculos', emoji: '💪', nome: 'Músculos', orgao: 'musculos',
        info: 'Os músculos estão ligados aos ossos. Quando se contraem, puxam os ossos e o corpo mexe-se. Fazer exercício e sentar bem direito ajuda os músculos e as costas.',
        curiosidade: 'Temos mais de 600 músculos e usamos vários só para sorrir.',
        desafio: {
          pergunta: 'O que deixa os músculos mais fortes?',
          opcoes: ['Ficar sempre sentado', 'Dormir pouco', 'Fazer atividade física'],
          correta: 2,
          explicacao: 'Isso! Correr, saltar e brincar faz os músculos crescerem fortes.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N9)'
      },
      {
        id: 'corpo.cerebro', emoji: '🧠', nome: 'Cérebro', orgao: 'cerebro',
        info: 'O cérebro fica dentro da cabeça, protegido pelo crânio. Comanda o corpo todo. É com ele que pensamos, aprendemos e sentimos.',
        curiosidade: 'O cérebro continua a trabalhar enquanto dormes.',
        desafio: {
          pergunta: 'Que osso protege o cérebro?',
          opcoes: ['O crânio', 'As costelas', 'O fémur'],
          correta: 0,
          explicacao: 'Certo! O crânio é como um capacete natural que protege o cérebro.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'corpo.figado', emoji: '🟤', nome: 'Fígado', orgao: 'figado',
        info: 'O fígado fica do lado direito da barriga, por baixo das costelas. É o maior órgão dentro do corpo. Ajuda na digestão e a limpar o sangue.',
        curiosidade: 'Se o fígado perder um bocadinho, consegue voltar a crescer.',
        desafio: {
          pergunta: 'Qual é o maior órgão dentro do corpo?',
          opcoes: ['O coração', 'O fígado', 'A bexiga'],
          correta: 1,
          explicacao: 'Muito bem! O fígado é o maior órgão que temos dentro do corpo.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'corpo.intestinos', emoji: '🌀', nome: 'Intestinos', orgao: 'intestinos',
        info: 'Os intestinos são tubos compridos e enrolados na barriga. Continuam a digestão depois do estômago. Daqui, o alimento passa para o sangue.',
        curiosidade: 'Esticado, o intestino delgado de um adulto mede vários metros.',
        desafio: {
          pergunta: 'Para onde vão os alimentos depois do estômago?',
          opcoes: ['Para os pulmões', 'Para o cérebro', 'Para os intestinos'],
          correta: 2,
          explicacao: 'Boa! Depois do estômago, a digestão continua nos intestinos.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'corpo.bexiga', emoji: '💧', nome: 'Bexiga', orgao: 'bexiga',
        info: 'A bexiga fica na parte de baixo da barriga. Guarda a urina que os rins produzem. Quando está cheia, temos vontade de ir à casa de banho.',
        curiosidade: 'Quando a bexiga fica cheia, envia um sinal ao cérebro.',
        desafio: {
          pergunta: 'O que guarda a bexiga?',
          opcoes: ['A urina', 'O sangue', 'O ar'],
          correta: 0,
          explicacao: 'Certo! A bexiga guarda a urina até irmos à casa de banho.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      }
    ]
  },

  // ───────────────────────── A FLORESTA ─────────────────────────
  {
    id: 'floresta',
    nome: 'A floresta',
    emoji: '🌳',
    cena: 'campo',
    tema: 'em.natureza',
    intro: 'Entra na floresta portuguesa! Há árvores, animais e muitos segredos para descobrir.',
    itens: [
      {
        id: 'floresta.sobreiro', emoji: '🌳', nome: 'Sobreiro', x: 12, y: 18,
        info: 'O sobreiro é uma árvore de folha persistente. Da sua casca tira-se a cortiça, com que se fazem rolhas e muitos outros objetos. Cresce sobretudo no Alentejo.',
        curiosidade: 'O sobreiro é a árvore nacional de Portugal, e Portugal é o maior produtor de cortiça do mundo.',
        desafio: {
          pergunta: 'O que se tira da casca do sobreiro?',
          opcoes: ['Castanhas', 'Cortiça', 'Pinhões'],
          correta: 1,
          explicacao: 'Muito bem! A cortiça é a casca do sobreiro. Volta a crescer depois de tirada.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.pinheiro', emoji: '🌲', nome: 'Pinheiro-manso', x: 38, y: 14,
        info: 'O pinheiro-manso tem folhas finas como agulhas, que não caem no outono. Os seus frutos são as pinhas. Dentro das pinhas estão os pinhões.',
        curiosidade: 'Os pinhões que comemos são as sementes do pinheiro-manso.',
        desafio: {
          pergunta: 'Como são as folhas do pinheiro?',
          opcoes: ['Largas e redondas', 'Grandes e recortadas', 'Finas como agulhas'],
          correta: 2,
          explicacao: 'Exatamente! As folhas do pinheiro são finas como agulhas e ficam na árvore todo o ano.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.castanheiro', emoji: '🌰', nome: 'Castanheiro', x: 64, y: 20,
        info: 'O castanheiro é uma árvore de folha caduca: perde as folhas no outono. O seu fruto é a castanha, que nasce dentro de um ouriço cheio de picos.',
        curiosidade: 'No Dia de São Martinho, a 11 de novembro, comem-se castanhas assadas no magusto.',
        desafio: {
          pergunta: 'O castanheiro perde as folhas no outono. Que tipo de folha tem?',
          opcoes: ['Folha caduca', 'Folha persistente', 'Não tem folhas'],
          correta: 0,
          explicacao: 'Boa! As árvores que perdem as folhas numa estação do ano têm folha caduca.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.carvalho', emoji: '🍂', nome: 'Carvalho', x: 88, y: 16,
        info: 'O carvalho é uma árvore grande e forte. As suas folhas têm a margem recortada. O seu fruto é a bolota, que serve de alimento a muitos animais.',
        curiosidade: 'Alguns carvalhos vivem várias centenas de anos.',
        desafio: {
          pergunta: 'Qual é o fruto do carvalho?',
          opcoes: ['A maçã', 'A bolota', 'A pinha'],
          correta: 1,
          explicacao: 'Muito bem! A bolota é o fruto do carvalho e alimenta esquilos, javalis e aves.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.esquilo', emoji: '🐿️', nome: 'Esquilo-vermelho', x: 22, y: 46,
        info: 'O esquilo-vermelho tem o corpo coberto de pelo e uma cauda grande e fofa. Vive nas árvores e salta de ramo em ramo. Come sementes, pinhões, bolotas e frutos secos.',
        curiosidade: 'O esquilo esconde comida no chão e esquece-se de alguma: assim ajuda a nascer árvores novas.',
        desafio: {
          pergunta: 'Onde vive o esquilo-vermelho?',
          opcoes: ['No mar', 'Debaixo da terra', 'Nas árvores'],
          correta: 2,
          explicacao: 'Isso mesmo! O esquilo vive nas árvores e é um ótimo saltador.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'floresta.javali', emoji: '🐗', nome: 'Javali', x: 52, y: 42,
        info: 'O javali tem o corpo coberto de pelos grossos. Usa o focinho para escavar a terra à procura de comida. É omnívoro: come raízes, bolotas, insetos e minhocas.',
        curiosidade: 'As crias do javali nascem com riscas claras no pelo, que as ajudam a esconder-se.',
        desafio: {
          pergunta: 'O javali come plantas e animais. Como se chama este tipo de alimentação?',
          opcoes: ['Omnívoro', 'Herbívoro', 'Carnívoro'],
          correta: 0,
          explicacao: 'Muito bem! Quem come plantas e animais é omnívoro.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.raposa', emoji: '🦊', nome: 'Raposa', x: 82, y: 50,
        info: 'A raposa tem pelo cor de laranja e uma cauda comprida. Vive numa toca. Come coelhos, ratos, insetos e também frutos.',
        curiosidade: 'A raposa tem um ouvido tão bom que consegue ouvir um rato a mexer-se debaixo da terra.',
        desafio: {
          pergunta: 'Qual é o revestimento da raposa?',
          opcoes: ['Penas', 'Pelo', 'Escamas'],
          correta: 1,
          explicacao: 'Exatamente! A raposa é um mamífero e tem o corpo coberto de pelo.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'floresta.coruja', emoji: '🦉', nome: 'Coruja', x: 12, y: 80,
        info: 'A coruja é uma ave com o corpo coberto de penas. Caça de noite, porque vê e ouve muito bem no escuro. Come sobretudo ratos e insetos.',
        curiosidade: 'A coruja consegue rodar a cabeça muito para trás, quase até dar meia-volta e mais um bocadinho.',
        desafio: {
          pergunta: 'Quando caça a coruja?',
          opcoes: ['Ao meio-dia', 'De manhã cedo', 'De noite'],
          correta: 2,
          explicacao: 'Boa! A coruja é um animal noturno e caça de noite.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'floresta.cogumelo', emoji: '🍄', nome: 'Cogumelo', x: 44, y: 78,
        info: 'O cogumelo não é uma planta: é um fungo. Cresce no chão húmido da floresta, sobretudo no outono. Ajuda a desfazer as folhas caídas e a tornar a terra mais rica.',
        curiosidade: 'Alguns cogumelos do campo são venenosos e parecem iguais aos que se comem. Nunca comas cogumelos apanhados no campo!',
        desafio: {
          pergunta: 'Encontras um cogumelo bonito na floresta. O que deves fazer?',
          opcoes: ['Não lhe tocar nem o comer', 'Prová-lo para ver se é bom', 'Levá-lo para o jantar'],
          correta: 0,
          explicacao: 'Muito bem! Os cogumelos do campo podem ser muito perigosos. Só se olha, não se come.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)'
      },
      {
        id: 'floresta.lince', emoji: '🐆', nome: 'Lince-ibérico', x: 76, y: 84,
        info: 'O lince-ibérico é um felino com pelo malhado e tufos de pelo nas orelhas. Vive em matos e bosques de Portugal e Espanha. Come sobretudo coelhos-bravos.',
        curiosidade: 'O lince-ibérico é um dos felinos mais ameaçados do mundo, mas está a ser protegido e já voltou a viver em Portugal.',
        desafio: {
          pergunta: 'Como podemos ajudar animais ameaçados como o lince?',
          opcoes: ['Caçá-los', 'Proteger o sítio onde vivem', 'Fazer barulho na floresta'],
          correta: 1,
          explicacao: 'Isso mesmo! Proteger o habitat é a melhor forma de salvar os animais.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N19)'
      }
    ]
  },

  // ───────────────────────── O OCEANO ─────────────────────────
  {
    id: 'oceano',
    nome: 'O oceano',
    emoji: '🌊',
    cena: 'mar',
    tema: 'em.animais',
    intro: 'Mergulha no oceano! Vais conhecer animais e plantas que vivem debaixo de água.',
    itens: [
      {
        id: 'oceano.golfinho', emoji: '🐬', nome: 'Golfinho', x: 14, y: 20,
        info: 'O golfinho vive no mar, mas é um mamífero, não é um peixe. Tem a pele lisa e respira ar por um buraco no cimo da cabeça. Come peixes e lulas.',
        curiosidade: 'Os golfinhos dormem com metade do cérebro de cada vez, para não se esquecerem de respirar.',
        desafio: {
          pergunta: 'Como respira o golfinho?',
          opcoes: ['Com guelras, debaixo de água', 'Vem à superfície respirar ar', 'Não precisa de respirar'],
          correta: 1,
          explicacao: 'Muito bem! O golfinho é um mamífero e tem de vir à superfície respirar ar.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'oceano.baleia', emoji: '🐋', nome: 'Baleia-azul', x: 48, y: 14,
        info: 'A baleia-azul é um mamífero que vive no oceano. As crias mamam leite da mãe. Come krill, uns animais muito pequeninos parecidos com camarões.',
        curiosidade: 'A baleia-azul é o maior animal que alguma vez existiu na Terra, maior até do que os dinossauros.',
        desafio: {
          pergunta: 'Qual é o maior animal do mundo?',
          opcoes: ['O elefante', 'O tubarão', 'A baleia-azul'],
          correta: 2,
          explicacao: 'Exatamente! A baleia-azul é o maior animal do planeta.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'oceano.sardinha', emoji: '🐟', nome: 'Sardinha', x: 82, y: 20,
        info: 'A sardinha é um peixe. Tem o corpo coberto de escamas e desloca-se com as barbatanas. Respira por guelras, que tiram o oxigénio da água.',
        curiosidade: 'As sardinhas nadam em grupos enormes, chamados cardumes.',
        desafio: {
          pergunta: 'Por onde respiram os peixes?',
          opcoes: ['Pelas guelras', 'Pelo nariz', 'Pelas barbatanas'],
          correta: 0,
          explicacao: 'Boa! As guelras tiram o oxigénio da água.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'oceano.polvo', emoji: '🐙', nome: 'Polvo', x: 20, y: 50,
        info: 'O polvo tem o corpo mole e não tem ossos. Tem oito braços com ventosas. Vive no fundo do mar, entre as rochas, e come caranguejos e peixes.',
        curiosidade: 'O polvo tem três corações e consegue mudar de cor para se esconder.',
        desafio: {
          pergunta: 'Quantos braços tem o polvo?',
          opcoes: ['Seis', 'Dez', 'Oito'],
          correta: 2,
          explicacao: 'Muito bem! O polvo tem oito braços cheios de ventosas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'oceano.tartaruga', emoji: '🐢', nome: 'Tartaruga-marinha', x: 52, y: 46,
        info: 'A tartaruga-marinha é um réptil. Tem uma carapaça dura e patas em forma de barbatana. Respira ar e come alforrecas, algas e pequenos animais.',
        curiosidade: 'A tartaruga-marinha põe os ovos na areia da praia, e as crias correm logo para o mar.',
        desafio: {
          pergunta: 'Onde põe os ovos a tartaruga-marinha?',
          opcoes: ['Na areia da praia', 'No fundo do mar', 'Em cima das algas'],
          correta: 0,
          explicacao: 'Certo! A tartaruga sai do mar e enterra os ovos na areia.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'oceano.alforreca', emoji: '🪼', nome: 'Alforreca', x: 84, y: 54,
        info: 'A alforreca, ou medusa, tem o corpo mole e transparente, feito quase só de água. Não tem ossos nem cérebro. Os seus tentáculos podem picar.',
        curiosidade: 'As alforrecas existem nos oceanos há mais tempo do que os dinossauros.',
        desafio: {
          pergunta: 'Vês uma alforreca na praia. O que deves fazer?',
          opcoes: ['Apanhá-la com as mãos', 'Não lhe tocar', 'Pisá-la'],
          correta: 1,
          explicacao: 'Muito bem! Mesmo na areia, a alforreca pode picar. Olha de longe.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)'
      },
      {
        id: 'oceano.coral', emoji: '🪸', nome: 'Coral', x: 12, y: 82,
        info: 'O coral parece uma planta ou uma pedra, mas é formado por animais muito pequeninos. Juntos constroem recifes, onde se abrigam muitos peixes. Vive em mares quentes.',
        curiosidade: 'A Grande Barreira de Coral, na Austrália, é tão grande que se vê do espaço.',
        desafio: {
          pergunta: 'O coral é…',
          opcoes: ['uma pedra', 'uma planta', 'formado por animais'],
          correta: 2,
          explicacao: 'Exatamente! O coral é feito de animais minúsculos que vivem juntos.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'oceano.algas', emoji: '🌿', nome: 'Algas', x: 46, y: 84,
        info: 'As algas vivem na água e precisam da luz do Sol, como as plantas. Servem de alimento e de abrigo a muitos animais marinhos.',
        curiosidade: 'As algas do mar produzem grande parte do oxigénio que respiramos.',
        desafio: {
          pergunta: 'De que precisam as algas para viver?',
          opcoes: ['Da luz do Sol', 'De escuridão total', 'De areia seca'],
          correta: 0,
          explicacao: 'Boa! Tal como as plantas, as algas precisam da luz do Sol.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'oceano.lixo', emoji: '🛍️', nome: 'Lixo no mar', x: 82, y: 86,
        info: 'Os sacos e as garrafas de plástico deitados ao chão podem ir parar ao mar. Lá ficam muitos anos e fazem mal aos animais.',
        curiosidade: 'Algumas tartarugas confundem os sacos de plástico com alforrecas e comem-nos.',
        desafio: {
          pergunta: 'O que podes fazer para proteger o mar?',
          opcoes: ['Deixar o lixo na areia', 'Atirar garrafas à água', 'Pôr o lixo no ecoponto'],
          correta: 2,
          explicacao: 'Muito bem! Separar o lixo e pô-lo no ecoponto protege os animais do mar.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N19)'
      }
    ]
  },

  // ───────────────────────── A QUINTA ─────────────────────────
  {
    id: 'quinta',
    nome: 'A quinta',
    emoji: '🚜',
    cena: 'campo',
    tema: 'em.animais',
    intro: 'Bem-vindo à quinta! Aqui vivem animais domésticos e cresce a comida da horta.',
    itens: [
      {
        id: 'quinta.vaca', emoji: '🐄', nome: 'Vaca', x: 88, y: 18,
        info: 'A vaca é um mamífero com o corpo coberto de pelo. É herbívora: come erva e feno. Dá-nos leite, com que se faz queijo, manteiga e iogurte.',
        curiosidade: 'O estômago da vaca tem quatro partes, e ela mastiga a comida duas vezes.',
        desafio: {
          pergunta: 'O que nos dá a vaca?',
          opcoes: ['Lã', 'Leite', 'Ovos'],
          correta: 1,
          explicacao: 'Muito bem! Do leite da vaca fazem-se queijo, manteiga e iogurte.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.galinha', emoji: '🐔', nome: 'Galinha', x: 62, y: 14,
        info: 'A galinha é uma ave com o corpo coberto de penas. Nasce de um ovo. Come cereais, sementes e pequenos insetos, e dá-nos ovos.',
        curiosidade: 'A galinha põe ovos mesmo sem galo; mas só nascem pintainhos se houver galo.',
        desafio: {
          pergunta: 'Qual é o revestimento da galinha?',
          opcoes: ['Penas', 'Pelo', 'Escamas'],
          correta: 0,
          explicacao: 'Exatamente! Todas as aves têm o corpo coberto de penas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.ovelha', emoji: '🐑', nome: 'Ovelha', x: 36, y: 20,
        info: 'A ovelha é um mamífero coberto de lã. Come erva. Dá-nos lã para fazer roupa e leite para fazer queijo.',
        curiosidade: 'O famoso queijo da Serra da Estrela é feito com leite de ovelha.',
        desafio: {
          pergunta: 'Que material nos dá a ovelha para fazer camisolas?',
          opcoes: ['Algodão', 'Couro', 'Lã'],
          correta: 2,
          explicacao: 'Boa! A lã da ovelha é cortada e transformada em fio para fazer roupa quente.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.porco', emoji: '🐖', nome: 'Porco', x: 12, y: 16,
        info: 'O porco é um mamífero com pouco pelo. É omnívoro: come quase tudo. Vive numa pocilga.',
        curiosidade: 'O porco quase não transpira; por isso rebola na lama para se refrescar.',
        desafio: {
          pergunta: 'Porque é que o porco rebola na lama?',
          opcoes: ['Para se refrescar', 'Para comer', 'Para dormir'],
          correta: 0,
          explicacao: 'Muito bem! A lama ajuda o porco a arrefecer nos dias quentes.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'quinta.cavalo', emoji: '🐴', nome: 'Cavalo', x: 78, y: 46,
        info: 'O cavalo é um mamífero herbívoro: come erva, feno e cereais. Desloca-se com quatro patas e corre muito depressa. Antigamente ajudava muito no trabalho do campo.',
        curiosidade: 'O cavalo consegue dormir de pé.',
        desafio: {
          pergunta: 'O cavalo só come plantas. É um animal…',
          opcoes: ['carnívoro', 'herbívoro', 'omnívoro'],
          correta: 1,
          explicacao: 'Exatamente! Quem só come plantas é herbívoro.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.cabra', emoji: '🐐', nome: 'Cabra', x: 48, y: 42,
        info: 'A cabra é um mamífero herbívoro, muito boa a trepar rochas. Come ervas, folhas e arbustos. Dá-nos leite, com que se faz queijo.',
        curiosidade: 'As pupilas dos olhos da cabra são retangulares!',
        desafio: {
          pergunta: 'Como nascem as cabritas?',
          opcoes: ['De ovos', 'De sementes', 'Da barriga da mãe'],
          correta: 2,
          explicacao: 'Boa! A cabra é um mamífero: as crias nascem da barriga da mãe e mamam.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.pato', emoji: '🦆', nome: 'Pato', x: 18, y: 48,
        info: 'O pato é uma ave que vive perto da água. Tem patas com uma pele entre os dedos, que o ajudam a nadar. Come plantas, sementes e pequenos animais.',
        curiosidade: 'O pato espalha um óleo pelas penas com o bico; assim, as penas não ficam encharcadas.',
        desafio: {
          pergunta: 'O que ajuda o pato a nadar?',
          opcoes: ['As patas com pele entre os dedos', 'O bico comprido', 'A cauda'],
          correta: 0,
          explicacao: 'Muito bem! As patas do pato funcionam como remos.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.coelho', emoji: '🐇', nome: 'Coelho', x: 86, y: 80,
        info: 'O coelho é um mamífero coberto de pelo macio. É herbívoro: come erva, folhas e cenouras. Desloca-se aos saltos.',
        curiosidade: 'Os dentes da frente do coelho nunca param de crescer; gastam-se a roer.',
        desafio: {
          pergunta: 'Como se desloca o coelho?',
          opcoes: ['A rastejar', 'Aos saltos', 'A voar'],
          correta: 1,
          explicacao: 'Certo! O coelho tem patas de trás fortes e desloca-se aos saltos.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.horta', emoji: '🥕', nome: 'Horta', x: 50, y: 78,
        info: 'Na horta cultivam-se legumes. Da cenoura comemos a raiz; da alface comemos as folhas. As plantas da horta precisam de água, luz e terra boa.',
        curiosidade: 'A batata que comemos é um caule que cresce debaixo da terra.',
        desafio: {
          pergunta: 'Que parte da cenoura comemos?',
          opcoes: ['A flor', 'A folha', 'A raiz'],
          correta: 2,
          explicacao: 'Muito bem! A cenoura é uma raiz grossa e cheia de alimento.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'quinta.macieira', emoji: '🍎', nome: 'Macieira', x: 14, y: 82,
        info: 'A macieira é uma árvore de fruto, de folha caduca. Na primavera enche-se de flores; depois as flores dão maçãs. Dentro da maçã estão as sementes.',
        curiosidade: 'Há milhares de variedades de maçã no mundo.',
        desafio: {
          pergunta: 'Onde estão as sementes da macieira?',
          opcoes: ['Dentro da maçã', 'Nas raízes', 'Nas folhas'],
          correta: 0,
          explicacao: 'Boa! As sementes estão no meio da maçã. Se forem semeadas, podem dar uma nova macieira.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      }
    ]
  },

  // ───────────────────────── A CIDADE ─────────────────────────
  {
    id: 'cidade',
    nome: 'A cidade',
    emoji: '🏙️',
    cena: 'cidade',
    tema: 'em.familia',
    intro: 'Passeia pela cidade! Descobre os serviços que cuidam de todos nós.',
    itens: [
      {
        id: 'cidade.hospital', emoji: '🏥', nome: 'Hospital', x: 12, y: 18,
        info: 'No hospital, médicos e enfermeiros tratam pessoas doentes ou feridas. Tem urgências, abertas de dia e de noite.',
        curiosidade: 'Em caso de emergência, liga 112: é o número europeu de emergência e a chamada é gratuita.',
        desafio: {
          pergunta: 'Para que número ligas numa emergência?',
          opcoes: ['123', '112', '911'],
          correta: 1,
          explicacao: 'Muito bem! O 112 é o número de emergência em Portugal e em toda a Europa.'
        },
        estatuto: 'revisao', ref: 'AE 1.º ano – revisão'
      },
      {
        id: 'cidade.centro_saude', emoji: '💉', nome: 'Centro de saúde', x: 40, y: 14,
        info: 'No centro de saúde está o médico de família. É lá que se tomam as vacinas e se fazem consultas para ver se estamos a crescer bem.',
        curiosidade: 'As vacinas que tomas ficam registadas no teu Boletim de Vacinas.',
        desafio: {
          pergunta: 'Onde se costumam dar as vacinas?',
          opcoes: ['Na biblioteca', 'Nos correios', 'No centro de saúde'],
          correta: 2,
          explicacao: 'Exatamente! As vacinas protegem-nos de doenças e dão-se no centro de saúde.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N11)'
      },
      {
        id: 'cidade.bombeiros', emoji: '🚒', nome: 'Bombeiros', x: 66, y: 20,
        info: 'No quartel dos bombeiros estão os camiões e o material para apagar incêndios. Os bombeiros também socorrem pessoas feridas e transportam doentes em ambulâncias.',
        curiosidade: 'Em Portugal, muitos bombeiros são voluntários: ajudam os outros por vontade própria.',
        desafio: {
          pergunta: 'Qual destes é um trabalho dos bombeiros?',
          opcoes: ['Apagar incêndios', 'Entregar cartas', 'Emprestar livros'],
          correta: 0,
          explicacao: 'Muito bem! Os bombeiros apagam incêndios e salvam pessoas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S3)'
      },
      {
        id: 'cidade.policia', emoji: '👮', nome: 'Esquadra da polícia', x: 88, y: 16,
        info: 'Na esquadra trabalham os polícias. Cuidam da segurança das pessoas, ajudam no trânsito e ajudam quem se perdeu.',
        curiosidade: 'Nas cidades está sobretudo a PSP; nas aldeias e vilas está sobretudo a GNR.',
        desafio: {
          pergunta: 'Perdeste-te na cidade. A quem podes pedir ajuda?',
          opcoes: ['A um desconhecido num carro', 'A um polícia', 'A ninguém'],
          correta: 1,
          explicacao: 'Boa! Um polícia ajuda-te a encontrar a tua família em segurança.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)'
      },
      {
        id: 'cidade.biblioteca', emoji: '📚', nome: 'Biblioteca', x: 20, y: 48,
        info: 'Na biblioteca há livros, revistas e computadores para todos. Podes ler lá ou levar livros emprestados para casa. Fala-se baixinho para não incomodar os outros.',
        curiosidade: 'Nas bibliotecas municipais podes levar livros emprestados de graça.',
        desafio: {
          pergunta: 'Como se deve falar numa biblioteca?',
          opcoes: ['Aos gritos', 'A cantar', 'Baixinho'],
          correta: 2,
          explicacao: 'Muito bem! Falar baixinho ajuda todos a ler com calma.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S3)'
      },
      {
        id: 'cidade.camara', emoji: '🏛️', nome: 'Câmara municipal', x: 50, y: 44,
        info: 'A câmara municipal cuida do concelho. Trata dos jardins, das ruas, da recolha do lixo e de muitas escolas. É dirigida pelo presidente da câmara.',
        curiosidade: 'O presidente da câmara é escolhido pelas pessoas do concelho, em eleições.',
        desafio: {
          pergunta: 'Quem trata dos jardins e da recolha do lixo no concelho?',
          opcoes: ['A câmara municipal', 'A farmácia', 'Os correios'],
          correta: 0,
          explicacao: 'Exatamente! A câmara municipal cuida de muitos espaços que são de todos.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S3)'
      },
      {
        id: 'cidade.correios', emoji: '📮', nome: 'Correios', x: 80, y: 50,
        info: 'Nos correios enviam-se cartas e encomendas. Os carteiros entregam-nas nas casas. Para a carta chegar, é preciso escrever bem a morada e o código postal.',
        curiosidade: 'O código postal português tem 7 algarismos, como 1000-001.',
        desafio: {
          pergunta: 'Quem entrega as cartas nas casas?',
          opcoes: ['O bombeiro', 'O carteiro', 'O farmacêutico'],
          correta: 1,
          explicacao: 'Muito bem! O carteiro leva as cartas dos correios até às casas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S3)'
      },
      {
        id: 'cidade.farmacia', emoji: '💊', nome: 'Farmácia', x: 12, y: 80,
        info: 'Na farmácia vendem-se medicamentos. O farmacêutico explica como se tomam. Os medicamentos só se tomam com um adulto e como o médico mandar.',
        curiosidade: 'Os antibióticos só servem para algumas doenças e só se tomam quando o médico receita.',
        desafio: {
          pergunta: 'Encontras um medicamento em casa. O que fazes?',
          opcoes: ['Tomo-o sozinho', 'Dou-o a um amigo', 'Não lhe toco e chamo um adulto'],
          correta: 2,
          explicacao: 'Muito bem! Os medicamentos só se tomam com um adulto e quando são precisos.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N11)'
      },
      {
        id: 'cidade.passadeira', emoji: '🚦', nome: 'Passadeira e semáforo', x: 44, y: 80,
        info: 'A passadeira tem riscas brancas e é o sítio certo para atravessar a rua. O semáforo dos peões mostra um boneco verde ou vermelho. Antes de atravessar, olha para os dois lados.',
        curiosidade: 'A passadeira também se chama zebra, por causa das riscas.',
        desafio: {
          pergunta: 'O boneco do semáforo está vermelho. O que fazes?',
          opcoes: ['Espero no passeio', 'Atravesso a correr', 'Atravesso devagar'],
          correta: 0,
          explicacao: 'Muito bem! Com o boneco vermelho, esperas. Atravessas só com o verde e depois de olhar.'
        },
        estatuto: 'revisao', ref: 'AE 1.º ano – revisão'
      },
      {
        id: 'cidade.ecoponto', emoji: '♻️', nome: 'Ecoponto', x: 76, y: 84,
        info: 'No ecoponto separa-se o lixo para reciclar. No amarelo vão as embalagens de plástico e de metal; no azul, o papel e o cartão; no verde, as garrafas e os frascos de vidro.',
        curiosidade: 'As pilhas vão para o pilhão, que é vermelho, e o óleo de cozinha usado vai para o oleão.',
        desafio: {
          pergunta: 'Em que ecoponto pões uma garrafa de vidro?',
          opcoes: ['No amarelo', 'No verde', 'No azul'],
          correta: 1,
          explicacao: 'Exatamente! O vidrão, o ecoponto verde, é para garrafas e frascos de vidro.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT27)'
      }
    ]
  },

  // ───────────────────────── O LABORATÓRIO ─────────────────────────
  {
    id: 'laboratorio',
    nome: 'O laboratório',
    emoji: '🔬',
    cena: 'interior',
    tema: 'em.materiais',
    intro: 'Bem-vindo ao laboratório! Aqui os cientistas observam, medem e registam. Conhece os instrumentos.',
    itens: [
      {
        id: 'laboratorio.bata', emoji: '🥽', nome: 'Bata e óculos de proteção', x: 12, y: 18,
        info: 'No laboratório usa-se uma bata para proteger a roupa e óculos para proteger os olhos. As experiências fazem-se sempre com um adulto.',
        curiosidade: 'Os cientistas também usam luvas, conforme a experiência que fazem.',
        desafio: {
          pergunta: 'Para que servem os óculos de proteção?',
          opcoes: ['Para ver melhor ao longe', 'Para proteger os olhos', 'Para ficar mais bonito'],
          correta: 1,
          explicacao: 'Muito bem! Os óculos de proteção protegem os olhos durante as experiências.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)'
      },
      {
        id: 'laboratorio.lupa', emoji: '🔍', nome: 'Lupa', x: 38, y: 14,
        info: 'A lupa faz as coisas parecerem maiores. Serve para observar insetos, folhas e pedras com pormenor.',
        curiosidade: 'Uma gota de água pode funcionar como uma pequena lupa.',
        desafio: {
          pergunta: 'Para que serve a lupa?',
          opcoes: ['Para ver as coisas maiores', 'Para medir a temperatura', 'Para pesar'],
          correta: 0,
          explicacao: 'Exatamente! Com a lupa vês os pormenores das coisas pequenas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.termometro', emoji: '🌡️', nome: 'Termómetro', x: 64, y: 20,
        info: 'O termómetro mede a temperatura: se uma coisa está quente ou fria. A temperatura mede-se em graus Celsius (°C).',
        curiosidade: 'A água pura transforma-se em gelo aos 0 °C.',
        desafio: {
          pergunta: 'Que instrumento mede a temperatura?',
          opcoes: ['A balança', 'A ampulheta', 'O termómetro'],
          correta: 2,
          explicacao: 'Muito bem! O termómetro diz-nos se está quente ou frio.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.balanca', emoji: '⚖️', nome: 'Balança', x: 88, y: 16,
        info: 'A balança serve para pesar, ou seja, medir a massa. Mede-se em quilogramas (kg) e gramas (g).',
        curiosidade: 'Um quilo de algodão pesa o mesmo que um quilo de ferro!',
        desafio: {
          pergunta: 'O que mede a balança?',
          opcoes: ['O tempo', 'A massa', 'A temperatura'],
          correta: 1,
          explicacao: 'Boa! A balança mede a massa, em quilogramas e gramas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.copo_medidor', emoji: '🧪', nome: 'Copo medidor', x: 22, y: 46,
        info: 'O copo medidor tem marcas que mostram quanto líquido tem. Serve para medir a quantidade de água, leite ou outros líquidos, em litros e mililitros.',
        curiosidade: 'Um litro é igual a mil mililitros.',
        desafio: {
          pergunta: 'O que podes medir com um copo medidor?',
          opcoes: ['A quantidade de água', 'O comprimento de uma mesa', 'A temperatura do ar'],
          correta: 0,
          explicacao: 'Muito bem! O copo medidor mede a quantidade de líquido.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.iman', emoji: '🧲', nome: 'Íman', x: 52, y: 42,
        info: 'O íman atrai objetos de ferro, como clipes e pregos. Não atrai madeira, plástico, papel nem vidro.',
        curiosidade: 'A Terra funciona como um íman gigante; é por isso que a agulha da bússola aponta para norte.',
        desafio: {
          pergunta: 'Qual destes objetos é atraído pelo íman?',
          opcoes: ['Uma borracha', 'Um lápis de madeira', 'Um clipe de ferro'],
          correta: 2,
          explicacao: 'Exatamente! O íman atrai o ferro, e o clipe é de ferro.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.ampulheta', emoji: '⏳', nome: 'Ampulheta', x: 82, y: 50,
        info: 'A ampulheta mede o tempo. A areia passa devagar de cima para baixo. Quando toda a areia cai, passou um certo tempo.',
        curiosidade: 'Antigamente, os marinheiros usavam ampulhetas para medir o tempo nos navios.',
        desafio: {
          pergunta: 'O que mede a ampulheta?',
          opcoes: ['O tempo', 'O peso', 'O calor'],
          correta: 0,
          explicacao: 'Muito bem! A ampulheta mede o tempo com a areia a cair.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.gelo', emoji: '🧊', nome: 'Cubo de gelo', x: 12, y: 80,
        info: 'O gelo é água no estado sólido. Com calor, o gelo derrete e fica líquido: é a fusão. Se pusermos água no congelador, ela fica gelo: é a solidificação.',
        curiosidade: 'O gelo flutua na água, por isso os icebergues não vão ao fundo.',
        desafio: {
          pergunta: 'O gelo derrete e fica água líquida. Como se chama esta mudança?',
          opcoes: ['Evaporação', 'Fusão', 'Condensação'],
          correta: 1,
          explicacao: 'Boa! Quando um sólido passa a líquido, chama-se fusão.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N16)'
      },
      {
        id: 'laboratorio.caderno', emoji: '📓', nome: 'Caderno de registos', x: 44, y: 78,
        info: 'No caderno de registos o cientista escreve a pergunta, o que acha que vai acontecer e o que observou. Assim pode comparar e tirar conclusões.',
        curiosidade: 'Os cientistas repetem as experiências várias vezes para ter a certeza dos resultados.',
        desafio: {
          pergunta: 'Antes de fazer uma experiência, o que é bom escrever?',
          opcoes: ['Nada', 'O nome de um filme', 'O que achamos que vai acontecer'],
          correta: 2,
          explicacao: 'Muito bem! Isso chama-se hipótese: depois comparamos com o que aconteceu.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)'
      },
      {
        id: 'laboratorio.microscopio', emoji: '🔬', nome: 'Microscópio', x: 76, y: 84,
        info: 'O microscópio aumenta muito mais do que a lupa. Permite ver seres e coisas tão pequenas que os nossos olhos não conseguem ver.',
        curiosidade: 'Numa gota de água de um charco podem viver muitos seres minúsculos.',
        desafio: {
          pergunta: 'O que aumenta mais: a lupa ou o microscópio?',
          opcoes: ['O microscópio', 'A lupa', 'Aumentam o mesmo'],
          correta: 0,
          explicacao: 'Exatamente! O microscópio deixa-nos ver coisas minúsculas.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      }
    ]
  },

  // ───────────────────────── A ESCOLA ─────────────────────────
  {
    id: 'escola',
    nome: 'A escola',
    emoji: '🏫',
    cena: 'interior',
    tema: 'em.familia',
    intro: 'Esta é a escola! Conhece os seus espaços, as pessoas que lá trabalham e as regras para vivermos bem juntos.',
    itens: [
      {
        id: 'escola.sala', emoji: '🪑', nome: 'Sala de aula', x: 14, y: 20,
        info: 'Na sala de aula aprendemos a ler, a escrever, a contar e a conhecer o mundo. Cada aluno tem o seu lugar e cuida do material.',
        curiosidade: 'Antigamente, os alunos escreviam em pequenas lousas de ardósia em vez de cadernos.',
        desafio: {
          pergunta: 'Na sala de aula, queres falar. O que fazes?',
          opcoes: ['Grito o mais alto possível', 'Levanto o braço e espero a minha vez', 'Falo ao mesmo tempo que os outros'],
          correta: 1,
          explicacao: 'Muito bem! Levantar o braço deixa todos falarem e ouvirem.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S5)'
      },
      {
        id: 'escola.professora', emoji: '👩‍🏫', nome: 'Professora', x: 45, y: 16,
        info: 'A professora ou o professor ensina e ajuda os alunos a aprender. Também ajuda a resolver problemas na turma.',
        curiosidade: 'Todas as crianças têm direito à educação: é um dos direitos da Convenção sobre os Direitos da Criança.',
        desafio: {
          pergunta: 'Todas as crianças têm direito a…',
          opcoes: ['ir à escola', 'trabalhar numa fábrica', 'não ter casa'],
          correta: 0,
          explicacao: 'Exatamente! Aprender é um direito de todas as crianças.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S7)'
      },
      {
        id: 'escola.assistente', emoji: '🧹', nome: 'Assistente operacional', x: 80, y: 22,
        info: 'Os assistentes operacionais cuidam da escola e dos alunos. Ajudam no recreio e no refeitório, e mantêm a escola limpa e segura.',
        curiosidade: 'Na escola trabalham muitas pessoas diferentes, e todas fazem parte da comunidade escolar.',
        desafio: {
          pergunta: 'Quem também faz parte da comunidade escolar?',
          opcoes: ['Só os alunos', 'Só os professores', 'Alunos, professores, assistentes e famílias'],
          correta: 2,
          explicacao: 'Muito bem! A escola é feita por muitas pessoas que trabalham juntas.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S5)'
      },
      {
        id: 'escola.recreio', emoji: '⚽', nome: 'Recreio', x: 20, y: 50,
        info: 'No recreio brincamos, corremos e fazemos amigos. Há regras: esperar a vez, partilhar os brinquedos e não magoar ninguém.',
        curiosidade: 'Correr e saltar no recreio faz o coração bater mais depressa e deixa os músculos mais fortes.',
        desafio: {
          pergunta: 'Tu e um colega querem a mesma bola. Qual é a melhor solução?',
          opcoes: ['Tirar-lhe a bola à força', 'Combinar jogar os dois juntos', 'Ir embora zangado'],
          correta: 1,
          explicacao: 'Boa! Conversar e combinar resolve os conflitos sem ninguém ficar magoado.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S4)'
      },
      {
        id: 'escola.refeitorio', emoji: '🍲', nome: 'Refeitório', x: 52, y: 52,
        info: 'No refeitório almoçamos. Antes de comer, lavamos as mãos. Uma refeição equilibrada tem sopa, legumes e fruta.',
        curiosidade: 'Na escola, o almoço começa com sopa, cheia de legumes.',
        desafio: {
          pergunta: 'O que deves fazer antes de comer?',
          opcoes: ['Lavar as mãos', 'Correr no recreio', 'Brincar com terra'],
          correta: 0,
          explicacao: 'Muito bem! Lavar as mãos afasta os micróbios.'
        },
        estatuto: 'revisao', ref: 'AE 1.º ano – revisão'
      },
      {
        id: 'escola.ginasio', emoji: '🤸', nome: 'Ginásio', x: 84, y: 54,
        info: 'No ginásio fazemos educação física: corremos, saltamos e jogamos. A atividade física ajuda os ossos e os músculos a crescer fortes.',
        curiosidade: 'Beber água durante o exercício ajuda o corpo a não aquecer demasiado.',
        desafio: {
          pergunta: 'Porque é bom fazer exercício?',
          opcoes: ['Deixa-nos mais cansados para sempre', 'Faz mal ao coração', 'Ajuda os músculos e os ossos'],
          correta: 2,
          explicacao: 'Exatamente! Mexer o corpo deixa os músculos, os ossos e o coração mais fortes.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N9)'
      },
      {
        id: 'escola.biblioteca', emoji: '📖', nome: 'Biblioteca escolar', x: 12, y: 82,
        info: 'Na biblioteca da escola há livros para ler e computadores para pesquisar. Os livros tratam-se com cuidado e devolvem-se a tempo.',
        curiosidade: 'Os livros de papel e os computadores são dois modos diferentes de encontrar informação.',
        desafio: {
          pergunta: 'Qual destas é uma vantagem dos livros de papel?',
          opcoes: ['Precisam sempre de eletricidade', 'Leem-se sem bateria nem internet', 'Só se leem na escola'],
          correta: 1,
          explicacao: 'Muito bem! Um livro de papel lê-se em qualquer lado, sem bateria.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Tecnologia (T20)'
      },
      {
        id: 'escola.simulacro', emoji: '🚨', nome: 'Simulacro', x: 46, y: 84,
        info: 'Num simulacro treinamos o que fazer numa emergência. Saímos em fila, com calma, e vamos para o ponto de encontro.',
        curiosidade: 'Num sismo, lembra-te: baixar, proteger e aguardar, por exemplo debaixo de uma mesa.',
        desafio: {
          pergunta: 'Num simulacro de incêndio, como saímos da sala?',
          opcoes: ['Em fila e com calma', 'A correr e a empurrar', 'Ficamos escondidos'],
          correta: 0,
          explicacao: 'Muito bem! Sair em fila e com calma é a forma mais segura.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)'
      },
      {
        id: 'escola.horta', emoji: '🌱', nome: 'Horta da escola', x: 82, y: 86,
        info: 'Em muitas escolas há uma horta. Os alunos semeiam, regam e veem as plantas crescer. Aprendem a cuidar da natureza.',
        curiosidade: 'Os restos de fruta e de legumes podem virar adubo para a horta, num compostor.',
        desafio: {
          pergunta: 'O que precisa uma planta da horta para crescer?',
          opcoes: ['Só escuro', 'Água, luz e terra', 'Só vento'],
          correta: 1,
          explicacao: 'Exatamente! Água, luz e terra boa ajudam a planta a crescer.'
        },
        estatuto: 'revisao', ref: 'AE 1.º ano – revisão'
      }
    ]
  },

  // ───────────────────────── O JARDIM ─────────────────────────
  {
    id: 'jardim',
    nome: 'O jardim',
    emoji: '🌻',
    cena: 'ceu',
    tema: 'em.plantas',
    intro: 'Bem-vindo ao jardim! Olha bem: há flores, folhas e muitos pequenos animais.',
    itens: [
      {
        id: 'jardim.girassol', emoji: '🌻', nome: 'Girassol', x: 14, y: 20,
        info: 'O girassol é uma planta com raiz, caule, folhas e uma grande flor amarela. A raiz prende a planta à terra e absorve água. O caule segura a flor e as folhas.',
        curiosidade: 'Quando é jovem, a flor do girassol vira-se para seguir o Sol.',
        desafio: {
          pergunta: 'Que parte da planta absorve água da terra?',
          opcoes: ['A flor', 'A folha', 'A raiz'],
          correta: 2,
          explicacao: 'Muito bem! A raiz bebe a água da terra e prende a planta.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'jardim.folha', emoji: '🍁', nome: 'Folha', x: 45, y: 16,
        info: 'As folhas usam a luz do Sol para fazer o alimento da planta. Há árvores de folha caduca, que perdem as folhas no outono, e de folha persistente, que as têm todo o ano.',
        curiosidade: 'No outono, muitas folhas ficam amarelas, laranja e vermelhas porque perdem a cor verde.',
        desafio: {
          pergunta: 'Uma árvore que tem folhas o ano todo tem folha…',
          opcoes: ['persistente', 'caduca', 'seca'],
          correta: 0,
          explicacao: 'Exatamente! Folha persistente é a que fica na árvore todo o ano.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'jardim.semente', emoji: '🌱', nome: 'Semente', x: 80, y: 22,
        info: 'Da semente nasce uma nova planta. Com água, ar e uma temperatura amena, a semente germina. Primeiro sai a raiz e depois o caule com as primeiras folhas.',
        curiosidade: 'Algumas sementes conseguem esperar muitos anos até germinar.',
        desafio: {
          pergunta: 'Quando a semente germina, o que sai primeiro?',
          opcoes: ['A flor', 'A raiz', 'O fruto'],
          correta: 1,
          explicacao: 'Muito bem! Primeiro sai a raiz, para a planta beber água.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'jardim.abelha', emoji: '🐝', nome: 'Abelha', x: 20, y: 50,
        info: 'A abelha é um inseto: tem seis patas. Visita as flores para recolher néctar e pólen. Ao passar de flor em flor, leva pólen e ajuda as plantas a fazer frutos e sementes.',
        curiosidade: 'As abelhas fazem uma dança para mostrar às outras onde há flores.',
        desafio: {
          pergunta: 'Como ajudam as abelhas as plantas?',
          opcoes: ['Comem as folhas', 'Cortam os caules', 'Levam pólen de flor em flor'],
          correta: 2,
          explicacao: 'Boa! Ao levar pólen, as abelhas ajudam as flores a dar frutos. Chama-se polinização.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'jardim.borboleta', emoji: '🦋', nome: 'Borboleta', x: 52, y: 52,
        info: 'A borboleta é um inseto que muda muito ao longo da vida: ovo, lagarta, crisálida e borboleta. Bebe o néctar das flores e também ajuda na polinização.',
        curiosidade: 'As borboletas sentem o sabor das coisas com as patas.',
        desafio: {
          pergunta: 'O que vem depois da lagarta?',
          opcoes: ['A crisálida', 'O ovo', 'A semente'],
          correta: 0,
          explicacao: 'Exatamente! A lagarta transforma-se em crisálida e depois em borboleta.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'jardim.joaninha', emoji: '🐞', nome: 'Joaninha', x: 84, y: 54,
        info: 'A joaninha é um inseto com seis patas e asas vermelhas com pintas pretas. Come pulgões, pequenos insetos que estragam as plantas.',
        curiosidade: 'O número de pintas da joaninha não diz a idade dela.',
        desafio: {
          pergunta: 'Porque é que a joaninha é amiga do jardim?',
          opcoes: ['Come as flores', 'Come os pulgões que estragam as plantas', 'Faz mel'],
          correta: 1,
          explicacao: 'Muito bem! A joaninha protege as plantas ao comer os pulgões.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N18)'
      },
      {
        id: 'jardim.minhoca', emoji: '🪱', nome: 'Minhoca', x: 12, y: 82,
        info: 'A minhoca vive debaixo da terra. Não tem patas nem ossos e desloca-se a rastejar. Come restos de plantas e deixa a terra mais fofa e rica.',
        curiosidade: 'A minhoca respira pela pele, por isso precisa de terra húmida.',
        desafio: {
          pergunta: 'Como se desloca a minhoca?',
          opcoes: ['A voar', 'A saltar', 'A rastejar'],
          correta: 2,
          explicacao: 'Boa! A minhoca não tem patas e desloca-se a rastejar.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'jardim.caracol', emoji: '🐌', nome: 'Caracol', x: 46, y: 84,
        info: 'O caracol tem o corpo mole, protegido por uma concha. Desloca-se a rastejar e deixa um rasto de baba. Come folhas e aparece mais depois da chuva.',
        curiosidade: 'O caracol tem milhares de dentes minúsculos na boca.',
        desafio: {
          pergunta: 'O que protege o corpo mole do caracol?',
          opcoes: ['A concha', 'As penas', 'As escamas'],
          correta: 0,
          explicacao: 'Muito bem! O caracol esconde-se dentro da concha para se proteger.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      },
      {
        id: 'jardim.aranha', emoji: '🕷️', nome: 'Aranha', x: 82, y: 86,
        info: 'A aranha tem oito patas, por isso não é um inseto. Faz teias de seda para apanhar insetos, que são o seu alimento.',
        curiosidade: 'A seda da teia de aranha é muito resistente para ser tão fina.',
        desafio: {
          pergunta: 'Quantas patas tem a aranha?',
          opcoes: ['Seis', 'Oito', 'Quatro'],
          correta: 1,
          explicacao: 'Exatamente! A aranha tem oito patas; os insetos têm seis.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N17)'
      }
    ]
  },

  // ───────────────────────── PORTUGAL ─────────────────────────
  {
    id: 'portugal',
    nome: 'Portugal',
    emoji: '🇵🇹',
    cena: 'mapa',
    tema: 'em.portugal',
    intro: 'Vamos viajar por Portugal! Toca nas regiões e descobre paisagens, tradições e animais.',
    itens: [
      {
        id: 'portugal.norte', emoji: '🍇', nome: 'Norte', regiao: 'norte',
        info: 'No Norte corre o rio Douro, com vinhas plantadas em degraus nas encostas, chamados socalcos. O Porto é a maior cidade do Norte.',
        curiosidade: 'A paisagem das vinhas do Alto Douro é Património Mundial.',
        desafio: {
          pergunta: 'Que rio passa no Norte, entre vinhas em socalcos?',
          opcoes: ['O rio Douro', 'O rio Guadiana', 'O rio Sado'],
          correta: 0,
          explicacao: 'Muito bem! O rio Douro atravessa o Norte até ao Porto.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.centro', emoji: '🏔️', nome: 'Centro', regiao: 'centro',
        info: 'No Centro fica a Serra da Estrela, onde muitas vezes neva no inverno. Lá vive o cão da Serra da Estrela, que guarda os rebanhos de ovelhas.',
        curiosidade: 'A Serra da Estrela tem o ponto mais alto de Portugal continental.',
        desafio: {
          pergunta: 'Que queijo famoso vem da região da Serra da Estrela?',
          opcoes: ['Queijo de cabra dos Açores', 'Queijo da Serra da Estrela', 'Queijo da Madeira'],
          correta: 1,
          explicacao: 'Exatamente! O queijo da Serra da Estrela é feito com leite de ovelha.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.lisboa', emoji: '🏰', nome: 'Lisboa', regiao: 'lisboa',
        info: 'Lisboa é a capital de Portugal. Fica junto ao rio Tejo. Tem monumentos famosos, como a Torre de Belém.',
        curiosidade: 'Nos Santos Populares, em junho, Lisboa enche-se de marchas, manjericos e sardinhas assadas.',
        desafio: {
          pergunta: 'Qual é a capital de Portugal?',
          opcoes: ['Porto', 'Faro', 'Lisboa'],
          correta: 2,
          explicacao: 'Muito bem! Lisboa é a capital de Portugal.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.alentejo', emoji: '🐖', nome: 'Alentejo', regiao: 'alentejo',
        info: 'O Alentejo tem grandes planícies e verões muito quentes. Lá há o montado: campos com sobreiros e azinheiras. O porco alentejano come as bolotas destas árvores.',
        curiosidade: 'O cante alentejano é Património Cultural Imaterial da Humanidade.',
        desafio: {
          pergunta: 'Que árvores formam o montado alentejano?',
          opcoes: ['Sobreiros e azinheiras', 'Palmeiras e bananeiras', 'Macieiras e pereiras'],
          correta: 0,
          explicacao: 'Boa! O montado tem sobreiros e azinheiras, que dão bolotas.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.algarve', emoji: '🏖️', nome: 'Algarve', regiao: 'algarve',
        info: 'O Algarve fica no sul de Portugal continental. Tem praias de areia dourada e falésias junto ao mar. No inverno, as amendoeiras enchem-se de flores brancas.',
        curiosidade: 'O Cabo de São Vicente, no Algarve, é a ponta sudoeste da Europa continental.',
        desafio: {
          pergunta: 'Que paisagem é típica do Algarve?',
          opcoes: ['Montanhas com neve todo o ano', 'Praias e falésias', 'Florestas geladas'],
          correta: 1,
          explicacao: 'Exatamente! O Algarve é famoso pelas praias e pelas falésias.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.acores', emoji: '🌋', nome: 'Açores', regiao: 'acores',
        info: 'O arquipélago dos Açores tem 9 ilhas, no meio do oceano Atlântico. As ilhas nasceram de vulcões. Têm lagoas, prados verdes e muitas vacas.',
        curiosidade: 'A montanha do Pico, nos Açores, é a montanha mais alta de Portugal.',
        desafio: {
          pergunta: 'Quantas ilhas tem o arquipélago dos Açores?',
          opcoes: ['2', '5', '9'],
          correta: 2,
          explicacao: 'Muito bem! Os Açores têm 9 ilhas de origem vulcânica.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.madeira', emoji: '🌿', nome: 'Madeira', regiao: 'madeira',
        info: 'O arquipélago da Madeira tem duas ilhas habitadas: a Madeira e o Porto Santo. Na Madeira há a floresta Laurissilva, muito antiga e verde.',
        curiosidade: 'A floresta Laurissilva da Madeira é Património Mundial.',
        desafio: {
          pergunta: 'Que floresta, Património Mundial, existe na Madeira?',
          opcoes: ['A Laurissilva', 'A Amazónia', 'O montado'],
          correta: 0,
          explicacao: 'Boa! A Laurissilva é uma floresta muito antiga e protegida.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'portugal.oceano', emoji: '🌊', nome: 'Oceano Atlântico', regiao: 'oceano',
        info: 'Portugal continental é banhado pelo oceano Atlântico, a oeste e a sul. Os Açores e a Madeira ficam no meio deste oceano.',
        curiosidade: 'Portugal tem uma enorme área de mar, muito maior do que a sua área de terra.',
        desafio: {
          pergunta: 'Que oceano banha Portugal?',
          opcoes: ['O oceano Pacífico', 'O oceano Atlântico', 'O oceano Índico'],
          correta: 1,
          explicacao: 'Muito bem! Portugal é banhado pelo oceano Atlântico.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N14)'
      },
      {
        id: 'portugal.espanha', emoji: '🇪🇸', nome: 'Espanha', regiao: 'espanha',
        info: 'Espanha é o único país que faz fronteira com Portugal continental, a norte e a leste. Juntos, Portugal e Espanha formam a Península Ibérica.',
        curiosidade: 'A fronteira entre Portugal e Espanha é uma das mais antigas da Europa: tem mais de 700 anos.',
        desafio: {
          pergunta: 'Com que país faz fronteira Portugal continental?',
          opcoes: ['França', 'Itália', 'Espanha'],
          correta: 2,
          explicacao: 'Exatamente! Portugal continental só faz fronteira com Espanha.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N14)'
      },
      {
        id: 'portugal.continente', emoji: '🗺️', nome: 'Portugal na Europa', regiao: 'continente',
        info: 'Portugal fica no continente europeu, no extremo oeste da Europa. É formado por Portugal continental e pelas regiões autónomas dos Açores e da Madeira.',
        curiosidade: 'O Cabo da Roca, perto de Lisboa, é o ponto mais a oeste da Europa continental.',
        desafio: {
          pergunta: 'Em que continente fica Portugal?',
          opcoes: ['Europa', 'África', 'América'],
          correta: 0,
          explicacao: 'Muito bem! Portugal fica na Europa, junto ao oceano Atlântico.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N14)'
      }
    ]
  },

  // ───────────────────────── O PLANETA TERRA ─────────────────────────
  {
    id: 'terra',
    nome: 'O planeta Terra',
    emoji: '🌍',
    cena: 'espaco',
    tema: 'em.ambiente',
    intro: 'Olá, explorador! Esta é a Terra, a nossa casa. Vamos descobrir os seus segredos e como cuidar dela.',
    itens: [
      {
        id: 'terra.sol', emoji: '☀️', nome: 'Sol', x: 12, y: 18,
        info: 'O Sol é uma estrela. Dá-nos luz e calor, e sem ele não havia vida na Terra. Nunca se deve olhar diretamente para o Sol.',
        curiosidade: 'O Sol é tão grande que cabiam lá dentro mais de um milhão de Terras.',
        desafio: {
          pergunta: 'O Sol é…',
          opcoes: ['um planeta', 'uma estrela', 'uma lua'],
          correta: 1,
          explicacao: 'Muito bem! O Sol é a estrela mais perto de nós.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'terra.lua', emoji: '🌙', nome: 'Lua', x: 88, y: 16,
        info: 'A Lua anda à volta da Terra. Não tem luz própria: brilha porque reflete a luz do Sol. Ao longo do mês, parece mudar de forma.',
        curiosidade: 'Em 1969, pessoas caminharam na Lua pela primeira vez.',
        desafio: {
          pergunta: 'Porque é que a Lua brilha?',
          opcoes: ['Reflete a luz do Sol', 'Tem luz própria', 'Tem lâmpadas'],
          correta: 0,
          explicacao: 'Exatamente! A Lua funciona como um espelho da luz do Sol.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'terra.dia_noite', emoji: '🌗', nome: 'Dia e noite', x: 50, y: 14,
        info: 'A Terra está sempre a rodar sobre si própria. O lado virado para o Sol tem dia; o outro lado tem noite. Uma volta completa demora cerca de 24 horas.',
        curiosidade: 'Enquanto tu dormes, do outro lado da Terra há crianças a ir para a escola.',
        desafio: {
          pergunta: 'Quanto tempo demora a Terra a dar uma volta sobre si própria?',
          opcoes: ['Uma semana', 'Um ano', 'Cerca de 24 horas'],
          correta: 2,
          explicacao: 'Muito bem! Uma volta da Terra sobre si própria é um dia: cerca de 24 horas.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'terra.estacoes', emoji: '🍂', nome: 'Estações do ano', x: 22, y: 46,
        info: 'Há quatro estações: primavera, verão, outono e inverno. Em Portugal, o verão é quente e seco e o inverno é mais frio e chuvoso. No outono, muitas árvores perdem as folhas.',
        curiosidade: 'Quando é verão em Portugal, é inverno na Austrália.',
        desafio: {
          pergunta: 'Por volta de que dia começa a primavera?',
          opcoes: ['21 de junho', '21 de março', '21 de dezembro'],
          correta: 1,
          explicacao: 'Boa! A primavera começa por volta de 21 de março.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N15)'
      },
      {
        id: 'terra.ciclo_agua', emoji: '🌧️', nome: 'Ciclo da água', x: 52, y: 42,
        info: 'O Sol aquece a água do mar e dos rios, e ela evapora. No céu, o vapor arrefece e condensa-se em gotinhas que formam as nuvens. Depois a água cai como chuva.',
        curiosidade: 'A água da Terra é sempre a mesma: anda neste ciclo há milhões de anos.',
        desafio: {
          pergunta: 'Como se chama a passagem da água líquida a vapor?',
          opcoes: ['Evaporação', 'Solidificação', 'Fusão'],
          correta: 0,
          explicacao: 'Muito bem! Com o calor, a água líquida evapora e passa a vapor.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N16)'
      },
      {
        id: 'terra.oceanos', emoji: '🌊', nome: 'Oceanos', x: 82, y: 50,
        info: 'A maior parte da Terra está coberta de água salgada: os oceanos. Por isso, vista do espaço, a Terra parece azul.',
        curiosidade: 'O oceano Pacífico é o maior de todos: é maior do que todos os continentes juntos.',
        desafio: {
          pergunta: 'Porque é que a Terra parece azul vista do espaço?',
          opcoes: ['Porque é pintada', 'Por causa das nuvens', 'Por causa dos oceanos'],
          correta: 2,
          explicacao: 'Exatamente! Os oceanos cobrem a maior parte da Terra.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'terra.continentes', emoji: '🗺️', nome: 'Continentes', x: 12, y: 78,
        info: 'Os continentes são as grandes porções de terra do planeta, como a Europa, a África, a Ásia e a América. Portugal fica na Europa.',
        curiosidade: 'A Ásia é o maior continente do mundo.',
        desafio: {
          pergunta: 'Em que continente vives, se vives em Portugal?',
          opcoes: ['Ásia', 'Europa', 'Oceânia'],
          correta: 1,
          explicacao: 'Muito bem! Portugal fica na Europa.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N14)'
      },
      {
        id: 'terra.agua', emoji: '🚰', nome: 'Água para beber', x: 40, y: 80,
        info: 'A água, o ar e o solo são bens de todos e temos de os proteger. Para poupar água, fecha a torneira enquanto lavas os dentes.',
        curiosidade: 'Só uma pequena parte da água da Terra é doce e boa para beber.',
        desafio: {
          pergunta: 'Como podes poupar água?',
          opcoes: ['Fechar a torneira ao lavar os dentes', 'Deixar a torneira aberta', 'Tomar banhos muito longos'],
          correta: 0,
          explicacao: 'Boa! Cada gota conta. Fechar a torneira poupa muita água.'
        },
        estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT26)'
      },
      {
        id: 'terra.poluicao', emoji: '🏭', nome: 'Poluição', x: 66, y: 84,
        info: 'A poluição é sujidade que faz mal ao ar, à água e ao solo. O fumo dos carros e das fábricas polui o ar. O lixo deitado ao chão polui a terra e os rios.',
        curiosidade: 'As árvores ajudam a limpar o ar que respiramos.',
        desafio: {
          pergunta: 'Qual destas ações ajuda a poluir menos o ar?',
          opcoes: ['Queimar lixo', 'Deixar o carro ligado parado', 'Ir a pé ou de bicicleta'],
          correta: 2,
          explicacao: 'Muito bem! Andar a pé ou de bicicleta não deita fumo para o ar.'
        },
        estatuto: 'enriquecimento', ref: 'Enriquecimento'
      },
      {
        id: 'terra.tres_r', emoji: '♻️', nome: 'Os três R', x: 90, y: 84,
        info: 'Para proteger o planeta, seguimos os três R: reduzir, reutilizar e reciclar. Reduzir é gastar menos; reutilizar é usar outra vez; reciclar é separar o lixo no ecoponto.',
        curiosidade: 'Uma garrafa de vidro pode ser reciclada muitas e muitas vezes.',
        desafio: {
          pergunta: 'Usar um frasco vazio para guardar lápis é…',
          opcoes: ['reciclar', 'reutilizar', 'poluir'],
          correta: 1,
          explicacao: 'Exatamente! Dar uma nova utilidade a um objeto é reutilizar.'
        },
        estatuto: 'revisao', ref: 'AE 1.º ano – revisão'
      }
    ]
  }
];
