---
fach: Experimentalphysik
semester: 1
kapitel: "03 - Dynamik"
aliases: [Newtonsche Gravitation, gravitational force]
tags: [experimentalphysik, mechanik, dynamik]
---
# Gravitation (gravitation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/orbits/kepler/)

Jede Masse zieht jede andere Masse an. Die Kraft nimmt mit dem Quadrat des Abstands ab und wirkt entlang der Verbindungslinie.

## Newtons Gravitationsgesetz

$$
F=G\frac{m_1m_2}{r^2},\qquad
\vec F_{1\to2}=-G\frac{m_1m_2}{r^3}\,\vec r_{1\to2}.
$$

Hier ist $G$ die Gravitationskonstante und $r$ der Abstand der Schwerpunkte. Die Kräfte auf beide Körper sind gleich groß und entgegengesetzt.

## Gewicht nahe der Erde
Für einen Körper nahe der Erdoberfläche gilt näherungsweise

$$
F_G=mg,\qquad g\approx9{,}81\,\mathrm{m/s^2}.
$$

Die Gravitationsfeldstärke einer kugelsymmetrischen Masse $M$ ist $g(r)=GM/r^2$.

## Potentielle Energie
Für zwei Massen mit Nullniveau im Unendlichen:

$$
U(r)=-G\frac{Mm}{r}.
$$

Nahe einer Planetenoberfläche wird daraus für kleine Höhenänderungen $\Delta U\approx mg\,\Delta h$.

## Beispiel
Ein Rucksack mit $m=3{,}0\,\mathrm{kg}$ erfährt nahe der Erde die Gewichtskraft $F_G=mg=29{,}4\,\mathrm N$ nach unten.

## Typische Fehler
- Gravitationskraft mit dem Abstand statt mit $1/r^2$ skalieren.
- $g$ als universelle Konstante behandeln; es hängt vom Himmelskörper und vom Abstand ab.
- Das negative Vorzeichen von $U=-GMm/r$ übersehen: Nullniveau liegt im Unendlichen.
