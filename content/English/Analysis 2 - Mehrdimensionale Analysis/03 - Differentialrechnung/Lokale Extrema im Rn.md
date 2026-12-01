---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Lokale Extrema im Rn, Local extrema in $\mathbb R^n$]
tags: [analysis, english]
language: en
---
# Local extrema in $\mathbb R^n$

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/critical-points/)

A local extremum is a point whose function value is larger or smaller than the values at all sufficiently nearby points. Derivatives turn this geometric question into algebraic conditions.

If $f$ is differentiable and has an interior local extremum at $a$, then $\nabla f(a)=0$. Such points are critical points, but they can be maxima, minima, or saddles. For a twice differentiable function, the Hessian helps classify them: positive definite indicates a strict local minimum; negative definite indicates a strict local maximum; an indefinite Hessian indicates a saddle. A semidefinite Hessian may not decide the result.

Example: $f(x,y)=x^2+y^2$ has a strict minimum at $(0,0)$, while $g(x,y)=x^2-y^2$ has a saddle there. These conclusions follow from the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Taylorformel im Rn|second-order Taylor expansion]]. With constraints, use [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Extrema unter Nebenbedingungen|Lagrange multipliers]].
