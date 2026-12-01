---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Linear maps"
aliases: [Bild, image, range]
tags: [linear-algebra, english]
language: en
---
# Image


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

The image is the set of outputs a map can actually produce. It tells how much of the target space is reached.

## Definition
For $T:V\to W$,
$$
\operatorname{im}(T)=\{T(v)\mid v\in V\}\subseteq W.
$$
For a matrix $A$, the image is the span of its columns. Its dimension is the rank of $A$.

## Example
Let $T(x,y)=(x+y,0)$. Every output lies on the horizontal axis, and every point on that axis occurs. Hence
$$
\operatorname{im}(T)=\operatorname{span}\{(1,0)\}.
$$
The map is not onto $\mathbb R^2$, even though it has infinitely many outputs.

A map is surjective exactly when its image equals the whole target space. Together with the [[English/Lineare Algebra/03 - Lineare Abbildungen/Kern|kernel]], the [[English/Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|dimension theorem]] describes what is lost and what remains reachable.

**Typical mistake:** saying a map is surjective because it produces infinitely many values. Surjectivity means every target vector is reached.
