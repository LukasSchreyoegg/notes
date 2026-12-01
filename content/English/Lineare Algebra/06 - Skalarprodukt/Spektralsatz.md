---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Spektralsatz, spectral theorem]
tags: [linear-algebra, english]
language: en
---
# Spectral theorem

A real symmetric matrix has real eigenvalues and an orthonormal basis of eigenvectors. In that basis, the matrix is diagonal and its action is a set of independent scalings.

## Statement
If $A=A^T$, then there is an orthogonal matrix $Q$ and a real diagonal matrix $D$ such that
$$
Q^TAQ=D.
$$
The diagonal entries of $D$ are the [[English/Lineare Algebra/05 - Eigenwerte/Eigenwert|eigenvalues]] of $A$.

## Why symmetry matters
For eigenvectors $u,v$ with distinct eigenvalues $\lambda,\mu$,
$$
\lambda\langle u,v\rangle=\langle Au,v\rangle
=\langle u,Av\rangle=\mu\langle u,v\rangle,
$$
so $\langle u,v\rangle=0$. Repeated eigenspaces can be given orthonormal bases as well.

This is stronger than ordinary [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|diagonalizability]]: the basis can be chosen orthonormal. It is the basis of [[English/Lineare Algebra/06 - Skalarprodukt/Hauptachsentransformation|principal-axis transformations]] and tests of [[English/Lineare Algebra/06 - Skalarprodukt/Definitheit|definiteness]].

**Typical mistake:** apply the real symmetric theorem to a non-symmetric matrix. Symmetry is essential.
