---
fach: Analysis
semester: 1
kapitel: "07 - Integralrechnung"
aliases: [Riemann-Integral, Riemann integral, bestimmtes Integral]
tags: [analysis]
---
# Riemann-Integral (Riemann integral)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/integral/)

Das bestimmte Integral sammelt die Beiträge $f(x)\,dx$ über ein Intervall. Geometrisch ist es die vorzeichenbehaftete Fläche zwischen Graph und $x$-Achse.

![[Riemann_Integral_Flaeche.svg]]

## Definition als Grenzwert
Zerlege $[a,b]$ in Teilintervalle mit Breiten $\Delta x_i$ und wähle je einen Punkt $\xi_i$ darin. Für eine stetige Funktion konvergieren die Riemann-Summen

$$
\sum_i f(\xi_i)\,\Delta x_i
$$

bei immer feineren Zerlegungen gegen denselben Wert. Dieser Grenzwert ist $\int_a^b f(x)\,dx$.

## Vorzeichen und Eigenschaften
- Oberhalb der $x$-Achse zählt Fläche positiv, darunter negativ.
- $\int_a^b f=-\int_b^a f$ und $\int_a^c f+\int_c^b f=\int_a^b f$.
- Für $f\le g$ gilt $\int_a^b f\le\int_a^b g$ (bei $a\le b$).
- Ist $f$ stetig, ist sie Riemann-integrierbar.

## Beispiel
Die Fläche unter $f(x)=x$ von $0$ bis $1$ ergibt $\int_0^1x\,dx=\frac12$.

Wie man das Integral über eine Stammfunktion berechnet, erklärt der [[Hauptsatz der Differential- und Integralrechnung]]. Bei unbeschränkten Intervallen braucht man Grenzwerte: [[Uneigentliches Integral]].

## Typischer Fehler
Das Integral immer als geometrische Fläche lesen. Unterhalb der Achse zählt es negativ; für die gesamte Fläche verwendet man $\int |f(x)|\,dx$.
