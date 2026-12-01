---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Satz über implizite Funktionen, The implicit function theorem]
tags: [analysis, english]
language: en
---
# The implicit function theorem
The implicit function theorem tells us when an equation $F(x,y)=0$ can be solved locally for $y$ as a function of $x$, even if no explicit formula is available. If $F$ is continuously differentiable and the derivative with respect to $y$ is invertible at a solution, then near that solution there is a unique function $y=g(x)$ describing the solutions.

For the circle $x^2+y^2=1$, near $(0,1)$ we can solve for $y=\sqrt{1-x^2}$. The theorem explains why this local description exists; it does not claim that one branch covers the whole circle.

The condition concerns only the variables being solved for. The solution set is locally a [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Untermannigfaltigkeit|submanifold]], with tangent directions determined by differentiating the constraint. The result is a consequence of the [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über die Umkehrfunktion|inverse function theorem]].
