---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Divergenz und Rotation, Divergence and curl]
tags: [analysis, english]
language: en
---
# Divergence and curl

> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/vector-calculus/divergence-curl/)

Divergence and curl describe two local features of a vector field: source strength and rotation. For $F=(F_1,F_2,F_3)$,
$$\nabla\cdot F=\partial_xF_1+\partial_yF_2+\partial_zF_3,
\qquad\nabla\times F=\begin{pmatrix}\partial_yF_3-\partial_zF_2\\\partial_zF_1-\partial_xF_3\\\partial_xF_2-\partial_yF_1\end{pmatrix}.$$
Positive divergence signals local outflow; nonzero curl signals local tendency to circulate.

In two dimensions, curl is often represented by the scalar $\partial_xF_2-\partial_yF_1$. A gradient field has zero curl when its second partial derivatives are continuous. On a suitable simply connected domain, zero curl also implies a potential; see [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Konservatives Vektorfeld|conservative vector fields]] and the [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Poincaré-Lemma|Poincaré lemma]].
