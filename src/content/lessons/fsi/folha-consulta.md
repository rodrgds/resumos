---
title: 'Cheat sheet de FSI'
description: 'Regras, condições e procedimentos para rever a teoria de FSI.'
section: recursos
order: 0
studyKind: revision
editorial:
  basedOn: 2026/27
  sources:
    - title: Ficha oficial de FSI, 2026/27
      url: https://sigarra.up.pt/feup/pt/ucurr_geral.ficha_uc_view?pv_ocorrencia_id=586999
    - title: Aulas 8, 9, 11, 12 e 13 de FSI, 2026/27
      url: https://moodle2627.up.pt/course/view.php?id=4735
  coverage: 'Regras, condições e procedimentos para rever a teoria de FSI.'
  gaps:
    - Os slides da Aula 10 (autenticação de utilizadores) não constavam da recolha de 2026/27.
---

## Analisar um ataque

| Passo           | Regista                                                                                          | Erro concreto                                            |
| --------------- | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Ativo           | O que tem valor: dados, credenciais, capacidade, reputação                                       | Esquecer cópias e metadados                              |
| Ameaça          | Causa potencial de dano, acidental ou deliberada                                                 | Tratar hipótese sem evidência como capacidade            |
| Vulnerabilidade | A fraqueza que torna o dano possível                                                             | Confundir com o caminho de exploração                    |
| Vetor           | O caminho concreto até à operação perigosa                                                       | Analisar só a interface e não o pedido direto            |
| Propriedade     | Confidencialidade (quem lê), integridade (quem altera e como), disponibilidade (quando responde) | Atribuir quebras sem evidência do efeito                 |
| Defesa          | Controlo no ponto que executa a operação                                                         | Cifrar o disco para corrigir autorização em falta        |
| Risco residual  | O que resta depois do controlo, declarado                                                        | Afirmar impossibilidade em vez de aceitar explicitamente |

