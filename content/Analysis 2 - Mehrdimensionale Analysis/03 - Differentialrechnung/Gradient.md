---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [Gradient, grad, gradient vector]
tags: [analysis]
---
# Gradient (gradient)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/gradient/)

Der Gradient einer skalaren Funktion zeigt in die Richtung des stärksten Anstiegs. Seine Länge ist die maximale Steigung pro Längeneinheit.

![[Gradient_Niveaulinien.svg]]

## Definition
Für $f:\mathbb R^n\to\mathbb R$:

$$
\nabla f(x)=\begin{pmatrix}\partial f/\partial x_1\\\vdots\\\partial f/\partial x_n\end{pmatrix}.
$$

Der Gradient ist der Vektor, der die lineare Abbildung $Df(x)$ über das euklidische Skalarprodukt darstellt:

$$
Df(x)v=\nabla f(x)\cdot v.
$$

## Richtungsableitung und Niveaumengen
Für einen Einheitsvektor $v$ ist die Steigung in Richtung $v$ gleich $\nabla f\cdot v$. Sie wird maximal für $v=\nabla f/\|\nabla f\|$.

Der Gradient steht senkrecht auf der Niveaumenge $f(x)=c$, sofern dort $\nabla f\ne0$.

## Beispiel
Für $f(x,y)=x^2+3y^2$ gilt $\nabla f=(2x,6y)$. Im Punkt $(1,1)$ zeigt $(2,6)$ in Richtung des steilsten Anstiegs.

## Verbindung
Der Gradient fasst die [[Partielle Ableitung|partiellen Ableitungen]] zusammen und berechnet [[Richtungsableitung|Richtungsableitungen]]. Für Extrema muss er im Inneren verschwinden: [[Lokale Extrema im Rn]].

## Typischer Fehler
Gradient und Ableitung verwechseln: $Df(x)$ ist eine lineare Abbildung (bei skalarer Funktion ein Zeilenvektor), $\nabla f(x)$ ihr darstellender Spaltenvektor.
