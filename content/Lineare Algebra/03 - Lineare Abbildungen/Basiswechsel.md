---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [Koordinatenwechsel, Ähnlichkeit, change of basis]
tags: [lineare-algebra, basiswechsel]
---
# Basiswechsel (change of basis)

Ein Basiswechsel beschreibt dieselbe lineare Abbildung mit einem anderen Koordinatensystem. Die zugehörigen Matrizen sind Darstellungen derselben Abbildung ([[Darstellungsmatrix]]). Die Matrix kann sich stark ändern, obwohl die Abbildung gleich bleibt.

## Definition
Sei $A$ die Matrix einer Abbildung in einer alten Basis. Schreibe die neuen Basisvektoren als Spalten der Matrix $S$, jeweils in alten Koordinaten. Dann lautet die neue Matrix
$$
A_{\mathrm{neu}}=S^{-1}AS.
$$

- $S$ wandelt neue Koordinaten in alte um.
- $A$ wirkt in den alten Koordinaten.
- $S^{-1}$ wandelt das Ergebnis zurück in neue Koordinaten.

## Erklärung
**Ähnlichkeit.**
Zwei Matrizen $A$ und $B$ sind ähnlich, wenn $B=S^{-1}AS$ für eine invertierbare Matrix $S$. Sie beschreiben dieselbe Abbildung in verschiedenen Basen.

**Warum diese Reihenfolge?**
Ein Vektor startet in neuen Koordinaten. Zuerst wird mit $S$ in alte Koordinaten übersetzt, dann wirkt $A$, danach übersetzt $S^{-1}$ zurück.

## Intuition
Die richtige Basis kann gekoppelte Rechenvorschriften entkoppeln. Eigenvektoren als neue Basis machen eine diagonalisierbare Abbildung diagonal ([[Diagonalisierbarkeit]]).

## Beispiel
Die Spiegelung $A=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ vertauscht Koordinaten. Wähle $S$ mit Spalten $(1,1)^T$ und $(1,-1)^T$. Dann sind diese Richtungen Eigenvektoren:
$$
S^{-1}AS=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$
Die erste Richtung bleibt fest, die zweite wechselt ihr Vorzeichen.

## Typische Fehler
- $SAS^{-1}$ statt $S^{-1}AS$ verwenden.
- Die neuen Basisvektoren als Zeilen in $S$ schreiben.
