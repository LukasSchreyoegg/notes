---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [exakte Differentialgleichung, exact differential equation]
tags: [analysis]
---
# Exakte DGL (exact differential equation)

Eine exakte DGL ist ein totales Differential. Deshalb bleibt entlang jeder Lösung eine Potentialfunktion konstant.

## Form und Bedingung
Eine Gleichung

$$
M(x,y)\,dx+N(x,y)\,dy=0
$$

heißt exakt, wenn es ein $\Phi$ gibt mit $\Phi_x=M$ und $\Phi_y=N$. Auf einem einfach zusammenhängenden Gebiet ist bei hinreichend glatten $M,N$ die Bedingung

$$
\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}
$$

hinreichend für Exaktheit.

## Lösung finden
Integriere $M$ nach $x$:

$$
\Phi(x,y)=\int M(x,y)\,dx+C(y).
$$

Bestimme $C(y)$ so, dass $\Phi_y=N$. Dann sind die Lösungskurven $\Phi(x,y)=C_0$.

## Beispiel
$y\,dx+x\,dy=0$ ist exakt, denn $M_y=1=N_x$. Eine Potentialfunktion ist $\Phi(x,y)=xy$, also sind die Lösungen $xy=C$.

## Zusammenhang
Die Exaktheitsbedingung ist die zweidimensionale Form von „Rotation null ⇒ Potential“: [[Poincaré-Lemma]]. Das Konzept der Potentiale begegnet auch bei [[Konservatives Vektorfeld]].

## Typische Fehler
- Beim Integrieren nach $x$ die „Integrationskonstante“ als Funktion $C(y)$ vergessen.
- Die Gleichung $M_y=N_x$ ohne passende Gebietsvoraussetzung als global hinreichend ansehen.
