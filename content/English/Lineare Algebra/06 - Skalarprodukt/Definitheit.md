---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Inner products"
aliases: [Definitheit, definiteness, positive definite matrix]
tags: [linear-algebra, english]
language: en
---
# Definiteness of a quadratic form

Definiteness describes the sign of $x^TAx$ for every nonzero vector. It tells whether a surface is bowl-shaped in all directions or bends upward in some directions and downward in others.

## For symmetric matrices
A real symmetric matrix $A$ is:
- positive definite if $x^TAx>0$ for every $x\ne0$;
- positive semidefinite if $x^TAx\ge0$;
- negative definite if $x^TAx<0$;
- indefinite if the form takes both positive and negative values.

By the [[English/Lineare Algebra/06 - Skalarprodukt/Spektralsatz|spectral theorem]], positive definiteness is equivalent to all eigenvalues being positive. In two dimensions, for $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$, it is equivalent to $a>0$ and $\det A>0$.

For a general real matrix, $x^TAx$ depends only on its symmetric part $(A+A^T)/2$. Principal axes make the sign pattern visible; see [[English/Lineare Algebra/06 - Skalarprodukt/Hauptachsentransformation|principal-axis transformation]].

**Typical mistake:** require every entry of $A$ to be positive. Definiteness is about the value of the whole quadratic form, not the signs of individual entries.
