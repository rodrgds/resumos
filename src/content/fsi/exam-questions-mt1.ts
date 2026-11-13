import type { ExamQuestion } from '../../lib/exam-question';

export const mt1Conceitos: ExamQuestion[] = [
  {
    id: 'fsi-mt1-2021-q1',
    title: 'Classificar ameaça, vulnerabilidade e exploit',
    source: 'Teste Intercalar, 2021/22',
    topic: 'conceitos',
    prompt:
      'Atribua a cada um dos seguintes exemplos a classificação 1 (ameaça), 2 (vulnerabilidade) ou 3 (exploit):\n\n- ativista que discorda da política de uma empresa\n- mensagem que provoca leitura de memória out of bounds na heap\n- empresa concorrente\n- overflow de inteiros no cálculo do tamanho de um buffer\n- catástrofe natural\n- utilização de memória depois de libertada\n- JavaScript que faz heap spraying\n- esquecimento de realizar um update de segurança',
    answer: {
      kind: 'self',
      checklist: [
        'Classifiquei o ativista, a empresa concorrente e a catástrofe como ameaças.',
        'Distingui as falhas de memória e a falta de atualização dos meios usados para explorar uma falha.',
        'Expliquei por que uma mensagem que desencadeia a leitura inválida pode ser um exploit.',
      ],
    },
    solution:
      'Ameaças (1): ativista, empresa concorrente e catástrofe natural. Vulnerabilidades (2): overflow de inteiros, use after free e falta de atualização. Exploits (3): mensagem construída para provocar a leitura out of bounds e JavaScript de heap spraying. Se “mensagem” pretendesse designar a falha de leitura em vez do input que a desencadeia, essa falha seria uma vulnerabilidade; é preciso distinguir os dois objetos.',
    reasoning:
      'Uma ameaça é um agente ou evento com potencial para causar dano. Uma vulnerabilidade é uma fraqueza do sistema; o exploit é o código, input ou técnica que permite explorá-la.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    revision: 2,
  },
  {
    id: 'fsi-mt1-2021-q2',
    title: 'Zero-day vulnerability e valor de mercado',
    source: 'Teste Intercalar, 2021/22',
    topic: 'conceitos',
    prompt:
      'Explique o conceito de zero-day vulnerability e indique uma razão pela qual poderá ter grande valor de mercado.',
    answer: {
      kind: 'self',
      checklist: [
        'Relacionei zero-day com desconhecimento ou ausência de correção disponível.',
        'Justifiquei o valor pela possibilidade de exploração antes da correção, sem afirmar ausência de qualquer defesa.',
      ],
    },
    solution:
      'Uma zero-day é uma vulnerabilidade ainda desconhecida do fabricante ou para a qual ainda não existe uma correção disponível. Um exploit pode ter valor porque permite atacar sistemas mesmo quando estão atualizados, antes de ser distribuída uma correção. Isso não implica que todas as outras defesas e mitigações sejam inúteis.',
    reasoning:
      'O atacante pode conhecer e explorar a falha antes de o fabricante a corrigir e de os operadores aplicarem a atualização. A eficácia depende também do alvo e das restantes proteções.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    revision: 2,
  },
];

