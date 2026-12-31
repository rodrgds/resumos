import type { ExamQuestion } from '../../../lib/exam-question';

export const treinoQualidade: ExamQuestion[] = [
  {
    id: 'lbaw-treino-qualidade-01',
    title: 'Um campo de email',
    source: 'Pergunta própria · Fácil',
    topic: 'qualidade',
    definitions: '<input id="mail" type="email" placeholder="Email">',
    definitionsLanguage: 'html',
    prompt: 'Que alteração melhora mais a acessibilidade deste campo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Acrescentar `tabindex="1"` ao campo',
          correct: false,
          explanation:
            'Um `input` já recebe foco. Valores positivos de `tabindex` baralham a ordem natural.',
        },
        {
          text: 'Acrescentar `role="textbox"` ao campo',
          correct: false,
          explanation:
            'Um `input` de email já tem esse papel por omissão. Repeti-lo não acrescenta nada.',
        },
        {
          text: 'Repetir o `placeholder` no atributo `title`',
          correct: false,
          explanation:
            'O `title` costuma aparecer só ao passar o rato. Quem usa teclado ou ecrã tátil continua sem uma etiqueta visível.',
        },
        {
          text: 'Acrescentar uma `label` com `for="mail"`',
          correct: true,
          explanation:
            'A `label` dá ao campo um nome visível e persistente, que o leitor de ecrã anuncia, e aumenta a zona de clique.',
        },
      ],
    },
    solution: 'Acrescentar uma `label` com `for="mail"`',
    reasoning:
      'O `placeholder` desaparece quando se escreve. Alguns leitores de ecrã usam-no como nome quando não há melhor, mas não substitui uma etiqueta. Uma `label` ligada pelo `for` ao `id` do campo fica sempre visível e serve toda a gente.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-02',
    title: 'Duas versões da página de registo',
    source: 'Pergunta própria · Fácil',
    topic: 'qualidade',
    prompt:
      'Um site com muitas visitas tem duas versões já implementadas da página de registo e quer saber, com dados de uso real, qual leva mais pessoas a concluir o registo. Que técnica deve usar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Avaliação heurística',
          correct: false,
          explanation:
            'Encontra violações de boas práticas com peritos, sem utilizadores reais. Não mede registos concluídos.',
        },
        {
          text: 'Teste A/B',
          correct: true,
          explanation:
            'Distribui visitas reais ao acaso pelas duas versões prontas e compara qual leva mais pessoas a concluir o registo.',
        },
        {
          text: 'Teste think-aloud',
          correct: false,
          explanation:
            'Explica porque é que as pessoas hesitam, mas faz-se com poucos participantes e não mede taxas de conversão.',
        },
        {
          text: 'Protótipo em papel',
          correct: false,
          explanation:
            'É útil e barato antes de haver código, para simular um fluxo. Aqui as versões já existem e há visitas reais.',
        },
      ],
    },
    solution: 'Teste A/B.',
    reasoning:
      'O teste A/B responde a "qual resulta melhor?" e precisa de versões implementadas, tráfego e um objetivo claro. Os testes com poucas pessoas respondem a "porque falham?". As técnicas completam-se, mas não medem o mesmo.',
  },
  {
    id: 'lbaw-treino-qualidade-03',
    title: 'Campos assinalados a vermelho',
    source: 'Pergunta própria · Fácil',
    topic: 'qualidade',
    context:
      'Um formulário de registo é enviado com erros. A página conserva os valores e muda para vermelho o contorno dos campos inválidos. Não há mais nenhuma alteração.',
    prompt:
      'Qual é o principal problema de acessibilidade desta forma de mostrar os erros?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A validação devia ser feita só depois no servidor',
          correct: false,
          explanation:
            'A validação no servidor é necessária, mas não muda a forma como o erro é comunicado.',
        },
        {
          text: 'Os valores escritos deviam ser limpos após o erro',
          correct: false,
          explanation:
            'Limpar os campos obriga a repetir o trabalho. Conservar os valores ajuda a corrigir.',
        },
        {
          text: 'A informação sobre o erro é transmitida só pela cor',
          correct: true,
          explanation:
            'Quem não distingue o vermelho ou usa leitor de ecrã não sabe que campos falharam nem porquê.',
        },
        {
          text: 'A cor vermelha não pode ser usada em formulários',
          correct: false,
          explanation:
            'Pode ser usada, desde que acompanhada por texto ou outro sinal que não dependa da cor.',
        },
      ],
    },
    solution: 'A informação sobre o erro é transmitida só pela cor.',
    reasoning:
      'A cor pode reforçar uma mensagem, mas não deve ser o único meio de a transmitir. Um texto junto ao campo, ligado a ele com `aria-describedby`, diz o que falhou e como corrigir.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-04',
    title: 'Ativar a compressão no servidor',
    source: 'Pergunta própria · Fácil',
    topic: 'qualidade',
    prompt:
      'Quatro ficheiros têm 400 KB cada. Qual deles fica muito mais pequeno na rede quando o servidor passa a usar gzip?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`app.js`',
          correct: true,
          explanation:
            'É texto com muitas repetições, por isso comprime bem. Costuma ficar com menos de metade do tamanho.',
        },
        {
          text: '`fonte.woff2`',
          correct: false,
          explanation:
            'O WOFF2 já inclui compressão. O gzip só gastaria tempo de processador.',
        },
        {
          text: '`video.mp4`',
          correct: false,
          explanation:
            'O vídeo já está comprimido por um codec próprio. O ganho seria quase nulo.',
        },
        {
          text: '`capa.jpg`',
          correct: false,
          explanation:
            'O JPEG já é um formato comprimido. O gzip quase não o reduz.',
        },
      ],
    },
    solution: '`app.js`',
    reasoning:
      'O gzip e o Brotli procuram repetições. Funcionam bem em HTML, CSS, JavaScript, JSON e SVG. As imagens e o vídeo reduzem-se de outra forma: dimensões adequadas, melhor formato ou mais compressão com perdas.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#melhorar-o-recurso-que-limita-o-percurso',
  },
  {
    id: 'lbaw-treino-qualidade-05',
    title: 'Onde está o tempo',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    context:
      '| Etapa (em sequência) | Tempo |\n|---|---|\n| Espera pelo primeiro byte do HTML | 1,9 s |\n| Transferência do HTML | 0,1 s |\n| CSS e JavaScript | 0,2 s |\n| Imagem principal | 0,1 s |',
    prompt:
      'Uma medição de uma página mostra os tempos da tabela. Que intervenção ataca o maior limite até o conteúdo principal aparecer?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Perfilar o servidor e reduzir o trabalho antes da resposta',
          correct: true,
          explanation:
            'O tempo até ao primeiro byte é 1,9 s de um total de 2,3 s. É aí que há mais a ganhar.',
        },
        {
          text: 'Minificar o CSS e o JavaScript carregados pela página',
          correct: false,
          explanation:
            'Só atua nos 0,2 s de CSS e JavaScript, sem reduzir a espera pelo servidor.',
        },
        {
          text: 'Converter as imagens da página para um formato moderno e mais leve',
          correct: false,
          explanation:
            'A imagem principal demora 0,1 s, por isso o ganho máximo é pequeno.',
        },
        {
          text: 'Aumentar a duração da cache dos ficheiros estáticos',
          correct: false,
          explanation:
            'Ajuda em visitas repetidas, mas não reduz o tempo de gerar o documento.',
        },
      ],
    },
    solution: 'Perfilar o servidor e reduzir o trabalho antes da resposta.',
    reasoning:
      'Antes de otimizar, mede e divide o tempo total. A melhoria máxima de uma etapa é limitada pela sua fatia.',
    explanation: '/cadeiras/lbaw/cliente-desempenho/#dividir-o-tempo-observado',
  },
  {
    id: 'lbaw-treino-qualidade-06',
    title: 'Mais resultados sem recarregar',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    prompt:
      'Ao carregar em "Ver mais", o JavaScript acrescenta 20 artigos ao fim da lista e o foco fica no botão. Quem vê o ecrã nota a mudança, mas quem usa um leitor de ecrã não recebe nenhum aviso. Que alteração resolve esta falta?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Escrever "Mais 20 artigos carregados" num elemento já existente com `aria-hidden="true"`',
          correct: false,
          explanation:
            'Esse atributo retira o elemento da árvore de acessibilidade. O aviso ficaria só para quem vê.',
        },
        {
          text: 'Escrever "Mais 20 artigos carregados" no atributo `alt` do botão',
          correct: false,
          explanation:
            'O `alt` descreve imagens. Num elemento `button` não tem efeito e não anuncia alterações.',
        },
        {
          text: 'Escrever "Mais 20 artigos carregados" no atributo `title` da lista',
          correct: false,
          explanation:
            'O `title` é uma descrição adicional. Alterá-lo não costuma provocar nenhum anúncio.',
        },
        {
          text: 'Escrever "Mais 20 artigos carregados" num elemento já existente com `role="status"`',
          correct: true,
          explanation:
            'É uma região viva. O leitor de ecrã anuncia a mudança de texto sem tirar o foco do botão.',
        },
      ],
    },
    solution:
      'Escrever "Mais 20 artigos carregados" num elemento já existente com `role="status"`',
    reasoning:
      'Num carregamento normal, o leitor de ecrã percebe que há uma página nova. Com AJAX, a página muda em silêncio. Um elemento com `role="status"` já presente na página equivale a `aria-live="polite"`: quando o texto muda, é lido na próxima pausa. O mesmo serve para "Guardado" ou "Sem resultados".',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-07',
    title: 'Um botão só com um ícone',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    definitions:
      '<button type="button" class="icone">\n  <svg aria-hidden="true" viewBox="0 0 24 24">\n    <path d="M6 3h12v18l-6-4-6 4z"/>\n  </svg>\n</button>',
    definitionsLanguage: 'html',
    prompt:
      'Um leitor de ecrã anuncia este elemento apenas como "botão". Que alteração lhe dá um nome que o leitor de ecrã possa anunciar?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pôr `<title>Guardar nos favoritos</title>` no `svg`',
          correct: false,
          explanation:
            'Podia servir, mas o `svg` tem `aria-hidden="true"` e fica fora do que o leitor de ecrã recebe.',
        },
        {
          text: 'Pôr `alt="Guardar nos favoritos"` no `button`',
          correct: false,
          explanation:
            'O `alt` pertence a elementos como `img`. Num `button` não tem efeito no nome.',
        },
        {
          text: 'Pôr `aria-label="Guardar nos favoritos"` no `button`',
          correct: true,
          explanation:
            'Define o nome acessível do botão, que passa a ser anunciado com a sua função.',
        },
        {
          text: 'Pôr `name="Guardar nos favoritos"` no `button`',
          correct: false,
          explanation:
            'O `name` identifica o controlo no envio do formulário. Não é lido como nome acessível.',
        },
      ],
    },
    solution: 'Pôr `aria-label="Guardar nos favoritos"` no `button`',
    reasoning:
      'O nome acessível de um botão costuma vir do texto que ele contém. Com um ícone escondido do leitor de ecrã não sobra texto. Pode dar-se um nome com `aria-label` ou com texto visível, que ajuda ainda mais pessoas.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-08',
    title: 'A capa e o título no mesmo link',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    definitions:
      '<a href="/livros/17">\n  <img src="/capas/capa-17.jpg" alt="?">\n  <span>Os Maias</span>\n</a>',
    definitionsLanguage: 'html',
    prompt:
      'A capa só repete o que o título já diz. Que valor deve ter o texto alternativo, para um leitor de ecrã anunciar o link uma vez e sem ruído?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Sem atributo `alt`',
          correct: false,
          explanation:
            'Sem `alt`, alguns leitores de ecrã leem o nome do ficheiro. Omitir não é o mesmo que deixar vazio.',
        },
        {
          text: '`alt=""`, vazio',
          correct: true,
          explanation:
            'Marca a imagem como dispensável. O link fica com o nome dado pelo texto "Os Maias".',
        },
        {
          text: '`alt="Os Maias"`',
          correct: false,
          explanation:
            'É uma boa descrição para uma capa isolada. Aqui o link seria lido como "Os Maias Os Maias".',
        },
        {
          text: '`alt="capa-17.jpg"`',
          correct: false,
          explanation:
            'O nome do ficheiro não diz nada a quem ouve e seria lido junto do título.',
        },
      ],
    },
    solution: '`alt=""`, vazio.',
    reasoning:
      'O texto alternativo depende da função da imagem naquele contexto. Se a informação já está em texto ao lado, no mesmo link, a imagem é redundante e leva `alt=""`. A mesma capa sozinha num link precisaria do título no `alt`.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#verificação-de-contraste-e-teclado',
  },
  {
    id: 'lbaw-treino-qualidade-09',
    title: 'O texto que salta durante a leitura',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    context:
      'Num artigo com fotografias entre os parágrafos, o texto aparece logo. À medida que cada fotografia chega, os parágrafos seguintes são empurrados para baixo.',
    definitions: '<img src="/fotos/ponte.jpg" alt="Ponte ao fim da tarde">',
    definitionsLanguage: 'html',
    prompt:
      'A largura e a altura reais de cada fotografia são conhecidas. Que alteração evita que o texto salte?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Indicar `width` e `height` em cada `img`',
          correct: true,
          explanation:
            'O navegador calcula a proporção e reserva o espaço antes de a fotografia chegar.',
        },
        {
          text: 'Indicar `decoding="async"` em cada `img`',
          correct: false,
          explanation:
            'Permite descodificar a imagem sem bloquear o resto da página, mas não reserva o espaço antes de ela chegar.',
        },
        {
          text: 'Indicar `fetchpriority="high"` em cada `img`',
          correct: false,
          explanation:
            'Altera a prioridade do pedido. A fotografia chega na mesma depois do texto e empurra-o.',
        },
        {
          text: 'Indicar `loading="lazy"` em cada `img`',
          correct: false,
          explanation:
            'Adia o pedido das imagens afastadas. Sem dimensões, o texto continua a saltar quando elas chegam.',
        },
      ],
    },
    solution: 'Indicar `width` e `height` em cada `img`',
    reasoning:
      'Sem dimensões, a imagem ocupa pouco ou nenhum espaço até ser descarregada, e depois obriga a refazer o layout. Com `width` e `height`, o navegador conhece a proporção à partida, mesmo que o CSS use `max-width: 100%` e `height: auto`.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#melhorar-o-recurso-que-limita-o-percurso',
  },
  {
    id: 'lbaw-treino-qualidade-10',
    title: 'Contraste de quatro textos',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    context:
      'Quatro textos sobre fundo branco numa página de bilheteira (em CSS, 18 pt são 24 px e 14 pt são cerca de 18,7 px):\n\n| Elemento | Tamanho e peso | Rácio medido |\n| --- | --- | --- |\n| Corpo de descrição | 16 px normal | 4,1 : 1 |\n| Subtítulo de secção | 24 px normal | 3,4 : 1 |\n| Preço em destaque | 19 px negrito | 3,2 : 1 |\n| Nota de rodapé | 13 px normal | 4,7 : 1 |',
    prompt:
      'Qual destes textos não cumpre o contraste mínimo do nível AA das WCAG 2.1?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O corpo de descrição',
          correct: true,
          explanation: 'É texto normal e precisa de 4,5 : 1. Tem 4,1 : 1.',
        },
        {
          text: 'O preço em destaque',
          correct: false,
          explanation:
            'Com 19 px a negrito passa os 14 pt e conta como texto grande. Precisa de 3 : 1 e tem 3,2 : 1.',
        },
        {
          text: 'O subtítulo de secção',
          correct: false,
          explanation:
            'Com 24 px (18 pt) conta como texto grande mesmo sem negrito. Precisa de 3 : 1 e tem 3,4 : 1.',
        },
        {
          text: 'A nota de rodapé',
          correct: false,
          explanation:
            'O mínimo não sobe quando a letra é mais pequena. Precisa de 4,5 : 1 e tem 4,7 : 1. O valor 7 : 1 é do nível AAA.',
        },
      ],
    },
    solution: 'O corpo de descrição.',
    reasoning:
      'No nível AA, o texto normal precisa de 4,5 : 1 e o texto grande de 3 : 1. É grande a partir de 18 pt em peso normal ou de 14 pt a negrito. As letras grandes e grossas leem-se com menos contraste, por isso o limite é mais baixo.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-11',
    title: 'Uma janela modal e o teclado',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    context:
      'Numa tabela de encomendas, cada linha tem um botão "Cancelar" que abre um diálogo modal feito com `div`. Uma pessoa que usa só o teclado abre-o na linha 30. Ao carregar em Tab, passa para a linha 31 da tabela, que está tapada pelo diálogo.',
    prompt: 'Como se deve gerir o foco neste diálogo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Deixar o foco na tabela e dar `tabindex="1"` aos botões do diálogo',
          correct: false,
          explanation:
            'A pessoa continuaria a percorrer a tabela por trás do diálogo. Um `tabindex` positivo só baralha a ordem da página.',
        },
        {
          text: 'Mover o foco para o diálogo, contê-lo lá e, ao fechar, levá-lo ao topo',
          correct: false,
          explanation:
            'A abertura está certa, mas ao fechar a pessoa perde o lugar e tem de percorrer 29 linhas outra vez.',
        },
        {
          text: 'Deixar o foco na tabela e anunciar o diálogo com `role="alert"`',
          correct: false,
          explanation:
            'O aviso seria lido, mas os botões do diálogo continuavam longe do foco e a tabela continuava ativa.',
        },
        {
          text: 'Mover o foco para o diálogo, contê-lo lá e, ao fechar, devolvê-lo à origem',
          correct: true,
          explanation:
            'A pessoa chega logo aos botões do diálogo, não sai dele por engano e volta ao botão da linha 30.',
        },
      ],
    },
    solution:
      'Mover o foco para o diálogo, contê-lo lá e, ao fechar, devolvê-lo à origem.',
    reasoning:
      'Um diálogo modal bloqueia o resto da página, e o teclado tem de respeitar isso. O foco entra ao abrir, circula só lá dentro e volta ao controlo de origem ao fechar. A tecla `Esc` também deve fechar o diálogo. O elemento `dialog` aberto com `showModal()` já trata de grande parte disto.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#verificação-de-contraste-e-teclado',
  },
  {
    id: 'lbaw-treino-qualidade-12',
    title: 'Acelerar uma página de reservas',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    context:
      'Um pedido à página de reservas demora 200 ms, sem partes em paralelo: 30 ms na aplicação PHP, 50 ms no SQL, 20 ms na serialização e 100 ms entre rede e renderização.',
    prompt:
      'Um índice novo reduz o SQL de 50 ms para 10 ms. Que efeito tem no pedido completo?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Passa a 40 ms, um ganho de 5 vezes',
          correct: false,
          explanation:
            'O ganho de 5 vezes só vale para a parte do SQL. As outras três somam 150 ms e não mudaram.',
        },
        {
          text: 'Passa a 160 ms, um ganho de 1,25 vezes',
          correct: true,
          explanation: '30 + 10 + 20 + 100 = 160 ms, e 200 / 160 = 1,25.',
        },
        {
          text: 'Fica em 200 ms, porque a rede domina',
          correct: false,
          explanation:
            'A rede é a maior parte, mas as partes somam-se. Poupar 40 ms no SQL reduz o total em 40 ms.',
        },
        {
          text: 'Passa a 150 ms, um ganho de 1,33 vezes',
          correct: false,
          explanation:
            'Seria o valor se o SQL deixasse de demorar. Ainda faltam os 10 ms da consulta.',
        },
      ],
    },
    solution: 'Passa a 160 ms, um ganho de 1,25 vezes.',
    reasoning:
      'Quando as partes se somam, o ganho total depende do peso da parte melhorada. O SQL valia 25% do tempo, por isso nem eliminá-lo daria mais do que 200 / 150 = 1,33 vezes. Antes de otimizar, mede onde está o tempo.',
    explanation: '/cadeiras/lbaw/cliente-desempenho/#dividir-o-tempo-observado',
  },
  {
    id: 'lbaw-treino-qualidade-13',
    title: 'A página atual no menu',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    prompt:
      'No menu, a ligação da página atual só se distingue por estar a negrito. Que atributo comunica o mesmo a um leitor de ecrã?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`aria-current="page"`',
          correct: true,
          explanation:
            'Diz que, entre as ligações do menu, esta é a da página atual. O leitor de ecrã anuncia-o com a ligação.',
        },
        {
          text: '`aria-expanded="true"`',
          correct: false,
          explanation:
            'Diz se um controlo tem aberto o painel ou submenu que comanda. Não fala da página atual.',
        },
        {
          text: '`aria-pressed="true"`',
          correct: false,
          explanation:
            'Descreve um botão que fica ligado ou desligado. Uma ligação de menu não é um botão desses.',
        },
        {
          text: '`aria-selected="true"`',
          correct: false,
          explanation:
            'Serve para itens selecionáveis, como separadores ou opções de uma lista. Não se aplica a ligações.',
        },
      ],
    },
    solution: '`aria-current="page"`',
    reasoning:
      'O que se vê também tem de estar no HTML. O mesmo atributo pode servir para o estilo, com o seletor `a[aria-current="page"]`, e assim o aspeto e o significado não se separam. O atributo também se usa no último item de um breadcrumb.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-14',
    title: 'Horário das salas',
    source: 'Pergunta própria · Média',
    topic: 'qualidade',
    definitions:
      '<table>\n  <tr><td>Sala</td><td>Segunda</td><td>Terça</td></tr>\n  <tr><td>B101</td><td>Livre</td><td>Ocupada</td></tr>\n</table>',
    definitionsLanguage: 'html',
    prompt:
      'Ao chegar à célula "Ocupada", um leitor de ecrã não diz a que sala nem a que dia pertence. Que alteração resolve isto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Usar `strong` nos dias e no nome da sala',
          correct: false,
          explanation:
            'Dá destaque ao texto, mas a célula continua a ser um `td` sem relação com as outras.',
        },
        {
          text: 'Usar `th` com `scope` nos dias e no nome da sala',
          correct: true,
          explanation:
            'Os `th` são cabeçalhos, e o `scope` diz se valem para a coluna ou para a linha. O leitor passa a anunciá-los.',
        },
        {
          text: 'Usar `tabindex="0"` em todas as células',
          correct: false,
          explanation:
            'Obriga quem usa o teclado a parar em cada célula e não diz a que dia ou sala pertence.',
        },
        {
          text: 'Usar `title` na tabela com o nome do horário',
          correct: false,
          explanation:
            'Dá um nome à tabela inteira. As células continuam sem cabeçalhos.',
        },
      ],
    },
    solution: 'Usar `th` com `scope` nos dias e no nome da sala.',
    reasoning:
      'Numa tabela, o significado de uma célula depende dos cabeçalhos da sua linha e da sua coluna. Quem vê faz essa ligação pela posição. Quem ouve precisa que o HTML a diga, com `<th scope="col">` nos dias e `<th scope="row">` nas salas.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-15',
    title: 'Um div com aspeto de botão',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    definitions:
      '<div id="comprar" class="botao" role="button" tabindex="0">Comprar</div>\n\n<script>\n  document.querySelector(\'#comprar\').addEventListener(\'click\', comprar);\n</script>',
    definitionsLanguage: 'html',
    prompt:
      'Uma pessoa usa só o teclado: percorre a página com Tab e tenta ativar este elemento com Enter. Não há mais JavaScript na página. O que acontece?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O elemento não recebe o foco, porque `role` o impede',
          correct: false,
          explanation:
            'O `role` só muda a função comunicada às tecnologias de apoio. Não mexe no foco.',
        },
        {
          text: 'O elemento não recebe o foco, porque é um `div`',
          correct: false,
          explanation:
            'Um `div` normal fica fora da sequência do Tab, mas `tabindex="0"` inclui-o.',
        },
        {
          text: 'O elemento recebe o foco, mas o Enter não chama `comprar`',
          correct: true,
          explanation:
            '`tabindex` permite o foco e `role` informa o leitor de ecrã. Nenhum deles transforma o Enter num clique.',
        },
        {
          text: 'O elemento recebe o foco e o Enter chama `comprar`',
          correct: false,
          explanation:
            'É assim num `button` nativo. Num `div` seria preciso tratar também as teclas.',
        },
      ],
    },
    solution: 'O elemento recebe o foco, mas o Enter não chama `comprar`',
    reasoning:
      'ARIA descreve, não acrescenta comportamento. O `button` nativo já traz foco, função e ativação com Enter e Espaço. Ao imitá-lo com um `div`, tudo isso tem de ser refeito à mão, e é fácil faltar uma parte.',
    explanation:
      '/cadeiras/lbaw/interfaces-acessiveis/#acessibilidade-que-se-pode-verificar',
  },
  {
    id: 'lbaw-treino-qualidade-16',
    title: 'Nova versão, aspeto partido',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    definitions:
      'GET /             ->  Cache-Control: no-cache\nGET /css/app.css  ->  Cache-Control: max-age=31536000',
    definitionsLanguage: 'text',
    prompt:
      'Uma nova versão do site muda o HTML da página inicial e o conteúdo de `app.css`, mantendo o nome do ficheiro. Alguém que visitou o site ontem, e ainda tem o CSS em cache, volta a entrar por um link normal. O que vê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O HTML novo com o CSS novo, porque o HTML novo invalida os seus recursos',
          correct: false,
          explanation:
            'Cada URL tem a sua entrada em cache. Mudar o HTML não afeta a cópia de `app.css`.',
        },
        {
          text: 'O HTML novo com o CSS novo, porque o navegador revalida os dois ficheiros',
          correct: false,
          explanation:
            'Só o HTML tem `no-cache`, que obriga a revalidar. O CSS está dentro do prazo e nem gera pedido.',
        },
        {
          text: 'O HTML antigo com o CSS antigo, porque a página usa o prazo mais longo',
          correct: false,
          explanation:
            'Os prazos não passam de um recurso para outro. O HTML segue o seu próprio cabeçalho.',
        },
        {
          text: 'O HTML novo com o CSS antigo, porque o CSS em cache ainda é válido',
          correct: true,
          explanation:
            '`max-age` autoriza a usar a cópia durante um ano sem perguntar ao servidor. O HTML é revalidado e vem novo.',
        },
      ],
    },
    solution:
      'O HTML novo com o CSS antigo, porque o CSS em cache ainda é válido.',
    reasoning:
      'Prazos longos aceleram as visitas seguintes, mas exigem que o URL mude quando o conteúdo muda. Por isso as ferramentas de build geram nomes como `app-3f9c.css`. O HTML, revalidado, aponta para o novo nome e o navegador pede o ficheiro certo.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-qualidade-17',
    title: 'Todas as imagens com o mesmo atributo',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    prompt:
      'Uma equipa pôs `loading="lazy"` em todas as imagens. A página passou a transferir menos dados, mas a fotografia grande do topo, visível sem scroll, aparece mais tarde do que antes. Porquê?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O navegador só a mostra depois de a comprimir para poupar dados',
          correct: false,
          explanation:
            'O atributo decide quando se pede a imagem. O ficheiro transferido é o mesmo.',
        },
        {
          text: 'O navegador só a pede depois de calcular que ela está perto da zona visível',
          correct: true,
          explanation:
            'Sem o atributo, o pedido podia sair logo na leitura do HTML. Agora espera pelo layout da página.',
        },
        {
          text: 'O navegador só a mostra depois de receber as restantes imagens da página',
          correct: false,
          explanation:
            'As imagens não esperam umas pelas outras. Aliás, as que estão longe nem foram pedidas.',
        },
        {
          text: 'O navegador só a pede depois de a pessoa fazer scroll pela primeira vez',
          correct: false,
          explanation:
            'As imagens já visíveis carregam sem scroll. O atraso vem do cálculo da posição.',
        },
      ],
    },
    solution:
      'O navegador só a pede depois de calcular que ela está perto da zona visível.',
    reasoning:
      'O carregamento diferido poupa dados nas imagens que talvez nunca sejam vistas. Aplicado à imagem principal, atrasa o que a pessoa mais espera ver. Deve ficar nas imagens abaixo da zona visível, e a do topo carrega normalmente.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#melhorar-o-recurso-que-limita-o-percurso',
  },
  {
    id: 'lbaw-treino-qualidade-18',
    title: 'O p95 e a média',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    context:
      'Foram ordenados 40 tempos de resposta do endpoint `/pesquisa`:\n\n| Posições | Tempo |\n| --- | --- |\n| 1 a 30 | 80 ms |\n| 31 a 37 | 140 ms |\n| 38 e 39 | 260 ms |\n| 40 | 2400 ms |',
    prompt:
      'Uma correção reduz o pedido mais lento de 2400 ms para 300 ms e não muda os outros. O que acontece à média e ao p95, calculado pelo método nearest-rank?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A média desce e o p95 mantém-se',
          correct: true,
          explanation:
            'A soma perde 2100 ms e a média passa de 157,5 para 105 ms. O p95 está na posição 38 e continua em 260 ms.',
        },
        {
          text: 'A média mantém-se e o p95 desce',
          correct: false,
          explanation:
            'É o contrário. A média usa todos os valores, e o p95 depende só do valor que está na posição 38.',
        },
        {
          text: 'A média desce e o p95 também desce',
          correct: false,
          explanation:
            'O p95 não é o máximo. O pedido corrigido está na posição 40 e a posição 38 não muda.',
        },
        {
          text: 'A média mantém-se e o p95 também',
          correct: false,
          explanation:
            'O p95 mantém-se, mas a média soma todos os tempos e sente a descida de 2100 ms.',
        },
      ],
    },
    solution: 'A média desce e o p95 mantém-se.',
    reasoning:
      'No método nearest-rank, o p95 de 40 valores está na posição `ceil(0,95 × 40) = 38`, que vale 260 ms. O pedido corrigido continua a ser o maior, por isso a ordem não muda. A média passa de `6300 / 40 = 157,5` para `4200 / 40 = 105` ms. Um só valor extremo pesa muito na média e pode nem aparecer no p95.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#calcular-o-p95-à-mão-e-localizar-o-limite',
  },
  {
    id: 'lbaw-treino-qualidade-19',
    title: 'ETags em vários servidores',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    context:
      'Três servidores web atrás de um balanceador têm cópias com o mesmo conteúdo dos ficheiros estáticos. Muitos pedidos com `If-None-Match` recebem `200` com o ficheiro inteiro em vez de `304`, embora nada tenha mudado.',
    prompt: 'Qual é a causa mais provável?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'O ETag é calculado com metadados do ficheiro, que diferem entre servidores',
          correct: true,
          explanation:
            'A data de modificação ou o inode podem mudar de máquina para máquina, mesmo com conteúdo igual. O ETag de um servidor não serve nos outros.',
        },
        {
          text: 'O ETag identifica só um ficheiro por domínio, e a página pede vários ficheiros',
          correct: false,
          explanation: 'Cada URL tem o seu ETag. Não há limite por domínio.',
        },
        {
          text: 'O `304` só pode ser enviado com `no-store`, e falta essa diretiva na resposta',
          correct: false,
          explanation:
            'É ao contrário: `no-store` pede que não se guarde cópia, e sem cópia não há nada para revalidar.',
        },
        {
          text: 'O `If-None-Match` compara datas, e os relógios dos servidores estão diferentes',
          correct: false,
          explanation:
            'Quem compara datas é `If-Modified-Since`. O `If-None-Match` compara o ETag guardado com o atual.',
        },
      ],
    },
    solution:
      'O ETag é calculado com metadados do ficheiro, que diferem entre servidores.',
    reasoning:
      'O `304` só acontece se o ETag enviado for igual ao do servidor que responde. Muitos servidores calculam-no com a data e o tamanho do ficheiro, e alguns também com o inode. Se as cópias foram instaladas em momentos diferentes, os ETags não coincidem. Resolve-se calculando o ETag a partir do conteúdo ou mantendo as mesmas datas em todas as máquinas.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-qualidade-20',
    title: 'O carrinho na página de produto',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    context:
      'A página de um produto inclui o nome da pessoa com sessão iniciada e o conteúdo do carrinho. À frente do servidor há uma CDN que segue este cabeçalho, sem outras regras. A resposta não tem `Vary`.',
    definitions:
      'GET /produtos/mesa-carvalho\n\nHTTP/1.1 200 OK\nContent-Type: text/html\nCache-Control: public, max-age=600',
    definitionsLanguage: 'text',
    prompt:
      'A Ana abre a página com a sessão iniciada. Um minuto depois, o Rui abre o mesmo URL pela mesma CDN. O que recebe o Rui?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Recebe uma página nova, porque o seu cookie de sessão é diferente',
          correct: false,
          explanation:
            'A cache procura pelo URL. Só distingue os cookies se a resposta ou a configuração o pedirem, por exemplo com `Vary`.',
        },
        {
          text: 'Recebe uma página nova, porque a CDN revalida a cópia em cada pedido',
          correct: false,
          explanation:
            'Isso seria `no-cache`. Com `max-age=600`, a cópia serve durante 10 minutos sem perguntar ao servidor.',
        },
        {
          text: 'Recebe um erro 403, porque a cópia guardada pertence a outra sessão',
          correct: false,
          explanation:
            'A cache não conhece sessões nem permissões. Entrega a cópia que tem para aquele URL.',
        },
        {
          text: 'Recebe a página da Ana, porque `public` permite partilhar a cópia',
          correct: true,
          explanation:
            'A resposta foi declarada partilhável e ainda está no prazo. O nome e o carrinho da Ana seguem na cópia.',
        },
      ],
    },
    solution:
      'Recebe a página da Ana, porque `public` permite partilhar a cópia.',
    reasoning:
      '`public` autoriza caches partilhadas a guardar a resposta e a servi-la a outras pessoas. Só deve ser usado em conteúdo igual para todos. Numa página pessoal usa-se `private` ou `no-store`, ou separa-se a parte pessoal para um pedido próprio.',
    explanation: '/cadeiras/lbaw/http-estado/#cache-e-validação',
  },
  {
    id: 'lbaw-treino-qualidade-21',
    title: 'Ler e escrever no DOM',
    source: 'Pergunta própria · Difícil',
    topic: 'qualidade',
    context:
      'Ao redimensionar uma grelha com 250 cartões de eventos, um script ajusta a altura de cada cartão usando este ciclo:',
    definitions:
      'for (const cartao of cartoes) {\n  const altura = cartao.offsetHeight;\n  cartao.style.height = `${altura + 16}px`;\n}',
    definitionsLanguage: 'javascript',
    prompt:
      'O ciclo bloqueia a interface durante uns instantes. Qual é a causa?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cada template literal obriga o navegador a voltar a ler a folha de estilos',
          correct: false,
          explanation:
            'Um template literal só constrói uma string. A folha de estilos não volta a ser lida.',
        },
        {
          text: 'Cada leitura de `offsetHeight` após uma escrita obriga a recalcular o layout',
          correct: true,
          explanation:
            'A escrita anterior deixou o layout desatualizado. Para devolver a altura certa, o navegador tem de o recalcular nesse momento.',
        },
        {
          text: 'Cada escrita em `style` espera que o cartão anterior seja pintado no ecrã',
          correct: false,
          explanation:
            'O navegador não pinta a meio do ciclo. O ecrã só é atualizado depois de o script terminar.',
        },
        {
          text: 'Cada leitura de `offsetHeight` cria uma cópia do cartão para o poder medir',
          correct: false,
          explanation:
            'A medida vem do layout da página. Não é criada nenhuma cópia do elemento.',
        },
      ],
    },
    solution:
      'Cada leitura de `offsetHeight` após uma escrita obriga a recalcular o layout.',
    reasoning:
      'O navegador costuma juntar várias alterações de estilo e calcular o layout uma só vez. Ler uma medida logo após uma escrita obriga-o a calcular já, e aqui isso repete-se em quase todos os cartões. Se o script ler primeiro todas as alturas e só depois escrever, basta um cálculo.',
    explanation:
      '/cadeiras/lbaw/cliente-desempenho/#melhorar-o-recurso-que-limita-o-percurso',
  },
];
