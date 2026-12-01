---
fach: Analysis
semester: 1
kapitel: "05 - Continuity"
aliases: [Gleichmäßige Stetigkeit, uniform continuity]
tags: [analysis, english]
language: en
---
# Uniform continuity


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/continuity/)

Uniform continuity uses one input tolerance for the entire domain. Ordinary continuity allows that tolerance to depend on the point.

## Definition
A function $f:D\to\mathbb R$ is uniformly continuous if for every $\varepsilon>0$ there is one $\delta>0$ such that
$$
x,y\in D,\quad |x-y|<\delta\Rightarrow|f(x)-f(y)|<\varepsilon.
$$
The same $\delta$ must work for all pairs.

Every continuous function on a compact interval is uniformly continuous. But continuity on an open or unbounded domain need not be uniform: $f(x)=1/x$ is continuous on $(0,1)$, yet changes rapidly near zero.

Uniform continuity matters when limits or approximations must be controlled globally, rather than at one point. It strengthens [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|continuity]] without requiring differentiability.

**Typical mistake:** choose a different $\delta$ for every input point; that proves ordinary continuity, not uniform continuity.
