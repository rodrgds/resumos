import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoRequisitos: ExamQuestion[] = [
  {
    id: 'lbaw-treino-requisitos-01',
    title: 'Quatro frases para os requisitos suplementares',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    prompt:
      'A equipa separa os requisitos suplementares em regras de negócio, requisitos técnicos e restrições. Qual destas frases é uma **restrição**, por limitar o conjunto de soluções admissíveis?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A aplicação tem de continuar disponível se um dos servidores web falhar',
          correct: false,
          explanation:
            'É um requisito técnico de disponibilidade. Exige um resultado, sem impor a solução.',
        },
        {
          text: 'A pesquisa tem de responder em menos de dois segundos com 500 utilizadores',
          correct: false,
          explanation:
            'É um requisito técnico de desempenho: mede uma qualidade do sistema e deixa livre a forma de a atingir.',
        },
        {
          text: 'O servidor tem de ser escrito em PHP com a framework Laravel',
          correct: true,
          explanation:
            'Fixa a tecnologia antes do desenho. Exclui soluções que funcionariam igualmente bem para o utilizador.',
        },
        {
          text: 'Um sócio não pode ter mais de três livros emprestados ao mesmo tempo',
          correct: false,
          explanation:
            'É uma regra de negócio: limita o que acontece na biblioteca e existiria mesmo sem software.',
        },
      ],
    },
    solution: 'O servidor tem de ser escrito em PHP com a framework Laravel.',
    reasoning:
      'Uma regra de negócio limita o domínio, um requisito técnico descreve uma qualidade do sistema e uma restrição limita as escolhas de quem o constrói. A palavra "tem de" aparece nos três casos, por isso não serve para os distinguir. Pergunta antes o que fica proibido: um comportamento do negócio, um mau resultado técnico ou uma opção de desenho.',
    explanation:
      '/cadeiras/lbaw/requisitos/#funcionalidade-qualidade-e-regra-de-negócio',
  },
  {
    id: 'lbaw-treino-requisitos-02',
    title: 'Escrever uma user story',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    prompt:
      'Num site de notícias, qual destas user stories está bem escrita, com um papel, uma capacidade e um benefício adequados?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Como leitor, quero guardar artigos numa lista, para os ler quando tiver tempo.',
          correct: true,
          explanation:
            'Diz quem, o quê e para quê, sem escolher tabelas nem tecnologia.',
        },
        {
          text: 'Como leitor, quero filtrar artigos por tema, para poder usar o filtro por tema.',
          correct: false,
          explanation:
            'O benefício repete a capacidade. Não diz o que o leitor ganha com o filtro.',
        },
        {
          text: 'Como leitor, quero uma tabela `favorito` com índice, para ler artigos mais tarde.',
          correct: false,
          explanation:
            'Descreve uma solução técnica. A tabela e o índice decidem-se na especificação da base de dados.',
        },
        {
          text: 'Como programador, quero guardar artigos em cache, para fazer menos consultas.',
          correct: false,
          explanation:
            'Quem desenvolve não está a usar o site nesse papel, e a cache é uma decisão de implementação.',
        },
      ],
    },
    solution:
      'Como leitor, quero guardar artigos numa lista, para os ler quando tiver tempo.',
    reasoning:
      'Uma user story descreve uma interação desejada por quem usa o sistema: quem, o quê e porquê. O benefício deve justificar a capacidade, não repeti-la. Decisões técnicas ficam para os artefactos seguintes.',
    explanation: '/cadeiras/lbaw/requisitos/#histórias-de-utilizador',
  },
  {
    id: 'lbaw-treino-requisitos-03',
    title: 'Quatro frases do mesmo documento',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    context:
      '| Id | Frase |\n| --- | --- |\n| F1 | Um membro não pode avaliar uma receita da sua autoria. |\n| F2 | Um membro edita uma avaliação que publicou. |\n| F3 | A aplicação tem de usar PostgreSQL. |\n| F4 | 95% das páginas de receita respondem em menos de 1 segundo, com 200 utilizadores simultâneos. |',
    prompt: 'Como se classificam F1, F2, F3 e F4, por esta ordem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Funcional, regra de negócio, restrição, técnico',
          correct: false,
          explanation:
            'Troca as duas primeiras. F1 não oferece uma ação, proíbe-a num caso. F2 é a ação disponível.',
        },
        {
          text: 'Regra de negócio, funcional, restrição, técnico',
          correct: true,
          explanation:
            'F1 limita quem pode avaliar, F2 é uma interação, F3 fixa uma tecnologia e F4 exige um desempenho mensurável.',
        },
        {
          text: 'Restrição, funcional, regra de negócio, técnico',
          correct: false,
          explanation:
            'F1 vem do domínio das receitas, não do projeto técnico. F3 nada diz sobre o negócio.',
        },
        {
          text: 'Regra de negócio, funcional, técnico, restrição',
          correct: false,
          explanation:
            'Troca as duas últimas. F3 retira liberdade ao desenho, enquanto F4 descreve uma qualidade a medir.',
        },
      ],
    },
    solution: 'Regra de negócio, funcional, restrição, técnico.',
    reasoning:
      'Um requisito funcional diz o que se pode fazer. Uma regra de negócio condiciona o domínio, seja qual for a tecnologia. Um requisito técnico fala de qualidades como desempenho ou disponibilidade, e uma restrição limita as soluções possíveis.',
    explanation:
      '/cadeiras/lbaw/requisitos/#funcionalidade-qualidade-e-regra-de-negócio',
  },
  {
    id: 'lbaw-treino-requisitos-04',
    title: 'O que falta no diagrama de atores',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    prompt:
      'Uma loja online em Laravel já tem no diagrama os atores Cliente e Administrador. Qual destes elementos também deve aparecer como ator?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O controlador Laravel que valida o carrinho e cria cada encomenda',
          correct: false,
          explanation:
            'É código do próprio sistema. Os atores estão do lado de fora e interagem com ele.',
        },
        {
          text: 'A fila de tarefas que processa e envia os emails de confirmação',
          correct: false,
          explanation:
            'A fila é um mecanismo interno. Se houvesse um serviço de email de terceiros, esse sim seria externo.',
        },
        {
          text: 'A base de dados PostgreSQL que guarda os produtos e as encomendas',
          correct: false,
          explanation:
            'Faz parte da solução que está a ser construída. É um componente interno.',
        },
        {
          text: 'O serviço do banco que cobra o cartão e confirma cada pagamento',
          correct: true,
          explanation:
            'É outro sistema, fora da loja, que troca informação com ela. Um ator não tem de ser uma pessoa.',
        },
      ],
    },
    solution:
      'O serviço do banco que cobra o cartão e confirma cada pagamento.',
    reasoning:
      'Um ator é qualquer entidade externa que interage com o sistema: pessoas num papel ou outros sistemas. Componentes internos, como a base de dados, os controladores e as filas, não são atores. O critério é a fronteira do sistema.',
    explanation: '/cadeiras/lbaw/requisitos/#atores-e-objetivos',
  },
  {
    id: 'lbaw-treino-requisitos-05',
    title: 'Requisito de desempenho',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    prompt:
      'Qual destes requisitos de desempenho permite que duas equipas, com o mesmo servidor, façam o mesmo teste e cheguem à mesma conclusão?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'As pesquisas respondem em cerca de 1 s na maioria dos casos, com uma carga normal',
          correct: false,
          explanation:
            '"Cerca de", "maioria" e "normal" ficam ao critério de quem testa.',
        },
        {
          text: 'As pesquisas usam um índice GIN para responderem depressa, com 10 000 produtos',
          correct: false,
          explanation:
            'Prescreve uma solução e deixa "depressa" por definir. O índice pode existir e a pesquisa continuar lenta.',
        },
        {
          text: 'As pesquisas são 3 vezes mais rápidas do que em lojas parecidas, com 10 000 produtos',
          correct: false,
          explanation:
            'Tem números, mas não diz com que lojas se compara nem em que condições elas foram medidas.',
        },
        {
          text: '95% das pesquisas respondem em menos de 1 s, com 10 000 produtos e 100 utilizadores',
          correct: true,
          explanation:
            'Tem medida, limite, volume de dados e carga. O teste pode ser repetido e o resultado é sim ou não.',
        },
      ],
    },
    solution:
      '95% das pesquisas respondem em menos de 1 s, com 10 000 produtos e 100 utilizadores.',
    reasoning:
      'Um requisito técnico útil é verificável: diz o que se mede, o valor a cumprir e as condições do teste. Ter um número não chega se a referência for vaga. Indicar a solução também não garante o resultado pretendido.',
    explanation: '/cadeiras/lbaw/requisitos/#requisitos-e-prioridades',
  },
  {
    id: 'lbaw-treino-requisitos-06',
    title: 'Escolher a forma de desenvolver',
    source: 'Pergunta própria · Fácil',
    topic: 'requisitos',
    prompt:
      'Um cliente não consegue descrever bem o que quer, mas reage com ideias claras quando vê ecrãs. O orçamento permite refazer partes pequenas. Que abordagem responde melhor a esta incerteza?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Desenho da base de dados primeiro, com os ecrãs gerados a partir das tabelas',
          correct: false,
          explanation:
            'O cliente só reagiria no fim, e a interface herdava a estrutura interna dos dados.',
        },
        {
          text: 'Modelo em cascata, com os requisitos fechados antes de começar o desenho',
          correct: false,
          explanation:
            'Obriga a fixar no início o que o cliente ainda não sabe dizer. Os enganos surgem tarde.',
        },
        {
          text: 'Prototipagem, com versões baratas que o cliente experimenta e comenta',
          correct: true,
          explanation:
            'Protótipos rápidos servem para descobrir requisitos quando há muita incerteza.',
        },
        {
          text: 'Documento de requisitos mais longo, com assinatura do cliente em cada secção',
          correct: false,
          explanation:
            'Mais texto não ajuda quem só consegue avaliar o que vê.',
        },
      ],
    },
    solution:
      'Prototipagem, com versões baratas que o cliente experimenta e comenta.',
    reasoning:
      'O ciclo de vida tradicional separa fases formais e funciona melhor com requisitos estáveis. A prototipagem é iterativa: mostra algo barato, recolhe reações e corrige. É indicada quando a incerteza sobre o que construir é alta.',
    explanation: '/cadeiras/lbaw/requisitos/#processo-de-desenvolvimento',
  },
  {
    id: 'lbaw-treino-requisitos-07',
    title: 'O administrador no diagrama de atores',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    prompt:
      'As contas de administração são independentes das contas de utilizador e há uma regra de negócio que proíbe os administradores de comprar bilhetes. A user story "comprar bilhete" pertence ao Cliente. Que problema tem o diagrama de atores?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  direction BT\n  class Visitante\n  class Cliente\n  class Administrador\n  Cliente --|> Visitante\n  Administrador --|> Cliente',
      alt: 'Diagrama de atores com três atores e duas generalizações. A seta de generalização sai do Cliente e aponta para o Visitante. Outra seta de generalização sai do Administrador e aponta para o Cliente.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O Administrador herda do Cliente a possibilidade de comprar bilhetes',
          correct: true,
          explanation:
            'A generalização diz que um Administrador é um Cliente e pode fazer tudo o que este faz, incluindo comprar. Isso contradiz a regra.',
        },
        {
          text: 'O Visitante devia herdar do Cliente, porque tem menos permissões',
          correct: false,
          explanation:
            'Quem tem menos permissões fica no topo. Se herdasse do Cliente, o Visitante também poderia comprar.',
        },
        {
          text: 'O Cliente não pode ser geral e especializado no mesmo diagrama',
          correct: false,
          explanation:
            'Uma hierarquia pode ter vários níveis. O Cliente pode especializar o Visitante e ser especializado por outro ator.',
        },
        {
          text: 'O Cliente herda do Administrador as operações de moderação',
          correct: false,
          explanation:
            'A seta aponta do ator especializado para o geral. O Cliente é o geral, por isso não recebe nada do Administrador.',
        },
      ],
    },
    solution:
      'O Administrador herda do Cliente a possibilidade de comprar bilhetes.',
    reasoning:
      'Num diagrama de atores, a generalização transmite as capacidades do ator geral ao especializado. É tentador pôr o Administrador no fim da cadeia por ter mais poder, mas isso só está certo se ele também puder fazer tudo o que o Cliente faz. Com contas separadas e a proibição de comprar, o Administrador deve ficar fora da linha do Cliente.',
    explanation: '/cadeiras/lbaw/requisitos/#atores-e-objetivos',
  },
  {
    id: 'lbaw-treino-requisitos-08',
    title: 'Atores de um site de receitas',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      '| Id | História |\n| --- | --- |\n| H1 | Pesquisar receitas, com ou sem sessão iniciada |\n| H2 | Criar conta |\n| H3 | Guardar receitas nos favoritos, para qualquer pessoa com sessão iniciada |',
    prompt:
      'O diagrama de atores está abaixo e cada história deve ficar no ator mais geral a que se aplica, sem abranger quem não a pode usar. Que atores ficam com H1, H2 e H3, por esta ordem?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  Utilizador <|-- Visitante\n  Utilizador <|-- Autenticado\n  Autenticado <|-- Autor',
      alt: 'Diagrama de generalização de atores. Visitante e Autenticado são especializações de Utilizador. Autor é uma especialização de Autenticado.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Visitante, Visitante, Autenticado',
          correct: false,
          explanation:
            'Trata o Visitante como raiz. No diagrama, Autenticado não herda de Visitante, por isso perderia a pesquisa.',
        },
        {
          text: 'Utilizador, Utilizador, Autenticado',
          correct: false,
          explanation:
            'H2 posta na raiz é herdada por Autenticado, que já tem conta e sessão iniciada.',
        },
        {
          text: 'Utilizador, Visitante, Autenticado',
          correct: true,
          explanation:
            'A pesquisa serve toda a gente, por isso fica na raiz. Só quem não tem sessão cria conta, e qualquer pessoa com sessão guarda favoritos.',
        },
        {
          text: 'Utilizador, Visitante, Autor',
          correct: false,
          explanation:
            'H3 aplica-se a qualquer pessoa com sessão. Colocada no Autor, os outros autenticados ficam sem favoritos.',
        },
      ],
    },
    solution: 'Utilizador, Visitante, Autenticado.',
    reasoning:
      'Na generalização entre atores, o ator especializado herda as histórias do mais geral. Uma história comum escreve-se uma vez, no ator que cobre exatamente quem a usa. Visitante e Autenticado são irmãos: o que está num não passa para o outro.',
    explanation: '/cadeiras/lbaw/requisitos/#atores-e-objetivos',
  },
  {
    id: 'lbaw-treino-requisitos-09',
    title: 'Histórias que se sobrepõem',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      '| Id | História do Vendedor |\n| --- | --- |\n| US11 | Gerir os meus anúncios, para manter a oferta atualizada |\n| US12 | Editar um anúncio meu, para corrigir o preço |\n| US13 | Apagar um anúncio meu, para retirar o que já não vendo |',
    prompt:
      'Que alteração retira a sobreposição e deixa as histórias com um nível de detalhe semelhante?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Trocar US11 por duas histórias: publicar um anúncio e listar os meus anúncios',
          correct: true,
          explanation:
            'Ficam quatro operações distintas, com o mesmo detalhe, e nada do que US11 cobria se perde.',
        },
        {
          text: 'Subir a prioridade de US11, para ser feita antes de US12 e de US13',
          correct: false,
          explanation:
            'A ordem de execução muda, mas US11 continua a incluir editar e apagar.',
        },
        {
          text: 'Mudar US12 e US13 para um ator Editor, deixando US11 no ator Vendedor',
          correct: false,
          explanation:
            'Inventa um papel que não existe. O vendedor continuaria a editar e a apagar através de US11.',
        },
        {
          text: 'Passar US11 a regra de negócio, por juntar várias operações sobre anúncios',
          correct: false,
          explanation:
            'Gerir anúncios continua a ser uma interação. Uma regra condicionaria essas operações.',
        },
      ],
    },
    solution:
      'Trocar US11 por duas histórias: publicar um anúncio e listar os meus anúncios.',
    reasoning:
      '"Gerir" costuma esconder criar, listar, editar e apagar. Ao lado de histórias para editar e apagar, a mesma funcionalidade fica contada duas vezes, com estimativas e testes ambíguos. Resolve-se dividindo a história larga nas partes que faltam.',
    explanation: '/cadeiras/lbaw/requisitos/#histórias-de-utilizador',
  },
  {
    id: 'lbaw-treino-requisitos-10',
    title: 'Testes de aceitação de uma renovação',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      '| Teste | Renovações já feitas | Dia do pedido | Resultado esperado |\n| --- | --- | --- | --- |\n| T1 | 1 | 18 de março | Aceite |\n| T2 | 2 | 10 de março | Recusado |\n| T3 | 0 | 19 de março | Aceite |\n| T4 | 1 | 19 de março | Recusado |',
    prompt:
      'Regra de uma biblioteca: "Um empréstimo pode ser renovado no máximo 2 vezes, e o pedido tem de chegar até 2 dias antes da data de devolução, inclusive." Nos quatro testes, a data de devolução é 20 de março. Qual deles tem um resultado esperado que contradiz a regra?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Teste T2',
          correct: false,
          explanation:
            'O prazo está cumprido, mas esta seria a terceira renovação. A recusa está certa.',
        },
        {
          text: 'Teste T3',
          correct: true,
          explanation:
            'No dia 19 falta só 1 dia. O pedido chega tarde, mesmo sem renovações anteriores, e devia ser recusado.',
        },
        {
          text: 'Teste T4',
          correct: false,
          explanation:
            'Falha a condição do prazo. Ter ainda uma renovação disponível não chega, porque as duas condições são obrigatórias.',
        },
        {
          text: 'Teste T1',
          correct: false,
          explanation:
            'O dia 18 é exatamente 2 dias antes e a regra diz "inclusive". Com 1 renovação feita, ainda cabe a segunda.',
        },
      ],
    },
    solution: 'Teste T3.',
    reasoning:
      'A regra tem duas condições ligadas por "e": número de renovações e prazo. Bons testes de aceitação experimentam cada limite em separado, incluindo o valor exato da fronteira. Basta uma condição falhar para o pedido ser recusado.',
    explanation:
      '/cadeiras/lbaw/requisitos/#critérios-de-aceitação-e-rastreabilidade',
  },
  {
    id: 'lbaw-treino-requisitos-11',
    title: 'Recuperar a palavra-passe',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      'Num site de receitas, o ator Utilizador especializa-se em Visitante e Utilizador Autenticado. O pedido para recuperar a palavra-passe só está disponível a quem não tem sessão iniciada.',
    prompt:
      'Uma pessoa que criou conta há uma semana pede para recuperar a palavra-passe. Que ator é ela nesse momento?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um ator novo, Utilizador Registado, para quem tem conta mas não tem sessão',
          correct: false,
          explanation:
            'Ter conta não lhe dá nada de diferente para fazer enquanto não entra. O Visitante já cobre este papel.',
        },
        {
          text: 'Utilizador Autenticado, porque a conta desta pessoa já existe no sistema',
          correct: false,
          explanation:
            'Ter conta não é o mesmo que estar autenticado. O site ainda não sabe quem está a pedir.',
        },
        {
          text: 'Utilizador, porque qualquer pessoa se pode esquecer da palavra-passe',
          correct: false,
          explanation:
            'O ator geral passaria a história também ao Utilizador Autenticado, que não tem esta operação.',
        },
        {
          text: 'Visitante, porque nesse momento a pessoa usa o site sem sessão iniciada',
          correct: true,
          explanation:
            'O ator é o papel que a pessoa tem na interação. Depois de entrar, passa a Utilizador Autenticado.',
        },
      ],
    },
    solution:
      'Visitante, porque nesse momento a pessoa usa o site sem sessão iniciada.',
    reasoning:
      'Um ator é um papel perante o sistema, não uma pessoa nem um registo na base de dados. A mesma pessoa é Visitante antes de iniciar sessão e Utilizador Autenticado depois. A história fica no ator que cobre exatamente quem a pode usar.',
    explanation: '/cadeiras/lbaw/requisitos/#atores-e-objetivos',
  },
  {
    id: 'lbaw-treino-requisitos-12',
    title: 'Lugares esgotados a meio de uma compra',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      'A história "Como comprador, quero confirmar a compra, para garantir o meu lugar" foi logo implementada. No primeiro teste, os lugares esgotaram depois de a página abrir e antes da confirmação, e apareceu um erro interno.',
    prompt: 'Que parte de um caso de uso teria descrito esta situação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O fluxo principal, com os passos normais',
          correct: false,
          explanation:
            'O fluxo principal descreve a interação quando tudo corre bem. As falhas ficam separadas dele, como exceções.',
        },
        {
          text: 'A pós-condição, verificada no fim com sucesso',
          correct: false,
          explanation:
            'A pós-condição indica o estado garantido quando a compra termina bem, não como reagir a uma falha a meio.',
        },
        {
          text: 'A exceção, ligada ao passo de confirmar',
          correct: true,
          explanation:
            'Diz o que o sistema faz se os lugares acabarem nesse passo, por exemplo avisar e voltar às sessões.',
        },
        {
          text: 'A pré-condição, verificada antes de começar',
          correct: false,
          explanation:
            'No início havia lugares, por isso estava cumprida. O problema apareceu a meio da interação.',
        },
      ],
    },
    solution: 'A exceção, ligada ao passo de confirmar.',
    reasoning:
      'Uma user story resume papel, capacidade e benefício. Um caso de uso acrescenta os passos e o que acontece quando um deles corre mal. A pré-condição só fala do estado inicial, por isso o que falha a meio descreve-se numa exceção ligada ao passo.',
    explanation: '/cadeiras/lbaw/requisitos/#casos-de-uso',
  },
  {
    id: 'lbaw-treino-requisitos-13',
    title: 'Comprar e vender na mesma plataforma',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      'Num site de instrumentos usados, qualquer pessoa com sessão iniciada pode comprar e vender com a mesma conta. A equipa quer que o diagrama de atores separe as histórias de quem compra das histórias de quem vende.',
    prompt: 'Como devem aparecer Comprador e Vendedor no diagrama de atores?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Como especializações de Utilizador Autenticado, na mesma conta',
          correct: true,
          explanation:
            'Cada papel fica com as suas histórias e herda as comuns. A mesma pessoa pode ter os dois papéis.',
        },
        {
          text: 'Como tipos de conta separados, com um registo para cada papel',
          correct: false,
          explanation:
            'Um ator é um papel, não uma conta. Quem quisesse comprar e vender teria de se registar duas vezes.',
        },
        {
          text: 'Como nomes do ator Utilizador Autenticado, com uma lista única',
          correct: false,
          explanation:
            'É mais simples, mas junta todas as histórias. A equipa quer ver em separado as de cada papel.',
        },
        {
          text: 'Como especializações de Visitante, com sessão iniciada no fim',
          correct: false,
          explanation:
            'O Visitante é quem não tem sessão. Comprar e vender exigem saber quem é a pessoa desde o início.',
        },
      ],
    },
    solution: 'Como especializações de Utilizador Autenticado, na mesma conta.',
    reasoning:
      'Os atores são papéis, por isso a mesma pessoa pode ser Comprador num anúncio e Vendedor noutro. A especialização separa as histórias de cada papel e deixa as comuns, como editar o perfil, no Utilizador Autenticado. Se a separação não fosse precisa, um só ator também servia.',
    explanation: '/cadeiras/lbaw/requisitos/#atores-e-objetivos',
  },
  {
    id: 'lbaw-treino-requisitos-14',
    title: 'Avaliar os próprios produtos',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      'Numa loja com vários vendedores existe a regra de negócio "Um vendedor não pode avaliar os seus próprios produtos". Para a cumprir, a equipa escondeu o botão de avaliar quando o utilizador autenticado é o dono do produto.',
    prompt: 'Porque é que esta solução não chega para garantir a regra?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O botão escondido continua no HTML, por isso falta removê-lo do DOM com JavaScript ao abrir a página',
          correct: false,
          explanation:
            'Mesmo sem o botão no DOM, o endereço continua a aceitar o pedido. A regra continuaria sem proteção.',
        },
        {
          text: 'A interface não deve refletir regras, por isso o botão tem de estar sempre visível e devolver um erro',
          correct: false,
          explanation:
            'Refletir a regra na interface ajuda quem usa o site. O que falta é garanti-la também fora da interface.',
        },
        {
          text: 'A regra pertence aos requisitos técnicos, por isso deve ser cumprida na configuração do servidor web',
          correct: false,
          explanation:
            'A regra vem do domínio, não da tecnologia. O servidor web não sabe quem é o dono de cada produto.',
        },
        {
          text: 'O pedido pode ser enviado sem o botão, por isso falta uma verificação no servidor ou na base de dados',
          correct: true,
          explanation:
            'Esconder o botão só muda a página. Qualquer pessoa autenticada pode construir o mesmo pedido HTTP.',
        },
      ],
    },
    solution:
      'O pedido pode ser enviado sem o botão, por isso falta uma verificação no servidor ou na base de dados.',
    reasoning:
      'A interface orienta quem usa a aplicação, mas não controla os pedidos que chegam ao servidor. Uma regra de negócio tem de ser verificada onde não pode ser contornada: no código do servidor e, quando possível, na base de dados.',
    explanation:
      '/cadeiras/lbaw/requisitos/#funcionalidade-qualidade-e-regra-de-negócio',
  },
  {
    id: 'lbaw-treino-requisitos-15',
    title: 'Cancelar uma inscrição',
    source: 'Pergunta própria · Média',
    topic: 'requisitos',
    context:
      'História: "Como participante, quero cancelar a minha inscrição numa oficina, para libertar a vaga." Os critérios de aceitação atuais são ver o botão "Cancelar" e, ao clicar, ver a mensagem "Inscrição cancelada".',
    prompt: 'Que critério falta para provar que a história está cumprida?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O aviso cumpre o contraste mínimo e fica visível durante cinco segundos',
          correct: false,
          explanation:
            'Testa a apresentação do aviso. A inscrição podia continuar ativa.',
        },
        {
          text: 'O pedido `DELETE /inscricoes/{id}` chega ao controlador e devolve 200',
          correct: false,
          explanation:
            'Um código 200 não prova que a vaga ficou livre, nem que o pedido veio do dono da inscrição.',
        },
        {
          text: 'A vaga é libertada uma só vez, e cancelar a inscrição alheia é recusado',
          correct: true,
          explanation:
            'Verifica o efeito nos dados, a repetição do pedido e quem o pode fazer.',
        },
        {
          text: 'O botão pede confirmação, fecha a janela e recarrega a lista de oficinas',
          correct: false,
          explanation:
            'Descreve o que se passa no ecrã. Nada garante que o servidor cancelou a inscrição.',
        },
      ],
    },
    solution:
      'A vaga é libertada uma só vez, e cancelar a inscrição alheia é recusado.',
    reasoning:
      'Um critério de aceitação descreve um resultado que se pode verificar, e uma mensagem no ecrã não prova que algo mudou. Numa operação destas, testa-se o sucesso, a recusa a quem não é o dono e a repetição do pedido, que não pode libertar uma segunda vaga.',
    explanation:
      '/cadeiras/lbaw/requisitos/#critérios-de-aceitação-e-rastreabilidade',
  },
  {
    id: 'lbaw-treino-requisitos-16',
    title: 'Uma regra muda a meio do projeto',
    source: 'Pergunta própria · Difícil',
    topic: 'requisitos',
    definitions:
      'CREATE TABLE avaliacao (\n  id_cliente INTEGER REFERENCES cliente (id),\n  id_produto INTEGER REFERENCES produto (id),\n  nota       INTEGER NOT NULL CHECK (nota BETWEEN 1 AND 5),\n  PRIMARY KEY (id_cliente, id_produto)\n);',
    definitionsLanguage: 'sql',
    prompt:
      'A história "Como cliente, quero avaliar um produto que comprei, para ajudar outros clientes" e a tabela acima cumprem a regra "cada cliente avalia cada produto uma só vez". A regra passa a ser "uma avaliação por cada compra do produto", e um cliente pode comprar o mesmo produto várias vezes. O que tem de mudar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A regra e a validação no servidor; o modelo conceptual e a chave podem ficar iguais',
          correct: false,
          explanation:
            'A validação aceitaria a segunda avaliação, mas a chave primária recusava-a por repetir o par.',
        },
        {
          text: 'A regra, o modelo conceptual e a chave de `avaliacao`; a história pode ficar igual',
          correct: true,
          explanation:
            'A interação é a mesma. Muda a que se liga cada avaliação: passa a depender da compra, e o par cliente e produto já não a identifica.',
        },
        {
          text: 'A chave de `avaliacao`; a regra e o modelo podem ficar iguais, por ser um detalhe físico',
          correct: false,
          explanation:
            'A mudança nasce no negócio. Alterar só o SQL deixava a documentação a dizer o contrário do sistema.',
        },
        {
          text: 'A história e a regra; a chave pode ficar igual, porque o par identifica a compra',
          correct: false,
          explanation:
            'O mesmo par aparece em várias compras do mesmo produto, por isso não identifica nenhuma delas.',
        },
      ],
    },
    solution:
      'A regra, o modelo conceptual e a chave de `avaliacao`; a história pode ficar igual.',
    reasoning:
      'Seguir uma regra pelos artefactos mostra o impacto de a mudar. A user story descreve a capacidade e aguenta a mudança, mas a regra determina multiplicidades no modelo e chaves no esquema. Aqui a avaliação passa a estar associada à compra, e a chave tem de refletir isso.',
    explanation:
      '/cadeiras/lbaw/requisitos/#critérios-de-aceitação-e-rastreabilidade',
  },
];
