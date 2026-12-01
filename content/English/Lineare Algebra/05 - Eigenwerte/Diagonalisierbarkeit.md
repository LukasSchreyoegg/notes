---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenvalues"
aliases: [Diagonalisierbarkeit, diagonalizable matrix, diagonalization]
tags: [linear-algebra, english]
language: en
---
# Diagonalizability

A matrix is diagonalizable when some basis makes its action independent along each coordinate direction. That basis consists of eigenvectors.

## Criterion
An $n\times n$ matrix $A$ is diagonalizable if it has $n$ linearly independent eigenvectors. Putting them into the columns of $P$ gives
$$
P^{-1}AP=D,
$$
where $D$ is diagonal and contains the corresponding eigenvalues.

If the matrix has $n$ distinct eigenvalues, it is diagonalizable. Repeated eigenvalues require checking whether their eigenspaces provide enough independent vectors.

## Example
A real symmetric matrix is always diagonalizable by an orthogonal matrix; the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] guarantees this. A shear matrix with only one eigen-direction in $\mathbb R^2$ cannot be diagonalized.

Diagonalization simplifies powers and time evolution, including the [[English/Lineare Algebra/05 - Eigenwerte/Matrixexponential|matrix exponential]]. If there are too few eigenvectors, use [[English/Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordan form]] instead.

**Typical mistake:** count distinct eigenvalues and stop. A repeated eigenvalue may have too small an eigenspace.
