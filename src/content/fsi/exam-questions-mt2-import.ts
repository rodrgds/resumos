import type { ExamQuestion } from '../../lib/exam-question';

export const mt2Imported: ExamQuestion[] = [
  {
    id: 'fsi-mt2-2025-q1',
    title: 'MAC sem mensagem',
    source: 'Teste 2, 2024/25, Q1',
    topic: 'criptografia-simetrica',
    prompt:
      'Suppose Alice and Bob share a key k. Alice wants to send a message m securely to Bob, such that Bob can verify its integrity. Alice uses a Message Authentication Code algorithm MAC to calculate h = MAC(k,m) and sends h to Bob.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'This is correct, albeit vulnerable to message tampering',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
        },
        {
          text: 'This is not correct. Bob is unable to retrieve the original message, given h',
          correct: true,
          explanation:
            'Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
        },
        {
          text: 'This is correct and resistant to tampering',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
        },
        {
          text: 'This is not correct. Any adversary can observe h and retrieve the original message m',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
        },
      ],
    },
    solution:
      'This is not correct. Bob is unable to retrieve the original message, given h',
    reasoning:
      'Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q2',
    title: 'Alterar bits em CTR',
    source: 'Teste 2, 2024/25, Q2',
    topic: 'modos-protocolos',
    prompt:
      'Consider the mode of encryption AES-CTR. Suppose that we alter 3 bits from the second block of the ciphertext. When decrypting, how many bits of the original message are affected by this change? Consider a block size of length 16 bits.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '19 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação.',
        },
        {
          text: '0 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação.',
        },
        {
          text: '16 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação.',
        },
        {
          text: '3 bits',
          correct: true,
          explanation:
            'CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação.',
        },
      ],
    },
    solution: '3 bits',
    reasoning:
      'CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação. O exemplo usa blocos de 16 bits por simplificação; AES real usa blocos de 128 bits, sem alterar este efeito do CTR.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q3',
    title: 'One-time pad em bits',
    source: 'Teste 2, 2024/25, Q3',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider the one-time pad encrypton of message 10011100 with key 11110000. Which of the following is the associated ciphertext?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '01101100',
          correct: true,
          explanation: 'O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
        },
        {
          text: '11111100',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
        },
        {
          text: '10010000',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
        },
        {
          text: '10010011',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
        },
      ],
    },
    solution: '01101100',
    reasoning: 'O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q4',
    title: 'Ordem de cifra e MAC',
    source: 'Teste 2, 2024/25, Q4',
    topic: 'modos-protocolos',
    prompt:
      'Consider a pair of keys (k1,k2), encryption scheme E and MAC scheme M. The following authenticated encryption scheme works as follows: 1. t = M(k1,m) 2. c = E(k2,m||t) 3. Output c Where m||t denotes concatenation. What type of Authenticated Encryption is this?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'MAC-and-Encrypt',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
        },
        {
          text: 'MAC-then-Encrypt',
          correct: true,
          explanation:
            'Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
        },
        {
          text: 'Encrypt-and-MAC',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
        },
        {
          text: 'Encrypt-then-MAC',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
        },
      ],
    },
    solution: 'MAC-then-Encrypt',
    reasoning:
      'Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q5',
    title: 'One-time pad sobre letras',
    source: 'Teste 2, 2024/25, Q5',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider an encryption scheme similar to the Caesar’s cipher, that rotates letters over the alphabet, but instead of having a single rotation applied on the whole message, we define different rotation values for every character in the message. As such, the key is a list of randomly generated rotations (numbers) that is as big as the transmitted text, and can be used to encrypt and decrypt (by doing the inverse rotation). This key must be pre-shared between the parties. Which of the following is true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The scheme can be broken by brute forcing all possible keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
        },
        {
          text: 'The messages encrypted with the proposed scheme cannot be decrypted',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
        },
        {
          text: 'The scheme can be broken using frequency analysis',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
        },
        {
          text: 'The scheme is perfectly secure',
          correct: true,
          explanation:
            'Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
        },
      ],
    },
    solution: 'The scheme is perfectly secure',
    reasoning:
      'Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q6',
    title: 'Padrões na substituição',
    source: 'Teste 2, 2024/25, Q6',
    topic: 'criptografia-simetrica',
    prompt:
      'Why are monoalphabetic substitution ciphers not considered to ensure confidentiality by modern cryptographic standards?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the encryption is replacing letters by other letters, allowing for part of the original message to be readable',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
        },
        {
          text: 'Because the key space is too small, and a modern computer can brute force the key used for encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
        },
        {
          text: 'Because adversaries can tamper with the underlying message by changing the ciphertext',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
        },
        {
          text: 'Because the resulting ciphertexts reveal patterns of the encrypted messages',
          correct: true,
          explanation:
            'A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
        },
      ],
    },
    solution:
      'Because the resulting ciphertexts reveal patterns of the encrypted messages',
    reasoning:
      'A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q7',
    title: 'Cifra por blocos isolada',
    source: 'Teste 2, 2024/25, Q7',
    topic: 'criptografia-simetrica',
    prompt:
      'A block cipher is an encryption scheme that takes keys and messages of size B and produces ciphertexts of size B. Why is this not used directly to ensure confidentiality of messages in real-world systems?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because assuming a pre-shared key is often too strong of an assumption for real-world applications',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
        },
        {
          text: 'Because they lack authentication mechanisms',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
        },
        {
          text: 'Because blocks of size B tend to be too small, allowing for brute-force attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
        },
        {
          text: 'Because block ciphers are deterministic, and thus insecure by themselves',
          correct: true,
          explanation:
            'Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
        },
      ],
    },
    solution:
      'Because block ciphers are deterministic, and thus insecure by themselves',
    reasoning:
      'Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q8',
    title: 'Garantias da cifra autenticada',
    source: 'Teste 2, 2024/25, Q8',
    topic: 'criptografia-simetrica',
    prompt:
      'Which of the following guarantees is not ensured by symmetric authenticated encryption?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Non-repudiation',
          correct: true,
          explanation:
            'Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
        },
        {
          text: 'Integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
        },
        {
          text: 'Correctness',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
        },
        {
          text: 'Confidentiality',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
        },
      ],
    },
    solution: 'Non-repudiation',
    reasoning:
      'Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q9',
    title: 'Colisão de hash',
    source: 'Teste 2, 2024/25, Q9',
    topic: 'criptografia-simetrica',
    prompt: 'Consider hash function H. What is a hash function collision?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'If m1 ̸= m2, and H(m1) produces an output with a similar prefix to that of H(m2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
        },
        {
          text: 'If m1 ̸= m2, and H(m1) produces the same output as H(m2)',
          correct: true,
          explanation:
            'Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
        },
        {
          text: 'It happens when two hash functions travel in opposite directions in a one-track road',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
        },
        {
          text: 'If m1 = m2, and H(m1) produces the same output as H(m2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
        },
      ],
    },
    solution: 'If m1 ̸= m2, and H(m1) produces the same output as H(m2)',
    reasoning:
      'Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q10',
    title: 'RSA sem padding',
    source: 'Teste 2, 2024/25, Q10',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider plain RSA encryption: public key (e, n) and private key (d, n), encrypting m is c = m^e mod n and decrypting is m = c^d mod n. Which of the following sentences is true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'This scheme does not ensure confidentiality because it is deterministic',
          correct: true,
          explanation:
            'RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
        },
        {
          text: 'This scheme does not ensure confidentiality because, when given a ciphertext, an adversary can recover the message',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
        },
        {
          text: 'This scheme is secure against quantum computers',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
        },
        {
          text: 'This scheme is secure if integer factorization is a computationally hard problem',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
        },
      ],
    },
    solution:
      'This scheme does not ensure confidentiality because it is deterministic',
    reasoning:
      'RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
    explanation: '/cadeiras/fsi/criptografia/#rsa-de-brinquedo',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q11',
    title: 'Revogação de certificados',
    source: 'Teste 2, 2024/25, Q11',
    topic: 'criptografia-assimetrica',
    prompt: 'Why are Certificate Revocation Lists (CRL) important for a PKI?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To concretely establish the context/application for which a given certificate must be used',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
        },
        {
          text: 'Because digital signature schemes may become compromised, and CRLs must be updated to the latest algorithms',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
        },
        {
          text: 'Because entities in a system can become compromised, and thus a certificate must become invalid at any time in which such an attack is reported',
          correct: true,
          explanation:
            'Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
        },
        {
          text: 'To ensure that certificates always have a fixed expiration date',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
        },
      ],
    },
    solution:
      'Because entities in a system can become compromised, and thus a certificate must become invalid at any time in which such an attack is reported',
    reasoning:
      'Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q12',
    title: 'Assinaturas e não repúdio',
    source: 'Teste 2, 2024/25, Q12',
    topic: 'criptografia-assimetrica',
    prompt:
      'What security guarantee is ensured by digital signatures, but not by message authentication codes?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uniqueness',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
        },
        {
          text: 'Non-repudiation',
          correct: true,
          explanation:
            'Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
        },
        {
          text: 'Anonimity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
        },
        {
          text: 'Integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
        },
      ],
    },
    solution: 'Non-repudiation',
    reasoning:
      'Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q13',
    title: 'Autenticidade de chaves públicas',
    source: 'Teste 2, 2024/25, Q13',
    topic: 'criptografia-assimetrica',
    prompt: 'What must be ensured to withstand attacks of man-in-the-middle?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Employ digital signatures to ensure integrity of messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
        },
        {
          text: 'Ensure authenticity of public keys',
          correct: true,
          explanation:
            'Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
        },
        {
          text: 'Rely on sequence number to ensure messages are not delivered in an out-of-order fashion',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
        },
        {
          text: 'Ensure that strong encryption schemes are used',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
        },
      ],
    },
    solution: 'Ensure authenticity of public keys',
    reasoning:
      'Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q14',
    title: 'Objetivo do acordo de chaves',
    source: 'Teste 2, 2024/25, Q14',
    topic: 'modos-protocolos',
    prompt: 'What is the purpose of Key Agreement protocols?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Have two participants confirm a secret k is correct',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
        },
        {
          text: 'Establish ciphersuites to be used in a secure channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
        },
        {
          text: 'Have two participants agree on a shared secret',
          correct: true,
          explanation:
            'Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
        },
        {
          text: 'Establish the basis for a PKI',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
        },
      ],
    },
    solution: 'Have two participants agree on a shared secret',
    reasoning:
      'Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#diffie-hellman-em-números-pequenos',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q15',
    title: 'Pressuposto da PKI',
    source: 'Teste 2, 2024/25, Q15',
    topic: 'criptografia-assimetrica',
    prompt:
      'The fundamental assumption for symmetric encryption is that symmetric keys are securely pre-shared. The assumption for public-key encryption is that public keys are authentic. What is the main assumption for Public-Key Infrastructures?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All information in any given certificate must be correct',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
        },
        {
          text: 'All participants communicate via TLS-secure channels',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
        },
        {
          text: 'No adversary can manipulate the communication channel between Alice and Bob',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
        },
        {
          text: 'Secret keys for Root Certificate Authorities must not be compromised',
          correct: true,
          explanation:
            'A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
        },
      ],
    },
    solution:
      'Secret keys for Root Certificate Authorities must not be compromised',
    reasoning:
      'A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q16',
    title: 'Cifrar e assinar para Bob',
    source: 'Teste 2, 2024/25, Q16',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider the following scenario. Alice’s key pair is (pkA,skA) and Bob’s key pair is (pkB,skB). As such, Alice has its secret key skA and both public keys, and Bob has its secret key skB and both public keys. Alice wants to send message m to Bob; how is it encrypted and signed?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypt: skB; sign: pkA',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
        },
        {
          text: 'Encrypt: pkB; sign: skA',
          correct: true,
          explanation:
            'Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
        },
        {
          text: 'Encrypt: skA; sign: pkB',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
        },
        {
          text: 'Encrypt: pkA; sign: skB',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
        },
      ],
    },
    solution: 'Encrypt: pkB; sign: skA',
    reasoning:
      'Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q17',
    title: 'Validar um certificado',
    source: 'Teste 2, 2024/25, Q17',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of the following is not used to check the validity of a certificate?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Secret Key',
          correct: true,
          explanation:
            'A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
        },
        {
          text: 'Validity date',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
        },
        {
          text: 'Certificate Revocation Lists',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
        },
        {
          text: 'Key Usage',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
        },
      ],
    },
    solution: 'Secret Key',
    reasoning:
      'A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q18',
    title: 'Autenticação SSH e TLS',
    source: 'Teste 2, 2024/25, Q18',
    topic: 'tls-redes',
    prompt: 'How does the SSH authentication differs from that of TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The mechanisms for authentication are the same',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
        },
        {
          text: 'SSH only allows for password-based authentication, while TLS relies on public-key certificates',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
        },
        {
          text: 'TLS authentication is done using passwords, while SSH authentication only relies on public-key certificates',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
        },
        {
          text: 'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
          correct: true,
          explanation:
            'No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
        },
      ],
    },
    solution:
      'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
    reasoning:
      'No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q19',
    title: 'Papel do handshake TLS',
    source: 'Teste 2, 2024/25, Q19',
    topic: 'tls-redes',
    prompt: 'What is the role played by the Handshake protocol, within TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Divulge the identity of the participants in the channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
        },
        {
          text: 'Regularly notify channel liveness',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
        },
        {
          text: 'Establish cryptographic material and parameters for the communication',
          correct: true,
          explanation:
            'O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
        },
        {
          text: 'Encrypt/decrypt messages exchanged in the channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
        },
      ],
    },
    solution:
      'Establish cryptographic material and parameters for the communication',
    reasoning:
      'O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q20',
    title: 'Autenticação assimétrica em HTTPS',
    source: 'Teste 2, 2024/25, Q20',
    topic: 'tls-redes',
    prompt:
      'Why is it that, in the majority of HTTPS cases, TLS has asymmetric authentication?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because servers validate users certificates, but not the other way around',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
        },
        {
          text: 'Because the established channel is only encrypted in one direction: server to client',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
        },
        {
          text: 'Because the established channel is only encrypted in one direction: client to server',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
        },
        {
          text: 'Because users validate server certificates, but not the other way around',
          correct: true,
          explanation:
            'No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
        },
      ],
    },
    solution:
      'Because users validate server certificates, but not the other way around',
    reasoning:
      'No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q21',
    title: 'Camadas de protocolos',
    source: 'Teste 2, 2024/25, Q21',
    topic: 'tls-redes',
    prompt:
      'Consider the OSI protocol stack. Order the following protocols in ascending order, from the physical layer to the applicational layer. 1. TCP 2. TLS 3. IPSec 4. HTTPS',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '(3); (4); (2); (1)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
        },
        {
          text: '(3); (1); (2); (4)',
          correct: true,
          explanation:
            'IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
        },
        {
          text: '(1); (3); (2); (4)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
        },
        {
          text: '(4); (1); (2); (3)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
        },
      ],
    },
    solution: '(3); (1); (2); (4)',
    reasoning:
      'IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q22',
    title: 'TLS, PKI e chaves de sessão',
    source: 'Teste 2, 2024/25, Q22',
    topic: 'tls-redes',
    prompt:
      'What is the relation between TLS, PKIs, and public-key and symmetric cryptography?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Alice and Bob use TLS channels to exchange symmetric keys, which are then used to encrypt public keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
        },
        {
          text: 'PKIs use TLS channels to communicate certificates, which carry symmetric keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
        },
        {
          text: 'Digital signatures are used to authenticate symmetric keys, which are then used to authenticate users in a TLS protocol',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
        },
        {
          text: 'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
          correct: true,
          explanation:
            'A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
        },
      ],
    },
    solution:
      'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
    reasoning:
      'A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q23',
    title: 'IPSec e cabeçalhos IP',
    source: 'Teste 2, 2024/25, Q23',
    topic: 'tls-redes',
    prompt: 'Why is IPSec resilient to IP spoofing, contrary to TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because IPSec uses stronger encryption mechanisms than TLS',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
        },
        {
          text: 'IPSec exists at the Network layer, and thus can be used to validate contents of the IP',
          correct: true,
          explanation:
            'IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
        },
        {
          text: 'IPSec is used in firewalls, which validate origin and destination of packets',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
        },
        {
          text: 'Due to the algorithm agreement protocol used in IPSec',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
        },
      ],
    },
    solution:
      'IPSec exists at the Network layer, and thus can be used to validate contents of the IP',
    reasoning:
      'IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q24',
    title: 'Contexto de um proxy',
    source: 'Teste 2, 2024/25, Q24',
    topic: 'tls-redes',
    prompt:
      'What is a benefit of using an application proxy, instead of a stateful packet filter?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Application proxy can maintain a wide array of ports and addresses for machine services, and allow/block messages according to this mapping',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
        },
        {
          text: 'Application proxy can maintain state of previous messages, and infer attacks considering previous messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
        },
        {
          text: 'Application proxy has application context, and can apply fine-grained mechanisms',
          correct: true,
          explanation:
            'Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
        },
        {
          text: 'Application proxy can filter data sent from/to TCP/UDP services',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
        },
      ],
    },
    solution:
      'Application proxy has application context, and can apply fine-grained mechanisms',
    reasoning:
      'Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q25',
    title: 'Zombie server',
    source: 'Teste 2, 2024/25, Q25',
    topic: 'tls-redes',
    prompt: 'What is a Zombie server?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A machine that has been severely hampered by denial-of-service attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
        },
        {
          text: 'A server that is unable to respond to requests',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
        },
        {
          text: 'An infected machine in a network, that can be used by an adversary to perform attacks',
          correct: true,
          explanation:
            'Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
        },
        {
          text: 'A machine that has been re-configured to use incorrect cryptographic algorithms',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
        },
      ],
    },
    solution:
      'An infected machine in a network, that can be used by an adversary to perform attacks',
    reasoning:
      'Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q26',
    title: 'Nonce e frescura',
    source: 'Teste 2, 2024/25, Q26',
    topic: 'seguranca-web',
    prompt:
      'What roles does a nonce usually play in the challenge-response technique for authentication?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The public modulus that is used to compute RSA, allowing for digital signatures',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
        },
        {
          text: 'To uniquely identify a participant, preventing man-in-the-middle attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
        },
        {
          text: 'To increase the key space of a cryptographic scheme, hampering brute force attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
        },
        {
          text: 'To ensure freshness of a given message, excluding repetition attacks',
          correct: true,
          explanation:
            'Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
        },
      ],
    },
    solution:
      'To ensure freshness of a given message, excluding repetition attacks',
    reasoning:
      'Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticar-uma-entidade-agora',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q27',
    title: 'Limites de IP spoofing',
    source: 'Teste 2, 2024/25, Q27',
    topic: 'tls-redes',
    prompt:
      'Which of the following is not a benefit of IP spoofing in denial-of-service attacks?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IP spoofing allows the redirection of responses to important parties',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Falsificar a origem pode ocultar o atacante e redirecionar respostas. Não implica produzir mensagens estruturalmente malformadas.',
        },
        {
          text: 'IP spoofing facilitates reconnaissance of services in a given machine',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Falsificar a origem pode ocultar o atacante e redirecionar respostas. Não implica produzir mensagens estruturalmente malformadas.',
        },
        {
          text: 'IP spoofing allows for malformed messages, which provoke errors in the protocol',
          correct: true,
          explanation:
            'Falsificar a origem pode ocultar o atacante e redirecionar respostas. Não implica produzir mensagens estruturalmente malformadas.',
        },
        {
          text: 'IP spoofing makes attacks harder to trace',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Falsificar a origem pode ocultar o atacante e redirecionar respostas. Não implica produzir mensagens estruturalmente malformadas.',
        },
      ],
    },
    solution:
      'IP spoofing allows for malformed messages, which provoke errors in the protocol',
    reasoning:
      'Falsificar a origem pode ocultar o atacante e redirecionar respostas. Não implica produzir mensagens estruturalmente malformadas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q28',
    title: 'Sobreposição entre IDS e firewall',
    source: 'Teste 2, 2024/25, Q28',
    topic: 'tls-redes',
    prompt:
      'Which of the following cases is an example of overlap between an IDS and a firewall?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Host-based IDS and application proxy firewalls both have context of application logic to identify malicious behavior',
          correct: true,
          explanation:
            'Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
        },
        {
          text: 'Network-based IDS and application proxy firewalls both have context of application logic to identify malicious behavior',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
        },
        {
          text: 'Signature-based IDS systems react to failed login attempts, which can also be done by a packet filter firewall',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
        },
        {
          text: 'Host-based IDS systems monitor network UDP services, which is also done by stateful packet filter firewalls',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
        },
      ],
    },
    solution:
      'Host-based IDS and application proxy firewalls both have context of application logic to identify malicious behavior',
    reasoning:
      'Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q1',
    title: 'Enviar mensagem, MAC e chave',
    source: 'Teste 2, recurso, 2024/25, Q1',
    topic: 'criptografia-simetrica',
    prompt:
      'Alice wants to send a private message m to Bob, such that Bob can also check its integrity. Alice generates a fresh key k, and uses a Message Authentication Code algorithm MAC to calculate h = MAC(k,m). It then sends (m,h,k) to Bob.\n\nA. Bob can recover the message, but it is vulnerable to message tampering\nB. Bob can recover the message, but the message is not private\nC. Bob can recover the message, and can check for tampering\nD. Bob is unable to recover the original message',
    answer: {
      kind: 'self',
      checklist: [
        'Enviar a chave permite a qualquer observador fabricar outro par mensagem/MAC. A mensagem também está em claro: A e B descrevem ambas falhas reais, embora A destaque a perda de integridade.',
      ],
    },
    solution:
      'Enviar a chave permite a qualquer observador fabricar outro par mensagem/MAC. A mensagem também está em claro: A e B descrevem ambas falhas reais, embora A destaque a perda de integridade.',
    reasoning:
      'Enviar a chave permite a qualquer observador fabricar outro par mensagem/MAC. A mensagem também está em claro: A e B descrevem ambas falhas reais, embora A destaque a perda de integridade.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q2',
    title: 'Prefixo comum em CBC',
    source: 'Teste 2, recurso, 2024/25, Q2',
    topic: 'modos-protocolos',
    prompt:
      'Consider the mode of encryption AES-CBC. Suppose messages m1 and m2 were encrypted with the same IV. The resulting ciphertexts are equal until the third block. What can you conclude?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All blocks of m1,m2 are different from the third block onwards',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e IV, blocos cifrados iguais até à terceira posição implicam mensagens iguais nessas posições. Nada obriga todos os blocos posteriores a diferirem.',
        },
        {
          text: 'Nothing can be definitively concluded',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e IV, blocos cifrados iguais até à terceira posição implicam mensagens iguais nessas posições. Nada obriga todos os blocos posteriores a diferirem.',
        },
        {
          text: 'm1 ̸= m2 until the third block',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e IV, blocos cifrados iguais até à terceira posição implicam mensagens iguais nessas posições. Nada obriga todos os blocos posteriores a diferirem.',
        },
        {
          text: 'm1 = m2 until the third block',
          correct: true,
          explanation:
            'Com a mesma chave e IV, blocos cifrados iguais até à terceira posição implicam mensagens iguais nessas posições. Nada obriga todos os blocos posteriores a diferirem.',
        },
      ],
    },
    solution: 'm1 = m2 until the third block',
    reasoning:
      'Com a mesma chave e IV, blocos cifrados iguais até à terceira posição implicam mensagens iguais nessas posições. Nada obriga todos os blocos posteriores a diferirem.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q3',
    title: 'Reutilização de one-time pad',
    source: 'Teste 2, recurso, 2024/25, Q3',
    topic: 'modos-protocolos',
    prompt:
      'Suppose you receive two ciphertexts c1,c2 that correspond to the one-time pad encryptions of m1,m2 respectively, but using the same key. What can you conclude from knowing that c1 ⊕ c2 = 11111111 (the one-time pad computation over the ciphertexts produces a bitstring of all 1s)?\n\nA. All bits of m1 are different from m2\nB. m1 is 11111111 and m0 is 00000000\nC. m1 = m2 = 11111111\nD. m1 ̸= m2',
    answer: {
      kind: 'self',
      checklist: [
        'Como c1 XOR c2 = m1 XOR m2, um resultado só com uns implica que os bits diferem em todas as posições. A opção que diz apenas m1 diferente de m2 também é verdadeira, mas menos precisa.',
      ],
    },
    solution:
      'Como c1 XOR c2 = m1 XOR m2, um resultado só com uns implica que os bits diferem em todas as posições. A opção que diz apenas m1 diferente de m2 também é verdadeira, mas menos precisa.',
    reasoning:
      'Como c1 XOR c2 = m1 XOR m2, um resultado só com uns implica que os bits diferem em todas as posições. A opção que diz apenas m1 diferente de m2 também é verdadeira, mas menos precisa.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q4',
    title: 'Encrypt-then-MAC',
    source: 'Teste 2, recurso, 2024/25, Q4',
    topic: 'modos-protocolos',
    prompt:
      'Consider a pair of keys (k1,k2), encryption scheme E and MAC scheme M. The following authenticated encryption scheme works as follows: 1. c = E(k1,m) 2. t = M(k2,c) 3. Output (c,t) What type of Authenticated Encryption is this?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'MAC-and-Encrypt',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
        },
        {
          text: 'Encrypt-then-MAC',
          correct: true,
          explanation:
            'Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
        },
        {
          text: 'Encrypt-and-MAC',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
        },
        {
          text: 'MAC-then-Encrypt',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
        },
      ],
    },
    solution: 'Encrypt-then-MAC',
    reasoning:
      'Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q5',
    title: 'Frequências e one-time pad',
    source: 'Teste 2, recurso, 2024/25, Q5',
    topic: 'criptografia-simetrica',
    prompt:
      'Why can we use frequency analysis on monoalphabetic ciphers, but the same strategy cannot be used against the one-time pad?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because monoalphabetic ciphers have small keys, allowing for brute-force attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
        },
        {
          text: 'Because the one-time pad is a form of symmetric encryption, while monoalphabetic ciphers are a form of public-key encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
        },
        {
          text: 'Because frequency analysis works on letters, and the one-time pad encrypts binary',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
        },
        {
          text: 'Because monoalphabetic ciphers encrypt the same symbols with the same key',
          correct: true,
          explanation:
            'A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
        },
      ],
    },
    solution:
      'Because monoalphabetic ciphers encrypt the same symbols with the same key',
    reasoning:
      'A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q6',
    title: 'Bits de segurança',
    source: 'Teste 2, recurso, 2024/25, Q6',
    topic: 'criptografia-simetrica',
    prompt: 'What does it mean for a system to have 128-bits of security?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Attacks are unsuccessful without an attacker trying roughly 2^128 keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 128 bits de segurança descrevem o custo aproximado do melhor ataque: 2^128 operações. Não são 128 anos nem apenas o comprimento da chave.',
        },
        {
          text: 'A system is using keys of 128 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 128 bits de segurança descrevem o custo aproximado do melhor ataque: 2^128 operações. Não são 128 anos nem apenas o comprimento da chave.',
        },
        {
          text: 'Produced ciphertexts are considerably larger than 128 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 128 bits de segurança descrevem o custo aproximado do melhor ataque: 2^128 operações. Não são 128 anos nem apenas o comprimento da chave.',
        },
        {
          text: 'A successful attack against the system requires roughly 2^128 operations',
          correct: true,
          explanation:
            '128 bits de segurança descrevem o custo aproximado do melhor ataque: 2^128 operações. Não são 128 anos nem apenas o comprimento da chave.',
        },
      ],
    },
    solution:
      'A successful attack against the system requires roughly 2^128 operations',
    reasoning:
      '128 bits de segurança descrevem o custo aproximado do melhor ataque: 2^128 operações. Não são 128 anos nem apenas o comprimento da chave.',
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q7',
    title: 'Aleatoriedade e gerador',
    source: 'Teste 2, recurso, 2024/25, Q7',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider the following keys produced by different randomness generators. Which of these outputs contains the most randomness to be used as the basis of a cryptographic scheme? 1. "tYs90a" 2. "Banan4" 3. "YYYZZZ"',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 > 3 > 2',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma saída isolada não revela a distribuição do gerador. Um padrão aparente também pode resultar de um processo uniforme.',
        },
        {
          text: 'They all have the same amount of randomness',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma saída isolada não revela a distribuição do gerador. Um padrão aparente também pode resultar de um processo uniforme.',
        },
        {
          text: '1 > 2 > 3',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma saída isolada não revela a distribuição do gerador. Um padrão aparente também pode resultar de um processo uniforme.',
        },
        {
          text: 'Impossible to ascertain. Randomness is not a property of the output, but of the generator',
          correct: true,
          explanation:
            'Uma saída isolada não revela a distribuição do gerador. Um padrão aparente também pode resultar de um processo uniforme.',
        },
      ],
    },
    solution:
      'Impossible to ascertain. Randomness is not a property of the output, but of the generator',
    reasoning:
      'Uma saída isolada não revela a distribuição do gerador. Um padrão aparente também pode resultar de um processo uniforme.',
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q8',
    title: 'Princípio de Kerckhoffs',
    source: 'Teste 2, recurso, 2024/25, Q8',
    topic: 'criptografia-simetrica',
    prompt: 'What is stated by the Kerckhoff principle?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All information of a cryptosystem must be public knowledge, and thus all security guarantees must derive from the secrecy of the used key',
          correct: true,
          explanation:
            'A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
        },
        {
          text: 'All vulnerabilities on cryptographic system must be publicly reported',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
        },
        {
          text: 'Never develop your own cryptographic primitives or security protocols',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
        },
        {
          text: 'All cryptosystems must be evaluated by a comittee of experts before being deployed in the real-world',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
        },
      ],
    },
    solution:
      'All information of a cryptosystem must be public knowledge, and thus all security guarantees must derive from the secrecy of the used key',
    reasoning:
      'A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q9',
    title: 'Colisões inevitáveis',
    source: 'Teste 2, recurso, 2024/25, Q9',
    topic: 'criptografia-simetrica',
    prompt: 'Why are collisions in hash functions inevitable?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because hash functions take inputs of varying sizes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
        },
        {
          text: 'Because the size of the domain (input) is larger than the size of the function’s codomain (output)',
          correct: true,
          explanation:
            'Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
        },
        {
          text: 'Because hash functions must execute efficiently',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
        },
        {
          text: 'Because avoiding so is known to be a computationally hard problem',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
        },
      ],
    },
    solution:
      'Because the size of the domain (input) is larger than the size of the function’s codomain (output)',
    reasoning:
      'Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q10',
    title: 'Store now, decrypt later',
    source: 'Teste 2, recurso, 2024/25, Q10',
    topic: 'criptografia-assimetrica',
    prompt:
      'Store-now-decrypt-later attacks are a threat for all RSA-based communications in the current year. What are these attacks?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Store RSA-based communications to decrypt when quantum computers are available',
          correct: true,
          explanation:
            'O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
        },
        {
          text: 'Store RSA-based communications to attempt decryption in the next two years, via brute force attacks over the used modulus',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
        },
        {
          text: 'Store RSA-based communications to crossreference with other communications and decrypt',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
        },
        {
          text: 'Store RSA-based communications to train AI models for message decryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
        },
      ],
    },
    solution:
      'Store RSA-based communications to decrypt when quantum computers are available',
    reasoning:
      'O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q11',
    title: 'CRL e compromisso',
    source: 'Teste 2, recurso, 2024/25, Q11',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider a certificate authority C that has signed Bob’s certificate, which is being validated by Alice. Why is it important for Alice to have access to certificate revocation lists (CRL), to potentially reject certificates?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the context/application for which a given certificate must be used will be on the CRL',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. A CRL não define a data de validade ou a utilização.',
        },
        {
          text: 'Because if the certificate produced by C has expired, this information will be on the CRL',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. A CRL não define a data de validade ou a utilização.',
        },
        {
          text: 'Because if C has been compromised, this information will be on the CRL',
          correct: true,
          explanation:
            'A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. A CRL não define a data de validade ou a utilização.',
        },
        {
          text: 'Because the algorithm used by C might be outdated, this information will be on the CRL',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. A CRL não define a data de validade ou a utilização.',
        },
      ],
    },
    solution:
      'Because if C has been compromised, this information will be on the CRL',
    reasoning:
      'A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. A CRL não define a data de validade ou a utilização.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q12',
    title: 'Forjar RSA puro',
    source: 'Teste 2, recurso, 2024/25, Q12',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider plain RSA signatures: public key (e, n) and private key (d, n), signing m is s = m^d mod n and verifying is checking if m = s^e mod n. Which of the following constitutes a valid signature forgery (i.e. constructing a signature without knowing the private key)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '0 as the signature for message n',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
        },
        {
          text: '1 as the signature for message 1',
          correct: true,
          explanation:
            'Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
        },
        {
          text: 'e^m as the signature for message m',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
        },
        {
          text: 'm^e as the signature for message m',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
        },
      ],
    },
    solution: '1 as the signature for message 1',
    reasoning:
      'Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
    explanation: '/cadeiras/fsi/criptografia/#rsa-de-brinquedo',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q13',
    title: 'Identificar um intermediário',
    source: 'Teste 2, recurso, 2024/25, Q13',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider an adversary called Eve. Which of the following constitutes a man-in-themiddle attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Eve brute-forces all possible keys, such that it can break messages sent between Alice and Bob',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
        },
        {
          text: 'Eve impersonates Bob towards Alice and Alice towards Bob, and uses this to monitor their communication',
          correct: true,
          explanation:
            'Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
        },
        {
          text: 'Eve blocks all communications sent from Alice to Bob',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
        },
        {
          text: 'Eve monitors Bob and Alice’s communication, to extract patterns in the exchanged messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
        },
      ],
    },
    solution:
      'Eve impersonates Bob towards Alice and Alice towards Bob, and uses this to monitor their communication',
    reasoning:
      'Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q14',
    title: 'Valores de Diffie-Hellman',
    source: 'Teste 2, recurso, 2024/25, Q14',
    topic: 'modos-protocolos',
    prompt:
      'In the Diffie-Hellman key exchange, Alice and Bob generate (1) and share (2) to agree upon (3). What are (1), (2) and (3)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '(1) x, y; (2) g^(xy); (3) g^x, g^y',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
        },
        {
          text: '(1) g^x, g^y; (2) g^(xy); (3) x, y',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
        },
        {
          text: '(1) x, y; (2) g^x, g^y; (3) g^(xy)',
          correct: true,
          explanation:
            'Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
        },
        {
          text: '(1) g^x, g^y; (2) x, y; (3) g^(xy)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
        },
      ],
    },
    solution: '(1) x, y; (2) g^x, g^y; (3) g^(xy)',
    reasoning:
      'Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#diffie-hellman-em-números-pequenos',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q15',
    title: 'Pressupostos da validação',
    source: 'Teste 2, recurso, 2024/25, Q15',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of the following assumptions is not necessary for certificate validation?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Non-compromised secret keys for root certificate authorities',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
        },
        {
          text: 'Security of digital signature schemes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
        },
        {
          text: 'Acessible and trustworthy certificate revocation lists',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
        },
        {
          text: 'Confidentiality of encryption schemes',
          correct: true,
          explanation:
            'Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
        },
      ],
    },
    solution: 'Confidentiality of encryption schemes',
    reasoning:
      'Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q16',
    title: 'Paradigma híbrido e eficiência',
    source: 'Teste 2, recurso, 2024/25, Q16',
    topic: 'criptografia-assimetrica',
    prompt:
      'Key encapsulation entails encrypting a fresh symmetric key using public key encryption; and then using the fresh key to encrypt the message using symmetric encryption. Why is this technique useful, instead of simply using public-key encryption to encrypt a message?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because we are using the more efficient public-key encryption to protect the key, and then encrypting the message using the slower symmetric encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
        },
        {
          text: 'Because the message tends to be quite larger than a key, and symmetric encryption is much more efficient than public-key encryption',
          correct: true,
          explanation:
            'A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
        },
        {
          text: 'Because public-key encryption is more fragile than symmetric key encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
        },
        {
          text: 'Because using two keys improves security',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
        },
      ],
    },
    solution:
      'Because the message tends to be quite larger than a key, and symmetric encryption is much more efficient than public-key encryption',
    reasoning:
      'A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q17',
    title: 'Informação de revogação',
    source: 'Teste 2, recurso, 2024/25, Q17',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of the following information/mechanisms is relevant to checking the validity of a certificate?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Certificate Revocation Lists',
          correct: true,
          explanation:
            'As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
        },
        {
          text: 'Secret Keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
        },
        {
          text: 'Communication throughput',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
        },
        {
          text: 'Number of messages sent until the date of verification',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
        },
      ],
    },
    solution: 'Certificate Revocation Lists',
    reasoning:
      'As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q18',
    title: 'Limites de IPSec',
    source: 'Teste 2, recurso, 2024/25, Q18',
    topic: 'tls-redes',
    prompt: 'Which of the following is not a benefit of using IPSec?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IPSec prevents IP spoofing, and thus strengthens routing architecture',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
        },
        {
          text: 'IPSec provides strong security to traffic crossing the firewall perimeter',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
        },
        {
          text: 'IPSec is transparent to application developers, behaving at the network layer',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
        },
        {
          text: 'IPSec allows for fine-grained control at the application layer of the data exchanged',
          correct: true,
          explanation:
            'IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
        },
      ],
    },
    solution:
      'IPSec allows for fine-grained control at the application layer of the data exchanged',
    reasoning:
      'IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q19',
    title: 'Papel do TLS Record',
    source: 'Teste 2, recurso, 2024/25, Q19',
    topic: 'tls-redes',
    prompt: 'What is the role played by the Record protocol, within TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Divulge the identity of the participants in the channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
        },
        {
          text: 'Regularly notify channel liveness',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
        },
        {
          text: 'Encrypt/decrypt messages exchanged in the channel',
          correct: true,
          explanation:
            'Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
        },
        {
          text: 'Establish cryptographic material and parameters for the communication',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
        },
      ],
    },
    solution: 'Encrypt/decrypt messages exchanged in the channel',
    reasoning:
      'Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q20',
    title: 'Identidades em SSH',
    source: 'Teste 2, recurso, 2024/25, Q20',
    topic: 'tls-redes',
    prompt:
      'Why is it that, contrary to TLS, in SSH authentication is commonly done via a pre-established public key?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because users of an SSH service require a stronger mechanism for authentication than TLS users',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
        },
        {
          text: 'Because it is more efficient than performing the full handshake protocol',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
        },
        {
          text: 'Because SSH cannot rely on a PKI infrastructure',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
        },
        {
          text: 'Because users of an SSH service are often a well defined set of identities',
          correct: true,
          explanation:
            'Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
        },
      ],
    },
    solution:
      'Because users of an SSH service are often a well defined set of identities',
    reasoning:
      'Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q21',
    title: 'Separação entre camadas',
    source: 'Teste 2, recurso, 2024/25, Q21',
    topic: 'tls-redes',
    prompt:
      'Considering their relative position in the OSI protocol stack, which of the following sentences is true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'HTTPS is layered over TLS, which requires IPSec to ensure confidentiality and integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
        },
        {
          text: 'TLS is oblivious to the routing done in IP, and IPSec is oblivious to the application logic',
          correct: true,
          explanation:
            'TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
        },
        {
          text: 'Both TLS and IPSec must be explicitly used by end-user applications',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
        },
        {
          text: 'TLS will strengthen the routing IP architecture, while IPSec ensures fine-grained control of application security',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
        },
      ],
    },
    solution:
      'TLS is oblivious to the routing done in IP, and IPSec is oblivious to the application logic',
    reasoning:
      'TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q22',
    title: 'TLS e PKI',
    source: 'Teste 2, recurso, 2024/25, Q22',
    topic: 'tls-redes',
    prompt:
      'What is the relation between TLS, PKIs, and public-key and symmetric cryptography?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'TLS channels are used to exchange symmetric keys, which are then used to encrypt public keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Certificados autenticam chaves públicas usadas no handshake, que estabelece segredos simétricos. Não transportam chaves simétricas secretas.',
        },
        {
          text: 'PKIs use TLS channels to communicate certificates, which carry symmetric keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Certificados autenticam chaves públicas usadas no handshake, que estabelece segredos simétricos. Não transportam chaves simétricas secretas.',
        },
        {
          text: 'Digital signatures are used to authenticate symmetric keys, which are then used to authenticate users in a TLS protocol',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Certificados autenticam chaves públicas usadas no handshake, que estabelece segredos simétricos. Não transportam chaves simétricas secretas.',
        },
        {
          text: 'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
          correct: true,
          explanation:
            'Certificados autenticam chaves públicas usadas no handshake, que estabelece segredos simétricos. Não transportam chaves simétricas secretas.',
        },
      ],
    },
    solution:
      'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
    reasoning:
      'Certificados autenticam chaves públicas usadas no handshake, que estabelece segredos simétricos. Não transportam chaves simétricas secretas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q23',
    title: 'Modos de IPSec',
    source: 'Teste 2, recurso, 2024/25, Q23',
    topic: 'tls-redes',
    prompt:
      'IPSec can be implemented in transport or tunnel mode. What are the differences between the two?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Transport mode uses only authentication mechanisms, while tunnel mode uses both encryption and authentication',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Em transporte protege-se o payload mantendo o cabeçalho exterior. Em túnel protege-se o pacote original, incluindo o cabeçalho, dentro de outro pacote. O tratamento exato depende de AH ou ESP.',
        },
        {
          text: 'Transport mode only encrypts the payload data, while tunnel mode also encrypts part of the IP header',
          correct: true,
          explanation:
            'Em transporte protege-se o payload mantendo o cabeçalho exterior. Em túnel protege-se o pacote original, incluindo o cabeçalho, dentro de outro pacote. O tratamento exato depende de AH ou ESP.',
        },
        {
          text: 'Tunnel mode only encrypts the IP header, while transport mode encrypts the data payload',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Em transporte protege-se o payload mantendo o cabeçalho exterior. Em túnel protege-se o pacote original, incluindo o cabeçalho, dentro de outro pacote. O tratamento exato depende de AH ou ESP.',
        },
        {
          text: 'Transport mode is used for message communication, while tunnel mode is used for key agreement',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Em transporte protege-se o payload mantendo o cabeçalho exterior. Em túnel protege-se o pacote original, incluindo o cabeçalho, dentro de outro pacote. O tratamento exato depende de AH ou ESP.',
        },
      ],
    },
    solution:
      'Transport mode only encrypts the payload data, while tunnel mode also encrypts part of the IP header',
    reasoning:
      'Em transporte protege-se o payload mantendo o cabeçalho exterior. Em túnel protege-se o pacote original, incluindo o cabeçalho, dentro de outro pacote. O tratamento exato depende de AH ou ESP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q24',
    title: 'Firewall restritiva',
    source: 'Teste 2, recurso, 2024/25, Q24',
    topic: 'tls-redes',
    prompt: 'What does it mean for a firewall to be restrictive?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Specification of the firewall requires minute detail over the reasoning for specific messages to be blocked',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
        },
        {
          text: 'Specification of the firewall must be of the messages that are disallowed. Everything else is allowed',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
        },
        {
          text: 'Specification of the firewall must be of the messages that are allowed. Everything else is blocked',
          correct: true,
          explanation:
            'Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
        },
        {
          text: 'Specification of the firewall requires minute detail over the reasoning for specific messages to be allowed',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
        },
      ],
    },
    solution:
      'Specification of the firewall must be of the messages that are allowed. Everything else is blocked',
    reasoning:
      'Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q25',
    title: 'Vantagens de zombies',
    source: 'Teste 2, recurso, 2024/25, Q25',
    topic: 'tls-redes',
    prompt:
      'In the context of a denial-of-service attack, it is common to use Zombie Servers. Out of the following, which is not an advantage of relying on such machines?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Zombie servers allow an attacker to outsource the computation necessary to perform an attack to other machines',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
        },
        {
          text: 'Zombie servers allow the attacker to scale its attack, by using multiple machines',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
        },
        {
          text: 'Zombie servers allow an attacker to perform IP spoofing attacks',
          correct: true,
          explanation:
            'Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
        },
        {
          text: 'Zombie servers allow the attacker to hide the original source of the attack',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
        },
      ],
    },
    solution: 'Zombie servers allow an attacker to perform IP spoofing attacks',
    reasoning:
      'Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q26',
    title: 'Ataque de dicionário',
    source: 'Teste 2, recurso, 2024/25, Q26',
    topic: 'seguranca-web',
    prompt: 'What of the following constitutes a dictionary attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A dictionary of system specifications is used to map firewall and IDS criteria, and support possible attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
        },
        {
          text: 'A dictionary of vulnerabilities is used to assess the strength of a system, and used to produce an exploit',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
        },
        {
          text: 'A dictionary of possible keys is used to attempt to decrypt public signatures',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
        },
        {
          text: 'A dictionary of input/output pairs of hash functions is pre-computed, and used to match with hash values extracted from a compromised database',
          correct: true,
          explanation:
            'O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
        },
      ],
    },
    solution:
      'A dictionary of input/output pairs of hash functions is pre-computed, and used to match with hash values extracted from a compromised database',
    reasoning:
      'O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q27',
    title: 'Amplificação em DoS',
    source: 'Teste 2, recurso, 2024/25, Q27',
    topic: 'tls-redes',
    prompt: 'What is amplification in denial-of-service attacks?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Relying on broadcast protocols to take message m and send it to n participants',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
        },
        {
          text: 'Forcing authentication protocols to respond n times to messages m',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
        },
        {
          text: 'Having a size m message produce a response of size n >> m',
          correct: true,
          explanation:
            'Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
        },
        {
          text: 'Having a message m produced by a set of n machines, allowing victims to receive messages of size m · n',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
        },
      ],
    },
    solution: 'Having a size m message produce a response of size n >> m',
    reasoning:
      'Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q28',
    title: 'Base rate fallacy',
    source: 'Teste 2, recurso, 2024/25, Q28',
    topic: 'tls-redes',
    prompt:
      'Why is the base rate fallacy important to asses the efficacy of anomaly-detection based IDS systems?\n\nA. One expects the overwhelming majority of traffic to be benign, so the true positive rate for identifying attacks must be extremely high\nB. One expects the overwhelming majority of traffic to be benign, so the true negative rate for identifying attacks must be extremely high\nC. Anomaly-based IDS systems are used to monitor highly sensitive systems, so the rate for correctly identifying attacks must be extremely high\nD. One expects the overwhelming majority of traffic to be benign, so both true positive and true negative rates must be extremely high',
    answer: {
      kind: 'self',
      checklist: [
        'Identifica B como a condição ligada aos falsos positivos e distingue-a da resposta A assinalada na grelha.',
        'Explica por que a raridade dos ataques torna os falsos positivos relevantes.',
      ],
    },
    solution:
      'A grelha da prova assinala A, mas a taxa base exige controlar sobretudo os falsos positivos: como o tráfego benigno é muito mais frequente, uma pequena fração dele pode gerar mais alertas do que os ataques reais. Isso corresponde a B, uma taxa de verdadeiros negativos muito elevada. A taxa de verdadeiros positivos também importa, mas não resolve por si só este problema. Por exemplo, com 10 ataques em 10 000 eventos, detetar os 10 ataques e sinalizar 1% dos 9990 eventos benignos produz cerca de 100 falsos alertas.',
    reasoning:
      'A grelha da prova assinala A, mas a taxa base exige controlar sobretudo os falsos positivos: como o tráfego benigno é muito mais frequente, uma pequena fração dele pode gerar mais alertas do que os ataques reais. Isso corresponde a B, uma taxa de verdadeiros negativos muito elevada. A taxa de verdadeiros positivos também importa, mas não resolve por si só este problema. Por exemplo, com 10 ataques em 10 000 eventos, detetar os 10 ataques e sinalizar 1% dos 9990 eventos benignos produz cerca de 100 falsos alertas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-1',
    title: 'Substituição e frequências',
    source: 'Teste 2, 2023/24, Q1.1',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider a substitution cipher, which on encryption shifts different letters according to a generated key, and reverses this process upon decryption. What makes this scheme insecure, for modern cryptographic standards?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the ciphertext is not signed by the sender',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
        },
        {
          text: 'The size of the key space is too small. We can brute-force to find the correct key',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
        },
        {
          text: 'The ciphertext will reveal patterns in letters, which can be used to infer information',
          correct: true,
          explanation:
            'Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
        },
        {
          text: 'This scheme is impossible to decipher',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
        },
      ],
    },
    solution:
      'The ciphertext will reveal patterns in letters, which can be used to infer information',
    reasoning:
      'Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-2',
    title: 'IV em CBC',
    source: 'Teste 2, 2023/24, Q1.2',
    topic: 'modos-protocolos',
    prompt:
      'Consider CBC encryption, where c0 = E(k, p0 XOR IV) and ci = E(k, pi XOR c(i-1)). What happens if we encrypt the same message, twice?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'If we use different IV values, the resulting ciphertexts are different',
          correct: true,
          explanation:
            'Com a mesma chave e mensagem, um IV diferente altera os blocos cifrados. Reutilizar o mesmo IV torna a cifra determinística.',
        },
        {
          text: 'The resulting ciphertexts will always be different',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e mensagem, um IV diferente altera os blocos cifrados. Reutilizar o mesmo IV torna a cifra determinística.',
        },
        {
          text: 'The resulting ciphertexts will always be the same',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e mensagem, um IV diferente altera os blocos cifrados. Reutilizar o mesmo IV torna a cifra determinística.',
        },
        {
          text: 'If we use the same IV value, the resulting ciphertexts are different',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Com a mesma chave e mensagem, um IV diferente altera os blocos cifrados. Reutilizar o mesmo IV torna a cifra determinística.',
        },
      ],
    },
    solution:
      'If we use different IV values, the resulting ciphertexts are different',
    reasoning:
      'Com a mesma chave e mensagem, um IV diferente altera os blocos cifrados. Reutilizar o mesmo IV torna a cifra determinística.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-3',
    title: 'Princípio de Kerckhoffs',
    source: 'Teste 2, 2023/24, Q1.3',
    topic: 'criptografia-simetrica',
    prompt: 'What states the Kerkhoff principle?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cryptographic algorithms must be thoroughly analysed before being used',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
        },
        {
          text: 'All cryptographic algorithms must be only be designed by certified experts',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
        },
        {
          text: 'No cryptographic algorithm can be publicly revealed',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
        },
        {
          text: 'All cryptographic algorithms must be public. The only secret information is the key',
          correct: true,
          explanation:
            'A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
        },
      ],
    },
    solution:
      'All cryptographic algorithms must be public. The only secret information is the key',
    reasoning:
      'A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-4',
    title: 'Distribuição uniforme',
    source: 'Teste 2, 2023/24, Q1.4',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider a key generation algorithm that produces keys as bit-strings. What does it mean for it to follow a uniform distribution?\n\nA. The keys can be used in any cryptographic algorithm\nB. An adversary can never brute-force the keys produced by this algorithm\nC. The probability of every bit in the key to be 0 is 1/2\nD. No common patterns (e.g. 00000 or 11111) will occur in the generated keys',
    answer: {
      kind: 'self',
      checklist: [
        'Cada chave deve ter a mesma probabilidade. Bits equilibrados são uma consequência necessária, mas não suficiente: também é preciso excluir correlações entre bits.',
      ],
    },
    solution:
      'Cada chave deve ter a mesma probabilidade. Bits equilibrados são uma consequência necessária, mas não suficiente: também é preciso excluir correlações entre bits.',
    reasoning:
      'Cada chave deve ter a mesma probabilidade. Bits equilibrados são uma consequência necessária, mas não suficiente: também é preciso excluir correlações entre bits.',
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-5',
    title: 'Algoritmos de uma cifra',
    source: 'Teste 2, 2023/24, Q1.5',
    topic: 'criptografia-simetrica',
    prompt: 'An encryption scheme is characterized by which set of algorithms?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Key Generation, Signature, Verification',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
        },
        {
          text: 'Key Generation, Encryption, Validation',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
        },
        {
          text: 'Transmission, Encryption, Decryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
        },
        {
          text: 'Key Generation, Encryption, Decryption',
          correct: true,
          explanation:
            'Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
        },
      ],
    },
    solution: 'Key Generation, Encryption, Decryption',
    reasoning:
      'Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-6',
    title: 'Resistência a colisões',
    source: 'Teste 2, 2023/24, Q1.6',
    topic: 'criptografia-simetrica',
    prompt:
      'What does it mean for a hash function H to be collision resistant?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Regardless of input, H always produces the same values',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
        },
        {
          text: 'It is impossible for there to exist two values m1 != m2, for which H(m1) = H(m2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
        },
        {
          text: 'It is computationally unfeasible to find two values m1 != m2, for which H(m1) = H(m2)',
          correct: true,
          explanation:
            'Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
        },
        {
          text: 'H is resistant to man-in-the-middle attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
        },
      ],
    },
    solution:
      'It is computationally unfeasible to find two values m1 6= m2, for which H(m1) = H(m2)',
    reasoning:
      'Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-7',
    title: 'Hash com chave e confidencialidade',
    source: 'Teste 2, 2023/24, Q1.7',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider the following statements about a keyed hash function H(k,m), where k is the key and m is the message. Which one is not true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Keyed hash functions can be used to protect the confidentiality of data',
          correct: true,
          explanation:
            'Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
        },
        {
          text: 'Keyed hash functions can be used to protect the integrity of messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
        },
        {
          text: 'Keyed hash functions protect against forgeries, since to produce an output one requires the key k',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
        },
        {
          text: 'Keyed hash functions are used in combination with encryption schemes to produce authenticated encryption schemes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
        },
      ],
    },
    solution:
      'Keyed hash functions can be used to protect the confidentiality of data',
    reasoning:
      'Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-8',
    title: 'Efeito de avalanche',
    source: 'Teste 2, 2023/24, Q1.8',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider a cryptographic Hash function H, and two different messages m1,m2, such that m2 is the result of flipping a bit from m1. Out of the following statements, which of these must be true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'H(m1) > H(m2) if m1 > m2',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
        },
        {
          text: 'H(m1) ≈ H(m2), i.e. they are similar',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
        },
        {
          text: 'H(m1) and H(m2) have no correlation',
          correct: true,
          explanation:
            'Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
        },
        {
          text: 'H(m1) = H(m2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
        },
      ],
    },
    solution: 'H(m1) and H(m2) have no correlation',
    reasoning:
      'Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-9',
    title: 'Classificar primitivas',
    source: 'Teste 2, 2023/24, Q1.9',
    topic: 'criptografia-simetrica',
    prompt:
      'Match the protocols with their assumed paradigm. 1 :AES-CTR; 2 :RSA-OAEP; 3 :Diffie-Hellman; 4 :HMAC; A :Symmetric key cryptography; B :Public-key cryptography',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 − B| 2 − A| 3 − A| 4 − B',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
        },
        {
          text: '1 − B| 2 − B| 3 − B| 4 − A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
        },
        {
          text: '1 − A| 2 − B| 3 − B| 4 − A',
          correct: true,
          explanation:
            'AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
        },
        {
          text: '1 − A| 2 − A| 3 − B| 4 − A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
        },
      ],
    },
    solution: '1 − A| 2 − B| 3 − B| 4 − A',
    reasoning:
      'AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-10',
    title: 'Assinaturas e MAC',
    source: 'Teste 2, 2023/24, Q1.10',
    topic: 'criptografia-simetrica',
    prompt: 'What is the relation between digital signatures and MACs?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Digital signatures must be used in combination with MACs to ensure message integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
        },
        {
          text: 'Digital signatures are a more powerful method to ensure message integrity than MACs',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
        },
        {
          text: 'Both are methods to ensure message integrity, in different paradigms',
          correct: true,
          explanation:
            'Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
        },
        {
          text: 'Both allow for the encryption of messages, in different paradigms',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
        },
      ],
    },
    solution:
      'Both are methods to ensure message integrity, in different paradigms',
    reasoning:
      'Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-11',
    title: 'Decifrar uma mensagem híbrida',
    source: 'Teste 2, 2023/24, Q1.11',
    topic: 'criptografia-assimetrica',
    prompt:
      'The Hybrid paradigm is a system for public-key encryption, where the body of the message m is first encrypted using a fresh symmetric key c1 ← Enc(k,m). This ciphertext c1 is then sent, alongside an encryption of this key, using the public key of the receiver c2 ← Enc(pk,k). How can we perform the decryption of such a message?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'k ← Dec(pk,c2); m ← Dec(k,c1)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
        },
        {
          text: 'm ← Dec(sk,c1,c2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
        },
        {
          text: 'k ← Dec(sk,c2); m ← Dec(k,c1)',
          correct: true,
          explanation:
            'A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
        },
        {
          text: 'k ← Dec(sk,c1); m ← Dec(c1,c2)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
        },
      ],
    },
    solution: 'k ← Dec(sk,c2); m ← Dec(k,c1)',
    reasoning:
      'A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-12',
    title: 'RSA determinístico',
    source: 'Teste 2, 2023/24, Q1.12',
    topic: 'criptografia-simetrica',
    prompt:
      'RSA cannot be used directly for encryption, for many reasons. Which of these sentences is a correct reason for this?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the factorization of the RSA modulus is a simple problem by itself',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
        },
        {
          text: 'The RSA problem is computed over numbers, but many times messages are bit-strings',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
        },
        {
          text: 'RSA is not randomized, and thus the encryption of two equal messages will produce two equal ciphtertexts',
          correct: true,
          explanation:
            'RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
        },
        {
          text: 'Because there is no way to invert it, i.e. retrieve the original message',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
        },
      ],
    },
    solution:
      'RSA is not randomized, and thus the encryption of two equal messages will produce two equal ciphtertexts',
    reasoning:
      'RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
    explanation: '/cadeiras/fsi/criptografia/#rsa-de-brinquedo',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-13',
    title: 'Segredo Diffie-Hellman',
    source: 'Teste 2, 2023/24, Q1.13',
    topic: 'modos-protocolos',
    prompt:
      'Consider the Diffie-Hellman key exchange, where Alice and Bob generate x and y, respectively, and send X = g^x and Y = g^y over the network. How can this be used to correctly exchange a secret?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'g^x and g^y are the same value, and can be used as the secret',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
        },
        {
          text: 'Alice can compute g^(xy), and send this to Bob',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
        },
        {
          text: 'Alice can compute Y^g, Bob can compute X^g, which are both XY^g',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
        },
        {
          text: 'Alice can compute Y^x, Bob can compute X^y, which are both g^(xy)',
          correct: true,
          explanation:
            'Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
        },
      ],
    },
    solution:
      'Alice can compute Y^x, Bob can compute X^y, which are both g^(xy)',
    reasoning:
      'Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#diffie-hellman-em-números-pequenos',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q2-1',
    title: 'Nonce e repetição',
    source: 'Teste 2, 2023/24, Q2.1',
    topic: 'seguranca-web',
    prompt:
      'A common countermeasure against replay attacks is to use a nonce. Which of the following alternatives is not a valid mechanism to implement this?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Use the current hour of the day as nonce',
          correct: true,
          explanation:
            'A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos.',
        },
        {
          text: 'Use the current millisecond as nonce',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos.',
        },
        {
          text: 'Use a large random value as nonce',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos.',
        },
        {
          text: 'Start with 0 as nonce, and increase it every time a message is sent',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos.',
        },
      ],
    },
    solution: 'Use the current hour of the day as nonce',
    reasoning:
      'A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticar-uma-entidade-agora',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q2-2',
    title: 'Conteúdo de um certificado',
    source: 'Teste 2, 2023/24, Q2.2',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of these sentences most completely describes the information typically contained in a X.509 certificate?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Subject, Issuer, Public Key, Secret key and Validity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
        },
        {
          text: 'Subject, Issuer, Public Key and Validity',
          correct: true,
          explanation:
            'O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
        },
        {
          text: 'Subject, Issuer and Validity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
        },
        {
          text: 'Subject, Serial number, Firewall configuration and TLS version',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
        },
      ],
    },
    solution: 'Subject, Issuer, Public Key and Validity',
    reasoning:
      'O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q2-3',
    title: 'Função da PKI',
    source: 'Teste 2, 2023/24, Q2.3',
    topic: 'criptografia-assimetrica',
    prompt:
      'What is the benefit of Public-Key Infrastructures (PKIs) for public-key crypto?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'PKI establishes secure channels, which are then used to perform public-key encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
        },
        {
          text: 'PKI maintains peer-to-peer exchanged secret keys, which then can be used for encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
        },
        {
          text: 'PKI maintains the technological infrastructure used to transmit messages between participants',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
        },
        {
          text: 'PKI validates the authenticity of keys to be used in public-key cryptographic algorithms',
          correct: true,
          explanation:
            'A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
        },
      ],
    },
    solution:
      'PKI validates the authenticity of keys to be used in public-key cryptographic algorithms',
    reasoning:
      'A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q3-1',
    title: 'Handshake TLS',
    source: 'Teste 2, 2023/24, Q3.1',
    topic: 'tls-redes',
    prompt: 'What is the purpose of the TLS handshake protocol?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Authenticate the participants and exchange cryptographic material, to be later used in the communication',
          correct: true,
          explanation:
            'O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
        },
        {
          text: 'To send critical and management alert messages, and log the behavior of the communication channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
        },
        {
          text: 'To encapsulate payload messages using encryption and message authentication codes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
        },
        {
          text: 'To frequently ping the participants, and thus ensure liveness of the communication channel',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
        },
      ],
    },
    solution:
      'Authenticate the participants and exchange cryptographic material, to be later used in the communication',
    reasoning:
      'O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q3-2',
    title: 'AH e ESP',
    source: 'Teste 2, 2023/24, Q3.2',
    topic: 'tls-redes',
    prompt:
      'Communication via IPSec is protected according to two main protocols: Authentication Header (AH), and Encapsulated Security Payload (ESP). Which of the following sentences more accurately describes these?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'AH ensures integrity of payloads, while ESP ensures confidentiality and integrity',
          correct: true,
          explanation:
            'AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
        },
        {
          text: 'AH and ESP ensure similar levels of security, but authentication of participants is done differently',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
        },
        {
          text: 'ESP ensures integrity of payloads, while AH ensures confidentiality and integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
        },
        {
          text: 'AH ensures integrity of payloads, while ESP ensures confidentiality but not integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
        },
      ],
    },
    solution:
      'AH ensures integrity of payloads, while ESP ensures confidentiality and integrity',
    reasoning:
      'AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q3-3',
    title: 'TLS e aplicação',
    source: 'Teste 2, 2023/24, Q3.3',
    topic: 'tls-redes',
    prompt:
      'The following sentences describe a protocol for network security. Which of these is true for TLS, but not true for IPSec?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The protocol allows for fine-grained control of application security, while oblivious to security mechanisms at the network layer',
          correct: true,
          explanation:
            'TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
        },
        {
          text: 'The protocol ensures secure communication between two participants',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
        },
        {
          text: 'The protocol allows for a more robust routing architecture, while oblivious to applicationlevel behavior',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
        },
        {
          text: 'The protocol is resilient against replay attacks, and forgery of messages by attackers',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
        },
      ],
    },
    solution:
      'The protocol allows for fine-grained control of application security, while oblivious to security mechanisms at the network layer',
    reasoning:
      'TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q3-4',
    title: 'Limites do IPSec',
    source: 'Teste 2, 2023/24, Q3.4',
    topic: 'tls-redes',
    prompt: 'Which of the following is not a benefit of using IPSec?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IPSec prevents IP spoofing, and thus strengthens routing architecture',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego IP sem interpretar a lógica de aplicação. Regras finas sobre o conteúdo exigem mecanismos da aplicação.',
        },
        {
          text: 'IPSec allows for fine-grained control at the application layer of the data exchanged',
          correct: true,
          explanation:
            'IPSec protege tráfego IP sem interpretar a lógica de aplicação. Regras finas sobre o conteúdo exigem mecanismos da aplicação.',
        },
        {
          text: 'IPSec provides strong security to traffic crossing the firewall perimeter',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego IP sem interpretar a lógica de aplicação. Regras finas sobre o conteúdo exigem mecanismos da aplicação.',
        },
        {
          text: 'IPSec is transparent to application developers, behaving at the network layer',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege tráfego IP sem interpretar a lógica de aplicação. Regras finas sobre o conteúdo exigem mecanismos da aplicação.',
        },
      ],
    },
    solution:
      'IPSec allows for fine-grained control at the application layer of the data exchanged',
    reasoning:
      'IPSec protege tráfego IP sem interpretar a lógica de aplicação. Regras finas sobre o conteúdo exigem mecanismos da aplicação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q4-1',
    title: 'Vantagens de zombies',
    source: 'Teste 2, 2023/24, Q4.1',
    topic: 'tls-redes',
    prompt:
      'In the context of a denial-of-service attack, it is common to use Zombie Servers. Out of the following, which is not an advantage of relying on such machines?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Zombie servers allow the attacker to scale its attack, by using multiple machines',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem o trabalho, aumentam volume e ocultam o atacante. IP spoofing não depende de haver máquinas zombie.',
        },
        {
          text: 'Zombie servers allow an attacker to outsource the computation necessary to perform an attack, to other machines',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem o trabalho, aumentam volume e ocultam o atacante. IP spoofing não depende de haver máquinas zombie.',
        },
        {
          text: 'Zombie servers allow the attacker to hide the original source of the attack',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Zombies distribuem o trabalho, aumentam volume e ocultam o atacante. IP spoofing não depende de haver máquinas zombie.',
        },
        {
          text: 'Zombie servers allow an attacker to perform IP spoofing attacks',
          correct: true,
          explanation:
            'Zombies distribuem o trabalho, aumentam volume e ocultam o atacante. IP spoofing não depende de haver máquinas zombie.',
        },
      ],
    },
    solution: 'Zombie servers allow an attacker to perform IP spoofing attacks',
    reasoning:
      'Zombies distribuem o trabalho, aumentam volume e ocultam o atacante. IP spoofing não depende de haver máquinas zombie.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q4-2',
    title: 'Proxy de aplicação',
    source: 'Teste 2, 2023/24, Q4.2',
    topic: 'tls-redes',
    prompt:
      'Which of the following accurately defines an application proxy firewall?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Exists at the network layer, requires simple configuration, allows for coarse-grained security control',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
        },
        {
          text: 'Exists at the application layer, requires complex configuration, allows for coarse-grained security control',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
        },
        {
          text: 'Exists at the application layer, requires simple configuration, allows for fine-grained security control',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
        },
        {
          text: 'Exists at the application layer, requires complex configurations, allows for fine-grained security control',
          correct: true,
          explanation:
            'O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
        },
      ],
    },
    solution:
      'Exists at the application layer, requires complex configurations, allows for fine-grained security control',
    reasoning:
      'O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q4-3',
    title: 'SYN spoofing',
    source: 'Teste 2, 2023/24, Q4.3',
    topic: 'tls-redes',
    prompt:
      'What is a SYN Spoofing attack?\n\nA. An attack on UDP that forwards messages to incorrect destinations\nB. An attack on TLS that aims to stall the server by opening many dummy TLS sessions\nC. An attack on TLS that aims to break the encryption used in the communications\nD. An attack on Chargen, that sends a large amount of data to a victim system',
    answer: {
      kind: 'self',
      checklist: [
        'O mecanismo esgota ligações TCP semiabertas com SYNs. A alternativa que fala em TLS tem uma gralha: o protocolo visado é TCP, não TLS. Nenhuma opção está literalmente correta.',
      ],
    },
    solution:
      'O mecanismo esgota ligações TCP semiabertas com SYNs. A alternativa que fala em TLS tem uma gralha: o protocolo visado é TCP, não TLS. Nenhuma opção está literalmente correta.',
    reasoning:
      'O mecanismo esgota ligações TCP semiabertas com SYNs. A alternativa que fala em TLS tem uma gralha: o protocolo visado é TCP, não TLS. Nenhuma opção está literalmente correta.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q4-4',
    title: 'IDS no host e na rede',
    source: 'Teste 2, 2023/24, Q4.4',
    topic: 'tls-redes',
    prompt:
      'What is the difference of a Host-based IDS, when compared to a Network-based IDS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Better control of application-level security, sacrificing security that depends on network context',
          correct: true,
          explanation:
            'O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
        },
        {
          text: 'Network-based IDS behaves like a Host-based IDS, but has additional network-level context for the exchanged messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
        },
        {
          text: 'Better control of network-level security, sacrificing security that depends on application context',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
        },
        {
          text: 'Host-Based IDS can immediately detect ongoing attacks, while Network-based IDS can only log attacks for later analysis',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
        },
      ],
    },
    solution:
      'Better control of application-level security, sacrificing security that depends on network context',
    reasoning:
      'O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q4-5',
    title: 'Política restritiva',
    source: 'Teste 2, 2023/24, Q4.5',
    topic: 'tls-redes',
    prompt:
      'What are the most common disadvantages of following restrictive firewall policies?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Incorrect firewall configurations lead to breaches in the underlying encryption schemes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
        },
        {
          text: 'Incorrect firewall configurations allow for IP spoofing attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
        },
        {
          text: 'Incorrect firewall configurations lead to a loss of service availability',
          correct: true,
          explanation:
            'Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
        },
        {
          text: 'Incorrect firewall configurations lead to unrecognized services interacting with the system',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
        },
      ],
    },
    solution:
      'Incorrect firewall configurations lead to a loss of service availability',
    reasoning:
      'Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-1',
    title: 'Frequência ou força bruta',
    source: 'Teste 2, recurso, 2023/24, Q1.1',
    topic: 'criptografia-simetrica',
    prompt: 'What does not constitute a frequency attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Finding common headers in ciphertexts to infer similarity in plaintexts',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
        },
        {
          text: 'Matching the most frequent letters in the language to those in the ciphertext',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
        },
        {
          text: 'Brute forcing the key by trying all different possibilities',
          correct: true,
          explanation:
            'Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
        },
        {
          text: 'Matching bigrams and trigrams in the language common to those in the ciphertext',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
        },
      ],
    },
    solution: 'Brute forcing the key by trying all different possibilities',
    reasoning:
      'Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-2',
    title: 'AES e modos de operação',
    source: 'Teste 2, recurso, 2023/24, Q1.2',
    topic: 'modos-protocolos',
    prompt: 'What is the Advanced Encryption Scheme (AES)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A block cipher scheme, which can be combined with modes of operation to enable symmetric encryption',
          correct: true,
          explanation:
            'AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
        },
        {
          text: 'An encryption scheme that ensures message confidentiality and integrity',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
        },
        {
          text: 'A scheme that ensures message authentication and verification',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
        },
        {
          text: 'A cipher scheme that can standalone used to securely encrypt communications',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
        },
      ],
    },
    solution:
      'A block cipher scheme, which can be combined with modes of operation to enable symmetric encryption',
    reasoning:
      'AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-3',
    title: 'One-time pad em bits',
    source: 'Teste 2, recurso, 2023/24, Q1.3',
    topic: 'criptografia-simetrica',
    prompt:
      'Suppose we are encrypting message 011010 with the one-time pad, which XORs (XOR) the message with a key 111011. Which is the resulting ciphertext?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '001101',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 011010 XOR 111011 = 100001, comparando cada par de bits.',
        },
        {
          text: '101101',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 011010 XOR 111011 = 100001, comparando cada par de bits.',
        },
        {
          text: '000000',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. 011010 XOR 111011 = 100001, comparando cada par de bits.',
        },
        {
          text: '100001',
          correct: true,
          explanation:
            '011010 XOR 111011 = 100001, comparando cada par de bits.',
        },
      ],
    },
    solution: '100001',
    reasoning: '011010 XOR 111011 = 100001, comparando cada par de bits.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-4',
    title: '128 bits de segurança',
    source: 'Teste 2, recurso, 2023/24, Q1.4',
    topic: 'criptografia-simetrica',
    prompt:
      'What does it mean for an encryption scheme to have 128-bit security?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A brute-force attack to the key will take 128 years',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O melhor ataque exige aproximadamente 2^128 operações. Não são 128 passos nem 128 anos.',
        },
        {
          text: 'The best attack to break the scheme requires 128 steps',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O melhor ataque exige aproximadamente 2^128 operações. Não são 128 passos nem 128 anos.',
        },
        {
          text: 'The best attack to break the scheme requires 2^128 steps',
          correct: true,
          explanation:
            'O melhor ataque exige aproximadamente 2^128 operações. Não são 128 passos nem 128 anos.',
        },
        {
          text: 'The scheme can only use keys of at most 128 bits',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O melhor ataque exige aproximadamente 2^128 operações. Não são 128 passos nem 128 anos.',
        },
      ],
    },
    solution: 'The best attack to break the scheme requires 2^128 steps',
    reasoning:
      'O melhor ataque exige aproximadamente 2^128 operações. Não são 128 passos nem 128 anos.',
    explanation:
      '/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-5',
    title: 'Chave simétrica',
    source: 'Teste 2, recurso, 2023/24, Q1.5',
    topic: 'criptografia-simetrica',
    prompt: 'What characterizes symmetric encryption schemes?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypted messages are send in both directions',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
        },
        {
          text: 'Messages are always authenticated',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
        },
        {
          text: 'Encryption and decryption algorithms are the same',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
        },
        {
          text: 'Both participants use the same key to encrypt/decrypt',
          correct: true,
          explanation:
            'Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
        },
      ],
    },
    solution: 'Both participants use the same key to encrypt/decrypt',
    reasoning:
      'Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-6',
    title: 'Comprimento da saída sponge',
    source: 'Teste 2, recurso, 2023/24, Q1.6',
    topic: 'criptografia-simetrica',
    prompt:
      'When discussing practical applicability, the sponge construction is considered to be more flexible than the Merkle-Damgård construction (MD). Why is this the case?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Hash functions relying on the MD construction take fixed sized inputs',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
        },
        {
          text: 'Hash functions using the sponge are more efficient than the ones using MD',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
        },
        {
          text: 'The sponge construction allows for hash outputs of variable size',
          correct: true,
          explanation:
            'Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
        },
        {
          text: 'The security of the MD construction is broken',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
        },
      ],
    },
    solution:
      'The sponge construction allows for hash outputs of variable size',
    reasoning:
      'Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-7',
    title: 'Hash com chave',
    source: 'Teste 2, recurso, 2023/24, Q1.7',
    topic: 'criptografia-simetrica',
    prompt: 'What is a keyed hash function?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Keyed hash functions are hash functions that also require a cryptographic key to compute their output',
          correct: true,
          explanation:
            'Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
        },
        {
          text: 'Keyed hash functions are hash functions that also encrypt the inputs',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
        },
        {
          text: 'Keyed hash functions are hash functions that are invertible with a given key',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
        },
        {
          text: 'Keyed hash functions are hash functions with improved collision resistance',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
        },
      ],
    },
    solution:
      'Keyed hash functions are hash functions that also require a cryptographic key to compute their output',
    reasoning:
      'Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-8',
    title: 'Hash sem chave',
    source: 'Teste 2, recurso, 2023/24, Q1.8',
    topic: 'criptografia-simetrica',
    prompt:
      'Which of the following characteristic is true for a cryptographic hash function, but not for an encryption scheme?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Outputs of hash functions reveal patterns of the inputs that produced it',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
        },
        {
          text: 'Cryptographic hash functions cannot play a role in the security of a system',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
        },
        {
          text: 'Hash functions do not require a cryptographic key',
          correct: true,
          explanation:
            'O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
        },
        {
          text: 'Contrary to encryption schemes, anyone with knowledge of a hash output can infer the input that produced this value',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
        },
      ],
    },
    solution: 'Hash functions do not require a cryptographic key',
    reasoning:
      'O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-9',
    title: 'Paradigmas das primitivas',
    source: 'Teste 2, recurso, 2023/24, Q1.9',
    topic: 'criptografia-simetrica',
    prompt:
      'Match the protocols with their assumed paradigm. 1 :AES-CBC; 2 :CBC-MAC; 3 :Diffie-Hellman; 4 :Plain RSA; A :Symmetric key cryptography; B :Public-key cryptography',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 A| 2 A| 3 B| 4 B',
          correct: true,
          explanation:
            'AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
        },
        {
          text: '1 B| 2 A| 3 B| 4 A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
        },
        {
          text: '1 A| 2 A| 3 B| 4 A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
        },
        {
          text: '1 B| 2 B| 3 B| 4 A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
        },
      ],
    },
    solution: '1 A| 2 A| 3 B| 4 B',
    reasoning:
      'AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-10',
    title: 'RSA em números',
    source: 'Teste 2, recurso, 2023/24, Q1.10',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider the standard RSA problem, with public modulus n, two large primes p, q, public exponent e, and secret exponent d such that d * e mod ((p-1)(q-1)) = 1. How can we use this to perform plain RSA encryption of a message m?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypt: c = m^d mod n; Decrypt: m = c^e mod n',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
        },
        {
          text: 'Encrypt: c = m^e mod n; Decrypt: m = c^d mod n',
          correct: true,
          explanation:
            'Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
        },
        {
          text: 'Encrypt: c = m^n mod n; Decrypt: m = c^n mod n',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
        },
        {
          text: 'Encrypt: c = m^p mod n; Decrypt: m = c^q mod n',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
        },
      ],
    },
    solution: 'Encrypt: c = m^e mod n; Decrypt: m = c^d mod n',
    reasoning:
      'Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
    explanation: '/cadeiras/fsi/criptografia/#rsa-de-brinquedo',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-11',
    title: 'Intermediário em DH',
    source: 'Teste 2, recurso, 2023/24, Q1.11',
    topic: 'modos-protocolos',
    prompt:
      'One possible attack to the Diffie-Hellman key exchange is that of man-in-the-middle attacks. How can this be done, considering communication between Alice and Bob?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'An adversary can use the values g^x and g^y sent over the network to infer the exchanged secret',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
        },
        {
          text: 'An adversary can impersonate Bob when talking to Alice and Alice when talking Bob, since plain Diffie-Hellman does not ensure authentication',
          correct: true,
          explanation:
            'DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
        },
        {
          text: 'An adversary can use a denial-of-service attack on Bob, and thus prevent the secret from being exchanged',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
        },
        {
          text: 'An adversary can add noise to the communication between Alice and Bob to prevent them from exchanging a secret',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
        },
      ],
    },
    solution:
      'An adversary can impersonate Bob when talking to Alice and Alice when talking Bob, since plain Diffie-Hellman does not ensure authentication',
    reasoning:
      'DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-12',
    title: 'Cifrar para Bob',
    source: 'Teste 2, recurso, 2023/24, Q1.12',
    topic: 'criptografia-simetrica',
    prompt:
      'Which of the following sentences better describes a public-key encryption scheme, with which Alice wants to send an encrypted message to Bob?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Alice will receive Bob’s public key, which is used to encrypt a message that can only be decrypted using the corresponding secret key',
          correct: true,
          explanation:
            'Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
        },
        {
          text: 'Alice will use its secret key to encrypt a message, such that Bob can use Alice’s public key to decrypt',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
        },
        {
          text: 'Alice and Bob first have to exchange a secret key, which is then used to encrypt messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
        },
        {
          text: 'Alice will use its secret key to construct a digital signature, which can then be used to validate ciphertexts',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
        },
      ],
    },
    solution:
      'Alice will receive Bob’s public key, which is used to encrypt a message that can only be decrypted using the corresponding secret key',
    reasoning:
      'Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-13',
    title: 'Paradigma híbrido',
    source: 'Teste 2, recurso, 2023/24, Q1.13',
    topic: 'criptografia-assimetrica',
    prompt:
      'The symmetric key paradigm allows for much more efficient algorithms than those of the public key paradigm. However, it assumes the pre-sharing of a secret, an irrealistic assumption for most settings. How can we combine these paradigms, to take advantage of both systems?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'We can use MACs to ensure that public key encryptions are protected',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
        },
        {
          text: 'We can use firewalls to prevent a system from receiving messages from untrustworthy public sources',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
        },
        {
          text: 'We can use public-key algorithms to exchange secrets, which can then be used in the symmetric key paradigm',
          correct: true,
          explanation:
            'Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
        },
        {
          text: 'The paradigms are fundamentally different. There is no way to combine them',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
        },
      ],
    },
    solution:
      'We can use public-key algorithms to exchange secrets, which can then be used in the symmetric key paradigm',
    reasoning:
      'Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-14',
    title: 'Não repúdio',
    source: 'Teste 2, recurso, 2023/24, Q1.14',
    topic: 'criptografia-simetrica',
    prompt:
      'What does it mean when we say that digital signatures ensure non-repudiation?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Given a valid signature, the receiver cannot claim it has not received a given message',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
        },
        {
          text: 'Given a valid signature, the sender cannot claim not to have signed a given message',
          correct: true,
          explanation:
            'A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
        },
        {
          text: 'Given a valid signature, the participants are ensured that messages are authentic',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
        },
        {
          text: 'Only legitimate receivers can validate the signed message',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
        },
      ],
    },
    solution:
      'Given a valid signature, the sender cannot claim not to have signed a given message',
    reasoning:
      'A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q2-1',
    title: 'Lista de revogação',
    source: 'Teste 2, recurso, 2023/24, Q2.1',
    topic: 'criptografia-assimetrica',
    prompt: 'What is a Certificate Revocation List (CRL)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A CRL is a system that allows for the inclusion of certificates that would otherwise be excluded',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
        },
        {
          text: 'A CRL is a system that allows the exclusion of otherwise valid certificates',
          correct: true,
          explanation:
            'Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
        },
        {
          text: 'A CRL is a method for actively changing the list of possible cryptographic algorithms in communication',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
        },
        {
          text: 'A CRL is a system that refines the information contained in certain certificates, narrowing the context of its usage',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
        },
      ],
    },
    solution:
      'A CRL is a system that allows the exclusion of otherwise valid certificates',
    reasoning:
      'Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q2-2',
    title: 'Confiança nas raízes',
    source: 'Teste 2, recurso, 2023/24, Q2.2',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which fundamental assumption must be ensured, for Public-Key Infrastructures (PKIs) to function?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Participants must know the identity of every other participant in the protocol',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
        },
        {
          text: 'Participants must trust one or more central root authorities, which validate certificates and/or authorities',
          correct: true,
          explanation:
            'A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
        },
        {
          text: 'Participants must trust cryptographic hardware to maintain their secret keys',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
        },
        {
          text: 'Participants must agree on a fixed set of cryptographic algorithms, which are to be used for symmetric encryption',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
        },
      ],
    },
    solution:
      'Participants must trust one or more central root authorities, which validate certificates and/or authorities',
    reasoning:
      'A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q2-3',
    title: 'Salt e ataques offline',
    source: 'Teste 2, recurso, 2023/24, Q2.3',
    topic: 'seguranca-web',
    prompt:
      'Validate and justify if the following sentence is true. “Passwords are often stored as salted hash values, to improve security if the system is ever compromised”\n\nA. False. Salted hash functions do not add any extra security if the storage is compromised\nB. False. Salted hash functions are not invertible, and thus the server cannot check if they match a given password\nC. True. This prevents off-line dictionary attacks, if the storage is compromised\nD. True. This prevents an adversary from checking if a specific password was stored in the server, if the storage is compromised',
    answer: {
      kind: 'self',
      checklist: [
        'O salt impede reutilizar tabelas pré-computadas, mas não impede testar palavras-passe offline por conta. Nenhuma opção é rigorosa: C parece referir-se apenas ao uso de dicionários pré-computados.',
      ],
    },
    solution:
      'O salt impede reutilizar tabelas pré-computadas, mas não impede testar palavras-passe offline por conta. Nenhuma opção é rigorosa: C parece referir-se apenas ao uso de dicionários pré-computados.',
    reasoning:
      'O salt impede reutilizar tabelas pré-computadas, mas não impede testar palavras-passe offline por conta. Nenhuma opção é rigorosa: C parece referir-se apenas ao uso de dicionários pré-computados.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q2-4',
    title: 'Raiz de confiança',
    source: 'Teste 2, recurso, 2023/24, Q2.4',
    topic: 'criptografia-assimetrica',
    prompt:
      'Of the following sentences, which most accurately describes the process of validating the certificate authenticity of a root certificate authority?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Check if a super-trusted certificate authority has validated this certificate',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
        },
        {
          text: 'Check if the self-signed certificate is validated by other participants',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
        },
        {
          text: 'Check if the root certificate is validated by any of other certificate authorities',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
        },
        {
          text: 'Trust in a root certificate authority is by assumption, there is no algorithmic verification',
          correct: true,
          explanation:
            'Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
        },
      ],
    },
    solution:
      'Trust in a root certificate authority is by assumption, there is no algorithmic verification',
    reasoning:
      'Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
    explanation: '/cadeiras/fsi/criptografia/#verificar-certificados',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q3-1',
    title: 'IPSec e encaminhamento',
    source: 'Teste 2, recurso, 2023/24, Q3.1',
    topic: 'tls-redes',
    prompt:
      'The following sentences describe a protocol for network security. Which of these is true for IPSec, but not true for TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The protocol allows for a more robust routing architecture, while oblivious to applicationlevel behavior',
          correct: true,
          explanation:
            'IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
        },
        {
          text: 'The protocol ensures secure communication between two participants',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
        },
        {
          text: 'The protocol is resilient against replay attacks, and forgery of messages by external attackers',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
        },
        {
          text: 'The protocol allows for a more fine-grained control of application security, while oblivious to security mechanisms at the network layer',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
        },
      ],
    },
    solution:
      'The protocol allows for a more robust routing architecture, while oblivious to applicationlevel behavior',
    reasoning:
      'IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q3-2',
    title: 'Autenticação SSH',
    source: 'Teste 2, recurso, 2023/24, Q3.2',
    topic: 'tls-redes',
    prompt: 'How does the SSH authentication differ from that of TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The mechanisms for authentication are the same',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. SSH admite chaves públicas, palavras-passe e host. No TLS habitual do teste usa-se certificado, embora TLS também tenha modos PSK.',
        },
        {
          text: 'TLS authentication is done using passwords, while SSH authentication only relies on public-key certificates',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. SSH admite chaves públicas, palavras-passe e host. No TLS habitual do teste usa-se certificado, embora TLS também tenha modos PSK.',
        },
        {
          text: 'SSH only allows for password-based authentication, while TLS relies on public-key certificates',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. SSH admite chaves públicas, palavras-passe e host. No TLS habitual do teste usa-se certificado, embora TLS também tenha modos PSK.',
        },
        {
          text: 'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
          correct: true,
          explanation:
            'SSH admite chaves públicas, palavras-passe e host. No TLS habitual do teste usa-se certificado, embora TLS também tenha modos PSK.',
        },
      ],
    },
    solution:
      'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
    reasoning:
      'SSH admite chaves públicas, palavras-passe e host. No TLS habitual do teste usa-se certificado, embora TLS também tenha modos PSK.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q3-3',
    title: 'Modos IPSec',
    source: 'Teste 2, recurso, 2023/24, Q3.3',
    topic: 'tls-redes',
    prompt:
      'Relate the IPSec execution modes with their characteristics 1 : transport mode; 2 : tunnel mode, A : does not require changing the IP protocol; B : minimal overhead; C : done firewall-to-firewall',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1 B | 2 A,C',
          correct: true,
          explanation:
            'Transporte tem menor overhead. Túnel encapsula o pacote original e é habitual entre gateways, sem exigir mudanças nas máquinas internas.',
        },
        {
          text: '1 B,C | 2 A',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Transporte tem menor overhead. Túnel encapsula o pacote original e é habitual entre gateways, sem exigir mudanças nas máquinas internas.',
        },
        {
          text: '1 A,C | 2 B',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Transporte tem menor overhead. Túnel encapsula o pacote original e é habitual entre gateways, sem exigir mudanças nas máquinas internas.',
        },
        {
          text: '1 A,B | 2 C',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Transporte tem menor overhead. Túnel encapsula o pacote original e é habitual entre gateways, sem exigir mudanças nas máquinas internas.',
        },
      ],
    },
    solution: '1 B | 2 A,C',
    reasoning:
      'Transporte tem menor overhead. Túnel encapsula o pacote original e é habitual entre gateways, sem exigir mudanças nas máquinas internas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q3-4',
    title: 'Camada do IPSec',
    source: 'Teste 2, recurso, 2023/24, Q3.4',
    topic: 'tls-redes',
    prompt: 'At which layer should IPSec be implemented?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'At the applicational layer',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
        },
        {
          text: 'At the transport layer (TCP/UDP)',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
        },
        {
          text: 'At the network layer',
          correct: true,
          explanation:
            'IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
        },
        {
          text: 'At the physical layer',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
        },
      ],
    },
    solution: 'At the network layer',
    reasoning: 'IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-1',
    title: 'Reconfigurar um IDS',
    source: 'Teste 2, recurso, 2023/24, Q4.1',
    topic: 'tls-redes',
    prompt:
      'Which of the following reasons is not a valid reason for IDS to be fundamentally flexible and re-configurable?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because cryptographic schemes may become vulnerable, and thus an IDS must prevent potential attacks',
          correct: true,
          explanation:
            'As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
        },
        {
          text: 'Because the security requirements of the system may vary, and the system administrator must have the flexibility to adapt the IDS accordingly',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
        },
        {
          text: 'Because the methodology for attacks is everchanging, and thus the IDS rules must keep up',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
        },
        {
          text: 'Because the possible attacks to the system might not all be known a priori, and thus the system administrator must have the flexibility to refine them gradually',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
        },
      ],
    },
    solution:
      'Because cryptographic schemes may become vulnerable, and thus an IDS must prevent potential attacks',
    reasoning:
      'As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-2',
    title: 'Reflexão e origem falsificada',
    source: 'Teste 2, recurso, 2023/24, Q4.2',
    topic: 'tls-redes',
    prompt:
      'Why is it necessary to do IP Spoofing to perform a reflection attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To overcome the TLS handshake protocol',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
        },
        {
          text: 'Because there is a limited number of connections that the victim will reasonably accept, if they come from the same source',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
        },
        {
          text: 'Because the goal of a reflection attack is to have participants wrongly interacting with one another',
          correct: true,
          explanation:
            'A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
        },
        {
          text: 'To hide the source of the reflection attack',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
        },
      ],
    },
    solution:
      'Because the goal of a reflection attack is to have participants wrongly interacting with one another',
    reasoning:
      'A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-3',
    title: 'Máquina zombie',
    source: 'Teste 2, recurso, 2023/24, Q4.3',
    topic: 'tls-redes',
    prompt: 'What is a Zombie server?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'An infected machine in a network, that can be used by an adversary to perform attacks',
          correct: true,
          explanation:
            'Uma zombie é uma máquina comprometida controlável pelo atacante. Pode continuar a funcionar aparentemente de forma normal.',
        },
        {
          text: 'A server that is unable to respond to requests',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma zombie é uma máquina comprometida controlável pelo atacante. Pode continuar a funcionar aparentemente de forma normal.',
        },
        {
          text: 'A machine that has been severely hampered by denial-of-service attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma zombie é uma máquina comprometida controlável pelo atacante. Pode continuar a funcionar aparentemente de forma normal.',
        },
        {
          text: 'A machine that has been re-configured to use incorrect cryptographic algorithms',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Uma zombie é uma máquina comprometida controlável pelo atacante. Pode continuar a funcionar aparentemente de forma normal.',
        },
      ],
    },
    solution:
      'An infected machine in a network, that can be used by an adversary to perform attacks',
    reasoning:
      'Uma zombie é uma máquina comprometida controlável pelo atacante. Pode continuar a funcionar aparentemente de forma normal.',
    explanation: '/cadeiras/fsi/seguranca-redes/#dos-syn-flood-e-amplificação',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-4',
    title: 'Deteção de anomalias',
    source: 'Teste 2, recurso, 2023/24, Q4.4',
    topic: 'tls-redes',
    prompt: 'What does it mean for an IDS to perform anomaly detection?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The IDS will rely on modelling techniques and machine learning to classify attacks',
          correct: true,
          explanation:
            'O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
        },
        {
          text: 'The IDS is programmed with a set of rules defining attacks, and reacts when an event of such a type occurs',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
        },
        {
          text: 'The IDS will only allow a restricted set of messages to be given to the system, blocking all outside this scope',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
        },
        {
          text: 'The IDS configuration must be signed by a trustworthy participant, and validated using a PKI',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
        },
      ],
    },
    solution:
      'The IDS will rely on modelling techniques and machine learning to classify attacks',
    reasoning:
      'O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-5',
    title: 'Política permissiva',
    source: 'Teste 2, recurso, 2023/24, Q4.5',
    topic: 'tls-redes',
    prompt:
      'What are the most common disadvantages of following permissive firewall policies?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Incorrect firewall configurations lead to a loss of service availability by explicitly disallowing specific messages',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
        },
        {
          text: 'Incorrect firewall configurations lead to unrecognized services interacting with the system',
          correct: true,
          explanation:
            'Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
        },
        {
          text: 'Incorrect firewall configurations lead to breaches in the underlying encryption schemes',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
        },
        {
          text: 'Incorrect firewall configurations allow for IP spoofing attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
        },
      ],
    },
    solution:
      'Incorrect firewall configurations lead to unrecognized services interacting with the system',
    reasoning:
      'Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-ssh-e-ipsec',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q4-6',
    title: 'Filtro versus proxy',
    source: 'Teste 2, recurso, 2023/24, Q4.6',
    topic: 'tls-redes',
    prompt:
      'What is the advantage of using a packet filter firewall, instead of an application proxy?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Packet filters are stateful, and thus can keep track of status such as TCP connections to prevent attacks',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
        },
        {
          text: 'Packet filters are strictly worse than application proxies',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
        },
        {
          text: 'Packet filters are much more efficient and simpler to configure, while being transparent to users',
          correct: true,
          explanation:
            'O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
        },
        {
          text: 'Packet filters allow for much more complex security configurations than application proxies',
          correct: false,
          explanation:
            'Esta alternativa não descreve a propriedade pedida. O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
        },
      ],
    },
    solution:
      'Packet filters are much more efficient and simpler to configure, while being transparent to users',
    reasoning:
      'O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#firewalls-e-deteção',
    revision: 2,
  },
];
