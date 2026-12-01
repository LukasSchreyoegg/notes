---
fach: Experimentalphysik
semester: 1
kapitel: "06 - Starrer Körper"
aliases: [Kreisel, Präzession, gyroscope, precession]
tags: [experimentalphysik, mechanik, rotation]
---
# Kreisel und Präzession (gyroscope and precession)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/rigid-body/gyroscope/)

Ein schnell rotierender Kreisel kippt unter einem seitlichen Drehmoment nicht sofort in Kraftrichtung. Das Drehmoment ändert den Drehimpuls und dreht dessen Richtung: Der Kreisel präzediert.

## Grundgleichung

$$
\frac{d\vec L}{dt}=\vec\tau.
$$

Bei schneller Rotation ist $|\vec L|$ groß. Ein Drehmoment senkrecht zu $\vec L$ ändert zunächst vor allem die Richtung des Drehimpulses.

## Präzessionsrate
Für einen schnell rotierenden symmetrischen Kreisel mit Drehimpuls $L\approx I_3\omega_{\mathrm{spin}}$ und Gravitationsmoment $\tau=mgd$ gilt näherungsweise

$$
\Omega_{\mathrm p}=\frac{\tau}{L}
=\frac{mgd}{I_3\omega_{\mathrm{spin}}}.
$$

$d$ ist der Abstand des Schwerpunkts von der Auflage. Je schneller der Spin, desto langsamer die Präzession.

## Intuition
Das Drehmoment zeigt seitlich zum Drehimpuls. Ein kleiner Richtungswechsel von $\vec L$ ergibt deshalb eine Bewegung um die Vertikale, nicht direkt nach unten.

## Verbindung
Die Präzession folgt aus der Drehmomentgleichung und dem [[Drehimpuls]]. Wie groß $L$ bei gegebener Spinrate ist, hängt vom [[Trägheitsmoment und Steinerscher Satz]] ab.

## Typische Fehler
- Präzession als Reibung oder „stabilisierende Kraft“ erklären.
- Für den schnellen Kreisel $L=I\omega$ verwenden, ohne die relevante Achse und das Trägheitsmoment zu benennen.
