---
fach: Analysis
semester: 1
kapitel: "06 - Differentiability"
aliases: [Regel von L'Hospital, l'Hôpital's rule]
tags: [analysis, english]
language: en
---
# l’Hôpital’s rule

l’Hôpital’s rule evaluates certain limits of quotients by comparing the derivatives of numerator and denominator. It applies only to indeterminate forms.

## Main case
Suppose $f$ and $g$ are differentiable near $a$ (possibly excluding $a$), $g'(x)\ne0$, and both functions tend to zero or both grow without bound. If
$$
\lim_{x\to a}\frac{f'(x)}{g'(x)}=L
$$
exists (or is infinite), then under the theorem’s interval conditions,
$$
\lim_{x\to a}\frac{f(x)}{g(x)}=L.
$$

## Example
As $x\to0$, $\sin x/x$ has form $0/0$. Differentiating numerator and denominator gives $\cos x/1\to1$, so the original limit is $1$.

The rule relies on derivative behavior through the [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Mittelwertsatz|mean value theorem]]. It does not apply directly to forms such as $1/0$, $0\cdot\infty$, or $\infty-\infty$; rewrite those first if possible.

**Typical mistake:** differentiate a quotient with no indeterminate form or repeat the rule when the new derivative ratio does not simplify.
