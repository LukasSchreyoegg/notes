---
fach: Analysis
semester: 1
kapitel: "08 - Funktionenfolgen"
aliases: [Fourier-Reihe, Fourier series]
tags: [analysis]
---
# Fourierreihe (Fourier series)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/vector-calculus/fourier/)

Eine Fourierreihe zerlegt eine periodische Funktion in Sinus- und Kosinusschwingungen. Komplizierte periodische Verläufe werden so aus einfachen Frequenzen zusammengesetzt.

## Entwicklung auf $[-\pi,\pi]$
Für eine $2\pi$-periodische Funktion lautet die reelle Fourierreihe

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),
$$

mit

$$
a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos(nx)\,dx,\qquad
b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin(nx)\,dx.
$$

Auf einem Intervall der Länge $T$ werden Frequenzen durch $2\pi n/T$ ersetzt.

## Symmetrie spart Arbeit
- Gerade Funktion: alle $b_n=0$.
- Ungerade Funktion: alle $a_n=0$.

Das folgt daraus, dass ungerade Funktionen über symmetrische Intervalle Integral null haben.

## Konvergenz
Für eine stückweise glatte periodische Funktion konvergiert die Fourierreihe an einer Stetigkeitsstelle gegen $f(x)$. An einer Sprungstelle konvergiert sie zum Mittelwert der einseitigen Grenzwerte.

Die Koeffizienten beschreiben die Amplitude jeder Harmonischen. Die Reihe ist daher ein Frequenzbild des Signals.

## Beispielidee
Eine Rechteckschwingung enthält wegen ihrer Ungeradheit nur Sinusterme; wegen ihrer Halbwellensymmetrie bleiben nur ungerade Frequenzen übrig.

## Verbindung und Fehler
Fourierreihen sind ein spezieller Fall von Funktionenreihen und damit mit [[Gleichmäßige Konvergenz]] verbunden. Am Sprung darf man nicht erwarten, dass die Reihe genau den links- oder rechtsseitigen Wert annimmt.
