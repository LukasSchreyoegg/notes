---
fach: Analysis
semester: 2
kapitel: "02 - Normed spaces"
aliases: [Äquivalenz von Normen, equivalence of norms]
tags: [analysis, english]
language: en
---
# Equivalent norms

Two norms are equivalent when each controls the other up to fixed positive constants. They can assign different lengths while defining the same convergence and open sets.

## Definition
Norms $\|\cdot\|_a$ and $\|\cdot\|_b$ are equivalent if there are constants $c,C>0$ such that
$$
c\|x\|_a\le\|x\|_b\le C\|x\|_a
$$
for every $x$.

In a finite-dimensional vector space, all norms are equivalent. In infinite-dimensional spaces, this can fail, so the choice of norm can change which sequences converge.

Equivalent norms produce the same topology and continuity, though they do not give identical numerical errors. The notion depends on the underlying [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Norm|norm]].

**Typical mistake:** conclude that equivalent norms have equal lengths. The constants allow controlled differences.
