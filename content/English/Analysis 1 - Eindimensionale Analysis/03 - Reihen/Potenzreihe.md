---
fach: Analysis
semester: 1
kapitel: "03 - Series"
aliases: [Potenzreihe, power series]
tags: [analysis, english]
language: en
---
# Power series

A power series is an infinite polynomial centered at a point. It defines a function wherever its terms converge.

## Form
A power series centered at $x_0$ has the form
$$
\sum_{n=0}^{\infty}a_n(x-x_0)^n.
$$
There is a radius $R\in[0,\infty]$ such that it converges absolutely for $|x-x_0|<R$ and diverges for $|x-x_0|>R$. Each endpoint must be checked separately.

Inside its radius of convergence, a power series can be differentiated and integrated term by term. The ratio or root test often finds $R$.

## Example
The geometric expansion
$$
\frac{1}{1-x}=\sum_{n=0}^{\infty}x^n
$$
holds for $|x|<1$. The endpoints $x=1$ and $x=-1$ have different behavior and are not decided by the radius alone.

[[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Taylorentwicklung|Taylor series]] are power series built from derivatives of a function. Their convergence is a separate question from whether the function is smooth.

**Typical mistake:** include both endpoints automatically after finding the radius.
