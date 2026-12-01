---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Basiswechsel, change of basis, coordinate transformation]
tags: [linear-algebra, english]
language: en
---
# Change of basis

A change of basis changes how a vector is encoded, not the vector itself. Coordinates depend on the chosen basis; the geometric object does not.

## Coordinate conversion
Let $B=(b_1,\ldots,b_n)$ and $C=(c_1,\ldots,c_n)$ be bases. Form the matrix $P$ whose columns are the vectors of $C$ written in basis $B$. Then
$$
[v]_B=P[v]_C,\qquad [v]_C=P^{-1}[v]_B.
$$

If $A_B$ represents a linear map from a basis to itself and $P$ has the new basis vectors as columns in the old coordinates, then
$$
A_C=P^{-1}A_BP.
$$
This is a similarity transformation: eigenvalues and determinant stay unchanged.

## Why change basis?
Choose coordinates that reveal the map’s structure. An eigenvector basis makes a diagonalizable matrix diagonal; an orthonormal basis is useful when geometry and lengths matter.

The columns of a [[English/Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|matrix representation]] depend on the chosen bases. [[English/Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|Diagonalization]] is a particularly useful basis change.

**Typical mistake:** using $P^{-1}A_BP$ when the columns of $P$ were defined in the opposite direction. First write the coordinate conversion, then derive the matrix formula.
