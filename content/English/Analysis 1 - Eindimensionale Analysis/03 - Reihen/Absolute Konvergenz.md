---
fach: Analysis
semester: 1
kapitel: "03 - Series"
aliases: [Absolute Konvergenz, absolute convergence]
tags: [analysis, english]
language: en
---
# Absolute convergence

A series converges absolutely when the series of magnitudes converges. This stronger condition prevents cancellation from being essential to convergence.

## Definition and consequence
The series $\sum a_n$ is absolutely convergent if
$$
\sum |a_n|<\infty.
$$
Absolute convergence implies ordinary convergence, because every tail of $\sum a_n$ is bounded in magnitude by the corresponding tail of $\sum |a_n|$.

A series may converge without converging absolutely. For example, the alternating harmonic series $\sum (-1)^{n+1}/n$ converges by cancellation, while $\sum 1/n$ diverges.

## Why the distinction matters
Absolutely convergent series can be rearranged without changing their sum. Conditionally convergent real series can be rearranged to produce a different sum or divergence.

Use [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Konvergenzkriterien für Reihen|convergence tests]] on the absolute values when possible. This is especially useful for [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Potenzreihe|power series]].

**Typical mistake:** assume that changing signs cannot affect convergence. Cancellation can make a series converge when its absolute-value series does not.
