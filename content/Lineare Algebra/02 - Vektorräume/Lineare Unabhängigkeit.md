---
fach: Lineare Algebra
semester: 1
kapitel: "02 - Vektorräume"
aliases: [linear unabhängig, linear independence]
tags: [lineare-algebra, lineare-unabhaengigkeit]
---
# Lineare Unabhängigkeit (linear independence)

Vektoren sind linear unabhängig, wenn keiner durch eine Kombination der anderen ersetzt werden kann.

## Definition
Vektoren $v_1,\dots,v_n\in V$ heißen linear unabhängig, falls
$$
a_1v_1+\cdots+a_nv_n=0
\quad\Longrightarrow\quad
a_1=\cdots=a_n=0.
$$
Nur die triviale Kombination ergibt also den Nullvektor.

- $a_i$ sind beliebige Skalare aus $K$.
- Gilt die Implikation nicht, sind die Vektoren abhängig.

## Erklärung
**Eindeutige Koordinaten.**
Unabhängigkeit bedeutet: Jeder Vektor im [[Erzeugnis]] hat höchstens eine Darstellung als Linearkombination dieser Vektoren.

**Test mit einer Matrix.**
Schreibe die Vektoren als Spalten von $A$. Sie sind unabhängig genau dann, wenn $\operatorname{rg}(A)=n$ ([[Rang]]).

## Intuition
Jeder neue unabhängige Vektor fügt dem Spann eine neue Richtung hinzu. In $K^m$ können daher höchstens $m$ Vektoren unabhängig sein.

## Beispiel
Für $v_1=(1,2)^T$ und $v_2=(2,4)^T$ gilt $2v_1-v_2=0$ mit Koeffizienten ungleich null. Die beiden Vektoren sind abhängig; sie zeigen dieselbe Richtung.

Drei Vektoren bilden eine [[Basis und Dimension|Basis]] genau dann, wenn sie unabhängig sind und den Raum erzeugen.

## Typische Fehler
- Paarweise nicht parallel mit linear unabhängig verwechseln.
- Den Nullvektor in eine unabhängige Menge aufnehmen: Dann ist die Menge sofort abhängig.
