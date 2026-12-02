---
fach: Analysis
semester: 1
kapitel: "Theorem collection"
aliases: [All theorems in Analysis 1, Analysis 1 theorem list]
tags: [analysis, theorem-collection, english]
language: en
---
# Theorem collection — Analysis 1

This page gathers the theorems, criteria, and main consequences from the Analysis 1 topics. Each statement includes its assumptions; linked notes provide explanations and examples. For the course map, see [[English/Analysis 1 - Eindimensionale Analysis/Analysis 1 - Überblick|Analysis 1 overview]] and [[English/Analysis 1 - Eindimensionale Analysis/Zusammenhang Analysis 1|How the Analysis 1 topics fit together]].

## 01 · Foundations and completeness

### Completeness of the real numbers

Every nonempty, bounded-above subset $A\subseteq\mathbb R$ has a least upper bound $\sup A\in\mathbb R$. Dually, every nonempty bounded-below set has an infimum. This completeness principle underlies many limit theorems, including monotone convergence. See [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Supremum und Infimum|Supremum and infimum]].

### Mathematical induction

If a statement $P(n_0)$ holds and, for every $n\ge n_0$, $P(n)$ implies $P(n+1)$, then $P(n)$ holds for every $n\ge n_0$. See [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Vollständige Induktion|Mathematical induction]].

### Countability

$\mathbb Z$ and $\mathbb Q$ are countable, while $\mathbb R$ is uncountable. Thus the rationals can be dense in the real line even though most real numbers are irrational. See [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Abzählbarkeit|Countability]].

### Inverse functions

A map $f:X\to Y$ has an inverse $f^{-1}:Y\to X$ exactly when it is bijective. Injectivity gives uniqueness of preimages; surjectivity gives their existence. See [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Injektiv, surjektiv, bijektiv|Injective, surjective, and bijective maps]].

## 02 · Sequences

### Uniqueness and limit laws

A convergent sequence has a unique limit and is bounded. If $a_n\to a$ and $b_n\to b$, then

$$
a_n+b_n\to a+b,\qquad a_nb_n\to ab.
$$

If $b\ne0$, then $b_n\ne0$ eventually and $a_n/b_n\to a/b$. See [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Konvergenz einer Folge|Convergence of a sequence]].

### Cauchy criterion

In $\mathbb R$ and $\mathbb C$, a sequence converges exactly when it is Cauchy:

$$
\forall\varepsilon>0\ \exists N\ \forall m,n>N:\ |a_n-a_m|<\varepsilon.
$$

Completeness of the number system matters; the converse can fail in $\mathbb Q$. See [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Cauchy-Folge|Cauchy sequences]].

### Monotone convergence theorem

Every increasing real sequence that is bounded above converges to the supremum of its terms. Every decreasing sequence bounded below converges to their infimum. See [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Monotone Folge|Monotone sequences]].

### Bolzano–Weierstrass theorem

Every bounded sequence in $\mathbb R^d$ has a convergent subsequence. The original sequence itself need not converge. See [[English/Analysis 1 - Eindimensionale Analysis/02 - Folgen/Häufungspunkt und Bolzano-Weierstraß|Bolzano–Weierstrass theorem]].

## 03 · Series and power series

### Necessary condition for series convergence

If $\sum_{n=1}^{\infty}a_n$ converges, then $a_n\to0$. The converse is false: the harmonic series $\sum 1/n$ diverges. See [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|Series]].

### Geometric series

For $|q|<1$,

$$
\sum_{n=0}^{\infty}q^n=\frac1{1-q}.
$$

For $|q|\ge1$, the series diverges. See [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|Series]].

### Convergence tests

