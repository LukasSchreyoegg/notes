---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Lagrange-Multiplikatoren, constrained optimization, extrema with constraints]
tags: [analysis]
---
# Extrema unter Nebenbedingungen (Lagrange multipliers)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/lagrange/)

Bei einem Extremum auf einer zulässigen Fläche gibt es keine erlaubte Tangentenrichtung, in der die Zielfunktion weiter steigt. Daher zeigt ihr Gradient normal zur Fläche.

## Eine Nebenbedingung
Extrema von $f(x)$ unter $g(x)=0$ erfüllen an regulären Punkten

$$
\nabla f(x)=\lambda\nabla g(x).
$$

$\nabla g$ ist normal zur Nebenbedingungsfläche. Die Gleichung sagt, dass $\nabla f$ ebenfalls normal ist: [[Tangentialraum und Normalraum]].

## Rezept
1. Gleichung $\nabla f=\lambda\nabla g$ zusammen mit $g=0$ lösen.
2. Zielfunktionswerte an allen Kandidaten vergleichen.
3. Randfälle und singuläre Punkte der Nebenbedingung separat prüfen.

Bei mehreren Nebenbedingungen $g_i=0$ gilt unter einer Rangbedingung $\nabla f=\sum_i\lambda_i\nabla g_i$.

## Beispiel
Minimiere $f(x,y)=x^2+y^2$ unter $x+y=1$. Dann $(2x,2y)=\lambda(1,1)$, also $x=y$; mit der Nebenbedingung folgt $x=y=1/2$. Dort ist $f=1/2$.

## Geometrische Bedeutung
Die Niveaulinien von $f$ berühren im Optimum die Nebenbedingungsfläche. Die beiden Gradienten stehen senkrecht auf derselben Tangentialebene.

## Typische Fehler
- Das Lagrange-System liefert Kandidaten, nicht automatisch globale Extrema.
- Punkte mit $\nabla g=0$ oder nichtreguläre Nebenbedingungen können zusätzliche Kandidaten sein.
