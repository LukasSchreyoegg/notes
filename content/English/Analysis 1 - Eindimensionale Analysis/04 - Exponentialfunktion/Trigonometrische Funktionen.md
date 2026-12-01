---
fach: Analysis
semester: 1
kapitel: "04 - Exponential function"
aliases: [Trigonometrische Funktionen, trigonometric functions]
tags: [analysis, english]
language: en
---
# Trigonometric functions

Sine and cosine describe periodic motion and rotations. The unit circle gives their geometry; derivatives and identities make them useful for calculus and physics.

## Unit-circle definition
For angle $x$, the point on the unit circle is $(\cos x,\sin x)$. Thus
$$
\cos^2x+\sin^2x=1.
$$
Both functions have period $2\pi$. Their derivatives are
$$
(\sin x)'=\cos x,\qquad (\cos x)'=-\sin x.
$$

## Why they model oscillations
A sinusoid repeats while remaining smooth. Its phase shifts the starting point, and its amplitude sets the maximum displacement. The complex identity
$$
e^{ix}=\cos x+i\sin x
$$
packages both functions into one expression and simplifies calculations.

This connects to [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Fourierreihe|Fourier series]], which build periodic functions from harmonics, and to physical [[English/Experimentalphysik 1 - Mechanik/07 - Schwingungen/Harmonischer Oszillator|oscillations]].

**Typical mistake:** use degrees in differentiation formulas derived for radians.
