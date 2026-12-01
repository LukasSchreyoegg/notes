---
fach: Analysis
semester: 1
kapitel: "07 - Integration"
aliases: [Hauptsatz der Differential- und Integralrechnung, fundamental theorem of calculus]
tags: [analysis, english]
language: en
---
# Fundamental theorem of calculus

The fundamental theorem explains why differentiation and integration undo one another: integrating a rate of change recovers the total change.

## Two parts
If $f$ is continuous and
$$
F(x)=\int_a^x f(t)\,dt,
$$
then $F'(x)=f(x)$. The accumulated area changes at the rate given by the current height.

Conversely, if $F'=f$, then
$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$
A complicated limit of sums can therefore be evaluated using an antiderivative.

## Example
Since $(x^3/3)'=x^2$,
$$
\int_0^2x^2\,dx=\frac{2^3}{3}-0=\frac83.
$$

The theorem joins the [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Riemann-Integral|Riemann integral]] to [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Differenzierbarkeit|differentiation]]. It is the core bridge in the [[English/Analysis 1 - Eindimensionale Analysis/Zusammenhang Stetig, differenzierbar, integrierbar|continuity–differentiability–integrability connection]].

**Typical mistake:** forget the limits in $F(b)-F(a)$ or confuse a signed integral with geometric area.
