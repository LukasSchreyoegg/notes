---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [inverse, invertierbare Matrix, inverse matrix]
tags: [lineare-algebra, inverse]
---
# Inverse Matrix (inverse matrix)

Eine inverse Matrix macht die Wirkung einer Matrix vollständig rückgängig.

## Welche Frage, welche Methode?

| Frage | Methode |
|---|---|
| Ist $A$ invertierbar? | Rang oder Determinante prüfen |
| Was ist $A^{-1}$? | Gauß auf $(A|I)$ |
| Ist ein LGS $Ax=b$ zu lösen? | Direkt Gauß anwenden |

## Definition
Eine quadratische Matrix $A\in K^{n\times n}$ heißt invertierbar, wenn es $B$ mit
$$AB=BA=I_n$$
gibt. Dann ist $B=A^{-1}$.

Äquivalent sind: $\operatorname{rg}(A)=n$, $\operatorname{Kern}(A)=\{0\}$ und $\det A\neq0$.

## Rezept
1. Schreibe $(A|I_n)$.
2. Führe Zeilenumformungen aus, bis links $I_n$ steht.
3. Der rechte Block ist $A^{-1}$. Erscheint links eine Nullzeile, gibt es keine Inverse.

## Beispiel
$$
\left(\begin{array}{cc|cc}1&2&1&0\\0&1&0&1\end{array}\right)
\xrightarrow{Z_1-2Z_2}
\left(\begin{array}{cc|cc}1&0&1&-2\\0&1&0&1\end{array}\right).
$$
Also $A^{-1}=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$ für $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Multiplikation ergibt auf beiden Seiten $I_2$.

## Intuition
Invertierbar heißt: Keine Richtung wird beim Abbilden zusammengequetscht. Das ist der quadratische Spezialfall des Zusammenhangs zwischen [[Kern]], [[Bild]] und [[Dimensionssatz]].

## Typische Fehler
- Die Reihenfolge umdrehen: $(AB)^{-1}=B^{-1}A^{-1}$.
- Für ein einzelnes LGS erst eine vollständige Inverse berechnen; direktes Gauß ist einfacher.
