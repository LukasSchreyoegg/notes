---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Richtungsableitung, Directional derivatives]
tags: [analysis, english]
language: en
---
# Directional derivatives
A directional derivative asks for the instantaneous change of a function when we move from a point in one chosen direction. It extends the idea of a one-dimensional slope to a multivariable setting.

For a unit vector $v$, define
$$D_v f(a)=\lim_{h\to0}\frac{f(a+hv)-f(a)}{h}.$$
If $f$ is differentiable, then $D_v f(a)=\nabla f(a)\cdot v$. For $f(x,y)=x^2+y^2$ at $(1,0)$, the gradient is $(2,0)$, so the directional derivative along $v=(\cos\theta,\sin\theta)$ equals $2\cos\theta$.

The formula through the gradient depends on total differentiability. A function may have directional derivatives in every direction and still fail to have one linear approximation valid in all directions. Compare [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Totale Ableitung|total differentiability]] and [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Gradient|the gradient]].
