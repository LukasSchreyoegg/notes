---
fach: Experimentalphysik
semester: 1
kapitel: "09 - Hydromechanik"
aliases: [dynamische Viskosität, viscosity]
tags: [experimentalphysik, mechanik, strömung]
---
# Viskosität (viscosity)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/fluids/viscous-flow/)

Viskosität beschreibt die innere Reibung einer Flüssigkeit oder eines Gases: Benachbarte Schichten bremsen sich, wenn sie unterschiedlich schnell fließen.

## Newtonsches Fluid
Für eine einfache Scherströmung ist die Schubspannung proportional zum Geschwindigkeitsgradienten:

$$
\tau=\eta\frac{dv}{dy}.
$$

$\eta$ heißt dynamische Viskosität; Einheit $\mathrm{Pa\,s}$. Große $\eta$ bedeutet, dass stärkere Spannung für denselben Geschwindigkeitsgradienten nötig ist.

## Stokes-Reibung
Eine kleine Kugel mit Radius $r$ bewegt sich langsam durch ein viskoses Fluid. Bei kleiner Reynolds-Zahl gilt

$$
F_{\mathrm{St}}=6\pi\eta r v
$$

entgegen der Bewegungsrichtung. Das ist eine Näherung für laminare, langsame Strömung um eine Kugel.

## Beispiel
Eine Kugel mit $r=1{,}0\,\mathrm{mm}$ bewegt sich mit $v=0{,}10\,\mathrm{m/s}$ in einem Fluid mit $\eta=1{,}0\,\mathrm{Pa\,s}$:

$$
F_{\mathrm{St}}=6\pi(1)(10^{-3})(0{,}1)=1{,}9\cdot10^{-3}\,\mathrm N.
$$

## Zusammenhang
Viskosität dissipiert mechanische Energie und ist eine Voraussetzung, die die ideale [[Bernoulli-Gleichung]] vernachlässigt.

## Typische Fehler
- Stokes-Gesetz bei hoher Geschwindigkeit oder turbulenter Strömung verwenden.
- Viskosität mit Dichte verwechseln: Dichte misst Masse pro Volumen, Viskosität innere Reibung.
