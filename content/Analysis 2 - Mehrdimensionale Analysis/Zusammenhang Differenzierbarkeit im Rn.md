---
fach: Analysis
semester: 2
aliases: [Zusammenhang totale Ableitung und partielle Ableitungen, differentiability in Rn]
tags: [analysis, zusammenhang]
---
# Was Differenzierbarkeit im $\mathbb R^n$ zusammenhält

In mehreren Variablen ist totale Differenzierbarkeit stärker als die Existenz einzelner partieller oder Richtungsableitungen: Sie verlangt eine gemeinsame lineare Näherung für alle Richtungen.

## Was die Begriffe messen
| Begriff | Was wird geprüft? | Bild im Kopf |
|---|---|---|
| partielle Ableitung | Änderung entlang einer Koordinatenachse | eine Achsenrichtung festhalten |
| Richtungsableitung | Änderung entlang einer gewählten Richtung | ein einzelner Testpfeil |
| totale Ableitung | ein linearer Operator approximiert alle kleinen Änderungen zugleich | eine lokale Tangentialebene |
| Gradient | Vektor, der die Ableitung einer skalaren Funktion über das Skalarprodukt darstellt | Richtung des steilsten Anstiegs |

## Die Implikationen
Totale Differenzierbarkeit impliziert Stetigkeit und die Existenz aller Richtungsableitungen:

$$
Df(x_0)v=D_vf(x_0).
$$

Insbesondere sind die partiellen Ableitungen die Richtungsableitungen entlang der Basisvektoren. Für skalare Funktionen gilt $Df(x_0)v=\nabla f(x_0)\cdot v$.

Sind die partiellen Ableitungen in einer Umgebung vorhanden und stetig, dann ist $f$ total differenzierbar. Die Umkehrung und die schwächeren Bedingungen gelten nicht automatisch.

## Gegenbeispiel: partielle Ableitungen reichen nicht
Setze

$$
f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}
$$

Beide partiellen Ableitungen im Ursprung existieren und sind null. Auf der Diagonale $y=x$ ist für $(x,x)\ne(0,0)$ aber $f(x,x)=1/2$. Also ist $f$ dort nicht einmal stetig und folglich nicht total differenzierbar.

## Warum die lineare Abbildung zentral ist
Sie ist unabhängig von der Annäherungsrichtung und macht die Kettenregel zur Multiplikation von [[Jacobi-Matrix und Kettenregel|Jacobi-Matrizen]]. Der [[Gradient]] ist ihre Vektordarstellung für skalare Funktionen; die [[Taylorformel im Rn]] ergänzt die lineare Näherung um Krümmung.

## Typische Fehler
- Aus partieller Differenzierbarkeit auf totale Differenzierbarkeit schließen.
- Einzelne Richtungsableitungen als eine gemeinsame lineare Näherung ansehen.
- Gradient und totale Ableitung gleichsetzen, obwohl der Gradient nur für skalare Funktionen der darstellende Vektor ist.
