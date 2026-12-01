---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Supremum und Infimum, supremum and infimum]
tags: [analysis, english]
language: en
---
# Supremum and infimum

The supremum is the smallest upper bound of a set; the infimum is its greatest lower bound. Unlike a maximum or minimum, a supremum need not belong to the set.

## Precise meaning
A number $s$ is $\sup A$ if:
1. $a\le s$ for every $a\in A$;
2. every number smaller than $s$ fails to be an upper bound.

Equivalently, values of $A$ can be found arbitrarily close to $s$ from below. The infimum is defined by reversing the inequalities.

## Example
For $A=(0,1)$, $\sup A=1$ and $\inf A=0$, but neither endpoint is in $A$. The set has no maximum or minimum.

The real numbers are complete: every nonempty set that is bounded above has a supremum in $\mathbb R$. This completeness supports convergence theorems such as [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Monotone Folge|the monotone sequence theorem]].

**Typical mistake:** confuse “least upper bound” with “largest element of the set.”
