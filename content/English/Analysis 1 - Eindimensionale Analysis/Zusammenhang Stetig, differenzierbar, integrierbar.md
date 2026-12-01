---
fach: Analysis
semester: 1
kapitel: "Connections"
aliases: [Zusammenhang Stetig, differenzierbar, integrierbar, continuity differentiability integrability]
tags: [analysis, connections, english]
language: en
---
# How are continuity, differentiability, and integrability connected?

These properties describe three different kinds of regularity: whether values match their limits, whether there is a local linear slope, and whether values can be accumulated by an integral.

## The implications
- **Differentiable implies continuous.** A local linear approximation forces the function values to approach the function value.
- **Continuous does not imply differentiable.** The function $|x|$ is continuous at zero but has a corner there.
- **Continuous on a closed, bounded interval implies Riemann integrable.** Continuity prevents the function from oscillating too wildly for upper and lower sums to meet.
- **Integrable does not imply continuous.** A step function has a jump and is still integrable.
- **Bounded does not imply integrable.** The indicator of the rationals on an interval is bounded but discontinuous everywhere and is not Riemann integrable.

## Why these ideas connect
A derivative is defined by a limit, so limits are the foundation for differentiability. The [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Hauptsatz der Differential- und Integralrechnung|fundamental theorem of calculus]] then links derivatives to integrals: if $f$ is continuous, the accumulated function
$$
F(x)=\int_a^x f(t)\,dt
$$
satisfies $F'(x)=f(x)$.

The regularity assumptions matter. Continuity guarantees this clean derivative for the accumulated function; more general integrable functions need not behave as nicely at every point.

## A shared example
For $f(x)=x^2$ on $[0,1]$, the function is continuous and differentiable, and its Riemann integral is
$$
\int_0^1x^2\,dx=\frac13.
$$
The derivative $2x$ gives its local slope, while the integral sums its signed area.

## How to use the connection
When evaluating a limit, derivative, or integral, check the exact assumptions first. Continuity, differentiability, and integrability overlap, but none of them can be substituted for another without a theorem.

German version: [[Analysis 1 - Eindimensionale Analysis/Zusammenhang Stetig, differenzierbar, integrierbar|German version]]
