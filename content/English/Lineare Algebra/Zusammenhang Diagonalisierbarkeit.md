---
fach: Lineare Algebra
semester: 1
kapitel: "Connections"
aliases: [Zusammenhang Diagonalisierbarkeit, diagonalization criteria]
tags: [linear-algebra, connections, english]
language: en
---
# When is a matrix diagonalizable?

A matrix is diagonalizable when its eigenvectors provide enough independent directions to form a basis. In that basis, each coordinate evolves independently.

## The criterion
An $n\times n$ matrix is diagonalizable over $K$ exactly when its characteristic polynomial splits over $K$ and, for every eigenvalue, geometric multiplicity equals algebraic multiplicity:
$$
\dim\ker(A-\lambda I)=m_a(\lambda).
$$
A simpler sufficient condition is $n$ distinct eigenvalues, because eigenvectors belonging to distinct eigenvalues are independent.

## Why the basis matters
If $P$ has an eigenbasis as its columns, then
$$
P^{-1}AP=D.
$$
This is a [[English/Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|change of basis]]: the map itself is unchanged, but its coordinate matrix becomes diagonal.

A repeated root of the [[English/Lineare Algebra/05 - Eigenwerte/Charakteristisches Polynom|characteristic polynomial]] does not guarantee enough eigenvectors. For instance, a two-dimensional shear has one eigen-direction and cannot be diagonalized. Its [[English/Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordan form]] shows the missing direction.

## Useful special case
Every real symmetric matrix is orthogonally diagonalizable by the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]].

**Typical mistake:** compare eigenvalue count alone. What matters is the total dimension of the eigenspaces.
