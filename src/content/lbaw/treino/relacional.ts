import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoRelacional: ExamQuestion[] = [
  {
    id: 'lbaw-treino-relacional-01',
    title: 'Um para muitos',
    source: 'Pergunta própria · Fácil',
    topic: 'relacional',
    prompt:
      'Cada livro é publicado por exatamente uma editora, e uma editora pode publicar muitos livros. Qual é o esquema adequado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`Livro(id, titulo, editora → Editora UNIQUE)`',
          correct: false,
          explanation:
            '`UNIQUE` limitaria cada editora a um único livro e ainda permitiria `NULL`.',
        },
        {
          text: '`Editora(id, nome, livro → Livro NOT NULL)`',
          correct: false,
          explanation:
            'Com a chave no lado "um", cada editora só referiria um livro.',
        },
        {
          text: '`Livro(id, titulo, editora → Editora NOT NULL)`',
          correct: true,
          explanation:
            'A chave estrangeira fica no lado "muitos" e `NOT NULL` obriga a que haja editora.',
        },
        {
          text: '`Publica(editora → Editora, livro → Livro)`, chave `(editora, livro)`',
          correct: false,
          explanation:
            'É o mapeamento de muitos para muitos: deixaria um livro ter várias editoras.',
        },
      ],
    },
    solution: '`Livro(id, titulo, editora → Editora NOT NULL)`',
    reasoning:
      'Em um para muitos, a relação do lado "muitos" guarda a referência. A participação obrigatória passa a `NOT NULL`.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#as-regras-de-conversão',
  },
  {
    id: 'lbaw-treino-relacional-02',
    title: 'A última inscrição',
    source: 'Pergunta própria · Fácil',
    topic: 'relacional',
    prompt:
      'A tabela `inscricao(aluno, uc, nome_uc, creditos)` é a única onde há dados das disciplinas. Ao apagar a inscrição do único aluno de uma disciplina, perde-se o nome e os créditos dela. Como se chama este problema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Anomalia de atualização',
          correct: false,
          explanation:
            'Seria mudar o nome numa linha e deixar o antigo noutras.',
        },
        {
          text: 'Anomalia de eliminação',
          correct: true,
          explanation:
            'Apagar um facto (a inscrição) leva consigo outro facto independente (a disciplina).',
        },
        {
          text: 'Anomalia de inserção',
          correct: false,
          explanation:
            'Seria não poder registar uma disciplina sem ter pelo menos um aluno.',
        },
        {
          text: 'Violação de integridade referencial',
          correct: false,
          explanation:
            'Não há chave estrangeira envolvida: o problema é o desenho da tabela.',
        },
      ],
    },
    solution: 'Anomalia de eliminação.',
    reasoning:
      'As três anomalias vêm de misturar factos diferentes na mesma relação. Separar `uc(uc, nome_uc, creditos)` resolve-as.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#as-anomalias-que-queremos-retirar',
  },
  {
    id: 'lbaw-treino-relacional-03',
    title: 'Ler uma relação em notação compacta',
    source: 'Pergunta própria · Fácil',
    topic: 'relacional',
    context:
      'No A5 de uma loja online aparece esta relação. A chave primária é `id`.',
    definitions:
      'cupao(id, campanha_id -> campanha NN, codigo UK NN, desconto NN DF 10 CK desconto BETWEEN 1 AND 90)',
    definitionsLanguage: 'text',
    prompt:
      'Que afirmação sobre a tabela correspondente em PostgreSQL está certa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`campanha_id` é gerado com `GENERATED ALWAYS AS IDENTITY`',
          correct: false,
          explanation:
            'É uma chave estrangeira: guarda o `id` de uma campanha que já existe, não gera um novo.',
        },
        {
          text: '`desconto` tem de ser 10, e um cupão com 25 é recusado',
          correct: false,
          explanation:
            '`DF` é o valor por omissão. 25 está entre 1 e 90, logo é aceite.',
        },
        {
          text: '`codigo` e `id` formam em conjunto a chave primária',
          correct: false,
          explanation:
            '`UK` traduz-se em `UNIQUE`. A chave primária é só `id`.',
        },
        {
          text: '`desconto` fica com 10 quando o `INSERT` não o indica',
          correct: true,
          explanation:
            '`DF 10` traduz-se em `DEFAULT 10`, que só atua quando o valor é omitido.',
        },
      ],
    },
    solution: '`desconto` fica com 10 quando o `INSERT` não o indica.',
    reasoning:
      'Na notação compacta, `->` é `REFERENCES`, `NN` é `NOT NULL`, `UK` é `UNIQUE`, `DF` é `DEFAULT` e `CK` é `CHECK`. O `DEFAULT` preenche um valor em falta. Quem limita os valores aceites é o `CHECK`.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#notação-compacta-schema-e-passagem-a-sql',
  },
  {
    id: 'lbaw-treino-relacional-04',
    title: 'Artigo e parecer final',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'Numa conferência, cada artigo tem no máximo um parecer final. Nas duas relações, `id` é a chave primária.',
    prompt:
      'Que esquema traduz o diagrama abaixo sem chaves estrangeiras anuláveis?',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Artigo {\n    titulo: texto\n  }\n  class ParecerFinal {\n    decisao: texto\n  }\n  Artigo "1" -- "0..1" ParecerFinal : avaliado_por',
      alt: 'Diagrama de classes UML com Artigo (titulo) associado a ParecerFinal (decisao) com multiplicidade 1 no lado de Artigo e 0..1 no lado de ParecerFinal.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`artigo(id, titulo NN, parecer_id -> parecer_final NN UK)` e `parecer_final(id, decisao NN)`',
          correct: false,
          explanation:
            'Com `NN` em `artigo`, não se poderia registar um artigo ainda sem parecer.',
        },
        {
          text: '`artigo(id, titulo NN)` e `parecer_final(id, artigo_id -> artigo NN UK, decisao NN)`',
          correct: true,
          explanation:
            '`NN` obriga cada parecer a ter artigo, e `UK` impede dois pareceres do mesmo artigo.',
        },
        {
          text: '`artigo(id, titulo NN, parecer_id -> parecer_final UK)` e `parecer_final(id, decisao NN)`',
          correct: false,
          explanation:
            'A chave estrangeira ficaria a `NULL` nos artigos sem parecer, e um parecer poderia existir sem artigo.',
        },
        {
          text: '`artigo(id, titulo NN)` e `parecer_final(id, artigo_id -> artigo NN, decisao NN)`',
          correct: false,
          explanation:
            'Sem `UK`, vários pareceres podem referir o mesmo artigo: passa a ser um para muitos.',
        },
      ],
    },
    solution:
      '`artigo(id, titulo NN)` e `parecer_final(id, artigo_id -> artigo NN UK, decisao NN)`',
    reasoning:
      'Num um para um com um lado opcional, a chave estrangeira fica na relação que tem sempre par, aqui `parecer_final`. Assim pode ser `NOT NULL`. Sem `UNIQUE`, a mesma chave traduziria um para muitos.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#as-regras-de-conversão',
  },
  {
    id: 'lbaw-treino-relacional-05',
    title: 'Acrescentar um id à tabela',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'A relação `inscricao(id, aluno, turma, sala, capacidade)` tem chave primária `id` e `UNIQUE (aluno, turma)`. Cada turma tem uma só sala, e cada sala uma só capacidade.',
    prompt: 'A relação está na BCNF?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Não, porque tem duas chaves candidatas, `id` e `(aluno, turma)`',
          correct: false,
          explanation:
            'A BCNF aceita várias chaves candidatas. O problema está nos determinantes que não são superchaves.',
        },
        {
          text: 'Sim, porque `id` determina todos os outros atributos',
          correct: false,
          explanation:
            'Isso só mostra que `id` é superchave. A BCNF exige o mesmo a todos os determinantes.',
        },
        {
          text: 'Não, porque `turma` determina `sala` e não é superchave',
          correct: true,
          explanation:
            'A mesma turma aparece em várias inscrições, e a sala repete-se em cada uma.',
        },
        {
          text: 'Sim, porque a chave primária tem um só atributo',
          correct: false,
          explanation:
            'A normalização olha para todas as chaves candidatas e dependências, não só para a chave primária.',
        },
      ],
    },
    solution: 'Não, porque `turma` determina `sala` e não é superchave.',
    reasoning:
      'Acrescentar um `id` não elimina as dependências do domínio. `turma → sala` e `sala → capacidade` continuam a valer, e nem `turma` nem `sala` são superchaves. Mudar a capacidade de uma sala obriga a alterar todas as inscrições das turmas que a usam.',
    explanation: '/cadeiras/lbaw/normalizacao/#1fn-2fn-3fn-e-bcnf',
  },
  {
    id: 'lbaw-treino-relacional-06',
    title: 'Procurar a chave',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      'A relação `R(A, B, C, D, E)` tem as dependências `A → B`, `B → C` e `CD → E`. Qual é a chave candidata?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`{A, D}`',
          correct: true,
          explanation:
            'O fecho de `AD` é `ADBCE`, todos os atributos, e nem `A` nem `D` chegam sozinhos.',
        },
        {
          text: '`{C, D}`',
          correct: false,
          explanation: 'O fecho de `CD` é `CDE`: não se obtém `A` nem `B`.',
        },
        {
          text: '`{A, B, D}`',
          correct: false,
          explanation:
            'É superchave mas não é mínima, porque `B` já se obtém de `A`.',
        },
        {
          text: '`{A, C}`',
          correct: false,
          explanation:
            'O fecho de `AC` é `ACB`: falta `D`, que nenhuma dependência produz.',
        },
      ],
    },
    solution: '`{A, D}`',
    reasoning:
      'Atributos que não aparecem em nenhum lado direito (`A` e `D`) têm de estar em todas as chaves. Começa-se o fecho por eles.',
    explanation: '/cadeiras/lbaw/normalizacao/#dependência-funcional-e-fecho',
  },
  {
    id: 'lbaw-treino-relacional-07',
    title: 'Notas e nomes',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      'Em `Nota(aluno, uc, nome_aluno, valor)`, com chave `(aluno, uc)` e dependências `aluno → nome_aluno` e `(aluno, uc) → valor`, qual é a forma normal mais alta satisfeita? Os valores são atómicos.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'BCNF, porque todo o determinante contém o atributo `aluno`.',
          correct: false,
          explanation:
            'A BCNF exige que o determinante seja superchave, e `aluno` sozinho não é.',
        },
        {
          text: '1FN, porque há um atributo que depende só de parte da chave.',
          correct: true,
          explanation:
            '`nome_aluno` depende apenas de `aluno`: é uma dependência parcial, que viola a 2FN.',
        },
        {
          text: '2FN, porque há um atributo que depende de outro por transitividade.',
          correct: false,
          explanation:
            'A transitividade exigiria que o determinante não fosse parte da chave. Aqui `aluno` é parte da chave.',
        },
        {
          text: '3FN, porque os dois atributos não chave dependem da chave inteira.',
          correct: false,
          explanation:
            '`nome_aluno` não precisa de `uc`, por isso não depende da chave inteira.',
        },
      ],
    },
    solution: '1FN, porque há um atributo que depende só de parte da chave.',
    reasoning:
      '2FN proíbe que um atributo não primo dependa de parte de uma chave candidata. Decompondo em `Aluno(aluno, nome_aluno)` e `Nota(aluno, uc, valor)` fica em BCNF.',
    explanation: '/cadeiras/lbaw/normalizacao/#1fn-2fn-3fn-e-bcnf',
  },
  {
    id: 'lbaw-treino-relacional-08',
    title: 'Partir em dois',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      '`R(filme, realizador, pais)` tem as dependências `filme → realizador` e `realizador → pais`. Que decomposição é **sem perda** e preserva as duas dependências?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`(filme, realizador)` e `(filme, pais)`',
          correct: false,
          explanation:
            'É sem perda, porque `filme` é chave, mas `realizador → pais` deixa de se poder verificar numa só relação.',
        },
        {
          text: '`(filme)` e `(realizador, pais)`',
          correct: false,
          explanation:
            'Sem atributos comuns, a junção é um produto cartesiano e perde-se quem realizou cada filme.',
        },
        {
          text: '`(filme, realizador)` e `(realizador, pais)`',
          correct: true,
          explanation:
            'O atributo comum, `realizador`, é chave da segunda relação, e cada dependência fica numa relação.',
        },
        {
          text: '`(filme, pais)` e `(realizador, pais)`',
          correct: false,
          explanation:
            'O atributo comum `pais` não é chave de nenhuma: a junção cria linhas falsas.',
        },
      ],
    },
    solution: '`(filme, realizador)` e `(realizador, pais)`',
    reasoning:
      'Numa decomposição em duas relações, não há perda se os atributos comuns forem superchave de uma delas. Preservar dependências é uma condição separada.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#decomposição-sem-perda-e-preservação-de-dependências',
  },
  {
    id: 'lbaw-treino-relacional-09',
    title: 'Equipa sem jogadores',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      'Cada `Equipa` tem de ter **pelo menos um** `Jogador`, e cada jogador pertence a uma equipa. O esquema tem `jogador.equipa NOT NULL REFERENCES equipa`. Em PostgreSQL, o que pode garantir que não há equipas vazias?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma restrição `UNIQUE` na coluna `jogador.equipa`',
          correct: false,
          explanation:
            'Limitaria cada equipa a um jogador no máximo, sem obrigar a haver um.',
        },
        {
          text: 'Um `CHECK` em `equipa` com uma subconsulta a `jogador`',
          correct: false,
          explanation:
            'O PostgreSQL não aceita subconsultas num `CHECK`, que avalia só a própria linha.',
        },
        {
          text: 'Um `ON DELETE CASCADE` na chave estrangeira de `jogador`',
          correct: false,
          explanation:
            'Apaga os jogadores quando se apaga a equipa. Não impede equipas vazias.',
        },
        {
          text: 'Um trigger de restrição, verificado no fim da transação',
          correct: true,
          explanation:
            'Permite inserir a equipa e o primeiro jogador na mesma transação, e só depois verifica o mínimo.',
        },
      ],
    },
    solution: 'Um trigger de restrição, verificado no fim da transação.',
    reasoning:
      'A chave estrangeira `NOT NULL` garante que cada jogador tem equipa, mas não o contrário. O mínimo de um jogador exige consultar outra tabela. A verificação tem de ser diferida, porque a equipa é inserida antes do primeiro jogador, e deve cobrir também a remoção de jogadores.',
    explanation:
      '/cadeiras/lbaw/modelo-conceptual/#o-que-o-modelo-não-garante-sozinho',
  },
  {
    id: 'lbaw-treino-relacional-10',
    title: 'Referir qualquer publicação',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      '`Publicacao` é uma superclasse com as subclasses `Artigo` e `Video`. A tabela `comentario` tem de referir com **uma única** chave estrangeira uma publicação de qualquer tipo. Que estratégia de mapeamento **não** o permite diretamente?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Tabelas só para `artigo` e `video`, com os atributos herdados em cada uma',
          correct: true,
          explanation:
            'Não existe uma tabela com todas as publicações. Uma chave estrangeira aponta para uma só tabela, por isso não cobre as duas.',
        },
        {
          text: 'Uma tabela `publicacao` com todas e com os dados de artigo, e `video` à parte',
          correct: false,
          explanation:
            'A tabela `publicacao` continua a conter todas as publicações, incluindo os vídeos, e pode ser referida.',
        },
        {
          text: 'Uma única tabela `publicacao`, com um discriminador e colunas anuláveis',
          correct: false,
          explanation:
            'Há uma tabela com todas as publicações, que `comentario` pode referir.',
        },
        {
          text: 'Tabelas `publicacao`, `artigo` e `video`, ligadas pela mesma chave',
          correct: false,
          explanation:
            'A tabela da superclasse contém todos os identificadores e serve de alvo à chave estrangeira.',
        },
      ],
    },
    solution:
      'Tabelas só para `artigo` e `video`, com os atributos herdados em cada uma.',
    reasoning:
      'O mapeamento só com as classes concretas (estilo orientado a objetos) duplica a estrutura herdada e perde o alvo comum para associações com a superclasse.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#mapear-subtipos-e-relações-opcionais',
  },
  {
    id: 'lbaw-treino-relacional-11',
    title: 'Apagar um autor',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    definitions:
      'CREATE TABLE autor (id int PRIMARY KEY);\nCREATE TABLE livro (\n  id int PRIMARY KEY,\n  autor_id int NOT NULL REFERENCES autor ON DELETE SET NULL\n);\nINSERT INTO autor VALUES (1);\nINSERT INTO livro VALUES (10, 1), (11, 1);\n\nDELETE FROM autor WHERE id = 1;',
    definitionsLanguage: 'sql',
    prompt:
      'O autor 1 tem dois livros. O que acontece em PostgreSQL com o `DELETE` da última linha?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O autor é apagado e os dois livros são apagados em cascata',
          correct: false,
          explanation:
            'Essa é a ação `ON DELETE CASCADE`, que não está declarada.',
        },
        {
          text: 'Falha, porque `autor_id` não aceita `NULL`, e nada é apagado',
          correct: true,
          explanation:
            'A ação `SET NULL` tenta atualizar os livros, a restrição `NOT NULL` rejeita a atualização e a instrução inteira é anulada.',
        },
        {
          text: 'O autor é apagado e os dois livros ficam com `autor_id` a `NULL`',
          correct: false,
          explanation:
            'Seria assim se a coluna fosse anulável. `ON DELETE SET NULL` não passa por cima de `NOT NULL`.',
        },
        {
          text: 'O autor é apagado e os livros mantêm o valor 1 em `autor_id`',
          correct: false,
          explanation:
            'Isso deixaria uma referência pendente, que a chave estrangeira não permite.',
        },
      ],
    },
    solution: 'Falha, porque `autor_id` não aceita `NULL`, e nada é apagado.',
    reasoning:
      'As ações referenciais são alterações normais aos dados e continuam sujeitas às outras restrições. A combinação `NOT NULL` com `SET NULL` só falha quando se tenta apagar.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#apagar-e-referenciar',
  },
  {
    id: 'lbaw-treino-relacional-12',
    title: 'Uma denúncia, dois alvos possíveis',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      'A tabela `denuncia` tem duas chaves estrangeiras opcionais, `artigo_id` e `comentario_id`. Cada denúncia tem de apontar para **exatamente um** dos dois. Que restrição garante isto em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`CHECK (artigo_id IS NOT NULL OR comentario_id IS NOT NULL)`',
          correct: false,
          explanation:
            'Garante pelo menos um alvo, mas aceita uma denúncia com as duas colunas preenchidas.',
        },
        {
          text: '`CHECK (artigo_id <> comentario_id)`',
          correct: false,
          explanation:
            'Compara identificadores. Com uma coluna a `NULL` o resultado é desconhecido e o `CHECK` aceita, tal como aceita os alvos 1 e 2.',
        },
        {
          text: '`CHECK ((artigo_id IS NULL) <> (comentario_id IS NULL))`',
          correct: true,
          explanation:
            '`IS NULL` dá verdadeiro ou falso. Exigir valores diferentes obriga a que uma coluna esteja preenchida e a outra não.',
        },
        {
          text: '`CHECK (artigo_id IS NULL OR comentario_id IS NULL)`',
          correct: false,
          explanation:
            'Garante no máximo um alvo, mas aceita uma denúncia com as duas colunas a `NULL`.',
        },
      ],
    },
    solution: '`CHECK ((artigo_id IS NULL) <> (comentario_id IS NULL))`',
    reasoning:
      '"Exatamente um" junta duas condições: pelo menos um e no máximo um. Cada `OR` cobre só uma delas. A comparação direta das colunas falha por outra razão: um `CHECK` só recusa a linha quando a condição é falsa, e uma comparação com `NULL` dá desconhecido. O PostgreSQL tem também `num_nonnulls(artigo_id, comentario_id) = 1`.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#chaves-domínios-e-null',
  },
  {
    id: 'lbaw-treino-relacional-13',
    title: 'Validar uma tabela de encomendas',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    prompt:
      'Na relação `encomenda(id, referencia, cliente_id, cliente_email, total)`, `id` e `referencia` são chaves candidatas. Cada cliente tem um só email e pode ter várias encomendas. Que dependência funcional mostra que a relação não está na BCNF?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`referencia → cliente_id, cliente_email, total`',
          correct: false,
          explanation:
            '`referencia` é chave candidata. A BCNF aceita qualquer determinante que seja superchave, não só a chave primária.',
        },
        {
          text: '`id, cliente_id → total`',
          correct: false,
          explanation:
            'O determinante contém `id`, logo é superchave. Tem um atributo a mais, mas não viola a BCNF.',
        },
        {
          text: '`cliente_id → cliente_email`',
          correct: true,
          explanation:
            'É não trivial e `cliente_id` não é superchave, porque se repete em várias encomendas. O email fica repetido em cada uma.',
        },
        {
          text: '`cliente_id, total → cliente_id`',
          correct: false,
          explanation:
            'É trivial, porque o lado direito está contido no esquerdo. As dependências triviais não contam.',
        },
      ],
    },
    solution: '`cliente_id → cliente_email`',
    reasoning:
      'Para testar a BCNF, vê cada dependência não trivial e pergunta se o lado esquerdo é superchave. Uma segunda chave candidata não é problema. O defeito está em `cliente_id`, que determina o email sem identificar a encomenda. A correção é guardar o email em `cliente(id, email)` e deixar só `cliente_id` na encomenda.',
    explanation: '/cadeiras/lbaw/normalizacao/#1fn-2fn-3fn-e-bcnf',
  },
  {
    id: 'lbaw-treino-relacional-14',
    title: 'Todas as chaves candidatas',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'A relação `R(A, B, C, D, E)` tem estas dependências funcionais, além das que delas se deduzem:',
    definitions: 'AB -> C\nC  -> D\nD  -> B',
    definitionsLanguage: 'text',
    prompt: 'Qual é o conjunto completo de chaves candidatas da relação `R`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`AE`, `AB` e `CD`.',
          correct: false,
          explanation:
            'Nenhum destes pares é superchave: a `AE` falta `B`, a `AB` falta `E` e a `CD` faltam `A` e `E`.',
        },
        {
          text: '`ABE`, `ACE` e `ADE`.',
          correct: true,
          explanation:
            '`A` e `E` nunca aparecem do lado direito, logo entram em todas as chaves. Com `B`, `C` ou `D` obtêm-se os outros dois pelo ciclo `B`, `C`, `D`.',
        },
        {
          text: '`ABE`, `ABD` e `ACE`.',
          correct: false,
          explanation:
            '`ABD` não contém `E`, que não aparece em nenhum lado direito. Não é superchave.',
        },
        {
          text: '`ABE` e `ACE`.',
          correct: false,
          explanation:
            'Falta `ADE`: com `D -> B` e `AB -> C` também determina todos os atributos, e é mínima.',
        },
      ],
    },
    solution: '`ABE`, `ACE` e `ADE`.',
    reasoning:
      'Começa pelos atributos que não aparecem em nenhum lado direito: `A` e `E` têm de entrar em todas as chaves. O fecho de `AE` é só `AE`, por isso falta um atributo. Com `B`, `C` ou `D` chega-se a todos, graças ao ciclo `AB -> C -> D -> B`. São três chaves candidatas, e nenhuma contém outra.',
    explanation: '/cadeiras/lbaw/normalizacao/#dependência-funcional-e-fecho',
  },
  {
    id: 'lbaw-treino-relacional-15',
    title: 'Alocação de salas',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'A relação `alocacao(projeto, equipa, sala, piso)` tem valores atómicos e só estas dependências, além das que delas se deduzem.',
    definitions: '(projeto, equipa) -> sala\nsala -> piso',
    definitionsLanguage: 'text',
    prompt: 'Qual é a forma normal mais alta que a relação satisfaz?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2FN, porque `sala -> piso` é uma dependência transitiva',
          correct: true,
          explanation:
            'Nenhum atributo depende só de parte da chave, mas `sala` não é superchave e `piso` não é primo: falha a 3FN.',
        },
        {
          text: '1FN, porque `piso` depende só de uma parte da chave',
          correct: false,
          explanation:
            '`piso` depende de `sala`, que não faz parte da chave. Não há dependência parcial.',
        },
        {
          text: '3FN, porque `sala` e `piso` dependem da chave inteira',
          correct: false,
          explanation:
            'É o que a 2FN pede. A 3FN falha porque `piso` depende da chave através de `sala`.',
        },
        {
          text: 'BCNF, porque `(projeto, equipa)` é a única chave candidata',
          correct: false,
          explanation:
            'Ter uma só chave não chega: `sala` é determinante e não é superchave.',
        },
      ],
    },
    solution: '2FN, porque `sala -> piso` é uma dependência transitiva.',
    reasoning:
      'A única chave candidata é `(projeto, equipa)`, e nem `projeto` nem `equipa` determinam nada sozinhos, logo cumpre a 2FN. `sala -> piso` liga dois atributos não primos e viola a 3FN. Separar `(sala, piso)` resolve.',
    explanation: '/cadeiras/lbaw/normalizacao/#1fn-2fn-3fn-e-bcnf',
  },
  {
    id: 'lbaw-treino-relacional-16',
    title: 'Seguir outros utilizadores',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'Numa rede social, a Ana pode seguir o Bruno sem que o Bruno a siga, e podem também seguir-se um ao outro. Ninguém se segue a si próprio.',
    prompt:
      'Que relação traduz o diagrama abaixo e estas regras? `seguidor_id` e `seguido_id` são chaves estrangeiras para `utilizador`.',
    diagram: {
      kind: 'mermaid',
      source:
        'classDiagram\n  class Utilizador {\n    nome: texto\n    email: texto\n  }\n  Utilizador "0..* seguidor" -- "0..* seguido" Utilizador : segue',
      alt: 'Diagrama de classes UML com a classe Utilizador (nome, email) ligada a si própria numa associação reflexiva muitos para muitos (0..* em ambas as extremidades) com o nome segue e os papéis seguidor e seguido.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`segue(seguidor_id, seguido_id)`, PK `(seguidor_id, seguido_id)`, `CK seguidor_id < seguido_id`',
          correct: false,
          explanation:
            'Só aceitaria um dos sentidos: a 1 podia seguir a 2, mas a 2 não podia seguir a 1.',
        },
        {
          text: '`utilizador(id, nome, email, seguido_id)`, PK `(id)`, `CK id <> seguido_id`',
          correct: false,
          explanation: 'Uma só coluna permite seguir, no máximo, uma pessoa.',
        },
        {
          text: '`segue(seguidor_id, seguido_id)`, PK `(seguidor_id, seguido_id)`, `CK seguidor_id <> seguido_id`',
          correct: true,
          explanation:
            'Cada par aparece uma vez, os dois sentidos são pares diferentes, e o `CK` impede seguir-se a si próprio.',
        },
        {
          text: '`segue(seguidor_id, seguido_id)`, PK `(seguidor_id)`, `CK seguidor_id <> seguido_id`',
          correct: false,
          explanation:
            'Com a chave só em `seguidor_id`, cada pessoa seguiria no máximo uma.',
        },
      ],
    },
    solution:
      '`segue(seguidor_id, seguido_id)`, PK `(seguidor_id, seguido_id)`, `CK seguidor_id <> seguido_id`',
    reasoning:
      'Um muitos para muitos passa a uma tabela com as duas chaves estrangeiras, e a chave primária é o par. Como a relação tem sentido, `(1, 2)` e `(2, 1)` são factos diferentes. O `<` serve para relações simétricas, como a amizade, em que o par só se guarda uma vez.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#as-regras-de-conversão',
  },
  {
    id: 'lbaw-treino-relacional-17',
    title: 'Onde ficam as tabelas',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'Um script criou `utilizador` com `CREATE TABLE utilizador (...)`, sem indicar schema e com o `search_path` por omissão. Depois, na mesma base de dados, a aplicação executou `SET search_path TO grupo12` e `SELECT * FROM utilizador`. O PostgreSQL respondeu `relation "utilizador" does not exist`.',
    prompt: 'Qual é a causa mais provável?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'As tabelas do schema precisam do prefixo `grupo12_` no nome',
          correct: false,
          explanation:
            'O schema já separa os nomes. Não é preciso prefixo no nome da tabela.',
        },
        {
          text: 'O `SET search_path` só tem efeito a partir da sessão seguinte',
          correct: false,
          explanation:
            'Tem efeito logo na sessão atual, e é por isso que a tabela deixa de ser encontrada.',
        },
        {
          text: 'A conta da aplicação não tem `GRANT SELECT` sobre a tabela',
          correct: false,
          explanation: 'Nesse caso o erro seria `permission denied for table`.',
        },
        {
          text: 'A tabela ficou em `public`, que deixou de ser pesquisado',
          correct: true,
          explanation:
            'Por omissão, a tabela é criada em `public`, a não ser que haja um schema com o nome da conta. Depois do `SET`, só se procura em `grupo12`.',
        },
      ],
    },
    solution: 'A tabela ficou em `public`, que deixou de ser pesquisado.',
    reasoning:
      'O `search_path` decide onde se criam e onde se procuram as tabelas sem prefixo. O script e a aplicação usaram valores diferentes. O script deve criar o schema do grupo e executar `SET search_path TO grupo12` antes dos `CREATE TABLE`.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#notação-compacta-schema-e-passagem-a-sql',
  },
  {
    id: 'lbaw-treino-relacional-18',
    title: 'Compradores e vendedores verificados',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'Uma generalização `{disjoint, complete}` de `Utilizador` foi traduzida para estas relações. A chave primária é o primeiro atributo de cada uma.',
    definitions:
      'utilizador(id, nome NN, email UK NN)\ncomprador(utilizador_id -> utilizador, morada_envio NN)\nvendedor_verificado(utilizador_id -> utilizador, nif UK NN)',
    definitionsLanguage: 'text',
    prompt:
      'Com estas chaves primárias e estrangeiras, que violações da generalização continuam possíveis para um utilizador?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Nenhuma, porque as chaves impõem as duas condições',
          correct: false,
          explanation:
            'As chaves só garantem que cada subtipo refere um utilizador existente e aparece uma vez na sua tabela.',
        },
        {
          text: 'Pertencer aos dois subtipos, mas não ficar sem nenhum',
          correct: false,
          explanation:
            'Nada obriga uma linha de `utilizador` a ter linha noutra tabela, por isso também pode ficar sem subtipo.',
        },
        {
          text: 'Pertencer aos dois subtipos e também ficar sem nenhum',
          correct: true,
          explanation:
            'O mesmo `id` pode estar em `comprador` e em `vendedor_verificado`, ou em nenhuma das duas.',
        },
        {
          text: 'Ficar sem nenhum subtipo, mas não pertencer aos dois',
          correct: false,
          explanation:
            'Cada chave primária só vale dentro da sua tabela. Não impede o mesmo `id` na outra.',
        },
      ],
    },
    solution: 'Pertencer aos dois subtipos e também ficar sem nenhum.',
    reasoning:
      'As chaves estrangeiras vão dos subtipos para `utilizador`, e nada verifica o sentido contrário nem compara as duas tabelas. A disjunção pode garantir-se com um discriminador numa chave estrangeira composta. Para a completude é preciso, por exemplo, um trigger diferido.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#mapear-subtipos-e-relações-opcionais',
  },
  {
    id: 'lbaw-treino-relacional-19',
    title: 'Tabela de notificações',
    source: 'Pergunta própria · Média',
    topic: 'relacional',
    context:
      'A relação `notificacao(destinatario, evento_id, resumo, criado_em, lida_em)` tem chave `(destinatario, evento_id)`. O mesmo evento é enviado a muitos destinatários, sempre com o mesmo `resumo` e `criado_em`. Cada destinatário tem o seu `lida_em`.',
    prompt: 'Que alteração elimina a repetição sem perder informação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`evento(evento_id, resumo, criado_em)` e `notificacao(destinatario, lida_em)`',
          correct: false,
          explanation:
            'Sem `evento_id` em `notificacao`, deixa de se saber que aviso foi lido.',
        },
        {
          text: '`evento(evento_id, resumo, criado_em, lida_em)` e `notificacao(destinatario, evento_id)`',
          correct: false,
          explanation:
            '`lida_em` depende também do destinatário. Assim, só haveria uma leitura por evento.',
        },
        {
          text: '`notificacao(id, destinatario, evento_id, resumo, criado_em, lida_em)`, com chave `id`',
          correct: false,
          explanation:
            'Um `id` novo não retira `evento_id → resumo, criado_em`. O resumo continua repetido.',
        },
        {
          text: '`evento(evento_id, resumo, criado_em)` e `notificacao(destinatario, evento_id, lida_em)`',
          correct: true,
          explanation:
            'O que depende só do evento fica guardado uma vez, e a leitura fica por destinatário.',
        },
      ],
    },
    solution:
      '`evento(evento_id, resumo, criado_em)` e `notificacao(destinatario, evento_id, lida_em)`',
    reasoning:
      '`evento_id → resumo, criado_em` depende só de parte da chave, o que viola a 2FN. Separa-se esse facto numa relação com chave `evento_id`. A decomposição não tem perda porque o atributo comum, `evento_id`, é chave de uma das relações.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#decomposição-sem-perda-e-preservação-de-dependências',
  },
  {
    id: 'lbaw-treino-relacional-20',
    title: 'NO ACTION ou RESTRICT',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    context:
      'Em PostgreSQL, `projeto` tem uma chave estrangeira para `departamento`, declarada `DEFERRABLE INITIALLY DEFERRED`. Numa transação, apaga-se o departamento 1, que tem projetos, e insere-se outro com o mesmo `id` antes do `COMMIT`.',
    prompt:
      'O que acontece com `ON DELETE NO ACTION` e com `ON DELETE RESTRICT`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Com `NO ACTION` a transação conclui, com `RESTRICT` o `DELETE` falha',
          correct: true,
          explanation:
            '`NO ACTION` verifica no `COMMIT`, quando o departamento 1 já existe outra vez. `RESTRICT` nunca é adiada.',
        },
        {
          text: 'Com `NO ACTION` e com `RESTRICT` a transação conclui',
          correct: false,
          explanation:
            '`DEFERRABLE` não adia o `RESTRICT`, que recusa logo o `DELETE`.',
        },
        {
          text: 'Com `NO ACTION` e com `RESTRICT` o `DELETE` falha',
          correct: false,
          explanation:
            'Seria assim sem adiar a verificação. Aqui, `NO ACTION` espera pelo `COMMIT`.',
        },
        {
          text: 'Com `NO ACTION` o `DELETE` falha, com `RESTRICT` a transação conclui',
          correct: false,
          explanation: 'Está trocado: é `NO ACTION` que pode ser adiada.',
        },
      ],
    },
    solution:
      'Com `NO ACTION` a transação conclui, com `RESTRICT` o `DELETE` falha.',
    reasoning:
      'Sem adiamento, as duas ações recusam apagar uma linha referida. A diferença aparece com uma restrição diferida: `NO ACTION` só verifica no fim da transação e aceita uma falha temporária. `RESTRICT` verifica logo no `DELETE`.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#apagar-e-referenciar',
  },
  {
    id: 'lbaw-treino-relacional-21',
    title: 'Referência em duas colunas',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    definitions:
      'CREATE TABLE sala (\n  edificio text, numero int,\n  PRIMARY KEY (edificio, numero)\n);\nCREATE TABLE aula (\n  id int PRIMARY KEY,\n  edificio text, numero int,\n  FOREIGN KEY (edificio, numero) REFERENCES sala\n);',
    definitionsLanguage: 'sql',
    prompt:
      "Com a sala `('A', 1)` como única linha de `sala`, qual destas inserções em `aula` é **rejeitada**?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`INSERT INTO aula VALUES (4, NULL, 99)`',
          correct: false,
          explanation:
            'Há um `NULL` no par, por isso a chave estrangeira não é verificada.',
        },
        {
          text: "`INSERT INTO aula VALUES (4, 'A', 99)`",
          correct: true,
          explanation:
            'As duas colunas têm valor e o par não existe em `sala`.',
        },
        {
          text: '`INSERT INTO aula VALUES (4, NULL, NULL)`',
          correct: false,
          explanation: 'Com o par todo a `NULL` não há referência a verificar.',
        },
        {
          text: "`INSERT INTO aula VALUES (4, 'Z', NULL)`",
          correct: false,
          explanation:
            "Com `MATCH SIMPLE`, o modo por omissão, basta uma coluna `NULL` para a restrição não ser verificada, mesmo que `'Z'` não exista.",
        },
      ],
    },
    solution: "`INSERT INTO aula VALUES (4, 'A', 99)`",
    reasoning:
      'Numa chave estrangeira composta em PostgreSQL, um `NULL` em qualquer coluna dispensa a verificação. Para o evitar usa-se `NOT NULL` nas colunas ou `MATCH FULL`, que só aceita tudo preenchido ou tudo `NULL`.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#uma-referência-a-um-par',
  },
  {
    id: 'lbaw-treino-relacional-22',
    title: 'Carros e motas',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    definitions:
      "CREATE TABLE veiculo (\n  id int PRIMARY KEY,\n  tipo text NOT NULL CHECK (tipo IN ('carro','mota')),\n  UNIQUE (id, tipo)\n);\nCREATE TABLE carro (\n  id int PRIMARY KEY,\n  tipo text NOT NULL DEFAULT 'carro' CHECK (tipo = 'carro'),\n  FOREIGN KEY (id, tipo) REFERENCES veiculo (id, tipo)\n);\n-- mota é igual a carro, com 'mota'",
    definitionsLanguage: 'sql',
    prompt:
      "Depois de `INSERT INTO veiculo VALUES (1, 'carro')` e `INSERT INTO carro (id) VALUES (1)`, o que acontece a `INSERT INTO mota (id) VALUES (1)`?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Falha, porque `id` já está usado como chave primária em `carro`.',
          correct: false,
          explanation:
            'A chave primária é local a cada tabela. `mota` não consulta `carro`.',
        },
        {
          text: "É aceite, e o `tipo` do veículo 1 passa a ser `'mota'`.",
          correct: false,
          explanation:
            'Uma inserção numa tabela filha nunca altera a linha referida.',
        },
        {
          text: 'É aceite, porque o veículo com `id` 1 existe em `veiculo`.',
          correct: false,
          explanation:
            'A referência é ao par `(id, tipo)`, não apenas ao `id`.',
        },
        {
          text: "Falha, porque não existe em `veiculo` o par `(1, 'mota')`.",
          correct: true,
          explanation:
            "`mota.tipo` assume `'mota'` e a chave estrangeira composta procura `(1, 'mota')`, que não existe.",
        },
      ],
    },
    solution: "Falha, porque não existe em `veiculo` o par `(1, 'mota')`.",
    reasoning:
      'A coluna discriminadora, repetida nas subclasses e incluída na chave estrangeira, garante uma generalização disjunta de forma declarativa. A completude (todo o veículo ter a sua linha filha) continua a não ficar garantida.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#mapear-subtipos-e-relações-opcionais',
  },
  {
    id: 'lbaw-treino-relacional-23',
    title: 'Aluno, disciplina e professor',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    prompt:
      'Em `Aula(aluno, uc, professor)`, valem `(aluno, uc) → professor` e `professor → uc`. Que afirmação está correta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Está em BCNF, mas não está em 3FN.',
          correct: false,
          explanation:
            'Impossível: a BCNF é mais exigente, e quem está em BCNF está em 3FN.',
        },
        {
          text: 'Está em 3FN, mas não em BCNF.',
          correct: true,
          explanation:
            'As chaves candidatas são `(aluno, uc)` e `(aluno, professor)`, logo `uc` é primo e a 3FN aceita `professor → uc`. A BCNF não, porque `professor` não é superchave.',
        },
        {
          text: 'Está em 2FN, mas não em 3FN.',
          correct: false,
          explanation:
            'A 3FN é violada quando o determinante não é superchave **e** o atributo determinado não é primo. `uc` é primo.',
        },
        {
          text: 'Está em 1FN, mas não em 2FN.',
          correct: false,
          explanation:
            'A 2FN só proíbe dependências parciais de atributos não primos, e aqui todos são primos.',
        },
      ],
    },
    solution: 'Está em 3FN, mas não em BCNF.',
    reasoning:
      'A diferença entre 3FN e BCNF é a exceção para atributos primos. Este é o exemplo clássico: chaves candidatas sobrepostas.',
    explanation: '/cadeiras/lbaw/normalizacao/#1fn-2fn-3fn-e-bcnf',
  },
  {
    id: 'lbaw-treino-relacional-24',
    title: 'Autores, livros e empréstimos',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    definitions:
      'CREATE TABLE livro (\n  id int PRIMARY KEY,\n  autor int NOT NULL REFERENCES autor ON DELETE CASCADE\n);\nCREATE TABLE emprestimo (\n  id int PRIMARY KEY,\n  livro int NOT NULL REFERENCES livro ON DELETE RESTRICT\n);',
    definitionsLanguage: 'sql',
    prompt:
      'O autor 1 tem os livros 10 e 11, e só o livro 11 tem um empréstimo. O que resulta de `DELETE FROM autor WHERE id = 1`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A instrução falha e não é apagada nenhuma linha.',
          correct: true,
          explanation:
            'A cascata tenta apagar os livros, o `RESTRICT` impede apagar o 11, e toda a instrução é anulada.',
        },
        {
          text: 'É apagado só o autor, e os dois livros ficam sem autor.',
          correct: false,
          explanation:
            'Seria o comportamento de `ON DELETE SET NULL`, que além disso o `NOT NULL` impediria.',
        },
        {
          text: 'São apagados o autor, os dois livros e o empréstimo.',
          correct: false,
          explanation:
            'Isso exigiria `ON DELETE CASCADE` também em `emprestimo`.',
        },
        {
          text: 'São apagados o autor e o livro 10, e o livro 11 mantém-se.',
          correct: false,
          explanation: 'Uma instrução é atómica: não fica meio executada.',
        },
      ],
    },
    solution: 'A instrução falha e não é apagada nenhuma linha.',
    reasoning:
      'As ações referenciais propagam-se em cadeia, e uma falha em qualquer nível anula a instrução inteira.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#apagar-e-referenciar',
  },
  {
    id: 'lbaw-treino-relacional-25',
    title: 'Dois empréstimos abertos do mesmo exemplar',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    definitions:
      'CREATE TABLE emprestimo (\n  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  exemplar_id INTEGER NOT NULL,\n  devolvido_em DATE,\n  UNIQUE (exemplar_id, devolvido_em)\n);',
    definitionsLanguage: 'sql',
    prompt:
      'Um empréstimo aberto tem `devolvido_em` a `NULL`. Cada exemplar pode ter muitos empréstimos passados, mas só um aberto. Em PostgreSQL, a tabela aceitou dois empréstimos abertos do exemplar 3. Depois de corrigidos esses dados, que alteração impõe a regra?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`ALTER TABLE emprestimo ADD CHECK (devolvido_em IS NOT NULL)`',
          correct: false,
          explanation:
            'Proíbe qualquer empréstimo aberto. Um `CHECK` avalia uma linha de cada vez e não vê as outras.',
        },
        {
          text: '`ALTER TABLE emprestimo ADD UNIQUE (exemplar_id)`',
          correct: false,
          explanation:
            'Impede o segundo empréstimo aberto, mas também impede guardar o histórico do exemplar.',
        },
        {
          text: '`CREATE UNIQUE INDEX ON emprestimo (exemplar_id) WHERE devolvido_em IS NULL`',
          correct: true,
          explanation:
            'A unicidade aplica-se só às linhas abertas. As devolvidas ficam fora do índice e podem repetir o exemplar.',
        },
        {
          text: '`CREATE INDEX ON emprestimo (exemplar_id) WHERE devolvido_em IS NULL`',
          correct: false,
          explanation:
            'Escolhe as linhas certas, mas um índice sem `UNIQUE` acelera a procura e não recusa repetidos.',
        },
      ],
    },
    solution:
      '`CREATE UNIQUE INDEX ON emprestimo (exemplar_id) WHERE devolvido_em IS NULL`',
    reasoning:
      'Por omissão, `UNIQUE` trata dois `NULL` como diferentes, por isso `(3, NULL)` pode repetir-se. Um índice único parcial resolve o caso: a condição `WHERE` escolhe as linhas em que a regra vale e `UNIQUE` impede repetições entre elas. Como é o índice a garantir a regra, também resiste a duas inserções simultâneas.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#chaves-domínios-e-null',
  },
  {
    id: 'lbaw-treino-relacional-26',
    title: 'Armazéns, produtos e categorias',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    context:
      'A relação `fornecimento(armazem, produto, categoria)` tem só a dependência `produto -> categoria`. Um grupo propõe decompô-la em `D1(armazem, categoria)` e `D2(produto, categoria)`.\n\n| armazem | produto | categoria |\n| --- | --- | --- |\n| Norte | P1 | Cabos |\n| Sul | P2 | Cabos |',
    prompt:
      'Projetando estas linhas em `D1` e `D2`, o que devolve a junção natural das duas?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'As duas linhas originais, porque `categoria` está em `D1` e em `D2`',
          correct: false,
          explanation:
            'Ter um atributo comum não chega. Tem de ser superchave de uma das duas relações.',
        },
        {
          text: 'Quatro linhas, porque `categoria` não é chave de `D1` nem de `D2`',
          correct: true,
          explanation:
            'Os dois armazéns têm `Cabos`, tal como os dois produtos, e a junção combina todos com todos.',
        },
        {
          text: 'As duas linhas originais, porque `D2` preserva `produto -> categoria`',
          correct: false,
          explanation:
            'Preservar a dependência não garante uma junção sem perda. São condições separadas.',
        },
        {
          text: 'Nenhuma linha, porque `armazem` e `produto` estão em relações separadas',
          correct: false,
          explanation:
            'A junção faz-se por `categoria`, que tem o valor `Cabos` nas duas relações.',
        },
      ],
    },
    solution:
      'Quatro linhas, porque `categoria` não é chave de `D1` nem de `D2`',
    reasoning:
      'Aparecem duas linhas falsas: Norte com P2 e Sul com P1. Numa decomposição em duas relações, não há perda se os atributos comuns forem superchave de uma delas. Com `(armazem, produto)` e `(produto, categoria)`, o atributo comum é `produto`, chave da segunda.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#decomposição-sem-perda-e-preservação-de-dependências',
  },
  {
    id: 'lbaw-treino-relacional-27',
    title: 'Cursos presenciais e online',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    context:
      'Um modelo com `Curso` (`{disjoint, complete}` em `Presencial` e `Online`) foi mapeado para uma tabela única em PostgreSQL. Um curso presencial tem `sala` e `data_inicio` preenchidas e `url` a `NULL`. Um curso online tem `url` preenchido e `sala` e `data_inicio` a `NULL`.',
    definitions:
      "CREATE TABLE curso (\n  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  tipo TEXT NOT NULL CHECK (tipo IN ('presencial', 'online')),\n  sala TEXT,\n  data_inicio DATE,\n  url TEXT,\n  CHECK (\n    (tipo = 'presencial' AND sala IS NOT NULL AND data_inicio IS NOT NULL)\n    OR\n    (tipo = 'online' AND url IS NOT NULL)\n  )\n);",
    definitionsLanguage: 'sql',
    prompt:
      'Qual destas linhas viola a regra, mas é aceite pela tabela? A ordem é (`tipo`, `sala`, `data_inicio`, `url`).',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "`('online', 'B101', '2027-03-01', '/c/7')`",
          correct: true,
          explanation:
            'O segundo ramo só verifica que `url` está preenchido. Não exige que `sala` e `data_inicio` estejam a `NULL`.',
        },
        {
          text: "`('online', 'B101', '2027-03-01', NULL)`",
          correct: false,
          explanation:
            "O segundo ramo exige `url IS NOT NULL` e o primeiro exige `tipo = 'presencial'`. A linha é rejeitada.",
        },
        {
          text: "`('presencial', NULL, '2027-03-01', '/c/7')`",
          correct: false,
          explanation:
            "O primeiro ramo exige `sala IS NOT NULL` e o segundo exige `tipo = 'online'`. A linha é rejeitada.",
        },
        {
          text: "`('misto', 'B101', '2027-03-01', '/c/7')`",
          correct: false,
          explanation:
            'O tipo não está na lista permitida, por isso o primeiro `CHECK` rejeita a linha.',
        },
      ],
    },
    solution: "`('online', 'B101', '2027-03-01', '/c/7')`",
    reasoning:
      'Numa tabela única com discriminador, o `CHECK` deve exigir os atributos do subtipo ativo e também a ausência dos atributos dos outros subtipos. Sem as condições `IS NULL`, a tabela aceita linhas que misturam os dois. O mesmo problema existe no ramo `presencial`, que aceita um `url` preenchido.',
    explanation:
      '/cadeiras/lbaw/esquema-relacional/#mapear-subtipos-e-relações-opcionais',
  },
  {
    id: 'lbaw-treino-relacional-28',
    title: 'Duas colunas em revisão',
    source: 'Pergunta própria · Difícil',
    topic: 'relacional',
    context:
      'Numa revisão do esquema de uma loja com fórum de apoio, discutem-se duas colunas:\n\n1. `linha_encomenda.preco_pago` guarda o preço unitário no momento da compra. `artigo.preco_atual` pode mudar depois.\n2. `topico.total_mensagens` guarda quantas linhas de `mensagem` pertencem ao tópico, para acelerar a listagem.',
    prompt: 'Como se classificam estas duas colunas quanto à normalização?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`preco_pago` é desnormalização e `total_mensagens` está normalizada',
          correct: false,
          explanation:
            'Está ao contrário. O preço pago é um facto próprio da compra e o total pode ser calculado.',
        },
        {
          text: '`preco_pago` é um facto histórico e `total_mensagens` é desnormalização',
          correct: true,
          explanation:
            'O preço pago não se obtém do preço atual. O total repete o que `COUNT(*)` daria sobre `mensagem` e tem de ser mantido.',
        },
        {
          text: 'Nenhuma é desnormalização, porque ambas guardam valores atómicos',
          correct: false,
          explanation:
            'Valores atómicos garantem a 1FN. Guardar um valor que se calcula a partir de outra tabela continua a ser redundância.',
        },
        {
          text: 'Ambas são desnormalização e precisam de triggers que as atualizem',
          correct: false,
          explanation:
            'Atualizar `preco_pago` quando o preço do artigo muda apagaria o registo do que foi cobrado.',
        },
      ],
    },
    solution:
      '`preco_pago` é um facto histórico e `total_mensagens` é desnormalização.',
    reasoning:
      'O preço cobrado numa compra passada não é uma cópia do preço atual, porque os dois podem ser diferentes e ambos estar certos. Já `total_mensagens` pode ser recalculado a partir de `mensagem`. Guardá-lo acelera a leitura, mas cada inserção ou remoção tem de o atualizar, e a decisão deve ser justificada pela carga de trabalho.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#desnormalização-é-uma-decisão-de-custo',
  },
];
