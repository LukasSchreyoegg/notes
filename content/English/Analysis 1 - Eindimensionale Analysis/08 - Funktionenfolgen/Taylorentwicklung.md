---
fach: Analysis
semester: 1
kapitel: "08 - Sequences of functions"
aliases: [Taylorentwicklung, Taylor expansion]
tags: [analysis, english]
language: en
---
# Taylor expansion


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/taylor/)

A Taylor polynomial approximates a smooth function near a chosen point using its derivatives there. It turns local behavior into an explicit polynomial.

## Formula
Around $a$, the degree-$n$ Taylor polynomial is
$$
T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k.
$$
The first terms match the function’s value, slope, curvature, and higher derivatives at $a$. A remainder term measures the approximation error.

## Example
For $e^x$ around $0$,
$$
e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots.
$$
The polynomial truncation gives a useful local estimate.

A Taylor polynomial is local; it does not automatically equal the function everywhere. Even a function with derivatives of every order need not equal its Taylor series. Convergence and error control must be checked.

Taylor expansion uses [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Differenzierbarkeit|derivatives]] and is one kind of [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Potenzreihe|power series]]. Uniform error control is a separate issue, treated by [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Gleichmäßige Konvergenz|uniform convergence]].

**Typical mistake:** assume a formal Taylor series converges to the function on the whole real line.
