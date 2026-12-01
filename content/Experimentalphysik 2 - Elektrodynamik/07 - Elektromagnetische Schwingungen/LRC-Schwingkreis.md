---
fach: Experimentalphysik
semester: 2
kapitel: "07 - Elektromagnetische Schwingungen"
aliases: [RLC-Schwingkreis, LRC circuit]
tags: [experimentalphysik, elektrodynamik, schwingungen]
---
# LRC-Schwingkreis (LRC circuit)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/ac-circuits/resonance/)

Ein Kondensator und eine Spule tauschen elektrische und magnetische Energie aus. Der Widerstand dämpft die Schwingung; eine Spannungsquelle kann sie antreiben.

## Freie Schwingung
Für Serienkreisladung $q(t)$:

$$
L\ddot q+R\dot q+\frac qC=0.
$$

Dabei ist $I=\dot q$. Geteilt durch $L$ ergibt sich eine gedämpfte Oszillatorgleichung mit

$$
\omega_0=\frac1{\sqrt{LC}},\qquad 2\gamma=\frac RL.
$$

Bei kleiner Dämpfung ist die tatsächliche Frequenz $\omega_d=\sqrt{\omega_0^2-\gamma^2}$.

## Energie

$$
E=\frac{q^2}{2C}+\frac12LI^2.
$$

Ohne Widerstand pendelt sie zwischen Kondensatorfeld und Spulenfeld; mit Widerstand wird ein Teil in Wärme umgewandelt.

## Beispiel
Für $L=0{,}10\,\mathrm H$ und $C=100\,\mu\mathrm F$:

$$
\omega_0=316\,\mathrm{s^{-1}},\qquad f_0=\frac{\omega_0}{2\pi}=50{,}3\,\mathrm{Hz}.
$$

## Erzwungener Kreis
Bei Wechselspannungsantrieb hängt die Antwort von der Frequenz ab. Nahe $\omega_0$ tritt elektrische Resonanz auf; siehe [[Komplexe Wechselstromrechnung]] und [[Wirk- und Blindleistung]].

## Verbindung
Die Kondensatorenergie folgt aus [[Kondensator]], die Induktion aus [[Selbstinduktion]]. Ähnlich wie ein mechanisches System ist der LRC-Kreis ein harmonischer Oszillator: [[Harmonischer Oszillator]].

## Typische Fehler
- $I$ und $q$ verwechseln: $I=\dot q$.
- Eigenkreisfrequenz $1/\sqrt{LC}$ mit Frequenz in Hz verwechseln.
- Widerstand in der freien Schwingung weglassen, obwohl Dämpfung gefragt ist.
