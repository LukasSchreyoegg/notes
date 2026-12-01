---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Inverse Matrix, inverse matrix]
tags: [linear-algebra, english]
language: en
---
# Inverse matrix

An inverse map undoes the action of a matrix. It exists only when the original map loses no information and reaches every output.

## Definition
A square matrix $A$ is invertible if there is a matrix $A^{-1}$ such that
$$
A^{-1}A=AA^{-1}=I.
$$
Then the system $Ax=b$ has the unique solution $x=A^{-1}b$ for every $b$.

For an $n\times n$ matrix, these conditions are equivalent: $A$ is invertible; its [[English/Lineare Algebra/04 - Determinante/Determinante|determinant]] is nonzero; its [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]] is $n$; its [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] is only zero; and its columns form a [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|basis]].

## Example
For $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$,
$$
A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix},
$$
because multiplying in either order gives the identity.

The full chain of equivalent tests is collected in [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|the invertibility connections]].

**Typical mistake:** reverse the order in a product: $(AB)^{-1}=B^{-1}A^{-1}$, not $A^{-1}B^{-1}$.
