---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Extrema mehrerer Variablen, critical point, local extrema in Rn]
tags: [analysis]
---
# Lokale Extrema im $\mathbb R^n$ (local extrema)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/critical-points/)

Bei einer inneren lokalen Extremstelle muss die Steigung in jeder Richtung verschwinden. Die Hesse-Matrix zeigt danach, ob der Punkt wie eine Schüssel, ein Hügel oder ein Sattel aussieht.

## Notwendige Bedingung
Ist $f$ differenzierbar und hat $f$ im Inneren bei $x_0$ ein lokales Extremum, dann

$$
\nabla f(x_0)=0.
$$

Solche Punkte heißen stationär. Auch Nichtdifferenzierbarkeitsstellen müssen als Kandidaten geprüft werden.

## Hesse-Test
Ist $f$ zweimal stetig differenzierbar und $\nabla f(x_0)=0$:

- Hesse-Matrix positiv definit: striktes lokales Minimum.
- negativ definit: striktes lokales Maximum.
- indefinit: Sattelpunkt, kein Extremum.
- nur semidefinit: Test ohne Entscheidung.

## Beispiel
Für $f(x,y)=x^2-y^2$ ist $\nabla f(0,0)=0$, aber die Hesse-Matrix $\begin{pmatrix}2&0\\0&-2\end{pmatrix}$ ist indefinit. Entlang der $x$-Achse wächst $f$, entlang der $y$-Achse fällt sie: Sattelpunkt.

Die Hesse-Matrix tritt auch im quadratischen Term der [[Taylorformel im Rn]] auf; ihre Symmetrie folgt unter den passenden Voraussetzungen aus [[Satz von Schwarz]].

## Globales Minimum
Auf einer kompakten Menge nimmt eine stetige Funktion globale Maxima und Minima an: [[Kompaktheit]]. Bei Nebenbedingungen braucht man Lagrange-Multiplikatoren: [[Extrema unter Nebenbedingungen]].

## Typischer Fehler
Aus $\nabla f=0$ direkt auf ein Extremum schließen. Stationäre Punkte können Sattelpunkte sein.
