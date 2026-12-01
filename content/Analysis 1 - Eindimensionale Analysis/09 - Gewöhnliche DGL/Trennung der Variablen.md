---
fach: Analysis
semester: 1
kapitel: "09 - Gewöhnliche DGL"
aliases: [separable differential equation, separierbare DGL]
tags: [analysis]
---
# Trennung der Variablen (separation of variables)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/ode/)

Bei einer separierbaren Differentialgleichung stehen alle $y$-Terme auf einer und alle $x$-Terme auf der anderen Seite. Dann wird die Gleichung durch Integrieren gelöst.

## Form und Rezept
Für $y'=g(x)h(y)$:

1. Falls $h(y)\ne0$, umstellen: $\frac{y'}{h(y)}=g(x)$.
2. Integrieren: $\int\frac{dy}{h(y)}=\int g(x)\,dx$.
3. Anfangsbedingung einsetzen und nach der Lösung auflösen, wenn möglich.

Nullstellen von $h$ liefern zusätzlich konstante Lösungen, die beim Teilen durch $h(y)$ verloren gehen können.

## Beispiel
Löse $y'=y$, $y(0)=2$:

$$
\frac{dy}{y}=dx\quad\Rightarrow\quad \ln|y|=x+C
\quad\Rightarrow\quad y=Ce^x.
$$

Aus $y(0)=2$ folgt $C=2$, also $y(x)=2e^x$.

## Probe
Einsetzen: $y'=2e^x=y$ und $y(0)=2$. Damit erfüllt die Lösung Gleichung und Anfangswert.

## Typische Fehler
- Beim Teilen durch einen Ausdruck mögliche konstante Lösungen übersehen.
- Die Integrationskonstante nicht einsetzen oder falsches Vorzeichen beim Umstellen.
- Die Anfangsbedingung nur auf einen Teil der allgemeinen Lösung anwenden.
