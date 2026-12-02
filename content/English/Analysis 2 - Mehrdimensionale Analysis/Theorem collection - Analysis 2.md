---
fach: Analysis
semester: 2
kapitel: "Theorem collection"
aliases: [All theorems in Analysis 2, Analysis 2 theorem list]
tags: [analysis, theorem-collection, english]
language: en
---
# Theorem collection — Analysis 2

This page organizes the theorems, criteria, and main consequences of multivariable analysis by topic. The assumptions and limits of each result are stated alongside it. For explanations and examples, follow the linked notes; for the course map see [[English/Analysis 2 - Mehrdimensionale Analysis/Analysis 2 - Überblick|Analysis 2 overview]] and [[English/Analysis 2 - Mehrdimensionale Analysis/Zusammenhang Analysis 2|How the Analysis 2 topics fit together]].

## 01 · Metric spaces and compactness

### Sequential criterion for closed sets

A subset $F$ of a metric space is closed exactly when it contains the limit of every convergent sequence in $F$. A set is open when each of its points has an open ball contained in the set. Arbitrary unions and finite intersections of open sets are open; arbitrary intersections and finite unions of closed sets are closed. See [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Offene und abgeschlossene Mengen|Open and closed sets]].

### Compactness in metric spaces

For a subset of a metric space, the following are equivalent:

- Every open cover has a finite subcover.
- Every sequence in the set has a convergent subsequence whose limit is also in the set.

### Heine–Borel theorem

For $K\subseteq\mathbb R^n$,

$$
K\text{ is compact}\quad\Longleftrightarrow\quad K\text{ is closed and bounded}.
$$

This characterization holds in $\mathbb R^n$, not in arbitrary metric spaces. See [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Kompaktheit|Compactness]].

### Consequences of compactness and continuity

The continuous image of a compact set is compact. A continuous real-valued function on a **nonempty** compact set is bounded and attains its maximum and minimum. Every continuous function on a compact metric space is uniformly continuous. See [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Kompaktheit|Compactness]] and [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Gleichmäßige Stetigkeit|Heine–Cantor theorem]].

### Connectedness

The continuous image of a connected set is connected. The connected subsets of $\mathbb R$ are exactly the intervals; path-connectedness implies connectedness. This gives the intermediate value theorem for continuous functions on intervals. See [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Zusammenhängende Menge|Connected sets]].

### Sequential criterion for continuity

A map between metric spaces is continuous at $x_0$ exactly when every sequence $x_n\to x_0$ satisfies $f(x_n)\to f(x_0)$. Continuous maps preserve compactness and connectedness, and compositions of continuous maps are continuous. See [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Stetigkeit in metrischen Räumen|Continuity in metric spaces]].

## 02 · Normed spaces

### Equivalent norms

Two norms on the same vector space are equivalent if constants $c,C>0$ exist such that

$$
c\|x\|_a\le\|x\|_b\le C\|x\|_a\qquad\text{for all }x.
$$

Equivalent norms give the same convergent sequences, open and closed sets, and continuous maps. All norms on a finite-dimensional vector space are equivalent. See [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Äquivalenz von Normen|Equivalent norms]].

### Operator norm

For a linear map $A$ between normed spaces,

$$
\|A\|=\sup_{x\ne0}\frac{\|Ax\|}{\|x\|}.
$$

$A$ is bounded exactly when $\|A\|<\infty$; bounded linear maps are continuous. Compositions satisfy $\|AB\|\le\|A\|\,\|B\|$. In finite dimensions every linear map is continuous. See [[English/Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Operatornorm|Operator norm]].

## 03 · Differential calculus in $\mathbb R^n$

### Total differentiability

If $f$ is totally differentiable at $x_0$, there is a linear map $Df(x_0)$ such that

$$
f(x_0+h)=f(x_0)+Df(x_0)h+o(\|h\|).
$$

Total differentiability implies continuity. Continuous partial derivatives in a neighborhood are a sufficient condition for total differentiability. The mere existence of partial or directional derivatives is not enough in general. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Totale Ableitung|Total derivative]].

### Chain rule and Jacobian

For differentiable maps $f:\mathbb R^n\to\mathbb R^m$ and $g:\mathbb R^m\to\mathbb R^p$,

$$
D(g\circ f)(x)=Dg(f(x))\,Df(x).
$$

In coordinates, $J_{g\circ f}(x)=J_g(f(x))J_f(x)$. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobian and chain rule]].

### Directional derivatives and the gradient

If $f$ is totally differentiable, then for every direction $v$,

$$
D_vf(x)=Df(x)v.
$$

For a scalar-valued function in Euclidean space, $D_vf(x)=\nabla f(x)\cdot v$. Among unit directions, the slope is at most $\|\nabla f(x)\|$ and reaches that value along the gradient direction when the gradient is nonzero. At a regular level set, the gradient is normal to the surface. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Gradient|Gradient]] and [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Richtungsableitung|Directional derivative]].

### Schwarz's theorem

If the second partial derivatives of a function are continuous in a neighborhood, mixed second partial derivatives may be interchanged:

$$
\frac{\partial^2 f}{\partial x_i\,\partial x_j}
=\frac{\partial^2 f}{\partial x_j\,\partial x_i}.
$$

The mere existence of both derivatives at one point is not sufficient in general. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Satz von Schwarz|Schwarz's theorem]].

### Taylor formula in $\mathbb R^n$

For twice continuously differentiable $f$, locally

$$
f(x_0+h)=f(x_0)+\nabla f(x_0)\cdot h
+\frac12h^TH_f(x_0)h+o(\|h\|^2),
$$

