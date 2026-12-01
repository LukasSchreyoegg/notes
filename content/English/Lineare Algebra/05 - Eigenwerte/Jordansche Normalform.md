---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenvalues"
aliases: [Jordansche Normalform, Jordan normal form, Jordan canonical form]
tags: [linear-algebra, english]
language: en
---
# Jordan normal form

Jordan form shows exactly how a matrix falls short of being diagonalizable. It groups eigenvalues on the diagonal and places a $1$ beside a missing eigenvector direction.

## A Jordan block
A block of size $k$ for eigenvalue $\lambda$ is
$$
J_k(\lambda)=
\begin{pmatrix}
\lambda&1&&0\\
&\lambda&\ddots&\\
&&\ddots&1\\
0&&&\lambda
\end{pmatrix}.
$$
Over a field where the characteristic polynomial splits, every square matrix is similar to a block-diagonal matrix made of such blocks.

## Meaning of the blocks
The number of blocks for $\lambda$ is the dimension of its eigenspace. Their sizes add to the algebraic multiplicity. Generalized eigenvectors fill the missing directions that ordinary eigenvectors do not span.

For a real symmetric matrix, Jordan blocks are unnecessary: the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] gives an orthogonal eigenbasis. The [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|diagonalizable]] case is exactly when every Jordan block has size one.

**Typical mistake:** interpret a Jordan block as just a diagonal matrix with repeated eigenvalues. The off-diagonal ones encode the failure to have enough eigenvectors.
