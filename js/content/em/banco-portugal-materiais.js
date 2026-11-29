// Banco de Estudo do Meio (2.º ano): temas em.portugal e em.materiais.
// Referencial: AE de Estudo do Meio, 2.º ano (2018). Português europeu (AO 1990).

// ---------- Bases (domínio, estatuto e referência) ----------
const PT = { tema: 'em.portugal' };
const MT = { tema: 'em.materiais' };

const N14 = { dominio: 'Natureza', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N14)' };
const N13 = { dominio: 'Natureza', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N13)' };
const N12 = { dominio: 'Natureza', estatuto: 'AE', ref: 'AE 2.º ano – Natureza (N12)' };
const S3 = { dominio: 'Sociedade', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade (S3)' };
const T20 = { dominio: 'Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Tecnologia (T20)' };
const T21 = { dominio: 'Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Tecnologia (T21)' };
const SNT22 = { dominio: 'Sociedade/Natureza/Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT22)' };
const SNT24 = { dominio: 'Sociedade/Natureza/Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT24)' };
const SNT28 = { dominio: 'Sociedade/Natureza/Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT28)' };
const SNT29 = { dominio: 'Sociedade/Natureza/Tecnologia', estatuto: 'AE', ref: 'AE 2.º ano – Sociedade/Natureza/Tecnologia (SNT29)' };
const REV_SOC = { dominio: 'Sociedade', estatuto: 'revisao', ref: 'AE 1.º ano – revisão' };
const REV_MAT = { dominio: 'Tecnologia', estatuto: 'revisao', ref: 'AE 1.º ano – revisão' };
const ENR_PT = { dominio: 'Natureza', estatuto: 'enriquecimento', ref: 'Enriquecimento' };
const ENR_SOC = { dominio: 'Sociedade', estatuto: 'enriquecimento', ref: 'Enriquecimento' };
const ENR_TEC = { dominio: 'Tecnologia', estatuto: 'enriquecimento', ref: 'Enriquecimento' };

const LOC = 'Portugal na Europa e no Mundo';
const REG = 'Continente, Açores e Madeira';
const MAP = 'Mapas, plantas e pontos cardeais';
const ITI = 'Itinerários do quotidiano';
const SIMB = 'Símbolos nacionais';
const CID = 'Capital e cidades';
const TRA = 'Meios de transporte';
const COM = 'Meios de comunicação e informação';
const ESP = 'Espaços públicos';

const MAT = 'Materiais e propriedades';
const AQ = 'Aquecimento e arrefecimento';
const OBJ = 'Objetos tecnológicos';
const VD = 'Vantagens e desvantagens da tecnologia';
const DIG = 'Uso seguro de dispositivos digitais';
const EMB = 'Símbolos nas embalagens';
const CIE = 'Perguntas e hipóteses';

export const ITENS = [
  // =====================================================================
  // em.portugal
  // =====================================================================
  {
    ...PT, ...N14, id: 'em.portugal.001', subtema: LOC,
    objetivo: 'Identificar Portugal continental num mapa da Península Ibérica.',
    nivel: 1, tipo: 'mapa',
    enunciado: 'Que parte do mapa está destacada?',
    visual: { kind: 'ptmap', destaque: 'continente' },
    opcoes: ['Espanha', 'Portugal continental', 'Ilhas dos Açores', 'Ilha da Madeira'], correta: 1,
    pista: 'É o país onde vives, junto ao mar.',
    explicacao: 'Muito bem! A parte destacada é Portugal continental, a parte de Portugal que fica na Europa, ao lado de Espanha.',
    explicacao2: 'Portugal continental é como um retângulo comprido encostado ao mar, do lado esquerdo da Península Ibérica.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.002', subtema: 'Fronteiras',
    objetivo: 'Reconhecer Espanha como o único país vizinho de Portugal.',
    nivel: 1, tipo: 'mapa',
    enunciado: 'O país destacado é o único vizinho de Portugal. Que país é?',
    visual: { kind: 'ptmap', destaque: 'espanha' },
    opcoes: ['Espanha', 'França', 'Marrocos'], correta: 0,
    pista: 'Em português, os habitantes deste país chamam-se espanhóis.',
    explicacao: 'Isso mesmo! Espanha é o único país que faz fronteira com Portugal.',
    explicacao2: 'Se fores de carro de Portugal para outro país, a primeira fronteira que atravessas é sempre a de Espanha.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.003', subtema: 'Fronteiras',
    objetivo: 'Identificar o oceano Atlântico como o oceano que banha Portugal.',
    nivel: 1, tipo: 'mapa',
    enunciado: 'A parte azul destacada banha a costa de Portugal. O que é?',
    visual: { kind: 'ptmap', destaque: 'oceano' },
    opcoes: ['Um rio', 'O oceano Atlântico', 'Um lago'], correta: 1,
    pista: 'É muito, muito grande e tem água salgada.',
    explicacao: 'Exatamente! É o oceano Atlântico, que banha a costa de Portugal.',
    explicacao2: 'Quando vais à praia em Portugal, a água do mar que vês é do oceano Atlântico.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.004', subtema: REG,
    objetivo: 'Identificar o arquipélago dos Açores num mapa.',
    nivel: 2, tipo: 'mapa',
    enunciado: 'Que região autónoma está destacada no mapa?',
    visual: { kind: 'ptmap', destaque: 'acores' },
    opcoes: ['Madeira', 'Algarve', 'Açores'], correta: 2,
    pista: 'É um grupo de nove ilhas no meio do oceano.',
    explicacao: 'Boa! Estão destacados os Açores, um arquipélago de nove ilhas no oceano Atlântico.',
    explicacao2: 'Os Açores são as ilhas de Portugal que ficam mais longe do continente, no meio do Atlântico.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.005', subtema: REG,
    objetivo: 'Identificar o arquipélago da Madeira num mapa.',
    nivel: 2, tipo: 'mapa',
    enunciado: 'Que região autónoma está destacada no mapa?',
    visual: { kind: 'ptmap', destaque: 'madeira' },
    opcoes: ['Madeira', 'Açores', 'Alentejo'], correta: 0,
    pista: 'Tem o mesmo nome de um material que vem das árvores.',
    explicacao: 'Muito bem! É o arquipélago da Madeira, onde ficam as ilhas da Madeira e do Porto Santo.',
    explicacao2: 'A Madeira é uma região de Portugal feita de ilhas, tal como os Açores.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.006', subtema: REG,
    objetivo: 'Identificar o Algarve como a região do sul de Portugal continental.',
    nivel: 2, tipo: 'mapa',
    enunciado: 'A região destacada fica no sul de Portugal continental. Como se chama?',
    visual: { kind: 'ptmap', destaque: 'algarve' },
    opcoes: ['Norte', 'Algarve', 'Centro', 'Alentejo'], correta: 1,
    pista: 'É a região que fica mais em baixo no mapa de Portugal continental.',
    explicacao: 'Certo! O Algarve é a região mais a sul de Portugal continental e tem muitas praias.',
    explicacao2: 'No mapa, o sul fica em baixo. A região que está mais em baixo é o Algarve.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.007', subtema: CID,
    objetivo: 'Localizar a capital de Portugal no mapa.',
    nivel: 2, tipo: 'mapa',
    enunciado: 'Na região destacada fica a capital de Portugal. Que cidade é?',
    visual: { kind: 'ptmap', destaque: 'lisboa' },
    opcoes: ['Porto', 'Lisboa', 'Faro'], correta: 1,
    pista: 'A região tem o mesmo nome da capital.',
    explicacao: 'Isso mesmo! Lisboa é a capital de Portugal.',
    explicacao2: 'A capital é a cidade onde trabalham o Presidente da República e o Governo: em Portugal, é Lisboa.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.008', subtema: CID,
    objetivo: 'Associar a cidade do Porto à região Norte.',
    nivel: 3, tipo: 'mapa',
    enunciado: 'A região destacada é o Norte de Portugal. Que cidade fica nesta região?',
    visual: { kind: 'ptmap', destaque: 'norte' },
    opcoes: ['Faro', 'Évora', 'Porto'], correta: 2,
    pista: 'É uma cidade grande junto ao rio Douro.',
    explicacao: 'Muito bem! O Porto é uma grande cidade da região Norte.',
    explicacao2: 'Faro fica no Algarve e Évora no Alentejo, lá mais para sul. O Porto fica lá em cima, no Norte.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.009', subtema: REG,
    objetivo: 'Identificar a região do Alentejo no mapa.',
    nivel: 3, tipo: 'mapa',
    enunciado: 'A região destacada fica entre a região de Lisboa e o Algarve. Como se chama?',
    visual: { kind: 'ptmap', destaque: 'alentejo' },
    opcoes: ['Norte', 'Centro', 'Alentejo'], correta: 2,
    pista: 'O nome desta região quer dizer «além do Tejo».',
    explicacao: 'Excelente! É o Alentejo, uma região muito grande, com muitas planícies.',
    explicacao2: 'Se viajares de Lisboa para o Algarve, passas pelo Alentejo pelo caminho.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.010', subtema: 'Fronteiras',
    objetivo: 'Indicar de que lados Espanha faz fronteira com Portugal continental.',
    nivel: 2, tipo: 'mapa',
    enunciado: 'O país destacado faz fronteira com Portugal continental. De que lados?',
    visual: { kind: 'ptmap', destaque: 'espanha' },
    opcoes: ['A norte e a este', 'A sul e a oeste', 'Só a sul'], correta: 0,
    pista: 'Olha para cima e para a direita de Portugal no mapa.',
    explicacao: 'Muito bem! Espanha fica a norte e a este de Portugal continental.',
    explicacao2: 'No mapa, o norte é em cima e o este é à direita. É aí que está Espanha.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.011', subtema: 'Fronteiras',
    objetivo: 'Indicar de que lados o oceano Atlântico banha Portugal continental.',
    nivel: 3, tipo: 'mapa',
    enunciado: 'O oceano destacado banha Portugal continental. De que lados?',
    visual: { kind: 'ptmap', destaque: 'oceano' },
    opcoes: ['A norte e a este', 'A oeste e a sul', 'Só a este'], correta: 1,
    pista: 'Olha para a esquerda e para baixo de Portugal no mapa.',
    explicacao: 'Fantástico! O oceano Atlântico banha Portugal continental a oeste e a sul.',
    explicacao2: 'Os lados onde Portugal não toca em Espanha são os lados do mar: oeste e sul.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.012', subtema: LOC,
    objetivo: 'Reconhecer que Portugal fica na Europa.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Em que continente fica Portugal continental?',
    opcoes: ['África', 'Europa', 'América'], correta: 1,
    pista: 'Espanha e França ficam no mesmo continente.',
    explicacao: 'Boa! Portugal continental fica na Europa, no sudoeste do continente.',
    explicacao2: 'A Europa é como uma grande casa com muitos países; Portugal mora no canto do sudoeste.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.013', subtema: 'Fronteiras',
    objetivo: 'Saber que Portugal faz fronteira com um só país.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Com quantos países faz fronteira Portugal?',
    opcoes: ['Com dois: Espanha e França', 'Com três', 'Com um só: Espanha'], correta: 2,
    pista: 'Do outro lado, Portugal só tem mar.',
    explicacao: 'Certo! Portugal só faz fronteira com um país: Espanha.',
    explicacao2: 'Portugal tem um vizinho de terra, Espanha, e um vizinho de água, o oceano Atlântico.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.014', subtema: LOC,
    objetivo: 'Reconhecer que Portugal continental fica na Península Ibérica.',
    nivel: 3, tipo: 'escolha',
    enunciado: 'Portugal continental e Espanha ficam juntos numa península. Como se chama?',
    opcoes: ['Península Itálica', 'Península Ibérica', 'Península Balcânica'], correta: 1,
    pista: 'O nome começa como a palavra «Ibéria».',
    explicacao: 'Excelente! Portugal continental e Espanha ficam na Península Ibérica.',
    explicacao2: 'Uma península é uma terra rodeada de água por quase todos os lados. A nossa chama-se Ibérica.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.015', subtema: CID,
    objetivo: 'Identificar Lisboa como capital de Portugal.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Qual é a capital de Portugal?',
    opcoes: ['Porto', 'Coimbra', 'Lisboa'], correta: 2,
    pista: 'Fica junto ao rio Tejo.',
    explicacao: 'Muito bem! Lisboa é a capital de Portugal.',
    explicacao2: 'Cada país tem uma cidade principal, a capital. A de Portugal é Lisboa, a de Espanha é Madrid.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.016', subtema: COM,
    objetivo: 'Distinguir o rádio como meio que transmite apenas som.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Qual destes meios de comunicação só transmite som?',
    opcoes: ['Televisão', 'Rádio', 'Jornal'], correta: 1,
    pista: 'Ouves, mas não vês nenhuma imagem.',
    explicacao: 'Boa! No rádio só ouvimos: música, notícias e conversas.',
    explicacao2: 'Na televisão vês e ouves, no jornal lês. No rádio, só usas os ouvidos.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.017', subtema: COM,
    objetivo: 'Comparar a rapidez de diferentes meios de comunicação.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Queres enviar uma mensagem à tua avó, que mora noutra cidade. Qual destes meios demora mais tempo a chegar?',
    opcoes: ['Carta pelo correio', 'Mensagem de telemóvel', 'Videochamada'], correta: 0,
    pista: 'Tem de ser levada por um carteiro.',
    explicacao: 'Certo! A carta demora alguns dias a chegar, porque tem de viajar pelo correio.',
    explicacao2: 'O telemóvel e a videochamada usam a rede e chegam num instante. A carta viaja de mão em mão.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.018', subtema: MAP,
    objetivo: 'Saber que, nos mapas, o norte se representa geralmente em cima.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Na maior parte dos mapas, para onde fica o norte?',
    opcoes: ['Em baixo', 'Em cima', 'À esquerda'], correta: 1,
    pista: 'Olha para a rosa dos ventos: o N costuma estar no topo.',
    explicacao: 'Muito bem! Nos mapas, o norte costuma ficar em cima.',
    explicacao2: 'Quando abres um mapa, em cima é o norte, em baixo é o sul, à direita é o este e à esquerda é o oeste.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.019', subtema: MAP,
    objetivo: 'Compreender a função da legenda de uma planta ou mapa.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Para que serve a legenda de uma planta?',
    opcoes: ['Para dizer as horas', 'Para explicar o que querem dizer os símbolos e as cores', 'Para enfeitar o desenho'], correta: 1,
    pista: 'Ajuda-te a «ler» os desenhos pequenos que estão na planta.',
    explicacao: 'Isso mesmo! A legenda explica o significado dos símbolos e das cores.',
    explicacao2: 'Se na planta houver uma cruz verde, é a legenda que te diz que aquilo é uma farmácia.'
  },
  {
    ...PT, ...S3, id: 'em.portugal.020', subtema: ESP,
    objetivo: 'Reconhecer a função da biblioteca.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Onde podes requisitar livros para ler em casa?',
    opcoes: ['Na biblioteca', 'Na farmácia', 'Na estação de comboios'], correta: 0,
    pista: 'É um lugar cheio de estantes e onde se fala baixinho.',
    explicacao: 'Boa! Na biblioteca podes ler e requisitar livros, e depois devolvê-los.',
    explicacao2: 'A biblioteca é como uma loja de livros onde não pagas: levas emprestado e devolves.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.021', subtema: 'Fronteiras',
    objetivo: 'Reconhecer que Portugal continental é banhado pelo oceano Atlântico.',
    nivel: 1, tipo: 'vf',
    enunciado: 'Portugal continental é banhado pelo oceano Atlântico.',
    verdadeiro: true,
    pista: 'Pensa no mar das praias portuguesas.',
    explicacao: 'Verdadeiro! O oceano Atlântico banha Portugal continental a oeste e a sul.',
    explicacao2: 'Toda a costa de Portugal continental, de Caminha até ao Algarve, é banhada pelo Atlântico.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.022', subtema: 'Fronteiras',
    objetivo: 'Reconhecer que Portugal não faz fronteira com França.',
    nivel: 2, tipo: 'vf',
    enunciado: 'Portugal faz fronteira com França.',
    verdadeiro: false,
    pista: 'Entre Portugal e França há outro país.',
    explicacao: 'Falso! Portugal só faz fronteira com Espanha. França fica do outro lado de Espanha.',
    explicacao2: 'Para ir de Portugal a França por terra, tens de atravessar Espanha primeiro.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.023', subtema: REG,
    objetivo: 'Compreender que os Açores e a Madeira são arquipélagos.',
    nivel: 2, tipo: 'vf',
    enunciado: 'Os Açores e a Madeira são arquipélagos, ou seja, grupos de ilhas.',
    verdadeiro: true,
    pista: 'Lembra-te: os Açores têm nove ilhas.',
    explicacao: 'Verdadeiro! Os Açores e a Madeira são arquipélagos no oceano Atlântico e são regiões autónomas de Portugal.',
    explicacao2: 'Um arquipélago é como uma família de ilhas que estão perto umas das outras.'
  },
  {
    ...PT, ...REV_SOC, id: 'em.portugal.024', subtema: SIMB,
    objetivo: 'Reconhecer as cores da bandeira nacional.',
    nivel: 1, tipo: 'vf',
    enunciado: 'A bandeira de Portugal é verde e vermelha.',
    verdadeiro: true,
    pista: 'Lembra-te da bandeira que se vê nos jogos da seleção.',
    explicacao: 'Verdadeiro! A bandeira de Portugal é verde e vermelha, com a esfera armilar e o escudo.',
    explicacao2: 'O verde fica do lado do mastro e o vermelho ocupa a parte maior.'
  },
  {
    ...PT, ...REV_SOC, id: 'em.portugal.025', subtema: SIMB,
    objetivo: 'Identificar o nome do hino nacional.',
    nivel: 2, tipo: 'vf',
    enunciado: 'O hino nacional de Portugal chama-se «A Portuguesa».',
    verdadeiro: true,
    pista: 'Começa com «Heróis do mar…».',
    explicacao: 'Verdadeiro! O hino nacional chama-se «A Portuguesa».',
    explicacao2: 'O hino é a canção de Portugal. Canta-se de pé, com respeito, em momentos importantes.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.026', subtema: COM,
    objetivo: 'Distinguir meios de comunicação que permitem resposta imediata.',
    nivel: 2, tipo: 'vf',
    enunciado: 'Com o jornal podemos conversar com outra pessoa e ouvir logo a resposta.',
    verdadeiro: false,
    pista: 'O jornal é feito de papel e lê-se.',
    explicacao: 'Falso! O jornal serve para lermos notícias. Para conversar e ter logo a resposta usamos o telefone ou o telemóvel.',
    explicacao2: 'O jornal fala para nós, mas nós não podemos responder-lhe. É um meio de informação.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.027', subtema: MAP,
    objetivo: 'Relacionar posições opostas dos pontos cardeais.',
    nivel: 3, tipo: 'vf',
    enunciado: 'Se estiveres virado para o norte, o sul fica atrás de ti.',
    verdadeiro: true,
    pista: 'O norte e o sul são opostos.',
    explicacao: 'Verdadeiro! O sul é o ponto cardeal oposto ao norte, por isso fica nas tuas costas.',
    explicacao2: 'É como na sala: se olhares para o quadro, a parede do fundo fica atrás de ti. Norte e sul são assim.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.028', subtema: COM,
    objetivo: 'Associar cada meio de comunicação à forma como recebemos a informação.',
    nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada meio de comunicação à forma como o usamos.',
    pares: [['📻 rádio', 'ouvimos'], ['📺 televisão', 'vemos e ouvimos'], ['📰 jornal', 'lemos no papel'], ['✉️ carta', 'escrevemos e enviamos pelo correio']],
    pista: 'Pensa nos sentidos que usas em cada um.',
    explicacao: 'Muito bem! Cada meio de comunicação usa sentidos diferentes: ouvir, ver ou ler.',
    explicacao2: 'O rádio é só para os ouvidos, a televisão é para os olhos e os ouvidos, e o jornal e a carta são para ler.'
  },
  {
    ...PT, ...S3, id: 'em.portugal.029', subtema: ESP,
    objetivo: 'Associar espaços e serviços públicos às suas funções.',
    nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada espaço à sua função.',
    pares: [['🏥 hospital', 'tratar doentes'], ['📚 biblioteca', 'ler e requisitar livros'], ['🏫 escola', 'aprender'], ['🚒 quartel dos bombeiros', 'apagar fogos e socorrer pessoas'], ['🌳 jardim público', 'brincar e passear']],
    pista: 'Pensa no que as pessoas fazem em cada lugar.',
    explicacao: 'Excelente! Cada espaço público tem uma função que ajuda a comunidade.',
    explicacao2: 'Estes espaços são de todos: por isso devemos cuidar deles e respeitar quem lá trabalha.'
  },
  {
    ...PT, ...ENR_TEC, id: 'em.portugal.030', subtema: TRA,
    objetivo: 'Associar meios de transporte ao meio onde se deslocam.',
    nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada meio de transporte ao sítio por onde anda.',
    pares: [['🚌 autocarro', 'estrada'], ['🚆 comboio', 'carris'], ['⛴️ barco', 'água'], ['✈️ avião', 'ar']],
    pista: 'Pensa: anda na terra, na água ou no ar?',
    explicacao: 'Muito bem! Há transportes terrestres, aquáticos e aéreos.',
    explicacao2: 'O autocarro e o comboio andam em terra, o barco na água e o avião voa pelo ar.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.031', subtema: CID,
    objetivo: 'Associar algumas cidades portuguesas às respetivas regiões.',
    nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada cidade à região de Portugal continental onde fica.',
    pares: [['Porto', 'Norte'], ['Coimbra', 'Centro'], ['Évora', 'Alentejo'], ['Faro', 'Algarve']],
    pista: 'Faro fica na região mais a sul.',
    explicacao: 'Fantástico! Conheces bem as cidades de Portugal.',
    explicacao2: 'De cima para baixo no mapa: Porto no Norte, Coimbra no Centro, Évora no Alentejo e Faro no Algarve.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.032', subtema: MAP,
    objetivo: 'Associar as letras da rosa dos ventos aos pontos cardeais.',
    nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada letra da rosa dos ventos ao ponto cardeal.',
    pares: [['N', 'norte'], ['S', 'sul'], ['E', 'este'], ['O', 'oeste']],
    pista: 'Cada letra é a primeira letra do nome.',
    explicacao: 'Muito bem! N é norte, S é sul, E é este e O é oeste.',
    explicacao2: 'A rosa dos ventos usa só a primeira letra de cada ponto cardeal, para caber no mapa.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.033', subtema: REG,
    objetivo: 'Associar informações sobre as regiões autónomas e a capital.',
    nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada nome à informação certa.',
    pares: [['Açores', 'arquipélago de 9 ilhas'], ['Madeira', 'arquipélago com as ilhas da Madeira e do Porto Santo'], ['Lisboa', 'capital de Portugal']],
    pista: 'Um destes nomes não é de ilhas.',
    explicacao: 'Excelente! Os Açores e a Madeira são regiões autónomas e Lisboa é a capital.',
    explicacao2: 'Portugal tem uma parte no continente e duas regiões no mar: os Açores e a Madeira.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.034', subtema: COM,
    objetivo: 'Ordenar as etapas do envio de uma carta.',
    nivel: 2, tipo: 'ordenar',
    enunciado: 'Ordena o que acontece quando envias uma carta.',
    itens: ['Escrever a carta', 'Pôr a carta no envelope', 'Escrever a morada e colar o selo', 'Pôr a carta no marco do correio', 'O carteiro entrega a carta'],
    pista: 'Primeiro tens de escrever; no fim, alguém a recebe.',
    explicacao: 'Muito bem! A carta faz uma viagem até chegar a quem a vai ler.',
    explicacao2: 'Sem morada e sem selo, o carteiro não sabe para onde levar a carta.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.035', subtema: LOC,
    objetivo: 'Relacionar o lugar onde vive com o país, o continente e o mundo.',
    nivel: 3, tipo: 'ordenar',
    enunciado: 'Ordena do maior para o mais pequeno.',
    itens: ['Mundo', 'Europa', 'Portugal', 'Lisboa'],
    pista: 'Cada um cabe dentro do anterior.',
    explicacao: 'Excelente! Lisboa fica em Portugal, Portugal fica na Europa e a Europa fica no Mundo.',
    explicacao2: 'É como as bonecas russas: a mais pequena está dentro de outra maior, e assim por diante.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.036', subtema: COM,
    objetivo: 'Ordenar meios de comunicação do mais antigo para o mais recente.',
    nivel: 3, tipo: 'ordenar',
    enunciado: 'Ordena estes meios de comunicação do mais antigo para o mais recente.',
    itens: ['Carta', 'Telefone fixo', 'Telemóvel', 'Videochamada pela internet'],
    pista: 'Os teus avós já escreviam cartas quando eram pequenos.',
    explicacao: 'Muito bem! A carta é muito antiga; o telefone veio depois; o telemóvel e a internet são mais recentes.',
    explicacao2: 'Pergunta aos teus avós: quando eram crianças havia cartas e telefones, mas não havia telemóveis.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.037', subtema: MAP,
    objetivo: 'Ordenar os pontos cardeais no sentido dos ponteiros do relógio.',
    nivel: 3, tipo: 'ordenar',
    enunciado: 'Começa no norte e ordena os pontos cardeais no sentido dos ponteiros do relógio.',
    itens: ['Norte', 'Este', 'Sul', 'Oeste'],
    pista: 'Depois do norte, os ponteiros vão para a direita.',
    explicacao: 'Fantástico! Norte, este, sul e oeste, à volta da rosa dos ventos.',
    explicacao2: 'Imagina um relógio: o norte está no 12, o este no 3, o sul no 6 e o oeste no 9.'
  },
  {
    ...PT, ...ENR_TEC, id: 'em.portugal.038', subtema: TRA,
    objetivo: 'Classificar meios de transporte em terrestres, aquáticos e aéreos.',
    nivel: 1, tipo: 'classificar',
    enunciado: 'Arruma os meios de transporte.',
    categorias: ['Terrestres', 'Aquáticos', 'Aéreos'],
    itensCat: [{ t: '🚌 autocarro', c: 0 }, { t: '🚆 comboio', c: 0 }, { t: '🚲 bicicleta', c: 0 }, { t: '⛴️ barco', c: 1 }, { t: '🛶 canoa', c: 1 }, { t: '✈️ avião', c: 2 }, { t: '🚁 helicóptero', c: 2 }],
    pista: 'Anda em terra, na água ou no ar?',
    explicacao: 'Muito bem! Os transportes deslocam-se em terra, na água ou no ar.',
    explicacao2: 'Terrestres andam no chão, aquáticos flutuam na água e aéreos voam.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.039', subtema: COM,
    objetivo: 'Distinguir meios que permitem conversar de meios que só informam.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os meios de comunicação.',
    categorias: ['Podemos conversar e ter logo resposta', 'Só recebemos informação'],
    itensCat: [{ t: '📱 telemóvel', c: 0 }, { t: '☎️ telefone', c: 0 }, { t: '💻 videochamada', c: 0 }, { t: '📻 rádio', c: 1 }, { t: '📺 televisão', c: 1 }, { t: '📰 jornal', c: 1 }],
    pista: 'Consegues responder logo à pessoa do outro lado?',
    explicacao: 'Excelente! Com o telefone conversamos; com o rádio, a televisão e o jornal recebemos informação.',
    explicacao2: 'Na televisão, o apresentador não te ouve. No telemóvel, a avó ouve-te e responde.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.040', subtema: REG,
    objetivo: 'Distinguir regiões de Portugal continental das regiões autónomas.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os lugares de Portugal.',
    categorias: ['Portugal continental', 'Regiões autónomas (ilhas)'],
    itensCat: [{ t: 'Algarve', c: 0 }, { t: 'Alentejo', c: 0 }, { t: 'Norte', c: 0 }, { t: 'Açores', c: 1 }, { t: 'Ilha da Madeira', c: 1 }, { t: 'Ilha do Porto Santo', c: 1 }],
    pista: 'As regiões autónomas ficam no meio do oceano.',
    explicacao: 'Muito bem! Os Açores e a Madeira (com o Porto Santo) são ilhas; o resto fica no continente.',
    explicacao2: 'Para ir do continente aos Açores ou à Madeira, precisas de apanhar um avião ou um barco.'
  },
  {
    ...PT, ...S3, id: 'em.portugal.041', subtema: ESP,
    objetivo: 'Distinguir espaços públicos de espaços privados.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os espaços.',
    categorias: ['Espaço público (de todos)', 'Espaço privado (de uma família)'],
    itensCat: [{ t: 'Jardim público', c: 0 }, { t: 'Biblioteca municipal', c: 0 }, { t: 'Praça da cidade', c: 0 }, { t: 'O teu quarto', c: 1 }, { t: 'A cozinha da tua casa', c: 1 }, { t: 'O quintal do vizinho', c: 1 }],
    pista: 'Qualquer pessoa pode entrar lá?',
    explicacao: 'Boa! Os espaços públicos são de todos; os privados pertencem a uma pessoa ou família.',
    explicacao2: 'No jardim público qualquer pessoa pode passear. No quintal do vizinho, só entras se ele deixar.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.042', subtema: CID,
    objetivo: 'Distinguir cidades portuguesas de cidades espanholas.',
    nivel: 3, tipo: 'classificar',
    enunciado: 'Arruma as cidades pelo país onde ficam.',
    categorias: ['Portugal', 'Espanha'],
    itensCat: [{ t: 'Lisboa', c: 0 }, { t: 'Porto', c: 0 }, { t: 'Faro', c: 0 }, { t: 'Madrid', c: 1 }, { t: 'Barcelona', c: 1 }, { t: 'Sevilha', c: 1 }],
    pista: 'Madrid é a capital de Espanha.',
    explicacao: 'Fantástico! Lisboa, Porto e Faro são portuguesas; Madrid, Barcelona e Sevilha são espanholas.',
    explicacao2: 'Cada país tem as suas cidades. A capital de Portugal é Lisboa e a de Espanha é Madrid.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.043', subtema: ITI,
    objetivo: 'Distinguir elementos naturais de elementos humanos num itinerário.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'No caminho para a escola vês muitas coisas. Arruma-as.',
    categorias: ['Elemento natural', 'Elemento construído pelas pessoas'],
    itensCat: [{ t: 'Rio', c: 0 }, { t: 'Monte', c: 0 }, { t: 'Árvores do bosque', c: 0 }, { t: 'Ponte', c: 1 }, { t: 'Estrada', c: 1 }, { t: 'Passadeira', c: 1 }, { t: 'Escola', c: 1 }],
    pista: 'Foi feito pelas pessoas ou já existia na natureza?',
    explicacao: 'Muito bem! O rio, o monte e as árvores são naturais; a ponte, a estrada, a passadeira e a escola foram construídas.',
    explicacao2: 'A natureza fez o rio; as pessoas fizeram a ponte para o atravessar.'
  },
  {
    ...PT, ...N14, id: 'em.portugal.044', subtema: 'Fronteiras',
    objetivo: 'Completar uma frase sobre a fronteira de Portugal.',
    nivel: 1, tipo: 'completar',
    enunciado: 'Portugal faz fronteira com ___.',
    opcoes: ['França', 'Espanha', 'Marrocos'], correta: 1,
    pista: 'É o país vizinho, mesmo ao lado.',
    explicacao: 'Muito bem! Portugal faz fronteira apenas com Espanha.',
    explicacao2: 'Espanha é o nosso único vizinho de terra.'
  },
  {
    ...PT, ...ENR_PT, id: 'em.portugal.045', subtema: REG,
    objetivo: 'Saber o número de ilhas do arquipélago dos Açores.',
    nivel: 2, tipo: 'completar',
    enunciado: 'O arquipélago dos Açores tem ___ ilhas.',
    opcoes: ['duas', 'nove', 'vinte'], correta: 1,
    pista: 'É um número logo antes do dez.',
    explicacao: 'Certo! Os Açores têm nove ilhas.',
    explicacao2: 'Se contares pelos dedos das duas mãos e baixares um, ficas com o número de ilhas dos Açores.'
  },
  {
    ...PT, ...REV_SOC, id: 'em.portugal.046', subtema: SIMB,
    objetivo: 'Identificar os elementos centrais da bandeira nacional.',
    nivel: 2, tipo: 'completar',
    enunciado: 'Na bandeira de Portugal estão desenhados a esfera armilar e o ___.',
    opcoes: ['sol', 'barco', 'escudo'], correta: 2,
    pista: 'É uma peça que os cavaleiros usavam para se protegerem.',
    explicacao: 'Muito bem! A bandeira tem a esfera armilar e, por cima, o escudo.',
    explicacao2: 'A esfera armilar lembra as viagens dos navegadores e o escudo lembra a história de Portugal.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.047', subtema: MAP,
    objetivo: 'Identificar o ponto cardeal oposto ao norte.',
    nivel: 2, tipo: 'completar',
    enunciado: 'O ponto cardeal oposto ao norte é o ___.',
    opcoes: ['este', 'sul', 'oeste'], correta: 1,
    pista: 'No mapa, fica em baixo.',
    explicacao: 'Boa! O sul é o oposto do norte.',
    explicacao2: 'Norte e sul são como cima e baixo no mapa; este e oeste são como direita e esquerda.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.048', subtema: COM,
    objetivo: 'Identificar meios de comunicação e informação.',
    nivel: 1, tipo: 'tocar',
    enunciado: 'Toca em todos os meios de comunicação.',
    tokens: ['📻 rádio', '🍎 maçã', '📺 televisão', '📱 telemóvel', '⚽ bola', '📰 jornal'],
    corretos: [0, 2, 3, 5],
    pista: 'Servem para dar ou receber mensagens e notícias.',
    explicacao: 'Muito bem! O rádio, a televisão, o telemóvel e o jornal são meios de comunicação.',
    explicacao2: 'A maçã e a bola não levam mensagens a ninguém. Os outros, sim!'
  },
  {
    ...PT, ...ENR_TEC, id: 'em.portugal.049', subtema: TRA,
    objetivo: 'Identificar transportes que circulam sobre carris.',
    nivel: 2, tipo: 'tocar',
    enunciado: 'Toca nos transportes que andam sobre carris.',
    tokens: ['🚆 comboio', '🚌 autocarro', '🚋 elétrico', '🚇 metro', '🚲 bicicleta'],
    corretos: [0, 2, 3],
    pista: 'Os carris são duas barras de metal compridas no chão.',
    explicacao: 'Excelente! O comboio, o elétrico e o metro andam sobre carris.',
    explicacao2: 'O autocarro e a bicicleta têm pneus e andam na estrada; os outros seguem os carris.'
  },
  {
    ...PT, ...ENR_SOC, id: 'em.portugal.050', subtema: CID,
    objetivo: 'Identificar cidades portuguesas.',
    nivel: 2, tipo: 'tocar',
    enunciado: 'Toca nas cidades que ficam em Portugal.',
    tokens: ['Lisboa', 'Madrid', 'Porto', 'Paris', 'Faro', 'Braga'],
    corretos: [0, 2, 4, 5],
    pista: 'Madrid e Paris são capitais de outros países.',
    explicacao: 'Muito bem! Lisboa, Porto, Faro e Braga são cidades portuguesas.',
    explicacao2: 'Madrid é a capital de Espanha e Paris é a capital de França.'
  },
  {
    ...PT, ...REV_SOC, id: 'em.portugal.051', subtema: SIMB,
    objetivo: 'Reconhecer a bandeira nacional.',
    nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destas é a bandeira de Portugal?',
    opcoes: ['🇪🇸', '🇵🇹', '🇫🇷', '🇧🇷'], correta: 1,
    pista: 'É verde e vermelha.',
    explicacao: 'Boa! A bandeira de Portugal é verde e vermelha, com a esfera armilar e o escudo.',
    explicacao2: 'A bandeira de Espanha é vermelha e amarela; a nossa é verde e vermelha.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.052', subtema: COM,
    objetivo: 'Identificar o meio que transmite imagem e som.',
    nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes meios mostra as notícias com imagem e som?',
    opcoes: ['📺', '📻', '✉️'], correta: 0,
    pista: 'Tem um ecrã.',
    explicacao: 'Muito bem! A televisão mostra imagens e tem som.',
    explicacao2: 'O rádio só tem som e a carta só tem palavras escritas. A televisão tem as duas coisas: imagem e som.'
  },
  {
    ...PT, ...SNT22, id: 'em.portugal.053', subtema: MAP,
    objetivo: 'Reconhecer a bússola como instrumento de orientação.',
    nivel: 2, tipo: 'imagem',
    enunciado: 'Qual destes objetos ajuda a encontrar o norte?',
    opcoes: ['⏰', '🌡️', '🧭'], correta: 2,
    pista: 'Tem uma agulha que aponta sempre para o mesmo lado.',
    explicacao: 'Excelente! A bússola tem uma agulha que aponta para o norte.',
    explicacao2: 'O despertador mede o tempo e o termómetro mede a temperatura; a bússola orienta-nos.'
  },
  {
    ...PT, ...SNT24, id: 'em.portugal.054', subtema: ITI,
    objetivo: 'Descrever um itinerário do quotidiano com referências espaciais.',
    nivel: 3, tipo: 'escrita',
    enunciado: 'Descreve o caminho de tua casa até à escola. Usa palavras como «direita», «esquerda», «em frente» e diz o que vês pelo caminho.',
    criterios: 'A criança descreve um percurso por ordem (início em casa, fim na escola), usa pelo menos duas indicações de direção (direita, esquerda, em frente) e refere pelo menos dois elementos do caminho (ex.: passadeira, jardim, padaria, rio).',
    pista: 'Começa assim: «Saio de casa e…».',
    explicacao: 'Muito bem! Descrever um caminho ajuda os outros a não se perderem.',
    explicacao2: 'Imagina que estás a explicar o caminho a um amigo que nunca foi à tua escola.'
  },
  {
    ...PT, ...SNT29, id: 'em.portugal.055', subtema: COM,
    objetivo: 'Escolher e justificar um meio de comunicação para uma situação.',
    nivel: 3, tipo: 'escrita',
    enunciado: 'A tua avó mora longe e hoje faz anos. Que meio de comunicação escolhias para lhe dar os parabéns? Explica porquê.',
    criterios: 'A criança indica um meio de comunicação adequado (telefone, telemóvel, videochamada, carta ou postal) e dá uma razão coerente (ex.: «para ouvir a voz dela», «para ela ver a minha cara», «para ela guardar a carta»).',
    pista: 'Queres que ela te ouça, te veja ou leia o que escreveste?',
    explicacao: 'Boa escolha! Cada meio de comunicação tem as suas vantagens.',
    explicacao2: 'O telemóvel é rápido, a videochamada deixa-te ver a avó e a carta fica guardada como recordação.'
  },

  // =====================================================================
  // em.materiais
  // =====================================================================
  {
    ...MT, ...REV_MAT, id: 'em.materiais.001', subtema: MAT,
    objetivo: 'Identificar um material transparente.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Qual destes materiais é transparente?',
    opcoes: ['Madeira', 'Vidro', 'Metal'], correta: 1,
    pista: 'É o material das janelas.',
    explicacao: 'Muito bem! O vidro é transparente: deixa passar a luz e vemos através dele.',
    explicacao2: 'Através de uma janela de vidro vês a rua; através de uma porta de madeira, não.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.002', subtema: MAT,
    objetivo: 'Reconhecer a origem da madeira.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Qual destes materiais vem das árvores?',
    opcoes: ['Plástico', 'Vidro', 'Madeira'], correta: 2,
    pista: 'É o material das mesas e das cadeiras de muitas escolas.',
    explicacao: 'Boa! A madeira vem do tronco das árvores.',
    explicacao2: 'O carpinteiro trabalha a madeira que vem das árvores para fazer mesas, portas e brinquedos.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.003', subtema: MAT,
    objetivo: 'Prever que objetos de metal afundam na água.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Qual destes objetos afunda na água?',
    opcoes: ['Rolha de cortiça', 'Folha de árvore', 'Prego de metal'], correta: 2,
    pista: 'É pequeno, mas é pesado para o seu tamanho.',
    explicacao: 'Muito bem! O prego de metal afunda; a rolha e a folha flutuam.',
    explicacao2: 'Se deixares cair um prego num balde de água, ele vai logo ao fundo.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.004', subtema: AQ,
    objetivo: 'Prever o que acontece ao gelo quando aquece.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'O que acontece a um cubo de gelo deixado ao sol?',
    opcoes: ['Derrete e fica água', 'Fica mais duro', 'Transforma-se em pedra'], correta: 0,
    pista: 'Pensa no que acontece aos gelados num dia de calor.',
    explicacao: 'Isso mesmo! Com o calor, o gelo derrete e transforma-se em água líquida.',
    explicacao2: 'O gelo é água sólida. Com o calor do sol, volta a ser água líquida.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.005', subtema: AQ,
    objetivo: 'Prever o que acontece à água quando arrefece muito.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'O que acontece à água se a pusermos no congelador durante muitas horas?',
    opcoes: ['Ferve', 'Congela e fica gelo', 'Fica quente'], correta: 1,
    pista: 'É assim que se fazem os cubos de gelo.',
    explicacao: 'Muito bem! No congelador, a água arrefece muito e transforma-se em gelo.',
    explicacao2: 'A água líquida, quando fica muito fria, solidifica: passa a ser gelo duro.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.006', subtema: AQ,
    objetivo: 'Reconhecer uma transformação pelo calor que não se pode desfazer.',
    nivel: 3, tipo: 'escolha',
    enunciado: 'Qual destas transformações NÃO se consegue desfazer?',
    opcoes: ['Chocolate derretido', 'Gelo derretido', 'Ovo cozido'], correta: 2,
    pista: 'Consegues pôr um ovo cozido outra vez cru?',
    explicacao: 'Excelente! Depois de cozido, o ovo nunca mais volta a ser cru.',
    explicacao2: 'O chocolate derretido volta a ficar sólido no frio e a água volta a ser gelo no congelador. O ovo cozido não volta atrás.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.007', subtema: AQ,
    objetivo: 'Prever o que acontece à água quando ferve.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'A água a ferver numa panela solta vapor. Para onde vai o vapor de água?',
    opcoes: ['Para dentro do fogão', 'Para o ar', 'Fica no fundo da panela'], correta: 1,
    pista: 'Vês o «fumo» branco a subir.',
    explicacao: 'Muito bem! A água ferve, transforma-se em vapor e o vapor vai para o ar.',
    explicacao2: 'Se deixares a água a ferver muito tempo, a panela fica com menos água, porque ela foi para o ar em vapor.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.008', subtema: OBJ,
    objetivo: 'Reconhecer a utilidade do frigorífico.',
    nivel: 1, tipo: 'escolha',
    enunciado: 'Para que serve o frigorífico?',
    opcoes: ['Para aquecer a sopa', 'Para lavar a roupa', 'Para conservar os alimentos frescos'], correta: 2,
    pista: 'Lá dentro está fresquinho.',
    explicacao: 'Boa! O frigorífico mantém os alimentos frescos durante mais tempo.',
    explicacao2: 'O leite e o iogurte estragam-se depressa ao calor. No frigorífico, duram mais.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.009', subtema: EMB,
    objetivo: 'Interpretar o símbolo «frágil» numa embalagem.',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Numa caixa está desenhado um copo partido. O que quer dizer?',
    opcoes: ['Que a caixa tem copos partidos', 'Que é frágil e deve ser tratada com cuidado', 'Que se pode deitar fora'], correta: 1,
    pista: 'Avisa para não deixar cair a caixa.',
    explicacao: 'Muito bem! O copo partido quer dizer «frágil»: o que está lá dentro pode partir-se.',
    explicacao2: 'Quem transporta a caixa vê o desenho e sabe que a deve pousar devagar.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.010', subtema: EMB,
    objetivo: 'Interpretar o símbolo «este lado para cima».',
    nivel: 2, tipo: 'escolha',
    enunciado: 'Numa caixa estão desenhadas duas setas a apontar para cima. O que quer dizer?',
    opcoes: ['Abrir por baixo', 'Este lado fica para cima', 'A caixa está vazia'], correta: 1,
    pista: 'As setas mostram como a caixa deve ficar.',
    explicacao: 'Certo! As duas setas dizem que a caixa deve ficar sempre com esse lado para cima.',
    explicacao2: 'Se a caixa tiver uma garrafa de sumo aberta, virá-la ao contrário fazia entornar tudo.'
  },
  {
    ...MT, ...SNT28, id: 'em.materiais.011', subtema: CIE,
    objetivo: 'Reconhecer o que é uma hipótese.',
    nivel: 3, tipo: 'escolha',
    enunciado: 'A Leonor diz: «Acho que o gelo derrete mais depressa ao sol do que à sombra.» O que é esta frase?',
    opcoes: ['Uma conclusão já comprovada', 'Uma hipótese, que se pode testar', 'Uma regra da escola'], correta: 1,
    pista: 'Ela diz «acho que»: ainda não experimentou.',
    explicacao: 'Excelente! É uma hipótese: uma ideia que depois se testa com uma experiência.',
    explicacao2: 'A Leonor pode pôr um cubo de gelo ao sol e outro à sombra e ver qual derrete primeiro.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.012', subtema: MAT,
    objetivo: 'Reconhecer o vidro como material transparente.',
    nivel: 1, tipo: 'vf',
    enunciado: 'O vidro de uma janela é transparente.',
    verdadeiro: true,
    pista: 'Consegues ver a rua através da janela?',
    explicacao: 'Verdadeiro! O vidro da janela deixa passar a luz e vemos através dele.',
    explicacao2: 'É por isso que as janelas têm vidro: deixam entrar a luz do sol em casa.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.013', subtema: MAT,
    objetivo: 'Reconhecer que o açúcar se dissolve na água.',
    nivel: 1, tipo: 'vf',
    enunciado: 'O açúcar dissolve-se na água.',
    verdadeiro: true,
    pista: 'Pensa no açúcar no leite ou no chá.',
    explicacao: 'Verdadeiro! Ao mexer, o açúcar desaparece na água, mas a água fica doce.',
    explicacao2: 'Não vês o açúcar, mas sabes que ele lá está porque a água fica doce.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.014', subtema: MAT,
    objetivo: 'Reconhecer que a areia não se dissolve na água.',
    nivel: 2, tipo: 'vf',
    enunciado: 'A areia dissolve-se na água.',
    verdadeiro: false,
    pista: 'Pensa na areia no fundo de um balde de água, na praia.',
    explicacao: 'Falso! A areia não se dissolve: fica no fundo, por muito que se mexa.',
    explicacao2: 'Se mexeres água com areia e esperares, a areia volta a assentar no fundo.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.015', subtema: AQ,
    objetivo: 'Reconhecer que a cozedura do ovo é irreversível.',
    nivel: 2, tipo: 'vf',
    enunciado: 'Quando se coze um ovo, ele fica duro e nunca mais volta a ser cru.',
    verdadeiro: true,
    pista: 'Já viste algum ovo cozido ficar outra vez cru?',
    explicacao: 'Verdadeiro! O calor transforma o ovo de uma forma que não se pode desfazer.',
    explicacao2: 'É como o pão torrado: depois de torrado, não volta a ser pão fresco.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.016', subtema: AQ,
    objetivo: 'Prever que a manteiga derrete com o calor.',
    nivel: 1, tipo: 'vf',
    enunciado: 'A manteiga derrete numa frigideira quente.',
    verdadeiro: true,
    pista: 'Pensa no que acontece quando se fazem panquecas.',
    explicacao: 'Verdadeiro! Com o calor, a manteiga passa de sólida a líquida.',
    explicacao2: 'Tira a manteiga do frigorífico e põe-na ao calor: fica mole e depois derrete.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.017', subtema: VD,
    objetivo: 'Reconhecer desvantagens do uso prolongado de ecrãs.',
    nivel: 2, tipo: 'vf',
    enunciado: 'Usar o tablet muitas horas seguidas pode cansar os olhos e tirar tempo para brincar.',
    verdadeiro: true,
    pista: 'Como ficam os teus olhos depois de muito tempo a olhar para um ecrã?',
    explicacao: 'Verdadeiro! Por isso é bom combinar com um adulto quanto tempo se usa o tablet.',
    explicacao2: 'O tablet é útil, mas o corpo também precisa de correr, brincar e descansar os olhos.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.018', subtema: EMB,
    objetivo: 'Interpretar o símbolo do boneco a deitar o lixo no caixote.',
    nivel: 2, tipo: 'vf',
    enunciado: 'O desenho de um boneco a deitar lixo num caixote quer dizer que podes deitar a embalagem para o chão.',
    verdadeiro: false,
    pista: 'Para onde vai o lixo no desenho?',
    explicacao: 'Falso! O desenho lembra que a embalagem vazia deve ir para o caixote do lixo ou para o ecoponto.',
    explicacao2: 'O boneco está a dar o exemplo: lixo no sítio certo, nunca no chão.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.019', subtema: MAT,
    objetivo: 'Associar objetos do quotidiano ao material de que são feitos.',
    nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada objeto ao material de que é feito.',
    pares: [['🪟 janela', 'vidro'], ['📒 caderno', 'papel'], ['🔑 chave', 'metal'], ['🧦 meia', 'tecido'], ['🛞 pneu', 'borracha']],
    pista: 'Pensa em como é cada objeto ao tocar.',
    explicacao: 'Muito bem! Cada objeto é feito do material que melhor serve para a sua função.',
    explicacao2: 'O pneu é de borracha porque é flexível; a janela é de vidro porque é transparente.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.020', subtema: AQ,
    objetivo: 'Prever transformações causadas pelo aquecimento e pelo arrefecimento.',
    nivel: 2, tipo: 'associar',
    enunciado: 'Liga cada situação ao que acontece.',
    pares: [['🧊 gelo ao sol', 'derrete e fica água'], ['🥚 ovo a cozer', 'fica duro'], ['💧 água no congelador', 'fica gelo'], ['🍞 pão na torradeira', 'fica torrado e estaladiço']],
    pista: 'Umas situações são de calor e outras de frio.',
    explicacao: 'Excelente! O calor e o frio transformam os materiais.',
    explicacao2: 'O frio do congelador faz gelo; o calor do sol, do fogão e da torradeira derrete, coze e torra.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.021', subtema: EMB,
    objetivo: 'Associar símbolos das embalagens ao seu significado.',
    nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada desenho da embalagem ao que quer dizer.',
    pares: [['🍷 copo partido', 'frágil'], ['☂️ guarda-chuva com gotas', 'manter seco'], ['🔥 chama', 'inflamável (pode pegar fogo)'], ['♻️ três setas em triângulo', 'reciclável'], ['⬆️⬆️ duas setas para cima', 'este lado para cima']],
    pista: 'Cada desenho mostra o perigo ou o cuidado a ter.',
    explicacao: 'Muito bem! Os símbolos dão informação importante sem precisar de muitas palavras.',
    explicacao2: 'Mesmo quem não sabe ler português percebe estes desenhos. Por isso se usam em todo o mundo.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.022', subtema: OBJ,
    objetivo: 'Associar objetos tecnológicos à sua utilidade.',
    nivel: 1, tipo: 'associar',
    enunciado: 'Liga cada objeto àquilo para que serve.',
    pares: [['⏰ despertador', 'acordar à hora certa'], ['🌡️ termómetro', 'medir a temperatura'], ['🔦 lanterna', 'iluminar no escuro'], ['📷 máquina fotográfica', 'tirar fotografias']],
    pista: 'Pensa em quando usas cada um.',
    explicacao: 'Boa! Os objetos tecnológicos foram inventados para nos ajudar no dia a dia.',
    explicacao2: 'Sem lanterna, seria difícil ver numa noite sem luz; sem termómetro, não sabíamos se temos febre.'
  },
  {
    ...MT, ...ENR_TEC, id: 'em.materiais.023', subtema: MAT,
    objetivo: 'Associar materiais à sua origem.',
    nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada material à sua origem.',
    pares: [['lã', 'pelo das ovelhas'], ['vidro', 'areia'], ['barro', 'terra argilosa'], ['papel', 'madeira das árvores']],
    pista: 'Um destes materiais vem de um animal.',
    explicacao: 'Fantástico! Muitos materiais vêm da natureza e são transformados pelas pessoas.',
    explicacao2: 'A areia derretida a temperaturas muito altas dá o vidro; o barro cozido no forno dá vasos e pratos.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.024', subtema: VD,
    objetivo: 'Associar recursos analógicos aos equivalentes digitais.',
    nivel: 3, tipo: 'associar',
    enunciado: 'Liga cada objeto analógico ao seu «irmão» digital.',
    pares: [['📖 livro de papel', 'livro no tablet'], ['✉️ carta', 'correio eletrónico'], ['🗺️ mapa de papel', 'mapa no telemóvel'], ['🕰️ relógio de ponteiros', 'relógio com números no ecrã']],
    pista: 'O digital precisa de um ecrã e de energia.',
    explicacao: 'Excelente! Os recursos analógicos e digitais servem para coisas parecidas.',
    explicacao2: 'O livro de papel não precisa de bateria; o livro no tablet pode guardar muitos livros num só aparelho.'
  },
  {
    ...MT, ...SNT28, id: 'em.materiais.025', subtema: CIE,
    objetivo: 'Ordenar as etapas de uma investigação simples.',
    nivel: 3, tipo: 'ordenar',
    enunciado: 'Ordena os passos para descobrir algo com uma experiência.',
    itens: ['Fazer uma pergunta', 'Dizer o que achas que vai acontecer (hipótese)', 'Fazer a experiência', 'Observar e registar', 'Tirar a conclusão'],
    pista: 'Tudo começa com uma pergunta.',
    explicacao: 'Fantástico! É assim que trabalham os cientistas.',
    explicacao2: 'Primeiro tens curiosidade, depois imaginas a resposta, experimentas, observas e, no fim, confirmas.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.026', subtema: AQ,
    objetivo: 'Prever a sequência de transformações da água com o aquecimento.',
    nivel: 3, tipo: 'ordenar',
    enunciado: 'Pomos gelo numa panela ao lume durante muito tempo. Ordena o que vamos ver.',
    itens: ['Gelo', 'Água líquida', 'Água a ferver', 'Vapor de água a sair'],
    pista: 'Primeiro derrete, depois ferve.',
    explicacao: 'Muito bem! Com o calor, o gelo derrete, a água aquece, ferve e passa a vapor.',
    explicacao2: 'É a mesma água a mudar de forma: sólida, depois líquida e depois vapor.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.027', subtema: AQ,
    objetivo: 'Ordenar os passos para fazer cubos de gelo.',
    nivel: 1, tipo: 'ordenar',
    enunciado: 'Ordena os passos para fazer cubos de gelo.',
    itens: ['Encher a forma com água', 'Pôr a forma no congelador', 'Esperar algumas horas', 'Tirar os cubos de gelo'],
    pista: 'Primeiro precisas de água.',
    explicacao: 'Boa! O frio do congelador transforma a água em gelo.',
    explicacao2: 'A água precisa de tempo no frio para ficar sólida. Se tirares cedo demais, ainda está líquida.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.028', subtema: AQ,
    objetivo: 'Ordenar as etapas da confeção de um bolo, reconhecendo a ação do calor.',
    nivel: 2, tipo: 'ordenar',
    enunciado: 'Ordena os passos para fazer um bolo com a ajuda de um adulto.',
    itens: ['Juntar os ingredientes', 'Mexer até fazer uma massa', 'Pôr a massa no forno quente', 'Tirar o bolo já cozido'],
    pista: 'O forno só entra depois de haver massa.',
    explicacao: 'Muito bem! O calor do forno transforma a massa mole num bolo fofo.',
    explicacao2: 'Depois de cozido, o bolo nunca mais volta a ser massa crua.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.029', subtema: MAT,
    objetivo: 'Classificar objetos quanto à flutuação.',
    nivel: 1, tipo: 'classificar',
    enunciado: 'Arruma os objetos: flutuam ou afundam na água?',
    categorias: ['Flutua', 'Afunda'],
    itensCat: [{ t: 'Rolha de cortiça', c: 0 }, { t: 'Folha de árvore', c: 0 }, { t: 'Palito de madeira', c: 0 }, { t: 'Moeda', c: 1 }, { t: 'Prego', c: 1 }, { t: 'Berlinde de vidro', c: 1 }, { t: 'Pedra', c: 1 }],
    pista: 'A madeira e a cortiça ficam à tona.',
    explicacao: 'Muito bem! A cortiça, a madeira e a folha flutuam; a moeda, o prego, o berlinde e a pedra afundam.',
    explicacao2: 'Faz a experiência num alguidar com água, com a ajuda de um adulto, e confirma.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.030', subtema: MAT,
    objetivo: 'Classificar materiais quanto à solubilidade em água.',
    nivel: 3, tipo: 'classificar',
    enunciado: 'Arruma os materiais: dissolvem-se ou não na água?',
    categorias: ['Dissolve-se', 'Não se dissolve'],
    itensCat: [{ t: 'Açúcar', c: 0 }, { t: 'Sal', c: 0 }, { t: 'Café solúvel', c: 0 }, { t: 'Areia', c: 1 }, { t: 'Arroz', c: 1 }, { t: 'Azeite', c: 1 }],
    pista: 'O azeite fica a boiar por cima da água.',
    explicacao: 'Excelente! O açúcar, o sal e o café solúvel dissolvem-se; a areia, o arroz e o azeite não.',
    explicacao2: 'O que se dissolve «desaparece» na água; o que não se dissolve continua a ver-se.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.031', subtema: MAT,
    objetivo: 'Classificar materiais em transparentes e opacos.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os objetos: transparentes ou opacos?',
    categorias: ['Transparente', 'Opaco'],
    itensCat: [{ t: 'Vidro da janela', c: 0 }, { t: 'Água limpa num copo', c: 0 }, { t: 'Película aderente', c: 0 }, { t: 'Porta de madeira', c: 1 }, { t: 'Livro', c: 1 }, { t: 'Tacho de metal', c: 1 }],
    pista: 'Consegues ver através dele?',
    explicacao: 'Muito bem! Através dos transparentes vemos; os opacos não deixam passar a luz.',
    explicacao2: 'Põe a mão atrás de cada objeto: se a vês, é transparente; se não a vês, é opaco.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.032', subtema: MAT,
    objetivo: 'Classificar objetos em flexíveis e rígidos.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os objetos: flexíveis ou rígidos?',
    categorias: ['Flexível (dobra-se)', 'Rígido (não se dobra)'],
    itensCat: [{ t: 'Elástico', c: 0 }, { t: 'Folha de papel', c: 0 }, { t: 'Meia de tecido', c: 0 }, { t: 'Tijolo', c: 1 }, { t: 'Pedra', c: 1 }, { t: 'Copo de vidro', c: 1 }],
    pista: 'Experimenta dobrar com as mãos (sem partir!).',
    explicacao: 'Boa! O elástico, o papel e a meia dobram-se; o tijolo, a pedra e o copo de vidro não.',
    explicacao2: 'Se tentares dobrar um copo de vidro, ele parte-se. Por isso é rígido.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.033', subtema: AQ,
    objetivo: 'Distinguir transformações reversíveis de irreversíveis.',
    nivel: 3, tipo: 'classificar',
    enunciado: 'Arruma as transformações: podem voltar ao que eram ou não?',
    categorias: ['Pode voltar ao que era', 'Não volta atrás'],
    itensCat: [{ t: 'Gelo derretido', c: 0 }, { t: 'Chocolate derretido', c: 0 }, { t: 'Cera de vela derretida', c: 0 }, { t: 'Ovo cozido', c: 1 }, { t: 'Pão torrado', c: 1 }, { t: 'Bolo cozido', c: 1 }, { t: 'Papel queimado', c: 1 }],
    pista: 'O que derrete pode voltar a ficar sólido no frio.',
    explicacao: 'Fantástico! O que derrete pode voltar a solidificar; o que foi cozido, torrado ou queimado não volta atrás.',
    explicacao2: 'Põe chocolate derretido no frigorífico e ele endurece outra vez. Mas o pão torrado nunca volta a ser pão fresco.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.034', subtema: VD,
    objetivo: 'Distinguir recursos analógicos de recursos digitais.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os recursos: analógicos ou digitais?',
    categorias: ['Analógico', 'Digital'],
    itensCat: [{ t: 'Relógio de ponteiros', c: 0 }, { t: 'Livro de papel', c: 0 }, { t: 'Carta escrita à mão', c: 0 }, { t: 'Tablet', c: 1 }, { t: 'Computador', c: 1 }, { t: 'Telemóvel', c: 1 }],
    pista: 'Os digitais têm ecrã e precisam de bateria ou eletricidade.',
    explicacao: 'Muito bem! O tablet, o computador e o telemóvel são digitais.',
    explicacao2: 'Um livro de papel lês sem ligar nada; um tablet tens de ligar.'
  },
  {
    ...MT, ...N12, id: 'em.materiais.035', subtema: DIG,
    objetivo: 'Distinguir comportamentos seguros e inseguros no uso de dispositivos digitais.',
    nivel: 2, tipo: 'classificar',
    enunciado: 'Arruma os comportamentos com o tablet ou o computador.',
    categorias: ['Seguro', 'Não é seguro'],
    itensCat: [{ t: 'Pedir ajuda a um adulto quando aparece algo estranho', c: 0 }, { t: 'Usar o tablet durante o tempo combinado', c: 0 }, { t: 'Jogar com a família', c: 0 }, { t: 'Dizer a tua morada a um desconhecido na internet', c: 1 }, { t: 'Dar a palavra-passe aos amigos', c: 1 }, { t: 'Enviar fotografias tuas a quem não conheces', c: 1 }],
    pista: 'Os dados pessoais são só teus e da tua família.',
    explicacao: 'Excelente! Na internet, nunca partilhes dados pessoais e pede sempre ajuda a um adulto.',
    explicacao2: 'Na rua não dás a tua morada a estranhos. Na internet é igual.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.036', subtema: MAT,
    objetivo: 'Prever que a cortiça flutua.',
    nivel: 1, tipo: 'completar',
    enunciado: 'Uma rolha de cortiça ___ na água.',
    opcoes: ['afunda', 'flutua', 'dissolve-se'], correta: 1,
    pista: 'Os pescadores usam cortiça nas redes para não irem ao fundo.',
    explicacao: 'Boa! A cortiça é muito leve e flutua.',
    explicacao2: 'A cortiça vem do sobreiro, uma árvore muito comum no Alentejo, e fica sempre à tona da água.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.037', subtema: AQ,
    objetivo: 'Prever que a água muito aquecida se transforma em vapor.',
    nivel: 2, tipo: 'completar',
    enunciado: 'Quando a água é muito aquecida, ferve e transforma-se em ___.',
    opcoes: ['gelo', 'areia', 'vapor'], correta: 2,
    pista: 'É o «fuminho» branco que sai da chaleira.',
    explicacao: 'Muito bem! A água a ferver transforma-se em vapor de água.',
    explicacao2: 'Na cozinha, quando a sopa ferve, vês o vapor a subir da panela.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.038', subtema: AQ,
    objetivo: 'Prever o efeito do calor na cera da vela.',
    nivel: 2, tipo: 'completar',
    enunciado: 'Com o calor da chama, a cera da vela ___.',
    opcoes: ['derrete', 'congela', 'fica mais dura'], correta: 0,
    pista: 'Olha para a parte de cima de uma vela acesa.',
    explicacao: 'Certo! O calor da chama derrete a cera. Quando arrefece, a cera volta a ficar sólida.',
    explicacao2: 'Vês as gotas de cera a escorrer pela vela? Ao arrefecerem, ficam duras outra vez.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.039', subtema: EMB,
    objetivo: 'Interpretar a indicação do prazo de validade.',
    nivel: 3, tipo: 'completar',
    enunciado: 'Num pacote de iogurtes, a data depois de «consumir até» diz-nos ___.',
    opcoes: ['quando a vaca deu o leite', 'o preço dos iogurtes', 'até quando se podem comer com segurança'], correta: 2,
    pista: 'Depois dessa data, os iogurtes não se devem comer.',
    explicacao: 'Excelente! É o prazo de validade: depois dessa data, o alimento pode fazer mal.',
    explicacao2: 'Antes de comer, pede a um adulto para ver a data no pacote. É um bom hábito!'
  },
  {
    ...MT, ...T20, id: 'em.materiais.040', subtema: VD,
    objetivo: 'Identificar uma desvantagem do uso excessivo de ecrãs.',
    nivel: 2, tipo: 'completar',
    enunciado: 'Uma desvantagem de passar muito tempo em frente aos ecrãs é ___.',
    opcoes: ['aprender coisas novas', 'falar com a família que está longe', 'ficar menos tempo a brincar ao ar livre'], correta: 2,
    pista: 'Procura a única coisa que não é boa.',
    explicacao: 'Muito bem! Aprender e falar com a família são vantagens. Brincar menos ao ar livre é uma desvantagem.',
    explicacao2: 'A tecnologia tem coisas boas e menos boas: o segredo é usá-la com conta, peso e medida.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.041', subtema: MAT,
    objetivo: 'Identificar objetos feitos de metal.',
    nivel: 1, tipo: 'tocar',
    enunciado: 'Toca nos objetos feitos de metal.',
    tokens: ['🔑 chave', '🧸 peluche', '📒 caderno', '📎 clipe', '🧦 meia', '🪙 moeda'],
    corretos: [0, 3, 5],
    pista: 'O metal é duro, frio ao toque e brilhante.',
    explicacao: 'Boa! A chave, o clipe e a moeda são feitos de metal.',
    explicacao2: 'O peluche e a meia são de tecido; o caderno é de papel.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.042', subtema: AQ,
    objetivo: 'Prever que materiais derretem com o calor.',
    nivel: 2, tipo: 'tocar',
    enunciado: 'Toca em tudo o que derrete com o calor do sol num dia muito quente.',
    tokens: ['🧊 gelo', '🍫 chocolate', '🪨 pedra', '🧈 manteiga', '🥄 colher de madeira', '🍦 gelado'],
    corretos: [0, 1, 3, 5],
    pista: 'Pensa no que fica mole ou líquido num dia de verão.',
    explicacao: 'Muito bem! O gelo, o chocolate, a manteiga e o gelado derretem ao calor do sol.',
    explicacao2: 'A pedra e a colher de madeira ficam quentes ao sol, mas não derretem.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.043', subtema: OBJ,
    objetivo: 'Identificar objetos que precisam de energia elétrica para funcionar.',
    nivel: 2, tipo: 'tocar',
    enunciado: 'Toca nos objetos que precisam de eletricidade ou de pilhas para funcionar.',
    tokens: ['💡 candeeiro', '📱 telemóvel', '📕 livro', '🪁 papagaio de papel', '📺 televisão', '🖍️ lápis de cera'],
    corretos: [0, 1, 4],
    pista: 'Têm ficha, bateria ou pilhas.',
    explicacao: 'Excelente! O candeeiro, o telemóvel e a televisão precisam de energia elétrica.',
    explicacao2: 'O livro, o papagaio e o lápis de cera funcionam sem ligar nada à tomada.'
  },
  {
    ...MT, ...REV_MAT, id: 'em.materiais.044', subtema: MAT,
    objetivo: 'Prever que a madeira flutua.',
    nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes objetos flutua na água?',
    opcoes: ['🪨', '🪵', '🔑'], correta: 1,
    pista: 'É feito de um material que vem das árvores.',
    explicacao: 'Muito bem! O tronco de madeira flutua; a pedra e a chave afundam.',
    explicacao2: 'Nos rios, às vezes vês troncos a boiar e a descer com a corrente.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.045', subtema: EMB,
    objetivo: 'Reconhecer o símbolo de reciclável.',
    nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes símbolos quer dizer que a embalagem é reciclável?',
    opcoes: ['🔥', '☂️', '♻️'], correta: 2,
    pista: 'São setas que andam à roda.',
    explicacao: 'Boa! As setas a andar à roda querem dizer que o material pode ser reciclado.',
    explicacao2: 'Reciclar é dar uma nova vida ao material: a embalagem volta a ser usada para fazer coisas novas.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.046', subtema: AQ,
    objetivo: 'Prever que alimento derrete ao calor.',
    nivel: 1, tipo: 'imagem',
    enunciado: 'Qual destes alimentos derrete se ficar ao sol num dia quente?',
    opcoes: ['🥕', '🍫', '🍞'], correta: 1,
    pista: 'Fica mole e suja as mãos.',
    explicacao: 'Certo! O chocolate derrete com o calor.',
    explicacao2: 'Se puseres o chocolate derretido no frigorífico, ele volta a ficar duro.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.047', subtema: EMB,
    objetivo: 'Reconhecer o símbolo de produto inflamável.',
    nivel: 2, tipo: 'imagem',
    enunciado: 'Qual destes desenhos numa embalagem avisa que o produto pode pegar fogo?',
    opcoes: ['♻️', '🔥', '⬆️'], correta: 1,
    pista: 'Mostra aquilo que sai de uma fogueira.',
    explicacao: 'Muito bem! A chama quer dizer «inflamável»: o produto deve ficar longe do fogo e do calor.',
    explicacao2: 'Quando vês uma chama numa embalagem, não lhe mexes e deixas o produto para os adultos.'
  },
  {
    ...MT, ...N12, id: 'em.materiais.048', subtema: DIG,
    objetivo: 'Proteger os dados pessoais na internet.',
    nivel: 2, tipo: 'situacao',
    enunciado: 'Num jogo online, alguém que não conheces pergunta onde moras. O que deves fazer?',
    opcoes: ['Dizer a morada', 'Não responder e contar a um adulto', 'Enviar uma fotografia da tua casa'], correta: 1,
    pista: 'A tua morada é um dado pessoal.',
    explicacao: 'Muito bem! Nunca se dá a morada a desconhecidos. Contar a um adulto é a escolha certa.',
    explicacao2: 'Na internet nem sempre sabemos quem está do outro lado. Um adulto de confiança ajuda-te.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.049', subtema: DIG,
    objetivo: 'Adotar comportamentos saudáveis no tempo de ecrã.',
    nivel: 1, tipo: 'situacao',
    enunciado: 'Estás no tablet há muito tempo e os teus olhos estão cansados. O que deves fazer?',
    opcoes: ['Desligar o tablet e ir brincar ou descansar', 'Aproximar mais a cara do ecrã', 'Jogar até à hora de jantar'], correta: 0,
    pista: 'Os olhos estão a pedir uma pausa.',
    explicacao: 'Boa! Fazer pausas e brincar longe dos ecrãs faz bem aos olhos e ao corpo.',
    explicacao2: 'Combina com um adulto quanto tempo podes usar o tablet e depois vai brincar.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.050', subtema: EMB,
    objetivo: 'Reconhecer o símbolo de perigo de produto tóxico.',
    nivel: 3, tipo: 'situacao',
    enunciado: 'Na garagem, encontras um frasco com uma caveira desenhada. O que deves fazer?',
    opcoes: ['Abrir o frasco para cheirar', 'Brincar com o frasco', 'Não lhe mexer e avisar um adulto'], correta: 2,
    pista: 'A caveira é um sinal de perigo.',
    explicacao: 'Muito bem! A caveira quer dizer que o produto é tóxico. Não se mexe e avisa-se um adulto.',
    explicacao2: 'Este desenho é um aviso muito sério: o produto pode fazer muito mal se for tocado, cheirado ou engolido.'
  },
  {
    ...MT, ...SNT28, id: 'em.materiais.051', subtema: CIE,
    objetivo: 'Planear uma forma simples de comprovar uma ideia.',
    nivel: 2, tipo: 'situacao',
    enunciado: 'Queres saber se o sal se dissolve na água. Como podes descobrir?',
    opcoes: ['Adivinhar sem experimentar', 'Pôr uma colher de sal num copo de água, mexer e observar', 'Perguntar a um colega e não verificar'], correta: 1,
    pista: 'Os cientistas experimentam para ter a certeza.',
    explicacao: 'Excelente! Fazer a experiência é a melhor forma de comprovar uma ideia.',
    explicacao2: 'Experimenta em casa com um adulto: mexe bem e vê se o sal desaparece na água.'
  },
  {
    ...MT, ...T21, id: 'em.materiais.052', subtema: AQ,
    objetivo: 'Prever que o arrefecimento faz o chocolate solidificar.',
    nivel: 3, tipo: 'situacao',
    enunciado: 'Deixaste um chocolate no bolso ao sol e ele derreteu. O que podes fazer para ele ficar sólido outra vez?',
    opcoes: ['Deixá-lo mais tempo ao sol', 'Pô-lo no frigorífico', 'Pô-lo em água quente'], correta: 1,
    pista: 'O calor derrete; o que faz o contrário?',
    explicacao: 'Fantástico! No frio do frigorífico, o chocolate arrefece e volta a ficar sólido.',
    explicacao2: 'O calor derreteu o chocolate; o frio desfaz essa mudança e ele endurece de novo.'
  },
  {
    ...MT, ...SNT28, id: 'em.materiais.053', subtema: CIE,
    objetivo: 'Formular uma hipótese sobre o efeito do calor num material.',
    nivel: 3, tipo: 'escrita',
    enunciado: 'Pões um cubo de gelo num prato dentro de casa e outro ao sol. O que achas que vai acontecer? Escreve a tua hipótese e explica porquê.',
    criterios: 'A criança faz uma previsão (ex.: «os dois derretem, mas o do sol derrete mais depressa») e dá uma razão relacionada com o calor. Valorizar a previsão mesmo que diferente do resultado, desde que justificada.',
    pista: 'Onde está mais calor?',
    explicacao: 'Muito bem! Uma hipótese é o que achamos que vai acontecer. Depois, a experiência mostra se tínhamos razão.',
    explicacao2: 'Experimenta com um adulto e regista quanto tempo demora cada cubo a derreter.'
  },
  {
    ...MT, ...T20, id: 'em.materiais.054', subtema: VD,
    objetivo: 'Indicar uma vantagem e uma desvantagem de um recurso digital.',
    nivel: 3, tipo: 'escrita',
    enunciado: 'Escreve uma vantagem e uma desvantagem do telemóvel.',
    criterios: 'A criança indica uma vantagem válida (ex.: falar com quem está longe, pedir ajuda, tirar fotografias) e uma desvantagem válida (ex.: cansa os olhos, tira tempo para brincar, pode distrair). As duas devem estar claramente distinguidas.',
    pista: 'Pensa numa coisa boa e numa coisa menos boa.',
    explicacao: 'Boa! Saber as vantagens e as desvantagens ajuda-nos a usar a tecnologia com cuidado.',
    explicacao2: 'O telemóvel ajuda a falar com a família, mas usá-lo demais tira tempo para brincar e dormir.'
  },
  {
    ...MT, ...N13, id: 'em.materiais.055', subtema: EMB,
    objetivo: 'Identificar e interpretar símbolos informativos em embalagens reais.',
    nivel: 2, tipo: 'escrita',
    enunciado: 'Com a ajuda de um adulto, procura uma embalagem em casa. Descreve um símbolo que lá encontres e escreve o que significa.',
    criterios: 'A criança descreve um símbolo real da embalagem (ex.: setas da reciclagem, boneco a deitar lixo no caixote, copo partido, prazo de validade) e indica corretamente o seu significado.',
    pista: 'Procura desenhos pequenos perto do código de barras.',
    explicacao: 'Muito bem! As embalagens têm símbolos que nos dão informação importante.',
    explicacao2: 'Os símbolos são como pequenas mensagens: dizem-nos como usar, guardar ou deitar fora a embalagem.'
  }
];
