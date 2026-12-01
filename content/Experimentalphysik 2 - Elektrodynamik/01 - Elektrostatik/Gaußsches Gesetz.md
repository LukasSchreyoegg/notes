---
fach: Experimentalphysik
semester: 2
kapitel: "01 - Elektrostatik"
aliases: [Gaußsches Gesetz, Gaußscher Satz, Gauss's law]
tags: [experimentalphysik, elektrodynamik, elektrostatik]
---
# Gaußsches Gesetz (Gauss's law)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/electrostatics/gauss-law/)

Der elektrische Fluss durch eine geschlossene Fläche hängt nur von der eingeschlossenen Gesamtladung ab. Mit Symmetrie lässt sich daraus das Feld besonders schnell bestimmen.

## Aussage

$$
\oint_{\partial V}\vec E\cdot d\vec A
=\frac{Q_{\mathrm{innen}}}{\varepsilon_0}.
$$

$d\vec A$ zeigt senkrecht nach außen. Der Fluss zählt, wie viel Feld die geschlossene Fläche netto verlässt.

## Wann hilft es beim Feld?
Wähle eine Gaußfläche, auf der Symmetrie das Feld konstant oder tangential macht:

- Kugelsymmetrie: Kugelfläche.
- Zylindersymmetrie: Zylinder.
- Ebenensymmetrie: Pillbox.

Das Gesetz gilt immer; es ist nur nicht immer einfach, daraus $E$ zu berechnen.

## Beispiel: Punktladung
Für Ladung $Q$ im Mittelpunkt einer Kugel mit Radius $r$ ist $E$ überall gleich groß und radial:

$$
E(4\pi r^2)=\frac Q{\varepsilon_0}
\quad\Rightarrow\quad E=\frac{Q}{4\pi\varepsilon_0r^2}.
$$

Das ist das [[Elektrisches Feld|Coulomb-Feld]].

## Verbindung
Die differentielle Form lautet $\nabla\cdot\vec E=\rho/\varepsilon_0$. Die Kraftwirkung auf Ladungen folgt aus $\vec F=q\vec E$; der [[Coulombsches Gesetz|Coulomb-Ausdruck]] ist der Spezialfall einer Punktladung.

## Typische Fehler
- Eine offene Fläche verwenden: Gauß' Gesetz braucht eine geschlossene Oberfläche.
- Eine beliebige Gaußfläche mit Symmetrie verwechseln; das Feld ist nur bei passender Ladungsverteilung konstant.
