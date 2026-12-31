import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoWeb: ExamQuestion[] = [
  {
    id: 'lbaw-treino-web-01',
    title: 'O que chega ao servidor',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    prompt:
      'Um utilizador abre `https://shop.example/search?q=lamp#reviews`. Que alvo aparece na linha de pedido enviada ao servidor?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`/search#reviews`',
          correct: false,
          explanation:
            'Troca os papéis: o que se envia é a query, não o fragmento.',
        },
        {
          text: '`/search`',
          correct: false,
          explanation:
            'A query string faz parte do pedido, é assim que o servidor recebe `q`.',
        },
        {
          text: '`/search?q=lamp#reviews`',
          correct: false,
          explanation:
            'O fragmento identifica uma parte do documento e é tratado só pelo cliente.',
        },
        {
          text: '`/search?q=lamp`',
          correct: true,
          explanation:
            'O caminho e a query string são enviados. O fragmento depois de `#` fica no browser.',
        },
      ],
    },
    solution: '`/search?q=lamp`',
    reasoning:
      'Num URL, o servidor nunca vê o fragmento. Por isso não serve para passar dados ao controlador.',
    explanation: '/cadeiras/lbaw/http-estado/#url-e-recurso',
  },
  {
    id: 'lbaw-treino-web-02',
    title: 'Mesma origem',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    prompt:
      'Uma página está em `https://app.example.com/home`. Qual destes URLs tem a mesma origem?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`https://app.example.com:443/api/users`',
          correct: true,
          explanation:
            'A origem é o esquema, a máquina e a porta. 443 é a porta por omissão de HTTPS e o caminho não conta.',
        },
        {
          text: '`https://app.example.com:8443/home`',
          correct: false,
          explanation: 'A porta é outra, por isso a origem também.',
        },
        {
          text: '`https://api.example.com/home`',
          correct: false,
          explanation: 'Um subdomínio diferente é uma máquina diferente.',
        },
        {
          text: '`http://app.example.com/home`',
          correct: false,
          explanation: 'Muda o esquema, e com ele a porta por omissão.',
        },
      ],
    },
    solution: '`https://app.example.com:443/api/users`',
    reasoning:
      'A política de mesma origem compara o trio esquema, máquina e porta.',
    explanation: '/cadeiras/lbaw/http-estado/#origem-cors-e-https',
  },
  {
    id: 'lbaw-treino-web-03',
    title: 'Onde se constrói a página',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    prompt:
      'Uma aplicação envia um HTML quase vazio e um script que depois pede os dados em JSON e constrói a lista no browser. Outra gera a lista no servidor. O que distingue a primeira no primeiro carregamento?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O servidor deixa de precisar de autorizar o acesso a esses dados',
          correct: false,
          explanation:
            'O endpoint JSON é público para qualquer cliente HTTP e tem de autorizar da mesma forma.',
        },
        {
          text: 'A lista aparece logo, porque o JSON é mais pequeno do que o HTML',
          correct: false,
          explanation:
            'O tamanho dos dados não elimina os pedidos e a execução que têm de acontecer primeiro.',
        },
        {
          text: 'A lista só aparece depois de o script correr e receber os dados',
          correct: true,
          explanation:
            'Com renderização no cliente há passos extra antes de haver conteúdo: descarregar o script, executá-lo e pedir os dados.',
        },
        {
          text: 'O browser deixa de precisar de HTTP para obter o conteúdo da lista',
          correct: false,
          explanation: 'Os dados em JSON também são pedidos por HTTP.',
        },
      ],
    },
    solution:
      'A lista só aparece depois de o script correr e receber os dados.',
    reasoning:
      'A renderização no cliente torna a interação posterior fluida, mas adia o primeiro conteúdo.',
  },
  {
    id: 'lbaw-treino-web-04',
    title: 'Funciona no computador, falha no contentor',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    prompt:
      'A aplicação corria no computador da equipa com `DB_HOST=127.0.0.1` e o PostgreSQL instalado nessa máquina. Dentro de um contentor Docker, com a rede `bridge` por omissão e a mesma configuração, a ligação é recusada. Porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O Dockerfile precisa de `EXPOSE 5432` para a aplicação sair para a rede',
          correct: false,
          explanation:
            '`EXPOSE` documenta portas de entrada do contentor. Não é preciso para abrir uma ligação para fora.',
        },
        {
          text: '`127.0.0.1` passou a ser o próprio contentor, que não tem PostgreSQL',
          correct: true,
          explanation:
            'Cada contentor tem a sua interface local. O endereço já não aponta para a máquina onde corre a base de dados.',
        },
        {
          text: '`127.0.0.1` só aceita pedidos HTTP quando é usado dentro do Docker',
          correct: false,
          explanation:
            'O endereço local serve qualquer protocolo sobre TCP. O problema é a máquina a que se refere.',
        },
        {
          text: 'O PostgreSQL só aceita ligações de aplicações da mesma imagem',
          correct: false,
          explanation:
            'O PostgreSQL recebe ligações pela rede e não sabe de que imagem vem o cliente.',
        },
      ],
    },
    solution:
      '`127.0.0.1` passou a ser o próprio contentor, que não tem PostgreSQL.',
    reasoning:
      'O endereço `127.0.0.1` refere-se sempre a quem o usa. No computador era a máquina da equipa, no contentor é o próprio contentor. `DB_HOST` deve indicar um endereço do servidor de base de dados a que o contentor chegue. Com Docker Compose, que cria uma rede própria, pode ser o nome do serviço.',
    explanation: '/cadeiras/lbaw/aplicacao-laravel/#ambiente-e-ferramentas',
  },
  {
    id: 'lbaw-treino-web-05',
    title: 'Framework ou biblioteca',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    context:
      'Uma equipa hesita entre usar uma framework como o Laravel e juntar bibliotecas independentes.',
    prompt: 'O que distingue uma framework de uma biblioteca?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A biblioteca traz rotas, templates e sessões integrados, a framework traz módulos soltos',
          correct: false,
          explanation:
            'Está trocado. Integrar essas peças sob as mesmas regras é típico de uma framework.',
        },
        {
          text: 'A biblioteca corre no browser, a framework corre no servidor web',
          correct: false,
          explanation:
            'Há bibliotecas e frameworks nos dois lados. O lugar onde o código corre não as distingue.',
        },
        {
          text: 'A framework chama o código da aplicação, a biblioteca é chamada por ele',
          correct: true,
          explanation:
            'É a inversão de controlo. A framework recebe o pedido e decide quando chamar o controlador que a equipa escreveu.',
        },
        {
          text: 'A framework reduz as dependências, a biblioteca aumenta-as',
          correct: false,
          explanation:
            'Adotar uma framework costuma prender mais a aplicação às suas convenções e versões.',
        },
      ],
    },
    solution:
      'A framework chama o código da aplicação, a biblioteca é chamada por ele.',
    reasoning:
      'A diferença está em quem controla a execução. Com uma biblioteca, o teu código decide quando chama cada função. Numa framework web, é ela que recebe o pedido, escolhe a rota e chama o teu controlador. Em troca de seguires as suas convenções, já traz muitas peças ligadas entre si.',
  },
  {
    id: 'lbaw-treino-web-06',
    title: 'Dois cabeçalhos num pedido',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    context:
      'Observe o seguinte diálogo simplificado em HTTP/1.1 entre um cliente web e um servidor:',
    definitions:
      'GET /cursos/14 HTTP/1.1\nHost: escola.example\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json; charset=utf-8\n\n{"id": 14, "nome": "Bases de Dados"}',
    definitionsLanguage: 'text',
    prompt:
      'Qual é a função de cada um destes dois cabeçalhos no diálogo apresentado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`Accept` indica os formatos aceites pelo cliente e `Content-Type` descreve o corpo.',
          correct: true,
          explanation:
            'Accept serve para negociação de conteúdo pelo cliente; Content-Type informa o destinatário de como interpretar os bytes do corpo da mensagem.',
        },
        {
          text: '`Accept` descreve o corpo enviado pelo cliente e `Content-Type` o aceite pelo servidor.',
          correct: false,
          explanation:
            'As funções estão trocadas: GET nem sequer transporta corpo aqui; Accept exprime preferência do cliente e Content-Type descreve o corpo efetivamente enviado.',
        },
        {
          text: '`Accept` manda guardar o JSON em cache e `Content-Type` define a codificação dos cabeçalhos.',
          correct: false,
          explanation:
            'Políticas de cache são definidas por Cache-Control, e Content-Type (com charset) descreve o corpo da mensagem, não os cabeçalhos.',
        },
        {
          text: '`Accept` autentica o tipo de cliente e `Content-Type` ativa a encriptação do corpo.',
          correct: false,
          explanation:
            'Nenhum destes cabeçalhos faz autenticação (Authorization/Cookie) nem encriptação (TLS/HTTPS).',
        },
      ],
    },
    solution:
      '`Accept` indica os formatos aceites pelo cliente e `Content-Type` descreve o corpo.',
    reasoning:
      'Em HTTP, `Accept` é um cabeçalho de pedido usado na negociação de conteúdo para indicar que formatos de representação o cliente pretende receber (neste caso `application/json`). Já `Content-Type` descreve o tipo de média e a codificação de caracteres do corpo efetivamente transportado pela mensagem (seja numa resposta, seja num pedido com corpo como `POST` ou `PUT`).',
    explanation: '/cadeiras/lbaw/http-estado/#pedido-e-resposta',
  },
  {
    id: 'lbaw-treino-web-07',
    title: 'Mais comentários sem mudar de página',
    source: 'Pergunta própria · Fácil',
    topic: 'web',
    context:
      'Um script pede os 20 comentários seguintes com `fetch`. O servidor já tem uma vista parcial que desenha um comentário.',
    prompt:
      'Que resposta deixa o script acrescentar os comentários sem repetir em JavaScript a forma de os desenhar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um documento JSON com os dados de cada um',
          correct: false,
          explanation:
            'É uma boa opção para outros clientes, mas o script teria de construir o HTML de cada comentário.',
        },
        {
          text: 'Um fragmento HTML já pronto para inserir',
          correct: true,
          explanation:
            'O script só tem de inserir o HTML recebido, reutilizando a vista parcial no servidor para manter a apresentação num único sítio.',
        },
        {
          text: 'A página inteira, com o layout e a lista toda',
          correct: false,
          explanation:
            'Traz o cabeçalho, o menu e os comentários que já lá estão. O script teria de procurar a parte nova.',
        },
        {
          text: 'Um redirecionamento para a página do artigo',
          correct: false,
          explanation:
            'O `fetch` segue o redirecionamento e recebe a página inteira. A lista continua por acrescentar.',
        },
      ],
    },
    solution: 'Um fragmento HTML já pronto para inserir.',
    reasoning:
      'Um recurso AJAX pode devolver JSON ou HTML, e a especificação deve dizer qual. O fragmento HTML reutiliza as vistas do servidor. O JSON compensa quando há vários clientes ou quando o browser precisa dos dados, e não só da apresentação.',
    explanation: '/cadeiras/lbaw/http-estado/#especificar-um-recurso-web',
  },
  {
    id: 'lbaw-treino-web-08',
    title: 'Recarregar depois de submeter',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'Um controlador responde a um `POST` de criação de encomenda devolvendo diretamente uma página de confirmação com `200`. O utilizador carrega em recarregar. Qual é o risco e a solução habitual?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O token CSRF repete-se; deve desativar a proteção CSRF nessa rota',
          correct: false,
          explanation:
            'O token mantém-se válido durante a sessão. Desativar a proteção só acrescenta uma vulnerabilidade.',
        },
        {
          text: 'O `GET` pode vir da cache; deve responder com `Cache-Control: no-store`',
          correct: false,
          explanation:
            'Recarregar repete o `POST`, que foi o pedido que produziu a página. A cache não é o problema.',
        },
        {
          text: 'A sessão pode expirar entretanto; deve aumentar a duração do respetivo cookie de sessão',
          correct: false,
          explanation: 'Uma sessão mais longa não impede a segunda criação.',
        },
        {
          text: 'O `POST` pode repetir-se; deve responder com um redirecionamento para um `GET`',
          correct: true,
          explanation:
            'O recarregamento repete o último pedido. Com Post/Redirect/Get o último pedido passa a ser o `GET` da confirmação, que se pode repetir sem criar nada.',
        },
      ],
    },
    solution:
      'O `POST` pode repetir-se; deve responder com um redirecionamento para um `GET`',
    reasoning:
      'É o padrão Post/Redirect/Get. Não substitui proteção no servidor contra duplicados, mas evita o caso do recarregamento.',
    explanation:
      '/cadeiras/lbaw/http-estado/#um-diálogo-completo-comprar-sem-duplicar',
  },
  {
    id: 'lbaw-treino-web-09',
    title: 'Uma ligação para cancelar',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'Uma página mostra `<a href="/bookings/7/cancel">Cancelar</a>` e a rota `GET` cancela a reserva do utilizador com sessão. Qual é o principal problema deste desenho?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`GET` não envia cookies, e por isso o servidor não consegue saber quem está a cancelar',
          correct: false,
          explanation:
            'Os cookies seguem em pedidos `GET`. É por isso que o ataque funciona.',
        },
        {
          text: '`GET` não permite parâmetros no caminho, e o id 7 teria de ir no corpo do pedido',
          correct: false,
          explanation:
            'O caminho pode ter parâmetros, e o corpo de um `GET` não tem significado definido.',
        },
        {
          text: '`GET` deve ser seguro, e um pré-carregamento ou outro site pode disparar o cancelamento',
          correct: true,
          explanation:
            'O browser, extensões ou robôs podem seguir ligações sozinhos, e um `GET` não leva token CSRF. Uma alteração de estado deve usar `POST` ou `DELETE` com proteção.',
        },
        {
          text: '`GET` não é idempotente, e por isso o segundo clique cancela sempre outra reserva',
          correct: false,
          explanation:
            '`GET` é definido como idempotente, e o URL identifica a mesma reserva nos dois cliques.',
        },
      ],
    },
    solution:
      '`GET` deve ser seguro, e um pré-carregamento ou outro site pode disparar o cancelamento.',
    reasoning:
      'Seguro significa que o cliente não pede uma alteração de estado. Quem segue ligações automaticamente confia nisso.',
    explanation:
      '/cadeiras/lbaw/http-estado/#seguro-e-idempotente-são-propriedades-diferentes',
  },
  {
    id: 'lbaw-treino-web-10',
    title: 'Uma ficha que raramente muda',
    source: 'Pergunta própria · Média',
    topic: 'web',
    definitions:
      'HTTP/1.1 200 OK\nCache-Control: private, no-cache\nETag: "a81"\nContent-Type: text/html',
    definitionsLanguage: 'text',
    prompt:
      'O browser recebeu a resposta acima e, um minuto depois, volta a pedir o mesmo recurso, que não mudou. O que é de esperar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Envia `If-None-Match: "a81"` e recebe `304` sem corpo',
          correct: true,
          explanation:
            '`no-cache` permite guardar mas obriga a validar antes de reutilizar. Se o `ETag` coincide, o servidor responde 304 e o browser usa a cópia.',
        },
        {
          text: 'Não tem cópia, porque `no-cache` proíbe guardar a resposta',
          correct: false,
          explanation: 'Quem proíbe guardar é `no-store`.',
        },
        {
          text: 'Usa a cópia local sem contactar o servidor durante a sessão',
          correct: false,
          explanation:
            'Isso seria com um `max-age` ainda válido. `no-cache` obriga a revalidar.',
        },
        {
          text: 'Envia um pedido normal e recebe `200` com o corpo completo',
          correct: false,
          explanation:
            'Com um `ETag` guardado, o browser faz um pedido condicional e evita transferir o corpo.',
        },
      ],
    },
    solution: 'Envia `If-None-Match: "a81"` e recebe `304` sem corpo.',
    reasoning:
      '`no-cache` não quer dizer "não guardar". A revalidação poupa a transferência, mas não a ida ao servidor.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-web-11',
    title: 'Sessões em duas máquinas',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'Uma aplicação guarda as sessões em ficheiros locais. Passa a correr em duas máquinas atrás de um balanceador que alterna os pedidos, e os utilizadores começam a "perder o login". Qual é a causa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O browser cria um cookie diferente para cada máquina e apaga o anterior',
          correct: false,
          explanation:
            'O browser vê um único domínio, o do balanceador, e não distingue as máquinas.',
        },
        {
          text: 'Cada máquina só conhece as sessões que ela própria gravou no seu disco',
          correct: true,
          explanation:
            'O cookie leva o identificador, mas os dados estão no disco de uma máquina. Na outra não existem. Resolve-se com um armazenamento partilhado, como a base de dados.',
        },
        {
          text: 'O protocolo HTTP fecha a sessão quando a ligação TCP muda de destino',
          correct: false,
          explanation:
            'HTTP não tem sessões ligadas à ligação TCP. A sessão é construída sobre cookies.',
        },
        {
          text: 'O identificador de sessão no cookie só é válido para o primeiro endereço IP',
          correct: false,
          explanation:
            'Por omissão a sessão não fica presa ao IP, e o cliente até é o mesmo.',
        },
      ],
    },
    solution:
      'Cada máquina só conhece as sessões que ela própria gravou no seu disco.',
    reasoning:
      'HTTP não tem estado. O estado da sessão vive no servidor e tem de estar acessível a quem atender o pedido seguinte.',
    explanation:
      '/cadeiras/lbaw/http-estado/#http-sem-estado-e-sessões-com-estado',
  },
  {
    id: 'lbaw-treino-web-12',
    title: 'Estado para um lugar ocupado',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'Um utilizador autenticado e autorizado pede para reservar um lugar. Os dados estão bem formados, mas o lugar acabou de ser reservado por outra pessoa. Que código descreve melhor a falha?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`404 Not Found`',
          correct: false,
          explanation: 'O lugar existe. Só não está disponível.',
        },
        {
          text: '`401 Unauthorized`',
          correct: false,
          explanation:
            '401 indica falta de autenticação, e ele está autenticado.',
        },
        {
          text: '`403 Forbidden`',
          correct: false,
          explanation:
            'O utilizador tem permissão para reservar. O obstáculo é o estado do lugar.',
        },
        {
          text: '`409 Conflict`',
          correct: true,
          explanation:
            'O pedido é válido mas entra em conflito com o estado atual do recurso.',
        },
      ],
    },
    solution: '`409 Conflict`',
    reasoning:
      'Escolher o código certo permite ao cliente reagir: pedir login, desistir ou atualizar a lista de lugares.',
    explanation: '/cadeiras/lbaw/http-estado/#códigos-que-distinguem-falhas',
  },
  {
    id: 'lbaw-treino-web-13',
    title: 'Apagar duas vezes',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'Um cliente envia `DELETE /notas/8` e recebe `204`. Repete o pedido e recebe `404`. O que se pode concluir sobre a idempotência?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'É compatível: o servidor fica igual após um ou dois pedidos',
          correct: true,
          explanation:
            'A idempotência compara o efeito pretendido no servidor. A nota fica apagada nos dois casos, mesmo com respostas diferentes.',
        },
        {
          text: 'Não se aplica, porque `DELETE` altera dados e não é um método seguro',
          correct: false,
          explanation:
            'Seguro e idempotente são propriedades distintas. `DELETE` não é seguro, mas é idempotente.',
        },
        {
          text: 'É violada, porque dois pedidos iguais tiveram códigos diferentes',
          correct: false,
          explanation:
            'Confunde idempotência com devolver sempre a mesma resposta.',
        },
        {
          text: 'É violada, porque o segundo pedido devia recriar a nota apagada',
          correct: false,
          explanation:
            'Repetir um pedido não desfaz o anterior. Isso seria um efeito adicional.',
        },
      ],
    },
    solution: 'É compatível: o servidor fica igual após um ou dois pedidos.',
    reasoning:
      'Um método é idempotente quando várias execuções iguais têm o mesmo efeito pretendido que uma. Isso permite repetir um pedido cuja resposta se perdeu.',
    explanation:
      '/cadeiras/lbaw/http-estado/#seguro-e-idempotente-são-propriedades-diferentes',
  },
  {
    id: 'lbaw-treino-web-14',
    title: 'Seguir um evento com a rede a falhar',
    source: 'Pergunta própria · Média',
    topic: 'web',
    prompt:
      'O botão "Seguir" envia `POST /eventos/9/seguir`, que alterna entre seguir e não seguir. O servidor processou o pedido, mas a resposta perdeu-se e o cliente repetiu-o. O utilizador ficou sem seguir o evento. Que desenho torna a repetição segura?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`GET /eventos/9/seguir`, porque os pedidos `GET` podem ser repetidos',
          correct: false,
          explanation:
            'O `GET` deve ser seguro. O nome do método não altera o código, que continuaria a alternar a cada pedido.',
        },
        {
          text: '`PATCH /eventos/9/seguimento` com `{"acao": "alternar"}` nos dois casos',
          correct: false,
          explanation:
            'Muda o método, mas a operação continua a depender do estado anterior. A repetição volta a inverter.',
        },
        {
          text: '`POST /eventos/9/seguir` com a resposta `201 Created` em vez de `200 OK`',
          correct: false,
          explanation:
            'O código só informa sobre o resultado. A resposta perdeu-se, logo o cliente nem o chegou a ver.',
        },
        {
          text: '`PUT /eventos/9/seguimento` para seguir e `DELETE` para deixar de seguir',
          correct: true,
          explanation:
            'Cada pedido indica o estado final. Repetir `PUT` deixa o utilizador a seguir, tal como à primeira vez.',
        },
      ],
    },
    solution:
      '`PUT /eventos/9/seguimento` para seguir e `DELETE` para deixar de seguir.',
    reasoning:
      'Uma operação é idempotente quando executá-la várias vezes deixa o servidor no mesmo estado que executá-la uma vez. "Alternar" nunca o é. "Ficar a seguir" e "deixar de seguir" são, desde que o servidor aceite repetir a operação sem inverter o resultado. Na base de dados, uma chave `(utilizador_id, evento_id)` ajuda a impedir seguimentos repetidos.',
    explanation:
      '/cadeiras/lbaw/http-estado/#seguro-e-idempotente-são-propriedades-diferentes',
  },
  {
    id: 'lbaw-treino-web-15',
    title: 'Reconhecer o utilizador entre pedidos',
    source: 'Pergunta própria · Média',
    topic: 'web',
    context:
      'HTTP não guarda estado entre pedidos. Mesmo assim, numa loja online o utilizador entra uma vez e continua autenticado nas páginas seguintes.',
    prompt:
      'Como é que uma aplicação com sessões no servidor costuma conseguir isto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma ligação TCP fica aberta por utilizador e identifica a sua sessão',
          correct: false,
          explanation:
            'As ligações podem fechar, reabrir ou passar por proxies. Não servem para identificar uma sessão.',
        },
        {
          text: 'Um cookie leva um identificador e os dados ficam no servidor',
          correct: true,
          explanation:
            'O browser reenvia o cookie em cada pedido e o servidor usa o identificador para encontrar os dados da sessão.',
        },
        {
          text: 'O browser guarda a palavra-passe e envia-a de novo em cada pedido',
          correct: false,
          explanation:
            'A palavra-passe só é enviada no login. Depois, basta o identificador da sessão.',
        },
        {
          text: 'O servidor associa a sessão ao endereço IP de onde vem cada pedido',
          correct: false,
          explanation:
            'Vários utilizadores podem partilhar um IP, e um telemóvel muda de IP ao trocar de rede.',
        },
      ],
    },
    solution: 'Um cookie leva um identificador e os dados ficam no servidor.',
    reasoning:
      'HTTP ser sem estado quer dizer que o protocolo não liga um pedido ao anterior. É a aplicação que cria essa ligação. No login, envia um cookie com um identificador difícil de adivinhar, e o browser devolve-o em cada pedido. Os dados, como o utilizador autenticado e o carrinho, ficam no servidor.',
    explanation:
      '/cadeiras/lbaw/http-estado/#http-sem-estado-e-sessões-com-estado',
  },
  {
    id: 'lbaw-treino-web-16',
    title: 'Cache de um extrato bancário',
    source: 'Pergunta própria · Média',
    topic: 'web',
    context:
      'A página `/me/extrato` mostra movimentos bancários do utilizador autenticado. Nem o browser nem os proxies devem guardar uma cópia.',
    prompt:
      'Que valor de `Cache-Control` serve para isto, e com a razão certa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`no-cache, public`, que apaga a cópia quando a sessão termina',
          correct: false,
          explanation:
            '`public` permite que caches partilhadas guardem a resposta. Nenhuma das duas está ligada ao fim da sessão.',
        },
        {
          text: '`no-store`, que pede às caches para não guardarem a resposta',
          correct: true,
          explanation:
            'É a diretiva pensada para isto: nem o browser nem os proxies devem guardar a resposta.',
        },
        {
          text: '`no-cache`, que proíbe o browser e os proxies de guardarem cópia',
          correct: false,
          explanation:
            'Apesar do nome, `no-cache` permite guardar. Só obriga a validar com o servidor antes de reutilizar.',
        },
        {
          text: '`private`, que impede o browser de guardar a resposta em disco',
          correct: false,
          explanation:
            '`private` afasta as caches partilhadas, mas o browser pode guardar a resposta.',
        },
      ],
    },
    solution: '`no-store`, que pede às caches para não guardarem a resposta.',
    reasoning:
      'O nome `no-cache` engana: a resposta pode ser guardada, mas tem de ser validada antes de cada reutilização. `private` só decide quem pode guardar, neste caso o browser. Para pedir que não fique nenhuma cópia usa-se `no-store`.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-web-17',
    title: 'Marcar um curso como favorito',
    source: 'Pergunta própria · Média',
    topic: 'web',
    context:
      'Uma aplicação gera as páginas no servidor. O diagrama abaixo mostra o que acontece quando o utilizador marca um curso como favorito.',
    prompt:
      'O que distingue o segundo pedido de uma submissão normal de formulário?',
    diagram: {
      kind: 'mermaid',
      source:
        'sequenceDiagram\n  participant N as Navegador\n  participant S as Servidor\n  N->>S: GET /cursos/14\n  S-->>N: 200 OK (HTML completo da página)\n  Note over N: Utilizador clica em Favorito\n  N->>S: POST /cursos/14/favorito (pedido AJAX)\n  S-->>N: 200 OK (JSON ou fragmento HTML)',
      alt: 'Diagrama de sequência entre navegador e servidor. O navegador pede GET /cursos/14 e recebe 200 com o HTML completo. O utilizador clica em Favorito. O navegador envia POST /cursos/14/favorito como pedido AJAX e recebe 200 com JSON ou um fragmento HTML.',
    },
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O script fala diretamente com a base de dados, sem passar por HTTP',
          correct: false,
          explanation:
            'O pedido AJAX é um pedido HTTP normal ao servidor, com método, cabeçalhos e código de estado.',
        },
        {
          text: 'O servidor deixa de gerar HTML e passa a responder só com JSON',
          correct: false,
          explanation:
            'O primeiro pedido do diagrama devolve HTML completo, e o segundo também pode devolver um fragmento HTML.',
        },
        {
          text: 'A página muda em parte, sem o browser carregar outro documento',
          correct: true,
          explanation:
            'O JavaScript recebe a resposta e altera só o botão. O resto da página e o seu estado mantêm-se.',
        },
        {
          text: 'O servidor responde com `303` e o browser volta a pedir a página',
          correct: false,
          explanation:
            'Isso é o Post/Redirect/Get, usado com formulários normais. Aqui a resposta é um 200 lido pelo script.',
        },
      ],
    },
    solution: 'A página muda em parte, sem o browser carregar outro documento.',
    reasoning:
      'Numa submissão normal, o browser troca a página pelo documento que recebe. Num pedido AJAX, a resposta é entregue ao JavaScript, que decide o que alterar no DOM. As duas formas podem existir na mesma aplicação: páginas completas nos endereços principais e pedidos em segundo plano para ações pequenas.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#pedidos-assíncronos-e-estados-da-interface',
  },
  {
    id: 'lbaw-treino-web-18',
    title: 'Para onde vai a ligação',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    prompt:
      'A página em `https://example.org/projects/42` (sem barra final) tem `<a href="edit">Editar</a>` e não define `<base>`. Para que URL vai o utilizador?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`https://example.org/projects/edit`',
          correct: true,
          explanation:
            'Um URL relativo substitui o último segmento do caminho base. Sem barra final, `42` é esse segmento.',
        },
        {
          text: '`https://edit/projects/42`',
          correct: false,
          explanation:
            'Seria preciso `//edit` para o valor ser lido como nome de máquina.',
        },
        {
          text: '`https://example.org/edit`',
          correct: false,
          explanation:
            'É o resultado de `href="/edit"`, que é relativo à raiz do site.',
        },
        {
          text: '`https://example.org/projects/42/edit`',
          correct: false,
          explanation:
            'Seria assim se a página estivesse em `/projects/42/`, com barra final.',
        },
      ],
    },
    solution: '`https://example.org/projects/edit`',
    reasoning:
      'A barra final muda a resolução de URLs relativos. Em aplicações com rotas aninhadas é mais seguro gerar URLs com `route()` ou `url()`.',
    explanation: '/cadeiras/lbaw/http-estado/#url-e-recurso',
  },
  {
    id: 'lbaw-treino-web-19',
    title: 'Um upload que mudou de endereço',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    prompt:
      'Um cliente envia um `POST` com corpo para `/v1/upload`, que passou para `/v2/upload`. Que resposta obriga o cliente a repetir o mesmo método e corpo no novo endereço?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`304 Not Modified` com o cabeçalho `Location` atualizado',
          correct: false,
          explanation:
            '304 responde a um pedido condicional e não redireciona.',
        },
        {
          text: '`303 See Other` com o cabeçalho `Location`',
          correct: false,
          explanation:
            '303 manda obter o outro recurso com `GET`. É o indicado no Post/Redirect/Get.',
        },
        {
          text: '`302 Found` com o cabeçalho `Location`',
          correct: false,
          explanation:
            'Na prática os browsers transformam um `POST` seguido de 302 num `GET`.',
        },
        {
          text: '`307 Temporary Redirect` com o cabeçalho `Location`',
          correct: true,
          explanation:
            '307 proíbe mudar o método. O `POST` é repetido com o mesmo corpo. 308 faz o mesmo de forma permanente.',
        },
      ],
    },
    solution: '`307 Temporary Redirect` com o cabeçalho `Location`',
    reasoning:
      '302 e 303 levam, na prática, a um `GET`. 307 e 308 preservam método e corpo.',
  },
  {
    id: 'lbaw-treino-web-20',
    title: 'Uma chamada à API em desenvolvimento',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    context:
      'Uma página aberta em `http://localhost:5173` executa o código abaixo. A promessa de `fetch` é rejeitada com um `TypeError`.',
    definitions:
      "const resposta = await fetch('http://localhost:8000/api/eventos');\nconst eventos = await resposta.json();",
    definitionsLanguage: 'javascript',
    prompt:
      'O registo do servidor mostra que o pedido foi recebido e respondido com 200. Qual é a causa mais provável do erro no navegador?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A página e a API têm a mesma origem, e o corpo não é JSON válido',
          correct: false,
          explanation:
            'A porta faz parte da origem, por isso são diferentes. Além disso, o `fetch` falha antes de chegar a `json()`.',
        },
        {
          text: 'A resposta não autoriza a origem da página a ler o conteúdo',
          correct: true,
          explanation:
            'As portas diferem, logo as origens também. Sem `Access-Control-Allow-Origin` adequado, o navegador não entrega a resposta ao script.',
        },
        {
          text: 'O servidor recusou o pedido por vir de uma origem diferente',
          correct: false,
          explanation:
            'O registo mostra um 200. Quem aplica a restrição é o navegador, depois de receber a resposta.',
        },
        {
          text: 'O navegador bloqueia o `fetch` entre endereços sem HTTPS',
          correct: false,
          explanation:
            'Uma página HTTP pode fazer pedidos HTTP. O bloqueio de conteúdo misto aplica-se a páginas em HTTPS.',
        },
      ],
    },
    solution: 'A resposta não autoriza a origem da página a ler o conteúdo.',
    reasoning:
      'A origem junta esquema, host e porta. O CORS é uma autorização dada pelo servidor em cabeçalhos e aplicada pelo navegador. Um GET simples chega a ser executado, mas o script só lê a resposta se a origem estiver autorizada.',
    explanation: '/cadeiras/lbaw/http-estado/#origem-cors-e-https',
  },
  {
    id: 'lbaw-treino-web-21',
    title: 'Página privada em cache',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    context:
      'O browser guardou `/me/faturas` com `Cache-Control: private, no-cache` e `ETag: "f7a2"`. Mais tarde envia este pedido:',
    definitions:
      'GET /me/faturas HTTP/1.1\nHost: loja.example\nCookie: sid=abc123\nIf-None-Match: "f7a2"',
    definitionsLanguage: 'text',
    prompt: 'As faturas não mudaram. O que deve fazer o servidor?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Responder `400`, porque `ETag` só funciona com respostas `public`',
          correct: false,
          explanation:
            '`ETag` também funciona com `private`. A cópia está na cache do próprio browser.',
        },
        {
          text: 'Comparar o `ETag` e responder `304` sem verificar a sessão',
          correct: false,
          explanation:
            'O `ETag` só identifica uma versão do conteúdo. Não prova que quem pede ainda tem acesso.',
        },
        {
          text: 'Verificar a sessão e as permissões e só depois responder `304`',
          correct: true,
          explanation:
            'O `304` confirma que a cópia pode ser usada, por isso só deve ser dado a quem ainda pode ver as faturas.',
        },
        {
          text: 'Responder `304` com o corpo completo para o browser comparar',
          correct: false,
          explanation:
            'Uma resposta `304` não leva corpo. O browser usa a cópia que já tem.',
        },
      ],
    },
    solution: 'Verificar a sessão e as permissões e só depois responder `304`',
    reasoning:
      'O `304` evita enviar o corpo outra vez, mas o pedido chega na mesma ao servidor. Numa página pessoal, a sessão pode ter expirado ou o acesso pode ter sido retirado. Por isso a autorização vem antes da comparação do `ETag`.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-web-22',
    title: 'Compras duplicadas',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    context:
      'Uma bilheteira já usa `POST /compras`, seguido de `303` para `GET /compras/1043`. Com a rede instável, o servidor cria a compra 1043, mas a resposta `303` perde-se. O cliente repete o `POST` e fica com duas compras.',
    prompt:
      'Que mudança no servidor evita a duplicação, mesmo com pedidos quase simultâneos?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Guardar com a compra, na mesma transação, uma chave única da operação',
          correct: true,
          explanation:
            'O cliente repete o pedido com a mesma chave. A restrição de unicidade impede a segunda compra e o servidor devolve a 1043.',
        },
        {
          text: 'Procurar a chave da operação num `SELECT` antes de abrir a transação',
          correct: false,
          explanation:
            'Dois pedidos quase simultâneos podem ambos não encontrar a chave e criar duas compras.',
        },
        {
          text: 'Trocar o `303` por `301`, para o browser memorizar o redirecionamento',
          correct: false,
          explanation:
            'A resposta perdeu-se, por isso o cliente nunca chega a ver o código. Além disso, `301` indica uma mudança permanente de endereço.',
        },
        {
          text: 'Criar a compra com `GET /compras`, porque `GET` é idempotente',
          correct: false,
          explanation:
            'Mudar o método não muda o código, que criaria outra compra. Um `GET` não deve alterar estado.',
        },
      ],
    },
    solution:
      'Guardar com a compra, na mesma transação, uma chave única da operação.',
    reasoning:
      'O `303` protege quem recarrega a página de confirmação, mas só depois de a resposta chegar. Se ela se perder, o servidor recebe outro `POST` igual e precisa de o reconhecer. Para isso, o cliente envia uma chave de idempotência, igual em todas as tentativas. A chave tem de ser guardada na mesma transação que a compra, com `UNIQUE`.',
    explanation:
      '/cadeiras/lbaw/http-estado/#um-diálogo-completo-comprar-sem-duplicar',
  },
  {
    id: 'lbaw-treino-web-23',
    title: 'Duas afirmações sobre REST',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    context:
      'Dois programadores discutem o estilo REST:\n- **Afirmação I**: «A nossa aplicação guarda encomendas em PostgreSQL, por isso não pode ser REST: REST proíbe estado no servidor.»\n- **Afirmação II**: «Qualquer API HTTP que devolva JSON em URLs no plural é REST.»',
    prompt: 'Quais das afirmações estão corretas?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Só a I, porque em REST os dados das entidades ficam no cliente',
          correct: false,
          explanation:
            'Os recursos vivem no servidor. O cliente recebe representações deles.',
        },
        {
          text: 'Só a II, porque JSON sobre HTTP com URLs no plural é REST',
          correct: false,
          explanation:
            'REST nem exige JSON nem plurais. Exige, entre outras condições, uma interface uniforme e pedidos sem estado de sessão.',
        },
        {
          text: 'As duas, porque tratam de restrições independentes do REST',
          correct: false,
          explanation:
            'Nenhuma descreve uma restrição do REST. A I confunde recursos com sessão e a II confunde formato com arquitetura.',
        },
        {
          text: 'Nenhuma, porque há mais condições e a I confunde estados',
          correct: true,
          explanation:
            'REST proíbe depender de contexto de sessão guardado no servidor, não de guardar encomendas. E o formato JSON não garante as outras condições.',
        },
      ],
    },
    solution: 'Nenhuma, porque há mais condições e a I confunde estados.',
    reasoning:
      'REST é um estilo de arquitetura com condições como cliente-servidor, comunicação sem estado, cache e interface uniforme. «Sem estado» refere-se à conversa: cada pedido traz o que é preciso para ser compreendido. Os recursos podem continuar guardados na base de dados.',
    explanation: '/cadeiras/lbaw/http-estado/#rest-e-estado-da-aplicação',
  },
  {
    id: 'lbaw-treino-web-24',
    title: 'Terminar sessão',
    source: 'Pergunta própria · Difícil',
    topic: 'web',
    context:
      'Uma aplicação guarda as sessões no servidor. No `POST /logout`, limita-se a enviar esta resposta, sem alterar a sessão guardada:',
    definitions:
      'HTTP/1.1 303 See Other\nLocation: /\nSet-Cookie: sid=; Path=/; Max-Age=0; HttpOnly; Secure',
    definitionsLanguage: 'text',
    prompt: 'Qual é a falha deste logout?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`Path=/` apaga também os cookies de outras aplicações do domínio',
          correct: false,
          explanation:
            'Um cookie só é substituído por outro com o mesmo nome, domínio e caminho. Aqui só muda o `sid`.',
        },
        {
          text: '`Max-Age=0` é ignorado pelo browser quando a resposta é um `303`',
          correct: false,
          explanation:
            'O browser processa `Set-Cookie` também em redirecionamentos, por isso o cookie é apagado.',
        },
        {
          text: 'A sessão continua válida para quem tiver copiado o `sid`',
          correct: true,
          explanation:
            'Só o cookie deste browser foi apagado. O servidor ainda aceita o identificador antigo até a sessão expirar.',
        },
        {
          text: '`HttpOnly` impede o servidor de apagar o cookie com `Set-Cookie`',
          correct: false,
          explanation:
            '`HttpOnly` só impede o acesso por JavaScript. O servidor pode sempre substituir o cookie.',
        },
      ],
    },
    solution: 'A sessão continua válida para quem tiver copiado o `sid`',
    reasoning:
      'O cookie só leva o identificador, e a sessão está no servidor. `Max-Age=0` apaga o cookie do browser, mas não o registo para que ele apontava. O logout tem de destruir também a sessão no servidor. Em Laravel, isso faz-se com `$request->session()->invalidate()`.',
    explanation:
      '/cadeiras/lbaw/http-estado/#http-sem-estado-e-sessões-com-estado',
  },
];
