---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Jacobi-Matrix und Kettenregel, The Jacobian matrix and chain rule]
tags: [analysis, english]
language: en
---
# The Jacobian matrix and chain rule
For a map $f:\mathbb R^n\to\mathbb R^m$, the Jacobian records every first-order coordinate change. At a point $a$,
$$Df(a)=J_f(a)=\left(\frac{\partial f_i}{\partial x_j}(a)\right)_{i,j}.$$
It is an $m\times n$ matrix and represents the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Totale Ableitung|total derivative]] in standard coordinates.

The chain rule says that the derivative of a composition is the composition of the linear approximations:
$$D(g\circ f)(a)=Dg(f(a))\,Df(a).$$
For example, if a particle follows $r(t)$ and a measured quantity is $g(r)$, then its time rate of change is $Dg(r(t))r'(t)$.

This matrix viewpoint handles maps between different dimensions, coordinate changes, and local invertibility. When $m=n$ and the Jacobian is invertible, the [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über die Umkehrfunktion|inverse function theorem]] applies locally.
