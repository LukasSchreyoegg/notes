---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Vollständige Induktion, mathematical induction]
tags: [analysis, english]
language: en
---
# Mathematical induction

Induction proves an infinite list of statements by showing that truth can be passed from one integer to the next.

## The two steps
To prove $P(n)$ for every integer $n\ge n_0$:
1. **Base case:** verify $P(n_0)$.
2. **Inductive step:** assume $P(n)$ and prove $P(n+1)$.

The assumption in step 2 is temporary; it is the bridge from one case to the next.

## Example: a sum formula
Claim $1+2+\cdots+n=n(n+1)/2$. The base case $n=1$ gives $1=1$. If it holds for $n$, then
$$
1+\cdots+n+(n+1)=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2,
$$
which is the formula for $n+1$.

Induction is a proof method, while [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Aussagenlogik und Beweistechniken|logic and proof techniques]] explain the surrounding implication. It often proves formulas for [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|partial sums of series]].

**Typical mistake:** check several initial cases and assume that this proves all cases. The inductive step is essential.
