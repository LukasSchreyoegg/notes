---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Lokale Extrema, local extrema]
tags: [analysis, english]
language: en
---
# Local extrema


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

A local maximum or minimum is a point where the function is at least as large or as small as nearby values. Derivatives help find and classify such points.

## Necessary condition
If $f$ has a local extremum at an interior point $x_0$ and is differentiable there, then
$$
f'(x_0)=0.
$$
The condition is necessary, not sufficient: $f(x)=x^3$ has derivative zero at $0$ but no extremum there. A sharp corner can also be an extremum without a derivative.

## Second-derivative test
If $f'(x_0)=0$ and $f''(x_0)>0$, then $x_0$ is a local minimum; if $f''(x_0)<0$, it is a local maximum. If $f''(x_0)=0$, the test is inconclusive.

On a closed interval, also check endpoints. The [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|extreme value theorem]] guarantees global extrema when the function is continuous.

**Typical mistake:** assume every critical point is a maximum or minimum.
