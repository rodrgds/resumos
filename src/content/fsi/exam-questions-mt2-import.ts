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
            'Incorreta: enviar apenas a etiqueta `h` sem `m` nem sequer permite a Bob ler a mensagem original.',
        },
        {
          text: 'This is not correct. Bob is unable to retrieve the original message, given h',
          correct: true,
          explanation:
            'Correta: um MAC é unidirecional e não codifica `m` de forma reversível, pelo que Alice precisa de enviar `(m, h)` (ou um criptograma junto com `h`).',
        },
        {
          text: 'This is correct and resistant to tampering',
          correct: false,
          explanation:
            'Incorreta: sem receber a mensagem `m`, Bob não consegue recuperá-la nem recalcular `MAC(k, m)` para verificar a integridade.',
        },
        {
          text: 'This is not correct. Any adversary can observe h and retrieve the original message m',
          correct: false,
          explanation:
            'Incorreta: nem um adversário nem Bob conseguem inverter uma etiqueta MAC segura para recuperar `m`.',
        },
      ],
    },
    solution:
      'This is not correct. Bob is unable to retrieve the original message, given h',
    reasoning:
      'Um MAC não permite recuperar a mensagem: Bob precisa de receber também m, e a chave deve já ser partilhada em segredo.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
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
            'Incorreta: em CTR os blocos não se encadeiam como em CBC (onde corromper um bloco destrói esse bloco inteiro e afeta bits no seguinte).',
        },
        {
          text: '0 bits',
          correct: false,
          explanation:
            'Incorreta: alterar o criptograma altera os bits correspondentes após o XOR com o keystream; CTR não ignora nem corrige erros.',
        },
        {
          text: '16 bits',
          correct: false,
          explanation:
            'Incorreta: a corrupção de um bloco inteiro ocorre em ECB ou no bloco atual de CBC, não em CTR.',
        },
        {
          text: '3 bits',
          correct: true,
          explanation:
            'Correta: como CTR decifra por XOR bit a bit com o keystream, inverter 3 bits no criptograma inverte exatamente os mesmos 3 bits no texto em claro.',
        },
      ],
    },
    solution: '3 bits',
    reasoning:
      'CTR faz XOR do criptograma com o keystream. Cada bit alterado altera exatamente o mesmo bit do texto em claro, sem propagação. O exemplo usa blocos de 16 bits por simplificação; AES real usa blocos de 128 bits, sem alterar este efeito do CTR.',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#alterar-bits-sem-conhecer-a-chave',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q3',
    title: 'One-time pad em bits',
    source: 'Teste 2, 2024/25, Q3',
    topic: 'criptografia-simetrica',
    prompt:
      'Consider the one-time pad encryption of message 10011100 with key 11110000. Which of the following is the associated ciphertext?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '01101100',
          correct: true,
          explanation:
            'Correta: os 4 primeiros bits invertem-se com `1111` (`1001 → 0110`) e os 4 últimos mantêm-se com `0000` (`1100 → 1100`).',
        },
        {
          text: '11111100',
          correct: false,
          explanation:
            'Incorreta: corresponde ao OR bit a bit (`10011100 | 11110000`), e não ao XOR usado no one-time pad.',
        },
        {
          text: '10010000',
          correct: false,
          explanation:
            'Incorreta: corresponde ao AND bit a bit (`10011100 & 11110000`), que não é invertível.',
        },
        {
          text: '10010011',
          correct: false,
          explanation:
            'Incorreta: inverte a metade errada dos bits (os 4 últimos em vez dos 4 primeiros onde a chave tem `1`).',
        },
      ],
    },
    solution: '01101100',
    reasoning: 'O XOR bit a bit de 10011100 com 11110000 dá 01101100.',
    explanation: '/cadeiras/fsi/criptografia/#one-time-pad',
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
            'Incorreta: essa designação não corresponde às três composições clássicas, e aqui a etiqueta `t` é cifrada junto com `m`.',
        },
        {
          text: 'MAC-then-Encrypt',
          correct: true,
          explanation:
            'Correta: calcula-se primeiro o MAC `t = M(k1, m)` sobre a mensagem e cifra-se depois `m || t` com `E`.',
        },
        {
          text: 'Encrypt-and-MAC',
          correct: false,
          explanation:
            'Incorreta: em Encrypt-and-MAC a etiqueta `t` é enviada separada em claro ao lado de `E(k2, m)`, sem ser cifrada.',
        },
        {
          text: 'Encrypt-then-MAC',
          correct: false,
          explanation:
            'Incorreta: em Encrypt-then-MAC calcula-se primeiro `c = E(k1, m)` e só depois `t = M(k2, c)` sobre o criptograma.',
        },
      ],
    },
    solution: 'MAC-then-Encrypt',
    reasoning:
      'Calcula-se o MAC da mensagem e depois cifra-se a mensagem concatenada com o MAC. É MAC-then-Encrypt.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ordem-entre-cifragem-e-mac',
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
            'Incorreta: testar todas as chaves gera todas as mensagens possíveis com igual probabilidade, sem permitir distinguir qual é a verdadeira.',
        },
        {
          text: 'The messages encrypted with the proposed scheme cannot be decrypted',
          correct: false,
          explanation:
            'Incorreta: quem conhece a chave pré-partilhada aplica a rotação inversa em cada posição e recupera exatamente a mensagem.',
        },
        {
          text: 'The scheme can be broken using frequency analysis',
          correct: false,
          explanation:
            'Incorreta: como cada caráter usa um deslocamento aleatório independente, o criptograma não conserva as frequências das letras.',
        },
        {
          text: 'The scheme is perfectly secure',
          correct: true,
          explanation:
            'Correta: rotações aleatórias independentes do tamanho da mensagem usadas uma única vez correspondem ao one-time pad sobre o alfabeto (segurança perfeita de Shannon).',
        },
      ],
    },
    solution: 'The scheme is perfectly secure',
    reasoning:
      'Com deslocamentos independentes e uniformes e uma chave usada uma única vez, cada criptograma é compatível com qualquer mensagem do mesmo comprimento. A segurança perfeita exige a não reutilização da chave.',
    explanation: '/cadeiras/fsi/criptografia/#one-time-pad',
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
            'Incorreta: trocar letras por outras letras não deixa texto diretamente legível; o defeito é preservar a estatística da língua.',
        },
        {
          text: 'Because the key space is too small, and a modern computer can brute force the key used for encryption',
          correct: false,
          explanation:
            'Incorreta: há $26! \\approx 2^{88}$ permutações possíveis, demasiado para força bruta simples, mas a cifra cai facilmente por análise de frequências.',
        },
        {
          text: 'Because adversaries can tamper with the underlying message by changing the ciphertext',
          correct: false,
          explanation:
            'Incorreta: adulteração de mensagens diz respeito à integridade, não ao motivo pelo qual a cifra falha a confidencialidade.',
        },
        {
          text: 'Because the resulting ciphertexts reveal patterns of the encrypted messages',
          correct: true,
          explanation:
            'Correta: mapear sempre a mesma letra para o mesmo símbolo preserva frequências de monogramas, bigramas e repetições, permitindo recuperar a mensagem.',
        },
      ],
    },
    solution:
      'Because the resulting ciphertexts reveal patterns of the encrypted messages',
    reasoning:
      'A substituição fixa conserva padrões e frequências das letras. O grande espaço de permutações não elimina ataques estatísticos.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-clássicas',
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
            'Incorreta: mesmo quando existe chave pré-partilhada, usar a cifra de bloco diretamente (modo ECB) continua a ser inseguro para confidencialidade.',
        },
        {
          text: 'Because they lack authentication mechanisms',
          correct: false,
          explanation:
            'Incorreta: a pergunta incide sobre confidencialidade; mesmo sem exigir autenticação, uma cifra de bloco isolada falha por revelar blocos iguais.',
        },
        {
          text: 'Because blocks of size B tend to be too small, allowing for brute-force attacks',
          correct: false,
          explanation:
            'Incorreta: no AES o bloco tem 128 bits e a força bruta incide sobre a chave; o problema imediato é cifrar mensagens variáveis e determinísticas.',
        },
        {
          text: 'Because block ciphers are deterministic, and thus insecure by themselves',
          correct: true,
          explanation:
            'Correta: uma cifra de bloco é uma permutação determinística de tamanho fixo, produzindo criptogramas idênticos para blocos iguais sem um modo de operação com IV/nonce.',
        },
      ],
    },
    solution:
      'Because block ciphers are deterministic, and thus insecure by themselves',
    reasoning:
      'Para uma chave fixa, a cifra por blocos é determinística: blocos iguais dão criptogramas iguais. É necessário um modo de operação seguro.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-de-bloco-des-e-aes',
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
            'Correta: como ambos os participantes conhecem a chave simétrica, qualquer um pode gerar um criptograma válido, impedindo provar autoria a terceiros.',
        },
        {
          text: 'Integrity',
          correct: false,
          explanation:
            'Incorreta: a cifragem autenticada verifica uma etiqueta criptográfica precisamente para detetar alterações (integridade).',
        },
        {
          text: 'Correctness',
          correct: false,
          explanation:
            'Incorreta: a correção é uma propriedade básica exigida para que decifrar um criptograma válido recupere a mensagem original.',
        },
        {
          text: 'Confidentiality',
          correct: false,
          explanation:
            'Incorreta: proteger o sigilo da mensagem é uma das duas garantias centrais da cifragem autenticada.',
        },
      ],
    },
    solution: 'Non-repudiation',
    reasoning:
      'Ambos os participantes conhecem a chave simétrica e podem produzir etiquetas válidas. Há confidencialidade e integridade, mas não uma prova de autoria perante terceiros.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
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
          text: 'If m1 ≠ m2, and H(m1) produces an output with a similar prefix to that of H(m2)',
          correct: false,
          explanation:
            'Incorreta: partilhar apenas um prefixo semelhante não é uma colisão completa; as duas saídas têm de coincidir inteiramente.',
        },
        {
          text: 'If m1 ≠ m2, and H(m1) produces the same output as H(m2)',
          correct: true,
          explanation:
            'Correta: uma colisão ocorre quando duas entradas distintas (`m1 ≠ m2`) produzem exatamente o mesmo resumo `H(m1) = H(m2)`.',
        },
        {
          text: 'It happens when two hash functions travel in opposite directions in a one-track road',
          correct: false,
          explanation:
            'Incorreta: é uma opção humorística sem significado criptográfico.',
        },
        {
          text: 'If m1 = m2, and H(m1) produces the same output as H(m2)',
          correct: false,
          explanation:
            'Incorreta: entradas iguais produzirem a mesma saída é apenas o determinismo normal de qualquer função.',
        },
      ],
    },
    solution: 'If m1 ≠ m2, and H(m1) produces the same output as H(m2)',
    reasoning:
      'Uma colisão exige mensagens diferentes com o mesmo hash. Mensagens iguais com hashes iguais são o comportamento normal.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Correta: sem padding aleatório (como OAEP), um atacante usa a chave pública para cifrar mensagens candidatas e comparar diretamente com `c`.',
        },
        {
          text: 'This scheme does not ensure confidentiality because, when given a ciphertext, an adversary can recover the message',
          correct: false,
          explanation:
            'Incorreta: inverter `m^e mod n` para uma mensagem aleatória grande continua difícil sob a hipótese RSA; a falha imediata do RSA puro é o determinismo e a maleabilidade.',
        },
        {
          text: 'This scheme is secure against quantum computers',
          correct: false,
          explanation:
            'Incorreta: o algoritmo de Shor fatoriza `n` em tempo polinomial num computador quântico suficientemente grande, quebrando RSA.',
        },
        {
          text: 'This scheme is secure if integer factorization is a computationally hard problem',
          correct: false,
          explanation:
            'Incorreta: mesmo quando fatorizar `n` é difícil, o RSA puro continua inseguro por ser determinístico e multiplicativamente maleável.',
        },
      ],
    },
    solution:
      'This scheme does not ensure confidentiality because it is deterministic',
    reasoning:
      'RSA puro é determinístico. Um atacante pode cifrar candidatos com a chave pública e comparar, mesmo sem fatorizar n.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#rsa-na-prática-e-oaep',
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
            'Incorreta: restringir o âmbito de utilização pertence às extensões do próprio certificado (como `keyUsage`), não à CRL.',
        },
        {
          text: 'Because digital signature schemes may become compromised, and CRLs must be updated to the latest algorithms',
          correct: false,
          explanation:
            'Incorreta: a finalidade da CRL não é atualizar algoritmos criptográficos, mas invalidar certificados específicos ainda dentro da validade.',
        },
        {
          text: 'Because entities in a system can become compromised, and thus a certificate must become invalid at any time in which such an attack is reported',
          correct: true,
          explanation:
            'Correta: quando uma chave privada é comprometida ou muda de titularidade, a CRL permite invalidar o certificado antes da data de expiração.',
        },
        {
          text: 'To ensure that certificates always have a fixed expiration date',
          correct: false,
          explanation:
            'Incorreta: a data de expiração já vem gravada no próprio certificado X.509 e não depende de uma CRL.',
        },
      ],
    },
    solution:
      'Because entities in a system can become compromised, and thus a certificate must become invalid at any time in which such an attack is reported',
    reasoning:
      'Uma CRL permite rejeitar certificados revogados antes do fim da validade, por exemplo após compromisso. Expiração e Key Usage são verificações distintas.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl',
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
            'Incorreta: assinaturas probabilísticas (como PSS ou ECDSA) até produzem assinaturas diferentes para a mesma mensagem; não é essa a propriedade distintiva.',
        },
        {
          text: 'Non-repudiation',
          correct: true,
          explanation:
            'Correta: só o detentor da chave privada gera a assinatura, permitindo a terceiros verificá-la com a chave pública, ao passo que num MAC ambos partilham a chave.',
        },
        {
          text: 'Anonymity',
          correct: false,
          explanation:
            'Incorreta: assinaturas digitais vinculam a mensagem à identidade associada à chave pública, não proporcionando anonimato.',
        },
        {
          text: 'Integrity',
          correct: false,
          explanation:
            'Incorreta: tanto as assinaturas digitais como os MACs garantem integridade da mensagem.',
        },
      ],
    },
    solution: 'Non-repudiation',
    reasoning:
      'Uma assinatura usa a chave privada do emissor e é verificável publicamente. Num MAC ambos os participantes podem produzir etiquetas, sem a mesma prova de autoria.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio',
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
            'Incorreta: assinar mensagens não impede um MitM se o recetor não autenticar a que entidade pertence a chave pública usada na verificação.',
        },
        {
          text: 'Ensure authenticity of public keys',
          correct: true,
          explanation:
            'Correta: confirmar que cada chave pública pertence de facto ao interlocutor legítimo (por exemplo via PKI) impede o intermediário de substituir chaves.',
        },
        {
          text: 'Rely on sequence number to ensure messages are not delivered in an out-of-order fashion',
          correct: false,
          explanation:
            'Incorreta: números de sequência previnem reordenação e replay, mas não evitam que um MitM negocie chaves falsas no início.',
        },
        {
          text: 'Ensure that strong encryption schemes are used',
          correct: false,
          explanation:
            'Incorreta: mesmo cifras muito fortes não ajudam se o cliente cifrar diretamente para a chave pública do atacante.',
        },
      ],
    },
    solution: 'Ensure authenticity of public keys',
    reasoning:
      'Sem ligar a chave pública à identidade correta, um intermediário pode apresentar a sua própria chave e estabelecer uma sessão com cada participante.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
            'Incorreta: o objetivo principal é derivar em conjunto um novo segredo partilhado, não apenas confirmar um segredo já existente.',
        },
        {
          text: 'Establish ciphersuites to be used in a secure channel',
          correct: false,
          explanation:
            'Incorreta: a negociação de algoritmos/ciphersuites faz parte de protocolos completos como TLS, não sendo a definição de acordo de chaves.',
        },
        {
          text: 'Have two participants agree on a shared secret',
          correct: true,
          explanation:
            'Correta: um protocolo de acordo de chaves (como Diffie-Hellman) permite a dois participantes derivar o mesmo segredo partilhado sobre um canal público.',
        },
        {
          text: 'Establish the basis for a PKI',
          correct: false,
          explanation:
            'Incorreta: uma PKI baseia-se em CAs e certificados assinados, não em protocolos de acordo de chaves.',
        },
      ],
    },
    solution: 'Have two participants agree on a shared secret',
    reasoning:
      'Um protocolo de acordo de chaves permite a dois participantes derivar um segredo partilhado. A autenticação é uma propriedade adicional.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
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
            'Incorreta: a veracidade dos certificados é consequência da honestidade e segurança das CAs; se uma CA for comprometida, certificados podem ser falsificados.',
        },
        {
          text: 'All participants communicate via TLS-secure channels',
          correct: false,
          explanation:
            'Incorreta: o TLS depende da PKI para autenticar servidores, e os certificados podem circular em canais inseguros porque são assinados.',
        },
        {
          text: 'No adversary can manipulate the communication channel between Alice and Bob',
          correct: false,
          explanation:
            'Incorreta: a PKI existe precisamente para permitir autenticar chaves públicas mesmo através de canais controlados por atacantes.',
        },
        {
          text: 'Secret keys for Root Certificate Authorities must not be compromised',
          correct: true,
          explanation:
            'Correta: toda a cadeia de confiança assenta nas chaves privadas das autoridades raiz confiadas; se uma raiz for comprometida, o atacante pode assinar certificados para qualquer identidade.',
        },
      ],
    },
    solution:
      'Secret keys for Root Certificate Authorities must not be compromised',
    reasoning:
      'A confiança na PKI parte de autoridades raiz cujas chaves privadas não foram comprometidas. O canal pode ser hostil porque as assinaturas protegem os certificados.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
            'Incorreta: Alice não possui a chave privada de Bob (`skB`), e não se assina com uma chave pública (`pkA`).',
        },
        {
          text: 'Encrypt: pkB; sign: skA',
          correct: true,
          explanation:
            'Correta: Alice cifra com a chave pública de Bob (`pkB`) para só Bob decifrar com `skB`, e assina com a sua chave privada (`skA`) para Bob verificar com `pkA`.',
        },
        {
          text: 'Encrypt: skA; sign: pkB',
          correct: false,
          explanation:
            'Incorreta: cifrar com `skA` não dá confidencialidade e assinar exige a chave privada do emissor, não a chave pública do destinatário.',
        },
        {
          text: 'Encrypt: pkA; sign: skB',
          correct: false,
          explanation:
            'Incorreta: cifrar com `pkA` impediria Bob de decifrar, e Alice não tem acesso à chave privada de Bob (`skB`).',
        },
      ],
    },
    solution: 'Encrypt: pkB; sign: skA',
    reasoning:
      'Alice cifra com a chave pública de Bob, para que só a privada de Bob decifre, e assina com a privada de Alice.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio',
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
            'Correta: quem valida um certificado nunca conhece nem usa a chave privada do titular nem da CA; todas as verificações usam apenas dados públicos.',
        },
        {
          text: 'Validity date',
          correct: false,
          explanation:
            'Incorreta: verificar se a data atual está dentro do período de validade do certificado é uma verificação obrigatória.',
        },
        {
          text: 'Certificate Revocation Lists',
          correct: false,
          explanation:
            'Incorreta: consultar listas de revogação (ou OCSP) faz parte da validação para rejeitar certificados revogados antes de expirarem.',
        },
        {
          text: 'Key Usage',
          correct: false,
          explanation:
            'Incorreta: a extensão `Key Usage` confirma se o certificado está autorizado para o uso pretendido (por exemplo, assinatura de CA ou autenticação TLS).',
        },
      ],
    },
    solution: 'Secret Key',
    reasoning:
      'A validação usa informação pública: cadeia de assinaturas, datas, utilização e revogação. Não precisa da chave privada do titular.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q18',
    title: 'Autenticação SSH e TLS',
    source: 'Teste 2, 2024/25, Q18; Teste 2, recurso, 2023/24, Q3.2',
    topic: 'tls-redes',
    prompt: 'How does the SSH authentication differ from that of TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The mechanisms for authentication are the same',
          correct: false,
          explanation:
            'Incorreta: na prática habitual SSH não depende de uma PKI global de certificados X.509 como o TLS na Web.',
        },
        {
          text: 'SSH only allows for password-based authentication, while TLS relies on public-key certificates',
          correct: false,
          explanation:
            'Incorreta: SSH suporta amplamente autenticação por pares de chaves públicas (e baseada em host), não apenas palavras-passe.',
        },
        {
          text: 'TLS authentication is done using passwords, while SSH authentication only relies on public-key certificates',
          correct: false,
          explanation:
            'Incorreta: troca os papéis, pois é o TLS habitual que usa certificados X.509 de chave pública enquanto o SSH aceita também palavras-passe e chaves pré-autorizadas.',
        },
        {
          text: 'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
          correct: true,
          explanation:
            'Correta: SSH suporta chaves públicas pré-configuradas, palavras-passe e autenticação de host, enquanto o TLS típico autentica servidores com certificados PKI.',
        },
      ],
    },
    solution:
      'SSH allows for public-key, password and hostbased authentication, while TLS relies on public-key certificates',
    reasoning:
      'No modelo do teste, SSH admite chaves públicas, palavras-passe e autenticação baseada no host; o TLS habitual usa certificados. TLS também admite modos PSK, fora desta simplificação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssh',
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
            'Incorreta: o handshake autentica participantes (tipicamente o servidor) e acorda chaves, não tem como objetivo divulgar identidades a terceiros.',
        },
        {
          text: 'Regularly notify channel liveness',
          correct: false,
          explanation:
            'Incorreta: sinalizar que a ligação continua viva corresponde à extensão Heartbeat, não ao protocolo de Handshake.',
        },
        {
          text: 'Establish cryptographic material and parameters for the communication',
          correct: true,
          explanation:
            'Correta: o Handshake negocia a versão/ciphersuite, autentica a(s) parte(s) e estabelece os segredos de sessão que o Record Protocol vai usar.',
        },
        {
          text: 'Encrypt/decrypt messages exchanged in the channel',
          correct: false,
          explanation:
            'Incorreta: cifrar, autenticar e decifrar os dados da aplicação é responsabilidade do TLS Record Protocol.',
        },
      ],
    },
    solution:
      'Establish cryptographic material and parameters for the communication',
    reasoning:
      'O handshake autentica os participantes conforme o modo escolhido e estabelece parâmetros e segredos de sessão. Record protege os dados depois.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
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
            'Incorreta: inverte os papéis; na Web é o browser do utilizador que valida o certificado do servidor, e raramente os clientes possuem certificados X.509.',
        },
        {
          text: 'Because the established channel is only encrypted in one direction: server to client',
          correct: false,
          explanation:
            'Incorreta: assimetria aqui refere-se a quem se autentica no handshake; o canal cifrado protege o tráfego nos dois sentidos.',
        },
        {
          text: 'Because the established channel is only encrypted in one direction: client to server',
          correct: false,
          explanation:
            'Incorreta: o TLS Record cifra e autentica os dados em ambas as direções com chaves separadas por sentido.',
        },
        {
          text: 'Because users validate server certificates, but not the other way around',
          correct: true,
          explanation:
            'Correta: na maioria das ligações HTTPS, o cliente autentica o servidor via certificado PKI e o utilizador autentica-se depois na camada aplicacional (ex.: palavra-passe/cookie).',
        },
      ],
    },
    solution:
      'Because users validate server certificates, but not the other way around',
    reasoning:
      'No HTTPS habitual, o cliente valida o certificado do servidor e não apresenta certificado de cliente. Os dados são protegidos nos dois sentidos.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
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
            'Incorreta: coloca HTTPS e TLS abaixo de TCP, quando ambos correm acima do transporte TCP.',
        },
        {
          text: '(3); (1); (2); (4)',
          correct: true,
          explanation:
            'Correta: IPSec atua na camada de rede (3), acima fica TCP no transporte (1), depois TLS sobre TCP (2) e por fim HTTPS na aplicação (4).',
        },
        {
          text: '(1); (3); (2); (4)',
          correct: false,
          explanation:
            'Incorreta: coloca TCP abaixo de IPSec, quando IPSec protege pacotes IP na camada de rede, abaixo de TCP.',
        },
        {
          text: '(4); (1); (2); (3)',
          correct: false,
          explanation:
            'Incorreta: coloca HTTPS na base e IPSec no topo, invertendo a pilha de rede.',
        },
      ],
    },
    solution: '(3); (1); (2); (4)',
    reasoning:
      'IPSec protege IP, abaixo de TCP. TLS funciona sobre o transporte e HTTPS usa HTTP sobre TLS: IPSec, TCP, TLS, HTTPS.',
    explanation: '/cadeiras/fsi/seguranca-redes/#camadas-da-pilha-de-rede',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q22',
    title: 'TLS, PKI e chaves de sessão',
    source: 'Teste 2, 2024/25, Q22; Teste 2, recurso, 2024/25, Q22',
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
            'Incorreta: chaves públicas não precisam de ser cifradas e o próprio canal TLS já precisa de estabelecer chaves simétricas durante o handshake.',
        },
        {
          text: 'PKIs use TLS channels to communicate certificates, which carry symmetric keys',
          correct: false,
          explanation:
            'Incorreta: certificados PKI transportam chaves públicas (nunca chaves simétricas secretas) e servem para autenticar o TLS, não o inverso.',
        },
        {
          text: 'Digital signatures are used to authenticate symmetric keys, which are then used to authenticate users in a TLS protocol',
          correct: false,
          explanation:
            'Incorreta: assinaturas em certificados autenticam chaves públicas, que por sua vez suportam o handshake para derivar as chaves simétricas do canal.',
        },
        {
          text: 'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
          correct: true,
          explanation:
            'Correta: o TLS valida a chave pública do servidor via PKI, usa criptografia assimétrica no handshake para acordar segredos de sessão e cifra os dados simetricamente.',
        },
      ],
    },
    solution:
      'TLS relies on PKI certificates to validate public keys, which are then used to establish a symmetric key, to establish a secure channel',
    reasoning:
      'A PKI autentica a chave pública. No TLS moderno, essa chave autentica o handshake e o acordo de chaves deriva segredos simétricos para os dados.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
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
            'Incorreta: ambos usam algoritmos criptográficos modernos comparáveis (como AES-GCM); a diferença está na camada onde operam.',
        },
        {
          text: 'IPSec exists at the Network layer, and thus can be used to validate contents of the IP',
          correct: true,
          explanation:
            'Correta: por atuar na camada de rede, o IPsec (nomeadamente via AH) pode autenticar campos do cabeçalho IP, enquanto o TLS atua acima de TCP e não autentica cabeçalhos IP.',
        },
        {
          text: 'IPSec is used in firewalls, which validate origin and destination of packets',
          correct: false,
          explanation:
            'Incorreta: embora IPsec seja comum em VPNs entre firewalls, a resistência ao spoofing vem da autenticação criptográfica na camada IP, não apenas da presença de firewalls.',
        },
        {
          text: 'Due to the algorithm agreement protocol used in IPSec',
          correct: false,
          explanation:
            'Incorreta: negociar algoritmos (IKE) não autentica cabeçalhos IP por si só; o fator determinante é a proteção de pacotes na camada de rede.',
        },
      ],
    },
    solution:
      'IPSec exists at the Network layer, and thus can be used to validate contents of the IP',
    reasoning:
      'IPSec opera na camada de rede. AH autentica campos imutáveis do cabeçalho IP; TLS não protege esse cabeçalho. ESP não autentica, por si só, o cabeçalho IP exterior.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: filtrar por tabelas de endereços e portas já é a função básica de filtros de pacotes.',
        },
        {
          text: 'Application proxy can maintain state of previous messages, and infer attacks considering previous messages',
          correct: false,
          explanation:
            'Incorreta: manter estado das ligações anteriores é precisamente o que caracteriza um filtro de pacotes com estado (*stateful*).',
        },
        {
          text: 'Application proxy has application context, and can apply fine-grained mechanisms',
          correct: true,
          explanation:
            'Correta: um proxy de aplicação termina e interpreta o protocolo aplicacional (ex.: comandos HTTP/SMTP), aplicando controlos granulares impossíveis num filtro de pacotes.',
        },
        {
          text: 'Application proxy can filter data sent from/to TCP/UDP services',
          correct: false,
          explanation:
            'Incorreta: controlar tráfego de serviços TCP/UDP por porta já é feito por um filtro de pacotes stateful sem precisar de proxy.',
        },
      ],
    },
    solution:
      'Application proxy has application context, and can apply fine-grained mechanisms',
    reasoning:
      'Um proxy interpreta o protocolo de aplicação e aplica regras sobre o conteúdo. Um filtro stateful acompanha ligações sem necessariamente compreender essa semântica.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-q25',
    title: 'Zombie server',
    source: 'Teste 2, 2024/25, Q25; Teste 2, recurso, 2023/24, Q4.3',
    topic: 'tls-redes',
    prompt: 'What is a Zombie server?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A machine that has been severely hampered by denial-of-service attacks',
          correct: false,
          explanation:
            'Incorreta: descreve a vítima de um ataque DoS, não uma máquina comprometida usada para lançar ataques.',
        },
        {
          text: 'A server that is unable to respond to requests',
          correct: false,
          explanation:
            'Incorreta: uma máquina zombie continua geralmente operacional para o utilizador enquanto executa ordens remotas do atacante.',
        },
        {
          text: 'An infected machine in a network, that can be used by an adversary to perform attacks',
          correct: true,
          explanation:
            'Correta: um zombie (ou bot) é uma máquina comprometida sob controlo remoto de um atacante, usada frequentemente em ataques DDoS.',
        },
        {
          text: 'A machine that has been re-configured to use incorrect cryptographic algorithms',
          correct: false,
          explanation:
            'Incorreta: reconfigurar algoritmos criptográficos fracos é um ataque de downgrade ou má configuração, não a definição de máquina zombie.',
        },
      ],
    },
    solution:
      'An infected machine in a network, that can be used by an adversary to perform attacks',
    reasoning:
      'Uma máquina comprometida pode receber ordens de um atacante e participar numa botnet. O termo não significa apenas que está indisponível.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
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
            'Incorreta: o módulo público RSA é `n = p · q`, não um nonce de uso único.',
        },
        {
          text: 'To uniquely identify a participant, preventing man-in-the-middle attacks',
          correct: false,
          explanation:
            'Incorreta: um nonce muda em cada execução para garantir frescura e não serve como identificador permanente do participante.',
        },
        {
          text: 'To increase the key space of a cryptographic scheme, hampering brute force attacks',
          correct: false,
          explanation:
            'Incorreta: o nonce é público e enviado em claro no desafio, pelo que não aumenta o tamanho da chave secreta.',
        },
        {
          text: 'To ensure freshness of a given message, excluding repetition attacks',
          correct: true,
          explanation:
            'Correta: um desafio novo e imprevisível obriga a gerar uma resposta específica para aquela sessão, bloqueando ataques de repetição (replay).',
        },
      ],
    },
    solution:
      'To ensure freshness of a given message, excluding repetition attacks',
    reasoning:
      'Um desafio novo impede aceitar uma resposta antiga como prova de participação atual. Não é a identidade do participante nem aumenta o espaço de chaves.',
    explanation:
      '/cadeiras/fsi/protocolos-seguranca/#desafio-resposta-e-frescura',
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
            'Incorreta: falsificar o IP de origem da vítima faz refletores enviarem as suas respostas diretamente para a vítima (reflexão/amplificação).',
        },
        {
          text: 'IP spoofing facilitates reconnaissance of services in a given machine',
          correct: false,
          explanation:
            'Incorreta segundo a chave da prova (embora na prática seja discutível: falsificar a origem desvia respostas normais, só auxiliando reconhecimento em técnicas indiretas como *Idle Scan*).',
        },
        {
          text: 'IP spoofing allows for malformed messages, which provoke errors in the protocol',
          correct: true,
          explanation:
            'Correta: alterar o endereço IP de origem não torna a carga útil nem o protocolo malformados; mensagens malformadas são construídas independentemente de falsificar o IP.',
        },
        {
          text: 'IP spoofing makes attacks harder to trace',
          correct: false,
          explanation:
            'Incorreta: mascarar o endereço IP de origem dificulta efetivamente rastrear a origem real do tráfego de ataque.',
        },
      ],
    },
    solution:
      'IP spoofing allows for malformed messages, which provoke errors in the protocol',
    reasoning:
      'Falsificar a origem pode ocultar o atacante e redirecionar respostas em reflexão, mas não implica produzir mensagens estruturalmente malformadas. Nota de rigor: a segunda alternativa sobre reconhecimento também é discutível, pois ao falsificar o IP de origem o atacante deixa de receber respostas diretas (salvo técnicas indiretas como Idle Scan); ainda assim, a opção sobre mensagens malformadas é a claramente falsa na chave oficial.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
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
            'Correta: tanto um HIDS (no sistema terminal) como um proxy de aplicação (ao interpretar o protocolo) têm visibilidade sobre o contexto aplicacional.',
        },
        {
          text: 'Network-based IDS and application proxy firewalls both have context of application logic to identify malicious behavior',
          correct: false,
          explanation:
            'Incorreta: um NIDS observa pacotes na rede (muitas vezes cifrados) e não possui o contexto interno de processos e estado da aplicação que um HIDS tem.',
        },
        {
          text: 'Signature-based IDS systems react to failed login attempts, which can also be done by a packet filter firewall',
          correct: false,
          explanation:
            'Incorreta: um filtro de pacotes inspeciona apenas cabeçalhos IP/TCP/UDP e não compreende tentativas falhadas de autenticação na aplicação.',
        },
        {
          text: 'Host-based IDS systems monitor network UDP services, which is also done by stateful packet filter firewalls',
          correct: false,
          explanation:
            'Incorreta: o foco característico do HIDS são registos, chamadas de sistema e ficheiros do host, não a filtragem perimetral de tráfego UDP.',
        },
      ],
    },
    solution:
      'Host-based IDS and application proxy firewalls both have context of application logic to identify malicious behavior',
    reasoning:
      'Um IDS no host e um proxy podem ambos ter contexto da aplicação para detetar comportamento malicioso. Um filtro simples não interpreta tentativas de login.',
    explanation: '/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids',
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
        'Expliquei que enviar `k` em claro permite a qualquer atacante modificar `m` e recalcular um MAC válido (opção A).',
        'Assinalei que `m` também segue em claro sem cifragem, logo não há privacidade (opção B), tornando A e B ambas verdadeiras.',
      ],
    },
    solution:
      'Enviar a chave permite a qualquer observador fabricar outro par mensagem/MAC. A mensagem também está em claro: A e B descrevem ambas falhas reais, embora A destaque a perda de integridade.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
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
            'Incorreta: basta um bloco diferir a partir daí para alterar os criptogramas seguintes pelo encadeamento, mesmo que blocos posteriores das mensagens voltem a coincidir.',
        },
        {
          text: 'Nothing can be definitively concluded',
          correct: false,
          explanation:
            'Incorreta: como a cifra de bloco é invertível e o IV é igual, blocos cifrados iniciais iguais determinam univocamente os respetivos blocos em claro.',
        },
        {
          text: 'm1 ≠ m2 until the third block',
          correct: false,
          explanation:
            'Incorreta: se os blocos iniciais diferissem sob o mesmo IV e chave, os primeiros blocos cifrados seriam diferentes.',
        },
        {
          text: 'm1 = m2 until the third block',
          correct: true,
          explanation:
            'Correta: reutilizar o IV em CBC faz com que prefixos idênticos produzam blocos cifrados idênticos, pelo que criptogramas iguais até ao terceiro bloco implicam blocos em claro iguais até aí.',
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
      'Suppose you receive two ciphertexts c1,c2 that correspond to the one-time pad encryptions of m1,m2 respectively, but using the same key. What can you conclude from knowing that c1 ⊕ c2 = 11111111 (the one-time pad computation over the ciphertexts produces a bitstring of all 1s)?\n\nA. All bits of m1 are different from m2\nB. m1 is 11111111 and m0 [sic: m2] is 00000000\nC. m1 = m2 = 11111111\nD. m1 ≠ m2',
    answer: {
      kind: 'self',
      checklist: [
        'Usei o cancelamento da chave ($c_1 \\oplus c_2 = m_1 \\oplus m_2 = 11111111$) para concluir que todos os bits de $m_1$ diferem dos de $m_2$ (opção A).',
        'Expliquei por que não se podem determinar os valores absolutos de $m_1$ e $m_2$ (eliminando B e C) e por que D é verdadeira mas menos precisa do que A.',
      ],
    },
    solution:
      'Como c1 XOR c2 = m1 XOR m2, um resultado só com uns implica que os bits diferem em todas as posições. A opção que diz apenas m1 diferente de m2 também é verdadeira, mas menos precisa.',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#reutilizar-uma-sequência-de-xor',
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
            'Incorreta: não corresponde às três ordens padrão e aqui o MAC é aplicado sobre o criptograma já produzido.',
        },
        {
          text: 'Encrypt-then-MAC',
          correct: true,
          explanation:
            'Correta: cifra-se primeiro a mensagem (`c = E(k1, m)`) e calcula-se depois o MAC sobre o criptograma (`t = M(k2, c)`).',
        },
        {
          text: 'Encrypt-and-MAC',
          correct: false,
          explanation:
            'Incorreta: em Encrypt-and-MAC o MAC é calculado sobre o texto em claro `m`, e não sobre `c`.',
        },
        {
          text: 'MAC-then-Encrypt',
          correct: false,
          explanation:
            'Incorreta: em MAC-then-Encrypt calcula-se primeiro `t = M(k2, m)` e cifra-se depois `m || t`.',
        },
      ],
    },
    solution: 'Encrypt-then-MAC',
    reasoning:
      'Primeiro cifra-se a mensagem e depois calcula-se o MAC sobre o criptograma. O recetor valida a etiqueta antes de decifrar.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ordem-entre-cifragem-e-mac',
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
            'Incorreta: uma substituição monoalfabética tem $26! \\approx 2^{88}$ chaves; não é o tamanho do espaço de chaves que permite análise de frequências.',
        },
        {
          text: 'Because the one-time pad is a form of symmetric encryption, while monoalphabetic ciphers are a form of public-key encryption',
          correct: false,
          explanation:
            'Incorreta: ambas são cifras simétricas, pois usam o mesmo segredo partilhado para cifrar e decifrar.',
        },
        {
          text: 'Because frequency analysis works on letters, and the one-time pad encrypts binary',
          correct: false,
          explanation:
            'Incorreta: o one-time pad também pode atuar sobre letras (módulo 26) e continua imune a análise de frequências; o fator decisivo é não repetir a chave.',
        },
        {
          text: 'Because monoalphabetic ciphers encrypt the same symbols with the same key',
          correct: true,
          explanation:
            'Correta: numa cifra monoalfabética cada letra é mapeada sempre para o mesmo símbolo cifrado, preservando as frequências estatísticas da língua.',
        },
      ],
    },
    solution:
      'Because monoalphabetic ciphers encrypt the same symbols with the same key',
    reasoning:
      'A substituição usa um mapeamento fixo. O one-time pad ideal usa material independente e uniforme por posição, sem conservar frequências.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-clássicas',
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
            'Incorreta: o nível de segurança considera o melhor ataque conhecido (incluindo criptanálise, não apenas tentativa exaustiva de chaves) e mede-se em operações.',
        },
        {
          text: 'A system is using keys of 128 bits',
          correct: false,
          explanation:
            'Incorreta: o comprimento da chave não iguala automaticamente os bits de segurança (por exemplo, RSA-2048 usa chaves de 2048 bits mas oferece ~112 bits de segurança).',
        },
        {
          text: 'Produced ciphertexts are considerably larger than 128 bits',
          correct: false,
          explanation:
            'Incorreta: o tamanho do criptograma depende da mensagem e do modo de operação, não define os bits de segurança do esquema.',
        },
        {
          text: 'A successful attack against the system requires roughly 2^128 operations',
          correct: true,
          explanation:
            'Correta: $k$ bits de segurança significa que o melhor ataque conhecido contra o sistema exige esforço computacional da ordem de $2^k$ operações.',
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
            'Incorreta: não se pode ordenar a aleatoriedade apenas pelo aspeto visual de uma única cadeia de saída.',
        },
        {
          text: 'They all have the same amount of randomness',
          correct: false,
          explanation:
            'Incorreta: como o enunciado diz que provêm de geradores diferentes sem indicar a sua distribuição, não podemos afirmar que têm a mesma entropia.',
        },
        {
          text: '1 > 2 > 3',
          correct: false,
          explanation:
            'Incorreta: uma saída que parece “desordenada” (`"tYs90a"`) pode ter sido fixada num gerador previsível, enquanto `"YYYZZZ"` pode sair de um gerador uniforme.',
        },
        {
          text: 'Impossible to ascertain. Randomness is not a property of the output, but of the generator',
          correct: true,
          explanation:
            'Correta: a aleatoriedade/entropia mede a imprevisibilidade da distribuição do processo gerador, não o aspeto de uma amostra isolada.',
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
    prompt: 'What is stated by the Kerckhoffs principle?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All information of a cryptosystem must be public knowledge, and thus all security guarantees must derive from the secrecy of the used key',
          correct: true,
          explanation:
            'Correta: um criptossistema deve permanecer seguro mesmo quando o algoritmo e os seus detalhes são conhecidos pelo adversário, dependendo apenas do segredo da chave.',
        },
        {
          text: 'All vulnerabilities on cryptographic system must be publicly reported',
          correct: false,
          explanation:
            'Incorreta: refere-se a divulgação responsável de vulnerabilidades, não ao princípio de desenho de Kerckhoffs.',
        },
        {
          text: 'Never develop your own cryptographic primitives or security protocols',
          correct: false,
          explanation:
            'Incorreta: essa é a boa prática *“never roll your own crypto”*, relacionada mas distinta do enunciado do princípio de Kerckhoffs.',
        },
        {
          text: 'All cryptosystems must be evaluated by a committee of experts before being deployed in the real-world',
          correct: false,
          explanation:
            'Incorreta: a revisão pública por pares é uma consequência prática positiva de algoritmos abertos, mas não a formulação do princípio.',
        },
      ],
    },
    solution:
      'All information of a cryptosystem must be public knowledge, and thus all security guarantees must derive from the secrecy of the used key',
    reasoning:
      'A segurança deve manter-se quando o algoritmo é conhecido; o segredo essencial é a chave. Esconder a implementação não substitui a análise.',
    explanation:
      '/cadeiras/fsi/criptografia/#princípio-de-kerckhoffs-e-modelos-de-ataque',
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
            'Incorreta: mesmo uma função de entradas de tamanho fixo (por exemplo 512 bits para 256 bits) tem colisões; o motivo essencial é o domínio ser maior que o contradomínio.',
        },
        {
          text: 'Because the size of the domain (input) is larger than the size of the function’s codomain (output)',
          correct: true,
          explanation:
            'Correta: pelo princípio do pombal, ao mapear um conjunto de entradas maior num conjunto finito de saídas fixas, têm de existir pares distintos com a mesma saída.',
        },
        {
          text: 'Because hash functions must execute efficiently',
          correct: false,
          explanation:
            'Incorreta: tornar uma função de hash mais lenta não elimina a existência matemática de colisões.',
        },
        {
          text: 'Because avoiding so is known to be a computationally hard problem',
          correct: false,
          explanation:
            'Incorreta: evitar colisões numa função compressora não é apenas difícil computacionalmente; é matematicamente impossível.',
        },
      ],
    },
    solution:
      'Because the size of the domain (input) is larger than the size of the function’s codomain (output)',
    reasoning:
      'Com mais entradas possíveis que saídas, duas entradas têm de partilhar uma saída. Resistência a colisões significa dificuldade de as encontrar, não ausência.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Correta: adversários gravam hoje tráfego cifrado protegido por troca de chaves vulnerável ao algoritmo de Shor para o decifrar no futuro com computadores quânticos.',
        },
        {
          text: 'Store RSA-based communications to attempt decryption in the next two years, via brute force attacks over the used modulus',
          correct: false,
          explanation:
            'Incorreta: força bruta clássica contra módulos RSA modernos não se torna viável em dois anos; a ameaça refere-se a avanços futuros como computação quântica.',
        },
        {
          text: 'Store RSA-based communications to crossreference with other communications and decrypt',
          correct: false,
          explanation:
            'Incorreta: cruzar metadados corresponde a análise de tráfego, não a decifragem futura de criptogramas guardados.',
        },
        {
          text: 'Store RSA-based communications to train AI models for message decryption',
          correct: false,
          explanation:
            'Incorreta: modelos de IA não quebram o problema da fatorização de inteiros do RSA; a motivação real é a chegada de computadores quânticos (algoritmo de Shor).',
        },
      ],
    },
    solution:
      'Store RSA-based communications to decrypt when quantum computers are available',
    reasoning:
      'O atacante guarda comunicações para tentar decifrá-las no futuro, nomeadamente com computação quântica capaz de quebrar RSA.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#computação-quântica-e-pós-quântica',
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
            'Incorreta: o âmbito de utilização consta nas extensões do próprio certificado (`keyUsage`), não numa CRL.',
        },
        {
          text: 'Because if the certificate produced by C has expired, this information will be on the CRL',
          correct: false,
          explanation:
            'Incorreta: a expiração verifica-se diretamente pelas datas inscritas no certificado, sem depender da CRL.',
        },
        {
          text: 'Because if C has been compromised, this information will be on the CRL',
          correct: true,
          explanation:
            'Correta: a revogação (via CRL da CA superior no caso de compromisso da própria CA intermédia `C`, ou via CRL de `C` para o certificado de Bob) permite rejeitar certificados comprometidos antes da expiração.',
        },
        {
          text: 'Because the algorithm used by C might be outdated, this information will be on the CRL',
          correct: false,
          explanation:
            'Incorreta: o algoritmo de assinatura está declarado no próprio certificado e é avaliado pela política do cliente, não pela CRL.',
        },
      ],
    },
    solution:
      'Because if C has been compromised, this information will be on the CRL',
    reasoning:
      'A revogação rejeita certificados antes da expiração quando a confiança foi perdida, incluindo após compromisso. Nuance importante: se a própria CA C for comprometida, o seu certificado é revogado na CRL da CA superior/raiz (e não apenas numa CRL assinada pela própria C, cuja chave foi comprometida; a CRL de C revoga sobretudo certificados emitidos por C, como o de Bob).',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl',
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
            'Incorreta: `n` está fora do domínio válido $0 \\le m < n$ (em módulo $n$, $n \\equiv 0$, não igual a $n$).',
        },
        {
          text: '1 as the signature for message 1',
          correct: true,
          explanation:
            'Correta: como $1^e \\bmod n = 1$ para qualquer expoente $e$, o par `(m = 1, s = 1)` passa a verificação sem conhecer a chave privada `d`.',
        },
        {
          text: 'e^m as the signature for message m',
          correct: false,
          explanation:
            'Incorreta: verificar $(e^m)^e \\bmod n$ não recupera `m`.',
        },
        {
          text: 'm^e as the signature for message m',
          correct: false,
          explanation:
            'Incorreta: $(m^e)^e = m^{e^2} \\bmod n$, que em geral é diferente de `m` (seria antes uma falsificação de `m^e` assinada por `m`, não o contrário).',
        },
      ],
    },
    solution: '1 as the signature for message 1',
    reasoning:
      'Para mensagem 1 e assinatura 1, a verificação dá 1^e mod n = 1 sem conhecer d. A mensagem n está fora do domínio habitual 0 <= m < n.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q13',
    title: 'Identificar um intermediário',
    source: 'Teste 2, recurso, 2024/25, Q13',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider an adversary called Eve. Which of the following constitutes a man-in-the-middle attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Eve brute-forces all possible keys, such that it can break messages sent between Alice and Bob',
          correct: false,
          explanation:
            'Incorreta: testar chaves por força bruta é um ataque criptanalítico/exaustivo sobre criptogramas capturados, não um MitM.',
        },
        {
          text: 'Eve impersonates Bob towards Alice and Alice towards Bob, and uses this to monitor their communication',
          correct: true,
          explanation:
            'Correta: num ataque MitM o atacante coloca-se ativamente no meio, personificando cada participante perante o outro para intercetar ou alterar o tráfego.',
        },
        {
          text: 'Eve blocks all communications sent from Alice to Bob',
          correct: false,
          explanation:
            'Incorreta: bloquear comunicações é negação de serviço (DoS), não personificação bidirecional MitM.',
        },
        {
          text: 'Eve monitors Bob and Alice’s communication, to extract patterns in the exchanged messages',
          correct: false,
          explanation:
            'Incorreta: observar sem intervir corresponde a escuta passiva (*eavesdropping*) e análise de tráfego.',
        },
      ],
    },
    solution:
      'Eve impersonates Bob towards Alice and Alice towards Bob, and uses this to monitor their communication',
    reasoning:
      'Um intermediário ativo faz-se passar por Bob perante Alice e por Alice perante Bob. Escutar passivamente e bloquear o canal são ataques diferentes.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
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
            'Incorreta: o segredo partilhado `g^(xy)` nunca é enviado pela rede; é calculado localmente a partir dos valores públicos trocados.',
        },
        {
          text: '(1) g^x, g^y; (2) g^(xy); (3) x, y',
          correct: false,
          explanation:
            'Incorreta: Alice e Bob não escolhem nem concordam nos expoentes privados `x, y` um do outro.',
        },
        {
          text: '(1) x, y; (2) g^x, g^y; (3) g^(xy)',
          correct: true,
          explanation:
            'Correta: cada parte gera o seu expoente secreto (`x` e `y`), troca os valores públicos (`g^x` e `g^y`) e calcula o segredo comum `g^(xy)`.',
        },
        {
          text: '(1) g^x, g^y; (2) x, y; (3) g^(xy)',
          correct: false,
          explanation:
            'Incorreta: enviar os expoentes secretos `x, y` em claro destruiria completamente a confidencialidade da troca.',
        },
      ],
    },
    solution: '(1) x, y; (2) g^x, g^y; (3) g^(xy)',
    reasoning:
      'Geram-se expoentes privados x e y, publicam-se g^x e g^y e calcula-se o segredo comum g^(xy).',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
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
            'Incorreta: este pressuposto é essencial, pois se a chave privada de uma CA raiz for comprometida, qualquer certificado pode ser forjado.',
        },
        {
          text: 'Security of digital signature schemes',
          correct: false,
          explanation:
            'Incorreta: este pressuposto é essencial porque a validação assenta na infalsificabilidade das assinaturas na cadeia de certificados.',
        },
        {
          text: 'Accessible and trustworthy certificate revocation lists',
          correct: false,
          explanation:
            'Incorreta: este pressuposto é necessário para detetar certificados revogados antes da sua data de expiração.',
        },
        {
          text: 'Confidentiality of encryption schemes',
          correct: true,
          explanation:
            'Correta: certificados são documentos públicos validados por assinaturas digitais, pelo que a sua validação não depende de esquemas de cifragem.',
        },
      ],
    },
    solution: 'Confidentiality of encryption schemes',
    reasoning:
      'Um certificado transporta informação pública autenticada por assinatura. A validade não depende de manter o certificado confidencial.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
            'Incorreta: inverte as velocidades; a criptografia simétrica é ordens de grandeza mais rápida do que a criptografia de chave pública.',
        },
        {
          text: 'Because the message tends to be quite larger than a key, and symmetric encryption is much more efficient than public-key encryption',
          correct: true,
          explanation:
            'Correta: a cifra assimétrica tem limite de tamanho e custo elevado, pelo que protege apenas a pequena chave simétrica enquanto a cifra simétrica trata o volume de dados.',
        },
        {
          text: 'Because public-key encryption is more fragile than symmetric key encryption',
          correct: false,
          explanation:
            'Incorreta: a razão do encapsulamento de chave é desempenho e limite de tamanho de bloco, não uma suposta fragilidade da cifra de chave pública.',
        },
        {
          text: 'Because using two keys improves security',
          correct: false,
          explanation:
            'Incorreta: a segurança global fica limitada pelo elo mais fraco das duas camadas; a vantagem da cifragem híbrida é combinar distribuição fácil com velocidade.',
        },
      ],
    },
    solution:
      'Because the message tends to be quite larger than a key, and symmetric encryption is much more efficient than public-key encryption',
    reasoning:
      'A cifra simétrica é eficiente para mensagens grandes. A criptografia de chave pública protege apenas o segredo de sessão.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida',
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
            'Correta: as CRLs permitem confirmar que o certificado não foi revogado prematuramente pela CA emissora.',
        },
        {
          text: 'Secret Keys',
          correct: false,
          explanation:
            'Incorreta: chaves privadas nunca são reveladas nem usadas por quem valida um certificado.',
        },
        {
          text: 'Communication throughput',
          correct: false,
          explanation:
            'Incorreta: o débito da ligação de rede não tem qualquer relação com a validade criptográfica de um certificado.',
        },
        {
          text: 'Number of messages sent until the date of verification',
          correct: false,
          explanation:
            'Incorreta: a validade de um certificado X.509 baseia-se em datas, assinaturas, extensões e revogação, não numa contagem de mensagens.',
        },
      ],
    },
    solution: 'Certificate Revocation Lists',
    reasoning:
      'As CRLs publicam certificados revogados. A chave privada, o débito e a contagem de mensagens não são critérios de validação.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q18',
    title: 'Limites de IPSec',
    source: 'Teste 2, recurso, 2024/25, Q18; Teste 2, 2023/24, Q3.4',
    topic: 'tls-redes',
    prompt: 'Which of the following is not a benefit of using IPSec?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'IPSec prevents IP spoofing, and thus strengthens routing architecture',
          correct: false,
          explanation:
            'Incorreta: autenticar pacotes na camada de rede é um benefício reconhecido do IPsec (em especial com AH).',
        },
        {
          text: 'IPSec provides strong security to traffic crossing the firewall perimeter',
          correct: false,
          explanation:
            'Incorreta: proteger túneis entre firewalls (VPN site-to-site) é um dos principais usos do IPsec.',
        },
        {
          text: 'IPSec is transparent to application developers, behaving at the network layer',
          correct: false,
          explanation:
            'Incorreta: por atuar no sistema operativo ao nível IP, o IPsec protege aplicações sem exigir alterações no código aplicacional.',
        },
        {
          text: 'IPSec allows for fine-grained control at the application layer of the data exchanged',
          correct: true,
          explanation:
            'Correta: como opera na camada de rede de forma transparente, o IPsec não compreende a semântica da aplicação nem aplica regras granulares aplicacionais.',
        },
      ],
    },
    solution:
      'IPSec allows for fine-grained control at the application layer of the data exchanged',
    reasoning:
      'IPSec protege tráfego na camada IP e é transparente às aplicações. Regras sobre a semântica de uma aplicação exigem mecanismos dessa camada.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: o Record Protocol protege registos de dados e não serve para divulgar identidades.',
        },
        {
          text: 'Regularly notify channel liveness',
          correct: false,
          explanation:
            'Incorreta: verificar se a ligação está ativa compete à extensão Heartbeat, não ao Record Protocol.',
        },
        {
          text: 'Encrypt/decrypt messages exchanged in the channel',
          correct: true,
          explanation:
            'Correta: o TLS Record fragmenta, autentica e cifra/decifra os dados trocados usando as chaves acordadas no handshake.',
        },
        {
          text: 'Establish cryptographic material and parameters for the communication',
          correct: false,
          explanation:
            'Incorreta: negociar parâmetros e estabelecer chaves é o papel do TLS Handshake Protocol.',
        },
      ],
    },
    solution: 'Encrypt/decrypt messages exchanged in the channel',
    reasoning:
      'Record cifra e autentica os dados com os segredos estabelecidos no handshake. Não realiza o acordo inicial.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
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
            'Incorreta: ambos usam criptografia de chave pública igualmente forte; a diferença está no modelo de gestão de identidades, não na força criptográfica.',
        },
        {
          text: 'Because it is more efficient than performing the full handshake protocol',
          correct: false,
          explanation:
            'Incorreta: o SSH continua a realizar um handshake completo com troca de chaves efémeras para estabelecer a sessão.',
        },
        {
          text: 'Because SSH cannot rely on a PKI infrastructure',
          correct: false,
          explanation:
            'Incorreta: existem certificados SSH (CA SSH), embora o uso mais comum em servidores administrados seja listar diretamente chaves autorizadas.',
        },
        {
          text: 'Because users of an SSH service are often a well defined set of identities',
          correct: true,
          explanation:
            'Correta: num servidor SSH o grupo de utilizadores autorizados é normalmente pequeno e conhecido à partida, permitindo instalar as respetivas chaves públicas sem precisar de PKI global.',
        },
      ],
    },
    solution:
      'Because users of an SSH service are often a well defined set of identities',
    reasoning:
      'Num serviço SSH, o conjunto de utilizadores autorizados é frequentemente administrado previamente, permitindo instalar diretamente as chaves aceites.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssh',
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
            'Incorreta: TLS fornece confidencialidade e integridade por si próprio sobre TCP, sem precisar de IPsec por baixo.',
        },
        {
          text: 'TLS is oblivious to the routing done in IP, and IPSec is oblivious to the application logic',
          correct: true,
          explanation:
            'Correta: TLS atua acima de TCP sem interferir no encaminhamento IP, enquanto IPsec protege pacotes IP sem conhecer os protocolos de aplicação.',
        },
        {
          text: 'Both TLS and IPSec must be explicitly used by end-user applications',
          correct: false,
          explanation:
            'Incorreta: apenas TLS requer integração na aplicação (espaço de utilizador); IPsec atua no sistema operativo de forma transparente.',
        },
        {
          text: 'TLS will strengthen the routing IP architecture, while IPSec ensures fine-grained control of application security',
          correct: false,
          explanation:
            'Incorreta: inverte exatamente as propriedades de cada protocolo face às camadas onde atuam.',
        },
      ],
    },
    solution:
      'TLS is oblivious to the routing done in IP, and IPSec is oblivious to the application logic',
    reasoning:
      'TLS protege dados sem conhecer o encaminhamento IP. IPSec protege pacotes sem compreender a lógica de cada aplicação.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: a escolha entre só autenticação (AH) e cifragem+autenticação (ESP) é ortogonal à escolha entre modo transporte e modo túnel.',
        },
        {
          text: 'Transport mode only encrypts the payload data, while tunnel mode also encrypts part of the IP header',
          correct: true,
          explanation:
            'Correta na formulação simplificada da prova: em transporte mantém-se o cabeçalho IP original em claro, enquanto em túnel com ESP o cabeçalho IP original inteiro é cifrado dentro de um novo cabeçalho IP exterior.',
        },
        {
          text: 'Tunnel mode only encrypts the IP header, while transport mode encrypts the data payload',
          correct: false,
          explanation:
            'Incorreta: o modo túnel protege o pacote IP original completo (tanto o cabeçalho IP interior como o payload), e não apenas o cabeçalho.',
        },
        {
          text: 'Transport mode is used for message communication, while tunnel mode is used for key agreement',
          correct: false,
          explanation:
            'Incorreta: ambos os modos transportam dados protegidos; o acordo de chaves em IPsec é feito separadamente pelo protocolo IKE.',
        },
      ],
    },
    solution:
      'Transport mode only encrypts the payload data, while tunnel mode also encrypts part of the IP header',
    reasoning:
      'Em modo transporte protege-se apenas o payload, mantendo visível o cabeçalho IP original. Em modo túnel com ESP cifra-se o pacote IP original inteiro (incluindo todo o cabeçalho IP original) encapsulado sob um novo cabeçalho IP exterior (a expressão "part of the IP header" na opção é uma simplificação de exame para distinguir o cabeçalho interior protegido do cabeçalho exterior visível). O tratamento exato depende de AH ou ESP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: uma política restritiva não enumera motivos de bloqueio caso a caso; bloqueia por omissão tudo o que não corresponda a uma regra de permissão.',
        },
        {
          text: 'Specification of the firewall must be of the messages that are disallowed. Everything else is allowed',
          correct: false,
          explanation:
            'Incorreta: descreve uma política permissiva (*default-allow*), o oposto de restritiva.',
        },
        {
          text: 'Specification of the firewall must be of the messages that are allowed. Everything else is blocked',
          correct: true,
          explanation:
            'Correta: uma firewall restritiva (*default-deny*) autoriza apenas os fluxos explicitamente listados e bloqueia todo o restante tráfego.',
        },
        {
          text: 'Specification of the firewall requires minute detail over the reasoning for specific messages to be allowed',
          correct: false,
          explanation:
            'Incorreta: as regras definem critérios técnicos de permissão (IP, porta, protocolo), não justificações detalhadas em texto.',
        },
      ],
    },
    solution:
      'Specification of the firewall must be of the messages that are allowed. Everything else is blocked',
    reasoning:
      'Default deny enumera o permitido e bloqueia o restante. Enumerar apenas o proibido é default allow.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q25',
    title: 'Vantagens de zombies',
    source: 'Teste 2, recurso, 2024/25, Q25; Teste 2, 2023/24, Q4.1',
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
            'Incorreta: delegar o processamento e a largura de banda a máquinas comprometidas é uma vantagem real das botnets.',
        },
        {
          text: 'Zombie servers allow the attacker to scale its attack, by using multiple machines',
          correct: false,
          explanation:
            'Incorreta: multiplicar o volume de tráfego com milhares de máquinas (DDoS) é a vantagem principal dos zombies.',
        },
        {
          text: 'Zombie servers allow an attacker to perform IP spoofing attacks',
          correct: true,
          explanation:
            'Correta: falsificar o IP de origem faz-se diretamente com *raw sockets* e não requer máquinas zombie (pelo contrário, muitos zombies usam os seus próprios IPs válidos).',
        },
        {
          text: 'Zombie servers allow the attacker to hide the original source of the attack',
          correct: false,
          explanation:
            'Incorreta: usar camadas intermédias de máquinas comprometidas (handlers/agents) dificulta de facto atribuir o ataque ao autor original.',
        },
      ],
    },
    solution: 'Zombie servers allow an attacker to perform IP spoofing attacks',
    reasoning:
      'Zombies distribuem carga, aumentam escala e dificultam atribuir a origem. Falsificar IP não depende da existência de zombies.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q26',
    title: 'Ataque de dicionário',
    source: 'Teste 2, recurso, 2024/25, Q26',
    topic: 'seguranca-web',
    prompt: 'Which of the following constitutes a dictionary attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A dictionary of system specifications is used to map firewall and IDS criteria, and support possible attacks',
          correct: false,
          explanation:
            'Incorreta: mapear especificações de rede ou defesas é reconhecimento de sistema, não um ataque de dicionário a palavras-passe.',
        },
        {
          text: 'A dictionary of vulnerabilities is used to assess the strength of a system, and used to produce an exploit',
          correct: false,
          explanation:
            'Incorreta: consultar catálogos de vulnerabilidades (como CVEs) é análise de vulnerabilidades, não ataque de dicionário.',
        },
        {
          text: 'A dictionary of possible keys is used to attempt to decrypt public signatures',
          correct: false,
          explanation:
            'Incorreta: assinaturas digitais não se “decifram” com dicionários de palavras comuns; têm chaves privadas de alta entropia.',
        },
        {
          text: 'A dictionary of input/output pairs of hash functions is pre-computed, and used to match with hash values extracted from a compromised database',
          correct: true,
          explanation:
            'Correta: testar listas de palavras-passe prováveis (incluindo tabelas pré-computadas contra hashes sem sal) permite descobrir credenciais após fuga da base de dados.',
        },
      ],
    },
    solution:
      'A dictionary of input/output pairs of hash functions is pre-computed, and used to match with hash values extracted from a compromised database',
    reasoning:
      'O atacante experimenta palavras-passe candidatas e compara hashes. A pré-computação é uma variante; salts únicos obrigam a refazer trabalho por salt.',
    explanation: '/cadeiras/fsi/criptografia/#armazenamento-de-palavras-passe',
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
            'Incorreta: enviar um pacote a um endereço de broadcast para multiplicar refletores (como em Smurf) é uma técnica específica de reflexão, enquanto amplificação define-se pela razão de tamanho resposta/pedido.',
        },
        {
          text: 'Forcing authentication protocols to respond n times to messages m',
          correct: false,
          explanation:
            'Incorreta: não se limita a protocolos de autenticação nem a repetir exatamente a mesma mensagem.',
        },
        {
          text: 'Having a size m message produce a response of size n >> m',
          correct: true,
          explanation:
            'Correta: há amplificação quando um pedido pequeno de tamanho `m` desencadeia uma resposta muito maior de tamanho `n >> m` (por exemplo em DNS, NTP ou Memcached).',
        },
        {
          text: 'Having a message m produced by a set of n machines, allowing victims to receive messages of size m · n',
          correct: false,
          explanation:
            'Incorreta: somar tráfego de `n` máquinas comprometidas é distribuição (DDoS), não amplificação por pedido.',
        },
      ],
    },
    solution: 'Having a size m message produce a response of size n >> m',
    reasoning:
      'Uma mensagem pequena de tamanho m provoca uma resposta muito maior n. É diferente de distribuir o ataque por várias máquinas.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2025-resit-q28',
    title: 'Base rate fallacy',
    source: 'Teste 2, recurso, 2024/25, Q28',
    topic: 'tls-redes',
    prompt:
      'Why is the base rate fallacy important to assess the efficacy of anomaly-detection based IDS systems?\n\nA. One expects the overwhelming majority of traffic to be benign, so the true positive rate for identifying attacks must be extremely high\nB. One expects the overwhelming majority of traffic to be benign, so the true negative rate for identifying attacks must be extremely high\nC. Anomaly-based IDS systems are used to monitor highly sensitive systems, so the rate for correctly identifying attacks must be extremely high\nD. One expects the overwhelming majority of traffic to be benign, so both true positive and true negative rates must be extremely high',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei B como a condição ligada aos falsos positivos (taxa de verdadeiros negativos muito elevada) e distingui-a da opção A assinalada na grelha.',
        'Expliquei numericamente por que, sendo os ataques raros, mesmo uma taxa pequena de falsos positivos gera muitos mais falsos alarmes do que alertas reais.',
      ],
    },
    solution:
      'A grelha da prova assinala A, mas a taxa base exige controlar sobretudo os falsos positivos: como o tráfego benigno é muito mais frequente, uma pequena fração dele pode gerar mais alertas do que os ataques reais. Isso corresponde a B, uma taxa de verdadeiros negativos muito elevada. A taxa de verdadeiros positivos também importa, mas não resolve por si só este problema. Por exemplo, com 10 ataques em 10 000 eventos, detetar os 10 ataques e sinalizar 1% dos 9990 eventos benignos produz cerca de 100 falsos alertas.',
    explanation: '/cadeiras/fsi/defesa-redes/#o-problema-da-taxa-base',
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
            'Incorreta: a assinatura diz respeito à autenticidade/não repúdio, não à quebra da confidencialidade da cifra de substituição.',
        },
        {
          text: 'The size of the key space is too small. We can brute-force to find the correct key',
          correct: false,
          explanation:
            'Incorreta: uma substituição monoalfabética geral tem $26! \\approx 2^{88}$ chaves possíveis, mas cai rapidamente sem força bruta por análise de frequências.',
        },
        {
          text: 'The ciphertext will reveal patterns in letters, which can be used to infer information',
          correct: true,
          explanation:
            'Correta: uma substituição fixa preserva frequências de letras, bigramas e repetições, permitindo análise estatística do criptograma.',
        },
        {
          text: 'This scheme is impossible to decipher',
          correct: false,
          explanation:
            'Incorreta: sendo uma permutação bijetiva do alfabeto, quem conhece a chave inverte facilmente a substituição.',
        },
      ],
    },
    solution:
      'The ciphertext will reveal patterns in letters, which can be used to infer information',
    reasoning:
      'Uma substituição fixa conserva padrões e frequências das letras, permitindo análise estatística.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-clássicas',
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
            'Correta: um IV novo e imprevisível altera a entrada do primeiro bloco e propaga a diferença por todo o encadeamento CBC.',
        },
        {
          text: 'The resulting ciphertexts will always be different',
          correct: false,
          explanation:
            'Incorreta: se o mesmo IV for reutilizado com a mesma chave e mensagem, o modo CBC comporta-se de forma determinística e gera o mesmo criptograma.',
        },
        {
          text: 'The resulting ciphertexts will always be the same',
          correct: false,
          explanation:
            'Incorreta: isso só acontece se o IV for repetido; com IVs distintos, os criptogramas diferem.',
        },
        {
          text: 'If we use the same IV value, the resulting ciphertexts are different',
          correct: false,
          explanation:
            'Incorreta: com a mesma chave, mensagem e IV, todas as operações são determinísticas e produzem exatamente o mesmo criptograma.',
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
    prompt: 'What states the Kerckhoffs principle?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cryptographic algorithms must be thoroughly analysed before being used',
          correct: false,
          explanation:
            'Incorreta: a análise pública rigorosa é uma boa prática possibilitada por algoritmos abertos, mas não o enunciado do princípio de Kerckhoffs.',
        },
        {
          text: 'All cryptographic algorithms must only be designed by certified experts',
          correct: false,
          explanation:
            'Incorreta: o princípio não trata de certificação de autores, mas sim de não depender do sigilo do algoritmo.',
        },
        {
          text: 'No cryptographic algorithm can be publicly revealed',
          correct: false,
          explanation:
            'Incorreta: afirma o exato oposto (segurança por obscuridade), que o princípio de Kerckhoffs rejeita.',
        },
        {
          text: 'All cryptographic algorithms must be public. The only secret information is the key',
          correct: true,
          explanation:
            'Correta: a segurança de um criptossistema não deve depender de ocultar o algoritmo, assentando apenas no segredo da chave.',
        },
      ],
    },
    solution:
      'All cryptographic algorithms must be public. The only secret information is the key',
    reasoning:
      'A segurança deve manter-se com o algoritmo conhecido; o segredo essencial é a chave.',
    explanation:
      '/cadeiras/fsi/criptografia/#princípio-de-kerckhoffs-e-modelos-de-ataque',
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
        'Defini distribuição uniforme como todas as cadeias de bits possíveis terem exatamente a mesma probabilidade ($1/2^n$).',
        'Expliquei por que C (probabilidade marginal $1/2$ por bit) é condição necessária mas não suficiente sem independência entre bits, e por que padrões como `00000` também podem ocorrer (eliminando D).',
      ],
    },
    solution:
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
            'Incorreta: esse trio define um esquema de assinaturas digitais, não um esquema de cifragem.',
        },
        {
          text: 'Key Generation, Encryption, Validation',
          correct: false,
          explanation:
            'Incorreta: falta a operação inversa de decifragem; validação por si só não recupera a mensagem cifrada.',
        },
        {
          text: 'Transmission, Encryption, Decryption',
          correct: false,
          explanation:
            'Incorreta: a transmissão pertence à camada de comunicação, enquanto a geração de chaves é parte formal do esquema criptográfico.',
        },
        {
          text: 'Key Generation, Encryption, Decryption',
          correct: true,
          explanation:
            'Correta: formalmente um esquema de cifragem é definido pelos três algoritmos `(Gen, Enc, Dec)`.',
        },
      ],
    },
    solution: 'Key Generation, Encryption, Decryption',
    reasoning:
      'Uma cifra inclui geração de chaves, cifragem e decifragem. Assinatura pertence a outra interface criptográfica.',
    explanation: '/cadeiras/fsi/criptografia/#visão-geral-das-primitivas',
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
            'Incorreta: uma função constante teria colisões triviais entre quaisquer duas entradas diferentes.',
        },
        {
          text: 'It is impossible for there to exist two values m1 ≠ m2, for which H(m1) = H(m2)',
          correct: false,
          explanation:
            'Incorreta: como o domínio é maior do que o contradomínio de tamanho fixo, colisões existem inevitavelmente pelo princípio do pombal.',
        },
        {
          text: 'It is computationally unfeasible to find two values m1 ≠ m2, for which H(m1) = H(m2)',
          correct: true,
          explanation:
            'Correta: resistência a colisões é uma garantia computacional; embora colisões existam, encontrá-las exige esforço impraticável (cerca de $2^{n/2}$ avaliações pelo ataque do aniversário).',
        },
        {
          text: 'H is resistant to man-in-the-middle attacks',
          correct: false,
          explanation:
            'Incorreta: uma função de hash sem chave não impede um MitM de substituir simultaneamente os dados e o respetivo hash.',
        },
      ],
    },
    solution:
      'It is computationally unfeasible to find two values m1 ≠ m2, for which H(m1) = H(m2)',
    reasoning:
      'Colisões existem. Resistência significa que é computacionalmente inviável encontrar duas entradas distintas com a mesma saída.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Correta: esta é a afirmação falsa; um MAC / hash com chave autentica a mensagem mas é enviado junto do conteúdo sem o cifrar.',
        },
        {
          text: 'Keyed hash functions can be used to protect the integrity of messages',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, pois qualquer alteração em `m` invalida a etiqueta `H(k, m)`.',
        },
        {
          text: 'Keyed hash functions protect against forgeries, since to produce an output one requires the key k',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, porque sem conhecer a chave secreta `k` um atacante não consegue forjar etiquetas válidas.',
        },
        {
          text: 'Keyed hash functions are used in combination with encryption schemes to produce authenticated encryption schemes',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, como acontece na composição Encrypt-then-MAC (ex.: AES-CTR + HMAC-SHA-256).',
        },
      ],
    },
    solution:
      'Keyed hash functions can be used to protect the confidentiality of data',
    reasoning:
      'Um MAC autentica mensagens e deteta alterações. Não esconde o conteúdo; a confidencialidade exige cifra.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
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
            'Incorreta: funções de hash criptográficas não preservam monotonicidade nem ordem numérica entre entradas e saídas.',
        },
        {
          text: 'H(m1) ≈ H(m2), i.e. they are similar',
          correct: false,
          explanation:
            'Incorreta: pelo efeito avalanche, alterar um único bit da entrada muda em média cerca de metade dos bits do resumo.',
        },
        {
          text: 'H(m1) and H(m2) have no correlation',
          correct: true,
          explanation:
            'Correta: o efeito avalanche faz com que duas entradas separadas por um único bit produzam saídas estatisticamente independentes e sem correlação.',
        },
        {
          text: 'H(m1) = H(m2)',
          correct: false,
          explanation:
            'Incorreta: produzir o mesmo resumo para entradas distintas seria uma colisão trivial, violando a resistência a colisões.',
        },
      ],
    },
    solution: 'H(m1) and H(m2) have no correlation',
    reasoning:
      'Mensagens próximas não devem produzir hashes relacionados de forma previsível. A ordem numérica das entradas não é conservada.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Incorreta: inverte exatamente todos os quatro pares entre paradigma simétrico e assimétrico.',
        },
        {
          text: '1 − B| 2 − B| 3 − B| 4 − A',
          correct: false,
          explanation:
            'Incorreta: classifica erradamente AES-CTR como criptografia de chave pública (`1 − B`).',
        },
        {
          text: '1 − A| 2 − B| 3 − B| 4 − A',
          correct: true,
          explanation:
            'Correta: AES-CTR (1) e HMAC (4) usam chave simétrica (`A`), enquanto RSA-OAEP (2) e Diffie-Hellman (3) pertencem à chave pública (`B`).',
        },
        {
          text: '1 − A| 2 − A| 3 − B| 4 − A',
          correct: false,
          explanation:
            'Incorreta: classifica erradamente RSA-OAEP como criptografia simétrica (`2 − A`).',
        },
      ],
    },
    solution: '1 − A| 2 − B| 3 − B| 4 − A',
    reasoning:
      'AES e HMAC são simétricos; RSA e Diffie-Hellman pertencem ao paradigma de chave pública.',
    explanation: '/cadeiras/fsi/criptografia/#visão-geral-das-primitivas',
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
            'Incorreta: cada primitiva garante integridade por si só no respetivo paradigma, não sendo obrigatório combinar ambas.',
        },
        {
          text: 'Digital signatures are a more powerful method to ensure message integrity than MACs',
          correct: false,
          explanation:
            'Incorreta: assinaturas acrescentam verificação pública e não repúdio, mas a relação estrutural principal pedida é corresponderem ao mesmo papel em paradigmas distintos (assimétrico vs simétrico).',
        },
        {
          text: 'Both are methods to ensure message integrity, in different paradigms',
          correct: true,
          explanation:
            'Correta: MACs garantem integridade/autenticidade no paradigma simétrico (chave partilhada) e assinaturas digitais no paradigma de chave pública.',
        },
        {
          text: 'Both allow for the encryption of messages, in different paradigms',
          correct: false,
          explanation:
            'Incorreta: nem MACs nem assinaturas digitais cifram mensagens para confidencialidade.',
        },
      ],
    },
    solution:
      'Both are methods to ensure message integrity, in different paradigms',
    reasoning:
      'Ambos oferecem integridade. O MAC usa uma chave partilhada; a assinatura usa uma privada e é verificável publicamente.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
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
            'Incorreta: `c2` foi cifrado com `pk`, pelo que só pode ser decifrado com a chave privada `sk` e nunca com `pk`.',
        },
        {
          text: 'm ← Dec(sk,c1,c2)',
          correct: false,
          explanation:
            'Incorreta: omite o passo em duas fases (primeiro recuperar `k` com `sk` a partir de `c2` e depois usar `k` para decifrar `c1`).',
        },
        {
          text: 'k ← Dec(sk,c2); m ← Dec(k,c1)',
          correct: true,
          explanation:
            'Correta: o destinatário usa a chave privada `sk` para desembrulhar `k` de `c2` e aplica depois essa chave simétrica `k` para decifrar o corpo `c1`.',
        },
        {
          text: 'k ← Dec(sk,c1); m ← Dec(c1,c2)',
          correct: false,
          explanation:
            'Incorreta: troca `c1` com `c2`, tentando decifrar o corpo simétrico com `sk` e usar o criptograma `c1` como chave.',
        },
      ],
    },
    solution: 'k ← Dec(sk,c2); m ← Dec(k,c1)',
    reasoning:
      'A privada recupera a chave de sessão em c2; essa chave simétrica decifra o corpo c1.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-q1-12',
    title: 'RSA determinístico',
    source: 'Teste 2, 2023/24, Q1.12',
    topic: 'criptografia-assimetrica',
    prompt:
      'RSA cannot be used directly for encryption, for many reasons. Which of these sentences is a correct reason for this?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the factorization of the RSA modulus is a simple problem by itself',
          correct: false,
          explanation:
            'Incorreta: fatorizar um módulo RSA grande continua a ser computacionalmente difícil em computadores clássicos.',
        },
        {
          text: 'The RSA problem is computed over numbers, but many times messages are bit-strings',
          correct: false,
          explanation:
            'Incorreta: converter cadeias de bits em inteiros é trivial; o problema de segurança é o determinismo, a maleabilidade e o limite de tamanho.',
        },
        {
          text: 'RSA is not randomized, and thus the encryption of two equal messages will produce two equal ciphertexts',
          correct: true,
          explanation:
            'Correta: sem aleatorização (como RSA-OAEP), cifrar a mesma mensagem dá sempre o mesmo criptograma, permitindo testar candidatos com a chave pública.',
        },
        {
          text: 'Because there is no way to invert it, i.e. retrieve the original message',
          correct: false,
          explanation:
            'Incorreta: RSA é uma função com alçapão invertível precisamente através do expoente privado `d`.',
        },
      ],
    },
    solution:
      'RSA is not randomized, and thus the encryption of two equal messages will produce two equal ciphertexts',
    reasoning:
      'RSA puro é determinístico: cifrar novamente a mesma mensagem dá o mesmo resultado. Um esquema como RSA-OAEP acrescenta padding seguro.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#rsa-na-prática-e-oaep',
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
            'Incorreta: `g^x` e `g^y` são geralmente diferentes (pois `x ≠ y`) e além disso circularam em claro pela rede.',
        },
        {
          text: 'Alice can compute g^(xy), and send this to Bob',
          correct: false,
          explanation:
            'Incorreta: enviar `g^(xy)` pela rede exporia o segredo partilhado a qualquer observador passivo.',
        },
        {
          text: 'Alice can compute Y^g, Bob can compute X^g, which are both XY^g',
          correct: false,
          explanation:
            'Incorreta: elevar ao gerador `g` produz valores diferentes (`g^(yg)` vs `g^(xg)`), que nem sequer coincidem nem usam os expoentes secretos.',
        },
        {
          text: 'Alice can compute Y^x, Bob can compute X^y, which are both g^(xy)',
          correct: true,
          explanation:
            'Correta: como $(g^y)^x = g^{xy} = (g^x)^y$, ambos derivam localmente o mesmo segredo sem nunca o transmitir pela rede.',
        },
      ],
    },
    solution:
      'Alice can compute Y^x, Bob can compute X^y, which are both g^(xy)',
    reasoning:
      'Alice calcula (g^y)^x e Bob calcula (g^x)^y. Ambos obtêm g^(xy) sem transmitir o segredo.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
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
            'Correta: a hora do dia repete-se diariamente e mantém-se igual durante 60 minutos, permitindo repetir mensagens nessa janela.',
        },
        {
          text: 'Use the current millisecond as nonce',
          correct: false,
          explanation:
            'Incorreta na chave da prova (embora sob alta cadência de mensagens ainda possa haver colisões no mesmo milissegundo sem controlo de duplicados).',
        },
        {
          text: 'Use a large random value as nonce',
          correct: false,
          explanation:
            'Incorreta: um valor aleatório grande (ex.: 128 bits) é um mecanismo padrão para nonces únicos e imprevisíveis.',
        },
        {
          text: 'Start with 0 as nonce, and increase it every time a message is sent',
          correct: false,
          explanation:
            'Incorreta: um contador estritamente crescente é válido para impedir replay em sequências autenticadas (mas por ser previsível não substitui um desafio aleatório em desafio-resposta).',
        },
      ],
    },
    solution: 'Use the current hour of the day as nonce',
    reasoning:
      'A hora repete-se e não distingue mensagens durante uma hora. Nonces não devem ser reutilizados; timestamps precisam de resolução suficiente e controlo de repetidos. Duas nuances importantes: o milissegundo atual ainda pode colidir sob taxas elevadas de mensagens, e um contador previsível (`0, 1, 2, ...`) serve para evitar replay em mensagens autenticadas mas não substitui um desafio imprevisível num protocolo desafio-resposta.',
    explanation:
      '/cadeiras/fsi/protocolos-seguranca/#desafio-resposta-e-frescura',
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
            'Incorreta: um certificado X.509 nunca inclui a chave privada (*secret key*), que permanece guardada apenas pelo titular.',
        },
        {
          text: 'Subject, Issuer, Public Key and Validity',
          correct: true,
          explanation:
            'Correta: são os campos centrais que ligam a identidade do titular à sua chave pública, identificando o emissor e o intervalo de validade (além do n.º de série, extensões e assinatura da CA).',
        },
        {
          text: 'Subject, Issuer and Validity',
          correct: false,
          explanation:
            'Incorreta: omite a chave pública, que é justamente o elemento que o certificado visa autenticar.',
        },
        {
          text: 'Subject, Serial number, Firewall configuration and TLS version',
          correct: false,
          explanation:
            'Incorreta: certificados X.509 não guardam configurações de firewall nem versões de TLS negociadas dinamicamente.',
        },
      ],
    },
    solution: 'Subject, Issuer, Public Key and Validity',
    reasoning:
      'O certificado associa identidade e chave pública, com emissor e validade. A chave privada não é publicada no certificado.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
            'Incorreta: quem estabelece o canal seguro são protocolos como TLS, que usam a PKI para autenticar chaves públicas (e não o contrário).',
        },
        {
          text: 'PKI maintains peer-to-peer exchanged secret keys, which then can be used for encryption',
          correct: false,
          explanation:
            'Incorreta: a PKI gere certificados de chaves públicas, não chaves secretas simétricas trocadas par-a-par.',
        },
        {
          text: 'PKI maintains the technological infrastructure used to transmit messages between participants',
          correct: false,
          explanation:
            'Incorreta: a PKI não encaminha nem transporta mensagens de rede; emite, distribui e revoga certificados de identidade.',
        },
        {
          text: 'PKI validates the authenticity of keys to be used in public-key cryptographic algorithms',
          correct: true,
          explanation:
            'Correta: a PKI resolve o problema de confiar na ligação entre uma entidade e a sua chave pública através de cadeias de certificação assinadas.',
        },
      ],
    },
    solution:
      'PKI validates the authenticity of keys to be used in public-key cryptographic algorithms',
    reasoning:
      'A PKI autentica a associação entre identidades e chaves públicas através de certificados e cadeias de confiança.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
            'Correta: o handshake autentica o servidor (e opcionalmente o cliente), negocia algoritmos e deriva as chaves de sessão.',
        },
        {
          text: 'To send critical and management alert messages, and log the behavior of the communication channel',
          correct: false,
          explanation:
            'Incorreta: sinalizar erros e fecho de ligação (`close_notify`) pertence ao TLS Alert Protocol, não ao Handshake.',
        },
        {
          text: 'To encapsulate payload messages using encryption and message authentication codes',
          correct: false,
          explanation:
            'Incorreta: fragmentar, cifrar e autenticar os dados de aplicação compete ao TLS Record Protocol.',
        },
        {
          text: 'To frequently ping the participants, and thus ensure liveness of the communication channel',
          correct: false,
          explanation:
            'Incorreta: verificar se a outra ponta continua ativa corresponde à extensão Heartbeat.',
        },
      ],
    },
    solution:
      'Authenticate the participants and exchange cryptographic material, to be later used in the communication',
    reasoning:
      'O handshake autentica conforme o modo e estabelece parâmetros e segredos. Record protege os dados; Alert sinaliza erros.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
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
            'Correta: AH fornece apenas autenticação e integridade (incluindo campos imutáveis do cabeçalho IP), enquanto ESP fornece confidencialidade e pode fornecer também integridade/autenticação.',
        },
        {
          text: 'AH and ESP ensure similar levels of security, but authentication of participants is done differently',
          correct: false,
          explanation:
            'Incorreta: a diferença central é que AH não cifra os dados (não dá confidencialidade), ao contrário de ESP.',
        },
        {
          text: 'ESP ensures integrity of payloads, while AH ensures confidentiality and integrity',
          correct: false,
          explanation:
            'Incorreta: inverte os dois protocolos; AH não oferece confidencialidade.',
        },
        {
          text: 'AH ensures integrity of payloads, while ESP ensures confidentiality but not integrity',
          correct: false,
          explanation:
            'Incorreta: ESP também suporta integridade e autenticação (em modo AEAD ou com MAC), sendo a opção preferida na prática.',
        },
      ],
    },
    solution:
      'AH ensures integrity of payloads, while ESP ensures confidentiality and integrity',
    reasoning:
      'AH oferece integridade e autenticação, sem confidencialidade. ESP pode oferecer confidencialidade e integridade conforme a configuração.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Correta: o TLS integra-se na aplicação (acima do transporte) sem controlar o encaminhamento IP, ao passo que o IPsec é transparente às aplicações.',
        },
        {
          text: 'The protocol ensures secure communication between two participants',
          correct: false,
          explanation:
            'Incorreta: esta afirmação é verdadeira tanto para TLS como para IPsec.',
        },
        {
          text: 'The protocol allows for a more robust routing architecture, while oblivious to application-level behavior',
          correct: false,
          explanation:
            'Incorreta: descreve o IPsec (camada de rede), não o TLS.',
        },
        {
          text: 'The protocol is resilient against replay attacks, and forgery of messages by attackers',
          correct: false,
          explanation:
            'Incorreta: ambos os protocolos incluem números de sequência e autenticação contra replay e falsificação.',
        },
      ],
    },
    solution:
      'The protocol allows for fine-grained control of application security, while oblivious to security mechanisms at the network layer',
    reasoning:
      'TLS protege as ligações de aplicações sem proteger o encaminhamento IP. IPSec trabalha na camada de rede.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: descreve um filtro de pacotes de camada de rede/transporte, não um proxy de aplicação.',
        },
        {
          text: 'Exists at the application layer, requires complex configuration, allows for coarse-grained security control',
          correct: false,
          explanation:
            'Incorreta: o proxy de aplicação existe precisamente para oferecer controlo fino (*fine-grained*) sobre os comandos e conteúdo do protocolo, não controlo grosseiro.',
        },
        {
          text: 'Exists at the application layer, requires simple configuration, allows for fine-grained security control',
          correct: false,
          explanation:
            'Incorreta: como exige suporte e regras específicas por protocolo de aplicação, a sua configuração e manutenção são mais complexas do que as de um filtro de pacotes.',
        },
        {
          text: 'Exists at the application layer, requires complex configurations, allows for fine-grained security control',
          correct: true,
          explanation:
            'Correta: um proxy atua na camada de aplicação, requer configuração dedicada por protocolo e permite políticas muito granulares.',
        },
      ],
    },
    solution:
      'Exists at the application layer, requires complex configurations, allows for fine-grained security control',
    reasoning:
      'O proxy interpreta a aplicação e permite regras detalhadas, exigindo configuração específica e mais complexa.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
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
        'Descrevi SYN spoofing/flood como o envio de pacotes TCP SYN com IP forjado para esgotar a tabela de ligações semiabertas do servidor.',
        'Assinalei a gralha da prova na opção B (escreveu TLS em vez de TCP) e justifiquei por que A, C e D descrevem outros ataques.',
      ],
    },
    solution:
      'O mecanismo esgota ligações TCP semiabertas com SYNs. A alternativa que fala em TLS tem uma gralha: o protocolo visado é TCP, não TLS. Nenhuma opção está literalmente correta.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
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
            'Correta: o HIDS observa chamadas de sistema, registos e dados já decifrados na máquina, mas não vê o padrão global de tráfego entre múltiplos hosts da rede.',
        },
        {
          text: 'Network-based IDS behaves like a Host-based IDS, but has additional network-level context for the exchanged messages',
          correct: false,
          explanation:
            'Incorreta: o NIDS não tem acesso aos processos internos, ficheiros locais nem ao payload cifrado visível no host.',
        },
        {
          text: 'Better control of network-level security, sacrificing security that depends on application context',
          correct: false,
          explanation:
            'Incorreta: descreve o NIDS face ao HIDS, invertendo exatamente o sentido da pergunta.',
        },
        {
          text: 'Host-Based IDS can immediately detect ongoing attacks, while Network-based IDS can only log attacks for later analysis',
          correct: false,
          explanation:
            'Incorreta: tanto HIDS como NIDS podem gerar alertas em tempo real; a diferença principal é o ponto de observação (host vs rede).',
        },
      ],
    },
    solution:
      'Better control of application-level security, sacrificing security that depends on network context',
    reasoning:
      'O IDS no host vê processos, ficheiros e contexto local. O IDS de rede vê o tráfego e o contexto entre máquinas.',
    explanation: '/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids',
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
            'Incorreta: regras de filtragem de rede não quebram os algoritmos criptográficos usados pelas aplicações.',
        },
        {
          text: 'Incorrect firewall configurations allow for IP spoofing attacks',
          correct: false,
          explanation:
            'Incorreta: o risco característico de uma política *default-deny* mal configurada é bloquear tráfego legítimo, não causar IP spoofing.',
        },
        {
          text: 'Incorrect firewall configurations lead to a loss of service availability',
          correct: true,
          explanation:
            'Correta: numa política restritiva (*default-deny*), omitir ou errar uma regra de permissão bloqueia serviços legítimos e reduz a disponibilidade.',
        },
        {
          text: 'Incorrect firewall configurations lead to unrecognized services interacting with the system',
          correct: false,
          explanation:
            'Incorreta: deixar passar serviços não reconhecidos é o risco típico de uma política permissiva (*default-allow*), não restritiva.',
        },
      ],
    },
    solution:
      'Incorrect firewall configurations lead to a loss of service availability',
    reasoning:
      'Default deny bloqueia tudo o que não foi autorizado. Esquecer um serviço legítimo pode retirar disponibilidade.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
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
            'Incorreta: identificar padrões repetidos e cabeçalhos frequentes explora regularidades estatísticas do texto em claro.',
        },
        {
          text: 'Matching the most frequent letters in the language to those in the ciphertext',
          correct: false,
          explanation:
            'Incorreta: associar frequências de monogramas do idioma às do criptograma é a técnica básica da análise de frequências.',
        },
        {
          text: 'Brute forcing the key by trying all different possibilities',
          correct: true,
          explanation:
            'Correta: testar exaustivamente todas as chaves possíveis é um ataque de força bruta, não um ataque estatístico de frequências.',
        },
        {
          text: 'Matching bigrams and trigrams in the language common to those in the ciphertext',
          correct: false,
          explanation:
            'Incorreta: comparar bigramas e trigramas frequentes faz parte direta da análise de frequências.',
        },
      ],
    },
    solution: 'Brute forcing the key by trying all different possibilities',
    reasoning:
      'Análise de frequência explora padrões estatísticos. Experimentar todas as chaves é força bruta.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-clássicas',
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
            'Correta: o AES é uma cifra de bloco de 128 bits que, combinada com um modo seguro (CBC, CTR, GCM), cifra mensagens de tamanho arbitrário.',
        },
        {
          text: 'An encryption scheme that ensures message confidentiality and integrity',
          correct: false,
          explanation:
            'Incorreta: o AES isolado não fornece integridade; para isso precisa de um modo autenticado (como AES-GCM) ou de um MAC.',
        },
        {
          text: 'A scheme that ensures message authentication and verification',
          correct: false,
          explanation:
            'Incorreta: o AES é uma cifra de bloco para confidencialidade, não um esquema de assinatura ou MAC por si só.',
        },
        {
          text: 'A cipher scheme that can be used standalone to securely encrypt communications',
          correct: false,
          explanation:
            'Incorreta: usado isoladamente bloco a bloco (ECB), o AES é determinístico e revela padrões de blocos iguais.',
        },
      ],
    },
    solution:
      'A block cipher scheme, which can be combined with modes of operation to enable symmetric encryption',
    reasoning:
      'AES é uma cifra por blocos. Um modo seguro permite tratar mensagens completas; AES isolado não oferece integridade.',
    explanation: '/cadeiras/fsi/criptografia/#cifras-de-bloco-des-e-aes',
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
            'Incorreta: falha logo no primeiro bit (`0 XOR 1 = 1`, e não `0`).',
        },
        {
          text: '101101',
          correct: false,
          explanation:
            'Incorreta: erra os bits centrais onde os dois operandos coincidem (`1 XOR 1 = 0` e `0 XOR 0 = 0`).',
        },
        {
          text: '000000',
          correct: false,
          explanation:
            'Incorreta: o XOR só daria tudo zeros se a mensagem fosse exatamente igual à chave.',
        },
        {
          text: '100001',
          correct: true,
          explanation:
            'Correta: aplicando XOR posição a posição a `011010` e `111011` obtém-se `100001` (só o primeiro e o último bit diferem).',
        },
      ],
    },
    solution: '100001',
    reasoning: '011010 XOR 111011 = 100001, comparando cada par de bits.',
    explanation: '/cadeiras/fsi/criptografia/#one-time-pad',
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
            'Incorreta: bits de segurança medem complexidade em número de operações ($2^{128}$), não tempo em anos.',
        },
        {
          text: 'The best attack to break the scheme requires 128 steps',
          correct: false,
          explanation:
            'Incorreta: 128 passos seriam triviais para qualquer computador; a escala é exponencial ($2^{128}$).',
        },
        {
          text: 'The best attack to break the scheme requires 2^128 steps',
          correct: true,
          explanation:
            'Correta: ter 128 bits de segurança significa que o melhor ataque conhecido exige aproximadamente $2^{128}$ operações.',
        },
        {
          text: 'The scheme can only use keys of at most 128 bits',
          correct: false,
          explanation:
            'Incorreta: esquemas podem usar chaves muito maiores (ex.: RSA-3072 ou ECC-256) para atingir cerca de 128 bits de segurança.',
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
          text: 'Encrypted messages are sent in both directions',
          correct: false,
          explanation:
            'Incorreta: cifragem bidirecional também é possível com chave pública; “simétrica” refere-se à chave, não à direção do tráfego.',
        },
        {
          text: 'Messages are always authenticated',
          correct: false,
          explanation:
            'Incorreta: cifras simétricas básicas (como CBC ou CTR sem MAC) garantem apenas confidencialidade, não autenticação.',
        },
        {
          text: 'Encryption and decryption algorithms are the same',
          correct: false,
          explanation:
            'Incorreta: em esquemas como AES-CBC o algoritmo de decifragem usa transformações inversas distintas das da cifragem.',
        },
        {
          text: 'Both participants use the same key to encrypt/decrypt',
          correct: true,
          explanation:
            'Correta: na criptografia simétrica emissor e destinatário partilham a mesma chave secreta para cifrar e decifrar.',
        },
      ],
    },
    solution: 'Both participants use the same key to encrypt/decrypt',
    reasoning:
      'Ambos usam o mesmo segredo para cifrar e decifrar. As duas operações não têm de usar o mesmo algoritmo.',
    explanation: '/cadeiras/fsi/criptografia/#visão-geral-das-primitivas',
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
            'Incorreta: a construção Merkle-Damgård processa entradas de tamanho arbitrário dividindo-as em blocos com padding.',
        },
        {
          text: 'Hash functions using the sponge are more efficient than the ones using MD',
          correct: false,
          explanation:
            'Incorreta: em software clássico SHA-2 (MD) é frequentemente tão rápido ou mais rápido do que SHA-3 (sponge); a flexibilidade vem do tamanho de saída.',
        },
        {
          text: 'The sponge construction allows for hash outputs of variable size',
          correct: true,
          explanation:
            'Correta: na fase *squeeze* da construção sponge (como SHAKE em SHA-3) pode extrair-se o número de bits de saída pretendido, ao contrário do tamanho fixo de MD.',
        },
        {
          text: 'The security of the MD construction is broken',
          correct: false,
          explanation:
            'Incorreta: embora MD5 e SHA-1 estejam quebrados e MD sofra de extensão de comprimento em `H(k || m)`, SHA-256/SHA-512 continuam seguros.',
        },
      ],
    },
    solution:
      'The sponge construction allows for hash outputs of variable size',
    reasoning:
      'Sponge permite extrair saídas de comprimento variável. Merkle-Damgård também aceita mensagens de comprimento variável.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Correta: combina a mensagem com uma chave secreta (como no HMAC) para produzir uma etiqueta que só detentores da chave conseguem gerar e verificar.',
        },
        {
          text: 'Keyed hash functions are hash functions that also encrypt the inputs',
          correct: false,
          explanation:
            'Incorreta: um hash com chave produz uma etiqueta unidirecional e não cifra a mensagem para confidencialidade.',
        },
        {
          text: 'Keyed hash functions are hash functions that are invertible with a given key',
          correct: false,
          explanation:
            'Incorreta: continua a ser uma função de compressão não invertível, mesmo conhecendo a chave.',
        },
        {
          text: 'Keyed hash functions are hash functions with improved collision resistance',
          correct: false,
          explanation:
            'Incorreta: a chave serve para restringir quem pode produzir etiquetas válidas (autenticidade/MAC), não para melhorar resistência a colisões públicas.',
        },
      ],
    },
    solution:
      'Keyed hash functions are hash functions that also require a cryptographic key to compute their output',
    reasoning:
      'Além da mensagem, a função recebe uma chave para calcular a saída. Não é uma operação de cifragem invertível.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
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
            'Incorreta: graças ao efeito avalanche, um bom hash criptográfico não revela padrões das entradas.',
        },
        {
          text: 'Cryptographic hash functions cannot play a role in the security of a system',
          correct: false,
          explanation:
            'Incorreta: hashes são blocos fundamentais de assinaturas digitais, HMAC, integridade, compromissos e armazenamento de palavras-passe.',
        },
        {
          text: 'Hash functions do not require a cryptographic key',
          correct: true,
          explanation:
            'Correta: uma função de hash criptográfica (como SHA-256) é uma primitiva sem chave (*keyless*), ao contrário de qualquer esquema de cifragem.',
        },
        {
          text: 'Contrary to encryption schemes, anyone with knowledge of a hash output can infer the input that produced this value',
          correct: false,
          explanation:
            'Incorreta: a resistência à pré-imagem garante exatamente o oposto; é inviável recuperar a entrada a partir do hash.',
        },
      ],
    },
    solution: 'Hash functions do not require a cryptographic key',
    reasoning:
      'O hash criptográfico comum é público e não exige chave. Não deve revelar padrões nem permitir recuperar a entrada.',
    explanation: '/cadeiras/fsi/criptografia/#funções-de-hash',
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
            'Correta: AES-CBC (1) e CBC-MAC (2) usam chave simétrica (`A`), enquanto Diffie-Hellman (3) e RSA (4) pertencem à chave pública (`B`).',
        },
        {
          text: '1 B| 2 A| 3 B| 4 A',
          correct: false,
          explanation:
            'Incorreta: troca AES-CBC (simétrico) com Plain RSA (chave pública).',
        },
        {
          text: '1 A| 2 A| 3 B| 4 A',
          correct: false,
          explanation:
            'Incorreta: classifica erradamente Plain RSA como simétrico (`4 A`).',
        },
        {
          text: '1 B| 2 B| 3 B| 4 A',
          correct: false,
          explanation:
            'Incorreta: classifica AES-CBC e CBC-MAC como chave pública e RSA como simétrico.',
        },
      ],
    },
    solution: '1 A| 2 A| 3 B| 4 B',
    reasoning:
      'AES-CBC e CBC-MAC são simétricos; DH e RSA pertencem à chave pública.',
    explanation: '/cadeiras/fsi/criptografia/#visão-geral-das-primitivas',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-10',
    title: 'RSA em números',
    source: 'Teste 2, recurso, 2023/24, Q1.10',
    topic: 'criptografia-assimetrica',
    prompt:
      'Consider the standard RSA problem, with public modulus n, two large primes p, q, public exponent e, and secret exponent d such that d * e mod ((p-1)(q-1)) = 1. How can we use this to perform plain RSA encryption of a message m?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypt: c = m^d mod n; Decrypt: m = c^e mod n',
          correct: false,
          explanation:
            'Incorreta: troca os expoentes; elevar a `d` só pode ser feito por quem tem a chave privada e qualquer pessoa com `e` inverteria, sem confidencialidade.',
        },
        {
          text: 'Encrypt: c = m^e mod n; Decrypt: m = c^d mod n',
          correct: true,
          explanation:
            'Correta: qualquer remetente cifra com o expoente público `e` (`c = m^e mod n`) e apenas o detentor do expoente privado `d` decifra (`m = c^d mod n`).',
        },
        {
          text: 'Encrypt: c = m^n mod n; Decrypt: m = c^n mod n',
          correct: false,
          explanation:
            'Incorreta: `n` é o módulo público, não o expoente de cifragem nem a inversa de decifragem.',
        },
        {
          text: 'Encrypt: c = m^p mod n; Decrypt: m = c^q mod n',
          correct: false,
          explanation:
            'Incorreta: `p` e `q` são os fatores primos secretos usados na geração de `n` e `d`, não expoentes de cifragem/decifragem.',
        },
      ],
    },
    solution: 'Encrypt: c = m^e mod n; Decrypt: m = c^d mod n',
    reasoning:
      'Cifra-se com o expoente público e; decifra-se com o privado d: c = m^e mod n, m = c^d mod n.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#rsa',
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
            'Incorreta: calcular `g^(xy)` apenas a partir de `g^x` e `g^y` exige resolver o problema computacional de Diffie-Hellman (escuta passiva não chega).',
        },
        {
          text: 'An adversary can impersonate Bob when talking to Alice and Alice when talking to Bob, since plain Diffie-Hellman does not ensure authentication',
          correct: true,
          explanation:
            'Correta: sem autenticação das mensagens públicas, o atacante interceta e substitui `g^x` e `g^y`, acordando uma chave separada com cada vítima.',
        },
        {
          text: 'An adversary can use a denial-of-service attack on Bob, and thus prevent the secret from being exchanged',
          correct: false,
          explanation:
            'Incorreta: impedir a troca de chaves é negação de serviço, não um ataque Man-in-the-Middle.',
        },
        {
          text: 'An adversary can add noise to the communication between Alice and Bob to prevent them from exchanging a secret',
          correct: false,
          explanation:
            'Incorreta: corromper mensagens com ruído interrompe o protocolo, mas não permite ao atacante personificar as partes e ler o tráfego.',
        },
      ],
    },
    solution:
      'An adversary can impersonate Bob when talking to Alice and Alice when talking to Bob, since plain Diffie-Hellman does not ensure authentication',
    reasoning:
      'DH sem autenticação permite substituir valores públicos e criar um segredo diferente com cada vítima.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-12',
    title: 'Cifrar para Bob',
    source: 'Teste 2, recurso, 2023/24, Q1.12',
    topic: 'criptografia-assimetrica',
    prompt:
      'Which of the following sentences better describes a public-key encryption scheme, with which Alice wants to send an encrypted message to Bob?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Alice will receive Bob’s public key, which is used to encrypt a message that can only be decrypted using the corresponding secret key',
          correct: true,
          explanation:
            'Correta: Alice cifra com a chave pública autenticada de Bob para garantir que apenas a chave privada de Bob consiga decifrar a mensagem.',
        },
        {
          text: 'Alice will use its secret key to encrypt a message, such that Bob can use Alice’s public key to decrypt',
          correct: false,
          explanation:
            'Incorreta: se qualquer pessoa com a chave pública de Alice pudesse decifrar, a mensagem não teria confidencialidade.',
        },
        {
          text: 'Alice and Bob first have to exchange a secret key, which is then used to encrypt messages',
          correct: false,
          explanation:
            'Incorreta: pré-partilhar uma chave secreta descreve o paradigma simétrico (ou o passo de sessão), não a cifragem de chave pública.',
        },
        {
          text: 'Alice will use its secret key to construct a digital signature, which can then be used to validate ciphertexts',
          correct: false,
          explanation:
            'Incorreta: descreve assinaturas digitais (autenticidade/integridade), e não um esquema de cifragem de chave pública.',
        },
      ],
    },
    solution:
      'Alice will receive Bob’s public key, which is used to encrypt a message that can only be decrypted using the corresponding secret key',
    reasoning:
      'Alice usa a pública de Bob e só a privada correspondente decifra. Assinar é uma operação distinta.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#cifragem-de-chave-pública',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-13',
    title: 'Paradigma híbrido',
    source: 'Teste 2, recurso, 2023/24, Q1.13',
    topic: 'criptografia-assimetrica',
    prompt:
      'The symmetric key paradigm allows for much more efficient algorithms than those of the public key paradigm. However, it assumes the pre-sharing of a secret, an unrealistic assumption for most settings. How can we combine these paradigms, to take advantage of both systems?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'We can use MACs to ensure that public key encryptions are protected',
          correct: false,
          explanation:
            'Incorreta: um MAC já exige uma chave simétrica pré-partilhada e não resolve a ineficiência de cifrar dados grandes com chave pública.',
        },
        {
          text: 'We can use firewalls to prevent a system from receiving messages from untrustworthy public sources',
          correct: false,
          explanation:
            'Incorreta: firewalls filtram tráfego de rede e não combinam primitivas criptográficas simétricas e assimétricas.',
        },
        {
          text: 'We can use public-key algorithms to exchange secrets, which can then be used in the symmetric key paradigm',
          correct: true,
          explanation:
            'Correta: na cifragem híbrida usa-se chave pública para estabelecer ou encapsular uma chave de sessão fresca e cifra simétrica para proteger os dados.',
        },
        {
          text: 'The paradigms are fundamentally different. There is no way to combine them',
          correct: false,
          explanation:
            'Incorreta: praticamente todos os protocolos modernos (TLS, SSH, PGP/S/MIME) combinam os dois paradigmas de forma híbrida.',
        },
      ],
    },
    solution:
      'We can use public-key algorithms to exchange secrets, which can then be used in the symmetric key paradigm',
    reasoning:
      'Chave pública estabelece ou transporta um segredo; cifra simétrica protege os dados com eficiência.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida',
    revision: 2,
  },
  {
    id: 'fsi-mt2-2024-resit-q1-14',
    title: 'Não repúdio',
    source: 'Teste 2, recurso, 2023/24, Q1.14',
    topic: 'criptografia-assimetrica',
    prompt:
      'What does it mean when we say that digital signatures ensure non-repudiation?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Given a valid signature, the receiver cannot claim it has not received a given message',
          correct: false,
          explanation:
            'Incorreta: a assinatura do emissor prova quem assinou, não prova que o destinatário recebeu a mensagem.',
        },
        {
          text: 'Given a valid signature, the sender cannot claim not to have signed a given message',
          correct: true,
          explanation:
            'Correta: como só o detentor da chave privada consegue produzir uma assinatura verificável com a sua chave pública autenticada, o emissor não pode negar perante terceiros tê-la assinado.',
        },
        {
          text: 'Given a valid signature, the participants are ensured that messages are authentic',
          correct: false,
          explanation:
            'Incorreta: descreve a autenticidade geral (também garantida por MACs), sem capturar a impossibilidade de o emissor negar autoria perante terceiros.',
        },
        {
          text: 'Only legitimate receivers can validate the signed message',
          correct: false,
          explanation:
            'Incorreta: qualquer terceiro com a chave pública autenticada do emissor pode verificar a assinatura, e é precisamente isso que sustenta o não repúdio.',
        },
      ],
    },
    solution:
      'Given a valid signature, the sender cannot claim not to have signed a given message',
    reasoning:
      'A assinatura permite atribuir a mensagem ao emissor sob as hipóteses de segurança. Não prova a receção pelo destinatário.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio',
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
            'Incorreta: descreve o oposto; uma CRL é uma lista de exclusão (revogação), não de inclusão.',
        },
        {
          text: 'A CRL is a system that allows the exclusion of otherwise valid certificates',
          correct: true,
          explanation:
            'Correta: a CRL lista certificados que ainda não expiraram e têm assinatura válida da CA, mas foram revogados e devem ser rejeitados.',
        },
        {
          text: 'A CRL is a method for actively changing the list of possible cryptographic algorithms in communication',
          correct: false,
          explanation:
            'Incorreta: a escolha de algoritmos ocorre durante o handshake do protocolo (ex.: TLS), não através da CRL.',
        },
        {
          text: 'A CRL is a system that refines the information contained in certain certificates, narrowing the context of its usage',
          correct: false,
          explanation:
            'Incorreta: restringir o uso de um certificado faz-se nas extensões (`keyUsage`) no momento da emissão, não numa CRL.',
        },
      ],
    },
    solution:
      'A CRL is a system that allows the exclusion of otherwise valid certificates',
    reasoning:
      'Uma CRL retira confiança em certificados antes da expiração. Não atualiza algoritmos nem redefine Key Usage.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl',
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
            'Incorreta: a PKI existe precisamente para permitir autenticar entidades desconhecidas à partida sem guardar previamente todas as chaves públicas.',
        },
        {
          text: 'Participants must trust one or more central root authorities, which validate certificates and/or authorities',
          correct: true,
          explanation:
            'Correta: toda a cadeia de certificados termina numa ou mais autoridades raiz confiadas a priori (pré-instaladas no browser ou sistema operativo).',
        },
        {
          text: 'Participants must trust cryptographic hardware to maintain their secret keys',
          correct: false,
          explanation:
            'Incorreta: hardware dedicado (como HSM/TPM) reforça a proteção de chaves, mas não é o pressuposto arquitetural que define o funcionamento de uma PKI.',
        },
        {
          text: 'Participants must agree on a fixed set of cryptographic algorithms, which are to be used for symmetric encryption',
          correct: false,
          explanation:
            'Incorreta: a PKI autentica chaves públicas por assinatura e não obriga a um conjunto fixo único de cifras simétricas.',
        },
      ],
    },
    solution:
      'Participants must trust one or more central root authorities, which validate certificates and/or authorities',
    reasoning:
      'A confiança começa em raízes aceites previamente. As restantes assinaturas são validadas a partir dessas raízes.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
        'Expliquei que um salt único por conta invalida tabelas pré-computadas partilhadas e evita hashes iguais para palavras-passe iguais.',
        'Esclareci por que C e D são demasiado absolutas: com a base de dados comprometida (incluindo o salt), o atacante ainda pode testar palavras-passe offline conta a conta (razão pela qual se usam hashes lentos como Argon2id).',
      ],
    },
    solution:
      'O salt impede reutilizar tabelas pré-computadas, mas não impede testar palavras-passe offline por conta. Nenhuma opção é rigorosa: C parece referir-se apenas ao uso de dicionários pré-computados.',
    explanation: '/cadeiras/fsi/criptografia/#armazenamento-de-palavras-passe',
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
            'Incorreta: por definição, uma CA raiz está no topo da hierarquia e não existe nenhuma autoridade superior a assinar o seu certificado.',
        },
        {
          text: 'Check if the self-signed certificate is validated by other participants',
          correct: false,
          explanation:
            'Incorreta: na PKI hierárquica a raiz não é validada por votação de outros participantes (isso aproximar-se-ia de uma Web of Trust).',
        },
        {
          text: 'Check if the root certificate is validated by any of other certificate authorities',
          correct: false,
          explanation:
            'Incorreta: certificados raiz são autoassinados e constituem o ponto onde termina a validação da cadeia.',
        },
        {
          text: 'Trust in a root certificate authority is by assumption, there is no algorithmic verification',
          correct: true,
          explanation:
            'Correta: a confiança numa CA raiz é estabelecida fora da cadeia (por distribuição no SO/browser); a autoassinatura apenas confirma consistência do par de chaves.',
        },
      ],
    },
    solution:
      'Trust in a root certificate authority is by assumption, there is no algorithmic verification',
    reasoning:
      'Uma assinatura autoassinada prova consistência matemática, não a identidade da raiz. A confiança é estabelecida fora da cadeia.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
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
          text: 'The protocol allows for a more robust routing architecture, while oblivious to application-level behavior',
          correct: true,
          explanation:
            'Correta: o IPsec opera na camada de rede de forma transparente às aplicações, protegendo o tráfego IP sem conhecer a semântica aplicacional.',
        },
        {
          text: 'The protocol ensures secure communication between two participants',
          correct: false,
          explanation:
            'Incorreta: essa propriedade aplica-se tanto ao IPsec como ao TLS.',
        },
        {
          text: 'The protocol is resilient against replay attacks, and forgery of messages by external attackers',
          correct: false,
          explanation:
            'Incorreta: ambos os protocolos protegem contra repetição e falsificação usando números de sequência e autenticação criptográfica.',
        },
        {
          text: 'The protocol allows for a more fine-grained control of application security, while oblivious to security mechanisms at the network layer',
          correct: false,
          explanation:
            'Incorreta: descreve o TLS (espaço de utilizador/aplicação), não o IPsec.',
        },
      ],
    },
    solution:
      'The protocol allows for a more robust routing architecture, while oblivious to application-level behavior',
    reasoning:
      'IPSec atua em IP independentemente da aplicação; TLS não autentica os cabeçalhos IP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Correta: o modo transporte (1) tem menor overhead (`B`), enquanto o modo túnel (2) opera entre firewalls/gateways (`C`) sem exigir alterar a pilha IP das máquinas internas (`A`).',
        },
        {
          text: '1 B,C | 2 A',
          correct: false,
          explanation:
            'Incorreta: túneis firewall-a-firewall (`C`) usam modo túnel (2), não modo transporte (1).',
        },
        {
          text: '1 A,C | 2 B',
          correct: false,
          explanation:
            'Incorreta: o modo túnel adiciona um segundo cabeçalho IP exterior, tendo maior overhead do que o modo transporte.',
        },
        {
          text: '1 A,B | 2 C',
          correct: false,
          explanation:
            'Incorreta: no modo transporte cada host terminal precisa de suportar IPsec, ao contrário do modo túnel entre firewalls onde os hosts internos mantêm a sua pilha IP inalterada.',
        },
      ],
    },
    solution: '1 B | 2 A,C',
    reasoning:
      'Transporte tem menor overhead porque mantém o cabeçalho IP original. Túnel encapsula o pacote original entre firewalls/gateways: aqui "does not require changing the IP protocol" significa que os hosts internos atrás das firewalls mantêm a sua pilha IP padrão inalterada, sem precisarem de implementar IPsec.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Incorreta: segurança na camada de aplicação corresponde a protocolos como S/MIME ou PGP, não IPsec.',
        },
        {
          text: 'At the transport layer (TCP/UDP)',
          correct: false,
          explanation:
            'Incorreta: acima do transporte operam protocolos como TLS; o IPsec protege pacotes abaixo de TCP/UDP.',
        },
        {
          text: 'At the network layer',
          correct: true,
          explanation:
            'Correta: o IPsec é implementado na camada de rede (IP), protegendo de forma transparente todo o tráfego das camadas superiores.',
        },
        {
          text: 'At the physical layer',
          correct: false,
          explanation:
            'Incorreta: o IPsec protege pacotes IP lógicos e não a transmissão física de sinais no meio.',
        },
      ],
    },
    solution: 'At the network layer',
    reasoning: 'IPSec protege pacotes na camada de rede, abaixo de TCP e UDP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns',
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
            'Correta: um IDS é um sistema de deteção (não substitui nem repara algoritmos criptográficos quebrados, que exigem atualização das primitivas/protocolos).',
        },
        {
          text: 'Because the security requirements of the system may vary, and the system administrator must have the flexibility to adapt the IDS accordingly',
          correct: false,
          explanation:
            'Incorreta: adaptar políticas e sensibilidade às mudanças dos requisitos do sistema é uma razão válida para a reconfigurabilidade do IDS.',
        },
        {
          text: 'Because the methodology for attacks is everchanging, and thus the IDS rules must keep up',
          correct: false,
          explanation:
            'Incorreta: atualizar assinaturas e regras perante novas técnicas de ataque é essencial na operação de um IDS.',
        },
        {
          text: 'Because the possible attacks to the system might not all be known a priori, and thus the system administrator must have the flexibility to refine them gradually',
          correct: false,
          explanation:
            'Incorreta: afinar gradualmente regras e perfis face a ataques emergentes e falsos positivos é uma razão legítima para flexibilidade.',
        },
      ],
    },
    solution:
      'Because cryptographic schemes may become vulnerable, and thus an IDS must prevent potential attacks',
    reasoning:
      'As ameaças e políticas mudam, exigindo adaptar as regras. O IDS não é o mecanismo que repara uma cifra quebrada.',
    explanation: '/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids',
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
            'Incorreta: ataques de reflexão exploram tipicamente protocolos sem ligação (como UDP/ICMP) e não visam contornar handshakes TLS.',
        },
        {
          text: 'Because there is a limited number of connections that the victim will reasonably accept, if they come from the same source',
          correct: false,
          explanation:
            'Incorreta: o motivo essencial do spoofing na reflexão é redirecionar as respostas do refletor para a vítima, não evitar um limite de ligações diretas.',
        },
        {
          text: 'Because the goal of a reflection attack is to have participants wrongly interacting with one another',
          correct: true,
          explanation:
            'Correta: ao forjar o IP da vítima como origem nos pedidos enviados aos refletores, estes enviam as respostas diretamente à vítima sem esta as ter pedido.',
        },
        {
          text: 'To hide the source of the reflection attack',
          correct: false,
          explanation:
            'Incorreta: ocultar o atacante é um efeito secundário; a necessidade estrutural do IP spoofing na reflexão é fazer o refletor responder ao endereço da vítima.',
        },
      ],
    },
    solution:
      'Because the goal of a reflection attack is to have participants wrongly interacting with one another',
    reasoning:
      'A origem forjada faz o refletor enviar a resposta à vítima, induzindo comunicação não solicitada entre terceiros.',
    explanation: '/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos',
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
            'Correta: a deteção de anomalias constrói um modelo do comportamento normal (estatístico ou de aprendizagem automática) e sinaliza desvios suspeitos.',
        },
        {
          text: 'The IDS is programmed with a set of rules defining attacks, and reacts when an event of such a type occurs',
          correct: false,
          explanation:
            'Incorreta: comparar eventos contra regras/padrões de ataques conhecidos descreve deteção por assinaturas (*misuse detection*), não por anomalias.',
        },
        {
          text: 'The IDS will only allow a restricted set of messages to be given to the system, blocking all outside this scope',
          correct: false,
          explanation:
            'Incorreta: bloquear tudo fora de uma lista de permissões descreve uma firewall restritiva (*default-deny*), não um IDS de anomalias.',
        },
        {
          text: 'The IDS configuration must be signed by a trustworthy participant, and validated using a PKI',
          correct: false,
          explanation:
            'Incorreta: assinar ficheiros de configuração diz respeito à integridade administrativa, não ao método de deteção de anomalias.',
        },
      ],
    },
    solution:
      'The IDS will rely on modelling techniques and machine learning to classify attacks',
    reasoning:
      'O IDS procura desvios de um modelo de comportamento normal. Aprendizagem automática é uma implementação possível, não uma exigência.',
    explanation: '/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids',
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
            'Incorreta: a perda acidental de disponibilidade por omissão de regra é o risco típico de políticas restritivas (*default-deny*).',
        },
        {
          text: 'Incorrect firewall configurations lead to unrecognized services interacting with the system',
          correct: true,
          explanation:
            'Correta: numa política permissiva (*default-allow*), tudo o que não foi explicitamente bloqueado passa, expondo serviços novos ou esquecidos.',
        },
        {
          text: 'Incorrect firewall configurations lead to breaches in the underlying encryption schemes',
          correct: false,
          explanation:
            'Incorreta: regras de firewall não enfraquecem os algoritmos criptográficos utilizados na comunicação.',
        },
        {
          text: 'Incorrect firewall configurations allow for IP spoofing attacks',
          correct: false,
          explanation:
            'Incorreta: embora filtros de ingresso ajudem contra spoofing, a desvantagem definidora de *default-allow* é permitir por defeito tráfego e serviços não previstos.',
        },
      ],
    },
    solution:
      'Incorrect firewall configurations lead to unrecognized services interacting with the system',
    reasoning:
      'Default allow aceita o que não foi explicitamente proibido, incluindo serviços novos ou esquecidos.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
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
            'Incorreta: filtros de pacotes básicos são *stateless* (e um proxy de aplicação também mantém estado completo das sessões que termina).',
        },
        {
          text: 'Packet filters are strictly worse than application proxies',
          correct: false,
          explanation:
            'Incorreta: filtros de pacotes têm vantagens claras em desempenho, baixa latência, simplicidade e independência de protocolos de aplicação.',
        },
        {
          text: 'Packet filters are much more efficient and simpler to configure, while being transparent to users',
          correct: true,
          explanation:
            'Correta: inspecionar apenas cabeçalhos de rede/transporte sem terminar a ligação aplicacional reduz sobrecarga, simplifica a configuração e mantém transparência para utilizadores.',
        },
        {
          text: 'Packet filters allow for much more complex security configurations than application proxies',
          correct: false,
          explanation:
            'Incorreta: é exatamente o contrário; proxies de aplicação permitem regras muito mais ricas e granulares por compreenderem o conteúdo da aplicação.',
        },
      ],
    },
    solution:
      'Packet filters are much more efficient and simpler to configure, while being transparent to users',
    reasoning:
      'O filtro de pacotes inspeciona menos contexto, com menor custo e configuração mais simples. O proxy permite regras mais específicas.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
    revision: 2,
  },
];
