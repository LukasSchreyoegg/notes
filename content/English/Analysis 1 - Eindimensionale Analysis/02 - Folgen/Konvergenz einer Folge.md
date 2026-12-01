---
fach: Analysis
semester: 1
kapitel: "02 - Sequences"
aliases: [Konvergenz einer Folge, sequence convergence, convergent sequence]
tags: [analysis, english]
language: en
---

![[Konvergenz_Schlauch.svg]]
# Convergence of a sequence


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/limits/)

A sequence converges when its terms eventually stay as close as we ask to one fixed number. “Eventually” may depend on the requested accuracy, but the limit does not depend on the index.

## Definition
A sequence $(a_n)$ in $\mathbb C$ converges to $a$ if
$$
\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n>N:
|a_n-a|<\varepsilon.
$$
Read the order carefully: first choose a tolerance $\varepsilon$; then one index $N$ must work for every later term.

## Example: $a_n=1/n$
Given $\varepsilon>0$, choose $N>1/\varepsilon$. Then for every $n>N$,
$$
|a_n-0|=\frac1n<\frac1N<\varepsilon,
$$
so $a_n\to0$.

## What follows from convergence?
A convergent sequence is bounded, and its limit is unique. Sums, products, and quotients (when the limiting denominator is nonzero) behave as expected under limits. A [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Cauchy-Folge|Cauchy sequence]] tests whether terms approach one another without naming the limit; in $\mathbb R$ or $\mathbb C$, that is equivalent to convergence.

**Typical mistake:** let $N$ depend on $n$. The definition requires one fixed cutoff after which all terms are close.
