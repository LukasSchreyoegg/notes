---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Kurve und Bogenlänge, Curves and arc length]
tags: [analysis, english]
language: en
---
# Curves and arc length

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/curves/)

A parametrized curve is a map $\gamma:[a,b]\to\mathbb R^n$. The parameter describes how a point moves along the path; different parametrizations can trace the same geometric curve at different speeds.

For a continuously differentiable curve, its speed is $\|\gamma'(t)\|$ and its length is
$$L(\gamma)=\int_a^b\|\gamma'(t)\|\,dt.$$
For a circle of radius $R$ traversed once, this integral gives $2\pi R$. Reversing the direction changes the parametrization but not the length.

Arc length is independent of the chosen regular parametrization. It is also the weight used in a scalar [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Kurvenintegral|line integral]], while a vector field's work integral additionally records direction.
