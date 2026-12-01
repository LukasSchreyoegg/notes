---
fach: Lineare Algebra
semester: 1
kapitel: "05 - Eigenwerte"
aliases: [diagonalisierbar, diagonalization]
tags: [lineare-algebra, diagonalisierbarkeit]
---
# Diagonalisierbarkeit (diagonalizability)

Eine Matrix ist diagonalisierbar, wenn ihre [[Eigenwert|Eigenvektoren]] den ganzen Raum als Koordinatensystem aufspannen.

## Aussage
$A\in K^{n\times n}$ ist diagonalisierbar, wenn es eine Basis aus Eigenvektoren gibt. Äquivalent: Für eine invertierbare Matrix $S$ gilt
$$
S^{-1}AS=\operatorname{diag}(\lambda_1,\dots,\lambda_n),
$$
wobei die Spalten von $S$ Eigenvektoren von $A$ sind. Das ist ein [[Basiswechsel]].

**In drei Schritten:** Eigenwerte bestimmen; zu jedem Eigenwert den Eigenraum berechnen; prüfen, ob die Eigenräume zusammen $n$ unabhängige Richtungen liefern.

## Warum stimmt das?
**Der Trick:** In einer Eigenvektorbasis bildet jeder Basisvektor nur auf ein Vielfaches seiner selbst ab. Dadurch hat die Darstellungsmatrix nur Diagonaleinträge.

Eine diagonalisierbare Matrix braucht ein zerfallendes charakteristisches Polynom und für jeden Eigenwert muss die geometrische Vielfachheit gleich der algebraischen sein.

## Voraussetzungen – was ohne sie schiefgeht

| Was fehlt? | Gegenbeispiel |
|---|---|
| Eigenwerte in $K$ | Drehung um $90^\circ$ hat über $\mathbb R$ keine Eigenrichtung |
| Genügend Eigenvektoren | $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ hat nur eine unabhängige Eigenrichtung |

## Intuition
Eine geeignete Basis entkoppelt die Wirkung. Das ist der Grund, warum Eigenvektoren gekoppelte Schwingungen in unabhängige Normalmoden zerlegen.

## Beispiel
Für $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ gilt $\chi_A(t)=(t-1)^2$, aber
$$
\operatorname{Kern}(A-I)=\left\langle\begin{pmatrix}1\\0\end{pmatrix}\right\rangle
$$
ist eindimensional. Es fehlen zwei unabhängige Eigenvektoren; $A$ ist nicht diagonalisierbar.

## Typische Fehler
- Aus einem mehrfachen Eigenwert auf mehrere unabhängige Eigenvektoren schließen.
- Die Eigenvektoren beim Basiswechsel als Zeilen statt als Spalten schreiben.
