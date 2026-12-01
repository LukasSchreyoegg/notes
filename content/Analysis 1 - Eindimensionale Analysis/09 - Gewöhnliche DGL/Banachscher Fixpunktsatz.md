---
fach: Analysis
semester: 1
kapitel: "09 - Gewöhnliche DGL"
aliases: [Banach-Fixpunktsatz, Kontraktionsprinzip, Banach fixed-point theorem]
tags: [analysis]
---
# Banachscher Fixpunktsatz (Banach fixed-point theorem)

Eine Kontraktion zieht alle Punkte näher zusammen. Auf einem vollständigen Raum hat sie genau einen Fixpunkt, und wiederholtes Anwenden findet ihn schrittweise.

## Aussage
Sei $(X,d)$ ein vollständiger metrischer Raum und $T:X\to X$ eine Kontraktion: Es gibt $q<1$ mit

$$
d(Tx,Ty)\le q\,d(x,y)\quad\text{für alle }x,y\in X.
$$

Dann existiert genau ein $x^*$ mit $T(x^*)=x^*$. Für jeden Startwert $x_0$ konvergiert die Iteration $x_{n+1}=T(x_n)$ gegen $x^*$.

## Warum das stimmt
Abstände aufeinanderfolgender Iterationen schrumpfen geometrisch mit Faktor $q$. Daher ist $(x_n)$ eine Cauchy-Folge und konvergiert wegen Vollständigkeit. Stetigkeit von $T$ macht den Grenzwert zum Fixpunkt. Zwei Fixpunkte könnten wegen $q<1$ keinen positiven Abstand haben.

## Beispielidee: Differentialgleichung
Die Integralform einer Anfangswertaufgabe

$$
y(x)=y_0+\int_{x_0}^{x}F(t,y(t))\,dt
$$

definiert einen Operator auf Funktionen. Unter passenden Schranken wird dieser Operator auf einem kurzen Intervall zur Kontraktion; sein Fixpunkt ist die Lösung.

## Voraussetzungen
- **Vollständigkeit:** Sonst kann die Cauchy-Iteration außerhalb des Raums konvergieren.
- **Selbstabbildung:** $T$ muss Punkte in $X$ zurückschicken.
- **Kontraktion:** Stetigkeit allein garantiert keinen eindeutigen Fixpunkt.

## Verbindung
So wird der Existenz- und Eindeutigkeitssatz für DGL bewiesen: [[Satz von Picard-Lindelöf]].
