---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Richtungsableitung, directional derivative]
tags: [analysis]
---
# Richtungsableitung (directional derivative)

Die Richtungsableitung beschreibt die momentane Änderung einer Funktion, wenn man sich von einem Punkt aus in eine festgelegte Richtung bewegt.

## Definition
Für einen Richtungsvektor $v$:

$$
D_vf(x_0)=\lim_{t\to0}\frac{f(x_0+tv)-f(x_0)}t,
$$

sofern der Grenzwert existiert. Ist $v$ ein Einheitsvektor, misst die Ableitung die Änderung pro Längeneinheit.

## Beziehung zur totalen Ableitung
Ist $f$ total differenzierbar, dann

$$
D_vf(x_0)=Df(x_0)v.
$$

Für $f:\mathbb R^n\to\mathbb R$ gilt $D_vf=\nabla f\cdot v$. Die partielle Ableitung ist der Spezialfall $v=e_i$: [[Partielle Ableitung]].

## Vorsicht: alle Richtungen einzeln reichen nicht
Eine Funktion kann in jeder Richtung eine Richtungsableitung besitzen und trotzdem nicht total differenzierbar sein. Totale Differenzierbarkeit verlangt eine gemeinsame lineare Näherung für alle Richtungen zugleich: [[Totale Ableitung]].

## Beispiel
Für $f(x,y)=x^2+y^2$ und $v=(1,0)$ bei $(a,b)$ ist $D_vf(a,b)=2a$. In Richtung $(0,1)$ ist die Änderung $2b$.

## Intuition
Auf einer Höhenkarte ist die Richtungsableitung die Steigung entlang eines gewählten Weges. Die steilste Richtung zeigt der Gradient: [[Gradient]].
