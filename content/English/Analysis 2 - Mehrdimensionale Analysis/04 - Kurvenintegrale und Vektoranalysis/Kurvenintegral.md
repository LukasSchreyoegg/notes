---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Kurvenintegral, Line integrals]
tags: [analysis, english]
language: en
---
# Line integrals

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/curves/)

Line integrals accumulate a quantity along a parametrized path. A scalar field $f$ is integrated with respect to arc length as
$$\int_\gamma f\,ds=\int_a^b f(\gamma(t))\|\gamma'(t)\|\,dt.$$
This can represent mass of a wire with density $f$.

For a vector field $F$, the work along the path is
$$\int_\gamma F\cdot d r=\int_a^b F(\gamma(t))\cdot\gamma'(t)\,dt.$$
Here direction matters: reversing the path changes the sign. If $F=\nabla\phi$, the integral is simply $\phi(\gamma(b))-\phi(\gamma(a))$ and depends only on the endpoints.

That endpoint property characterizes [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Konservatives Vektorfeld|conservative fields]] on suitable domains. The connection to curl and the [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Poincaré-Lemma|Poincaré lemma]] gives practical tests.
