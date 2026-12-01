---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Unterraum, subspace, linear subspace]
tags: [linear-algebra, english]
language: en
---

![[Unterraum_Geraden.svg]]
# Subspace

A subspace is a part of a vector space that remains inside itself when vectors are added or scaled. Because the operations are inherited, a subspace is a vector space in its own right.

## Test
A subset $U\subseteq V$ is a subspace if
$$
0\in U,\qquad u+v\in U\text{ for }u,v\in U,\qquad au\in U\text{ for }a\in K,\ u\in U.
$$
The first condition can replace the weaker requirement $U\ne\varnothing$, since scaling any element by zero gives $0$.

## Examples and closure
The solution set of a homogeneous linear equation, such as $x+2y-z=0$ in $\mathbb R^3$, is a plane through the origin and hence a subspace. The solution set of $x+2y-z=1$ is shifted away from the origin, so it is not one.

The [[English/Lineare Algebra/02 - Vektorräume/Erzeugnis|span]] of any set is a subspace. Intersections of subspaces are subspaces; unions usually are not, because adding vectors from different pieces may leave the union.

**Typical mistake:** checking only that a set is a flat-looking line or plane. It must contain zero and be closed under both operations.
