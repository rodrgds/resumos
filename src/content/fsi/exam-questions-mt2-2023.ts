import type { ExamQuestion } from '../../lib/exam-question';

export const mt2Of2023: ExamQuestion[] = [
  {
    id: 'fsi-mt2-2023-02-03-q1-1',
    title: 'Perfect Forward Secrecy (1.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt:
      'A key exchange protocol does not guarantee Perfect Forward Secrecy when:',
    solution: '**D.** Corrupting long-term keys reveals all past session keys.',
    reasoning:
      'PFS protege sessões antigas contra comprometimento posterior de chaves de longo prazo. Não promete proteger a própria sessão cuja chave efémera foi comprometida, nem descreve por si a recuperação de segurança futura.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Corrupting session keys reveals all past session keys.',
          correct: false,
          explanation:
            'Incorreta: a definição de PFS incide sobre o comprometimento de chaves de longo prazo, não sobre chaves de sessão isoladas.',
        },
        {
          text: 'Corrupting long-term keys permits knowing all future session keys.',
          correct: false,
          explanation:
            'Incorreta: uma chave de longo prazo comprometida permite personificar sessões futuras (MitM), mas PFS refere-se à confidencialidade das sessões passadas.',
        },
        {
          text: 'Corrupting session keys permits knowing all future session keys.',
          correct: false,
          explanation:
            'Incorreta: PFS não trata da ligação entre uma chave de sessão comprometida e sessões futuras, mas sim da exposição de chaves duradouras face ao passado.',
        },
        {
          text: 'Corrupting long-term keys reveals all past session keys.',
          correct: true,
          explanation:
            'Correta: há violação de PFS precisamente quando a exposição posterior de chaves de longo prazo permite recuperar chaves de sessões anteriores.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-2',
    title: 'MAC e repetição (1.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt:
      'Remember that a Message Authentication Code (MAC) has the syntax MAC(k,m)=t. To protect a sequence of messages, a MAC must be used:',
    solution: '**B.** Guaranteeing that each message is only transmitted once.',
    reasoning:
      'A chave B refere-se à proteção contra replay: um MAC válido pode ser repetido pelo atacante. A solução concreta é autenticar um contador, nonce ou identificador de sessão e rejeitar duplicados, não apenas pedir ao emissor que não retransmita.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'In the context of a challenge-response protocol.',
          correct: false,
          explanation:
            'Incorreta: desafio-resposta autentica entidades em tempo real, mas proteger uma sequência contínua faz-se autenticando números de sequência e contexto.',
        },
        {
          text: 'Guaranteeing that each message is only transmitted once.',
          correct: true,
          explanation:
            'Correta: na formulação da prova, é necessário impedir repetições e reordenações, o que na prática exige autenticar um contador ou identificador único por mensagem.',
        },
        {
          text: 'Without additional concerns: a MAC allows precisely to protect sequences of messages.',
          correct: false,
          explanation:
            'Incorreta: um MAC sobre cada mensagem isolada não impede que um atacante reenvie, suprima ou reordene mensagens válidas.',
        },
        {
          text: 'With confirmation in both directions.',
          correct: false,
          explanation:
            'Incorreta: confirmações bidirecionais sem números de sequência autenticados não impedem ataques de repetição ou troca de ordem.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-3',
    title: 'Assinatura e não repúdio (1.3)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'The non-repudiation property is important in the context of message authentication. When using public-key encryption and signatures, what should you do to guarantee this property?\n\n- **A.** Sign the plaintext.\n- **B.** Sign the ciphertext.\n- **C.** Sign the plaintext and the ciphertext.\n- **D.** Encryption should never be used when this property is needed.\n\nCompare the alternatives and justify your answer.',
    solution:
      'Assinar o plaintext liga a assinatura ao conteúdo legível que se pretende atribuir ao signatário. Assinar apenas ciphertext atribui os bytes cifrados, sem por si provar qual a mensagem. A chave A é a construção mínima pretendida; assinar ambos também inclui uma assinatura do plaintext e não é incompatível com esse objetivo. Ainda assim, em Sign-then-Encrypt sem incluir o destinatário e o contexto dentro da assinatura (por exemplo, `"to Bob" || m`), Bob pode decifrar a mensagem assinada por Alice e re-cifrá-la para Carol (*surreptitious forwarding*), fazendo Carol aceitar uma assinatura válida de Alice sem que esta lhe tenha dirigido a mensagem.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#ordem-entre-assinar-e-cifrar',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei A como a construção mínima pretendida, explicando por que assinar apenas o ciphertext não prova perante terceiros o conteúdo em claro.',
        'Indiquei que assinar plaintext e ciphertext também preserva a assinatura do conteúdo e que cifragem e não repúdio são compatíveis.',
        'Referi o risco de reencaminhamento sub-reptício (Sign-then-Encrypt) e a necessidade de incluir o destinatário/contexto dentro da assinatura.',
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-4',
    title: 'Entradas da cifra (1.4)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-simetrica',
    prompt:
      'The encrypt operation in a modern symmetric cipher has which 3 input parameters?',
    solution: '**B.** Key, Nonce and Message.',
    reasoning:
      'A API considerada recebe chave, nonce e mensagem. Numa cifra autenticada, a tag é produzida na cifragem e verificada na decifragem; associated data pode ser outro parâmetro de uma API AEAD.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-de-fluxo',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Key, Nonce and Tag.',
          correct: false,
          explanation:
            'Incorreta: falta a mensagem a cifrar, e a etiqueta (tag) é produzida pela cifragem autenticada, não fornecida como entrada.',
        },
        {
          text: 'Key, Nonce and Message.',
          correct: true,
          explanation:
            'Correta: uma cifra simétrica probabilística moderna recebe a chave secreta, um nonce (ou IV) e a mensagem em claro.',
        },
        {
          text: 'Key, Tag and Message.',
          correct: false,
          explanation:
            'Incorreta: a etiqueta é um resultado da autenticação, não um parâmetro de entrada da cifragem, e falta o nonce/IV.',
        },
        {
          text: 'Sender’s key, Receiver’s Key and Message.',
          correct: false,
          explanation:
            'Incorreta: numa cifra simétrica ambos os participantes partilham uma única chave secreta, não um par de chaves distintas.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-5',
    title: 'Compor cifra e MAC (1.5)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt:
      'Nowadays, the construction of an authenticated cipher using a symmetric cipher and a Message Authentication Code (MAC) uses the construction:',
    solution: '**D.** Encrypt-Then-MAC.',
    reasoning:
      'Encrypt-Then-MAC autentica o ciphertext e o contexto necessário, incluindo nonce/IV, antes de tentar decifrar. Usa chaves separadas e primitivas adequadas; não significa que qualquer composição informal seja segura.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ordem-entre-cifragem-e-mac',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypt-And-MAC.',
          correct: false,
          explanation:
            'Incorreta: calcular o MAC diretamente sobre o texto em claro pode revelar padrões se o MAC for determinístico e não autentica o criptograma antes de decifrar.',
        },
        {
          text: 'MAC-Then-Encrypt.',
          correct: false,
          explanation:
            'Incorreta: obriga o recetor a decifrar antes de validar a integridade, o que historicamente abriu ataques de padding oracle (como Lucky 13).',
        },
        {
          text: 'None of the others.',
          correct: false,
          explanation:
            'Incorreta: existe uma composição genérica recomendada entre as alternativas apresentadas (Encrypt-Then-MAC).',
        },
        {
          text: 'Encrypt-Then-MAC.',
          correct: true,
          explanation:
            'Correta: cifra-se primeiro e calcula-se o MAC sobre o criptograma (e metadados/IV), permitindo rejeitar mensagens adulteradas antes da decifragem.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-6',
    title: 'Aleatoriedade criptográfica (1.6)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-simetrica',
    prompt:
      'In modern operating systems, the generation of random numbers for cryptography is generally done using:',
    solution:
      '**C.** A random number generation algorithm that feeds a pseudo-random one.',
    reasoning:
      'A chave C descreve uma fonte de entropia que inicializa e realimenta um CSPRNG. A aplicação usa a saída criptográfica do gerador, em vez de consumir diretamente leituras brutas de uma fonte física. O primeiro passo precisa de entropia, não pode ser apenas outro algoritmo determinista sem segredo.',
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A random number generator fed by another random number generator.',
          correct: false,
          explanation:
            'Incorreta: os sistemas operativos não encadeiam dois geradores físicos puros; combinam recolha de entropia com um gerador pseudoaleatório rápido.',
        },
        {
          text: 'Dedicated hardware to generate entropy that is directly used by applications.',
          correct: false,
          explanation:
            'Incorreta: leituras brutas de hardware costumam ser lentas ou enviesadas, pelo que alimentam primeiro um CSPRNG antes de chegar às aplicações.',
        },
        {
          text: 'A random number generation algorithm that feeds a pseudo-random one.',
          correct: true,
          explanation:
            'Correta: o sistema recolhe entropia real para semear e realimentar um CSPRNG, que gera bits criptograficamente seguros à velocidade necessária.',
        },
        {
          text: 'None of the other options.',
          correct: false,
          explanation:
            'Incorreta: a arquitetura padrão de recolha de entropia ligada a um CSPRNG está descrita na opção C.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-7',
    title: 'Proteção em trânsito e repouso (1.7)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt:
      'Which is a correct assignment between protection requirements and applications?\n\n| Requirement | Application |\n| --- | --- |\n| (1) in transit, synchronous communications | (A) disk encryption |\n| (2) in transit, asynchronous communications | (B) https |\n| (3) at rest | (C) email |',
    solution: '**A.** 1-B; 2-C; 3-A.',
    reasoning:
      'HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
    explanation: '/cadeiras/fsi/seguranca-redes/#camadas-da-pilha-de-rede',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1-B; 2-C; 3-A.',
          correct: true,
          explanation:
            'Correta: HTTPS protege sessões síncronas em trânsito (1-B), o e-mail é comunicação assíncrona em trânsito (2-C) e a cifragem de disco protege dados em repouso (3-A).',
        },
        {
          text: '1-A; 2-B; 3-C.',
          correct: false,
          explanation:
            'Incorreta: a cifragem de disco protege dados em repouso, não comunicação em trânsito, e o e-mail não corresponde a armazenamento em repouso.',
        },
        {
          text: '1-B; 2-A; 1-C [sic].',
          correct: false,
          explanation:
            'Incorreta: associa cifragem de disco a comunicação assíncrona (2-A) e repete o índice 1 no terceiro par.',
        },
        {
          text: '1-C; 2-B; 3-A.',
          correct: false,
          explanation:
            'Incorreta: troca comunicação síncrona e assíncrona, pois HTTPS é síncrono e o e-mail é assíncrono.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-8',
    title: 'Confiança no KDC (1.8)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'In a key distribution system, a Key Distribution Center (KDC) interacts with N agents that trust in the KDC:',
    solution:
      '**B.** Because it knows all the keys and could violate the security of the communications.',
    reasoning:
      'No modelo simétrico do curso, o KDC partilha segredos de longo prazo com agentes e distribui chaves de sessão. Tem de ser confiável porque conhece os segredos que permitem aceder às comunicações.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#distribuição-de-chaves-e-kdc',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Only to store long-term keys, but the KDC does not know the session keys.',
          correct: false,
          explanation:
            'Incorreta: num KDC simétrico clássico, o próprio centro gera e distribui as chaves de sessão, pelo que também as conhece.',
        },
        {
          text: 'Because it knows all the keys and could violate the security of the communications.',
          correct: true,
          explanation:
            'Correta: o KDC detém as chaves de longa duração e gera as chaves de sessão, podendo decifrar ou personificar qualquer comunicação se for malicioso ou comprometido.',
        },
        {
          text: 'Only to store session keys, which are made available when necessary.',
          correct: false,
          explanation:
            'Incorreta: o KDC armazena chaves de longa duração e gera chaves de sessão novas a pedido, em vez de guardar um arquivo fixo de chaves de sessão.',
        },
        {
          text: 'The KDC does not need to be trusted.',
          correct: false,
          explanation:
            'Incorreta: o KDC é um ponto central de confiança; se falhar ou for comprometido, toda a confidencialidade e autenticidade do sistema cai.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-9',
    title: 'Modo CTR (1.9)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt: 'The Counter Mode (CTR) mode of operation is:',
    solution:
      '**A.** A secure construction of a symmetric cipher based on a block cipher.',
    reasoning:
      'CTR gera um fluxo cifrando valores de contador e combina-o com a mensagem por XOR. Dá confidencialidade sob as hipóteses adequadas e sem reutilizar blocos de contador com a mesma chave. Não autentica a mensagem.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A secure construction of a symmetric cipher based on a block cipher.',
          correct: true,
          explanation:
            'Correta: CTR transforma uma cifra de bloco numa cifra de fluxo segura para confidencialidade, desde que o par `(chave, nonce/contador)` nunca se repita.',
        },
        {
          text: 'An insecure construction of a MAC based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta: CTR é um modo de cifragem para confidencialidade, não um algoritmo de MAC.',
        },
        {
          text: 'An insecure construction of a symmetric cipher based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta: ao contrário de ECB, CTR garante confidencialidade quando usado corretamente com nonces únicos.',
        },
        {
          text: 'A secure construction of a MAC based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta: CTR não fornece integridade nem autenticidade (é maleável por XOR); construir um MAC a partir de blocos usa esquemas como CMAC.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-10',
    title: 'Padrões em ECB (1.10)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'modos-protocolos',
    prompt: 'The Electronic Code Book mode of operation is insecure because:',
    solution: '**A.** It reveals patterns in the message.',
    reasoning:
      'Blocos iguais sob a mesma chave produzem blocos cifrados iguais. A fuga permanece mesmo com um block cipher seguro e uma chave grande.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It reveals patterns in the message.',
          correct: true,
          explanation:
            'Correta: como cada bloco é cifrado de forma independente e determinística, blocos iguais de texto em claro produzem blocos cifrados iguais.',
        },
        {
          text: 'Is not insecure and is used in practice.',
          correct: false,
          explanation:
            'Incorreta: ECB é inseguro para mensagens de vários blocos porque expõe repetições e permite ataques de reordenação (*cut-and-paste*).',
        },
        {
          text: 'Uses a key that is too small.',
          correct: false,
          explanation:
            'Incorreta: o modo ECB continua a revelar padrões mesmo quando usa chaves grandes como AES-256.',
        },
        {
          text: 'Uses an insecure block cipher.',
          correct: false,
          explanation:
            'Incorreta: o defeito está no próprio modo de operação determinístico, mesmo quando combinado com uma cifra de bloco segura como o AES.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q2-1',
    title: 'Verificar o certificado do emissor (2.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'When using public-key certificates to transfer digitally-signed information from A to B:',
    solution: '**B.** B has to know and validate a priori A’s certificate.',
    reasoning:
      'B precisa de uma chave pública autenticada de A antes de aceitar a assinatura. Pode validar o certificado recebido junto da mensagem; a priori significa antes de confiar, não necessariamente antes do envio. As duas partes não precisam da mesma CA.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A has to know and validate a priori B’s certificate.',
          correct: false,
          explanation:
            'Incorreta: para assinar uma mensagem, A usa apenas a sua própria chave privada e não precisa da chave pública nem do certificado de B.',
        },
        {
          text: 'B has to know and validate a priori A’s certificate.',
          correct: true,
          explanation:
            'Correta: B precisa de obter e validar o certificado de A antes de confiar na chave pública usada para verificar a assinatura.',
        },
        {
          text: 'A and B need to have certificates issued by the same Certification Authority.',
          correct: false,
          explanation:
            'Incorreta: basta que o certificado de A encadeie até uma autoridade raiz em que B confia; B nem precisa de possuir certificado próprio.',
        },
        {
          text: 'A and B have to exchange and validate certificates a priori.',
          correct: false,
          explanation:
            'Incorreta: apenas a verificação da assinatura de A por B exige autenticar a chave pública de A; o certificado de B não é necessário neste sentido.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q2-2',
    title: 'CA maliciosa no browser (2.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'Recall the PKI Lab. During the execution of a Man-In-The-Middle attack, Alice created a site to emulate the behaviour of a bank’s website to obtain Bob’s access credentials. Additionally, she created a CA and generated a valid certificate for her site, she performed a cache poisoning by mapping her server to the bank’s site on Bob’s computer and added her CA to Firefox’s valid certificate list on Bob’s computer. If Bob decides to check his bank account from his computer on Firefox, will Alice be able to steal his credentials?',
    solution: '**A.** Yes.',
    reasoning:
      'Com DNS controlado e uma CA atacante confiada pelo Firefox, um certificado para o nome do banco pode passar a validação. HTTPS cifra até ao servidor atacante. Assume-se que o certificado satisfaz o hostname e as restantes verificações.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#modelos-de-confiança-pki',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Yes.',
          correct: true,
          explanation:
            'Correta: o envenenamento redireciona Bob para o servidor de Alice e o Firefox aceita o certificado falso porque a CA de Alice foi adicionada às raízes confiadas do browser.',
        },
        {
          text: 'It depends. If a device in the communication route between Bob’s computer and the malicious server knows the correct site’s IP address, it will override the cache poisoning routing and redirect Bob to the correct site.',
          correct: false,
          explanation:
            'Incorreta: routers intermédios encaminham pacotes para o IP de destino escolhido pelo computador de Bob e não reescrevem resoluções DNS locais.',
        },
        {
          text: 'No, Firefox will prevent Bob to access the target insecure site because the CA authenticating it was added to Firefox’s trusted certificates and does not belong to the operative system’s certificate repository.',
          correct: false,
          explanation:
            'Incorreta: o Firefox usa o seu próprio repositório de CAs confiadas, pelo que adicionar a CA de Alice ao Firefox basta para validar o certificado nesse browser.',
        },
        {
          text: 'No, if Bob uses the HTTPS protocol Firefox will warn him that the target site can be malicious.',
          correct: false,
          explanation:
            'Incorreta: o Firefox só avisa quando a validação do certificado falha; como a CA de Alice foi instalada como raiz confiável, a ligação HTTPS parece válida.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q2-3',
    title: 'Certificate pinning (2.3)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt: 'The pinning of public-key certificates has the goal of allowing:',
    solution:
      '**B.** A software or service provider to account for the falsification of certificates in a given context.',
    reasoning:
      'Um cliente que fixa o certificado ou chave esperada pode rejeitar outro certificado, mesmo que seja emitido por uma CA normalmente confiada. Pinning não transforma o serviço numa CA e exige uma política de rotação adequada.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A certification authority to account for the falsification of certificates in a given context.',
          correct: false,
          explanation:
            'Incorreta: o pinning é configurado pelo cliente ou fornecedor da aplicação, precisamente para limitar o risco de uma CA emitir certificados indevidos.',
        },
        {
          text: 'A software or service provider to account for the falsification of certificates in a given context.',
          correct: true,
          explanation:
            'Correta: fixar a chave ou o certificado esperado permite rejeitar certificados falsificados, mesmo que assinados por uma CA presente no repositório do sistema.',
        },
        {
          text: 'A certification authority to detect certificates that must be excluded from CRLs.',
          correct: false,
          explanation:
            'Incorreta: o pinning não gere listas de revogação; serve para restringir que chaves/certificados um cliente aceita para um serviço.',
        },
        {
          text: 'A software or service provider to function as a certification authority.',
          correct: false,
          explanation:
            'Incorreta: o fornecedor não passa a emitir certificados para terceiros; apenas fixa os certificados ou chaves aceites pela sua própria aplicação.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q2-4',
    title: 'Assinatura do certificado (2.4)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'A public-key certificate of a server is signed by the Certification Authority to:',
    solution: '**B.** All the other options.',
    reasoning:
      'A assinatura permite detetar alterações e verificar o emissor usando a chave confiada da CA. Por isso o certificado pode circular num canal não autenticado sem perder a possibilidade de validação. A assinatura não oculta o conteúdo.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Allow it to be sent over insecure channels.',
          correct: false,
          explanation:
            'Incorreta por ser incompleta: a assinatura permite o envio em canais inseguros, mas também atesta o emissor e garante integridade.',
        },
        {
          text: 'All the other options.',
          correct: true,
          explanation:
            'Correta: a assinatura da CA garante integridade, identifica o emissor e, por isso, permite distribuir o certificado através de canais não seguros.',
        },
        {
          text: 'Guarantee that it was not modified.',
          correct: false,
          explanation:
            'Incorreta por ser incompleta: detetar modificações é verdadeiro, mas a assinatura também atesta a CA emissora e viabiliza transporte inseguro.',
        },
        {
          text: 'Attest who issued it.',
          correct: false,
          explanation:
            'Incorreta por ser incompleta: comprovar a autoria da CA é verdadeiro, mas acumula com integridade e envio em canais inseguros.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q2-5',
    title: 'Cadeia de certificados (2.5)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of the following is correct in the context of certificate chains?\n\n- **A.** A certificate chain may be formed by two certificates: an end-user certificate and an intermediate certification authority certificate.\n- **B.** A certificate chain may include many certificates that do not belong to certification authorities.\n- **C.** A certificate chain can be formed by three certificates: an end-user certificate, an intermediate certification authority certificate and a root certification authority certificate.\n- **D.** A certificate chain includes all trusted root certificates.\n\nCompare the alternatives and justify your answer.',
    solution:
      'C é o caminho completo até à trust anchor. Porém A pode descrever a cadeia transmitida pelo servidor, que normalmente omite a raiz já confiada. A chave C pressupõe uma cadeia completa, não apenas a lista enviada no handshake. D confunde uma cadeia com todo o repositório de raízes.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei C como a cadeia completa de validação (entidade final, CA intermédia e CA raiz).',
        'Esclareci por que A pode surgir na prática (o servidor omite a raiz já instalada no cliente).',
        'Expliquei por que B (vários certificados finais na mesma cadeia) e D (incluir todas as raízes confiadas) são falsas.',
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q3-1',
    title: 'Invalidar ou roubar tokens (3.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'seguranca-web',
    prompt:
      'Which of the following attacks is not a potential theft of session tokens?',
    solution:
      '**B.** Attacker uses SQL Injection on the server side to invalidate all tokens in use.',
    reasoning:
      'Invalidar tokens causa perda da sessão, não roubo do segredo. Interceção e XSS podem revelar tokens; induzir uma sessão com token conhecido é session fixation, que permite usurpação sem ler um token novo da vítima.',
    explanation: '/cadeiras/fsi/seguranca-web/#sessões-e-cookies',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Attacker is a Man-in-the-Middle in the communications between client and server.',
          correct: false,
          explanation:
            'Incorreta: um atacante MitM num canal sem proteção adequada pode intercetar diretamente o token de sessão em trânsito.',
        },
        {
          text: 'Attacker uses SQL Injection on the server side to invalidate all tokens in use.',
          correct: true,
          explanation:
            'Correta: invalidar tokens provoca negação de serviço (termina sessões), mas não entrega ao atacante um token válido para personificar utilizadores.',
        },
        {
          text: 'Attacker convinces the user to login with his token.',
          correct: false,
          explanation:
            'Incorreta: trata-se de *session fixation*, permitindo ao atacante usar o token já conhecido depois de o utilizador se autenticar com ele.',
        },
        {
          text: 'Attacker uses Cross-Site Scripting to read hidden tokens in forms in the client side.',
          correct: false,
          explanation:
            'Incorreta: XSS executa JavaScript na origem da vítima e permite ler e exfiltrar tokens presentes no DOM ou em cookies sem `HttpOnly`.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q3-2',
    title: 'Fatores independentes (3.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'seguranca-web',
    prompt:
      'In a multi-factor authentication scenario, which of the following additional factors may not be considered?',
    solution: '**C.** User is requested a second and stronger password.',
    reasoning:
      'Duas palavras-passe continuam a ser o mesmo tipo de fator: algo que se sabe. Um dispositivo com segredo próprio ou uma smartcard pode acrescentar posse. SMS tem fraquezas, mas é classificado como posse neste modelo.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Challenge-response of a digital signature using a smartcard.',
          correct: false,
          explanation:
            'Incorreta: uma smartcard acrescenta um fator de posse distinto da palavra-passe.',
        },
        {
          text: 'Challenge-response with the same application in another device.',
          correct: false,
          explanation:
            'Incorreta: confirmar o desafio noutro dispositivo registado acrescenta um fator de posse independente.',
        },
        {
          text: 'User is requested a second and stronger password.',
          correct: true,
          explanation:
            'Correta: pedir outra palavra-passe repete o mesmo fator (algo que se sabe) e não constitui autenticação multifator.',
        },
        {
          text: 'Application sends a unique code and with a short validity by SMS.',
          correct: false,
          explanation:
            'Incorreta: apesar das limitações de segurança do SMS, o código recebido no telemóvel conta neste modelo como fator de posse.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q3-3',
    title: 'Etapas da biometria (3.3)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'seguranca-web',
    prompt:
      'Which is not a common component of a biometric authentication system?',
    solution: '**C.** Detecting duplicated samples/templates.',
    reasoning:
      'O percurso básico recolhe uma amostra, extrai características e compara-as com um template. Deteção de duplicados pode existir num sistema de inscrição, mas não é etapa obrigatória da autenticação biométrica.',
    explanation: '/cadeiras/fsi/seguranca-web/#biometria-erros-e-limiares',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Collecting samples.',
          correct: false,
          explanation:
            'Incorreta: recolher a amostra biométrica através do sensor é a primeira etapa normal do processo.',
        },
        {
          text: 'Extracting templates.',
          correct: false,
          explanation:
            'Incorreta: extrair características para formar o template é uma etapa padrão tanto no registo como na verificação.',
        },
        {
          text: 'Detecting duplicated samples/templates.',
          correct: true,
          explanation:
            'Correta: detetar duplicados pode existir em processos específicos de inscrição, mas não faz parte do ciclo básico de autenticação biométrica.',
        },
        {
          text: 'Matching samples with templates.',
          correct: false,
          explanation:
            'Incorreta: comparar a amostra recolhida com o template guardado segundo um limiar é a etapa central de decisão.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q3-4',
    title: 'Saber, possuir, ser (3.4)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'seguranca-web',
    prompt:
      'Which of the following examples of authentication mechanisms permit identifying a user according to each of the principles in the table?\n\n| Principle | Mechanism |\n| --- | --- |\n| Something that is known | 1 |\n| Something that is owned | 2 |\n| Something that is intrinsic | 3 |',
    solution: '**A.** 1=password; 2=smartcard; 3=biometry.',
    reasoning:
      'Uma palavra-passe é conhecimento secreto; smartcard prova posse; biometria mede uma característica intrínseca. Um número de cliente identifica, mas normalmente não autentica.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1=password; 2=smartcard; 3=biometry.',
          correct: true,
          explanation:
            'Correta: palavra-passe é algo que se sabe (1), smartcard é algo que se possui (2) e biometria é algo intrínseco ao utilizador (3).',
        },
        {
          text: '1=mensagem SMS; 2=cellphone; 3=biometry.',
          correct: false,
          explanation:
            'Incorreta: uma mensagem SMS recebida no telemóvel representa posse do dispositivo/número, não conhecimento prévio.',
        },
        {
          text: '1=cellphone number; 2=biometry; 3=administrator.',
          correct: false,
          explanation:
            'Incorreta: biometria é um fator intrínseco (não de posse), e número de telemóvel ou perfil de administrador não correspondem a estes fatores.',
        },
        {
          text: '1=client number; 2=password; 3=user profile.',
          correct: false,
          explanation:
            'Incorreta: palavra-passe é conhecimento (não posse), e número de cliente ou perfil apenas identificam sem constituir fator intrínseco.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-1',
    title: 'DNS, ARP e MAC (4.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'There are various ways to perform spoofing attacks in networks. Which of the following statements is not true?',
    solution:
      '**D.** DNS spoofing allows controlling the translation of IPs into MAC addresses.',
    reasoning:
      'DNS associa nomes a endereços IP; ARP associa IP a MAC na rede local. Envenenar ARP pode fazer tráfego destinado a um IP ser enviado ao MAC do atacante. DNS não traduz IP em MAC.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IRDP spoofing allows announcing a fake router.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, pois IRDP anuncia routers por defeito na rede local e pode ser falsificado.',
        },
        {
          text: 'MAC spoofing allows usurping the MAC address of another machine.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, já que uma interface pode ser configurada para anunciar o endereço MAC de outra máquina.',
        },
        {
          text: 'ARP spoofing allows usurping the IP of another machine.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira na rede local, pois respostas ARP falsas associam o IP da vítima ao MAC do atacante.',
        },
        {
          text: 'DNS spoofing allows controlling the translation of IPs into MAC addresses.',
          correct: true,
          explanation:
            'Correta: esta é a afirmação falsa, porque o DNS traduz nomes de domínio em endereços IP; a tradução de IP para MAC pertence ao ARP.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-2',
    title: 'Túnel através da firewall (4.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt: 'Which of the following is a possible way to bypass a firewall?',
    solution: '**C.** Tunneling packets of a protocol inside another protocol.',
    reasoning:
      'Encapsular tráfego bloqueado num protocolo permitido pode ultrapassar uma política que só reconheça a camada exterior. A eficácia depende da inspeção e das regras da firewall.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Configuring a proxy for a specific application.',
          correct: false,
          explanation:
            'Incorreta: um proxy de aplicação é um mecanismo de filtragem e controlo, não uma técnica para contornar a firewall.',
        },
        {
          text: 'Using a NAT spoofing attack.',
          correct: false,
          explanation:
            'Incorreta: não corresponde ao mecanismo clássico de evasão de firewalls descrito nas aulas (ao contrário do tunneling).',
        },
        {
          text: 'Tunneling packets of a protocol inside another protocol.',
          correct: true,
          explanation:
            'Correta: encapsular um protocolo bloqueado dentro de um protocolo autorizado (por exemplo, sobre HTTP/HTTPS ou DNS) permite contornar filtragens simples.',
        },
        {
          text: 'Using NAT to avoid the distinction among internal IPs.',
          correct: false,
          explanation:
            'Incorreta: NAT traduz endereços privados para públicos na fronteira da rede e não serve para contornar regras de uma firewall.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-3',
    title: 'Camadas de proteção (4.3)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'It is possible to increase the security of a network at various levels. Which of the following examples is not true?',
    solution: '**D.** At the physical layer, e.g. PKI.',
    reasoning:
      'PKI é uma infraestrutura de autenticação de chaves, não proteção física do meio. IPsec protege ao nível de IP; TLS é a camada de canal seguro usada sobre o transporte no modelo apresentado.',
    explanation: '/cadeiras/fsi/seguranca-redes/#camadas-da-pilha-de-rede',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'At the network layer, e.g. IPSec.',
          correct: false,
          explanation:
            'Incorreta: o exemplo é verdadeiro, pois IPsec protege pacotes diretamente na camada de rede (IP).',
        },
        {
          text: 'At the transport layer, e.g. TLS.',
          correct: false,
          explanation:
            'Incorreta: o exemplo é verdadeiro no modelo da cadeira, onde TLS protege ligações ao nível do transporte (sobre TCP).',
        },
        {
          text: 'At the application layer, e.g., WhatsApp.',
          correct: false,
          explanation:
            'Incorreta: o exemplo é verdadeiro, pois aplicações como WhatsApp implementam proteção ponta a ponta na camada de aplicação.',
        },
        {
          text: 'At the physical layer, e.g. PKI.',
          correct: true,
          explanation:
            'Correta: esta é a afirmação falsa, porque PKI é uma infraestrutura de certificados para autenticar chaves públicas, não uma proteção da camada física.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-4',
    title: 'Firewall e proxy (4.4)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'Mechanisms such as firewalls and proxies permit protecting machines connected in a network. Which of the following statements is not not true?\n\n- **A.** A proxy is oriented to specific protocols.\n- **B.** A local firewall may include filters for specific applications.\n- **C.** A network firewall controls external accesses using specific proxies.\n- **D.** A firewall is oriented to packets.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A prova tem uma dupla negação e a chave C procura a afirmação falsa: uma firewall de rede não precisa de usar proxies específicos. Filtra tráfego por regras; um proxy termina e interpreta um protocolo. Produtos modernos podem combinar funções, mas não tornam C uma definição geral.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
    answer: {
      kind: 'self',
      checklist: [
        'Assinalei a gralha de dupla negação ("not not true") e indiquei que a chave da prova procura a afirmação falsa (C).',
        'Distingui uma firewall de filtragem de pacotes (regras sobre cabeçalhos/estado) de um proxy orientado a protocolos específicos.',
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-5',
    title: 'Rogue DHCP (4.5)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt: 'In a rogue DHCP attack:',
    solution: '**B.** A DHCP server can advertise a fake router to a client.',
    reasoning:
      'Um servidor DHCP não autorizado pode anunciar um gateway controlado pelo atacante. Esgotar endereços DHCP é outro ataque, feito por um cliente; um IP configurado estaticamente não é automaticamente substituído por uma oferta DHCP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A DHCP server can force a client to renew its statically-defined IP.',
          correct: false,
          explanation:
            'Incorreta: clientes com endereço IP configurado estaticamente não pedem nem aceitam automaticamente atribuições de um servidor DHCP.',
        },
        {
          text: 'A DHCP server can advertise a fake router to a client.',
          correct: true,
          explanation:
            'Correta: um servidor DHCP malicioso responde mais depressa que o legítimo e anuncia um gateway ou DNS controlado pelo atacante.',
        },
        {
          text: 'A DHCP server never returns acknowledgements to client requests.',
          correct: false,
          explanation:
            'Incorreta: para que a vítima adote a configuração maliciosa, o servidor rogue DHCP completa a negociação enviando a confirmação (DHCPACK).',
        },
        {
          text: 'A client can perform Denial of Service of a DHCP server.',
          correct: false,
          explanation:
            'Incorreta: esgotar a pool de endereços a partir de um cliente é *DHCP starvation*, não um ataque de servidor rogue DHCP.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q4-6',
    title: 'Wiretapping ativo e passivo (4.6)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'One of the most basic network attacks is the so-called wiretapping. Which of the following statements is not true?\n\n- **A.** It permits Denial of Service of a communication channel.\n- **B.** It is typically at the level of the physical/logical layer.\n- **C.** It does not permit modifying packets in a network.\n- **D.** It permits eavesdropping/sending packets in a network.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave C usa wiretapping no sentido amplo de acesso ao meio: um atacante ativo pode observar, injetar, alterar ou interromper tráfego. Escuta passiva, num sentido mais restrito do termo, só observa e não altera pacotes. A distinção ativo/passivo é necessária para interpretar as alternativas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui wiretapping passivo (apenas escuta) de wiretapping ativo (alteração, injeção e bloqueio de pacotes).',
        'Justifiquei por que a chave da prova seleciona C sob o modelo de wiretapping ativo no meio físico/lógico.',
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q5-1',
    title: 'Detetar botnets (5.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'Which of the following is not a technique used for detecting botnets?',
    solution:
      '**C.** Creating a new command and control system that allows deactivating the bots.',
    reasoning:
      'Monitorizar C2, honeypots e malware no host produz evidência de uma botnet. Substituir C2 para desativar bots é uma ação de intervenção, não por si uma técnica de deteção.',
    explanation: '/cadeiras/fsi/defesa-redes/#malware-e-botnets',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Detecting communication traffic with the command and control system.',
          correct: false,
          explanation:
            'Incorreta: observar padrões de comunicação com servidores de comando e controlo (C2) é uma técnica clássica de deteção de botnets.',
        },
        {
          text: 'Exposing vulnerable machines to be compromised and monitored.',
          correct: false,
          explanation:
            'Incorreta: usar *honeypots* para atrair e observar infeções é uma técnica conhecida para descobrir e estudar botnets.',
        },
        {
          text: 'Creating a new command and control system that allows deactivating the bots.',
          correct: true,
          explanation:
            'Correta: assumir ou substituir o C2 para desativar bots é uma ação de mitigação/desmantelamento, não uma técnica de deteção.',
        },
        {
          text: 'Detecting malware in a compromised machine.',
          correct: false,
          explanation:
            'Incorreta: identificar o agente malicioso no host permite detetar máquinas integradas numa botnet.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q5-2',
    title: 'Malvertising (5.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt: 'In what consists the concept of malvertizing?',
    solution:
      '**D.** Using ads systems to explore vulnerabilities in browsers.',
    reasoning:
      'Malvertising usa a distribuição de anúncios para entregar conteúdo malicioso ou redirecionar vítimas para exploração. Não é apenas publicidade falsa nem publicidade feita pelo próprio malware.',
    explanation: '/cadeiras/fsi/defesa-redes/#malware-e-botnets',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pages on the darkweb that auction malware.',
          correct: false,
          explanation:
            'Incorreta: venda ou leilão de malware na darkweb corresponde a mercados clandestinos, não a malvertising.',
        },
        {
          text: 'Malware that advertises itself.',
          correct: false,
          explanation:
            'Incorreta: o termo refere-se à entrega de malware através de redes de anúncios, não a malware que se autopromove.',
        },
        {
          text: 'Ads with wrong information.',
          correct: false,
          explanation:
            'Incorreta: publicidade enganosa sem componente de exploração técnica ou entrega de código malicioso não define malvertising.',
        },
        {
          text: 'Using ads systems to explore vulnerabilities in browsers.',
          correct: true,
          explanation:
            'Correta: malvertising abusa de plataformas de publicidade online para entregar código malicioso ou explorar vulnerabilidades nos browsers dos visitantes.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q5-3',
    title: 'Deteção na rede e no host (5.3)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'Which of the following is an advantage of host-based detection systems relatively to network-based detection systems or vice-versa?',
    solution:
      '**B.** A network-based detection system permits protecting more systems.',
    reasoning:
      'Um sensor na rede pode observar tráfego de muitas máquinas sem instalar um agente em cada uma. Um agente usa recursos do host; um sensor sem chaves não lê automaticamente o payload cifrado.',
    explanation: '/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A host-based detection system does not use system resources while executing.',
          correct: false,
          explanation:
            'Incorreta: um HIDS corre localmente na máquina monitorizada, consumindo CPU, memória e disco desse host.',
        },
        {
          text: 'A network-based detection system permits protecting more systems.',
          correct: true,
          explanation:
            'Correta: um único sensor NIDS posicionado num ponto de rede pode monitorizar o tráfego de dezenas ou centenas de hosts sem instalação individual.',
        },
        {
          text: 'A network-based detection system permits inspecting the contents of encrypted packets.',
          correct: false,
          explanation:
            'Incorreta: o tráfego cifrado (como TLS ou IPsec) é uma limitação clássica do NIDS; é o HIDS quem vê os dados já decifrados no ponto terminal.',
        },
        {
          text: 'A host-based detection system is simpler to deploy in a large organization.',
          correct: false,
          explanation:
            'Incorreta: instalar, configurar e manter agentes HIDS em cada máquina e sistema operativo é mais trabalhoso em escala do que colocar sensores NIDS.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q6-1',
    title: 'SSL stripping (6.1)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt: 'In what consists a SSL stripping attack?',
    solution:
      '**B.** When an attacker connects to the server using HTTPS and to the client using HTTP.',
    reasoning:
      'O atacante mantém HTTPS com o servidor, mas impede a atualização da ligação do cliente de HTTP para HTTPS. O browser da vítima não estabelece um canal TLS com o banco. HSTS já conhecido pelo cliente impede esse downgrade.',
    explanation: '/cadeiras/fsi/seguranca-redes/#https-e-tls-stripping',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'When an attacker connects to the server using HTTP and to the client using HTTPS.',
          correct: false,
          explanation:
            'Incorreta: os papéis estão invertidos; o objetivo do atacante é manter o cliente em HTTP simples para ler e alterar o tráfego sem precisar de certificado válido.',
        },
        {
          text: 'When an attacker connects to the server using HTTPS and to the client using HTTP.',
          correct: true,
          explanation:
            'Correta: o atacante interceta o primeiro pedido HTTP, liga-se em HTTPS ao servidor e devolve páginas em HTTP ao cliente, evitando o upgrade para TLS.',
        },
        {
          text: 'When an attacker connects to the server and the client using HTTPS.',
          correct: false,
          explanation:
            'Incorreta: manter HTTPS também com o cliente exigiria um certificado aceite pelo browser da vítima, o que já não é SSL stripping.',
        },
        {
          text: 'When an attacker is able to remove the TLS/SSL headers from HTTPS packets.',
          correct: false,
          explanation:
            'Incorreta: remover cabeçalhos TLS de pacotes cifrados apenas corrompe o fluxo e não recupera os dados em claro.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q6-2',
    title: 'Compromisso de uma CA (6.2)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'tls-redes',
    prompt:
      'When a Certification Authority is corrupted in a TLS/HTTPS connection:\n\n- **A.** All the security of past sessions is potentially lost.\n- **B.** Attacker won’t be able to decrypt future messages.\n- **C.** It is only problematic for versions prior to TLS 1.3.\n- **D.** It will allow Man-in-the-Middle attacks.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave fornecida assinala A, mas comprometer só a CA permite emitir certificados fraudulentos, não recupera chaves de sessões anteriores. D é o risco correto: um atacante ativo pode personificar o servidor se o cliente aceitar a CA e o certificado fraudulento. PFS protege o passado mesmo perante compromisso posterior de chaves de autenticação.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#modelos-de-confiança-pki',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei D como o risco real (emissão de certificados falsos para ataques Man-in-the-Middle) e assinalei o erro da grelha oficial em A.',
        'Expliquei por que comprometer a chave da CA não revela chaves de sessões passadas (sobretudo sob sigilo futuro / PFS).',
        'Referi que o problema afeta também TLS 1.3 sempre que o cliente continue a confiar na CA comprometida.',
      ],
    },
  },
];
