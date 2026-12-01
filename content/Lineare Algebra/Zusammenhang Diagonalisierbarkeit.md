---
fach: Lineare Algebra
semester: 1
kapitel: "Zusammenhänge"
aliases: [Wann lässt sich eine Matrix diagonalisieren?]
tags: [lineare-algebra, zusammenhang]
---
# Wann ist eine Matrix diagonalisierbar?

Eine Matrix ist diagonalisierbar, wenn ihre Eigenvektoren den ganzen Raum als Koordinatensystem aufspannen.

## Die zusammenhängenden Aussagen

| Aussage | Bild im Kopf |
|---|---|
| $A$ besitzt eine Basis aus Eigenvektoren | Genug unabhängige Eigenrichtungen |
| $A$ ist ähnlich zu einer Diagonalmatrix | In passenden Koordinaten wirkt jede Richtung einzeln |
| Die Eigenräume spannen $K^n$ auf | Keine Richtung fehlt |
| Die Summe der geometrischen Vielfachheiten ist $n$ | Es gibt insgesamt $n$ unabhängige Eigenvektoren |
| Für jeden Eigenwert stimmen geometrische und algebraische Vielfachheit überein und $\chi_A$ zerfällt | Kein Eigenvektor fehlt, und alle Eigenwerte liegen im Körper |
| Hat $\chi_A$ $n$ verschiedene Nullstellen, ist $A$ diagonalisierbar | Jede Nullstelle liefert eine neue Eigenrichtung |

Die letzten beiden Bedingungen sind das Rechenkriterium; die erste ist die Grundidee.

## Warum hängt das zusammen?
Sind die Eigenvektoren eine Basis, dann ist die Abbildung in dieser Basis diagonal. Umgekehrt geben die Spalten der Basiswechselmatrix zu einer Diagonalmatrix genau solche Eigenvektoren an ([[Basiswechsel]]).

## Beispiel: Was fehlt bei einer Scherung?
Für $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ gilt $\chi_A(t)=(t-1)^2$, aber
$$
\operatorname{Kern}(A-I)=\left\langle\begin{pmatrix}1\\0\end{pmatrix}\right\rangle.
$$
Es gibt nur eine Eigenrichtung statt zwei. Die Matrix lässt sich deshalb nicht diagonalisieren; die [[Jordansche Normalform]] zeigt die fehlende Richtung als Eins über der Diagonale.

## Typische Anwendung
Bei gekoppelten Schwingungen sind Eigenvektoren die Normalmoden. In dieser Basis entkoppeln die Gleichungen; die Eigenwerte bestimmen die Eigenfrequenzen.
