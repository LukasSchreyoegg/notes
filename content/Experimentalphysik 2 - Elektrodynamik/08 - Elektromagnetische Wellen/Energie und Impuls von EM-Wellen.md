---
fach: Experimentalphysik
semester: 2
kapitel: "08 - Elektromagnetische Wellen"
aliases: [Poynting-Vektor, Strahlungsdruck, energy and momentum of electromagnetic waves]
tags: [experimentalphysik, elektrodynamik, wellen]
---
# Energie und Impuls von EM-Wellen (energy and momentum of electromagnetic waves)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/em-waves/plane-wave/)

Elektromagnetische Felder transportieren Energie und Impuls. Der Poynting-Vektor gibt Richtung und Stärke des Energieflusses an.

## Energiedichte und Energiefluss

$$
u=\frac12\varepsilon_0E^2+\frac{B^2}{2\mu_0},\qquad
\vec S=\frac1{\mu_0}\vec E\times\vec B.
$$

$u$ ist Energie pro Volumen; $\vec S$ ist Leistung pro Fläche (W/m²). Für eine ebene Vakuumwelle sind die elektrischen und magnetischen Energieanteile gleich groß.

## Intensität und Strahlungsdruck
Für sinusförmige Wellen ist die mittlere Intensität $I=\langle|\vec S|\rangle$. Bei senkrechtem Einfall:

- absorbierende Fläche: $p_{\mathrm{rad}}=I/c$,
- ideal spiegelnde Fläche: $p_{\mathrm{rad}}=2I/c$.

Der Faktor zwei kommt von der Impulsumkehr bei Reflexion.

## Beispiel
Eine absorbierende Fläche erhält $I=500\,\mathrm{W/m^2}$:

$$
p_{\mathrm{rad}}=\frac{500}{3{,}0\cdot10^8}=1{,}7\cdot10^{-6}\,\mathrm{Pa}.
$$

## Verbindung
Die Felder transportieren Energie entlang $\vec E\times\vec B$: [[Ebene elektromagnetische Welle]]. Die Entstehung der Welle folgt aus den [[Maxwell-Gleichungen]].

## Typische Fehler
- Energiedichte und Intensität gleichsetzen; eine ist pro Volumen, die andere pro Fläche und Zeit.
- Beim idealen Spiegel den Impulswechsel und damit den Faktor zwei vergessen.
