---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [komplexe Zahl, complex numbers, Gaußsche Zahlenebene]
tags: [analysis]
---
# Komplexe Zahlen (complex numbers)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/complex-numbers/)

Komplexe Zahlen erweitern die reellen Zahlen um eine Richtung, in der eine Zahl mit Quadrat $-1$ existiert. Sie lassen sich als Punkte oder Pfeile in der Ebene auffassen.

## Definition
Eine komplexe Zahl hat die Form $z=a+ib$ mit $a,b\in\mathbb R$ und $i^2=-1$.

- $\operatorname{Re}(z)=a$: Realteil; $\operatorname{Im}(z)=b$: Imaginärteil.
- $\bar z=a-ib$: konjugiert komplexe Zahl.
- $|z|=\sqrt{a^2+b^2}$: Betrag, also Abstand zum Ursprung.

## Rechnen
Addition und Multiplikation erfolgen wie gewohnt, wobei $i^2=-1$ eingesetzt wird:

$$
(a+ib)(c+id)=(ac-bd)+i(ad+bc).
$$

Für $z\ne0$ gilt $\frac1z=\frac{\bar z}{|z|^2}$. Das Konjugieren ändert das Vorzeichen des Imaginärteils und hilft daher beim Dividieren.

## Polarform
Mit $r=|z|$ und Winkel $\varphi$:

$$
z=r(\cos\varphi+i\sin\varphi)=re^{i\varphi}.
$$

Beim Multiplizieren werden Beträge multipliziert und Winkel addiert. Das macht komplexe Zahlen nützlich für Schwingungen und Exponentiallösungen von [[Lineare DGL|linearen Differentialgleichungen]].

## Beispiel
$(1+i)^2=1+2i+i^2=2i$. Geometrisch hat $1+i$ Betrag $\sqrt2$ und Winkel $\pi/4$; Quadrieren verdoppelt den Winkel zu $\pi/2$.

## Typischer Fehler
$i$ ist keine gewöhnliche Variable: Bei jeder Rechnung gilt $i^2=-1$, nicht $i^2$ als unbekannter Term stehen zu lassen.
