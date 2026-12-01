---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Konvexität, convexity]
tags: [analysis, english]
language: en
---
# Convexity

A convex function bends upward: its graph lies below every chord between two of its points. Convexity links slope, curvature, and optimization.

## Characterizations
On an interval, $f$ is convex if for $x,y$ and $0\le t\le1$,
$$
f(tx+(1-t)y)\le tf(x)+(1-t)f(y).
$$
If $f$ is twice differentiable, $f''(x)\ge0$ is a sufficient and, on an interval, equivalent condition. If $f'$ exists, convexity means the derivative is nondecreasing.

For a convex differentiable function, every tangent line lies below the graph. A strict convexity condition gives at most one minimizer.

## Examples
$x^2$ is convex because its second derivative is $2>0$. The function $-x^2$ is concave. A linear function is both convex and concave.

This helps classify [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Lokale Extrema|local extrema]] and supports optimization in higher dimensions.

**Typical mistake:** confuse convexity with the graph merely looking curved upward at a few sample points.
