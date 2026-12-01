---
fach: Analysis
semester: 1
kapitel: "02 - Sequences"
aliases: [Cauchy-Folge, Cauchy sequence]
tags: [analysis, english]
language: en
---
# Cauchy sequences

A sequence is Cauchy if its terms eventually become close to one another. It describes convergence internally, without specifying a proposed limit.

## Definition
For every $\varepsilon>0$, there must be an index $N$ such that
$$
m,n>N\quad\Longrightarrow\quad |a_n-a_m|<\varepsilon.
$$
Both indices must be in the tail. A single term close to a candidate is not enough.

## Why this matters
Every convergent sequence is Cauchy: once two terms are each close to the limit, they are close to each other. The converse holds in complete spaces such as $\mathbb R$ and $\mathbb C$.

Completeness is not automatic for every number system. A rational sequence can be Cauchy while converging to $\sqrt2$, which is not rational; therefore $\mathbb Q$ is not complete.

Cauchy criteria are useful when the limit is unknown, especially for [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|series]] and iterative approximations.

**Typical mistake:** confuse “the terms are close to each other” with “the terms are close to a fixed value.” Completeness is what connects the two.
