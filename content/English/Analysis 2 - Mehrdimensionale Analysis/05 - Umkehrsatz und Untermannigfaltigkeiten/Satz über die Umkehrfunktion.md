---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Satz über die Umkehrfunktion, The inverse function theorem]
tags: [analysis, english]
language: en
---
# The inverse function theorem
The inverse function theorem says that a differentiable map with an invertible derivative behaves like a reversible coordinate change close to the point. If $f:\mathbb R^n\to\mathbb R^n$ is continuously differentiable near $a$ and $\det Df(a)\ne0$, then $f$ has a continuously differentiable local inverse near $a$.

The condition is local: it does not promise that $f$ is one-to-one everywhere. For example, $f(x)=x^2$ has nonzero derivative at every $x\ne0$, so it is locally invertible there, though it is not globally one-to-one on $\mathbb R$.

The [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobian]] tests the condition. The theorem underlies coordinate changes and the [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über implizite Funktionen|implicit function theorem]], which solves equations for selected variables.
