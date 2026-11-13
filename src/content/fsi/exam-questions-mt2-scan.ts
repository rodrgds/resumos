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
            'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
        },
        {
          text: 'Um MAC não garante esta propriedade.',
          correct: true,
          explanation:
            'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
        },
        {
          text: 'Um MAC garante esta propriedade, desde que se confie no emissor.',
          correct: false,
          explanation:
            'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
        },
        {
          text: 'As assinaturas digitais garantem esta propriedade, mesmo depois de ser comprometida a chave secreta de longa duração.',
          correct: false,
          explanation:
            'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
        },
      ],
    },
    solution: 'Um MAC não garante esta propriedade.',
    reasoning:
      'O destinatário também conhece a chave do MAC e pode criar etiquetas válidas. Por isso não consegue provar a terceiros quem criou a mensagem.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
  },
  {
    id: 'fsi-mt2-scan-2023-1-2',
    title: 'Classificar primitivas',
    source: 'Prova final, 14/11/2023, questão 1-2',
    topic: 'criptografia-simetrica',
    prompt:
      'Qual atribuição para (A) assinaturaRSA, (B) AES-CTR, (C) RSA-OAEP e (D) HMAC está correta?\n\n| | Confidencialidade | Autenticidade |\n|---|---|---|\n| Simétrica | (1) | (2) |\n| Assimétrica | (3) | (4) |',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1-C;2-A;3-D;4-B.',
          correct: false,
          explanation:
            'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
        },
        {
          text: '1-A;2-C;3-B;4-D.',
          correct: false,
          explanation:
            'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
        },
        {
          text: '1-B;2-D;3-C;4-A.',
          correct: true,
          explanation:
            'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
        },
        {
          text: '1-A;2-B;3-C;4-D.',
          correct: false,
          explanation:
            'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
        },
      ],
    },
    solution: '1-B;2-D;3-C;4-A.',
    reasoning:
      'AES-CTR cifra com chave simétrica; HMAC autentica com chave simétrica; RSA-OAEP cifra com chave pública; a assinatura RSA autentica com chave privada e verificação pública.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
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
            'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
        },
        {
          text: 'Alterar um bit no criptograma altera um bit na mensagem recuperada.',
          correct: true,
          explanation:
            'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
        },
        {
          text: 'O gerador PRG não produz uma distribuição uniforme.',
          correct: false,
          explanation:
            'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
        },
        {
          text: 'O gerador PRG produz uma distribuição uniforme.',
          correct: false,
          explanation:
            'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
        },
      ],
    },
    solution:
      'Alterar um bit no criptograma altera um bit na mensagem recuperada.',
    reasoning:
      'Se C = S ⊕ M, então (C ⊕ Δ) ⊕ S = M ⊕ Δ. Sem MAC o recetor não deteta esta alteração controlada.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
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
        'Expliquei a construção híbrida e identifiquei o exagero de “sempre” na opção D.',
      ],
    },
    solution:
      'A opção D é a pretendida no contexto de cifragem híbrida, mas “sempre” é demasiado forte. A assimétrica pode estabelecer uma chave e a simétrica cifra os dados com melhor desempenho. Também existem protocolos apenas com chaves pré-partilhadas.',
    reasoning:
      'A última é a opção pretendida: na construção híbrida usa-se assimétrica para estabelecer/proteger uma chave e simétrica para os dados. “Sempre” é excessivo fora deste contexto, pois também existem protocolos só com chaves pré-partilhadas.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
        },
        {
          text: 'Uma construção insegura de uma cifra simétrica a partir de uma cifra de blocos.',
          correct: true,
          explanation:
            'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
        },
        {
          text: 'Uma construção insegura de um MAC a partir de uma cifra por blocos.',
          correct: false,
          explanation:
            'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
        },
        {
          text: 'Uma construção segura de uma cifra simétrica a partir de uma cifra de blocos.',
          correct: false,
          explanation:
            'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
        },
      ],
    },
    solution:
      'Uma construção insegura de uma cifra simétrica a partir de uma cifra de blocos.',
    reasoning:
      'ECB cifra cada bloco independentemente: blocos iguais dão criptogramas iguais, revelando padrões. ECB é um modo de cifra, não um MAC.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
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
            'Os dados associados são autenticados, mas ficam públicos. A diferença não é determinismo nem geração de chaves.',
        },
        {
          text: 'O AEAD permite gerar chaves com dados associados.',
          correct: false,
          explanation:
            'Os dados associados são autenticados, mas ficam públicos. A diferença não é determinismo nem geração de chaves.',
        },
        {
          text: 'O AEAD é probabilística e AE é determinística.',
          correct: false,
          explanation:
            'Os dados associados são autenticados, mas ficam públicos. A diferença não é determinismo nem geração de chaves.',
        },
        {
          text: 'AEAD garante confidencialidade de dados associados e AE não.',
          correct: false,
          explanation:
            'Os dados associados são autenticados, mas ficam públicos. A diferença não é determinismo nem geração de chaves.',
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
            'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
        },
        {
          text: 'Mantendo pk, substituindo a mensagem m por m’ e gerando uma outra assinatura σ’.',
          correct: false,
          explanation:
            'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
        },
        {
          text: 'Não é possível realizar ataques MitM quando se usam assinaturas.',
          correct: false,
          explanation:
            'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
        },
        {
          text: 'Convencendo B de que A é dono de outra chave pública diferente de pk.',
          correct: true,
          explanation:
            'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
        },
      ],
    },
    solution:
      'Convencendo B de que A é dono de outra chave pública diferente de pk.',
    reasoning:
      'A assinatura só prova posse da chave privada correspondente. Sem autenticar a associação A↔pk, o atacante substitui a chave e assina outra mensagem com a sua própria chave.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
        },
        {
          text: 'Armazena N*(N−1)/2 chaves de longa duração que disponibiliza quando são necessárias para comunicação.',
          correct: false,
          explanation:
            'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
        },
        {
          text: 'Armazena de forma permanente um número variável de chaves de sessão, que vão sendo fornecidas pelos participantes.',
          correct: false,
          explanation:
            'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
        },
        {
          text: 'Armazena N chaves de longa duração que utiliza para estabelecer um número arbitrário de chaves de sessão.',
          correct: true,
          explanation:
            'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
        },
      ],
    },
    solution:
      'Armazena N chaves de longa duração que utiliza para estabelecer um número arbitrário de chaves de sessão.',
    reasoning:
      'Cada agente partilha uma chave duradoura com o KDC. O centro pode gerar e distribuir novas chaves de sessão protegendo-as com essas N chaves.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
        },
        {
          text: 'Corromper uma chave de sessão não deve corromper sessões passadas.',
          correct: false,
          explanation:
            'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
        },
        {
          text: 'Corromper uma chave de sessão não deve corromper sessões futuras.',
          correct: false,
          explanation:
            'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
        },
        {
          text: 'Corromper uma chave de longa duração não deve corromper sessões passadas.',
          correct: true,
          explanation:
            'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
        },
      ],
    },
    solution:
      'Corromper uma chave de longa duração não deve corromper sessões passadas.',
    reasoning:
      'PFS protege sessões anteriores à exposição da chave duradoura, desde que os segredos efémeros já tenham sido apagados.',
    explanation: '/cadeiras/fsi/modos-protocolos/#cifragem-autenticada',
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
            'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
        },
        {
          text: 'Integridade e autenticidade de uma sequência de mensagens.',
          correct: false,
          explanation:
            'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
        },
        {
          text: 'Confidencialidade, integridade e autenticidade de uma mensagem.',
          correct: false,
          explanation:
            'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
        },
        {
          text: 'Confidencialidade, integridade e autenticidade de uma sequência de mensagens.',
          correct: false,
          explanation:
            'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
        },
      ],
    },
    solution: 'Integridade e autenticidade de uma mensagem.',
    reasoning:
      'Um MAC deteta alterações e exige a chave partilhada para criar etiquetas. Não cifra nem garante ordem ou frescura sem autenticar contadores/contexto.',
    explanation: '/cadeiras/fsi/criptografia/#escolher-a-primitiva',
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
            'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
        },
        {
          text: 'A e B têm de trocar e validar certificados a priori.',
          correct: false,
          explanation:
            'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
        },
        {
          text: 'B tem de conhecer e validar a priori o certificado de A.',
          correct: false,
          explanation:
            'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
        },
        {
          text: 'A e B têm de ter certificados emitidos pela mesma Autoridade de Certificação.',
          correct: false,
          explanation:
            'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
        },
      ],
    },
    solution: 'A tem de conhecer e validar a priori o certificado de B.',
    reasoning:
      'A precisa de autenticar a chave de B antes de cifrar. O certificado pode ser obtido durante o protocolo, mas a validação deve preceder a utilização da chave.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
        },
        {
          text: 'Os seus certificados vêm instalados nos sistemas operativos ou browsers.',
          correct: true,
          explanation:
            'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
        },
        {
          text: 'Os seus certificados são fornecidos pelos websites que visitam.',
          correct: false,
          explanation:
            'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
        },
        {
          text: 'Apenas obtêm essa informação quando compram um certificado pessoal.',
          correct: false,
          explanation:
            'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
        },
      ],
    },
    solution:
      'Os seus certificados vêm instalados nos sistemas operativos ou browsers.',
    reasoning:
      'O sistema/browser distribui um conjunto de raízes de confiança. Um servidor pode enviar intermediários, mas não consegue tornar uma raiz arbitrária confiável.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
        },
        {
          text: 'Contém todos os certificados emitidos que podem ser utilizados.',
          correct: false,
          explanation:
            'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
        },
        {
          text: 'Contém apenas certificados emitidos que estão dentro do período de validade e podem ser utilizados.',
          correct: false,
          explanation:
            'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
        },
        {
          text: 'Contém todos os certificados emitidos, ainda dentro do período de validade, que não devem ser utilizados.',
          correct: true,
          explanation:
            'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
        },
      ],
    },
    solution:
      'Contém todos os certificados emitidos, ainda dentro do período de validade, que não devem ser utilizados.',
    reasoning:
      'A CRL identifica certificados revogados antes do fim da validade. A expiração é verificada separadamente; certificados expirados podem deixar de constar da lista.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
        },
        {
          text: 'A autenticação de chaves públicas.',
          correct: true,
          explanation:
            'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
        },
        {
          text: 'A partilha de chaves secretas assimétricas.',
          correct: false,
          explanation:
            'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
        },
        {
          text: 'A autenticação e confidencialidade de chaves públicas.',
          correct: false,
          explanation:
            'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
        },
      ],
    },
    solution: 'A autenticação de chaves públicas.',
    reasoning:
      'A PKI liga uma identidade a uma chave pública validada por uma cadeia de assinaturas até uma raiz de confiança. Uma chave pública não precisa de confidencialidade.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
            'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
        },
        {
          text: 'A confiança em A não pode ser maior que a confiança em B.',
          correct: false,
          explanation:
            'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
        },
        {
          text: 'B não pode funcionar enquanto não assinar o certificado de A.',
          correct: false,
          explanation:
            'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
        },
        {
          text: 'A confiança em B não pode ser maior que a confiança em A.',
          correct: true,
          explanation:
            'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
        },
      ],
    },
    solution: 'A confiança em B não pode ser maior que a confiança em A.',
    reasoning:
      'Se a única justificação para confiar em B é uma assinatura de A, a cadeia não dá a B uma confiança superior à depositada em A.',
    explanation: '/cadeiras/fsi/criptografia/#gestão-de-chaves',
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
        'Identifiquei as limitações do enunciado e justifiquei a resposta.',
      ],
    },
    solution:
      'A leitura habitual distingue falsos positivos (aceitar um impostor, risco de segurança) de falsos negativos (rejeitar o legítimo, problema de disponibilidade/usabilidade). Forjar e roubar dados biométricos também podem permitir personificação. Assim C é a resposta pretendida se “segurança” excluir disponibilidade. Em sentido amplo, todas podem representar riscos. As marcas manuscritas da cópia não são um gabarito fiável.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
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
            'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
        },
        {
          text: 'Um mecanismo de EA requer a utilização de um mecanismo de MA, mas não vice-versa.',
          correct: false,
          explanation:
            'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
        },
        {
          text: 'Na MA existe tipicamente um requisito que a mensagem foi enviada recentemente, pela entidade correta.',
          correct: false,
          explanation:
            'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
        },
        {
          text: 'Na EA, pretende-se verificar que a entidade participa em tempo real num protocolo.',
          correct: true,
          explanation:
            'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
        },
      ],
    },
    solution:
      'Na EA, pretende-se verificar que a entidade participa em tempo real num protocolo.',
    reasoning:
      'MA autentica a origem de uma mensagem, que pode ser antiga. EA exige prova de presença recente, por exemplo através de um desafio imprevisível.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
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
        'Identifiquei as limitações do enunciado e justifiquei a resposta.',
      ],
    },
    solution:
      'D é a recomendação para aplicações Web habituais: cookies Secure, HttpOnly e SameSite, acompanhados de defesa CSRF. Tokens em URLs podem sair por histórico, logs e referências. A cópia atribui crédito a C, mas combinar todos os canais aumenta a exposição e não é uma recomendação geral segura.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-web/#autenticação-e-palavras-passe',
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
            'Escolher uma password fraca cria uma vulnerabilidade; não é em si um ataque. As outras opções descrevem ações de obtenção de credenciais.',
        },
        {
          text: 'Data breach num servidor revela passwords de utilizadores.',
          correct: false,
          explanation:
            'Escolher uma password fraca cria uma vulnerabilidade; não é em si um ataque. As outras opções descrevem ações de obtenção de credenciais.',
        },
        {
          text: 'Site de phishing rouba credenciais de utilizadores.',
          correct: false,
          explanation:
            'Escolher uma password fraca cria uma vulnerabilidade; não é em si um ataque. As outras opções descrevem ações de obtenção de credenciais.',
        },
        {
          text: 'Malware regista keystrokes do utilizador.',
          correct: false,
          explanation:
            'Escolher uma password fraca cria uma vulnerabilidade; não é em si um ataque. As outras opções descrevem ações de obtenção de credenciais.',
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
            'No modelo do exercício, MitM pode intercetar, alterar, injetar e suprimir mensagens. Eavesdropper é passivo; off-path pode enviar pacotes sem observar diretamente o canal.',
        },
        {
          text: 'Um atacante off-path apenas pode receber pacotes.',
          correct: false,
          explanation:
            'No modelo do exercício, MitM pode intercetar, alterar, injetar e suprimir mensagens. Eavesdropper é passivo; off-path pode enviar pacotes sem observar diretamente o canal.',
        },
        {
          text: 'Um atacante on-path apenas pode enviar pacotes.',
          correct: false,
          explanation:
            'No modelo do exercício, MitM pode intercetar, alterar, injetar e suprimir mensagens. Eavesdropper é passivo; off-path pode enviar pacotes sem observar diretamente o canal.',
        },
        {
          text: 'Um atacante man-in-the-middle pode controlar todas as comunicações.',
          correct: true,
          explanation:
            'No modelo do exercício, MitM pode intercetar, alterar, injetar e suprimir mensagens. Eavesdropper é passivo; off-path pode enviar pacotes sem observar diretamente o canal.',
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
        'Identifiquei as limitações do enunciado e justifiquei a resposta.',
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
            'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
        },
        {
          text: 'A filtragem de pacotes não distingue tráfego recebido de tráfego enviado.',
          correct: false,
          explanation:
            'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
        },
        {
          text: 'Filtragem sem estado tem a desvantagem de mais difícil de configurar exceções para utilizadores legítimos.',
          correct: true,
          explanation:
            'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
        },
        {
          text: 'Filtragem com estado tem a vantagem de poder ser difícil de implementar.',
          correct: false,
          explanation:
            'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
        },
      ],
    },
    solution:
      'Filtragem sem estado tem a desvantagem de mais difícil de configurar exceções para utilizadores legítimos.',
    reasoning:
      'Uma firewall sem estado não reconhece respostas de ligações estabelecidas e exige regras explícitas que podem ser difíceis de manter. Pode distinguir interfaces/direções. Default deny reduz permissões por omissão; dificuldade de implementação não é vantagem.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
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
        'Identifiquei as limitações do enunciado e justifiquei a resposta.',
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
            'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada2.',
        },
        {
          text: 'DNS cache poisoning.',
          correct: false,
          explanation:
            'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada2.',
        },
        {
          text: 'Rogue DHCP.',
          correct: false,
          explanation:
            'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada2.',
        },
        {
          text: 'MAC flooding.',
          correct: false,
          explanation:
            'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada2.',
        },
      ],
    },
    solution: 'TCP session hijacking.',
    reasoning:
      'TCP pertence ao transporte. DNS e DHCP são protocolos de aplicação; MAC flooding atua na comutação de camada2.',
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
            'DNS spoofing falsifica a resolução de nomes. Inundar pedidos descreve uma forma de DoS, não a falsificação de respostas.',
        },
        {
          text: 'Ambos DNS spoofing e DNS cache poisoning permitem redirecionar utilizadores para máquinas maliciosas.',
          correct: false,
          explanation:
            'DNS spoofing falsifica a resolução de nomes. Inundar pedidos descreve uma forma de DoS, não a falsificação de respostas.',
        },
        {
          text: 'DNS spoofing consiste em inundar um servidor DNS com pedidos de registo de IPs.',
          correct: true,
          explanation:
            'DNS spoofing falsifica a resolução de nomes. Inundar pedidos descreve uma forma de DoS, não a falsificação de respostas.',
        },
        {
          text: 'DNS cache poisoning é um ataque direcionado a um servidor DNS legítimo.',
          correct: false,
          explanation:
            'DNS spoofing falsifica a resolução de nomes. Inundar pedidos descreve uma forma de DoS, não a falsificação de respostas.',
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
            'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
        },
        {
          text: 'Detetar padrões de ataques conhecidos.',
          correct: true,
          explanation:
            'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
        },
        {
          text: 'Identificar assinaturas digitais de servidores aos quais o malware tenta aceder.',
          correct: false,
          explanation:
            'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
        },
        {
          text: 'Detetar assinaturas pessoais que hackers deixam no código do malware que criam.',
          correct: false,
          explanation:
            'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
        },
      ],
    },
    solution: 'Detetar padrões de ataques conhecidos.',
    reasoning:
      'Uma assinatura de deteção é um padrão reconhecível de malware conhecido; não é necessariamente uma assinatura criptográfica.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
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
            'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
        },
        {
          text: 'Um worm pode ser utilizado para criar uma botnet.',
          correct: false,
          explanation:
            'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
        },
        {
          text: 'Um worm é um malware utilizado como “isco” para enganar utilizadores.',
          correct: true,
          explanation:
            'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
        },
        {
          text: 'Uma botnet é uma rede de computadores de malware com um controlo comum.',
          correct: false,
          explanation:
            'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
        },
      ],
    },
    solution:
      'Um worm é um malware utilizado como “isco” para enganar utilizadores.',
    reasoning:
      'Auto-propagação caracteriza um worm. Enganar o utilizador apresentando software como legítimo caracteriza um cavalo de Troia. “Computadores de malware” deve ler-se como computadores comprometidos.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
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
        'Identifiquei as limitações do enunciado e justifiquei a resposta.',
      ],
    },
    solution:
      'Todas podem ocorrer: terminar o antivírus prejudica a deteção, cifragem e mutação alteram padrões, e detetar a sandbox evita revelar comportamento malicioso. O enunciado não fornece uma opção inequivocamente correta.',
    reasoning:
      'A autoavaliação conserva as opções da prova sem impor uma resposta única quando faltam hipóteses.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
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
            'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
        },
        {
          text: 'Ataques man-in-the-middle, desde que o cliente valide o certificado do servidor.',
          correct: true,
          explanation:
            'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
        },
        {
          text: 'Análise de tráfego de rede para obter metadados.',
          correct: false,
          explanation:
            'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
        },
        {
          text: 'DNS spoofing.',
          correct: false,
          explanation:
            'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
        },
      ],
    },
    solution:
      'Ataques man-in-the-middle, desde que o cliente valide o certificado do servidor.',
    reasoning:
      'Com validação correta de nome/cadeia e algoritmos seguros, o atacante não consegue personificar o servidor. TLS não esconde todos os metadados, não corrige DNS nem torna seguro conteúdo HTTP.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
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
            'No handshake com certificados e (EC)DHE, TLS1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
        },
        {
          text: 'Corromper chave do servidor não afeta sessões passadas.',
          correct: true,
          explanation:
            'No handshake com certificados e (EC)DHE, TLS1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
        },
        {
          text: 'Por questões de performance, as ligações não garantem sempre perfect forward secrecy.',
          correct: false,
          explanation:
            'No handshake com certificados e (EC)DHE, TLS1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
        },
        {
          text: 'Utiliza transporte RSA em vez de Diffie-Hellman autenticado.',
          correct: false,
          explanation:
            'No handshake com certificados e (EC)DHE, TLS1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
        },
      ],
    },
    solution: 'Corromper chave do servidor não afeta sessões passadas.',
    reasoning:
      'No handshake com certificados e (EC)DHE, TLS1.3 remove transporte RSA e deriva segredos efémeros: comprometer depois a chave de assinatura do servidor não revela sessões antigas. O modo PSK-only e 0-RTT precisam de análise separada.',
    explanation: '/cadeiras/fsi/seguranca-redes/#observação-e-falsificação',
  },
];
