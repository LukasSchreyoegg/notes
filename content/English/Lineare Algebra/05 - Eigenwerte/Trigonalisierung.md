---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenvalues"
aliases: [Trigonalisierung, triangularization]
tags: [linear-algebra, english]
language: en
---
# Triangularization

Triangularization finds a basis in which a matrix has zeros on one side of the diagonal. It is less restrictive than diagonalization and remains possible even when there are not enough eigenvectors.

## What changes?
A matrix $A$ is triangularizable over $K$ when some invertible $P$ gives
$$
P^{-1}AP=T
$$
with $T$ upper triangular. The diagonal entries are eigenvalues. Such a form exists over $K$ exactly when the characteristic polynomial splits into linear factors over $K$; over $\mathbb C$, every polynomial splits.

## Why useful?
The determinant and characteristic polynomial of a triangular matrix are easy to read from the diagonal. Triangularization also exposes the structure later refined by [[English/Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordan form]].

Having a triangular form does not mean there is a basis of eigenvectors. That stronger property is [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|diagonalizability]].

**Typical mistake:** assume a real matrix always triangularizes over $\mathbb R$. It may have nonreal eigenvalues, so its characteristic polynomial may not split there.
