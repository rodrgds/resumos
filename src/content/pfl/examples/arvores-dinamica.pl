:- use_module(library(lists)).
:- dynamic fib/2.

test_tree(
    node(3,
        node(1, null, null),
        node(7,
            node(5, null, null),
            node(9, null, null)))
).

tree_list(null, []).
tree_list(node(Val, L, R), List) :-
    tree_list(L, Left),
    tree_list(R, Right),
    append(Left, [Val|Right], List).

tree_is_ordered(Tree) :-
    tree_list(Tree, List),
    sort(List, List).

tree_insert(null, V, node(V, null, null)).
tree_insert(node(V, L, R), V, node(V, L, R)).
tree_insert(node(V, L, R), Val, node(V, NL, R)) :-
    Val < V,
    tree_insert(L, Val, NL).
tree_insert(node(V, L, R), Val, node(V, L, NR)) :-
    Val > V,
    tree_insert(R, Val, NR).

tree_height(null, 0).
tree_height(node(_, L, R), H) :-
    tree_height(L, HL),
    tree_height(R, HR),
    H is 1 + max(HL, HR).

tree_is_balanced(null).
tree_is_balanced(node(_, L, R)) :-
    tree_is_balanced(L),
    tree_is_balanced(R),
    tree_height(L, HL),
    tree_height(R, HR),
    abs(HL - HR) =< 1.

fib(0, 0) :- !.
fib(1, 1) :- !.
fib(N, F) :-
    N > 1,
    N2 is N - 2,
    N1 is N - 1,
    fib(N2, F2),
    fib(N1, F1),
    F is F2 + F1,
    asserta((fib(N, F) :- !)).

print_n(N, C) :-
    between(1, N, _),
    write(C),
    fail.
print_n(_, _) :- nl.

main :-
    test_tree(T),
    tree_list(T, L), write(in_order-L), nl,
    tree_height(T, H), write(altura-H), nl,
    (tree_is_ordered(T) -> write(ordenada-sim) ; write(ordenada-nao)), nl,
    (tree_is_balanced(T) -> write(equilibrada-sim) ; write(equilibrada-nao)), nl,
    tree_insert(T, 6, T2),
    (tree_is_balanced(T2) -> write(apos_6-sim) ; write(apos_6-nao)), nl,
    fib(25, F25), write(fib25-F25), nl,
    clause(fib(5, F5), Body), write(cache_fib5-F5-Body), nl,
    print_n(5, '*').
