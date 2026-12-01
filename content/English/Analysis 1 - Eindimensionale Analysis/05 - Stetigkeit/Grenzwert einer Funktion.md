---
fach: Analysis
semester: 1
kapitel: "05 - Continuity"
aliases: [Grenzwert einer Funktion, function limit]
tags: [analysis, english]
language: en
---
# Function limits


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/limits/)

A function has limit $L$ at $x_0$ when values near $x_0$ can be forced arbitrarily close to $L$. The value $f(x_0)$ itself does not determine the limit.

## Epsilon–delta definition
We write $\lim_{x\to x_0}f(x)=L$ if
$$
\forall\varepsilon>0\ \exists\delta>0:
0<|x-x_0|<\delta\Rightarrow|f(x)-L|<\varepsilon.
$$
The input is kept close to, but distinct from, $x_0$. This allows a limit to exist even if $f(x_0)$ is undefined or has another value.

## Example
For $f(x)=x^2$ at $x_0=2$, the limit is $4$: nearby inputs have nearby squares. A proof chooses $\delta$ small enough to control $|x^2-4|=|x-2||x+2|$.

A sequence test gives the same idea: every sequence approaching $x_0$ (without hitting it) must have function values approaching $L$. The limit condition defines [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|continuity]] when $L=f(x_0)$.

**Typical mistake:** include the point $x_0$ in the punctured neighborhood or assume the function must be defined there.
