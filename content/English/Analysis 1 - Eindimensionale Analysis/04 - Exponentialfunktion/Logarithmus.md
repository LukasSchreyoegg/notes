---
fach: Analysis
semester: 1
kapitel: "04 - Exponential function"
aliases: [Logarithmus, logarithm, natural logarithm]
tags: [analysis, english]
language: en
---
# Logarithm

The logarithm answers the inverse question to exponentiation: which exponent produces a given positive number?

## Natural logarithm
The natural logarithm $\ln x$ is the inverse of $e^x$, so
$$
\ln(e^x)=x,\qquad e^{\ln x}=x\quad(x>0).
$$
Differentiating gives
$$
\frac{d}{dx}\ln x=\frac1x.
$$
Equivalently, $\ln x=\int_1^x\frac{dt}{t}$ for $x>0$.

## Product rule
Because the exponential turns sums into products, the logarithm turns products into sums:
$$
\ln(xy)=\ln x+\ln y,\qquad
\ln(x^r)=r\ln x
$$
for positive $x,y$.

The logarithm is defined only for positive real inputs. It is useful for solving exponential equations, measuring relative growth, and integrating reciprocal expressions.

**Typical mistake:** apply logarithm laws to negative real inputs or write $\ln(x+y)=\ln x+\ln y$.
