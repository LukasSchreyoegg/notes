---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [Euler-Lagrange-Gleichung, The Euler–Lagrange equation]
tags: [analysis, english]
language: en
---
# The Euler–Lagrange equation
The Euler–Lagrange equation identifies curves that make a functional stationary. For
$$J[y]=\int_a^b L(x,y(x),y'(x))\,dx,$$
with fixed endpoint values, a smooth stationary curve satisfies
$$\frac{\partial L}{\partial y}-\frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right)=0.$$

The unknown is an entire function, not a single number. A small variation $y+\varepsilon\eta$ changes the functional; integration by parts moves the derivative from the variation and yields the equation above. For $L=\tfrac12(y')^2$, it gives $y''=0$, so stationary paths are straight lines.

The equation is the calculus counterpart of setting a derivative to zero in finite-dimensional optimization. More involved problems add constraints or extra coordinates; see [[English/Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Variationsrechnung mit Nebenbedingungen|constrained variational calculus]].
