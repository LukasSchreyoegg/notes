---
fach: Analysis
semester: 2
kapitel: "01 - Metrische Räume"
aliases: [Rand einer Menge, Inneres, Abschluss, boundary interior closure]
tags: [analysis]
---
# Rand, Inneres und Abschluss (boundary, interior, closure)

Inneres, Abschluss und Rand zerlegen die Beziehung einer Menge zu ihrer Umgebung. Sie werden über offene Kugeln beschrieben.

## Definition
Für $A\subseteq X$ in einem metrischen Raum:

- **Inneres $A^\circ$:** Punkte, um die es eine Kugel gibt, die ganz in $A$ liegt.
- **Abschluss $\overline A$:** Punkte, deren jede Kugel $A$ trifft; gleichwertig Grenzwerte von Folgen aus $A$.
- **Rand $\partial A$:** Punkte, deren jede Kugel sowohl $A$ als auch das Komplement trifft.

Es gilt $\partial A=\overline A\setminus A^\circ$ und $\overline A=A^\circ\cup\partial A$.

## Beispiel
Für $A=(0,1)\subset\mathbb R$:

$$
A^\circ=(0,1),\qquad \overline A=[0,1],\qquad \partial A=\{0,1\}.
$$

Der Rand muss nicht zur Menge gehören. Für $[0,1]$ sind Inneres und Abschluss gleich, der Rand bleibt $\{0,1\}$.

## Zusammenhang
$A$ ist offen genau dann, wenn $A=A^\circ$; abgeschlossen genau dann, wenn $A=\overline A$. Siehe [[Offene und abgeschlossene Mengen]]. Kompaktheit lässt sich über Überdeckungen oder Folgen formulieren: [[Kompaktheit]].

## Intuition
Inneres = sicher drin; Abschluss = drin oder beliebig nahe dran; Rand = man kann beliebig nahe von innen und außen kommen.
