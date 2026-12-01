---
fach: Analysis
semester: 1
kapitel: "09 - Ordinary differential equations"
aliases: [Trennung der Variablen, separation of variables]
tags: [analysis, english]
language: en
---
# Separation of variables


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/ode/)

Separation of variables solves a first-order differential equation when the dependence on the unknown and the independent variable factors.

## Form and method
For
$$
y'=g(x)h(y),
$$
when division by $h(y)$ is valid, write
$$
\frac{dy}{h(y)}=g(x)\,dx
$$
and integrate both sides. Then use the initial condition to determine the integration constant.

## Example
For $y'=xy$ with $y(0)=2$,
$$
\frac{dy}{y}=x\,dx
\quad\Rightarrow\quad
\ln|y|=\frac{x^2}{2}+C.
$$
The initial condition gives $C=\ln2$, so $y=2e^{x^2/2}$.

Check solutions by differentiating and substituting back. Solutions with $h(y)=0$ may have been lost when dividing, so check them separately. For equations of the form $y'+p(x)y=q(x)$, use [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Lineare DGL|the linear ODE method]].

**Typical mistake:** divide by an expression that may vanish and discard equilibrium solutions.
