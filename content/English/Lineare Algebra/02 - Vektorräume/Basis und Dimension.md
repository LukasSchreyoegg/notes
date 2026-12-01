---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Basis und Dimension, basis and dimension]
tags: [linear-algebra, english]
language: en
---
# Basis and dimension

A basis is a set of directions that is both sufficient and nonredundant: it spans the whole space and is linearly independent. Its size measures the number of independent degrees of freedom.

## Coordinates
If $B=(b_1,\ldots,b_n)$ is a basis, every vector $v$ has one and only one representation
$$
v=a_1b_1+\cdots+a_nb_n.
$$
The coefficients form the coordinate vector of $v$ in that basis. Spanning guarantees existence; independence guarantees uniqueness.

## Dimension
In a finite-dimensional vector space, every basis has the same number of vectors. That number is $\dim V$. Thus $K^n$ has dimension $n$, and any $n+1$ vectors in it are dependent.

A basis is a minimal [[English/Lineare Algebra/02 - Vektorräume/Erzeugnis|spanning set]] and a maximal [[English/Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|independent set]]. Changing the basis changes coordinates, not the underlying vectors; see [[English/Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|change of basis]].

**Typical mistake:** counting components in an arbitrary description instead of independent basis directions.