- **Comparison:** If eventually $0\le a_n\le b_n$ and $\sum b_n$ converges, then $\sum a_n$ converges. If eventually $0\le b_n\le a_n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.
- **Ratio test:** If $L=\lim |a_{n+1}/a_n|$ exists, the series converges absolutely for $L<1$ and diverges for $L>1$. The test is inconclusive when $L=1$.
- **Root test:** The same conclusions hold for $L=\limsup_{n\to\infty}\sqrt[n]{|a_n|}$.
- **Alternating-series test:** If $a_n\ge0$, decreases monotonically, and tends to zero, then $\sum(-1)^na_n$ converges. The remainder after $N$ terms has magnitude at most $a_{N+1}$.
- **Integral test:** If $f$ is positive and decreasing, then $\sum f(n)$ and $\int_1^\infty f(x)\,dx$ either both converge or both diverge.

See [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Konvergenzkriterien für Reihen|Series convergence tests]].

### Absolute convergence

If $\sum |a_n|<\infty$, then $\sum a_n$ converges. An absolutely convergent real or complex series may be rearranged arbitrarily without changing its sum. See [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Absolute Konvergenz|Absolute convergence]].

### Power-series theorem

For $\sum_{n=0}^{\infty}a_n(x-x_0)^n$, there is a radius $R\in[0,\infty]$: the series converges absolutely when $|x-x_0|<R$ and diverges when $|x-x_0|>R$. Boundary points must be checked separately. Inside the radius, term-by-term differentiation and integration are valid and preserve the radius. In general,

$$
\frac1R=\limsup_{n\to\infty}\sqrt[n]{|a_n|}.
$$

See [[English/Analysis 1 - Eindimensionale Analysis/03 - Reihen/Potenzreihe|Power series]].

## 04 · Continuity

### Sequential criterion and algebra of continuous functions

A function $f$ is continuous at $x_0$ exactly when every sequence $x_n\to x_0$ satisfies $f(x_n)\to f(x_0)$. Sums, products, and compositions of continuous functions are continuous; quotients are continuous where the denominator is nonzero. See [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|Continuity]].

### Intermediate value theorem

If $f:[a,b]\to\mathbb R$ is continuous and $y$ lies between $f(a)$ and $f(b)$, then some $c\in[a,b]$ satisfies $f(c)=y$. In particular, a sign change at the endpoints guarantees a zero. See [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Zwischenwertsatz|Intermediate value theorem]].

### Extreme value theorem

If $f:[a,b]\to\mathbb R$ is continuous, it attains both a minimum and a maximum on $[a,b]$. Closed, bounded endpoints and continuity are essential. See [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|Extreme value theorem]].

### Heine–Cantor theorem

Every continuous function on a compact interval $[a,b]$ is uniformly continuous: for each $\varepsilon>0$, one $\delta>0$ works throughout the interval. See [[English/Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Gleichmäßige Stetigkeit|Uniform continuity]].

### Continuity and Riemann integrability

Every continuous function on a closed, bounded interval is Riemann integrable. The converse is false: a bounded step function can be integrable but discontinuous. See [[English/Analysis 1 - Eindimensionale Analysis/Zusammenhang Stetig, differenzierbar, integrierbar|Continuity, differentiability, and integrability]].

## 05 · Differentiability and extrema

### Differentiability implies continuity

If $f$ is differentiable at $x_0$, then it is continuous there. The converse does not hold in general. See [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Differenzierbarkeit|Differentiability]].

### Rolle's theorem and the mean value theorem

If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then some $c\in(a,b)$ satisfies

$$
f'(c)=\frac{f(b)-f(a)}{b-a}.
$$

When $f(a)=f(b)$, Rolle's theorem gives $f'(c)=0$. Consequences include: $f'=0$ on an interval implies $f$ is constant; $f'\ge0$ implies $f$ is increasing; and $|f'|\le L$ implies $|f(y)-f(x)|\le L|y-x|$. See [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Mittelwertsatz|Mean value theorem]].

### Fermat's theorem and the second-derivative test

If a differentiable function has a local extremum at an interior point $x_0$, then $f'(x_0)=0$. If also $f'(x_0)=0$ and $f''(x_0)>0$, there is a strict local minimum; if $f''(x_0)<0$, a strict local maximum. When $f''(x_0)=0$, the test is inconclusive. See [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Lokale Extrema|Local extrema]].

