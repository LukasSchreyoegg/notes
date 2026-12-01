---
fach: Analysis
semester: 1
kapitel: "05 - Continuity"
aliases: [Zwischenwertsatz, intermediate value theorem]
tags: [analysis, english]
language: en
---
# Intermediate value theorem

A continuous function on an interval takes every value between any two of its values. It cannot jump over an intermediate height.

## Statement
If $f$ is continuous on $[a,b]$ and $y$ lies between $f(a)$ and $f(b)$, then there is some $c\in[a,b]$ with $f(c)=y$.

For a root test, if $f(a)<0$ and $f(b)>0$, continuity guarantees a zero between them.

## Example
Let $f(x)=x^3-x-1$. Since $f(1)=-1$ and $f(2)=5$, there is at least one root in $(1,2)$. The theorem guarantees existence, not an exact value or uniqueness.

The essential assumption is [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|continuity]] on the whole interval. A jump can skip values. The [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|extreme value theorem]] is another consequence of continuity on a compact interval.

**Typical mistake:** use endpoint signs to claim a root when continuity between them has not been established.
