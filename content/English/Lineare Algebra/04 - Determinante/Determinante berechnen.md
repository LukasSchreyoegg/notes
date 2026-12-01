---
fach: Lineare Algebra
semester: 1
kapitel: "04 - Determinants"
aliases: [Determinante berechnen, determinant calculation]
tags: [linear-algebra, english]
language: en
---

![[Sarrus.svg]]
# Computing determinants

Choose a determinant method that uses the structure of the matrix. Row reduction is best for larger matrices; small matrices allow direct formulas.

## Which method when?
- **Row reduction:** efficient for larger matrices. Track row swaps and row scalings.
- **Cofactor expansion:** useful when a row or column has many zeros.
- **Direct formula:** convenient for $2\times2$ matrices; Sarrus’ rule is only for $3\times3$.

## Methods
For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$,
$$
\det A=ad-bc.
$$
For an $n\times n$ matrix, cofactor expansion along row $i$ is
$$
\det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\det A_{ij},
$$
where $A_{ij}$ is formed by deleting row $i$ and column $j$.

Under row reduction, swapping rows flips the sign, scaling a row scales the determinant, and adding a multiple of another row leaves it unchanged. For triangular matrices, multiply the diagonal entries.

For $3\times3$, Sarrus’ rule is a mnemonic for the six terms of the determinant formula; it does not extend to larger sizes. The underlying signs come from [[English/Lineare Algebra/02 - Vektorräume/Permutation|permutations]] and their [[English/Lineare Algebra/02 - Vektorräume/Signum|signs]].

**Typical mistake:** forgetting that row operations change the determinant by different amounts.
