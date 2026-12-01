---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [Exakte DGL, Exact differential equations]
tags: [analysis, english]
language: en
---
# Exact differential equations
An equation $M(x,y)\,dx+N(x,y)\,dy=0$ is exact if there is a potential $\Phi$ such that $d\Phi=M\,dx+N\,dy$. Its solutions are then level curves $\Phi(x,y)=C$.

On a simply connected region, a common test is $\partial_yM=\partial_xN$. To find $\Phi$, integrate $M$ with respect to $x$, then determine the remaining function of $y$ by matching $\partial_y\Phi=N$.

Example: $(2x+y)dx+(x+2y)dy=0$ is exact, with potential $\Phi=x^2+xy+y^2$. Hence solutions satisfy $x^2+xy+y^2=C$. Exactness is the differential-form version of a [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Konservatives Vektorfeld|conservative field]].
