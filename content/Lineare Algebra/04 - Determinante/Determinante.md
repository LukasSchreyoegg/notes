---
fach: Lineare Algebra
semester: 1
kapitel: "04 - Determinante"
aliases: [det, Determinanten, determinant]
tags: [lineare-algebra]
---
# Determinante (determinant)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Die Determinante sagt, um welchen Faktor eine Matrix Flächen bzw. Volumen streckt. Das Vorzeichen zeigt, ob dabei gespiegelt wird.

![[Determinante_Flaeche.svg]]

Die Spalten $a_1, a_2$ von $A$ sind die Bilder von $e_1, e_2$. Aus dem Einheitsquadrat wird das Parallelogramm aus $a_1$ und $a_2$.

## Definition
**Formal** (Leibniz-Formel), für $A = (a_{i,j}) \in K^{n \times n}$:

$$\det A = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^{n} a_{i,\sigma(i)}$$

- $\sigma$ steht für eine Auswahl (siehe unten): $\sigma(i)$ = die Spalte, die in Zeile $i$ gewählt wird. Weil jede Spalte genau einmal drankommt, ist $\sigma$ eine [[Permutation]]. *(Schritt 1)*
- $\prod_{i=1}^{n} a_{i,\sigma(i)}$: die gewählten Einträge multipliziert. *(Schritt 2)*
- $\operatorname{sgn}(\sigma)$ und $\sum_{\sigma \in S_n}$: Vorzeichen dran und über alle $n!$ Auswahlen addieren. *(Schritt 3)*

**Die Idee in drei Schritten** (hier für $3 \times 3$):
1. **Auswählen:** aus jeder Zeile einen Eintrag, jede Spalte nur einmal. Wie drei Türme auf einem Schachbrett, die sich nicht schlagen. Das geht auf $3! = 6$ Arten.
2. **Multiplizieren:** die drei gewählten Einträge.
3. **Vorzeichen dran, alles addieren:** Das Vorzeichen ist das [[Signum]] der Auswahl.

![[Determinante_Auswahlen.svg]]

Die sechs Produkte mit Vorzeichen addiert ergeben genau die Sarrus-Regel.

Zum Rechnen sind $n!$ Summanden viel zu viele → [[Determinante berechnen]].

Für $n = 2$ gibt es nur zwei Auswahlen, die Diagonale ($+$) und die Nebendiagonale ($-$):
$$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$$

## Erklärung
**Warum diese Formel?**
Sie verhält sich genau wie ein Volumen:
- In jedem Produkt steckt aus jeder Spalte genau ein Eintrag → $\det$ ist linear in jeder Spalte. Seite doppelt so lang → Volumen doppelt.
- Sind zwei Spalten gleich, heben sich die Produkte paarweise mit $+$ und $-$ weg → $\det = 0$. Das Parallelogramm ist platt.
- $\det I_n = 1$: Nur die Diagonal-Auswahl ist $\neq 0$, Produkt $1$, Vorzeichen $+$. Der Einheitswürfel hat Volumen 1.

**Die wichtigsten Regeln**

| Regel | warum |
|---|---|
| $\det(AB) = \det A \cdot \det B$ | erst streckt $B$, dann $A$ |
| $\det A \neq 0 \iff A$ invertierbar | Plattgedrücktes lässt sich nicht zurückholen |
| $\det A^{-1} = \dfrac{1}{\det A}$ | $A^{-1}$ macht die Streckung rückgängig |
| $\det A^T = \det A$ | alles für Spalten gilt auch für Zeilen |
| $\det(sA) = s^n \det A$ | alle $n$ Seiten werden gestreckt, **nicht** $s \det A$ |

Achtung: $\det(A + B) \neq \det A + \det B$ im Allgemeinen.

## Intuition
Eine Matrix verformt den ganzen Raum gleichmäßig. Deshalb ändert sich **jede** Fläche um denselben Faktor, nicht nur das Einheitsquadrat. Dieser Faktor ist $\det A$.

Wo das wieder auftaucht:
- **[[Eigenwert|Eigenwerte]]:** $\det(A - \lambda I) = 0$ heißt, $A - \lambda I$ drückt eine Richtung $v$ platt. Also $Av = \lambda v$.
- **Koordinatenwechsel im Integral:** Die Jacobi-Determinante ist der lokale Flächenfaktor, z. B. das $r$ in $dx\,dy = r\,dr\,d\varphi$.

## Beispiel
$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ (linkes Bild): $\det A = 2 \cdot 2 - 1 \cdot 1 = 3$.
- $\det(2A) = 2^2 \cdot 3 = 12$, nicht $6$.
- $\det A^{-1} = \tfrac{1}{3}$.
- Spalten tauschen: $\det\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} = -3$ (rechtes Bild).
- Mittleres Bild: $\det\begin{pmatrix} 2 & 1 \\ 1 & \frac12 \end{pmatrix} = 1 - 1 = 0$, denn $a_2 = \tfrac12 a_1$.
