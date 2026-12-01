---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Satz von Schwarz, Schwarz's theorem]
tags: [analysis, english]
language: en
---
# Schwarz's theorem
Schwarz's theorem explains when the order of mixed partial differentiation can be exchanged. If the second partial derivatives are continuous near a point, then
$$\frac{\partial^2 f}{\partial x_i\partial x_j}=\frac{\partial^2 f}{\partial x_j\partial x_i}.$$

For instance, for $f(x,y)=x^2y+\sin(xy)$, differentiating once in $x$ and then in $y$ gives the same result as reversing the order, wherever the derivatives are continuous.

The continuity condition matters: existence of both mixed derivatives at just one point is not enough in general. The theorem makes the Hessian matrix symmetric and supports the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Taylorformel im Rn|second-order Taylor formula]] and tests for [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Lokale Extrema im Rn|local extrema]].
