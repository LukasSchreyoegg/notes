---
fach: Analysis
semester: 2
kapitel: "01 - Metric spaces"
aliases: [Rand, Inneres und Abschluss, boundary interior closure]
tags: [analysis, english]
language: en
---
# Interior, closure, and boundary

These three constructions describe which points lie safely inside a set, which can be approximated by points of the set, and which separate the set from its complement.

## Definitions
For $A\subseteq X$:
- The **interior** $A^\circ$ consists of points with a ball fully contained in $A$.
- The **closure** $\overline A$ contains $A$ and all limits of sequences from $A$.
- The **boundary** $\partial A=\overline A\setminus A^\circ$.

A point may lie on the boundary without belonging to $A$. For $A=(0,1)$ in $\mathbb R$, the interior is $(0,1)$, closure is $[0,1]$, and boundary is $\{0,1\}$.

A set is open when it equals its interior and closed when it equals its closure. These constructions therefore connect directly to [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Offene und abgeschlossene Mengen|open and closed sets]].

**Typical mistake:** assume the boundary must be included in the original set.
