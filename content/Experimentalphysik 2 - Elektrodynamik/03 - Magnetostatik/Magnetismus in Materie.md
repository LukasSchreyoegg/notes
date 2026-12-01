---
fach: Experimentalphysik
semester: 2
kapitel: "03 - Magnetostatik"
aliases: [Magnetisierung, magnetic materials]
tags: [experimentalphysik, elektrodynamik, magnetostatik]
---
# Magnetismus in Materie (magnetic materials)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/magnetic-fields/materials/)

Materie verändert das angelegte Magnetfeld, weil mikroskopische magnetische Momente auf das Feld reagieren. Die Antwort hängt von der Struktur des Materials ab.

## Magnetisierung und Feld
Die Magnetisierung $\vec M$ ist magnetisches Dipolmoment pro Volumen. Mit dem Hilfsfeld $\vec H$ gilt

$$
\vec B=\mu_0(\vec H+\vec M).
$$

Für ein lineares, isotropes Material: $\vec M=\chi_m\vec H$ und $\vec B=\mu_0\mu_r\vec H$, mit $\mu_r=1+\chi_m$.

## Materialtypen
- **Diamagnetisch:** induzierte Antwort wirkt dem äußeren Feld entgegen; $\chi_m<0$, meist schwach.
- **Paramagnetisch:** vorhandene Momente richten sich teilweise am Feld aus; $\chi_m>0$, meist schwach.
- **Ferromagnetisch:** Domänen können sich stark ausrichten; Magnetisierung kann nach Entfernen des Felds teilweise bestehen bleiben (Hysterese).

## Intuition
Das äußere Feld ordnet mikroskopische Momente. Wie stark sie folgen und ob sie nachher geordnet bleiben, bestimmt das makroskopische Verhalten.

## Verbindung
Magnetische Dipole reagieren mit $\vec\tau=\vec m\times\vec B$: [[Magnetischer Dipol]]. Felder von Strömen folgen dem [[Ampèresches Gesetz]].

## Typische Fehler
- $B$, $H$ und $M$ gleichsetzen: Sie beschreiben verschiedene Beiträge.
- Lineare Materialbeziehung auf Ferromagnete über den ganzen Feldbereich anwenden; dort kann die Magnetisierung sättigen und Hysterese zeigen.
