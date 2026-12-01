---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Mittelwertsatz, mean value theorem]
tags: [analysis, english]
language: en
---

![[Mittelwertsatz.svg]]
# Mean value theorem


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

The mean value theorem says that somewhere between two endpoints, a differentiable function has an instantaneous slope equal to its average slope across the interval.

## Statement
If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there is a $c\in(a,b)$ such that
$$
f'(c)=\frac{f(b)-f(a)}{b-a}.
$$

## Proof idea
Subtract the straight line joining $(a,f(a))$ and $(b,f(b))$. The new function has equal endpoint values, so Rolle’s theorem gives an interior point with derivative zero. Restoring the line gives the average-slope formula.

## Example
For $f(x)=x^2$ on $[1,3]$, the average slope is $(9-1)/(3-1)=4$. Since $f'(x)=2x$, the theorem’s point is $c=2$.

## Why the assumptions matter
- Continuity on the closed interval prevents a jump at an endpoint.
- Differentiability in the interior rules out corners. For $f(x)=|x|$ on $[-1,1]$, the endpoint secant slope is $0$, but the derivative is never $0$ in the interior and is undefined at $0$.

The theorem bounds changes using derivatives and underlies uniqueness and error estimates. It also supports [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Regel von L'Hospital|l’Hôpital’s rule]].

**Typical mistake:** conclude that a particular point has the average slope. The theorem guarantees some point, not a prescribed one.
