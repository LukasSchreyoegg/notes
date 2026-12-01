---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [Bildraum, image, range]
tags: [lineare-algebra, bild]
---
# Bild (image)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Das Bild einer linearen Abbildung enthält genau die Ausgaben, die tatsächlich erreichbar sind.

## Definition
Für $\varphi:V\to W$ ist
$$
\operatorname{Bild}(\varphi)=\{\varphi(v)\mid v\in V\}\subseteq W.
$$
Bei einer Matrix $A$ ist das Bild der Spann ihrer Spalten:
$$
\operatorname{Bild}(A)=\langle A e_1,\dots,A e_n\rangle.
$$

- Das Bild liegt im Zielraum $W$.
- Es ist ein Unterraum.
- $\varphi$ ist surjektiv genau dann, wenn $\operatorname{Bild}(\varphi)=W$.

## Erklärung
**Wie findet man eine Basis des Bildes?**
Die Spalten von $A$ erzeugen das Bild. Mit dem Gauß-Verfahren findet man Pivotspalten; die entsprechenden Spalten der ursprünglichen Matrix bilden eine Basis.

**Die Dimension des Bildes ist der Rang.**
$$\dim\operatorname{Bild}(A)=\operatorname{rg}(A).$$

## Intuition
Eine lineare Abbildung kann nicht jede Richtung im Ziel erreichen. Das Bild ist die Ebene, Gerade oder der Unterraum, in dem alle Ergebnisse liegen.

## Beispiel
$$
A=\begin{pmatrix}1&2\\0&0\end{pmatrix}.
$$
Für $x=(x_1,x_2)^T$ gilt $Ax=(x_1+2x_2,0)^T$. Also
$$
\operatorname{Bild}(A)=\left\langle\begin{pmatrix}1\\0\end{pmatrix}\right\rangle.
$$
Der [[Rang]] ist $1$. Zusammen mit dem [[Kern]] ergibt das den Dimensionssatz.

## Typische Fehler
- Das Bild mit dem Definitionsraum verwechseln.
- Eine Basis aus den Zeilen statt aus den Pivotspalten der ursprünglichen Matrix bilden.
