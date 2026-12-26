---
title: Cheat sheet de PFL
description: Decisões de tipos, listas, folds, parsers e execução em Prolog, com as condições que mudam a resposta.
section: recursos
studyKind: revision
editorial:
  basedOn: 2026/27
  review:
    edition: 2026/27
    reviewer: Rodrigo
    date: '2026-10-17'
  sources:
    - title: Programa de PFL 2026/27
      url: https://sigarra.up.pt/feup/pt/ucurr_geral.ficha_uc_view?pv_ocorrencia_id=587002
    - title: Aulas funcionais 1 a 6 e fichas 1 a 3, Moodle 2026/27
      url: https://moodle2627.up.pt/course/view.php?id=4363
    - title: Aulas Prolog PL1 a PL9 e fichas P00 a P06, 2026/27
      url: https://moodle2627.up.pt/course/view.php?id=4363
    - title: Resumos PFL SofiaViP, referência anterior
      url: https://drive.google.com/file/d/1JoKqViYH6VsvxQe6cHU-fORK0yYA6E-f/view
  coverage: Consulta compacta do percurso funcional e lógico de 2026/27, com condições e erros frequentes.
  gaps:
    - Fichas funcionais posteriores à folha 3 e provas oficiais de 2026/27 ainda não recolhidas.
---

Cada linha regista a condição que muda a resposta e aponta a explicação completa.

## Tipos: ler a assinatura

| Forma                | Decisão                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| `f x y`              | É `(f x) y`; a aplicação tem prioridade sobre operadores e associa à esquerda.                   |
| `a -> b -> c`        | É `a -> (b -> c)`; permite aplicação parcial. Os parênteses marcam funções como argumentos.      |
| `[a]`, `(a,b)`       | Lista homogénea; par com tipos possivelmente diferentes.                                         |
| `Eq`, `Ord`          | Igualdade; comparação ordenada, que exige `Eq`.                                                  |
| `Num`, `Fractional`  | `+,-,*`; `/`. `Num` atual não implica `Eq`: podes precisar de `(Num a, Eq a)`.                   |
| `Integral`           | `div,mod` (para baixo), `quot,rem` (para zero). Não mistures quociente de um com resto do outro. |
| `fromIntegral n`     | Converte um valor integral; a conversão nunca é automática.                                      |
| `if c then a else b` | `c :: Bool`; os dois ramos têm o mesmo tipo.                                                     |
| Padrões e guardas    | Tentados pela ordem escrita; cobre todas as formas e declara o domínio. `_` é curinga.           |
| Erro frequente       | `length xs + 0.5` falha: `length` dá `Int`, `/` exige fracionário.                               |

[Deduzir tipos](/cadeiras/pfl/polimorfismo-classes/) e [expressões](/cadeiras/pfl/haskell-expressoes-tipos/).

## Listas: escolher a operação

```haskell
map f (x:xs)    = f x : map f xs
filter p (x:xs) = if p x then x : filter p xs else filter p xs
foldr f z (x:xs) = f x (foldr f z xs)
foldl f z (x:xs) = foldl f (f z x) xs
```

| Pedido              | Padrão e condição                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------- |
| Transformar cada    | `map`; conserva o comprimento.                                                              |
| Ficar só com alguns | `filter`; pode precisar da lista inteira.                                                   |
| Prefixo até falhar  | `takeWhile`, `dropWhile`; param no primeiro que falha.                                      |
| Todos / algum       | `all p [] = True`; `any p [] = False`.                                                      |
| Juntar listas       | `foldr (:) ys xs`; `xs ++ ys` percorre `xs`.                                                |
| Achatar             | `foldr (++) []`.                                                                            |
| Inverter            | `foldl (flip (:)) []`, linear; lista finita.                                                |
| Bits para inteiro   | `foldl (\n b -> 2*n+b) 0`; bits em ordem, cada um `0` ou `1`.                               |
| Inteiro para bits   | Divide positivos por dois, recolhe restos e inverte; define zero (`[0]`) e trata negativos. |
| Permutações         | Permuta a cauda e insere a cabeça em todas as posições; caso base `[[]]`, `n!` ocorrências. |

