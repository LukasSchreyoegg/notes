---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Mengen und Quantoren, sets and quantifiers]
tags: [analysis, english]
language: en
---
# Sets and quantifiers

Sets collect objects; quantifiers specify how broadly a statement applies. Careful quantifier reading is essential for limits, continuity, and convergence.

## Set operations
For sets $A,B$, the union $A\cup B$ contains points in either set, while the intersection $A\cap B$ contains points in both. The difference $A\setminus B$ keeps elements of $A$ that are not in $B$. A subset relation $A\subseteq B$ means every element of $A$ also belongs to $B$.

## Quantifiers
- $\forall x\in X$: for every $x$ in $X$.
- $\exists x\in X$: there is at least one such $x$.
- $\exists!x$: there is exactly one.

Negating a quantifier switches it: $\neg(\forall x:P(x))$ means $\exists x:\neg P(x)$, and $\neg(\exists x:P(x))$ means $\forall x:\neg P(x)$.

The order matters. “For each input there is an output” allows the output to depend on the input; reversing the quantifiers requires one output to work for every input. This distinction is central in the $\varepsilon$–$N$ definition of [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Konvergenz einer Folge|sequence convergence]].

**Typical mistake:** treat “for every” and “there exists” as interchangeable or reorder them.
