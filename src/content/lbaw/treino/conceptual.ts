import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoConceptual: ExamQuestion[] = [
  {
    id: 'lbaw-treino-conceptual-01',
    title: 'Escolher uma composição',
    source: 'Pergunta própria · Fácil',
    topic: 'conceptual',
    prompt:
      'Em qual destas relações faz mais sentido usar **composição** em UML?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma lista de reprodução e as músicas que inclui.',
          correct: false,
          explanation:
            'A mesma música entra em várias listas e sobrevive quando uma lista é apagada. Há no máximo agregação.',
        },
        {
          text: 'Uma fatura e as linhas que a constituem.',
          correct: true,
          explanation:
            'A linha só existe como parte daquela fatura e é eliminada com ela. É o caso típico de composição.',
        },
        {
          text: 'Um estudante e as disciplinas em que se inscreve.',
          correct: false,
          explanation:
            'É uma associação muitos para muitos sem relação todo e parte.',
        },
        {
          text: 'Um departamento e os professores que o integram.',
          correct: false,
          explanation:
            'Os professores continuam a existir se o departamento for extinto, e podem mudar de departamento.',
        },
      ],
    },
    solution: 'Uma fatura e as linhas que a constituem.',
    reasoning:
      'Na composição a parte pertence a um só todo de cada vez e o seu ciclo de vida depende dele. Conter ou agrupar coisas não basta.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-02',
    title: 'Barra antes do nome',
    source: 'Pergunta própria · Fácil',
    topic: 'conceptual',
    prompt:
      'Numa classe UML aparece o atributo `/idade`, ao lado de `dataNascimento`. O que significa a barra?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O valor de `idade` obtém-se a partir de outra informação do modelo.',
          correct: true,
          explanation:
            'A barra marca um atributo derivado, aqui calculável a partir da data de nascimento e da data atual.',
        },
        {
          text: 'O atributo `idade` é opcional e pode ficar sem valor em alguns objetos.',
          correct: false,
          explanation:
            'A opcionalidade escreve-se com a multiplicidade, por exemplo `[0..1]`.',
        },
        {
          text: 'O atributo `idade` é privado e só é acedido pela própria classe.',
          correct: false,
          explanation: 'A visibilidade privada escreve-se com `-`.',
        },
        {
          text: 'O valor de `idade` é partilhado por todos os objetos da mesma classe.',
          correct: false,
          explanation: 'Um atributo de classe aparece sublinhado.',
        },
      ],
    },
    solution:
      'O valor de `idade` obtém-se a partir de outra informação do modelo.',
    reasoning:
      'Um atributo derivado não acrescenta informação. Na base de dados calcula-se na consulta ou guarda-se por desempenho, com o custo de o manter certo.',
  },
  {
    id: 'lbaw-treino-conceptual-03',
    title: 'Cursos, turmas e docentes',
    source: 'Pergunta própria · Fácil',
    topic: 'conceptual',
    prompt: 'Qual destas situações **viola** o modelo?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  Curso "1" -- "0..*" Turma\n  Turma "0..*" -- "1..*" Docente',
      alt: 'Curso associado a Turma, com 1 do lado de Curso e 0..* do lado de Turma. Turma associada a Docente, com 0..* do lado de Turma e 1..* do lado de Docente.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um docente que não dá nenhuma turma',
          correct: false,
          explanation:
            'Fixa-se um docente e lê-se a ponta de Turma: `0..*` permite zero turmas.',
        },
        {
          text: 'Uma turma entregue a três docentes',
          correct: false,
          explanation:
            '`1..*` não tem máximo, por isso três docentes são válidos.',
        },
        {
          text: 'Uma turma aberta ainda sem docente',
          correct: true,
          explanation:
            'A multiplicidade `1..*` junto a Docente obriga cada turma a ter pelo menos um.',
        },
        {
          text: 'Um curso criado ainda sem turmas',
          correct: false,
          explanation:
            '`0..*` junto a Turma permite que um curso não tenha nenhuma.',
        },
      ],
    },
    solution: 'Uma turma aberta ainda sem docente.',
    reasoning:
      'A multiplicidade lê-se na ponta oposta: fixa-se um objeto de uma classe e conta-se quantos objetos da outra lhe podem estar ligados.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#associações-e-multiplicidades',
  },
  {
    id: 'lbaw-treino-conceptual-04',
    title: 'Rever a classe Comentário',
    source: 'Pergunta própria · Fácil',
    topic: 'conceptual',
    prompt:
      'Um grupo mostra este excerto do modelo conceptual (A4). Que correção faz sentido pedir?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Artigo {\n    titulo: String\n    corpo: String\n  }\n  class Comentario {\n    texto: String\n    data: Date\n    id_artigo: Integer\n  }\n  Artigo "1" -- "0..*" Comentario',
      alt: 'Diagrama de classes. Artigo tem titulo e corpo. Comentario tem texto, data e id_artigo. Uma associação liga Artigo, com multiplicidade 1, a Comentario, com multiplicidade 0..*.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Retirar `id_artigo` de `Comentario`, porque a associação já o diz',
          correct: true,
          explanation:
            'A ligação ao artigo está na associação de multiplicidade 1. A chave estrangeira só aparece ao passar ao esquema relacional.',
        },
        {
          text: 'Juntar `id_comentario` a `Artigo`, para a associação ter dois sentidos',
          correct: false,
          explanation:
            'Uma associação já se lê nos dois sentidos, e um artigo tem vários comentários, não um só.',
        },
        {
          text: 'Juntar os métodos `criar` e `apagar`, para a classe ficar completa',
          correct: false,
          explanation:
            'O modelo conceptual de dados descreve o que se guarda. No A4 as classes não levam métodos.',
        },
        {
          text: 'Retirar `data` de `Comentario`, porque é preenchida pelo sistema',
          correct: false,
          explanation:
            'Continua a ser um dado do domínio que se guarda e mostra. O valor inicial indica-se como DEFAULT.',
        },
      ],
    },
    solution:
      'Retirar `id_artigo` de `Comentario`, porque a associação já o diz.',
    reasoning:
      'No modelo conceptual, as ligações entre objetos são associações, não atributos. Chaves estrangeiras e identificadores automáticos são decisões do esquema relacional (A5). Repetir a ligação como atributo cria duas versões do mesmo facto.',
    explanation: '/cadeiras/lbaw/modelo-conceptual/#classes-e-atributos',
  },
  {
    id: 'lbaw-treino-conceptual-05',
    title: 'O que entra no modelo conceptual',
    source: 'Pergunta própria · Fácil',
    topic: 'conceptual',
    context:
      'Um estudante desenhou o diagrama de classes do A4 com atributos `id: SERIAL`, marcas de visibilidade `+` e `-`, e métodos como `iniciarViagem()`.',
    prompt: 'Que correção deve fazer neste modelo conceptual de dados?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Manter `id: SERIAL` e passar os outros atributos a tipos PostgreSQL',
          correct: false,
          explanation:
            'O A4 não depende da base de dados. Os tipos PostgreSQL e os `id` gerados entram no A5.',
        },
        {
          text: 'Manter os métodos e a visibilidade, e tirar os `id: SERIAL`',
          correct: false,
          explanation:
            'Os `id` saem, mas o modelo conceptual de dados também não leva métodos nem visibilidade.',
        },
        {
          text: 'Tirar a visibilidade e os `id: SERIAL`, e manter os métodos',
          correct: false,
          explanation:
            'Os métodos descrevem comportamento da aplicação. Este modelo descreve só os dados.',
        },
        {
          text: 'Tirar os métodos, a visibilidade e os `id: SERIAL`',
          correct: true,
          explanation:
            'Ficam as classes com atributos do domínio, as associações e as restrições.',
        },
      ],
    },
    solution: 'Tirar os métodos, a visibilidade e os `id: SERIAL`',
    reasoning:
      'O A4 descreve os dados do domínio e as suas regras, sem depender da tecnologia. Métodos e visibilidade pertencem ao desenho do código. Os identificadores gerados e os tipos físicos aparecem na passagem ao esquema relacional (A5).',
    explanation: '/cadeiras/lbaw/modelo-conceptual/#classes-e-atributos',
  },
  {
    id: 'lbaw-treino-conceptual-06',
    title: 'Contas e perfis',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'A generalização de `Conta` em `Comprador` e `Vendedor` está anotada com `{overlapping, incomplete}`. Que afirmação descreve o que o modelo permite?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma conta é no máximo de um subtipo, podendo não ser de nenhum deles.',
          correct: false,
          explanation: 'Isto seria `{disjoint, incomplete}`.',
        },
        {
          text: 'Uma conta pode ser dos dois subtipos, mas tem de ser de pelo menos um.',
          correct: false,
          explanation: 'Isto seria `{overlapping, complete}`.',
        },
        {
          text: 'Uma conta pode ser dos dois subtipos, ou não ser de nenhum deles.',
          correct: true,
          explanation:
            '`overlapping` permite pertencer a vários subtipos e `incomplete` permite não pertencer a nenhum.',
        },
        {
          text: 'Uma conta é exatamente de um dos dois subtipos existentes no modelo.',
          correct: false,
          explanation: 'Isto seria `{disjoint, complete}`.',
        },
      ],
    },
    solution:
      'Uma conta pode ser dos dois subtipos, ou não ser de nenhum deles.',
    reasoning:
      'As duas propriedades são independentes: disjunta ou sobreposta diz se os subtipos se podem acumular; completa ou incompleta diz se todo o objeto da superclasse tem de ser de algum subtipo.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-07',
    title: 'Preço na encomenda',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'Os preços dos produtos mudam ao longo do tempo, e cada encomenda já feita tem de continuar a mostrar o preço pago por cada produto. Onde deve ficar esse valor?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Num atributo de `Encomenda`, ao lado da data em que a compra foi registada.',
          correct: false,
          explanation:
            'Uma encomenda tem vários produtos, cada um com o seu preço unitário. Um único atributo não os distingue.',
        },
        {
          text: 'Num atributo de `LinhaEncomenda`, preenchido no momento da compra.',
          correct: true,
          explanation:
            'O valor pago é um facto daquela linha naquela data e não muda quando o catálogo muda.',
        },
        {
          text: 'Num atributo derivado `/precoPago`, calculado a partir de `Produto`.',
          correct: false,
          explanation:
            'Um atributo derivado do preço atual não recupera o passado. O historial tem de ser guardado.',
        },
        {
          text: 'Em `Produto`, lido através da linha sempre que for preciso.',
          correct: false,
          explanation:
            'Ao mudar o preço do produto, todas as encomendas antigas passariam a mostrar o valor novo.',
        },
      ],
    },
    solution:
      'Num atributo de `LinhaEncomenda`, preenchido no momento da compra.',
    reasoning:
      'Guardar o preço na linha parece redundante, mas não é: o preço atual do produto e o preço praticado numa venda são factos diferentes.',
    explanation: '/cadeiras/lbaw/modelo-conceptual/#classes-e-atributos',
  },
  {
    id: 'lbaw-treino-conceptual-08',
    title: 'Chefias',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'O diagrama modela quem chefia quem. Que regra **não** fica garantida só com o que está desenhado e precisa de uma restrição à parte?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Pessoa\n  Pessoa "0..1 chefe" -- "* subordinado" Pessoa',
      alt: 'Associação reflexiva da classe Pessoa consigo própria. Uma ponta tem o papel chefe com multiplicidade 0..1 e a outra o papel subordinado com multiplicidade muitos.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma pessoa pode chefiar várias outras pessoas ao mesmo tempo.',
          correct: false,
          explanation:
            'Isso é permitido pelo `*` do lado dos subordinados, não precisa de restrição.',
        },
        {
          text: 'Uma pessoa não pode ter dois chefes diretos registados ao mesmo tempo.',
          correct: false,
          explanation: 'O `0..1` do lado do chefe já o impede.',
        },
        {
          text: 'Uma pessoa pode existir no sistema sem ter qualquer chefe atribuído.',
          correct: false,
          explanation: 'O `0` em `0..1` já o permite.',
        },
        {
          text: 'Uma pessoa não pode chefiar quem está acima dela na hierarquia.',
          correct: true,
          explanation:
            'A multiplicidade limita quantas ligações há, mas não impede ciclos como A chefia B e B chefia A.',
        },
      ],
    },
    solution: 'Uma pessoa não pode chefiar quem está acima dela na hierarquia.',
    reasoning:
      'Numa associação reflexiva, a ausência de ciclos não se exprime com multiplicidades. Escreve-se como restrição (em texto ou OCL) e implementa-se, por exemplo, com um trigger.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#restrições-que-o-desenho-não-mostra',
  },
  {
    id: 'lbaw-treino-conceptual-09',
    title: 'Categorias novas',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'Um administrador tem de poder criar categorias de produtos com a aplicação a funcionar, e cada categoria tem um nome e uma descrição. Como se deve modelar a categoria?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Como uma enumeração `Categoria` usada num atributo de `Produto`.',
          correct: false,
          explanation:
            'Os literais de uma enumeração são fixos no modelo, e não têm atributos como a descrição.',
        },
        {
          text: 'Como uma classe `Categoria`, associada à classe `Produto`.',
          correct: true,
          explanation:
            'Cada categoria é um objeto com atributos próprios, e criar uma é inserir dados.',
        },
        {
          text: 'Como subclasses de `Produto`, uma para cada categoria de produtos.',
          correct: false,
          explanation:
            'Cada categoria nova obrigaria a mudar o modelo e o esquema.',
        },
        {
          text: 'Como um atributo de texto `categoria` na própria classe `Produto`.',
          correct: false,
          explanation:
            'A descrição ficaria repetida em cada produto e não haveria categoria sem produtos.',
        },
      ],
    },
    solution: 'Como uma classe `Categoria`, associada à classe `Produto`.',
    reasoning:
      'Enumeração serve para um conjunto pequeno e estável de valores. Valores que os utilizadores gerem, ou que têm atributos, são uma classe.',
    explanation: '/cadeiras/lbaw/modelo-conceptual/#classes-e-atributos',
  },
  {
    id: 'lbaw-treino-conceptual-10',
    title: 'Contar ligações',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'Há 3 quartos e 5 reservas já registadas, todas válidas segundo o diagrama. Quantas ligações entre reservas e quartos existem, no mínimo e no máximo?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Reserva\n  class Quarto\n  Reserva "0..*" -- "1..2" Quarto',
      alt: 'Associação entre Reserva e Quarto. Do lado de Reserva a multiplicidade é 0..* e do lado de Quarto é 1..2.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'No mínimo 5 ligações e no máximo 10 ligações.',
          correct: true,
          explanation:
            'Cada uma das 5 reservas liga-se a 1 ou 2 quartos. O quarto não impõe limite, porque aceita `0..*` reservas.',
        },
        {
          text: 'No mínimo 5 ligações e no máximo 15 ligações.',
          correct: false,
          explanation:
            '15 seria cada reserva ligada aos 3 quartos, o que ultrapassa o máximo de 2.',
        },
        {
          text: 'No mínimo 3 ligações e no máximo 6 ligações.',
          correct: false,
          explanation:
            'Fez a conta a partir dos quartos, mas um quarto pode não ter nenhuma reserva.',
        },
        {
          text: 'No mínimo 0 ligações e no máximo 10 ligações.',
          correct: false,
          explanation:
            'O `0..*` diz respeito às reservas de um quarto. Cada reserva exige pelo menos um quarto.',
        },
      ],
    },
    solution: 'No mínimo 5 ligações e no máximo 10 ligações.',
    reasoning:
      'Para contar ligações, parte-se da classe cuja participação está limitada: aqui cada reserva tem `1..2` quartos.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#associações-e-multiplicidades',
  },
  {
    id: 'lbaw-treino-conceptual-11',
    title: 'Regras das avaliações',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'No modelo, um `Utilizador` vende vários `Produto` e escreve várias `Avaliacao`, cada uma sobre um produto. Qual destas regras **não** se consegue exprimir apenas com as multiplicidades?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cada avaliação é escrita por exatamente um utilizador registado.',
          correct: false,
          explanation: 'É a multiplicidade `1` do lado de `Utilizador`.',
        },
        {
          text: 'Um produto pode ainda não ter recebido nenhuma avaliação.',
          correct: false,
          explanation: 'É a multiplicidade `0..*` do lado de `Avaliacao`.',
        },
        {
          text: 'Um utilizador não pode avaliar um produto que ele próprio vende.',
          correct: true,
          explanation:
            'Relaciona dois caminhos diferentes entre as mesmas classes. É preciso uma restrição à parte.',
        },
        {
          text: 'Cada produto é vendido por um e um só utilizador registado.',
          correct: false,
          explanation: 'É a multiplicidade `1` do lado do vendedor.',
        },
      ],
    },
    solution:
      'Um utilizador não pode avaliar um produto que ele próprio vende.',
    reasoning:
      'Multiplicidades contam objetos ligados numa associação. Condições que comparam associações diferentes têm de ser escritas como restrições.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#restrições-que-o-desenho-não-mostra',
  },
  {
    id: 'lbaw-treino-conceptual-12',
    title: 'Moderadores de um grupo',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    definitions:
      'context Grupo inv:\n  self.membros->includesAll(self.moderadores)',
    definitionsLanguage: 'text',
    prompt:
      'Num modelo UML, `Grupo` tem duas associações com `Utilizador`, com os papéis `membros` e `moderadores`. O que exige esta restrição OCL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Quem cria o grupo tem de juntar um membro e um moderador',
          correct: false,
          explanation:
            'A restrição não exige mínimos: com os dois conjuntos vazios é verdadeira.',
        },
        {
          text: 'Quem é membro do grupo tem de ser também moderador dele',
          correct: false,
          explanation:
            'Troca os papéis. Para isso seria `self.moderadores->includesAll(self.membros)`.',
        },
        {
          text: 'Quem modera o grupo não pode ser também membro dele',
          correct: false,
          explanation:
            'Isso escreve-se com `excludesAll`, que exige conjuntos sem elementos comuns.',
        },
        {
          text: 'Quem modera o grupo tem de ser também membro dele',
          correct: true,
          explanation:
            '`A->includesAll(B)` é verdade quando todos os elementos de B estão em A. Aqui, os moderadores estão contidos nos membros.',
        },
      ],
    },
    solution: 'Quem modera o grupo tem de ser também membro dele.',
    reasoning:
      'A coleção à esquerda da seta é a que contém, e a do argumento é a contida. As multiplicidades das duas associações não conseguem exprimir esta relação entre elas, por isso é preciso OCL ou uma frase numa nota.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#escrever-restrições-em-frases-testáveis-e-em-ocl',
  },
  {
    id: 'lbaw-treino-conceptual-13',
    title: 'Contar publicações por tipo',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      '`Publicacao` é a superclasse de `ComFoto` e `ComVideo`. Na base de dados há 100 publicações: 60 são `ComFoto`, 30 são `ComVideo` e, destas, 10 são das duas subclasses. Que restrições da generalização são compatíveis com estes dados?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`{overlapping, complete}`',
          correct: false,
          explanation:
            'A sobreposição existe, mas 20 publicações não pertencem a nenhuma subclasse.',
        },
        {
          text: '`{disjoint, complete}`',
          correct: false,
          explanation:
            'Falha nos dois pontos: há 10 publicações em ambas e 20 em nenhuma.',
        },
        {
          text: '`{overlapping, incomplete}`',
          correct: true,
          explanation:
            'Há 10 publicações nas duas subclasses, e 60 + 30 - 10 = 80, logo 20 não estão em nenhuma.',
        },
        {
          text: '`{disjoint, incomplete}`',
          correct: false,
          explanation:
            'Há publicações sem subclasse, mas 10 estão em ambas, o que `disjoint` proíbe.',
        },
      ],
    },
    solution: '`{overlapping, incomplete}`',
    reasoning:
      'São duas perguntas independentes. Um objeto pode estar em mais de uma subclasse? Se sim, overlapping. Todos os objetos estão em alguma? Se não, incomplete. Um único contraexemplo chega para afastar `disjoint` ou `complete`.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-14',
    title: 'Comentários de contas apagadas',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    prompt:
      'No modelo, `Utilizador` com `1` está associado a `Comentario` com `0..*`. O cliente decide que, ao apagar uma conta, o objeto `Utilizador` desaparece e os comentários ficam, sem autor. Que mudança no modelo reflete esta decisão?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Passar de `1` a `0..*` junto de `Utilizador`',
          correct: false,
          explanation:
            'Permite não ter autor, mas também permite vários autores no mesmo comentário, o que não foi pedido.',
        },
        {
          text: 'Passar de `1` a `0..1` junto de `Utilizador`',
          correct: true,
          explanation:
            'Um comentário passa a poder existir sem autor. No esquema relacional, a chave estrangeira passa a aceitar NULL.',
        },
        {
          text: 'Passar a associação a composição em `Utilizador`',
          correct: false,
          explanation:
            'A composição sugere o contrário: as partes desaparecem com o todo.',
        },
        {
          text: 'Passar de `0..*` a `1..*` junto de `Comentario`',
          correct: false,
          explanation:
            'Isso obriga cada utilizador a ter comentários. Não diz nada sobre comentários sem autor.',
        },
      ],
    },
    solution: 'Passar de `1` a `0..1` junto de `Utilizador`',
    reasoning:
      'A multiplicidade mínima diz se a ligação é obrigatória. Uma regra de eliminação pode por isso mudar o modelo. A alternativa seria manter o utilizador com os dados anonimizados, e nesse caso o `1` podia ficar.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#associações-e-multiplicidades',
  },
  {
    id: 'lbaw-treino-conceptual-15',
    title: 'Encomendas, linhas e contas',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'Numa loja online, apagar uma encomenda em rascunho apaga também as suas linhas. Encerrar a conta de um cliente não apaga as encomendas concluídas.',
    prompt: 'Que ligações UML traduzem estas duas regras?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Composição de linhas em encomenda, associação simples entre conta e encomenda',
          correct: true,
          explanation:
            'A linha desaparece com a encomenda. A encomenda não depende da existência da conta.',
        },
        {
          text: 'Agregação de linhas em encomenda, composição de encomendas em conta',
          correct: false,
          explanation:
            'Está ao contrário: a dependência forte é da linha para a encomenda, não da encomenda para a conta.',
        },
        {
          text: 'Generalização entre linha e encomenda, associação simples entre conta e encomenda',
          correct: false,
          explanation:
            'Uma linha faz parte de uma encomenda, não é um tipo de encomenda.',
        },
        {
          text: 'Composição de linhas em encomenda, composição de encomendas em conta',
          correct: false,
          explanation:
            'A primeira está certa, mas a segunda levaria as encomendas a desaparecer com a conta.',
        },
      ],
    },
    solution:
      'Composição de linhas em encomenda, associação simples entre conta e encomenda.',
    reasoning:
      'A composição junta pertença exclusiva e ciclo de vida dependente: a parte desaparece com o todo. É o caso da linha na encomenda. A encomenda tem de sobreviver ao fim da conta, por isso basta uma associação.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-16',
    title: 'Um invariante sobre reservas',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'Numa plataforma de reserva de salas, cada `Reserva` pode estar `pendente`, `confirmada` ou `cancelada`. O motivo de cancelamento é opcional.',
    definitions:
      "context Reserva inv:\n  self.fim > self.inicio and\n  (self.estado = 'cancelada' implies self.motivo_cancelamento <> null)",
    definitionsLanguage: 'text',
    prompt: 'Qual destas reservas cumpre o invariante OCL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "De 10:00 a 11:00, `confirmada`, com motivo `'duplicada'`",
          correct: true,
          explanation:
            'O fim é posterior ao início. Como a reserva não está cancelada, a implicação é verdadeira, tenha ou não motivo.',
        },
        {
          text: 'De 10:00 a 10:00, `confirmada`, com motivo `null`',
          correct: false,
          explanation:
            'A primeira condição falha: `fim` tem de ser maior do que `inicio`, não igual.',
        },
        {
          text: 'De 14:00 a 15:00, `cancelada`, com motivo `null`',
          correct: false,
          explanation:
            'A reserva está cancelada, por isso o motivo não pode ser `null`.',
        },
        {
          text: "De 16:00 a 15:30, `cancelada`, com motivo `'avaria na sala'`",
          correct: false,
          explanation:
            'A implicação cumpre-se, mas `fim` é anterior a `inicio`.',
        },
      ],
    },
    solution: "De 10:00 a 11:00, `confirmada`, com motivo `'duplicada'`",
    reasoning:
      '`A implies B` só é falso quando A é verdadeiro e B é falso. A regra obriga uma reserva cancelada a ter motivo, mas não proíbe um motivo nas outras. Para o proibir seria preciso exigir também o sentido contrário.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#escrever-restrições-em-frases-testáveis-e-em-ocl',
  },
  {
    id: 'lbaw-treino-conceptual-17',
    title: 'A seta entre projeto e tarefa',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'Num modelo de gestão de projetos, a associação entre `Projeto` e `Tarefa` foi desenhada com uma seta de navegabilidade.',
    prompt:
      'O que se conclui do diagrama abaixo ao passar para o esquema relacional?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Projeto {\n    codigo: texto\n    nome: texto\n  }\n  class Tarefa {\n    titulo: texto\n    concluida: booleano\n  }\n  Projeto "1" --> "0..*" Tarefa : inclui',
      alt: 'Diagrama de classes UML com Projeto (codigo, nome) ligado por uma seta de navegabilidade a Tarefa (titulo, concluida), com multiplicidade 1 junto a Projeto e 0..* junto a Tarefa.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A seta obriga a guardar `tarefa_id` na tabela `projeto`',
          correct: false,
          explanation:
            'A navegabilidade não decide a chave estrangeira. Com `tarefa_id` em `projeto`, cada projeto só teria uma tarefa.',
        },
        {
          text: 'O `1` junto de Projeto limita cada projeto a uma tarefa',
          correct: false,
          explanation:
            'O `1` conta projetos por tarefa. As tarefas de um projeto leem-se junto de Tarefa: `0..*`.',
        },
        {
          text: 'A chave estrangeira fica em `tarefa`, apesar do sentido da seta',
          correct: true,
          explanation:
            'Num um para muitos, a referência fica do lado dos muitos: cada tarefa guarda o seu projeto.',
        },
        {
          text: 'A seta impede obter o projeto a partir de uma tarefa em SQL',
          correct: false,
          explanation:
            'Uma junção pode partir de qualquer das tabelas. A seta não limita as consultas.',
        },
      ],
    },
    solution:
      'A chave estrangeira fica em `tarefa`, apesar do sentido da seta.',
    reasoning:
      'São as multiplicidades que decidem onde fica a chave estrangeira. A seta indica apenas em que sentido se prevê navegar entre os objetos. Aqui cada tarefa tem um projeto, logo `projeto_id` fica em `tarefa`.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#associações-e-multiplicidades',
  },
  {
    id: 'lbaw-treino-conceptual-18',
    title: 'Escalas de um hospital',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'A enfermeira Inês trabalhou nas alas A e B, e fez os turnos da manhã e da noite. O hospital quer saber em que ala esteve em cada turno.',
    prompt: 'Que alteração ao diagrama abaixo permite responder?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Enfermeiro {\n    nome: texto\n    cedula: texto\n  }\n  class Ala {\n    codigo: texto\n  }\n  class Turno {\n    data: data\n    periodo: texto\n  }\n  Enfermeiro "*" -- "*" Ala : atua_em\n  Enfermeiro "*" -- "*" Turno : escalado_em',
      alt: 'Diagrama de classes com Enfermeiro (nome, cedula), Ala (codigo) e Turno (data, periodo). Enfermeiro liga-se a Ala, com * nas duas pontas, e a Turno, também com * nas duas pontas.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Juntar uma associação muitos para muitos entre `Ala` e `Turno`',
          correct: false,
          explanation:
            'Diz que alas funcionam em que turnos, mas não quem esteve em cada combinação.',
        },
        {
          text: 'Passar para `1` a multiplicidade junto de `Ala`',
          correct: false,
          explanation:
            'Cada enfermeiro ficaria com uma só ala, e a Inês trabalhou em duas.',
        },
        {
          text: 'Juntar os atributos `ala` e `turno` à classe `Enfermeiro`',
          correct: false,
          explanation:
            'Cada enfermeiro ficaria com uma só ala e um só turno, e a ligação às outras classes seria duplicada.',
        },
        {
          text: 'Trocar as associações por uma classe `Escala`, ligada às três',
          correct: true,
          explanation:
            'Cada escala junta um enfermeiro, uma ala e um turno, e guarda a combinação completa.',
        },
      ],
    },
    solution: 'Trocar as associações por uma classe `Escala`, ligada às três.',
    reasoning:
      'As duas associações dizem que a Inês esteve nas alas A e B e nos turnos da manhã e da noite, mas não como se combinam. Um facto que envolve três objetos precisa de os ligar ao mesmo tempo. Faz-se com uma classe própria ou com uma associação ternária.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#resolver-o-muitos-para-muitos',
  },
  {
    id: 'lbaw-treino-conceptual-19',
    title: 'Subtipos de campanha',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context: 'A generalização de `Campanha` é `{disjoint, complete}`.',
    prompt: 'Que afirmação está de acordo com o diagrama abaixo?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Campanha {\n    <<abstract>>\n    titulo: texto\n    meta: número\n  }\n  class CampanhaTudoOuNada {\n    prazo_limite: data\n  }\n  class CampanhaFlexivel {\n    taxa_comissao: número\n  }\n  class Contribuicao {\n    valor: número\n    data: data_hora\n  }\n  class Recompensa {\n    descricao: texto\n    valor_minimo: número\n  }\n  Campanha <|-- CampanhaTudoOuNada\n  Campanha <|-- CampanhaFlexivel\n  Campanha "1" -- "0..*" Contribuicao : recebe\n  CampanhaTudoOuNada "1" -- "1..*" Recompensa : oferece',
      alt: 'Diagrama de classes UML com superclasse abstrata Campanha (titulo, meta) especializada em CampanhaTudoOuNada (prazo_limite) e CampanhaFlexivel (taxa_comissao). Contribuicao (valor, data) liga-se a Campanha com multiplicidade 0..* para 1. Recompensa (descricao, valor_minimo) liga-se apenas a CampanhaTudoOuNada com multiplicidade 1..* para 1.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma campanha flexível herda a possibilidade de oferecer recompensas',
          correct: false,
          explanation:
            'A associação a Recompensa está no outro subtipo. Herda-se da superclasse, não de um subtipo irmão.',
        },
        {
          text: 'Uma campanha sem contribuições pode existir sem ter subtipo',
          correct: false,
          explanation:
            '`Campanha` é abstrata e a generalização é completa: toda a campanha pertence a um subtipo.',
        },
        {
          text: 'Uma campanha flexível não pode receber contribuições',
          correct: false,
          explanation:
            'A associação a Contribuicao está na superclasse, por isso vale para os dois subtipos.',
        },
        {
          text: 'Uma campanha tudo ou nada tem de oferecer alguma recompensa',
          correct: true,
          explanation:
            'O `1..*` junto de Recompensa exige pelo menos uma em cada campanha deste subtipo.',
        },
      ],
    },
    solution: 'Uma campanha tudo ou nada tem de oferecer alguma recompensa.',
    reasoning:
      'Uma associação na superclasse é herdada por todos os subtipos. Uma associação num subtipo vale só para ele. Por isso todas as campanhas podem receber contribuições, mas só as tudo ou nada têm recompensas.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-20',
    title: 'Fechar uma conta num fórum',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'Num fórum, encerrar uma conta apaga o email, a palavra-passe e a biografia. As perguntas publicadas continuam visíveis e ligadas ao mesmo autor, agora anónimo.',
    prompt: 'Que decisão de modelação cumpre estes requisitos?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Passar os dados pessoais para uma classe `Perfil`, com `1` nas duas pontas',
          correct: false,
          explanation:
            'Com `1` obrigatório, o perfil não pode ser apagado enquanto o utilizador existir.',
        },
        {
          text: 'Copiar o email do autor para cada pergunta e apagar o `Utilizador`',
          correct: false,
          explanation:
            'O email, um dado pessoal, continuaria guardado e agora repetido em cada pergunta.',
        },
        {
          text: 'Ligar `Pergunta` a `Utilizador` por composição e apagar o `Utilizador`',
          correct: false,
          explanation:
            'Na composição, as partes desaparecem com o todo: perdiam-se as perguntas.',
        },
        {
          text: 'Dar um estado a `Utilizador` e exigir os dados pessoais só em contas ativas',
          correct: true,
          explanation:
            'O objeto fica como autor das perguntas, e os dados pessoais podem ser apagados ao encerrar.',
        },
      ],
    },
    solution:
      'Dar um estado a `Utilizador` e exigir os dados pessoais só em contas ativas.',
    reasoning:
      'O autor tem de continuar a existir, mas sem dados pessoais. Esses atributos passam a opcionais, e uma restrição escrita obriga a preenchê-los enquanto a conta está ativa. Assim, a associação entre a pergunta e o autor não muda.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#restrições-que-o-desenho-não-mostra',
  },
  {
    id: 'lbaw-treino-conceptual-21',
    title: 'Um tipo de conta opcional',
    source: 'Pergunta própria · Média',
    topic: 'conceptual',
    context:
      'A classe `Conta` tem as subclasses `Leitor` e `Bibliotecario`. A generalização foi mapeada para uma só tabela:',
    definitions:
      "CREATE TYPE tipo_conta AS ENUM ('leitor', 'bibliotecario');\n\nCREATE TABLE conta (\n  id SERIAL PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  tipo tipo_conta\n);",
    definitionsLanguage: 'sql',
    prompt: 'Que restrição da generalização corresponde a este esquema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`{disjoint, incomplete}`',
          correct: true,
          explanation:
            'A coluna guarda um só valor, por isso ninguém tem dois tipos. Como aceita `NULL`, há contas sem nenhum.',
        },
        {
          text: '`{disjoint, complete}`',
          correct: false,
          explanation:
            'Seria preciso `NOT NULL` em `tipo`, para que todas as contas tivessem um dos tipos.',
        },
        {
          text: '`{overlapping, incomplete}`',
          correct: false,
          explanation:
            'Uma coluna com um só valor não deixa que a mesma conta seja leitora e bibliotecária.',
        },
        {
          text: '`{overlapping, complete}`',
          correct: false,
          explanation:
            'Falha nas duas partes: a coluna só guarda um tipo e pode ficar vazia.',
        },
      ],
    },
    solution: '`{disjoint, incomplete}`',
    reasoning:
      'Numa tabela única com uma coluna de tipo, ter um só valor dá `disjoint`, e poder ficar a `NULL` dá `incomplete`. Para permitir vários tipos na mesma conta, seriam precisas várias colunas booleanas ou uma tabela por subtipo.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#generalização-e-restrições-dos-subtipos',
  },
  {
    id: 'lbaw-treino-conceptual-22',
    title: 'Várias tentativas',
    source: 'Pergunta própria · Difícil',
    topic: 'conceptual',
    context:
      'No modelo atual, `Estudante` e `Disciplina` têm uma associação `*` para `*`, com a classe de associação `Inscricao`, que tem o atributo `nota`.',
    prompt:
      'A escola passa a permitir que o mesmo estudante se inscreva na mesma disciplina em anos diferentes, cada vez com a sua nota, e quer guardar o historial. O que muda no modelo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Acrescenta-se o atributo `ano` à classe de associação já existente.',
          correct: false,
          explanation:
            'O atributo não muda a regra da classe de associação: continua a haver no máximo uma ligação por par estudante e disciplina.',
        },
        {
          text: '`Inscricao` passa a classe própria, ligada aos dois, com o ano.',
          correct: true,
          explanation:
            'Uma classe de associação admite uma única ligação por par. Uma classe intermédia permite várias inscrições do mesmo par, distinguidas pelo ano.',
        },
        {
          text: 'Os atributos `ano` e `nota` passam para a classe `Estudante`, em listas.',
          correct: false,
          explanation:
            'A nota depende do par e do ano, não só do estudante. Listas paralelas perdem a ligação à disciplina.',
        },
        {
          text: 'A multiplicidade nas duas pontas passa de `*` para `1..*` na associação atual.',
          correct: false,
          explanation:
            'A multiplicidade conta objetos ligados, não repetições do mesmo par. Além disso, obrigaria a pelo menos uma inscrição.',
        },
      ],
    },
    solution: '`Inscricao` passa a classe própria, ligada aos dois, com o ano.',
    reasoning:
      'Uma classe de associação descreve **a** ligação entre dois objetos, e há só uma por par. Quando o par se repete no tempo, a inscrição é um conceito próprio. No relacional, a chave passa a incluir o ano.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#resolver-o-muitos-para-muitos',
  },
  {
    id: 'lbaw-treino-conceptual-23',
    title: 'Um atalho no diagrama',
    source: 'Pergunta própria · Difícil',
    topic: 'conceptual',
    prompt:
      'Cada fatura refere uma encomenda e cada encomenda pertence a um cliente. Um colega acrescenta uma associação direta entre `Fatura` e `Cliente`, que representa o cliente da encomenda. Qual é o principal problema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A fatura pode ficar com um cliente diferente do da encomenda.',
          correct: true,
          explanation:
            'A mesma informação tem dois caminhos independentes e nada obriga a que coincidam. A associação seria, no máximo, derivada.',
        },
        {
          text: 'A associação nova obriga a criar uma tabela de ligação no relacional.',
          correct: false,
          explanation:
            'Sendo muitos para um, bastaria uma chave estrangeira em `Fatura`.',
        },
        {
          text: 'A multiplicidade entre cliente e encomenda passa a ser de um para um.',
          correct: false,
          explanation:
            'Uma associação nova não altera as multiplicidades das que existem.',
        },
        {
          text: 'O diagrama passa a ser inválido, porque o UML proíbe ciclos entre três classes.',
          correct: false,
          explanation:
            'O UML permite ciclos. A questão é o significado, não a sintaxe.',
        },
      ],
    },
    solution: 'A fatura pode ficar com um cliente diferente do da encomenda.',
    reasoning:
      'Uma associação redundante abre espaço a dados contraditórios. Só se justifica se tiver outro significado (por exemplo, quem paga, que pode ser outro cliente) ou se for assumida como derivada e mantida.',
  },
  {
    id: 'lbaw-treino-conceptual-24',
    title: 'Papéis numa tarefa',
    source: 'Pergunta própria · Difícil',
    topic: 'conceptual',
    context:
      'Cada tarefa tem exatamente um criador, no máximo um responsável e no máximo um concluidor. Um estudante trocou as três associações entre `Utilizador` e `Tarefa` pela classe `Participacao`.',
    prompt: 'Que garantia se perde com o diagrama abaixo?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Utilizador {\n    nome: texto\n    email: texto\n  }\n  class Participacao {\n    papel: texto\n  }\n  class Tarefa {\n    titulo: texto\n    estado: texto\n  }\n  Utilizador "1" -- "0..*" Participacao\n  Tarefa "1" -- "1..*" Participacao',
      alt: 'Diagrama de classes UML com Utilizador (nome, email), Participacao (papel) e Tarefa (titulo, estado). Utilizador liga-se a Participacao com 1 para 0..* e Tarefa liga-se a Participacao com 1 para 1..*.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A de cada participação ser de um só utilizador',
          correct: false,
          explanation: 'Mantém-se: há um `1` junto de Utilizador.',
        },
        {
          text: 'A de cada tarefa ter exatamente um criador',
          correct: true,
          explanation:
            'O `1..*` conta participações de qualquer papel. Uma tarefa pode ter dois criadores, ou só um responsável.',
        },
        {
          text: 'A de um utilizador poder ter dois papéis na mesma tarefa',
          correct: false,
          explanation:
            'Continua possível, com duas participações de papel diferente.',
        },
        {
          text: 'A de cada tarefa ter pelo menos um utilizador associado',
          correct: false,
          explanation:
            'Mantém-se: `1..*` exige uma participação, e cada participação tem um utilizador.',
        },
      ],
    },
    solution: 'A de cada tarefa ter exatamente um criador.',
    reasoning:
      'Com três associações, cada papel tem a sua multiplicidade: `1`, `0..1` e `0..1`. Numa classe com o atributo `papel`, a multiplicidade conta todas as participações juntas. Os limites por papel passam a precisar de restrições escritas à parte.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#associações-e-multiplicidades',
  },
  {
    id: 'lbaw-treino-conceptual-25',
    title: 'Hierarquia de categorias',
    source: 'Pergunta própria · Difícil',
    topic: 'conceptual',
    context:
      'Num catálogo, cada `Categoria` pode ter uma categoria mãe, com o papel `pai` (`0..1`). Para evitar ciclos, a equipa escreveu este invariante.',
    definitions:
      'context Categoria inv:\n  self.pai <> self and\n  (self.pai <> null implies self.pai.pai <> self)',
    definitionsLanguage: 'text',
    prompt: 'O que faz este invariante?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Impede ciclos de uma e de duas categorias, mas aceita ciclos maiores',
          correct: true,
          explanation:
            'Num ciclo A, B, C, A, nenhuma categoria é o seu próprio pai nem o seu próprio avô, por isso o invariante aceita-o.',
        },
        {
          text: 'Impede qualquer ciclo, mas também recusa cadeias com três níveis',
          correct: false,
          explanation:
            'Numa cadeia C, B, A sem ciclo, o pai e o avô de C são outras categorias. A cadeia é aceite.',
        },
        {
          text: 'Impede ciclos de qualquer tamanho e aceita as hierarquias válidas',
          correct: false,
          explanation:
            'A expressão só olha para o pai e para o avô. Um ciclo de três categorias escapa.',
        },
        {
          text: 'Impede ciclos de uma e de duas categorias, mas recusa categorias sem pai',
          correct: false,
          explanation:
            'Com `pai` a `null`, a primeira condição é verdadeira e a implicação também. As raízes são aceites.',
        },
      ],
    },
    solution:
      'Impede ciclos de uma e de duas categorias, mas aceita ciclos maiores.',
    reasoning:
      '`self.pai <> self` impede uma categoria de ser o seu próprio pai. `self.pai.pai <> self` impede duas categorias de serem pai uma da outra. Para impedir todos os ciclos é preciso percorrer todos os antecessores, por exemplo com `closure`.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#escrever-restrições-em-frases-testáveis-e-em-ocl',
  },
];
