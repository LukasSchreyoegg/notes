---
fach: Experimentalphysik
semester: 2
kapitel: "02 - Elektrischer Strom"
aliases: [RC-Schaltung, RC circuit, Kondensator laden]
tags: [experimentalphysik, elektrodynamik, strom]
---
# RC-Kreis (RC circuit)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/currents/rc/)

Ein Widerstand und ein Kondensator erzeugen eine exponentielle Lade- oder Entladekurve. Die Zeitkonstante $\tau=RC$ gibt an, wie schnell die Änderung abläuft.

## Laden an einer Gleichspannungsquelle
Für Quellspannung $U_0$, zunächst ungeladenen Kondensator:

$$
U_C(t)=U_0(1-e^{-t/RC}),\qquad
Q(t)=CU_0(1-e^{-t/RC}),\qquad
I(t)=\frac{U_0}{R}e^{-t/RC}.
$$

Bei $t=\tau$ hat der Kondensator etwa $63\%$ seiner Endspannung erreicht.

## Entladen
Bei Anfangsspannung $U_i$:

$$
U_C(t)=U_i e^{-t/RC},\qquad Q(t)=CU_i e^{-t/RC}.
$$

## Beispiel
Mit $R=10\,\mathrm{k\Omega}$, $C=100\,\mu\mathrm F$, $U_0=5\,\mathrm V$:

$$
\tau=RC=1{,}0\,\mathrm s,\qquad
U_C(\tau)=5(1-e^{-1})=3{,}16\,\mathrm V.
$$

## Erklärung
Am Anfang ist der ungeladene Kondensator wie ein Kurzschluss; beim Laden wächst seine Spannung und der Strom sinkt. Im Endzustand fließt im idealen Gleichstromkreis kein Strom durch den Kondensator.

## Verbindung
Die Kondensatorbeziehung $Q=CU$ kommt aus der [[Kondensator|Kapazität]], der Widerstand aus dem [[Ohmsches Gesetz]]. Schaltungsströme und Spannungen bestimmt man mit [[Kirchhoffsche Regeln]].

## Typische Fehler
- $RC$ als Frequenz statt als Zeit interpretieren.
- Beim Entladen den Endwert null mit der Anfangsspannung verwechseln.
- Strom beim Laden konstant setzen; er nimmt exponentiell ab.
