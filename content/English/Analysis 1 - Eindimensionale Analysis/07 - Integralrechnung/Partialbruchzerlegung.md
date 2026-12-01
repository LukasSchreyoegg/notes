---
fach: Analysis
semester: 1
kapitel: "07 - Integration"
aliases: [Partialbruchzerlegung, partial fraction decomposition]
tags: [analysis, english]
language: en
---
# Partial fractions

Partial fractions split a rational function into simpler pieces whose antiderivatives are known. The method is useful when the denominator factors.

## Procedure
For $P(x)/Q(x)$:
1. If the numerator degree is at least the denominator degree, divide first.
2. Factor $Q(x)$.
3. Write an unknown partial-fraction form for each factor.
4. Solve for the constants, then integrate each term.

For distinct linear factors,
$$
\frac{P(x)}{(x-a)(x-b)}
=\frac{A}{x-a}+\frac{B}{x-b}.
$$
Repeated factors need terms for every power; irreducible quadratic factors use a linear numerator.

## Example
$$
\frac1{x(x+1)}=\frac1x-\frac1{x+1},
\qquad
\int\frac{dx}{x(x+1)}=\ln|x|-\ln|x+1|+C.
$$

The decomposition is an algebra step before applying standard [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Integrationsmethoden|integration methods]].

**Typical mistake:** omit a term for a repeated denominator factor or forget absolute values in logarithms.
