---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [Stetigkeit zwischen metrischen Räumen, continuity in metric spaces]
tags: [analysis]
---
# Stetigkeit in metrischen Räumen (continuity in metric spaces)

Stetigkeit zwischen metrischen Räumen bedeutet, dass nahe Eingaben nahe Bilder erzeugen. Die Definition nutzt nur Abstände und funktioniert daher auch ohne Koordinaten.

## Definition
Für metrische Räume $(X,d_X)$ und $(Y,d_Y)$ ist $f:X\to Y$ stetig in $x_0$, wenn

$$
\forall\varepsilon>0\;\exists\delta>0\;\forall x\in X:
d_X(x,x_0)<\delta\Rightarrow d_Y(f(x),f(x_0))<\varepsilon.
$$

Stetig heißt stetig an jedem Punkt. Wie in $\mathbb R$, ist das gleichwertig zum Folgenkriterium: $x_n\to x_0$ impliziert $f(x_n)\to f(x_0)$.

## Gleichmäßige Stetigkeit
Gleichmäßig stetig heißt: Für jedes $\varepsilon$ funktioniert ein gemeinsames $\delta$ für alle Punkte $x_0$. Auf kompakten metrischen Räumen folgt dies aus Stetigkeit (Heine-Cantor).

## Rechenregeln und Folgen
Kompositionen stetiger Abbildungen sind stetig. Außerdem bildet eine stetige Funktion kompakte Mengen auf kompakte Mengen und zusammenhängende Mengen auf zusammenhängende Mengen ab.

Das verbindet Stetigkeit mit [[Kompaktheit]] und [[Zusammenhängende Menge]].

## Beispiel
Eine lineare Abbildung $A:\mathbb R^n\to\mathbb R^m$ ist stetig: $\|A(x-y)\|\le\|A\|\,\|x-y\|$, wobei $\|A\|$ die [[Operatornorm]] ist.

## Typischer Fehler
Stetigkeit ist relativ zu den gewählten Metriken. Verschiedene Abstände können unterschiedliche offene Mengen und damit unterschiedliche Stetigkeitsbegriffe erzeugen.
