---
fach: Analysis
semester: 1
kapitel: "05 - Continuity"
aliases: [Satz vom Maximum, extreme value theorem]
tags: [analysis, english]
language: en
---
# Extreme value theorem

A continuous function on a closed, bounded interval attains both a maximum and a minimum. Its largest and smallest values are actually reached, not merely approached.

## Statement
If $f:[a,b]\to\mathbb R$ is continuous, then there are points $x_{\min},x_{\max}\in[a,b]$ such that
$$
f(x_{\min})\le f(x)\le f(x_{\max})\qquad\text{for all }x\in[a,b].
$$
The interval must include its endpoints and be bounded; together these properties make it compact.

## Why this differs from a supremum
On $(0,1)$, the function $f(x)=x$ has supremum $1$ but no maximum, because $1$ is not in the domain. The theorem prevents this failure by requiring a compact domain.

The result combines [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|continuity]] with completeness of the real numbers. It is a key tool for [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Lokale Extrema|optimization]].

**Typical mistake:** assume a continuous function always has a maximum on any interval; openness or unboundedness can break the conclusion.
