---
fach: Analysis
semester: 1
kapitel: "09 - Gewöhnliche DGL"
aliases: [lineare Differentialgleichung erster Ordnung, linear ODE]
tags: [analysis]
---
# Lineare DGL (linear ordinary differential equation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/ode/)

Eine lineare DGL erster Ordnung hat die unbekannte Funktion und ihre Ableitung nur linear. Der integrierende Faktor macht die linke Seite zu einer Produktableitung.

## Standardform

$$
y'(x)+p(x)y(x)=q(x).
$$

Setze $\mu(x)=e^{\int p(x)\,dx}$. Dann ist $\mu'=p\mu$ und

$$
(\mu y)'=\mu q.
$$

Also

$$
y(x)=\frac{1}{\mu(x)}\left(C+\int\mu(x)q(x)\,dx\right).
$$

## Beispiel
Löse $y'+2y=4$, $y(0)=1$. Hier ist $\mu=e^{2x}$:

$$
(e^{2x}y)'=4e^{2x}\quad\Rightarrow\quad
e^{2x}y=2e^{2x}+C\quad\Rightarrow\quad y=2+Ce^{-2x}.
$$

Aus $y(0)=1$ folgt $C=-1$, also $y=2-e^{-2x}$. Probe: $y'=2e^{-2x}$ und $y'+2y=4$.

## Zusammenhang
Die Methode liefert eine allgemeine Lösung; Anfangswerte bestimmen $C$. Bei separierbaren Gleichungen geht es direkter: [[Trennung der Variablen]]. Die Existenz und Eindeutigkeit allgemeiner Anfangswertlösungen behandelt [[Satz von Picard-Lindelöf]].

## Typische Fehler
- Die Gleichung nicht zuerst in Standardform bringen.
- $\mu$ vergessen oder beim Produkt $(\mu y)'$ den Faktor verlieren.
- Die Anfangsbedingung nicht auf die vollständige allgemeine Lösung anwenden.
