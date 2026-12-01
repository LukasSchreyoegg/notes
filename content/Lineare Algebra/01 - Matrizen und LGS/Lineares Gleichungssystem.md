---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrizen und LGS"
aliases: [LGS, lineares Gleichungssystem, system of linear equations]
tags: [lineare-algebra, lgs]
---
# Lineares Gleichungssystem (system of linear equations)

Ein lineares Gleichungssystem sucht alle Vektoren $x$, die mehrere lineare Bedingungen gleichzeitig erfüllen.

## Definition
Für $A\in K^{m\times n}$ und $b\in K^m$ heißt $Ax=b$ ein lineares Gleichungssystem. Die Lösungsmenge ist
$$L=\{x\in K^n\mid Ax=b\}.$$

- $A$ ist die Koeffizientenmatrix, $b$ die rechte Seite.
- Bei $b=0$ heißt das System homogen. Es hat immer mindestens die Lösung $x=0$.

## Erklärung
**Drei Möglichkeiten:** keine Lösung, genau eine Lösung oder mehrere Lösungen. Beim [[Gauß-Verfahren]] sieht man, welcher Fall vorliegt.

**Freie Variablen** entstehen, wenn eine Spalte keinen Pivot enthält. Jede solche Variable liefert einen freien Parameter.

**Lösbarkeit und Rang.**
Das System ist lösbar genau dann, wenn $\operatorname{rg}(A)=\operatorname{rg}(A|b)$ ([[Rang]]).

## Intuition
In zwei Unbekannten ist jede Gleichung eine Gerade. Lösungen sind ihre gemeinsamen Schnittpunkte. In drei Unbekannten sind es Ebenen; mehrere Parameter können eine Gerade oder Ebene von Lösungen ergeben.

## Beispiel
$$
\begin{aligned}
x+y&=3\\
2x-y&=0
\end{aligned}
\qquad\Rightarrow\qquad x=1,\quad y=2.
$$
Probe: $1+2=3$ und $2\cdot1-2=0$.

## Typische Fehler
- Weniger Gleichungen als Unbekannte bedeutet nicht automatisch Unlösbarkeit; eine eindeutige Lösung ist dann aber unmöglich.
- Bei einem homogenen System können nichttriviale Lösungen auftreten.
