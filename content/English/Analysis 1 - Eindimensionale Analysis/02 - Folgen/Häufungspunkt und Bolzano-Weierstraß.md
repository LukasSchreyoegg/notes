---
fach: Analysis
semester: 1
kapitel: "02 - Sequences"
aliases: [Häufungspunkt und Bolzano-Weierstraß, limit point and Bolzano–Weierstrass]
tags: [analysis, english]
language: en
---
# Limit points and Bolzano–Weierstrass

A limit point is a value that sequence terms approach along some subsequence. The Bolzano–Weierstrass theorem guarantees one whenever a real sequence is bounded.

## Subsequence and limit point
A subsequence $(a_{n_k})$ keeps the original order while selecting indices $n_1<n_2<\cdots$. A number $a$ is a subsequential limit if some subsequence converges to $a$.

## The theorem
Every bounded sequence in $\mathbb R^n$ has a convergent subsequence. The original sequence need not converge; it may have several subsequential limits.

**Example:** $a_n=(-1)^n$ is bounded but oscillates. Its even-indexed subsequence converges to $1$ and its odd-indexed subsequence to $-1$.

This theorem is a compactness tool: boundedness provides candidates, and a subsequence isolates one that converges. Compare with [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Monotone Folge|monotone convergence]], which makes the whole sequence converge under a one-direction condition.

**Typical mistake:** conclude that a bounded sequence itself converges. The theorem guarantees a convergent subsequence only.
