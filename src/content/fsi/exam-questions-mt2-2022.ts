import type { ExamQuestion } from '../../lib/exam-question';

export const mt2Of2022: ExamQuestion[] = [
  {
    id: 'fsi-final-2022-1-1',
    title: 'Analogia entre SO e Web',
    source: 'Exame final, 03/02/2022, questão 1.1',
    topic: 'seguranca-web',
    prompt:
      'Preencha a tabela que estabelece uma analogia entre segurança de sistemas operativos (SO) e segurança Web.\n\n| Segurança de SO | Segurança Web |\n|---|---|\n| Processos | ? |\n| ? | Cookies |\n| Sockets/TCP | ? |\n| Subprocessos | ? |',
    answer: {
      kind: 'self',
      checklist: [
        'Associei processos a origens/sites e subprocessos a frames/iframes.',
        'Associei credenciais de sessão a cookies e sockets/TCP a pedidos/respostas HTTP.',
      ],
    },
    solution:
      'Processos ↔ origens/sites; cookies ↔ credenciais de sessão; sockets/TCP ↔ pedidos/respostas HTTP; subprocessos ↔ frames/iframes. A analogia compara isolamento e comunicação, sem afirmar que uma origem equivale a um processo físico do browser.',
    reasoning: '',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-final-2022-1-2',
    title: 'Same Origin Policy',
    source: 'Exame final, 03/02/2022, questão 1.2',
    topic: 'seguranca-web',
    prompt:
      'Recorde o que estudou sobre Same Origin Policy (SOP).\n\na) O que significa origem para todos os recursos exceto cookies?\n\nb) Indique se cada uma das seguintes afirmações é verdadeira ou falsa.\n\n| Afirmação | V/F |\n| --- | --- |\n| Código HTTP da origem A pode pedir recurso a servidor em origem B | |\n| Código JavaScript da origem A pode enviar dados a servidor em origem B | |\n| Código JavaScript da origem A pode enviar mensagem a iFrame com recursos de origem B na mesma aplicação | |\n| Código JavaScript da origem A pode ler informação de cookie de origem B | |',
    answer: {
      kind: 'self',
      checklist: [
        'Defini a origem pelo esquema, host e porta efetiva.',
        'Classifiquei V, V, V, F e distingui enviar pedidos/mensagens de ler dados de outra origem.',
      ],
    },
    solution:
      'a) Origem = esquema, host e porta efetiva. b) V, V, V, F, assumindo que “código HTTP” significa HTML. Podem incluir-se recursos e enviar dados entre origens; `postMessage` permite mensagens explícitas entre frames. A SOP impede ler cookies de uma origem alheia, com regras de domínio/caminho próprias para cookies. A leitura de respostas entre origens exige autorização, por exemplo CORS.',
    reasoning: '',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-final-2022-1-3',
    title: 'CSRF e histórico de pesquisa',
    source: 'Exame final, 03/02/2022, questão 1.3',
    topic: 'seguranca-web',
    prompt:
      'Descreva um ataque baseado em Cross-Site Request Forgery que permite a um atacante obter informação sobre os hábitos de pesquisa no Google de um utilizador alvo.',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei como o CSRF força o browser autenticado a enviar uma pesquisa sem consentimento.',
        'Distingui o envio de pedidos CSRF da necessidade de um canal adicional (como um XS-Leak) para inferir informação através da SOP.',
      ],
    },
    solution:
      'O atacante faz o browser autenticado enviar uma pesquisa escolhida para um serviço vulnerável, sem consentimento, alterando o histórico da vítima. Para obter informação sobre esse histórico é necessário um canal adicional, por exemplo um XS-Leak que distinga resultados/eventos conforme o estado autenticado. CSRF sozinho permite enviar o pedido, não ler a resposta através da SOP. As condições do canal de fuga devem ser indicadas; não se promete que este ataque funcione no Google atual.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-web/#csrf',
  },
  {
    id: 'fsi-final-2022-1-4',
    title: 'Injeção SQL',
    source: 'Exame final, 03/02/2022, questão 1.4',
    topic: 'seguranca-web',
    prompt:
      'Considere o código seguinte, que prepara uma query SQL. Identifique a vulnerabilidade que contém.\n\n```text\nuName = getRequestString("username");\nuPass = getRequestString("userpassword");\nsql = \'SELECT * FROM Users WHERE Name ="\' +\n      uName + \'" AND Pass ="\' + uPass + \'"\';\n```',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei a injeção SQL causada pela concatenação de entrada não fiável na consulta.',
        'Propus consultas parametrizadas (e referi que palavras-passe devem ser verificadas por hash lento, não em claro).',
      ],
    },
    solution:
      'As strings recebidas são concatenadas com código SQL. Um atacante pode fechar as aspas e acrescentar uma condição/comentário, dependendo do dialeto, alterando a consulta. Usar uma consulta parametrizada com username e password como valores; a verificação real de passwords deve comparar hashes adequados, nunca texto simples.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-web/#injeção-sql',
  },
  {
    id: 'fsi-final-2022-1-5',
    title: 'Reflected e stored XSS',
    source: 'Exame final, 03/02/2022, questão 1.5',
    topic: 'seguranca-web',
    prompt:
      'Recorde o que estudou sobre ataques de Cross-Site Scripting (XSS). Qual é a diferença entre um ataque reflected XSS e um ataque stored XSS?',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui a entrega imediata na resposta ao pedido (reflected) da persistência no servidor para visitas futuras (stored).',
        'Referi a execução no contexto da origem vulnerável e a mitigação por codificação contextual da saída.',
      ],
    },
    solution:
      'No reflected XSS a entrada maliciosa regressa na resposta ao pedido que a transportou. No stored XSS a aplicação guarda-a e entrega-a mais tarde a outros utilizadores. Em ambos o browser interpreta dados do atacante como código da origem vulnerável; é preciso codificar a saída para o contexto correto.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-web/#xss-e-o-contexto-de-saída',
  },
  {
    id: 'fsi-final-2022-2-1',
    title: 'ECB e padrões',
    source: 'Exame final, 03/02/2022, questão 2.1',
    topic: 'modos-protocolos',
    prompt:
      'Recorde a construção de uma cifra simétrica que utiliza o AES em modo Electronic Code Book (ECB). Descreva esta construção e explique porque é insegura.',
    answer: {
      kind: 'self',
      checklist: [
        'Descrevi a divisão em blocos e a cifragem independente $C_i = E_k(M_i)$ com a mesma chave.',
        'Expliquei que blocos iguais geram criptogramas iguais, revelando padrões do texto em claro.',
      ],
    },
    solution:
      'Divide-se a mensagem em blocos e calcula-se $C_i = E_k(M_i)$ para cada bloco, com a mesma chave. Blocos iguais produzem criptogramas iguais. Um atacante distingue padrões e mensagens com blocos repetidos, pelo que ECB não oferece segurança semântica para mensagens gerais.',
    reasoning: '',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
  },
  {
    id: 'fsi-final-2022-2-2',
    title: 'MAC e ordem de mensagens',
    source: 'Exame final, 03/02/2022, questão 2.2',
    topic: 'modos-protocolos',
    prompt:
      'Recorde que um Message Authentication Code (MAC) tem a seguinte sintaxe $\\mathrm{MAC}(k, m) = t$.\n\na) Como é utilizado um MAC, na prática, para garantir integridade e autenticidade no envio de uma mensagem $m$? Identifique, em particular, os papéis de $k$ e $t$.\n\nb) Como é utilizado um MAC para garantir integridade e autenticidade no envio de $n$ mensagens $m_1, \\dots, m_n$ de A para B? Note que o objetivo aqui é garantir que, do lado B, apenas se aceita uma mensagem $m_i$ transmitida por A, no caso de ser entregue na posição correta da sequência de mensagens.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei a chave secreta partilhada $k$ e a etiqueta de autenticação $t$ verificada por B.',
        'Incluí um identificador de sessão e o número de sequência $i$ no cálculo do MAC, rejeitando repetições e mensagens fora de ordem.',
      ],
    },
    solution:
      'a) A e B partilham uma chave secreta $k$; A envia $(m, t)$, com $t = \\mathrm{MAC}(k, m)$. B recalcula/verifica $t$ antes de aceitar $m$. b) Autentica-se também um identificador de sessão e o índice $i$, usando uma codificação inequívoca: $t_i = \\mathrm{MAC}(k, \\mathrm{encode}(\\text{session}, i, m_i))$. B só aceita o próximo índice esperado e rejeita repetições. Um MAC de cada $m_i$ isolado não impede reordenação ou replay.',
    reasoning: '',
    explanation: '/cadeiras/fsi/criptografia/#macs',
  },
  {
    id: 'fsi-final-2022-2-3',
    title: 'KDC e tipos de chave',
    source: 'Exame final, 03/02/2022, questão 2.3',
    topic: 'criptografia-assimetrica',
    prompt:
      'Considere um sistema de gestão de chaves para N agentes com base num Key Distribution Center (KDC) e criptografia simétrica. a) Clarifique a diferença entre chaves de longa duração e chaves de sessão, dando um exemplo de utilização para cada um destes tipos de chaves.\n\nb) Apresente duas propriedades críticas do KDC para um funcionamento correto e seguro do sistema.\n\n1.\n\n2.',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui chaves duradouras partilhadas com o KDC de chaves temporárias de sessão entre pares.',
        'Indiquei duas propriedades críticas do KDC (confidencialidade/integridade das chaves, autenticação/frescura na distribuição ou disponibilidade).',
      ],
    },
    solution:
      'a) Cada agente partilha uma chave de longa duração com o KDC para proteger a distribuição de chaves. Uma chave de sessão é gerada para uma comunicação, por exemplo entre A e B, e protege os dados dessa sessão. b) O KDC tem de manter confidenciais e íntegras as chaves duradouras e autenticar os pedidos/distribuir chaves frescas aos agentes certos. A disponibilidade também é crítica, pois um centro inacessível impede estabelecer sessões.',
    reasoning: '',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#distribuição-de-chaves-e-kdc',
  },
  {
    id: 'fsi-final-2022-2-4',
    title: 'Construção híbrida',
    source: 'Exame final, 03/02/2022, questão 2.4',
    topic: 'criptografia-assimetrica',
    prompt:
      'Recorde o que estudou sobre criptografia simétrica e assimétrica. Explique como se utiliza uma cifra construída de acordo com o paradigma híbrido para transferir informação confidencial de A para B?',
    answer: {
      kind: 'self',
      checklist: [
        'Validei a chave pública de B e usei cifra assimétrica apenas para proteger uma chave simétrica aleatória $K$.',
        'Usei cifra simétrica autenticada (AEAD) sob $K$ para proteger a mensagem e justifiquei o ganho de eficiência.',
      ],
    },
    solution:
      'A valida a chave pública de B, gera uma chave simétrica aleatória K, cifra K com uma construção assimétrica segura dirigida a B e cifra a mensagem com uma AEAD sob K, com nonce/contexto adequados. B recupera K com a chave privada, verifica a etiqueta e só então aceita os dados. A parte assimétrica resolve a distribuição da chave; a simétrica trata o volume de dados.',
    reasoning: '',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida',
  },
  {
    id: 'fsi-final-2022-2-5',
    title: 'Não repúdio',
    source: 'Exame final, 03/02/2022, questão 2.5',
    topic: 'criptografia-assimetrica',
    prompt:
      'Porque é que um Message Authentication Code (MAC) ao contrário de uma assinatura digital, não garante a propriedade de não repúdio?',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei que num MAC tanto o emissor como o destinatário conhecem a chave secreta e podem gerar a mesma etiqueta.',
        'Contrastei com a assinatura digital, onde só o titular da chave privada assina e terceiros verificam com a chave pública.',
      ],
    },
    solution:
      'Com um MAC, tanto emissor como destinatário conhecem a chave e podem produzir a mesma etiqueta. Um terceiro não consegue atribuir a mensagem apenas ao emissor. Numa assinatura, só o detentor da chave privada assina e terceiros verificam com a chave pública autenticada, sob as hipóteses de controlo da chave e validade do certificado.',
    reasoning: '',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio',
  },
  {
    id: 'fsi-final-2022-2-6',
    title: 'Autenticar chaves públicas',
    source: 'Exame final, 03/02/2022, questão 2.6',
    topic: 'criptografia-assimetrica',
    prompt:
      'Recorde o que estudou sobre Public Key Infrastructure (PKI). a) Identifique a limitação fundamental da criptografia de chave pública que é resolvida através de uma PKI.\n\nb) Indique duas alternativas a uma PKI para resolver o problema acima.\n\n1.\n\n2.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei o problema da autenticação da associação entre identidade e chave pública.',
        'Indiquei duas alternativas (por exemplo, verificação de fingerprints fora de banda e Web of Trust) com os seus pressupostos.',
      ],
    },
    solution:
      'a) É preciso saber que uma chave pública pertence à identidade pretendida; cifrar para uma chave fornecida por um atacante não autentica o destinatário. b) Alternativas: comparar fingerprints por um canal previamente autenticado, e usar uma rede de confiança (Web of Trust). TOFU também pode ser usado, mas não autentica o primeiro contacto contra MitM.',
    reasoning: '',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-final-2022-2-7',
    title: 'Transporte de certificados',
    source: 'Exame final, 03/02/2022, questão 2.7',
    topic: 'criptografia-assimetrica',
    prompt:
      'Indique, justificando, se a afirmação seguinte é verdadeira ou falsa.\n\nTodos os certificados de chave pública podem ser transferidos por canais inseguros.',
    answer: {
      kind: 'self',
      checklist: [
        'Justifiquei por que o certificado é público e protegido pela assinatura da CA contra adulteração.',
        'Indiquei que o destinatário ainda tem de validar a cadeia até uma raiz confiável, o nome, a validade e a revogação.',
      ],
    },
    solution:
      'Verdadeiro quanto à confidencialidade e integridade: o certificado contém informação pública e a assinatura permite detetar alterações. O destinatário ainda tem de validar a cadeia até uma raiz obtida de forma fiável, o nome, as datas e a revogação. Receber um certificado por um canal inseguro não torna a sua chave automaticamente confiável.',
    reasoning: '',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-final-2022-3-1',
    title: 'Autenticação e frescura',
    source: 'Exame final, 03/02/2022, questão 3.1',
    topic: 'seguranca-web',
    prompt:
      'Considere o problema da autenticação.\n\na) Explique a diferença entre autenticação de origem de mensagens e autenticação de entidades.\n\nb) Descreva um protocolo de autenticação de entidades que utilize, como componente, um mecanismo criptográfico que garanta autenticação de origem de mensagens.',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui autenticação de origem de uma mensagem da prova de presença recente (frescura).',
        'Descrevi um protocolo desafio-resposta com nonce imprevisível autenticado por MAC com identidades e contexto.',
      ],
    },
    solution:
      'a) Autenticação de origem liga uma mensagem a quem possui uma chave; não prova que essa entidade esteja presente agora. Autenticação de entidades exige frescura. b) B envia um nonce imprevisível n; A responde MAC(k,encode(A,B,n,contexto)); B verifica a etiqueta e que n corresponde a um desafio pendente de uso único. Identidades e contexto evitam reutilizar a resposta noutro protocolo.',
    reasoning: '',
    explanation:
      '/cadeiras/fsi/protocolos-seguranca/#desafio-resposta-e-frescura',
  },
  {
    id: 'fsi-final-2022-3-2',
    title: 'Passwords e salts',
    source: 'Exame final, 03/02/2022, questão 3.2',
    topic: 'seguranca-web',
    prompt:
      'Considere os seguintes servidores:\n\n• Servidor A: armazena as credenciais dos seus utilizadores como (username, password). • Servidor B: armazena as credenciais dos seus utilizadores como (username, H(password)). • Servidor C: armazena as credenciais dos seus utilizadores como (username, salt, H(salt, password)), em que salt é gerado independentemente para cada utilizador.\n\na) Descreva o processo típico de registo e autenticação neste tipo de serviço. (Recorde que, no caso de data breach, as garantias são usualmente A < B < C.)\n\nb) Explique porque é que as garantias segurança, em caso de data breach, são superiores no caso do servidor C.',
    answer: {
      kind: 'self',
      checklist: [
        'Descrevi o registo e a verificação de credenciais nos servidores A, B e C.',
        'Expliquei que o salt único impede tabelas pré-calculadas comuns e hashes iguais, sem eliminar força bruta offline por conta.',
      ],
    },
    solution:
      'a) No registo, A guarda a password; B guarda H(password); C gera salt independente e guarda (salt,H(salt,password)). Na autenticação compara-se a credencial apresentada com a representação guardada. b) O salt impede tabelas pré-calculadas comuns e evita hashes iguais para passwords iguais. Não elimina tentativas offline por utilizador. Num sistema real usa-se uma função lenta apropriada, por exemplo Argon2id, e não um hash rápido isolado.',
    reasoning: '',
    explanation: '/cadeiras/fsi/criptografia/#armazenamento-de-palavras-passe',
  },
  {
    id: 'fsi-final-2022-3-3',
    title: 'Segundo fator de uso único',
    source: 'Exame final, 03/02/2022, questão 3.3',
    topic: 'seguranca-web',
    prompt:
      'Descreva o funcionamento de um protocolo típico de autenticação que utiliza um one-time token como segundo factor de autenticação.',
    answer: {
      kind: 'self',
      checklist: [
        'Descrevi o cálculo do código de uso único a partir de um segredo partilhado e contador (HOTP) ou tempo (TOTP).',
        'Indiquei a validação na janela permitida, limitação de tentativas e rejeição de reutilizações.',
      ],
    },
    solution:
      'Depois de verificar a password, o servidor pede um código de uso único do autenticador. O token calcula o código a partir de um segredo partilhado e de um contador (HOTP) ou intervalo temporal (TOTP). O servidor verifica a janela permitida, limita tentativas e rejeita reutilizações. O código é um fator de posse, mas pode ainda ser roubado por phishing em tempo real.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
  },
  {
    id: 'fsi-final-2022-3-4',
    title: 'FAR e FRR',
    source: 'Exame final, 03/02/2022, questão 3.4',
    topic: 'seguranca-web',
    prompt:
      'Explique os conceitos de False Accept Rate e False Reject Rate e que dificuldades coloca a sua parametrização, no contexto de autenticação biométrica.',
    answer: {
      kind: 'self',
      checklist: [
        'Defini FAR (impostores aceites) e FRR (utilizadores legítimos rejeitados).',
        'Expliquei o compromisso oposto controlado pelo limiar de aceitação conforme o risco da aplicação.',
      ],
    },
    solution:
      'FAR é a fração de impostores aceites; FRR é a fração de utilizadores legítimos rejeitados. Um limiar mais exigente tende a reduzir FAR e aumentar FRR; afrouxá-lo faz o inverso. O limiar depende do custo de aceitar um impostor e do custo de bloquear um legítimo, com medições representativas da população e condições reais.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-web/#biometria-erros-e-limiares',
  },
  {
    id: 'fsi-final-2022-4-1',
    title: 'Modelos de atacante de rede',
    source: 'Exame final, 03/02/2022, questão 4.1',
    topic: 'tls-redes',
    prompt:
      'Caracterize um atacante eavesdropper, um atacante on-path, um atacante off-path, e um atacante man-in-the-middle.',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui observação passiva (eavesdropper) da presença no percurso (on-path) e da injeção sem observação direta (off-path).',
        'Caracterizei o man-in-the-middle pelo controlo ativo do canal (intercetar, alterar, injetar e suprimir mensagens).',
      ],
    },
    solution:
      'Eavesdropper observa passivamente. On-path está no percurso e pode observar o tráfego, com capacidade de intervenção conforme o modelo. Off-path não observa diretamente a ligação, mas pode enviar pacotes e tentar adivinhar campos. MitM controla a comunicação entre as partes e pode intercetar, alterar, injetar e suprimir mensagens.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-final-2022-4-2',
    title: 'Rogue DHCP',
    source: 'Exame final, 03/02/2022, questão 4.2',
    topic: 'tls-redes',
    prompt:
      'Descreva um ataque de Rogue DHCP e explique porque pode ser útil no contexto de lançamento de ataques Man-in-the-Middle.',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei que um servidor DHCP malicioso fornece parâmetros falsos (como gateway ou DNS) ao cliente.',
        'Mostrei como anunciar um gateway controlado pelo atacante redireciona o tráfego da vítima para permitir MitM.',
      ],
    },
    solution:
      'Um servidor DHCP do atacante responde ao cliente e anuncia parâmetros falsos, como gateway ou DNS controlados pelo atacante. Se a vítima aceitar a configuração, o seu tráfego pode passar pelo atacante, permitindo MitM. O ataque depende do acesso ao segmento e da ausência de defesas como DHCP snooping.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-final-2022-4-3',
    title: 'Zona desmilitarizada',
    source: 'Exame final, 03/02/2022, questão 4.3',
    topic: 'tls-redes',
    prompt:
      'Descreva o modelo de segurança que motiva a definição de três regiões (interna, externa e zona desmilitarizada) na maioria das infra-estruturas de rede.',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui a rede externa não confiável, a DMZ para serviços expostos e a rede interna para ativos sensíveis.',
        'Expliquei o papel das firewalls para limitar fluxos de modo que comprometer a DMZ não dê acesso direto à rede interna.',
      ],
    },
    solution:
      'A rede externa não é de confiança; a interna contém ativos que se pretende proteger; a DMZ recebe serviços expostos, como um servidor Web. Firewalls limitam os fluxos entre regiões. Comprometer um serviço público não deve dar acesso direto à rede interna; as exceções devem ser mínimas e explícitas.',
    reasoning: '',
    explanation: '/cadeiras/fsi/defesa-redes/#arquitetura-dmz',
  },
  {
    id: 'fsi-final-2022-5-1',
    title: 'TLS e forward secrecy',
    source: 'Exame final, 03/02/2022, questão 5.1',
    topic: 'tls-redes',
    prompt:
      'Identifique a principal diferença entre os protocolos de handshake TLS utilizados no passado e o recomendado na versão TLS 1.3 com a motivação de garantir Perfect Forward Secrecy.',
    answer: {
      kind: 'self',
      checklist: [
        'Comparei o transporte de chave com RSA duradouro com a troca de chaves efémera (EC)DHE autenticada.',
        'Expliquei por que a exposição posterior da chave privada do servidor compromete capturas antigas no transporte RSA, mas não em TLS 1.3.',
      ],
    },
    solution:
      'O transporte RSA antigo cifra o segredo de sessão com a chave pública duradoura do servidor. Se essa chave privada for exposta mais tarde, capturas antigas podem ser decifradas. O handshake com certificados em TLS 1.3 usa (EC)DHE efémero autenticado: a chave duradoura assina, mas não permite reconstruir segredos efémeros apagados. TLS anteriores também podiam usar DHE/ECDHE; TLS 1.3 remove o transporte RSA.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-13-e-sigilo-futuro',
  },
  {
    id: 'fsi-final-2022-5-2',
    title: 'TLS stripping',
    source: 'Exame final, 03/02/2022, questão 5.2',
    topic: 'tls-redes',
    prompt:
      'Explique um ataque de TLS Strip a uma aplicação web protegida com ligações HTTPS.',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei que o MitM interceta o primeiro pedido HTTP, mantém HTTP com a vítima e HTTPS com o servidor.',
        'Indiquei o papel do HSTS (e do pré-carregamento) para impedir o downgrade no primeiro contacto.',
      ],
    },
    solution:
      'Um MitM interceta o primeiro acesso HTTP e remove/substitui a transição para HTTPS, mantendo HTTP com a vítima e HTTPS com o servidor. O cadeado do servidor não protege a ligação HTTP da vítima. HSTS previamente conhecido ou pré-carregado e acesso HTTPS desde o início impedem esta descida; HSTS obtido apenas depois de um primeiro HTTP vulnerável não protege esse primeiro contacto.',
    reasoning: '',
    explanation: '/cadeiras/fsi/seguranca-redes/#https-e-tls-stripping',
  },
];
