---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Orthogonale Matrix, orthogonal matrix]
tags: [linear-algebra, english]
language: en
---
# Orthogonal matrix

An orthogonal matrix changes coordinates without changing lengths or angles. Geometrically it represents a rotation, reflection, or a combination of them.

## Characterization
A real square matrix $Q$ is orthogonal if its columns form an orthonormal basis:
$$
Q^TQ=I.
$$
Therefore $Q^{-1}=Q^T$ and
$$
\|Qx\|^2=(Qx)^T(Qx)=x^TQ^TQx=\|x\|^2.
$$
Its determinant is $+1$ for an orientation-preserving rotation and $-1$ when orientation is reversed.

## Why useful?
Orthogonal changes of basis are numerically stable and preserve the geometry defined by the standard [[English/Lineare Algebra/06 - Skalarprodukt/Skalarprodukt|inner product]]. The [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] says every real symmetric matrix can be diagonalized this way.

**Typical mistake:** check only that the columns have length one. They must also be mutually perpendicular.
