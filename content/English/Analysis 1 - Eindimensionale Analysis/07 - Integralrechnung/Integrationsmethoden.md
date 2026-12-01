---
fach: Analysis
semester: 1
kapitel: "07 - Integration"
aliases: [Integrationsmethoden, integration methods]
tags: [analysis, english]
language: en
---
# Integration methods

Integration methods reverse differentiation rules or simplify an integrand by changing variables. Choose a method by looking for a recognizable structure.

## Main methods
- **Substitution:** if $u=g(x)$ and $du=g'(x)dx$, then $\int f(g(x))g'(x)dx=\int f(u)du$.
- **Integration by parts:** reverse the product rule:
  $\int u\,v'\,dx=uv-\int u'v\,dx$.
- **Partial fractions:** split a rational function into simpler fractions after factoring its denominator.
- **Symmetry or identities:** simplify trigonometric expressions before integrating.

## Example: substitution
For $\int 2x\cos(x^2)dx$, let $u=x^2$, so $du=2x\,dx$. The integral becomes $\int\cos u\,du=\sin(x^2)+C$.

The [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Partialbruchzerlegung|partial-fraction method]] is specialized to rational functions. Every proposed antiderivative should be checked by differentiation.

**Typical mistake:** change variables in an indefinite integral but forget to convert back to $x$.
