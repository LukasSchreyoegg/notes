---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Konservatives Vektorfeld, Conservative vector fields]
tags: [analysis, english]
language: en
---
# Conservative vector fields
A vector field $F$ is conservative if there is a scalar potential $\phi$ with $F=\nabla\phi$. The field then describes the slope of a potential, and its work along a path is
$$\int_\gamma F\cdot dr=\phi(\gamma(b))-\phi(\gamma(a)).$$
So the result depends only on the endpoints, not on the route.

For example, $F(x,y)=(2x,2y)$ is the gradient of $\phi=x^2+y^2$. Its integral around any closed loop is zero. In a simply connected planar domain, a continuously differentiable field with zero scalar curl is conservative; holes in the domain can invalidate the converse.

The differential quantities divergence and curl help identify field behavior. The [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Poincaré-Lemma|Poincaré lemma]] explains why local curl-free behavior yields a potential, while topology controls whether one potential works globally.
