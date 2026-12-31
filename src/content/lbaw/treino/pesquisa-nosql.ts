import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoPesquisaNosql: ExamQuestion[] = [
  {
    id: 'lbaw-treino-pesquisa-nosql-01',
    title: 'Dois motores, dez resultados',
    source: 'Pergunta própria · Fácil',
    topic: 'pesquisa-nosql',
    context:
      'Existem 5 documentos relevantes na coleção. R é um resultado relevante e N um não relevante, da posição 1 à 10:\n\n| Motor | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n| X | R | R | N | R | N | N | R | N | N | R |\n| Y | N | R | N | N | R | R | N | R | N | R |',
    prompt: 'O que distingue os dois motores nesta interrogação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O número de relevantes, que é maior no X do que no Y',
          correct: false,
          explanation:
            'Contando cada linha até ao fim, há 5 relevantes em cada uma. Muda a posição, não a quantidade.',
        },
        {
          text: 'A P@10, que é 0,6 no motor X e 0,4 no motor Y',
          correct: false,
          explanation:
            'Nos dez primeiros há 5 relevantes em cada motor, por isso a P@10 é 0,5 em ambos.',
        },
        {
          text: 'A P@5, que é 0,6 no motor X e 0,4 no motor Y',
          correct: true,
          explanation:
            'Nos cinco primeiros, X tem 3 relevantes e Y tem 2. A medida reflete a ordem no topo da lista.',
        },
        {
          text: 'O recall a 10, que é maior no motor X do que no Y',
          correct: false,
          explanation:
            'Ambos devolvem os 5 relevantes que existem, logo o recall a 10 é 1 nos dois.',
        },
      ],
    },
    solution: 'A P@5, que é 0,6 no motor X e 0,4 no motor Y.',
    reasoning:
      'Precisão e recall sobre o conjunto completo não olham para a ordem. A P@N corta a lista na posição N e aproxima-se melhor da experiência de quem só vê os primeiros resultados.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-02',
    title: 'Sessões por identificador',
    source: 'Pergunta própria · Fácil',
    topic: 'pesquisa-nosql',
    context:
      'Uma base de dados chave-valor guarda as sessões da aplicação. O valor é um texto opaco para a base de dados.',
    definitions:
      'sessao:9f3a  ->  {"utilizador": 42, "idioma": "pt"}\nsessao:c71e  ->  {"utilizador": 17, "idioma": "en"}\nsessao:04bd  ->  {"utilizador": 42, "idioma": "pt"}',
    definitionsLanguage: 'text',
    prompt:
      'Que operação sai mais cara com esta organização, se não criares mais estruturas?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Apagar a sessão quando o utilizador carrega em terminar sessão',
          correct: false,
          explanation:
            'O pedido traz o identificador da sessão, logo a chave a apagar é conhecida.',
        },
        {
          text: 'Obter os dados da sessão que chega no cookie do pedido',
          correct: false,
          explanation:
            'O cookie traz o identificador, que faz parte da chave. É a procura direta para que o modelo serve.',
        },
        {
          text: 'Substituir os dados da sessão do pedido que está a decorrer',
          correct: false,
          explanation:
            'A chave é conhecida, por isso basta escrever um novo valor nessa chave.',
        },
        {
          text: 'Terminar todas as sessões que pertencem ao utilizador 42',
          correct: true,
          explanation:
            'O utilizador está dentro do valor. Sem outra chave ou índice, é preciso percorrer as sessões todas.',
        },
      ],
    },
    solution: 'Terminar todas as sessões que pertencem ao utilizador 42.',
    reasoning:
      'Um armazenamento chave-valor é muito bom quando a chave é conhecida. O valor é opaco para a base de dados, por isso procurar pelo seu conteúdo não é uma operação natural. Quem precisa dessa consulta mantém outra chave, por exemplo com a lista de sessões de cada utilizador.',
    explanation: '/cadeiras/lbaw/nosql/#escolher-a-estrutura-pela-operação',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-03',
    title: 'Pesquisar com ILIKE',
    source: 'Pergunta própria · Fácil',
    topic: 'pesquisa-nosql',
    context:
      'Num catálogo de artigos em PostgreSQL, a barra de pesquisa executa esta consulta:',
    definitions:
      "SELECT id, titulo\nFROM artigos\nWHERE titulo ILIKE '%base%dados%';",
    definitionsLanguage: 'sql',
    prompt:
      'Que limitação tem esta consulta, que a pesquisa textual com `tsvector`, `tsquery` e `ts_rank` resolve?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Exige as palavras por esta ordem e não calcula a relevância',
          correct: true,
          explanation:
            '"Dados em base" não corresponde ao padrão, e os títulos encontrados vêm sem pontuação que os ordene.',
        },
        {
          text: 'Exige um trigger que atualize a coluna a cada `INSERT`',
          correct: false,
          explanation:
            'O `ILIKE` lê diretamente a coluna `titulo`. Manter um valor calculado é uma preocupação de quem guarda um `tsvector`.',
        },
        {
          text: 'Ignora palavras muito frequentes, como "de" ou "para"',
          correct: false,
          explanation:
            'Retirar palavras vazias é próprio das configurações do `tsvector`. O `ILIKE` compara todos os caracteres.',
        },
        {
          text: 'Distingue maiúsculas e falha o título "Base de Dados"',
          correct: false,
          explanation:
            'Isso acontece com o `LIKE`. O I de `ILIKE` indica que a comparação ignora maiúsculas e minúsculas.',
        },
      ],
    },
    solution: 'Exige as palavras por esta ordem e não calcula a relevância.',
    reasoning:
      'O `ILIKE` compara caracteres com um padrão: ou corresponde ou não. A pesquisa textual compara palavras normalizadas, por isso aceita outra ordem e outras flexões, e o `ts_rank` dá um valor para ordenar. Como o padrão começa por `%`, um índice B-tree também não ajuda esta consulta.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-04',
    title: 'Escolher uma família NoSQL',
    source: 'Pergunta própria · Fácil',
    topic: 'pesquisa-nosql',
    context:
      'Uma plataforma científica guarda autores, instituições e publicações, com ligações que têm dados próprios, como as datas de uma afiliação. A operação mais frequente é encontrar o caminho mais curto entre dois autores, até quatro coautorias de distância.',
    prompt: 'Que família NoSQL se ajusta melhor a esta operação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Famílias de colunas',
          correct: false,
          explanation:
            'Serve leituras por chave de partição e por intervalos, como séries temporais. Cada salto seria outra leitura.',
        },
        {
          text: 'Grafos',
          correct: true,
          explanation:
            'As ligações são guardadas como dados, com propriedades próprias, e a base percorre-as de nó em nó.',
        },
        {
          text: 'Documentos',
          correct: false,
          explanation:
            'É boa para ler um conjunto de dados juntos. Embeber quatro saltos de coautores repetiria os dados em muitos documentos.',
        },
        {
          text: 'Chave-valor',
          correct: false,
          explanation:
            'É muito rápida quando a chave é conhecida, mas não sabe que ligações há dentro dos valores.',
        },
      ],
    },
    solution: 'Grafos.',
    reasoning:
      'A escolha parte da operação mais importante. Aqui é percorrer ligações com um número variável de saltos, que é a operação central de uma base de dados de grafos. Nas outras famílias, a aplicação teria de fazer uma leitura por salto ou guardar muitas cópias.',
    explanation: '/cadeiras/lbaw/nosql/#escolher-a-estrutura-pela-operação',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-05',
    title: 'Alargar uma pesquisa de receitas',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Uma coleção tem 20 receitas relevantes para a necessidade "sopa de peixe". A equipa testou duas versões da interrogação:\n\n| Versão | Devolvidas | Relevantes entre as devolvidas |\n| --- | --- | --- |\n| `sopa AND peixe` | 10 | 8 |\n| `sopa OR peixe` | 40 | 16 |',
    prompt: 'Que efeito teve a troca de AND por OR na precisão e no recall?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A precisão subiu de 40% para 80% e o recall desceu de 80% para 40%',
          correct: false,
          explanation:
            'Os valores estão trocados. A precisão divide pelos devolvidos, o recall pelos relevantes que existem.',
        },
        {
          text: 'A precisão desceu de 80% para 40% e o recall subiu de 40% para 80%',
          correct: true,
          explanation:
            'Precisão: 8/10 passa a 16/40. Recall: 8/20 passa a 16/20.',
        },
        {
          text: 'A precisão desceu de 80% para 40% e o recall manteve-se em 40%',
          correct: false,
          explanation:
            'A coleção tem os mesmos 20 relevantes, mas passaram a ser encontrados 16 em vez de 8.',
        },
        {
          text: 'A precisão manteve-se em 80% e o recall subiu de 40% para 80%',
          correct: false,
          explanation:
            'Dos 40 devolvidos só 16 são relevantes, por isso a precisão não se mantém. O valor 80% é o do recall.',
        },
      ],
    },
    solution:
      'A precisão desceu de 80% para 40% e o recall subiu de 40% para 80%.',
    reasoning:
      'A precisão mede quanto do que foi devolvido interessa. O recall mede quanto do que interessa foi devolvido. Aceitar documentos que só têm um dos termos alarga o conjunto: apanha mais relevantes, mas também mais ruído.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-06',
    title: 'Posições num índice invertido',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Excerto de um índice invertido com posições:\n\n| Termo | Ocorrências |\n| --- | --- |\n| arte | d1: [2, 9], d2: [4], d3: [1, 7] |\n| moderna | d1: [5], d2: [3], d3: [8], d4: [2] |',
    prompt:
      'Que documentos contêm a frase exata "arte moderna", com as palavras seguidas e por esta ordem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O d1 e o d3',
          correct: false,
          explanation:
            'Em d1 "arte" surge antes de "moderna", mas nas posições 2 e 5. Há palavras pelo meio.',
        },
        {
          text: 'O d1, o d2 e o d3',
          correct: false,
          explanation:
            'São os documentos com ambas as palavras. Isso responde a um AND, não a uma frase.',
        },
        {
          text: 'O d2 e o d3',
          correct: false,
          explanation:
            'Em d2 as palavras são vizinhas, mas "moderna" está na posição 3 e "arte" na 4. O texto diz "moderna arte".',
        },
        {
          text: 'Só o d3',
          correct: true,
          explanation:
            'Em d3, "arte" está na posição 7 e "moderna" na 8. É o único par consecutivo pela ordem pedida.',
        },
      ],
    },
    solution: 'Só o d3.',
    reasoning:
      'Um índice básico diz que documentos têm cada palavra. Para frases e proximidade é preciso guardar posições. Aqui procura-se uma posição p de "arte" com "moderna" em p + 1 no mesmo documento.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-07',
    title: 'Uma volta do PageRank',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    prompt:
      'Cada página começa com 0,25. Num PageRank simplificado, sem fator de amortecimento, qual é o valor de C depois da primeira iteração?',
    diagram: {
      kind: 'mermaid',
      source:
        'flowchart LR\n  A --> B\n  A --> C\n  B --> C\n  C --> A\n  D --> C',
      alt: 'Grafo de quatro páginas com cinco ligações: A aponta para B e para C, B aponta para C, C aponta para A e D aponta para C.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: '0,625',
          correct: true,
          explanation:
            'C recebe metade do valor de A (0,125), todo o de B (0,25) e todo o de D (0,25).',
        },
        {
          text: '0,6',
          correct: false,
          explanation:
            'É a proporção de ligações que chegam a C, 3 em 5. O PageRank usa o valor de quem aponta, não só a contagem.',
        },
        {
          text: '0,75',
          correct: false,
          explanation:
            'Soma 0,25 por cada uma das três ligações recebidas. A aponta para duas páginas e tem de dividir o seu valor.',
        },
        {
          text: '0,875',
          correct: false,
          explanation:
            'Junta o valor inicial de C ao que recebeu. Nesta iteração, o valor de C é distribuído pela ligação a A.',
        },
      ],
    },
    solution: '0,625.',
    reasoning:
      'Em cada iteração, uma página reparte o seu valor pelas ligações de saída e fica com a soma do que recebe. Uma ligação de uma página que aponta para muitas outras transfere menos. O processo repete-se até os valores estabilizarem.',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-08',
    title: 'Comentários de um vídeo popular',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Uma aplicação guarda vídeos e comentários. Um vídeo pode chegar a milhões de comentários. A página do vídeo mostra os dados do vídeo e os 20 comentários mais recentes, e chegam comentários novos a toda a hora.',
    prompt:
      'Numa base de dados de documentos, que desenho serve melhor estes requisitos?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um documento por vídeo, com todos os comentários numa lista embebida',
          correct: false,
          explanation:
            'É cómodo para listas pequenas. Aqui a lista não tem limite, e cada comentário novo altera um documento cada vez maior.',
        },
        {
          text: 'Um documento por vídeo, com uma lista dos identificadores dos comentários',
          correct: false,
          explanation:
            'A lista de identificadores também cresce sem limite, e falta ainda ir buscar cada comentário.',
        },
        {
          text: 'Um documento por utilizador, com os comentários que escreveu em cada vídeo',
          correct: false,
          explanation:
            'Agrupa pelo autor. Mostrar os comentários de um vídeo obrigaria a procurar em muitos documentos.',
        },
        {
          text: 'Um documento por comentário, com `video_id` e um índice por vídeo e data',
          correct: true,
          explanation:
            'O documento do vídeo não cresce e o índice dá os 20 comentários mais recentes sem ler os restantes.',
        },
      ],
    },
    solution:
      'Um documento por comentário, com `video_id` e um índice por vídeo e data.',
    reasoning:
      'Embeber compensa quando os dados são lidos em conjunto e a lista é pequena e limitada. Com crescimento sem limite e leitura parcial, é melhor ter documentos próprios com uma referência. O índice deve seguir a consulta principal.',
    explanation: '/cadeiras/lbaw/nosql/#documento-embebido-ou-referência',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-09',
    title: 'Um nó isolado da rede',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Três nós guardam cópias do mesmo stock e as leituras devolvem sempre a última escrita confirmada. Uma falha de rede isola o nó 3. Até a ligação voltar, o nó 3 responde com erro a todas as leituras e escritas, enquanto os nós 1 e 2, em maioria, continuam a trabalhar.',
    prompt:
      'Segundo o teorema CAP, o que foi preservado e o que foi sacrificado durante a falha?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Preservou-se a disponibilidade e sacrificou-se a consistência',
          correct: false,
          explanation:
            'Seria o caso se o nó 3 respondesse com a sua cópia local, talvez já ultrapassada.',
        },
        {
          text: 'Preservou-se a durabilidade e sacrificou-se a atomicidade',
          correct: false,
          explanation:
            'São propriedades das transações ACID. O CAP trata de consistência, disponibilidade e partições.',
        },
        {
          text: 'Preservou-se a consistência e sacrificou-se a disponibilidade',
          correct: true,
          explanation:
            'O nó prefere não responder a arriscar um valor desatualizado. Nem todos os pedidos obtêm resposta útil.',
        },
        {
          text: 'Preservou-se a disponibilidade e sacrificou-se a tolerância a partições',
          correct: false,
          explanation:
            'A partição aconteceu e o sistema continuou a cumprir regras definidas. E o nó 3 não está disponível no sentido do CAP.',
        },
      ],
    },
    solution: 'Preservou-se a consistência e sacrificou-se a disponibilidade.',
    reasoning:
      'Quando a rede se parte, um nó isolado tem de escolher: responder com o que sabe ou recusar. Recusar evita respostas incoerentes, mas deixa pedidos sem resultado. No CAP, consistência significa que todos veem o valor mais recente, o que difere do C de ACID.',
    explanation: '/cadeiras/lbaw/nosql/#cap-uma-escolha-durante-uma-partição',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-10',
    title: 'Copiar ou referenciar',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Uma loja usa uma base de dados de documentos e guarda cada encomenda com esta estrutura. O ecrã da encomenda mostra o preço pago na compra e o email atual do cliente.',
    definitions:
      '{\n  "encomenda_id": "E-204",\n  "cliente": { "id": 9, "email": "ana@exemplo.pt" },\n  "linhas": [\n    { "produto_id": 42, "nome": "Teclado mecânico", "preco_unitario": 85.0, "qtd": 1 }\n  ]\n}',
    definitionsLanguage: 'json',
    prompt:
      'Os preços do catálogo mudam muitas vezes, e os clientes podem mudar de email. O que se pode dizer das cópias de `preco_unitario` e de `cliente.email`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A cópia do preço está certa, e a do email tem de ser atualizada quando ele muda',
          correct: true,
          explanation:
            'O preço é um facto daquela compra. O email copiado fica errado em todas as encomendas, até alguém as atualizar.',
        },
        {
          text: 'As duas cópias estão certas, porque a base as atualiza quando o original muda',
          correct: false,
          explanation:
            'A base não sabe que os valores são cópias. A aplicação é que teria de alterar cada encomenda.',
        },
        {
          text: 'A cópia do email está certa, e o preço devia ser lido do catálogo em cada visita',
          correct: false,
          explanation:
            'Com o preço do catálogo, uma encomenda antiga passava a mostrar um valor que o cliente não pagou.',
        },
        {
          text: 'As duas cópias estão erradas, porque um documento não deve repetir dados de outro',
          correct: false,
          explanation:
            'Repetir dados é uma opção normal neste modelo. É preciso ver se o valor copiado deve mudar com o original.',
        },
      ],
    },
    solution:
      'A cópia do preço está certa, e a do email tem de ser atualizada quando ele muda.',
    reasoning:
      'Antes de copiar um dado, pergunta se a cópia deve mudar quando o original muda. O preço pago não deve, por isso a cópia guarda a história. O email atual deve, por isso cada mudança obriga a atualizar várias encomendas ou a ler o cliente por referência.',
    explanation: '/cadeiras/lbaw/nosql/#documento-embebido-ou-referência',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-11',
    title: 'PageRank e HITS',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Um motor de pesquisa quer usar as ligações entre páginas para ordenar os resultados.',
    prompt: 'O que distingue o PageRank do HITS, nas suas versões originais?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O PageRank depende da consulta feita; o HITS é igual para todas as consultas',
          correct: false,
          explanation:
            'É ao contrário: o PageRank calcula-se antes para todo o grafo, enquanto o HITS varia com a consulta.',
        },
        {
          text: 'O PageRank dá autoridade e hub por consulta; o HITS dá um só valor por página',
          correct: false,
          explanation:
            'Os papéis estão trocados. É o HITS que atribui duas pontuações (autoridade e hub) por consulta.',
        },
        {
          text: 'O PageRank conta todas as ligações por igual; o HITS pondera quem aponta',
          correct: false,
          explanation:
            'Nos dois algoritmos conta quem aponta: no PageRank, uma ligação de uma página importante também vale mais.',
        },
        {
          text: 'O PageRank dá um só valor por página; o HITS dá autoridade e hub por consulta',
          correct: true,
          explanation:
            'O PageRank calcula-se antes, para todo o grafo. O HITS parte das páginas ligadas à consulta.',
        },
      ],
    },
    solution:
      'O PageRank dá um só valor por página; o HITS dá autoridade e hub por consulta.',
    reasoning:
      'O PageRank reparte o valor de cada página pelas suas ligações até estabilizar, e o resultado serve para qualquer consulta. O HITS trabalha com as páginas ligadas a uma consulta e dá duas pontuações. Uma boa autoridade é apontada por bons hubs, e um bom hub aponta para boas autoridades.',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-12',
    title: 'Mudar uma publicação de autor',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Num fórum, cada utilizador é um documento com a lista das suas publicações. A base garante atomicidade em cada documento, e a aplicação não usa transações. Para passar uma publicação da Ana para o Rui, a aplicação faz duas escritas:\n\n1. Remove a publicação do documento da Ana.\n2. Acrescenta a publicação ao documento do Rui.',
    prompt:
      'A aplicação falha depois de a primeira escrita ser confirmada e antes de enviar a segunda. Onde está a publicação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Continua no documento da Ana, porque a base desfaz a primeira escrita',
          correct: false,
          explanation:
            'A primeira escrita terminou e ficou gravada. Só uma transação com as duas permitiria desfazê-la.',
        },
        {
          text: 'Não está em nenhum dos dois, porque só a primeira escrita ficou gravada',
          correct: true,
          explanation:
            'Cada escrita é atómica sozinha. Entre as duas, a publicação já saiu de um documento e ainda não entrou no outro.',
        },
        {
          text: 'Está no documento do Rui, porque a base termina a segunda escrita ao voltar',
          correct: false,
          explanation:
            'A segunda escrita nunca chegou à base. O servidor não sabe que a aplicação a ia pedir.',
        },
        {
          text: 'Está nos dois documentos, porque a remoção só conta depois da inserção',
          correct: false,
          explanation:
            'A remoção não espera por nada. Ficaria nos dois se a aplicação inserisse primeiro e falhasse antes de remover.',
        },
      ],
    },
    solution:
      'Não está em nenhum dos dois, porque só a primeira escrita ficou gravada.',
    reasoning:
      'A atomicidade de um documento não se estende a dois. Se uma operação altera vários, é preciso uma transação que os abranja, quando o sistema a suporta, ou outro desenho. Com um documento por publicação e um campo `autor_id`, a mudança seria uma só escrita.',
    explanation:
      '/cadeiras/lbaw/nosql/#atomicidade-e-índices-dependem-do-sistema',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-13',
    title: 'Mensagens num sistema de colunas',
    source: 'Pergunta própria · Média',
    topic: 'pesquisa-nosql',
    context:
      'Numa base de dados de famílias de colunas, a chave de partição decide em que nó fica cada linha. Dentro de uma partição, as linhas estão guardadas pela chave de ordenação. Uma consulta só é eficiente se indicar a chave de partição. Cada canal tem alguns milhares de mensagens.',
    prompt:
      'Que chave serve melhor a consulta "as últimas 50 mensagens do canal X"?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Partição por `autor_id` e ordenação por `enviada_em`',
          correct: false,
          explanation:
            'Serve a consulta "últimas mensagens de um autor". As de um canal ficam em tantas partições quantos os autores.',
        },
        {
          text: 'Partição por `mensagem_id` e ordenação por `enviada_em`',
          correct: false,
          explanation:
            'Cada partição fica com uma só mensagem. É boa para obter uma mensagem conhecida, não uma lista por canal.',
        },
        {
          text: 'Partição por `canal_id` e ordenação por `enviada_em`',
          correct: true,
          explanation:
            'A consulta vai a uma só partição e lê 50 linhas seguidas, já pela ordem pedida.',
        },
        {
          text: 'Partição por `enviada_em` e ordenação por `canal_id`',
          correct: false,
          explanation:
            'As mensagens do canal ficam espalhadas por uma partição por instante. Não se sabe que partições ler.',
        },
      ],
    },
    solution: 'Partição por `canal_id` e ordenação por `enviada_em`',
    reasoning:
      'Nestes sistemas, a chave desenha-se a partir da consulta. A chave de partição deve ser o valor que a consulta fixa por igualdade. A chave de ordenação deve dar a ordem ou o intervalo pretendido dentro da partição.',
    explanation: '/cadeiras/lbaw/nosql/#escolher-a-estrutura-pela-operação',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-14',
    title: 'Festival de jazz no Porto',
    source: 'Pergunta própria · Difícil',
    topic: 'pesquisa-nosql',
    context:
      'A coleção tem 16 documentos. O peso de um termo com frequência tf > 0 é (1 + log2 tf) × log2(16 / n), em que n é o número de documentos com o termo. Se tf = 0, o peso é 0.\n\n| Termo | n | tf em D1 | tf em D2 | tf em D3 | tf em D4 |\n| --- | --- | --- | --- | --- | --- |\n| festival | 16 | 12 | 1 | 2 | 2 |\n| porto | 8 | 2 | 1 | 0 | 4 |\n| jazz | 2 | 0 | 1 | 2 | 0 |',
    prompt:
      'Somando os pesos TF-IDF dos três termos da interrogação, que documento fica em primeiro lugar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O documento D2',
          correct: false,
          explanation:
            'Tem os três termos, mas a soma é 0 + 1 + 3 = 4. Esta função não dá um bónus por cobrir a interrogação toda.',
        },
        {
          text: 'O documento D4',
          correct: false,
          explanation:
            '"porto" aparece 4 vezes, mas está em metade da coleção: (1 + 2) × 1 = 3.',
        },
        {
          text: 'O documento D3',
          correct: true,
          explanation:
            'O termo "jazz" vale (1 + 1) × log2(16/2) = 6. Os outros ficam com 2, 4 e 3.',
        },
        {
          text: 'O documento D1',
          correct: false,
          explanation:
            'Tem mais ocorrências no total, mas "festival" está em todos os documentos e tem IDF 0. Só conta "porto": (1 + 1) × 1 = 2.',
        },
      ],
    },
    solution: 'O documento D3.',
    reasoning:
      'O IDF mede o poder de distinguir documentos. Um termo presente em toda a coleção tem log2(16/16) = 0, por mais vezes que se repita. Um termo raro como "jazz" pesa mais, mesmo com poucas ocorrências.',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-15',
    title: 'Texto curto e texto longo',
    source: 'Pergunta própria · Difícil',
    topic: 'pesquisa-nosql',
    context:
      'No modelo vetorial, com os eixos (museu, arte) e a frequência simples como peso, a interrogação é o vetor (1, 1). Os documentos são:\n\n| Documento | museu | arte |\n| --- | --- | --- |\n| A | 1 | 1 |\n| B | 5 | 5 |\n| C | 9 | 1 |',
    prompt:
      'Como ficam ordenados pela semelhança do cosseno com a interrogação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'C em primeiro, B em segundo e A em último',
          correct: false,
          explanation:
            'É a ordem pelo termo mais repetido. No cosseno, a desproporção entre os termos afasta C da interrogação.',
        },
        {
          text: 'A e B empatados em primeiro, C em último',
          correct: true,
          explanation:
            'A e B têm a mesma direção da interrogação, logo cosseno 1. O de C é 10 / (√2 × √82), cerca de 0,78.',
        },
        {
          text: 'A em primeiro, B em segundo e C em último',
          correct: false,
          explanation:
            'É a ordem pela distância euclidiana. O cosseno olha para o ângulo, e o de A e o de B são iguais.',
        },
        {
          text: 'B e C empatados em primeiro, A em último',
          correct: false,
          explanation:
            'É a ordem do produto interno, que dá 10, 10 e 2. O cosseno divide ainda pelas normas dos vetores.',
        },
      ],
    },
    solution: 'A e B empatados em primeiro, C em último.',
    reasoning:
      'O cosseno compara direções e ignora o comprimento. Um documento com as mesmas proporções de termos, mas cinco vezes mais longo, tem a mesma semelhança. Assim, um texto não ganha só por ser grande.',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-16',
    title: 'Frase com uma palavra vazia',
    source: 'Pergunta própria · Difícil',
    topic: 'pesquisa-nosql',
    definitions:
      "SELECT phraseto_tsquery('portuguese', 'museu de arte');\n-- 'mus' <2> 'arte'\n\nSELECT titulo\nFROM exposicao\nWHERE to_tsvector('portuguese', titulo)\n   @@ phraseto_tsquery('portuguese', 'museu de arte');",
    definitionsLanguage: 'sql',
    prompt: 'No PostgreSQL, que título também corresponde a esta interrogação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`Museu da Arte`',
          correct: true,
          explanation:
            '"da" também é uma palavra vazia. O radical de "museu" fica na posição 1 e "arte" na 3, à distância 2.',
        },
        {
          text: '`Museu Arte`',
          correct: false,
          explanation:
            'Aqui a distância entre os dois lexemas é 1. O operador `<2>` exige exatamente 2, não "até 2".',
        },
        {
          text: '`Arte de Museu`',
          correct: false,
          explanation:
            'A distância é 2, mas a ordem está trocada. O operador `<2>` exige "museu" antes de "arte".',
        },
        {
          text: '`Museu e galeria de arte`',
          correct: false,
          explanation:
            'Os lexemas estão pela ordem certa, mas nas posições 1 e 5. A distância é 4.',
        },
      ],
    },
    solution: '`Museu da Arte`',
    reasoning:
      'As palavras vazias são retiradas do `tsvector`, mas continuam a contar para as posições. Por isso `phraseto_tsquery` não gera `<->` neste caso, gera `<2>`. O operador `<N>` pede uma distância exata e uma ordem.',
    explanation: '/cadeiras/lbaw/sql-indices/#pesquisa-exata-substring-e-texto',
  },
  {
    id: 'lbaw-treino-pesquisa-nosql-17',
    title: 'O último lugar em dois centros de dados',
    source: 'Pergunta própria · Difícil',
    topic: 'pesquisa-nosql',
    context:
      'Uma bilheteira replica os lugares livres de uma sessão em dois centros de dados. Quando resta 1 lugar, a ligação entre as réplicas falha.',
    prompt:
      'Um colega diz que, com consistência eventual, as duas réplicas podem continuar a aceitar reservas, porque a convergência evita vender o lugar duas vezes. Qual é a falha no raciocínio?',
    diagram: {
      kind: 'mermaid',
      source:
        'flowchart LR\n  C1[Comprador 1] -->|Reservar 1 lugar| R1["Réplica A (livres: 1)"]\n  C2[Comprador 2] -->|Reservar 1 lugar| R2["Réplica B (livres: 1)"]\n  R1 -.-x|Partição de rede| R2',
      alt: 'Fluxograma com Comprador 1 a pedir reserva de 1 lugar à Réplica A (com 1 lugar livre) e Comprador 2 a pedir reserva de 1 lugar à Réplica B (também com 1 lugar livre), com uma ligação interrompida por partição de rede entre as duas réplicas.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Com duas réplicas, o CAP garante consistência e disponibilidade, por isso não há conflito',
          correct: false,
          explanation:
            'É o contrário: enquanto durar a partição, não se podem garantir as duas, seja qual for o número de réplicas.',
        },
        {
          text: 'Falta um `CHECK (livres >= 0)` em cada réplica, que recusaria a segunda reserva',
          correct: false,
          explanation:
            'Cada réplica passa de 1 para 0, o que o `CHECK` aceita. Nenhuma vê a reserva feita na outra.',
        },
        {
          text: 'A falha de rede bloqueia as leituras, mas as escritas continuam coordenadas',
          correct: false,
          explanation:
            'Sem comunicação não há coordenação de escritas. Cada réplica decide só com o que sabe.',
        },
        {
          text: 'As duas réplicas confirmam o lugar antes de convergirem, e a venda já está feita',
          correct: true,
          explanation:
            'A convergência acerta os dados mais tarde, mas dois compradores já receberam a confirmação.',
        },
      ],
    },
    solution:
      'As duas réplicas confirmam o lugar antes de convergirem, e a venda já está feita.',
    reasoning:
      'Consistência eventual quer dizer que as réplicas acabam por ficar iguais, não que evitam conflitos pelo caminho. Durante uma partição há que escolher. Ou as duas réplicas respondem e arriscam a venda dupla, ou uma delas recusa reservas e perde disponibilidade.',
    explanation: '/cadeiras/lbaw/nosql/#cap-uma-escolha-durante-uma-partição',
  },
];
