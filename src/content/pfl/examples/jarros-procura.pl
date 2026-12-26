% Estado: st(Pequeno3L, Grande5L)
goal(st(_, 4)).

transition(encher_peq, st(P, G), st(3, G)) :- P < 3.
transition(esvaziar_peq, st(P, G), st(0, G)) :- P > 0.
transition(encher_grd, st(P, G), st(P, 5)) :- G < 5.
transition(esvaziar_grd, st(P, G), st(P, 0)) :- G > 0.
transition(peq_para_grd, st(P, G), st(NP, NG)) :-
    P > 0, G < 5,
    NG is min(5, G + P),
    NP is P - (NG - G).
transition(grd_para_peq, st(P, G), st(NP, NG)) :-
    G > 0, P < 3,
    NP is min(3, G + P),
    NG is G - (NP - P).

puzzle(Regras) :-
    solve(st(0, 0), Regras, []).

solve(S, [], _) :- goal(S).
solve(S, [R|Rs], Visitados) :-
    \+ goal(S),
    \+ memberchk(S, Visitados),
    transition(R, S, S1),
    solve(S1, Rs, [S|Visitados]).

main :-
    once(puzzle(DFS)),
    length(DFS, NDFS),
    write(dfs-NDFS-DFS), nl,
    once((length(Curta, NMin), puzzle(Curta))),
    write(minimo-NMin-Curta), nl.
