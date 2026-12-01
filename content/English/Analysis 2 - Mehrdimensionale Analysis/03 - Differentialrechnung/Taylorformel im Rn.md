---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Taylorformel im Rn, Taylor's formula in several variables]
tags: [analysis, english]
language: en
---
# Taylor's formula in several variables
Taylor's formula replaces a smooth function near a point by a polynomial built from its derivatives. The polynomial captures the function's local value, slope, curvature, and higher-order behavior.

For $f:\mathbb R^n\to\mathbb R$ and a small increment $h$, the second-order expansion at $a$ is
$$f(a+h)=f(a)+\nabla f(a)\cdot h+\frac12 h^T H_f(a)h+o(\|h\|^2),$$
where $H_f$ is the Hessian matrix of second partial derivatives. In one variable this reduces to the familiar Taylor polynomial. For $f(x,y)=x^2+y^2$ around $(1,1)$, the quadratic expansion is exact because $f$ is already quadratic.

The Hessian is symmetric when the mixed partials are continuous, by [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Satz von Schwarz|Schwarz's theorem]]. Taylor expansion is the main bridge from derivatives to [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Lokale Extrema im Rn|local maximum and minimum tests]].
