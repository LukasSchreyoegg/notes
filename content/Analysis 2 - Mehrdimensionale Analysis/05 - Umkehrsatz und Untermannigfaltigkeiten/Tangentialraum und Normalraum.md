---
fach: Analysis
semester: 2
kapitel: "05 - Umkehrsatz und Untermannigfaltigkeiten"
aliases: [Tangentialraum, Normalraum, tangent and normal space]
tags: [analysis]
---
# Tangentialraum und Normalraum (tangent and normal space)

Der Tangentialraum enthält die Richtungen, in die man sich entlang einer Fläche im ersten Näherungsschritt bewegen kann. Der Normalraum steht senkrecht zu allen solchen Richtungen.

## Parametrisierte Fläche
Ist $M$ lokal durch $\phi:U\subseteq\mathbb R^k\to\mathbb R^n$ parametrisiert, dann

$$
T_pM=\operatorname{Bild}D\phi(u_0),\qquad p=\phi(u_0).
$$

Die Spalten von $D\phi(u_0)$ spannen die möglichen Tangentenrichtungen auf.

## Niveaufläche
Für $M=\{x:F(x)=0\}$ mit regulärem Punkt $p$ gilt

$$
T_pM=\ker DF(p),\qquad N_pM=(T_pM)^\perp.
$$

Bei einer skalaren Nebenbedingung $g(x)=0$ ist $\nabla g(p)$ ein Normalenvektor.

## Beispiel
Für den Einheitskreis $g(x,y)=x^2+y^2-1=0$ ist $\nabla g=(2x,2y)$ normal zum Kreis. Am Punkt $(1,0)$ ist der Normalvektor horizontal; die Tangente verläuft vertikal.

## Verbindung
Untermannigfaltigkeiten entstehen durch reguläre Niveaugleichungen: [[Untermannigfaltigkeit]]. Bei Extrema auf einer Nebenbedingung muss der Gradient der Zielfunktion normal zur zulässigen Fläche stehen: [[Extrema unter Nebenbedingungen]].

## Typischer Fehler
Den Gradienten der Nebenbedingung als Tangentialvektor verwenden. Er steht normal auf der Niveaufläche.
