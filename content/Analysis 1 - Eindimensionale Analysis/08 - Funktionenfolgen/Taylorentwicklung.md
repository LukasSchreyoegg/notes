---
fach: Analysis
semester: 1
kapitel: "08 - Funktionenfolgen"
aliases: [Taylorpolynom, Taylorreihe, Taylor expansion]
tags: [analysis]
---
# Taylorentwicklung (Taylor expansion)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/taylor/)

Die Taylorentwicklung ersetzt eine glatte Funktion nahe $x_0$ durch ein Polynom, das dort Funktionswert und Ableitungen nachbildet.

## Taylorpolynom
Ist $f$ $n$-mal differenzierbar, lautet das Taylorpolynom um $x_0$

$$
T_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k.
$$

Es stimmt bei $x_0$ mit $f$ und den ersten $n$ Ableitungen überein.

## Restglied
Ist $f$ $(n+1)$-mal stetig differenzierbar zwischen $x_0$ und $x$, dann gibt es ein $\xi$ dazwischen mit

$$
f(x)=T_n(x)+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}.
$$

Eine Schranke für $|f^{(n+1)}|$ liefert damit eine Fehlerabschätzung.

## Beispiel: Exponentialfunktion
Um $0$:

$$
e^x=1+x+\frac{x^2}{2!}+\dots+\frac{x^n}{n!}+R_n(x).
$$

Für festes $x$ geht $R_n(x)\to0$, daher ergibt sich die Potenzreihenentwicklung von $e^x$.

## Zusammenhang mit Potenzreihen
Ein Taylorpolynom ist immer eine lokale Näherung. Die unendliche Taylorreihe muss nicht für jedes $x$ gegen $f(x)$ konvergieren. Wenn sie konvergiert, dann innerhalb ihres Konvergenzradius: [[Potenzreihe]].

## Typische Fehler
- Das Taylorpolynom mit der Taylorreihe gleichsetzen.
- Fehlerterm weglassen, obwohl eine Genauigkeitsbehauptung gemacht wird.
- Bei der Entwicklung um $x_0\ne0$ Potenzen von $x$ statt von $x-x_0$ verwenden.
