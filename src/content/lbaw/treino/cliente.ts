import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoCliente: ExamQuestion[] = [
  {
    id: 'lbaw-treino-cliente-01',
    title: 'O botão de ajuda',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      '<form action="/subscribe" method="post">\n  <input type="email" name="email" required>\n  <button id="help">Ajuda</button>\n  <button>Subscrever</button>\n</form>',
    definitionsLanguage: 'html',
    prompt:
      'Com o email já preenchido, o utilizador clica em `Ajuda`, que devia apenas abrir um painel através de JavaScript. O formulário também é submetido. Qual é a correção mais direta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Mudar o atributo `method` do formulário para `get`',
          correct: false,
          explanation:
            'Muda a forma como os dados seguem, mas o formulário continua a ser submetido.',
        },
        {
          text: 'Mover o `required` do campo de email para o botão',
          correct: false,
          explanation:
            '`required` não se aplica a botões e não decide o que submete.',
        },
        {
          text: 'Acrescentar `type="button"` ao botão `Ajuda`',
          correct: true,
          explanation:
            'Dentro de um formulário, um `button` sem `type` é de submissão. Com `type="button"` deixa de submeter.',
        },
        {
          text: 'Trocar o `id` do botão por uma classe CSS',
          correct: false,
          explanation:
            'O identificador não influencia o comportamento de submissão.',
        },
      ],
    },
    solution: 'Acrescentar `type="button"` ao botão `Ajuda`',
    reasoning:
      'Um `button` dentro de um formulário tem `type="submit"` por omissão, mesmo que só sirva para abrir um painel. O clique corre o JavaScript e depois submete o formulário. `type="button"` retira essa ação e deixa só o que o script fizer.',
  },
  {
    id: 'lbaw-treino-cliente-02',
    title: 'A largura de um cartão',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      '.card {\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n  margin: 10px;\n}',
    definitionsLanguage: 'css',
    prompt:
      'Considerando só este CSS, que largura ocupa `.card`, do bordo esquerdo ao direito (sem margens)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '225px',
          correct: false,
          explanation: 'Conta `padding` e `border` de um só lado.',
        },
        {
          text: '270px',
          correct: false,
          explanation:
            'Soma também os 10px de margem de cada lado, que ficam fora do bordo.',
        },
        {
          text: '250px',
          correct: true,
          explanation:
            'Com `box-sizing: content-box`, o valor por omissão, `width` é só o conteúdo: 200 + 2 × 20 de `padding` + 2 × 5 de `border`.',
        },
        {
          text: '200px',
          correct: false,
          explanation: 'Seria o total com `box-sizing: border-box`.',
        },
      ],
    },
    solution: '250px.',
    reasoning:
      '`border-box` inclui `padding` e `border` dentro de `width`, o que torna os layouts mais previsíveis.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#estrutura-apresentação-e-comportamento',
  },
  {
    id: 'lbaw-treino-cliente-03',
    title: 'Somar ao que está na caixa',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      "const input = document.getElementById('qty');\nconst total = input.value + 1;",
    definitionsLanguage: 'javascript',
    prompt:
      'O campo `<input type="number" id="qty" value="2">` é lido por este código. O que fica em `total`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`NaN`',
          correct: false,
          explanation:
            '`NaN` surge em conversões numéricas falhadas, não numa concatenação.',
        },
        {
          text: '`3`',
          correct: false,
          explanation:
            'Seria o resultado com `Number(input.value) + 1` ou `input.valueAsNumber + 1`.',
        },
        {
          text: '`"3"`',
          correct: false,
          explanation:
            'Não chega a haver soma numérica, porque `input.value` já é texto e `+` concatena logo.',
        },
        {
          text: '`"21"`',
          correct: true,
          explanation:
            '`value` é sempre texto, mesmo num campo numérico. Com um operando texto, `+` concatena.',
        },
      ],
    },
    solution: '`"21"`',
    reasoning:
      'Em JavaScript, `input.value` devolve sempre texto, mesmo num campo `type="number"`. Com texto num dos lados, `+` concatena em vez de somar, pelo que é preciso converter com `Number(...)` ou usar `valueAsNumber`.',
  },
  {
    id: 'lbaw-treino-cliente-04',
    title: 'A página recarrega na mesma',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      "// <form id=\"voto\" action=\"/votos\" method=\"post\"> ... </form>\nconst formulario = document.querySelector('#voto');\n\nformulario.addEventListener('submit', (evento) => {\n  fetch('/votos', { method: 'POST', body: new FormData(formulario) });\n});",
    definitionsLanguage: 'javascript',
    prompt:
      'O objetivo é enviar o voto sem sair da página, mas o navegador continua a navegar para `/votos` quando se submete o formulário. O que falta no início da função?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`evento.preventDefault()`',
          correct: true,
          explanation:
            'Cancela a ação normal do formulário, que é navegar para o endereço de `action`. O `fetch` passa a ser o único envio.',
        },
        {
          text: '`formulario.submit()`',
          correct: false,
          explanation:
            'Pede mais uma submissão normal, precisamente a navegação que se quer evitar.',
        },
        {
          text: '`formulario.reset()`',
          correct: false,
          explanation:
            'Repõe os valores iniciais dos campos. Não interfere com a submissão.',
        },
        {
          text: '`evento.stopPropagation()`',
          correct: false,
          explanation:
            'Impede que o evento chegue aos antepassados, mas o navegador continua a submeter o formulário.',
        },
      ],
    },
    solution: '`evento.preventDefault()`',
    reasoning:
      'Submeter um formulário tem um comportamento predefinido: enviar os dados e carregar a resposta como nova página. Para o substituir por AJAX é preciso cancelá-lo com `preventDefault()`. Parar a propagação é outra coisa, afeta apenas quem mais recebe o evento.',
  },
  {
    id: 'lbaw-treino-cliente-05',
    title: 'Alterar um objeto const',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      "const filtro = { categoria: 'livros' };\nfiltro.categoria = 'musica';\nconsole.log(filtro.categoria);",
    definitionsLanguage: 'javascript',
    prompt:
      'Em JavaScript moderno (modo estrito), o que acontece ao executar este excerto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Lança `SyntaxError`, porque objetos literais em JavaScript só podem ser declarados com `let`.',
          correct: false,
          explanation:
            'Declarar objetos ou arrays com `const` é sintaxe válida e prática comum quando a referência não muda.',
        },
        {
          text: 'Imprime `livros`, porque em modo estrito alterações a objetos `const` são ignoradas sem erro.',
          correct: false,
          explanation:
            'A alteração da propriedade ocorre normalmente; `const` não bloqueia mutações internas.',
        },
        {
          text: 'Imprime `musica`, porque `const` impede reatribuir a referência mas permite alterar propriedades.',
          correct: true,
          explanation:
            'A ligação `filtro` continua a apontar para o mesmo objeto; alterar `filtro.categoria` é válido e só `filtro = ...` lançaria `TypeError`.',
        },
        {
          text: 'Lança `TypeError` na segunda linha, porque `const` torna imutável todo o conteúdo do objeto.',
          correct: false,
          explanation:
            '`const` impede reatribuir a variável `filtro`, mas não congela as propriedades do objeto referenciado.',
        },
      ],
    },
    solution:
      'Imprime `musica`, porque `const` impede reatribuir a referência mas permite alterar propriedades.',
    reasoning:
      'Em JavaScript, `const` protege a ligação entre o identificador e o valor (não se pode executar `filtro = {}`), mas não torna imutável o objeto para o qual aponta. Para impedir alterações às propriedades de primeiro nível seria necessário usar `Object.freeze(filtro)`.',
    explanation: '/cadeiras/lbaw/cliente-desempenho/#âmbito-de-var-let-e-const',
  },
  {
    id: 'lbaw-treino-cliente-06',
    title: 'Guardar dados no browser',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    context:
      '| Requisito da aplicação | Comportamento pretendido |\n| --- | --- |\n| Persistência | Manter a preferência de tema mesmo depois de fechar e reabrir o navegador |\n| Tráfego HTTP | Não enviar esse valor automaticamente nos cabeçalhos de cada pedido ao servidor |\n| Acesso | Ler e atualizar o valor diretamente a partir de JavaScript no cliente |',
    prompt:
      'Qual mecanismo do navegador satisfaz os três requisitos indicados na tabela?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma variável global em `window`',
          correct: false,
          explanation:
            'Uma variável em memória perde-se ao recarregar a página ou ao fechar o navegador.',
        },
        {
          text: 'Um cookie com expiração longa',
          correct: false,
          explanation:
            'Persiste, mas o navegador envia-o nos pedidos que correspondam ao seu domínio e caminho. Falha o segundo requisito.',
        },
        {
          text: 'Uma entrada em `sessionStorage`',
          correct: false,
          explanation:
            'Não segue nos pedidos, mas dura só enquanto existir a sessão do separador. Falha o primeiro requisito.',
        },
        {
          text: 'Uma entrada em `localStorage`',
          correct: true,
          explanation:
            'Continua guardada depois de fechar o navegador, não é enviada nos pedidos e lê-se com `localStorage.getItem`.',
        },
      ],
    },
    solution: 'Uma entrada em `localStorage`',
    reasoning:
      'A Web Storage API oferece dois armazenamentos chave-valor no cliente que nunca são anexados automaticamente aos pedidos HTTP, ao contrário dos cookies: `sessionStorage` dura apenas enquanto a sessão do separador estiver aberta, enquanto `localStorage` persiste mesmo depois de fechar e reabrir o navegador.',
  },
  {
    id: 'lbaw-treino-cliente-07',
    title: 'O menu principal de um site',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    prompt:
      'Que estrutura HTML descreve melhor o menu principal para aceder às secções do site?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um `div` com uma lista `ul` de ligações `a`',
          correct: false,
          explanation:
            'As ligações e a lista funcionam, mas o `div` não identifica a zona como navegação para leitores de ecrã.',
        },
        {
          text: 'Um `form` com uma caixa `select` de opções',
          correct: false,
          explanation:
            'Um `select` serve para escolher um valor num formulário. As secções ficam escondidas e precisa de JavaScript.',
        },
        {
          text: 'Um `header` com uma fila de botões `button`',
          correct: false,
          explanation:
            'Um botão executa uma ação na página. Para ir para outra página usa-se uma ligação.',
        },
        {
          text: 'Um `nav` com uma lista `ul` de ligações `a`',
          correct: true,
          explanation:
            'O `nav` identifica a zona de navegação, a lista diz quantos itens há e cada `a` leva a uma página.',
        },
      ],
    },
    solution: 'Um `nav` com uma lista `ul` de ligações `a`',
    reasoning:
      'A escolha dos elementos dá informação que o CSS não dá. Um leitor de ecrã permite saltar diretamente para um `nav`, anuncia o número de itens da lista e apresenta as ligações como tal. O aspeto, em linha ou em coluna, trata-se depois com CSS.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#html-semântico-e-seletores-css',
  },
  {
    id: 'lbaw-treino-cliente-08',
    title: 'O logótipo e o menu na barra',
    source: 'Pergunta própria · Fácil',
    topic: 'cliente',
    definitions:
      '.barra {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}',
    definitionsLanguage: 'css',
    prompt:
      'A barra tem dois filhos: um logótipo com 60 px de altura e um menu com 20 px. Como ficam?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Em pontas opostas, com o menu encostado ao topo',
          correct: false,
          explanation:
            'Seria `align-items: flex-start`. Com `center`, o menu fica com 20 px livres em cima e em baixo.',
        },
        {
          text: 'Um por baixo do outro, centrados na barra',
          correct: false,
          explanation:
            'Seria `flex-direction: column`. Por omissão, os filhos ficam em linha.',
        },
        {
          text: 'Em pontas opostas, com o menu a meia altura',
          correct: true,
          explanation:
            '`space-between` empurra-os para os extremos do eixo horizontal. `align-items: center` centra-os no vertical.',
        },
        {
          text: 'Juntos ao centro, com o menu a meia altura',
          correct: false,
          explanation:
            'Seria `justify-content: center`. `space-between` põe o espaço livre entre os filhos.',
        },
      ],
    },
    solution: 'Em pontas opostas, com o menu a meia altura.',
    reasoning:
      'Num contentor flex em linha, `justify-content` distribui os filhos na horizontal e `align-items` alinha-os na vertical. Se a direção mudar para coluna, os dois eixos trocam.',
  },
  {
    id: 'lbaw-treino-cliente-09',
    title: 'Os campos que seguem no pedido',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      '<form method="post">\n  <input name="code" value="A1" readonly>\n  <input name="ref" value="Z9" disabled>\n  <input type="checkbox" name="gift">\n  <input id="note" value="hi">\n  <input name="qty" value="2">\n  <button>Enviar</button>\n</form>',
    definitionsLanguage: 'html',
    prompt:
      'O utilizador submete este formulário sem alterar nada. Que corpo é enviado?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`code=A1&qty=2&gift=off`',
          correct: false,
          explanation:
            'Uma checkbox desmarcada não é enviada, nem com o valor `off`.',
        },
        {
          text: '`code=A1&qty=2`',
          correct: true,
          explanation:
            'Vão os controlos com `name` e ativos. `readonly` é enviado. A checkbox desmarcada, o campo `disabled` e o campo sem `name` ficam de fora.',
        },
        {
          text: '`qty=2`',
          correct: false,
          explanation:
            'Confunde `readonly` com `disabled`: o primeiro só impede a edição.',
        },
        {
          text: '`code=A1&qty=2&ref=Z9`',
          correct: false,
          explanation:
            'Um controlo `disabled` nunca é enviado, mesmo tendo `name` e valor.',
        },
      ],
    },
    solution: '`code=A1&qty=2`',
    reasoning:
      'No servidor, a ausência de um campo de checkbox significa desmarcado. E `disabled` não protege um valor: o cliente controla o pedido.',
  },
  {
    id: 'lbaw-treino-cliente-10',
    title: 'Linhas acrescentadas mais tarde',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      "document.querySelectorAll('#list .remove').forEach(button => {\n  button.addEventListener('click', removeRow);\n});",
    definitionsLanguage: 'javascript',
    prompt:
      'Os botões com classe `remove` presentes no carregamento funcionam. Os das linhas acrescentadas depois por JavaScript não fazem nada. Qual é a melhor correção?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Guardar o resultado de `querySelectorAll` numa variável global e voltar a usar essa lista',
          correct: false,
          explanation:
            'A lista devolvida é estática e guardá-la não regista ouvintes nos elementos novos.',
        },
        {
          text: 'Carregar o script com `defer` para correr depois de o HTML ser lido',
          correct: false,
          explanation:
            '`defer` só atrasa a primeira execução. As linhas criadas mais tarde continuam sem ouvinte.',
        },
        {
          text: 'Registar o ouvinte em `#list` e identificar o botão a partir de `event.target`',
          correct: true,
          explanation:
            'O clique propaga-se até `#list`, que existe desde o início. É delegação de eventos e serve para linhas criadas depois.',
        },
        {
          text: 'Mudar o evento de `click` para `load` para apanhar os botões novos',
          correct: false,
          explanation:
            '`load` não é disparado quando se insere um botão no documento.',
        },
      ],
    },
    solution:
      'Registar o ouvinte em `#list` e identificar o botão a partir de `event.target`',
    reasoning:
      '`querySelectorAll` apanha os elementos que existem naquele momento. Um ouvinte no antepassado cobre os atuais e os futuros.',
  },
  {
    id: 'lbaw-treino-cliente-11',
    title: 'Guardar o perfil com fetch',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      "try {\n  const response = await fetch('/profile', options);\n  await response.json();\n  show('Guardado');\n} catch (error) {\n  show('Falhou');\n}",
    definitionsLanguage: 'javascript',
    prompt:
      'O servidor responde `500` com o corpo JSON `{"message":"Server Error"}`. O que faz este código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Fica à espera sem mostrar nada, porque a promessa não se resolve',
          correct: false,
          explanation: 'A resposta chegou, por isso a promessa resolve-se.',
        },
        {
          text: 'Mostra "Guardado", porque o `fetch` não rejeita com um estado 500',
          correct: true,
          explanation:
            'A promessa de `fetch` só é rejeitada quando não há resposta, por exemplo numa falha de rede. É preciso verificar `response.ok`.',
        },
        {
          text: 'Salta para o `catch` e mostra "Falhou" ao chamar `json()`',
          correct: false,
          explanation:
            'O corpo é JSON válido, por isso a conversão corre sem erro.',
        },
        {
          text: 'Salta para o `catch` e mostra "Falhou" logo depois do `fetch`',
          correct: false,
          explanation:
            'É o que muitos esperam, mas um estado de erro é uma resposta HTTP válida.',
        },
      ],
    },
    solution:
      'Mostra "Guardado", porque o `fetch` não rejeita com um estado 500.',
    reasoning:
      'Trata sempre os dois casos: exceções (rede, JSON inválido) e respostas com `ok` falso.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#pedidos-assíncronos-e-estados-da-interface',
  },
  {
    id: 'lbaw-treino-cliente-12',
    title: 'Um script no início do documento',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      '<head>\n  <title>Loja</title>\n  <script src="menu.js"></script>\n</head>\n<body>\n  <button id="abrir">Menu</button>\n</body>\n\n<!-- menu.js:\nconst botao = document.querySelector(\'#abrir\');\nbotao.addEventListener(\'click\', abrirMenu);\n-->',
    definitionsLanguage: 'html',
    prompt:
      'Ao abrir a página, a consola mostra que não é possível chamar `addEventListener` de `null`. Que alteração garante que o botão já existe quando `menu.js` corre?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pôr o atributo `async` no elemento `script`',
          correct: false,
          explanation:
            'Corre assim que acaba de ser descarregado. Pode calhar antes ou depois do botão, por isso não garante nada.',
        },
        {
          text: 'Usar `getElementById` em vez de `querySelector`',
          correct: false,
          explanation:
            'Também devolve `null`. O problema é o momento da procura, não a função usada.',
        },
        {
          text: 'Trocar `const` por `var` na declaração do botão',
          correct: false,
          explanation:
            'Muda o âmbito da variável, mas o valor continua a ser `null`.',
        },
        {
          text: 'Pôr o atributo `defer` no elemento `script`',
          correct: true,
          explanation:
            'O ficheiro é descarregado em paralelo e só corre depois de o documento estar todo interpretado.',
        },
      ],
    },
    solution: 'Pôr o atributo `defer` no elemento `script`',
    reasoning:
      'Um script clássico sem atributos interrompe a leitura do HTML e corre logo. O que vem depois ainda não está no DOM. `defer` adia a execução para o fim da leitura e mantém a ordem dos scripts. Pôr o script no fim do `body` tem um efeito parecido.',
  },
  {
    id: 'lbaw-treino-cliente-13',
    title: 'Combinadores CSS',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      '<section class="painel">\n  <p id="p0">Introdução</p>\n  <h2>Avisos</h2>\n  <p id="p1">Primeiro</p>\n  <p id="p2">Segundo</p>\n  <div>\n    <p id="p3">Terceiro</p>\n  </div>\n</section>',
    definitionsLanguage: 'html',
    prompt:
      'Aplicando a regra CSS `h2 ~ p { font-weight: bold; }` a este fragmento HTML, que parágrafos ficam a negrito?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`#p1`, `#p2` e `#p3`, porque os três parágrafos aparecem no documento depois do elemento `<h2>`.',
          correct: false,
          explanation:
            'O combinador `~` exige que os elementos partilhem o mesmo pai; `#p3` é filho de `<div>`, não irmão de `<h2>`.',
        },
        {
          text: 'Apenas `#p1` e `#p2`, porque são irmãos posteriores de `<h2>` dentro do mesmo elemento pai.',
          correct: true,
          explanation:
            '`~` é o combinador de irmãos subsequentes: exclui `#p0` (anterior a `<h2>`) e exclui `#p3` (descendente de `<div>`, com outro pai).',
        },
        {
          text: '`#p0`, `#p1` e `#p2`, porque os três partilham o mesmo elemento pai `<section>` com `<h2>`.',
          correct: false,
          explanation:
            'O combinador `~` corresponde apenas a irmãos que vêm depois de `<h2>`, excluindo `#p0`.',
        },
        {
          text: 'Apenas `#p1`, porque o combinador `~` seleciona somente o irmão imediatamente seguinte.',
          correct: false,
          explanation:
            'Selecionar apenas o irmão imediatamente seguinte corresponde ao combinador `+` (`h2 + p`), não a `~`.',
        },
      ],
    },
    solution:
      'Apenas `#p1` e `#p2`, porque são irmãos posteriores de `<h2>` dentro do mesmo elemento pai.',
    reasoning:
      'Em CSS, `A ~ B` (combinador de irmãos subsequentes) seleciona todos os elementos `B` que têm o mesmo pai que `A` e surgem após `A` na árvore do DOM. Assim, `#p0` fica fora por vir antes de `<h2>`, e `#p3` fica fora por estar aninhado dentro de `<div>`, deixando apenas `#p1` e `#p2`.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#html-semântico-e-seletores-css',
  },
  {
    id: 'lbaw-treino-cliente-14',
    title: 'Funções criadas num ciclo',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      'const funcoes = [];\nfor (var i = 0; i < 3; i++) {\n  funcoes.push(() => i);\n}\nconsole.log(funcoes[0](), funcoes[2]());',
    definitionsLanguage: 'javascript',
    prompt: 'Qual é a saída deste excerto JavaScript na consola?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`undefined undefined`, porque `i` deixa de existir assim que o bloco `for` termina.',
          correct: false,
          explanation:
            '`var` não tem âmbito de bloco; a variável continua viva e referenciada pelas closures com o valor `3`.',
        },
        {
          text: '`0 2`, porque cada arrow function guarda uma cópia do valor de `i` no instante em que é criada.',
          correct: false,
          explanation:
            'Closures em JavaScript capturam a ligação da variável, não uma cópia estática do valor; só com `let` existiria uma ligação distinta por iteração.',
        },
        {
          text: '`0 3`, porque apenas a última iteração ultrapassa a condição de paragem do ciclo.',
          correct: false,
          explanation:
            'Todas as três funções partilham a mesma variável `i`, pelo que devolvem todas o mesmo valor final.',
        },
        {
          text: '`3 3`, porque existe uma única variável `i` partilhada que vale `3` no final do ciclo.',
          correct: true,
          explanation:
            'Como `var` tem âmbito de função (ou global), todas as closures referenciam a mesma ligação `i`, que termina o ciclo com `3`.',
        },
      ],
    },
    solution:
      '`3 3`, porque existe uma única variável `i` partilhada que vale `3` no final do ciclo.',
    reasoning:
      'Declarações `var` têm âmbito de função e não criam uma nova ligação por iteração de um ciclo `for`. As três closures criadas no ciclo apontam para a mesma variável `i`, cujo valor após terminar o ciclo é `3`, imprimindo `3 3`. Substituir `var i` por `let i` cria uma ligação independente em cada iteração e produziria `0 2`.',
    explanation: '/cadeiras/lbaw/cliente-desempenho/#âmbito-de-var-let-e-const',
  },
  {
    id: 'lbaw-treino-cliente-15',
    title: 'Atualizações em tempo real',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    prompt:
      'Num editor colaborativo, o servidor central valida todas as alterações. Cada navegador envia e recebe várias por segundo, com pouca latência e sem fazer um pedido HTTP por mensagem. Que técnica se ajusta melhor?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'WebSockets',
          correct: true,
          explanation:
            'Depois do handshake inicial, o servidor e o navegador podem enviar mensagens a qualquer momento pela mesma ligação.',
        },
        {
          text: 'Polling periódico',
          correct: false,
          explanation:
            'Cada consulta é um novo pedido HTTP, e o cliente só recebe novidades no intervalo seguinte.',
        },
        {
          text: 'WebRTC',
          correct: false,
          explanation:
            'Serve para comunicação direta entre navegadores, como áudio e vídeo. Aqui as alterações têm de passar pelo servidor central.',
        },
        {
          text: 'Long polling',
          correct: false,
          explanation:
            'Depois de cada resposta, o navegador tem de fazer outro pedido HTTP. As edições enviadas também precisam de pedidos próprios.',
        },
      ],
    },
    solution: 'WebSockets.',
    reasoning:
      'Polling periódico desperdiça pedidos quando não há eventos e obriga a escolher entre carga e latência. Long polling reduz pedidos vazios mas recria o ciclo pedido-resposta HTTP a cada evento. WebSockets cria uma ligação persistente e bidirecional entre navegador e servidor, adequada a fluxos frequentes nos dois sentidos como chats ou edição colaborativa.',
  },
  {
    id: 'lbaw-treino-cliente-16',
    title: 'A lista que não se adapta ao telemóvel',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      '.lista { display: flex; }\n\n@media (max-width: 600px) {\n  .lista { flex-direction: column; }\n}',
    definitionsLanguage: 'css',
    prompt:
      'Num computador, a lista fica em coluna quando a janela tem 400 px. Num telemóvel com 390 px, a página aparece em miniatura e a lista continua em linha. O que falta no `head`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`<link rel="stylesheet" href="app.css" media="screen">`',
          correct: false,
          explanation:
            'Aplica os estilos ao ecrã, que já é o comportamento normal, sem alterar a largura do viewport no telemóvel.',
        },
        {
          text: '`<meta name="viewport" content="width=device-width">`',
          correct: true,
          explanation:
            'Sem esta etiqueta, o telemóvel desenha a página como se tivesse cerca de 980 px e depois reduz tudo.',
        },
        {
          text: '`<meta name="viewport" content="width=980">`',
          correct: false,
          explanation:
            'Fixa o viewport em 980 px, acima dos 600 px da media query, mantendo a lista em linha.',
        },
        {
          text: '`<meta name="mobile-web-app-capable" content="yes">`',
          correct: false,
          explanation:
            'Permite abrir a página em ecrã inteiro a partir de um atalho, mas não ajusta a largura do viewport.',
        },
      ],
    },
    solution: '`<meta name="viewport" content="width=device-width">`',
    reasoning:
      'A media query compara com a largura do viewport, não com a do aparelho. Por compatibilidade com sites antigos, os telemóveis usam um viewport largo quando a página não diz outra coisa. `width=device-width` faz com que os dois valores coincidam.',
  },
  {
    id: 'lbaw-treino-cliente-17',
    title: 'Enviar uma nota com fetch',
    source: 'Pergunta própria · Média',
    topic: 'cliente',
    definitions:
      "await fetch('/notas', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: { titulo: 'Compras', texto: 'Pão e leite' },\n});",
    definitionsLanguage: 'javascript',
    prompt: 'O que recebe o servidor no corpo deste pedido?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O JSON com o título e o texto da nota',
          correct: false,
          explanation:
            'O cabeçalho só descreve o corpo. Não faz a conversão do objeto para JSON.',
        },
        {
          text: 'Um corpo vazio, sem nenhum dos campos',
          correct: false,
          explanation:
            'O objeto não é ignorado: é convertido num texto que não serve para nada.',
        },
        {
          text: 'Os dois campos, como num formulário HTML',
          correct: false,
          explanation:
            'Isso aconteceria com um corpo do tipo `URLSearchParams` ou `FormData`.',
        },
        {
          text: 'O texto `[object Object]`, que não é JSON',
          correct: true,
          explanation:
            'O `fetch` converte o objeto em texto da forma habitual em JavaScript. Falta `JSON.stringify`.',
        },
      ],
    },
    solution: 'O texto `[object Object]`, que não é JSON.',
    reasoning:
      '`body` aceita texto, `FormData`, `URLSearchParams` e outros tipos próprios. Um objeto simples não é nenhum deles e passa por `String(objeto)`. A forma certa é `body: JSON.stringify({ ... })`, com o `Content-Type` a dizer que é JSON.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#pedidos-assíncronos-e-estados-da-interface',
  },
  {
    id: 'lbaw-treino-cliente-18',
    title: 'Um clique no ícone',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      "<button data-id=\"7\"><span>★</span> Guardar</button>\n<script>\n  document.querySelector('button').addEventListener('click', e => {\n    console.log(e.target.dataset.id, e.currentTarget.dataset.id);\n  });\n</script>",
    definitionsLanguage: 'html',
    prompt:
      'O utilizador clica exatamente no ícone dentro do botão. O que é escrito na consola?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`7 undefined`',
          correct: false,
          explanation:
            'Troca os dois: `currentTarget` é o dono do ouvinte, não o elemento clicado.',
        },
        {
          text: '`undefined undefined`',
          correct: false,
          explanation: 'O botão tem `data-id="7"` e é o `currentTarget`.',
        },
        {
          text: '`undefined 7`',
          correct: true,
          explanation:
            '`target` é o elemento mais interior clicado, o `span`, que não tem `data-id`. `currentTarget` é o elemento onde o ouvinte foi registado, o botão.',
        },
        {
          text: '`7 7`',
          correct: false,
          explanation:
            'Só se o clique fosse no botão fora do `span`, caso em que os dois são o mesmo.',
        },
      ],
    },
    solution: '`undefined 7`',
    reasoning:
      "Com filhos dentro de um botão, `event.target` pode não ser o botão. Usa `currentTarget` ou `event.target.closest('button')`.",
  },
  {
    id: 'lbaw-treino-cliente-19',
    title: 'Resultados de uma pesquisa antiga',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      "input.addEventListener('input', async () => {\n  const response = await fetch('/fragments/search?q=' + encodeURIComponent(input.value));\n  list.innerHTML = await response.text();\n});",
    definitionsLanguage: 'javascript',
    prompt:
      'Cada tecla dispara um pedido e a resposta substitui a lista. O utilizador escreve depressa `ca` e depois `cat`, e por vezes a lista fica com os resultados de `ca`. Qual é a correção que garante o resultado certo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Enviar os pedidos com `POST` para o browser os processar pela ordem',
          correct: false,
          explanation: 'O método não impõe ordem de chegada das respostas.',
        },
        {
          text: 'Cancelar o pedido anterior com um `AbortController` antes de fazer o novo',
          correct: true,
          explanation:
            'As respostas podem chegar fora de ordem. Abortar o pedido anterior impede que a sua resposta substitua a lista.',
        },
        {
          text: 'Trocar o evento `input` por `keyup` para disparar depois de cada tecla',
          correct: false,
          explanation:
            'Continua a haver vários pedidos em curso. A ordem das respostas fica por garantir.',
        },
        {
          text: 'Guardar o texto da resposta numa variável antes de o atribuir à lista',
          correct: false,
          explanation:
            'Cada evento tem a sua execução e a sua variável. A resposta antiga continua a poder chegar no fim.',
        },
      ],
    },
    solution:
      'Cancelar o pedido anterior com um `AbortController` antes de fazer o novo.',
    reasoning:
      'Um atraso antes de pedir (debounce) reduz o número de pedidos, mas não garante a ordem. É preciso cancelar ou ignorar as respostas antigas. Ao cancelar, o `fetch` rejeita com `AbortError`, que o código deve tratar.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#pedidos-assíncronos-e-estados-da-interface',
  },
  {
    id: 'lbaw-treino-cliente-20',
    title: 'Acrescentar um item à lista',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      "<div id=\"box\"><button id=\"first\">Primeiro</button></div>\n<script>\n  const box = document.getElementById('box');\n  const first = document.getElementById('first');\n  first.addEventListener('click', () => alert('Olá'));\n\n  function addItem() {\n    box.innerHTML += '<button>Outro</button>';\n  }\n  addItem();\n</script>",
    definitionsLanguage: 'html',
    prompt:
      'Depois de `addItem()`, o utilizador clica em `Primeiro`. O que acontece?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'É mostrado o alerta duas vezes, porque o ouvinte foi registado de novo',
          correct: false,
          explanation:
            'Reconstruir o HTML não volta a executar `addEventListener`.',
        },
        {
          text: 'É mostrado o alerta uma vez, porque só se acrescentou um elemento',
          correct: false,
          explanation:
            'Parece que só se acrescenta no fim, mas a atribuição reconstrói toda a lista.',
        },
        {
          text: 'É lançada uma exceção, porque a variável `first` deixa de existir',
          correct: false,
          explanation:
            'A variável continua a apontar para o nó antigo, que apenas saiu do documento.',
        },
        {
          text: 'Nada, porque o botão original foi substituído por um novo sem ouvinte',
          correct: true,
          explanation:
            '`innerHTML +=` lê o conteúdo como texto e volta a criar todos os filhos. Os ouvintes registados com `addEventListener` não passam para os novos nós.',
        },
      ],
    },
    solution:
      'Nada, porque o botão original foi substituído por um novo sem ouvinte.',
    reasoning:
      "Para acrescentar sem destruir usa `insertAdjacentHTML('beforeend', ...)` ou `append`.",
  },
  {
    id: 'lbaw-treino-cliente-21',
    title: 'Ordem das mensagens na consola',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      'async function carregar() {\n  console.log(1);\n  await null;\n  console.log(2);\n}\n\nsetTimeout(() => console.log(3), 0);\ncarregar();\nconsole.log(4);',
    definitionsLanguage: 'javascript',
    prompt:
      'Este script corre do princípio ao fim. Por que ordem aparecem os números na consola?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '3, 1, 4, 2',
          correct: false,
          explanation:
            'Supõe que 0 ms significa já. O `setTimeout` só agenda, e a função espera que o script termine.',
        },
        {
          text: '1, 4, 3, 2',
          correct: false,
          explanation:
            'Supõe que o temporizador de 0 ms passa à frente. As microtarefas, como a continuação do `await`, correm antes.',
        },
        {
          text: '1, 4, 2, 3',
          correct: true,
          explanation:
            'O código síncrono acaba primeiro (1, 4). Depois corre a continuação do `await` e só então o temporizador.',
        },
        {
          text: '1, 2, 4, 3',
          correct: false,
          explanation:
            'Supõe que `await null` não suspende a função. O `await` devolve o controlo a quem chamou, mesmo sem haver nada por que esperar.',
        },
      ],
    },
    solution: '1, 4, 2, 3.',
    reasoning:
      'O JavaScript da página corre numa só linha de execução. O script atual termina primeiro, depois esvazia-se a fila de microtarefas (promises e `await`) e só então se passa à tarefa seguinte, como um temporizador. Por isso `setTimeout(f, 0)` não quer dizer "executa agora".',
  },
  {
    id: 'lbaw-treino-cliente-22',
    title: 'Quatro regras para o mesmo link',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      '<style>\n  a.ativo { color: red; }\n  .menu a { color: green; }\n  nav a   { color: blue; }\n  a       { color: black; }\n</style>\n\n<nav class="menu">\n  <a class="ativo" href="/">Início</a>\n</nav>',
    definitionsLanguage: 'html',
    prompt:
      'De que cor fica o texto "Início", considerando só este CSS e nenhum estado como `:hover`?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Vermelho',
          correct: false,
          explanation:
            'Supõe que uma classe no próprio elemento pesa mais do que uma classe num antepassado. A especificidade não vê essa diferença.',
        },
        {
          text: 'Verde',
          correct: true,
          explanation:
            '`a.ativo` e `.menu a` têm a mesma especificidade: uma classe e um elemento. No empate ganha a que vem depois.',
        },
        {
          text: 'Preto',
          correct: false,
          explanation:
            'Ser a última regra só decide empates. `a` tem a especificidade mais baixa das quatro.',
        },
        {
          text: 'Azul',
          correct: false,
          explanation:
            '`nav a` vem mais tarde, mas só tem dois seletores de elemento. Perde para qualquer regra com uma classe.',
        },
      ],
    },
    solution: 'Verde.',
    reasoning:
      'Entre regras da mesma origem e importância, compara-se primeiro a especificidade: ids, depois classes, depois elementos. Só em caso de empate conta a ordem no ficheiro. A distância entre o elemento e o antepassado referido no seletor não entra nas contas.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#estrutura-apresentação-e-comportamento',
  },
  {
    id: 'lbaw-treino-cliente-23',
    title: 'Colunas num ecrã largo',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      '.grelha {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n\n@media (min-width: 1024px) {\n  .grelha { grid-template-columns: repeat(4, 1fr); }\n}\n\n@media (min-width: 640px) {\n  .grelha { grid-template-columns: repeat(2, 1fr); }\n}',
    definitionsLanguage: 'css',
    prompt: 'Quantas colunas tem a grelha numa janela com 1280 px de largura?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2',
          correct: true,
          explanation:
            'As duas media queries são verdadeiras e têm a mesma especificidade. Aplica-se a última do ficheiro, a de 640 px.',
        },
        {
          text: '6',
          correct: false,
          explanation:
            'As declarações não se somam. Para cada propriedade fica um único valor.',
        },
        {
          text: '4',
          correct: false,
          explanation:
            'Seria o esperado por quem escreveu o CSS, mas o limite mais alto não dá prioridade à regra. A de 640 px vem depois e substitui-a.',
        },
        {
          text: '1',
          correct: false,
          explanation:
            'A primeira regra aplica-se a qualquer largura, mas as regras seguintes, também verdadeiras, substituem-na.',
        },
      ],
    },
    solution: '2.',
    reasoning:
      'Uma media query liga ou desliga regras, sem lhes aumentar a especificidade. A 1280 px, `min-width: 640px` também é verdade. Num CSS que parte do ecrã pequeno, os limites `min-width` escrevem-se por ordem crescente, para o maior ficar no fim.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#estrutura-apresentação-e-comportamento',
  },
  {
    id: 'lbaw-treino-cliente-24',
    title: 'Duas variáveis com o mesmo nome',
    source: 'Pergunta própria · Difícil',
    topic: 'cliente',
    definitions:
      'let preco = 20;\nfunction calcular() {\n  console.log(preco);\n  let preco = 50;\n}\ncalcular();',
    definitionsLanguage: 'javascript',
    prompt:
      'Em JavaScript moderno, qual é o resultado da execução deste código?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Imprime `undefined`, porque declarações `let` são inicializadas com `undefined` no topo da função.',
          correct: false,
          explanation:
            'A inicialização automática com `undefined` acontece com `var`; `let` permanece sem inicialização na zona morta temporal.',
        },
        {
          text: 'Imprime `50`, porque o motor JavaScript eleva tanto a declaração como a atribuição de `let`.',
          correct: false,
          explanation:
            'Em JavaScript nenhuma declaração (`var`, `let` ou `const`) eleva o valor atribuído.',
        },
        {
          text: 'Lança `ReferenceError`, porque o `let preco` interior oculta o exterior e está na zona morta temporal.',
          correct: true,
          explanation:
            'O identificador `preco` dentro de `calcular()` refere-se à ligação local criada por `let`, que não pode ser lida antes da sua linha de inicialização.',
        },
        {
          text: 'Imprime `20`, porque o `let preco = 50` ainda não foi executado na linha do `console.log`.',
          correct: false,
          explanation:
            'A declaração `let preco` no interior da função oculta a variável exterior em todo o bloco da função desde o seu início.',
        },
      ],
    },
    solution:
      'Lança `ReferenceError`, porque o `let preco` interior oculta o exterior e está na zona morta temporal.',
    reasoning:
      'Dentro do bloco de `calcular()`, a declaração `let preco = 50` reserva o nome `preco` no âmbito local desde o início do bloco, ocultando a variável exterior `preco = 20`. Contudo, ao contrário de `var`, uma ligação `let` entra na Temporal Dead Zone (TDZ) até ser inicializada; lê-la antes da linha `let preco = 50` lança `ReferenceError`.',
    explanation: '/cadeiras/lbaw/cliente-desempenho/#âmbito-de-var-let-e-const',
  },
];
