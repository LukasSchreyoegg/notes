---
fach: Analysis
semester: 2
kapitel: "06 - DGL und Variationsrechnung"
aliases: [isoperimetrische Variationsrechnung, constrained variational problem]
tags: [analysis]
---
# Variationsrechnung mit Nebenbedingungen (constrained variational problem)

Eine Nebenbedingung schränkt die zulässigen Kurven ein. Wie bei endlichdimensionalen Extrema führt ein Multiplikator die Bedingung in die zu optimierende Größe ein.

## Isoperimetrische Bedingung
Extremiere

$$
J[y]=\int_a^b L(x,y,y')\,dx
$$

unter der Nebenbedingung

$$
K[y]=\int_a^b G(x,y,y')\,dx=c.
$$

Für reguläre stationäre Lösungen gibt es einen konstanten Multiplikator $\lambda$, sodass $y$ die Euler-Lagrange-Gleichung zum erweiterten Integranden $L+\lambda G$ erfüllt:

$$
\frac{\partial (L+\lambda G)}{\partial y}
-\frac{d}{dx}\left(\frac{\partial (L+\lambda G)}{\partial y'}\right)=0.
$$

## Vorgehen
1. Zielfunktional und Nebenbedingungsfunktional aufschreiben.
2. $L+\lambda G$ bilden.
3. Euler-Lagrange-Gleichung lösen.
4. $\lambda$ und Integrationskonstanten über Randbedingungen und Nebenbedingung bestimmen.

## Beispielansatz
Für stationäre $\int (y')^2dx$ unter $\int y^2dx=c$ lautet der erweiterte Integrand $(y')^2+\lambda y^2$. Die Euler-Lagrange-Gleichung ergibt $y''=\lambda y$; Randwerte und Integralbedingung wählen die zulässigen Lösungen aus.

## Zusammenhang
Das ist das funktionale Gegenstück zu Lagrange-Multiplikatoren bei endlichdimensionalen Extrema: [[Extrema unter Nebenbedingungen]]. Ohne Nebenbedingung genügt die gewöhnliche [[Euler-Lagrange-Gleichung]].

## Typischer Fehler
Die Nebenbedingung nur nach dem Lösen prüfen. Sie muss bereits über den Multiplikator in die stationäre Bedingung eingehen.
