---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Lineare Abbildung, linear map, linear transformation]
tags: [linear-algebra, english]
language: en
---
# Linear map


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

A linear map preserves the two operations that define a vector space: addition and scaling. It therefore carries linear combinations through unchanged.

## Definition
For vector spaces $V,W$ over the same field $K$, a map $T:V\to W$ is linear if
$$
T(u+v)=T(u)+T(v),\qquad T(av)=aT(v).
$$
Together these imply $T(0)=0$ and
$$
T\left(\sum_i a_iv_i\right)=\sum_i a_iT(v_i).
$$

## Examples
A matrix map $x\mapsto Ax$ is linear. So is differentiation on a suitable vector space of differentiable functions: $D(f+g)=Df+Dg$ and $D(af)=aDf$. A translation $T(x)=x+b$ with $b\ne0$ is not linear because it moves zero.

The [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]] records what the map erases, and the [[English/Lineare Algebra/03 - Lineare Abbildungen/Bild|image]] records what it can produce. Once bases are chosen, the map is written as a [[English/Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|matrix representation]].

**Typical mistake:** checking only additivity or only scaling. Both conditions are required.
