---
fach: Experimentalphysik
semester: 2
kapitel: "03 - Magnetostatik"
aliases: [Ampèresches Umlaufgesetz, Ampère's law]
tags: [experimentalphysik, elektrodynamik, magnetostatik]
---
# Ampèresches Gesetz (Ampère's law)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/magnetic-fields/ampere-law/)

Das Ampèresche Gesetz verknüpft den Umlauf des Magnetfelds mit dem Strom, der die geschlossene Kurve durchsetzt. Es ist besonders nützlich bei hoher Symmetrie.

## Magnetostatik

$$
\oint_C\vec B\cdot d\vec\ell=\mu_0 I_{\mathrm{eingeschlossen}}.
$$

Die Umlaufrichtung und Flächennormale hängen über die rechte-Hand-Regel zusammen.

## Beispiel: langer gerader Draht
Wähle einen Kreis Radius $r$ um den Draht. $B$ ist tangential und überall gleich:

$$
B(2\pi r)=\mu_0I\quad\Rightarrow\quad
B=\frac{\mu_0I}{2\pi r}.
$$

Das Ergebnis stimmt mit dem [[Biot-Savart-Gesetz]] überein.

## Lange Spule
Für eine lange Spule mit Windungsdichte $n=N/L$ und Strom $I$ ist im Inneren näherungsweise

$$
B\approx\mu_0 n I,
$$

außerhalb ist das Feld klein. Randfelder werden vernachlässigt.

## Verbindung
Ströme erzeugen Magnetfelder; auf bewegte Ladungen im Feld wirkt die [[Lorentzkraft]]. Zeitlich veränderliche Felder benötigen die Maxwell-Ergänzung: [[Maxwell-Gleichungen]].

## Typische Fehler
- Ampèresches Gesetz als allgemeine Feldformel ohne Symmetrie verwenden; es gilt immer, aber $B$ lässt sich nicht immer herausziehen.
- Den eingeschlossenen Strom mit dem Strom durch die Kurve verwechseln.
