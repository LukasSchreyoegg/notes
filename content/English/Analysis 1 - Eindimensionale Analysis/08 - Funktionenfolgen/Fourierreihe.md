---
fach: Analysis
semester: 1
kapitel: "08 - Sequences of functions"
aliases: [Fourierreihe, Fourier series]
tags: [analysis, english]
language: en
---
# Fourier series


> **Matching interactive visualization:** [Open visualization ↗](https://lukasschreyoegg.github.io/analysis-visualizations/vector-calculus/fourier/)

A Fourier series represents a periodic function as a sum of sine and cosine waves. It separates a complicated periodic signal into simple frequencies.

## Form for period $2\pi$
A Fourier series has the form
$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}
\bigl(a_n\cos(nx)+b_n\sin(nx)\bigr).
$$
The coefficients are projections onto the mutually orthogonal sine and cosine functions over one period.

For a piecewise smooth periodic function, the series converges at a jump to the average of the left and right limits. Stronger convergence claims require suitable conditions.

## Physical meaning
Each term is a harmonic. A vibrating string or sound wave can be analyzed by its frequency components, linking Fourier series to [[English/Experimentalphysik 1 - Mechanik/08 - Wellen/Stehende Welle|standing waves]] and [[English/Experimentalphysik 1 - Mechanik/08 - Wellen/Schallwellen|sound]].

Fourier expansions differ from [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Taylorentwicklung|Taylor expansions]]: Fourier uses global periodic building blocks, while Taylor uses local derivatives.

**Typical mistake:** expect smooth convergence at a jump. The limiting value there is the midpoint of the jump.
