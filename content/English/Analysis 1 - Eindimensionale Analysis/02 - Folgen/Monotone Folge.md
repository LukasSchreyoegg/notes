---
fach: Analysis
semester: 1
kapitel: "02 - Sequences"
aliases: [Monotone Folge, monotone sequence]
tags: [analysis, english]
language: en
---
# Monotone sequences

A monotone sequence moves in only one direction: it never decreases, or it never increases. If it is also bounded in that direction, it must converge.

## Definitions
- Increasing: $a_{n+1}\ge a_n$.
- Decreasing: $a_{n+1}\le a_n$.
- Bounded above: there is $M$ with $a_n\le M$ for every $n$.
- Bounded below: there is $m$ with $a_n\ge m$ for every $n$.

## Monotone convergence theorem
Every increasing sequence bounded above converges to its supremum. Every decreasing sequence bounded below converges to its infimum. This is where completeness of the real numbers, expressed through [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Supremum und Infimum|suprema and infima]], enters.

**Example:** $a_n=1-1/n$ increases and is bounded above by $1$, so it converges to $1$.

Monotonicity alone is not enough: $a_n=n$ keeps increasing but is unbounded and does not converge in $\mathbb R$. Boundedness alone is not enough either; a bounded sequence may oscillate.

**Typical mistake:** apply the theorem without checking both monotonicity and the correct bound.
