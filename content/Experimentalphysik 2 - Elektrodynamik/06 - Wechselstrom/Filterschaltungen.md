---
fach: Experimentalphysik
semester: 2
kapitel: "06 - Wechselstrom"
aliases: [Tiefpass, Hochpass, electrical filters]
tags: [experimentalphysik, elektrodynamik, wechselstrom]
---
# Filterschaltungen (electrical filters)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/ac-circuits/ac-elements/)

Ein Filter lässt bestimmte Frequenzen weitgehend durch und dämpft andere. Schon ein Widerstand und ein Kondensator bilden einen frequenzabhängigen Spannungsteiler.

## RC-Tiefpass
Ausgang über dem Kondensator:

$$
H(\omega)=\frac{\underline U_{\mathrm{out}}}{\underline U_{\mathrm{in}}}
=\frac1{1+i\omega RC}.
$$

Für $\omega\ll1/RC$ ist $|H|\approx1$; hohe Frequenzen werden gedämpft.

## RC-Hochpass
Ausgang über dem Widerstand:

$$
H(\omega)=\frac{i\omega RC}{1+i\omega RC}.
$$

Tiefe Frequenzen werden gedämpft, hohe Frequenzen passieren.

## Grenzfrequenz
Bei beiden Schaltungen

$$
\omega_c=\frac1{RC},\qquad f_c=\frac1{2\pi RC}.
$$

Bei $f_c$ ist die Ausgangsamplitude auf $1/\sqrt2$ des Durchlasswerts gefallen (−3 dB).

## Beispiel
Für $R=1{,}0\,\mathrm{k\Omega}$ und $C=100\,\mathrm{nF}$:

$$
f_c=\frac1{2\pi\cdot10^3\cdot10^{-7}}\approx1{,}59\,\mathrm{kHz}.
$$

## Verbindung
Die Übertragungsfunktion folgt aus den komplexen Impedanzen: [[Komplexe Wechselstromrechnung]]. Die Kondensatorzeitkonstante ist dieselbe wie im [[RC-Kreis]].

## Typische Fehler
- Ausgangsspannung über dem falschen Bauteil nehmen; das vertauscht Tief- und Hochpass.
- Grenzfrequenz in Hz mit $\omega_c$ in rad/s gleichsetzen.
