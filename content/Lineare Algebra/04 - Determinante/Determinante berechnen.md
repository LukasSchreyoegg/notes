---
fach: Lineare Algebra
semester: 1
kapitel: "04 - Determinante"
aliases: [Determinanten berechnen, Laplace-Entwicklung, Sarrus-Regel, Laplace expansion]
tags: [lineare-algebra, methode]
---
# Determinante berechnen (computing determinants)

Die [[Determinante|Leibniz-Formel]] hat $n!$ Summanden, für $n = 10$ schon über 3,6 Millionen. In der Praxis erzeugt man Nullen und rechnet dann fast nichts mehr.

## Welche Methode wann

| Matrix | Methode |
|---|---|
| $2 \times 2$ | $ad - bc$ |
| $3 \times 3$ | Sarrus |
| Zeile oder Spalte mit vielen Nullen | Laplace-Entwicklung |
| sonst | Gauß bis zur Dreiecksform |

## Sarrus (nur $3 \times 3$)
![[Sarrus.svg]]

$$\det A = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$

Drei Diagonalen nach rechts unten zählen $+$, drei nach links unten $-$.

## Laplace-Entwicklung
Nach Zeile $i$:
$$\det A = \sum_{j=1}^{n} (-1)^{i+j}\, a_{i,j} \det A_{i,j}$$

- $A_{i,j}$: $A$ ohne Zeile $i$ und Spalte $j$ (Streichmatrix).
- $(-1)^{i+j}$: Schachbrett, oben links $+$:
$\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}$
- Nach einer Spalte geht es genauso.

→ Zeile oder Spalte mit den meisten Nullen nehmen. Jede Null spart eine ganze Unterdeterminante.

## Gauß: Zeilenoperationen

| Operation | $\det$ | warum |
|---|---|---|
| zwei Zeilen tauschen | $\cdot\,(-1)$ | Drehsinn kippt |
| Zeile mal $s$ | $\cdot\, s$ | eine Seite $s$-mal so lang |
| Vielfaches einer Zeile addieren | bleibt | Scherung, Fläche bleibt gleich |

Am Ende steht eine Dreiecksmatrix: $\det$ = Produkt der Diagonale. Spaltenoperationen wirken genauso.

## Beispiel
$$A = \begin{pmatrix} 2 & 0 & 1 & 3 \\ 1 & 0 & 0 & 2 \\ 4 & 1 & 3 & 0 \\ 0 & 0 & 2 & 1 \end{pmatrix}$$

**1. Spalte 2 hat nur einen Eintrag** → danach entwickeln.
$a_{32} = 1$, Vorzeichen $(-1)^{3+2} = -1$:
$$\det A = -\det\begin{pmatrix} 2 & 1 & 3 \\ 1 & 0 & 2 \\ 0 & 2 & 1 \end{pmatrix}$$

**2. Gauß auf die $3 \times 3$-Matrix:**
$$\begin{pmatrix} 2 & 1 & 3 \\ 1 & 0 & 2 \\ 0 & 2 & 1 \end{pmatrix} \xrightarrow{Z_1 \leftrightarrow Z_2} \begin{pmatrix} 1 & 0 & 2 \\ 2 & 1 & 3 \\ 0 & 2 & 1 \end{pmatrix} \xrightarrow{Z_2 - 2Z_1} \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 2 & 1 \end{pmatrix} \xrightarrow{Z_3 - 2Z_2} \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & -1 \\ 0 & 0 & 3 \end{pmatrix}$$
Diagonale $1 \cdot 1 \cdot 3 = 3$, ein Tausch → $-3$.

**3. Zusammen:** $\det A = -(-3) = 3$.

Für Eigenwerte wird dieselbe Rechnung auf das [[Charakteristisches Polynom|charakteristische Polynom]] angewandt.

## Typische Fehler
- Vorzeichen $(-1)^{i+j}$ beim Entwickeln vergessen.
- Sarrus auf $4 \times 4$ anwenden. Gilt nur für $3 \times 3$.
- Bei „Zeile $i$ plus $s$-mal Zeile $j$“ die Zeile $i$ selbst mitskalieren. Das ändert $\det$.
