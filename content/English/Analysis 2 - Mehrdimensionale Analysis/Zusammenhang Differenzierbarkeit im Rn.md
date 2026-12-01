---
fach: Analysis
semester: 2
aliases: [Differentiability in Rn, multivariable differentiability]
tags: [analysis, connection, english]
language: en
---
# How differentiability in $\mathbb R^n$ holds together
The central idea is to replace a complicated function near a point by one linear map. That map gives a consistent first-order model in every direction, not a separate slope for each coordinate.

## From coordinate probes to one map
[[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Partielle Ableitung|Partial derivatives]] vary one coordinate at a time; [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Richtungsableitung|directional derivatives]] inspect chosen directions. Both are useful measurements, but neither alone guarantees a common approximation. Total differentiability requires
$$f(a+h)=f(a)+Df(a)h+o(\|h\|).$$

## Coordinates make the map computable
The [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobian]] stores the partial derivatives of a vector-valued map. For a scalar function, the same linear map is encoded by the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Gradient|gradient]]. The chain rule works because linear approximations compose.

## Second order reveals shape
When second derivatives behave continuously, Schwarz's theorem makes the Hessian symmetric. The [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Taylorformel im Rn|Taylor formula]] then turns curvature into a quadratic form, which classifies many [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Lokale Extrema im Rn|local extrema]].

## Geometry follows from invertibility and rank
If the Jacobian is invertible, a map is locally reversible. If a constraint derivative has full rank, its solutions form a smooth surface; the kernel gives tangent directions and gradients give normal directions. The same geometry explains [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Extrema unter Nebenbedingungen|Lagrange multipliers]].

**In one sentence:** multivariable calculus is coherent because derivatives are linear maps, and their matrices, gradients, and Hessians are coordinate descriptions of that shared idea.
