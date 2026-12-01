---
fach: Lineare Algebra
semester: 1
kapitel: "03 - Lineare Abbildungen"
aliases: [linearer Operator, linear map]
tags: [lineare-algebra, lineare-abbildung]
---
# Lineare Abbildung (linear map)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/linear-algebra-visualizations/linear-maps/)

Eine lineare Abbildung erhält die Rechenstruktur: Addieren vor oder nach der Abbildung führt zum gleichen Ergebnis.

## Definition
Für $K$-Vektorräume $V,W$ heißt $\varphi:V\to W$ linear, wenn für alle $v,w\in V$ und $a\in K$ gilt:
$$
\varphi(v+w)=\varphi(v)+\varphi(w),\qquad
\varphi(av)=a\varphi(v).
$$
Zusammengefasst: $\varphi(av+bw)=a\varphi(v)+b\varphi(w)$.

- Additionserhaltung behandelt Summen.
- Homogenität behandelt Skalare.
- Daraus folgt $\varphi(0)=0$.

## Erklärung
**Warum ist $x\mapsto 2x+1$ nicht linear?**
Es schickt $0$ auf $1$. Eine lineare Abbildung muss den Nullvektor festlassen.

**Bilder einer Basis reichen.**
Ist eine Basis bekannt, bestimmen die Bilder ihrer Basisvektoren die ganze Abbildung eindeutig ([[Darstellungsmatrix]]).

## Intuition
Eine lineare Abbildung kann drehen, spiegeln, strecken, projizieren oder Richtungen zusammendrücken. Geraden durch den Ursprung bleiben Geraden durch den Ursprung oder werden auf den Nullpunkt abgebildet.

## Beispiel
Für $\varphi(x,y)=(x+y,y)$ gilt
$$
\varphi\big(a(x_1,y_1)+b(x_2,y_2)\big)
=a\varphi(x_1,y_1)+b\varphi(x_2,y_2),
$$
also ist $\varphi$ linear. Sie lässt sich durch eine Matrix darstellen; ihre Richtungen des Verschwindens und Erreichens liegen im [[Kern]] und [[Bild]].

## Typische Fehler
- Eine affine Abbildung mit konstantem Zusatzterm für linear halten.
- Nur die Additionsregel oder nur die Skalarregel prüfen.
