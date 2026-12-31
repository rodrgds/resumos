import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoInformacao: ExamQuestion[] = [
  {
    id: 'lbaw-treino-informacao-01',
    title: 'Organizar um catálogo',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    prompt:
      'Num portal de espetáculos, qual destes é um esquema de organização **exato**?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Concertos agrupados pelo ambiente que transmitem',
          correct: false,
          explanation:
            'O ambiente é subjetivo: o mesmo concerto pode caber em vários grupos. É um esquema ambíguo.',
        },
        {
          text: 'Concertos arrumados por tema ou género musical',
          correct: false,
          explanation:
            'Organizar por tópico é o exemplo típico de esquema ambíguo: a fronteira entre géneros é discutível.',
        },
        {
          text: 'Concertos separados pelo público a que se dirigem',
          correct: false,
          explanation:
            'Organizar por audiência é um esquema ambíguo, porque os públicos sobrepõem-se.',
        },
        {
          text: 'Concertos listados pela data em que se realizam',
          correct: true,
          explanation:
            'Cada concerto tem uma data objetiva, por isso o lugar dele na lista não depende de interpretação. É um esquema cronológico.',
        },
      ],
    },
    solution: 'Concertos listados pela data em que se realizam.',
    reasoning:
      'Alfabético, cronológico e geográfico são esquemas exatos. Por tópico, tarefa ou audiência são ambíguos: ajudam quem explora, mas exigem decisões de classificação.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#quatro-sistemas-da-arquitetura-de-informação',
  },
  {
    id: 'lbaw-treino-informacao-02',
    title: 'Três zonas de navegação',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    context:
      '| Zona | Ligações |\n| --- | --- |\n| A | Receitas, Cursos, Comunidade, no topo de todas as páginas |\n| B | Iniciação, Pastelaria, Pão, ao lado das páginas da área Cursos |\n| C | "técnica de escalfar", no meio do texto de uma receita, para outra página que a explica |',
    prompt:
      'Numa página de uma escola de cozinha há três conjuntos de ligações. Que tipos de navegação são A, B e C, por esta ordem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Global, local, suplementar',
          correct: false,
          explanation:
            'C está dentro do conteúdo. A navegação suplementar está fora da hierarquia base, como um sitemap ou um índice do site.',
        },
        {
          text: 'Local, global, contextual',
          correct: false,
          explanation:
            'Troca as duas primeiras. O que se repete em todas as páginas é a navegação global.',
        },
        {
          text: 'Global, local, contextual',
          correct: true,
          explanation:
            'A existe em todo o site, B percorre a secção atual e C nasce do assunto do texto.',
        },
        {
          text: 'Global, contextual, local',
          correct: false,
          explanation:
            'B depende da secção onde se está, não do conteúdo do texto. C é que associa conceitos.',
        },
      ],
    },
    solution: 'Global, local, contextual.',
    reasoning:
      'A navegação global está presente em todas as páginas e dá acesso às áreas principais. A local explora a secção em que se está. A contextual liga conteúdos relacionados a partir do próprio texto.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#navegação-global-local-e-contextual',
  },
  {
    id: 'lbaw-treino-informacao-03',
    title: 'Decisões discutíveis numa loja',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    prompt:
      'Qual destas decisões de interface é um padrão enganador (dark pattern)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pedir confirmação antes de apagar a conta e avisar que os dados se perdem',
          correct: false,
          explanation:
            'Protege de um erro grave e explica a consequência. Serve a pessoa.',
        },
        {
          text: 'Mostrar os portes e o preço total antes de pedir os dados de pagamento',
          correct: false,
          explanation:
            'É o contrário de esconder custos. A pessoa decide com a informação toda.',
        },
        {
          text: 'Aceitar cookies com um clique, mas só os recusar ao fim de três ecrãs',
          correct: true,
          explanation:
            'A diferença de esforço empurra a pessoa para a escolha que interessa ao site.',
        },
        {
          text: 'Dar mais destaque ao botão Guardar do que ao botão Cancelar no perfil',
          correct: false,
          explanation:
            'Hierarquia visual normal: a ação principal do formulário destaca-se e a outra continua visível.',
        },
      ],
    },
    solution:
      'Aceitar cookies com um clique, mas só os recusar ao fim de três ecrãs.',
    reasoning:
      'Um padrão enganador leva a pessoa a fazer algo contra o seu interesse, por exemplo escondendo ou dificultando uma opção. Nem todo o destaque ou passo extra é enganador: importa saber se ajuda a decidir ou se dificulta uma escolha legítima.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#princípios-de-apresentação',
  },
  {
    id: 'lbaw-treino-informacao-04',
    title: 'O que as pessoas escrevem na pesquisa',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    context:
      '| Termo pesquisado | Pesquisas por mês |\n| --- | --- |\n| multa | 340 |\n| pagar multa atraso | 125 |\n| penalização | 6 |\n| débitos | 4 |',
    prompt:
      'Uma biblioteca tem no menu a entrada "Regularização de débitos", ligada à tabela `penalizacao`. Muita gente não a encontra e recorre à pesquisa interna. Com base nos termos mais usados para chegar a essa página, que rótulo deve a equipa experimentar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Penalizações',
          correct: false,
          explanation:
            'É o nome da tabela, com aspeto de rótulo. Quase ninguém pesquisa por ele.',
        },
        {
          text: 'Multas por atraso',
          correct: true,
          explanation:
            'Usa a palavra que as pessoas já escrevem e diz do que trata a página.',
        },
        {
          text: 'Os meus processos',
          correct: false,
          explanation:
            'Parece virado para a pessoa, mas não diz que ali se consultam e pagam multas.',
        },
        {
          text: 'Serviços financeiros',
          correct: false,
          explanation:
            'Usa a perspetiva da organização. É vago, e nada nas pesquisas aponta para esse termo.',
        },
      ],
    },
    solution: 'Multas por atraso.',
    reasoning:
      'Os rótulos devem usar o vocabulário de quem procura. Os registos da pesquisa interna são uma boa fonte, porque mostram as palavras que as pessoas escolhem sozinhas. Nomes de tabelas e de departamentos raramente coincidem com elas.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#quatro-sistemas-da-arquitetura-de-informação',
  },
  {
    id: 'lbaw-treino-informacao-05',
    title: 'Decisões numa biblioteca online',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    context:
      'No desenho do portal de uma biblioteca universitária, a equipa tomou quatro decisões:\n\n1. Agrupar as obras por área científica e por ano de publicação.\n2. Nomear a área pessoal como "Os meus empréstimos".\n3. Colocar um menu principal no topo e ligações "Obras relacionadas" em cada ficha.\n4. Permitir procurar por título e restringir resultados por idioma.',
    prompt:
      'A que sistemas da arquitetura de informação correspondem, respetivamente, as decisões de 1 a 4?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Organização, rotulagem, navegação e pesquisa.',
          correct: true,
          explanation:
            'Agrupar conteúdo é organização (1), escolher nomes é rotulagem (2), definir percursos é navegação (3) e procurar/filtrar é pesquisa (4).',
        },
        {
          text: 'Navegação, rotulagem, organização e pesquisa.',
          correct: false,
          explanation:
            'Categorizar obras por área e ano é organização de informação, enquanto menus e ligações relacionadas pertencem à navegação.',
        },
        {
          text: 'Organização, navegação, rotulagem e pesquisa.',
          correct: false,
          explanation:
            'Troca a escolha de nomes para uma área (rotulagem) pelos mecanismos de deslocação entre conteúdos (navegação).',
        },
        {
          text: 'Rotulagem, organização, pesquisa e navegação.',
          correct: false,
          explanation:
            'Inverte organização com rotulagem e troca o sistema de percursos entre páginas pelo sistema de pesquisa.',
        },
      ],
    },
    solution: 'Organização, rotulagem, navegação e pesquisa.',
    reasoning:
      'A arquitetura de informação assenta em quatro sistemas interdependentes: organização (como se agrupam e ordenam conteúdos), rotulagem (como se representam conceitos e ações), navegação (como o utilizador se desloca com contexto) e pesquisa (como encontra conteúdo diretamente sem percorrer toda a estrutura).',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#quatro-sistemas-da-arquitetura-de-informação',
  },
  {
    id: 'lbaw-treino-informacao-06',
    title: 'Uma caixa a mais no sitemap',
    source: 'Pergunta própria · Fácil',
    topic: 'informacao',
    prompt:
      'Este é o sitemap de um site de classificados. Que caixa não devia aparecer no diagrama?',
    diagram: {
      kind: 'mermaid',
      source:
        'flowchart TD\n  H["Página inicial"] --> R["Resultados da pesquisa"]\n  H --> N["Publicar anúncio"]\n  H --> F["Perguntas frequentes"]\n  R --> A["Anúncio"]\n  N --> V["Validar formulário"]',
      alt: 'Sitemap com a Página inicial no topo, ligada a Resultados da pesquisa, Publicar anúncio e Perguntas frequentes. Resultados da pesquisa liga-se a Anúncio. Publicar anúncio liga-se a Validar formulário.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Validar formulário',
          correct: true,
          explanation:
            'É um passo interno que corre quando se submete o anúncio. Ninguém navega até uma página "Validar formulário".',
        },
        {
          text: 'Publicar anúncio',
          correct: false,
          explanation:
            'O nome é uma ação, mas a caixa é a página com o formulário, aonde a pessoa chega por uma ligação.',
        },
        {
          text: 'Perguntas frequentes',
          correct: false,
          explanation:
            'Uma página estática também faz parte da estrutura do site. O sitemap não mostra só o conteúdo da base de dados.',
        },
        {
          text: 'Resultados da pesquisa',
          correct: false,
          explanation:
            'O conteúdo muda com cada pesquisa, mas continua a ser uma página onde a pessoa está e de onde segue para um anúncio.',
        },
      ],
    },
    solution: 'Validar formulário.',
    reasoning:
      'O sitemap mostra as páginas e as ligações principais do ponto de vista de quem usa o site. As operações que o sistema executa, como validar ou gravar, não são lugares aonde se vai. Uma página pode ter um verbo no nome, como "Publicar anúncio": o que conta é haver um ecrã a visitar.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#sitemap-da-loja-de-bilhetes',
  },
  {
    id: 'lbaw-treino-informacao-07',
    title: 'O caminho no topo da página',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    prompt:
      'Uma pessoa abre o Início, entra em Promoções e daí segue para Auscultadores. No topo dessa página lê `Início > Áudio > Auscultadores`. A loja está a funcionar como foi desenhada. O que representa este breadcrumb?',
    diagram: {
      kind: 'mermaid',
      source:
        'flowchart TD\n  I[Início] --> A[Áudio]\n  I --> P[Promoções]\n  A --> U[Auscultadores]\n  A --> C[Colunas]\n  P -.->|atalho| U',
      alt: 'Hierarquia do site. Início tem duas páginas filhas, Áudio e Promoções. Áudio tem as filhas Auscultadores e Colunas. Promoções tem uma ligação tracejada, marcada como atalho, para Auscultadores.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A posição da página na hierarquia do site, seja qual for o caminho seguido',
          correct: true,
          explanation:
            'Auscultadores pertence a Áudio. Quem chega por Promoções vê o mesmo breadcrumb que os outros.',
        },
        {
          text: 'O percurso feito pela pessoa, com as páginas pela ordem em que foram abertas',
          correct: false,
          explanation:
            'Um breadcrumb de percurso existe, mas aqui mostraria Promoções em vez de Áudio.',
        },
        {
          text: 'A navegação contextual da página, com ligações para assuntos relacionados',
          correct: false,
          explanation:
            'As ligações contextuais nascem do conteúdo. Estas indicam níveis acima da página atual.',
        },
        {
          text: 'A navegação local da secção Áudio, com as páginas vizinhas de Auscultadores',
          correct: false,
          explanation:
            'A navegação local mostraria as irmãs, como Colunas. Áudio é a página acima, não uma vizinha.',
        },
      ],
    },
    solution:
      'A posição da página na hierarquia do site, seja qual for o caminho seguido.',
    reasoning:
      'Um breadcrumb pode mostrar o caminho percorrido ou o lugar da página na hierarquia. As duas versões coincidem quando se desce sempre pela estrutura e divergem quando há atalhos. A versão hierárquica ajuda também quem chega diretamente de um motor de pesquisa.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#navegação-global-local-e-contextual',
  },
  {
    id: 'lbaw-treino-informacao-08',
    title: 'Três mil receitas num sitemap',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    prompt:
      'Um site tem 3000 receitas, todas mostradas com a mesma estrutura de página. Como devem aparecer no sitemap da fase de requisitos?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Como uma nota fora do diagrama, por serem páginas criadas a partir de dados',
          correct: false,
          explanation:
            'Ser dinâmica não a retira da estrutura. A página da receita é um destino central do site.',
        },
        {
          text: 'Como uma caixa por tabela da base de dados, ligada pelas chaves estrangeiras',
          correct: false,
          explanation:
            'Isso é o esquema relacional. O sitemap mostra o site do ponto de vista de quem o usa.',
        },
        {
          text: 'Como uma caixa para cada receita, ligada à categoria a que a receita pertence',
          correct: false,
          explanation:
            'Mostra os dados em vez da estrutura. O diagrama ficava ilegível e mudava a cada receita nova.',
        },
        {
          text: 'Como uma pilha de páginas "Receita", ligada à lista de onde se chega a elas',
          correct: true,
          explanation:
            'A pilha indica muitas páginas do mesmo tipo e mantém visível a estrutura do site.',
        },
      ],
    },
    solution:
      'Como uma pilha de páginas "Receita", ligada à lista de onde se chega a elas.',
    reasoning:
      'O sitemap dá uma visão condensada das páginas e das suas ligações. Páginas que partilham o mesmo modelo representam-se por um único símbolo empilhado. O modelo da base de dados não é a arquitetura de informação.',
  },
  {
    id: 'lbaw-treino-informacao-09',
    title: 'Testar um menu antes de o desenhar',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    prompt:
      'Uma equipa já definiu a hierarquia de menus de um portal, mas ainda não desenhou ecrãs. Quer saber se as pessoas conseguem descobrir onde fica "devolver uma encomenda" nessa hierarquia. Que método responde diretamente a isto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Inventário de conteúdo, com todas as páginas do portal numa tabela',
          correct: false,
          explanation:
            'Descreve o que existe. Não envolve utilizadores nem mede se encontram alguma coisa.',
        },
        {
          text: 'Teste A/B, com duas versões do portal entregues ao acaso às visitas',
          correct: false,
          explanation:
            'Precisa de versões implementadas e de tráfego. Aqui ainda nem há ecrãs.',
        },
        {
          text: 'Tree testing, com a tarefa feita sobre os menus só em texto',
          correct: true,
          explanation:
            'As pessoas procuram o destino numa estrutura já existente, sem influência do aspeto visual.',
        },
        {
          text: 'Card sorting aberto, com os conteúdos agrupados pelos participantes',
          correct: false,
          explanation:
            'Ajuda a criar grupos e nomes. Não mostra se alguém encontra um destino na hierarquia já decidida.',
        },
      ],
    },
    solution: 'Tree testing, com a tarefa feita sobre os menus só em texto.',
    reasoning:
      'Card sorting e tree testing são quase inversos: no primeiro as pessoas propõem a estrutura, no segundo experimentam uma estrutura proposta. Como o tree testing usa só texto, separa os problemas de organização e de rótulos dos problemas visuais.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#processo-investigar-estruturar-e-testar',
  },
  {
    id: 'lbaw-treino-informacao-10',
    title: 'Documentar uma reserva',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    prompt:
      'A reserva de um campo de ténis acontece toda no mesmo URL: escolhe-se o dia, aparecem as horas livres, confirma-se, e a zona central mostra o sucesso ou o aviso "hora já ocupada". Que artefacto documenta melhor o que a pessoa vê em cada passo e o que provoca a mudança?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um wireframe da página de reserva',
          correct: false,
          explanation:
            'Um wireframe mostra bem um estado, mas deixa de fora os seguintes e o que leva até eles.',
        },
        {
          text: 'Um wireflow do processo de reserva',
          correct: true,
          explanation:
            'Um wireflow junta a disposição de cada estado com as setas que explicam a passagem para o seguinte.',
        },
        {
          text: 'Um diagrama de classes do sistema',
          correct: false,
          explanation:
            'Um diagrama de classes descreve os dados guardados e as suas relações, não o que se passa no ecrã.',
        },
        {
          text: 'Um sitemap das páginas do portal',
          correct: false,
          explanation:
            'Num sitemap, a página inteira é uma só caixa e os estados internos desaparecem.',
        },
      ],
    },
    solution: 'Um wireflow do processo de reserva.',
    reasoning:
      'O wireflow combina wireframes com um fluxograma. É mais útil quando poucas páginas mudam muito de conteúdo com a interação, porque aí o sitemap mostra pouco e um wireframe isolado só regista um momento.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#wireflow-liga-estados-de-uma-interface',
  },
  {
    id: 'lbaw-treino-informacao-11',
    title: 'Três formas de encontrar notícias',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'Um portal de notícias implementa três mecanismos complementares de descoberta de conteúdo:\n\n1. O leitor escolhe manualmente fixar a secção "Ciência" no topo e ocultar "Desporto".\n2. O portal recomenda automaticamente artigos com base no histórico de leitura do utilizador.\n3. Uma vista "Mais relevantes" ordena notícias pelos votos e etiquetas atribuídos pela comunidade.',
    prompt:
      'A que soluções avançadas de navegação correspondem, por ordem, os mecanismos 1, 2 e 3?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1: Customização; 2: Visualização; 3: Navegação global.',
          correct: false,
          explanation:
            'Visualização baseia-se em propriedades visuais dos itens (como pesquisa por imagem), e votos da comunidade definem navegação social.',
        },
        {
          text: '1: Navegação local; 2: Personalização; 3: Pesquisa facetada.',
          correct: false,
          explanation:
            'Configurar opções visíveis é customização e ordenar conteúdo por votos e etiquetas comunitárias é navegação social.',
        },
        {
          text: '1: Customização; 2: Personalização; 3: Navegação social.',
          correct: true,
          explanation:
            'Customização dá controlo explícito ao utilizador (1), personalização adapta-se a partir de um modelo do utilizador (2) e navegação social usa sinais de outros utilizadores (3).',
        },
        {
          text: '1: Personalização; 2: Customização; 3: Navegação contextual.',
          correct: false,
          explanation:
            'Inverte personalização com customização: escolher explicitamente preferências é customização, e inferir recomendações é personalização.',
        },
      ],
    },
    solution: '1: Customização; 2: Personalização; 3: Navegação social.',
    reasoning:
      'A diferença central entre customização e personalização está em quem controla a adaptação: na customização o utilizador configura explicitamente as suas opções, enquanto na personalização o sistema adapta o conteúdo com base num modelo comportamental ou de perfil. Já a navegação social organiza o acesso a partir de contribuições coletivas, como votos ou etiquetas.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#navegação-global-local-e-contextual',
  },
  {
    id: 'lbaw-treino-informacao-12',
    title: 'Portal universitário por perfis',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'A página inicial do portal de uma universidade tem quatro entradas: "Candidatos", "Estudantes", "Docentes" e "Antigos alunos".',
    prompt: 'Que dificuldade é própria desta forma de organizar o conteúdo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cada entrada passa a precisar de contas e permissões próprias',
          correct: false,
          explanation:
            'Agrupar por público é uma forma de organizar conteúdo. Não obriga a controlar o acesso: um candidato pode ler a página dos docentes.',
        },
        {
          text: 'Os conteúdos de cada entrada têm de seguir a ordem alfabética',
          correct: false,
          explanation:
            'A ordem dentro de cada grupo é outra decisão. A divisão por público não a impõe.',
        },
        {
          text: 'A pesquisa deixa de poder devolver páginas de todo o portal',
          correct: false,
          explanation:
            'A pesquisa é outro sistema e pode abranger todas as entradas. Até ajuda quem não sabe por onde começar.',
        },
        {
          text: 'Há pessoas e conteúdos que pertencem a mais do que uma entrada',
          correct: true,
          explanation:
            'Um docente pode ser antigo aluno, e o calendário interessa a todos. A pessoa hesita, ou o conteúdo repete-se.',
        },
      ],
    },
    solution: 'Há pessoas e conteúdos que pertencem a mais do que uma entrada.',
    reasoning:
      'Organizar por público é um esquema ambíguo: ajuda quando os públicos têm tarefas diferentes, mas as fronteiras entre grupos não são exatas. Quem acumula papéis não sabe por onde entrar, e os conteúdos comuns têm de ser repetidos ou postos fora dos grupos.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#quatro-sistemas-da-arquitetura-de-informação',
  },
  {
    id: 'lbaw-treino-informacao-13',
    title: 'Margens num formulário vertical',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'Num formulário vertical de morada, o CSS aplica as seguintes margens a cada rótulo (`label`) e campo (`input`):',
    definitions:
      'label {\n  display: block;\n  margin-top: 6px;\n  margin-bottom: 24px;\n}\ninput {\n  display: block;\n  margin-bottom: 0;\n}',
    definitionsLanguage: 'css',
    prompt:
      'Nos testes, várias pessoas escrevem o código postal no campo que está acima do rótulo "Código postal". Que princípio de apresentação foi mal aplicado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Repetição',
          correct: false,
          explanation:
            'Trata de manter o mesmo estilo em elementos equivalentes. Todos os rótulos e campos seguem as mesmas regras.',
        },
        {
          text: 'Alinhamento',
          correct: false,
          explanation:
            'Trata das linhas comuns entre elementos. Rótulos e campos estão na mesma coluna e começam na mesma linha vertical.',
        },
        {
          text: 'Equilíbrio',
          correct: false,
          explanation:
            'Trata da distribuição do peso visual na página. Uma só coluna não leva ninguém a trocar de campo.',
        },
        {
          text: 'Proximidade',
          correct: true,
          explanation:
            'O rótulo fica a 6 px do campo de cima e a 24 px do seu. Parece pertencer ao de cima.',
        },
      ],
    },
    solution: 'Proximidade.',
    reasoning:
      'O que está mais perto é visto como um grupo. Aqui há 6 px entre um campo e o rótulo seguinte, e 24 px entre o rótulo e o seu próprio campo. Trocar os dois valores resolve: menos espaço dentro do grupo, mais espaço entre grupos.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#princípios-de-apresentação',
  },
  {
    id: 'lbaw-treino-informacao-14',
    title: 'Um ramo num wireflow de reserva',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    prompt:
      'Neste wireflow, o ramo `vaga ocupada` acaba num nó sem ecrã. O que deve ficar no lugar de `Erro 409`?',
    diagram: {
      kind: 'mermaid',
      source:
        'flowchart LR\n  F["Formulário de reserva (sala, data, hora, Confirmar)"] -->|vaga livre| S["Confirmação (resumo e botão Ver reservas)"]\n  F -->|vaga ocupada| E["Erro 409"]',
      alt: 'Wireflow horizontal com o ecrã Formulário de reserva à esquerda, contendo sala, data, hora e botão Confirmar. A seta vaga livre liga ao ecrã Confirmação com resumo e botão Ver reservas. A seta vaga ocupada liga a um nó final sem esboço chamado apenas Erro 409.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O ecrã inicial, para a pessoa recomeçar a reserva a partir do princípio',
          correct: false,
          explanation:
            'A pessoa perde o que já preencheu e não fica a saber o que aconteceu.',
        },
        {
          text: 'Nenhum ecrã, porque o wireflow documenta o percurso em que a reserva resulta',
          correct: false,
          explanation:
            'O wireflow mostra os estados por que a pessoa passa, e uma vaga ocupada é um deles. Sem o ramo, esse ecrã fica por desenhar.',
        },
        {
          text: 'O formulário com um aviso, os dados preenchidos e outros horários livres',
          correct: true,
          explanation:
            'Mostra o que a pessoa vê, conserva o que escreveu e dá-lhe uma forma de continuar.',
        },
        {
          text: 'Uma página de erro com o código 409 e o nome da restrição que falhou',
          correct: false,
          explanation:
            'São detalhes de quem programa. A pessoa continua sem saber o que pode fazer.',
        },
      ],
    },
    solution:
      'O formulário com um aviso, os dados preenchidos e outros horários livres.',
    reasoning:
      'Um wireflow liga esboços de ecrãs através das ações da pessoa. "Erro 409" é uma resposta do servidor, não um ecrã. O esboço deve mostrar a explicação, os dados que se mantêm e a saída para outro horário.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#wireflow-liga-estados-de-uma-interface',
  },
  {
    id: 'lbaw-treino-informacao-15',
    title: 'Onde está o recibo?',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'Numa loja de bilhetes, cinco pessoas tiveram de encontrar o recibo de uma compra. Quatro procuraram primeiro em "Sessões" e demoraram mais de dois minutos até abrir "Definições" e depois "Movimentos". No fim, todas elogiaram o aspeto do site.',
    prompt: 'O que deve a equipa fazer primeiro?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Dar mais contraste e mais tamanho à entrada "Definições" no menu',
          correct: false,
          explanation:
            'As pessoas não deixaram de ver a entrada. Não esperavam encontrar ali uma compra.',
        },
        {
          text: 'Repetir o teste com cem pessoas antes de mexer na interface',
          correct: false,
          explanation:
            'Quatro em cinco com a mesma dificuldade já é um sinal claro. Mais vale corrigir e voltar a testar com poucas pessoas.',
        },
        {
          text: 'Manter a interface, porque a tarefa foi concluída e o visual agradou',
          correct: false,
          explanation:
            'Gostar do aspeto não mede se as coisas se encontram. O tempo e o percurso mostram o problema.',
        },
        {
          text: 'Rever a secção onde estão as compras e o nome que essa página tem',
          correct: true,
          explanation:
            'Procuraram noutra secção, e "Movimentos" não lhes disse que ali havia recibos.',
        },
      ],
    },
    solution:
      'Rever a secção onde estão as compras e o nome que essa página tem.',
    reasoning:
      'Num teste de usabilidade conta mais o que as pessoas fazem do que o que dizem. Quando a maioria procura na secção errada, o problema está na organização ou nos rótulos. Depois de os mudar, repete-se a tarefa para confirmar a melhoria.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#processo-investigar-estruturar-e-testar',
  },
  {
    id: 'lbaw-treino-informacao-16',
    title: 'Um formulário com Bootstrap',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'Um programador diz que este formulário é fácil de usar e acessível porque usa Bootstrap:',
    definitions:
      '<div class="row g-3">\n  <div class="col-md-6">\n    <input type="text" class="form-control" placeholder="NIF">\n  </div>\n  <div class="col-md-6">\n    <div class="btn btn-primary" onclick="enviar()">Submeter</div>\n  </div>\n</div>',
    definitionsLanguage: 'html',
    prompt: 'Que problema continua por resolver neste código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A grelha não se adapta a ecrãs pequenos, porque a `.row` tem dois elementos',
          correct: false,
          explanation:
            'É o caso normal: as `col-md-6` ficam empilhadas nos ecrãs pequenos e lado a lado a partir do tamanho `md`.',
        },
        {
          text: 'O campo não tem um rótulo visível fixo e o botão não funciona com o teclado',
          correct: true,
          explanation:
            'O `placeholder` desaparece ao escrever, e um `div` não recebe foco nem reage a Enter ou Espaço.',
        },
        {
          text: 'Nenhum, porque `.form-control` cria o rótulo e `.btn` ativa a tecla Enter',
          correct: false,
          explanation:
            'As classes CSS só mudam o aspeto. O rótulo vem de `<label>` e o teclado vem de `<button>`.',
        },
        {
          text: 'O campo fica sem estilos até o JavaScript do Bootstrap acabar de carregar',
          correct: false,
          explanation:
            '`.form-control` é uma classe de CSS. O aspeto do campo não depende de JavaScript.',
        },
      ],
    },
    solution:
      'O campo não tem um rótulo visível fixo e o botão não funciona com o teclado.',
    reasoning:
      'Um framework CSS dá grelha, espaçamento e aspeto. O significado de cada elemento vem do HTML: `<label>` dá nome ao campo e `<button>` traz foco e teclado sem código extra. Essa escolha continua a ser de quem escreve a página.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-informacao-17',
    title: 'Pesquisa com eventos privados',
    source: 'Pergunta própria · Média',
    topic: 'informacao',
    context:
      'Numa plataforma de eventos, os eventos privados só podem ser vistos por convidados. Um visitante pesquisa e vê títulos de eventos privados nos resultados, embora receba 403 ao abri-los. Os convidados têm de conseguir pesquisar os seus eventos privados.',
    prompt: 'Que correção resolve o problema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Filtrar os resultados no servidor pelas permissões de quem pesquisa',
          correct: true,
          explanation:
            'O visitante deixa de ver os títulos privados, e cada convidado continua a encontrar os seus eventos.',
        },
        {
          text: 'Exigir sessão iniciada a todas as pessoas que usem a pesquisa',
          correct: false,
          explanation:
            'Quem tem conta mas não foi convidado continua a ver os títulos, e o visitante perde a pesquisa dos eventos públicos.',
        },
        {
          text: 'Mostrar o título do evento sem a ligação para a respetiva página',
          correct: false,
          explanation:
            'O título já é informação privada. Tirar a ligação não o esconde.',
        },
        {
          text: 'Retirar os eventos privados do índice usado pela pesquisa',
          correct: false,
          explanation:
            'Resolve a fuga, mas os convidados deixam de encontrar os eventos a que têm acesso.',
        },
      ],
    },
    solution:
      'Filtrar os resultados no servidor pelas permissões de quem pesquisa.',
    reasoning:
      'A página do evento verifica as permissões, mas a lista de resultados também mostra dados e precisa da mesma verificação. Estar no índice não torna um conteúdo público. O filtro faz-se no servidor, antes de enviar os resultados.',
    explanation: '/cadeiras/lbaw/interfaces-acessiveis/#pesquisa-e-resultados',
  },
  {
    id: 'lbaw-treino-informacao-18',
    title: 'O número ao lado do filtro',
    source: 'Pergunta própria · Difícil',
    topic: 'informacao',
    context:
      '| Produto | Cor | Tamanho |\n| --- | --- | --- |\n| P1 | azul | M |\n| P2 | azul | S |\n| P3 | verde | M |\n| P4 | vermelho | M |\n| P5 | verde | L |\n| P6 | azul | M |\n| P7 | vermelho | S |\n| P8 | preto | S |',
    prompt:
      'Estão selecionados Cor = azul, Cor = verde e Tamanho = M. Valores da mesma faceta combinam-se com OU, e facetas diferentes com E. O número ao lado de cada valor conta os produtos que têm esse valor e respeitam as seleções das **outras** facetas. Que número aparece ao lado de Tamanho S?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '4',
          correct: false,
          explanation:
            'É o total de resultados se S fosse acrescentado a M (P1, P2, P3 e P6), não os que têm S.',
        },
        {
          text: '1',
          correct: true,
          explanation:
            'Ignora-se a seleção de Tamanho e mantém-se a de Cor. Só P2 é S e tem cor azul ou verde.',
        },
        {
          text: '0',
          correct: false,
          explanation:
            'Resulta de exigir também Tamanho = M. A seleção da própria faceta não entra nesta contagem.',
        },
        {
          text: '3',
          correct: false,
          explanation:
            'Conta todos os produtos S (P2, P7 e P8) e esquece que a cor continua filtrada.',
        },
      ],
    },
    solution: '1.',
    reasoning:
      'Como os valores de uma faceta se somam com OU, a contagem de um valor não deve ser cortada pelas outras escolhas da mesma faceta. Se fosse, todos os tamanhos por selecionar mostravam 0 e pareciam inúteis. As seleções das outras facetas continuam a contar.',
    explanation: '/cadeiras/lbaw/interfaces-acessiveis/#pesquisa-e-resultados',
  },
];
