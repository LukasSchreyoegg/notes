---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Ableitungsregeln, differentiation rules]
tags: [analysis, english]
language: en
---
# Differentiation rules


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

Differentiation rules turn limits of difference quotients into a practical calculus. They follow from the definition and combine local rates systematically.

## Core rules
For differentiable $f,g$ and constant $c$:
$$
(f+g)'=f'+g',\qquad (cf)'=cf',\qquad
(fg)'=f'g+fg',\qquad
\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}
$$
where $g\ne0$. For a composition,
$$
(f\circ g)'(x)=f'(g(x))g'(x),
$$
the chain rule.

## Why the product rule has two terms
In $(f+\Delta f)(g+\Delta g)$, the first-order changes are $g\,\Delta f$ and $f\,\Delta g$. The product $\Delta f\,\Delta g$ is smaller order and vanishes after dividing by the input change.

The rules apply only when the needed derivatives exist. They feed into the [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Mittelwertsatz|mean value theorem]], [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Lokale Extrema|extrema tests]], and [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Regel von L'Hospital|l’Hôpital’s rule]].

**Typical mistake:** apply the chain rule without differentiating the inner function.
