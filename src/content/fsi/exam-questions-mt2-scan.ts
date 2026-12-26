import type { ExamQuestion } from '../../lib/exam-question';

export const mt2Scanned: ExamQuestion[] = [
  {
    id: 'fsi-mt2-scan-2023-1-1',
    title: 'MAC e não repúdio',
    source: 'Prova final, 14/11/2023, questão 1-1',
    topic: 'criptografia-simetrica',
    prompt:
      'A propriedade de não repúdio é importante no contexto de autenticação de mensagens. Qual destas frases é verdadeira? Note que MAC denota Message Authentication Code.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'As cifras assimétricas garantem esta propriedade desde que a chave pública seja autêntica.',
          correct: false,
          explanation:
            'Incorreta: cifrar com uma chave pública qualquer pessoa consegue fazer, pelo que uma cifra assimétrica garante confidencialidade e não autoria nem não repúdio.',
        },
        {
          text: 'Um MAC não garante esta propriedade.',
          correct: true,
          explanation:
            'Correta: como emissor e destinatário partilham a mesma chave secreta, ambos podem gerar a mesma etiqueta, impedindo provar autoria a terceiros.',
        },
        {
          text: 'Um MAC garante esta propriedade, desde que se confie no emissor.',
          correct: false,
          explanation:
            'Incorreta: o problema do não repúdio envolve um terceiro árbitro que não sabe se foi o emissor ou o recetor a fabricar a etiqueta com a chave partilhada.',
        },
        {
          text: 'As assinaturas digitais garantem esta propriedade, mesmo depois de ser comprometida a chave secreta de longa duração.',
          correct: false,
          explanation:
            'Incorreta: comprometida a chave privada do signatário, um atacante também pode gerar assinaturas válidas, quebrando a atribuição inequívoca.',
        },
      ],
    },
    solution: 'Um MAC não garante esta propriedade.',
    reasoning:
      'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
  },
  {
    id: 'fsi-mt2-scan-2023-1-2',
    title: 'Classificar primitivas',
    source: 'Prova final, 14/11/2023, questão 1-2',
    topic: 'criptografia-simetrica',
    prompt:
      'Qual atribuição para (A) assinatura RSA, (B) AES-CTR, (C) RSA-OAEP e (D) HMAC está correta?\n\n| | Confidencialidade | Autenticidade |\n|---|---|---|\n| Simétrica | (1) | (2) |\n| Assimétrica | (3) | (4) |',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1-C;2-A;3-D;4-B.',
          correct: false,
          explanation:
            'Incorreta: coloca primitivas assimétricas (RSA-OAEP e assinatura RSA) na linha simétrica e as simétricas na linha assimétrica.',
        },
        {
          text: '1-A;2-C;3-B;4-D.',
          correct: false,
          explanation:
            'Incorreta: troca tanto o paradigma (simétrica vs assimétrica) como o objetivo (confidencialidade vs autenticidade).',
        },
        {
          text: '1-B;2-D;3-C;4-A.',
          correct: true,
          explanation:
            'Correta: AES-CTR é cifra simétrica (1-B), HMAC é autenticidade simétrica (2-D), RSA-OAEP é cifra assimétrica (3-C) e assinatura RSA é autenticidade assimétrica (4-A).',
        },
        {
          text: '1-A;2-B;3-C;4-D.',
          correct: false,
          explanation:
            'Incorreta: assinatura RSA não é cifra simétrica (1-A) nem AES-CTR fornece autenticidade (2-B).',
        },
      ],
    },
    solution: '1-B;2-D;3-C;4-A.',
    reasoning:
      'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
    explanation: '/cadeiras/fsi/criptografia/#visão-geral-das-primitivas',
  },
  {
    id: 'fsi-mt2-scan-2023-1-3',
    title: 'Maleabilidade de uma cifra',
    source: 'Prova final, 14/11/2023, questão 1-3',
    topic: 'modos-protocolos',
    prompt:
      'Uma construção comum de cifra simétrica segura é da forma $Enc(k,n,m)=PRG(k,n)\\oplus m$. A seguinte propriedade demonstra que a cifra não garante integridade:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A operação XOR cancela: PRG(k,n) ⊕ PRG(k,n) ⊕ m = m.',
          correct: false,
          explanation:
            'Incorreta: o cancelamento do XOR é apenas a propriedade de correção que permite decifrar a mensagem, não a falha de integridade.',
        },
        {
          text: 'Alterar um bit no criptograma altera um bit na mensagem recuperada.',
          correct: true,
          explanation:
            'Correta: esta maleabilidade permite a um atacante modificar bits escolhidos do texto em claro sem conhecer a chave nem ser detetado sem um MAC.',
        },
        {
          text: 'O gerador PRG não produz uma distribuição uniforme.',
          correct: false,
          explanation:
            'Incorreta: um PRG criptográfico produz saída indistinguível de uniforme; o problema aqui é a ausência de autenticação, não a qualidade do PRG.',
        },
        {
          text: 'O gerador PRG produz uma distribuição uniforme.',
          correct: false,
          explanation:
            'Incorreta: parecer uniforme protege a confidencialidade, mas não é isso que permite modificar a mensagem sem deteção.',
        },
      ],
    },
    solution:
      'Alterar um bit no criptograma altera um bit na mensagem recuperada.',
    reasoning:
      'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
    explanation:
      '/cadeiras/fsi/modos-protocolos/#alterar-bits-sem-conhecer-a-chave',
  },
  {
    id: 'fsi-mt2-scan-2023-1-4',
    title: 'Cifra híbrida',
    source: 'Prova final, 14/11/2023, questão 1-4',
    topic: 'criptografia-assimetrica',
    prompt:
      'A afirmação “Criptografia de chave pública torna criptografia simétrica obsoleta” é:\n\nA. Verdadeira, exceto aplicações onde se pretende segurança contra computadores quânticos.\nB. Falsa: se não houver PKI, é obrigatório utilizar criptografia simétrica.\nC. Verdadeira, mas apenas em aplicações onde não se pode ter uma chave pré-partilhada.\nD. Falsa: as duas técnicas são sempre usadas em conjunto por questões de performance.',
    answer: {
      kind: 'self',
      checklist: [
        'Classifiquei a afirmação como falsa e identifiquei D como a opção pretendida pela prova (cifragem híbrida por desempenho).',
        'Assinalei o exagero da palavra “sempre” em D, pois existem protocolos apenas com chaves simétricas pré-partilhadas.',
      ],
    },
    solution:
      'A opção D é a pretendida no contexto de cifragem híbrida, mas “sempre” é demasiado forte. A assimétrica pode estabelecer uma chave e a simétrica cifra os dados com melhor desempenho. Também existem protocolos apenas com chaves pré-partilhadas.',
    reasoning:
      'A última é a opção pretendida: na construção híbrida usa-se assimétrica para estabelecer/proteger uma chave e simétrica para os dados. “Sempre” é excessivo fora deste contexto, pois também existem protocolos só com chaves pré-partilhadas.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida',
  },
  {
    id: 'fsi-mt2-scan-2023-1-5',
    title: 'ECB',
    source: 'Prova final, 14/11/2023, questão 1-5',
    topic: 'modos-protocolos',
    prompt: 'O modo de operação Electronic Code Book é:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma construção segura de um MAC a partir de uma cifra por blocos.',
          correct: false,
          explanation:
            'Incorreta: ECB é um modo de cifragem para confidencialidade, não uma construção de MAC.',
        },
        {
          text: 'Uma construção insegura de uma cifra simétrica a partir de uma cifra de blocos.',
          correct: true,
          explanation:
            'Correta: ECB cifra cada bloco de forma independente e determinística, revelando blocos repetidos e padrões da mensagem.',
        },
        {
          text: 'Uma construção insegura de um MAC a partir de uma cifra por blocos.',
          correct: false,
          explanation:
            'Incorreta: ECB não calcula etiquetas de autenticação; é um modo de cifragem.',
        },
        {
          text: 'Uma construção segura de uma cifra simétrica a partir de uma cifra de blocos.',
          correct: false,
          explanation:
            'Incorreta: ECB não garante confidencialidade semântica em mensagens de múltiplos blocos porque blocos iguais originam criptogramas iguais.',
        },
      ],
    },
    solution:
      'Uma construção insegura de uma cifra simétrica a partir de uma cifra de blocos.',
    reasoning:
      'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
    explanation: '/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr',
  },
  {
    id: 'fsi-mt2-scan-2023-1-6',
    title: 'AE e AEAD',
    source: 'Prova final, 14/11/2023, questão 1-6',
    topic: 'modos-protocolos',
    prompt:
      'A diferença entre uma cifra simétrica autenticada (AE) e uma cifra simétrica autenticada com dados associados (AEAD) é que:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'AEAD permite vincular metadados públicos a um criptograma e AE não.',
          correct: true,
          explanation:
            'Correta: AEAD autentica dados associados em claro (como cabeçalhos) juntamente com o criptograma, detetando qualquer alteração neles.',
        },
        {
          text: 'O AEAD permite gerar chaves com dados associados.',
          correct: false,
          explanation:
            'Incorreta: dados associados são autenticados com a mensagem e não servem para gerar chaves criptográficas.',
        },
        {
          text: 'O AEAD é probabilística e AE é determinística.',
          correct: false,
          explanation:
            'Incorreta: tanto AE como AEAD modernas usam nonces/IVs para evitar cifragem determinística; não é essa a distinção.',
        },
        {
          text: 'AEAD garante confidencialidade de dados associados e AE não.',
          correct: false,
          explanation:
            'Incorreta: os dados associados em AEAD são apenas autenticados (integridade), permanecendo em claro para encaminhamento ou contexto.',
        },
      ],
    },
    solution:
      'AEAD permite vincular metadados públicos a um criptograma e AE não.',
    reasoning:
      'Os dados associados são autenticados, mas ficam públicos. A diferença não é determinismo nem geração de chaves.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
  },
  {
    id: 'fsi-mt2-scan-2023-1-7',
    title: 'Assinatura e substituição da chave',
    source: 'Prova final, 14/11/2023, questão 1-7',
    topic: 'criptografia-assimetrica',
    prompt:
      'Suponha um cenário em que A envia para B $(pk,m,\\sigma)$ em que $m$ é uma mensagem e $\\sigma=Sig(sk,m)$ é uma assinatura digital (segura) de $m$. Um atacante Man-In-The-Middle (MitM) poderia convencer um destinatário B de que A enviou $m’\\ne m$.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Mantendo pk, e substituindo o par (m,σ) por (m’,σ).',
          correct: false,
          explanation:
            'Incorreta: numa assinatura segura, a assinatura $\\sigma$ de $m$ não valida uma mensagem diferente $m’$ sob a mesma chave pública $pk$.',
        },
        {
          text: 'Mantendo pk, substituindo a mensagem m por m’ e gerando uma outra assinatura σ’.',
          correct: false,
          explanation:
            'Incorreta: sem conhecer a chave privada $sk$ associada a $pk$, o atacante não consegue forjar uma assinatura válida $\\sigma’$ para $m’$.',
        },
        {
          text: 'Não é possível realizar ataques MitM quando se usam assinaturas.',
          correct: false,
          explanation:
            'Incorreta: se a chave pública $pk$ não estiver autenticada (por exemplo, via PKI), o atacante pode substituí-la pela sua própria chave.',
        },
        {
          text: 'Convencendo B de que A é dono de outra chave pública diferente de pk.',
          correct: true,
          explanation:
            'Correta: se B aceitar uma chave pública gerada pelo atacante como sendo de A, o atacante assina $m’$ com a sua própria chave privada e B valida a assinatura.',
        },
      ],
    },
    solution:
      'Convencendo B de que A é dono de outra chave pública diferente de pk.',
    reasoning:
      'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-mt2-scan-2023-1-8',
    title: 'Chaves no KDC',
    source: 'Prova final, 14/11/2023, questão 1-8',
    topic: 'criptografia-assimetrica',
    prompt: 'Num KDS, um Key Distribution Center interage com N agentes e:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Armazena 1 chave de longa duração que utiliza para estabelecer um número arbitrário de chaves de sessão.',
          correct: false,
          explanation:
            'Incorreta: uma única chave partilhada por todos os agentes permitiria a qualquer agente decifrar as sessões dos restantes.',
        },
        {
          text: 'Armazena N*(N−1)/2 chaves de longa duração que disponibiliza quando são necessárias para comunicação.',
          correct: false,
          explanation:
            'Incorreta: $N(N-1)/2$ é o número de chaves necessário sem KDC (par-a-par); o KDC existe precisamente para reduzir esse número para $N$.',
        },
        {
          text: 'Armazena de forma permanente um número variável de chaves de sessão, que vão sendo fornecidas pelos participantes.',
          correct: false,
          explanation:
            'Incorreta: as chaves de sessão são temporárias e geradas pelo KDC a pedido, não armazenadas permanentemente a partir dos participantes.',
        },
        {
          text: 'Armazena N chaves de longa duração que utiliza para estabelecer um número arbitrário de chaves de sessão.',
          correct: true,
          explanation:
            'Correta: cada um dos $N$ agentes partilha uma chave duradoura individual com o KDC, usada para distribuir chaves de sessão temporárias.',
        },
      ],
    },
    solution:
      'Armazena N chaves de longa duração que utiliza para estabelecer um número arbitrário de chaves de sessão.',
    reasoning:
      'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#distribuição-de-chaves-e-kdc',
  },
  {
    id: 'fsi-mt2-scan-2023-1-9',
    title: 'Perfect Forward Secrecy',
    source: 'Prova final, 14/11/2023, questão 1-9',
    topic: 'modos-protocolos',
    prompt: 'A propriedade de Perfect Forward Secrecy garante:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Corromper uma chave de longa duração não deve corromper sessões futuras.',
          correct: false,
          explanation:
            'Incorreta: uma chave de longa duração comprometida permite ataques ativos em sessões futuras; PFS protege sessões já concluídas.',
        },
        {
          text: 'Corromper uma chave de sessão não deve corromper sessões passadas.',
          correct: false,
          explanation:
            'Incorreta: PFS diz respeito ao impacto de comprometer chaves de longa duração, não chaves de sessão isoladas.',
        },
        {
          text: 'Corromper uma chave de sessão não deve corromper sessões futuras.',
          correct: false,
          explanation:
            'Incorreta: independência entre chaves de sessão não é a definição de PFS, que trata da exposição de chaves duradouras face ao passado.',
        },
        {
          text: 'Corromper uma chave de longa duração não deve corromper sessões passadas.',
          correct: true,
          explanation:
            'Correta: PFS assegura que a exposição posterior de chaves de longa duração não permite decifrar sessões anteriores cujos segredos efémeros foram apagados.',
        },
      ],
    },
    solution:
      'Corromper uma chave de longa duração não deve corromper sessões passadas.',
    reasoning:
      'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro',
  },
  {
    id: 'fsi-mt2-scan-2023-1-10',
    title: 'Garantias de um MAC',
    source: 'Prova final, 14/11/2023, questão 1-10',
    topic: 'criptografia-simetrica',
    prompt:
      'Recorde que um Message Authentication Code (MAC) tem a seguinte sintaxe MAC(k,m)=t. Um MAC garante:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Integridade e autenticidade de uma mensagem.',
          correct: true,
          explanation:
            'Correta: a etiqueta depende da chave secreta partilhada e da mensagem, detetando alterações e comprovando origem a quem partilha a chave.',
        },
        {
          text: 'Integridade e autenticidade de uma sequência de mensagens.',
          correct: false,
          explanation:
            'Incorreta: proteger uma sequência contra replay e reordenação exige mecanismos adicionais, como números de sequência autenticados.',
        },
        {
          text: 'Confidencialidade, integridade e autenticidade de uma mensagem.',
          correct: false,
          explanation:
            'Incorreta: um MAC não cifra a mensagem; a confidencialidade requer uma cifra.',
        },
        {
          text: 'Confidencialidade, integridade e autenticidade de uma sequência de mensagens.',
          correct: false,
          explanation:
            'Incorreta: um MAC isolado não oferece confidencialidade nem proteção de ordem/repetição de uma sequência.',
        },
      ],
    },
    solution: 'Integridade e autenticidade de uma mensagem.',
    reasoning:
      'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
    explanation: '/cadeiras/fsi/criptografia/#macs',
  },
  {
    id: 'fsi-mt2-scan-2023-2-1',
    title: 'Certificado do destinatário',
    source: 'Prova final, 14/11/2023, questão 2-1',
    topic: 'criptografia-assimetrica',
    prompt:
      'Quando se utilizam certificados de chave pública para transferir informação cifrada com uma cifra assimétrica de A para B:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A tem de conhecer e validar a priori o certificado de B.',
          correct: true,
          explanation:
            'Correta: para cifrar de forma autêntica para B, A tem de validar previamente o certificado de B para confiar na sua chave pública.',
        },
        {
          text: 'A e B têm de trocar e validar certificados a priori.',
          correct: false,
          explanation:
            'Incorreta: B decifra com a sua própria chave privada e não precisa do certificado de A apenas para receber dados cifrados.',
        },
        {
          text: 'B tem de conhecer e validar a priori o certificado de A.',
          correct: false,
          explanation:
            'Incorreta: o certificado de A só seria necessário se B tivesse de verificar uma assinatura de A ou cifrar no sentido inverso.',
        },
        {
          text: 'A e B têm de ter certificados emitidos pela mesma Autoridade de Certificação.',
          correct: false,
          explanation:
            'Incorreta: basta que o certificado de B encadeie até uma CA raiz em que A confia; A nem precisa de possuir certificado.',
        },
      ],
    },
    solution: 'A tem de conhecer e validar a priori o certificado de B.',
    reasoning:
      'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-mt2-scan-2023-2-2',
    title: 'Raízes de confiança',
    source: 'Prova final, 14/11/2023, questão 2-2',
    topic: 'criptografia-assimetrica',
    prompt:
      'Qual é o canal mais comum para que um utilizador obtenha informação sobre as Autoridades de Certificação que funcionam como âncoras/raízes nas relações de confiança de uma PKI?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Apenas obtêm essa informação quando compram um certificado para um servidor.',
          correct: false,
          explanation:
            'Incorreta: utilizadores comuns validam certificados todos os dias sem nunca comprarem um certificado de servidor.',
        },
        {
          text: 'Os seus certificados vêm instalados nos sistemas operativos ou browsers.',
          correct: true,
          explanation:
            'Correta: os certificados das CAs raiz são pré-instalados nos repositórios de confiança dos sistemas operativos e browsers.',
        },
        {
          text: 'Os seus certificados são fornecidos pelos websites que visitam.',
          correct: false,
          explanation:
            'Incorreta: aceitar uma âncora raiz enviada por um website arbitrário permitiria a qualquer atacante fabricar a sua própria raiz.',
        },
        {
          text: 'Apenas obtêm essa informação quando compram um certificado pessoal.',
          correct: false,
          explanation:
            'Incorreta: as raízes de confiança vêm distribuídas com o software cliente independentemente de o utilizador comprar certificados pessoais.',
        },
      ],
    },
    solution:
      'Os seus certificados vêm instalados nos sistemas operativos ou browsers.',
    reasoning:
      'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#modelos-de-confiança-pki',
  },
  {
    id: 'fsi-mt2-scan-2023-2-3',
    title: 'Lista de revogação',
    source: 'Prova final, 14/11/2023, questão 2-3',
    topic: 'criptografia-assimetrica',
    prompt:
      'Para uma autoridade de certificação, uma Certificate Revocation List (CRL)',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Contém todos os certificados emitidos que não devem ser utilizados.',
          correct: false,
          explanation:
            'Incorreta: certificados já expirados são rejeitados pela data de validade e deixam de precisar de constar da CRL.',
        },
        {
          text: 'Contém todos os certificados emitidos que podem ser utilizados.',
          correct: false,
          explanation:
            'Incorreta: uma CRL é uma lista negativa (revogados), não uma lista branca de certificados válidos.',
        },
        {
          text: 'Contém apenas certificados emitidos que estão dentro do período de validade e podem ser utilizados.',
          correct: false,
          explanation:
            'Incorreta: lista exatamente o contrário: os certificados que, apesar de ainda não expirados, foram revogados e não devem ser aceites.',
        },
        {
          text: 'Contém todos os certificados emitidos, ainda dentro do período de validade, que não devem ser utilizados.',
          correct: true,
          explanation:
            'Correta: a CRL enumera os números de série de certificados ainda dentro da validade que foram revogados prematuramente.',
        },
      ],
    },
    solution:
      'Contém todos os certificados emitidos, ainda dentro do período de validade, que não devem ser utilizados.',
    reasoning:
      'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
    explanation:
      '/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl',
  },
  {
    id: 'fsi-mt2-scan-2023-2-4',
    title: 'Objetivo de uma PKI',
    source: 'Prova final, 14/11/2023, questão 2-4',
    topic: 'criptografia-assimetrica',
    prompt:
      'A infra-estrutura de chave pública vem resolver o seguinte problema fundamental:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A partilha de chaves secretas simétricas usando chaves públicas.',
          correct: false,
          explanation:
            'Incorreta: trocar uma chave simétrica usando chaves públicas é cifragem híbrida ou acordo de chaves, não a função central da PKI.',
        },
        {
          text: 'A autenticação de chaves públicas.',
          correct: true,
          explanation:
            'Correta: a PKI associa de forma verificável cada chave pública à identidade do seu titular através de certificados assinados por CAs.',
        },
        {
          text: 'A partilha de chaves secretas assimétricas.',
          correct: false,
          explanation:
            'Incorreta: chaves privadas assimétricas nunca são partilhadas; apenas as chaves públicas são distribuídas e autenticadas.',
        },
        {
          text: 'A autenticação e confidencialidade de chaves públicas.',
          correct: false,
          explanation:
            'Incorreta: chaves públicas são públicas por definição e não requerem confidencialidade, apenas autenticidade.',
        },
      ],
    },
    solution: 'A autenticação de chaves públicas.',
    reasoning:
      'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-mt2-scan-2023-2-5',
    title: 'Cadeia de certificação',
    source: 'Prova final, 14/11/2023, questão 2-5',
    topic: 'criptografia-assimetrica',
    prompt:
      'Recorde o que estudou sobre cadeias de certificação. Suponha que a autoridade de certificação A assina o certificado da autoridade de certificação B, e que a única informação que tem sobre as autoridades de certificação A e B é o que está escrito neste certificado.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A confia em B para assinar o certificado de A.',
          correct: false,
          explanation:
            'Incorreta: a certificação de B por A é unidirecional e não implica certificação mútua nem que B assine o certificado de A.',
        },
        {
          text: 'A confiança em A não pode ser maior que a confiança em B.',
          correct: false,
          explanation:
            'Incorreta: a desigualdade está invertida; a confiança flui da CA emissora (A) para a subordinada (B), nunca aumentando pelo caminho.',
        },
        {
          text: 'B não pode funcionar enquanto não assinar o certificado de A.',
          correct: false,
          explanation:
            'Incorreta: uma CA intermédia emitida por A não precisa de assinar o certificado de A para emitir certificados finais.',
        },
        {
          text: 'A confiança em B não pode ser maior que a confiança em A.',
          correct: true,
          explanation:
            'Correta: como B só é aceite por causa da assinatura de A, a confiança depositada em B é no máximo igual à confiança depositada em A.',
        },
      ],
    },
    solution: 'A confiança em B não pode ser maior que a confiança em A.',
    reasoning:
      'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
    explanation: '/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki',
  },
  {
    id: 'fsi-mt2-scan-2023-3-1',
    title: 'Riscos biométricos',
    source: 'Prova final, 14/11/2023, questão 3-1',
    topic: 'seguranca-web',
    prompt:
      'Qual não representa um risco de segurança para sistemas de autenticação biométrica?\n\nA. Alta taxa de falsos positivos.\nB. Forjar características de indivíduos.\nC. Alta taxa de falsos negativos.\nD. Roubar características de indivíduos.',
    answer: {
      kind: 'self',
      checklist: [
        'Distingui falsos positivos (aceitar impostores: falha de segurança/acesso indevido) de falsos negativos (rejeitar legítimos: impacto na usabilidade/disponibilidade).',
        'Expliquei por que forjar ou roubar dados biométricos são riscos reais de personificação e por que a escolha de C depende de restringir “segurança” a controlo de acesso.',
      ],
    },
    solution:
      'A leitura habitual distingue falsos positivos (aceitar um impostor, risco de segurança) de falsos negativos (rejeitar o legítimo, problema de disponibilidade/usabilidade). Forjar e roubar dados biométricos também podem permitir personificação. Assim C é a resposta pretendida se “segurança” excluir disponibilidade. Em sentido amplo, todas podem representar riscos. As marcas manuscritas da cópia não são um gabarito fiável.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-web/#biometria-erros-e-limiares',
  },
  {
    id: 'fsi-mt2-scan-2023-3-2',
    title: 'Autenticação de entidade',
    source: 'Prova final, 14/11/2023, questão 3-2',
    topic: 'seguranca-web',
    prompt:
      'Qual a principal diferença entre autenticação de origem de mensagens (MA) e autenticação de entidades (EA)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Na EA o destinatário tem a garantia que a mensagem foi enviada por uma entidade específica, ao passo que na autenticação de origem de mensagens o destinatário apenas sabe que a mensagem enviada é válida.',
          correct: false,
          explanation:
            'Incorreta: a autenticação de origem de mensagens (MA) já garante que a mensagem provém do detentor da chave; o que lhe falta é frescura.',
        },
        {
          text: 'Um mecanismo de EA requer a utilização de um mecanismo de MA, mas não vice-versa.',
          correct: false,
          explanation:
            'Incorreta: a diferença conceptual fundamental é o requisito de participação em tempo real (frescura), e nem toda a EA se reduz a essa formulação.',
        },
        {
          text: 'Na MA existe tipicamente um requisito que a mensagem foi enviada recentemente, pela entidade correta.',
          correct: false,
          explanation:
            'Incorreta: troca os conceitos; é na autenticação de entidades (EA), e não na MA isolada, que se exige frescura/recenticidade.',
        },
        {
          text: 'Na EA, pretende-se verificar que a entidade participa em tempo real num protocolo.',
          correct: true,
          explanation:
            'Correta: enquanto MA autentica a origem de uma mensagem (mesmo antiga), EA prova que a entidade está ativa no momento atual.',
        },
      ],
    },
    solution:
      'Na EA, pretende-se verificar que a entidade participa em tempo real num protocolo.',
    reasoning:
      'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
    explanation:
      '/cadeiras/fsi/protocolos-seguranca/#desafio-resposta-e-frescura',
  },
  {
    id: 'fsi-mt2-scan-2023-3-3',
    title: 'Armazenar tokens de sessão',
    source: 'Prova final, 14/11/2023, questão 3-3',
    topic: 'seguranca-web',
    prompt:
      'Qual a melhor forma de uma aplicação web guardar tokens de sessão do lado do cliente?\n\nA. No conteúdo de links.\nB. Em campos escondidos em formulários.\nC. Uma combinação de todas as outras opções.\nD. Em cookies.',
    answer: {
      kind: 'self',
      checklist: [
        'Indiquei D (cookies com `Secure`, `HttpOnly` e `SameSite`, combinados com defesa CSRF) como a prática recomendada.',
        'Expliquei por que tokens em links vazam em histórico/logs/Referer e por que combinar todos os canais (C) amplia a superfície de exposição.',
      ],
    },
    solution:
      'D é a recomendação para aplicações Web habituais: cookies Secure, HttpOnly e SameSite, acompanhados de defesa CSRF. Tokens em URLs podem sair por histórico, logs e referências. A cópia atribui crédito a C, mas combinar todos os canais aumenta a exposição e não é uma recomendação geral segura.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-web/#sessões-e-cookies',
  },
  {
    id: 'fsi-mt2-scan-2023-3-4',
    title: 'Ataques e passwords fracas',
    source: 'Prova final, 14/11/2023, questão 3-4',
    topic: 'seguranca-web',
    prompt:
      'Qual destes não é um ataque a um mecanismo de autenticação baseado em passwords?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Utilizador escolhe uma password fraca.',
          correct: true,
          explanation:
            'Correta: escolher uma palavra-passe fraca é uma vulnerabilidade que facilita ataques (como dicionário), mas não é em si um ataque.',
        },
        {
          text: 'Data breach num servidor revela passwords de utilizadores.',
          correct: false,
          explanation:
            'Incorreta: a exfiltração de credenciais de um servidor comprometido constitui um ataque ao sistema de autenticação.',
        },
        {
          text: 'Site de phishing rouba credenciais de utilizadores.',
          correct: false,
          explanation:
            'Incorreta: phishing é um ataque ativo destinado a obter diretamente as palavras-passe das vítimas.',
        },
        {
          text: 'Malware regista keystrokes do utilizador.',
          correct: false,
          explanation:
            'Incorreta: um keylogger é um ataque de captura local de credenciais.',
        },
      ],
    },
    solution: 'Utilizador escolhe uma password fraca.',
    reasoning:
      'Escolher uma password fraca cria uma vulnerabilidade; não é em si um ataque. As outras opções descrevem ações de obtenção de credenciais.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
  },
  {
    id: 'fsi-mt2-scan-2023-4-1',
    title: 'Posição do atacante',
    source: 'Prova final, 14/11/2023, questão 4-1',
    topic: 'tls-redes',
    prompt:
      'Ao nível das comunicações de rede, qual das seguintes afirmações é verdadeira?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um atacante eavesdropper só não pode modificar pacotes.',
          correct: false,
          explanation:
            'Incorreta: um eavesdropper é puramente passivo; não pode modificar, injetar nem suprimir pacotes.',
        },
        {
          text: 'Um atacante off-path apenas pode receber pacotes.',
          correct: false,
          explanation:
            'Incorreta: um atacante off-path está fora do percurso (não observa a ligação direta), mas pode enviar pacotes forjados.',
        },
        {
          text: 'Um atacante on-path apenas pode enviar pacotes.',
          correct: false,
          explanation:
            'Incorreta: estar no percurso (on-path) permite sobretudo observar o tráfego que passa pela ligação, e consoante o modelo também intervir.',
        },
        {
          text: 'Um atacante man-in-the-middle pode controlar todas as comunicações.',
          correct: true,
          explanation:
            'Correta: no modelo de rede, o atacante MitM controla o canal e pode intercetar, alterar, injetar e suprimir mensagens.',
        },
      ],
    },
    solution:
      'Um atacante man-in-the-middle pode controlar todas as comunicações.',
    reasoning:
      'No modelo do exercício, MitM pode intercetar, alterar, injetar e suprimir mensagens. Eavesdropper é passivo; off-path pode enviar pacotes sem observar diretamente o canal.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-mt2-scan-2023-4-2',
    title: 'Dificuldade de ataques TCP e UDP',
    source: 'Prova final, 14/11/2023, questão 4-2',
    topic: 'tls-redes',
    prompt:
      'Qual dos seguintes ataques aos protocolos UDP/TCP é mais difícil de realizar?\n\nA. TCP session hijacking.\nB. TCP session spoofing.\nC. UDP session hijacking.\nD. Enviar mensagem de RST.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifiquei a omissão do modelo de atacante (on-path vs off-path) e do conhecimento de portas/números de sequência.',
        'Comparei a dificuldade de forjar ligações TCP (handshake e números de sequência) com a ausência de estado de sessão no UDP.',
      ],
    },
    solution:
      'O enunciado não fixa se o atacante está on-path nem se conhece portas e números de sequência, por isso não determina uma comparação única. No modelo off-path habitual, forjar uma ligação TCP completa é dificultado pelo handshake e pelos números de sequência, ao contrário de UDP. Um RST TCP válido também exige informação sobre a ligação. UDP não tem sessão ao nível do transporte; “session hijacking” depende do protocolo da aplicação.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-mt2-scan-2023-4-3',
    title: 'Filtragem com estado',
    source: 'Prova final, 14/11/2023, questão 4-3',
    topic: 'tls-redes',
    prompt:
      'No contexto de filtragem de pacotes de uma firewall, qual das seguintes afirmações é verdadeira?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uma política Default allow oferece tipicamente mais proteção que uma política Default deny.',
          correct: false,
          explanation:
            'Incorreta: `default deny` (restritiva) é mais protetora porque bloqueia tudo o que não esteja explicitamente autorizado.',
        },
        {
          text: 'A filtragem de pacotes não distingue tráfego recebido de tráfego enviado.',
          correct: false,
          explanation:
            'Incorreta: regras de filtragem distinguem interfaces de entrada/saída e endereços/portas de origem e destino.',
        },
        {
          text: 'Filtragem sem estado tem a desvantagem de ser mais difícil de configurar exceções para utilizadores legítimos.',
          correct: true,
          explanation:
            'Correta: sem tabela de estado das ligações ativas, um filtro stateless exige regras manuais amplas para permitir tráfego de resposta legítimo.',
        },
        {
          text: 'Filtragem com estado tem a vantagem de poder ser difícil de implementar.',
          correct: false,
          explanation:
            'Incorreta: maior dificuldade de implementação é um custo/desvantagem, não uma vantagem.',
        },
      ],
    },
    solution:
      'Filtragem sem estado tem a desvantagem de ser mais difícil de configurar exceções para utilizadores legítimos.',
    reasoning:
      'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
    explanation: '/cadeiras/fsi/defesa-redes/#firewalls',
  },
  {
    id: 'fsi-mt2-scan-2023-4-4',
    title: 'MAC spoofing e flooding',
    source: 'Prova final, 14/11/2023, questão 4-4',
    topic: 'tls-redes',
    prompt:
      'Um MAC address identifica fisicamente uma máquina numa dada rede. Qual das seguintes afirmações não é verdadeira?\n\nA. Um ataque de MAC spoofing permite usurpar o MAC address de outra máquina.\nB. Um ataque de MAC flooding tenciona fazer Denial of Service de um switch.\nC. Um ataque de MAC spoofing permite personificar um hub/router/switch.\nD. Um ataque de MAC flooding pode forçar um switch a fazer broadcast de todos os pacotes.',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei que MAC flooding satura a tabela CAM de um switch para provocar flooding de unicast desconhecido (frequentemente para escuta), e não necessariamente DoS ou broadcast total.',
        'Assinalei que um hub não tem identidade MAC de encaminhamento para personificar, justificando por que a escolha depende do modelo assumido.',
      ],
    },
    solution:
      'A formulação é imprecisa: MAC flooding procura saturar a tabela de aprendizagem e provocar flooding de unicast desconhecido, frequentemente para escuta; não implica broadcast de todos os pacotes nem necessariamente DoS. Hubs não têm uma identidade MAC de encaminhamento que possa ser personificada. A resposta depende do modelo assumido pela prova, pelo que não se impõe uma única opção.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-mt2-scan-2023-4-5',
    title: 'Camada de transporte',
    source: 'Prova final, 14/11/2023, questão 4-5',
    topic: 'tls-redes',
    prompt: 'Qual dos seguintes é um ataque ao nível da camada de transporte?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'TCP session hijacking.',
          correct: true,
          explanation:
            'Correta: o protocolo TCP opera na camada de transporte, pelo que sequestrar uma sessão TCP é um ataque dessa camada.',
        },
        {
          text: 'DNS cache poisoning.',
          correct: false,
          explanation:
            'Incorreta: o DNS é um protocolo da camada de aplicação, não da camada de transporte.',
        },
        {
          text: 'Rogue DHCP.',
          correct: false,
          explanation:
            'Incorreta: o DHCP opera na camada de aplicação (sobre UDP), não ao nível do controlo de transporte.',
        },
        {
          text: 'MAC flooding.',
          correct: false,
          explanation:
            'Incorreta: MAC flooding visa a tabela de comutação de switches na camada 2 (ligação de dados).',
        },
      ],
    },
    solution: 'TCP session hijacking.',
    reasoning:
      'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada 2.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-mt2-scan-2023-4-6',
    title: 'Ataques DNS',
    source: 'Prova final, 14/11/2023, questão 4-6',
    topic: 'tls-redes',
    prompt:
      'Considere ataques ao sistema DNS. Qual das seguintes afirmações não é verdadeira?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'DNS spoofing pode ser feito por malware diretamente na máquina do utilizador.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, pois malware pode alterar o ficheiro `hosts` ou o resolver local para falsificar nomes.',
        },
        {
          text: 'Ambos DNS spoofing e DNS cache poisoning permitem redirecionar utilizadores para máquinas maliciosas.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, porque ambos fazem o nome legítimo resolver para um IP controlado pelo atacante.',
        },
        {
          text: 'DNS spoofing consiste em inundar um servidor DNS com pedidos de registo de IPs.',
          correct: true,
          explanation:
            'Correta: esta é a afirmação falsa, pois inundar um servidor descreve negação de serviço (DoS), não a falsificação de respostas DNS.',
        },
        {
          text: 'DNS cache poisoning é um ataque direcionado a um servidor DNS legítimo.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, pois visa injetar registos falsos na cache de um servidor/resolver DNS.',
        },
      ],
    },
    solution:
      'DNS spoofing consiste em inundar um servidor DNS com pedidos de registo de IPs.',
    reasoning:
      'DNS spoofing falsifica a resolução de nomes. Inundar pedidos descreve uma forma de DoS, não a falsificação de respostas.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
  {
    id: 'fsi-mt2-scan-2023-5-1',
    title: 'Deteção por assinaturas',
    source: 'Prova final, 14/11/2023, questão 5-1',
    topic: 'tls-redes',
    prompt:
      'Em que consiste o conceito de deteção de malware baseado em assinaturas?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Assinar digitalmente o software para impedir que malware modifique a sua execução.',
          correct: false,
          explanation:
            'Incorreta: assinar software com criptografia é *code signing* preventivo, não deteção de malware por assinaturas.',
        },
        {
          text: 'Detetar padrões de ataques conhecidos.',
          correct: true,
          explanation:
            'Correta: a deteção por assinaturas compara ficheiros ou atividade contra padrões (sequências de bytes, hashes ou regras) de ameaças já conhecidas.',
        },
        {
          text: 'Identificar assinaturas digitais de servidores aos quais o malware tenta aceder.',
          correct: false,
          explanation:
            'Incorreta: não se trata de verificar certificados digitais de servidores remotos, mas de reconhecer padrões conhecidos do próprio malware.',
        },
        {
          text: 'Detetar assinaturas pessoais que hackers deixam no código do malware que criam.',
          correct: false,
          explanation:
            'Incorreta: uma assinatura de deteção é um indicador técnico extraído pelos analistas, não uma marca pessoal deixada propositadamente pelo autor.',
        },
      ],
    },
    solution: 'Detetar padrões de ataques conhecidos.',
    reasoning:
      'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
    explanation: '/cadeiras/fsi/defesa-redes/#malware-e-botnets',
  },
  {
    id: 'fsi-mt2-scan-2023-5-2',
    title: 'Worms e botnets',
    source: 'Prova final, 14/11/2023, questão 5-2',
    topic: 'tls-redes',
    prompt: 'Qual das seguintes informações não é verdadeira?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Um worm é um malware que se auto-propaga.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, pois a auto-propagação pela rede sem depender de um ficheiro hospedeiro define um worm.',
        },
        {
          text: 'Um worm pode ser utilizado para criar uma botnet.',
          correct: false,
          explanation:
            'Incorreta: a afirmação é verdadeira, já que worms como o Mirai recrutam automaticamente máquinas comprometidas para uma botnet.',
        },
        {
          text: 'Um worm é um malware utilizado como “isco” para enganar utilizadores.',
          correct: true,
          explanation:
            'Correta: esta é a afirmação falsa, porque disfarçar malware como programa legítimo ou “isco” caracteriza um cavalo de Troia, não um worm.',
        },
        {
          text: 'Uma botnet é uma rede de computadores de malware com um controlo comum.',
          correct: false,
          explanation:
            'Incorreta: apesar da redação informal (“computadores de malware” por máquinas infetadas), descreve corretamente uma botnet sob comando comum.',
        },
      ],
    },
    solution:
      'Um worm é um malware utilizado como “isco” para enganar utilizadores.',
    reasoning:
      'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
    explanation: '/cadeiras/fsi/defesa-redes/#malware-e-botnets',
  },
  {
    id: 'fsi-mt2-scan-2023-5-3',
    title: 'Evasão de antivírus',
    source: 'Prova final, 14/11/2023, questão 5-3',
    topic: 'tls-redes',
    prompt:
      'Qual não é uma estratégia que um vírus atual utiliza para evitar ser detetado?\n\nA. Terminar os processos lançados pelo antivírus.\nB. Cifrar o seu código de maneira probabilística em cada infeção.\nC. Dissimular-se de ficheiros normais e mutar-se ao executar.\nD. Comportar-se de forma diferente quando é executado numa sandbox.',
    answer: {
      kind: 'self',
      checklist: [
        'Expliquei como cada técnica (desativar o antivírus, polimorfismo/cifragem, camuflagem e evasão de sandbox) é efetivamente usada por malware real.',
        'Justifiquei por que nenhuma das quatro opções é inequivocamente falsa sem restrições adicionais no enunciado.',
      ],
    },
    solution:
      'Todas podem ocorrer: terminar o antivírus prejudica a deteção, cifragem e mutação alteram padrões, e detetar a sandbox evita revelar comportamento malicioso. O enunciado não fornece uma opção inequivocamente correta.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/defesa-redes/#malware-e-botnets',
  },
  {
    id: 'fsi-mt2-scan-2023-6-1',
    title: 'Ataques evitados por TLS',
    source: 'Prova final, 14/11/2023, questão 6-1',
    topic: 'tls-redes',
    prompt:
      'Qual dos seguintes ataques é possível de evitar utilizando ligações TLS?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Páginas web que incluem mixed content HTTP/HTTPS.',
          correct: false,
          explanation:
            'Incorreta: recursos carregados em HTTP continuam desprotegidos mesmo que a página principal use TLS.',
        },
        {
          text: 'Ataques man-in-the-middle, desde que o cliente valide o certificado do servidor.',
          correct: true,
          explanation:
            'Correta: autenticar o servidor via certificado válido e cifrar/autenticar o canal impede um atacante intermediário de se fazer passar pelo servidor ou alterar o tráfego.',
        },
        {
          text: 'Análise de tráfego de rede para obter metadados.',
          correct: false,
          explanation:
            'Incorreta: TLS protege o payload, mas não esconde endereços IP, portas, volumes nem temporização dos pacotes.',
        },
        {
          text: 'DNS spoofing.',
          correct: false,
          explanation:
            'Incorreta: TLS não protege a resolução DNS (embora a validação do certificado possa detetar o redirecionamento para um servidor ilegítimo).',
        },
      ],
    },
    solution:
      'Ataques man-in-the-middle, desde que o cliente valide o certificado do servidor.',
    reasoning:
      'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake',
  },
  {
    id: 'fsi-mt2-scan-2023-6-2',
    title: 'TLS 1.3 e sessões passadas',
    source: 'Prova final, 14/11/2023, questão 6-2',
    topic: 'tls-redes',
    prompt: 'Qual a diferença do handshake do TLS 1.3 para versões anteriores?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Não utiliza chaves de longa duração.',
          correct: false,
          explanation:
            'Incorreta: TLS 1.3 continua a usar a chave privada de longa duração do servidor para assinar e autenticar o handshake.',
        },
        {
          text: 'Corromper chave do servidor não afeta sessões passadas.',
          correct: true,
          explanation:
            'Correta: TLS 1.3 remove o transporte de chave RSA e obriga a troca efémera (EC)DHE no handshake com certificados, garantindo sigilo futuro (PFS).',
        },
        {
          text: 'Por questões de performance, as ligações não garantem sempre perfect forward secrecy.',
          correct: false,
          explanation:
            'Incorreta: pelo contrário, TLS 1.3 impõe troca de chaves efémera no handshake com certificados e ainda reduz a latência para 1-RTT.',
        },
        {
          text: 'Utiliza transporte RSA em vez de Diffie-Hellman autenticado.',
          correct: false,
          explanation:
            'Incorreta: é exatamente o oposto; TLS 1.3 removeu o transporte RSA estático e usa (EC)DHE autenticado.',
        },
      ],
    },
    solution: 'Corromper chave do servidor não afeta sessões passadas.',
    reasoning:
      'No handshake com certificados e (EC)DHE, TLS 1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
    explanation: '/cadeiras/fsi/seguranca-redes/#tls-13-e-sigilo-futuro',
  },
];
