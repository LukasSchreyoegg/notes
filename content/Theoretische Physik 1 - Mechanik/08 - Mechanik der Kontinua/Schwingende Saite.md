---
fach: Theoretische Physik
semester: 2
kapitel: "08 - Mechanik der Kontinua"
aliases: [vibrating string, Wellengleichung der Saite]
tags: [theoretische-physik, mechanik, wellen]
---
# Schwingende Saite (vibrating string)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/waves/string/)

Eine gespannte Saite kann quer zu ihrer Ruhelage schwingen. Für kleine Auslenkungen breiten sich Störungen als Wellen aus; feste Enden erlauben nur bestimmte Normalmoden.

## Wellengleichung
Sei $y(x,t)$ die kleine Querauslenkung, $\mathcal T$ die konstante Saitenspannung und $\mu$ die Masse pro Länge. Ein kleines Saitenstück wird durch die Differenz der vertikalen Spannungskomponenten beschleunigt. Linearisiert ergibt sich
$$
\mu\frac{\partial^2y}{\partial t^2}=\mathcal T\frac{\partial^2y}{\partial x^2},\qquad
c=\sqrt{\frac{\mathcal T}{\mu}}.
$$
$c$ ist die Ausbreitungsgeschwindigkeit. Die Gleichung lässt sich als $y_{tt}=c^2y_{xx}$ schreiben.

## Saite mit festen Enden
Für $0<x<L$ und $y(0,t)=y(L,t)=0$ sind die räumlichen Moden
$$
X_n(x)=\sin\left(\frac{n\pi x}{L}\right),\qquad
\omega_n=\frac{n\pi c}{L},\qquad n=1,2,\ldots
$$
Jede Mode schwingt mit ihrer Eigenfrequenz; eine allgemeine Bewegung ist eine Überlagerung davon. Das ist der Kontinuumsfall der [[Normalmoden]].

**Annahmen:** kleine Steigung, gleichmäßige Saite, konstante Spannung und keine relevante Biegesteifigkeit. Bei größeren Auslenkungen wird die Näherung nichtlinear.

Die Wellengleichung ist auch Grundlage der experimentellen Beschreibung von [[Wellengleichung|Wellen]]; hier werden ihre Moden speziell aus den Randbedingungen der Saite bestimmt.

**Typischer Fehler:** $\mathcal T$ als Periode $T$ lesen. Die Spannung ist hier mit einem kalligrafischen Symbol bezeichnet.
