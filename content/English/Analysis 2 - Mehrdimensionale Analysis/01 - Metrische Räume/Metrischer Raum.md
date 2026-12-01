---
fach: Analysis
semester: 2
kapitel: "01 - Metric spaces"
aliases: [Metrischer Raum, metric space]
tags: [analysis, english]
language: en
---
# Metric space

A metric space is a set equipped with a distance function. It lets us define convergence, open sets, and continuity even when points are not ordinary coordinate vectors.

## Metric axioms
A metric $d:X\times X\to[0,\infty)$ satisfies
$$
d(x,y)=0\iff x=y,\quad d(x,y)=d(y,x),\quad
d(x,z)\le d(x,y)+d(y,z).
$$
The last condition is the triangle inequality.

## Examples
On $\mathbb R^n$, Euclidean distance is $d(x,y)=\|x-y\|_2$. The discrete metric is $d(x,y)=1$ for distinct points and $0$ otherwise. Both obey the axioms but produce different notions of nearness.

Once distance is defined, a sequence converges when its distance to a point tends to zero. This builds the setting for [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Stetigkeit in metrischen Räumen|continuity in metric spaces]] and [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Offene und abgeschlossene Mengen|open and closed sets]].

**Typical mistake:** assume the distance must come from the usual Euclidean formula.
