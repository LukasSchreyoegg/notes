---
fach: Analysis
semester: 1
kapitel: "07 - Integration"
aliases: [Uneigentliches Integral, improper integral]
tags: [analysis, english]
language: en
---
# Improper integrals

An improper integral extends the Riemann integral to an infinite interval or an integrand that becomes unbounded. It is defined by a limit, and convergence means that limit is finite.

## Infinite interval
Define
$$
\int_a^{\infty}f(x)\,dx
=\lim_{R\to\infty}\int_a^R f(x)\,dx
$$
when the limit exists. For a singularity at $c$, split the interval there and take one-sided limits from each side.

## Benchmark: $p$-integral
For $\int_1^{\infty}x^{-p}dx$, the integral converges if $p>1$ and diverges if $p\le1$. Comparison with such benchmarks proves many other cases.

An improper integral is not automatically equal to a formal antiderivative evaluated at infinity; the limit must exist. The [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Riemann-Integral|Riemann integral]] supplies the finite-interval foundation.

**Typical mistake:** a finite-looking antiderivative expression can hide a divergent limit.
