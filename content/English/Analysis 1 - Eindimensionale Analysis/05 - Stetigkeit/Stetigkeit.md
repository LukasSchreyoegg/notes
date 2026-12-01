---
fach: Analysis
semester: 1
kapitel: "05 - Continuity"
aliases: [Stetigkeit, continuity]
tags: [analysis, english]
language: en
---
# Continuity


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/continuity/)

A function is continuous at a point when small changes in the input cannot create a jump in the output. Formally, its limit equals its value.

## Definition
A function $f$ is continuous at $x_0$ if
$$
\lim_{x\to x_0}f(x)=f(x_0).
$$
Equivalently, for every $\varepsilon>0$ there is $\delta>0$ such that $|x-x_0|<\delta$ implies $|f(x)-f(x_0)|<\varepsilon$.

Sums, products, and compositions of continuous functions remain continuous where defined. A continuous function on an interval cannot jump over an intermediate value; this is the [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Zwischenwertsatz|intermediate value theorem]]. On a closed bounded interval it also reaches its extrema; see the [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|extreme value theorem]].

Continuity is a weaker condition than [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Differenzierbarkeit|differentiability]]: a corner can be continuous but not differentiable.

**Typical mistake:** judge continuity from a graph’s appearance alone; the limit and function value must agree.