- Ativo, ameaça, vetor e controlo: [cadeia completa](/cadeiras/fsi/principios-seguranca/#ativo-ameaça-e-vulnerabilidade).
- Zero-day refere-se ao estado de conhecimento/correção; zero-click à ausência de interação. Não são sinónimos.
- Cadeia de fornecimento: autenticar a origem não prova que o conteúdo era benigno antes de assinar.
- Perda esperada, num modelo de um evento: $E=pL$; com controlo de custo $C$, total $T=C+p_{\text{residual}}L$. Não converter categorias qualitativas em probabilidades sem dados: [contas](/cadeiras/fsi/principios-seguranca/#perda-esperada).
- Controlos: reduzir, evitar a atividade, partilhar consequências ou aceitar explicitamente o residual.
- Política, mecanismo, confiança e ameaça: [hipóteses](/cadeiras/fsi/principios-seguranca/#política-mecanismo-confiança-e-ameaça). Binário vs risco: [modelos](/cadeiras/fsi/principios-seguranca/#modelo-binário-e-gestão-de-risco).

## Desenho seguro

| Princípio                | Teste rápido                                                        |
| ------------------------ | ------------------------------------------------------------------- |
| Privilégio mínimo        | Cada entidade só tem a autoridade necessária, pelo tempo necessário |
| Negar por defeito        | Sem autorização explícita, negar                                    |
| Mediação completa        | Todos os acessos relevantes passam pela decisão, junto da operação  |
| Simplicidade             | Mecanismo pequeno e compreensível para análise                      |
| Desenho aberto           | Depende de segredos, não de esconder o algoritmo                    |
| Separação de privilégios | Operação crítica exige condições independentes                      |
| Mínimo mecanismo comum   | Menos partilha que crie dependências e fugas                        |
| Aceitação psicológica    | O caminho seguro é compreensível e utilizável                       |

- Isolamento limita autoridade e comunicação: [fronteiras](/cadeiras/fsi/sistemas-seguros/#o-representante-confuso). Defesa em profundidade exige controlos com falhas diferentes; TCB é aquilo de que a segurança depende: [monitor e TCB](/cadeiras/fsi/sistemas-seguros/#monitor-de-referência-e-tcb).
- Mesmo endereço virtual em processos distintos não implica a mesma página física; o kernel valida transição e argumentos: [memória](/cadeiras/fsi/sistemas-seguros/#memória-virtual-e-fronteira-do-kernel).
- Container partilha kernel; VM tem kernel convidado. Seccomp limita chamadas, não substitui toda a política de acesso: [isolamento](/cadeiras/fsi/sistemas-seguros/#containers-máquinas-virtuais-e-seccomp).
- Secure Boot verifica componentes autorizados; Measured Boot regista; TPM protege chaves/medições. Atestar exige frescura e política: [arranque](/cadeiras/fsi/sistemas-seguros/#arranque-verificado-medições-e-tpm).

## Criptografia

| Objetivo         | Regra                                                                          |
| ---------------- | ------------------------------------------------------------------------------ |
| Cifrar simétrico | Chave partilhada $k$: fluxo (ChaCha20) ou bloco (AES com modo seguro)          |
| Cifrar para B    | Pública de B (RSA-OAEP / KEM híbrido); B decifra com privada de B              |
| Assinar por A    | Privada de A sobre $H(m)$ (PSS, ECDSA/EdDSA); verificar com pública de A       |
| MAC              | Chave partilhada (HMAC, CMAC); integridade e autenticidade sem não repúdio     |
| Hash             | Resumo público (SHA-2/SHA-3); referência precisa de canal íntegro              |
| RSA de brinquedo | $n=pq$, $\varphi=(p-1)(q-1)$, $ed\equiv1\pmod\varphi$, $c=m^e\bmod n$          |
| PKI e revogação  | Cadeia até âncora, nome, datas, extensões (`CA`, `keyUsage`), CRL / OCSP / TSL |

- Modelos de ataque por conhecimento crescente: _ciphertext-only_ < _known-plaintext_ < _chosen-plaintext_ < _chosen-ciphertext_. Kerckhoffs exige que a segurança resida só na chave: [Kerckhoffs e modelos](/cadeiras/fsi/criptografia/#princípio-de-kerckhoffs-e-modelos-de-ataque).
- César tem 25 chaves úteis; monoalfabética ($26!$) cai por frequências; Vigenère repete período; transposição conserva frequências das letras; OTP exige chave aleatória de tamanho $\ge$ mensagem usada uma só vez (VENONA): [clássicas](/cadeiras/fsi/criptografia/#cifras-clássicas) e [OTP](/cadeiras/fsi/criptografia/#one-time-pad).
- Cifras de fluxo (ChaCha20; RC4 proibido RFC 7465) exigem nonce único por chave. Cifras de bloco combinam confusão (`SubBytes`) e difusão (`ShiftRows`, `MixColumns`); AES usa blocos de 128 bits, 10/12/14 rondas e começa e termina em `AddRoundKey`; 3DES descontinuado após 2023: [fluxo](/cadeiras/fsi/criptografia/#cifras-de-fluxo) e [DES e AES](/cadeiras/fsi/criptografia/#cifras-de-bloco-des-e-aes).
- Aleatoriedade depende do gerador. Bits de segurança medem o trabalho do ataque, não o comprimento da representação: [entropia](/cadeiras/fsi/criptografia/#aleatoriedade-e-bits-de-segurança).
- Hashes: pré-imagem ($2^n$), 2.ª pré-imagem ($2^n$) e colisão ($2^{n/2}$). MD5 e SHA-1 estão quebrados; Merkle-Damgård (SHA-2) sofre extensão de comprimento se usado como $H(k\|m)$, ao contrário de HMAC ou _sponge_ (SHA-3). Compromissos usam $H(A\|R)$ com $R$ aleatório; palavras-passe usam sal único e KDF lenta (Argon2id, scrypt, bcrypt ou PBKDF2): [hashes](/cadeiras/fsi/criptografia/#funções-de-hash), [palavras-passe](/cadeiras/fsi/criptografia/#armazenamento-de-palavras-passe) e [MACs](/cadeiras/fsi/criptografia/#macs).
- ECB revela padrões e permite _cut-and-paste_. CBC exige IV imprevisível, cifra sequencialmente mas decifra em paralelo; 1 bit alterado em $C_i$ destrói $P_i$ e inverte o mesmo bit em $P_{i+1}$. CTR é paralelo, sem padding e inverte só o bit em $P_i$, mas nunca pode repetir `(k, nonce)` ($C_1\oplus C_2=P_1\oplus P_2$): [modos](/cadeiras/fsi/modos-protocolos/#ecb-cbc-e-ctr) e [propagação](/cadeiras/fsi/modos-protocolos/#propagação-de-erros-e-padding).
- Encrypt-then-MAC (com duas chaves independentes) autentica a cifra antes de decifrar; AEAD (AES-GCM, ChaCha20-Poly1305) junta confidencialidade e integridade mas não impede replay sem contador/contexto: [ordem](/cadeiras/fsi/modos-protocolos/#ordem-entre-cifragem-e-mac) e [AEAD](/cadeiras/fsi/modos-protocolos/#cifragem-autenticada).
- Chaves por par: $N(N-1)/2$; com KDC, $N$ chaves duradouras (ponto único online). RSA puro é determinístico, maleável ($C\cdot 2^e\to 2M$) e vulnerável a ataques de temporização (Kocher 1996 -> tempo constante ou _blinding_). RSA-OAEP limita a mensagem a $k-2\cdot\text{hLen}-2$ bytes; na prática usa-se cifragem híbrida (KEM/DEM): [KDC](/cadeiras/fsi/criptografia-assimetrica/#distribuição-de-chaves-e-kdc), [RSA e OAEP](/cadeiras/fsi/criptografia-assimetrica/#rsa-na-prática-e-oaep) e [híbrida](/cadeiras/fsi/criptografia-assimetrica/#cifragem-híbrida).
- DH sem autenticação sofre MitM; DH autenticado com chaves efémeras apagadas dá sigilo futuro (PFS). ECC oferece segurança equivalente com chaves muito menores (256 bits ECC $\approx$ 3072 bits RSA $\approx$ 128 bits simétrico): [DH e PFS](/cadeiras/fsi/criptografia-assimetrica/#diffie-hellman-e-sigilo-futuro) e [ECC](/cadeiras/fsi/criptografia-assimetrica/#curvas-elípticas).
- Assinar sobre $H(m)$ evita forjar $1^d=1$. Em _Sign-then-Encrypt_, inclui o destinatário e contexto dentro da assinatura para evitar reencaminhamento sub-reptício: [assinaturas](/cadeiras/fsi/criptografia-assimetrica/#assinaturas-digitais-e-não-repúdio) e [ordem](/cadeiras/fsi/criptografia-assimetrica/#ordem-entre-assinar-e-cifrar).
- RA valida identidade; CA emite certificados (ex.: Registo Civil vs INCM). Revogação usa CRL (lista periódica), OCSP (consulta em tempo real) ou TSL. Modelos PKI: Monopólio, Oligarquia (Web atual, elo mais fraco) e Web of Trust (PGP): [PKI](/cadeiras/fsi/criptografia-assimetrica/#certificados-e-pki), [revogação](/cadeiras/fsi/criptografia-assimetrica/#revogação-crl-ocsp-e-tsl) e [modelos](/cadeiras/fsi/criptografia-assimetrica/#modelos-de-confiança-pki).
- Shor quebra RSA, DH e ECC; Grover reduz segurança simétrica de $2^n$ para $2^{n/2}$ (AES-256 sobrevive). _Harvest now, decrypt later_ motiva a transição para ML-KEM (FIPS 203), ML-DSA (FIPS 204) e SLH-DSA (FIPS 205): [pós-quântica](/cadeiras/fsi/criptografia-assimetrica/#computação-quântica-e-pós-quântica).

## Protocolos de autenticação

| Mecanismo / Falha                    | Regra e correção                                                                                                                                                                        |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| WEP vs Heartbleed                    | WEP falhou no desenho; Heartbleed (OpenSSL) foi erro de implementação, não falha do desenho do TLS                                                                                      |
| IFF e MIG-in-the-Middle              | Um nonce fresco não impede um ataque de relay em tempo real                                                                                                                             |
| Replay e Pass-the-Hash               | Enviar password ou $h(\text{password})$ fixo permite replay; desafio-resposta exige nonce novo                                                                                          |
| Ataque de reflexão (simétrico)       | Sessão paralela usa o servidor como oráculo; corrigir incluindo identidade do emissor dentro da cifra                                                                                   |
| Oráculos de chave pública            | Decifrar ou assinar desafios livres cria oráculos; separar pares de chaves por finalidade                                                                                               |
| Sign-and-Encrypt vs Encrypt-and-Sign | Com nonces: Sign-and-Encrypt falha (MiM), Encrypt-and-Sign funciona. Com timestamps: Sign-and-Encrypt funciona, Encrypt-and-Sign falha sob _clock skew_ se reenviar $K$ na 2.ª mensagem |

[Protocolos de segurança](/cadeiras/fsi/protocolos-seguranca/#autenticação-mútua-e-ataque-de-reflexão) e [chave de sessão](/cadeiras/fsi/protocolos-seguranca/#chave-de-sessão-sign-and-encrypt-vs-encrypt-and-sign).

## Acessos

- Autenticação identifica; autorização decide sujeito, objeto e operação: [autorizar](/cadeiras/fsi/controlo-acessos/#matriz-de-acessos).
- ACL: permissões junto do objeto, como uma coluna da matriz. Capacidade: referência protegida que o sujeito apresenta; não é o mesmo que uma Linux capability.
- ABAC avalia atributos validados de sujeito, objeto, operação e contexto; papel correto pode não bastar: [atributos](/cadeiras/fsi/controlo-acessos/#abac-atributos-e-contexto).
- Bell-LaPadula básico, confidencialidade: não ler acima, não escrever abaixo. Biba estrito, integridade: não ler abaixo, não escrever acima: [fluxos](/cadeiras/fsi/controlo-acessos/#integridade-com-biba).
- Unix: escolher dono, senão grupo, senão outros. $r=4,w=2,x=1$. Diretório: `x` atravessa, `r` enumera; `w+x` altera entradas, com restrições adicionais como sticky bit. Verificar todas as pastas do caminho: [regras Unix](/cadeiras/fsi/controlo-acessos/#exemplo-resolvido).

## Set-UID e ambiente

- `fork` copia o ambiente; `execve` recebe o ambiente explicitamente e substitui o programa no mesmo processo: [ambiente](/cadeiras/fsi/setuid-ambiente/#ambiente-em-fork-e-execve).
- Set-UID pode mudar o UID efetivo para o dono do executável; depende das condições do sistema. `seteuid` conserva o UID guardado; `setuid` com `CAP_SETUID` muda real, efetivo e guardado: [UIDs](/cadeiras/fsi/setuid-ambiente/#uid-guardado-e-redução-de-privilégios).
- `system` invoca uma shell: `PATH` e metacaracteres podem mudar a operação. Executável fixo, argumentos separados e ambiente controlado retiram esses mecanismos, mas não substituem autorização: [shell](/cadeiras/fsi/setuid-ambiente/#path-e-interpretação-pela-shell).
- Baixar o UID não fecha descritores já abertos. Fechar recursos privilegiados e usar close-on-exec quando não devem ser herdados: [descritores](/cadeiras/fsi/setuid-ambiente/#descritores-depois-de-retirar-privilégios).

## Código e rede

| Erro de memória              | Regra                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Cópia para buffer            | String de até $N-1$ bytes em buffer de $N$; mede e valida overflow de tamanhos antes de alocar                                                  |
| `printf` com formato externo | Formato literal; `%s` lê string, `%n` escreve contagem em `int *`; formato controlado pode ler posições da pilha nesta máquina e expor canários |
| Leitura fora dos limites     | Índice com sinal: `0 <= indice < len`; valida antes de converter para tipo menor                                                                |
| Use-after-free / double free | Referência inválida mesmo sem crash; anular um ponteiro não anula aliases                                                                       |
| ROP                          | Reutiliza código existente; NX não o impede sozinho; argumentos dependem da convenção                                                           |
| Canário                      | Deteta escritas que o atravessam; terminador depende da cópia, aleatório de imprevisibilidade                                                   |
| Taint                        | Source → propagação → sink; dinâmica só cobre execuções observadas                                                                              |
| TOCTOU                       | Verifica e usa o mesmo objeto; repetir a verificação de um nome mutável não liga ao objeto usado                                                |

- CFI restringe desvios cobertos, não todos os acessos a memória. SCI medeia chamadas; SFI restringe código ao domínio permitido: [mitigações](/cadeiras/fsi/programacao-defensiva/#reutilização-de-código-e-rop).
- TLS separa estado de sessão (_master secret_ retomável) de estado de ligação (4 chaves direcionais contra reflexão e números de sequência contra replay). TLS 1.3 remove MAC-then-Encrypt (Lucky 13), compressão (CRIME) e transporte RSA, usa só AEAD e exige cuidado com 0-RTT; HTTPS envia `close_notify` contra truncatura e usa HSTS contra TLS stripping: [TLS](/cadeiras/fsi/seguranca-redes/#tls-arquitetura-e-handshake) e [HTTPS](/cadeiras/fsi/seguranca-redes/#https-e-tls-stripping).
- IPsec atua na rede (AH autentica, ESP cifra/autentica, IKE negocia chaves): modo transporte protege host-a-host; modo túnel encapsula o pacote IP inteiro em VPNs (mas o endpoint VPN vê origem e destino): [SSL vs IPsec](/cadeiras/fsi/seguranca-redes/#ssl-vs-ipsec-e-vpns).
- Tor oculta a relação emissor-destinatário com 3 relays (Guard sabe quem és, Middle não sabe extremos, Exit vê destino e tráfego sem HTTPS) e camadas simétricas após setup híbrido; não resiste a correlação temporal global nem a cookies/logins: [Tor](/cadeiras/fsi/seguranca-redes/#comunicações-privadas-e-tor).
- DoS esgota banda (Smurf, Fraggle, amplificação UDP), estado de sistema (SYN flood -> SYN cookies) ou recursos de aplicação (Slowloris, HTTP/2 Rapid Reset). Defesas em 4 linhas incluem RFC 2827 (_ingress filtering_): [DoS e DDoS](/cadeiras/fsi/defesa-redes/#negação-de-serviço-dos-e-ddos).
- Firewalls filtram por política restritiva (_default-deny_) ou permissiva (_default-allow_); tipos: packet filter, stateful, proxy, circuit-level e bastion em DMZ; não travam caminhos fora do perímetro nem tunneling. HIDS vê dados decifrados no host; NIDS monitoriza a rede mas é cego a TLS. Assinaturas falham zero-days e limiares $N-1$; anomalias sofrem _going slow_ e falsos positivos (taxa base: precisão $=VP/(VP+FP)$): [firewalls](/cadeiras/fsi/defesa-redes/#firewalls), [IDS](/cadeiras/fsi/defesa-redes/#deteção-de-intrusões-ids) e [taxa base](/cadeiras/fsi/defesa-redes/#o-problema-da-taxa-base).
- Vírus replica-se por hospedeiro; worm propaga-se sozinho; botnet coordena handlers e agents. Inatividade numa sandbox não prova inocuidade: [malware](/cadeiras/fsi/defesa-redes/#malware-e-botnets).

## Web

Origem = esquema + host + porta. SOP restringe leitura, não todos os pedidos. CORS não autoriza utilizadores.

| Problema              | Defesa que atua no mecanismo                                                                                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| SQL injection         | Parâmetros para valores; lista de opções para estrutura                                                                                               |
| XSS                   | Codificação por contexto ou sanitização de HTML permitido; sinks seguros                                                                              |
| CSRF                  | Não alterar por GET; defesas da framework, token e/ou validação de origem adequada                                                                    |
| IDOR                  | Autorização no servidor sobre cada objeto e operação                                                                                                  |
| Sessão roubada/fixada | IDs imprevisíveis, renovação, expiração/invalidação e transporte seguro                                                                               |
| Autoridade no cookie  | Referência opaca no cookie neste modelo; autoridade na sessão do servidor, verificada por operação; autoridade no cliente exige verificação explícita |
| Palavra-passe exposta | KDF adequada com sal por entrada; limites de tentativas protegem outro risco                                                                          |

Secure restringe transporte; HttpOnly restringe leitura do cookie por JS; SameSite restringe envio conforme o contexto. Nenhum destes atributos torna XSS seguro. [Explicação](/cadeiras/fsi/seguranca-web/).

- XS-Leaks inferem estado por efeitos observáveis, como eventos de imagem, mesmo sem ler o corpo. HTTPS e SOP não retiram automaticamente esse sinal.
- U2F usa autenticador com chave privada e desafio ligado ao serviço. Sal não impede reutilizar uma palavra-passe entre serviços; igualdade FAR/FRR não é uma regra geral de escolha de limiar.
- Autenticação de entidade exige prova ligada à interação atual; MAC antigo sozinho não prova presença. Desafio novo, contexto e invalidação.
- FAR = impostores aceites / tentativas de impostores. FRR = legítimos rejeitados / tentativas legítimas. Declarar protocolo e denominadores.
- CSP restringe recursos e execução; Report-Only só relata. SRI compara bytes com hash confiável; não torna código benigno nem contorna CSP. [Explicação](/cadeiras/fsi/seguranca-web/).
