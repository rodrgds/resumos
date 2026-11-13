import type { ExamQuestion } from '../../lib/exam-question';

export const mt1Older: ExamQuestion[] = [
  {
    id: 'fsi-mt1-2023-resit-q1-1',
    title: 'Ameaça ou exploit',
    source: 'Recurso, 03/02/2023, questão 1.1',
    topic: 'conceitos',
    prompt:
      'Which of the following options is not usually categorised as a threat?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'JavaScript performing heap spraying.',
          correct: true,
          explanation:
            'Heap spraying é uma técnica de exploração. Os restantes exemplos são agentes ou eventos com potencial para causar dano.',
        },
        {
          text: 'Activist that disagrees with company policy.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Heap spraying é uma técnica de exploração. Os restantes exemplos são agentes ou eventos com potencial para causar dano.',
        },
        {
          text: 'Company that competes in the same area.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Heap spraying é uma técnica de exploração. Os restantes exemplos são agentes ou eventos com potencial para causar dano.',
        },
        {
          text: 'Natural catastrophe.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Heap spraying é uma técnica de exploração. Os restantes exemplos são agentes ou eventos com potencial para causar dano.',
        },
      ],
    },
    solution: 'JavaScript performing heap spraying.',
    reasoning:
      'Heap spraying é uma técnica de exploração. Os restantes exemplos são agentes ou eventos com potencial para causar dano.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2023-resit-q1-2',
    title: 'Modelo binário e resiliência',
    source: 'Recurso, 03/02/2023, questão 1.2',
    topic: 'conceitos',
    prompt:
      'Which of the following concepts is not associated with the binary model of security?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Formal definition.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O modelo binário procura provar uma propriedade sob hipóteses formais. Resiliência admite falhas e recuperação, sendo própria da gestão de risco.',
        },
        {
          text: 'Security proof.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O modelo binário procura provar uma propriedade sob hipóteses formais. Resiliência admite falhas e recuperação, sendo própria da gestão de risco.',
        },
        {
          text: 'Resilience.',
          correct: true,
          explanation:
            'O modelo binário procura provar uma propriedade sob hipóteses formais. Resiliência admite falhas e recuperação, sendo própria da gestão de risco.',
        },
        {
          text: 'Cryptography.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O modelo binário procura provar uma propriedade sob hipóteses formais. Resiliência admite falhas e recuperação, sendo própria da gestão de risco.',
        },
      ],
    },
    solution: 'Resilience.',
    reasoning:
      'O modelo binário procura provar uma propriedade sob hipóteses formais. Resiliência admite falhas e recuperação, sendo própria da gestão de risco.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2023-resit-q1-3',
    title: 'Comprometer um computador pessoal',
    source: 'Recurso, 03/02/2023, questão 1.3',
    topic: 'conceitos',
    prompt:
      'Identify a typical reason for an attacker to compromise a user’s machine.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Playing games on the user’s machine.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta da correção é roubar credenciais. Atacar uma máquina pessoal dá acesso a sessões, palavras-passe e outros dados do utilizador.',
        },
        {
          text: 'As part of a supply-chain attack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta da correção é roubar credenciais. Atacar uma máquina pessoal dá acesso a sessões, palavras-passe e outros dados do utilizador.',
        },
        {
          text: 'None of the other choices.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta da correção é roubar credenciais. Atacar uma máquina pessoal dá acesso a sessões, palavras-passe e outros dados do utilizador.',
        },
        {
          text: 'Stealing user’s credentials.',
          correct: true,
          explanation:
            'A resposta da correção é roubar credenciais. Atacar uma máquina pessoal dá acesso a sessões, palavras-passe e outros dados do utilizador.',
        },
      ],
    },
    solution: 'Stealing user’s credentials.',
    reasoning:
      'A resposta da correção é roubar credenciais. Atacar uma máquina pessoal dá acesso a sessões, palavras-passe e outros dados do utilizador.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2023-resit-q1-4',
    title: 'Dimensões da matriz de risco',
    source: 'Recurso, 03/02/2023, questão 1.4',
    topic: 'conceitos',
    prompt: 'The rows and columns of a risk assessment matrix correspond to:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Level of severity/Cost of mitigation',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A matriz combina probabilidade de ocorrência e gravidade do impacto. O custo de mitigação ajuda a decidir o tratamento, mas não é uma destas duas dimensões.',
        },
        {
          text: 'Probability of occurrence/Level of severity',
          correct: true,
          explanation:
            'A matriz combina probabilidade de ocorrência e gravidade do impacto. O custo de mitigação ajuda a decidir o tratamento, mas não é uma destas duas dimensões.',
        },
        {
          text: 'Level of severity/Accuracy of information',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A matriz combina probabilidade de ocorrência e gravidade do impacto. O custo de mitigação ajuda a decidir o tratamento, mas não é uma destas duas dimensões.',
        },
        {
          text: 'Probability of occurrence/Cost of mitigation',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A matriz combina probabilidade de ocorrência e gravidade do impacto. O custo de mitigação ajuda a decidir o tratamento, mas não é uma destas duas dimensões.',
        },
      ],
    },
    solution: 'Probability of occurrence/Level of severity',
    reasoning:
      'A matriz combina probabilidade de ocorrência e gravidade do impacto. O custo de mitigação ajuda a decidir o tratamento, mas não é uma destas duas dimensões.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-1',
    title: 'Execução de shellcode na stack',
    source: 'Recurso, 03/02/2023, questão 2.1',
    topic: 'software',
    prompt:
      'During the buffer overflow lab, you explored a buffer overflow vulnerability using shellcode. Which technique could be used to make it impossible run shellcode in the stack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Address Space Layout Randomisation',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. DEP marca a stack como não executável. ASLR dificulta conhecer endereços e canários detetam corrupção antes do retorno, mas nenhum deles impõe a permissão de execução da página.',
        },
        {
          text: 'Stack Canary',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. DEP marca a stack como não executável. ASLR dificulta conhecer endereços e canários detetam corrupção antes do retorno, mas nenhum deles impõe a permissão de execução da página.',
        },
        {
          text: 'Data Execution Prevention',
          correct: true,
          explanation:
            'DEP marca a stack como não executável. ASLR dificulta conhecer endereços e canários detetam corrupção antes do retorno, mas nenhum deles impõe a permissão de execução da página.',
        },
        {
          text: 'None of the other choices',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. DEP marca a stack como não executável. ASLR dificulta conhecer endereços e canários detetam corrupção antes do retorno, mas nenhum deles impõe a permissão de execução da página.',
        },
      ],
    },
    solution: 'Data Execution Prevention',
    reasoning:
      'DEP marca a stack como não executável. ASLR dificulta conhecer endereços e canários detetam corrupção antes do retorno, mas nenhum deles impõe a permissão de execução da página.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-2',
    title: 'Proteção desativada na compilação',
    source: 'Recurso, 03/02/2023, questão 2.2',
    topic: 'software',
    prompt:
      'In the buffer overflow lab, you created a malicious input that overwrites the return address of the vulnerable function with the address of the shellcode. Which protection had to be disabled during compilation?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Stack Canary',
          correct: true,
          explanation:
            'A opção esperada é Stack Canary: o compilador insere a verificação do canário antes do retorno. Para executar código na stack também é necessário permitir execução nessa região; a pergunta distingue a proteção contra sobrescrever o retorno.',
        },
        {
          text: 'Data Execution Prevention',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção esperada é Stack Canary: o compilador insere a verificação do canário antes do retorno. Para executar código na stack também é necessário permitir execução nessa região; a pergunta distingue a proteção contra sobrescrever o retorno.',
        },
        {
          text: 'None of the other choices',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção esperada é Stack Canary: o compilador insere a verificação do canário antes do retorno. Para executar código na stack também é necessário permitir execução nessa região; a pergunta distingue a proteção contra sobrescrever o retorno.',
        },
        {
          text: 'Address Space Layout Randomisation',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção esperada é Stack Canary: o compilador insere a verificação do canário antes do retorno. Para executar código na stack também é necessário permitir execução nessa região; a pergunta distingue a proteção contra sobrescrever o retorno.',
        },
      ],
    },
    solution: 'Stack Canary',
    reasoning:
      'A opção esperada é Stack Canary: o compilador insere a verificação do canário antes do retorno. Para executar código na stack também é necessário permitir execução nessa região; a pergunta distingue a proteção contra sobrescrever o retorno.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-3',
    title: 'Format string e endereço inválido',
    source: 'Recurso, 03/02/2023, questão 2.3',
    topic: 'software',
    prompt:
      'Certain format strings can make a program crash (with very high probability). Which of the following printf commands is very likely to crash the program?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`int n=1; printf("%n%f",&n);`',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `%s` interpreta 1 como endereço de uma string e tenta lê-la, normalmente numa página inacessível. Várias opções têm comportamento indefinido por argumentos em falta ou tipos errados; a opção marcada é a que desreferencia diretamente o endereço 1.',
        },
        {
          text: '`int n=1; printf("%s%d",n);`',
          correct: true,
          explanation:
            '`%s` interpreta 1 como endereço de uma string e tenta lê-la, normalmente numa página inacessível. Várias opções têm comportamento indefinido por argumentos em falta ou tipos errados; a opção marcada é a que desreferencia diretamente o endereço 1.',
        },
        {
          text: '`int n=0; printf("%f%d",n);`',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `%s` interpreta 1 como endereço de uma string e tenta lê-la, normalmente numa página inacessível. Várias opções têm comportamento indefinido por argumentos em falta ou tipos errados; a opção marcada é a que desreferencia diretamente o endereço 1.',
        },
        {
          text: '`int n=0; printf("%s%x",&n);`',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `%s` interpreta 1 como endereço de uma string e tenta lê-la, normalmente numa página inacessível. Várias opções têm comportamento indefinido por argumentos em falta ou tipos errados; a opção marcada é a que desreferencia diretamente o endereço 1.',
        },
      ],
    },
    solution: '`int n=1; printf("%s%d",n);`',
    reasoning:
      '`%s` interpreta 1 como endereço de uma string e tenta lê-la, normalmente numa página inacessível. Várias opções têm comportamento indefinido por argumentos em falta ou tipos errados; a opção marcada é a que desreferencia diretamente o endereço 1.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-4',
    title: 'Cobrir a posição do retorno',
    source: 'Recurso, 03/02/2023, questão 2.4',
    topic: 'software',
    prompt:
      'Remember the program below with a stack overflow vulnerability from the buffer overflow lab. Assume that `strlen(str)=400` and that we have a shellcode with 20 bytes. Consider a 32-bit architecture where valid addresses are aligned with multiples of 4. Which of the following input strings would not yield a successful attack?\n\n```c\nint bof(char *str) {\n  char buffer[100];\n  strcpy(buffer, str);\n  return 1;\n}\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Place the shellcode at str[380], write &buffer+300 to all positions from 0 to 100 and fill all remaining positions with NOPs.',
          correct: true,
          explanation:
            'No modelo do exercício, o endereço de retorno está depois do buffer de 100 bytes. Escrever endereços só até à posição 100 não cobre essa posição; ali ficam NOPs, interpretados como um endereço de retorno inválido. As outras opções cobrem o retorno e apontam para o shellcode ou para NOPs que conduzem até ele. A notação &buffer+k é usada aqui como deslocamento em bytes, como no enunciado.',
        },
        {
          text: 'Place the shellcode at str[380], write &buffer+300 to all positions from 0 to 200 and fill all remaining positions with NOPs.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo do exercício, o endereço de retorno está depois do buffer de 100 bytes. Escrever endereços só até à posição 100 não cobre essa posição; ali ficam NOPs, interpretados como um endereço de retorno inválido. As outras opções cobrem o retorno e apontam para o shellcode ou para NOPs que conduzem até ele. A notação &buffer+k é usada aqui como deslocamento em bytes, como no enunciado.',
        },
        {
          text: 'Place the shellcode at str[0] and write &buffer to all positions from 20 to 400.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo do exercício, o endereço de retorno está depois do buffer de 100 bytes. Escrever endereços só até à posição 100 não cobre essa posição; ali ficam NOPs, interpretados como um endereço de retorno inválido. As outras opções cobrem o retorno e apontam para o shellcode ou para NOPs que conduzem até ele. A notação &buffer+k é usada aqui como deslocamento em bytes, como no enunciado.',
        },
        {
          text: 'Place the shellcode at str[380] and write &buffer+380 to all positions from 0 to 380.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo do exercício, o endereço de retorno está depois do buffer de 100 bytes. Escrever endereços só até à posição 100 não cobre essa posição; ali ficam NOPs, interpretados como um endereço de retorno inválido. As outras opções cobrem o retorno e apontam para o shellcode ou para NOPs que conduzem até ele. A notação &buffer+k é usada aqui como deslocamento em bytes, como no enunciado.',
        },
      ],
    },
    solution:
      'Place the shellcode at str[380], write &buffer+300 to all positions from 0 to 100 and fill all remaining positions with NOPs.',
    reasoning:
      'No modelo do exercício, o endereço de retorno está depois do buffer de 100 bytes. Escrever endereços só até à posição 100 não cobre essa posição; ali ficam NOPs, interpretados como um endereço de retorno inválido. As outras opções cobrem o retorno e apontam para o shellcode ou para NOPs que conduzem até ele. A notação &buffer+k é usada aqui como deslocamento em bytes, como no enunciado.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-5',
    title: 'JIT e W^X',
    source: 'Recurso, 03/02/2023, questão 2.5',
    topic: 'software',
    prompt:
      'Just-In-Time (JIT) compilation is problematic in terms of security mainly because:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It violates the W^X principle.',
          correct: true,
          explanation:
            'A resposta esperada refere a necessidade de produzir instruções em memória e depois executá-las. Um JIT mal protegido permite ao atacante influenciar bytes executáveis. Implementações modernas podem alternar permissões de escrita e execução sem manter a página simultaneamente W e X.',
        },
        {
          text: 'It may remove protection mechanisms.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada refere a necessidade de produzir instruções em memória e depois executá-las. Um JIT mal protegido permite ao atacante influenciar bytes executáveis. Implementações modernas podem alternar permissões de escrita e execução sem manter a página simultaneamente W e X.',
        },
        {
          text: 'It inhibits static analysis of the program.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada refere a necessidade de produzir instruções em memória e depois executá-las. Um JIT mal protegido permite ao atacante influenciar bytes executáveis. Implementações modernas podem alternar permissões de escrita e execução sem manter a página simultaneamente W e X.',
        },
        {
          text: 'It may introduce vulnerabilities.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada refere a necessidade de produzir instruções em memória e depois executá-las. Um JIT mal protegido permite ao atacante influenciar bytes executáveis. Implementações modernas podem alternar permissões de escrita e execução sem manter a página simultaneamente W e X.',
        },
      ],
    },
    solution: 'It violates the W^X principle.',
    reasoning:
      'A resposta esperada refere a necessidade de produzir instruções em memória e depois executá-las. Um JIT mal protegido permite ao atacante influenciar bytes executáveis. Implementações modernas podem alternar permissões de escrita e execução sem manter a página simultaneamente W e X.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-6',
    title: 'Dados de controlo depois de free',
    source: 'Recurso, 03/02/2023, questão 2.6',
    topic: 'software',
    prompt:
      'In a use-after-free attack, the crucial information that is usually overwritten is:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pointers to functions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Reutilizar memória libertada pode dar controlo sobre apontadores de função, handlers ou tabelas virtuais. A chamada posterior através desses dados desvia a execução.',
        },
        {
          text: 'Exception handlers.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Reutilizar memória libertada pode dar controlo sobre apontadores de função, handlers ou tabelas virtuais. A chamada posterior através desses dados desvia a execução.',
        },
        {
          text: 'Virtual function tables.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Reutilizar memória libertada pode dar controlo sobre apontadores de função, handlers ou tabelas virtuais. A chamada posterior através desses dados desvia a execução.',
        },
        {
          text: 'All of the other choices.',
          correct: true,
          explanation:
            'Reutilizar memória libertada pode dar controlo sobre apontadores de função, handlers ou tabelas virtuais. A chamada posterior através desses dados desvia a execução.',
        },
      ],
    },
    solution: 'All of the other choices.',
    reasoning:
      'Reutilizar memória libertada pode dar controlo sobre apontadores de função, handlers ou tabelas virtuais. A chamada posterior através desses dados desvia a execução.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-7',
    title: 'Ordem de uma cadeia ROP',
    source: 'Recurso, 03/02/2023, questão 2.7',
    topic: 'software',
    prompt:
      'Suppose you intend to use Return Oriented Programming (ROP) to execute the instructions of functions f1, f2, f3, f4, f5 (in some order) and you have placed their addresses in stack as illustrated below. In which order are they executed?\n\n```text\nHigher address: &f3\n                &f1\n                &f5\n                &f4\nLower address:  &f2\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '2,4,5,1,3.',
          correct: true,
          explanation:
            'Cada retorno retira o endereço seguinte da stack. Partindo do endereço mais baixo, a sequência é f2, f4, f5, f1, f3, assumindo gadgets sem efeitos adicionais sobre a stack.',
        },
        {
          text: 'ROP does not use the stack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada retorno retira o endereço seguinte da stack. Partindo do endereço mais baixo, a sequência é f2, f4, f5, f1, f3, assumindo gadgets sem efeitos adicionais sobre a stack.',
        },
        {
          text: '3,1,5,4,2.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada retorno retira o endereço seguinte da stack. Partindo do endereço mais baixo, a sequência é f2, f4, f5, f1, f3, assumindo gadgets sem efeitos adicionais sobre a stack.',
        },
        {
          text: 'ROP can return to at most one function.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada retorno retira o endereço seguinte da stack. Partindo do endereço mais baixo, a sequência é f2, f4, f5, f1, f3, assumindo gadgets sem efeitos adicionais sobre a stack.',
        },
      ],
    },
    solution: '2,4,5,1,3.',
    reasoning:
      'Cada retorno retira o endereço seguinte da stack. Partindo do endereço mais baixo, a sequência é f2, f4, f5, f1, f3, assumindo gadgets sem efeitos adicionais sobre a stack.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-8',
    title: 'Ler uma variável não inicializada',
    source: 'Recurso, 03/02/2023, questão 2.8',
    topic: 'software',
    prompt:
      'The code `int n; printf("%d",n);` has a common vulnerability catalogued in the CERT Secure C Coding Standard. It is a violation of:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Constant-time security',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Ler o valor indeterminado de uma variável automática não inicializada pode ter comportamento indefinido. A distinção pedida é program safety; não há aqui um acesso demonstrado fora dos limites de um objeto.',
        },
        {
          text: 'Control-flow integrity',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Ler o valor indeterminado de uma variável automática não inicializada pode ter comportamento indefinido. A distinção pedida é program safety; não há aqui um acesso demonstrado fora dos limites de um objeto.',
        },
        {
          text: 'Program safety',
          correct: true,
          explanation:
            'Ler o valor indeterminado de uma variável automática não inicializada pode ter comportamento indefinido. A distinção pedida é program safety; não há aqui um acesso demonstrado fora dos limites de um objeto.',
        },
        {
          text: 'Memory safety',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Ler o valor indeterminado de uma variável automática não inicializada pode ter comportamento indefinido. A distinção pedida é program safety; não há aqui um acesso demonstrado fora dos limites de um objeto.',
        },
      ],
    },
    solution: 'Program safety',
    reasoning:
      'Ler o valor indeterminado de uma variável automática não inicializada pode ter comportamento indefinido. A distinção pedida é program safety; não há aqui um acesso demonstrado fora dos limites de um objeto.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-9',
    title: 'Heap spraying',
    source: 'Recurso, 03/02/2023, questão 2.9',
    topic: 'software',
    prompt: 'In heap spraying, the attacker does the following:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Uses a heap buffer overflow to fill the entire memory with shellcode.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O atacante preenche muitas alocações com cópias do payload para aumentar a probabilidade de um salto atingir uma delas. O spraying não exige, por si só, um overflow da heap.',
        },
        {
          text: 'Creates multiple copies of the shellcode in the heap.',
          correct: true,
          explanation:
            'O atacante preenche muitas alocações com cópias do payload para aumentar a probabilidade de um salto atingir uma delas. O spraying não exige, por si só, um overflow da heap.',
        },
        {
          text: 'None of the other choices.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O atacante preenche muitas alocações com cópias do payload para aumentar a probabilidade de um salto atingir uma delas. O spraying não exige, por si só, um overflow da heap.',
        },
        {
          text: 'Uses a programming technique known as spraying to control the heap.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O atacante preenche muitas alocações com cópias do payload para aumentar a probabilidade de um salto atingir uma delas. O spraying não exige, por si só, um overflow da heap.',
        },
      ],
    },
    solution: 'Creates multiple copies of the shellcode in the heap.',
    reasoning:
      'O atacante preenche muitas alocações com cópias do payload para aumentar a probabilidade de um salto atingir uma delas. O spraying não exige, por si só, um overflow da heap.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q2-10',
    title: 'Shadow stack',
    source: 'Recurso, 03/02/2023, questão 2.10',
    topic: 'software',
    prompt: 'A shadow stack is a security mechanism that:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Inverts the stack to make it harder to modify.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção é uma simplificação: a shadow stack conserva uma cópia protegida dos endereços de retorno, não necessariamente de todos os dados da stack. Antes do retorno, verifica-se a concordância dos endereços.',
        },
        {
          text: 'Uses two copies of the stack.',
          correct: true,
          explanation:
            'A opção é uma simplificação: a shadow stack conserva uma cópia protegida dos endereços de retorno, não necessariamente de todos os dados da stack. Antes do retorno, verifica-se a concordância dos endereços.',
        },
        {
          text: 'Cryptographically denies stack modification.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção é uma simplificação: a shadow stack conserva uma cópia protegida dos endereços de retorno, não necessariamente de todos os dados da stack. Antes do retorno, verifica-se a concordância dos endereços.',
        },
        {
          text: 'Hides the stack from the attacker.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A opção é uma simplificação: a shadow stack conserva uma cópia protegida dos endereços de retorno, não necessariamente de todos os dados da stack. Antes do retorno, verifica-se a concordância dos endereços.',
        },
      ],
    },
    solution: 'Uses two copies of the stack.',
    reasoning:
      'A opção é uma simplificação: a shadow stack conserva uma cópia protegida dos endereços de retorno, não necessariamente de todos os dados da stack. Antes do retorno, verifica-se a concordância dos endereços.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-1',
    title: 'PATH na chamada system',
    source: 'Recurso, 03/02/2023, questão 3.1',
    topic: 'sistemas',
    prompt:
      'Remember the program `int main() { system("ls"); return 0; }` from the environment variable and setuid program lab. Which of the following statements is not true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'None of the other choices is false.',
          correct: true,
          explanation:
            'A correção marca que nenhuma das outras é falsa: `system` usa uma shell e a procura de `ls` depende de PATH, que pode incluir o diretório atual. A execução com privilégios elevados depende de a shell os conservar, razão para o enunciado dizer may.',
        },
        {
          text: 'Another executable called ls in the working directory may be executed instead of the system /bin/ls command.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção marca que nenhuma das outras é falsa: `system` usa uma shell e a procura de `ls` depende de PATH, que pode incluir o diretório atual. A execução com privilégios elevados depende de a shell os conservar, razão para o enunciado dizer may.',
        },
        {
          text: 'Another executable in the PATH may be executed instead of the system /bin/ls command.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção marca que nenhuma das outras é falsa: `system` usa uma shell e a procura de `ls` depende de PATH, que pode incluir o diretório atual. A execução com privilégios elevados depende de a shell os conservar, razão para o enunciado dizer may.',
        },
        {
          text: 'If the program runs with root setuid, it may list all files in the current directory.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção marca que nenhuma das outras é falsa: `system` usa uma shell e a procura de `ls` depende de PATH, que pode incluir o diretório atual. A execução com privilégios elevados depende de a shell os conservar, razão para o enunciado dizer may.',
        },
      ],
    },
    solution: 'None of the other choices is false.',
    reasoning:
      'A correção marca que nenhuma das outras é falsa: `system` usa uma shell e a procura de `ls` depende de PATH, que pode incluir o diretório atual. A execução com privilégios elevados depende de a shell os conservar, razão para o enunciado dizer may.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-2',
    title: 'Containers e hipervisores',
    source: 'Recurso, 03/02/2023, questão 3.2',
    topic: 'sistemas',
    prompt:
      'There are several confinement approaches in operating systems. Which is true?\n\n1. A container allows a guest OS to run independently of a host OS.\n2. A sandbox allows applications to run independently of an OS.\n3. A container allows an OS to run independently from the underlying hardware through the use of virtual machines.\n4. An hypervisor allows an OS to run independently from the underlying hardware through the use of virtual machines.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A quarta descreve o hipervisor. Containers partilham o kernel do host, ao contrário de VMs que podem executar kernels convidados. A correção antiga assinala também a primeira, mas esta formulação não distingue user space de kernel e não deve ser aprendida como independência do sistema operativo anfitrião.',
    reasoning:
      'A quarta descreve o hipervisor. Containers partilham o kernel do host, ao contrário de VMs que podem executar kernels convidados. A correção antiga assinala também a primeira, mas esta formulação não distingue user space de kernel e não deve ser aprendida como independência do sistema operativo anfitrião.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-3',
    title: 'Reconhecer os princípios',
    source: 'Recurso, 03/02/2023, questão 3.3',
    topic: 'sistemas',
    prompt:
      'Which is not a systems security principle that we have studied in the classes?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Minimum privilege',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Os nomes ensinados incluem least privilege e economy of mechanism. Economy of privilege mistura estes dois nomes e não é um princípio da lista.',
        },
        {
          text: 'Open design',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Os nomes ensinados incluem least privilege e economy of mechanism. Economy of privilege mistura estes dois nomes e não é um princípio da lista.',
        },
        {
          text: 'Complete mediation',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Os nomes ensinados incluem least privilege e economy of mechanism. Economy of privilege mistura estes dois nomes e não é um princípio da lista.',
        },
        {
          text: 'Economy of privilege',
          correct: true,
          explanation:
            'Os nomes ensinados incluem least privilege e economy of mechanism. Economy of privilege mistura estes dois nomes e não é um princípio da lista.',
        },
      ],
    },
    solution: 'Economy of privilege',
    reasoning:
      'Os nomes ensinados incluem least privilege e economy of mechanism. Economy of privilege mistura estes dois nomes e não é um princípio da lista.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-4',
    title: 'Retirar privilégios permanentemente',
    source: 'Recurso, 03/02/2023, questão 3.4',
    topic: 'sistemas',
    prompt:
      'In a UNIX operating system, a process can change its permissions at runtime, by controlling the Effective User ID (EUID). The setuid primitive allows:\n\n1. The root user to change the permissions of the process into a non-privileged user, without the possibility to regain root privileges.\n2. The root user to change the permissions of the process into a non-privileged user, without the possibility to regain root privileges.\n3. The root user to change the permissions of the process into a non-privileged user, with the possibility to regain root privileges.\n4. A user to change the permissions of the process into another user, without the possibility to gain root privileges.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'As opções 1 e 2 estão duplicadas no original; a correção marca a primeira. Em Linux, `setuid(uid)` chamado com os privilégios apropriados altera RUID, EUID e saved UID, permitindo abandonar permanentemente o UID 0. `seteuid` permite uma redução temporária preservando o saved UID.',
    reasoning:
      'As opções 1 e 2 estão duplicadas no original; a correção marca a primeira. Em Linux, `setuid(uid)` chamado com os privilégios apropriados altera RUID, EUID e saved UID, permitindo abandonar permanentemente o UID 0. `seteuid` permite uma redução temporária preservando o saved UID.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-5',
    title: 'Seccomp estrito',
    source: 'Recurso, 03/02/2023, questão 3.5',
    topic: 'sistemas',
    prompt:
      'In Linux, Secure Computing Mode, seccomp for short, is an important reference monitor for system calls. Which of the following sentences is not true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All options are true.',
          correct: true,
          explanation:
            'A correção considera o modo estrito: apenas read, write, _exit e sigreturn são permitidos; open e fork são proibidos. Isto não descreve todos os filtros seccomp-bpf, que podem permitir essas chamadas e aplicar ações diferentes de terminar.',
        },
        {
          text: 'The seccomp reference monitor kills any process that violates its permissions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção considera o modo estrito: apenas read, write, _exit e sigreturn são permitidos; open e fork são proibidos. Isto não descreve todos os filtros seccomp-bpf, que podem permitir essas chamadas e aplicar ações diferentes de terminar.',
        },
        {
          text: 'A program in seccomp cannot open new files.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção considera o modo estrito: apenas read, write, _exit e sigreturn são permitidos; open e fork são proibidos. Isto não descreve todos os filtros seccomp-bpf, que podem permitir essas chamadas e aplicar ações diferentes de terminar.',
        },
        {
          text: 'A program in seccomp cannot fork child processes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção considera o modo estrito: apenas read, write, _exit e sigreturn são permitidos; open e fork são proibidos. Isto não descreve todos os filtros seccomp-bpf, que podem permitir essas chamadas e aplicar ações diferentes de terminar.',
        },
      ],
    },
    solution: 'All options are true.',
    reasoning:
      'A correção considera o modo estrito: apenas read, write, _exit e sigreturn são permitidos; open e fork são proibidos. Isto não descreve todos os filtros seccomp-bpf, que podem permitir essas chamadas e aplicar ações diferentes de terminar.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-6',
    title: 'Proteção da memória do kernel',
    source: 'Recurso, 03/02/2023, questão 3.6',
    topic: 'sistemas',
    prompt:
      'For efficiency reasons, the address space of the kernel is not completely independent from that of user processes due to kernel mapping. Which is not an implemented countermeasure by UNIX systems to prevent a user program from accessing kernel memory?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The kernel memory management abides by the W^X restrictions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O isolamento vem de permissões de páginas e modos de privilégio do processador, não de colocar a memória abaixo da stack. KASLR e W^X acrescentam defesas. A expressão kernel capabilities do original não deve ser confundida com as capabilities Linux que dividem privilégios de root.',
        },
        {
          text: 'Kernel Address Space Layout Randomisation (KASLR) loads the kernel to a random address each time the system boots.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O isolamento vem de permissões de páginas e modos de privilégio do processador, não de colocar a memória abaixo da stack. KASLR e W^X acrescentam defesas. A expressão kernel capabilities do original não deve ser confundida com as capabilities Linux que dividem privilégios de root.',
        },
        {
          text: 'Accessing kernel memory requires special kernel privileges, divided into distinct kernel capabilities.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O isolamento vem de permissões de páginas e modos de privilégio do processador, não de colocar a memória abaixo da stack. KASLR e W^X acrescentam defesas. A expressão kernel capabilities do original não deve ser confundida com as capabilities Linux que dividem privilégios de root.',
        },
        {
          text: 'The kernel memory is placed below the stack program memory, to make sure that a stack overflow cannot reach the kernel.',
          correct: true,
          explanation:
            'O isolamento vem de permissões de páginas e modos de privilégio do processador, não de colocar a memória abaixo da stack. KASLR e W^X acrescentam defesas. A expressão kernel capabilities do original não deve ser confundida com as capabilities Linux que dividem privilégios de root.',
        },
      ],
    },
    solution:
      'The kernel memory is placed below the stack program memory, to make sure that a stack overflow cannot reach the kernel.',
    reasoning:
      'O isolamento vem de permissões de páginas e modos de privilégio do processador, não de colocar a memória abaixo da stack. KASLR e W^X acrescentam defesas. A expressão kernel capabilities do original não deve ser confundida com as capabilities Linux que dividem privilégios de root.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-7',
    title: 'Hipóteses e ataques físicos',
    source: 'Recurso, 03/02/2023, questão 3.7',
    topic: 'sistemas',
    prompt:
      'Which is not an important assumption made by a modern operation system to guarantee that user files are kept secure?\n\n1. The hardware has not been compromised.\n2. The user never installs malicious applications with administrator privileges.\n3. No attacker has physical access to memory/disk when the system reboots or hibernates.\n4. The bootloader has not been compromised.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção antiga escolhe a terceira: o curso discute defesas para proteger armazenamento e arranque mesmo com acesso físico. Isto não significa que qualquer sistema operativo resista a qualquer acesso físico, nem que RAM e disco tenham as mesmas garantias. A validade depende do modelo de ameaça, cifragem, proteção de chaves e arranque verificado; hardware, bootloader ou software privilegiado comprometidos podem quebrar a confiança.',
    reasoning:
      'A correção antiga escolhe a terceira: o curso discute defesas para proteger armazenamento e arranque mesmo com acesso físico. Isto não significa que qualquer sistema operativo resista a qualquer acesso físico, nem que RAM e disco tenham as mesmas garantias. A validade depende do modelo de ameaça, cifragem, proteção de chaves e arranque verificado; hardware, bootloader ou software privilegiado comprometidos podem quebrar a confiança.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-8',
    title: 'Separar atores e permissões com RBAC',
    source: 'Recurso, 03/02/2023, questão 3.8',
    topic: 'sistemas',
    prompt:
      'Which of the following is an advantage of role-based access control?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Unlike access control lists, it allows defining the permissions that each actor has on every resource.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. RBAC associa utilizadores a papéis e permissões a esses papéis. Alterar um papel evita editar individualmente todos os utilizadores. Atributos dinâmicos caracterizam ABAC.',
        },
        {
          text: 'It is a more general form than access control lists, capabilities or attribute-based access control.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. RBAC associa utilizadores a papéis e permissões a esses papéis. Alterar um papel evita editar individualmente todos os utilizadores. Atributos dinâmicos caracterizam ABAC.',
        },
        {
          text: 'It allows a flexible management of access control policies according to dynamic user attributes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. RBAC associa utilizadores a papéis e permissões a esses papéis. Alterar um papel evita editar individualmente todos os utilizadores. Atributos dinâmicos caracterizam ABAC.',
        },
        {
          text: 'It allows decoupling access control policies into a relation between actors and roles and a relation between resources and roles.',
          correct: true,
          explanation:
            'RBAC associa utilizadores a papéis e permissões a esses papéis. Alterar um papel evita editar individualmente todos os utilizadores. Atributos dinâmicos caracterizam ABAC.',
        },
      ],
    },
    solution:
      'It allows decoupling access control policies into a relation between actors and roles and a relation between resources and roles.',
    reasoning:
      'RBAC associa utilizadores a papéis e permissões a esses papéis. Alterar um papel evita editar individualmente todos os utilizadores. Atributos dinâmicos caracterizam ABAC.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-9',
    title: 'Hereditariedade do ambiente',
    source: 'Recurso, 03/02/2023, questão 3.9',
    topic: 'sistemas',
    prompt:
      'In the environment variable and setuid program lab, we have experimented with environment variables and setuid programs. Which of the following sentences is not true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'If the shell detects that it is being run under a setuid process, it may drop its privilege.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `fork` copia o espaço de memória, incluindo o ambiente, sem filtrar variáveis por ser uma chamada de sistema. A shell e o loader podem ignorar ou retirar variáveis perigosas em execução privilegiada; isso é distinto de fork.',
        },
        {
          text: 'The system function allows calling a shell function within a program with the program’s environment.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `fork` copia o espaço de memória, incluindo o ambiente, sem filtrar variáveis por ser uma chamada de sistema. A shell e o loader podem ignorar ou retirar variáveis perigosas em execução privilegiada; isso é distinto de fork.',
        },
        {
          text: 'When a process forks a child process, it passes on its environment, excluding some critical variables if the fork is a system call.',
          correct: true,
          explanation:
            '`fork` copia o espaço de memória, incluindo o ambiente, sem filtrar variáveis por ser uma chamada de sistema. A shell e o loader podem ignorar ou retirar variáveis perigosas em execução privilegiada; isso é distinto de fork.',
        },
        {
          text: 'When the shell forks a child process, it passes on its environment, excluding some critical variables if the fork has a different effective user id.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. `fork` copia o espaço de memória, incluindo o ambiente, sem filtrar variáveis por ser uma chamada de sistema. A shell e o loader podem ignorar ou retirar variáveis perigosas em execução privilegiada; isso é distinto de fork.',
        },
      ],
    },
    solution:
      'When a process forks a child process, it passes on its environment, excluding some critical variables if the fork is a system call.',
    reasoning:
      '`fork` copia o espaço de memória, incluindo o ambiente, sem filtrar variáveis por ser uma chamada de sistema. A shell e o loader podem ignorar ou retirar variáveis perigosas em execução privilegiada; isso é distinto de fork.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q3-10',
    title: 'Quem pode fazer chmod',
    source: 'Recurso, 03/02/2023, questão 3.10',
    topic: 'sistemas',
    prompt:
      'The UNIX filesystem permissions are an important element to ensure security of critical administrative operations. Which of the following sentences is true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The group of a file can only be changed by the root user.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo Unix do curso, o dono e root podem alterar o modo do ficheiro. O dono pode mudar o grupo para um grupo de que seja membro; mudar o proprietário exige privilégios apropriados.',
        },
        {
          text: 'Only the owner of a file or the root user can change its permissions.',
          correct: true,
          explanation:
            'No modelo Unix do curso, o dono e root podem alterar o modo do ficheiro. O dono pode mudar o grupo para um grupo de que seja membro; mudar o proprietário exige privilégios apropriados.',
        },
        {
          text: 'The owner of a file can only be changed by the owner itself.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo Unix do curso, o dono e root podem alterar o modo do ficheiro. O dono pode mudar o grupo para um grupo de que seja membro; mudar o proprietário exige privilégios apropriados.',
        },
        {
          text: 'Not even the root user can change the permissions of files he does not own.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo Unix do curso, o dono e root podem alterar o modo do ficheiro. O dono pode mudar o grupo para um grupo de que seja membro; mudar o proprietário exige privilégios apropriados.',
        },
      ],
    },
    solution:
      'Only the owner of a file or the root user can change its permissions.',
    reasoning:
      'No modelo Unix do curso, o dono e root podem alterar o modo do ficheiro. O dono pode mudar o grupo para um grupo de que seja membro; mudar o proprietário exige privilégios apropriados.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-1',
    title: 'Impedir cookies em navegação cross-site',
    source: 'Recurso, 03/02/2023, questão 4.1',
    topic: 'web',
    prompt:
      'According the Same-Origin Policy (SOP), how can a web developer prevent a cookie from being sent by a HTML link from origin A that makes a request to origin B?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Defining cookies as being HTTPOnly.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Strict impede o envio do cookie em contexto cross-site. Lax pode enviá-lo numa navegação de topo por GET. Atenção: SameSite distingue sites, não origens; duas origens diferentes do mesmo site não ficam separadas por Strict.',
        },
        {
          text: 'Defining SameSite=Lax.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Strict impede o envio do cookie em contexto cross-site. Lax pode enviá-lo numa navegação de topo por GET. Atenção: SameSite distingue sites, não origens; duas origens diferentes do mesmo site não ficam separadas por Strict.',
        },
        {
          text: 'Defining SameSite=Strict.',
          correct: true,
          explanation:
            'Strict impede o envio do cookie em contexto cross-site. Lax pode enviá-lo numa navegação de topo por GET. Atenção: SameSite distingue sites, não origens; duas origens diferentes do mesmo site não ficam separadas por Strict.',
        },
        {
          text: 'Using only secure (HTTPS) cookies.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Strict impede o envio do cookie em contexto cross-site. Lax pode enviá-lo numa navegação de topo por GET. Atenção: SameSite distingue sites, não origens; duas origens diferentes do mesmo site não ficam separadas por Strict.',
        },
      ],
    },
    solution: 'Defining SameSite=Strict.',
    reasoning:
      'Strict impede o envio do cookie em contexto cross-site. Lax pode enviá-lo numa navegação de topo por GET. Atenção: SameSite distingue sites, não origens; duas origens diferentes do mesmo site não ficam separadas por Strict.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-2',
    title: 'Distinguir CSRF e XSS',
    source: 'Recurso, 03/02/2023, questão 4.2',
    topic: 'web',
    prompt:
      'Which is not an example of a Cross-Site Request Forgery (CSRF) attack?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A hidden JavaScript script in a malicious site tries to log in into the users’ web router in his home network, using default credentials, to install spyware.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção descreve injeção de script e execução no contexto da vítima, isto é, XSS. CSRF leva o navegador a emitir um pedido com efeitos numa aplicação, podendo existir sem leitura da resposta.',
        },
        {
          text: 'The source of an image in a malicious site sends a login request in a legitimate site with the attacker’s credentials.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção descreve injeção de script e execução no contexto da vítima, isto é, XSS. CSRF leva o navegador a emitir um pedido com efeitos numa aplicação, podendo existir sem leitura da resposta.',
        },
        {
          text: 'The submit button of a HTML form in a malicious site sends a money wiring request to the legitimate site of a bank where the user is logged in.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção descreve injeção de script e execução no contexto da vítima, isto é, XSS. CSRF leva o navegador a emitir um pedido com efeitos numa aplicação, podendo existir sem leitura da resposta.',
        },
        {
          text: 'The submit button of a HTML form in a malicious site sends, alongside a request to a legitimate site, a malicious JavaScript whose execution steals the user’s cookies.',
          correct: true,
          explanation:
            'A última opção descreve injeção de script e execução no contexto da vítima, isto é, XSS. CSRF leva o navegador a emitir um pedido com efeitos numa aplicação, podendo existir sem leitura da resposta.',
        },
      ],
    },
    solution:
      'The submit button of a HTML form in a malicious site sends, alongside a request to a legitimate site, a malicious JavaScript whose execution steals the user’s cookies.',
    reasoning:
      'A última opção descreve injeção de script e execução no contexto da vítima, isto é, XSS. CSRF leva o navegador a emitir um pedido com efeitos numa aplicação, podendo existir sem leitura da resposta.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-3',
    title: 'O que a SOP permite enviar',
    source: 'Recurso, 03/02/2023, questão 4.3',
    topic: 'web',
    prompt:
      'According the Same-Origin Policy (SOP), which of the following is allowed?\n\n1. JavaScript code in frame with origin A can manipulate the HTML code of page with origin B.\n2. JavaScript code in page with origin A can send a GET request to page with origin B.\n3. JavaScript code in page with origin A can send a POST request to frame with origin B.\n4. HTML code in frame with origin A can inspect the HTML code of sub-frame with origin B.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção escolhe GET, opção 2. Contudo, a SOP não proíbe por si só todos os POST cross-origin: um formulário pode fazer um POST simples para outra origem. A distinção essencial é enviar versus ler a resposta ou manipular o DOM. As opções 1 e 4 violam a separação de origens; 2 é possível, e 3 depende do mecanismo e dos cabeçalhos, pelo que o enunciado não justifica uma única escolha universal.',
    reasoning:
      'A correção escolhe GET, opção 2. Contudo, a SOP não proíbe por si só todos os POST cross-origin: um formulário pode fazer um POST simples para outra origem. A distinção essencial é enviar versus ler a resposta ou manipular o DOM. As opções 1 e 4 violam a separação de origens; 2 é possível, e 3 depende do mecanismo e dos cabeçalhos, pelo que o enunciado não justifica uma única escolha universal.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-4',
    title: 'Separar SQL e parâmetros',
    source: 'Recurso, 03/02/2023, questão 4.4',
    topic: 'web',
    prompt:
      'Consider the following SQL query, written in some server-side library, that is vulnerable to SQL injection. How could we prevent a SQL injection attack on this query?\n\n```text\nuName = getRequestString("username");\nuPass = getRequestString("userpassword");\nsql = \'SELECT * FROM Users WHERE Name="\' + uName + \'" AND Pass="\' + uPass + \'"\';\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Using Trusted Types, a feature of SQL engines that enforces input sanitisation.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Prepared statements mantêm a estrutura SQL separada dos valores. HTTPS protege o transporte mas não impede o servidor de interpretar input como SQL; mudar a ordem das condições não elimina a concatenação.',
        },
        {
          text: 'Not using string concatenation, and filling the username and userpassword arguments using prepared statements.',
          correct: true,
          explanation:
            'Prepared statements mantêm a estrutura SQL separada dos valores. HTTPS protege o transporte mas não impede o servidor de interpretar input como SQL; mudar a ordem das condições não elimina a concatenação.',
        },
        {
          text: 'The client-side application generates a fixed SQL query (for username and userpassword), sent securely via HTTPS.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Prepared statements mantêm a estrutura SQL separada dos valores. HTTPS protege o transporte mas não impede o servidor de interpretar input como SQL; mudar a ordem das condições não elimina a concatenação.',
        },
        {
          text: 'Changing the order of the clauses for the Name and Pass fields within the WHERE clause.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Prepared statements mantêm a estrutura SQL separada dos valores. HTTPS protege o transporte mas não impede o servidor de interpretar input como SQL; mudar a ordem das condições não elimina a concatenação.',
        },
      ],
    },
    solution:
      'Not using string concatenation, and filling the username and userpassword arguments using prepared statements.',
    reasoning:
      'Prepared statements mantêm a estrutura SQL separada dos valores. HTTPS protege o transporte mas não impede o servidor de interpretar input como SQL; mudar a ordem das condições não elimina a concatenação.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-5',
    title: 'Efeitos em pedidos GET',
    source: 'Recurso, 03/02/2023, questão 4.5',
    topic: 'web',
    prompt:
      'It is not recommended for HTTP GET requests to perform server side-effects because, by default:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'They are allowed across any origin.',
          correct: true,
          explanation:
            'Links, imagens e navegações podem provocar GET cross-origin sem dar ao atacante acesso ao corpo da resposta. Por isso GET não deve executar operações que alterem estado, e operações sensíveis precisam de proteção CSRF.',
        },
        {
          text: 'An attacker can always see its response.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Links, imagens e navegações podem provocar GET cross-origin sem dar ao atacante acesso ao corpo da resposta. Por isso GET não deve executar operações que alterem estado, e operações sensíveis precisam de proteção CSRF.',
        },
        {
          text: 'An attacker can steal cookies.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Links, imagens e navegações podem provocar GET cross-origin sem dar ao atacante acesso ao corpo da resposta. Por isso GET não deve executar operações que alterem estado, e operações sensíveis precisam de proteção CSRF.',
        },
        {
          text: 'They are not recorded in the server logs.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Links, imagens e navegações podem provocar GET cross-origin sem dar ao atacante acesso ao corpo da resposta. Por isso GET não deve executar operações que alterem estado, e operações sensíveis precisam de proteção CSRF.',
        },
      ],
    },
    solution: 'They are allowed across any origin.',
    reasoning:
      'Links, imagens e navegações podem provocar GET cross-origin sem dar ao atacante acesso ao corpo da resposta. Por isso GET não deve executar operações que alterem estado, e operações sensíveis precisam de proteção CSRF.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2023-resit-q4-6',
    title: 'Identificar o percurso de XSS',
    source: 'Recurso, 03/02/2023, questão 4.6',
    topic: 'web',
    prompt:
      'The figure illustrates a typical Cross-Site Scripting (XSS) attack. It is an example of:\n\nText equivalent of the diagram: (1) Hacker injects trusted website with malicious script. (2) Victim visits trusted website and triggers malicious script. (3) Victim’s browser executes malicious script and unknowingly forwards desired information (session token, cookie, etc.) to hacker.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A DOM-based XSS attack.',
          correct: false,
          explanation:
            'O atacante coloca o payload no site; a visita posterior de outra pessoa entrega e executa o script. Esse percurso corresponde a stored XSS.',
        },
        {
          text: 'A reflected XSS attack.',
          correct: false,
          explanation:
            'O atacante coloca o payload no site; a visita posterior de outra pessoa entrega e executa o script. Esse percurso corresponde a stored XSS.',
        },
        {
          text: 'A stored XSS attack.',
          correct: true,
          explanation:
            'O atacante coloca o payload no site; a visita posterior de outra pessoa entrega e executa o script. Esse percurso corresponde a stored XSS.',
        },
        {
          text: 'A subtype called a Cross-Frame Scripting (XFS) attack.',
          correct: false,
          explanation:
            'O atacante coloca o payload no site; a visita posterior de outra pessoa entrega e executa o script. Esse percurso corresponde a stored XSS.',
        },
      ],
    },
    solution: 'A stored XSS attack.',
    reasoning:
      'A correção marca stored XSS: o payload é colocado no site antes da visita da vítima. O ponto relevante é o armazenamento e entrega posterior, ao contrário de refletir input no mesmo pedido.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q1-1',
    title: 'Distinguir modelos de segurança',
    source: 'Recurso, 30/01/2024, questão 1.1',
    topic: 'conceitos',
    prompt:
      'There are many ways to approach security. Which statement is true?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The binary model advocates security by design.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A gestão de risco inclui recuperação após falhas. Uma prova binária exige hipóteses formais; security by design não é uma característica exclusiva desse modelo, pelo que a correção escolhe a recuperação.',
        },
        {
          text: 'The risk management model advocates system recovery after failure.',
          correct: true,
          explanation:
            'A gestão de risco inclui recuperação após falhas. Uma prova binária exige hipóteses formais; security by design não é uma característica exclusiva desse modelo, pelo que a correção escolhe a recuperação.',
        },
        {
          text: 'The risk management model advocates the formal definition of attacker capabilities.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A gestão de risco inclui recuperação após falhas. Uma prova binária exige hipóteses formais; security by design não é uma característica exclusiva desse modelo, pelo que a correção escolhe a recuperação.',
        },
        {
          text: 'The binary model advocates resilience and mitigation.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A gestão de risco inclui recuperação após falhas. Uma prova binária exige hipóteses formais; security by design não é uma característica exclusiva desse modelo, pelo que a correção escolhe a recuperação.',
        },
      ],
    },
    solution:
      'The risk management model advocates system recovery after failure.',
    reasoning:
      'A gestão de risco inclui recuperação após falhas. Uma prova binária exige hipóteses formais; security by design não é uma característica exclusiva desse modelo, pelo que a correção escolhe a recuperação.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2024-resit-q1-2',
    title: 'Objetivo de bug bounties',
    source: 'Recurso, 30/01/2024, questão 1.2',
    topic: 'conceitos',
    prompt:
      'Which can be considered a security motivation behind bug bounty programs?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To perform corporate espionage.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Recompensar a descoberta e divulgação coordenada permite corrigir falhas antes de serem exploradas ou reduzir o tempo de exposição.',
        },
        {
          text: 'To reduce the impact of “zero-days”.',
          correct: true,
          explanation:
            'Recompensar a descoberta e divulgação coordenada permite corrigir falhas antes de serem exploradas ou reduzir o tempo de exposição.',
        },
        {
          text: 'To prevent bugs from being discovered.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Recompensar a descoberta e divulgação coordenada permite corrigir falhas antes de serem exploradas ou reduzir o tempo de exposição.',
        },
        {
          text: 'To advertise security products.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Recompensar a descoberta e divulgação coordenada permite corrigir falhas antes de serem exploradas ou reduzir o tempo de exposição.',
        },
      ],
    },
    solution: 'To reduce the impact of “zero-days”.',
    reasoning:
      'Recompensar a descoberta e divulgação coordenada permite corrigir falhas antes de serem exploradas ou reduzir o tempo de exposição.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2024-resit-q1-3',
    title: 'Motivações contra servidores',
    source: 'Recurso, 30/01/2024, questão 1.3',
    topic: 'conceitos',
    prompt:
      'Which is not a common motivation for an attacker to compromise a server machine?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To steal users’ credentials.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Forçar atualizações de software não é a motivação maliciosa típica. As outras opções explicam ganhos ou efeitos de comprometer um servidor.',
        },
        {
          text: 'To disseminate false information.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Forçar atualizações de software não é a motivação maliciosa típica. As outras opções explicam ganhos ou efeitos de comprometer um servidor.',
        },
        {
          text: 'To perform a supply-chain attack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Forçar atualizações de software não é a motivação maliciosa típica. As outras opções explicam ganhos ou efeitos de comprometer um servidor.',
        },
        {
          text: 'To force software updates on the server.',
          correct: true,
          explanation:
            'Forçar atualizações de software não é a motivação maliciosa típica. As outras opções explicam ganhos ou efeitos de comprometer um servidor.',
        },
      ],
    },
    solution: 'To force software updates on the server.',
    reasoning:
      'Forçar atualizações de software não é a motivação maliciosa típica. As outras opções explicam ganhos ou efeitos de comprometer um servidor.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2024-resit-q1-4',
    title: 'Classificar Log4Shell',
    source: 'Recurso, 30/01/2024, questão 1.4',
    topic: 'conceitos',
    prompt:
      'How can we classify the famous log4j security incident into (V)ulnerability, (A)ttack and (T)hreat?\n\nText equivalent of the numbered diagram:\n1. Attacker.\n2. Attacker inserts a JNDI lookup into an HTTP header.\n3. The string is passed to Log4j for logging.\n4. Vulnerable Log4j implementation processes the string and queries the malicious LDAP server.\n5. The LDAP response points to a malicious Java class; Java loads it and executes it.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'V=3+4; A=2+5; T=1',
          correct: true,
          explanation:
            'A ameaça é o atacante (1). O percurso vulnerável é registar e interpretar o conteúdo na implementação Log4j (3+4). O ataque concretiza-se no input preparado e no código malicioso servido (2+5).',
        },
        {
          text: 'V=1+4; A=3; T=2+5',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A ameaça é o atacante (1). O percurso vulnerável é registar e interpretar o conteúdo na implementação Log4j (3+4). O ataque concretiza-se no input preparado e no código malicioso servido (2+5).',
        },
        {
          text: 'V=3+5; A=1+2; T=4',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A ameaça é o atacante (1). O percurso vulnerável é registar e interpretar o conteúdo na implementação Log4j (3+4). O ataque concretiza-se no input preparado e no código malicioso servido (2+5).',
        },
        {
          text: 'V=5; A=1+2; T=3+4',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A ameaça é o atacante (1). O percurso vulnerável é registar e interpretar o conteúdo na implementação Log4j (3+4). O ataque concretiza-se no input preparado e no código malicioso servido (2+5).',
        },
      ],
    },
    solution: 'V=3+4; A=2+5; T=1',
    reasoning:
      'A ameaça é o atacante (1). O percurso vulnerável é registar e interpretar o conteúdo na implementação Log4j (3+4). O ataque concretiza-se no input preparado e no código malicioso servido (2+5).',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-1',
    title: 'Definir program safety',
    source: 'Recurso, 30/01/2024, questão 2.1',
    topic: 'software',
    prompt:
      'Program safety is crucial to avoid security vulnerabilities. How can it be defined?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The program compiles in pedantic mode, i.e., without compiler warnings or critical errors.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Safety exige evitar comportamento indefinido nas execuções consideradas. Compilar sem avisos e adotar boas práticas não demonstram essa propriedade.',
        },
        {
          text: 'The program implements the best defensive programming practices.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Safety exige evitar comportamento indefinido nas execuções consideradas. Compilar sem avisos e adotar boas práticas não demonstram essa propriedade.',
        },
        {
          text: 'The program deploys countermeasures against memory corruption attacks.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Safety exige evitar comportamento indefinido nas execuções consideradas. Compilar sem avisos e adotar boas práticas não demonstram essa propriedade.',
        },
        {
          text: 'Program execution never encounters non-standardised, undefined behavior.',
          correct: true,
          explanation:
            'Safety exige evitar comportamento indefinido nas execuções consideradas. Compilar sem avisos e adotar boas práticas não demonstram essa propriedade.',
        },
      ],
    },
    solution:
      'Program execution never encounters non-standardised, undefined behavior.',
    reasoning:
      'Safety exige evitar comportamento indefinido nas execuções consideradas. Compilar sem avisos e adotar boas práticas não demonstram essa propriedade.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-2',
    title: 'Endereço do buffer no exploit',
    source: 'Recurso, 30/01/2024, questão 2.2',
    topic: 'software',
    prompt:
      'Remember the buffer overflow lab, where a program wrote user input to a local buffer using strcpy, which then overwrote the current return address placed in the stack to jump to the shellcode. To craft an exploit, why did we need to know the address of the local buffer?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'We needn’t know any address if we fill the buffer with NOPs and the shellcode at the end.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O valor escrito no retorno deve apontar para instruções do payload ou para o NOP sled. Os NOPs aumentam a margem para errar o endereço, mas não tornam válido um endereço arbitrário.',
        },
        {
          text: 'We needn’t know the buffer address if we place the shellcode at the start of the buffer.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O valor escrito no retorno deve apontar para instruções do payload ou para o NOP sled. Os NOPs aumentam a margem para errar o endereço, mas não tornam válido um endereço arbitrário.',
        },
        {
          text: 'Because we need it to avoid overriding the current return address with the shellcode.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O valor escrito no retorno deve apontar para instruções do payload ou para o NOP sled. Os NOPs aumentam a margem para errar o endereço, mas não tornam válido um endereço arbitrário.',
        },
        {
          text: 'Because the value stored in the current return address needs to be itself a valid address.',
          correct: true,
          explanation:
            'O valor escrito no retorno deve apontar para instruções do payload ou para o NOP sled. Os NOPs aumentam a margem para errar o endereço, mas não tornam válido um endereço arbitrário.',
        },
      ],
    },
    solution:
      'Because the value stored in the current return address needs to be itself a valid address.',
    reasoning:
      'O valor escrito no retorno deve apontar para instruções do payload ou para o NOP sled. Os NOPs aumentam a margem para errar o endereço, mas não tornam válido um endereço arbitrário.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-3',
    title: 'Limite de DEP',
    source: 'Recurso, 30/01/2024, questão 2.3',
    topic: 'software',
    prompt:
      'Which can be seen as a limitation of Data Execution Prevention, also called W^X?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It does not prevent against return-oriented programming attacks.',
          correct: true,
          explanation:
            'ROP reutiliza instruções em páginas já executáveis; não precisa de executar dados da stack. Conhecer endereços ou fazer spraying não altera permissões de execução.',
        },
        {
          text: 'An attacker can greatly increase its success rate by using so-called “spraying” techniques.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. ROP reutiliza instruções em páginas já executáveis; não precisa de executar dados da stack. Conhecer endereços ou fazer spraying não altera permissões de execução.',
        },
        {
          text: 'It is only emulated in software, and hard to implement with hardware support.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. ROP reutiliza instruções em páginas já executáveis; não precisa de executar dados da stack. Conhecer endereços ou fazer spraying não altera permissões de execução.',
        },
        {
          text: 'It is rendered useless if an attacker finds the base address of the stack or the heap.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. ROP reutiliza instruções em páginas já executáveis; não precisa de executar dados da stack. Conhecer endereços ou fazer spraying não altera permissões de execução.',
        },
      ],
    },
    solution:
      'It does not prevent against return-oriented programming attacks.',
    reasoning:
      'ROP reutiliza instruções em páginas já executáveis; não precisa de executar dados da stack. Conhecer endereços ou fazer spraying não altera permissões de execução.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-4',
    title: 'ROP com argumentos',
    source: 'Recurso, 30/01/2024, questão 2.4',
    topic: 'software',
    prompt:
      'Suppose you intend to use Return Oriented Programming to execute functions f1(x), f2, f3(y) in that order, with arguments x and y. Assuming that the stack grows from high to low addresses, how would prepare the stack, from low to high addresses starting at the return address?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '&f2 ; x ; &f1 ; y ; &f3',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo de argumentos na stack, depois de entrar em f1, o topo deve conter o retorno seguinte e só depois x. A última opção põe x na posição de retorno. É necessário preparar retornos e limpar argumentos, por exemplo com gadgets; nenhuma sequência dada o faz.',
        },
        {
          text: 'None of the other options.',
          correct: true,
          explanation:
            'No modelo de argumentos na stack, depois de entrar em f1, o topo deve conter o retorno seguinte e só depois x. A última opção põe x na posição de retorno. É necessário preparar retornos e limpar argumentos, por exemplo com gadgets; nenhuma sequência dada o faz.',
        },
        {
          text: '&f3 ; x ; &f2 ; &f1 ; y',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo de argumentos na stack, depois de entrar em f1, o topo deve conter o retorno seguinte e só depois x. A última opção põe x na posição de retorno. É necessário preparar retornos e limpar argumentos, por exemplo com gadgets; nenhuma sequência dada o faz.',
        },
        {
          text: '&f1 ; x ; &f2 ; &f3 ; y',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No modelo de argumentos na stack, depois de entrar em f1, o topo deve conter o retorno seguinte e só depois x. A última opção põe x na posição de retorno. É necessário preparar retornos e limpar argumentos, por exemplo com gadgets; nenhuma sequência dada o faz.',
        },
      ],
    },
    solution: 'None of the other options.',
    reasoning:
      'No modelo de argumentos na stack, depois de entrar em f1, o topo deve conter o retorno seguinte e só depois x. A última opção põe x na posição de retorno. É necessário preparar retornos e limpar argumentos, por exemplo com gadgets; nenhuma sequência dada o faz.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-5',
    title: 'Overflow e metadados do alocador',
    source: 'Recurso, 30/01/2024, questão 2.5',
    topic: 'software',
    prompt:
      'Consider the following program. Why is it exploitable?\n\n```c\nint main(void) {             // 1\n  char *buff1, *buff2;       // 2\n  buff1 = malloc(40);        // 3\n  buff2 = malloc(40);        // 4\n  gets(buff1);              // 5\n  free(buff1);              // 6\n  exit(0);                  // 7\n}\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Line 7 may abuse a use-after-free vulnerability in variable buff1.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O exercício usa o modelo histórico de alocador vulnerável: gets pode corromper metadados da heap e free pode usar esses valores numa escrita controlada. Não é um overflow da stack nem há uso explícito de buff1 depois de free. Alocadores modernos têm verificações, pelo que escrita arbitrária não é garantida só por este código.',
        },
        {
          text: 'Line 5 leads to a stack overflow into variable buff2.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O exercício usa o modelo histórico de alocador vulnerável: gets pode corromper metadados da heap e free pode usar esses valores numa escrita controlada. Não é um overflow da stack nem há uso explícito de buff1 depois de free. Alocadores modernos têm verificações, pelo que escrita arbitrária não é garantida só por este código.',
        },
        {
          text: 'An overflow in line 5 allows free to write to an arbitrary address.',
          correct: true,
          explanation:
            'O exercício usa o modelo histórico de alocador vulnerável: gets pode corromper metadados da heap e free pode usar esses valores numa escrita controlada. Não é um overflow da stack nem há uso explícito de buff1 depois de free. Alocadores modernos têm verificações, pelo que escrita arbitrária não é garantida só por este código.',
        },
        {
          text: 'It is not exploitable, since variables buff1 and buff2 are not used.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O exercício usa o modelo histórico de alocador vulnerável: gets pode corromper metadados da heap e free pode usar esses valores numa escrita controlada. Não é um overflow da stack nem há uso explícito de buff1 depois de free. Alocadores modernos têm verificações, pelo que escrita arbitrária não é garantida só por este código.',
        },
      ],
    },
    solution:
      'An overflow in line 5 allows free to write to an arbitrary address.',
    reasoning:
      'O exercício usa o modelo histórico de alocador vulnerável: gets pode corromper metadados da heap e free pode usar esses valores numa escrita controlada. Não é um overflow da stack nem há uso explícito de buff1 depois de free. Alocadores modernos têm verificações, pelo que escrita arbitrária não é garantida só por este código.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-6',
    title: 'Escolher um alvo no NOP sled',
    source: 'Recurso, 30/01/2024, questão 2.6',
    topic: 'software',
    prompt:
      'Remember the buffer overflow lab, where a program wrote user input to a local buffer using strcpy. You know that the address of the buffer is 0xFFBB0030, and the return address position in the stack is 0xFFBB0090. With an input of 0x200 bytes, filled with NOPs and the shellcode at the end, which value then written to the return address position will succeed in launching the shellcode?\n\n1. 0xFFBB0190\n2. 0xFFBB0030\n3. 0xFFBB0070\n4. 0xFFBB0090',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção marca 0xFFBB0190. O intervalo copiado começa em 0xFFBB0030 e termina em 0xFFBB022F; o destino escolhido fica depois da posição do retorno e antes do shellcode. Saltar para o início do buffer faria a execução passar pelos bytes do endereço sobrescrito em 0xFFBB0090, que já não são NOPs. Sem especificar todos os bytes e o tamanho do shellcode, não se deve prometer sucesso para qualquer endereço no intervalo.',
    reasoning:
      'A correção marca 0xFFBB0190. O intervalo copiado começa em 0xFFBB0030 e termina em 0xFFBB022F; o destino escolhido fica depois da posição do retorno e antes do shellcode. Saltar para o início do buffer faria a execução passar pelos bytes do endereço sobrescrito em 0xFFBB0090, que já não são NOPs. Sem especificar todos os bytes e o tamanho do shellcode, não se deve prometer sucesso para qualquer endereço no intervalo.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-7',
    title: 'Índice negativo',
    source: 'Recurso, 30/01/2024, questão 2.7',
    topic: 'software',
    prompt:
      'The following program has a common vulnerability catalogued in the CERT Secure C Coding Standard. It is a violation of:\n\n```c\nextern int tab[100];\nint lookup(int n, int aFlag) {\n  if (!aFlag && n < 100) return tab[n];\n  return -1;\n}\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Information-flow security',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A condição só limita n por cima. Com aFlag=0 e n=-1, lê tab[-1], fora do objeto. É preciso verificar também n>=0.',
        },
        {
          text: 'Control-flow integrity',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A condição só limita n por cima. Com aFlag=0 e n=-1, lê tab[-1], fora do objeto. É preciso verificar também n>=0.',
        },
        {
          text: 'Position independence',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A condição só limita n por cima. Com aFlag=0 e n=-1, lê tab[-1], fora do objeto. É preciso verificar também n>=0.',
        },
        {
          text: 'Memory safety',
          correct: true,
          explanation:
            'A condição só limita n por cima. Com aFlag=0 e n=-1, lê tab[-1], fora do objeto. É preciso verificar também n>=0.',
        },
      ],
    },
    solution: 'Memory safety',
    reasoning:
      'A condição só limita n por cima. Com aFlag=0 e n=-1, lê tab[-1], fora do objeto. É preciso verificar também n>=0.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-8',
    title: 'Formato constante ou input',
    source: 'Recurso, 30/01/2024, questão 2.8',
    topic: 'software',
    prompt:
      'Recall the vulnerable program from the format strings lab. Which statement is true? When the program is executed:\n\n```c\nvoid myprintf(char *msg) {         // 1\n  printf(msg);                    // 2\n}\nint main(int argc, char **argv) { // 3\n  char buf[1500];                 // 4\n  int len = fread(buf, sizeof(char), 1500, stdin); // 5\n  printf("Input size: %d\\n", len); // 6\n  myprintf(buf);                  // 7\n}\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The printf at line 6 can be manipulated by user input to read any data from the stack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A linha 2 interpreta buf como formato e pode consumir argumentos inexistentes, expondo valores da stack. A linha 6 tem formato constante. O exemplo também precisa de terminação NUL, que fread não acrescenta.',
        },
        {
          text: 'The printf at line 6 may read arbitrary user input written to the stack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A linha 2 interpreta buf como formato e pode consumir argumentos inexistentes, expondo valores da stack. A linha 6 tem formato constante. O exemplo também precisa de terminação NUL, que fread não acrescenta.',
        },
        {
          text: 'The printf at line 2, invoked by line 7, may read arbitrary user input written to the stack.',
          correct: true,
          explanation:
            'A linha 2 interpreta buf como formato e pode consumir argumentos inexistentes, expondo valores da stack. A linha 6 tem formato constante. O exemplo também precisa de terminação NUL, que fread não acrescenta.',
        },
        {
          text: 'The printf at line 2, invoked by line 7, will print the same as the printf at line 6.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A linha 2 interpreta buf como formato e pode consumir argumentos inexistentes, expondo valores da stack. A linha 6 tem formato constante. O exemplo também precisa de terminação NUL, que fread não acrescenta.',
        },
      ],
    },
    solution:
      'The printf at line 2, invoked by line 7, may read arbitrary user input written to the stack.',
    reasoning:
      'A linha 2 interpreta buf como formato e pode consumir argumentos inexistentes, expondo valores da stack. A linha 6 tem formato constante. O exemplo também precisa de terminação NUL, que fread não acrescenta.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q2-9',
    title: 'Momento da verificação do canário',
    source: 'Recurso, 30/01/2024, questão 2.9',
    topic: 'software',
    prompt:
      'Stack canaries are used to prevent stack overflows. When exactly are they verified?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'When executing the next function.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O epílogo verifica o canário antes de usar o retorno potencialmente corrompido. Detetar depois do salto seria demasiado tarde.',
        },
        {
          text: 'Before exiting the program.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O epílogo verifica o canário antes de usar o retorno potencialmente corrompido. Detetar depois do salto seria demasiado tarde.',
        },
        {
          text: 'After jumping to the return address.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O epílogo verifica o canário antes de usar o retorno potencialmente corrompido. Detetar depois do salto seria demasiado tarde.',
        },
        {
          text: 'Before jumping to the return address.',
          correct: true,
          explanation:
            'O epílogo verifica o canário antes de usar o retorno potencialmente corrompido. Detetar depois do salto seria demasiado tarde.',
        },
      ],
    },
    solution: 'Before jumping to the return address.',
    reasoning:
      'O epílogo verifica o canário antes de usar o retorno potencialmente corrompido. Detetar depois do salto seria demasiado tarde.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-1',
    title: 'Ambiente recebido por system',
    source: 'Recurso, 30/01/2024, questão 3.1',
    topic: 'sistemas',
    prompt:
      'Remember the program `int main() { system("/usr/bin/env"); return 0; }` from the environment variable and setuid program lab. How will the program behave?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It will call execve with an empty environment, since the program does not export any variable.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. system executa a cadeia através de /bin/sh -c. O processo herda um ambiente; não precisa de exportar novamente essas variáveis nem de ler .bashrc.',
        },
        {
          text: 'It will print the environment loaded from the current user’s .bashrc environment file.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. system executa a cadeia através de /bin/sh -c. O processo herda um ambiente; não precisa de exportar novamente essas variáveis nem de ler .bashrc.',
        },
        {
          text: 'It will call /bin/sh -c /usr/bin/env to print the current environment.',
          correct: true,
          explanation:
            'system executa a cadeia através de /bin/sh -c. O processo herda um ambiente; não precisa de exportar novamente essas variáveis nem de ler .bashrc.',
        },
        {
          text: 'None of the other options.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. system executa a cadeia através de /bin/sh -c. O processo herda um ambiente; não precisa de exportar novamente essas variáveis nem de ler .bashrc.',
        },
      ],
    },
    solution:
      'It will call /bin/sh -c /usr/bin/env to print the current environment.',
    reasoning:
      'system executa a cadeia através de /bin/sh -c. O processo herda um ambiente; não precisa de exportar novamente essas variáveis nem de ler .bashrc.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-2',
    title: 'IDOR e mediação completa',
    source: 'Recurso, 30/01/2024, questão 3.2',
    topic: 'sistemas',
    prompt:
      'A web IDOR attack, attributed to lack of authentication on an endpoint, is an example of a violation of which of the following principles?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Least common mechanism',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada acesso a um objeto tem de verificar a autorização. Verificar apenas noutro endpoint ou numa página anterior deixa pedidos diretos sem mediação.',
        },
        {
          text: 'Complete mediation',
          correct: true,
          explanation:
            'Cada acesso a um objeto tem de verificar a autorização. Verificar apenas noutro endpoint ou numa página anterior deixa pedidos diretos sem mediação.',
        },
        {
          text: 'Separation of privilege',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada acesso a um objeto tem de verificar a autorização. Verificar apenas noutro endpoint ou numa página anterior deixa pedidos diretos sem mediação.',
        },
        {
          text: 'Least privilege',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cada acesso a um objeto tem de verificar a autorização. Verificar apenas noutro endpoint ou numa página anterior deixa pedidos diretos sem mediação.',
        },
      ],
    },
    solution: 'Complete mediation',
    reasoning:
      'Cada acesso a um objeto tem de verificar a autorização. Verificar apenas noutro endpoint ou numa página anterior deixa pedidos diretos sem mediação.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-3',
    title: 'Root não é kernel mode',
    source: 'Recurso, 30/01/2024, questão 3.3',
    topic: 'sistemas',
    prompt:
      'Consider the kernel of a Unix OS. Mark the only correct option or that all are true.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The kernel has its own memory space, protected at the hardware level.',
          correct: true,
          explanation:
            'O hardware separa acessos de user mode e kernel mode. Um processo root continua normalmente em user mode; uma chamada de sistema atravessa a fronteira para o kernel.',
        },
        {
          text: 'All programs with root permissions run in kernel mode.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O hardware separa acessos de user mode e kernel mode. Um processo root continua normalmente em user mode; uma chamada de sistema atravessa a fronteira para o kernel.',
        },
        {
          text: 'All of the other options.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O hardware separa acessos de user mode e kernel mode. Um processo root continua normalmente em user mode; uma chamada de sistema atravessa a fronteira para o kernel.',
        },
        {
          text: 'A user-mode application can make some system calls without accessing the kernel.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O hardware separa acessos de user mode e kernel mode. Um processo root continua normalmente em user mode; uma chamada de sistema atravessa a fronteira para o kernel.',
        },
      ],
    },
    solution:
      'The kernel has its own memory space, protected at the hardware level.',
    reasoning:
      'O hardware separa acessos de user mode e kernel mode. Um processo root continua normalmente em user mode; uma chamada de sistema atravessa a fronteira para o kernel.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-4',
    title: 'EUID de um executável setuid',
    source: 'Recurso, 30/01/2024, questão 3.4',
    topic: 'sistemas',
    prompt:
      'Linux process privileges distinguish the real user id (RUID) from the effective user id (EUID). If an executable with its setuid permissions bit active is run, the process’s:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'RUID and EUID are set to the owner id.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na execução setuid, o EUID passa a ser o do dono, enquanto o RUID identifica quem iniciou o processo. O bit setgid é separado.',
        },
        {
          text: 'Group is set to the owner’s group.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na execução setuid, o EUID passa a ser o do dono, enquanto o RUID identifica quem iniciou o processo. O bit setgid é separado.',
        },
        {
          text: 'RUID is set to the owner id.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na execução setuid, o EUID passa a ser o do dono, enquanto o RUID identifica quem iniciou o processo. O bit setgid é separado.',
        },
        {
          text: 'EUID is set to the owner id.',
          correct: true,
          explanation:
            'Na execução setuid, o EUID passa a ser o do dono, enquanto o RUID identifica quem iniciou o processo. O bit setgid é separado.',
        },
      ],
    },
    solution: 'EUID is set to the owner id.',
    reasoning:
      'Na execução setuid, o EUID passa a ser o do dono, enquanto o RUID identifica quem iniciou o processo. O bit setgid é separado.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-5',
    title: 'Filtros seccomp no Docker',
    source: 'Recurso, 30/01/2024, questão 3.5',
    topic: 'sistemas',
    prompt:
      'Under Linux, Docker crucially relies on seccomp-bpf to confine containers. Select the only correct choice or mark that all choices are correct.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A container may fork a sub-container with more relaxed seccomp-bpf filters.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O perfil seccomp bloqueia determinadas chamadas. Os descendentes herdam as restrições e não as podem relaxar. Seccomp limita chamadas de sistema, não muda por si o UID.',
        },
        {
          text: 'With seccomp-bpf, root permissions are always removed from containers.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O perfil seccomp bloqueia determinadas chamadas. Os descendentes herdam as restrições e não as podem relaxar. Seccomp limita chamadas de sistema, não muda por si o UID.',
        },
        {
          text: 'All choices are correct.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O perfil seccomp bloqueia determinadas chamadas. Os descendentes herdam as restrições e não as podem relaxar. Seccomp limita chamadas de sistema, não muda por si o UID.',
        },
        {
          text: 'By default, Docker blocks some system calls inside containers.',
          correct: true,
          explanation:
            'O perfil seccomp bloqueia determinadas chamadas. Os descendentes herdam as restrições e não as podem relaxar. Seccomp limita chamadas de sistema, não muda por si o UID.',
        },
      ],
    },
    solution: 'By default, Docker blocks some system calls inside containers.',
    reasoning:
      'O perfil seccomp bloqueia determinadas chamadas. Os descendentes herdam as restrições e não as podem relaxar. Seccomp limita chamadas de sistema, não muda por si o UID.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-6',
    title: 'Detetar virtualização',
    source: 'Recurso, 30/01/2024, questão 3.6',
    topic: 'sistemas',
    prompt:
      'Why would a program want to detect if it is running in a virtualised environment?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because malware may want to disguise itself when being analysed by security teams.',
          correct: true,
          explanation:
            'Malware pode suspender comportamento malicioso numa VM de análise. A virtualização não garante transparência perfeita: temporização e características do ambiente podem denunciá-la.',
        },
        {
          text: 'It is not relevant because the hypervisor guarantees that this is never possible.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Malware pode suspender comportamento malicioso numa VM de análise. A virtualização não garante transparência perfeita: temporização e características do ambiente podem denunciá-la.',
        },
        {
          text: 'Because it may want to bypass the hypervisor if a virtualisation rootkit is installed.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Malware pode suspender comportamento malicioso numa VM de análise. A virtualização não garante transparência perfeita: temporização e características do ambiente podem denunciá-la.',
        },
        {
          text: 'Because the program’s developer may want to disguise it from hypervisor control.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Malware pode suspender comportamento malicioso numa VM de análise. A virtualização não garante transparência perfeita: temporização e características do ambiente podem denunciá-la.',
        },
      ],
    },
    solution:
      'Because malware may want to disguise itself when being analysed by security teams.',
    reasoning:
      'Malware pode suspender comportamento malicioso numa VM de análise. A virtualização não garante transparência perfeita: temporização e características do ambiente podem denunciá-la.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-7',
    title: 'PATH alterado pelo ficheiro env',
    source: 'Recurso, 30/01/2024, questão 3.7',
    topic: 'sistemas',
    prompt:
      'Recall the simplified bash script from the Linux Environment CTF. Why was it vulnerable?\n\n```bash\nexport $(/usr/bin/cat /home/flag_reader/env | /usr/bin/xargs)\necho " " > /home/flag_reader/env\nprintenv; exec /home/flag_reader/reader\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the printenv command was not invoked with an absolute path.',
          correct: true,
          explanation:
            'O ficheiro pode definir PATH. A chamada printenv sem caminho absoluto passa então a procurar o executável no PATH controlado. Limpar o ficheiro não remove as variáveis já exportadas.',
        },
        {
          text: 'It was not, only the /home/flag_reader/reader executable was vulnerable.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O ficheiro pode definir PATH. A chamada printenv sem caminho absoluto passa então a procurar o executável no PATH controlado. Limpar o ficheiro não remove as variáveis já exportadas.',
        },
        {
          text: 'Because the /usr/bin/xargs command was vulnerable to command injection.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O ficheiro pode definir PATH. A chamada printenv sem caminho absoluto passa então a procurar o executável no PATH controlado. Limpar o ficheiro não remove as variáveis já exportadas.',
        },
        {
          text: 'Because the script cleared the environment and would print the flag in its next run.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O ficheiro pode definir PATH. A chamada printenv sem caminho absoluto passa então a procurar o executável no PATH controlado. Limpar o ficheiro não remove as variáveis já exportadas.',
        },
      ],
    },
    solution:
      'Because the printenv command was not invoked with an absolute path.',
    reasoning:
      'O ficheiro pode definir PATH. A chamada printenv sem caminho absoluto passa então a procurar o executável no PATH controlado. Limpar o ficheiro não remove as variáveis já exportadas.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q3-8',
    title: 'Granularidade da matriz de acessos',
    source: 'Recurso, 30/01/2024, questão 3.8',
    topic: 'sistemas',
    prompt: 'Which is an advantage of using Access Control Matrices?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'They allow local storage next to each actor and resource.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma célula especifica permissões de um ator sobre um recurso. Armazenar junto do recurso corresponde a ACLs; agregar papéis corresponde a RBAC; atributos dinâmicos a ABAC.',
        },
        {
          text: 'They allow relaxing actor access to resources using dynamic attributes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma célula especifica permissões de um ator sobre um recurso. Armazenar junto do recurso corresponde a ACLs; agregar papéis corresponde a RBAC; atributos dinâmicos a ABAC.',
        },
        {
          text: 'They allow aggregating actor profiles into roles.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma célula especifica permissões de um ator sobre um recurso. Armazenar junto do recurso corresponde a ACLs; agregar papéis corresponde a RBAC; atributos dinâmicos a ABAC.',
        },
        {
          text: 'They allow fine-grained control of the permissions of actors on resources.',
          correct: true,
          explanation:
            'Uma célula especifica permissões de um ator sobre um recurso. Armazenar junto do recurso corresponde a ACLs; agregar papéis corresponde a RBAC; atributos dinâmicos a ABAC.',
        },
      ],
    },
    solution:
      'They allow fine-grained control of the permissions of actors on resources.',
    reasoning:
      'Uma célula especifica permissões de um ator sobre um recurso. Armazenar junto do recurso corresponde a ACLs; agregar papéis corresponde a RBAC; atributos dinâmicos a ABAC.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-1',
    title: 'Analogia do modelo Web',
    source: 'Recurso, 30/01/2024, questão 4.1',
    topic: 'web',
    prompt:
      'Which assignment can be seen as a valid analogy in the table below?\n\n| Systems Security | Web Security |\n| --- | --- |\n| Processes | 1 |\n| Files | 2 |\n| Sockets | 3 |\n| Sub-processes | 4 |',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1=DOM, 2=Cookies, 3=iFrames, 4=HTTP',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A analogia associa uma página a um processo, o DOM a dados manipuláveis, Fetch a comunicação e frames a contextos filhos. É uma analogia de capacidades, não identidade entre os mecanismos.',
        },
        {
          text: '1=Frames, 2=DOM, 3=Images, 4=Sub-frames',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A analogia associa uma página a um processo, o DOM a dados manipuláveis, Fetch a comunicação e frames a contextos filhos. É uma analogia de capacidades, não identidade entre os mecanismos.',
        },
        {
          text: '1=Pages, 2=DOM, 3=Fetch, 4=Frames',
          correct: true,
          explanation:
            'A analogia associa uma página a um processo, o DOM a dados manipuláveis, Fetch a comunicação e frames a contextos filhos. É uma analogia de capacidades, não identidade entre os mecanismos.',
        },
        {
          text: '1=Pages, 2=HTML, 3=JavaScript, 4=Popups',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A analogia associa uma página a um processo, o DOM a dados manipuláveis, Fetch a comunicação e frames a contextos filhos. É uma analogia de capacidades, não identidade entre os mecanismos.',
        },
      ],
    },
    solution: '1=Pages, 2=DOM, 3=Fetch, 4=Frames',
    reasoning:
      'A analogia associa uma página a um processo, o DOM a dados manipuláveis, Fetch a comunicação e frames a contextos filhos. É uma analogia de capacidades, não identidade entre os mecanismos.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-2',
    title: 'Domain e Path de cookies',
    source: 'Recurso, 30/01/2024, questão 4.2',
    topic: 'web',
    prompt:
      'Assuming the traditional configuration `SameSite=None`, when does a browser send a cookie to a server based on its origin? Choose the correct filling for the below table.\n\n| Request URL | Domain=login.fsi.pt; Path=/ | Domain=fsi.pt; Path=/ | Domain=fsi.pt; Path=/my/home |\n| --- | --- | --- | --- |\n| checkout.fsi.pt | 1 | 2 | 3 |\n| login.fsi.pt/my/home | 4 | 5 | 6 |',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1=Yes,2=Yes,3=No,4=Yes,5=Yes,6=Yes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. checkout.fsi.pt não coincide com login.fsi.pt, mas pertence ao domínio fsi.pt. O seu caminho / não coincide com /my/home. O segundo URL satisfaz os três cookies. Assume-se HTTPS e restantes condições satisfeitas; navegadores atuais exigem Secure para SameSite=None.',
        },
        {
          text: '1=No,2=Yes,3=No,4=Yes,5=Yes,6=Yes.',
          correct: true,
          explanation:
            'checkout.fsi.pt não coincide com login.fsi.pt, mas pertence ao domínio fsi.pt. O seu caminho / não coincide com /my/home. O segundo URL satisfaz os três cookies. Assume-se HTTPS e restantes condições satisfeitas; navegadores atuais exigem Secure para SameSite=None.',
        },
        {
          text: '1=No,2=No,3=Yes,4=No,5=No,6=Yes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. checkout.fsi.pt não coincide com login.fsi.pt, mas pertence ao domínio fsi.pt. O seu caminho / não coincide com /my/home. O segundo URL satisfaz os três cookies. Assume-se HTTPS e restantes condições satisfeitas; navegadores atuais exigem Secure para SameSite=None.',
        },
        {
          text: '1=No,2=Yes,3=Yes,4=Yes,5=Yes,6=Yes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. checkout.fsi.pt não coincide com login.fsi.pt, mas pertence ao domínio fsi.pt. O seu caminho / não coincide com /my/home. O segundo URL satisfaz os três cookies. Assume-se HTTPS e restantes condições satisfeitas; navegadores atuais exigem Secure para SameSite=None.',
        },
      ],
    },
    solution: '1=No,2=Yes,3=No,4=Yes,5=Yes,6=Yes.',
    reasoning:
      'checkout.fsi.pt não coincide com login.fsi.pt, mas pertence ao domínio fsi.pt. O seu caminho / não coincide com /my/home. O segundo URL satisfaz os três cookies. Assume-se HTTPS e restantes condições satisfeitas; navegadores atuais exigem Secure para SameSite=None.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-3',
    title: 'Origem é esquema host e porta',
    source: 'Recurso, 30/01/2024, questão 4.3',
    topic: 'web',
    prompt: 'Which is a valid SOP origin for requests between two pages?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'http://sigarra.up.pt:80/feup',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A origem é o triplo esquema, host e porta. O caminho /feup não faz parte da origem; um domínio com caminho mas sem esquema também não representa o triplo completo.',
        },
        {
          text: 'sigarra.up.pt/feup',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A origem é o triplo esquema, host e porta. O caminho /feup não faz parte da origem; um domínio com caminho mas sem esquema também não representa o triplo completo.',
        },
        {
          text: 'https://moodle.up.pt:443',
          correct: true,
          explanation:
            'A origem é o triplo esquema, host e porta. O caminho /feup não faz parte da origem; um domínio com caminho mas sem esquema também não representa o triplo completo.',
        },
        {
          text: 'fsi@moodle.up.pt:80',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A origem é o triplo esquema, host e porta. O caminho /feup não faz parte da origem; um domínio com caminho mas sem esquema também não representa o triplo completo.',
        },
      ],
    },
    solution: 'https://moodle.up.pt:443',
    reasoning:
      'A origem é o triplo esquema, host e porta. O caminho /feup não faz parte da origem; um domínio com caminho mas sem esquema também não representa o triplo completo.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-4',
    title: 'Imagem num email e efeitos no servidor',
    source: 'Recurso, 30/01/2024, questão 4.4',
    topic: 'web',
    prompt:
      'You receive an email with `<img src="http://bank.com/transfer?to=attacker"/>`. If the image is rendered by your email client, this is a vulnerability of which kind(s)?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Tracking, as the attacker will know when you open the email.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção assume um contexto que permite renderizar HTML, enviar a sessão e observar o pedido: há HTML injetado, potencial tracking e CSRF se o GET fizer a transferência. Estes efeitos dependem das proteções do cliente, de cookies e da observabilidade pelo atacante; não se concluem apenas do elemento img.',
        },
        {
          text: 'CSRF, if you are already logged in into your bank and it executes the transfer request.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção assume um contexto que permite renderizar HTML, enviar a sessão e observar o pedido: há HTML injetado, potencial tracking e CSRF se o GET fizer a transferência. Estes efeitos dependem das proteções do cliente, de cookies e da observabilidade pelo atacante; não se concluem apenas do elemento img.',
        },
        {
          text: 'All of the other options.',
          correct: true,
          explanation:
            'A correção assume um contexto que permite renderizar HTML, enviar a sessão e observar o pedido: há HTML injetado, potencial tracking e CSRF se o GET fizer a transferência. Estes efeitos dependem das proteções do cliente, de cookies e da observabilidade pelo atacante; não se concluem apenas do elemento img.',
        },
        {
          text: 'HTML injection, since the attacker can render HTML code in your email client’s page.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A correção assume um contexto que permite renderizar HTML, enviar a sessão e observar o pedido: há HTML injetado, potencial tracking e CSRF se o GET fizer a transferência. Estes efeitos dependem das proteções do cliente, de cookies e da observabilidade pelo atacante; não se concluem apenas do elemento img.',
        },
      ],
    },
    solution: 'All of the other options.',
    reasoning:
      'A correção assume um contexto que permite renderizar HTML, enviar a sessão e observar o pedido: há HTML injetado, potencial tracking e CSRF se o GET fizer a transferência. Estes efeitos dependem das proteções do cliente, de cookies e da observabilidade pelo atacante; não se concluem apenas do elemento img.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-5',
    title: 'Query parametrizada com uid',
    source: 'Recurso, 30/01/2024, questão 4.5',
    topic: 'web',
    prompt:
      'Consider the following SQL query, written in some server-side library, that is vulnerable to SQL injection. How could we prevent a SQL injection attack on this query?\n\n```text\nuid = getRequestString("uid");\nsql = "SELECT * FROM Users WHERE UserId = " + uid;\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Rewriting the query to use an ORM, which is immune to SQL injection attacks.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um parâmetro é tratado como valor, separado da sintaxe SQL. A injeção não exige ponto e vírgula; ORMs podem usar SQL concatenado e blind SQL injection é um ataque, não uma defesa.',
        },
        {
          text: 'Blacklisting the semicolon character to disallow injection of other SQL statements.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um parâmetro é tratado como valor, separado da sintaxe SQL. A injeção não exige ponto e vírgula; ORMs podem usar SQL concatenado e blind SQL injection é um ataque, não uma defesa.',
        },
        {
          text: 'Using blind SQL, a feature of SQL engines that prevents attackers to see query results.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um parâmetro é tratado como valor, separado da sintaxe SQL. A injeção não exige ponto e vírgula; ORMs podem usar SQL concatenado e blind SQL injection é um ataque, não uma defesa.',
        },
        {
          text: 'Using parameterised queries to not parse the uid argument with the query.',
          correct: true,
          explanation:
            'Um parâmetro é tratado como valor, separado da sintaxe SQL. A injeção não exige ponto e vírgula; ORMs podem usar SQL concatenado e blind SQL injection é um ataque, não uma defesa.',
        },
      ],
    },
    solution:
      'Using parameterised queries to not parse the uid argument with the query.',
    reasoning:
      'Um parâmetro é tratado como valor, separado da sintaxe SQL. A injeção não exige ponto e vírgula; ORMs podem usar SQL concatenado e blind SQL injection é um ataque, não uma defesa.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-6',
    title: 'Combinar XSS e CSRF',
    source: 'Recurso, 30/01/2024, questão 4.6',
    topic: 'web',
    prompt:
      'Remember the XSS + CSRF CTF. How could a working exploit be constructed?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Use XSS to forge a request to another site, and CSRF to send the user’s cookies.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. XSS permite executar o script que cria e submete o formulário; o pedido resultante pode explorar a confiança do outro site no navegador da vítima. CSRF não é o mecanismo que injeta HTML.',
        },
        {
          text: 'Use CSRF to inject an HTML button and click on it, and XSS to load a frame on click.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. XSS permite executar o script que cria e submete o formulário; o pedido resultante pode explorar a confiança do outro site no navegador da vítima. CSRF não é o mecanismo que injeta HTML.',
        },
        {
          text: 'Use XSS to inject and submit an HTML form, and CSRF to make a request to another site.',
          correct: true,
          explanation:
            'XSS permite executar o script que cria e submete o formulário; o pedido resultante pode explorar a confiança do outro site no navegador da vítima. CSRF não é o mecanismo que injeta HTML.',
        },
        {
          text: 'Use CSRF to inject an HTML form, and XSS to submit data to the form.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. XSS permite executar o script que cria e submete o formulário; o pedido resultante pode explorar a confiança do outro site no navegador da vítima. CSRF não é o mecanismo que injeta HTML.',
        },
      ],
    },
    solution:
      'Use XSS to inject and submit an HTML form, and CSRF to make a request to another site.',
    reasoning:
      'XSS permite executar o script que cria e submete o formulário; o pedido resultante pode explorar a confiança do outro site no navegador da vítima. CSRF não é o mecanismo que injeta HTML.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2024-resit-q4-7',
    title: 'Credenciais de fábrica no router',
    source: 'Recurso, 30/01/2024, questão 4.7',
    topic: 'web',
    prompt:
      'The figure illustrates a common home router attack. How could it be mitigated?\n\nText equivalent of the scenario: a user visits malicious.com; script from that page sends requests to the home router at 192.168.1.1 using its default administration credentials to change DNS settings. Later requests for bank.com are directed to a fake bank via the malicious DNS server.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Blacklisting JavaScript input in the router’s web frontend to prevent scripts injected by malicious.com.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Mudar as credenciais retira ao atacante o par conhecido com que autentica os pedidos ao router. Filtrar input JavaScript não impede pedidos de outra origem, e proteger bank.com não altera o router.',
        },
        {
          text: 'Defining SameSite=Strict in all requests processed by the router’s web backend, to limit cookies.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Mudar as credenciais retira ao atacante o par conhecido com que autentica os pedidos ao router. Filtrar input JavaScript não impede pedidos de outra origem, e proteger bank.com não altera o router.',
        },
        {
          text: 'Changing the default credentials (username and password) of the router’s web frontend (192.168.1.1).',
          correct: true,
          explanation:
            'Mudar as credenciais retira ao atacante o par conhecido com que autentica os pedidos ao router. Filtrar input JavaScript não impede pedidos de outra origem, e proteger bank.com não altera o router.',
        },
        {
          text: 'Using CSRF tokens to protect sensitive operations in the bank’s webpage (bank.com).',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Mudar as credenciais retira ao atacante o par conhecido com que autentica os pedidos ao router. Filtrar input JavaScript não impede pedidos de outra origem, e proteger bank.com não altera o router.',
        },
      ],
    },
    solution:
      'Changing the default credentials (username and password) of the router’s web frontend (192.168.1.1).',
    reasoning:
      'Mudar as credenciais retira ao atacante o par conhecido com que autentica os pedidos ao router. Filtrar input JavaScript não impede pedidos de outra origem, e proteger bank.com não altera o router.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2021-extra-q1-1',
    title: 'Motivações para comprometer servidores',
    source: 'Teste Intercalar, 11/12/2021, questão 1.1',
    topic: 'conceitos',
    prompt:
      'Indique duas motivações discutidas em aula para um atacante comprometer servidores/back-ends que fornecem serviços a um grande número de utilizadores comuns.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Por exemplo, roubar dados ou credenciais de muitos utilizadores e comprometer a cadeia de fornecimento para distribuir código malicioso aos clientes. Em cada caso, explica o ganho que o acesso ao servidor dá ao atacante.',
    reasoning:
      'Por exemplo, roubar dados ou credenciais de muitos utilizadores e comprometer a cadeia de fornecimento para distribuir código malicioso aos clientes. Em cada caso, explica o ganho que o acesso ao servidor dá ao atacante.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2021-extra-q1-2',
    title: 'Construir a matriz de risco',
    source: 'Teste Intercalar, 11/12/2021, questão 1.2',
    topic: 'conceitos',
    prompt:
      'Descreva as duas dimensões de uma matriz de análise de risco como aquela apresentada na figura (a ordem é irrelevante, desde que o conteúdo das células faça sentido).',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Os eixos representam probabilidade de ocorrência e gravidade do impacto. Cada célula cruza uma probabilidade com uma gravidade para classificar o risco. A matriz é qualitativa e não substitui dados sobre frequências e perdas.',
    reasoning:
      'Os eixos representam probabilidade de ocorrência e gravidade do impacto. Cada célula cruza uma probabilidade com uma gravidade para classificar o risco. A matriz é qualitativa e não substitui dados sobre frequências e perdas.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-1',
    title: 'NOP e bytes nulos em shellcode',
    source: 'Teste Intercalar, 11/12/2021, questão 2.1',
    topic: 'software',
    prompt:
      'No desenvolvimento de shell code, o objetivo é criar uma sequência de bytes que possa ser injetada numa máquina comprometida, e.g., por um buffer overflow. Explique se (e como) as seguintes propriedades de shell code facilitam ou dificultam a tomada de controlo:\n\na) O shell code contém o valor 0x90, o código da instrução NOP.\n\nb) O shell code contém o byte com valor nulo 0x00.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'a) Em x86, uma sequência de NOP antes do shellcode permite saltar para vários pontos e ainda chegar ao código, reduzindo a precisão necessária. b) Se a injeção usar uma função de strings C como strcpy, 0x00 termina a cópia e pode impedir que o resto do payload chegue à memória. O efeito do nulo depende do canal de entrada; não é uma proibição universal de código de máquina.',
    reasoning:
      'a) Em x86, uma sequência de NOP antes do shellcode permite saltar para vários pontos e ainda chegar ao código, reduzindo a precisão necessária. b) Se a injeção usar uma função de strings C como strcpy, 0x00 termina a cópia e pode impedir que o resto do payload chegue à memória. O efeito do nulo depende do canal de entrada; não é uma proibição universal de código de máquina.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-3',
    title: 'Preparar uma cadeia ROP com parâmetros',
    source: 'Teste Intercalar, 11/12/2021, questão 2.3',
    topic: 'software',
    prompt:
      'Recorde o que estudou sobre Return Oriented Programming.\n\na) Suponha que pretende utilizar Return Oriented Programming para executar as instruções das funções f1, f2, f3, f4, f5, por esta ordem. Ilustre como colocaria os endereços dessas funções na stack, assumindo que não recebem parâmetros. Justifique.\n\nb) Das 5 funções acima, a qual seria mais fácil passar parâmetros? Explique porquê e indique de que forma poderia passar esses parâmetros à função.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'a) No modelo simplificado com stack descendente e funções/gadgets que só consomem o retorno, coloca de endereços baixos para altos: &f1, &f2, &f3, &f4, &f5. Cada ret consome o endereço seguinte. b) É mais fácil passar argumentos à última função f5: depois de &f5 coloca um endereço de retorno final e os argumentos segundo a convenção de chamada na stack. Nas funções anteriores, os argumentos podem interferir com os retornos seguintes, exigindo gadgets de limpeza. Em ABIs com argumentos em registos, são necessários gadgets para carregar esses registos.',
    reasoning:
      'a) No modelo simplificado com stack descendente e funções/gadgets que só consomem o retorno, coloca de endereços baixos para altos: &f1, &f2, &f3, &f4, &f5. Cada ret consome o endereço seguinte. b) É mais fácil passar argumentos à última função f5: depois de &f5 coloca um endereço de retorno final e os argumentos segundo a convenção de chamada na stack. Nas funções anteriores, os argumentos podem interferir com os retornos seguintes, exigindo gadgets de limpeza. Em ABIs com argumentos em registos, são necessários gadgets para carregar esses registos.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-4',
    title: 'Compilação JIT e código controlado',
    source: 'Teste Intercalar, 11/12/2021, questão 2.4',
    topic: 'software',
    prompt:
      'Explique o que é Just-in-Time (JIT) Compilation, e porque é que este tipo de processo pode facilitar ataques de tomada de controlo.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'JIT traduz código para instruções nativas durante a execução. Se input do atacante influenciar os bytes gerados, pode colocar instruções úteis em memória executável e depois desviar a execução para elas, como em JIT spraying. O problema exige controlar geração e desvio; usar JIT não implica automaticamente uma vulnerabilidade.',
    reasoning:
      'JIT traduz código para instruções nativas durante a execução. Se input do atacante influenciar os bytes gerados, pode colocar instruções úteis em memória executável e depois desviar a execução para elas, como em JIT spraying. O problema exige controlar geração e desvio; usar JIT não implica automaticamente uma vulnerabilidade.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-6',
    title: 'Contornar ASLR',
    source: 'Teste Intercalar, 11/12/2021, questão 2.6',
    topic: 'software',
    prompt:
      'Indique, justificando, duas formas de contornar mecanismos de Address Space Layout Randomization.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Uma fuga de informação pode revelar um endereço e permitir calcular outros deslocamentos no mesmo módulo. Tentativas repetidas podem ainda adivinhar endereços se a entropia for baixa e o serviço permitir novas tentativas. ROP também precisa de localizar gadgets; não elimina por si a necessidade de conhecer endereços.',
    reasoning:
      'Uma fuga de informação pode revelar um endereço e permitir calcular outros deslocamentos no mesmo módulo. Tentativas repetidas podem ainda adivinhar endereços se a entropia for baixa e o serviço permitir novas tentativas. ROP também precisa de localizar gadgets; não elimina por si a necessidade de conhecer endereços.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-7',
    title: 'Dispor dados junto do canário',
    source: 'Teste Intercalar, 11/12/2021, questão 2.7',
    topic: 'software',
    prompt:
      'Recorde o que estudou sobre mecanismos de proteção com base em canários. Indique como um compilador pode dispor na stack as seguintes zonas, para dificultar ao máximo um ataque por tomada de controlo: 1 variável local: buffer, 2 variável local: apontador para função, 3 canário, 4 frame/return address, 5 parâmetros recebidos, 6 cópia de parâmetros recebidos. Justifique.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'No modelo de stack descendente, de endereços altos para baixos: parâmetros recebidos (5), frame/return address (4), canário (3), buffer (1), variáveis sensíveis como apontador para função (2) e cópia de parâmetros (6). Assim um overflow sequencial do buffer em direção a endereços maiores encontra o canário antes do retorno; os apontadores e cópias usados pela função ficam do outro lado do buffer. A ordem exata entre 2 e 6 pode variar. O canário não impede escritas arbitrárias nem protege automaticamente todos os dados.',
    reasoning:
      'No modelo de stack descendente, de endereços altos para baixos: parâmetros recebidos (5), frame/return address (4), canário (3), buffer (1), variáveis sensíveis como apontador para função (2) e cópia de parâmetros (6). Assim um overflow sequencial do buffer em direção a endereços maiores encontra o canário antes do retorno; os apontadores e cópias usados pela função ficam do outro lado do buffer. A ordem exata entre 2 e 6 pode variar. O canário não impede escritas arbitrárias nem protege automaticamente todos os dados.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q2-8',
    title: 'Shadow stack e retornos',
    source: 'Teste Intercalar, 11/12/2021, questão 2.8',
    topic: 'software',
    prompt:
      'O que é uma Shadow Stack e que tipo de ataques permite mitigar? Justifique a sua resposta.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'É uma estrutura protegida que conserva endereços de retorno legítimos, em paralelo com a stack normal. Antes de retornar, compara o destino com a cópia. Pode detetar sobrescrita do retorno e cadeias ROP que dependem dessa sobrescrita. A proteção exige que o atacante não consiga modificar também a shadow stack e não cobre todos os desvios por apontadores de função.',
    reasoning:
      'É uma estrutura protegida que conserva endereços de retorno legítimos, em paralelo com a stack normal. Antes de retornar, compara o destino com a cópia. Pode detetar sobrescrita do retorno e cadeias ROP que dependem dessa sobrescrita. A proteção exige que o atacante não consiga modificar também a shadow stack e não cobre todos os desvios por apontadores de função.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2021-extra-q3-1b',
    title: 'Proteção por omissão',
    source: 'Teste Intercalar, 11/12/2021, questão 3.1b',
    topic: 'sistemas',
    prompt:
      'Explique o princípio da proteção por omissão e dê um exemplo da sua aplicação correta.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'O acesso é negado salvo autorização explícita. Por exemplo, um novo endpoint administrativo começa por recusar todos os utilizadores e só permite a operação após verificar o papel necessário. Uma falha a carregar a política deve manter a negação, em vez de abrir o acesso.',
    reasoning:
      'O acesso é negado salvo autorização explícita. Por exemplo, um novo endpoint administrativo começa por recusar todos os utilizadores e só permite a operação após verificar o papel necessário. Uma falha a carregar a política deve manter a negação, em vez de abrir o acesso.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-extra-q3-2',
    title: 'Vantagem e limite das ACLs',
    source: 'Teste Intercalar, 11/12/2021, questão 3.2',
    topic: 'sistemas',
    prompt:
      'Apresente um aspeto positivo e um aspeto negativo dos mecanismos de controlo de acessos baseados em Listas de controlo de acessos.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Positivo: junto de cada recurso, é fácil consultar e alterar quem pode aceder-lhe. Negativo: descobrir ou revogar todos os acessos de um utilizador pode exigir percorrer muitas ACLs, criando trabalho de gestão e risco de entradas esquecidas.',
    reasoning:
      'Positivo: junto de cada recurso, é fácil consultar e alterar quem pode aceder-lhe. Negativo: descobrir ou revogar todos os acessos de um utilizador pode exigir percorrer muitas ACLs, criando trabalho de gestão e risco de entradas esquecidas.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-extra-q4-1',
    title: 'Interposição e isolamento de memória',
    source: 'Teste Intercalar, 11/12/2021, questão 4.1',
    topic: 'sistemas',
    prompt:
      'Explique os dois mecanismos fundamentais através dos quais um sistema operativo do tipo Linux implementa o isolamento entre processos e que são formas de 1 system call interposition e 2 software fault isolation.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      '1. O processo solicita operações privilegiadas através de chamadas de sistema; o kernel valida argumentos e permissões antes de as executar. 2. Espaços virtuais e permissões de páginas impedem um processo de aceder à memória de outro. O enunciado agrupa isto com fault isolation, mas a memória virtual Linux usa suporte de hardware MMU; SFI em sentido estrito insere verificações ou reescreve código em software.',
    reasoning:
      '1. O processo solicita operações privilegiadas através de chamadas de sistema; o kernel valida argumentos e permissões antes de as executar. 2. Espaços virtuais e permissões de páginas impedem um processo de aceder à memória de outro. O enunciado agrupa isto com fault isolation, mas a memória virtual Linux usa suporte de hardware MMU; SFI em sentido estrito insere verificações ou reescreve código em software.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-extra-q4-2',
    title: 'Limitar permissões do kernel',
    source: 'Teste Intercalar, 11/12/2021, questão 4.2',
    topic: 'sistemas',
    prompt:
      'A configuração usual de controlo de acessos a memória limita as permissões concedidas ao próprio Kernel. Dê um exemplo de uma destas limitações e explique porque é imposta, referindo o princípio da segurança de sistemas relevante.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Por exemplo, páginas de dados do kernel podem ser não executáveis e páginas de código não graváveis, aplicando W^X. Isto reduz o que um erro no kernel permite fazer e segue privilégio mínimo e defesa em profundidade. O facto de executar em kernel mode não exige que todas as páginas tenham todas as permissões.',
    reasoning:
      'Por exemplo, páginas de dados do kernel podem ser não executáveis e páginas de código não graváveis, aplicando W^X. Isto reduz o que um erro no kernel permite fazer e segue privilégio mínimo e defesa em profundidade. O facto de executar em kernel mode não exige que todas as páginas tenham todas as permissões.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-extra-q4-3a',
    title: 'DAC e MAC no sistema de ficheiros',
    source: 'Teste Intercalar, 11/12/2021, questão 4.3a',
    topic: 'sistemas',
    prompt:
      'Explique porque é uma forma de discretionary access control, e o que o distingue de mandatory access control.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'Nas permissões Unix, o proprietário pode conceder ou retirar acessos ao seu ficheiro, dentro das regras do sistema: é DAC. Em MAC, uma política central imposta pelo sistema restringe acessos e o proprietário não a pode ultrapassar simplesmente mudando permissões.',
    reasoning:
      'Nas permissões Unix, o proprietário pode conceder ou retirar acessos ao seu ficheiro, dentro das regras do sistema: é DAC. Em MAC, uma política central imposta pelo sistema restringe acessos e o proprietário não a pode ultrapassar simplesmente mudando permissões.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2021-extra-q4-4',
    title: 'Transparência e deteção de VMs',
    source: 'Teste Intercalar, 11/12/2021, questão 4.4',
    topic: 'sistemas',
    prompt:
      'A utilização de máquinas virtuais levanta a questão sobre se o código a correr em ambientes virtualizados consegue detetar essa forma de confinamento. Apresente dois exemplos práticos em que 1 é importante que isto seja dificultado pelo ambiente de virtualização ou 2 isto seja facilitado pelo ambiente de virtualização.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      '1. Numa análise de malware, ocultar a VM evita que o programa suspenda o comportamento malicioso para enganar o analista. 2. Num programa cooperante, detetar a VM permite usar drivers paravirtualizados ou ajustar temporizadores e recursos ao ambiente. O benefício depende do objetivo; transparência completa não é garantida.',
    reasoning:
      '1. Numa análise de malware, ocultar a VM evita que o programa suspenda o comportamento malicioso para enganar o analista. 2. Num programa cooperante, detetar a VM permite usar drivers paravirtualizados ou ajustar temporizadores e recursos ao ambiente. O benefício depende do objetivo; transparência completa não é garantida.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q1-1',
    title: 'Gestão de risco e prova formal',
    source: 'Teste 1, 11/11/2022, questão 1.1',
    topic: 'conceitos',
    prompt:
      'Which of the following concepts is not associated with the risk management approach to security?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Mitigation.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma prova formal pertence ao modelo binário sob hipóteses. Mitigação, análise de ameaças e custos integram decisões de gestão de risco.',
        },
        {
          text: 'Threat analysis.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma prova formal pertence ao modelo binário sob hipóteses. Mitigação, análise de ameaças e custos integram decisões de gestão de risco.',
        },
        {
          text: 'Cost/benefit analysis.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Uma prova formal pertence ao modelo binário sob hipóteses. Mitigação, análise de ameaças e custos integram decisões de gestão de risco.',
        },
        {
          text: 'Security proof.',
          correct: true,
          explanation:
            'Uma prova formal pertence ao modelo binário sob hipóteses. Mitigação, análise de ameaças e custos integram decisões de gestão de risco.',
        },
      ],
    },
    solution: 'Security proof.',
    reasoning:
      'Uma prova formal pertence ao modelo binário sob hipóteses. Mitigação, análise de ameaças e custos integram decisões de gestão de risco.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2022-test-q1-2',
    title: 'Política objetivo e confiança',
    source: 'Teste 1, 11/11/2022, questão 1.2',
    topic: 'conceitos',
    prompt: 'Pick the incorrect statement or indicate that all are correct.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A trust model describes which assumptions we can rely on to build security.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na terminologia da prova, todas são corretas: confiança explicita hipóteses, política orienta mecanismos e o objetivo protege o valor dos ativos.',
        },
        {
          text: 'All are correct.',
          correct: true,
          explanation:
            'Na terminologia da prova, todas são corretas: confiança explicita hipóteses, política orienta mecanismos e o objetivo protege o valor dos ativos.',
        },
        {
          text: 'A security policy describes how security mechanisms are used to realize a security model.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na terminologia da prova, todas são corretas: confiança explicita hipóteses, política orienta mecanismos e o objetivo protege o valor dos ativos.',
        },
        {
          text: 'A security goal is stated in terms of avoiding loss of value to an asset.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Na terminologia da prova, todas são corretas: confiança explicita hipóteses, política orienta mecanismos e o objetivo protege o valor dos ativos.',
        },
      ],
    },
    solution: 'All are correct.',
    reasoning:
      'Na terminologia da prova, todas são corretas: confiança explicita hipóteses, política orienta mecanismos e o objetivo protege o valor dos ativos.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2022-test-q1-3',
    title: 'Vulnerabilidade e mensagem de ataque',
    source: 'Teste 1, 11/11/2022, questão 1.3',
    topic: 'conceitos',
    prompt:
      'Which of the following options is not usually categorised as an exploit?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Message that triggers an array access out of bounds.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O overflow na operação é uma falha do programa. A mensagem, o código de spraying e o texto preparado podem ser inputs ou técnicas que exploram uma falha. A mesma expressão pode mudar de classificação conforme se refere à falha ou ao payload concreto.',
        },
        {
          text: 'JavaScript performing heap spraying.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O overflow na operação é uma falha do programa. A mensagem, o código de spraying e o texto preparado podem ser inputs ou técnicas que exploram uma falha. A mesma expressão pode mudar de classificação conforme se refere à falha ou ao payload concreto.',
        },
        {
          text: 'Overflow in an integer computation.',
          correct: true,
          explanation:
            'O overflow na operação é uma falha do programa. A mensagem, o código de spraying e o texto preparado podem ser inputs ou técnicas que exploram uma falha. A mesma expressão pode mudar de classificação conforme se refere à falha ou ao payload concreto.',
        },
        {
          text: 'Text filled into edit box that contains JavaScript.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O overflow na operação é uma falha do programa. A mensagem, o código de spraying e o texto preparado podem ser inputs ou técnicas que exploram uma falha. A mesma expressão pode mudar de classificação conforme se refere à falha ou ao payload concreto.',
        },
      ],
    },
    solution: 'Overflow in an integer computation.',
    reasoning:
      'O overflow na operação é uma falha do programa. A mensagem, o código de spraying e o texto preparado podem ser inputs ou técnicas que exploram uma falha. A mesma expressão pode mudar de classificação conforme se refere à falha ou ao payload concreto.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2022-test-q1-4',
    title: 'Motivações e contexto do alvo',
    source: 'Teste 1, 11/11/2022, questão 1.4',
    topic: 'conceitos',
    prompt:
      'Which of the following is not a common reason for an attacker to compromise a server that answers to requests from a large number of clients/users?\n\n1. Geo-political and strategic motivation.\n2. To cause a data breach.\n3. As part of a supply-chain attack.\n4. To make the machine part of a botnet.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção da prova escolhe a quarta no contraste didático entre servidores e máquinas de utilizadores. Contudo, servidores também podem integrar botnets; não é uma impossibilidade técnica. As três primeiras motivam diretamente o acesso a um serviço usado por muitos clientes, enquanto botnets são frequentemente discutidas como exploração de muitas máquinas finais.',
    reasoning:
      'A correção da prova escolhe a quarta no contraste didático entre servidores e máquinas de utilizadores. Contudo, servidores também podem integrar botnets; não é uma impossibilidade técnica. As três primeiras motivam diretamente o acesso a um serviço usado por muitos clientes, enquanto botnets são frequentemente discutidas como exploração de muitas máquinas finais.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco',
  },
  {
    id: 'fsi-mt1-2022-test-q2-1',
    title: 'Argumentos na última função ROP',
    source: 'Teste 1, 11/11/2022, questão 2.1',
    topic: 'software',
    prompt:
      'Suppose you intend to use Return Oriented Programming to execute the instructions of functions f1, f2, f3, f4, f5 (in some order) and you have placed their addresses in the stack as illustrated below. Which of the following functions could take parameters and the ROP strategy would still work without any changes to the part of the stack shown in the figure?\n\n```text\nHigher address: &f3\n                &f1\n                &f5\n                &f4\nLower address:  &f2\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It is not possible to pass any parameters.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A cadeia executa f2,f4,f5,f1,f3. Por ser a última, os argumentos de f3 podem ficar para lá da parte mostrada, sem alterar os endereços que encadeiam as funções, no modelo de argumentos na stack.',
        },
        {
          text: 'All functions could take parameters.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A cadeia executa f2,f4,f5,f1,f3. Por ser a última, os argumentos de f3 podem ficar para lá da parte mostrada, sem alterar os endereços que encadeiam as funções, no modelo de argumentos na stack.',
        },
        {
          text: 'Function f3.',
          correct: true,
          explanation:
            'A cadeia executa f2,f4,f5,f1,f3. Por ser a última, os argumentos de f3 podem ficar para lá da parte mostrada, sem alterar os endereços que encadeiam as funções, no modelo de argumentos na stack.',
        },
        {
          text: 'Function f2.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A cadeia executa f2,f4,f5,f1,f3. Por ser a última, os argumentos de f3 podem ficar para lá da parte mostrada, sem alterar os endereços que encadeiam as funções, no modelo de argumentos na stack.',
        },
      ],
    },
    solution: 'Function f3.',
    reasoning:
      'A cadeia executa f2,f4,f5,f1,f3. Por ser a última, os argumentos de f3 podem ficar para lá da parte mostrada, sem alterar os endereços que encadeiam as funções, no modelo de argumentos na stack.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q2-2',
    title: 'Canário com terminadores',
    source: 'Teste 1, 11/11/2022, questão 2.2',
    topic: 'software',
    prompt:
      'A canary built from string terminating bytes offers better security than a random canary because:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It makes it more difficult to overwrite the stack.',
          correct: true,
          explanation:
            'Bytes como NUL ou newline fazem parar determinadas rotinas de cópia/leitura de strings, dificultando atravessar o canário preservando-o. Não são mais difíceis de adivinhar do que bytes aleatórios; a vantagem depende da operação vulnerável.',
        },
        {
          text: 'They can be generated much more efficiently.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Bytes como NUL ou newline fazem parar determinadas rotinas de cópia/leitura de strings, dificultando atravessar o canário preservando-o. Não são mais difíceis de adivinhar do que bytes aleatórios; a vantagem depende da operação vulnerável.',
        },
        {
          text: 'It is harder to guess than a random canary.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Bytes como NUL ou newline fazem parar determinadas rotinas de cópia/leitura de strings, dificultando atravessar o canário preservando-o. Não são mais difíceis de adivinhar do que bytes aleatórios; a vantagem depende da operação vulnerável.',
        },
        {
          text: 'Random bytes can be all 0.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Bytes como NUL ou newline fazem parar determinadas rotinas de cópia/leitura de strings, dificultando atravessar o canário preservando-o. Não são mais difíceis de adivinhar do que bytes aleatórios; a vantagem depende da operação vulnerável.',
        },
      ],
    },
    solution: 'It makes it more difficult to overwrite the stack.',
    reasoning:
      'Bytes como NUL ou newline fazem parar determinadas rotinas de cópia/leitura de strings, dificultando atravessar o canário preservando-o. Não são mais difíceis de adivinhar do que bytes aleatórios; a vantagem depende da operação vulnerável.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q2-3',
    title: 'Frame de uma chamada',
    source: 'Teste 1, 11/11/2022, questão 2.3',
    topic: 'software',
    prompt:
      'Recall what you have studied about the classical configuration of the stack region managed by a function f that is called by a function g. Indicate which of the following options is correct for the positioning of the following data pieces: 1 local variables of f, 2 frame pointer of g, 3 parameters passed by g, 4 return address back to g. The diagram has A, B, C, D from high to low addresses.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '3⇒A, 4⇒B, 2⇒C, 1⇒D',
          correct: true,
          explanation:
            'No frame x86 clássico: argumentos, endereço de retorno, frame pointer guardado e variáveis locais, de endereços altos para baixos. A convenção de chamada e a otimização podem alterar frames reais.',
        },
        {
          text: '1⇒A, 3⇒B, 2⇒C, 4⇒D',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No frame x86 clássico: argumentos, endereço de retorno, frame pointer guardado e variáveis locais, de endereços altos para baixos. A convenção de chamada e a otimização podem alterar frames reais.',
        },
        {
          text: '3⇒A, 2⇒B, 1⇒C, 4⇒D',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No frame x86 clássico: argumentos, endereço de retorno, frame pointer guardado e variáveis locais, de endereços altos para baixos. A convenção de chamada e a otimização podem alterar frames reais.',
        },
        {
          text: '4⇒A, 3⇒B, 1⇒C, 2⇒D',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. No frame x86 clássico: argumentos, endereço de retorno, frame pointer guardado e variáveis locais, de endereços altos para baixos. A convenção de chamada e a otimização podem alterar frames reais.',
        },
      ],
    },
    solution: '3⇒A, 4⇒B, 2⇒C, 1⇒D',
    reasoning:
      'No frame x86 clássico: argumentos, endereço de retorno, frame pointer guardado e variáveis locais, de endereços altos para baixos. A convenção de chamada e a otimização podem alterar frames reais.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q2-4',
    title: 'Condições para contornar ASLR',
    source: 'Teste 1, 11/11/2022, questão 2.4',
    topic: 'software',
    prompt:
      'One can bypass Address Space Layout Randomization (ASLR) protections by:\n\n1. Jumping to system code using Return Oriented Programming.\n2. Extracting addresses using other vulnerabilities.\n3. Trial and error.\n4. All of the other choices.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção escolhe todas. A fuga de endereços remove a incerteza e tentativas repetidas podem vencer entropia insuficiente. ROP só ajuda se os gadgets forem localizados, por exemplo num módulo não aleatorizado ou após uma fuga; não é, isoladamente, uma forma universal de contornar ASLR.',
    reasoning:
      'A correção escolhe todas. A fuga de endereços remove a incerteza e tentativas repetidas podem vencer entropia insuficiente. ROP só ajuda se os gadgets forem localizados, por exemplo num módulo não aleatorizado ou após uma fuga; não é, isoladamente, uma forma universal de contornar ASLR.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q2-5',
    title: 'Destino do salto para shellcode',
    source: 'Teste 1, 11/11/2022, questão 2.5',
    topic: 'software',
    prompt:
      'Recall the buffer overflow lab that you have performed, where a buffer in a local variable receives an untested input. For the exploitation strategy where the injected code (shellcode) is placed at the end of the input bytes, you should:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'In the place of the vulnerable function’s return address, write another address pointing to a higher place in the stack.',
          correct: true,
          explanation:
            'O payload avança para endereços maiores e o shellcode está no fim. O destino deve ficar depois dos bytes que sobrescrevem o retorno, num NOP sled que conduza ao shellcode, em vez de executar esses bytes como instruções.',
        },
        {
          text: 'None of the other options.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O payload avança para endereços maiores e o shellcode está no fim. O destino deve ficar depois dos bytes que sobrescrevem o retorno, num NOP sled que conduza ao shellcode, em vez de executar esses bytes como instruções.',
        },
        {
          text: 'In the place of the vulnerable function’s return address, write the address of the buffer.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O payload avança para endereços maiores e o shellcode está no fim. O destino deve ficar depois dos bytes que sobrescrevem o retorno, num NOP sled que conduza ao shellcode, em vez de executar esses bytes como instruções.',
        },
        {
          text: 'In the place of the vulnerable function’s return address, write another address pointing to a lower place in the stack.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O payload avança para endereços maiores e o shellcode está no fim. O destino deve ficar depois dos bytes que sobrescrevem o retorno, num NOP sled que conduza ao shellcode, em vez de executar esses bytes como instruções.',
        },
      ],
    },
    solution:
      'In the place of the vulnerable function’s return address, write another address pointing to a higher place in the stack.',
    reasoning:
      'O payload avança para endereços maiores e o shellcode está no fim. O destino deve ficar depois dos bytes que sobrescrevem o retorno, num NOP sled que conduza ao shellcode, em vez de executar esses bytes como instruções.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q2-8',
    title: 'Análise de taint com tipos',
    source: 'Teste 1, 11/11/2022, questão 2.8',
    topic: 'software',
    prompt:
      'Information-flow analysis encompasses a class of program analysis techniques beyond safety. The C-like program on the right illustrates an example of:\n\n```c\nint printf(untainted char *fmt, ...);\ntainted char *fgets(...);\ntainted char *name = fgets(..., network_fd);\nprintf(name); // FAIL: tainted not untainted\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Dynamic taint analysis.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. As anotações de tipos assinalam a origem não confiável e rejeitam o uso como formato antes da execução. Não há monitorização dinâmica nem uma propriedade de tempos constantes.',
        },
        {
          text: 'Static taint analysis.',
          correct: true,
          explanation:
            'As anotações de tipos assinalam a origem não confiável e rejeitam o uso como formato antes da execução. Não há monitorização dinâmica nem uma propriedade de tempos constantes.',
        },
        {
          text: 'Constant-time analysis.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. As anotações de tipos assinalam a origem não confiável e rejeitam o uso como formato antes da execução. Não há monitorização dinâmica nem uma propriedade de tempos constantes.',
        },
        {
          text: 'Control-flow integrity.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. As anotações de tipos assinalam a origem não confiável e rejeitam o uso como formato antes da execução. Não há monitorização dinâmica nem uma propriedade de tempos constantes.',
        },
      ],
    },
    solution: 'Static taint analysis.',
    reasoning:
      'As anotações de tipos assinalam a origem não confiável e rejeitam o uso como formato antes da execução. Não há monitorização dinâmica nem uma propriedade de tempos constantes.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#buffer-overflow',
  },
  {
    id: 'fsi-mt1-2022-test-q3-1',
    title: 'Kernel mapping e chamadas de sistema',
    source: 'Teste 1, 11/11/2022, questão 3.1',
    topic: 'sistemas',
    prompt:
      'For efficiency reasons, the address space of the Linux kernel is not completely independent from that of user processes due to kernel mapping. Which of the following is correct?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Part of the kernel memory space is mapped into the memory space of each user process, to reduce the number of cache misses.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Partilhar mappings protegidos facilita a transição nas chamadas de sistema sem reconstruir todo o espaço de endereços. As páginas continuam inacessíveis em user mode; KPTI introduz separação adicional em sistemas que precisam dela.',
        },
        {
          text: 'Part of the kernel memory space is mapped into the memory space of each user process, to speed up system calls.',
          correct: true,
          explanation:
            'Partilhar mappings protegidos facilita a transição nas chamadas de sistema sem reconstruir todo o espaço de endereços. As páginas continuam inacessíveis em user mode; KPTI introduz separação adicional em sistemas que precisam dela.',
        },
        {
          text: 'Since the discovery of speculative execution attacks such as Meltdown and Spectre, Linux no longer uses kernel mapping, as it violates the principle of separation of privilege.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Partilhar mappings protegidos facilita a transição nas chamadas de sistema sem reconstruir todo o espaço de endereços. As páginas continuam inacessíveis em user mode; KPTI introduz separação adicional em sistemas que precisam dela.',
        },
        {
          text: 'Part of each user process’s memory is mapped into the kernel memory space, to reduce the size of the address translation tables.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Partilhar mappings protegidos facilita a transição nas chamadas de sistema sem reconstruir todo o espaço de endereços. As páginas continuam inacessíveis em user mode; KPTI introduz separação adicional em sistemas que precisam dela.',
        },
      ],
    },
    solution:
      'Part of the kernel memory space is mapped into the memory space of each user process, to speed up system calls.',
    reasoning:
      'Partilhar mappings protegidos facilita a transição nas chamadas de sistema sem reconstruir todo o espaço de endereços. As páginas continuam inacessíveis em user mode; KPTI introduz separação adicional em sistemas que precisam dela.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-2',
    title: 'Quem pode executar setuid',
    source: 'Teste 1, 11/11/2022, questão 3.2',
    topic: 'sistemas',
    prompt:
      'Remember the environment variable and setuid program lab. The Linux file system associates an owner, a group, and 12 permission bits with each entry. For a file with the 12th bit (the Set-UID bit) active, it can be executed:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Only by users whose set (owner, group, others) in the permission bits, has the executable bit active.',
          correct: true,
          explanation:
            'Setuid modifica a identidade efetiva durante a execução; não concede por si permissão de executar. Aplicam-se os bits x da classe de permissões relevante, no modelo do enunciado.',
        },
        {
          text: 'Only by the owner or by a user belonging to the group.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Setuid modifica a identidade efetiva durante a execução; não concede por si permissão de executar. Aplicam-se os bits x da classe de permissões relevante, no modelo do enunciado.',
        },
        {
          text: 'Only by a user belonging to the group.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Setuid modifica a identidade efetiva durante a execução; não concede por si permissão de executar. Aplicam-se os bits x da classe de permissões relevante, no modelo do enunciado.',
        },
        {
          text: 'Only by the owner.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Setuid modifica a identidade efetiva durante a execução; não concede por si permissão de executar. Aplicam-se os bits x da classe de permissões relevante, no modelo do enunciado.',
        },
      ],
    },
    solution:
      'Only by users whose set (owner, group, others) in the permission bits, has the executable bit active.',
    reasoning:
      'Setuid modifica a identidade efetiva durante a execução; não concede por si permissão de executar. Aplicam-se os bits x da classe de permissões relevante, no modelo do enunciado.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-3',
    title: 'Papéis nas permissões Unix',
    source: 'Teste 1, 11/11/2022, questão 3.3',
    topic: 'sistemas',
    prompt: 'The UNIX filesystem can be seen as an instance of:',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Capability lists, since each file enumerates the permissions for all the users who may read, write or execute it.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta usa a analogia do curso: owner, group e others funcionam como classes, e a pertença a grupos é separada dos bits do ficheiro. As outras descrições contêm erros: ficheiros não estão limitados ao dono e root, e listas por recurso não são capability lists.',
        },
        {
          text: 'Access control lists, since only the owner of each file (or root) may read, write or execute it.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta usa a analogia do curso: owner, group e others funcionam como classes, e a pertença a grupos é separada dos bits do ficheiro. As outras descrições contêm erros: ficheiros não estão limitados ao dono e root, e listas por recurso não são capability lists.',
        },
        {
          text: 'Attribute-based access control, since users may change their group membership without the need to change file permissions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta usa a analogia do curso: owner, group e others funcionam como classes, e a pertença a grupos é separada dos bits do ficheiro. As outras descrições contêm erros: ficheiros não estão limitados ao dono e root, e listas por recurso não são capability lists.',
        },
        {
          text: 'Role-based access control, since each file has an access control list for three fixed roles (owner, group, others) and the association between users and groups may be modified independently.',
          correct: true,
          explanation:
            'A resposta usa a analogia do curso: owner, group e others funcionam como classes, e a pertença a grupos é separada dos bits do ficheiro. As outras descrições contêm erros: ficheiros não estão limitados ao dono e root, e listas por recurso não são capability lists.',
        },
      ],
    },
    solution:
      'Role-based access control, since each file has an access control list for three fixed roles (owner, group, others) and the association between users and groups may be modified independently.',
    reasoning:
      'A resposta usa a analogia do curso: owner, group e others funcionam como classes, e a pertença a grupos é separada dos bits do ficheiro. As outras descrições contêm erros: ficheiros não estão limitados ao dono e root, e listas por recurso não são capability lists.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-5',
    title: 'Desenho aberto ou fechado',
    source: 'Teste 1, 11/11/2022, questão 3.5',
    topic: 'sistemas',
    prompt:
      'Which of the above is not a systems security principle that we have studied in the classes?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Compromise recording',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O princípio ensinado é open design: a segurança não deve depender do segredo do mecanismo. Registar compromissos, separar privilégios e manter mecanismos simples são princípios estudados.',
        },
        {
          text: 'Closed design',
          correct: true,
          explanation:
            'O princípio ensinado é open design: a segurança não deve depender do segredo do mecanismo. Registar compromissos, separar privilégios e manter mecanismos simples são princípios estudados.',
        },
        {
          text: 'Separation of privilege',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O princípio ensinado é open design: a segurança não deve depender do segredo do mecanismo. Registar compromissos, separar privilégios e manter mecanismos simples são princípios estudados.',
        },
        {
          text: 'Economy of mechanism',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. O princípio ensinado é open design: a segurança não deve depender do segredo do mecanismo. Registar compromissos, separar privilégios e manter mecanismos simples são princípios estudados.',
        },
      ],
    },
    solution: 'Closed design',
    reasoning:
      'O princípio ensinado é open design: a segurança não deve depender do segredo do mecanismo. Registar compromissos, separar privilégios e manter mecanismos simples são princípios estudados.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-6',
    title: 'Restrições herdadas num container',
    source: 'Teste 1, 11/11/2022, questão 3.6',
    topic: 'sistemas',
    prompt:
      'Under Linux, Docker crucially relies on seccomp-bpf to confine containers. Select the incorrect choice or mark that all choices are correct.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Using the default Docker seccomp-bpf filters, an attacker that acquires root in the container does not directly acquire root in the host OS.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção expressa possibilidade, não garantia: uma vulnerabilidade alcançável por chamadas permitidas pode permitir escape. Root no container não equivale automaticamente a root no host, e perfis seccomp são configuráveis.',
        },
        {
          text: 'All choices are correct.',
          correct: true,
          explanation:
            'A última opção expressa possibilidade, não garantia: uma vulnerabilidade alcançável por chamadas permitidas pode permitir escape. Root no container não equivale automaticamente a root no host, e perfis seccomp são configuráveis.',
        },
        {
          text: 'Users can manually configure seccomp-bpf filters to block various system calls inside the container.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção expressa possibilidade, não garantia: uma vulnerabilidade alcançável por chamadas permitidas pode permitir escape. Root no container não equivale automaticamente a root no host, e perfis seccomp são configuráveis.',
        },
        {
          text: 'If an attacker has access to certain system calls inside a container, it can exploit Docker to acquire root in the host OS.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A última opção expressa possibilidade, não garantia: uma vulnerabilidade alcançável por chamadas permitidas pode permitir escape. Root no container não equivale automaticamente a root no host, e perfis seccomp são configuráveis.',
        },
      ],
    },
    solution: 'All choices are correct.',
    reasoning:
      'A última opção expressa possibilidade, não garantia: uma vulnerabilidade alcançável por chamadas permitidas pode permitir escape. Root no container não equivale automaticamente a root no host, e perfis seccomp são configuráveis.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-7',
    title: 'Isolamento e terminologia',
    source: 'Teste 1, 11/11/2022, questão 3.7',
    topic: 'sistemas',
    prompt:
      'Which fundamental mechanism does a UNIX operating system have in place to enforce isolation?\n\n1. Software fault isolation, by ensuring that the control-flow of user processes never accesses invalid virtual memory regions.\n2. System call interposition, by virtualising the address space of different user processes, monitoring all virtual address translations.\n3. Software fault isolation, by virtualising the address space of different user processes, monitoring all virtual address translations.\n4. System call interposition, by preventing different user processes to communicate via system calls.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção escolhe a terceira. O mecanismo descrito é memória virtual com tradução e verificação de permissões pela MMU. O curso usa aqui fault isolation em sentido amplo; software fault isolation em sentido estrito usa instrumentação de código. System call interposition controla operações na fronteira do kernel, não as traduções de cada acesso de memória.',
    reasoning:
      'A correção escolhe a terceira. O mecanismo descrito é memória virtual com tradução e verificação de permissões pela MMU. O curso usa aqui fault isolation em sentido amplo; software fault isolation em sentido estrito usa instrumentação de código. System call interposition controla operações na fronteira do kernel, não as traduções de cada acesso de memória.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-8',
    title: 'Isolamento de aplicações Android',
    source: 'Teste 1, 11/11/2022, questão 3.8',
    topic: 'sistemas',
    prompt:
      'The Android operating system is a particular distribution built on top of Linux. Which is not an additional domain-specific restriction that Android implements?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It implements a form of Mandatory Access Control, so that no application can change its permissions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Android continua a ter UID 0; não o disponibilizar a aplicações comuns não o elimina. As aplicações têm isolamento por UID, permissões declaradas e políticas MAC, com detalhes que dependem da versão e de processos partilhados.',
        },
        {
          text: 'It enforces Manifest Permissions per application, to restrict its system capabilities.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Android continua a ter UID 0; não o disponibilizar a aplicações comuns não o elimina. As aplicações têm isolamento por UID, permissões declaradas e políticas MAC, com detalhes que dependem da versão e de processos partilhados.',
        },
        {
          text: 'There is no root user, to prevent applications from escalating privileges.',
          correct: true,
          explanation:
            'Android continua a ter UID 0; não o disponibilizar a aplicações comuns não o elimina. As aplicações têm isolamento por UID, permissões declaradas e políticas MAC, com detalhes que dependem da versão e de processos partilhados.',
        },
        {
          text: 'It isolates different applications by registering each application with a different UNIX user.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Android continua a ter UID 0; não o disponibilizar a aplicações comuns não o elimina. As aplicações têm isolamento por UID, permissões declaradas e políticas MAC, com detalhes que dependem da versão e de processos partilhados.',
        },
      ],
    },
    solution:
      'There is no root user, to prevent applications from escalating privileges.',
    reasoning:
      'Android continua a ter UID 0; não o disponibilizar a aplicações comuns não o elimina. As aplicações têm isolamento por UID, permissões declaradas e políticas MAC, com detalhes que dependem da versão e de processos partilhados.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-9',
    title: 'Vantagens e limites da virtualização',
    source: 'Teste 1, 11/11/2022, questão 3.9',
    topic: 'sistemas',
    prompt:
      'Virtual machines are commonly used as a security mechanism. Which of the following sentences is not true?\n\n1. A disadvantage of virtual machines is that malware may exploit the virtualisation layer to remain undetected.\n2. An advantage of virtual machines is that software may be transparently executed as in a non-virtualised operating system.\n3. An advantage of virtual machines is that acquiring root in the virtual machine does not grant root in a host operating system.\n4. A disadvantage of virtual machines is that malware may detect that it is being virtualised.',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção antiga escolhe a segunda, interpretando transparentemente como indistinguível de hardware real. VMs podem executar software sem alterações, mas não garantem invisibilidade: diferenças de hardware e temporização podem revelar o ambiente. Root convidado não dá automaticamente root no host, embora uma vulnerabilidade no hipervisor possa permitir escape.',
    reasoning:
      'A correção antiga escolhe a segunda, interpretando transparentemente como indistinguível de hardware real. VMs podem executar software sem alterações, mas não garantem invisibilidade: diferenças de hardware e temporização podem revelar o ambiente. Root convidado não dá automaticamente root no host, embora uma vulnerabilidade no hipervisor possa permitir escape.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q3-10',
    title: 'TPM e confiança no arranque',
    source: 'Teste 1, 11/11/2022, questão 3.10',
    topic: 'sistemas',
    prompt:
      'Many modern operating systems require system support for a hardware component called a Trusted Platform Module (TPM). Which is the main rationale for that requirement?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To protect the user login process.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada liga o TPM à confiança no arranque. O TPM mede e guarda evidência do estado e pode selar chaves a essas medições. Secure Boot verifica assinaturas e pode bloquear um bootloader; o TPM por si só não impede a sua execução.',
        },
        {
          text: 'To store user’s cookies when browsing the web.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada liga o TPM à confiança no arranque. O TPM mede e guarda evidência do estado e pode selar chaves a essas medições. Secure Boot verifica assinaturas e pode bloquear um bootloader; o TPM por si só não impede a sua execução.',
        },
        {
          text: 'To prevent malicious bootloaders from compromising the operating system’s boot process.',
          correct: true,
          explanation:
            'A resposta esperada liga o TPM à confiança no arranque. O TPM mede e guarda evidência do estado e pode selar chaves a essas medições. Secure Boot verifica assinaturas e pode bloquear um bootloader; o TPM por si só não impede a sua execução.',
        },
        {
          text: 'To guarantee that the user only installs official software.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A resposta esperada liga o TPM à confiança no arranque. O TPM mede e guarda evidência do estado e pode selar chaves a essas medições. Secure Boot verifica assinaturas e pode bloquear um bootloader; o TPM por si só não impede a sua execução.',
        },
      ],
    },
    solution:
      'To prevent malicious bootloaders from compromising the operating system’s boot process.',
    reasoning:
      'A resposta esperada liga o TPM à confiança no arranque. O TPM mede e guarda evidência do estado e pode selar chaves a essas medições. Secure Boot verifica assinaturas e pode bloquear um bootloader; o TPM por si só não impede a sua execução.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
  },
  {
    id: 'fsi-mt1-2022-test-q4-1',
    title: 'SOP e formulário cross-origin',
    source: 'Teste 1, 11/11/2022, questão 4.1',
    topic: 'web',
    prompt:
      'According the Same-Origin Policy (SOP), which of the following is allowed?',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'JavaScript code in a page from origin A can inspect the HTML code of a frame from origin B.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um formulário pode enviar um POST simples cross-origin sem poder ler a resposta. A opção sobre troca de dados é demasiado ampla se incluir mecanismos cooperantes como postMessage; a resposta esperada assume acesso direto entre documentos, que a SOP bloqueia.',
        },
        {
          text: 'HTML code in a page from origin A can send a POST request to a page from origin B.',
          correct: true,
          explanation:
            'Um formulário pode enviar um POST simples cross-origin sem poder ler a resposta. A opção sobre troca de dados é demasiado ampla se incluir mecanismos cooperantes como postMessage; a resposta esperada assume acesso direto entre documentos, que a SOP bloqueia.',
        },
        {
          text: 'JavaScript code in a frame from origin A can exchange data with a frame from origin B.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um formulário pode enviar um POST simples cross-origin sem poder ler a resposta. A opção sobre troca de dados é demasiado ampla se incluir mecanismos cooperantes como postMessage; a resposta esperada assume acesso direto entre documentos, que a SOP bloqueia.',
        },
        {
          text: 'HTML code in a page from origin A can send and read the response of a GET request to a page from origin B.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Um formulário pode enviar um POST simples cross-origin sem poder ler a resposta. A opção sobre troca de dados é demasiado ampla se incluir mecanismos cooperantes como postMessage; a resposta esperada assume acesso direto entre documentos, que a SOP bloqueia.',
        },
      ],
    },
    solution:
      'HTML code in a page from origin A can send a POST request to a page from origin B.',
    reasoning:
      'Um formulário pode enviar um POST simples cross-origin sem poder ler a resposta. A opção sobre troca de dados é demasiado ampla se incluir mecanismos cooperantes como postMessage; a resposta esperada assume acesso direto entre documentos, que a SOP bloqueia.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2022-test-q4-2',
    title: 'Impacto de SQL injection',
    source: 'Teste 1, 11/11/2022, questão 4.2',
    topic: 'web',
    prompt:
      'Consider the following SQL query, written in some server-side library, that is vulnerable to SQL injection. Which of the following statements is true?\n\n```text\nuName = getRequestString("username");\nuPass = getRequestString("userpassword");\nsql = \'SELECT * FROM Users WHERE Name="\' + uName + \'" AND Pass="\' + uPass + \'"\';\n```',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A SQL injection attack that bypasses authentication is only possible because the clause for the Name field appears before the clause for the Pass field.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A injeção pode alterar ou apagar dados se o motor, a API e as permissões permitirem. A palavra may é essencial: executar múltiplas instruções e DROP não é garantido em todas as configurações.',
        },
        {
          text: 'A SQL injection attack may be able to delete the USERS table.',
          correct: true,
          explanation:
            'A injeção pode alterar ou apagar dados se o motor, a API e as permissões permitirem. A palavra may é essencial: executar múltiplas instruções e DROP não é garantido em todas as configurações.',
        },
        {
          text: 'A SQL injection attack would not be possible if the clauses for the Name and Pass fields did not enclose strings with double quotes.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A injeção pode alterar ou apagar dados se o motor, a API e as permissões permitirem. A palavra may é essencial: executar múltiplas instruções e DROP não é garantido em todas as configurações.',
        },
        {
          text: 'A SQL injection attack will only be able to read existing data from the USERS table.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. A injeção pode alterar ou apagar dados se o motor, a API e as permissões permitirem. A palavra may é essencial: executar múltiplas instruções e DROP não é garantido em todas as configurações.',
        },
      ],
    },
    solution: 'A SQL injection attack may be able to delete the USERS table.',
    reasoning:
      'A injeção pode alterar ou apagar dados se o motor, a API e as permissões permitirem. A palavra may é essencial: executar múltiplas instruções e DROP não é garantido em todas as configurações.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2022-test-q4-3',
    title: 'Outra analogia do modelo Web',
    source: 'Teste 1, 11/11/2022, questão 4.3',
    topic: 'web',
    prompt:
      'Which assignment can be seen as a valid analogy in the table below?\n\n| Systems Security | Web Security |\n| --- | --- |\n| Processes | 1 |\n| Files | 2 |\n| Sockets | 3 |\n| Sub-processes | 4 |',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1=Frames, 2=DOM, 3=Images, 4=Sub-frames',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Nesta variante, a opção válida associa páginas a processos, cookies a estado persistente, HTTP a comunicação e frames a contextos filhos. A analogia depende das alternativas dadas e não torna cookies equivalentes a todos os ficheiros.',
        },
        {
          text: '1=Pages, 2=Cookies, 3=HTTP, 4=Frames',
          correct: true,
          explanation:
            'Nesta variante, a opção válida associa páginas a processos, cookies a estado persistente, HTTP a comunicação e frames a contextos filhos. A analogia depende das alternativas dadas e não torna cookies equivalentes a todos os ficheiros.',
        },
        {
          text: '1=DOM, 2=Cookies, 3=iFrames, 4=Fetch',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Nesta variante, a opção válida associa páginas a processos, cookies a estado persistente, HTTP a comunicação e frames a contextos filhos. A analogia depende das alternativas dadas e não torna cookies equivalentes a todos os ficheiros.',
        },
        {
          text: '1=Pages, 2=HTML, 3=JavaScript, 4=Popups',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Nesta variante, a opção válida associa páginas a processos, cookies a estado persistente, HTTP a comunicação e frames a contextos filhos. A analogia depende das alternativas dadas e não torna cookies equivalentes a todos os ficheiros.',
        },
      ],
    },
    solution: '1=Pages, 2=Cookies, 3=HTTP, 4=Frames',
    reasoning:
      'Nesta variante, a opção válida associa páginas a processos, cookies a estado persistente, HTTP a comunicação e frames a contextos filhos. A analogia depende das alternativas dadas e não torna cookies equivalentes a todos os ficheiros.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2022-test-q4-4',
    title: 'Caracterizar CSRF pelo efeito',
    source: 'Teste 1, 11/11/2022, questão 4.4',
    topic: 'web',
    prompt:
      'Which sentence best characterises a Cross-Site Request Forgery (CSRF) attack? “When a malicious origin can send requests to a server in another origin ...”',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '... and trigger a side-effect on the server.',
          correct: true,
          explanation:
            'CSRF provoca uma operação que o servidor aceita indevidamente no contexto da vítima. Login prévio é comum mas não é a definição, como mostra login CSRF. Ler a resposta não é necessário.',
        },
        {
          text: '... and measure side-channels such as response time.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. CSRF provoca uma operação que o servidor aceita indevidamente no contexto da vítima. Login prévio é comum mas não é a definição, como mostra login CSRF. Ler a resposta não é necessário.',
        },
        {
          text: '... where the user is already logged in.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. CSRF provoca uma operação que o servidor aceita indevidamente no contexto da vítima. Login prévio é comum mas não é a definição, como mostra login CSRF. Ler a resposta não é necessário.',
        },
        {
          text: '... and read its response.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. CSRF provoca uma operação que o servidor aceita indevidamente no contexto da vítima. Login prévio é comum mas não é a definição, como mostra login CSRF. Ler a resposta não é necessário.',
        },
      ],
    },
    solution: '... and trigger a side-effect on the server.',
    reasoning:
      'CSRF provoca uma operação que o servidor aceita indevidamente no contexto da vítima. Login prévio é comum mas não é a definição, como mostra login CSRF. Ler a resposta não é necessário.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2022-test-q4-5',
    title: 'CSP e scripts inline',
    source: 'Teste 1, 11/11/2022, questão 4.5',
    topic: 'web',
    prompt:
      'A classical protection against Cross-Site Scripting (XSS) attacks is for the site to adopt a Content Security Policy (CSP). Which of the following statements is true?\n\n1. XSS attacks using inline scripts are blocked by a default CSP.\n2. DOM-based XSS attacks cannot be prevented with a CSP because they occur on the server-side when processing a user request.\n3. Stored XSS attacks cannot be prevented with a CSP because the malicious payloads are already stored in the server.\n4. Preventing reflected XSS attacks requires both CSP and SRI (Subresource Integrity).',
    answer: {
      kind: 'self',
      checklist: [
        'Identifico o mecanismo e justifico as condições em que a resposta é válida.',
        'Distingo a resposta esperada das limitações indicadas na resolução.',
      ],
    },
    solution:
      'A correção escolhe a primeira, assumindo uma política restritiva com script-src ou default-src e sem unsafe-inline, nonce ou hash que autorize o script. Não existe uma política protetora universal só por enviar um cabeçalho CSP. DOM XSS ocorre no cliente, stored XSS também pode ser limitado por CSP, e SRI não é requisito universal para impedir reflected XSS.',
    reasoning:
      'A correção escolhe a primeira, assumindo uma política restritiva com script-src ou default-src e sem unsafe-inline, nonce ou hash que autorize o script. Não existe uma política protetora universal só por enviar um cabeçalho CSP. DOM XSS ocorre no cliente, stored XSS também pode ser limitado por CSP, e SRI não é requisito universal para impedir reflected XSS.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
  {
    id: 'fsi-mt1-2022-test-q4-6',
    title: 'Finalidades dos cookies',
    source: 'Teste 1, 11/11/2022, questão 4.6',
    topic: 'web',
    prompt:
      'Cookies may be used for various purposes. Name the incorrect one below.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Encrypting user communication.',
          correct: true,
          explanation:
            'Cookies transportam estado que pode servir a preferências, tracking e sessões. A cifragem do transporte é fornecida por TLS, não por cookies.',
        },
        {
          text: 'Personalising user experience.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cookies transportam estado que pode servir a preferências, tracking e sessões. A cifragem do transporte é fornecida por TLS, não por cookies.',
        },
        {
          text: 'Tracking user activity.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cookies transportam estado que pode servir a preferências, tracking e sessões. A cifragem do transporte é fornecida por TLS, não por cookies.',
        },
        {
          text: 'Managing user sessions.',
          correct: false,
          explanation:
            'Esta opção não satisfaz a distinção pedida. Cookies transportam estado que pode servir a preferências, tracking e sessões. A cifragem do transporte é fornecida por TLS, não por cookies.',
        },
      ],
    },
    solution: 'Encrypting user communication.',
    reasoning:
      'Cookies transportam estado que pode servir a preferências, tracking e sessões. A cifragem do transporte é fornecida por TLS, não por cookies.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
  },
];
