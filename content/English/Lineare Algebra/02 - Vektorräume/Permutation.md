---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Permutation, permutation]
tags: [linear-algebra, english]
language: en
---
# Permutation

A permutation rearranges a finite set without losing or repeating any element. Formally, it is a bijection from the set to itself.

## Cycle notation
A cycle $(1\ 3\ 2)$ sends $1\mapsto3$, $3\mapsto2$, and $2\mapsto1$, while leaving other entries unchanged. In a product of permutations, the rightmost permutation acts first.

A permutation can be split into disjoint cycles. A cycle of length $k$ can be built from $k-1$ swaps, so its parity is $(-1)^{k-1}$.

## Why permutations appear in linear algebra
The determinant chooses one matrix entry from each row and column. Each such choice corresponds to a permutation of the columns. Its parity supplies the sign in the [[English/Lineare Algebra/02 - Vektorräume/Signum|sign of a permutation]].

Permutations are also invertible maps under composition, so they form a [[English/Lineare Algebra/02 - Vektorräume/Gruppe|group]].

**Typical mistake:** reading a cycle as a list that moves simultaneously. Apply the mapping around the cycle, and remember that composition acts right to left.
