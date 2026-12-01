---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vector spaces"
aliases: [Erzeugnis, span, linear span]
tags: [linear-algebra, english]
language: en
---
# Span

The span of a set is everything that can be built from its vectors using finite linear combinations. It is the smallest subspace containing that set.

## Definition
For $S\subseteq V$,
$$
\operatorname{span}(S)=\left\{\sum_{j=1}^{n}a_jv_j\;\middle|\;n\in\mathbb N,\ a_j\in K,\ v_j\in S\right\}.
$$
The empty combination gives the zero vector. The span is automatically closed under addition and scaling, so it is a [[English/Lineare Algebra/02 - Vektorräume/Unterraum|subspace]].

## Example
The vectors $(1,0)$ and $(1,1)$ span all of $\mathbb R^2$: their difference gives $(0,1)$, so both coordinate directions can be formed.

A set may contain redundant vectors without changing its span. Removing redundancy leads to [[English/Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|linear independence]]. A spanning, independent set is a [[English/Lineare Algebra/02 - Vektorräume/Basis und Dimension|basis]].

**Typical mistake:** confusing the listed vectors with their span. The span also contains every linear combination, not only the original vectors.
