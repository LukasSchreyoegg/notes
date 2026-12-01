---
fach: Analysis
semester: 1
kapitel: "08 - Sequences of functions"
aliases: [Gleichmäßige Konvergenz, uniform convergence]
tags: [analysis, english]
language: en
---
# Uniform convergence


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/uniform-convergence/)

A sequence of functions converges uniformly when one index cutoff controls the error everywhere on the domain. The speed of convergence cannot depend on the input point.

## Definition
Functions $f_n$ converge uniformly to $f$ on $D$ if for every $\varepsilon>0$ there is an $N$ such that
$$
n>N,\ x\in D\quad\Longrightarrow\quad |f_n(x)-f(x)|<\varepsilon.
$$
Compare this with pointwise convergence, where $N$ may depend on $x$.

## Why uniformity matters
If every $f_n$ is continuous and the convergence is uniform, the limit $f$ is continuous. Uniform control also helps justify exchanging limits with integrals. Differentiating a limit needs stronger additional assumptions.

For example, $f_n(x)=x^n$ converges pointwise on $[0,1]$ to a discontinuous step-like limit, so the convergence is not uniform.

Uniform convergence is a global error bound for function approximations, including [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Taylorentwicklung|Taylor]] and [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Fourierreihe|Fourier approximations]].

**Typical mistake:** use an index $N$ that changes with $x$; that proves only pointwise convergence.
