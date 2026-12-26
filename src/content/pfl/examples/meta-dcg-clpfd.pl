:- set_prolog_flag(double_quotes, codes).
:- use_module(library(clpfd)).

% Avaliador de expressões com DCG
expr(Z) --> term(X), "+", expr(Y), { Z is X + Y }.
expr(X) --> term(X).

term(Z) --> num(X), "*", term(Y), { Z is X * Y }.
term(Z) --> num(Z).

num(N) --> digito(D), num_rest(D, N).
num_rest(Acc, N) --> digito(D), { Acc1 is Acc * 10 + D }, num_rest(Acc1, N).
num_rest(N, N) --> [].

digito(V) --> [D], { 0'0 =< D, D =< 0'9, V is D - 0'0 }.

% Listas-diferença: concatenação em O(1)
juntar_dl(A-B, B-C, A-C).

% Quadrado mágico 3x3 com CLP(FD) (em SICStus: domain(L, 1, 9))
quadrado_magico(L, Soma) :-
    L = [A, B, C, D, E, F, G, H, I],
    L ins 1..9,
    all_distinct(L),
    A + B + C #= Soma, D + E + F #= Soma, G + H + I #= Soma,
    A + D + G #= Soma, B + E + H #= Soma, C + F + I #= Soma,
    A + E + I #= Soma, C + E + G #= Soma,
    labeling([], L).

main :-
    once(phrase(expr(V1), "6+4*3")), write(expr1-V1), nl,
    once(phrase(expr(V2), "12*4+16")), write(expr2-V2), nl,
    juntar_dl([a, b | T]-T, [c, d | U]-U, Lista-U),
    U = [],
    write(dl-Lista), nl,
    once(quadrado_magico(Q, Soma)),
    write(magico-Soma-Q), nl.
