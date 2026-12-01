---
fach: Lineare Algebra
semester: 1
kapitel: "06 - Skalarprodukt"
aliases: [Hauptachsensatz, orthogonale Diagonalisierung, principal axis theorem]
tags: [lineare-algebra, hauptachsentransformation]
---
# Hauptachsentransformation (principal axis theorem)

Eine symmetrische Matrix beschreibt in einer passenden orthonormalen Basis unabhängige Streckungen entlang senkrechter Hauptachsen.

## Aussage
Für jede reelle symmetrische Matrix $A=A^T$ gibt es eine Orthonormalbasis aus Eigenvektoren. Mit deren Spalten in $Q$ gilt
$$
Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad Q^TQ=I_n.
$$
Das ist der reell symmetrische Fall des [[Spektralsatz|Spektralsatzes]]. Mehrfachen Eigenräumen gibt [[Gram-Schmidt-Verfahren|Gram-Schmidt]] eine orthonormale Basis.

## Warum stimmt das?
**Der Trick:** Eigenvektoren zu verschiedenen Eigenwerten stehen senkrecht. Bei einem mehrfachen Eigenwert wählt man mit Gram-Schmidt eine Orthonormalbasis innerhalb des Eigenraums.

## Voraussetzungen – was ohne sie schiefgeht

| Voraussetzung | Ohne sie |
|---|---|
| $A$ ist symmetrisch | Eine allgemeine Matrix muss keine orthogonale Eigenbasis besitzen |
| $Q$ ist orthogonal | Ein beliebiger Eigenvektor-Basiswechsel diagonalisiert eventuell, erhält aber nicht Winkel und Längen |

## Intuition
Für eine quadratische Form $x^TAx$ sind die Hauptachsen die Richtungen, in denen keine gemischten Terme auftreten. In der Mechanik sind es die Hauptträgheitsachsen eines starren Körpers.

## Beispiel
Für $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ sind
$$
u_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\quad
u_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}
$$
orthonormale Eigenvektoren zu $3$ und $1$. Mit $Q=(u_1\ u_2)$ folgt $Q^TAQ=\operatorname{diag}(3,1)$.

## Typische Anwendung
Im Trägheitstensor zeigen die Hauptachsen, um welche senkrechten Richtungen Rotation besonders einfach beschrieben wird. Auch die Ellipse $x^TAx=1$ wird entlang dieser Achsen ausgerichtet; die Vorzeichen der Eigenwerte bestimmen ihre [[Definitheit]].

## Typische Fehler
- Eigenvektoren nicht normieren und dann $Q^{-1}=Q^T$ behaupten.
- Bei mehrfachen Eigenwerten die Eigenvektoren für unabhängig halten, ohne sie zu prüfen.
