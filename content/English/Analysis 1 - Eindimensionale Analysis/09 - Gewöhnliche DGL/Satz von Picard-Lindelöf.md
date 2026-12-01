---
fach: Analysis
semester: 1
kapitel: "09 - Ordinary differential equations"
aliases: [Satz von Picard-Lindelöf, Picard–Lindelöf theorem]
tags: [analysis, english]
language: en
---
# Picard–Lindelöf theorem

The Picard–Lindelöf theorem guarantees a unique local solution to an initial-value problem when the equation’s right-hand side is sufficiently regular in the unknown.

## Typical form
For
$$
y'=f(t,y),\qquad y(t_0)=y_0,
$$
if $f$ is continuous near $(t_0,y_0)$ and locally Lipschitz in $y$, then a solution exists and is unique on some interval around $t_0$.

## Why the assumptions?
Continuity allows the integral equation
$$
y(t)=y_0+\int_{t_0}^{t}f(s,y(s))\,ds
$$
to make sense. The Lipschitz condition controls how much two candidate solutions can separate. On a sufficiently short interval, the associated map becomes a contraction, so the [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Banachscher Fixpunktsatz|Banach fixed-point theorem]] applies.

The theorem is local: it guarantees a solution near the initial time, not necessarily for all time. Explicit methods such as [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Trennung der Variablen|separation of variables]] or [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Lineare DGL|linear ODEs]] provide solutions when the equation has special structure.

**Typical mistake:** assume continuity alone guarantees uniqueness. A Lipschitz-type condition controls uniqueness.
