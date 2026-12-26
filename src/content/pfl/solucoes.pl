:- use_module(library(lists)).

inscrito(ana, pfl).
inscrito(ana, lbaw).
inscrito(bruno, pfl).
inscrito(ana, pfl).

unifiable([], _, []).
unifiable([H|T], Term, [H|R]) :-
    \+ \+ (H = Term), !,
    unifiable(T, Term, R).
unifiable([_|T], Term, R) :-
    unifiable(T, Term, R).

write_portatil(X) :- write(X), nl.

main :-
    findall(C, inscrito(ana, C), Todas), write_portatil(Todas),
    setof(C, inscrito(ana, C), Unicas), write_portatil(Unicas),
    findall(A-Cs, bagof(C, inscrito(A, C), Cs), Grupos), write_portatil(Grupos),
    bagof(C, A^inscrito(A, C), SemGrupos), write_portatil(SemGrupos),
    setof(C, A^inscrito(A, C), TodasUnicas), write_portatil(TodasUnicas),
    findall(C, inscrito(carla, C), Vazia), write_portatil(Vazia),
    keysort([3-z, 1-b, 3-a, 3-z], Ord), write_portatil(Ord),
    unifiable([_X, b, t(_Y)], t(a), Unif),
    Unif = [U1, t(U2)], var(U1), var(U2),
    write_portatil(unificaveis_livres-2).
