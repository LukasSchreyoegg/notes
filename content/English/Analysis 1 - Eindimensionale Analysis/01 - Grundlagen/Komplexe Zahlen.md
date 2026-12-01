---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Komplexe Zahlen, complex numbers]
tags: [analysis, english]
language: en
---
# Complex numbers


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/complex-numbers/)

Complex numbers extend the real line so that equations such as $x^2=-1$ have solutions. They are especially useful for oscillations and periodic functions.

## Algebra and geometry
Write $z=x+iy$ with $x,y\in\mathbb R$ and $i^2=-1$. The conjugate is $\bar z=x-iy$, and the modulus is
$$
|z|=\sqrt{x^2+y^2},\qquad z\bar z=|z|^2.
$$
Geometrically, $z$ is a point in the plane; multiplication rotates and scales.

In polar form, $z=re^{i\varphi}$, where Euler’s formula gives
$$
e^{i\varphi}=\cos\varphi+i\sin\varphi.
$$
This packages sine and cosine into one exponential expression, which simplifies [[English/Analysis 1 - Eindimensionale Analysis/04 - Exponentialfunktion/Trigonometrische Funktionen|trigonometric functions]] and harmonic motion.

**Typical mistake:** compare complex numbers using an ordinary order such as $<$; the complex plane has no order compatible with its arithmetic.