`foldr (-) 0 [1,2,3] = 2`; `foldl (-) 0 [1,2,3] = -6`. Direita e esquerda descrevem os parênteses, não o ponto de partida. Para listas possivelmente infinitas, `foldr` com operação que ignore a cauda; para reduções finitas estritas, `foldl'`; evita `foldl` sem apóstrofo em listas grandes.

[Listas e recursão](/cadeiras/pfl/listas-recursao/) e [ordem superior](/cadeiras/pfl/funcoes-ordem-superior/).

## Árvores, I/O, parsers e propriedades

| Tema               | Decisão a recordar                                                                                    |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| `data`             | Um caso por construtor; recursão pelos componentes menores.                                           |
| BST                | Invariância em cada nó; a procura custa a altura, não sempre `log n`.                                 |
| Ausência           | `Maybe a`: `Nothing` ou `Just x`; o recetor trata ambos.                                              |
| `IO a`             | Ação que produz `a`; `x <- acao`, `let x = calculoPuro`. `return` não termina o bloco.                |
| Parser completo    | Confere o resto, não só o valor: só `[(v,"")]` valida a entrada inteira.                              |
| `many p`           | Cada sucesso tem de consumir entrada; senão não progride.                                             |
| Gramática          | Prioridade e associatividade são escolhas separadas; evita recursão à esquerda no parser descendente. |
| Propriedade        | Pré-condições, conservação e resultado; 100 casos não provam o universal.                             |
| Shrinking          | Contraexemplo reduzido, sem garantia de mínimo global.                                                |
| Intervalo infinito | Numa lista ordenada, `dropWhile (<inicio)` e `takeWhile (<=fim)` antes de `length`.                   |

[Árvores](/cadeiras/pfl/tipos-algebricos-recursao/), [parsers](/cadeiras/pfl/entrada-saida-parsers/) e [propriedades](/cadeiras/pfl/testes-quickcheck/).

## Prolog: o que cada operação faz

| Operação                    | Contrato                                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `X = Termo`                 | Unifica e pode ligar variáveis; propaga a todas as ocorrências.                                                               |
| `X == Y`, `@<`              | Testa identidade ou ordem padrão de termos sem criar ligações.                                                                |
| `X is E`                    | Avalia `E`; as variáveis de `E` têm de estar instanciadas.                                                                    |
| `A =:= B`, `=<`             | Avaliam e comparam números; o menor ou igual escreve-se `=<`, não `<=`.                                                       |
| `//`, `rem` vs `div`, `mod` | `//` e `rem` truncam para zero; `div` e `mod` arredondam para $-\infty$ (divergem em negativos).                              |
| `A \= B`                    | Testa que não unificam agora; com ambas livres, falha em vez de adiar.                                                        |
| `\+ G` / `not(G)`           | Sucede se `G` falhar finitamente; não enumera o complemento. Gera candidatos antes de negar; `\+/1` é ISO portável.           |
| `!`                         | Elimina escolhas desde a entrada até ao corte e cláusulas abaixo; a direita continua.                                         |
| Corte verde                 | Retirar o corte não muda respostas no contrato; unifica saídas depois do `!` para evitar falsos positivos em `max(3,1,1)`.    |
| I/O e `skip_line/0`         | `read`/`write`/`nl`, `get_code`/`peek_code`/`put_code`; retrocesso não desfaz I/O. `skip_line` limpa o resto da linha.        |
| `findall(T,G,L)`            | Conserva repetições; sem respostas dá `[]`.                                                                                   |
| `bagof`, `setof`            | Agrupam por variáveis livres; `^` retira agrupamento; falham sem respostas. `setof` ordena e deduplica.                       |
| `keysort/2`                 | Ordena pares `K-V` pela chave; conserva repetidos e a ordem dos empates.                                                      |
| `asserta`, `retractall`     | Modificam predicados `:- dynamic`; visão lógica aplica mudanças a chamadas novas. Memoização usa `asserta((... :- !))`.       |
| `functor/3`, `arg/3`        | Inspecionam ou constroem termos pelo nome/aridade e posição (1-indexada), sem executar.                                       |
| `=../2`, `call/N`           | `=..` converte termo e lista `[F\|Args]`; `call/1..N` executa um objetivo (base de `map`/`filter`/`fold`).                    |
| `op(P,T,Nome)`              | `P` (1..1200) menor liga mais forte; `x` exige prioridade menor, `y` permite igual. `xfy` à direita, `yfx` à esquerda.        |
| `Lista\Fim`, `-->`          | Listas-diferença concatenam em $O(1)$ unificando a cauda aberta; DCGs traduzem para entrada/resto e usam `{...}` para Prolog. |
| `library(clpfd)`            | Introduzida no final de PL9: domínios (`domain/3` em SICStus, `ins` em SWI), restrições `#=`, `all_distinct` e `labeling`.    |

