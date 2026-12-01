---
fach: Analysis
semester: 1
kapitel: "03 - Reihen"
aliases: [unendliche Reihe, series]
tags: [analysis]
---
# Reihe (series)

Eine Reihe addiert unendlich viele Zahlen, indem man zuerst endliche Summen bildet und dann deren Grenzwert betrachtet.

## Definition
Zu einer Folge $(a_n)$ gehören die Partialsummen

$$
s_N=\sum_{n=1}^{N}a_n.
$$

Die Reihe $\sum_{n=1}^{\infty}a_n$ **konvergiert** genau dann, wenn $(s_N)$ einen endlichen Grenzwert besitzt. Dieser Grenzwert heißt Reihenwert.

## Notwendige Bedingung
Wenn $\sum a_n$ konvergiert, dann gilt $a_n\to0$, denn $a_n=s_n-s_{n-1}$.

Die Umkehrung ist falsch: Die harmonische Reihe $\sum_{n=1}^{\infty}\frac1n$ divergiert, obwohl $1/n\to0$.

## Beispiel: geometrische Reihe
Für $|q|<1$ gilt

$$
1+q+q^2+\dots=\frac1{1-q}.
$$

Denn $s_N=\frac{1-q^{N+1}}{1-q}$ und $q^{N+1}\to0$. Für $|q|\ge1$ gehen die Summanden nicht gegen null, also divergiert die Reihe.

## Reihen testen
Konvergenz wird meist über Kriterien geprüft, nicht durch explizites Ausrechnen des Reihenwerts. Die wichtigsten Tests stehen bei [[Konvergenzkriterien für Reihen]]. Absolute Konvergenz ist stärker und erlaubt Umordnungen: [[Absolute Konvergenz]].

## Typischer Fehler
Aus $a_n\to0$ auf Konvergenz von $\sum a_n$ schließen. Die Summanden können klein werden, aber ihre aufsummierte Wirkung trotzdem unbeschränkt wachsen.
