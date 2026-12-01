---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [trigonalisierbar, triangularization]
tags: [lineare-algebra, trigonalisierung]
---
# Trigonalisierung (triangularization)

Auch wenn eine Matrix nicht [[Diagonalisierbarkeit|diagonalisierbar]] ist, lässt sie sich bei passenden Eigenwerten in obere Dreiecksform bringen. Dann stehen alle Eigenwerte auf der Diagonale.

## Aussage
Ist das charakteristische Polynom von $A\in K^{n\times n}$ in Linearfaktoren zerlegbar, dann gibt es eine invertierbare Matrix $S$ mit
$$
S^{-1}AS=
\begin{pmatrix}
\lambda_1&*&\cdots&*\\
0&\lambda_2&\cdots&*\\
\vdots&\ddots&\ddots&\vdots\\
0&\cdots&0&\lambda_n
\end{pmatrix}.
$$
Über $\mathbb C$ zerfällt jedes charakteristische Polynom in Linearfaktoren.

**In drei Schritten:** Nimm einen Eigenvektor als ersten Basisvektor; ergänze ihn zu einer Basis; trigonalisiere den verbleibenden kleineren Block und wiederhole.

## Warum stimmt das?
**Der Trick:** Der Eigenvektor sorgt für eine Spalte mit nur einem Diagonaleintrag. Der Restblock hat eine kleinere Dimension, auf die man das Verfahren erneut anwenden kann.

## Voraussetzungen – was ohne sie schiefgeht

| Voraussetzung | Ohne sie |
|---|---|
| Das Polynom zerfällt über $K$ | Über $\mathbb R$ kann eine Drehmatrix um $90^\circ$ nicht trigonalisierbar sein |
| Es wird eine Basisänderung erlaubt | In der ursprünglichen Basis ist $A$ nicht unbedingt dreieckig |

## Intuition
Eine obere Dreiecksmatrix ist fast entkoppelt: Die letzte Koordinate entwickelt sich allein, die davor hängt nur von späteren Koordinaten ab. Die [[Jordansche Normalform]] ist eine stärker geordnete Dreiecksform.

## Beispiel
Die Scherung $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ist bereits obere Dreiecksmatrix. Ihre Eigenwerte $1,1$ stehen auf der Diagonale, obwohl sie nicht diagonalisierbar ist.

## Typische Fehler
- Trigonalisierbar und diagonalisierbar gleichsetzen.
- Über $\mathbb R$ vergessen, dass das charakteristische Polynom möglicherweise nicht zerfällt.
