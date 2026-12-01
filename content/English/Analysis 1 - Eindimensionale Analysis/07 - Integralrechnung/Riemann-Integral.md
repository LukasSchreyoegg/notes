---
fach: Analysis
semester: 1
kapitel: "07 - Integration"
aliases: [Riemann-Integral, Riemann integral]
tags: [analysis, english]
language: en
---

![[Riemann_Integral_Flaeche.svg]]
# Riemann integral


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/integral/)

The Riemann integral measures accumulated signed contribution over an interval. It is built by approximating the graph with rectangles and refining the partition.

## Definition idea
Partition $[a,b]$ into small intervals. On each interval, estimate the function by an upper and lower value; multiply by the interval width and add. If the upper and lower sums approach the same number as the mesh shrinks, the function is Riemann integrable.

For a continuous function, this value is the signed area:
- portions above the axis contribute positively;
- portions below contribute negatively.

## What makes a function integrable?
Every continuous function on a closed, bounded interval is integrable. Bounded functions with only mild discontinuities are often integrable too, while a highly discontinuous function can fail.

The integral accumulates local values; the [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Hauptsatz der Differential- und Integralrechnung|fundamental theorem of calculus]] connects that accumulation to antiderivatives. For a force along a path, the same idea becomes [[English/Experimentalphysik 1 - Mechanik/04 - Arbeit und Energie/Arbeit|work]].

**Typical mistake:** interpret the integral as unsigned geometric area. The signed contributions can cancel.