export const mt1Software: ExamQuestion[] = [
  {
    id: 'fsi-mt1-2021-q3',
    title: 'Overflow de inteiros no openSSH (nresp)',
    source: 'Teste Intercalar, 2021/22',
    topic: 'software',
    prompt:
      'Considere o seguinte código, que esteve na origem de uma vulnerabilidade de gravidade elevada no openSSH:\n\n```c\nnresp = packet_get_int();\nif (nresp > 0) {\n   response = xmalloc(nresp*sizeof(char*));\n   for (i = 0; i < nresp; i++)\n      response[i] = packet_get_string(NULL);\n}\n```\n\nExplique de que forma um atacante que controla o valor de `nresp` pode provocar uma falha de gestão de memória na origem do problema.',
    answer: {
      kind: 'self',
      checklist: [
        'A resposta identifica que `nresp*sizeof(char*)` pode sofrer overflow de inteiro para um valor pequeno.',
        'A resposta conclui que o `xmalloc` aloca um buffer inferior ao necessário e que o ciclo escreve `nresp` apontadores, causando heap buffer overflow.',
      ],
    },
    solution:
      'Se `nresp` for suficientemente grande, o produto `nresp*sizeof(char*)` ultrapassa o valor máximo de um inteiro e volta a um valor pequeno. O `xmalloc` aloca então um bloco muito menor, mas o ciclo continua a escrever `nresp` apontadores, escrevendo na heap para lá do fim da zona alocada: heap buffer overflow.',
    reasoning:
      'A verificação `nresp > 0` não impede valores muito grandes. A multiplicação é feita em aritmética de inteiros e pode fazer wrap-around, pelo que a alocação fica inconsistente com o número de escritas efetuadas no ciclo.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
  },
  {
    id: 'fsi-mt1-2021-q4',
    title: 'Use after free e tomada de controlo',
    source: 'Teste Intercalar, 2021/22',
    topic: 'software',
    prompt:
      'Explique porque é que um erro de gestão de memória do tipo use after free pode expor uma vulnerabilidade que permite a um atacante concretizar uma tomada de controlo.',
    answer: {
      kind: 'self',
      checklist: [
        'A resposta explica que, após libertada, a memória pode ser reutilizada por outro objeto, incluindo estruturas com apontadores de função.',
        'A resposta conclui que o atacante pode controlar o conteúdo reutilizado e desviar o fluxo de execução, por exemplo sobrescrevendo um apontador para função.',
      ],
    },
    solution:
      'Num use after free, o programa continua a usar um apontador para memória já libertada. Essa memória pode ser realocada para outro objeto controlado pelo atacante; se aí ficar um apontador para função ou um vtable, o atacante pode fazer o programa saltar para código seu, conquistando a tomada de controlo.',
    reasoning:
      'Libertar a memória não invalida automaticamente todas as cópias do apontador. Quando a zona é reutilizada, o objeto "fantasma" e o novo objeto partilham a mesma memória, e o atacante explora essa sobreposição para corromper dados sensíveis à execução.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
  },
];

export const mt1Sistemas: ExamQuestion[] = [
  {
    id: 'fsi-mt1-2021-q5',
    title: 'Princípio do desenho aberto',
    source: 'Teste Intercalar, 2021/22',
    topic: 'sistemas',
    prompt:
      'Dos princípios de segurança de sistemas (economia nos mecanismos, proteção por omissão, desenho aberto, defesa em profundidade, privilégio mínimo, separação de privilégios e mediação completa), enuncie o princípio do desenho aberto e apresente uma motivação para a sua utilização.',
    answer: {
      kind: 'self',
      checklist: [
        'O enunciado indica que a segurança não deve depender do segredo do desenho ou da implementação.',
        'A motivação liga-se a que o segredo acaba por ser descoberto e a que o escrutínio público permite encontrar e corrigir falhas.',
      ],
    },
    solution:
      'O princípio do desenho aberto (open design) diz que a segurança de um sistema não deve depender do segredo do seu desenho ou implementação, mas sim das chaves ou palavras-passe. A motivação é que os mecanismos ocultos acabam por ser descobertos e explorados. Um desenho público pode ser revisto por muitos especialistas, que podem encontrar e corrigir falhas.',
    reasoning:
      'A "segurança por obscuridade" falha porque não escala com o número de atacantes. Pelo contrário, mecanismos abertos beneficiam do escrutínio alargado da comunidade, como acontece com os protocolos e código aberto revistos publicamente.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-q6',
    title: 'Effective user id e privilégio mínimo',
    source: 'Teste Intercalar, 2021/22',
    topic: 'sistemas',
    prompt:
      'Apresente uma situação em que um processo altera o seu effective user id em tempo de execução de acordo com o princípio do privilégio mínimo.',
    answer: {
      kind: 'self',
      checklist: [
        'A resposta apresenta um exemplo concreto (por exemplo um programa setuid que larga os privilégios de root depois de abrir o ficheiro necessário).',
        'A justificação usa o princípio do privilégio mínimo: manter apenas os privilégios estritamente necessários em cada momento.',
      ],
    },
    solution:
      'Um programa setuid root que só precisa de ler um ficheiro protegido pode chamar `seteuid` para o utilizador normal logo após abrir o ficheiro, ou voltar a `seteuid(0)` apenas quando precisa de novo de privilégios. Assim, a maior parte do tempo o processo corre sem privilégios de root, minimizando o dano de uma eventual vulnerabilidade.',
    reasoning:
      'O privilégio mínimo manda que cada componente use apenas os privilégios estritamente necessários à tarefa em curso. Alterar o EUID em tempo de execução permite reduzir a janela em que o processo corre com privilégios elevados.',
    explanation: '/cadeiras/fsi/controlo-acessos/#permissões-unix',
  },
];

export const mt1Web: ExamQuestion[] = [];
