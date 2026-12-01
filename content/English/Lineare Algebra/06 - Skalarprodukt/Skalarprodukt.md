---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Skalarprodukt, inner product]
tags: [linear-algebra, english]
language: en
---
# Inner product

An inner product turns a vector space into a geometric space: it gives a way to measure lengths, angles, and perpendicularity.

## Definition
Over $\mathbb R$, an inner product $\langle v,w\rangle$ is bilinear, symmetric, and positive definite:
$$
\langle v,w\rangle=\langle w,v\rangle,\qquad
\langle v,v\rangle>0\quad(v\ne0).
$$
Over $\mathbb C$, it is conjugate-linear in the first argument and linear in the second, with $\langle v,w\rangle=\overline{\langle w,v\rangle}$ and $\langle v,v\rangle>0$ for $v\ne0$.

## Geometry from algebra
The norm is $\|v\|=\sqrt{\langle v,v\rangle}$. Two vectors are orthogonal when their inner product is zero. Cauchy–Schwarz,
$$
|\langle v,w\rangle|\leq\|v\|\,\|w\|,
$$
guarantees that the angle formula is well-defined and leads to the triangle inequality.

The [[English/Lineare Algebra/06 - Skalarprodukt/Gram-Schmidt-Verfahren|Gram–Schmidt process]] builds orthonormal bases. The [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]] uses this geometry to diagonalize symmetric maps with orthogonal eigenvectors.

**Typical mistake:** use the real formula $v^Tw$ unchanged over $\mathbb C$. Complex inner products require conjugation in one argument.
