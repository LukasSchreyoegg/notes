---
fach: Lineare Algebra
semester: 1
kapitel: "Connections"
aliases: [Zusammenhang Invertierbarkeit, invertibility equivalences]
tags: [linear-algebra, connections, english]
language: en
---

![[Invertierbarkeit_Netz.svg]]
# What does $\det A\ne0$ tell us?

For a square matrix, nonzero determinant is one of several equivalent ways to say that the map can be reversed without losing a direction.

## Equivalent statements
For $A\in K^{n\times n}$, the following are equivalent:
- $A$ is invertible.
- $\det A\ne0$.
- $\operatorname{rank}(A)=n$.
- $\ker(A)=\{0\}$.
- The columns of $A$ are linearly independent and form a basis of $K^n$.
- The image is all of $K^n$.
- For every $b\in K^n$, $Ax=b$ has exactly one solution.
- Zero is not an [[English/Lineare Algebra/05 - Eigenwerte/Eigenwert|eigenvalue]] of $A$.

## Why are they the same?
If the kernel contains a nonzero vector, two different inputs can produce the same output, so the map cannot be inverted. Rank–nullity then says a trivial kernel gives full rank when the matrix is square. Full rank means the columns form a basis, so every target is reached exactly once; this makes the determinant nonzero.

The [[English/Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|rank–nullity theorem]] links kernel and image dimensions. The [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]] and [[English/Lineare Algebra/04 - Determinante/Determinante|determinant]] are different calculations that detect the same loss of dimension.

## Example
The matrix $A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ has equal columns, so its rank is $1$, its determinant is $0$, and its kernel contains $(1,-1)^T$. The system $Ax=b$ cannot have a unique solution for every $b$.

**When to use it:** choose whichever equivalent test is easiest: Gaussian elimination for rank, a determinant for a quick singularity check, or the kernel when the lost directions matter.
