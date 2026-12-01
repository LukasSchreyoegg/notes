---
fach: Analysis
semester: 1
kapitel: "04 - Exponential function"
aliases: [Exponentialfunktion, exponential function]
tags: [analysis, english]
language: en
---
# Exponential function

The exponential function is the natural model for change proportional to the current amount. Its defining feature is that its rate of change equals its value.

## Definition and behavior
The natural exponential satisfies
$$
\frac{d}{dx}e^x=e^x,\qquad e^0=1.
$$
It is positive and increasing. It converts addition into multiplication:
$$
e^{x+y}=e^xe^y.
$$
For any base $a>0$, $a^x=e^{x\ln a}$, so exponential growth and decay have the same underlying function.

The exponential is the unique solution of $f'=f$ with $f(0)=1$. This makes it central to [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Lineare DGL|linear differential equations]] and models such as cooling or population growth.

For complex arguments, $e^{i\varphi}=\cos\varphi+i\sin\varphi$, linking growth notation to [[English/Analysis 1 - Eindimensionale Analysis/04 - Exponentialfunktion/Trigonometrische Funktionen|trigonometric functions]].

**Typical mistake:** confuse the base $e$ with a variable. The function is written $e^x$, with constant base.
