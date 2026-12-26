inverter_acc(Xs, Rev) :-
    inverter_acc(Xs, [], Rev).

inverter_acc([], Acc, Acc).
inverter_acc([X|Xs], Acc, Rev) :-
    inverter_acc(Xs, [X|Acc], Rev).

membro_det(X, [X|_]).
membro_det(X, [Y|T]) :-
    X \= Y,
    membro_det(X, T).

main :-
    findall(A-B, append(A, B, [a, b, c]), Divs),
    write('Divisoes de [a,b,c]: '), write(Divs), nl,
    findall(ok, member(2, [2, 2]), Ms),
    findall(ok, membro_det(2, [2, 2]), Mcs),
    write('member vs memberchk em [2,2]: '), write(Ms), write(' / '), write(Mcs), nl,
    inverter_acc([1, 2, 3, 4], Inv),
    write('Invertida: '), write(Inv), nl,
    keysort([2-a, 1-b, 2-c, 1-d], Ord),
    write('keysort estavel: '), write(Ord), nl.
