---
fach: Analysis
semester: 2
kapitel: "01 - Metric spaces"
aliases: [Offene und abgeschlossene Mengen, open and closed sets]
tags: [analysis, english]
language: en
---
# Open and closed sets

Open and closed sets describe which points have room around them and which contain all their limit points. These ideas depend on the chosen metric.

## Definitions
A set $U$ is open if every $x\in U$ has some radius $r>0$ such that the ball $B_r(x)$ stays inside $U$. A set $F$ is closed if it contains the limit of every convergent sequence of its points.

A set may be both open and closed, or neither. For example, in any metric space the empty set and the whole space are both.

## Useful relationships
A set is closed exactly when its complement is open. Arbitrary unions of open sets are open; finite intersections are open. For closed sets, arbitrary intersections are closed and finite unions are closed.

The [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Rand, Inneres und Abschluss|interior, closure, and boundary]] describe how a set sits relative to its surroundings. These concepts support definitions of [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Stetigkeit in metrischen Räumen|continuity]].

**Typical mistake:** assume every set is either open or closed. Many are neither.
