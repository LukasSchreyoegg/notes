---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrices and linear systems"
aliases: [Matrixprodukt, matrix multiplication]
tags: [linear-algebra, english]
language: en
---
# Matrix multiplication


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Matrix multiplication is the algebra of composing linear maps. The order matters: doing one transformation and then another is usually different from reversing them.

## Definition
If $A$ has size $m\times n$ and $B$ has size $n\times p$, then $AB$ has size $m\times p$ and
$$
(AB)_{ij}=\sum_{k=1}^{n}A_{ik}B_{kj}.
$$
The inner dimensions must match. Row $i$ of $A$ is paired with column $j$ of $B$.

## Why this rule?
For a vector $x$, the output $Bx$ is formed first, then $A$ acts on that result:
$$
A(Bx)=(AB)x.
$$
So the rightmost matrix acts first. The product keeps track of the order of the physical or geometric operations.

## Example: order matters
Let
$$
A=\begin{pmatrix}1&1\\0&1\end{pmatrix},\qquad
B=\begin{pmatrix}1&0\\1&1\end{pmatrix}.
$$
Then
$$
AB=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad
BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}.
$$
The matrices differ, so in general $AB\ne BA$.

## Useful rules
- $(AB)C=A(BC)$: grouping does not change a sequence of maps.
- $A(B+C)=AB+AC$ and $(A+B)C=AC+BC$.
- $(AB)^T=B^TA^T$: transposing reverses the order.

A matrix product appears when a [[English/Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|matrix representation]] is composed or when [[English/Lineare Algebra/01 - Matrizen und LGS/Lineares Gleichungssystem|linear systems]] are transformed.

**Typical mistake:** multiplying entries in matching positions. Matrix multiplication pairs a row with a column; it is not entrywise multiplication.
