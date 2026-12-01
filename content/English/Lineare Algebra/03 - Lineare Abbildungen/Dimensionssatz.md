---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Dimensionssatz, rank-nullity theorem]
tags: [linear-algebra, english]
language: en
---
# Rank–nullity theorem

A linear map divides input directions into two groups: directions sent to zero and directions that contribute to the output. The theorem says their dimensions add up to the whole input dimension.

## Statement
For a linear map $T:V\to W$ with finite-dimensional $V$,
$$
\dim V=\dim\ker(T)+\dim\operatorname{im}(T).
$$
For an $m\times n$ matrix $A$, this becomes
$$
n=\dim\ker(A)+\operatorname{rank}(A).
$$

## Example
If $A$ maps $\mathbb R^3$ into $\mathbb R^2$ and has rank $2$, then its kernel has dimension $3-2=1$. One independent input direction is lost; two independent output directions remain reachable.

This is why the [[English/Lineare Algebra/01 - Matrizen und LGS/Rang|rank]] connects solving systems to the [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] and [[English/Lineare Algebra/03 - Lineare Abbildungen/Bild|image]]. For square maps, full rank implies invertibility; see [[English/Lineare Algebra/Zusammenhang Invertierbarkeit|the invertibility connections]].

**Typical mistake:** using $\dim W$ instead of $\dim V$ on the left. The theorem counts input directions.
