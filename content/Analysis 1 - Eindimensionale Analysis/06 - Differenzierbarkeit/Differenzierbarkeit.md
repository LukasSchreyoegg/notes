---
fach: Analysis
semester: 1
kapitel: "06 - Differenzierbarkeit"
aliases: [Differenzierbarkeit, Ableitung, differentiability, derivative]
tags: [analysis]
---
# Differenzierbarkeit (differentiability)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

Differenzierbarkeit heißt: In einer kleinen Umgebung sieht die Funktion aus wie eine Gerade. Die Ableitung ist deren Steigung.

## Definition
$f$ ist in $x_0$ differenzierbar, wenn der Differenzenquotient einen endlichen Grenzwert besitzt:

$$
f'(x_0)=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}h.
$$

Gleichwertig gilt $f(x_0+h)=f(x_0)+f'(x_0)h+o(h)$: Der lineare Teil beschreibt die Änderung, der Fehler ist im Vergleich zu $h$ vernachlässigbar klein.

## Tangente und lokale Näherung
Die Tangente im Punkt $(x_0,f(x_0))$ lautet

$$
y=f(x_0)+f'(x_0)(x-x_0).
$$

Für kleine $h$ ist $f(x_0+h)\approx f(x_0)+f'(x_0)h$. Diese lineare Näherung ist die Grundlage für Fehlerabschätzungen und numerische Verfahren.

## Differenzierbar ⇒ stetig
Ist $f$ in $x_0$ differenzierbar, dann ist sie dort stetig. Die Umkehrung gilt nicht: $f(x)=|x|$ ist in $0$ stetig, hat dort aber eine Ecke und keine eindeutige Tangentensteigung.

## Beispiel
Für $f(x)=x^2$:

$$
\frac{(x+h)^2-x^2}{h}=2x+h\longrightarrow 2x,
$$

also $f'(x)=2x$.

## Zusammenhang
Ableitungsregeln machen die Berechnung effizient: [[Ableitungsregeln]]. Der [[Mittelwertsatz]] verbindet lokale Steigungen mit dem Gesamtanstieg zwischen zwei Stellen.

## Typischer Fehler
Bei $h=0$ in den Differenzenquotienten einsetzen. Der Quotient ist erst für $h\ne0$ definiert; anschließend lässt man $h$ gegen $0$ gehen.
