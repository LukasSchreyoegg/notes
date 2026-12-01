---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenvalues"
aliases: [Charakteristisches Polynom, characteristic polynomial]
tags: [linear-algebra, english]
language: en
---
# Characteristic polynomial

The characteristic polynomial packages all eigenvalues of a square matrix into one polynomial. Its roots are exactly the values for which the matrix loses an eigen-direction.

## Definition
For $A\in K^{n\times n}$, one common convention is
$$
\chi_A(\lambda)=\det(\lambda I-A).
$$
Then $\chi_A(\lambda)=0$ exactly when $\lambda$ is an [[English/Lineare Algebra/05 - Eigenwerte/Eigenwert|eigenvalue]]. Some courses use $\det(A-\lambda I)$; this differs only by an overall factor $(-1)^n$ and has the same roots.

The leading coefficient is $1$. Over a field where it splits, the polynomial factors as
$$
\chi_A(\lambda)=\prod_{i=1}^{n}(\lambda-\lambda_i),
$$
counting algebraic multiplicity. The trace is the sum and the determinant is the product of the eigenvalues, with multiplicity.

## Why it matters
The polynomial finds eigenvalues without guessing eigenvectors. Once the roots are known, each eigenspace comes from solving $(A-\lambda I)v=0$.

Whether the matrix can be [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|diagonalized]] depends on how many independent eigenvectors accompany those roots.

**Typical mistake:** confuse a repeated root with several independent eigenvectors. Algebraic multiplicity and eigenspace dimension need not agree.
