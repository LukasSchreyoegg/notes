---
fach: Lineare Algebra
semester: 1
kapitel: "Zusammenhänge"
aliases: [Invertierbarkeit, reguläre Matrix, singuläre Matrix]
tags: [lineare-algebra, zusammenhang]
---
# Was $\det A\neq0$ alles bedeutet

Für eine quadratische Matrix sind die folgenden Aussagen gleichwertig: Sie alle sagen, dass keine Richtung verloren geht.

![[Invertierbarkeit_Netz.svg]]

## Die zusammenhängenden Aussagen

| Aussage bei $\det A\neq0$ | Bild im Kopf |
|---|---|
| $A$ ist invertierbar | Die Wirkung lässt sich rückgängig machen |
| $\operatorname{rg}(A)=n$ | Das Bild ist der ganze Raum |
| $\operatorname{Kern}(A)=\{0\}$ | Keine nichttriviale Richtung fällt auf null |
| Die Spalten sind linear unabhängig | Keine Spalte ist aus den anderen gebaut |
| $Ax=b$ hat für jedes $b$ genau eine Lösung | Jeder Zielpunkt wird genau einmal getroffen |
| $0$ ist kein Eigenwert von $A$ | Es gibt keine Eigenrichtung, die ausgelöscht wird |
| Gauß bringt $A$ auf $I_n$ | Jeder Pivot ist vorhanden |

## Warum hängt das zusammen?
**Der Kern ist das Bindeglied.**
Ein nichttrivialer Vektor mit $Av=0$ bedeutet abhängige Spalten, nicht volle Rangzahl und keine eindeutige Lösung. Das ist genau der Fall $\det A=0$.

Der [[Dimensionssatz]] ergänzt Kern- und Bilddimension zu $n$. Bei quadratischen Matrizen heißt trivialer Kern daher: Bild ist der ganze Raum, also ist $A$ invertierbar.

## Beispiel
Für $A_t=\begin{pmatrix}1&t\\t&4\end{pmatrix}$ gilt
$$
\det A_t=4-t^2.
$$
Also ist $A_t$ genau für $t\neq\pm2$ invertierbar. Bei $t=2$ sind die Spalten abhängig und
$$
\operatorname{Kern}(A_2)
=\left\langle\begin{pmatrix}2\\-1\end{pmatrix}\right\rangle.
$$
Die Determinante, der [[Rang]] und der [[Kern]] zeigen denselben Verlust einer Richtung.

## Typische Anwendung
Für Eigenwerte löst man $\det(A-\lambda I)=0$. Ein Treffer bedeutet: $A-\lambda I$ ist nicht invertierbar, also gibt es einen nichttrivialen Eigenvektor zu $\lambda$ ([[Eigenwert]]).
