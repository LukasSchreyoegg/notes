---
fach: Experimentalphysik
semester: 1
kapitel: "08 - Wellen"
aliases: [stehende Welle, standing wave]
tags: [experimentalphysik, mechanik, wellen]
---
# Stehende Welle (standing wave)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/waves/string/)

Eine stehende Welle entsteht durch Überlagerung zweier gleichartiger Wellen, die in entgegengesetzte Richtungen laufen. Es gibt feste Orte ohne Bewegung (Knoten) und mit maximaler Bewegung (Bäuche).

## Entstehung
Für zwei Wellen $A\cos(kx-\omega t)$ und $A\cos(kx+\omega t)$ gilt

$$
u(x,t)=2A\cos(kx)\cos(\omega t).
$$

Die Orts- und Zeitabhängigkeit trennen sich: Das Muster wandert nicht, sondern schwingt an jedem Ort mit ortsabhängiger Amplitude.

## Knoten und Bäuche
- Knoten: $\cos(kx)=0$; dort ist $u$ immer null.
- Bäuche: $|\cos(kx)|=1$; dort schwingt die Saite maximal.
- Abstand benachbarter Knoten: $\lambda/2$.

## Saite mit festen Enden
Für eine Saite der Länge $L$, an beiden Enden fest, müssen $u(0,t)=u(L,t)=0$ gelten:

$$
\lambda_n=\frac{2L}{n},\qquad f_n=\frac{nc}{2L},\qquad n=1,2,3,\ldots
$$

## Verbindung
Reflexion am Rand überlagert die hinlaufende und rücklaufende Welle. Die Grundlage ist die [[Harmonische Welle]] und das [[Wellengleichung|Wellengleichungsmodell]].

## Typische Fehler
- Knoten und Bäuche vertauschen.
- Die Randbedingungen ignorieren: Sie wählen aus, welche Wellenlängen erlaubt sind.
