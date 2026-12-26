homem(tomas).
homem(leo).
mulher(maria).
mulher(ana).
mulher(ines).

pai(tomas, ines).
pai(tomas, ana).
pai(maria, ana).
pai(ana, leo).
pai(leo, rui).

avo(X, Z) :-
    pai(X, Y),
    pai(Y, Z).

main :-
    findall(N, avo(tomas, N), Netos),
    write('Netos de tomas: '), write(Netos), nl,
    findall(Y, (homem(_X), pai(Y, ana)), Produto),
    write('Sem partilha (2x2): '), write(Produto), nl,
    findall(X, (homem(X), pai(X, ana)), Partilha),
    write('Com partilha: '), write(Partilha), nl,
    (   unify_with_occurs_check(T, f(T))
    ->  write('unificou')
    ;   write('occurs check rejeitou T = f(T)')
    ), nl.
