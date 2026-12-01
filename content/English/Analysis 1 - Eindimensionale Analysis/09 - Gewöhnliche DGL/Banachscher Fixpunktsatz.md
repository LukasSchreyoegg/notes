---
fach: Analysis
semester: 1
kapitel: "09 - Ordinary differential equations"
aliases: [Banachscher Fixpunktsatz, Banach fixed-point theorem]
tags: [analysis, english]
language: en
---
# Banach fixed-point theorem

A contraction has exactly one fixed point, and repeatedly applying it moves any starting point toward that fixed point. The theorem turns an existence problem into a convergent iteration.

## Statement
Let $(X,d)$ be a complete metric space and $T:X\to X$ satisfy
$$
d(Tx,Ty)\le q\,d(x,y),\qquad 0\le q<1.
$$
Then there is a unique $x^*$ with $T(x^*)=x^*$, and the iterates $x_{n+1}=T(x_n)$ converge to it.

## Why it matters
Completeness prevents the iterates from approaching a missing limit. The contraction factor guarantees each step shrinks the error.

For an ODE, rewrite the initial-value problem as an integral equation and define an operator on a space of candidate functions. Under suitable local bounds, that operator is a contraction. This is the core idea behind [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Satz von Picard-Lindelöf|Picard–Lindelöf]].

**Typical mistake:** use the theorem without checking both completeness and a contraction bound.
