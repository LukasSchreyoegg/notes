---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Totale Ableitung, The total derivative]
tags: [analysis, english]
language: en
---

![[Totale_Ableitung.svg]]
# The total derivative
The total derivative is the single linear map that best approximates a function near a point, uniformly over every direction. For $f:U\subseteq\mathbb R^n\to\mathbb R^m$, differentiability at $a$ means
$$f(a+h)=f(a)+Df(a)h+o(\|h\|)\quad(h\to0).$$
The error divided by the step length must tend to zero regardless of how the small vector $h$ approaches the origin.

In coordinates, $Df(a)$ is the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobian matrix]]. For a scalar-valued function, this linear map is represented by the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Gradient|gradient]] through $Df(a)h=\nabla f(a)\cdot h$.

Existence of all partial derivatives or all directional derivatives alone does not ensure total differentiability. Total differentiability is what makes the chain rule reliable and supports local linear modeling.