where $H_f$ is the Hessian. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Taylorformel im Rn|Taylor formula in $\mathbb R^n$]].

### Necessary condition and Hessian test for extrema

If a differentiable function has a local extremum at an interior point $x_0$, then $\nabla f(x_0)=0$. If $f$ is twice continuously differentiable and its gradient vanishes there:

- Positive definite Hessian: strict local minimum.
- Negative definite Hessian: strict local maximum.
- Indefinite Hessian: saddle point, so no local extremum.
- Semidefinite Hessian: the test is inconclusive.

A continuous function on a compact set attains its global maximum and minimum. See [[English/Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Lokale Extrema im Rn|Local extrema in $\mathbb R^n$]].

## 04 · Curve integrals and vector calculus

### Arc length

For a $C^1$ curve $\gamma:[a,b]\to\mathbb R^n$, its length is

$$
L(\gamma)=\int_a^b\|\gamma'(t)\|\,dt.
$$

A reparametrization that traverses the same path once in the same direction does not change its length. See [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Kurve und Bogenlänge|Curves and arc length]].

### Fundamental theorem for line integrals of conservative fields

If $F=\nabla\phi$ and $\gamma$ is a piecewise smooth path from $A$ to $B$, then

$$
\int_\gamma F\cdot dr=\phi(B)-\phi(A).
$$

The integral depends only on the endpoints; in particular, every closed-curve integral is zero. See [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Konservatives Vektorfeld|Conservative vector fields]].

### Poincaré lemma

On a star-shaped domain, every sufficiently smooth curl-free vector field is conservative: $\operatorname{curl}F=0$ implies $F=\nabla\phi$. In two dimensions, for $F=(P,Q)$, the condition is

$$
\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.
$$

On domains with holes, curl-free alone need not guarantee a global potential. See [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Poincaré-Lemma|Poincaré lemma]].

### Potential and curl

For a sufficiently smooth gradient field, $\operatorname{curl}(\nabla\phi)=0$. The converse requires suitable topology, such as the conditions of the Poincaré lemma. See [[English/Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Divergenz und Rotation|Divergence and curl]].

## 05 · Inverse and implicit functions, constraints

### Inverse function theorem

Let $f:U\to\mathbb R^n$ be continuously differentiable, with $U$ open and $\det J_f(x_0)\ne0$. Then there are neighborhoods of $x_0$ and $f(x_0)$ on which $f$ is bijective and has a continuously differentiable local inverse. It satisfies

$$
J_{f^{-1}}(f(x_0))=J_f(x_0)^{-1}.
$$

The result is local; it does not automatically imply global invertibility. See [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über die Umkehrfunktion|Inverse function theorem]].

### Implicit function theorem

Let $F:\mathbb R^n\times\mathbb R^k\to\mathbb R^k$ be continuously differentiable, $F(x_0,y_0)=0$, and suppose $D_yF(x_0,y_0)$ is invertible. Then the equation can locally be solved uniquely as $y=g(x)$, where $g$ is continuously differentiable and

$$
Dg(x)=-\bigl(D_yF(x,g(x))\bigr)^{-1}D_xF(x,g(x)).
$$

See [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über implizite Funktionen|Implicit function theorem]].

### Regular level-set theorem

If $F:\mathbb R^n\to\mathbb R^m$ has rank $m$ at every point of the level set $F^{-1}(0)$, then that set is locally a submanifold of dimension $n-m$. See [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Untermannigfaltigkeit|Submanifolds]].

### Tangent and normal spaces

At a regular point $p$ of the level set $M=\{x:F(x)=0\}$,

$$
T_pM=\ker DF(p),\qquad N_pM=(T_pM)^\perp.
$$

For a scalar constraint $g(x)=0$, $\nabla g(p)$ is a normal vector. See [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Tangentialraum und Normalraum|Tangent and normal spaces]].

### Lagrange multipliers

At an extremum of $f$ subject to the regular constraint $g(x)=0$,

$$
\nabla f(x)=\lambda\nabla g(x)
$$

for some multiplier $\lambda$. With several regular constraints $g_i(x)=0$, $\nabla f(x)=\sum_i\lambda_i\nabla g_i(x)$. These are necessary candidate conditions, not an automatic proof of a global extremum. See [[English/Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Extrema unter Nebenbedingungen|Constrained extrema]].

## 06 · Differential equations and calculus of variations

### Exactness criterion for differential forms

On a simply connected domain, a sufficiently smooth form $M(x,y)\,dx+N(x,y)\,dy$ is exact if

$$
\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.
$$

If $\Phi_x=M$ and $\Phi_y=N$, its solution curves are $\Phi(x,y)=C$. Without suitable topology, equality of mixed partials alone need not give a global potential. See [[English/Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Exakte DGL|Exact differential equations]].

### Euler–Lagrange equation

For a functional

$$
J[y]=\int_a^b L(x,y,y')\,dx
$$

with fixed endpoints, every sufficiently smooth stationary curve satisfies

$$
\frac{\partial L}{\partial y}
-\frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right)=0.
$$

See [[English/Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Euler-Lagrange-Gleichung|Euler–Lagrange equation]].

### Isoperimetric constraint

For stationary solutions of $J[y]=\int_a^b L\,dx$ subject to $K[y]=\int_a^b G\,dx=c$, regularity conditions yield a constant multiplier $\lambda$. The curve then satisfies the Euler–Lagrange equation for the augmented integrand $L+\lambda G$. See [[English/Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Variationsrechnung mit Nebenbedingungen|Variational problems with constraints]].
