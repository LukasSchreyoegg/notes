---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Signum, sign of a permutation, parity]
tags: [linear-algebra, english]
language: en
---

![[Signum_Kreuzungen.svg]]
# Sign of a permutation

The sign records whether a permutation is an even or odd number of swaps. It is the orientation factor that appears in the determinant.

## Definition
For a permutation $\sigma$, define
$$
\operatorname{sgn}(\sigma)=(-1)^{N(\sigma)},
$$
where $N(\sigma)$ is the number of inversions: pairs $i<j$ whose order is reversed by $\sigma$. Only the parity of this number matters.

- Even permutation: $\operatorname{sgn}(\sigma)=+1$.
- Odd permutation: $\operatorname{sgn}(\sigma)=-1$.

A single swap has sign $-1$; a cycle of length $k$ has sign $(-1)^{k-1}$. Signs multiply under composition: $\operatorname{sgn}(\sigma\tau)=\operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$.

## Connection to the determinant
The Leibniz formula sums products of entries, one choice per row and column, weighted by these signs. Swapping two rows or columns therefore reverses the determinant’s sign. See [[English/Lineare Algebra/04 - Determinante/Determinante|determinants]].

**Typical mistake:** counting every possible decomposition into swaps. The number of swaps can vary, but its parity is fixed.
