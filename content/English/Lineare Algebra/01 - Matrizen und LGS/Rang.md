---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrices and linear systems"
aliases: [Rang, rank of a matrix]
tags: [linear-algebra, english]
language: en
---
# Rank

The rank of a matrix counts how many independent directions its map can produce. It is also the number of pivots left after Gaussian elimination.

## Equivalent viewpoints
For a matrix $A$, its rank is:
- the dimension of the span of its columns;
- the dimension of the span of its rows;
- the dimension of the [[English/Lineare Algebra/03 - Lineare Abbildungen/Bild|image]] of the associated map.

These descriptions agree even though they look at different parts of the matrix.

## Example
For
$$
A=\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix},
$$
the second row is twice the first, so there is only one independent row. Hence $\operatorname{rank}(A)=1$. The map has a one-dimensional image inside $\mathbb R^2$.

## Why rank is useful
Rank tells how many independent equations a system really contains. For $A:\mathbb R^n\to\mathbb R^m$, rank–nullity gives
$$
\dim\ker(A)+\operatorname{rank}(A)=n.
$$
So every input direction is either collapsed into the [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] or contributes to the image. A square matrix has full rank exactly when it is invertible; see [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|the invertibility connections]].

**Typical mistake:** counting nonzero entries instead of independent rows or columns.
