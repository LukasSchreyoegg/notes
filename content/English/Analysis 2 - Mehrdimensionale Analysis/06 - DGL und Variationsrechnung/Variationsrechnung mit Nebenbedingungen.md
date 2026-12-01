---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [Variationsrechnung mit Nebenbedingungen, Variational calculus with constraints]
tags: [analysis, english]
language: en
---
# Variational calculus with constraints
In a constrained variational problem, we optimize a functional while requiring the unknown curve to obey an additional condition. Constraints may be integral, pointwise, or involve derivatives.

For an integral constraint $K[y]=\int_a^b G(x,y,y')dx=C$, introduce a multiplier $\lambda$ and form the augmented functional $J[y]+\lambda K[y]$. The stationary curve then satisfies the Euler–Lagrange equation for the augmented Lagrangian $L+\lambda G$, together with the original constraint.

This mirrors Lagrange multipliers in ordinary multivariable calculus: a scalar condition becomes a multiplier term, while the unknown is now a whole function. The unconstrained starting point is the [[English/Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Euler-Lagrange-Gleichung|Euler–Lagrange equation]].
