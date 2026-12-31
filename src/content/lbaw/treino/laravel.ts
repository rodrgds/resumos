import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoLaravel: ExamQuestion[] = [
  {
    id: 'lbaw-treino-laravel-01',
    title: 'Editar com um formulário HTML',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    prompt:
      "A rota é `Route::put('/profile', ...)`. Como deve o formulário Blade ser escrito para chegar a essa rota?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Com `method="GET"` e, dentro do formulário, `@method(\'PUT\')` e `@csrf`',
          correct: false,
          explanation:
            'O Laravel só aplica a substituição do método a pedidos `POST`, não a `GET`.',
        },
        {
          text: 'Com `method="POST"` e, dentro do formulário, `@method(\'PUT\')` e `@csrf`',
          correct: true,
          explanation:
            "Um formulário HTML só envia GET ou POST. `@method('PUT')` acrescenta o campo oculto `_method`, que o Laravel usa para encaminhar o pedido.",
        },
        {
          text: 'Com `method="POST"` e, dentro do formulário, a diretiva `@csrf`',
          correct: false,
          explanation:
            'O pedido chega como `POST` e a rota só aceita `PUT`, o que devolve 405.',
        },
        {
          text: 'Com `method="PUT"` e, dentro do formulário, a diretiva `@csrf`',
          correct: false,
          explanation:
            'O navegador não suporta `PUT` em formulários e trata o valor desconhecido como `GET`.',
        },
      ],
    },
    solution:
      'Com `method="POST"` e, dentro do formulário, `@method(\'PUT\')` e `@csrf`',
    reasoning:
      'A diretiva `@method` simula verbos que o HTML não suporta. O `@csrf` continua a ser necessário.',
  },
  {
    id: 'lbaw-treino-laravel-02',
    title: 'Um visitante numa rota protegida',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    prompt:
      'Uma rota usa o middleware `auth`. Um visitante sem sessão abre-a no browser, com a configuração habitual de uma aplicação com página de login. O que acontece?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Recebe `403 Forbidden`, porque não tem permissão para aceder a este recurso',
          correct: false,
          explanation:
            '403 é para quem está identificado mas não tem permissão, por exemplo numa policy.',
        },
        {
          text: 'Recebe `404 Not Found`, porque o Laravel esconde as rotas de quem não entrou',
          correct: false,
          explanation:
            'O Laravel não esconde rotas. O 404 só surge se a aplicação o decidir.',
        },
        {
          text: 'O controlador é executado e `Auth::user()` devolve um utilizador convidado vazio',
          correct: false,
          explanation:
            'Não há utilizador convidado: sem sessão `Auth::user()` é `null`, e o `auth` nem deixa lá chegar.',
        },
        {
          text: 'É redirecionado para o login e o controlador da rota não chega a ser executado',
          correct: true,
          explanation:
            'O middleware corre antes do controlador. Para navegação HTML redireciona para a rota `login`. Para pedidos JSON responde 401.',
        },
      ],
    },
    solution:
      'É redirecionado para o login e o controlador da rota não chega a ser executado.',
    reasoning:
      'Autenticação (quem és) é verificada pelo middleware antes do controlador. Autorização (o que podes fazer) é verificada com gates ou policies.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#entrar-e-proteger-rotas',
  },
  {
    id: 'lbaw-treino-laravel-03',
    title: 'Valor ou referência em PHP',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    definitions:
      '<?php\nfunction ajustar($a, &$b) {\n    $a += 10;\n    $b += 10;\n}\n\n$x = 5;\n$y = 5;\najustar($x, $y);\necho "$x $y";',
    definitionsLanguage: 'php',
    prompt: 'Em PHP 8, qual é a saída produzida pela execução deste excerto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Imprime `15 5`, porque o operador `&` protege o argumento contra alteração.',
          correct: false,
          explanation:
            'O símbolo `&` indica passagem por referência e permite alterar a variável exterior, não cria proteção.',
        },
        {
          text: 'Imprime `15 15`, porque ambos os parâmetros alteram as variáveis originais.',
          correct: false,
          explanation:
            'Apenas o parâmetro marcado com `&` é passado por referência; `$a` recebe uma cópia do valor de `$x`.',
        },
        {
          text: 'Imprime `5 15`, pois só o segundo argumento passa por referência.',
          correct: true,
          explanation:
            'Em PHP os argumentos passam por valor por omissão; o operador `&` em `&$b` faz com que `$b += 10` modifique `$y`, deixando `$x` inalterado.',
        },
        {
          text: 'Imprime `5 5`, porque as alterações ficam restritas ao âmbito da função.',
          correct: false,
          explanation:
            'Sem `&` isso seria verdade, mas `&$b` liga o parâmetro diretamente à variável `$y`.',
        },
      ],
    },
    solution:
      'Imprime `5 15`, pois só o segundo argumento passa por referência.',
    reasoning:
      'Por omissão, PHP passa argumentos por valor, copiando o conteúdo de `$x` para `$a`. Quando um parâmetro é declarado com `&`, como `&$b`, passa a referenciar a mesma variável que o chamador passou (`$y`). Assim, `$x` mantém o valor 5 e `$y` passa a valer 15.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#ler-o-âmbito-de-uma-variável-em-php',
  },
  {
    id: 'lbaw-treino-laravel-04',
    title: 'Mostrar texto numa vista Blade',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    definitions: '<p class="comentario">{{ $comentario->texto }}</p>',
    definitionsLanguage: 'html',
    prompt:
      'Um utilizador submete um comentário com o texto `<script>alert(1)</script>`. Ao renderizar esta linha numa vista Blade do Laravel, que resultado é enviado no HTML?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O bloco `<script>` é inserido sem alteração no HTML e executado ao carregar a página.',
          correct: false,
          explanation:
            'Esse comportamento ocorre com `{!! ... !!}`, que escreve HTML sem escapar, e não com `{{ ... }}`.',
        },
        {
          text: 'Os caracteres especiais de HTML são escapados e o texto aparece literalmente no navegador.',
          correct: true,
          explanation:
            'As chavetas duplas `{{ ... }}` compilam para `e(...)` com `htmlspecialchars`, convertendo `<` e `>` em entidades HTML que não executam como script.',
        },
        {
          text: 'A diretiva deteta a etiqueta `<script>` e substitui todo o comentário por uma string vazia.',
          correct: false,
          explanation:
            'Blade não apaga nem filtra etiquetas por conteúdo; codifica os caracteres especiais para que sejam mostrados como texto.',
        },
        {
          text: 'O compilador Blade recusa gerar a vista e lança uma exceção de validação no servidor.',
          correct: false,
          explanation:
            'Renderizar texto arbitrário em `{{ ... }}` não lança exceção nem substitui a camada de validação.',
        },
      ],
    },
    solution:
      'Os caracteres especiais de HTML são escapados e o texto aparece literalmente no navegador.',
    reasoning:
      'No motor de templates Blade, `{{ ... }}` passa o valor pela função auxiliar `e()`, que aplica `htmlspecialchars`. O navegador recebe `&lt;script&gt;alert(1)&lt;/script&gt;` e apresenta esse texto sem o interpretar como código executável. Usar `{!! ... !!}` com dados de utilizadores sem higienização adequada abre vulnerabilidades de XSS.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#blade-gerar-uma-vista',
  },
  {
    id: 'lbaw-treino-laravel-05',
    title: 'Um caminho em OpenAPI',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    definitions:
      "openapi: '3.0.0'\ninfo:\n  title: 'Biblioteca Web API'\n  version: '1.0'\nservers:\n  - url: https://biblio.exemplo.pt/v1\npaths:\n  /autores/{id}:\n    get:\n      operationId: R201\n      summary: 'R201: Consultar autor'\n      parameters:\n        - name: id\n          in: path\n          required: true\n          schema:\n            type: integer\n      responses:\n        '200':\n          description: 'Dados do autor.'",
    definitionsLanguage: 'yaml',
    prompt:
      'De acordo com este excerto OpenAPI 3.0, que pedido HTTP corresponde à operação `R201` para o autor com identificador `14`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`GET https://biblio.exemplo.pt/autores/14`',
          correct: false,
          explanation:
            'Em OpenAPI, todos os caminhos em `paths` são relativos ao URL definido em `servers`, incluindo o prefixo `/v1`.',
        },
        {
          text: '`GET https://biblio.exemplo.pt/v1/R201/14`',
          correct: false,
          explanation:
            '`operationId` é um identificador único da operação na documentação, não faz parte do caminho HTTP.',
        },
        {
          text: '`GET https://biblio.exemplo.pt/v1/autores?id=14`',
          correct: false,
          explanation:
            'O parâmetro `id` está declarado com `in: path`, não com `in: query`.',
        },
        {
          text: '`GET https://biblio.exemplo.pt/v1/autores/14`',
          correct: true,
          explanation:
            'O caminho `/autores/{id}` junta-se ao URL base `https://biblio.exemplo.pt/v1` e `{id}` substitui-se pelo parâmetro de caminho `14`.',
        },
      ],
    },
    solution: '`GET https://biblio.exemplo.pt/v1/autores/14`',
    reasoning:
      'Num documento OpenAPI 3.0, os caminhos declarados em `paths` são sempre relativos ao URL base indicado em `servers`. Um parâmetro com `in: path` substitui diretamente o segmento `{nome}` no caminho, enquanto `operationId` serve apenas para identificar a operação na especificação e em ferramentas de geração.',
    explanation: '/cadeiras/lbaw/http-estado/#especificar-um-recurso-web',
  },
  {
    id: 'lbaw-treino-laravel-06',
    title: 'Um título que se perde',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    definitions:
      '<form method="POST" action="/artigos">\n  @csrf\n  <input type="text" name="titulo">\n  <button>Guardar</button>\n</form>',
    definitionsLanguage: 'html',
    prompt:
      'Quando a validação falha, o formulário volta a aparecer com o título em branco. Que atributo resolve o problema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`value="{{ old(\'titulo\') }}"`',
          correct: true,
          explanation:
            'Depois de uma validação falhada, o Laravel guarda os valores enviados na sessão. `old` vai lá buscá-los.',
        },
        {
          text: '`value="{{ session(\'titulo\') }}"`',
          correct: false,
          explanation:
            'Os valores ficam na sessão, mas dentro de uma entrada própria do Laravel, e não com o nome do campo.',
        },
        {
          text: '`value="{{ request(\'titulo\') }}"`',
          correct: false,
          explanation:
            'O redirecionamento deu origem a um pedido `GET` novo, que já não traz os campos do `POST`.',
        },
        {
          text: '`value="{{ $titulo }}"`',
          correct: false,
          explanation:
            'A vista de criação não recebe nenhuma variável `$titulo`. O Laravel mostraria um erro de variável indefinida.',
        },
      ],
    },
    solution: '`value="{{ old(\'titulo\') }}"`',
    reasoning:
      "Quando a validação falha num formulário normal, o Laravel redireciona para a página anterior. O pedido seguinte é um `GET` sem os dados enviados, por isso eles viajam pela sessão. Num formulário de edição, usa-se `old('titulo', $artigo->titulo)` para começar com o valor atual.",
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#um-post-que-falha-a-validação',
  },
  {
    id: 'lbaw-treino-laravel-07',
    title: 'Uma taxa fora da função',
    source: 'Pergunta própria · Fácil',
    topic: 'laravel',
    definitions:
      '$taxa = 0.23;\n\nfunction comIva($preco) {\n    return $preco * (1 + $taxa);\n}\n\necho comIva(100);',
    definitionsLanguage: 'php',
    prompt: 'O que mostra este código em PHP 8?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '123, porque `$taxa` está no mesmo ficheiro',
          correct: false,
          explanation:
            'Em PHP, uma função não vê as variáveis definidas fora dela, mesmo no mesmo ficheiro.',
        },
        {
          text: 'Um erro fatal, sem chegar a mostrar um valor',
          correct: false,
          explanation:
            'Ler uma variável indefinida dá um aviso em PHP 8. A execução continua.',
        },
        {
          text: '0, porque multiplicar por `null` anula o preço',
          correct: false,
          explanation:
            'O `null` entra na soma `1 + $taxa`, que dá 1. Só depois se multiplica pelo preço.',
        },
        {
          text: '100 e um aviso de variável indefinida',
          correct: true,
          explanation:
            'Dentro da função, `$taxa` não existe. Vale `null`, que na soma conta como 0, e o resultado é 100 × 1.',
        },
      ],
    },
    solution: '100 e um aviso de variável indefinida.',
    reasoning:
      'Cada função em PHP tem o seu âmbito. Para usar um valor de fora, o mais claro é recebê-lo como parâmetro: `comIva($preco, $taxa)`. Também se pode escrever `global $taxa;` dentro da função, mas isso esconde a dependência.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#ler-o-âmbito-de-uma-variável-em-php',
  },
  {
    id: 'lbaw-treino-laravel-08',
    title: 'A página de criação que desapareceu',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "Route::get('/recipes/{recipe:slug}', [RecipeController::class, 'show']);\nRoute::get('/recipes/create', [RecipeController::class, 'create']);",
    definitionsLanguage: 'php',
    prompt:
      'Não existe nenhuma receita com o slug `create`. Um utilizador abre `/recipes/create` e o método `create` existe no controlador. O que explica o erro 404 que recebe?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A rota `{recipe}` é testada primeiro e tenta carregar um modelo com o slug `create`',
          correct: true,
          explanation:
            'O router usa a primeira rota registada que corresponde. `{recipe}` aceita qualquer segmento, incluindo `create`, e o route model binding não encontra o modelo.',
        },
        {
          text: 'As duas rotas usam o verbo GET e a segunda declaração substitui a primeira na tabela',
          correct: false,
          explanation:
            'Só há substituição quando verbo e URI são iguais. Aqui os URIs são diferentes e ambas ficam registadas.',
        },
        {
          text: 'O Laravel reserva o segmento `create` para os controladores de recurso registados',
          correct: false,
          explanation:
            'Não há segmentos reservados. `Route::resource` apenas declara as rotas pela ordem correta.',
        },
        {
          text: 'A rota `/recipes/create` precisa de um nome com `->name()` para poder ser encontrada',
          correct: false,
          explanation:
            'O nome só serve para gerar URLs com `route()`. Não muda a forma como o pedido é encaminhado.',
        },
      ],
    },
    solution:
      'A rota `{recipe}` é testada primeiro e tenta carregar um modelo com o slug `create`',
    reasoning:
      'Rotas literais devem vir antes das rotas com parâmetros que as podem apanhar, ou o parâmetro deve ter uma restrição que as exclua.',
  },
  {
    id: 'lbaw-treino-laravel-09',
    title: 'Atributos num create',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "class Account extends Model {\n    protected $fillable = ['name', 'email'];\n}\n\n// no controlador\nAccount::create($request->all());",
    definitionsLanguage: 'php',
    prompt:
      'Um formulário de registo com `name` e `email` é alterado à mão para enviar também `role=admin`. A aplicação não altera as opções por omissão do Eloquent. O que acontece?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A conta é criada com o papel `admin`, porque `$request->all()` inclui todos os campos',
          correct: false,
          explanation:
            '`all()` devolve mesmo tudo, mas o filtro está no modelo: `create` só preenche atributos permitidos.',
        },
        {
          text: 'A conta é criada com o nome e o email, e o `role` enviado é ignorado',
          correct: true,
          explanation:
            '`role` não está em `$fillable`, por isso a atribuição em massa descarta-o sem erro. A coluna fica com o valor por omissão da base de dados.',
        },
        {
          text: 'O pedido é rejeitado com 422 antes de o controlador criar qualquer registo',
          correct: false,
          explanation:
            '422 vem da validação. Aqui não há nenhuma regra de validação.',
        },
        {
          text: 'É lançada uma `MassAssignmentException` e nenhuma conta chega a ser criada',
          correct: false,
          explanation:
            'Isso acontece num modelo totalmente protegido ou com `preventSilentlyDiscardingAttributes` ativo, que não é o comportamento por omissão.',
        },
      ],
    },
    solution:
      'A conta é criada com o nome e o email, e o `role` enviado é ignorado.',
    reasoning:
      '`$fillable` é a lista de atributos que a atribuição em massa pode preencher. Mesmo assim, é preferível passar dados validados em vez de `all()`.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#migração-e-modelo',
  },
  {
    id: 'lbaw-treino-laravel-10',
    title: 'Contar consultas num ciclo',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      '$posts = Post::all();\n\nforeach ($posts as $post) {\n    echo $post->author->name;\n}',
    definitionsLanguage: 'php',
    prompt:
      'Há 12 artigos, escritos por 3 autores, e cada artigo tem um autor. A relação `author` é um `belongsTo` sem configuração especial. Quantas consultas SQL executa este código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '4 consultas: uma para os artigos e uma por cada autor diferente',
          correct: false,
          explanation:
            'Pressupõe uma cache por identificador partilhada entre objetos, que o Eloquent não tem.',
        },
        {
          text: '1 consulta: os autores vêm juntos com os artigos através de um `JOIN`',
          correct: false,
          explanation:
            'Declarar a relação não faz `JOIN` automático. Nem o `with` usa `JOIN`: faz uma segunda consulta com `IN`.',
        },
        {
          text: '2 consultas: uma para os artigos e outra para os autores em conjunto',
          correct: false,
          explanation:
            "É o resultado com `Post::with('author')->get()`. Sem `with` o carregamento é preguiçoso.",
        },
        {
          text: '13 consultas: uma para os artigos e uma por cada artigo para o autor',
          correct: true,
          explanation:
            'Cada objeto `Post` carrega a sua relação na primeira vez que é lida. O Eloquent não reutiliza o autor já carregado noutro objeto, mesmo que seja o mesmo registo.',
        },
      ],
    },
    solution:
      '13 consultas: uma para os artigos e uma por cada artigo para o autor.',
    reasoning:
      "É o problema N+1: o número de consultas cresce com o número de linhas. `with('author')` reduz para duas.",
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#orm-e-o-problema-n1',
  },
  {
    id: 'lbaw-treino-laravel-11',
    title: 'Configuração em produção',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "public function pay()\n{\n    $key = env('PAYMENT_KEY');\n    // ...\n}",
    definitionsLanguage: 'php',
    prompt:
      'A chave `PAYMENT_KEY` está definida apenas no ficheiro `.env`. Depois de o contentor de produção correr `php artisan config:cache`, este controlador passa a receber `null`. Qual é a correção adequada?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "Passar um valor por omissão, como `env('PAYMENT_KEY', '')`, no próprio controlador",
          correct: false,
          explanation:
            'Evita o `null` mas entrega uma chave vazia. O valor real continua sem ser lido.',
        },
        {
          text: 'Ler a chave com `env` num ficheiro de `config` e usar `config()` no controlador',
          correct: true,
          explanation:
            'Com a configuração em cache, o `.env` deixa de ser carregado. Os ficheiros de `config` são avaliados ao criar a cache, por isso o valor fica lá guardado.',
        },
        {
          text: 'Correr `php artisan route:cache` depois de `config:cache` para recarregar o `.env`',
          correct: false,
          explanation:
            'A cache de rotas não tem relação com variáveis de ambiente.',
        },
        {
          text: 'Copiar o `.env` para a pasta `public` para o servidor web o conseguir ler',
          correct: false,
          explanation:
            'Não resolve nada e expõe os segredos a qualquer visitante.',
        },
      ],
    },
    solution:
      'Ler a chave com `env` num ficheiro de `config` e usar `config()` no controlador.',
    reasoning:
      '`env()` só deve ser chamada dentro dos ficheiros de `config`. O resto da aplicação usa `config()`.',
  },
  {
    id: 'lbaw-treino-laravel-12',
    title: 'Apagar o comentário de outra pessoa',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      'public function destroy(Comment $comment)\n{\n    $comment->delete();\n\n    return back();\n}',
    definitionsLanguage: 'php',
    prompt:
      'A rota usa apenas o middleware `auth` e o controlador é o que se mostra. A utilizadora 5 envia um `DELETE` para um comentário do utilizador 8, com token CSRF válido. Qual é o resultado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O pedido falha com 403, porque o `auth` aplica sozinho a policy do modelo',
          correct: false,
          explanation:
            'A policy tem de ser invocada, por `Gate::authorize`, `can` ou o middleware `can`.',
        },
        {
          text: 'O pedido falha com 403, porque o binding só carrega comentários do próprio',
          correct: false,
          explanation:
            'O route model binding procura pelo id da rota, sem filtrar pelo utilizador.',
        },
        {
          text: 'O comentário é apagado, porque nada verifica a quem pertence',
          correct: true,
          explanation:
            "`auth` só garante que há sessão. O route model binding carrega qualquer comentário pelo id. Falta uma policy, por exemplo `Gate::authorize('delete', $comment)`.",
        },
        {
          text: 'O pedido falha com 419, porque o token é de um utilizador que não é o autor',
          correct: false,
          explanation:
            'O token CSRF liga o pedido à sessão de quem o envia. Não diz nada sobre a posse de registos.',
        },
      ],
    },
    solution: 'O comentário é apagado, porque nada verifica a quem pertence.',
    reasoning:
      'Esconder o botão na vista não protege nada. Cada ação sobre um registo específico precisa de autorização no servidor.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#autenticado-não-significa-autorizado',
  },
  {
    id: 'lbaw-treino-laravel-13',
    title: 'Filtros que se perdem na segunda página',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "$books = Book::when($request->query('genre'), fn ($q, $g) => $q->where('genre', $g))\n    ->paginate(20);",
    definitionsLanguage: 'php',
    prompt:
      'Em `/books?genre=poetry` a primeira página mostra só poesia. Ao clicar em "2" nos links de paginação aparecem livros de todos os géneros. Qual é a alteração mais adequada?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Acrescentar `->withQueryString()` depois de `paginate(20)`',
          correct: true,
          explanation:
            'Os links do paginador incluem só `page`. Sem `genre` no URL, o `when` não aplica o filtro. `withQueryString` mantém os restantes parâmetros.',
        },
        {
          text: 'Trocar `paginate(20)` por `get()` e cortar os resultados na vista',
          correct: false,
          explanation:
            'Carrega tudo e perde os links de paginação, sem resolver o problema de origem.',
        },
        {
          text: 'Passar o género de `when` para uma condição `where` sem verificação',
          correct: false,
          explanation:
            'Sem o parâmetro no URL o valor seria `null` e o problema continuava.',
        },
        {
          text: 'Acrescentar `@csrf` junto aos links de paginação gerados na vista',
          correct: false,
          explanation:
            'Os links são pedidos GET. O token CSRF não transporta filtros.',
        },
      ],
    },
    solution: 'Acrescentar `->withQueryString()` depois de `paginate(20)`',
    reasoning:
      'HTTP não se lembra do pedido anterior: o filtro tem de ir em cada URL.',
  },
  {
    id: 'lbaw-treino-laravel-14',
    title: 'Procurar texto em PHP',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "<?php\n$codigo = 'PT-204';\nif (strpos($codigo, 'PT') == false) {\n    echo 'invalido';\n} else {\n    echo 'valido';\n}",
    definitionsLanguage: 'php',
    prompt:
      'Em PHP 8, qual é a saída deste excerto e qual é a causa técnica desse resultado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Imprime `valido`, porque `strpos` devolve `1` para a primeira posição encontrada na string.',
          correct: false,
          explanation:
            'As posições em `strpos` começam no índice `0`, não em `1`.',
        },
        {
          text: 'Imprime `valido`, porque em PHP 8 a comparação `0 == false` deixou de ser verdadeira.',
          correct: false,
          explanation:
            'Em PHP 8 mudou a comparação entre números e strings não numéricas, mas `0 == false` continua a avaliar para `true`.',
        },
        {
          text: 'Imprime `invalido`, porque `strpos` devolve `0` e a comparação solta `0 == false` é verdadeira.',
          correct: true,
          explanation:
            "A substring `'PT'` começa na posição `0`, e com `==` o PHP avalia `0 == false` como `true`; deve usar-se `=== false`.",
        },
        {
          text: 'Gera um erro fatal de tipos, porque `strpos` devolve um inteiro comparado com um booleano.',
          correct: false,
          explanation:
            'O operador `==` faz coerção automática de tipos e nunca lança erro ao comparar inteiro com booleano.',
        },
      ],
    },
    solution:
      'Imprime `invalido`, porque `strpos` devolve `0` e a comparação solta `0 == false` é verdadeira.',
    reasoning:
      "A função `strpos` devolve o índice inteiro (a começar em 0) onde a substring ocorre, ou o booleano `false` se não existir. Com o operador de igualdade solta `==`, o inteiro `0` é considerado igual a `false`, fazendo com que uma ocorrência no início da string seja tratada como ausente. A verificação correta exige igualdade estrita: `strpos($codigo, 'PT') === false`.",
  },
  {
    id: 'lbaw-treino-laravel-15',
    title: 'Redirecionar sem permissão',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "<?php\n// Nenhuma saída foi enviada antes desta linha.\nif (!$utilizador->eAdministrador()) {\n    header('Location: /login');\n}\n$stmt = $dbh->prepare('DELETE FROM artigos WHERE id = ?');\n$stmt->execute([$id]);",
    definitionsLanguage: 'php',
    prompt:
      'Um utilizador autenticado mas sem papel de administrador envia um pedido HTTP para este script PHP. O que acontece durante a execução no servidor?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O cabeçalho `Location` é enviado na resposta, mas o `DELETE` executa na base de dados.',
          correct: true,
          explanation:
            "Sem `exit` ou `die` após `header('Location: ...')`, o interpretador PHP prossegue para as instruções seguintes e apaga o artigo antes de terminar a resposta.",
        },
        {
          text: 'O PHP recusa o cabeçalho `Location` e devolve um erro 500 antes da instrução `DELETE`.',
          correct: false,
          explanation:
            "Como não houve saída prévia, `header('Location: /login')` é aceite normalmente sem gerar erro.",
        },
        {
          text: 'O script termina na linha do `header` e o artigo permanece intacto na base de dados.',
          correct: false,
          explanation:
            'A função `header()` apenas regista o cabeçalho HTTP de resposta; não interrompe a execução do script.',
        },
        {
          text: 'O redirecionamento bloqueia o `DELETE` se o navegador seguir o endereço `/login`.',
          correct: false,
          explanation:
            'O código do servidor corre antes de o navegador receber e processar a resposta HTTP; a ação do cliente não trava o script.',
        },
      ],
    },
    solution:
      'O cabeçalho `Location` é enviado na resposta, mas o `DELETE` executa na base de dados.',
    reasoning:
      "Em PHP, `header('Location: ...')` agenda o envio de um cabeçalho HTTP de redirecionamento, mas não termina o script. Se faltar `exit;` logo a seguir a uma verificação de autorização, o servidor executa o código protegido antes de devolver a resposta, deixando uma falha grave de controlo de acesso.",
    explanation:
      '/cadeiras/lbaw/seguranca-web/#autenticado-não-significa-autorizado',
  },
  {
    id: 'lbaw-treino-laravel-16',
    title: 'Criar uma reserva com Eloquent',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "class Reserva extends Model\n{\n    protected $table = 'reservas';\n    protected $fillable = ['cliente_id', 'sala_id', 'inicio'];\n}\n\n// Tabela em PostgreSQL:\n// CREATE TABLE reservas (id SERIAL PRIMARY KEY, cliente_id INT, sala_id INT, inicio TIMESTAMP);",
    definitionsLanguage: 'php',
    prompt:
      "O que acontece ao executar `Reserva::create(['cliente_id' => 3, 'sala_id' => 2, 'inicio' => '2026-11-10 15:00'])`?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Falha, porque `inicio` precisa de um cast para data no modelo',
          correct: false,
          explanation:
            'O cast é opcional. O PostgreSQL converte o texto `2026-11-10 15:00` para `TIMESTAMP`.',
        },
        {
          text: 'Falha, porque o `INSERT` inclui `created_at` e `updated_at`',
          correct: true,
          explanation:
            'Por omissão, o Eloquent preenche essas duas colunas. Como a tabela não as tem, o PostgreSQL devolve um erro de coluna inexistente.',
        },
        {
          text: 'Grava a reserva, porque só são enviadas as colunas de `$fillable`',
          correct: false,
          explanation:
            '`$fillable` limita os atributos recebidos em `create`. As datas automáticas são acrescentadas depois, pelo próprio modelo.',
        },
        {
          text: 'Falha, porque a coluna `id` não está na lista de `$fillable`',
          correct: false,
          explanation:
            'O `id` é gerado pelo PostgreSQL através de `SERIAL` e não precisa de ser enviado.',
        },
      ],
    },
    solution: 'Falha, porque o `INSERT` inclui `created_at` e `updated_at`',
    reasoning:
      'Os modelos Eloquent têm `$timestamps = true` por omissão e escrevem `created_at` e `updated_at` em cada `create()` ou `save()`. Se o esquema não tiver essas colunas, declara `public $timestamps = false;` no modelo ou acrescenta-as à tabela.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#migração-e-modelo',
  },
  {
    id: 'lbaw-treino-laravel-17',
    title: 'Duas formas de filtrar uma relação',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "// Expressão A\n$ativasA = $curso->aulas->where('ativa', true);\n\n// Expressão B\n$ativasB = $curso->aulas()->where('ativa', true)->get();",
    definitionsLanguage: 'php',
    prompt:
      'Considere que o modelo `Curso` tem a relação `hasMany` chamada `aulas`, ainda não carregada, e existem 500 aulas desse curso na base de dados (apenas 10 ativas). Qual é a diferença entre A e B?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'B guarda automaticamente a lista filtrada em cache no modelo `$curso`, enquanto A repete a consulta.',
          correct: false,
          explanation:
            'É a propriedade dinâmica `$curso->aulas` que fica guardada nas relações carregadas do modelo; chamar o método `$curso->aulas()->get()` executa sempre uma nova consulta sem preencher essa cache.',
        },
        {
          text: 'A expressão A devolve um erro de sintaxe, porque o método `where` só existe no Query Builder.',
          correct: false,
          explanation:
            'A classe `Collection` do Laravel também implementa um método `where`, mas aplica-o em memória sobre os objetos já carregados.',
        },
        {
          text: 'Ambas executam o mesmo `SELECT` com `WHERE ativa = true` no PostgreSQL.',
          correct: false,
          explanation:
            'Aceder à propriedade `$curso->aulas` dispara primeiro o carregamento de todas as aulas sem filtro adicional.',
        },
        {
          text: 'A carrega 500 aulas e filtra em PHP; B filtra em SQL e devolve 10 linhas.',
          correct: true,
          explanation:
            '`$curso->aulas` devolve uma `Collection` com todas as linhas da relação, filtrada depois em PHP; `$curso->aulas()` devolve o construtor da relação para acrescentar `WHERE` à consulta SQL.',
        },
      ],
    },
    solution:
      'A carrega 500 aulas e filtra em PHP; B filtra em SQL e devolve 10 linhas.',
    reasoning:
      'Em Eloquent, aceder a uma relação como propriedade (`$curso->aulas`) carrega todos os registos relacionados numa `Collection` em memória, onde `->where(...)` filtra em PHP. Invocar a relação como método (`$curso->aulas()`) devolve um objeto de relação que permite encadear cláusulas SQL antes de chamar `->get()`, evitando transferir 490 registos desnecessários da base de dados.',
  },
  {
    id: 'lbaw-treino-laravel-18',
    title: 'Escolher um protótipo vertical',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    prompt:
      'Uma equipa quer validar a arquitetura com um protótipo vertical da reserva de salas. Que entrega corresponde a esse objetivo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Os ecrãs de reserva em HTML e CSS, com salas de exemplo em JavaScript',
          correct: false,
          explanation:
            'É um protótipo horizontal: mostra os ecrãs, mas só exercita a camada de interface.',
        },
        {
          text: 'Um formulário que envia a reserva ao servidor e a grava na base de dados',
          correct: true,
          explanation:
            'Tem só uma funcionalidade, mas atravessa interface, servidor e base de dados. É isso que valida a arquitetura.',
        },
        {
          text: 'O esquema de tabelas e triggers de reservas, testado com scripts SQL',
          correct: false,
          explanation:
            'Fica completa uma só camada. Não mostra que a interface e o servidor funcionam com ela.',
        },
        {
          text: 'Os controladores de reserva no servidor, a devolver respostas fixas em JSON',
          correct: false,
          explanation:
            'Exercita só a camada do servidor, sem interface nem dados reais.',
        },
      ],
    },
    solution:
      'Um formulário que envia a reserva ao servidor e a grava na base de dados.',
    reasoning:
      'Um protótipo horizontal cobre muitas funcionalidades numa só camada. Um protótipo vertical, como o de A8, implementa poucas, mas cada uma vai da interface à base de dados. Assim os problemas de integração aparecem cedo.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#validar-uma-funcionalidade-num-protótipo-vertical',
  },
  {
    id: 'lbaw-treino-laravel-19',
    title: 'Rever a especificação de uma inscrição',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "/eventos/{evento}/inscricoes:\n  post:\n    operationId: R204\n    summary: 'R204: Inscrever num evento'\n    parameters:\n      - in: path\n        name: evento\n        required: false\n        schema:\n          type: integer\n    requestBody:\n      required: true\n      content:\n        application/x-www-form-urlencoded:\n          schema:\n            type: object\n            properties:\n              lugares:\n                type: integer\n              notas:\n                type: string\n            required:\n              - lugares\n    responses:\n      '302':\n        description: Redireciona para o evento.",
    definitionsLanguage: 'yaml',
    prompt:
      'O excerto descreve a ação de inscrever alguém num evento. O validador de OpenAPI 3 rejeita-o. Que ponto tem de ser corrigido?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O parâmetro `evento`, que por estar no caminho exige `required: true`',
          correct: true,
          explanation:
            'Sem esse valor não existe URL. A norma obriga todos os parâmetros `in: path` a ter `required: true`.',
        },
        {
          text: 'O campo `notas`, que por estar em `properties` tem de constar de `required`',
          correct: false,
          explanation:
            'Só os campos obrigatórios entram em `required`. `notas` fica assim documentado como opcional.',
        },
        {
          text: 'O corpo do pedido, que por ser um `POST` exige o tipo `application/json`',
          correct: false,
          explanation:
            'O tipo depende do que o cliente envia. Um formulário HTML usa `application/x-www-form-urlencoded`.',
        },
        {
          text: 'A resposta `302`, que por ser um redirecionamento exige também um `200`',
          correct: false,
          explanation:
            'Basta haver uma resposta documentada. Uma ação que só redireciona não tem de declarar um 200.',
        },
      ],
    },
    solution:
      'O parâmetro `evento`, que por estar no caminho exige `required: true`',
    reasoning:
      'Os parâmetros de `path` fazem parte do URL, por isso são sempre obrigatórios. Os de `query` podem ser opcionais. No corpo, a obrigatoriedade declara-se com uma lista `required` que tem os nomes dos campos.',
    explanation: '/cadeiras/lbaw/http-estado/#especificar-um-recurso-web',
  },
  {
    id: 'lbaw-treino-laravel-20',
    title: 'Definir e ler um cookie',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "<?php\nsetcookie('tema', 'escuro', time() + 3600, '/');\n$atual = isset($_COOKIE['tema']) ? $_COOKIE['tema'] : 'claro';\necho $atual;",
    definitionsLanguage: 'php',
    prompt:
      'Um navegador sem cookies guardados para este domínio faz o primeiro pedido `GET` a este script PHP (sem saída prévia). Que valor é escrito na resposta desse primeiro pedido?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Escreve `escuro`, porque `setcookie` atualiza de imediato a superglobal `$_COOKIE` na memória.',
          correct: false,
          explanation:
            '`setcookie` apenas prepara o cabeçalho HTTP `Set-Cookie` da resposta; não modifica o array `$_COOKIE`.',
        },
        {
          text: 'Não escreve nada e lança um erro fatal, porque `setcookie` só pode ser usado após `session_start`.',
          correct: false,
          explanation:
            'Cookies HTTP são independentes das sessões PHP e `setcookie` não depende de `session_start`.',
        },
        {
          text: 'Escreve `escuro`, desde que o navegador aceite cookies de sessão e o domínio use HTTPS.',
          correct: false,
          explanation:
            'Mesmo quando o navegador aceita o cookie, o servidor termina a execução deste primeiro pedido antes de o cliente receber a resposta.',
        },
        {
          text: 'Escreve `claro`, porque `$_COOKIE` reflete apenas os cookies recebidos no pedido HTTP atual.',
          correct: true,
          explanation:
            "O cookie `'tema'` só é enviado ao navegador no cabeçalho `Set-Cookie` desta resposta; só aparecerá em `$_COOKIE` no pedido HTTP seguinte.",
        },
      ],
    },
    solution:
      'Escreve `claro`, porque `$_COOKIE` reflete apenas os cookies recebidos no pedido HTTP atual.',
    reasoning:
      "A superglobal `$_COOKIE` é preenchida pelo PHP no arranque do pedido a partir do cabeçalho `Cookie` enviado pelo navegador. Chamar `setcookie()` apenas acrescenta um cabeçalho `Set-Cookie` à resposta HTTP que ainda vai ser enviada. Por isso, no primeiro pedido `$_COOKIE['tema']` ainda não existe e a saída é `claro`; o valor `'escuro'` só estará presente em `$_COOKIE` a partir do pedido seguinte.",
    explanation:
      '/cadeiras/lbaw/http-estado/#http-sem-estado-e-sessões-com-estado',
  },
  {
    id: 'lbaw-treino-laravel-21',
    title: 'As etiquetas de uma receita',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    context:
      'Uma receita e as suas etiquetas têm uma relação de muitos para muitos, definida com `belongsToMany`. A receita tem as etiquetas 1 e 2.',
    definitions: '$receita->etiquetas()->sync([2, 5]);',
    definitionsLanguage: 'php',
    prompt: 'Com que etiquetas fica a receita?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Com a 2 e a 5',
          correct: true,
          explanation:
            '`sync` deixa a tabela intermédia só com os identificadores da lista: retira a 1, mantém a 2 e acrescenta a 5.',
        },
        {
          text: 'Com a 1, a 2, a 2 e a 5',
          correct: false,
          explanation:
            'Seria o resultado de `attach`, que acrescenta sem ver o que já existe, se a tabela aceitasse repetidos.',
        },
        {
          text: 'Com a 1',
          correct: false,
          explanation:
            'Seria o resultado de `detach`, que retira da receita os identificadores da lista.',
        },
        {
          text: 'Com a 1, a 2 e a 5',
          correct: false,
          explanation:
            'Seria o resultado de `syncWithoutDetaching`, que acrescenta sem retirar.',
        },
      ],
    },
    solution: 'Com a 2 e a 5.',
    reasoning:
      '`sync` recebe o estado final pretendido. É o que faz falta num formulário de edição, em que a pessoa marca e desmarca etiquetas. O Laravel compara a lista com a tabela intermédia e faz só as inserções e remoções necessárias.',
  },
  {
    id: 'lbaw-treino-laravel-22',
    title: 'Aviso depois de criar um artigo',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "return redirect('/artigos')->with('sucesso', 'Artigo criado.');",
    definitionsLanguage: 'php',
    prompt:
      "A página `/artigos` mostra `session('sucesso')` quando existe. A pessoa cria um artigo, vê a lista e recarrega a página. O que acontece ao aviso?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Aparece na primeira vez e desaparece ao recarregar',
          correct: true,
          explanation:
            '`with` guarda o valor na sessão só para o pedido seguinte. O recarregamento já é outro pedido.',
        },
        {
          text: 'Aparece das duas vezes, porque o texto vai no URL',
          correct: false,
          explanation:
            'O redirecionamento só leva o endereço `/artigos`. O texto fica no servidor, na sessão.',
        },
        {
          text: 'Não aparece, porque `with` só passa dados a vistas',
          correct: false,
          explanation:
            '`view(...)->with` passa dados à vista. Num redirecionamento, `with` escreve na sessão.',
        },
        {
          text: 'Aparece das duas vezes, até a pessoa sair da conta',
          correct: false,
          explanation:
            'Seria assim com `session()->put`, que guarda o valor até ser retirado ou a sessão acabar.',
        },
      ],
    },
    solution: 'Aparece na primeira vez e desaparece ao recarregar.',
    reasoning:
      'O redirecionamento obriga a um pedido novo, e HTTP não passa variáveis de um pedido para o outro. A sessão resolve isso: um valor flash dura até ao fim do pedido seguinte e depois é apagado.',
    explanation:
      '/cadeiras/lbaw/http-estado/#http-sem-estado-e-sessões-com-estado',
  },
  {
    id: 'lbaw-treino-laravel-23',
    title: 'A agenda por ano e mês',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "Route::get('/agenda/{ano}/{mes?}', [AgendaController::class, 'index'])\n    ->where(['ano' => '[0-9]{4}', 'mes' => '[0-9]{2}']);",
    definitionsLanguage: 'php',
    prompt: 'Que URL é tratado por esta rota?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`/agenda/2026/5`',
          correct: false,
          explanation:
            'Quando o mês existe, tem de ter dois algarismos. Seria preciso `05`.',
        },
        {
          text: '`/agenda/2026/05/12`',
          correct: false,
          explanation:
            'A rota tem no máximo dois parâmetros. O último segmento fica a mais.',
        },
        {
          text: '`/agenda/2026`',
          correct: true,
          explanation:
            'O ano tem quatro algarismos e o mês é opcional, por causa do `?` em `{mes?}`.',
        },
        {
          text: '`/agenda/26/05`',
          correct: false,
          explanation: 'O ano tem de ter exatamente quatro algarismos.',
        },
      ],
    },
    solution: '`/agenda/2026`',
    reasoning:
      'As expressões de `where` têm de corresponder ao segmento inteiro, não só a uma parte. Um parâmetro com `?` pode faltar, e o controlador deve ter um valor por omissão para ele. Se nenhuma rota servir, o Laravel responde com 404.',
  },
  {
    id: 'lbaw-treino-laravel-24',
    title: 'A página de artigos e o layout',
    source: 'Pergunta própria · Média',
    topic: 'laravel',
    definitions:
      "{{-- layouts/app.blade.php --}}\n<body>\n  <main>@yield('conteudo')</main>\n</body>\n\n{{-- artigos/index.blade.php --}}\n@extends('layouts.app')\n\n@section('content')\n  <h1>Artigos</h1>\n@endsection",
    definitionsLanguage: 'html',
    prompt: 'O que aparece ao abrir a página de artigos?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O layout com o `main` vazio, sem nenhum erro',
          correct: true,
          explanation:
            'O layout pede a secção `conteudo`, que a página não define. O Blade não escreve nada nesse lugar.',
        },
        {
          text: 'O layout e o `h1` a seguir, já fora do `body`',
          correct: false,
          explanation:
            'O conteúdo de uma `@section` só aparece onde for pedido. Não é escrito a seguir ao layout.',
        },
        {
          text: 'O layout com o `h1` dentro do `main`, como previsto',
          correct: false,
          explanation:
            'O nome da secção é `content` e o do `@yield` é `conteudo`. O Blade só os liga quando são iguais.',
        },
        {
          text: 'Um erro a dizer que a secção `content` não existe',
          correct: false,
          explanation:
            'A secção existe, mas ninguém a pede. O Blade não verifica se todas as secções são usadas.',
        },
      ],
    },
    solution: 'O layout com o `main` vazio, sem nenhum erro.',
    reasoning:
      '`@extends` escolhe o layout e `@section` guarda um bloco com um nome. `@yield` escreve o bloco com esse nome ou, se ele faltar, o valor por omissão, que é vazio. Um nome trocado não dá erro, por isso uma página em branco com o layout certo é um sinal típico.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#blade-gerar-uma-vista',
  },
  {
    id: 'lbaw-treino-laravel-25',
    title: 'Um limite para a quantidade',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "$data = $request->validate([\n    'quantity' => 'required|max:10',\n]);",
    definitionsLanguage: 'php',
    prompt:
      'O formulário envia `quantity=500`. O que acontece com esta validação?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Falha, porque o Laravel reconhece os dígitos e compara o número 500 com 10',
          correct: false,
          explanation:
            'O conteúdo parecer numérico não basta. Só as regras `numeric`, `integer` ou `decimal` fazem `max` comparar valores.',
        },
        {
          text: 'Passa, mas o Laravel trunca o valor para 10 antes de o entregar ao controlador',
          correct: false,
          explanation:
            'A validação nunca altera os valores. Aceita ou rejeita.',
        },
        {
          text: 'Falha, porque os campos de um formulário chegam como texto e `max` rejeita texto',
          correct: false,
          explanation:
            '`max` aceita texto e, nesse caso, limita o comprimento.',
        },
        {
          text: 'Passa, porque sem uma regra numérica o `max:10` mede o número de caracteres',
          correct: true,
          explanation:
            '`max` depende do tipo declarado. Sem `numeric` ou `integer`, o valor é tratado como texto e `"500"` tem 3 caracteres, menos que 10.',
        },
      ],
    },
    solution:
      'Passa, porque sem uma regra numérica o `max:10` mede o número de caracteres.',
    reasoning:
      '`min`, `max`, `size` e `between` mudam de significado com o tipo: valor para números, comprimento para texto, elementos para arrays e kilobytes para ficheiros. Aqui faltava `integer`.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#um-post-que-falha-a-validação',
  },
  {
    id: 'lbaw-treino-laravel-26',
    title: 'Pesquisa dentro dos meus documentos',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "Document::where('owner_id', Auth::id())\n    ->where('title', 'ilike', \"%$term%\")\n    ->orWhere('body', 'ilike', \"%$term%\")\n    ->get();",
    definitionsLanguage: 'php',
    prompt:
      'A intenção é pesquisar, no título ou no corpo, apenas os documentos do utilizador com sessão iniciada. Que documentos devolve o código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Os do utilizador com o termo no título e os de qualquer pessoa com o termo no corpo',
          correct: true,
          explanation:
            'O SQL fica `owner_id = ? and title ilike ? or body ilike ?`. Como `AND` liga mais do que `OR`, o segundo ramo não tem filtro de dono.',
        },
        {
          text: 'Apenas os do utilizador que tenham o termo no título e também no corpo',
          correct: false,
          explanation: '`orWhere` gera um `OR`, não um `AND`.',
        },
        {
          text: 'Apenas os documentos do utilizador que tenham o termo no título ou então no corpo',
          correct: false,
          explanation:
            'Seria o resultado com os dois filtros de texto agrupados numa closure: `where(function ($q) { ... })`.',
        },
        {
          text: 'Os do utilizador e os de qualquer pessoa com o termo no título ou no corpo',
          correct: false,
          explanation:
            'O primeiro ramo do `OR` é `owner_id and title`, por isso os documentos do utilizador não entram sem o termo.',
        },
      ],
    },
    solution:
      'Os do utilizador com o termo no título e os de qualquer pessoa com o termo no corpo.',
    reasoning:
      'Encadear `orWhere` não cria parênteses. Para combinar um filtro de autorização com alternativas, as alternativas têm de ir numa closure, ou há fuga de dados.',
  },
  {
    id: 'lbaw-treino-laravel-27',
    title: 'Uma lista filtrada que chega ao JavaScript',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "$products = Product::orderBy('id')->get()\n    ->filter(fn ($p) => $p->stock > 0);\n\nreturn response()->json($products);",
    definitionsLanguage: 'php',
    prompt:
      'O script do cliente faz `data.forEach(...)` sobre esta resposta e falha. O primeiro produto não tem stock e os outros dois têm. Porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`response()->json` envolve qualquer coleção numa chave `data` que o script tem de ler',
          correct: false,
          explanation:
            'Essa chave aparece com API Resources ou paginação, não com uma coleção simples.',
        },
        {
          text: '`json` devolve texto e o script tem de chamar `JSON.parse` duas vezes sobre ele',
          correct: false,
          explanation:
            'A resposta é codificada uma única vez. `response.json()` no cliente chega.',
        },
        {
          text: '`filter` mantém as chaves 1 e 2, por isso o JSON gerado é um objeto e não um array',
          correct: true,
          explanation:
            'A coleção preserva os índices originais. Um array PHP que não começa em 0 ou tem saltos é codificado como `{"1": ..., "2": ...}`, e um objeto não tem `forEach`. Resolve-se com `->values()`.',
        },
        {
          text: '`filter` devolve uma consulta por executar, por isso o JSON descreve a consulta',
          correct: false,
          explanation:
            'Depois de `get()` já há uma coleção em memória e `filter` trabalha sobre ela.',
        },
      ],
    },
    solution:
      '`filter` mantém as chaves 1 e 2, por isso o JSON gerado é um objeto e não um array.',
    reasoning:
      'Em JSON, um array só existe se as chaves forem 0, 1, 2 e assim por diante. `values()` volta a numerar a coleção depois de `filter`, `reject` ou `sortBy`.',
  },
  {
    id: 'lbaw-treino-laravel-28',
    title: 'Um formulário enviado com fetch',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "const r = await fetch('/categorias', {\n  method: 'POST',\n  headers: { 'X-CSRF-TOKEN': token },\n  body: new FormData(formulario)\n});\n\nif (!r.ok) {\n  alert('Não foi possível gravar: ' + r.status);\n} else {\n  const categoria = await r.json();\n  mostrar(categoria);\n}",
    definitionsLanguage: 'javascript',
    prompt:
      "O pedido parte da página `/categorias/nova`, com o campo `nome` vazio, e o controlador faz `$request->validate(['nome' => 'required'])`. O pedido leva a sessão e o token CSRF válidos, sem outros cabeçalhos definidos no `fetch`. Com o tratamento de erros por omissão do Laravel, o que acontece no cliente?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`r.ok` é falso e o `alert` mostra que a gravação falhou, com o código 422',
          correct: false,
          explanation:
            'Seria assim com `Accept: application/json`. Sem esse cabeçalho, o Laravel trata o pedido como um formulário normal.',
        },
        {
          text: '`r.ok` é falso, porque o `fetch` recebe o 302 e não segue redirecionamentos',
          correct: false,
          explanation:
            'Por omissão o `fetch` segue redirecionamentos. O código vê a resposta final e não o 302.',
        },
        {
          text: '`r.ok` é verdadeiro e `r.json()` falha ao receber uma página HTML',
          correct: true,
          explanation:
            'Sem pedir JSON, a validação responde com um redirecionamento. O `fetch` segue-o e recebe a página do formulário com 200.',
        },
        {
          text: '`r.ok` é verdadeiro e `r.json()` devolve a lista dos erros de validação',
          correct: false,
          explanation:
            'Os erros ficam guardados na sessão para a vista os mostrar. A resposta final é HTML e não JSON.',
        },
      ],
    },
    solution:
      '`r.ok` é verdadeiro e `r.json()` falha ao receber uma página HTML.',
    reasoning:
      'Se o pedido aceita JSON, a validação falhada dá 422 com os erros. Caso contrário, o Laravel guarda os erros na sessão e redireciona para a página anterior. O `fetch` segue esse redirecionamento e o insucesso parece um 200. Em pedidos AJAX, envia `Accept: application/json`.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#um-post-que-falha-a-validação',
  },
  {
    id: 'lbaw-treino-laravel-29',
    title: 'self e static',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "<?php\nclass ModeloBase {\n    protected static $tabela = 'base';\n\n    public static function origem() {\n        return self::$tabela . ':' . static::$tabela;\n    }\n}\n\nclass Encomenda extends ModeloBase {\n    protected static $tabela = 'encomendas';\n}\n\necho Encomenda::origem();",
    definitionsLanguage: 'php',
    prompt:
      'Em PHP 8, qual é a saída produzida por `echo Encomenda::origem();`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`encomendas:base`, porque `self` resolve-se em tempo de execução e `static` em tempo de compilação.',
          correct: false,
          explanation:
            'Os papéis estão trocados: `self::` liga-se à classe declarante e `static::` resolve-se em tempo de execução pela classe invocada.',
        },
        {
          text: '`base:encomendas`, pois `self` liga-se à classe declarante e `static` à invocada.',
          correct: true,
          explanation:
            '`self::` resolve-se estaticamente para `ModeloBase` (onde `origem()` existe), enquanto `static::` usa ligação estática tardia e resolve-se para `Encomenda`.',
        },
        {
          text: '`encomendas:encomendas`, porque a propriedade `$tabela` foi redefinida na subclasse `Encomenda`.',
          correct: false,
          explanation:
            'A redefinição na subclasse é vista por `static::$tabela`, mas `self::$tabela` permanece ligado a `ModeloBase`.',
        },
        {
          text: '`base:base`, porque `origem` não foi reescrito na subclasse `Encomenda`.',
          correct: false,
          explanation:
            'Precisamente para contornar essa limitação de `self::`, o PHP fornece `static::` (late static binding).',
        },
      ],
    },
    solution:
      '`base:encomendas`, pois `self` liga-se à classe declarante e `static` à invocada.',
    reasoning:
      'Em PHP, `self::` referencia sempre a classe onde o método está escrito (`ModeloBase`), mesmo quando herdado e chamado a partir de uma subclasse. Já `static::` implementa ligação estática tardia (late static binding), resolvendo a classe efetivamente invocada em tempo de execução (`Encomenda`). Este mecanismo é muito usado em frameworks como Eloquent para métodos estáticos definidos numa classe base `Model`.',
  },
  {
    id: 'lbaw-treino-laravel-30',
    title: 'Consultas com relações carregadas',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "// Controlador\n$encomendas = Encomenda::with('cliente')->get();\nreturn view('encomendas.index', ['encomendas' => $encomendas]);\n\n// Vista Blade\n@foreach ($encomendas as $e)\n  <li>{{ $e->cliente->nome }} ({{ $e->itens->count() }} itens)</li>\n@endforeach",
    definitionsLanguage: 'php',
    prompt:
      'Existem 25 encomendas na base de dados, todas com um cliente associado, e nenhuma consulta extra está em cache. Quantas consultas SQL são executadas para renderizar esta página?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2 consultas: 1 para as encomendas e 1 para os clientes e os itens em conjunto',
          correct: false,
          explanation:
            'O Eloquent só carrega antecipadamente as relações pedidas em `with(...)`, com uma consulta por relação. `itens` não foi pedida.',
        },
        {
          text: '3 consultas: 1 para as encomendas, 1 para os clientes e 1 para contar os itens',
          correct: false,
          explanation:
            'Seria possível se `itens` fosse carregada com `with`. Aqui, `$e->itens` carrega a relação de cada encomenda em separado.',
        },
        {
          text: '51 consultas: 1 para as encomendas, 25 para os clientes e 25 para os itens',
          correct: false,
          explanation:
            "Seria o resultado sem `with('cliente')`. Com ele, os clientes chegam numa só consulta.",
        },
        {
          text: '27 consultas: 1 para as encomendas, 1 para os clientes e 25 para os itens',
          correct: true,
          explanation:
            "`with('cliente')` carrega os clientes com um só `WHERE id IN (...)`. `itens` não foi pré-carregada e dá uma consulta por encomenda.",
        },
      ],
    },
    solution:
      '27 consultas: 1 para as encomendas, 1 para os clientes e 25 para os itens.',
    reasoning:
      "`Encomenda::with('cliente')->get()` executa 2 consultas. Depois, cada `$e->itens` carrega a relação dessa encomenda, o que soma mais 25. `with('itens')` reduz o total para 3. `withCount('itens')` reduz para 2 e evita trazer os itens para memória.",
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#orm-e-o-problema-n1',
  },
  {
    id: 'lbaw-treino-laravel-31',
    title: 'Login com outra coluna',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "// Modelo Utilizador sobrescreve getAuthPassword() para devolver $this->password_hash\n$ok = Auth::attempt([\n    'email' => $request->input('email'),\n    'password_hash' => $request->input('palavra_passe'),\n]);",
    definitionsLanguage: 'php',
    prompt:
      'A tabela `utilizadores` guarda o hash bcrypt na coluna `password_hash`, e o modelo `Utilizador` implementa `getAuthPassword()` devolvendo `$this->password_hash`. Porque falha esta chamada a `Auth::attempt()` mesmo com credenciais certas?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Porque `Auth::attempt()` só funciona quando a tabela se chama `users` e a coluna `password`.',
          correct: false,
          explanation:
            "O Laravel permite personalizar tabela e nome da coluna do hash no modelo; o nome fixo é apenas a chave `'password'` no array passado a `attempt()`.",
        },
        {
          text: "Porque `EloquentUserProvider::validateCredentials()` procura a chave `'password'` nas credenciais.",
          correct: true,
          explanation:
            "O provider usa `getAuthPassword()` para ler a coluna da base de dados, mas no array de credenciais lê sempre `$credentials['password']` em texto limpo.",
        },
        {
          text: 'Porque falta aplicar `Hash::make()` ao valor antes de o passar ao array de `Auth::attempt()`.',
          correct: false,
          explanation:
            '`Auth::attempt()` exige a palavra-passe em texto limpo para a comparar com `Hash::check`; passar um novo hash falharia sempre devido ao salt aleatório.',
        },
        {
          text: 'Porque o `EloquentUserProvider` compara `password_hash` em SQL diretamente em texto limpo.',
          correct: false,
          explanation:
            "`retrieveByCredentials()` ignora chaves que contêm a substring `'password'`, pelo que não gera `WHERE password_hash = ...`.",
        },
      ],
    },
    solution:
      "Porque `EloquentUserProvider::validateCredentials()` procura a chave `'password'` nas credenciais.",
    reasoning:
      "No `EloquentUserProvider` do Laravel, `retrieveByCredentials()` exclui da cláusula `WHERE` todas as chaves cujo nome contenha `'password'` e usa as restantes (como `'email'`) para encontrar o utilizador. Em seguida, `validateCredentials()` lê especificamente `$credentials['password']` e valida-o contra `$user->getAuthPassword()` com o hasher. Assim, mesmo quando a coluna na base de dados se chama `password_hash`, a chave no array de `Auth::attempt()` tem de continuar a ser `'password'` com a palavra-passe em claro.",
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#entrar-e-proteger-rotas',
  },
  {
    id: 'lbaw-treino-laravel-32',
    title: 'Ação ou recurso AJAX',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "paths:\n  /api/favoritos:\n    post:\n      operationId: R305\n      summary: 'R305: Alternar favorito (AJAX)'\n      responses:\n        '302':\n          description: 'Redireciona para /login ou /artigos.'",
    definitionsLanguage: 'yaml',
    prompt:
      'Um script chama este endpoint com `fetch` e precisa de saber se o favorito foi alterado ou se a sessão expirou. Que alteração ao contrato, seguida também na implementação, resolve o problema?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Responder `200` com JSON no sucesso e `401` quando a sessão expirou',
          correct: true,
          explanation:
            'O script recebe diretamente o resultado: lê `response.status` e, no sucesso, o corpo JSON.',
        },
        {
          text: 'Manter o `302` e juntar-lhe um corpo JSON com o resultado da operação',
          correct: false,
          explanation:
            'Por omissão, o `fetch` segue o `302` e só entrega a resposta final. O corpo do redirecionamento não chega ao script.',
        },
        {
          text: 'Trocar o `302` por `303`, para o script ler o estado do redirecionamento',
          correct: false,
          explanation:
            'O `fetch` também segue o `303`. O script continua a receber só a página final.',
        },
        {
          text: 'Trocar o `POST` por `GET`, para o `fetch` não seguir o redirecionamento',
          correct: false,
          explanation:
            'O `fetch` segue redirecionamentos nos dois métodos. Além disso, um `GET` não deve alterar dados.',
        },
      ],
    },
    solution:
      'Responder `200` com JSON no sucesso e `401` quando a sessão expirou.',
    reasoning:
      'Uma ação de formulário responde com um redirecionamento porque o navegador vai mostrar outra página. Num pedido AJAX, o `fetch` segue o `302` e o script recebe o HTML de `/login` ou `/artigos` com estado 200. Por isso o contrato deve declarar o estado de cada resultado e o formato do corpo.',
    explanation: '/cadeiras/lbaw/http-estado/#especificar-um-recurso-web',
  },
  {
    id: 'lbaw-treino-laravel-33',
    title: 'Somar com uma função anónima',
    source: 'Pergunta própria · Difícil',
    topic: 'laravel',
    definitions:
      "$total = 10;\n$somar = function ($n) use ($total) {\n    $total += $n;\n    return $total;\n};\n\necho $somar(5), ' ', $somar(5), ' ', $total;",
    definitionsLanguage: 'php',
    prompt: 'O que mostra este código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`15 20 10`',
          correct: false,
          explanation:
            'A cópia não guarda o valor entre chamadas. A segunda chamada volta a começar em 10.',
        },
        {
          text: '`15 15 15`',
          correct: false,
          explanation:
            'A soma altera só a variável local da função. O `$total` de fora continua em 10.',
        },
        {
          text: '`15 20 20`',
          correct: false,
          explanation:
            'Seria o resultado com `use (&$total)`, que partilha a mesma variável dentro e fora.',
        },
        {
          text: '`15 15 10`',
          correct: true,
          explanation:
            '`use ($total)` copia o valor 10 quando a função é criada. Cada chamada parte dessa cópia, e o `$total` de fora não muda.',
        },
      ],
    },
    solution: '`15 15 10`',
    reasoning:
      'Uma função anónima em PHP só vê as variáveis de fora que estão em `use`, e recebe-as por valor. Isto aparece muito no Laravel, por exemplo em `where(function ($q) use ($termo) { ... })`. As funções com `fn` capturam automaticamente, mas também por valor.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#ler-o-âmbito-de-uma-variável-em-php',
  },
];
