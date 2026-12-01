---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Kern, kernel, null space]
tags: [linear-algebra, english]
language: en
---
# Kernel


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

The kernel of a linear map contains every input that the map sends to zero. It measures exactly which directions are lost.

## Definition
For $T:V\to W$,
$$
\ker(T)=\{v\in V\mid T(v)=0\}.
$$
It is a [[English/Lineare Algebra/02 - Vektorräume/Unterraum|subspace]] of the input space: sums and scalar multiples of vectors that map to zero still map to zero.

## Example
For $T(x,y)=x+2y$, the equation $T(x,y)=0$ gives $x=-2y$. Thus
$$
\ker(T)=\operatorname{span}\{(-2,1)\}.
$$
That entire line is collapsed to the zero output.

A linear map is injective exactly when its kernel contains only zero. The kernel dimension and image dimension add to the input dimension by the [[English/Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|rank–nullity theorem]].

**Typical mistake:** confuse the kernel with the image. Kernel vectors are inputs erased by the map; image vectors are outputs the map can reach.
