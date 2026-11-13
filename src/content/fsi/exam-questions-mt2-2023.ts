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
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Corrupting session keys reveals all past session keys.',
          correct: false,
          explanation:
            'Incorreta. PFS protege sessões antigas contra comprometimento posterior de chaves de longo prazo. Não promete proteger a própria sessão cuja chave efémera foi comprometida, nem descreve por si a recuperação de segurança futura.',
        },
        {
          text: 'Corrupting long-term keys permits knowing all future session keys.',
          correct: false,
          explanation:
            'Incorreta. PFS protege sessões antigas contra comprometimento posterior de chaves de longo prazo. Não promete proteger a própria sessão cuja chave efémera foi comprometida, nem descreve por si a recuperação de segurança futura.',
        },
        {
          text: 'Corrupting session keys permits knowing all future session keys.',
          correct: false,
          explanation:
            'Incorreta. PFS protege sessões antigas contra comprometimento posterior de chaves de longo prazo. Não promete proteger a própria sessão cuja chave efémera foi comprometida, nem descreve por si a recuperação de segurança futura.',
        },
        {
          text: 'Corrupting long-term keys reveals all past session keys.',
          correct: true,
          explanation:
            'Correta. PFS protege sessões antigas contra comprometimento posterior de chaves de longo prazo. Não promete proteger a própria sessão cuja chave efémera foi comprometida, nem descreve por si a recuperação de segurança futura.',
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
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'In the context of a challenge-response protocol.',
          correct: false,
          explanation:
            'Incorreta. A chave B refere-se à proteção contra replay: um MAC válido pode ser repetido pelo atacante. A solução concreta é autenticar um contador, nonce ou identificador de sessão e rejeitar duplicados, não apenas pedir ao emissor que não retransmita.',
        },
        {
          text: 'Guaranteeing that each message is only transmitted once.',
          correct: true,
          explanation:
            'Correta. A chave B refere-se à proteção contra replay: um MAC válido pode ser repetido pelo atacante. A solução concreta é autenticar um contador, nonce ou identificador de sessão e rejeitar duplicados, não apenas pedir ao emissor que não retransmita.',
        },
        {
          text: 'Without additional concerns: a MAC allows precisely to protect sequences of messages.',
          correct: false,
          explanation:
            'Incorreta. A chave B refere-se à proteção contra replay: um MAC válido pode ser repetido pelo atacante. A solução concreta é autenticar um contador, nonce ou identificador de sessão e rejeitar duplicados, não apenas pedir ao emissor que não retransmita.',
        },
        {
          text: 'With confirmation in both directions.',
          correct: false,
          explanation:
            'Incorreta. A chave B refere-se à proteção contra replay: um MAC válido pode ser repetido pelo atacante. A solução concreta é autenticar um contador, nonce ou identificador de sessão e rejeitar duplicados, não apenas pedir ao emissor que não retransmita.',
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
      'Assinar o plaintext liga a assinatura ao conteúdo legível que se pretende atribuir ao signatário. Assinar apenas ciphertext atribui os bytes cifrados, sem por si provar qual a mensagem. A chave A é a construção mínima pretendida; assinar ambos também inclui uma assinatura do plaintext e não é incompatível com esse objetivo.',
    reasoning:
      'Assinar o plaintext liga a assinatura ao conteúdo legível que se pretende atribuir ao signatário. Assinar apenas ciphertext atribui os bytes cifrados, sem por si provar qual a mensagem. A chave A é a construção mínima pretendida; assinar ambos também inclui uma assinatura do plaintext e não é incompatível com esse objetivo.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'self',
      checklist: [
        'Assinar o plaintext liga a assinatura ao conteúdo legível que se pretende atribuir ao signatário. Assinar apenas ciphertext atribui os bytes cifrados, sem por si provar qual a mensagem. A chave A é a construção mínima pretendida; assinar ambos também inclui uma assinatura do plaintext e não é incompatível com esse objetivo.',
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
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Key, Nonce and Tag.',
          correct: false,
          explanation:
            'Incorreta. A API considerada recebe chave, nonce e mensagem. Numa cifra autenticada, a tag é produzida na cifragem e verificada na decifragem; associated data pode ser outro parâmetro de uma API AEAD.',
        },
        {
          text: 'Key, Nonce and Message.',
          correct: true,
          explanation:
            'Correta. A API considerada recebe chave, nonce e mensagem. Numa cifra autenticada, a tag é produzida na cifragem e verificada na decifragem; associated data pode ser outro parâmetro de uma API AEAD.',
        },
        {
          text: 'Key, Tag and Message.',
          correct: false,
          explanation:
            'Incorreta. A API considerada recebe chave, nonce e mensagem. Numa cifra autenticada, a tag é produzida na cifragem e verificada na decifragem; associated data pode ser outro parâmetro de uma API AEAD.',
        },
        {
          text: 'Sender’s key, Receiver’s Key and Message.',
          correct: false,
          explanation:
            'Incorreta. A API considerada recebe chave, nonce e mensagem. Numa cifra autenticada, a tag é produzida na cifragem e verificada na decifragem; associated data pode ser outro parâmetro de uma API AEAD.',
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
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypt-And-MAC.',
          correct: false,
          explanation:
            'Incorreta. Encrypt-Then-MAC autentica o ciphertext e o contexto necessário, incluindo nonce/IV, antes de tentar decifrar. Usa chaves separadas e primitivas adequadas; não significa que qualquer composição informal seja segura.',
        },
        {
          text: 'MAC-Then-Encrypt.',
          correct: false,
          explanation:
            'Incorreta. Encrypt-Then-MAC autentica o ciphertext e o contexto necessário, incluindo nonce/IV, antes de tentar decifrar. Usa chaves separadas e primitivas adequadas; não significa que qualquer composição informal seja segura.',
        },
        {
          text: 'None of the others.',
          correct: false,
          explanation:
            'Incorreta. Encrypt-Then-MAC autentica o ciphertext e o contexto necessário, incluindo nonce/IV, antes de tentar decifrar. Usa chaves separadas e primitivas adequadas; não significa que qualquer composição informal seja segura.',
        },
        {
          text: 'Encrypt-Then-MAC.',
          correct: true,
          explanation:
            'Correta. Encrypt-Then-MAC autentica o ciphertext e o contexto necessário, incluindo nonce/IV, antes de tentar decifrar. Usa chaves separadas e primitivas adequadas; não significa que qualquer composição informal seja segura.',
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
            'Incorreta. A chave C descreve uma fonte de entropia que inicializa e realimenta um CSPRNG. A aplicação usa a saída criptográfica do gerador, em vez de consumir diretamente leituras brutas de uma fonte física. O primeiro passo precisa de entropia, não pode ser apenas outro algoritmo determinista sem segredo.',
        },
        {
          text: 'Dedicated hardware to generate entropy that is directly used by applications.',
          correct: false,
          explanation:
            'Incorreta. A chave C descreve uma fonte de entropia que inicializa e realimenta um CSPRNG. A aplicação usa a saída criptográfica do gerador, em vez de consumir diretamente leituras brutas de uma fonte física. O primeiro passo precisa de entropia, não pode ser apenas outro algoritmo determinista sem segredo.',
        },
        {
          text: 'A random number generation algorithm that feeds a pseudo-random one.',
          correct: true,
          explanation:
            'Correta. A chave C descreve uma fonte de entropia que inicializa e realimenta um CSPRNG. A aplicação usa a saída criptográfica do gerador, em vez de consumir diretamente leituras brutas de uma fonte física. O primeiro passo precisa de entropia, não pode ser apenas outro algoritmo determinista sem segredo.',
        },
        {
          text: 'None of the other options.',
          correct: false,
          explanation:
            'Incorreta. A chave C descreve uma fonte de entropia que inicializa e realimenta um CSPRNG. A aplicação usa a saída criptográfica do gerador, em vez de consumir diretamente leituras brutas de uma fonte física. O primeiro passo precisa de entropia, não pode ser apenas outro algoritmo determinista sem segredo.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt2-2023-02-03-q1-7',
    title: 'Proteção em trânsito e repouso (1.7)',
    source: 'Teste 2, recurso, 03/02/2023',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which is a correct assignment between protection requirements and applications?\n\n| Requirement | Application |\n| --- | --- |\n| (1) in transit, synchronous communications | (A) disk encryption |\n| (2) in transit, asynchronous communications | (B) https |\n| (3) at rest | (C) email |',
    solution: '**A.** 1-B; 2-C; 3-A.',
    reasoning:
      'HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1-B; 2-C; 3-A.',
          correct: true,
          explanation:
            'Correta. HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
        },
        {
          text: '1-A; 2-B; 3-C.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
        },
        {
          text: '1-B; 2-A; 1-C.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
        },
        {
          text: '1-C; 2-B; 3-A.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege a comunicação síncrona entre pares; email é comunicação assíncrona; cifragem de disco protege dados em repouso. Não implica que todo o email já tenha cifragem ponta a ponta.',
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
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Only to store long-term keys, but the KDC does not know the session keys.',
          correct: false,
          explanation:
            'Incorreta. No modelo simétrico do curso, o KDC partilha segredos de longo prazo com agentes e distribui chaves de sessão. Tem de ser confiável porque conhece os segredos que permitem aceder às comunicações.',
        },
        {
          text: 'Because it knows all the keys and could violate the security of the communications.',
          correct: true,
          explanation:
            'Correta. No modelo simétrico do curso, o KDC partilha segredos de longo prazo com agentes e distribui chaves de sessão. Tem de ser confiável porque conhece os segredos que permitem aceder às comunicações.',
        },
        {
          text: 'Only to store session keys, which are made available when necessary.',
          correct: false,
          explanation:
            'Incorreta. No modelo simétrico do curso, o KDC partilha segredos de longo prazo com agentes e distribui chaves de sessão. Tem de ser confiável porque conhece os segredos que permitem aceder às comunicações.',
        },
        {
          text: 'The KDC does not need to be trusted.',
          correct: false,
          explanation:
            'Incorreta. No modelo simétrico do curso, o KDC partilha segredos de longo prazo com agentes e distribui chaves de sessão. Tem de ser confiável porque conhece os segredos que permitem aceder às comunicações.',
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
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A secure construction of a symmetric cipher based on a block cipher.',
          correct: true,
          explanation:
            'Correta. CTR gera um fluxo cifrando valores de contador e combina-o com a mensagem por XOR. Dá confidencialidade sob as hipóteses adequadas e sem reutilizar blocos de contador com a mesma chave. Não autentica a mensagem.',
        },
        {
          text: 'An insecure construction of a MAC based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta. CTR gera um fluxo cifrando valores de contador e combina-o com a mensagem por XOR. Dá confidencialidade sob as hipóteses adequadas e sem reutilizar blocos de contador com a mesma chave. Não autentica a mensagem.',
        },
        {
          text: 'An insecure construction of a symmetric cipher based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta. CTR gera um fluxo cifrando valores de contador e combina-o com a mensagem por XOR. Dá confidencialidade sob as hipóteses adequadas e sem reutilizar blocos de contador com a mesma chave. Não autentica a mensagem.',
        },
        {
          text: 'A secure construction of a MAC based on a block cipher.',
          correct: false,
          explanation:
            'Incorreta. CTR gera um fluxo cifrando valores de contador e combina-o com a mensagem por XOR. Dá confidencialidade sob as hipóteses adequadas e sem reutilizar blocos de contador com a mesma chave. Não autentica a mensagem.',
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
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It reveals patterns in the message.',
          correct: true,
          explanation:
            'Correta. Blocos iguais sob a mesma chave produzem blocos cifrados iguais. A fuga permanece mesmo com um block cipher seguro e uma chave grande.',
        },
        {
          text: 'Is not insecure and is used in practice.',
          correct: false,
          explanation:
            'Incorreta. Blocos iguais sob a mesma chave produzem blocos cifrados iguais. A fuga permanece mesmo com um block cipher seguro e uma chave grande.',
        },
        {
          text: 'Uses a key that is too small.',
          correct: false,
          explanation:
            'Incorreta. Blocos iguais sob a mesma chave produzem blocos cifrados iguais. A fuga permanece mesmo com um block cipher seguro e uma chave grande.',
        },
        {
          text: 'Uses an insecure block cipher.',
          correct: false,
          explanation:
            'Incorreta. Blocos iguais sob a mesma chave produzem blocos cifrados iguais. A fuga permanece mesmo com um block cipher seguro e uma chave grande.',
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
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A has to know and validate a priori B’s certificate.',
          correct: false,
          explanation:
            'Incorreta. B precisa de uma chave pública autenticada de A antes de aceitar a assinatura. Pode validar o certificado recebido junto da mensagem; a priori significa antes de confiar, não necessariamente antes do envio. As duas partes não precisam da mesma CA.',
        },
        {
          text: 'B has to know and validate a priori A’s certificate.',
          correct: true,
          explanation:
            'Correta. B precisa de uma chave pública autenticada de A antes de aceitar a assinatura. Pode validar o certificado recebido junto da mensagem; a priori significa antes de confiar, não necessariamente antes do envio. As duas partes não precisam da mesma CA.',
        },
        {
          text: 'A and B need to have certificates issued by the same Certification Authority.',
          correct: false,
          explanation:
            'Incorreta. B precisa de uma chave pública autenticada de A antes de aceitar a assinatura. Pode validar o certificado recebido junto da mensagem; a priori significa antes de confiar, não necessariamente antes do envio. As duas partes não precisam da mesma CA.',
        },
        {
          text: 'A and B have to exchange and validate certificates a priori.',
          correct: false,
          explanation:
            'Incorreta. B precisa de uma chave pública autenticada de A antes de aceitar a assinatura. Pode validar o certificado recebido junto da mensagem; a priori significa antes de confiar, não necessariamente antes do envio. As duas partes não precisam da mesma CA.',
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
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Yes.',
          correct: true,
          explanation:
            'Correta. Com DNS controlado e uma CA atacante confiada pelo Firefox, um certificado para o nome do banco pode passar a validação. HTTPS cifra até ao servidor atacante. Assume-se que o certificado satisfaz o hostname e as restantes verificações.',
        },
        {
          text: 'It depends. If a device in the communication route between Bob’s computer and the malicious server knows the correct site’s IP address, it will override the cache poisoning routing and redirect Bob to the correct site.',
          correct: false,
          explanation:
            'Incorreta. Com DNS controlado e uma CA atacante confiada pelo Firefox, um certificado para o nome do banco pode passar a validação. HTTPS cifra até ao servidor atacante. Assume-se que o certificado satisfaz o hostname e as restantes verificações.',
        },
        {
          text: 'No, Firefox will prevent Bob to access the target insecure site because the CA authenticating it was added to Firefox’s trusted certificates and does not belong to the operative system’s certificate repository.',
          correct: false,
          explanation:
            'Incorreta. Com DNS controlado e uma CA atacante confiada pelo Firefox, um certificado para o nome do banco pode passar a validação. HTTPS cifra até ao servidor atacante. Assume-se que o certificado satisfaz o hostname e as restantes verificações.',
        },
        {
          text: 'No, if Bob uses the HTTPS protocol Firefox will warn him that the target site can be malicious.',
          correct: false,
          explanation:
            'Incorreta. Com DNS controlado e uma CA atacante confiada pelo Firefox, um certificado para o nome do banco pode passar a validação. HTTPS cifra até ao servidor atacante. Assume-se que o certificado satisfaz o hostname e as restantes verificações.',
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
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A certification authority to account for the falsification of certificates in a given context.',
          correct: false,
          explanation:
            'Incorreta. Um cliente que fixa o certificado ou chave esperada pode rejeitar outro certificado, mesmo que seja emitido por uma CA normalmente confiada. Pinning não transforma o serviço numa CA e exige uma política de rotação adequada.',
        },
        {
          text: 'A software or service provider to account for the falsification of certificates in a given context.',
          correct: true,
          explanation:
            'Correta. Um cliente que fixa o certificado ou chave esperada pode rejeitar outro certificado, mesmo que seja emitido por uma CA normalmente confiada. Pinning não transforma o serviço numa CA e exige uma política de rotação adequada.',
        },
        {
          text: 'A certification authority to detect certificates that must be excluded from CRLs.',
          correct: false,
          explanation:
            'Incorreta. Um cliente que fixa o certificado ou chave esperada pode rejeitar outro certificado, mesmo que seja emitido por uma CA normalmente confiada. Pinning não transforma o serviço numa CA e exige uma política de rotação adequada.',
        },
        {
          text: 'A software or service provider to function as a certification authority.',
          correct: false,
          explanation:
            'Incorreta. Um cliente que fixa o certificado ou chave esperada pode rejeitar outro certificado, mesmo que seja emitido por uma CA normalmente confiada. Pinning não transforma o serviço numa CA e exige uma política de rotação adequada.',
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
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Allow it to be sent over insecure channels.',
          correct: false,
          explanation:
            'Incorreta. A assinatura permite detetar alterações e verificar o emissor usando a chave confiada da CA. Por isso o certificado pode circular num canal não autenticado sem perder a possibilidade de validação. A assinatura não oculta o conteúdo.',
        },
        {
          text: 'All the other options.',
          correct: true,
          explanation:
            'Correta. A assinatura permite detetar alterações e verificar o emissor usando a chave confiada da CA. Por isso o certificado pode circular num canal não autenticado sem perder a possibilidade de validação. A assinatura não oculta o conteúdo.',
        },
        {
          text: 'Guarantee that it was not modified.',
          correct: false,
          explanation:
            'Incorreta. A assinatura permite detetar alterações e verificar o emissor usando a chave confiada da CA. Por isso o certificado pode circular num canal não autenticado sem perder a possibilidade de validação. A assinatura não oculta o conteúdo.',
        },
        {
          text: 'Attest who issued it.',
          correct: false,
          explanation:
            'Incorreta. A assinatura permite detetar alterações e verificar o emissor usando a chave confiada da CA. Por isso o certificado pode circular num canal não autenticado sem perder a possibilidade de validação. A assinatura não oculta o conteúdo.',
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
    reasoning:
      'C é o caminho completo até à trust anchor. Porém A pode descrever a cadeia transmitida pelo servidor, que normalmente omite a raiz já confiada. A chave C pressupõe uma cadeia completa, não apenas a lista enviada no handshake. D confunde uma cadeia com todo o repositório de raízes.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    answer: {
      kind: 'self',
      checklist: [
        'C é o caminho completo até à trust anchor. Porém A pode descrever a cadeia transmitida pelo servidor, que normalmente omite a raiz já confiada. A chave C pressupõe uma cadeia completa, não apenas a lista enviada no handshake. D confunde uma cadeia com todo o repositório de raízes.',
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
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Attacker is a Man-in-the-Middle in the communications between client and server.',
          correct: false,
          explanation:
            'Incorreta. Invalidar tokens causa perda da sessão, não roubo do segredo. Interceção e XSS podem revelar tokens; induzir uma sessão com token conhecido é session fixation, que permite usurpação sem ler um token novo da vítima.',
        },
        {
          text: 'Attacker uses SQL Injection on the server side to invalidate all tokens in use.',
          correct: true,
          explanation:
            'Correta. Invalidar tokens causa perda da sessão, não roubo do segredo. Interceção e XSS podem revelar tokens; induzir uma sessão com token conhecido é session fixation, que permite usurpação sem ler um token novo da vítima.',
        },
        {
          text: 'Attacker convinces the user to login with his token.',
          correct: false,
          explanation:
            'Incorreta. Invalidar tokens causa perda da sessão, não roubo do segredo. Interceção e XSS podem revelar tokens; induzir uma sessão com token conhecido é session fixation, que permite usurpação sem ler um token novo da vítima.',
        },
        {
          text: 'Attacker uses Cross-Site Scripting to read hidden tokens in forms in the client side.',
          correct: false,
          explanation:
            'Incorreta. Invalidar tokens causa perda da sessão, não roubo do segredo. Interceção e XSS podem revelar tokens; induzir uma sessão com token conhecido é session fixation, que permite usurpação sem ler um token novo da vítima.',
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
            'Incorreta. Duas palavras-passe continuam a ser o mesmo tipo de fator: algo que se sabe. Um dispositivo com segredo próprio ou uma smartcard pode acrescentar posse. SMS tem fraquezas, mas é classificado como posse neste modelo.',
        },
        {
          text: 'Challenge-response with the same application in another device.',
          correct: false,
          explanation:
            'Incorreta. Duas palavras-passe continuam a ser o mesmo tipo de fator: algo que se sabe. Um dispositivo com segredo próprio ou uma smartcard pode acrescentar posse. SMS tem fraquezas, mas é classificado como posse neste modelo.',
        },
        {
          text: 'User is requested a second and stronger password.',
          correct: true,
          explanation:
            'Correta. Duas palavras-passe continuam a ser o mesmo tipo de fator: algo que se sabe. Um dispositivo com segredo próprio ou uma smartcard pode acrescentar posse. SMS tem fraquezas, mas é classificado como posse neste modelo.',
        },
        {
          text: 'Application sends a unique code and with a short validity by SMS.',
          correct: false,
          explanation:
            'Incorreta. Duas palavras-passe continuam a ser o mesmo tipo de fator: algo que se sabe. Um dispositivo com segredo próprio ou uma smartcard pode acrescentar posse. SMS tem fraquezas, mas é classificado como posse neste modelo.',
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
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Collecting samples.',
          correct: false,
          explanation:
            'Incorreta. O percurso básico recolhe uma amostra, extrai características e compara-as com um template. Deteção de duplicados pode existir num sistema de inscrição, mas não é etapa obrigatória da autenticação biométrica.',
        },
        {
          text: 'Extracting templates.',
          correct: false,
          explanation:
            'Incorreta. O percurso básico recolhe uma amostra, extrai características e compara-as com um template. Deteção de duplicados pode existir num sistema de inscrição, mas não é etapa obrigatória da autenticação biométrica.',
        },
        {
          text: 'Detecting duplicated samples/templates.',
          correct: true,
          explanation:
            'Correta. O percurso básico recolhe uma amostra, extrai características e compara-as com um template. Deteção de duplicados pode existir num sistema de inscrição, mas não é etapa obrigatória da autenticação biométrica.',
        },
        {
          text: 'Matching samples with templates.',
          correct: false,
          explanation:
            'Incorreta. O percurso básico recolhe uma amostra, extrai características e compara-as com um template. Deteção de duplicados pode existir num sistema de inscrição, mas não é etapa obrigatória da autenticação biométrica.',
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
            'Correta. Uma palavra-passe é conhecimento secreto; smartcard prova posse; biometria mede uma característica intrínseca. Um número de cliente identifica, mas normalmente não autentica.',
        },
        {
          text: '1=mensagem SMS; 2=cellphone; 3=biometry.',
          correct: false,
          explanation:
            'Incorreta. Uma palavra-passe é conhecimento secreto; smartcard prova posse; biometria mede uma característica intrínseca. Um número de cliente identifica, mas normalmente não autentica.',
        },
        {
          text: '1=cellphone number; 2=biometry; 3=administrator.',
          correct: false,
          explanation:
            'Incorreta. Uma palavra-passe é conhecimento secreto; smartcard prova posse; biometria mede uma característica intrínseca. Um número de cliente identifica, mas normalmente não autentica.',
        },
        {
          text: '1=client number; 2=password; 3=user profile.',
          correct: false,
          explanation:
            'Incorreta. Uma palavra-passe é conhecimento secreto; smartcard prova posse; biometria mede uma característica intrínseca. Um número de cliente identifica, mas normalmente não autentica.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IRDP spoofing allows announcing a fake router.',
          correct: false,
          explanation:
            'Incorreta. DNS associa nomes a endereços IP; ARP associa IP a MAC na rede local. Envenenar ARP pode fazer tráfego destinado a um IP ser enviado ao MAC do atacante. DNS não traduz IP em MAC.',
        },
        {
          text: 'MAC spoofing allows usurping the MAC address of another machine.',
          correct: false,
          explanation:
            'Incorreta. DNS associa nomes a endereços IP; ARP associa IP a MAC na rede local. Envenenar ARP pode fazer tráfego destinado a um IP ser enviado ao MAC do atacante. DNS não traduz IP em MAC.',
        },
        {
          text: 'ARP spoofing allows usurping the IP of another machine.',
          correct: false,
          explanation:
            'Incorreta. DNS associa nomes a endereços IP; ARP associa IP a MAC na rede local. Envenenar ARP pode fazer tráfego destinado a um IP ser enviado ao MAC do atacante. DNS não traduz IP em MAC.',
        },
        {
          text: 'DNS spoofing allows controlling the translation of IPs into MAC addresses.',
          correct: true,
          explanation:
            'Correta. DNS associa nomes a endereços IP; ARP associa IP a MAC na rede local. Envenenar ARP pode fazer tráfego destinado a um IP ser enviado ao MAC do atacante. DNS não traduz IP em MAC.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Configuring a proxy for a specific application.',
          correct: false,
          explanation:
            'Incorreta. Encapsular tráfego bloqueado num protocolo permitido pode ultrapassar uma política que só reconheça a camada exterior. A eficácia depende da inspeção e das regras da firewall.',
        },
        {
          text: 'Using a NAT spoofing attack.',
          correct: false,
          explanation:
            'Incorreta. Encapsular tráfego bloqueado num protocolo permitido pode ultrapassar uma política que só reconheça a camada exterior. A eficácia depende da inspeção e das regras da firewall.',
        },
        {
          text: 'Tunneling packets of a protocol inside another protocol.',
          correct: true,
          explanation:
            'Correta. Encapsular tráfego bloqueado num protocolo permitido pode ultrapassar uma política que só reconheça a camada exterior. A eficácia depende da inspeção e das regras da firewall.',
        },
        {
          text: 'Using NAT to avoid the distinction among internal IPs.',
          correct: false,
          explanation:
            'Incorreta. Encapsular tráfego bloqueado num protocolo permitido pode ultrapassar uma política que só reconheça a camada exterior. A eficácia depende da inspeção e das regras da firewall.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'At the network layer, e.g. IPSec.',
          correct: false,
          explanation:
            'Incorreta. PKI é uma infraestrutura de autenticação de chaves, não proteção física do meio. IPsec protege ao nível de IP; TLS é a camada de canal seguro usada sobre o transporte no modelo apresentado.',
        },
        {
          text: 'At the transport layer, e.g. TLS.',
          correct: false,
          explanation:
            'Incorreta. PKI é uma infraestrutura de autenticação de chaves, não proteção física do meio. IPsec protege ao nível de IP; TLS é a camada de canal seguro usada sobre o transporte no modelo apresentado.',
        },
        {
          text: 'At the application layer, e.g., WhatsApp.',
          correct: false,
          explanation:
            'Incorreta. PKI é uma infraestrutura de autenticação de chaves, não proteção física do meio. IPsec protege ao nível de IP; TLS é a camada de canal seguro usada sobre o transporte no modelo apresentado.',
        },
        {
          text: 'At the physical layer, e.g. PKI.',
          correct: true,
          explanation:
            'Correta. PKI é uma infraestrutura de autenticação de chaves, não proteção física do meio. IPsec protege ao nível de IP; TLS é a camada de canal seguro usada sobre o transporte no modelo apresentado.',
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
    reasoning:
      'A prova tem uma dupla negação e a chave C procura a afirmação falsa: uma firewall de rede não precisa de usar proxies específicos. Filtra tráfego por regras; um proxy termina e interpreta um protocolo. Produtos modernos podem combinar funções, mas não tornam C uma definição geral.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'self',
      checklist: [
        'A prova tem uma dupla negação e a chave C procura a afirmação falsa: uma firewall de rede não precisa de usar proxies específicos. Filtra tráfego por regras; um proxy termina e interpreta um protocolo. Produtos modernos podem combinar funções, mas não tornam C uma definição geral.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A DHCP server can force a client to renew its statically-defined IP.',
          correct: false,
          explanation:
            'Incorreta. Um servidor DHCP não autorizado pode anunciar um gateway controlado pelo atacante. Esgotar endereços DHCP é outro ataque, feito por um cliente; um IP configurado estaticamente não é automaticamente substituído por uma oferta DHCP.',
        },
        {
          text: 'A DHCP server can advertise a fake router to a client.',
          correct: true,
          explanation:
            'Correta. Um servidor DHCP não autorizado pode anunciar um gateway controlado pelo atacante. Esgotar endereços DHCP é outro ataque, feito por um cliente; um IP configurado estaticamente não é automaticamente substituído por uma oferta DHCP.',
        },
        {
          text: 'A DHCP server never returns acknowledgements to client requests.',
          correct: false,
          explanation:
            'Incorreta. Um servidor DHCP não autorizado pode anunciar um gateway controlado pelo atacante. Esgotar endereços DHCP é outro ataque, feito por um cliente; um IP configurado estaticamente não é automaticamente substituído por uma oferta DHCP.',
        },
        {
          text: 'A client can perform Denial of Service of a DHCP server.',
          correct: false,
          explanation:
            'Incorreta. Um servidor DHCP não autorizado pode anunciar um gateway controlado pelo atacante. Esgotar endereços DHCP é outro ataque, feito por um cliente; um IP configurado estaticamente não é automaticamente substituído por uma oferta DHCP.',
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
    reasoning:
      'A chave C usa wiretapping no sentido amplo de acesso ao meio: um atacante ativo pode observar, injetar, alterar ou interromper tráfego. Escuta passiva, num sentido mais restrito do termo, só observa e não altera pacotes. A distinção ativo/passivo é necessária para interpretar as alternativas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'self',
      checklist: [
        'A chave C usa wiretapping no sentido amplo de acesso ao meio: um atacante ativo pode observar, injetar, alterar ou interromper tráfego. Escuta passiva, num sentido mais restrito do termo, só observa e não altera pacotes. A distinção ativo/passivo é necessária para interpretar as alternativas.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Detecting communication traffic with the command and control system.',
          correct: false,
          explanation:
            'Incorreta. Monitorizar C2, honeypots e malware no host produz evidência de uma botnet. Substituir C2 para desativar bots é uma ação de intervenção, não por si uma técnica de deteção.',
        },
        {
          text: 'Exposing vulnerable machines to be compromised and monitored.',
          correct: false,
          explanation:
            'Incorreta. Monitorizar C2, honeypots e malware no host produz evidência de uma botnet. Substituir C2 para desativar bots é uma ação de intervenção, não por si uma técnica de deteção.',
        },
        {
          text: 'Creating a new command and control system that allows deactivating the bots.',
          correct: true,
          explanation:
            'Correta. Monitorizar C2, honeypots e malware no host produz evidência de uma botnet. Substituir C2 para desativar bots é uma ação de intervenção, não por si uma técnica de deteção.',
        },
        {
          text: 'Detecting malware in a compromised machine.',
          correct: false,
          explanation:
            'Incorreta. Monitorizar C2, honeypots e malware no host produz evidência de uma botnet. Substituir C2 para desativar bots é uma ação de intervenção, não por si uma técnica de deteção.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pages on the darkweb that auction malware.',
          correct: false,
          explanation:
            'Incorreta. Malvertising usa a distribuição de anúncios para entregar conteúdo malicioso ou redirecionar vítimas para exploração. Não é apenas publicidade falsa nem publicidade feita pelo próprio malware.',
        },
        {
          text: 'Malware that advertises itself.',
          correct: false,
          explanation:
            'Incorreta. Malvertising usa a distribuição de anúncios para entregar conteúdo malicioso ou redirecionar vítimas para exploração. Não é apenas publicidade falsa nem publicidade feita pelo próprio malware.',
        },
        {
          text: 'Ads with wrong information.',
          correct: false,
          explanation:
            'Incorreta. Malvertising usa a distribuição de anúncios para entregar conteúdo malicioso ou redirecionar vítimas para exploração. Não é apenas publicidade falsa nem publicidade feita pelo próprio malware.',
        },
        {
          text: 'Using ads systems to explore vulnerabilities in browsers.',
          correct: true,
          explanation:
            'Correta. Malvertising usa a distribuição de anúncios para entregar conteúdo malicioso ou redirecionar vítimas para exploração. Não é apenas publicidade falsa nem publicidade feita pelo próprio malware.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A host-based detection system does not use system resources while executing.',
          correct: false,
          explanation:
            'Incorreta. Um sensor na rede pode observar tráfego de muitas máquinas sem instalar um agente em cada uma. Um agente usa recursos do host; um sensor sem chaves não lê automaticamente o payload cifrado.',
        },
        {
          text: 'A network-based detection system permits protecting more systems.',
          correct: true,
          explanation:
            'Correta. Um sensor na rede pode observar tráfego de muitas máquinas sem instalar um agente em cada uma. Um agente usa recursos do host; um sensor sem chaves não lê automaticamente o payload cifrado.',
        },
        {
          text: 'A network-based detection system permits inspecting the contents of encrypted packets.',
          correct: false,
          explanation:
            'Incorreta. Um sensor na rede pode observar tráfego de muitas máquinas sem instalar um agente em cada uma. Um agente usa recursos do host; um sensor sem chaves não lê automaticamente o payload cifrado.',
        },
        {
          text: 'A host-based detection system is simpler to deploy in a large organization.',
          correct: false,
          explanation:
            'Incorreta. Um sensor na rede pode observar tráfego de muitas máquinas sem instalar um agente em cada uma. Um agente usa recursos do host; um sensor sem chaves não lê automaticamente o payload cifrado.',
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
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'When an attacker connects to the server using HTTP and to the client using HTTPS.',
          correct: false,
          explanation:
            'Incorreta. O atacante mantém HTTPS com o servidor, mas impede a atualização da ligação do cliente de HTTP para HTTPS. O browser da vítima não estabelece um canal TLS com o banco. HSTS já conhecido pelo cliente impede esse downgrade.',
        },
        {
          text: 'When an attacker connects to the server using HTTPS and to the client using HTTP.',
          correct: true,
          explanation:
            'Correta. O atacante mantém HTTPS com o servidor, mas impede a atualização da ligação do cliente de HTTP para HTTPS. O browser da vítima não estabelece um canal TLS com o banco. HSTS já conhecido pelo cliente impede esse downgrade.',
        },
        {
          text: 'When an attacker connects to the server and the client using HTTPS.',
          correct: false,
          explanation:
            'Incorreta. O atacante mantém HTTPS com o servidor, mas impede a atualização da ligação do cliente de HTTP para HTTPS. O browser da vítima não estabelece um canal TLS com o banco. HSTS já conhecido pelo cliente impede esse downgrade.',
        },
        {
          text: 'When an attacker is able to remove the TLS/SSL headers from HTTPS packets.',
          correct: false,
          explanation:
            'Incorreta. O atacante mantém HTTPS com o servidor, mas impede a atualização da ligação do cliente de HTTP para HTTPS. O browser da vítima não estabelece um canal TLS com o banco. HSTS já conhecido pelo cliente impede esse downgrade.',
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
    reasoning:
      'A chave fornecida assinala A, mas comprometer só a CA permite emitir certificados fraudulentos, não recupera chaves de sessões anteriores. D é o risco correto: um atacante ativo pode personificar o servidor se o cliente aceitar a CA e o certificado fraudulento. PFS protege o passado mesmo perante compromisso posterior de chaves de autenticação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    answer: {
      kind: 'self',
      checklist: [
        'A chave fornecida assinala A, mas comprometer só a CA permite emitir certificados fraudulentos, não recupera chaves de sessões anteriores. D é o risco correto: um atacante ativo pode personificar o servidor se o cliente aceitar a CA e o certificado fraudulento. PFS protege o passado mesmo perante compromisso posterior de chaves de autenticação.',
      ],
    },
  },
];
