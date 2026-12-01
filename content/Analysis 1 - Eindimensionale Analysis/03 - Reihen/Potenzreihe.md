---
fach: Analysis
semester: 1
kapitel: "03 - Reihen"
aliases: [Potenzreihenentwicklung, power series]
tags: [analysis]
---
# Potenzreihe (power series)

Eine Potenzreihe ist ein Polynom mit unendlich vielen Termen. Ihr Konvergenzradius sagt, in welchem Abstand zum Entwicklungspunkt die Summe sicher existiert.

## Definition
Eine Potenzreihe um $x_0$ hat die Form

$$
\sum_{n=0}^{\infty}a_n(x-x_0)^n.
$$

Es gibt einen Radius $R\in[0,\infty]$, sodass die Reihe für $|x-x_0|<R$ absolut konvergiert und für $|x-x_0|>R$ divergiert. An den Randpunkten $|x-x_0|=R$ muss man einzeln prüfen.

## Radius bestimmen
Wenn der Grenzwert existiert, gilt mit dem Quotientenkriterium

$$
R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|.
$$

Allgemeiner liefert Cauchy-Hadamard $R^{-1}=\limsup\sqrt[n]{|a_n|}$.

## Beispiel: geometrische Entwicklung
Für $|x|<1$:

$$
\frac1{1-x}=\sum_{n=0}^{\infty}x^n.
$$

Der Radius ist $R=1$. Bei $x=1$ divergiert $1+1+\dots$; bei $x=-1$ oszillieren die Partialsummen. Beide Randpunkte gehören nicht zum Konvergenzbereich.

## Rechnen mit Potenzreihen
Innerhalb des Konvergenzradius darf man gliedweise ableiten und integrieren; der Radius bleibt gleich. So entstehen Taylorentwicklungen wie $e^x=\sum x^n/n!$. Siehe [[Taylorentwicklung]].

## Typischer Fehler
Nur den offenen Konvergenzbereich angeben und die Randpunkte ungeprüft dazunehmen.
