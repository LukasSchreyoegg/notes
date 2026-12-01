---
fach: Analysis
semester: 2
kapitel: "02 - Normed spaces"
aliases: [Norm, norm]
tags: [analysis, english]
language: en
---
# Norm

A norm assigns a length to each vector. It lets us discuss convergence, error size, and continuity in vector spaces.

## Axioms
For vectors $x,y$ and scalar $a$,
$$
\|x\|\ge0,\quad \|x\|=0\iff x=0,\quad
\|ax\|=|a|\|x\|,\quad
\|x+y\|\le\|x\|+\|y\|.
$$
The final condition is the triangle inequality.

## Examples
In $\mathbb R^n$,
$$
\|x\|_2=\sqrt{\sum_i x_i^2},\qquad
\|x\|_1=\sum_i|x_i|,\qquad
\|x\|_\infty=\max_i|x_i|.
$$
Each measures size differently but obeys the norm axioms.

A norm induces the metric $d(x,y)=\|x-y\|$. Different norms may still produce the same convergence in finite dimensions; see [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Äquivalenz von Normen|equivalent norms]]. For linear maps, the [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Operatornorm|operator norm]] measures maximal amplification.

**Typical mistake:** assume every nonnegative formula is a norm; the triangle inequality must hold.
