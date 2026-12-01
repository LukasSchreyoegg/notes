---
fach: Analysis
semester: 1
kapitel: "05 - Stetigkeit"
aliases: [Funktionsgrenzwert, epsilon-delta limit, limit of a function]
tags: [analysis]
---
# Grenzwert einer Funktion (limit of a function)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/limits/)

Der Grenzwert $L$ beschreibt, wohin $f(x)$ geht, wenn $x$ sich einer Stelle nähert. Der Funktionswert an der Stelle selbst spielt dabei keine Rolle.

## Definition
Sei $f$ in einer Umgebung von $x_0$ definiert, möglicherweise nicht bei $x_0$. Dann gilt $\lim_{x\to x_0}f(x)=L$, wenn

$$
\forall\varepsilon>0\;\exists\delta>0\;\forall x:
0<|x-x_0|<\delta\Rightarrow |f(x)-L|<\varepsilon.
$$

Zu jeder gewünschten Genauigkeit $\varepsilon$ am Funktionswert muss eine passende Nähe $\delta$ an der Eingabe gefunden werden.

## Wichtig: der Punkt wird ausgeschlossen
Die Bedingung $0<|x-x_0|$ erlaubt, dass $f(x_0)$ fehlt oder einen anderen Wert hat. Es zählen alle nahegelegenen Stellen außer $x_0$.

## Beispiel
Für $f(x)=2x+1$ gilt $\lim_{x\to3}f(x)=7$. Es genügt $\delta=\varepsilon/2$, denn $|f(x)-7|=2|x-3|<\varepsilon$.

## Einseitige Grenzwerte
$x\to x_0^-$ betrachtet nur $x<x_0$, $x\to x_0^+$ nur $x>x_0$. Der zweiseitige Grenzwert existiert genau dann, wenn beide einseitigen Grenzwerte existieren und übereinstimmen.

## Zusammenhang mit Stetigkeit
$f$ ist in $x_0$ stetig, wenn der Grenzwert existiert und gleich $f(x_0)$ ist: [[Stetigkeit]].

## Typischer Fehler
Für den Grenzwert $f(x_0)$ einsetzen. Bei $f(x)=\frac{x^2-1}{x-1}$ ist $f(1)$ nicht definiert, aber der Grenzwert für $x\to1$ ist $2$.
