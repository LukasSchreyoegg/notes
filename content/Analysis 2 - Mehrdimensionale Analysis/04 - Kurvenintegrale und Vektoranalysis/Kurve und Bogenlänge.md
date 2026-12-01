---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [parametrisierte Kurve, Bogenlänge, curve and arc length]
tags: [analysis]
---
# Kurve und Bogenlänge (curve and arc length)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/several-variables/curves/)

Eine parametrisierte Kurve beschreibt, wie sich ein Punkt durch den Raum bewegt. Die Norm der Geschwindigkeit misst, wie schnell die Kurve ihre Spur durchläuft.

## Parametrisierte Kurve
Eine Abbildung $\gamma:[a,b]\to\mathbb R^n$ heißt Kurve. Ist $\gamma$ stetig differenzierbar, ist

$$
\gamma'(t)
$$

der Tangenten- oder Geschwindigkeitsvektor. Derselbe geometrische Weg kann unterschiedlich schnell durchlaufen werden.

## Bogenlänge
Die Länge einer $C^1$-Kurve ist

$$
L(\gamma)=\int_a^b\|\gamma'(t)\|\,dt.
$$

Sie addiert die infinitesimalen Wegstücke. Eine Umparametrisierung ändert die Länge nicht, solange sie denselben Weg einmal in derselben Richtung durchläuft.

## Beispiel
Für den Kreis $\gamma(t)=(R\cos t,R\sin t)$, $0\le t\le2\pi$, ist $\|\gamma'(t)\|=R$. Also $L=\int_0^{2\pi}R\,dt=2\pi R$.

## Verbindung
Bogenlänge gewichtet skalare Kurvenintegrale mit $ds=\|\gamma'(t)\|dt$. Vektorfelder werden entlang der Tangente integriert: [[Kurvenintegral]].

## Typischer Fehler
Bei einer Kurve $\gamma(t)$ die Geschwindigkeit $\gamma'(t)$ mit der geometrischen Kurve selbst verwechseln.
