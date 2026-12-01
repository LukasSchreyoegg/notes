---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Partielle Ableitung, Partial derivatives]
tags: [analysis, english]
language: en
---
# Partial derivatives
A partial derivative measures how a multivariable function changes when one coordinate moves while the others are held fixed. It is the first coordinate-level glimpse of a function's local behavior.

For $f:\mathbb R^n\to\mathbb R$, the derivative in coordinate $i$ at $a$ is
$$\frac{\partial f}{\partial x_i}(a)=\lim_{h\to0}\frac{f(a+h e_i)-f(a)}{h},$$
provided the limit exists. For example, if $f(x,y)=x^2y+\sin y$, then $f_x=2xy$ and $f_y=x^2+\cos y$.

Partials assemble into the [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobian matrix]]. They do not by themselves guarantee differentiability: directional behavior can still fail to fit one common linear approximation. The [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Totale Ableitung|total derivative]] is the stronger, coordinate-independent statement.

**Good practice:** when taking a partial derivative, explicitly keep every other variable constant.
