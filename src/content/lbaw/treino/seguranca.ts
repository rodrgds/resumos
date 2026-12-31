import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoSeguranca: ExamQuestion[] = [
  {
    id: 'lbaw-treino-seguranca-01',
    title: 'Tabela de contas exposta',
    source: 'Pergunta própria · Fácil',
    topic: 'seguranca',
    context:
      "A aplicação guardou `hash('sha256', $palavraPasse)`. Mostram-se os primeiros carateres de cada hash. Os valores completos da Ana e do Rui também são iguais:\n\n| utilizador | hash |\n| --- | --- |\n| ana | `1407f074bbae...` |\n| rui | `1407f074bbae...` |\n| eva | `b13833635837...` |",
    prompt: 'O que consegue concluir quem obtiver esta tabela?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A Eva tem a palavra-passe mais comprida',
          correct: false,
          explanation:
            'O SHA-256 tem sempre o mesmo tamanho, seja qual for o comprimento da entrada.',
        },
        {
          text: 'A Ana e o Rui têm o mesmo salt aleatório',
          correct: false,
          explanation:
            'Não foi usado salt: o hash foi calculado só com a palavra-passe.',
        },
        {
          text: 'O Rui e a Eva têm palavras-passe parecidas',
          correct: false,
          explanation:
            'O hash não conserva semelhanças. Mudar um caráter altera o resultado por completo.',
        },
        {
          text: 'A Ana e o Rui têm a mesma palavra-passe',
          correct: true,
          explanation:
            'A mesma entrada dá o mesmo SHA-256. Sem um salt por conta, palavras-passe iguais ficam visíveis.',
        },
      ],
    },
    solution: 'A Ana e o Rui têm a mesma palavra-passe.',
    reasoning:
      'Um salt diferente em cada conta faz com que palavras-passe iguais tenham hashes diferentes e inutiliza tabelas pré-calculadas. `password_hash` gera o salt e guarda-o no próprio hash. Usa também um algoritmo lento, ao contrário do SHA-256.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#palavras-passe-e-fixação-de-sessão',
  },
  {
    id: 'lbaw-treino-seguranca-02',
    title: 'O que muda com HTTPS',
    source: 'Pergunta própria · Fácil',
    topic: 'seguranca',
    prompt:
      'Uma aplicação passa de HTTP para HTTPS. Que problema fica resolvido?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Alguém autenticado muda o id no URL e lê a encomenda de outra pessoa',
          correct: false,
          explanation:
            'É uma falha de autorização. O pedido chega cifrado, mas o servidor continua a responder-lhe.',
        },
        {
          text: 'Alguém na mesma rede lê o cookie de sessão que segue nos pedidos',
          correct: true,
          explanation:
            'O HTTPS cifra o conteúdo do pedido, incluindo os cabeçalhos com cookies.',
        },
        {
          text: 'Alguém publica um comentário com um script que corre nos visitantes',
          correct: false,
          explanation:
            'É XSS. O HTTPS entrega o script intacto e em segurança a cada visitante.',
        },
        {
          text: 'Alguém escreve SQL na caixa de pesquisa e altera a consulta feita',
          correct: false,
          explanation:
            'É injeção de SQL. O texto é decifrado no servidor e chega na mesma à consulta.',
        },
      ],
    },
    solution:
      'Alguém na mesma rede lê o cookie de sessão que segue nos pedidos.',
    reasoning:
      'O HTTPS protege os dados em trânsito e confirma a identidade do servidor. Não avalia se o pedido é legítimo nem se o conteúdo é perigoso. Essas defesas pertencem à aplicação.',
    explanation: '/cadeiras/lbaw/http-estado/#origem-cors-e-https',
  },
  {
    id: 'lbaw-treino-seguranca-03',
    title: 'Uma página de erro com demasiada informação',
    source: 'Pergunta própria · Fácil',
    topic: 'seguranca',
    prompt:
      'No site público feito em Laravel, um erro mostra a consulta SQL, excertos do código e a configuração. Que definição do ambiente deve mudar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`LOG_LEVEL=error`',
          correct: false,
          explanation:
            'Decide que mensagens entram no registo do servidor. A página de erro continua igual.',
        },
        {
          text: '`APP_DEBUG=false`',
          correct: true,
          explanation:
            'Com `false`, quem visita o site vê uma página de erro genérica. Os detalhes ficam só nos registos.',
        },
        {
          text: '`SESSION_DRIVER=file`',
          correct: false,
          explanation:
            'Diz onde ficam guardadas as sessões. Não tem relação com as páginas de erro.',
        },
        {
          text: '`APP_URL=https://...`',
          correct: false,
          explanation:
            'Define o endereço base usado para gerar ligações. Não muda o que aparece num erro.',
        },
      ],
    },
    solution: '`APP_DEBUG=false`',
    reasoning:
      'As mensagens detalhadas ajudam durante o desenvolvimento, mas em produção revelam nomes de tabelas, caminhos e versões a quem procura falhas. Em produção, o erro completo vai para o registo e a pessoa vê uma mensagem simples.',
    explanation:
      '/cadeiras/lbaw/aplicacao-laravel/#resposta-e-proteção-de-dados',
  },
  {
    id: 'lbaw-treino-seguranca-04',
    title: 'Comentários com parágrafos',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    prompt:
      'Uma equipa quer manter as quebras de linha de um comentário escrito por utilizadores. Usa `{!! nl2br($texto) !!}` numa vista Blade. Que alternativa mostra as quebras sem permitir XSS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`{!! nl2br(trim($texto)) !!}`',
          correct: false,
          explanation:
            '`trim` só retira espaços nas pontas. Um `<script>` continua a chegar ao HTML.',
        },
        {
          text: '`{!! nl2br(e($texto)) !!}`',
          correct: true,
          explanation:
            'Primeiro `e()` escapa o texto do utilizador e só depois `nl2br` acrescenta os `<br>`, que são o único HTML.',
        },
        {
          text: '`{{ nl2br($texto) }}`',
          correct: false,
          explanation:
            'É seguro, mas `{{ }}` escapa os `<br>` e as quebras deixam de funcionar.',
        },
        {
          text: '`{!! e(nl2br($texto)) !!}`',
          correct: false,
          explanation:
            'A ordem está trocada: também escapa os `<br>`, que aparecem como texto.',
        },
      ],
    },
    solution: '`{!! nl2br(e($texto)) !!}`',
    reasoning:
      'Escapa primeiro os dados não confiáveis e acrescenta depois a marcação controlada pela aplicação.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#xss-o-contexto-decide-a-codificação',
  },
  {
    id: 'lbaw-treino-seguranca-05',
    title: 'Um nome de utilizador com HTML',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    definitions:
      "const resposta = await fetch('/comentarios?artigo=4');\nconst comentarios = await resposta.json();\n\nfor (const c of comentarios) {\n  lista.innerHTML += `<li><strong>${c.nome}</strong></li>`;\n}",
    definitionsLanguage: 'javascript',
    prompt:
      'Um utilizador escolheu o nome `<img src=x onerror=alert(1)>`. O servidor devolve-o com `response()->json(...)` e as vistas Blade usam sempre `{{ }}`. O que acontece quando outro utilizador abre a lista de comentários?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O `onerror` é executado, porque `innerHTML` interpreta o nome como HTML',
          correct: true,
          explanation:
            'O nome chega intacto ao JavaScript e é inserido como marcação. A imagem falha e o código corre.',
        },
        {
          text: 'O nome aparece como texto, porque o formato JSON não transporta HTML',
          correct: false,
          explanation:
            'O JSON transporta qualquer texto. Mesmo que `<` siga como `\\u003C`, `json()` repõe o carácter original.',
        },
        {
          text: 'O nome é ignorado, porque `innerHTML` só aceita elementos sem atributos',
          correct: false,
          explanation:
            '`innerHTML` aceita elementos com atributos. Não executa `<script>` inserido assim, mas os eventos funcionam.',
        },
        {
          text: 'O nome aparece como texto, porque as chavetas do Blade o codificaram',
          correct: false,
          explanation:
            'O Blade só trata o que passa por uma vista. Esta resposta JSON não passa por nenhuma.',
        },
      ],
    },
    solution:
      'O `onerror` é executado, porque `innerHTML` interpreta o nome como HTML.',
    reasoning:
      'A codificação depende do sítio onde o valor é inserido. Num conteúdo criado por JavaScript, a proteção tem de estar no JavaScript: cria o elemento e atribui o nome com `textContent`. A regra "usamos sempre `{{ }}`" deixa de bastar logo que parte da página é construída a partir de JSON.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#xss-o-contexto-decide-a-codificação',
  },
  {
    id: 'lbaw-treino-seguranca-06',
    title: 'O preço que vem do formulário',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    definitions:
      "$dados = $request->validate([\n    'bilhete_id' => 'required|exists:bilhete,id',\n    'preco' => 'required|numeric',\n]);\n\nCompra::create([\n    'cliente_id' => $request->user()->id,\n    'bilhete_id' => $dados['bilhete_id'],\n    'valor' => $dados['preco'],\n]);",
    definitionsLanguage: 'php',
    prompt:
      'O formulário de compra tem um campo escondido com o preço do bilhete e o controlador grava o valor recebido. Um cliente comprou por 0,01 euros um bilhete de 40 euros. Que alteração elimina a causa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Trocar o campo escondido por um campo visível com `readonly`',
          correct: false,
          explanation:
            '`readonly` só limita a edição na página. O pedido pode ser alterado com as ferramentas do navegador.',
        },
        {
          text: 'Acrescentar `@csrf` ao formulário e verificar o token no servidor',
          correct: false,
          explanation:
            'O token impede que outro site envie o pedido pelo cliente. Aqui é o próprio cliente que altera o valor.',
        },
        {
          text: 'Validar o preço no servidor com a regra `numeric|min:0.01`',
          correct: false,
          explanation:
            'O valor 0,01 é numérico e cumpre o mínimo. Validar o formato não prova que é o preço certo.',
        },
        {
          text: 'Calcular o preço a partir do bilhete guardado na base de dados',
          correct: true,
          explanation:
            'O servidor usa um valor que o cliente não controla. O campo pode ficar para mostrar o preço, mas não decide a cobrança.',
        },
      ],
    },
    solution: 'Calcular o preço a partir do bilhete guardado na base de dados.',
    reasoning:
      'Tudo o que vem no pedido pode ser alterado: campos escondidos, `readonly`, opções de um `select` e parâmetros do URL. O cliente deve enviar o bilhete que quer e o servidor decide quanto custa. Se o preço puder mudar entre ver e comprar, o valor enviado serve apenas para comparar com o atual e pedir nova confirmação.',
  },
  {
    id: 'lbaw-treino-seguranca-07',
    title: 'Pedidos vindos de outro site',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    context:
      'O utilizador tem sessão iniciada em `loja.example`, que respondeu com este cabeçalho:',
    definitions:
      'Set-Cookie: sessao=8c1f; Path=/; Secure; HttpOnly; SameSite=Lax',
    definitionsLanguage: 'text',
    prompt:
      'Que pedido, iniciado por uma página em `outro.example`, leva o cookie de sessão?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um `fetch` com `credentials: "include"` para `https://loja.example/conta`',
          correct: false,
          explanation:
            'A opção pede o envio de credenciais, mas não ultrapassa a restrição `SameSite` do cookie.',
        },
        {
          text: 'Uma imagem com `src="https://loja.example/conta"`',
          correct: false,
          explanation:
            'É um GET, mas a imagem é um recurso da página e não uma navegação de topo. O cookie não segue.',
        },
        {
          text: 'Um clique num link para `https://loja.example/conta`',
          correct: true,
          explanation:
            'É uma navegação de topo com GET, o caso entre sites que `Lax` permite.',
        },
        {
          text: 'Um formulário enviado por POST para `https://loja.example/conta`',
          correct: false,
          explanation:
            'Há navegação de topo, mas `Lax` só a permite com métodos seguros como GET.',
        },
      ],
    },
    solution: 'Um clique num link para `https://loja.example/conta`',
    reasoning:
      'Com `SameSite=Lax`, o cookie só acompanha pedidos de outro site quando a pessoa navega para lá com um método seguro. Isso trava muitos ataques CSRF por POST. Não protege uma rota GET que altere dados, por isso o token CSRF e os métodos certos continuam a ser precisos.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#csrf-a-sessão-é-enviada-automaticamente',
  },
  {
    id: 'lbaw-treino-seguranca-08',
    title: 'Uma sessão conhecida de antemão',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    prompt:
      'Que medida impede o atacante de usar a conta da vítima no último passo?',
    diagram: {
      kind: 'mermaid',
      source:
        'sequenceDiagram\n  participant A as Atacante\n  participant S as Servidor\n  participant V as Vítima\n  A->>S: GET /login\n  S-->>A: cookie sessao=abc\n  A->>V: faz o navegador usar sessao=abc\n  V->>S: POST /login com sessao=abc\n  S-->>V: autenticada, mantém sessao=abc\n  A->>S: GET /conta com sessao=abc',
      alt: 'Sequência entre atacante, servidor e vítima. O atacante pede a página de login e recebe a sessão abc. Faz o navegador da vítima usar abc. A vítima autentica-se com abc e o servidor mantém esse identificador. O atacante pede a página da conta com abc.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Gerar um novo identificador de sessão logo após a autenticação',
          correct: true,
          explanation:
            'O identificador `abc` deixa de corresponder à sessão autenticada. O atacante fica com um valor inútil.',
        },
        {
          text: 'Servir o formulário e a autenticação da vítima através de HTTPS',
          correct: false,
          explanation:
            'Impede a escuta na rede. Aqui o identificador não é escutado, é conhecido desde o início.',
        },
        {
          text: 'Guardar a palavra-passe da vítima com bcrypt em vez de SHA-256',
          correct: false,
          explanation:
            'Protege as palavras-passe se a base de dados for exposta. Este ataque não precisa da palavra-passe.',
        },
        {
          text: 'Marcar o cookie de sessão com o atributo `HttpOnly` no servidor',
          correct: false,
          explanation:
            'Impede scripts de ler o cookie, mas o atacante já conhece o identificador porque foi ele a escolhê-lo.',
        },
      ],
    },
    solution: 'Gerar um novo identificador de sessão logo após a autenticação.',
    reasoning:
      'É um ataque de fixação de sessão. O atacante não rouba um identificador: faz a vítima autenticar-se num que ele já conhece. Em Laravel, `$request->session()->regenerate()` após o login corta essa ligação.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#palavras-passe-e-fixação-de-sessão',
  },
  {
    id: 'lbaw-treino-seguranca-09',
    title: 'Um campo que não estava no formulário',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    definitions:
      "// Modelo User\nprotected $fillable = ['nome', 'email', 'is_admin'];\n\n// Controlador que edita o próprio perfil\npublic function update(Request $request)\n{\n    $request->validate([\n        'nome'  => 'required|max:80',\n        'email' => 'required|email',\n    ]);\n\n    $request->user()->update($request->all());\n\n    return redirect('/perfil');\n}",
    definitionsLanguage: 'php',
    prompt:
      'Alguém acrescenta `is_admin=1` ao pedido e torna-se administrador. Que alteração corrige a falha?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: "Acrescentar a regra `'is_admin' => 'boolean'` a `validate`",
          correct: false,
          explanation:
            'O valor 1 é um booleano válido. A regra verifica o formato, não quem pode alterar o campo.',
        },
        {
          text: 'Acrescentar `@csrf` ao formulário de edição do perfil',
          correct: false,
          explanation:
            'O pedido é feito pelo próprio utilizador, com um token válido. O CSRF trata pedidos forjados por outro site.',
        },
        {
          text: 'Passar a `update` apenas o array devolvido por `validate`',
          correct: true,
          explanation:
            'Esse array só tem os campos com regras, `nome` e `email`. O campo a mais fica de fora.',
        },
        {
          text: 'Acrescentar um campo escondido com `is_admin` a zero',
          correct: false,
          explanation:
            'O cliente controla todos os campos que envia, incluindo os escondidos, e pode mudar o valor.',
        },
      ],
    },
    solution: 'Passar a `update` apenas o array devolvido por `validate`',
    reasoning:
      '`validate` verifica os campos com regras, mas não retira os outros do pedido. `$request->all()` continua a ter `is_admin`, e `$fillable` deixa-o passar. Convém também tirar `is_admin` de `$fillable` e alterá-lo só numa operação própria de administração.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#autenticado-não-significa-autorizado',
  },
  {
    id: 'lbaw-treino-seguranca-10',
    title: 'Um link para o site do utilizador',
    source: 'Pergunta própria · Média',
    topic: 'seguranca',
    context:
      'Cada perfil público mostra um link para o site pessoal do utilizador. Alguém guardou o endereço `javascript:alert(1)`, e o código corre quando outra pessoa clica no link.',
    definitions:
      "$url = $perfil['website'];\necho '<a href=\"' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '\">Website</a>';",
    definitionsLanguage: 'php',
    prompt: 'Que alteração corrige a falha?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Marcar o cookie de sessão com o atributo `HttpOnly`',
          correct: false,
          explanation:
            'Impede a leitura do cookie por scripts, mas o código do link continua a correr na página.',
        },
        {
          text: 'Aplicar `htmlspecialchars` também ao gravar o endereço',
          correct: false,
          explanation:
            'O endereço não tem nenhum dos caracteres que a função altera. Aplicá-la duas vezes dá o mesmo resultado.',
        },
        {
          text: 'Recusar endereços que tenham os caracteres `<` ou `>`',
          correct: false,
          explanation:
            '`javascript:alert(1)` não tem nenhum deles e continuaria a ser aceite.',
        },
        {
          text: 'Aceitar só endereços com o esquema `http` ou `https`',
          correct: true,
          explanation:
            'O perigo está no esquema `javascript:`. Com uma lista de esquemas permitidos, este endereço é recusado.',
        },
      ],
    },
    solution: 'Aceitar só endereços com o esquema `http` ou `https`',
    reasoning:
      'O escape de HTML impede que o valor saia das aspas do atributo, mas não avalia o que o URL faz. Num `href` são precisas as duas defesas: validar o esquema no servidor, por exemplo com `parse_url`, e manter o `htmlspecialchars` ao escrever a página.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#xss-o-contexto-decide-a-codificação',
  },
  {
    id: 'lbaw-treino-seguranca-11',
    title: 'Ordenar pela coluna pedida',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    definitions: "$sql = 'SELECT * FROM produto ORDER BY ' . $_GET['ordem'];",
    definitionsLanguage: 'php',
    prompt:
      'O parâmetro `ordem` vem do URL e é concatenado como nome da coluna do `ORDER BY`. Qual é a defesa adequada?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Passar o nome como parâmetro em `ORDER BY ?` numa consulta preparada',
          correct: false,
          explanation:
            'O parâmetro é tratado como um valor constante: a consulta não fica ordenada por essa coluna.',
        },
        {
          text: 'Aceitar apenas nomes de uma lista fixa de colunas permitidas',
          correct: true,
          explanation:
            'Os parâmetros ligados representam valores, não identificadores. Uma lista de permitidos garante que só entra SQL escrito pela aplicação.',
        },
        {
          text: 'Escapar o nome com `e()` antes de o concatenar na consulta SQL',
          correct: false,
          explanation: '`e()` escapa para HTML e não protege a sintaxe SQL.',
        },
        {
          text: 'Validar no formulário com um `select` que só oferece colunas certas',
          correct: false,
          explanation:
            'O cliente pode alterar o URL. A validação tem de ser feita no servidor.',
        },
      ],
    },
    solution: 'Aceitar apenas nomes de uma lista fixa de colunas permitidas.',
    reasoning:
      'Prepared statements resolvem a injeção em valores. Nomes de tabelas, colunas e direções de ordenação têm de vir de uma lista controlada.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#sql-injection-separar-código-de-valores',
  },
  {
    id: 'lbaw-treino-seguranca-12',
    title: 'Pesquisa nas notas públicas',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    context:
      '| id | titulo | publica |\n| --- | --- | --- |\n| 1 | Receitas | true |\n| 2 | Viagem | true |\n| 3 | Contas | false |\n| 4 | Diário | false |',
    definitions:
      '$sql = "SELECT id FROM nota\n        WHERE publica = true AND titulo LIKE \'%" . $q . "%\'";',
    definitionsLanguage: 'php',
    prompt: "Que notas são devolvidas quando `$q` vale `x' OR 'a' LIKE '`?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'As notas 1, 2, 3 e 4',
          correct: true,
          explanation:
            "A condição passa a `(publica AND titulo LIKE '%x') OR 'a' LIKE '%'`. A segunda parte é verdadeira em todas as linhas.",
        },
        {
          text: 'Nenhuma nota',
          correct: false,
          explanation:
            'Seria o resultado se o texto fosse tratado como valor. Com concatenação, a plica fecha a string e o resto é lido como SQL.',
        },
        {
          text: 'As notas 1 e 2',
          correct: false,
          explanation:
            'Seria assim se `publica = true` se aplicasse à condição toda. O `AND` tem precedência sobre o `OR`.',
        },
        {
          text: 'As notas 3 e 4',
          correct: false,
          explanation:
            'O `OR` não inverte o filtro. As notas públicas também cumprem a segunda parte da condição.',
        },
      ],
    },
    solution: 'As notas 1, 2, 3 e 4.',
    reasoning:
      'A plica do atacante termina a string e abre espaço para um novo operador. Como `AND` é avaliado antes de `OR`, o filtro de visibilidade deixa de proteger. Com um parâmetro, o texto todo seria procurado dentro do título.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#sql-injection-separar-código-de-valores',
  },
  {
    id: 'lbaw-treino-seguranca-13',
    title: 'Nome dentro de um onclick',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    definitions: '<button onclick="remover(\'{{ $nome }}\')">Remover</button>',
    definitionsLanguage: 'html',
    prompt:
      "Uma pessoa guardou o nome `');alert(1);//`. O que acontece quando alguém carrega no botão?",
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O nome é passado como texto, porque `&#039;` não é uma plica em JavaScript',
          correct: false,
          explanation:
            'Seria verdade num bloco `<script>`. Num atributo, as entidades são descodificadas antes de o código ser interpretado.',
        },
        {
          text: 'O `alert` é executado, porque `{{ }}` escreve o valor sem tratar as plicas',
          correct: false,
          explanation:
            'O Blade converte a plica em `&#039;`. O problema é essa conversão ser desfeita dentro do atributo.',
        },
        {
          text: 'O nome é passado como texto, porque `{{ }}` protege qualquer zona da página',
          correct: false,
          explanation:
            'A codificação de HTML protege texto e atributos comuns. Aqui há um segundo interpretador, o de JavaScript.',
        },
        {
          text: 'O `alert` é executado, porque o HTML é descodificado antes de o JavaScript ser lido',
          correct: true,
          explanation:
            'O Blade escreve `&#039;`, mas o navegador devolve a plica ao ler o atributo. O JavaScript recebe a string já fechada.',
        },
      ],
    },
    solution:
      'O `alert` é executado, porque o HTML é descodificado antes de o JavaScript ser lido.',
    reasoning:
      'A defesa contra XSS depende do sítio onde o valor é lido. Num `onclick` há dois passos: primeiro HTML, depois JavaScript. É mais seguro pôr o valor num atributo `data-nome="{{ $nome }}"` e lê-lo com `dataset` num script.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#xss-o-contexto-decide-a-codificação',
  },
  {
    id: 'lbaw-treino-seguranca-14',
    title: 'Apagar um bilhete pelo evento',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    context:
      'A rota exige sessão iniciada. A policy `update` de `Evento` aceita apenas o organizador do evento recebido.',
    definitions:
      "Route::delete('/eventos/{evento}/bilhetes/{bilhete}',\n    function (Evento $evento, Bilhete $bilhete) {\n        Gate::authorize('update', $evento);\n        $bilhete->delete();\n\n        return response()->noContent();\n    })->middleware('auth');",
    definitionsLanguage: 'php',
    prompt:
      'A Ana organiza o evento 5. O bilhete 90 é do evento 8, de outra pessoa. O que acontece quando a Ana envia `DELETE /eventos/5/bilhetes/90`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A resposta é 404, porque o Laravel procura o bilhete dentro do evento 5',
          correct: false,
          explanation:
            'Isso acontece se a rota usar `scopeBindings()` ou uma chave própria como `{bilhete:codigo}`. Aqui não há nenhuma das duas.',
        },
        {
          text: 'O bilhete 90 é apagado, porque só foi verificada a permissão sobre o evento 5',
          correct: true,
          explanation:
            'O evento e o bilhete são carregados cada um pelo seu id. Ninguém confirma que o bilhete é daquele evento.',
        },
        {
          text: 'A resposta é 403, porque a policy compara a Ana com o dono do bilhete 90',
          correct: false,
          explanation:
            'A policy recebe `$evento`, que é o 5, e a Ana pode alterá-lo. O bilhete não entra na decisão.',
        },
        {
          text: 'Nada é apagado, porque `delete()` só abrange bilhetes do evento autorizado',
          correct: false,
          explanation:
            '`delete()` apaga o registo carregado em `$bilhete`, que é o 90. A autorização anterior não acrescenta filtros a essa operação.',
        },
      ],
    },
    solution:
      'O bilhete 90 é apagado, porque só foi verificada a permissão sobre o evento 5.',
    reasoning:
      'Autorizar o recurso pai não chega se o filho puder ser trocado no URL. É preciso confirmar a relação, com `scopeBindings()` ou com `$evento->bilhetes()->findOrFail($id)`, ou autorizar o próprio bilhete. É um caso de acesso indevido a objetos por identificador.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#autenticado-não-significa-autorizado',
  },
  {
    id: 'lbaw-treino-seguranca-15',
    title: 'Cookies SameSite e subdomínios',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    context:
      'A aplicação está em `https://app.exemplo.pt`. O cookie de sessão tem `SameSite=Lax; HttpOnly; Secure` e a equipa retirou os tokens CSRF. Outra equipa mantém um blogue em `https://blog.exemplo.pt`, onde foi encontrada uma falha de XSS.',
    prompt:
      'Um script injetado no blogue envia um formulário por `POST` para a aplicação. O cookie de sessão da vítima segue no pedido?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Não, porque os dois endereços têm origens diferentes',
          correct: false,
          explanation:
            'As origens são diferentes, mas `SameSite` não compara origens. Compara sites, e aqui o site é `exemplo.pt`.',
        },
        {
          text: 'Não, porque `Lax` só deixa passar pedidos com `GET`',
          correct: false,
          explanation:
            'A restrição de `Lax` (só navegações de topo com método seguro) aplica-se a pedidos de outro site. Este vem do mesmo site.',
        },
        {
          text: 'Sim, porque os dois endereços são do mesmo site',
          correct: true,
          explanation:
            'O site é definido pelo esquema e pelo domínio registável, `exemplo.pt`. Para `SameSite`, o blogue não é um estranho.',
        },
        {
          text: 'Sim, porque `Secure` aceita qualquer página em HTTPS',
          correct: false,
          explanation:
            '`Secure` só exige que o pedido siga por HTTPS. Não decide que páginas podem provocar o envio.',
        },
      ],
    },
    solution: 'Sim, porque os dois endereços são do mesmo site.',
    reasoning:
      '`SameSite` olha para o esquema e o domínio registável, não para a origem completa. Um subdomínio vulnerável fica por isso do lado de dentro desta defesa. O token CSRF continua a ser preciso, porque uma página do blogue não consegue ler o token da aplicação, que está noutra origem.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#csrf-a-sessão-é-enviada-automaticamente',
  },
  {
    id: 'lbaw-treino-seguranca-16',
    title: 'Um script na biografia',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    context:
      'Numa loja, o cookie de sessão tem `HttpOnly; Secure; SameSite=Strict`. Todas as rotas `POST` validam um token CSRF, que está na página em `<meta name="csrf-token">`. A biografia dos perfis tem uma falha de XSS armazenado.',
    prompt:
      'Uma pessoa com sessão iniciada abre um perfil com um script injetado. O script consegue fazer um `POST /encomendas` em nome dela?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Sim, porque corre na mesma origem e pode ler o token da página',
          correct: true,
          explanation:
            'Para o navegador, é código da própria loja. Lê o token no `meta`, e o cookie segue sozinho no pedido.',
        },
        {
          text: 'Não, porque `HttpOnly` impede o envio do cookie nesse pedido',
          correct: false,
          explanation:
            '`HttpOnly` só impede que o JavaScript leia o cookie. O navegador continua a enviá-lo.',
        },
        {
          text: 'Sim, porque um pedido com `fetch` dispensa a validação do token',
          correct: false,
          explanation:
            'O servidor valida o token em todas as rotas `POST`. O pedido passa porque leva um token válido.',
        },
        {
          text: 'Não, porque `SameSite=Strict` bloqueia pedidos feitos por scripts',
          correct: false,
          explanation:
            '`SameSite` olha para o site de onde parte o pedido, e este parte da própria loja.',
        },
      ],
    },
    solution: 'Sim, porque corre na mesma origem e pode ler o token da página.',
    reasoning:
      'As defesas contra CSRF distinguem a aplicação de outros sites. Um XSS corre dentro da aplicação, por isso passa por elas. `HttpOnly` evita o roubo do cookie, mas não o uso da sessão. A correção é tratar a biografia como texto ao escrevê-la na página, com `{{ }}` ou `textContent`, e uma política CSP pode reduzir o impacto.',
    explanation:
      '/cadeiras/lbaw/seguranca-web/#xss-o-contexto-decide-a-codificação',
  },
  {
    id: 'lbaw-treino-seguranca-17',
    title: 'Formulários de outra origem',
    source: 'Pergunta própria · Difícil',
    topic: 'seguranca',
    context:
      'A aplicação em `https://app.exemplo.pt` responde sempre com `Access-Control-Allow-Origin: https://app.exemplo.pt`. A equipa achou que isso chegava e retirou o token CSRF. O cookie de sessão tem `SameSite=None; Secure`. Uma página de outro site leva a pessoa a enviar este formulário:',
    definitions:
      '<form method="POST" action="https://app.exemplo.pt/encomendas/cancelar">\n  <input type="hidden" name="encomenda_id" value="410">\n  <button>Continuar</button>\n</form>',
    definitionsLanguage: 'html',
    prompt:
      'A pessoa tem sessão iniciada na aplicação e é dona da encomenda 410. O cabeçalho impede o cancelamento?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Sim, porque o navegador não envia cookies para outra origem',
          correct: false,
          explanation:
            'Com `SameSite=None`, o cookie segue também em pedidos vindos de outros sites.',
        },
        {
          text: 'Sim, porque o `POST` obriga a um preflight, que é recusado',
          correct: false,
          explanation:
            'Um formulário HTML simples não gera preflight. O `POST` segue diretamente para o servidor.',
        },
        {
          text: 'Não, porque o `POST` do formulário chega e a ação é executada',
          correct: true,
          explanation:
            'O CORS só decide se um script pode ler a resposta. O cancelamento já aconteceu no servidor.',
        },
        {
          text: 'Não, porque o cabeçalho autoriza `POST` de qualquer origem',
          correct: false,
          explanation:
            'O cabeçalho só autoriza a própria aplicação. O formulário não precisa dessa autorização para ser enviado.',
        },
      ],
    },
    solution: 'Não, porque o `POST` do formulário chega e a ação é executada.',
    reasoning:
      'O CORS controla a leitura de respostas por scripts de outras origens. Não impede que um formulário envie um pedido, e um ataque CSRF não precisa de ler a resposta. A defesa é validar um token CSRF no servidor. Se o cookie não tiver de funcionar noutros sites, `SameSite=Lax` acrescenta outra barreira.',
    explanation: '/cadeiras/lbaw/http-estado/#origem-cors-e-https',
  },
];
