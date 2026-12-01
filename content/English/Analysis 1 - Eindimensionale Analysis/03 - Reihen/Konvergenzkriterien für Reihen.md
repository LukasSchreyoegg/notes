---
fach: Analysis
semester: 1
kapitel: "03 - Series"
aliases: [Konvergenzkriterien für Reihen, series convergence tests]
tags: [analysis, english]
language: en
---
# Convergence tests for series

A convergence test compares a difficult series with a simpler one or measures how quickly its terms shrink. First check whether the terms approach zero; if not, the series diverges immediately.

## Common tests
- **Comparison:** for nonnegative terms, compare with a known convergent or divergent series.
- **Limit comparison:** if $a_n/b_n\to c$ with $0<c<\infty$, the two positive series share the same behavior.
- **Ratio test:** examine $\lim |a_{n+1}/a_n|$. A limit below $1$ gives absolute convergence; above $1$ gives divergence.
- **Root test:** use $\limsup\sqrt[n]{|a_n|}$, especially for powers.
- **Alternating-series test:** decreasing magnitudes tending to zero give convergence for alternating signs.

## Example choice
For $\sum 1/n^2$, comparison with a $p$-series gives convergence. For $\sum n!/3^n$, the ratio test is natural because factorials simplify in consecutive terms.

If $\sum|a_n|$ converges, then $\sum a_n$ converges absolutely; see [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Absolute Konvergenz|absolute convergence]]. A [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Potenzreihe|power series]] often has a radius found by the ratio or root test.

**Typical mistake:** apply a test outside its hypotheses, or treat a ratio-test limit of exactly $1$ as decisive.
