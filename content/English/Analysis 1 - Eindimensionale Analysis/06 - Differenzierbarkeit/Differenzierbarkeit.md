---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Differenzierbarkeit, differentiability, derivative]
tags: [analysis, english]
language: en
---
# Differentiability


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

A function is differentiable at a point when, close to that point, its change is well described by one linear function. The slope of that approximation is the derivative.

## Definition
At $x_0$, the derivative is
$$
f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h},
$$
if the limit exists. For small $h$,
$$
f(x_0+h)\approx f(x_0)+f'(x_0)h.
$$
The approximation error must be small compared with $|h|$ as $h\to0$.

Differentiability implies [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|continuity]], but continuity alone does not imply differentiability: $|x|$ has a corner at zero.

The derivative becomes the main tool for rates, tangent lines, and optimization. The [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Ableitungsregeln|differentiation rules]] make it practical, and the [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Mittelwertsatz|mean value theorem]] relates local slopes to total change.

**Typical mistake:** interpret a derivative as an average slope over a fixed interval; it is a local limit.
