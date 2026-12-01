---
fach: Experimentalphysik
semester: 1
kapitel: "08 - Wellen"
aliases: [Wellengleichung, wave equation]
tags: [experimentalphysik, mechanik, wellen]
---
# Wellengleichung (wave equation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/waves/string/)

Die Wellengleichung beschreibt, wie eine Auslenkung durch Raum und Zeit läuft. Eine lokale Auslenkung beeinflusst ihre Nachbarschaft und breitet sich mit endlicher Geschwindigkeit aus.

## Eindimensionale Wellengleichung

$$
\frac{\partial^2 u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}.
$$

$u(x,t)$ ist die Auslenkung, $c$ die Ausbreitungsgeschwindigkeit. Die zweite Zeit- und Ortsableitung stehen in Beziehung, weil die lokale Krümmung die Beschleunigung bestimmt.

## Beispiel: Saite
Für eine gespannte Saite mit Zugkraft $F_S$ und linearer Massendichte $\mu$ gilt

$$
c=\sqrt{\frac{F_S}{\mu}}.
$$

Stärkere Spannung beschleunigt die Welle; größere Masse pro Länge verlangsamt sie.

## Lösungen
Eine nach rechts laufende Form ist $u(x,t)=f(x-ct)$, eine nach links laufende $u(x,t)=g(x+ct)$. Eine harmonische Lösung ist die [[Harmonische Welle]].

## Typische Fehler
- Wellenbewegung mit dem Transport des Mediums verwechseln: Teilchen schwingen lokal, die Störung wandert.
- $c$ als Teilchengeschwindigkeit lesen.
