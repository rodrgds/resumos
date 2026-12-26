max_verde(X, Y, Z) :-
    X >= Y, !,
    Z = X.
max_verde(X, Y, Y) :-
    X < Y.

read_number(X) :-
    read_number_acc(0, X).

read_number_acc(Acc, X) :-
    peek_code(C),
    C >= 48, C =< 57, !,
    get_code(C),
    Acc1 is Acc * 10 + (C - 48),
    read_number_acc(Acc1, X).
read_number_acc(X, X) :-
    peek_code(C),
    (C =:= 10 -> get_code(10) ; true).

main :-
    max_verde(7, 5, M),
    write('max_verde(7,5,M): '), write(M), nl,
    (max_verde(7, 5, 5) -> write('aceitou 5') ; write('recusou max_verde(7,5,5)')), nl,
    read_number(N),
    write('Numero lido: '), write(N), nl,
    findall(K, between(1, 4, K), Intervalo),
    write('between(1,4,K): '), write(Intervalo), nl.
