---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Darstellungsmatrix, matrix representation]
tags: [linear-algebra, english]
language: en
---
# Matrix representation of a linear map


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

A matrix is a coordinate description of a linear map. To build it, record what the map does to each basis vector.

## Construction
Let $B=(b_1,\ldots,b_n)$ be a basis of the input and $C=(c_1,\ldots,c_m)$ a basis of the output. The $j$th column of the representation matrix is the coordinate vector of $T(b_j)$ in basis $C$:
$$
[T]_{C\leftarrow B}
=\bigl([T(b_1)]_C\ \cdots\ [T(b_n)]_C\bigr).
$$
Then $[T(v)]_C=[T]_{C\leftarrow B}[v]_B$.

## Example
If $T(x,y)=(x+2y,3x-y)$ in the standard basis, then
$$
[T]=\begin{pmatrix}1&2\\3&-1\end{pmatrix},
$$
because its columns are $T(1,0)$ and $T(0,1)$.

For two composed maps, the representation matrices multiply in the same order as the maps. A [[English/Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|basis change]] changes the matrix entries while the underlying map stays the same.

**Typical mistake:** placing the images of basis vectors in rows. They are the columns.
