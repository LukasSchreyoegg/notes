---
fach: Analysis
semester: 1
kapitel: "09 - Ordinary differential equations"
aliases: [Lineare DGL, linear differential equation]
tags: [analysis, english]
language: en
---
# First-order linear differential equations


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/ode/)

A first-order linear ODE combines the unknown function and its derivative linearly. An integrating factor turns the left side into one product derivative.

## Standard form
Write
$$
y'+p(x)y=q(x).
$$
Define the integrating factor
$$
\mu(x)=e^{\int p(x)\,dx}.
$$
Multiplying the equation by $\mu$ gives
$$
(\mu y)'=\mu q.
$$
Integrate, then divide by $\mu$ and use the initial condition.

## Example
For $y'+y=1$, choose $\mu=e^x$. Then $(e^xy)'=e^x$, so $e^xy=e^x+C$ and $y=1+Ce^{-x}$.

The homogeneous equation gives the transient part; the forcing produces a particular response. Exponentials appear because of their derivative property, linking the method to the [[English/Analysis 1 - Eindimensionale Analysis/04 - Exponentialfunktion/Exponentialfunktion|exponential function]].

Existence and uniqueness for more general equations are handled by [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Satz von Picard-Lindelöf|Picard–Lindelöf]].

**Typical mistake:** forget the integration constant or apply the factor before writing the equation in standard form.
