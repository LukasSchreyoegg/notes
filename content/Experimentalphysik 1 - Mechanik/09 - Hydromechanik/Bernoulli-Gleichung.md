---
fach: Experimentalphysik
semester: 1
kapitel: "09 - Hydromechanik"
aliases: [Bernoulli-Gesetz, Bernoulli equation]
tags: [experimentalphysik, mechanik, strömung]
---
# Bernoulli-Gleichung (Bernoulli equation)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/mechanics-visualizations/fluids/bernoulli/)

In einer idealen Strömung tauschen Druck, Bewegungsenergie und Lageenergie Anteile aus. Entlang einer Stromlinie bleibt ihre Summe konstant.

## Aussage
Für stationäre, inkompressible, reibungsfreie Strömung:

$$
p+\frac12\rho v^2+\rho gh=\text{konstant}.
$$

- $p$: Druckenergie pro Volumen.
- $\frac12\rho v^2$: kinetische Energie pro Volumen.
- $\rho gh$: Lageenergie pro Volumen.

Die Kontinuitätsgleichung ergänzt bei inkompressibler Strömung $Av=\text{konstant}$.

## Beispiel: Verengtes Rohr
Wasser strömt horizontal. Das Rohr verengt sich so, dass $A_1=4A_2$. Bei $v_1=1{,}0\,\mathrm{m/s}$ folgt $v_2=4{,}0\,\mathrm{m/s}$. Bernoulli liefert

$$
p_1-p_2=\tfrac12\rho(v_2^2-v_1^2)
=\tfrac12\cdot1000\cdot15=7{,}5\,\mathrm{kPa}.
$$

Im schnelleren, engeren Abschnitt ist der statische Druck kleiner.

## Voraussetzungen
Bei zäher, turbulenter oder zeitlich stark veränderlicher Strömung reicht die einfache Bernoulli-Gleichung nicht. Reibungsverluste und Pumpenarbeit müssen ergänzt werden.

## Verbindung
Hydrostatischer Druck ist der Spezialfall ohne Strömung: [[Hydrostatischer Druck]]. Viskosität beschreibt genau die Reibung, die Bernoulli hier vernachlässigt: [[Viskosität]].

## Typische Fehler
- Bernoulli über verschiedene Stromlinien anwenden, ohne passende Bedingungen.
- Aus größerer Geschwindigkeit auf größeren Druck schließen; bei gleicher Höhe gilt das Gegenteil.
