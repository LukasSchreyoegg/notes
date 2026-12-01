---
fach: Analysis
semester: 2
kapitel: "02 - Normed spaces"
aliases: [Operatornorm, operator norm]
tags: [analysis, english]
language: en
---
# Operator norm

The operator norm measures the largest factor by which a linear map can stretch vectors. It turns a map into a number describing its worst-case amplification.

## Definition
For a linear map $T:X\to Y$ between normed spaces,
$$
\|T\|=\sup_{x\ne0}\frac{\|Tx\|_Y}{\|x\|_X}
=\sup_{\|x\|_X=1}\|Tx\|_Y.
$$
It is the smallest constant $C$ such that $\|Tx\|_Y\le C\|x\|_X$ for every $x$.

For matrices with Euclidean norms, this is the largest singular value. Operator norms satisfy $\|ST\|\le\|S\|\|T\|$, matching the fact that composed maps cannot amplify beyond the product of their individual bounds.

The value depends on the [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Norm|norms]] chosen in source and target.

**Typical mistake:** compute the largest absolute matrix entry and call it the operator norm.
