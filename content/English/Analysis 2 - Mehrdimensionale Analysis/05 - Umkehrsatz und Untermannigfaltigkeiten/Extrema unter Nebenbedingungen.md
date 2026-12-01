---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Extrema unter Nebenbedingungen, Constrained extrema and Lagrange multipliers]
tags: [analysis, english]
language: en
---
# Constrained extrema and Lagrange multipliers

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/lagrange/)

To find extrema of $f(x)$ subject to $g(x)=c$, look for points where changing $x$ along the constraint cannot improve $f$. At a regular constrained extremum, the gradients are parallel:
$$\nabla f(a)=\lambda\nabla g(a).$$
The multiplier $\lambda$ measures how sensitive the optimal value is to a small change in the constraint level.

For several constraints $g_i(x)=c_i$, the condition becomes $\nabla f=\sum_i\lambda_i\nabla g_i$, provided the constraint gradients are independent. One must still solve the constraint equations and compare candidate values; the multiplier equations generate candidates rather than certify a global extremum.

Geometrically, the gradient of $f$ is normal to the constraint at a constrained extremum. This uses the [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Tangentialraum und Normalraum|tangent and normal spaces]] of a [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Untermannigfaltigkeit|submanifold]].
