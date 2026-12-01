---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenvalues"
aliases: [Eigenwert, eigenvalue, eigenvector]
tags: [linear-algebra, english]
language: en
---
# Eigenvalues and eigenvectors

An eigenvector is a nonzero direction that a linear map does not turn. The corresponding eigenvalue tells how that direction is scaled.

## Definition
For a square matrix $A$, a nonzero vector $v$ is an eigenvector with eigenvalue $\lambda$ if
$$
Av=\lambda v,
$$
or equivalently $(A-\lambda I)v=0$. Thus $\lambda$ is an eigenvalue exactly when $A-\lambda I$ has a nontrivial [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]].

## Finding eigenvalues
A nonzero solution exists exactly when
$$
\det(A-\lambda I)=0.
$$
This equation is the [[English/Lineare Algebra/05 - Eigenwerte/Charakteristisches Polynom|characteristic equation]]. After finding $\lambda$, solve $(A-\lambda I)v=0$ to obtain its eigenspace.

**Example:** For $A=\begin{pmatrix}2&0\\0&3\end{pmatrix}$, the coordinate axes are eigenvectors with eigenvalues $2$ and $3$.

Eigenvectors form a useful basis when enough independent ones exist; see [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|diagonalizability]]. A symmetric matrix has especially well-behaved eigenvectors by the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]].

**Typical mistake:** treating $v=0$ as an eigenvector. The zero vector solves the equation for every $\lambda$, so it cannot identify an eigen-direction.
