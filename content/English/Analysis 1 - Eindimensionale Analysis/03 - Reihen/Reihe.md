---
fach: Analysis
semester: 1
kapitel: "03 - Series"
aliases: [Reihe, series, infinite series]
tags: [analysis, english]
language: en
---
# Series

A series is the limit of finite partial sums. It asks whether adding infinitely many terms settles to a finite number.

## Definition
For a sequence $(a_n)$, define
$$
s_N=\sum_{n=1}^{N}a_n.
$$
The series $\sum_{n=1}^{\infty}a_n$ converges if the sequence $(s_N)$ converges.

A necessary condition is $a_n\to0$, because $a_n=s_n-s_{n-1}$. It is not sufficient: the harmonic series $\sum 1/n$ diverges even though its terms tend to zero.

## Example: geometric series
For $|q|<1$,
$$
1+q+q^2+\cdots=\frac{1}{1-q}.
$$
Indeed, $s_N=(1-q^{N+1})/(1-q)$ and $q^{N+1}\to0$.

Convergence is determined by the partial sums, not by whether individual terms “look small.” Use [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Konvergenzkriterien für Reihen|convergence tests]] to decide. [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Absolute Konvergenz|Absolute convergence]] gives stronger control over rearranging terms.

**Typical mistake:** infer convergence only from $a_n\to0$.