### Derivative criteria for convexity

On an interval, a differentiable function is convex exactly when $f'$ is nondecreasing. If $f$ is twice differentiable, $f''\ge0$ throughout the interval is sufficient; $f''>0$ implies strict convexity. Every local minimum of a convex function is global. See [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Konvexität|Convexity]].

### l’Hôpital's rule

For a limit $f(x)/g(x)$ of type $0/0$, suppose $f,g$ are differentiable in a punctured neighborhood, $g'\ne0$, and $\lim f'(x)/g'(x)=L$ exists (possibly $L=\pm\infty$). Under the usual one-sided or two-sided limit assumptions,

$$
\lim_{x\to x_0}\frac{f(x)}{g(x)}=L.
$$

An analogous version applies to $\infty/\infty$ and limits at infinity. See [[English/Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Regel von L'Hospital|l’Hôpital's rule]].

## 06 · Integration

### Riemann integral properties

For an integrable function and $a\le c\le b$,

$$
\int_a^b f=-\int_b^a f,\qquad
\int_a^c f+\int_c^b f=\int_a^b f.
$$

If $f\le g$, then $\int_a^b f\le\int_a^b g$. Contributions below the axis count negatively. See [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Riemann-Integral|Riemann integral]].

### Fundamental theorem of calculus

If $f$ is continuous and $F(x)=\int_a^x f(t)\,dt$, then $F'(x)=f(x)$. Conversely, if $F'=f$ on $[a,b]$, then

$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

Any two antiderivatives of the same function on an interval differ by a constant. See [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Hauptsatz der Differential- und Integralrechnung|Fundamental theorem of calculus]].

### Substitution and integration by parts

The chain and product rules give

$$
\int f(g(x))g'(x)\,dx=\int f(u)\,du,\qquad
\int u\,v'\,dx=uv-\int u'v\,dx.
$$

See [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Integrationsmethoden|Integration techniques]].

### Improper integrals and the $p$-test

An improper integral is defined as a limit and converges exactly when that limit exists finitely. For real $p$,

$$
\int_1^\infty x^{-p}\,dx
\quad\text{converges exactly when }p>1.
$$

An interior singularity must be split into separate one-sided integrals, each of which must converge. See [[English/Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Uneigentliches Integral|Improper integrals]].

## 07 · Taylor, function, and Fourier series

### Taylor's theorem with remainder

If $f$ is $(n+1)$ times continuously differentiable between $x_0$ and $x$, some $\xi$ between these points satisfies

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}.
$$

See [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Taylorentwicklung|Taylor expansion]].

### Uniform convergence

The uniform limit of continuous functions is continuous. On a compact interval, under the usual integrability assumptions, uniform convergence permits exchanging the limit and the integral. Derivatives cannot be interchanged without additional hypotheses. See [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Gleichmäßige Konvergenz|Uniform convergence]].

### Fourier-series convergence

For a piecewise smooth periodic function, its Fourier series converges to the function value at every continuity point. At a jump, it converges to the average of the left- and right-hand limits. See [[English/Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Fourierreihe|Fourier series]].

## 08 · Ordinary differential equations

### Banach fixed-point theorem

Let $(X,d)$ be complete, and let $T:X\to X$ be a contraction: $d(Tx,Ty)\le qd(x,y)$ for some $q<1$. Then $T$ has exactly one fixed point $x^*$, and for every starting value, the iteration $x_{n+1}=T(x_n)$ converges to $x^*$. See [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Banachscher Fixpunktsatz|Banach fixed-point theorem]].

### Picard–Lindelöf theorem

For the initial-value problem $y'=F(x,y)$, $y(x_0)=y_0$, if $F$ is continuous near $(x_0,y_0)$ and locally Lipschitz in $y$, then the problem has exactly one solution on a sufficiently small interval around $x_0$. Continuity alone does not guarantee uniqueness. See [[English/Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Satz von Picard-Lindelöf|Picard–Lindelöf theorem]].
