import type { PrologQuestion } from './questions';

export const questions: PrologQuestion[] = [
  {
    id: 'mt2-social-video-username',
    title: 'Nome do autor de um vídeo',
    prompt:
      'Define `video_username(?VideoID, ?Name)`. O vídeo 10 pertence a Alice; Carla tem os vídeos 13 e 14.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Identificador',
          code: 'main :- findall(N, video_username(10,N), L), write_canonical(L), nl.',
          output: "['Alice']",
        },
        {
          name: 'Nome',
          code: "main :- findall(V, video_username(V,'Carla'), L), write_canonical(L), nl.",
          output: '[13,14]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nvideo_username(V, N) :- video(V, U, _, _), user(U, N, _, _).",
    reasoning:
      'A variável partilhada `U` liga `video/4` a `user/4`, permitindo consultar pelo identificador do vídeo ou pelo nome do autor.',
    explanation:
      '/cadeiras/pfl/logica-unificacao-prolog/#factos-regras-e-queries',
  },
  {
    id: 'mt2-social-odd-birthyear',
    title: 'Anos de nascimento ímpares',
    prompt:
      'Define `odd_birthyear(?UserID)`, que sucede quando o ano de nascimento é ímpar. Os resultados são 1, 3, 4 e 5.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Gerar',
          code: 'main :- findall(U, odd_birthyear(U), L), write_canonical(L), nl.',
          output: '[1,3,4,5]',
        },
        {
          name: 'Ano par',
          code: 'main :- findall(x, odd_birthyear(2), L), write_canonical(L), nl.',
          output: '[]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nodd_birthyear(U) :- user(U, _, _-_-Y, _), 1 =:= Y mod 2.",
    reasoning:
      'Extrai o ano por unificação com `_-_-Y` em `user/4` e verifica a paridade com `1 =:= Y mod 2`.',
    explanation:
      '/cadeiras/pfl/recursao-aritmetica-listas/#aritmética-e-identidade',
  },
  {
    id: 'mt2-social-friends',
    title: 'Amizade recíproca',
    prompt:
      'Define `are_friends(?UserID1, ?UserID2)`: cada utilizador segue o outro. A relação é simétrica.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Pares',
          code: 'main :- findall(A-B, are_friends(A,B), L), write_canonical(L), nl.',
          output: '[-(1,2),-(1,3),-(2,1),-(3,1)]',
        },
        {
          name: 'Sem reciprocidade',
          code: 'main :- findall(x, are_friends(2,4), L), write_canonical(L), nl.',
          output: '[]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nare_friends(A, B) :- user(A, _, _, As), member(B, As), user(B, _, _, Bs), member(A, Bs).",
    reasoning:
      'Gera um seguido `B` na lista de `A` com `member/2` e confirma a reciprocidade verificando `member(A, Bs)` na lista de `B`.',
    explanation:
      '/cadeiras/pfl/logica-unificacao-prolog/#factos-regras-e-queries',
  },
  {
    id: 'mt2-social-followers',
    title: 'Número de seguidores distintos',
    prompt:
      'Define `num_followers(+UserID, ?NumFollowers)`, contando os outros utilizadores distintos que o seguem. O utilizador 1 tem três seguidores.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Seguidores',
          code: 'main :- num_followers(1,N), write_canonical(N), nl.',
          output: '3',
        },
        {
          name: 'Sem seguidores',
          code: 'main :- num_followers(5,N), write_canonical(N), nl.',
          output: '0',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nnum_followers(U, N) :- followers(U, [], L), length(L, N).\nfollowers(U, Seen, L) :- user(V, _, _, F), V \\= U, member(U, F), \\+ member(V, Seen), !, followers(U, [V|Seen], L).\nfollowers(_, L, L).",
    reasoning:
      'Sem `findall`/`setof`, usa um acumulador `Seen` para recolher cada seguidor distinto `V` (`\\+ member(V, Seen)`) e um corte para fixar cada avanço antes de contar o comprimento.',
    explanation:
      '/cadeiras/pfl/recursao-aritmetica-listas/#recursão-de-cauda-e-acumuladores',
  },
  {
    id: 'mt2-social-print-genre',
    title: 'Imprimir vídeos por género',
    prompt:
      'Define `print_genre_videos(+Genre)`. Imprime todos os títulos e nomes dos autores como `Title by Name`, um por linha, em qualquer ordem; deve sempre suceder. Não uses recursão.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Um vídeo',
          code: 'main :- print_genre_videos(vlog).',
          output: 'Daily Coding Vlog by Bruno',
        },
        {
          name: 'Género ausente',
          code: 'main :- print_genre_videos(none), write(ok), nl.',
          output: 'ok',
        },
        {
          name: 'Todos os vídeos',
          code: "main :- with_output_to(atom(A), print_genre_videos(education)), atomic_list_concat(Lines, '\\n', A), msort(Lines, Sorted), write_canonical(Sorted), nl.",
          output:
            "['','Advanced Prolog Tricks by Edgar','Logic Puzzles Explained by Alice','Prolog for Beginners by Alice']",
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nprint_genre_videos(G) :- video(_, U, T, G), user(U, N, _, _), write(T), write(' by '), write(N), nl, fail.\nprint_genre_videos(_).",
    reasoning:
      'Usa um ciclo dirigido pela falha: imprime cada título e autor encontrados por retrocesso e força o passo seguinte com `fail`; a segunda cláusula termina sempre com sucesso.',
    explanation:
      '/cadeiras/pfl/solucoes-estruturas-prolog/#ciclos-dirigidos-pela-falha',
  },
  {
    id: 'mt2-social-can-see',
    title: 'Visibilidade de vídeos',
    prompt:
      'Define `can_see_all_videos(+UserID, +ListOfVideoIDs)`. Uma pessoa vê os seus vídeos e os de quem segue; todos os identificadores devem existir e ser visíveis. 1 vê `[12,13,10]`, mas não `[15]`.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos. Não uses `findall`, `setof`, `bagof` nem bibliotecas SICStus.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Visíveis',
          code: 'main :- findall(x, can_see_all_videos(1,[12,13,10]), L), write_canonical(L), nl.',
          output: '[x]',
        },
        {
          name: 'Inexistente',
          code: 'main :- findall(x, can_see_all_videos(1,[999]), L), write_canonical(L), nl.',
          output: '[]',
        },
        {
          name: 'Não visível',
          code: 'main :- findall(x, can_see_all_videos(1,[15]), L), write_canonical(L), nl.',
          output: '[]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\ncan_see_all_videos(U, Vs) :- user(U, _, _, F), visible_all(Vs, U, F).\nvisible_all([], _, _).\nvisible_all([V|Vs], U, F) :- video(V, Owner, _, _), (Owner = U ; member(Owner, F)), visible_all(Vs, U, F).",
    reasoning:
      'Obtém a lista de seguidos `F` de `U` e percorre recursivamente os vídeos pedidos, exigindo que cada identificador exista em `video/4` e pertença a `U` ou a alguém em `F`.',
    explanation:
      '/cadeiras/pfl/corte-negacao-io/#negar-e-quantificar-em-bases-de-factos',
  },
  {
    id: 'mt2-social-average-following',
    title: 'Média de pessoas seguidas',
    prompt:
      'Define `avg_num_following_by_year(+Year, ?Avg)`, a média em vírgula flutuante do número de pessoas seguidas por quem nasceu no ano. Falha se não houver utilizadores nesse ano. Para 1999 dá 3.0 e para 1997 dá 0.5.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Média',
          code: 'main :- avg_num_following_by_year(1997,A), write_canonical(A), nl.',
          output: '0.5',
        },
        {
          name: 'Ano ausente',
          code: 'main :- findall(A, avg_num_following_by_year(1920,A), L), write_canonical(L), nl.',
          output: '[]',
        },
        {
          name: 'Outro ano',
          code: 'main :- avg_num_following_by_year(1999,A), write_canonical(A), nl.',
          output: '3.0',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nsum_elems([], 0).\nsum_elems([X|Xs], S) :- sum_elems(Xs, S1), S is X + S1.\navg_num_following_by_year(Y, Avg) :- findall(N, (user(_, _, _-_-Y, F), length(F, N)), Ns), length(Ns, Count), Count > 0, sum_elems(Ns, Sum), Avg is float(Sum) / Count.",
    reasoning:
      'Recolhe com `findall/3` o número de seguidos de cada utilizador nascido no ano `Y`, garante `Count > 0` para falhar quando não existem resultados e calcula a média em vírgula flutuante.',
    explanation: '/cadeiras/pfl/solucoes-estruturas-prolog/#escolher-a-recolha',
  },
  {
    id: 'mt2-social-birthdays',
    title: 'Aniversários de pessoas seguidas',
    prompt:
      'Define `get_following_birthdays(?UserID, +Month, ?BirthDayUserIDList)`. Devolve os identificadores seguidos com aniversário no mês, ordenados por dia crescente. Para 2 e mês 1 o resultado é `[3,4]`; para 4 e mês 12 é `[]`.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Ordenar',
          code: 'main :- get_following_birthdays(2,1,L), write_canonical(L), nl.',
          output: '[3,4]',
        },
        {
          name: 'Gerar utilizadores',
          code: 'main :- findall(U-L, get_following_birthdays(U,1,L), R), write_canonical(R), nl.',
          output: '[-(1,[3]),-(2,[3,4]),-(3,[]),-(4,[]),-(5,[3,4])]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\nget_following_birthdays(U, M, IDs) :- user(U, _, _, F), findall(D-V, (member(V, F), user(V, _, D-M-_, _)), Pairs), keysort(Pairs, Sorted), birthday_ids(Sorted, IDs).\nbirthday_ids([], []).\nbirthday_ids([_-V|Rest], [V|IDs]) :- birthday_ids(Rest, IDs).",
    reasoning:
      'Recolhe pares `Dia-UserID` dos utilizadores seguidos com aniversário no mês `M`, ordena por dia com `keysort/2` (conservando empates) e extrai os identificadores.',
    explanation: '/cadeiras/pfl/solucoes-estruturas-prolog/#escolher-a-recolha',
  },
  {
    id: 'mt2-social-group-videos',
    title: 'Agrupar vídeos por género',
    prompt:
      'Define `group_videos_by_genre(+UserID, -ListOfPairs)`, com pares `Genre-VideoIDs` sem duplicados. A ordem dos pares e dos identificadores é livre. Para 1, um resultado é `[education-[10,11]]`; para 6 é `[]`.',
    context:
      'Os factos dados representam utilizadores, datas de nascimento, pessoas seguidas e vídeos.',
    answer: {
      kind: 'code',
      language: 'prolog',
      starter:
        "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\n% Define o predicado pedido.\n",
      tests: [
        {
          name: 'Grupo',
          code: 'main :- group_videos_by_genre(1,L), msort(L,S), write_canonical(S), nl.',
          output: '[-(education,[10,11])]',
        },
        {
          name: 'Sem vídeos',
          code: 'main :- group_videos_by_genre(6,L), write_canonical(L), nl.',
          output: '[]',
        },
      ],
    },
    solution:
      "% user(UserID, Name, BirthDate, FollowingList).\nuser(1, 'Alice', 12-05-1999, [2,3]).\nuser(2, 'Bruno', 23-11-2000, [1,3,4]).\nuser(3, 'Carla', 01-01-1997, [1]).\nuser(4, 'Diana', 30-01-1997, []).\nuser(5, 'Edgar', 15-03-1999, [1,2,3,4]).\n% video(VideoID, UserID, Title, Genre).\nvideo(10, 1, 'Prolog for Beginners', education).\nvideo(11, 1, 'Logic Puzzles Explained', education).\nvideo(12, 2, 'Daily Coding Vlog', vlog).\nvideo(13, 3, 'Functional vs Logic', tech).\nvideo(14, 3, 'Cooking with Recursion', cooking).\nvideo(15, 4, 'Travel in Portugal', travel).\nvideo(16, 5, 'Advanced Prolog Tricks', education).\n\ngroup_videos_by_genre(U, Pairs) :- findall(G, video(_, U, _, G), Gs), sort(Gs, Genres), genre_pairs(Genres, U, Pairs).\ngenre_pairs([], _, []).\ngenre_pairs([G|Gs], U, [G-IDs|Pairs]) :- findall(V, video(V, U, _, G), Vs), sort(Vs, IDs), genre_pairs(Gs, U, Pairs).",
    reasoning:
      'Obtém os géneros distintos publicados por `U` com `findall/3` e `sort/2` e constrói, para cada género, o par `G-IDs` com os vídeos correspondentes sem repetições.',
    explanation: '/cadeiras/pfl/solucoes-estruturas-prolog/#escolher-a-recolha',
  },
  {
    id: 'mt2-social-date-cuts',
    title: 'Cortes na comparação de datas',
    prompt: 'Quais dos cortes são verdes?',
    definitions:
      'predX(_-_-Y1, _-_-Y2) :- Y1 < Y2, !.\npredX(_-M1-Y, _-M2-Y) :- M1 =< M2, !.\npredX(D1-M-Y, D2-M-Y) :- D1 < D2.',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Só o corte da primeira regra.',
          correct: true,
          explanation:
            'Quando `Y1 < Y2`, os anos são distintos, pelo que as regras seguintes (que exigem o mesmo `Y`) nunca unificam; o 1.º corte é verde. Na 2.ª regra, `M1 =< M2` sobrepõe-se ao caso de meses iguais (`M`) da 3.ª regra: removê-lo altera as soluções (por exemplo, `1-5-2020` e `2-5-2020` passam a suceder duas vezes), logo o 2.º corte é vermelho.',
        },
        {
          text: 'Só o corte da segunda regra.',
          correct: false,
          explanation:
            'É o contrário: o 1.º corte é verde porque `Y1 < Y2` exclui o caso de anos iguais, enquanto o 2.º é vermelho porque `M1 =< M2` se sobrepõe ao mês igual `M` da 3.ª regra.',
        },
        {
          text: 'Nenhum dos cortes.',
          correct: false,
          explanation:
            'O 1.º corte é verde: se `Y1 < Y2`, nenhuma das duas regras seguintes (que impõem anos iguais `Y`) consegue unificar.',
        },
        {
          text: 'Ambos os cortes.',
          correct: false,
          explanation:
            'O 2.º corte é vermelho porque `M1 =< M2` inclui `M1 =:= M2`, sobrepondo-se à 3.ª regra (`D1-M-Y` e `D2-M-Y`).',
        },
      ],
    },
    solution: '',
    reasoning:
      'Quando `Y1 < Y2`, os anos são distintos e as regras seguintes (que exigem o mesmo `Y`) nunca podem unificar, pelo que o 1.º corte é verde. Na 2.ª regra, `M1 =< M2` sobrepõe-se ao caso `M1 =:= M2` (`M`) da 3.ª regra: sem esse corte, datas no mesmo mês com `D1 < D2` sucedem duas vezes (e a 2.ª regra já sucede indevidamente quando `M1 = M2` e `D1 >= D2`), logo o 2.º corte é vermelho.',
    explanation: '/cadeiras/pfl/corte-negacao-io/#corte-verde-e-corte-vermelho',
  },
  {
    id: 'mt2-social-unification',
    title: 'Instância comum de listas',
    prompt: 'Qual é uma instância comum de `[_,X|T]` e `[b,Y,X|_]`?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`[b,a,a,b]`',
          correct: true,
          explanation:
            'A unificação impõe `Y = X` e `T = [X|_]`, exigindo que a 2.ª e a 3.ª posições sejam iguais (`a` e `a`).',
        },
        {
          text: 'Não existe instância comum.',
          correct: false,
          explanation:
            'Os dois padrões unificam com `Y = X` e `T = [X|_]`, admitindo infinitas instâncias comuns.',
        },
        {
          text: '`[b,a,b,a]`',
          correct: false,
          explanation:
            'A 2.ª posição (`a`) difere da 3.ª (`b`), violando a igualdade imposta pela variável partilhada `X`.',
        },
        {
          text: '`[b,a,b,c]`',
          correct: false,
          explanation:
            'A 2.ª posição (`a`) e a 3.ª (`b`) são distintas, pelo que não é instância de `[b,X,X|_]`.',
        },
      ],
    },
    solution: '',
    reasoning:
      'A segunda posição da primeira lista e a terceira da segunda são ambas `X`, logo têm de ser iguais.',
    explanation: '/cadeiras/pfl/logica-unificacao-prolog/#unificação',
  },
  {
    id: 'mt2-social-tail-recursion',
    title: 'Recursão terminal e eficiência',
    prompt:
      'Considera: (1) a recursão terminal permite maior eficiência em memória e tempo; (2) só cortes verdes podem reduzir objetivos executados; (3) `append([1,2,3], [], L)` é mais eficiente do que `append([], [1,2,3], L)`. Que afirmações são verdadeiras?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Só (2) e (3).',
          correct: false,
          explanation:
            '(2) é falsa (cortes vermelhos também podam a procura) e (3) é falsa (`append([], [1,2,3], L)` resolve-se num passo na cláusula base).',
        },
        {
          text: 'Nenhuma das outras opções.',
          correct: true,
          explanation:
            'Apenas (1) é verdadeira: cortes vermelhos também podem reduzir a procura e `append([], [1,2,3], L)` termina imediatamente na cláusula base, ao contrário de `append([1,2,3], [], L)`.',
        },
        {
          text: 'Só (1) e (2).',
          correct: false,
          explanation:
            '(2) é falsa: cortes vermelhos também eliminam pontos de escolha e reduzem objetivos executados.',
        },
        {
          text: 'Só (1) e (3).',
          correct: false,
          explanation:
            '(3) é falsa: `append([], [1,2,3], L)` termina em O(1) na cláusula base, enquanto `append([1,2,3], [], L)` percorre a lista toda.',
        },
      ],
    },
    solution: '',
    reasoning:
      'Apenas (1) é verdadeira: cortes vermelhos também podem reduzir a procura e a segunda chamada de `append/3` termina imediatamente na cláusula base.',
    explanation:
      '/cadeiras/pfl/recursao-aritmetica-listas/#recursão-de-cauda-e-acumuladores',
  },
  {
    id: 'mt2-social-select',
    title: 'Seleção numa lista',
    prompt:
      'Qual das implementações define `select(?Element, ?List, ?Residue)`?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`select(X,Y,Z) :- append([X],Y,Z).`',
          correct: false,
          explanation:
            'Acrescenta `X` à cabeça de `Y` para formar `Z`, em vez de retirar `X` de `Y`.',
        },
        {
          text: '`select(X,Y,Z) :- append([X|A],B,Y), append(A,B,Z).`',
          correct: false,
          explanation:
            'Exige que `X` seja sempre o primeiro elemento de `Y`, falhando para posições interiores.',
        },
        {
          text: '`select(X,Y,Z) :- append(_,[X|Y],Z).`',
          correct: false,
          explanation:
            'Procura `[X|Y]` como sufixo de `Z`, trocando os papéis da lista original e do resíduo.',
        },
        {
          text: '`select(X,Y,Z) :- append(A,[X|B],Y), append(A,B,Z).`',
          correct: true,
          explanation:
            'A lista original `Y` é a concatenação de um prefixo `A`, do elemento `X` e de um sufixo `B`; o resíduo `Z` junta `A` e `B`.',
        },
      ],
    },
    solution: '',
    reasoning:
      'A lista original é a concatenação de um prefixo com `X` e um sufixo; o resíduo junta o mesmo prefixo e sufixo.',
    explanation:
      '/cadeiras/pfl/recursao-aritmetica-listas/#predicados-fundamentais-e-append',
  },
  {
    id: 'mt2-social-follows-operator',
    title: 'Operador follows',
    prompt:
      'Para escrever `bruno follows alice` e `edgar follows bruno who follows alice who follows carla`, qual é a definição mais adequada de `follows`?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`:- op(600, xfx, follows).`',
          correct: false,
          explanation:
            '`xfx` não é associativo, pelo que impede encadear vários `follows` sem parênteses.',
        },
        {
          text: '`:- op(600, xf, follows).`',
          correct: false,
          explanation:
            '`xf` é pós-fixo (um operando), mas `follows` liga dois operandos.',
        },
        {
          text: '`:- op(600, xfy, follows).`',
          correct: true,
          explanation:
            '`xfy` é infixo e associa à direita, permitindo encadear a relação sem parênteses.',
        },
        {
          text: '`:- op(600, fx, follows).`',
          correct: false,
          explanation:
            '`fx` é prefixo (um operando), mas `follows` aparece entre dois termos.',
        },
      ],
    },
    solution: '',
    reasoning: '`xfy` é infixo e permite associar a cadeia à direita.',
    explanation:
      '/cadeiras/pfl/metaprogramacao-operadores-prolog/#operadores-precedência-e-associatividade',
  },
  {
    id: 'mt2-social-who-operator',
    title: 'Operador who',
    prompt:
      'Assumindo `:- op(600, xfy, follows).`, qual é a definição mais adequada de `who` para a cadeia `edgar follows bruno who follows alice who follows carla`?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: '`:- op(560, fy, who).`',
          correct: false,
          explanation:
            '`fy` é prefixo: em `bruno who follows`, surge um átomo seguido de operador prefixo sem operador infixo entre eles, provocando erro de sintaxe.',
        },
        {
          text: '`:- op(590, fx, who).`',
          correct: false,
          explanation:
            '`fx` é prefixo, mas `who` aparece depois do nome (`bruno who`) e antes de `follows`; com `fx`, a cadeia gera erro de sintaxe.',
        },
        {
          text: '`:- op(580, xf, who).`',
          correct: true,
          explanation:
            '`xf` é pós-fixo não associativo com precedência inferior a 600: `bruno who` e `alice who` formam `who(bruno)` e `who(alice)` como operandos esquerdos de `follows`, dando `follows(edgar, follows(who(bruno), follows(who(alice), carla)))` e impedindo repetições como `bruno who who`.',
        },
        {
          text: '`:- op(570, yf, who).`',
          correct: false,
          explanation:
            'Embora `yf` seja pós-fixo com precedência inferior a 600, permite encadear `who` repetidamente (`bruno who who`), ao passo que `xf` impede essa repetição.',
        },
      ],
    },
    solution: '',
    reasoning:
      'Como `who` aparece após cada nome e antes de `follows` (`op(600, xfy, follows)`), tem de ser pós-fixo com precedência inferior a 600 e não associativo (`xf`), produzindo `follows(edgar, follows(who(bruno), follows(who(alice), carla)))` e rejeitando `bruno who who`.',
    explanation:
      '/cadeiras/pfl/metaprogramacao-operadores-prolog/#operadores-precedência-e-associatividade',
  },
  {
    id: 'mt2-social-univ',
    title: 'Utilidade de univ',
    prompt: 'Para qual destas tarefas `=../2` não é útil?',
    definitions: '',
    answer: {
      kind: 'choice',
      options: [
        {
          text: 'Verificar o nome do functor de um termo.',
          correct: false,
          explanation:
            'Com `T =.. [F|_]`, o primeiro elemento da lista obtida é o nome do functor.',
        },
        {
          text: 'Concatenar duas listas em tempo O(1).',
          correct: true,
          explanation:
            '`=../2` relaciona um termo com a lista do functor e argumentos; não fornece concatenação de listas em tempo constante (isso exige listas-diferença).',
        },
        {
          text: 'Verificar a aridade de um termo.',
          correct: false,
          explanation:
            'Com `T =.. [_|Args], length(Args, N)`, o comprimento da cauda dá a aridade.',
        },
        {
          text: 'Construir termos para executar em tempo de execução.',
          correct: false,
          explanation:
            '`Goal =.. [Pred|Args]` seguido de `call(Goal)` é um uso clássico de `=../2`.',
        },
      ],
    },
    solution: '',
    reasoning:
      '`=../2` relaciona um termo com a lista do functor e argumentos; não fornece concatenação em tempo constante.',
    explanation:
      '/cadeiras/pfl/metaprogramacao-operadores-prolog/#inspeção-de-termos-e-ordem-superior',
  },
];
