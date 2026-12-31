import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoIndices: ExamQuestion[] = [
  {
    id: 'lbaw-treino-indices-01',
    title: 'Colunas sem índice',
    source: 'Pergunta própria · Fácil',
    topic: 'indices',
    definitions:
      'CREATE TABLE curso (\n  id INT PRIMARY KEY,\n  codigo TEXT NOT NULL UNIQUE,\n  numero INT UNIQUE,\n  id_docente INT NOT NULL REFERENCES docente (id)\n);',
    definitionsLanguage: 'sql',
    prompt:
      'Depois de criar esta tabela em PostgreSQL, sem mais comandos, que coluna ainda não tem nenhum índice?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`codigo`',
          correct: false,
          explanation:
            '`UNIQUE` cria um índice B-tree único, usado para detetar repetidos.',
        },
        {
          text: '`id_docente`',
          correct: true,
          explanation:
            '`REFERENCES` cria a verificação, mas não cria índice na coluna que faz a referência.',
        },
        {
          text: '`numero`',
          correct: false,
          explanation:
            'Também tem `UNIQUE`, logo tem um índice próprio, apesar de aceitar NULL.',
        },
        {
          text: '`id`',
          correct: false,
          explanation:
            '`PRIMARY KEY` cria um índice B-tree único automaticamente.',
        },
      ],
    },
    solution: '`id_docente`',
    reasoning:
      'O PostgreSQL cria índices para garantir unicidade, isto é, em PRIMARY KEY e UNIQUE. As chaves estrangeiras ficam sem índice do lado que referencia. Se listas muitas vezes os cursos de um docente numa tabela grande, esse índice é um bom candidato.',
    explanation: '/cadeiras/lbaw/sql-indices/#que-índices-já-existem',
  },
  {
    id: 'lbaw-treino-indices-02',
    title: 'O índice que o planeador ignora',
    source: 'Pergunta própria · Fácil',
    topic: 'indices',
    prompt:
      'Existe um índice B-tree em `encomenda(estado)`. Cerca de 96% das 200 000 encomendas estão `entregue` e 2% estão `pendente`. O planeador usa o índice para `pendente`, mas para `entregue` faz um Seq Scan. Porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O índice ficou desatualizado, e precisa de ser criado de novo',
          correct: false,
          explanation:
            'O PostgreSQL mantém o índice em cada escrita. O uso para `pendente` mostra que funciona.',
        },
        {
          text: 'Quase todas as linhas são iguais, e o índice só guarda a primeira',
          correct: false,
          explanation:
            'Uma B-tree não única tem referências para todas as linhas, mesmo com valores repetidos.',
        },
        {
          text: 'Quase todas as linhas servem, e lê-las pelo índice custa mais',
          correct: true,
          explanation:
            'Ir ao índice e depois à tabela para 96% das linhas é trabalho a mais. Ler a tabela seguida sai mais barato.',
        },
        {
          text: 'O índice foi feito para texto curto, e `entregue` é longo demais',
          correct: false,
          explanation:
            'O tamanho destas palavras não conta. O que muda entre as consultas é a fração de linhas devolvidas.',
        },
      ],
    },
    solution: 'Quase todas as linhas servem, e lê-las pelo índice custa mais.',
    reasoning:
      "O planeador estima quantas linhas cada consulta devolve e compara custos. Um índice é útil quando a condição é seletiva. Se só interessam as pendentes, um índice parcial com `WHERE estado = 'pendente'` seria mais pequeno.",
    explanation:
      '/cadeiras/lbaw/sql-indices/#carga-seletividade-e-organização-física',
  },
  {
    id: 'lbaw-treino-indices-03',
    title: 'Índices numa tabela de registos',
    source: 'Pergunta própria · Fácil',
    topic: 'indices',
    prompt:
      'A tabela `acesso` recebe um milhão de INSERT por dia e é consultada uma vez por mês, num relatório que pode demorar. Alguém propõe quatro índices novos, um por cada coluna usada no relatório. Qual é o efeito principal desta proposta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cada SELECT devolve dados antigos até os índices serem refeitos',
          correct: false,
          explanation:
            'Os índices são atualizados na mesma transação da escrita, por isso não há atraso.',
        },
        {
          text: 'Cada INSERT fica mais rápido, por encontrar logo o sítio da linha',
          correct: false,
          explanation:
            'Um índice ajuda a procurar linhas existentes. Ao inserir, é mais uma estrutura para manter.',
        },
        {
          text: 'Cada SELECT do relatório passa a usar os quatro índices criados',
          correct: false,
          explanation:
            'O planeador escolhe pelo custo e pode não usar nenhum, se o relatório ler grande parte da tabela.',
        },
        {
          text: 'Cada INSERT passa a ter de atualizar também os quatro índices',
          correct: true,
          explanation:
            'O custo paga-se em todas as escritas, um milhão por dia, para acelerar uma consulta mensal que não tem pressa.',
        },
      ],
    },
    solution: 'Cada INSERT passa a ter de atualizar também os quatro índices.',
    reasoning:
      'Um índice troca trabalho na escrita e espaço em disco por leituras mais rápidas. A decisão depende da carga: quantas escritas, quantas leituras e com que urgência. É por isso que o estudo da carga vem antes da escolha dos índices.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#carga-seletividade-e-organização-física',
  },
  {
    id: 'lbaw-treino-indices-04',
    title: 'Procurar com LIKE',
    source: 'Pergunta própria · Fácil',
    topic: 'indices',
    context:
      'A tabela `artigos(id, titulo)` tem 5 000 linhas e um índice B-tree normal sobre `titulo`: `CREATE INDEX artigos_titulo_idx ON artigos (titulo);`.',
    definitions:
      "EXPLAIN SELECT id, titulo\nFROM artigos\nWHERE titulo LIKE '%guitarra%';\n\n-- Plano obtido:\n-- Seq Scan on artigos  (cost=0.00..99.50 rows=1 width=26)\n--   Filter: (titulo ~~ '%guitarra%'::text)",
    definitionsLanguage: 'sql',
    prompt:
      'Por que razão PostgreSQL não usa o índice B-tree `artigos_titulo_idx` para localizar os candidatos desta consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Porque `SELECT` pede também `id`, o que impede qualquer uso do índice em `titulo`.',
          correct: false,
          explanation:
            'Um `Index Scan` pode usar o índice em `titulo` e ir depois buscar `id` à tabela; não precisa de cobrir todas as colunas.',
        },
        {
          text: 'Porque o padrão começa por `%` e o B-tree ordena apenas a partir do início do texto.',
          correct: true,
          explanation:
            'Um B-tree organiza as chaves pelo prefixo inicial, não permitindo saltar diretamente para uma substring em posição arbitrária.',
        },
        {
          text: 'Porque a consulta estima apenas 1 linha e o planeador ignora índices em poucos resultados.',
          correct: false,
          explanation:
            'Pelo contrário, poucas linhas favorecem o uso de índices; o problema aqui é o padrão não poder aproveitar a ordem do B-tree.',
        },
        {
          text: 'Porque o índice B-tree não suporta colunas do tipo `TEXT`, apenas `VARCHAR`.',
          correct: false,
          explanation:
            'Em PostgreSQL, índices B-tree funcionam normalmente sobre colunas `TEXT`.',
        },
      ],
    },
    solution:
      'Porque o padrão começa por `%` e o B-tree ordena apenas a partir do início do texto.',
    reasoning:
      "Um índice B-tree sobre `titulo` ordena as cadeias de texto lexicograficamente a partir do primeiro caráter, tal como um dicionário alfabético. Como `LIKE '%guitarra%'` procura uma substring em qualquer posição dentro da cadeia, o B-tree não consegue delimitar um intervalo contíguo de entradas. Para este tipo de pesquisa recorre-se a pesquisa textual (`tsvector` com GIN) ou a índices de trigramas.",
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-05',
    title: 'Ler um plano simples',
    source: 'Pergunta própria · Fácil',
    topic: 'indices',
    definitions:
      "EXPLAIN SELECT id, total FROM faturas WHERE estado = 'pendente';\n\nSeq Scan on faturas  (cost=0.00..189.00 rows=1000 width=9)\n  Filter: (estado = 'pendente'::text)",
    definitionsLanguage: 'text',
    prompt:
      'Qual das seguintes interpretações deste plano em PostgreSQL é correta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O valor `0.00` indica que a consulta está em cache e não precisará de ler disco.',
          correct: false,
          explanation:
            '`0.00` é o custo estimado de arranque até produzir a primeira linha num `Seq Scan`, nada dizendo sobre cache.',
        },
        {
          text: 'A consulta demorou 189 ms a executar e devolveu exatamente 1000 linhas.',
          correct: false,
          explanation:
            'Sem `ANALYZE`, a consulta não é executada; `cost` está em unidades abstratas do planeador e `rows` é uma estimativa.',
        },
        {
          text: 'Sem execução, `189.00` é o custo estimado pelo planeador e `1000` estima as linhas.',
          correct: true,
          explanation:
            '`EXPLAIN` sem `ANALYZE` produz apenas o plano estimado, onde `cost=a..b` representa custo inicial e total em unidades do modelo de custo.',
        },
        {
          text: 'A consulta foi executada, leu 189 páginas do disco e descartou 1000 linhas no filtro.',
          correct: false,
          explanation:
            '`EXPLAIN` simples não executa a consulta, `189.00` combina custos de páginas e CPU e `rows` estima linhas produzidas, não descartadas.',
        },
      ],
    },
    solution:
      'Sem execução, `189.00` é o custo estimado pelo planeador e `1000` estima as linhas.',
    reasoning:
      '`EXPLAIN` sem `ANALYZE` apenas planeia a consulta com base nas estatísticas da tabela, sem a executar. Em `cost=0.00..189.00`, o primeiro número é o custo estimado de arranque e o segundo é o custo total estimado em unidades do modelo de custo de PostgreSQL, não em milissegundos. O campo `rows=1000` estima quantas linhas o nó produzirá.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
  {
    id: 'lbaw-treino-indices-06',
    title: 'A receita que mudou de ingrediente',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    definitions:
      "CREATE FUNCTION atualizar_pesquisa() RETURNS TRIGGER\nLANGUAGE plpgsql AS $$\nBEGIN\n  NEW.pesquisa := to_tsvector('portuguese',\n    NEW.titulo || ' ' || NEW.corpo);\n  RETURN NEW;\nEND $$;\n\nCREATE TRIGGER receita_pesquisa\nBEFORE INSERT OR UPDATE OF titulo ON receita\nFOR EACH ROW EXECUTE FUNCTION atualizar_pesquisa();\n\nINSERT INTO receita (id, titulo, corpo)\nVALUES (1, 'Jantar de festa', 'bacalhau');\nUPDATE receita SET corpo = 'polvo' WHERE id = 1;",
    definitionsLanguage: 'sql',
    prompt:
      'Depois das duas últimas instruções, uma pesquisa textual na coluna `pesquisa` procura primeiro "bacalhau" e depois "polvo". O que encontra?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encontra a receita tanto com "bacalhau" como com "polvo"',
          correct: false,
          explanation:
            'Os vetores não acumulam versões. Aqui nem houve novo cálculo, por isso "polvo" nunca entrou.',
        },
        {
          text: 'Não encontra a receita com "bacalhau" nem com "polvo"',
          correct: false,
          explanation:
            'Alterar `corpo` não apaga `pesquisa`. A coluna conserva o valor calculado na inserção.',
        },
        {
          text: 'Encontra a receita com "polvo" e não a encontra com "bacalhau"',
          correct: false,
          explanation:
            'Seria assim se o trigger também disparasse com `UPDATE OF corpo`, porque recalcularia o vetor.',
        },
        {
          text: 'Encontra a receita com "bacalhau" e não a encontra com "polvo"',
          correct: true,
          explanation:
            '`UPDATE OF titulo` só dispara quando `titulo` está no `SET`. O `tsvector` ficou com o texto antigo.',
        },
      ],
    },
    solution: 'Encontra a receita com "bacalhau" e não a encontra com "polvo".',
    reasoning:
      'O `tsvector` guardado é uma cópia derivada do título e do corpo. Todas as colunas que entram no cálculo têm de estar na lista do trigger, senão a pesquisa fica desatualizada sem dar erro. Aqui corrige-se com `BEFORE INSERT OR UPDATE OF titulo, corpo`. O índice GIN não resolve o problema, porque apenas indexa o valor que está na coluna.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-07',
    title: 'Login sem distinguir maiúsculas',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    prompt:
      "A coluna `email` tem um índice B-tree criado por `UNIQUE`. O login procura com `WHERE lower(email) = 'ana@exemplo.pt'` e, com 100 000 contas, o PostgreSQL faz um Seq Scan. Qual é a causa?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O índice só compensa quando a consulta devolve muitas linhas',
          correct: false,
          explanation:
            'É ao contrário: um índice compensa mais quando se procuram poucas linhas.',
        },
        {
          text: 'O índice guarda `email` e a consulta procura por `lower(email)`',
          correct: true,
          explanation:
            'São valores diferentes para o PostgreSQL. Falta um índice na expressão: `CREATE INDEX ON utilizador (lower(email))`.',
        },
        {
          text: 'O índice de `UNIQUE` serve para validar e não para consultar',
          correct: false,
          explanation:
            'É uma B-tree normal. Com `WHERE email = ...` o planeador usa-a.',
        },
        {
          text: 'O índice B-tree não aceita comparações por igualdade em texto',
          correct: false,
          explanation:
            'B-tree suporta igualdade, intervalos e ordem, também em colunas de texto.',
        },
      ],
    },
    solution: 'O índice guarda `email` e a consulta procura por `lower(email)`',
    reasoning:
      'Um índice só responde à expressão com que foi criado. Aplicar uma função à coluna no WHERE muda o que se procura. Um índice único em `lower(email)` também impediria duas contas que só diferem nas maiúsculas.',
    explanation: '/cadeiras/lbaw/sql-indices/#que-índices-já-existem',
  },
  {
    id: 'lbaw-treino-indices-08',
    title: 'Pesquisar concertos',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    prompt:
      "Um concerto tem a descrição `Concerto de guitarra e piano para principiantes`. A pesquisa usa `to_tsvector('portuguese', descricao) @@ plainto_tsquery('portuguese', $1)`. Que texto pesquisado **não** encontra este concerto?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`piano guitarra`',
          correct: false,
          explanation:
            'As duas palavras existem na descrição, e a ordem não conta em `plainto_tsquery`.',
        },
        {
          text: '`o piano`',
          correct: false,
          explanation:
            '`o` é uma stop word e é retirada da pesquisa. Fica só `piano`.',
        },
        {
          text: '`violino guitarra`',
          correct: true,
          explanation:
            '`plainto_tsquery` liga as palavras com E lógico. Falta `violino`, por isso o concerto não é devolvido.',
        },
        {
          text: '`guitarras`',
          correct: false,
          explanation:
            'A configuração portuguesa reduz `guitarras` e `guitarra` ao mesmo lexema.',
        },
      ],
    },
    solution: '`violino guitarra`',
    reasoning:
      'A pesquisa textual compara lexemas, não letras. Plurais e stop words são tratados pela configuração da língua. Com `plainto_tsquery` todas as palavras que sobram têm de existir no documento.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-09',
    title: 'Título com peso A',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      '| id | título | resumo |\n|---|---|---|\n| 1 | Violino | Curso breve de piano |\n| 2 | Piano | Curso breve de violino |\n| 3 | Guitarra | Curso breve de canto |',
    prompt:
      'O `tsvector` de cada curso junta o título com peso A e o resumo com peso D. A pesquisa filtra com `@@` por `piano`, na configuração portuguesa, e ordena por `ts_rank` decrescente com os pesos por omissão. Que cursos aparecem, e por que ordem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2, 1, 3',
          correct: false,
          explanation:
            'O curso 3 não contém `piano`, e o filtro com `@@` retira-o antes da ordenação.',
        },
        {
          text: '2, 1',
          correct: true,
          explanation:
            'Ambos contêm `piano`. No curso 2 está no título, com peso A, por isso tem uma pontuação maior.',
        },
        {
          text: '2',
          correct: false,
          explanation:
            'Os pesos não excluem documentos. O curso 1 também contém a palavra, no resumo.',
        },
        {
          text: '1, 2',
          correct: false,
          explanation:
            'Inverte os pesos: A é o mais importante e D o menos importante.',
        },
      ],
    },
    solution: '2, 1.',
    reasoning:
      'São dois passos: `@@` decide quem entra e `ts_rank` decide a ordem. `setweight` só mexe no segundo. Por omissão, os pesos de D a A valem 0.1, 0.2, 0.4 e 1.0.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-10',
    title: 'Reordenar a tabela de mensagens',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    prompt:
      'A tabela `mensagem` tem um índice B-tree em `id_conversa`. Uma pessoa do grupo corre `CLUSTER mensagem USING mensagem_conversa_idx` uma vez, em PostgreSQL. O que acontece às mensagens inseridas nas semanas seguintes?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'São recusadas até alguém retirar a ordenação da tabela',
          correct: false,
          explanation:
            'A tabela só fica bloqueada enquanto o comando corre. Depois aceita escritas normalmente.',
        },
        {
          text: 'Ficam fora do índice até alguém correr `CLUSTER` outra vez',
          correct: false,
          explanation:
            'O índice é atualizado em cada INSERT. Só a ordem física da tabela se vai perdendo.',
        },
        {
          text: 'Vão para junto da sua conversa, porque a tabela ficou agrupada',
          correct: false,
          explanation:
            'É o que fazem os índices clustered de outros sistemas, como o SQL Server. No PostgreSQL a ordem não é mantida.',
        },
        {
          text: 'Vão para onde houver espaço, sem respeitar a ordem do índice',
          correct: true,
          explanation:
            '`CLUSTER` reorganiza a tabela uma só vez. As inserções seguintes não mantêm essa ordem física.',
        },
      ],
    },
    solution: 'Vão para onde houver espaço, sem respeitar a ordem do índice.',
    reasoning:
      'O ganho do clustering está em ler juntas linhas que ficam perto no disco, como as mensagens de uma conversa. Em PostgreSQL esse ganho perde-se com as escritas. Por isso o A6 pede que se justifique se compensa e se é preciso repetir a operação.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#carga-seletividade-e-organização-física',
  },
  {
    id: 'lbaw-treino-indices-11',
    title: 'Da carga ao primeiro índice',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      '| Consulta | Linhas na tabela | Execuções por dia |\n|---|---|---|\n| Listar categorias por nome | 20 | 100 000 |\n| Mensagens de uma sala | 10 milhões | 80 000 |\n| Utilizador por email | 50 000 | 50 000 |\n| Mensagens com uma palavra no texto | 10 milhões | 200 |',
    prompt:
      'Só existem os índices das chaves primárias, em `id`, e o de `UNIQUE` em `utilizador.email`. Com esta carga prevista, que índice B-tree deve o grupo propor primeiro?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Em `mensagem(id_sala)`',
          correct: true,
          explanation:
            'É uma tabela grande, a consulta é frequente e seletiva, e hoje obriga a ler a tabela toda.',
        },
        {
          text: 'Em `categoria(nome)`',
          correct: false,
          explanation:
            'É a consulta mais frequente, mas ordenar 20 linhas é quase imediato com ou sem índice.',
        },
        {
          text: 'Em `mensagem(texto)`',
          correct: false,
          explanation:
            'É a pesquisa mais rara, e uma B-tree no texto não ajuda a procurar uma palavra no meio dele.',
        },
        {
          text: 'Em `utilizador(email)`',
          correct: false,
          explanation:
            'A consulta é frequente, mas `UNIQUE` já criou este índice.',
        },
      ],
    },
    solution: 'Em `mensagem(id_sala)`',
    reasoning:
      'A frequência sozinha não decide. Contam também o tamanho da tabela, a seletividade da condição e os índices que já existem. O melhor candidato é a consulta que junta muitas execuções a muito trabalho evitável.',
    explanation: '/cadeiras/lbaw/sql-indices/#da-carga-ao-plano-comentado',
  },
  {
    id: 'lbaw-treino-indices-12',
    title: 'Medir antes de otimizar',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      'Antes de otimizar uma tarefa de limpeza em PostgreSQL, um programador liga-se à base de dados de produção em modo autocommit (sem transação explícita) e corre a instrução abaixo para medir o tempo real de execução:',
    definitions:
      "EXPLAIN ANALYZE\nDELETE FROM sessoes\nWHERE expira_em < TIMESTAMP '2026-01-01';",
    definitionsLanguage: 'sql',
    prompt:
      'O que acontece às linhas da tabela `sessoes` que satisfazem a condição?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Permanecem intactas porque `EXPLAIN ANALYZE` simula a eliminação em memória.',
          correct: false,
          explanation:
            '`EXPLAIN ANALYZE` executa realmente a instrução; só `EXPLAIN` sem `ANALYZE` evita a execução.',
        },
        {
          text: 'Permanecem intactas porque PostgreSQL recusa `EXPLAIN ANALYZE` em instruções `DELETE` e `UPDATE`.',
          correct: false,
          explanation:
            'PostgreSQL aceita `EXPLAIN ANALYZE` em instruções DML (`INSERT`, `UPDATE`, `DELETE`) e executa-as na íntegra.',
        },
        {
          text: 'São marcadas para eliminação mas revertidas automaticamente no fim do comando `EXPLAIN ANALYZE`.',
          correct: false,
          explanation:
            '`EXPLAIN ANALYZE` não faz `ROLLBACK` automático; reverter exige abrir explicitamente uma transação e terminar com `ROLLBACK`.',
        },
        {
          text: 'São eliminadas e confirmadas na tabela, pois `EXPLAIN ANALYZE` executa o comando.',
          correct: true,
          explanation:
            'Em modo autocommit, `EXPLAIN ANALYZE DELETE ...` executa o `DELETE` e faz commit; para testar sem persistir deve usar-se `BEGIN; ... ROLLBACK;` numa base de testes.',
        },
      ],
    },
    solution:
      'São eliminadas e confirmadas na tabela, pois `EXPLAIN ANALYZE` executa o comando.',
    reasoning:
      'Ao contrário de `EXPLAIN` simples, `EXPLAIN ANALYZE` executa de facto a instrução SQL para recolher tempos e contagens reais. Num comando `DELETE` ou `UPDATE` fora de uma transação revertida, as alterações ficam gravadas na base de dados. Quando se precisa de medir uma escrita de forma segura, deve usar-se uma base de testes e envolver o comando em `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
  {
    id: 'lbaw-treino-indices-13',
    title: 'Pesquisar anúncios',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      'Considere a tabela `anuncios(id, titulo, descricao)` em PostgreSQL:\n\n| id | titulo                | descricao            |\n| -- | --------------------- | -------------------- |\n| 1  | Bicicleta urbana      | Quadro em alumínio   |\n| 2  | Bicicleta de estrada  | NULL                 |\n| 3  | Capacete desportivo   | Ideal para bicicleta |',
    definitions:
      "SELECT id\nFROM anuncios\nWHERE to_tsvector('portuguese', titulo || ' ' || descricao)\n      @@ plainto_tsquery('portuguese', 'bicicleta')\nORDER BY id;",
    definitionsLanguage: 'sql',
    prompt: 'Que identificadores devolve esta consulta em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 e 3.',
          correct: true,
          explanation:
            "Na linha 2, `'Bicicleta de estrada' || ' ' || NULL` devolve `NULL`, anulando o `tsvector` inteiro mesmo com a palavra no título.",
        },
        {
          text: 'Apenas 1.',
          correct: false,
          explanation:
            'A linha 3 também tem `descricao` não nula com a palavra `bicicleta`, pelo que corresponde ao `tsquery`.',
        },
        {
          text: '1, 2 e 3.',
          correct: false,
          explanation:
            'Ignora que concatenar texto com `NULL` através de `||` produz `NULL` na linha 2.',
        },
        {
          text: '1 e 2.',
          correct: false,
          explanation:
            'Esquece que o `||` com `NULL` elimina a linha 2 e que a linha 3 inclui `bicicleta` na descrição.',
        },
      ],
    },
    solution: '1 e 3.',
    reasoning:
      "Em SQL, o operador de concatenação `||` devolve `NULL` sempre que qualquer operando é `NULL`. Na linha 2, a descrição ausente anula toda a expressão passada a `to_tsvector`, fazendo o registo desaparecer dos resultados apesar de conter `'Bicicleta'` no título. Usar `COALESCE(descricao, '')` ou `concat_ws(' ', titulo, descricao)` impede esta perda silenciosa de resultados.",
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-14',
    title: 'Dois índices no mesmo plano',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      'A tabela `bilhetes(id, evento_id, zona, preco)` tem 40 000 linhas e dois índices B-tree separados: um em `evento_id` e outro em `zona`.',
    definitions:
      "EXPLAIN ANALYZE SELECT id, preco FROM bilhetes\nWHERE evento_id = 7 AND zona = 'VIP';\n\nBitmap Heap Scan on bilhetes  (cost=36.37..166.57 rows=53 width=8)\n                              (actual time=0.196..0.238 rows=52.00 loops=1)\n  Recheck Cond: ((evento_id = 7) AND (zona = 'VIP'::text))\n  Heap Blocks: exact=52\n  ->  BitmapAnd  (cost=36.37..36.37 rows=53 width=0)\n                 (actual time=0.185..0.186 rows=0.00 loops=1)\n        ->  Bitmap Index Scan on bilhetes_evento_idx (actual rows=1000.00 loops=1)\n              Index Cond: (evento_id = 7)\n        ->  Bitmap Index Scan on bilhetes_zona_idx   (actual rows=2105.00 loops=1)\n              Index Cond: (zona = 'VIP'::text)",
    definitionsLanguage: 'text',
    prompt: 'Qual é a função do nó `BitmapAnd` neste plano?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Une os dois bitmaps e deixa as linhas que cumprem pelo menos uma condição',
          correct: false,
          explanation:
            'Isso é o `BitmapOr`, usado quando as condições estão ligadas por `OR`.',
        },
        {
          text: 'Cruza os dois bitmaps e deixa as linhas que cumprem as duas condições',
          correct: true,
          explanation:
            'Cada índice dá um bitmap com a localização das suas linhas. A interseção reduz 1000 e 2105 candidatas a 52.',
        },
        {
          text: 'Lê na tabela as linhas de um bitmap e procura cada uma no outro índice',
          correct: false,
          explanation:
            'A tabela só é lida depois, no `Bitmap Heap Scan`. Até aí trabalha-se apenas com os dois índices.',
        },
        {
          text: 'Ordena os dois bitmaps e remove as linhas repetidas antes da leitura',
          correct: false,
          explanation:
            'Não há ordenação nem união de linhas. Uma linha fica apenas quando aparece nos dois bitmaps.',
        },
      ],
    },
    solution:
      'Cruza os dois bitmaps e deixa as linhas que cumprem as duas condições.',
    reasoning:
      'O PostgreSQL pode combinar dois índices separados na mesma consulta. Cada `Bitmap Index Scan` marca onde estão as linhas de uma condição, `BitmapAnd` cruza as marcas e o `Bitmap Heap Scan` lê as páginas por ordem física. O `rows=0` do `BitmapAnd` não significa que nada foi encontrado: esse nó devolve um bitmap e não conta linhas. Um índice em `(evento_id, zona)` evitaria ler as entradas que depois se descartam.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
  {
    id: 'lbaw-treino-indices-15',
    title: 'GIN ou GiST',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      'Numa wiki em PostgreSQL, a tabela `artigo` tem 2 milhões de artigos, raramente editados, e recebe milhares de pesquisas por minuto na coluna `documento`, do tipo `tsvector`.',
    prompt:
      'O grupo hesita entre um índice GIN e um GiST em `documento`. Que diferença pesa mais na decisão?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O GIN pesquisa mais depressa, mas tem atualizações mais pesadas',
          correct: true,
          explanation:
            'O GIN liga cada lexema às linhas onde aparece. A pesquisa é direta, mas gravar um texto mexe em muitas entradas.',
        },
        {
          text: 'O GiST devolve as linhas já ordenadas por `ts_rank`, e o GIN não',
          correct: false,
          explanation:
            'Nenhum dos dois ordena por relevância. É preciso `ORDER BY ts_rank(...)`.',
        },
        {
          text: 'O GIN só aceita uma palavra por pesquisa, e o GiST aceita várias',
          correct: false,
          explanation:
            'Os dois aceitam várias palavras. O GIN cruza as listas de linhas de cada lexema.',
        },
        {
          text: 'O GiST pesquisa mais depressa, mas não aceita o operador `@@`',
          correct: false,
          explanation:
            'Os dois aceitam `@@` com `tsvector`, e em pesquisa textual o GIN costuma ser o mais rápido.',
        },
      ],
    },
    solution:
      'O GIN pesquisa mais depressa, mas tem atualizações mais pesadas.',
    reasoning:
      'O GIN é um índice invertido: guarda, para cada lexema, as linhas onde aparece. O GiST guarda uma assinatura de cada documento, que pode dar falsos positivos e obrigar a confirmar linhas na tabela. Com muitas pesquisas e poucas edições, compensa o GIN, que é também o tipo recomendado pela documentação do PostgreSQL para pesquisa textual.',
    explanation: '/cadeiras/lbaw/sql-indices/#hash-b-tree-e-índice-invertido',
  },
  {
    id: 'lbaw-treino-indices-16',
    title: 'Guardar um total calculado',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    context:
      'Numa loja, a listagem de encomendas soma as linhas de cada encomenda para mostrar o total. É pedida 30 000 vezes por hora, e as linhas são alteradas 100 vezes por hora. O grupo pensa guardar `total_calculado` em `encomendas`, atualizado por um trigger em `linhas_encomenda`.',
    prompt: 'Com esta carga, compensa guardar o total?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Não compensa: cada leitura da listagem passa a disparar também o trigger',
          correct: false,
          explanation:
            'O trigger só dispara nas alterações de `linhas_encomenda`. Uma leitura não o ativa.',
        },
        {
          text: 'Não compensa: a listagem continua a ter de somar as linhas para mostrar o total',
          correct: false,
          explanation:
            'A listagem lê o valor guardado em `encomendas`, sem ir às linhas.',
        },
        {
          text: 'Compensa: o trigger mantém o total certo sem custo para as escritas',
          correct: false,
          explanation:
            'Mantém o total, mas esse trabalho faz parte de cada escrita e torna-a mais lenta.',
        },
        {
          text: 'Compensa: poupa somas na listagem, em troca de escritas um pouco mais pesadas',
          correct: true,
          explanation:
            'Há 300 leituras por cada alteração, por isso o que se poupa a somar é muito mais do que o trabalho extra do trigger.',
        },
      ],
    },
    solution:
      'Compensa: poupa somas na listagem, em troca de escritas um pouco mais pesadas.',
    reasoning:
      'Guardar um valor que se pode calcular é redundância. Poupa trabalho nas leituras, mas cada escrita passa a atualizar também a cópia, que tem de ficar coerente em `INSERT`, `UPDATE` e `DELETE`. Compensa quando as leituras são muito mais frequentes do que as escritas, como aqui.',
    explanation:
      '/cadeiras/lbaw/normalizacao/#desnormalização-é-uma-decisão-de-custo',
  },
  {
    id: 'lbaw-treino-indices-17',
    title: 'O total de artigos de um autor',
    source: 'Pergunta própria · Média',
    topic: 'indices',
    definitions:
      'CREATE MATERIALIZED VIEW total_por_autor AS\nSELECT id_autor, count(*) AS total\nFROM artigo\nGROUP BY id_autor;\n\nINSERT INTO artigo (id, id_autor) VALUES (51, 7);\n\nSELECT total FROM total_por_autor WHERE id_autor = 7;',
    definitionsLanguage: 'sql',
    prompt:
      'Antes do `INSERT`, o autor 7 tinha 4 artigos. Que valor devolve a última consulta, em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '5, porque o `INSERT` atualiza as vistas da tabela',
          correct: false,
          explanation:
            'O PostgreSQL não faz essa atualização sozinho. Seria preciso um trigger ou uma tarefa a correr o `REFRESH`.',
        },
        {
          text: '5, porque a vista repete a consulta em cada leitura',
          correct: false,
          explanation:
            'É o que faz uma vista normal, criada com `CREATE VIEW`. Esta guardou o resultado.',
        },
        {
          text: '4, porque o `INSERT` só conta depois de um `COMMIT`',
          correct: false,
          explanation:
            'Sem `BEGIN`, cada comando é confirmado logo. E a própria ligação veria sempre as suas alterações.',
        },
        {
          text: '4, porque a vista só muda com um `REFRESH`',
          correct: true,
          explanation:
            'A vista materializada guarda o resultado da consulta. Só `REFRESH MATERIALIZED VIEW` a volta a calcular.',
        },
      ],
    },
    solution: '4, porque a vista só muda com um `REFRESH`',
    reasoning:
      'Uma vista materializada troca atualidade por velocidade: ler é rápido, mas os dados são os do último `REFRESH`. Serve para relatórios que podem ter algum atraso. Se o total tiver de estar sempre certo, usa uma vista normal, a consulta direta ou um valor mantido por trigger.',
  },
  {
    id: 'lbaw-treino-indices-18',
    title: 'Estimativa muito ao lado',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    definitions:
      "Nested Loop  (rows=3) (actual rows=48000 loops=1)\n  ->  Index Scan using movimento_estado_idx on movimento\n        (rows=3) (actual rows=48000 loops=1)\n        Index Cond: (estado = 'novo')\n  ->  Index Scan using conta_pkey on conta\n        (rows=1) (actual rows=1 loops=48000)",
    definitionsLanguage: 'text',
    prompt:
      'Uma consulta ficou lenta logo depois de uma importação em massa. Este é um excerto do `EXPLAIN (ANALYZE)`. Qual é o primeiro passo mais adequado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Criar um segundo índice igual em `movimento (estado)`',
          correct: false,
          explanation:
            'O índice já está a ser usado. O problema é a estimativa que decide o plano.',
        },
        {
          text: 'Correr `REINDEX` para corrigir as linhas estimadas',
          correct: false,
          explanation:
            '`REINDEX` reconstrói índices, mas não recolhe as estatísticas de distribuição das colunas.',
        },
        {
          text: 'Correr `ANALYZE` em `movimento` e voltar a ver o plano',
          correct: true,
          explanation:
            'O planeador espera 3 linhas e recebe 48 000. Estatísticas desatualizadas levam-no a escolher o nested loop. `ANALYZE` atualiza-as.',
        },
        {
          text: 'Trocar o índice B-tree de `estado` por um índice hash',
          correct: false,
          explanation:
            'Muda a forma de procurar, mas o planeador continuaria a estimar mal o número de linhas.',
        },
      ],
    },
    solution: 'Correr `ANALYZE` em `movimento` e voltar a ver o plano.',
    reasoning:
      'Ao ler um plano, compara as linhas estimadas com as reais. Uma diferença de várias ordens de grandeza aponta para estatísticas, sobretudo após cargas grandes.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
  {
    id: 'lbaw-treino-indices-19',
    title: 'Um índice só para reservas ativas',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    definitions:
      "CREATE INDEX reserva_prazo_idx\nON reserva (prazo)\nWHERE estado = 'ativa';",
    definitionsLanguage: 'sql',
    prompt:
      'Uma tarefa procura reservas ativas com o prazo vencido. Só 1% das reservas estão ativas e criou-se o índice acima. A coluna `estado` é `TEXT NOT NULL`, sem outras restrições. Em PostgreSQL, que consulta pode usar este índice?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "`SELECT id FROM reserva WHERE estado = 'ativa' AND prazo <= now()`",
          correct: true,
          explanation:
            'A condição da consulta implica a do índice, por isso todas as linhas procuradas estão lá, ordenadas por prazo.',
        },
        {
          text: '`SELECT id FROM reserva WHERE prazo <= now() ORDER BY prazo`',
          correct: false,
          explanation:
            'Pede reservas em qualquer estado. O índice só tem as ativas e faltariam linhas no resultado.',
        },
        {
          text: "`SELECT id FROM reserva WHERE estado <> 'terminada' AND prazo <= now()`",
          correct: false,
          explanation:
            'Pode haver outros estados, como `suspensa`. O PostgreSQL não consegue provar que só restam reservas ativas.',
        },
        {
          text: "`SELECT id FROM reserva WHERE estado IN ('ativa', 'suspensa') AND prazo <= now()`",
          correct: false,
          explanation:
            'As suspensas não estão no índice. Usá-lo devolveria só uma parte das reservas pedidas.',
        },
      ],
    },
    solution:
      "`SELECT id FROM reserva WHERE estado = 'ativa' AND prazo <= now()`",
    reasoning:
      'Um índice parcial guarda apenas as linhas que cumprem o seu `WHERE`. O PostgreSQL só o usa quando consegue concluir, pela consulta, que todas as linhas pedidas cumprem essa condição. Em troca, o índice é pequeno e as reservas terminadas não ocupam espaço nele. A condição deve por isso copiar o filtro fixo da consulta que se quer acelerar.',
    explanation: '/cadeiras/lbaw/sql-indices/#que-índices-já-existem',
  },
  {
    id: 'lbaw-treino-indices-20',
    title: 'A palavra está lá, mas a pesquisa falha',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    definitions:
      "SELECT id\nFROM anuncio\nWHERE to_tsvector('portuguese', titulo)\n      @@ to_tsquery('simple', 'guitarras');",
    definitionsLanguage: 'sql',
    prompt:
      'O anúncio tem o título "Guitarras elétricas usadas", mas esta consulta em PostgreSQL não o devolve. Porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O operador `@@` exige que a interrogação contenha todas as palavras do título',
          correct: false,
          explanation:
            'É o documento que tem de satisfazer a interrogação. Um só termo pedido chega para haver correspondência.',
        },
        {
          text: 'O vetor guarda `Guitarras` com maiúscula e a interrogação usa minúsculas',
          correct: false,
          explanation:
            'As duas configurações passam o texto a minúsculas. A diferença entre maiúsculas não impede a correspondência.',
        },
        {
          text: 'O operador `@@` precisa de um índice GIN para comparar os dois valores',
          correct: false,
          explanation:
            'O índice só acelera a procura. Sem ele, o PostgreSQL avalia a mesma condição linha a linha.',
        },
        {
          text: 'O vetor guarda o radical `guitarr` e a interrogação procura `guitarras`',
          correct: true,
          explanation:
            'A configuração `portuguese` reduz a palavra ao radical e `simple` não. Os dois lados têm de usar a mesma.',
        },
      ],
    },
    solution:
      'O vetor guarda o radical `guitarr` e a interrogação procura `guitarras`',
    reasoning:
      "`to_tsvector('portuguese', ...)` transforma o título em `'elétr' 'guitarr' 'usad'`. Já `to_tsquery('simple', 'guitarras')` fica com a palavra inteira, que não existe no vetor. Usa a mesma configuração ao guardar e ao pesquisar. Com `portuguese` nos dois lados, \"guitarra\" e \"guitarras\" encontram o mesmo anúncio.",
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-21',
    title: 'As 20 notificações mais recentes',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    definitions:
      'SELECT id, texto FROM notificacao\nWHERE id_utilizador = 42 ORDER BY criada DESC LIMIT 20;\n\nLimit (actual rows=20 loops=1)\n  ->  Sort (actual rows=20 loops=1)\n        Sort Key: criada DESC\n        Sort Method: top-N heapsort  Memory: 29kB\n        ->  Bitmap Heap Scan on notificacao (actual rows=991 loops=1)\n              Recheck Cond: (id_utilizador = 42)\n              ->  Bitmap Index Scan on notificacao_utilizador_idx (actual rows=991 loops=1)\n                    Index Cond: (id_utilizador = 42)',
    definitionsLanguage: 'text',
    prompt:
      'A consulta pede as 20 notificações mais recentes do utilizador 42 e deu este plano no PostgreSQL. Que índice B-tree permite ler só entradas desse utilizador, já pela ordem pedida, e parar ao fim de 20?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`(criada, id_utilizador)`',
          correct: false,
          explanation:
            'Está ordenado primeiro por data, por isso as entradas do utilizador 42 ficam misturadas com as dos outros.',
        },
        {
          text: '`(criada)`',
          correct: false,
          explanation:
            'Dá a ordem, mas obriga a ler notificações de outros utilizadores e a descartá-las.',
        },
        {
          text: '`(id_utilizador, criada)`',
          correct: true,
          explanation:
            'As entradas do utilizador 42 ficam juntas e ordenadas por data. O índice é percorrido de trás para a frente até ter 20.',
        },
        {
          text: '`(id_utilizador, id)`',
          correct: false,
          explanation:
            'Junta as entradas do utilizador, mas ordenadas por `id`. A ordenação por data continua a ser precisa.',
        },
      ],
    },
    solution: '`(id_utilizador, criada)`',
    reasoning:
      'O plano atual lê 991 linhas e ordena-as para devolver 20. Num índice composto, põe primeiro a coluna comparada por igualdade e depois a da ordenação. Uma B-tree pode ser lida nos dois sentidos, por isso não é obrigatório declarar DESC.',
    explanation: '/cadeiras/lbaw/sql-indices/#igualdade-intervalo-e-ordem',
  },
  {
    id: 'lbaw-treino-indices-22',
    title: 'Pesquisar pelo nome do autor',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    prompt:
      'A coluna `livro.pesquisa` é um `tsvector` com o título do livro e o nome do autor, que está na tabela `autor`. É preenchida por um trigger `BEFORE INSERT OR UPDATE ON livro`. Um autor muda de nome e os livros dele não aparecem quando se pesquisa pelo nome novo. O que falta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um peso maior para o nome do autor em `pesquisa`, com `setweight`',
          correct: false,
          explanation:
            'O peso muda a ordem dos resultados. O lexema do nome novo continuava a faltar.',
        },
        {
          text: 'Um trigger em `autor` que atualize a coluna `pesquisa` dos seus livros',
          correct: true,
          explanation:
            'Mudar `autor` não é um evento em `livro`. É preciso reagir na tabela onde o dado de origem mudou.',
        },
        {
          text: 'Um `REINDEX` ao índice GIN de `pesquisa`, para incluir o nome novo',
          correct: false,
          explanation:
            'O índice reflete a coluna, e a coluna ainda tem o nome antigo. Reconstruí-lo não muda os dados.',
        },
        {
          text: 'Um trigger em `livro` do tipo AFTER, para já ver o nome novo do autor',
          correct: false,
          explanation:
            'O trigger continuava a não disparar, porque nenhuma linha de `livro` foi alterada.',
        },
      ],
    },
    solution:
      'Um trigger em `autor` que atualize a coluna `pesquisa` dos seus livros.',
    reasoning:
      'Um `tsvector` guardado é informação derivada, ou seja, redundância. Cada tabela que contribui para ele precisa de um mecanismo que o atualize. A pergunta a fazer é sempre: que alterações tornam este valor falso?',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-indices-23',
    title: 'Tempo e linhas num Nested Loop',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    context:
      'O plano seguinte foi obtido com `EXPLAIN ANALYZE` em PostgreSQL ao juntar `escolas` com `turmas`:',
    definitions:
      "Nested Loop  (cost=0.28..309.36 rows=200 width=14)\n             (actual time=0.018..0.277 rows=200.00 loops=1)\n  ->  Seq Scan on escolas e  (cost=0.00..34.00 rows=50 width=4)\n                             (actual time=0.006..0.119 rows=50.00 loops=1)\n        Filter: (regiao = 'Norte'::text)\n        Rows Removed by Filter: 1950\n  ->  Index Scan using turmas_escola_idx on turmas t\n        (cost=0.28..5.47 rows=4 width=14)\n        (actual time=0.001..0.002 rows=4.00 loops=50)\n        Index Cond: (escola_id = e.id)",
    definitionsLanguage: 'text',
    prompt:
      'Quantas linhas produziu no total o nó `Index Scan` em `turmas` durante toda a execução da consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '4 linhas no total, reutilizadas em cache ao longo das 50 iterações.',
          correct: false,
          explanation:
            'Em `EXPLAIN ANALYZE`, `rows` de um nó com `loops > 1` é a média por iteração, não o total acumulado.',
        },
        {
          text: '1950 linhas no total, correspondentes às linhas lidas antes de aplicar o filtro.',
          correct: false,
          explanation:
            '`Rows Removed by Filter: 1950` pertence ao `Seq Scan` em `escolas`, não ao `Index Scan` em `turmas`.',
        },
        {
          text: '200 linhas no total, porque `rows=4.00` é a média por cada uma das 50 execuções.',
          correct: true,
          explanation:
            'Num nó executado várias vezes, `actual rows` e `actual time` são médias por iteração; `4 × 50 = 200` linhas produzidas.',
        },
        {
          text: '50 linhas no total, uma por cada escola encontrada no `Seq Scan`.',
          correct: false,
          explanation:
            'Confunde o número de execuções do ramo interior (`loops=50`) com o total de turmas devolvidas.',
        },
      ],
    },
    solution:
      '200 linhas no total, porque `rows=4.00` é a média por cada uma das 50 execuções.',
    reasoning:
      'Em PostgreSQL, quando um nó de `EXPLAIN ANALYZE` tem `loops > 1`, os valores `actual time` e `actual rows` apresentados são médias por execução do nó, não totais. Como o `Seq Scan` exterior devolveu 50 escolas, o `Index Scan` interior executou 50 vezes (`loops=50`) produzindo em média 4 linhas por execução, o que perfaz `4 × 50 = 200` linhas, coincidindo com o `rows=200.00` do nó pai `Nested Loop`.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
  {
    id: 'lbaw-treino-indices-24',
    title: 'Heap Fetches num plano',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    context:
      'A tabela `compras(id, cliente_id, total, morada)` tem 30 000 linhas, o índice `CREATE INDEX compras_cliente_total_idx ON compras (cliente_id, total);` e acabou de passar por `VACUUM ANALYZE`.',
    definitions:
      'EXPLAIN ANALYZE SELECT cliente_id, total FROM compras WHERE cliente_id = 15;\n\nIndex Only Scan using compras_cliente_total_idx on compras\n  (cost=0.29..4.81 rows=30 width=9)\n  (actual time=0.059..0.070 rows=30.00 loops=1)\n  Index Cond: (cliente_id = 15)\n  Heap Fetches: 0',
    definitionsLanguage: 'text',
    prompt: 'O que explica `Heap Fetches: 0` neste plano?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O índice tem as colunas pedidas e as páginas estão marcadas como visíveis',
          correct: true,
          explanation:
            'O índice responde sozinho, e o mapa de visibilidade, atualizado pelo `VACUUM`, dispensa confirmar cada linha na tabela.',
        },
        {
          text: 'As 30 linhas já estavam em memória, por causa de uma consulta anterior',
          correct: false,
          explanation:
            '`Heap Fetches` conta visitas à tabela, venham as páginas da memória ou do disco.',
        },
        {
          text: 'O índice guarda uma cópia completa de cada linha da tabela `compras`',
          correct: false,
          explanation:
            'O índice só guarda `cliente_id` e `total`. Se a consulta pedisse `morada`, teria de ir à tabela.',
        },
        {
          text: 'O `VACUUM` pôs as linhas da tabela pela mesma ordem do índice',
          correct: false,
          explanation:
            'Quem reordena a tabela é `CLUSTER`. O `VACUUM` limpa versões antigas e atualiza o mapa de visibilidade.',
        },
      ],
    },
    solution:
      'O índice tem as colunas pedidas e as páginas estão marcadas como visíveis.',
    reasoning:
      'Um `Index Only Scan` exige que o índice tenha todas as colunas pedidas. O índice não sabe se cada linha é visível para a transação, por isso o PostgreSQL consulta o mapa de visibilidade. Só vai à tabela (heap) nas páginas que não estão marcadas como totalmente visíveis. Depois de muitas escritas e antes do próximo `VACUUM`, este número sobe.',
    explanation: '/cadeiras/lbaw/sql-indices/#igualdade-intervalo-e-ordem',
  },
  {
    id: 'lbaw-treino-indices-25',
    title: 'Moradas por distrito e código postal',
    source: 'Pergunta própria · Difícil',
    topic: 'indices',
    context:
      'A tabela `moradas(id, distrito, codigo_postal)` tem 20 000 linhas, 20 distritos e 20 códigos postais, com 1000 linhas cada. Cada código postal pertence a um só distrito: `D1` tem sempre `CP1`. Acabou de correr `ANALYZE moradas`.',
    definitions:
      "EXPLAIN ANALYZE SELECT id FROM moradas\nWHERE distrito = 'D1' AND codigo_postal = 'CP1';\n\nSeq Scan on moradas  (cost=0.00..409.00 rows=50 width=4)\n                     (actual time=0.011..1.686 rows=1000.00 loops=1)\n  Filter: ((distrito = 'D1'::text) AND (codigo_postal = 'CP1'::text))\n  Rows Removed by Filter: 19000",
    definitionsLanguage: 'text',
    prompt:
      'Porque é que o planeador estimou 50 linhas, se a consulta devolve 1000?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Falta um índice composto, e sem ele não conhece o tamanho da tabela',
          correct: false,
          explanation:
            'O tamanho da tabela é conhecido (20 000 linhas), e criar esse índice não corrigia a estimativa.',
        },
        {
          text: 'Trata as duas condições como independentes e multiplica as frações',
          correct: true,
          explanation:
            'Faz 1/20 × 1/20 × 20 000 = 50. Mas quem tem `D1` tem sempre `CP1`, e a segunda condição não retira nenhuma linha.',
        },
        {
          text: 'Um `Seq Scan` usa uma estimativa fixa de linhas por página lida',
          correct: false,
          explanation:
            'A estimativa vem da fração de linhas que cumprem as condições, não do tipo de leitura.',
        },
        {
          text: 'Conta as linhas da amostra do `ANALYZE`, sem as ajustar à tabela',
          correct: false,
          explanation:
            'As frações medidas na amostra são aplicadas ao total de linhas da tabela.',
        },
      ],
    },
    solution:
      'Trata as duas condições como independentes e multiplica as frações.',
    reasoning:
      'As estatísticas normais do PostgreSQL descrevem cada coluna em separado. Sem mais informação, o planeador assume que as condições são independentes e multiplica as frações. Quando as colunas estão ligadas, a estimativa sai baixa e pode levar a um mau plano numa junção. `CREATE STATISTICS` sobre as duas colunas, seguido de `ANALYZE`, corrige-a.',
    explanation:
      '/cadeiras/lbaw/sql-indices/#ler-explain-sem-confundir-custo-com-tempo',
  },
];
