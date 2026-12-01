---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Injektiv, surjektiv, bijektiv, injective surjective bijective]
tags: [analysis, english]
language: en
---
# Injective, surjective, and bijective maps

These properties describe whether a function merges inputs, reaches all allowed outputs, or does both.

## Definitions
For $f:X\to Y$:
- **Injective:** $f(x_1)=f(x_2)$ implies $x_1=x_2$.
- **Surjective:** every $y\in Y$ equals $f(x)$ for some $x\in X$.
- **Bijective:** both injective and surjective.

Injectivity prevents two inputs from sharing an output. Surjectivity says the chosen codomain is fully reached. A bijection pairs every input with exactly one output and every output with exactly one input, so it has an inverse function.

## Examples
$f(x)=x^2$ from $\mathbb R$ to $\mathbb R$ is neither injective nor surjective: $1$ and $-1$ have the same image, and negative values are missed. Restricted to $[0,\infty)$ as both domain and codomain, it is bijective.

The domain and codomain are part of the definition. This concept later appears for [[English/Lineare Algebra/03 - Lineare Abbildungen/Lineare Abbildung|linear maps]], where kernel and image give algebraic tests.

**Typical mistake:** decide surjectivity without checking the stated codomain.
