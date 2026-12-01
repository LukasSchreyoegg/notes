---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [Poincaré-Lemma, Poincare lemma]
tags: [analysis]
---
# Poincaré-Lemma (Poincaré lemma)

Das Poincaré-Lemma verbindet eine lokale Ableitungsbedingung mit der Existenz eines Potentials. Die Topologie des Gebiets ist dabei entscheidend.

## Aussage für Vektorfelder
Auf einem sternförmigen Gebiet $U\subseteq\mathbb R^n$ ist jedes hinreichend glatte rotationsfreie Vektorfeld konservativ: Aus $\operatorname{rot}F=0$ folgt $F=\nabla\phi$.

In zwei Dimensionen lautet die Bedingung für $F=(P,Q)$:

$$
\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.
$$

## Warum die Gebietsgestalt zählt
Auf einem Gebiet mit Loch kann ein Feld rotationsfrei sein und trotzdem kein globales Potential besitzen. Zum Beispiel $F(x,y)=(-y/r^2,x/r^2)$ auf $\mathbb R^2\setminus\{0\}$ hat Rotation null, aber sein Integral um den Ursprung ist $2\pi$.

Der Ursprung fehlt, daher ist das Gebiet nicht einfach zusammenhängend. Die lokale Bedingung allein kontrolliert keine geschlossene Kurve, die das Loch umschließt.

## Folgen
Auf sternförmigen oder einfach zusammenhängenden Gebieten ist rotationsfrei gleichbedeutend mit konservativ (unter passenden Glattheitsannahmen): [[Konservatives Vektorfeld]]. Kurvenintegrale berechnen sich dann nur über Endpunkte: [[Kurvenintegral]].

## Typischer Fehler
„Rotation null ⇒ Potential“ ohne das Gebiet zu prüfen. Das ist nur unter einer geeigneten Topologie garantiert.
