---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Gradient, The gradient]
tags: [analysis, english]
language: en
---

![[Gradient_Niveaulinien.svg]]
# The gradient

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/gradient/)

For a scalar-valued function, the gradient collects all first partial derivatives into a vector:
$$\nabla f=(\partial_1f,\ldots,\partial_nf).$$
It points in the direction of steepest increase, and its length gives the largest rate of increase among unit directions. The directional derivative is $D_vf=\nabla f\cdot v$ when $f$ is differentiable.

For $f(x,y)=x^2+y^2$, $\nabla f=(2x,2y)$, so the gradient points radially outward. Curves or surfaces on which $f$ is constant are perpendicular to the gradient wherever it is nonzero.

The gradient is the coordinate-vector version of the total derivative for scalar-valued maps. It also provides the normal direction to a regular level surface $f(x)=c$ and appears in [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Extrema unter Nebenbedingungen|constrained optimization]].