Na árvore SLD: renomeia as variáveis da cláusula, unifica a cabeça, propaga a substituição e resolve o objetivo mais à esquerda (pilha = DFS). Evita recursão à esquerda e regras simétricas; aplica a heurística de falhar o mais cedo possível. Para termos finitos, `unify_with_occurs_check/2` rejeita ciclos como `X=f(X)`.

Em árvores binárias (`null` e `node(Val,Esq,Dir)`), verifica o equilíbrio em todos os nós internos, não apenas na raiz. Em grafos, DFS usa um acumulador de visitados para cortar ciclos e não garante caminho mínimo; BFS usa fila de caminhos parciais e garante menor número de arestas com custos uniformes e expansão finita; em puzzles, `length(Acoes, N)` antes de um solver DFS dá aprofundamento iterativo.

[Unificação e SLD](/cadeiras/pfl/logica-unificacao-prolog/), [recursão e listas](/cadeiras/pfl/recursao-aritmetica-listas/), [corte e I/O](/cadeiras/pfl/corte-negacao-io/), [soluções, árvores e base dinâmica](/cadeiras/pfl/solucoes-estruturas-prolog/), [grafos e puzzles](/cadeiras/pfl/procura-grafos-jogos/) e [metaprogramação, operadores e DCGs](/cadeiras/pfl/metaprogramacao-operadores-prolog/).

SICStus e SWI: `write/1`, `nl/0` e `\+/1` são portáteis. Strings entre aspas são listas de códigos ASCII em SICStus e strings SWI em SWI-Prolog (usa `set_prolog_flag(double_quotes, codes)` quando precisares de códigos); o funtor de listas é `'.'/2` em SICStus e `'[|]'/2` em SWI; ciclos `do` são exclusivos de SICStus.

## Aplicar a estrutura e as condições

- **Agrupar por relação:** fixa o primeiro elemento e usa `span (rel primeiro)` na cauda. Não confundir com comparar vizinhos quando a relação não é transitiva.
- **Contar intervalo infinito:** numa lista ordenada, delimita com `dropWhile (<inicio)` e `takeWhile (<=fim)` antes de `length`. É preciso alcançar um valor acima do limite em passos finitos; filtrar sem fronteira não produz o fim.
- **Substituir variáveis:** caso por construtor, consulta o ambiente com `lookup`, conserva variáveis ausentes e os operadores. Não avaliar nem preencher com zero por omissão.
- **Mudar de tipo recursivo:** transforma cada componente e conserva a ordem dos filhos. `Folha x` vira `Rosa x []`; `Ramo e x d` vira `Rosa x [conversao e, conversao d]`.
- **Negar irmãos:** candidato único antes da negação; progenitor e outro filho dentro do objetivo negado. Caso contrário, negas apenas irmãos por um progenitor escolhido.
- **Todos os ids:** valida existência e permissão de cada cabeça. Uma busca de violações restrita a objetos existentes pode ignorar ids desconhecidos.

[Agrupar](/cadeiras/pfl/listas-recursao/#agrupar-comparando-com-o-início-do-grupo), [intervalos](/cadeiras/pfl/funcoes-ordem-superior/#contar-um-intervalo-numa-lista-infinita-ordenada), [transformações](/cadeiras/pfl/tipos-algebricos-recursao/#substituir-variáveis-conservando-a-expressão) e [quantificação em Prolog](/cadeiras/pfl/corte-negacao-io/#negar-e-quantificar-em-bases-de-factos).
