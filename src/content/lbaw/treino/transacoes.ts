import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoTransacoes: ExamQuestion[] = [
  {
    id: 'lbaw-treino-transacoes-01',
    title: 'Escolher a regra que pede um trigger',
    source: 'Pergunta própria · Fácil',
    topic: 'transacoes',
    prompt:
      'Numa biblioteca em PostgreSQL, qual destas regras precisa de um trigger, por não caber numa restrição `CHECK`, `UNIQUE` ou `NOT NULL`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cada avaliação tem uma nota inteira entre 1 e 5',
          correct: false,
          explanation:
            'Só depende do valor da própria linha: tipo inteiro e `CHECK (nota BETWEEN 1 AND 5)`.',
        },
        {
          text: 'Cada empréstimo termina depois da data em que começa',
          correct: false,
          explanation:
            'Compara duas colunas da mesma linha, por isso basta `CHECK (fim > inicio)`.',
        },
        {
          text: 'Cada leitor pode ter até 5 empréstimos por devolver',
          correct: true,
          explanation:
            'É preciso contar outras linhas de `emprestimo`, e um CHECK em PostgreSQL não aceita subconsultas. Um trigger pode fazer a contagem, com cuidado na concorrência.',
        },
        {
          text: 'Cada leitor avalia a mesma obra no máximo uma vez',
          correct: false,
          explanation:
            'Basta `UNIQUE (id_leitor, id_obra)`, que ainda por cima funciona com pedidos concorrentes.',
        },
      ],
    },
    solution: 'Cada leitor pode ter até 5 empréstimos por devolver.',
    reasoning:
      'Primeiro tenta-se a restrição declarativa, que é mais simples e segura. O trigger fica para regras que dependem de outras linhas ou tabelas e que nenhuma restrição exprime. Unicidade também olha para outras linhas, mas tem restrição própria.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-02',
    title: 'Falha de energia depois do pagamento',
    source: 'Pergunta própria · Fácil',
    topic: 'transacoes',
    prompt:
      'O servidor PostgreSQL, com a configuração por omissão, responde que o COMMIT de um pagamento foi feito. Um segundo depois falta a energia. Ao reiniciar, o pagamento está lá. Que propriedade ACID descreve esta garantia?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Atomicidade',
          correct: false,
          explanation:
            'Garante que uma transação se aplica por inteiro ou não se aplica. Seria a resposta se a falha fosse antes do COMMIT.',
        },
        {
          text: 'Isolamento',
          correct: false,
          explanation:
            'Trata do que transações concorrentes veem umas das outras, e aqui só há uma.',
        },
        {
          text: 'Durabilidade',
          correct: true,
          explanation:
            'O que foi confirmado sobrevive a falhas. O PostgreSQL grava o registo de transações (WAL) em disco antes de responder ao COMMIT.',
        },
        {
          text: 'Consistência',
          correct: false,
          explanation:
            'Diz respeito a passar de um estado que cumpre as restrições para outro que também as cumpre.',
        },
      ],
    },
    solution: 'Durabilidade.',
    reasoning:
      'Repara no momento da falha. Antes do COMMIT, a atomicidade garante que nada fica a meio. Depois do COMMIT, a durabilidade garante que o resultado não se perde.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#acid-e-o-que-cada-letra-promete',
  },
  {
    id: 'lbaw-treino-transacoes-03',
    title: 'Números das faturas',
    source: 'Pergunta própria · Fácil',
    topic: 'transacoes',
    definitions:
      'CREATE TABLE fatura (\n  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  total INT NOT NULL\n);\nINSERT INTO fatura (total) VALUES (10);\nBEGIN;\nINSERT INTO fatura (total) VALUES (20);\nROLLBACK;\nINSERT INTO fatura (total) VALUES (30);',
    definitionsLanguage: 'sql',
    prompt:
      'A tabela `fatura` acabou de ser criada. Que valores de `id` tem no fim deste código, em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 e 3',
          correct: true,
          explanation:
            'O ROLLBACK apaga a linha, mas não devolve o número 2 à sequência.',
        },
        {
          text: '1 e 2',
          correct: false,
          explanation:
            'Supõe que a sequência volta atrás com o ROLLBACK. As sequências não são desfeitas.',
        },
        {
          text: '2 e 3',
          correct: false,
          explanation:
            'A primeira fatura foi confirmada automaticamente antes do BEGIN e mantém o `id` 1.',
        },
        {
          text: '1, 2 e 3',
          correct: false,
          explanation:
            'A fatura de total 20 foi desfeita pelo ROLLBACK, por isso a linha 2 não existe.',
        },
      ],
    },
    solution: '1 e 3.',
    reasoning:
      'Uma sequência entrega números únicos sem obrigar as transações a esperar umas pelas outras. O preço é poder haver falhas na numeração. Se o negócio exige números seguidos, a coluna de identidade não serve para isso.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#identificadores-gerados-e-sessão-da-base-de-dados',
  },
  {
    id: 'lbaw-treino-transacoes-04',
    title: 'Funções e procedures',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    context:
      'Uma base de dados PostgreSQL tem a função `com_iva(v NUMERIC) RETURNS NUMERIC` e a procedure `registar_lote(m TEXT)`, que faz `COMMIT` no seu corpo.',
    prompt: 'Qual destas afirmações está correta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`com_iva` pode fazer `COMMIT` se for alterada para devolver `VOID`',
          correct: false,
          explanation:
            'Uma função não pode terminar a transação, devolva o que devolver. O `COMMIT` dá o erro «invalid transaction termination».',
        },
        {
          text: '`registar_lote` falha no `COMMIT` se for chamada dentro de `BEGIN`',
          correct: true,
          explanation:
            'Uma procedure só pode confirmar quando o `CALL` é feito fora de um bloco de transação. Dentro de `BEGIN`, quem controla a transação é quem chamou.',
        },
        {
          text: '`registar_lote` pode ser usada na cláusula `WHERE` de um `SELECT`',
          correct: false,
          explanation:
            'Quem pode aparecer numa expressão SQL é a função. A procedure só se invoca com `CALL`.',
        },
        {
          text: '`com_iva` pode ser invocada com `CALL` ou com `SELECT`',
          correct: false,
          explanation:
            '`CALL` só aceita procedures. Com uma função, o PostgreSQL responde que ela não é uma procedure.',
        },
      ],
    },
    solution:
      '`registar_lote` falha no `COMMIT` se for chamada dentro de `BEGIN`',
    reasoning:
      'A diferença não é «a função lê, a procedure escreve», porque uma função também pode alterar tabelas. A função usa-se em expressões, como `SELECT com_iva(10)`, e corre dentro da transação de quem a chama. A procedure invoca-se com `CALL` e pode confirmar a meio, desde que não haja um bloco `BEGIN` aberto por fora.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#função-procedure-e-trigger',
  },
  {
    id: 'lbaw-treino-transacoes-05',
    title: 'Um erro a meio do bloco',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    definitions:
      "BEGIN;\nINSERT INTO leitor VALUES (2, 'Eva');\nINSERT INTO leitor VALUES (1, 'Ivo');\nINSERT INTO leitor VALUES (3, 'Lia');\nCOMMIT;",
    definitionsLanguage: 'sql',
    prompt:
      "A tabela `leitor` tem só a linha `(1, 'Rui')` e `id` é a chave primária. As cinco instruções são enviadas uma a uma ao PostgreSQL, sem parar nos erros. Que nomes ficam na tabela?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Rui e Lia',
          correct: false,
          explanation:
            'Depois do erro, o PostgreSQL ignora os comandos até ao fim do bloco, por isso Lia também não entra.',
        },
        {
          text: 'Rui, Eva e Lia',
          correct: false,
          explanation:
            'Era o resultado se cada INSERT fosse uma transação isolada, sem o BEGIN.',
        },
        {
          text: 'Rui e Eva',
          correct: false,
          explanation:
            'Eva entrou antes do erro, mas pertence à mesma transação, que é desfeita por inteiro.',
        },
        {
          text: 'Rui',
          correct: true,
          explanation:
            'A chave repetida aborta a transação. A instrução seguinte é recusada e o COMMIT acaba por fazer ROLLBACK.',
        },
      ],
    },
    solution: 'Rui.',
    reasoning:
      'Em PostgreSQL, um erro deixa a transação em estado abortado. Tudo o que vem a seguir é recusado e um COMMIT responde ROLLBACK. Para recuperar só uma parte é preciso ter criado antes um SAVEPOINT.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#acid-e-o-que-cada-letra-promete',
  },
  {
    id: 'lbaw-treino-transacoes-06',
    title: 'Dois levantamentos na mesma conta',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    context:
      '| Passo | Transação A (levanta 30) | Transação B (levanta 20) |\n|---|---|---|\n| 1 | `SELECT saldo` devolve 100 | |\n| 2 | | `SELECT saldo` devolve 100 |\n| 3 | | `UPDATE conta SET saldo = 80 WHERE id = 1` |\n| 4 | | `COMMIT` |\n| 5 | `UPDATE conta SET saldo = 70 WHERE id = 1` | |\n| 6 | `COMMIT` | |',
    prompt:
      'A conta 1 tem saldo 100. A aplicação lê o saldo, faz a subtração em PHP e grava o resultado. Em Read Committed, no PostgreSQL, com que saldo fica a conta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '50, porque a transação soma os dois levantamentos',
          correct: false,
          explanation:
            'Só seria assim com `SET saldo = saldo - 30`, calculado na base de dados sobre o valor atual.',
        },
        {
          text: '70, porque A gravou por cima do levantamento de B',
          correct: true,
          explanation:
            'A calculou 100 - 30 antes de B gravar e escreve 70 como valor fixo. O levantamento de 20 perde-se.',
        },
        {
          text: '80, porque B foi a primeira transação a confirmar',
          correct: false,
          explanation:
            'Confirmar primeiro não protege o valor. A escrita posterior de A substitui-o.',
        },
        {
          text: '100, porque o conflito anula as duas transações',
          correct: false,
          explanation:
            'Em Read Committed não há erro neste caso, e é isso que torna o problema difícil de notar.',
        },
      ],
    },
    solution: '70, porque A gravou por cima do levantamento de B.',
    reasoning:
      'É uma atualização perdida. BEGIN e COMMIT dão atomicidade a cada levantamento, mas não impedem que a decisão use um valor já ultrapassado. Resolve-se com `saldo = saldo - 30` ou com `SELECT ... FOR UPDATE` antes do cálculo.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#coordenar-a-alteração-da-mesma-linha',
  },
  {
    id: 'lbaw-treino-transacoes-07',
    title: 'Normalizar o nome da etiqueta',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    definitions:
      'CREATE FUNCTION normalizar() RETURNS trigger AS $$\nBEGIN\n  NEW.nome := lower(NEW.nome);\n  RETURN NEW;\nEND $$ LANGUAGE plpgsql;\n\nCREATE TRIGGER normalizar_nome\nAFTER INSERT ON etiqueta\nFOR EACH ROW EXECUTE FUNCTION normalizar();',
    definitionsLanguage: 'sql',
    prompt:
      "Depois de `INSERT INTO etiqueta (id, nome) VALUES (1, 'Jazz')`, em PostgreSQL, que nome fica guardado?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Nenhum, porque `NEW` é só de leitura e a atribuição dá erro',
          correct: false,
          explanation:
            'A atribuição é aceite sem erro, o que faz com que o engano passe despercebido.',
        },
        {
          text: 'Nenhum, porque o trigger volta a inserir a linha e entra em ciclo',
          correct: false,
          explanation:
            'A função não faz nenhum INSERT. Atribuir a `NEW` não dispara outro trigger.',
        },
        {
          text: '`Jazz`, porque a linha já estava escrita quando a função correu',
          correct: true,
          explanation:
            'Num trigger AFTER, mudar `NEW` só altera uma variável local. A linha guardada fica como foi inserida.',
        },
        {
          text: '`jazz`, porque a função devolve a linha `NEW` já modificada',
          correct: false,
          explanation:
            'O valor devolvido só conta em triggers BEFORE ou INSTEAD OF de linha. Em AFTER é ignorado.',
        },
      ],
    },
    solution:
      '`Jazz`, porque a linha já estava escrita quando a função correu.',
    reasoning:
      'Para corrigir ou completar a linha antes de ser guardada usa-se BEFORE. AFTER serve para reagir ao que já aconteceu, por exemplo criar uma notificação ou atualizar outra tabela. Aqui basta trocar AFTER por BEFORE.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-08',
    title: 'Um aumento que não apanha produtos',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    definitions:
      'CREATE TRIGGER por_linha AFTER UPDATE ON produto\nFOR EACH ROW EXECUTE FUNCTION registar();\n\nCREATE TRIGGER por_instrucao AFTER UPDATE ON produto\nFOR EACH STATEMENT EXECUTE FUNCTION registar();\n\nUPDATE produto SET preco = preco * 1.1 WHERE preco > 100;',
    definitionsLanguage: 'sql',
    prompt:
      'Os dois triggers chamam uma função que insere uma linha em `diario`. Nenhum produto custa mais de 100. Quantas linhas aparecem em `diario` depois deste UPDATE, em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma, do trigger por instrução',
          correct: true,
          explanation:
            '`FOR EACH STATEMENT` dispara uma vez por instrução executada, mesmo que ela não altere linhas.',
        },
        {
          text: 'Zero, nenhum deles dispara',
          correct: false,
          explanation:
            'O UPDATE é válido e foi executado. O trigger por instrução reage à instrução, não às linhas.',
        },
        {
          text: 'Duas, uma de cada trigger',
          correct: false,
          explanation:
            'O trigger por linha precisa de pelo menos uma linha alterada para disparar.',
        },
        {
          text: 'Uma, do trigger por linha',
          correct: false,
          explanation:
            'É ao contrário: sem linhas alteradas, `FOR EACH ROW` não dispara.',
        },
      ],
    },
    solution: 'Uma, do trigger por instrução.',
    reasoning:
      'A unidade do trigger decide quantas vezes ele corre. Por linha: uma vez por cada linha afetada, que pode ser zero. Por instrução: uma vez por comando. Um registo de auditoria por instrução pode por isso existir sem haver alterações.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#contar-ativações-num-update-em-lote',
  },
  {
    id: 'lbaw-treino-transacoes-09',
    title: 'Total e listagem do mesmo relatório',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    prompt:
      'Um relatório faz, na mesma transação, um `SELECT COUNT(*)` e depois um SELECT com a lista de encomendas. Outras sessões inserem encomendas entretanto. Qual é o nível de isolamento menos restritivo do PostgreSQL que garante que o total e a lista mostram o mesmo estado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Read Committed',
          correct: false,
          explanation:
            'Cada instrução tem um snapshot novo. A lista pode trazer uma encomenda que não entrou no total.',
        },
        {
          text: 'Serializable',
          correct: false,
          explanation:
            'Também garante o mesmo estado, mas é mais restritivo do que é preciso para estas leituras.',
        },
        {
          text: 'Read Uncommitted',
          correct: false,
          explanation:
            'Em PostgreSQL comporta-se como Read Committed, com um snapshot por instrução.',
        },
        {
          text: 'Repeatable Read',
          correct: true,
          explanation:
            'Todas as consultas da transação usam o mesmo snapshot, por isso a lista não inclui encomendas confirmadas depois da contagem.',
        },
      ],
    },
    solution: 'Repeatable Read.',
    reasoning:
      'Estar na mesma transação não chega: em Read Committed cada consulta vê o que estava confirmado quando ela começou. Repeatable Read fixa o snapshot na primeira consulta. No PostgreSQL esse nível também evita linhas fantasma, algo que a norma SQL não exige.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#snapshots-e-níveis-de-isolamento',
  },
  {
    id: 'lbaw-treino-transacoes-10',
    title: 'Transferências em sentidos opostos',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    prompt:
      'Uma transferência debita a conta de origem e depois credita a de destino, na mesma transação. Quando alguém transfere de 1 para 2 ao mesmo tempo que outra pessoa transfere de 2 para 1, o PostgreSQL deteta por vezes um deadlock. Que mudança evita este deadlock e mantém a transferência atómica?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Confirmar cada um dos dois UPDATE na sua própria transação',
          correct: false,
          explanation:
            'Acaba com o deadlock, mas uma falha entre as duas deixa dinheiro debitado e não creditado.',
        },
        {
          text: 'Creditar a conta de destino antes de debitar a de origem',
          correct: false,
          explanation:
            'O ciclo mantém-se: uma começa pela conta 2 e a outra pela conta 1.',
        },
        {
          text: 'Executar as duas transações no nível Serializable',
          correct: false,
          explanation:
            'Os bloqueios de linha dos UPDATE continuam a existir, por isso o ciclo pode formar-se na mesma.',
        },
        {
          text: 'Atualizar as duas contas por ordem crescente de `id`',
          correct: true,
          explanation:
            'As duas transações pedem primeiro a conta 1. Uma espera pela outra, mas não se forma um ciclo.',
        },
      ],
    },
    solution: 'Atualizar as duas contas por ordem crescente de `id`',
    reasoning:
      'Há deadlock quando cada transação tem o que a outra precisa. Se todas pedirem os bloqueios pela mesma ordem, o ciclo não se forma. Ainda assim, a aplicação deve saber repetir uma transação que o servidor tenha cancelado.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#deadlock-não-é-uma-espera-qualquer',
  },
  {
    id: 'lbaw-treino-transacoes-11',
    title: 'Atualizar três preços',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    definitions:
      'CREATE FUNCTION filtra() RETURNS trigger AS $$\nBEGIN\n  IF NEW.id = 2 THEN\n    RETURN NULL;\n  END IF;\n  RETURN NEW;\nEND $$ LANGUAGE plpgsql;\n\nCREATE TRIGGER t BEFORE UPDATE ON artigo\nFOR EACH ROW EXECUTE FUNCTION filtra();\n\nUPDATE artigo SET preco = 20;',
    definitionsLanguage: 'sql',
    prompt:
      'A tabela `artigo` tem três linhas, todas com `preco = 10`. O que acontece com o `UPDATE`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Mudam os três e o artigo 2 fica com `preco` a `NULL`',
          correct: false,
          explanation:
            'O `NULL` devolvido refere-se à linha inteira: cancela a operação, não anula colunas.',
        },
        {
          text: 'Falha toda a instrução e os três ficam iguais',
          correct: false,
          explanation:
            'Isso exigiria um `RAISE EXCEPTION`. Devolver `NULL` não é um erro.',
        },
        {
          text: 'Mudam os artigos 1 e 3, e o 2 fica igual, sem erro',
          correct: true,
          explanation:
            'Num trigger `BEFORE ... FOR EACH ROW`, devolver `NULL` salta a operação só nessa linha, silenciosamente.',
        },
        {
          text: 'Muda o artigo 1 e a instrução para antes do artigo 3',
          correct: false,
          explanation:
            'O salto afeta apenas a linha atual. As restantes continuam a ser processadas.',
        },
      ],
    },
    solution: 'Mudam os artigos 1 e 3, e o 2 fica igual, sem erro.',
    reasoning:
      '`RETURN NEW` deixa a linha avançar e `RETURN NULL` descarta-a. Quando uma regra é violada, é normalmente preferível lançar uma exceção, para a aplicação saber.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-12',
    title: 'Reservas com um savepoint',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    context:
      'Considere a tabela `reservas(id INT PRIMARY KEY, cliente TEXT NOT NULL, lugares INT CHECK (lugares > 0))`, inicialmente vazia, e a seguinte sequência de instruções executada passo a passo numa ligação PostgreSQL:',
    definitions:
      "BEGIN;\nINSERT INTO reservas VALUES (1, 'Ana', 2);\nSAVEPOINT sp_extra;\nINSERT INTO reservas VALUES (2, 'Bruno', 1);\nINSERT INTO reservas VALUES (3, 'Carla', 0);\nROLLBACK TO SAVEPOINT sp_extra;\nINSERT INTO reservas VALUES (4, 'Diogo', 3);\nCOMMIT;",
    definitionsLanguage: 'sql',
    prompt:
      'Que registos existem na tabela `reservas` após a execução da sequência completa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Os registos de Ana (id 1), Bruno (id 2) e Diogo (id 4), falhando só Carla.',
          correct: false,
          explanation:
            'Bruno foi inserido depois de `SAVEPOINT` `sp_extra`, pelo que `ROLLBACK TO SAVEPOINT` `sp_extra` também reverte essa linha.',
        },
        {
          text: 'Os registos de Ana (id 1) e de Diogo (id 4), ficando revertido Bruno.',
          correct: true,
          explanation:
            'A inserção de Carla viola o `CHECK` e põe a transação em erro; `ROLLBACK TO SAVEPOINT` `sp_extra` desfaz tudo desde o savepoint (incluindo Bruno) e recupera a transação, mantendo Ana e permitindo inserir Diogo antes do `COMMIT`.',
        },
        {
          text: 'Só o registo de Ana (id 1), porque o savepoint encerra novas escritas.',
          correct: false,
          explanation:
            'Depois de `ROLLBACK TO SAVEPOINT`, a transação continua ativa e aceita novas instruções até ao `COMMIT`.',
        },
        {
          text: 'Zero registos, porque a violação do CHECK aborta a transação inteira.',
          correct: false,
          explanation:
            'Sem savepoint o erro abortaria a transação inteira, mas `ROLLBACK TO SAVEPOINT` permite limpar o estado de erro regressando ao ponto marcado.',
        },
      ],
    },
    solution:
      'Os registos de Ana (id 1) e de Diogo (id 4), ficando revertido Bruno.',
    reasoning:
      'Em PostgreSQL, um `SAVEPOINT` cria um ponto intermédio dentro da transação. Quando a inserção de Carla falha a restrição `CHECK (lugares > 0)`, a transação entra em estado de erro, mas `ROLLBACK TO SAVEPOINT sp_extra` anula todas as operações posteriores ao ponto (incluindo a linha de Bruno) e restaura a transação para um estado válido. A linha de Ana, anterior ao savepoint, e a de Diogo, inserida após a recuperação, são confirmadas no `COMMIT`.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#acid-e-o-que-cada-letra-promete',
  },
  {
    id: 'lbaw-treino-transacoes-13',
    title: 'Inserir através de uma vista',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    context:
      'Em PostgreSQL, foi criada a vista `v_pedidos`, que junta `pedidos` e `clientes` através de um `JOIN`. Por envolver duas tabelas, esta vista não é automaticamente atualizável, mas a equipa pretende suportar `INSERT INTO v_pedidos VALUES (...)` encaminhando os dados para as tabelas base.',
    prompt:
      'Que definição de trigger é aceite pelo PostgreSQL para permitir esta inserção na vista?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um trigger `INSTEAD OF INSERT` definido sobre `v_pedidos` com `FOR EACH ROW`.',
          correct: true,
          explanation:
            'Os triggers `INSTEAD OF` existem especificamente para substituir operações de escrita em vistas não atualizáveis e têm de ser definidos como `FOR EACH ROW` em PostgreSQL.',
        },
        {
          text: 'Um trigger `AFTER INSERT` definido sobre `v_pedidos` com `FOR EACH ROW`.',
          correct: false,
          explanation:
            'Além de AFTER `FOR EACH ROW` ser rejeitado em vistas no PostgreSQL, um trigger AFTER não substitui uma inserção que a vista não consegue executar sozinha.',
        },
        {
          text: 'Um trigger `BEFORE INSERT` definido sobre `v_pedidos` com `FOR EACH ROW`.',
          correct: false,
          explanation:
            'O PostgreSQL não permite criar triggers BEFORE ou AFTER de nível de linha (`FOR EACH ROW`) sobre vistas para eventos `INSERT`, `UPDATE` ou `DELETE`.',
        },
        {
          text: 'Um trigger `INSTEAD OF INSERT` definido sobre `v_pedidos` com `FOR EACH STATEMENT`.',
          correct: false,
          explanation:
            'No PostgreSQL, triggers `INSTEAD OF` em vistas exigem obrigatoriamente `FOR EACH ROW` e dão erro se forem declarados com `FOR EACH STATEMENT`.',
        },
      ],
    },
    solution:
      'Um trigger `INSTEAD OF INSERT` definido sobre `v_pedidos` com `FOR EACH ROW`.',
    reasoning:
      'Em PostgreSQL, uma vista construída com `JOIN` não pode receber inserções diretas sem um trigger que defina como decompor a escrita pelas tabelas base. O mecanismo previsto para esse fim é `INSTEAD OF INSERT ... FOR EACH ROW` sobre a vista: o PostgreSQL recusa triggers `BEFORE`/`AFTER FOR EACH ROW` em vistas e recusa `INSTEAD OF` com `FOR EACH STATEMENT`.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-14',
    title: 'Um pagamento a meio da transação',
    source: 'Pergunta própria · Média',
    topic: 'transacoes',
    context:
      'Numa compra online, a aplicação abre uma transação, bloqueia a linha do produto e chama a API externa de cobrança. Se algo falhar depois, conta com o `ROLLBACK` para anular tudo.',
    prompt: 'Qual é o principal problema deste desenho?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A linha fica bloqueada e o `ROLLBACK` não desfaz a cobrança',
          correct: true,
          explanation:
            'O `ROLLBACK` só desfaz o que está na base de dados. Entretanto, quem quiser alterar o mesmo produto espera pela resposta da API.',
        },
        {
          text: 'O `ROLLBACK` só desfaz a cobrança se a transação for `SERIALIZABLE`',
          correct: false,
          explanation:
            'Nenhum nível de isolamento desfaz efeitos num serviço externo. O isolamento só trata de transações da mesma base de dados.',
        },
        {
          text: 'O `BEGIN` bloqueia todas as tabelas até a API de pagamento responder',
          correct: false,
          explanation:
            'O `BEGIN` não bloqueia tabelas. Os bloqueios vêm das instruções seguintes, aqui na linha do produto.',
        },
        {
          text: 'O PostgreSQL corta as ligações de rede da aplicação durante a transação',
          correct: false,
          explanation:
            'A base de dados não controla a rede da aplicação. A chamada é possível, e é por isso que o erro passa despercebido.',
        },
      ],
    },
    solution: 'A linha fica bloqueada e o `ROLLBACK` não desfaz a cobrança.',
    reasoning:
      'Uma transação só abrange a base de dados. Se a cobrança for aceite e uma instrução seguinte falhar, o cliente paga e a encomenda desaparece. O habitual é guardar a encomenda como pendente numa transação curta, chamar a API fora dela e registar o resultado noutra transação. Um identificador da operação evita cobrar duas vezes se o pedido for repetido.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-15',
    title: 'Apagar um comentário e guardar cópia',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      'CREATE FUNCTION guardar_comentario() RETURNS trigger AS $$\nBEGIN\n  INSERT INTO copia_comentario (id, texto) VALUES (OLD.id, OLD.texto);\n  RETURN NEW;\nEND $$ LANGUAGE plpgsql;\n\nCREATE TRIGGER antes_de_apagar\nBEFORE DELETE ON comentario\nFOR EACH ROW EXECUTE FUNCTION guardar_comentario();',
    definitionsLanguage: 'sql',
    prompt:
      'A tabela `comentario` tem as linhas 1, 2 e 3. O que acontece em PostgreSQL ao executar `DELETE FROM comentario WHERE id = 3`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A linha 3 sai da tabela, sem erro, e há uma cópia dela em `copia_comentario`',
          correct: false,
          explanation:
            'Era a intenção de quem escreveu a função. Para isso tinha de devolver `OLD`.',
        },
        {
          text: 'A linha 3 fica na tabela, sem erro, e há uma cópia dela em `copia_comentario`',
          correct: true,
          explanation:
            'Num DELETE, `NEW` é NULL. Devolver NULL num trigger BEFORE de linha cancela a operação nessa linha, mas o INSERT já feito em `copia_comentario` mantém-se.',
        },
        {
          text: 'A linha 3 sai da tabela, sem erro, mas a cópia em `copia_comentario` só tem NULL',
          correct: false,
          explanation:
            'A cópia usa `OLD`, que tem os valores da linha a apagar. O valor NULL está em `NEW`.',
        },
        {
          text: 'A linha 3 fica na tabela, com erro, e não há cópia dela em `copia_comentario`',
          correct: false,
          explanation:
            'Usar `NEW` num DELETE não dá erro em PostgreSQL atual: a variável existe e vale NULL.',
        },
      ],
    },
    solution:
      'A linha 3 fica na tabela, sem erro, e há uma cópia dela em `copia_comentario`',
    reasoning:
      'Num trigger BEFORE de linha, o valor devolvido decide se a operação continua. NULL quer dizer "salta esta linha", sem erro. Num DELETE deve devolver-se `OLD`, porque `NEW` não tem linha nenhuma. O sintoma no projeto é um botão de apagar que parece funcionar e não apaga.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-16',
    title: 'Mover uma mensagem de tópico',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      'CREATE FUNCTION contar_mensagens() RETURNS trigger AS $$\nBEGIN\n  UPDATE topico\n  SET num_mensagens = (SELECT COUNT(*) FROM mensagem\n                       WHERE id_topico = NEW.id_topico)\n  WHERE id = NEW.id_topico;\n  RETURN NULL;\nEND $$ LANGUAGE plpgsql;\n\nCREATE TRIGGER depois_de_mudar\nAFTER INSERT OR UPDATE ON mensagem\nFOR EACH ROW EXECUTE FUNCTION contar_mensagens();',
    definitionsLanguage: 'sql',
    prompt:
      'O tópico 1 tem 3 mensagens e o tópico 2 tem 1, com os contadores certos. Um moderador muda uma mensagem do tópico 1 para o tópico 2 com um UPDATE de `id_topico`. Que valores ficam em `num_mensagens`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Tópico 1 com 2 e tópico 2 com 1',
          correct: false,
          explanation:
            'Isto suporia que a função recalcula o tópico de origem. Ela usa `NEW`, que aponta para o destino.',
        },
        {
          text: 'Tópico 1 com 3 e tópico 2 com 1',
          correct: false,
          explanation:
            'O trigger também está ligado a UPDATE e, sendo AFTER, a contagem já vê a mensagem no tópico 2.',
        },
        {
          text: 'Tópico 1 com 2 e tópico 2 com 2',
          correct: false,
          explanation:
            'Seria o resultado correto, mas exige recalcular também o tópico de `OLD.id_topico`.',
        },
        {
          text: 'Tópico 1 com 3 e tópico 2 com 2',
          correct: true,
          explanation:
            '`NEW.id_topico` é 2, por isso só o tópico 2 é recalculado. O tópico 1 ficou com 2 mensagens, mas o contador continua em 3.',
        },
      ],
    },
    solution: 'Tópico 1 com 3 e tópico 2 com 2.',
    reasoning:
      'Um valor derivado tem de ser atualizado em todos os sítios que a alteração afeta. Num UPDATE que muda a chave estrangeira há dois tópicos afetados: o de `OLD` e o de `NEW`. O mesmo contador também precisava de tratar o DELETE.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-17',
    title: 'A última unidade em stock',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      'BEGIN;\nUPDATE stock SET qtd = qtd - 1\nWHERE id = 1 AND qtd > 0;\nCOMMIT;',
    definitionsLanguage: 'sql',
    prompt:
      'O produto 1 tem `qtd = 1`. As transações A e B executam este código em Read Committed, no PostgreSQL. A faz o UPDATE primeiro e ainda não fez COMMIT quando B chega ao seu UPDATE. O que acontece a B, se A confirmar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Avança sem esperar, lê `qtd = 1` e escreve 0 tal como A',
          correct: false,
          explanation:
            'Dois UPDATE à mesma linha não avançam em simultâneo. Um SELECT simples é que não esperaria.',
        },
        {
          text: 'Espera por A, volta a avaliar a condição e altera 0 linhas',
          correct: true,
          explanation:
            'B fica à espera do bloqueio da linha. Quando A confirma, B reavalia `qtd > 0` com o valor novo, 0, e não altera nada.',
        },
        {
          text: 'Espera por A e termina com um erro de serialização da transação',
          correct: false,
          explanation:
            'Esse erro aparece em Repeatable Read ou Serializable. Em Read Committed o UPDATE continua com a versão nova.',
        },
        {
          text: 'Espera por A, mantém a condição já avaliada e deixa `qtd` em -1',
          correct: false,
          explanation:
            'A condição é reavaliada sobre a versão nova da linha, não fica com o resultado antigo.',
        },
      ],
    },
    solution: 'Espera por A, volta a avaliar a condição e altera 0 linhas.',
    reasoning:
      'Um UPDATE condicional junta a verificação e a escrita na mesma instrução. O bloqueio de linha põe as duas compras em fila e a condição volta a ser testada. A aplicação tem de olhar para o número de linhas alteradas: 0 quer dizer que já não havia stock.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#coordenar-a-alteração-da-mesma-linha',
  },
  {
    id: 'lbaw-treino-transacoes-18',
    title: 'Dois médicos saem de serviço',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      '| Passo | Transação A | Transação B |\n|---|---|---|\n| 1 | conta os médicos de serviço: 2 | |\n| 2 | | conta os médicos de serviço: 2 |\n| 3 | tira o médico 1 de serviço | |\n| 4 | | tira o médico 2 de serviço |\n| 5 | COMMIT | |\n| 6 | | COMMIT |',
    prompt:
      'A regra é haver pelo menos um médico de serviço. As duas transações correm em Repeatable Read, no PostgreSQL, pela ordem da tabela. Qual é o resultado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A segunda espera no UPDATE até a primeira terminar',
          correct: false,
          explanation:
            'Só haveria espera se ambas alterassem a mesma linha. Aqui são as linhas 1 e 2.',
        },
        {
          text: 'A primeira confirma e a segunda falha no COMMIT',
          correct: false,
          explanation:
            'É o que faria Serializable, que deteta a dependência entre leituras e escritas.',
        },
        {
          text: 'A segunda conta 1 médico e desiste da alteração',
          correct: false,
          explanation:
            'A contagem foi feita antes de A confirmar e, em Repeatable Read, o snapshot não muda.',
        },
        {
          text: 'As duas confirmam e ficam zero médicos de serviço',
          correct: true,
          explanation:
            'Cada uma lê o seu snapshot com 2 médicos e altera uma linha diferente. Não há conflito de escrita e a regra é violada.',
        },
      ],
    },
    solution: 'As duas confirmam e ficam zero médicos de serviço.',
    reasoning:
      'Esta anomalia chama-se write skew. Repeatable Read em PostgreSQL deteta duas escritas na mesma linha, mas não uma decisão baseada numa leitura que entretanto deixou de ser verdade. As saídas são Serializable com repetição ou um bloqueio comum às duas transações.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#snapshots-e-níveis-de-isolamento',
  },
  {
    id: 'lbaw-treino-transacoes-19',
    title: 'Tópico e primeira mensagem',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      'CREATE TABLE topico (id INT PRIMARY KEY, id_primeira INT NOT NULL);\nCREATE TABLE mensagem (\n  id INT PRIMARY KEY,\n  id_topico INT NOT NULL REFERENCES topico (id)\n);\nALTER TABLE topico ADD FOREIGN KEY (id_primeira)\n  REFERENCES mensagem (id) DEFERRABLE INITIALLY DEFERRED;\n\nBEGIN;\nINSERT INTO topico VALUES (1, 10);\nINSERT INTO mensagem VALUES (11, 1);\nCOMMIT;',
    definitionsLanguage: 'sql',
    prompt:
      'As duas tabelas estão vazias. Em que momento falha este bloco em PostgreSQL, e porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'No COMMIT, porque a mensagem 10 continua a não existir',
          correct: true,
          explanation:
            'A chave adiada só é verificada no fim da transação. Foi inserida a mensagem 11, por isso a referência a 10 falha aí.',
        },
        {
          text: 'No segundo INSERT, porque a mensagem 11 não é a esperada',
          correct: false,
          explanation:
            'A chave de `mensagem` só exige que o tópico 1 exista, e existe nesta transação.',
        },
        {
          text: 'No primeiro INSERT, porque a mensagem 10 ainda não existe',
          correct: false,
          explanation:
            'Seria assim com uma chave estrangeira normal. `INITIALLY DEFERRED` adia a verificação.',
        },
        {
          text: 'Na criação da chave, porque duas tabelas não se podem referir',
          correct: false,
          explanation:
            'Referências circulares são permitidas. O problema é a ordem de inserção, que a chave adiada resolve.',
        },
      ],
    },
    solution: 'No COMMIT, porque a mensagem 10 continua a não existir.',
    reasoning:
      'Quando duas tabelas se referem uma à outra com colunas obrigatórias, não há ordem de inserção que cumpra as duas chaves a cada passo. `DEFERRABLE INITIALLY DEFERRED` passa a verificação para o COMMIT. A regra continua a valer: se não estiver cumprida nesse momento, tudo é desfeito.',
  },
  {
    id: 'lbaw-treino-transacoes-20',
    title: 'Registar tentativas falhadas',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      "CREATE FUNCTION validar_saldo() RETURNS trigger AS $$\nBEGIN\n  IF NEW.saldo < 0 THEN\n    INSERT INTO tentativa VALUES (NEW.id, NEW.saldo);\n    RAISE EXCEPTION 'Saldo insuficiente';\n  END IF;\n  RETURN NEW;\nEND $$ LANGUAGE plpgsql;\n\nCREATE TRIGGER validar_saldo BEFORE UPDATE ON conta\nFOR EACH ROW EXECUTE FUNCTION validar_saldo();",
    definitionsLanguage: 'sql',
    prompt:
      'A conta 1 tem saldo 50 e a tabela `tentativa` está vazia. A aplicação executa `UPDATE conta SET saldo = saldo - 80 WHERE id = 1`, recebe o erro e não o repete. O que fica na base de dados?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Saldo 50 e uma linha em `tentativa`',
          correct: false,
          explanation:
            'Era o objetivo, mas o INSERT pertence à mesma transação que a exceção cancela.',
        },
        {
          text: 'Saldo -30 e uma linha em `tentativa`',
          correct: false,
          explanation:
            'A exceção impede a alteração do saldo. O trigger corre antes da escrita e interrompe-a.',
        },
        {
          text: 'Saldo 50 e nenhuma linha em `tentativa`',
          correct: true,
          explanation:
            'A exceção desfaz tudo o que a instrução fez, incluindo o INSERT feito dentro do trigger.',
        },
        {
          text: 'Saldo -30 e nenhuma linha em `tentativa`',
          correct: false,
          explanation:
            'A exceção não desfaz só o INSERT: o UPDATE que a provocou também não se aplica.',
        },
      ],
    },
    solution: 'Saldo 50 e nenhuma linha em `tentativa`',
    reasoning:
      'Um trigger corre dentro da transação da instrução que o disparou. Se lançar uma exceção, os seus próprios efeitos também são desfeitos. Para guardar tentativas falhadas, a aplicação deve registá-las numa transação separada, depois de receber o erro.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#acid-e-o-que-cada-letra-promete',
  },
  {
    id: 'lbaw-treino-transacoes-21',
    title: 'Dois levantamentos',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      '| Passo | T1 | T2 |\n|---|---|---|\n| 1 | `SELECT saldo` (lê 100) | |\n| 2 | | `SELECT saldo` (lê 100) |\n| 3 | `UPDATE ... SET saldo = 70` | |\n| 4 | `COMMIT` | |\n| 5 | | `UPDATE ... SET saldo = 50` |',
    prompt:
      'O saldo é 100. As transações T1 e T2 usam `REPEATABLE READ` em PostgreSQL e intercalam-se como na tabela, onde a aplicação calcula o novo valor. O que acontece no passo 5?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'T2 grava 50 e o levantamento de T1 perde-se',
          correct: false,
          explanation:
            'É o que aconteceria em `READ COMMITTED`: a atualização perdida.',
        },
        {
          text: 'T2 falha com um erro de serialização e não grava',
          correct: true,
          explanation:
            'A linha foi alterada e confirmada por outra transação depois do snapshot de T2. O PostgreSQL recusa a atualização.',
        },
        {
          text: 'A base de dados anula T1, já confirmada, e aceita o 50',
          correct: false,
          explanation:
            'Uma transação confirmada não é desfeita. A durabilidade garante-o.',
        },
        {
          text: 'T2 relê o saldo 70 e grava 20 automaticamente',
          correct: false,
          explanation:
            'O valor 50 é uma constante calculada pela aplicação. A base de dados não refaz essas contas.',
        },
      ],
    },
    solution: 'T2 falha com um erro de serialização e não grava.',
    reasoning:
      'Em `REPEATABLE READ`, atualizar uma linha modificada por outra transação depois do snapshot aborta com «could not serialize access». A aplicação deve repetir a transação completa.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#snapshots-e-níveis-de-isolamento',
  },
  {
    id: 'lbaw-treino-transacoes-22',
    title: 'Comprar sem nenhum carregamento',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    definitions:
      "CREATE FUNCTION verificar_saldo() RETURNS TRIGGER\nLANGUAGE plpgsql AS $$\nDECLARE\n  saldo NUMERIC;\nBEGIN\n  SELECT sum(valor) INTO saldo\n  FROM movimento\n  WHERE cliente_id = NEW.cliente_id;\n\n  IF saldo < NEW.valor THEN\n    RAISE EXCEPTION 'Saldo insuficiente';\n  END IF;\n  RETURN NEW;\nEND $$;\n\nCREATE TRIGGER compra_saldo BEFORE INSERT ON compra\nFOR EACH ROW EXECUTE FUNCTION verificar_saldo();",
    definitionsLanguage: 'sql',
    prompt:
      'O cliente 7 ainda não tem nenhuma linha em `movimento`. O que acontece quando tenta inserir uma compra de 50 euros?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A compra é recusada, porque comparar `NULL` com 50 gera um erro',
          correct: false,
          explanation:
            'Comparar com `NULL` não dá erro. O resultado é desconhecido e a função continua.',
        },
        {
          text: 'A compra é aceite, porque um trigger `BEFORE` não vê linhas de outras tabelas',
          correct: false,
          explanation:
            'Uma função de trigger pode consultar outras tabelas. Aqui consultou, mas não havia linhas.',
        },
        {
          text: 'A compra é aceite, porque `NULL < 50` não é verdadeiro e o `IF` não entra',
          correct: true,
          explanation:
            '`sum` sem linhas devolve `NULL`. A comparação dá desconhecido e o `IF` só entra quando a condição é verdadeira.',
        },
        {
          text: 'A compra é recusada, porque `sum` devolve 0 e `0 < 50` é verdadeiro',
          correct: false,
          explanation:
            'É o que se esperava, mas só `count` devolve 0 sem linhas. `sum` devolve `NULL`.',
        },
      ],
    },
    solution:
      'A compra é aceite, porque `NULL < 50` não é verdadeiro e o `IF` não entra.',
    reasoning:
      'Um conjunto vazio dá `NULL` em `sum`, `max`, `min` e `avg`. Numa verificação de saldo, isso deixa passar precisamente quem nunca carregou a conta. Corrige-se com `COALESCE(sum(valor), 0)`. O caso merece um teste, porque com qualquer cliente que já tenha movimentos o trigger parece correto.',
    explanation:
      '/cadeiras/lbaw/consultas-relacionais/#null-usa-três-valores-lógicos',
  },
  {
    id: 'lbaw-treino-transacoes-23',
    title: 'Duas licitações e um bloqueio',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      '| Passo | T1 | T2 |\n| --- | --- | --- |\n| 1 | `BEGIN`; `SELECT id FROM leilao WHERE id = 1 FOR UPDATE` | |\n| 2 | | `BEGIN` |\n| 3 | | `SELECT id FROM leilao WHERE id = 1 FOR UPDATE` |\n| 4 | `INSERT INTO licitacao (leilao_id, valor) VALUES (1, 120)`; `COMMIT` | |\n| 5 | | `SELECT max(valor) FROM licitacao WHERE leilao_id = 1` |',
    prompt:
      'As duas transações correm em PostgreSQL com `REPEATABLE READ` e a licitação mais alta era 100. A linha do leilão é bloqueada, mas nunca alterada. O que acontece a T2 nos passos 3 e 5?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Continua sem esperar e lê 100, porque `FOR UPDATE` não bloqueia leituras',
          correct: false,
          explanation:
            'Uma leitura simples não esperaria, mas dois `FOR UPDATE` sobre a mesma linha são incompatíveis.',
        },
        {
          text: 'Espera pelo fim de T1 e depois lê 120, porque já tem o bloqueio da linha',
          correct: false,
          explanation:
            'É o que acontece em `READ COMMITTED`, em que cada instrução vê o que já foi confirmado antes de ela começar.',
        },
        {
          text: 'Espera pelo fim de T1 e falha com erro de serialização ao obter o bloqueio',
          correct: false,
          explanation:
            'Isso exige que T1 tenha alterado ou apagado a linha do leilão. T1 só a bloqueou.',
        },
        {
          text: 'Espera pelo fim de T1 e depois lê 100, porque mantém a imagem inicial',
          correct: true,
          explanation:
            'O instantâneo é criado no passo 3, antes do `COMMIT` de T1. T2 obtém o bloqueio, mas não vê a licitação de 120.',
        },
      ],
    },
    solution:
      'Espera pelo fim de T1 e depois lê 100, porque mantém a imagem inicial.',
    reasoning:
      'O bloqueio ordena as transações, mas não atualiza o que cada uma vê. Em `REPEATABLE READ`, a imagem dos dados fica fixa na primeira consulta, mesmo que essa consulta fique à espera. T2 pode assim aceitar 110 depois de já haver 120. Com `READ COMMITTED`, o passo 5 vê 120, e o padrão de bloquear e depois verificar funciona.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#snapshots-e-níveis-de-isolamento',
  },
  {
    id: 'lbaw-treino-transacoes-24',
    title: 'Que triggers disparam?',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      "A tabela `artigos(id, preco, stock)` contém duas linhas: `(1, NULL, 5)` e `(2, 20.00, 3)`. A tabela `contadores(tipo, total)` inicia com `('row', 0)` e `('stmt', 0)`. Em PostgreSQL, existem dois triggers cujas funções incrementam em 1 o respetivo contador:",
    definitions:
      'CREATE TRIGGER trg_row\nAFTER UPDATE OF preco ON artigos\nFOR EACH ROW\nWHEN (OLD.preco IS DISTINCT FROM NEW.preco)\nEXECUTE FUNCTION conta_row();\n\nCREATE TRIGGER trg_stmt\nAFTER UPDATE OF preco ON artigos\nFOR EACH STATEMENT\nEXECUTE FUNCTION conta_stmt();\n\nUPDATE artigos SET stock = stock - 1 WHERE id = 1;\nUPDATE artigos SET preco = preco WHERE id IN (1, 2);\nUPDATE artigos SET preco = 99.00 WHERE id = 999;\nUPDATE artigos SET preco = 15.00 WHERE id = 1;',
    definitionsLanguage: 'sql',
    prompt:
      'Quais são os valores finais de `row` e `stmt` na tabela `contadores` após os quatro `UPDATE`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`row = 3` e `stmt = 2`.',
          correct: false,
          explanation:
            'Conta a linha do 2.º `UPDATE`, onde o preço não muda, e esquece que o trigger por instrução também dispara no 3.º, sem linhas.',
        },
        {
          text: '`row = 1` e `stmt = 3`.',
          correct: true,
          explanation:
            'O 1.º `UPDATE` não menciona `preco`. O 2.º, o 3.º e o 4.º ativam o trigger por instrução, e só o 4.º muda o preço de uma linha.',
        },
        {
          text: '`row = 1` e `stmt = 4`.',
          correct: false,
          explanation:
            'O 1.º `UPDATE` só menciona `stock`, por isso não ativa nenhum trigger definido com `UPDATE OF preco`.',
        },
        {
          text: '`row = 0` e `stmt = 2`.',
          correct: false,
          explanation:
            '`IS DISTINCT FROM` considera que passar de `NULL` para 15.00 é uma mudança. E o 3.º `UPDATE` ativa o trigger por instrução mesmo sem linhas.',
        },
      ],
    },
    solution: '`row = 1` e `stmt = 3`.',
    reasoning:
      '`UPDATE OF preco` depende de a coluna aparecer no `SET`, e não de o valor mudar. O trigger por instrução dispara uma vez por cada comando desses, mesmo sem linhas afetadas. O trigger por linha precisa ainda que o `WHEN` seja verdadeiro, o que só acontece quando o preço passa de `NULL` para 15.00.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#contar-ativações-num-update-em-lote',
  },
  {
    id: 'lbaw-treino-transacoes-25',
    title: 'Contador de versão',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      'A tabela `produtos(id INT PRIMARY KEY, preco NUMERIC(8,2), versao INT DEFAULT 0)` tem o produto 1, com `versao = 0`. Este trigger devia somar 1 a `versao` em cada alteração:',
    definitions:
      'CREATE FUNCTION tocar_versao() RETURNS TRIGGER LANGUAGE plpgsql AS $$\nBEGIN\n  UPDATE produtos SET versao = versao + 1 WHERE id = NEW.id;\n  RETURN NEW;\nEND;\n$$;\n\nCREATE TRIGGER trg_versao\nAFTER UPDATE ON produtos\nFOR EACH ROW EXECUTE FUNCTION tocar_versao();\n\nUPDATE produtos SET preco = 12.00 WHERE id = 1;',
    definitionsLanguage: 'sql',
    prompt: 'O que acontece ao executar o último `UPDATE` em PostgreSQL?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`versao` passa a 1, porque um trigger não se dispara a si próprio',
          correct: false,
          explanation:
            'O PostgreSQL não impede a recursão. O `UPDATE` interno é uma instrução normal sobre a mesma tabela.',
        },
        {
          text: '`versao` fica a 0, porque `RETURN NEW` repõe o valor anterior',
          correct: false,
          explanation:
            'O valor devolvido por um trigger `AFTER` é ignorado, por isso não repõe nada.',
        },
        {
          text: 'Dá erro, porque cada `UPDATE` interno volta a disparar o trigger',
          correct: true,
          explanation:
            'O trigger responde a qualquer `UPDATE` em `produtos`, incluindo o seu. A recursão só para quando excede o limite da pilha, e tudo é desfeito.',
        },
        {
          text: 'Dá erro de deadlock, porque a linha já está bloqueada pelo `UPDATE`',
          correct: false,
          explanation:
            'Uma transação não espera por um bloqueio que já é seu. Um deadlock precisa de pelo menos duas transações.',
        },
      ],
    },
    solution:
      'Dá erro, porque cada `UPDATE` interno volta a disparar o trigger.',
    reasoning:
      'Um `UPDATE` feito dentro de um trigger sobre a mesma tabela volta a disparar o trigger, se nada o limitar. Para mudar uma coluna da própria linha não é preciso outro `UPDATE`. Basta um trigger `BEFORE UPDATE` por linha com `NEW.versao := OLD.versao + 1`.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#triggers-momento-unidade-e-retorno',
  },
  {
    id: 'lbaw-treino-transacoes-26',
    title: 'Lotação verificada num trigger',
    source: 'Pergunta própria · Difícil',
    topic: 'transacoes',
    context:
      'Uma oficina tem lotação de 10 e já tem 9 inscrições. Um trigger `BEFORE INSERT` em `inscricoes` conta as inscrições da oficina com `SELECT COUNT(*)` e lança uma exceção se já houver 10 ou mais.',
    prompt:
      'T1 e T2 correm em Read Committed, no PostgreSQL, pela ordem do diagrama abaixo. Com quantas inscrições fica a oficina?',
    diagram: {
      kind: 'mermaid',
      source:
        'sequenceDiagram\n  participant T1 as Transação T1\n  participant BD as PostgreSQL (READ COMMITTED)\n  participant T2 as Transação T2\n  T1->>BD: BEGIN e INSERT\n  T2->>BD: BEGIN e INSERT\n  T1->>BD: COMMIT\n  T2->>BD: COMMIT',
      alt: 'Diagrama de sequência com duas transações T1 e T2 em PostgreSQL READ COMMITTED. T1 executa BEGIN e INSERT. Antes do COMMIT de T1, T2 executa BEGIN e INSERT. De seguida T1 faz COMMIT e depois T2 faz COMMIT.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Ficam 11, porque nenhuma contagem vê a outra inscrição',
          correct: true,
          explanation:
            'Cada `COUNT(*)` só vê linhas confirmadas e as da própria transação. As duas contam 9, as duas inserem e nada entra em conflito.',
        },
        {
          text: 'Ficam 10, porque o trigger volta a contar quando T2 faz `COMMIT`',
          correct: false,
          explanation:
            'Um trigger `BEFORE INSERT` corre uma vez, no momento da inserção. O `COMMIT` não o repete.',
        },
        {
          text: 'Ficam 10, porque o trigger bloqueia a tabela até T1 terminar',
          correct: false,
          explanation:
            'Nem o trigger nem o `SELECT COUNT(*)` impedem outras inserções na tabela.',
        },
        {
          text: 'Ficam 9, porque as duas contagens entram em deadlock',
          correct: false,
          explanation:
            'Leituras simples não esperam umas pelas outras, por isso não formam um ciclo de espera.',
        },
      ],
    },
    solution: 'Ficam 11, porque nenhuma contagem vê a outra inscrição.',
    reasoning:
      'Correr dentro de um trigger não coordena transações concorrentes. Em Read Committed, T2 não vê a inserção de T1 antes de ela ser confirmada. Para proteger a lotação, as inscrições têm de disputar a mesma linha, por exemplo com `SELECT ... FOR UPDATE` na oficina antes de contar. Outra saída é usar `SERIALIZABLE` e repetir a transação que falhar.',
    explanation:
      '/cadeiras/lbaw/triggers-transacoes/#um-count-dentro-de-um-trigger-pode-falhar',
  },
];
