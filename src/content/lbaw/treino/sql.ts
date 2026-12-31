import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoSql: ExamQuestion[] = [
  {
    id: 'lbaw-treino-sql-01',
    title: 'Clientes e pedidos',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    definitions:
      'SELECT c.nome, COUNT(*), COUNT(p.id), SUM(p.total)\nFROM cliente c\nLEFT JOIN pedido p ON p.cliente = c.id\nGROUP BY c.id, c.nome;',
    definitionsLanguage: 'sql',
    prompt:
      'A Ana tem dois pedidos, de 10 e 20 euros, e o Rui não tem nenhum. Que linha aparece para o Rui?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`Rui, 1, 1, 0`',
          correct: false,
          explanation: '`COUNT(p.id)` não conta valores `NULL`.',
        },
        {
          text: '`Rui, 1, 0, 0`',
          correct: false,
          explanation: 'Só `COUNT` devolve zero sem valores. `SUM` dá `NULL`.',
        },
        {
          text: '`Rui, 0, 0, 0`',
          correct: false,
          explanation:
            '`COUNT(*)` conta a linha preenchida com `NULL`, e `SUM` não devolve zero.',
        },
        {
          text: '`Rui, 1, 0, NULL`',
          correct: true,
          explanation:
            'O `LEFT JOIN` cria uma linha para o Rui: `COUNT(*)` conta-a, `COUNT(p.id)` ignora o `NULL` e `SUM` sem valores dá `NULL`.',
        },
      ],
    },
    solution: '`Rui, 1, 0, NULL`',
    reasoning:
      'Para contar filhos num `LEFT JOIN`, conta-se uma coluna do lado direito. Para ter zero na soma, usa-se `COALESCE(SUM(p.total), 0)`.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#left-join-e-o-lugar-do-filtro',
  },
  {
    id: 'lbaw-treino-sql-02',
    title: 'Média com falhas',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    prompt:
      'A coluna `nota` tem os valores `10`, `NULL`, `20` e `NULL`. Que valor devolve `SELECT AVG(nota) FROM teste`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '15',
          correct: true,
          explanation:
            '`AVG` soma os valores não nulos e divide pelo número deles: 30 / 2.',
        },
        {
          text: '7,5',
          correct: false,
          explanation: 'Dividiu por 4, como se cada `NULL` valesse zero.',
        },
        {
          text: '`NULL`',
          correct: false,
          explanation:
            'Os agregados ignoram `NULL`, não o propagam como as operações aritméticas.',
        },
        {
          text: '30',
          correct: false,
          explanation:
            'É o que devolve `SUM(nota)`: falta dividir pelo número de valores.',
        },
      ],
    },
    solution: '15.',
    reasoning:
      'Com exceção de `COUNT(*)`, os agregados ignoram `NULL`. Para contar as faltas como zero: `AVG(COALESCE(nota, 0))`.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#null-usa-três-valores-lógicos',
  },
  {
    id: 'lbaw-treino-sql-03',
    title: 'Um alias na consulta',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    context:
      'Considere a tabela `faturas(id, subtotal, desconto)` em PostgreSQL:\n\n| id | subtotal | desconto |\n| -- | -------- | -------- |\n| 1  | 100      | 20       |\n| 2  | 60       | 15       |\n| 3  | 90       | 10       |',
    definitions:
      'SELECT id, subtotal - desconto AS valor_liquido\nFROM faturas\nWHERE valor_liquido > 50\nORDER BY valor_liquido DESC;',
    definitionsLanguage: 'sql',
    prompt: 'O que acontece ao executar esta consulta em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Devolve as linhas 1 e 3 ordenadas por `valor_liquido` decrescente.',
          correct: false,
          explanation:
            'Confunde `WHERE` com `ORDER BY`; este resultado só ocorre repetindo `subtotal - desconto > 50` no `WHERE`.',
        },
        {
          text: 'Falha com erro porque `ORDER BY` não aceita aliases definidos no `SELECT`.',
          correct: false,
          explanation:
            'Em PostgreSQL, `ORDER BY` pode usar aliases da lista `SELECT`; o erro ocorre apenas no `WHERE`.',
        },
        {
          text: 'Falha com erro porque `valor_liquido` ainda não existe na fase `WHERE`.',
          correct: true,
          explanation:
            'Na ordem lógica de avaliação, `WHERE` executa antes do `SELECT`, pelo que o alias não está disponível.',
        },
        {
          text: 'Devolve zero linhas porque o alias é avaliado como `NULL` no `WHERE`.',
          correct: false,
          explanation:
            'PostgreSQL não trata identificadores desconhecidos como `NULL`; lança um erro de coluna inexistente.',
        },
      ],
    },
    solution:
      'Falha com erro porque `valor_liquido` ainda não existe na fase `WHERE`.',
    reasoning:
      'A ordem lógica de avaliação de uma consulta SQL processa `FROM` e `WHERE` antes da projeção `SELECT`. Por isso, PostgreSQL rejeita o alias `valor_liquido` dentro do `WHERE` com erro de coluna inexistente. Já no `ORDER BY`, que atua sobre o resultado projetado, o alias `valor_liquido` é aceite.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#ordem-lógica-e-repetidos',
  },
  {
    id: 'lbaw-treino-sql-04',
    title: 'Três contagens',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    context:
      'Considere a tabela `encomendas(id, cliente_id, cupao)` em PostgreSQL:\n\n| id | cliente_id | cupao      |\n| -- | ---------- | ---------- |\n| 1  | 10         | VERAO10    |\n| 2  | 11         | NULL       |\n| 3  | 12         | VERAO10    |\n| 4  | 13         | BOASVINDAS |\n| 5  | 14         | NULL       |',
    definitions:
      'SELECT COUNT(*) AS linhas,\n       COUNT(cupao) AS com_cupao,\n       COUNT(DISTINCT cupao) AS distintos\nFROM encomendas;',
    definitionsLanguage: 'sql',
    prompt:
      'Que valores devolve esta consulta para `(linhas, com_cupao, distintos)`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`(5, 3, 3)`',
          correct: false,
          explanation:
            'Conta `NULL` como um terceiro valor distinto, mas `COUNT(DISTINCT coluna)` ignora nulos.',
        },
        {
          text: '`(5, 5, 3)`',
          correct: false,
          explanation:
            'Trata `NULL` como um valor normal contado por `COUNT(cupao)` e incluído nos distintos.',
        },
        {
          text: '`(3, 3, 2)`',
          correct: false,
          explanation:
            'Supõe que `COUNT(*)` descarta linhas com alguma coluna a `NULL`, o que não acontece.',
        },
        {
          text: '`(5, 3, 2)`',
          correct: true,
          explanation:
            '`COUNT(*)` conta as 5 linhas, `COUNT(cupao)` conta os 3 valores não nulos e `COUNT(DISTINCT cupao)` conta `VERAO10` e `BOASVINDAS`.',
        },
      ],
    },
    solution: '`(5, 3, 2)`',
    reasoning:
      '`COUNT(*)` conta todas as linhas da tabela, independentemente de conterem valores `NULL`. `COUNT(cupao)` ignora os dois nulos e conta apenas as três linhas preenchidas. `COUNT(DISTINCT cupao)` também ignora `NULL` e remove a duplicação de `VERAO10`, produzindo 2.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#null-usa-três-valores-lógicos',
  },
  {
    id: 'lbaw-treino-sql-05',
    title: 'Filtrar por um valor diferente',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    context:
      'Considere a tabela `consultas(id, medico, observacoes)` em PostgreSQL:\n\n| id | medico | observacoes |\n| -- | ------ | ----------- |\n| 1  | Silva  | urgente     |\n| 2  | Costa  | rotina      |\n| 3  | Silva  | NULL        |\n| 4  | Lima   | NULL        |',
    definitions:
      "SELECT id\nFROM consultas\nWHERE observacoes <> 'urgente'\nORDER BY id;",
    definitionsLanguage: 'sql',
    prompt: 'Que identificadores são devolvidos pela consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Nenhum identificador.',
          correct: false,
          explanation:
            'A presença de `NULL` noutras linhas não invalida a avaliação da linha 2.',
        },
        {
          text: '3 e 4.',
          correct: false,
          explanation:
            "Inverte o efeito de `NULL` e ignora a linha com `'rotina'`, que é efetivamente diferente de `'urgente'`.",
        },
        {
          text: 'Apenas 2.',
          correct: true,
          explanation:
            "`'rotina' <> 'urgente'` é verdadeiro, enquanto `NULL <> 'urgente'` dá desconhecido e é descartado pelo `WHERE`.",
        },
        {
          text: '2, 3 e 4.',
          correct: false,
          explanation:
            "Trata `NULL <> 'urgente'` como verdadeiro, ignorando a lógica de três valores de SQL.",
        },
      ],
    },
    solution: 'Apenas 2.',
    reasoning:
      "Em SQL, qualquer comparação com `NULL` através de `=` ou `<>` produz o valor lógico desconhecido, e não verdadeiro nem falso. Como a cláusula `WHERE` conserva apenas linhas em que a condição é verdadeira, os registos 3 e 4 são descartados. Para os incluir, seria necessário escrever `observacoes IS DISTINCT FROM 'urgente'` ou acrescentar `OR observacoes IS NULL`.",
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#null-usa-três-valores-lógicos',
  },
  {
    id: 'lbaw-treino-sql-06',
    title: 'Juntar duas listas',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    context:
      'Considere duas tabelas com endereços de correio eletrónico em PostgreSQL:\n\n`clientes_loja(email)`: `ana@ex.pt`, `bruno@ex.pt`, `ana@ex.pt` (3 linhas).\n\n`subscritores(email)`: `bruno@ex.pt`, `carla@ex.pt` (2 linhas).',
    definitions:
      '-- Consulta A\nSELECT email FROM clientes_loja\nUNION\nSELECT email FROM subscritores;\n\n-- Consulta B\nSELECT email FROM clientes_loja\nUNION ALL\nSELECT email FROM subscritores;',
    definitionsLanguage: 'sql',
    prompt:
      'Quantas linhas devolvem, respetivamente, a Consulta A e a Consulta B?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '3 linhas na A e 4 linhas na B.',
          correct: false,
          explanation:
            'Supõe que `UNION ALL` elimina o duplicado que aparece nas duas tabelas, mas `UNION ALL` não elimina repetidos.',
        },
        {
          text: '3 linhas na A e 5 linhas na B.',
          correct: true,
          explanation:
            '`UNION` devolve o conjunto dos 3 emails distintos e `UNION ALL` junta todas as 3 + 2 linhas sem deduplicar.',
        },
        {
          text: '4 linhas na A e 4 linhas na B.',
          correct: false,
          explanation:
            'Confunde a semântica dos dois operadores e atribui deduplicação parcial a ambos.',
        },
        {
          text: '4 linhas na A e 5 linhas na B.',
          correct: false,
          explanation:
            'Supõe que `UNION` remove apenas duplicados entre tabelas e mantém o duplicado interno de `ana@ex.pt`.',
        },
      ],
    },
    solution: '3 linhas na A e 5 linhas na B.',
    reasoning:
      '`UNION` elimina todos os duplicados do resultado combinado, tanto os que repetem entre os dois blocos como os que já vinham repetidos dentro da mesma tabela (`ana@ex.pt`), devolvendo 3 linhas. `UNION ALL` concatena diretamente os resultados sem remover repetições, devolvendo 5 linhas e evitando o custo de deduplicação.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#ordem-lógica-e-repetidos',
  },
  {
    id: 'lbaw-treino-sql-07',
    title: 'Gostar duas vezes da mesma publicação',
    source: 'Pergunta própria · Fácil',
    topic: 'sql',
    definitions:
      'CREATE TABLE gosto (\n  id_pessoa INT,\n  id_publicacao INT,\n  PRIMARY KEY (id_pessoa, id_publicacao)\n);\n\nINSERT INTO gosto VALUES (4, 9) ON CONFLICT DO NOTHING;\nINSERT INTO gosto VALUES (4, 9) ON CONFLICT DO NOTHING;\nINSERT INTO gosto VALUES (4, 8) ON CONFLICT DO NOTHING;',
    definitionsLanguage: 'sql',
    prompt: 'Quantas linhas tem a tabela `gosto` no fim, em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2, porque a segunda inserção não acrescenta nada',
          correct: true,
          explanation:
            'O par (4, 9) já existe. `ON CONFLICT DO NOTHING` ignora essa inserção sem dar erro.',
        },
        {
          text: '1, porque a segunda inserção anula a terceira',
          correct: false,
          explanation:
            'A segunda inserção não dá erro, por isso a terceira corre normalmente.',
        },
        {
          text: '1, porque a pessoa 4 só pode aparecer uma vez',
          correct: false,
          explanation:
            'A chave é o par. A mesma pessoa pode gostar de várias publicações.',
        },
        {
          text: '3, porque a tabela aceita as três inserções',
          correct: false,
          explanation:
            'A chave primária não deixa repetir o par (4, 9), com ou sem `ON CONFLICT`.',
        },
      ],
    },
    solution: '2, porque a segunda inserção não acrescenta nada.',
    reasoning:
      'A chave primária composta garante no máximo um gosto por pessoa e publicação, mesmo com dois cliques seguidos. `ON CONFLICT DO NOTHING` transforma a repetição num comando sem efeito, e a aplicação não tem de tratar um erro de chave repetida.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#chaves-domínios-e-null',
  },
  {
    id: 'lbaw-treino-sql-08',
    title: 'Produtos por vender',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    definitions:
      'SELECT id FROM produto\nWHERE id NOT IN (SELECT produto FROM venda);',
    definitionsLanguage: 'sql',
    prompt:
      '`produto.id` tem os valores 1, 2 e 3, e `venda.produto` tem os valores 1 e `NULL`. Quantas linhas devolve a consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Nenhuma',
          correct: true,
          explanation:
            'Para o 2 e o 3, a comparação com `NULL` dá desconhecido, e `NOT IN` nunca chega a verdadeiro.',
        },
        {
          text: 'Duas',
          correct: false,
          explanation:
            'É o que daria `NOT EXISTS`, ou `NOT IN` se não houvesse o `NULL`.',
        },
        {
          text: 'Uma',
          correct: false,
          explanation:
            'O `NULL` não se comporta como um valor igual a um dos identificadores.',
        },
        {
          text: 'Três',
          correct: false,
          explanation: 'O 1 está na lista, por isso é excluído.',
        },
      ],
    },
    solution: 'Nenhuma.',
    reasoning:
      '`x NOT IN (1, NULL)` equivale a `x <> 1 AND x <> NULL`. A segunda parte é desconhecida e o `WHERE` só aceita verdadeiro. `NOT EXISTS` evita a armadilha.',
    explanation: '/cadeiras/lbaw/consultas-relacionais/#exists-not-in-e-todos',
  },
  {
    id: 'lbaw-treino-sql-09',
    title: 'Onde filtrar',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    definitions:
      '-- Q1\nSELECT nome, ano FROM cliente c\nLEFT JOIN encomenda e ON e.cliente = c.id AND e.ano = 2026;\n-- Q2\nSELECT nome, ano FROM cliente c\nLEFT JOIN encomenda e ON e.cliente = c.id\nWHERE e.ano = 2026;',
    definitionsLanguage: 'sql',
    prompt:
      'Há três clientes: a Ana (uma encomenda em 2025 e outra em 2026), o Rui (uma em 2025) e a Eva (nenhuma). Quantas linhas devolve cada consulta, Q1 e Q2?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Q1 devolve 3 e Q2 devolve 3.',
          correct: false,
          explanation:
            'O `WHERE` é aplicado depois da junção e retira o Rui e a Eva.',
        },
        {
          text: 'Q1 devolve 4 e Q2 devolve 1.',
          correct: false,
          explanation:
            'A encomenda de 2025 da Ana não cumpre o `ON`, por isso não gera linha.',
        },
        {
          text: 'Q1 devolve 3 e Q2 devolve 1.',
          correct: true,
          explanation:
            'Em Q1 o filtro faz parte da junção e os três clientes mantêm-se. Em Q2 o `WHERE` elimina as linhas com `ano` diferente de 2026 ou `NULL`.',
        },
        {
          text: 'Q1 devolve 1 e Q2 devolve 3.',
          correct: false,
          explanation:
            'Trocou o efeito: é a condição no `ON` que preserva os clientes.',
        },
      ],
    },
    solution: 'Q1 devolve 3 e Q2 devolve 1.',
    reasoning:
      'Num `LEFT JOIN`, uma condição sobre a tabela da direita no `WHERE` transforma-o, na prática, num `JOIN` interno.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#left-join-e-o-lugar-do-filtro',
  },
  {
    id: 'lbaw-treino-sql-10',
    title: 'Datas da reserva',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    prompt:
      'A tabela tem `inicio date NOT NULL`, `fim date` e `CHECK (fim > inicio)`. Que valores de `(inicio, fim)` são aceites pelo PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "`('2027-01-10', '2027-01-09')`",
          correct: false,
          explanation: 'A condição é falsa e a linha é rejeitada.',
        },
        {
          text: "`('2027-01-10', NULL)`",
          correct: true,
          explanation:
            'A condição fica desconhecida, e um `CHECK` só rejeita quando é falsa.',
        },
        {
          text: "`(NULL, '2027-01-12')`",
          correct: false,
          explanation: 'O `CHECK` deixaria passar, mas `inicio` é `NOT NULL`.',
        },
        {
          text: "`('2027-01-10', '2027-01-10')`",
          correct: false,
          explanation: 'A condição é falsa, porque a comparação é estrita.',
        },
      ],
    },
    solution: "`('2027-01-10', NULL)`",
    reasoning:
      'No `WHERE`, desconhecido exclui a linha. Num `CHECK`, desconhecido aceita-a. Para exigir o fim, acrescenta-se `NOT NULL`.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#chaves-domínios-e-null',
  },
  {
    id: 'lbaw-treino-sql-11',
    title: 'Empate no primeiro lugar',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    prompt:
      'As pontuações são 90, 90, 80 e 70. Que valores recebe a linha com 80 em `RANK()` e em `DENSE_RANK()`, ordenando por pontuação descendente?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`RANK` 3 e `DENSE_RANK` 2',
          correct: true,
          explanation:
            'Há duas linhas à frente, por isso `RANK` dá 3. Há um só valor maior (90), por isso `DENSE_RANK` dá 2.',
        },
        {
          text: '`RANK` 3 e `DENSE_RANK` 3',
          correct: false,
          explanation:
            'Três é a posição contando linhas. `DENSE_RANK` conta valores distintos.',
        },
        {
          text: '`RANK` 2 e `DENSE_RANK` 3',
          correct: false,
          explanation: 'Trocou as duas funções.',
        },
        {
          text: '`RANK` 2 e `DENSE_RANK` 2',
          correct: false,
          explanation: '`RANK` conta as duas linhas empatadas antes desta.',
        },
      ],
    },
    solution: '`RANK` 3 e `DENSE_RANK` 2.',
    reasoning:
      '`ROW_NUMBER` numera todas as linhas, `RANK` deixa intervalos após empates e `DENSE_RANK` numera os valores distintos.',
  },
  {
    id: 'lbaw-treino-sql-12',
    title: 'A melhor pontuação',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      '| nome | pontos |\n|---|---|\n| Ana | 50 |\n| Rui | NULL |\n| Eva | 80 |\n| Gil | 20 |',
    prompt:
      'Em PostgreSQL, a tabela `jogo` tem as linhas acima. Que nome devolve `SELECT nome FROM jogo ORDER BY pontos DESC LIMIT 1`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Gil',
          correct: false,
          explanation: 'Seria o primeiro em ordem ascendente.',
        },
        {
          text: 'Eva',
          correct: false,
          explanation: 'Seria o resultado com `DESC NULLS LAST`.',
        },
        {
          text: 'Ana',
          correct: false,
          explanation:
            'É a primeira linha mostrada na tabela, mas o `ORDER BY` decide a ordem.',
        },
        {
          text: 'Rui',
          correct: true,
          explanation:
            'Em ordem descendente, o PostgreSQL coloca os `NULL` primeiro por omissão.',
        },
      ],
    },
    solution: 'Rui.',
    reasoning:
      'O PostgreSQL trata `NULL` como maior do que qualquer valor na ordenação: último em `ASC`, primeiro em `DESC`.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#null-usa-três-valores-lógicos',
  },
  {
    id: 'lbaw-treino-sql-13',
    title: 'Vendas de janeiro',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    definitions:
      "SELECT * FROM venda\nWHERE momento BETWEEN '2027-01-01' AND '2027-01-31';",
    definitionsLanguage: 'sql',
    prompt:
      'A coluna `momento` é `timestamp`. A consulta devia devolver todas as vendas de janeiro de 2027, e só essas, mas faltam algumas. Qual é a condição correta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "`momento > '2027-01-01' AND momento < '2027-01-31'`",
          correct: false,
          explanation: 'Exclui todo o dia 31 e também a meia-noite de dia 1.',
        },
        {
          text: "`momento >= '2027-01-01' AND momento < '2027-02-01'`",
          correct: true,
          explanation:
            'Um intervalo aberto à direita apanha todo o dia 31 e nada de fevereiro.',
        },
        {
          text: "`momento BETWEEN '2027-01-01' AND '2027-02-01'`",
          correct: false,
          explanation:
            'Inclui uma venda feita exatamente à meia-noite de 1 de fevereiro.',
        },
        {
          text: "`momento >= '2027-01-01' AND momento <= '2027-01-31'`",
          correct: false,
          explanation:
            'É igual ao `BETWEEN` original: o limite é o dia 31 às 00:00.',
        },
      ],
    },
    solution: "`momento >= '2027-01-01' AND momento < '2027-02-01'`",
    reasoning:
      'Uma data usada como `timestamp` vale a meia-noite desse dia. Com instantes, usa-se `>= início` e `< início do período seguinte`.',
  },
  {
    id: 'lbaw-treino-sql-14',
    title: 'O melhor resultado de cada prova',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      '| prova_id | nome | pontos | feita_em |\n| --- | --- | --- | --- |\n| 1 | Ana | 60 | 10:00 |\n| 1 | Rui | 80 | 10:05 |\n| 1 | Ana | 80 | 10:09 |\n| 2 | Eva | 15 | 09:30 |',
    definitions:
      'SELECT DISTINCT ON (prova_id) prova_id, nome\nFROM tentativa\nORDER BY prova_id, pontos DESC, feita_em;',
    definitionsLanguage: 'sql',
    prompt: 'Que linhas devolve esta consulta em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Rui e Ana na prova 1 e Eva na prova 2',
          correct: false,
          explanation:
            '`DISTINCT ON` guarda uma só linha por prova, mesmo quando há empate nos pontos.',
        },
        {
          text: 'Ana na prova 1 e Eva na prova 2',
          correct: false,
          explanation:
            'A Ana também fez 80 pontos, mas depois. `feita_em` está em ordem crescente, por isso o Rui vem primeiro.',
        },
        {
          text: 'Rui na prova 1, sem linha para a prova 2',
          correct: false,
          explanation:
            '`DISTINCT ON` cria um grupo por cada `prova_id`. A prova 2 tem o seu, com uma linha.',
        },
        {
          text: 'Rui na prova 1 e Eva na prova 2',
          correct: true,
          explanation:
            'Em cada prova fica a primeira linha da ordenação: mais pontos e, em caso de empate, a mais antiga. O Rui chegou aos 80 antes da Ana.',
        },
      ],
    },
    solution: 'Rui na prova 1 e Eva na prova 2.',
    reasoning:
      '`DISTINCT ON (prova_id)` guarda a primeira linha de cada prova, segundo o `ORDER BY`. Aqui vêm primeiro os pontos mais altos e, em caso de empate, a hora mais antiga. Sem `feita_em`, a escolha entre o Rui e a Ana não ficaria definida. É uma extensão do PostgreSQL: em SQL normalizado usa-se, por exemplo, `ROW_NUMBER()`.',
  },
  {
    id: 'lbaw-treino-sql-15',
    title: 'Traçar uma consulta de despesas',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      'Considere a tabela `despesas(id, equipa, categoria, valor)` em PostgreSQL:\n\n| id | equipa | categoria | valor |\n| -- | ------ | --------- | ----- |\n| 1  | Alfa   | material  | 60    |\n| 2  | Alfa   | viagem    | 90    |\n| 3  | Alfa   | material  | 50    |\n| 4  | Beta   | viagem    | 200   |\n| 5  | Beta   | material  | 40    |\n| 6  | Gama   | software  | 120   |',
    definitions:
      "SELECT equipa, SUM(valor) AS total\nFROM despesas\nWHERE categoria <> 'viagem'\nGROUP BY equipa\nHAVING SUM(valor) >= 100\nORDER BY equipa;",
    definitionsLanguage: 'sql',
    prompt: 'Que pares `(equipa, total)` são devolvidos pela consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Apenas `(Gama, 120)`.',
          correct: false,
          explanation:
            'Confunde `HAVING SUM(valor) >= 100` com um filtro individual de `valor >= 100` em cada linha antes da soma.',
        },
        {
          text: '`(Alfa, 200)`, `(Beta, 240)` e `(Gama, 120)`.',
          correct: false,
          explanation:
            "Soma também as linhas de `'viagem'`, ignorando que `WHERE` filtra antes do agrupamento.",
        },
        {
          text: '`(Alfa, 110)` e `(Gama, 120)`.',
          correct: true,
          explanation:
            '`WHERE` retira as viagens antes de agrupar; restam Alfa (60+50=110), Beta (40) e Gama (120), e `HAVING` descarta Beta.',
        },
        {
          text: '`(Alfa, 110)`, `(Beta, 40)` e `(Gama, 120)`.',
          correct: false,
          explanation:
            'São os totais certos depois do `WHERE`, mas falta aplicar o `HAVING`: Beta tem 40 e é retirada.',
        },
      ],
    },
    solution: '`(Alfa, 110)` e `(Gama, 120)`.',
    reasoning:
      "Primeiro, `WHERE categoria <> 'viagem'` elimina os registos 2 (Alfa, 90) e 4 (Beta, 200). Depois, `GROUP BY equipa` soma as linhas restantes: Alfa fica com 110, Beta com 40 e Gama com 120. Por fim, `HAVING SUM(valor) >= 100` filtra os grupos e mantém apenas Alfa e Gama.",
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#ordem-lógica-e-repetidos',
  },
  {
    id: 'lbaw-treino-sql-16',
    title: 'Janela e filtro na mesma consulta',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      'Considere a tabela `vendas(id, loja, valor)` em PostgreSQL:\n\n| id | loja  | valor |\n| -- | ----- | ----- |\n| 1  | Porto | 10    |\n| 2  | Porto | 25    |\n| 3  | Porto | 35    |\n| 4  | Braga | 20    |\n| 5  | Braga | 15    |',
    definitions:
      'SELECT id, loja, valor,\n       SUM(valor) OVER (PARTITION BY loja) AS total_loja\nFROM vendas\nWHERE valor >= 20\nORDER BY id;',
    definitionsLanguage: 'sql',
    prompt:
      'Quantas linhas devolve a consulta e qual é o `total_loja` na linha `id = 2`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '3 linhas, com `total_loja = 60` na linha `id = 2`.',
          correct: true,
          explanation:
            '`WHERE` mantém as linhas 2, 3 e 4; a janela soma apenas as linhas sobreviventes do Porto (25 + 35 = 60) sem colapsar linhas.',
        },
        {
          text: '3 linhas, com `total_loja = 25` na linha `id = 2`.',
          correct: false,
          explanation:
            'Assume soma acumulada até à linha atual, mas sem `ORDER BY` dentro do `OVER` a janela abrange toda a partição.',
        },
        {
          text: '2 linhas (uma por loja), com `total_loja = 60` no Porto.',
          correct: false,
          explanation:
            'Confunde `OVER (PARTITION BY loja)` com `GROUP BY loja`; uma função de janela não reduz o número de linhas.',
        },
        {
          text: '3 linhas, com `total_loja = 70` na linha `id = 2`.',
          correct: false,
          explanation:
            'Inclui a linha 1 (`valor = 10`) na soma da janela, mas `WHERE` é avaliado antes das funções de janela.',
        },
      ],
    },
    solution: '3 linhas, com `total_loja = 60` na linha `id = 2`.',
    reasoning:
      'As funções de janela avaliam-se depois da cláusula `WHERE` e antes do `ORDER BY` final. Assim, apenas as vendas com `valor >= 20` (ids 2, 3 e 4) entram nas partições: Porto soma 25 + 35 = 60 e Braga soma 20. Ao contrário de `GROUP BY`, `OVER (PARTITION BY loja)` preserva cada uma das 3 linhas originais.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#agregar-sem-esconder-o-detalhe',
  },
  {
    id: 'lbaw-treino-sql-17',
    title: 'Projeção e SELECT',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      'Considere a tabela `entregas(id, cidade, estado)` em PostgreSQL:\n\n| id | cidade | estado   |\n| -- | ------ | -------- |\n| 1  | Porto  | entregue |\n| 2  | Porto  | entregue |\n| 3  | Braga  | entregue |\n| 4  | Braga  | pendente |\n| 5  | Faro   | entregue |',
    definitions: "SELECT cidade\nFROM entregas\nWHERE estado = 'entregue';",
    definitionsLanguage: 'sql',
    prompt:
      "Em que difere o resultado desta consulta SQL do resultado da expressão de álgebra relacional clássica `π_cidade(σ_estado='entregue'(entregas))`?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A consulta SQL devolve 5 linhas, enquanto a álgebra devolve 4 linhas.',
          correct: false,
          explanation:
            "Ambas filtram `estado = 'entregue'`, descartando a linha 4 (`Braga`, `pendente`).",
        },
        {
          text: 'A consulta SQL devolve 4 linhas (repetindo `Porto`), enquanto a álgebra devolve 3.',
          correct: true,
          explanation:
            'A álgebra relacional clássica opera sobre conjuntos e remove duplicados; SQL opera sobre multiconjuntos e precisa de `DISTINCT`.',
        },
        {
          text: 'Não difere: ambos devolvem 3 linhas (`Braga`, `Faro`, `Porto`).',
          correct: false,
          explanation:
            'A projeção em SQL não aplica deduplicação automática; conserva as duas ocorrências de `Porto`.',
        },
        {
          text: 'A consulta SQL devolve resultados ordenados alfabeticamente, ao contrário da álgebra.',
          correct: false,
          explanation:
            'Sem cláusula `ORDER BY`, SQL não garante qualquer ordenação dos resultados.',
        },
      ],
    },
    solution:
      'A consulta SQL devolve 4 linhas (repetindo `Porto`), enquanto a álgebra devolve 3.',
    reasoning:
      'Na álgebra relacional clássica, toda a relação é um conjunto, pelo que a projeção `π_cidade` elimina automaticamente tuplos repetidos, resultando em `{Braga, Faro, Porto}` (3 elementos). Em SQL, as tabelas e resultados são multiconjuntos por defeito, pelo que `SELECT cidade` devolve 4 linhas (`Porto` duas vezes) salvo indicação explícita de `SELECT DISTINCT`.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#relação-com-a-álgebra-relacional',
  },
  {
    id: 'lbaw-treino-sql-18',
    title: 'Tabela de preços novos',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      '`produto` tem as linhas (1, 10), (2, 20) e (3, 30). `novo_preco` tem (1, 12) e (3, 33). As duas tabelas têm as colunas `id` e `preco`, e `preco` aceita `NULL`.',
    definitions:
      'UPDATE produto p\nSET preco = (SELECT n.preco FROM novo_preco n WHERE n.id = p.id);',
    definitionsLanguage: 'sql',
    prompt: 'Que preço tem o produto 2 no fim?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`NULL`, porque a subconsulta não encontra nenhuma linha',
          correct: true,
          explanation:
            'Uma subconsulta escalar sem linhas vale `NULL`. O `UPDATE` não tem `WHERE`, por isso altera também o produto 2.',
        },
        {
          text: '20, porque o comando falha e não altera nenhuma linha',
          correct: false,
          explanation:
            'A coluna aceita `NULL`, por isso não há erro. Com `NOT NULL`, o comando falharia.',
        },
        {
          text: '20, porque o `UPDATE` salta os produtos sem preço novo',
          correct: false,
          explanation:
            'Só saltaria com um `WHERE` a excluí-los. Sem ele, todas as linhas de `produto` são alteradas.',
        },
        {
          text: '33, porque a subconsulta usa o último preço da tabela',
          correct: false,
          explanation:
            'A subconsulta filtra por `n.id = p.id`. Para o produto 2 não há nenhuma linha em `novo_preco`.',
        },
      ],
    },
    solution: '`NULL`, porque a subconsulta não encontra nenhuma linha.',
    reasoning:
      'Num `UPDATE` com uma subconsulta em `SET`, é o `WHERE` do próprio `UPDATE` que decide que linhas mudam. Para alterar só os produtos com preço novo, usa `UPDATE produto SET preco = n.preco FROM novo_preco n WHERE n.id = produto.id` ou acrescenta um `WHERE EXISTS`.',
  },
  {
    id: 'lbaw-treino-sql-19',
    title: 'A segunda página de artigos',
    source: 'Pergunta própria · Média',
    topic: 'sql',
    context:
      'Uma lista mostra 10 artigos por página. Vários artigos têm a mesma `data`. A primeira página usa `OFFSET 0` e a segunda usa esta consulta:',
    definitions:
      'SELECT id, titulo\nFROM artigo\nORDER BY data DESC\nLIMIT 10 OFFSET 10;',
    definitionsLanguage: 'sql',
    prompt:
      'Um artigo que estava no fim da primeira página volta a aparecer na segunda, embora os dados não tenham mudado. Que alteração evita isto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Acrescentar `id` ao fim do `ORDER BY`',
          correct: true,
          explanation:
            'Com `ORDER BY data DESC, id DESC`, a ordem fica única e as páginas deixam de se sobrepor.',
        },
        {
          text: 'Acrescentar `DISTINCT` ao `SELECT`',
          correct: false,
          explanation:
            '`DISTINCT` retira repetidos dentro de um resultado. Cada página é uma consulta à parte.',
        },
        {
          text: 'Acrescentar 1 ao valor de `OFFSET`',
          correct: false,
          explanation:
            'Saltaria mais uma linha, e um artigo podia ficar por mostrar. A ordem dos empates continuava por definir.',
        },
        {
          text: 'Acrescentar um índice à coluna `data`',
          correct: false,
          explanation:
            'O índice pode acelerar a consulta, mas a ordem entre artigos com a mesma data continua por definir.',
        },
      ],
    },
    solution: 'Acrescentar `id` ao fim do `ORDER BY`',
    reasoning:
      'Quando há empates, o PostgreSQL pode devolver as linhas empatadas por qualquer ordem, e essa ordem pode mudar entre consultas. A paginação só é estável com uma ordenação que não deixe empates, por exemplo com a chave primária no fim.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#ordem-lógica-e-repetidos',
  },
  {
    id: 'lbaw-treino-sql-20',
    title: 'Totais de uma fatura',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    definitions:
      'SELECT SUM(l.valor), SUM(p.valor)\nFROM fatura f\nJOIN linha l ON l.fatura = f.id\nJOIN pagamento p ON p.fatura = f.id\nGROUP BY f.id;',
    definitionsLanguage: 'sql',
    prompt:
      'Uma fatura tem duas linhas (30 e 70) e três pagamentos (50, 25 e 25). Que valores devolve a consulta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '600 e 600',
          correct: false,
          explanation:
            'Cada valor repete-se pelo número de linhas da **outra** tabela, não pelas seis.',
        },
        {
          text: '100 e 100',
          correct: false,
          explanation:
            'É o que se pretendia, mas a junção multiplica as linhas antes de somar.',
        },
        {
          text: '200 e 300',
          correct: false,
          explanation:
            'Trocou os fatores: as linhas repetem-se uma vez por pagamento, que são três.',
        },
        {
          text: '300 e 200',
          correct: true,
          explanation:
            'Há 2 × 3 = 6 linhas: cada valor de linha repete-se três vezes (300) e cada pagamento duas (200).',
        },
      ],
    },
    solution: '300 e 200.',
    reasoning:
      'Juntar duas relações um para muitos à mesma linha produz o produto cartesiano das duas. Agrega-se cada uma numa subconsulta antes de juntar.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#duas-relações-podem-multiplicar-a-mesma-venda',
  },
  {
    id: 'lbaw-treino-sql-21',
    title: 'Todas as do 1.º ano',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    definitions: 'SELECT a.id\nFROM aluno a\nWHERE ...;',
    definitionsLanguage: 'sql',
    prompt:
      'Que condição completa a consulta para devolver os alunos inscritos em **todas** as unidades curriculares do 1.º ano? Existe pelo menos uma, e a chave primária de `insc` é `(aluno, uc)`.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`NOT EXISTS (SELECT 1 FROM insc i WHERE i.aluno = a.id AND i.uc NOT IN (SELECT id FROM uc WHERE ano = 1))`',
          correct: false,
          explanation:
            'Devolve quem não tem inscrições fora do 1.º ano, incluindo quem não tem nenhuma.',
        },
        {
          text: '`EXISTS (SELECT 1 FROM insc i JOIN uc u ON u.id = i.uc WHERE i.aluno = a.id AND u.ano = 1)`',
          correct: false,
          explanation:
            'Devolve quem está inscrito em **alguma** UC do 1.º ano.',
        },
        {
          text: '`NOT EXISTS (SELECT 1 FROM uc u WHERE u.ano = 1 AND u.id NOT IN (SELECT i.uc FROM insc i WHERE i.aluno = a.id))`',
          correct: true,
          explanation:
            'Lê-se: não há uma UC do 1.º ano que falte nas inscrições do aluno.',
        },
        {
          text: '`(SELECT COUNT(*) FROM insc i WHERE i.aluno = a.id) = (SELECT COUNT(*) FROM uc WHERE ano = 1)`',
          correct: false,
          explanation:
            'Conta inscrições de qualquer ano. Uma UC do 2.º ano pode compensar uma do 1.º que falta.',
        },
      ],
    },
    solution:
      '`NOT EXISTS (SELECT 1 FROM uc u WHERE u.ano = 1 AND u.id NOT IN (SELECT i.uc FROM insc i WHERE i.aluno = a.id))`',
    reasoning:
      '"Para todos" escreve-se em SQL como dupla negação, ou contando depois de filtrar pelo mesmo conjunto dos dois lados.',
    explanation: '/cadeiras/lbaw/consultas-relacionais/#exists-not-in-e-todos',
  },
  {
    id: 'lbaw-treino-sql-22',
    title: 'O que o GROUP BY aceita',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    prompt:
      'Em PostgreSQL há departamentos, `d(id PRIMARY KEY, nome UNIQUE, sala)`, e funcionários, `f(id PRIMARY KEY, d, sal)`, em que `f.d` é o departamento e `f.sal` o salário. Qual destas consultas é aceite?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`SELECT d.nome, d.sala, COUNT(f.id) FROM d JOIN f ON f.d = d.id GROUP BY d.nome`',
          correct: false,
          explanation:
            'O PostgreSQL só reconhece esta dependência pela chave primária, não por `UNIQUE`, e rejeita `d.sala`.',
        },
        {
          text: '`SELECT d.nome, d.sala, COUNT(f.id) FROM d JOIN f ON f.d = d.id GROUP BY d.id`',
          correct: true,
          explanation:
            'Agrupar pela chave primária determina as outras colunas de `d`, que podem ser selecionadas.',
        },
        {
          text: '`SELECT d.id, d.nome, COUNT(f.id) FROM d JOIN f ON f.d = d.id GROUP BY f.d`',
          correct: false,
          explanation:
            '`f.d` é igual a `d.id` na junção, mas não é a chave primária de `d`.',
        },
        {
          text: '`SELECT d.nome, f.sal, COUNT(f.id) FROM d JOIN f ON f.d = d.id GROUP BY d.id`',
          correct: false,
          explanation:
            'Há vários salários por grupo: `f.sal` teria de estar agregado ou no `GROUP BY`.',
        },
      ],
    },
    solution:
      '`SELECT d.nome, d.sala, COUNT(f.id) FROM d JOIN f ON f.d = d.id GROUP BY d.id`',
    reasoning:
      'Cada coluna selecionada fora de agregados tem de estar no `GROUP BY` ou depender de uma chave primária que lá esteja.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#ordem-lógica-e-repetidos',
  },
  {
    id: 'lbaw-treino-sql-23',
    title: 'Apagar e contar',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    definitions:
      'WITH x AS (\n  DELETE FROM t WHERE id <= 2 RETURNING *\n)\nSELECT (SELECT COUNT(*) FROM x) AS a,\n       (SELECT COUNT(*) FROM t) AS b;',
    definitionsLanguage: 'sql',
    prompt:
      'A tabela `t` tem 5 linhas e a condição `id <= 2` apanha 2. Em PostgreSQL, que valores devolve esta instrução?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`2` e `5`',
          correct: true,
          explanation:
            'A CTE que apaga e o `SELECT` principal veem o mesmo snapshot: `t` ainda mostra 5 linhas. O `RETURNING` devolve as 2 apagadas.',
        },
        {
          text: '`0` e `5`',
          correct: false,
          explanation:
            'Uma CTE que modifica dados é sempre executada até ao fim, e é lida aqui através de `x`.',
        },
        {
          text: '`2` e `2`',
          correct: false,
          explanation:
            'A subconsulta sobre `t` conta a tabela inteira, não as linhas devolvidas por `x`.',
        },
        {
          text: '`2` e `3`',
          correct: false,
          explanation:
            'É o que uma consulta **seguinte** vê. Dentro da mesma instrução o efeito não é visível na tabela.',
        },
      ],
    },
    solution: '`2` e `5`',
    reasoning:
      'Numa instrução com CTE que modifica dados, o efeito só se observa pelo `RETURNING`. Ler a tabela devolve o estado anterior à instrução.',
  },
  {
    id: 'lbaw-treino-sql-24',
    title: 'Cupões inseridos um a um',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    definitions:
      "CREATE TABLE cupao (\n  codigo text UNIQUE,\n  desconto int CHECK (desconto > 0)\n);\nINSERT INTO cupao VALUES (NULL, NULL);\nINSERT INTO cupao VALUES (NULL, 5);\nINSERT INTO cupao VALUES ('A', NULL);\nINSERT INTO cupao VALUES ('B', 0);\nINSERT INTO cupao VALUES ('A', 3);",
    definitionsLanguage: 'sql',
    prompt:
      'Os cinco `INSERT` correm em PostgreSQL, em autocommit, com as opções por omissão. Quantas linhas ficam na tabela?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1',
          correct: false,
          explanation:
            "Assume que `UNIQUE` recusa `NULL`, como faz uma chave primária. Só entraria `('A', NULL)`.",
        },
        {
          text: '2',
          correct: false,
          explanation:
            'Assume que dois `NULL` colidem no `UNIQUE`, ou que o `CHECK` recusa `NULL`. Por omissão, nenhuma das duas coisas acontece.',
        },
        {
          text: '3',
          correct: true,
          explanation:
            "Entram `(NULL, NULL)`, `(NULL, 5)` e `('A', NULL)`. A quarta viola o `CHECK` e a última repete `'A'`.",
        },
        {
          text: '4',
          correct: false,
          explanation:
            "Assume que `('A', NULL)` e `('A', 3)` são diferentes. O `UNIQUE` só abrange `codigo`.",
        },
      ],
    },
    solution: '3.',
    reasoning:
      '`NULL` tem dois efeitos aqui: não colide com outro `NULL` num `UNIQUE` e torna o `CHECK` desconhecido, o que o deixa passar.',
    explanation: '/cadeiras/lbaw/esquema-relacional/#chaves-domínios-e-null',
  },
  {
    id: 'lbaw-treino-sql-25',
    title: 'Duas negações encadeadas',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    context:
      'Considere as tabelas em PostgreSQL:\n\n`alunos(id)`: `(1)`, `(2)`.\n\n`modulos(id, curso_id)`: `(10, 1)`, `(11, 1)` (o curso 2 não tem módulos).\n\n`conclusoes(aluno_id, modulo_id)`: `(1, 10)`, `(1, 11)`, `(2, 10)`.',
    definitions:
      'SELECT a.id\nFROM alunos a\nWHERE NOT EXISTS (\n  SELECT 1\n  FROM modulos m\n  WHERE m.curso_id = 2\n    AND NOT EXISTS (\n      SELECT 1\n      FROM conclusoes c\n      WHERE c.aluno_id = a.id AND c.modulo_id = m.id\n    )\n)\nORDER BY a.id;',
    definitionsLanguage: 'sql',
    prompt:
      'Que identificadores devolve esta consulta para `curso_id = 2` e porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Devolve apenas `1`, porque o aluno 1 concluiu todos os módulos existentes na tabela.',
          correct: false,
          explanation:
            'O filtro `m.curso_id = 2` restringe a verificação ao curso 2, pelo que os módulos do curso 1 não interferem.',
        },
        {
          text: 'Devolve erro de execução por a subconsulta interior não receber linhas para avaliar.',
          correct: false,
          explanation:
            'Uma subconsulta vazia é válida em SQL e faz `NOT EXISTS` avaliar diretamente para verdadeiro.',
        },
        {
          text: 'Não devolve nenhum aluno, porque nenhum aluno concluiu módulos do curso 2.',
          correct: false,
          explanation:
            'O duplo `NOT EXISTS` expressa quantificação universal sem exigir que o conjunto de módulos seja não vazio.',
        },
        {
          text: 'Devolve `1` e `2`, porque não existe nenhum módulo do curso 2 que falte concluir.',
          correct: true,
          explanation:
            'Como a subconsulta exterior sobre `modulos` devolve zero linhas, `NOT EXISTS` é verdadeiro por vacuidade para todos os alunos.',
        },
      ],
    },
    solution:
      'Devolve `1` e `2`, porque não existe nenhum módulo do curso 2 que falte concluir.',
    reasoning:
      'A consulta traduz «não existe nenhum módulo do curso 2 que o aluno não tenha concluído». Quando o curso 2 não tem módulos, não existe qualquer contraexemplo, pelo que a condição é satisfeita por vacuidade para todos os alunos (1 e 2). Se o requisito de negócio exigir pelo menos um módulo no curso, é necessário acrescentar `AND EXISTS (SELECT 1 FROM modulos WHERE curso_id = 2)`.',
    explanation: '/cadeiras/lbaw/consultas-relacionais/#exists-not-in-e-todos',
  },
  {
    id: 'lbaw-treino-sql-26',
    title: 'Soma acumulada por data',
    source: 'Pergunta própria · Difícil',
    topic: 'sql',
    context:
      'Considere a tabela `movimentos(id, dia, valor)` em PostgreSQL:\n\n| id | dia        | valor |\n| -- | ---------- | ----- |\n| 1  | 2026-05-01 | 10    |\n| 2  | 2026-05-01 | 20    |\n| 3  | 2026-05-02 | 5     |',
    definitions:
      'SELECT id, dia, valor,\n       SUM(valor) OVER (ORDER BY dia) AS acumulado\nFROM movimentos\nORDER BY id;',
    definitionsLanguage: 'sql',
    prompt:
      'Que valores de `acumulado` são devolvidos para os registos 1, 2 e 3, por essa ordem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`10`, `30` e `35`.',
          correct: false,
          explanation:
            'Seria o resultado de `OVER (ORDER BY dia, id)`, que desempata as duas linhas do mesmo dia.',
        },
        {
          text: '`10`, `20` e `5`.',
          correct: false,
          explanation:
            'Trata cada linha como uma moldura isolada, ignorando o limite `UNBOUNDED PRECEDING` por omissão.',
        },
        {
          text: '`35`, `35` e `35`.',
          correct: false,
          explanation:
            'Esse seria o resultado sem `ORDER BY` dentro do `OVER()`, somando toda a tabela em cada linha.',
        },
        {
          text: '`30`, `30` e `35`.',
          correct: true,
          explanation:
            'Com `ORDER BY dia` sem moldura explícita, o SQL usa `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, incluindo todas as linhas com a mesma data.',
        },
      ],
    },
    solution: '`30`, `30` e `35`.',
    reasoning:
      'Com `ORDER BY` e sem moldura, a janela usa `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. `RANGE` inclui todas as linhas com o mesmo valor de `dia`, por isso as linhas 1 e 2 recebem ambas 10 + 20 = 30. Para acumular linha a linha, a ordem tem de distinguir as linhas, por exemplo com `ORDER BY dia, id`.',
  },
];
